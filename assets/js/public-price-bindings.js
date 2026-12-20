(() => {
  "use strict";

  const OWNER = "Vigerslev-Skyttegard";
  const REPOSITORY = "bestyrelsen";
  const BRANCH = "main";
  const API_VERSION = "2026-03-10";
  const RAW_URL = `https://raw.githubusercontent.com/${OWNER}/${REPOSITORY}/${encodeURIComponent(BRANCH)}/generalforsamling/prisblad.json`;
  const DATA_URL = `https://api.github.com/repos/${OWNER}/${REPOSITORY}/contents/generalforsamling/prisblad.json?ref=${encodeURIComponent(BRANCH)}`;

  const priceElements = Array.from(document.querySelectorAll("[data-price-id]"));
  const unitPriceElements = Array.from(document.querySelectorAll("[data-price-unit-id]"));
  const regulationElements = Array.from(document.querySelectorAll("[data-price-regulation-id]"));
  if (!priceElements.length && !unitPriceElements.length && !regulationElements.length) return;

  const pricing = window.EfoCellarPricing;

  function formatAmountFallback(value) {
    const rounded = Math.round((Number(value) + Number.EPSILON) * 100) / 100;
    const hasDecimals = Math.abs(rounded - Math.round(rounded)) > 1e-6;
    return {
      hasDecimals,
      text: new Intl.NumberFormat("da-DK", {
        minimumFractionDigits: hasDecimals ? 2 : 0,
        maximumFractionDigits: 2
      }).format(rounded)
    };
  }

  function formatPrice(row, format) {
    if (pricing) {
      return pricing.formatRowPrice(row, format);
    }
    const { hasDecimals, text: amount } = formatAmountFallback(row.amount);
    const unitSuffix = row.unit ? ` ${row.unit}` : "";
    const dash = hasDecimals ? "" : ",-";
    if (format === "kr-dash") return `kr. ${amount}${dash}`;
    if (format === "kr-dash-unit") return `kr. ${amount}${dash}${unitSuffix}`;
    if (format === "currency-unit") return `${amount} kr.${unitSuffix}`;
    if (format === "amount") return amount;
    return `${amount} kr.`;
  }

  function validate(data) {
    if (!data || data.schemaVersion !== 1 || !Array.isArray(data.rows)) {
      throw new Error("Prisbladet har et ugyldigt dataformat.");
    }
    if (data.rows.length < 1 || data.rows.length > 100) {
      throw new Error("Prisbladet har et ugyldigt antal priser.");
    }

    const byId = new Map();
    data.rows.forEach((row) => {
      if (!row || typeof row.id !== "string" || byId.has(row.id)) {
        throw new Error("Prisbladet indeholder en ugyldig række.");
      }
      if (typeof row.amount !== "number" || !Number.isFinite(row.amount) || row.amount < 0 || row.amount > 1000000) {
        throw new Error("Prisbladet indeholder et ugyldigt beløb.");
      }
      byId.set(row.id, row);
    });
    return byId;
  }

  function setPriceLoadError(message) {
    priceElements.forEach((element) => {
      element.textContent = "Pris ikke tilgængelig";
    });
    unitPriceElements.forEach((element) => {
      element.dataset.priceReady = "false";
    });
    document.dispatchEvent(new CustomEvent("efo:prices-error", { detail: { message } }));
  }

  async function loadPrices() {
    try {
      const cacheBuster = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      let data = null;
      try {
        const rawResponse = await fetch(`${RAW_URL}?_=${cacheBuster}`);
        if (rawResponse.ok) data = await rawResponse.json();
      } catch (_rawError) {
        // Falder tilbage til GitHub REST API nedenfor.
      }

      if (!data) {
        let response;
        try {
          response = await fetch(`${DATA_URL}&_=${cacheBuster}`, {
            headers: {
              Accept: "application/vnd.github.raw+json",
              "X-GitHub-Api-Version": API_VERSION
            }
          });
        } catch (_apiError) {
          throw new Error("Prisbladet kunne ikke hentes lige nu.");
        }

        if (!response.ok) {
          if (response.status === 403 && response.headers?.get("X-RateLimit-Remaining") === "0") {
            throw new Error("GitHubs offentlige API har midlertidigt nået sin grænse.");
          }
          throw new Error(`Prisbladet kunne ikke hentes (HTTP ${response.status}).`);
        }

        data = await response.json();
      }
      const byId = validate(data);
      const requiredIds = new Set([
        ...priceElements.map((element) => element.dataset.priceId),
        ...unitPriceElements.map((element) => element.dataset.priceUnitId),
        ...regulationElements.map((element) => element.dataset.priceRegulationId)
      ]);
      for (const id of requiredIds) {
        if (!byId.has(id)) throw new Error(`Prisbladet mangler prisposten ${id}.`);
      }

      priceElements.forEach((element) => {
        const row = byId.get(element.dataset.priceId);
        if (!row) {
          element.textContent = "Pris ikke tilgængelig";
          return;
        }
        element.textContent = formatPrice(row, element.dataset.priceFormat || "currency");
      });

      unitPriceElements.forEach((element) => {
        const row = byId.get(element.dataset.priceUnitId);
        if (!row) {
          element.dataset.priceReady = "false";
          return;
        }
        const effectiveAmount = pricing ? pricing.calculateIndexedAmount(row) : row.amount;
        element.dataset.unitPrice = String(effectiveAmount);
        element.dataset.priceReady = "true";
      });

      regulationElements.forEach((element) => {
        const row = byId.get(element.dataset.priceRegulationId);
        if (!row || !pricing) return;
        const note = pricing.formatRegulationNote(row);
        element.textContent = note;
      });

      document.dispatchEvent(new CustomEvent("efo:prices-loaded", {
        detail: { updatedAt: data.updatedAt || null }
      }));
    } catch (error) {
      setPriceLoadError(error?.message || "Prisbladet kunne ikke indlæses.");
    }
  }

  loadPrices();
})();
