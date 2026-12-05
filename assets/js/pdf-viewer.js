// Configure PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

/**
 * Compute a high-DPI render scale so PDF pages remain crisp on smartphones,
 * Retina screens, and when zoomed in without exceeding mobile canvas limits.
 *
 * @param {object} page PDF.js page proxy
 * @param {HTMLElement} viewportHost Container element measuring CSS width
 * @returns {object} PDF.js page viewport at high-DPI scale
 */
function getSharpPageViewport(page, viewportHost) {
  const baseViewport = page.getViewport({ scale: 1 });
  const styles = window.getComputedStyle(viewportHost);
  const horizontalPadding =
    (parseFloat(styles.paddingLeft) || 0) +
    (parseFloat(styles.paddingRight) || 0);
  const availableWidth = Math.max(
    (viewportHost.clientWidth || window.innerWidth || 320) - horizontalPadding,
    260
  );
  const dpr = Math.max(window.devicePixelRatio || 1, 1);

  // At least 1600px wide backing bitmap on narrow mobile screens, scaling up
  // with DPR and capped at 2400px wide for fast rendering and safe memory use.
  const targetPixelWidth = Math.min(
    2400,
    Math.max(availableWidth * dpr * 1.5, 1600)
  );
  const renderScale = targetPixelWidth / baseViewport.width;

  return page.getViewport({ scale: renderScale });
}

/**
 * Render a PDF document directly into the webpage.
 *
 * @param {string} file       PDF path/URL
 * @param {string} containerId Target HTML element
 */
async function renderPDF(file, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    container.innerHTML =
      '<p class="pdf-loading">Indlæser dokument...</p>';

    const pdf = await pdfjsLib.getDocument(file).promise;

    let zoom = 1;
    const minZoom = 1;
    const maxZoom = 2.5;
    const zoomStep = 0.25;
    const canvases = [];

    const toolbar = document.createElement("div");
    toolbar.className = "pdf-toolbar";

    const zoomControls = document.createElement("div");
    zoomControls.className = "pdf-zoom-controls";

    const zoomOutBtn = document.createElement("button");
    zoomOutBtn.type = "button";
    zoomOutBtn.className = "pdf-toolbar-btn";
    zoomOutBtn.setAttribute("aria-label", "Zoom ud");
    zoomOutBtn.textContent = "−";

    const zoomResetBtn = document.createElement("button");
    zoomResetBtn.type = "button";
    zoomResetBtn.className = "pdf-toolbar-btn pdf-zoom-label";
    zoomResetBtn.setAttribute("aria-label", "Nulstil zoom");
    zoomResetBtn.textContent = "100%";

    const zoomInBtn = document.createElement("button");
    zoomInBtn.type = "button";
    zoomInBtn.className = "pdf-toolbar-btn";
    zoomInBtn.setAttribute("aria-label", "Zoom ind");
    zoomInBtn.textContent = "+";

    const openLink = document.createElement("a");
    openLink.className = "pdf-toolbar-btn";
    openLink.href = file;
    openLink.target = "_blank";
    openLink.rel = "noopener noreferrer";
    openLink.textContent = "Åbn PDF";

    zoomControls.appendChild(zoomOutBtn);
    zoomControls.appendChild(zoomResetBtn);
    zoomControls.appendChild(zoomInBtn);
    toolbar.appendChild(zoomControls);
    toolbar.appendChild(openLink);

    const pagesViewport = document.createElement("div");
    pagesViewport.className = "pdf-pages-viewport";

    const applyZoom = () => {
      const pct = Math.round(zoom * 100);
      zoomResetBtn.textContent = `${pct}%`;
      zoomOutBtn.disabled = zoom <= minZoom;
      zoomInBtn.disabled = zoom >= maxZoom;
      canvases.forEach((canvas) => {
        canvas.style.width = `${pct}%`;
      });
    };

    zoomOutBtn.addEventListener("click", () => {
      zoom = Math.max(minZoom, Math.round((zoom - zoomStep) * 100) / 100);
      applyZoom();
    });

    zoomResetBtn.addEventListener("click", () => {
      zoom = 1;
      applyZoom();
    });

    zoomInBtn.addEventListener("click", () => {
      zoom = Math.min(maxZoom, Math.round((zoom + zoomStep) * 100) / 100);
      applyZoom();
    });

    container.innerHTML = "";
    container.appendChild(toolbar);
    container.appendChild(pagesViewport);
    applyZoom();

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const viewport = getSharpPageViewport(page, pagesViewport);

      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { alpha: false });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.className = "pdf-page";
      canvas.style.width = `${Math.round(zoom * 100)}%`;

      if (context) {
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
      }

      canvases.push(canvas);
      pagesViewport.appendChild(canvas);

      await page.render({
        canvasContext: context,
        viewport: viewport,
        intent: "display"
      }).promise;
    }
  } catch (error) {
    console.error("PDF rendering error:", file, error);

    container.innerHTML = `
      <div class="pdf-error">
        <p>Dokumentet kunne ikke indlæses. Prøv igen senere.</p>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderPDF("/Husorden.pdf", "husorden-pdf");
  renderPDF("/Vedtægter.pdf", "vedtaegter-pdf");
});
