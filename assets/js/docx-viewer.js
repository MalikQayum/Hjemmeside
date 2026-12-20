/**
 * Build a toolbar matching pdf-viewer.js with a direct DOCX download link.
 *
 * @param {string} fileUrl DOCX path/URL
 * @param {string} label   Short Danish label describing the format
 * @returns {HTMLDivElement}
 */
function createDocxToolbar(fileUrl, label) {
  const toolbar = document.createElement("div");
  toolbar.className = "docx-toolbar";

  const formatLabel = document.createElement("span");
  formatLabel.className = "docx-toolbar-label";
  formatLabel.textContent = label;

  const downloadLink = document.createElement("a");
  downloadLink.className = "docx-toolbar-btn";
  downloadLink.href = fileUrl;
  downloadLink.setAttribute("download", "");
  downloadLink.textContent = "Download DOCX";

  toolbar.appendChild(formatLabel);
  toolbar.appendChild(downloadLink);
  return toolbar;
}

/**
 * Render an XSS-safe error fallback with a direct download link.
 *
 * @param {HTMLElement} container Target HTML element
 * @param {string} fileUrl        DOCX path/URL
 * @param {string} message        Danish error message
 */
function renderDocxError(container, fileUrl, message) {
  container.textContent = "";

  const errorBox = document.createElement("div");
  errorBox.className = "docx-error";

  const msgEl = document.createElement("p");
  msgEl.textContent = message;

  const actionEl = document.createElement("p");
  const fallbackLink = document.createElement("a");
  fallbackLink.className = "button small";
  fallbackLink.href = fileUrl;
  fallbackLink.setAttribute("download", "");
  fallbackLink.textContent = "Download dokumentet (DOCX)";
  actionEl.appendChild(fallbackLink);

  errorBox.appendChild(msgEl);
  errorBox.appendChild(actionEl);
  container.appendChild(errorBox);
}

/**
 * Render a DOCX document directly into the webpage via JSZip + docx-preview,
 * reflowing cleanly to 100% of the available width with zero clipping or
 * horizontal scrolling on desktop, tablet, and mobile.
 *
 * @param {string} fileUrl     DOCX path/URL
 * @param {string} containerId Target HTML element ID
 */
async function renderDocx(fileUrl, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.textContent = "";
  const loadingEl = document.createElement("p");
  loadingEl.className = "docx-loading";
  loadingEl.textContent = "Indlæser vedtægter...";
  container.appendChild(loadingEl);

  try {
    if (typeof JSZip === "undefined") {
      throw new Error("JSZip kunne ikke indlæses.");
    }

    if (typeof docx === "undefined" || typeof docx.renderAsync !== "function") {
      throw new Error("DOCX-preview kunne ikke indlæses.");
    }

    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error(`Kunne ikke hente dokumentet. HTTP ${response.status}`);
    }

    const blob = await response.blob();
    if (blob.size === 0) {
      throw new Error("Dokumentet er tomt.");
    }

    const toolbar = createDocxToolbar(fileUrl, "Word-dokument (DOCX)");
    const viewport = document.createElement("div");
    viewport.className = "docx-viewport";

    container.textContent = "";
    container.appendChild(toolbar);
    container.appendChild(viewport);

    await docx.renderAsync(blob, viewport, viewport, {
      className: "docx",
      inWrapper: true,
      ignoreWidth: true,
      ignoreHeight: true,
      breakPages: false,
      ignoreFonts: false,
      renderHeaders: false,
      renderFooters: false,
      renderFootnotes: true,
      renderEndnotes: true
    });
  } catch (error) {
    console.error("DOCX rendering error:", fileUrl, error);
    renderDocxError(
      container,
      fileUrl,
      "Vedtægterne kunne ikke vises direkte i browseren. Prøv igen senere eller download filen nedenfor."
    );
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderDocx("/Vedtægter.docx", "vedtaegter-docx");
});
