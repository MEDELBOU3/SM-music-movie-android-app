(() => {
  "use strict";
  const preview = document.querySelector(".preview");
  const modeButtons = [...document.querySelectorAll("[data-mode-button]")];
  const caption = document.querySelector("[data-preview-caption]");
  const captions = {
    music: "Music player · playback and queue controls",
    cinema: "Cinema home · discover movies and series"
  };
  modeButtons.forEach(button => button.addEventListener("click", () => {
    const mode = button.dataset.modeButton;
    if (!preview || !caption || !Object.hasOwn(captions, mode)) return;
    preview.dataset.mode = mode;
    caption.textContent = captions[mode];
    modeButtons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
  }));

  // Every download link also has a verified static destination for no-JS,
  // offline previews, or a temporarily unavailable/rate-limited GitHub API.
  const repo = "MEDELBOU3/SM-music-movie-android-app";
  const pathPrefix = "/" + repo + "/releases/download/";
  const fallbackVersion = [1, 1, 0];
  const stableTag = /^v?(\d+)\.(\d+)\.(\d+)$/;
  const compare = parts => {
    for (let i = 0; i < fallbackVersion.length; i++) {
      if (parts[i] !== fallbackVersion[i]) return parts[i] - fallbackVersion[i];
    }
    return 0;
  };
  const update = release => {
    if (!release || release.draft || release.prerelease) return;
    const version = stableTag.exec(release.tag_name);
    if (!version || compare(version.slice(1).map(Number)) < 0 || !Array.isArray(release.assets)) return;
    const known = release.assets.filter(asset => asset &&
      asset.state === "uploaded" && Number.isSafeInteger(asset.size) && asset.size > 0 &&
      typeof asset.name === "string" && /^[A-Za-z0-9._-]+\.apk$/i.test(asset.name) &&
      !/(?:^|[-_.])(?:debug|unsigned)(?:[-_.]|$)/i.test(asset.name) &&
      typeof asset.browser_download_url === "string")
      .map(asset => {
        try {
          const url = new URL(asset.browser_download_url);
          const expectedPath = pathPrefix + encodeURIComponent(release.tag_name) + "/" + encodeURIComponent(asset.name);
          return url.origin === "https://github.com" && !url.username && !url.password &&
            url.pathname === expectedPath && !url.search && !url.hash ? { asset, url } : null;
        } catch { return null; }
      }).filter(Boolean);
    const standard = known.find(entry => entry.asset.name.toLowerCase() === ("SM-HUB-" + release.tag_name + ".apk").toLowerCase());
    const entry = standard || (known.length === 1 && /^sm[-_. ]?hub/i.test(known[0].asset.name) ? known[0] : null);
    if (!entry) return;
    document.querySelectorAll("[data-download]").forEach(link => { link.href = entry.url.href; });
    document.querySelectorAll("[data-version]").forEach(label => { label.textContent = "v" + version.slice(1).join("."); });
    document.querySelectorAll("[data-size]").forEach(label => { label.textContent = (entry.asset.size / 1e6).toFixed(1) + " MB"; });
  };
  if (location.protocol === "https:" && typeof fetch === "function") {
    fetch("https://api.github.com/repos/" + repo + "/releases/latest", {
      credentials: "omit",
      headers: { Accept: "application/vnd.github+json" }
    }).then(response => response.ok ? response.json() : null).then(update).catch(() => {});
  }
})();
