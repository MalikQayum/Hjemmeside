(() => {
  const sidebar = document.getElementById("sidebar");

  if (!sidebar) {
    console.error('Menuen kan ikke indlæses: elementet "#sidebar" mangler.');
    return;
  }

  // Chatbotten kan slås til og fra centralt i chatbot/config/config.json (eller via bestyrelsen-repositoryet).
  const loadChatbot = async () => {
    const configUrl = new URL("/chatbot/config/config.json", document.baseURI);
    // Undgå, at browserens cache fastholder en tidligere til/fra-indstilling.
    configUrl.searchParams.set("_", Date.now().toString());
    const host = window.location.hostname;
    const isLocalHost = host === "localhost" || host === "127.0.0.1" || host.endsWith(".run.app");

    let resolvedConfig = null;
    if (!isLocalHost) {
      try {
        const remoteUrl = `https://api.github.com/repos/Vigerslev-Skyttegard/bestyrelsen/contents/chatbot/config.json?ref=main&_=${Date.now()}`;
        const remoteResponse = await fetch(remoteUrl, {
          headers: { Accept: "application/vnd.github.raw+json", "X-GitHub-Api-Version": "2026-03-10" },
          cache: "no-store"
        });
        if (remoteResponse.ok) {
          resolvedConfig = await remoteResponse.json();
        }
      } catch (_remoteError) {
        resolvedConfig = null;
      }
    }

    try {
      const config = resolvedConfig || await (async () => {
        const response = await fetch(configUrl, { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })();
      if (config.enabled === false) {
        console.info("Chatbotten er deaktiveret i chatbot/config/config.json.");
        return;
      }
    } catch (error) {
      // Hvis konfigurationen midlertidigt ikke kan læses, bevares standarden: aktiv.
      console.warn("Chatbot-konfigurationen kunne ikke læses. Chatbotten indlæses som standard aktiv.", error);
    }

    const chatbotScript = document.createElement("script");
    chatbotScript.src = new URL("/assets/js/chatbot.js", document.baseURI).href;
    chatbotScript.defer = true;
    chatbotScript.onerror = () => {
      console.error("Chatbotten kunne ikke indlæses.");
    };
    document.body.appendChild(chatbotScript);
  };

  const loadMainScript = () => {
    const script = document.createElement("script");
    script.src = new URL("/assets/js/main.js", document.baseURI).href;
    script.onerror = () => {
      console.error("Menuen blev indlæst, men sidens funktioner kunne ikke startes.");
    };
    document.body.appendChild(script);

    // Chatbotten indlæses kun, hvis config.json tillader det.
    loadChatbot();
  };

  const DEFAULT_SIDEBAR_HTML = `<div class="inner">
  <nav id="menu" aria-label="Hovednavigation">
    <header class="major">
      <h2>Menu</h2>
    </header>

    <div class="menu-group">
      <h3 class="menu-group__label">Overblik</h3>
      <ul>
        <li><a href="/">Forside</a></li>
      </ul>
    </div>

    <div class="menu-group">
      <h3 class="menu-group__label">Hverdag &amp; praktisk</h3>
      <ul>
        <li><a href="/affald-storskrald/">Affald &amp; storskrald</a></li>
        <li><a href="/parkering/">Parkering</a></li>
        <li><a href="/noegler/">Nøglekort &amp; nøglebrikker</a></li>
        <li><a href="/vedligeholdelse/">Vedligeholdelse</a></li>
        <li><a href="/kaelderrum/">Leje af kælderrum</a></li>
      </ul>
    </div>

    <div class="menu-group">
      <h3 class="menu-group__label">Regler &amp; forening</h3>
      <ul>
        <li><a href="/husorden-vedtaegter/">Husorden &amp; vedtægter</a></li>
        <li><a href="/udlejning/">Udlejning</a></li>
        <li><a href="/generalforsamling/">Generalforsamling</a></li>
        <li><a href="/kontakt/">Kontakt</a></li>
      </ul>
    </div>
  </nav>
  
  <footer id="footer">
    <p class="copyright"><i class="fa fa-copyright" aria-hidden="true"></i> Ejerforeningen Skyttegårdvej 1-11 Vigerslevvej 144-148 CVR: 78234512<span class="copyright-build">Build: 2026-12-16</span></p>
  </footer>
</div>`;

  const highlightCurrentLink = () => {
    const getPageKey = (pathname) => {
      const segments = pathname.split("/").filter(Boolean);
      if (segments.length && segments[segments.length - 1].toLowerCase() === "index.html") {
        segments.pop();
      }
      return segments.length ? segments[segments.length - 1] : "index";
    };

    const currentPage = getPageKey(window.location.pathname);

    sidebar.querySelectorAll("#menu a[href]").forEach((link) => {
      try {
        const linkedPage = getPageKey(new URL(link.href, document.baseURI).pathname);
        if (linkedPage === currentPage) {
          link.setAttribute("aria-current", "page");
        }
      } catch (_e) {}
    });
  };

  // Indlæs sidebaren øjeblikkeligt synkront, så siden aldrig står uden menu
  sidebar.innerHTML = DEFAULT_SIDEBAR_HTML;
  document.body.classList.remove("is-preload");
  highlightCurrentLink();
  loadMainScript();

  // Forsøg derefter at hente frisk sidebar.html (f.eks. for seneste build-nummer), hvis tilgængelig
  const sidebarUrl = new URL("/sidebar.html", document.baseURI);
  fetch(sidebarUrl, { cache: "no-store" })
    .then((response) => {
      if (!response.ok) return null;
      return response.text();
    })
    .then((html) => {
      if (!html || !html.includes('id="menu"')) return;
      const temp = document.createElement("div");
      temp.innerHTML = html;
      const fetchedInner = temp.querySelector(".inner");
      const currentInner = sidebar.querySelector(".inner");
      if (fetchedInner && currentInner) {
        currentInner.innerHTML = fetchedInner.innerHTML;
        highlightCurrentLink();
      }
    })
    .catch(() => {
      // Hvis netværket fejler eller omdirigerer, bevares den synkrone standardsidebar sikkert
    });
})();

/* Sidst opdateret: 2026-11-08 11:43 */

