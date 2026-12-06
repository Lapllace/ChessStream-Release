(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      menuButton.setAttribute("aria-label", expanded ? "Abrir menu" : "Fechar menu");
      nav.classList.toggle("is-open", !expanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const version = document.querySelector("#release-version");
  const webButton = document.querySelector("#download-web");
  const fullButton = document.querySelector("#download-full");
  const releasesUrl = "https://github.com/Lapllace/ChessStream-Release/releases/latest";

  const fallback = () => {
    if (version) version.textContent = "Ver Releases";
    if (webButton) webButton.href = releasesUrl;
    if (fullButton) fullButton.href = releasesUrl;
  };

  async function loadLatestRelease() {
    try {
      const response = await fetch(
        "https://api.github.com/repos/Lapllace/ChessStream-Release/releases/latest",
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!response.ok) throw new Error("Não foi possível consultar a release.");
      const release = await response.json();
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const webAsset = assets.find((asset) => /^ChessStream-Web-Setup-.*\.exe$/i.test(asset.name));
      const fullAsset = assets.find((asset) => /^ChessStream\.Setup\..*\.exe$/i.test(asset.name));

      if (version) version.textContent = release.tag_name || "Última versão";
      if (webButton) webButton.href = webAsset?.browser_download_url || release.html_url || releasesUrl;
      if (fullButton) fullButton.href = fullAsset?.browser_download_url || release.html_url || releasesUrl;
    } catch (error) {
      fallback();
      console.warn("ChessStream: falha ao consultar a última release.", error);
    }
  }

  loadLatestRelease();
})();