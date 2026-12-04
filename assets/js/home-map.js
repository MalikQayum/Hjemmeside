
/* Interactive circular area map for Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148.
   The full 1.5 km radius circle is fitted to the circular map viewport on load. */
(function () {
  "use strict";

  const mapElement = document.getElementById("home-area-map");
  if (!mapElement || typeof L === "undefined") return;

  const center = [55.6617458, 12.4828321];

  const categoryConfig = {
    grocery: { label: "Dagligvarebutikker", emoji: "🛒", color: "#238b57" },
    school: { label: "Skoler", emoji: "🎓", color: "#8054a6" },
    bus: { label: "Busstoppesteder", emoji: "🚌", color: "#d77b22" },
    train: { label: "Togstationer", emoji: "🚉", color: "#2879b8" },
    parkingFree: { label: "Offentlig gadeparkering", emoji: "🅿️", color: "#248c88" },
    parkingPrivate: { label: "Privat parkering", emoji: "🅿️", color: "#68717a" }
  };

  // Initialize the map without navigation or attribution controls.
  const map = L.map(mapElement, {
    scrollWheelZoom: false,
    zoomControl: false,
    attributionControl: false,
    dragging: false,
    touchZoom: false,
    doubleClickZoom: false,
    boxZoom: false,
    keyboard: false,
    zoomSnap: 0.1,
    preferCanvas: true
  }).setView(center, 12);

  // OpenStreetMap tiles.
  // Attribution is displayed separately below the map in the HTML.
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19
  }).addTo(map);

  const overlays = {};
  const layerGroups = {};

  Object.keys(categoryConfig).forEach((key) => {
    layerGroups[key] = L.layerGroup().addTo(map);
    overlays[categoryConfig[key].label] = layerGroups[key];
  });

  function formatPublicDescription(rawDescription) {
    if (!rawDescription) return "";
    return rawDescription
      .split(/\r?\n/)
      .filter((line) => {
        const trimmed = line.trim();
        if (!trimmed) return false;
        if (/^kilder?\s*:/i.test(trimmed)) return false;
        if (/^https?:\/\/(www\.)?openstreetmap\.org\/?$/i.test(trimmed)) return false;
        return true;
      })
      .join("\n");
  }

  function popupContent(properties) {
    const wrapper = document.createElement("div");

    const title = document.createElement("strong");
    title.className = "map-popup-title";
    title.textContent = properties.name || "Sted";
    wrapper.appendChild(title);

    const publicDescription = formatPublicDescription(properties.description);
    if (publicDescription) {
      const description = document.createElement("div");
      description.className = "map-popup-description";
      description.textContent = publicDescription;
      wrapper.appendChild(description);
    }

    return wrapper;
  }

  const markerRecords = [];

  function addPoint(feature) {
    const properties = feature.properties || {};
    const category = properties.category;

    const config = categoryConfig[category] || {
      emoji: "📍",
      color: "#536878"
    };

    const coordinates = feature.geometry.coordinates;
    const trueLatLng = L.latLng(coordinates[1], coordinates[0]);
    const targetGroup = layerGroups[category] || map;

    const icon = L.divIcon({
      className: "home-map-marker-wrapper",
      html:
        '<span class="home-map-emoji" style="background:' +
        config.color +
        '">' +
        config.emoji +
        "</span>",
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -13]
    });

    const connector = L.polyline([trueLatLng, trueLatLng], {
      color: config.color,
      weight: 1.5,
      opacity: 0,
      dashArray: "3 3",
      interactive: false
    }).addTo(targetGroup);

    const marker = L.marker(trueLatLng, {
      icon,
      zIndexOffset: 0
    })
      .bindPopup(popupContent(properties))
      .addTo(targetGroup);

    markerRecords.push({
      marker,
      connector,
      group: targetGroup,
      trueLatLng,
      category,
      pinned: false
    });
  }

  function resolveMarkerOverlaps() {
    const active = markerRecords.filter(
      (rec) => rec.group === map || map.hasLayer(rec.group)
    );
    if (!active.length) return;

    const minDist = 28;
    const goldenAngle = 2.399963229728653;

    const items = active.map((rec, idx) => {
      const origin = map.latLngToLayerPoint(rec.trueLatLng);
      // Tiny deterministic micro-seed so coincident coordinates spread cleanly in a circle
      const seedAngle = idx * goldenAngle;
      const pos = rec.pinned
        ? origin.clone()
        : L.point(
            origin.x + Math.cos(seedAngle) * 0.5,
            origin.y + Math.sin(seedAngle) * 0.5
          );
      return { rec, origin, pos };
    });

    // Iterative force-directed separation with gentle anchor pull toward true GPS position
    for (let iter = 0; iter < 90; iter++) {
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i];
          const b = items[j];
          let dx = b.pos.x - a.pos.x;
          let dy = b.pos.y - a.pos.y;
          let dist = Math.hypot(dx, dy);

          if (dist < minDist) {
            if (dist < 0.01) {
              const angle = (i + j + 1) * goldenAngle;
              dx = Math.cos(angle);
              dy = Math.sin(angle);
              dist = 1;
            }
            const overlap = minDist - dist;
            const ux = dx / dist;
            const uy = dy / dist;

            if (a.rec.pinned && !b.rec.pinned) {
              b.pos.x += ux * overlap;
              b.pos.y += uy * overlap;
            } else if (b.rec.pinned && !a.rec.pinned) {
              a.pos.x -= ux * overlap;
              a.pos.y -= uy * overlap;
            } else {
              a.pos.x -= ux * overlap * 0.5;
              a.pos.y -= uy * overlap * 0.5;
              b.pos.x += ux * overlap * 0.5;
              b.pos.y += uy * overlap * 0.5;
            }
          }
        }
      }

      // Gentle pull back toward true coordinates during early iterations
      if (iter < 65) {
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          if (item.rec.pinned) continue;
          item.pos.x += (item.origin.x - item.pos.x) * 0.08;
          item.pos.y += (item.origin.y - item.pos.y) * 0.08;
        }
      }
    }

    items.forEach(({ rec, origin, pos }) => {
      const displacedLatLng = map.layerPointToLatLng(pos);
      rec.marker.setLatLng(displacedLatLng);

      if (pos.distanceTo(origin) > 6) {
        rec.connector.setLatLngs([rec.trueLatLng, displacedLatLng]);
        rec.connector.setStyle({ opacity: 0.65 });
      } else {
        rec.connector.setLatLngs([rec.trueLatLng, rec.trueLatLng]);
        rec.connector.setStyle({ opacity: 0 });
      }
    });
  }

  function addRadius(feature) {
    // Keep a reference to the actual 1.5 km radius polygon.
    // We fit the map to THIS layer, not to the marker groups.
    return L.geoJSON(feature, {
      style: {
        color: "#2676b8",
        weight: 2,
        opacity: 0.95,
        dashArray: "7 6",
        fillColor: "#5aa3d6",
        fillOpacity: 0.07
      }
    }).addTo(map);
  }

  fetch("/assets/data/ejerforeningen-omraadekort.geojson", {
    cache: "no-cache"
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          "Kortdata kunne ikke indlæses (" + response.status + ")."
        );
      }

      return response.json();
    })
    .then((data) => {
      let radiusLayer = null;

      data.features.forEach((feature) => {
        const geometryType = feature.geometry && feature.geometry.type;
        const category = feature.properties && feature.properties.category;

        if (category === "radiusCircle" && geometryType === "Polygon") {
          radiusLayer = addRadius(feature);
        } else if (geometryType === "Point") {
          addPoint(feature);
        }
      });

      // Category filters.
      L.control.layers(null, overlays, {
        collapsed: true,
        position: "topright"
      }).addTo(map);

      // Fit the actual 1.5 km radius polygon to the circular viewport.
      const fitRadiusToViewport = () => {
        map.invalidateSize({ pan: false });

        if (radiusLayer) {
          const radiusBounds = radiusLayer.getBounds();

          if (radiusBounds.isValid()) {
            map.fitBounds(radiusBounds, {
              padding: [0, 0],
              animate: false
            });
            resolveMarkerOverlaps();
            return;
          }
        }

        map.setView(center, 13);
        resolveMarkerOverlaps();
      };

      map.on("overlayadd overlayremove", () => {
        window.requestAnimationFrame(resolveMarkerOverlaps);
      });
      window.addEventListener("resize", () => {
        window.requestAnimationFrame(fitRadiusToViewport);
      });

      // Wait for the circular map container to finish rendering.
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(fitRadiusToViewport);
      });
    })
    .catch((error) => {
      console.error("Områdekort:", error);

      mapElement.textContent =
        "Kortet kunne ikke indlæses. Kontrollér, at kortdatafilen ligger i assets/data/.";

      mapElement.classList.add("home-map-error");
    });
})();
