/* FOUNDRY-BUILT · YouTube Playlist to MP3 — Foundry Tools (web surface).
   Honest Tier-D page: batch playlist extraction needs a server (yt-dlp) — same CORS/signed-URL/
   ToS constraints as single videos, multiplied across the playlist. UI + backend hook. */
(function () {
  "use strict";
  const { el } = RW;
  const app = document.getElementById("app");
  function render() {
    app.replaceChildren(
      el("div.rw-card", null,
        el("label.rw-label", null, "YouTube playlist URL"),
        el("div.rw-row", null, el("input", { id: "url", type: "url", placeholder: "https://www.youtube.com/playlist?list=…", style: { flex: 1 } }),
          el("button.rw-btn", { onclick: go }, "Get MP3s")),
        el("div", { id: "out", style: { marginTop: ".8rem" } })),
      el("div.rw-card", null,
        el("h3", { style: { marginTop: 0 } }, "Why a server is required"),
        el("p.rw-note", null, "Each track has the same browser barriers as a single video (CORS, signed stream URLs) and the same ToS/copyright considerations — and a playlist means many of them, best handled server-side as a queue. A self-hosted ", el("b", null, "yt-dlp + ffmpeg"), " worker (CORS-enabled) turns this into a real client for your authorized backend. Everything else in Foundry Tools is 100% in-browser.")));
    document.getElementById("rw-year").textContent = new Date().getFullYear();
  }
  function go() {
    const url = document.getElementById("url").value.trim(), out = document.getElementById("out");
    if (!/youtube\.com|youtu\.be/.test(url)) { out.replaceChildren(el("p.rw-warn", null, "Enter a valid YouTube playlist URL.")); return; }
    out.replaceChildren(el("div.rw-card", { style: { borderColor: "var(--rw-warn)" } },
      el("p", null, el("b.rw-warn", null, "Batch extraction needs a backend (yt-dlp queue).")),
      el("div.rw-row", null, el("input", { id: "ep", type: "url", placeholder: "https://your-server.example/api/playlist", style: { flex: 1 } }),
        el("button.rw-btn.ghost", { onclick: () => tryBackend(url) }, "Use my backend"))));
  }
  async function tryBackend(url) {
    const ep = document.getElementById("ep").value.trim(), out = document.getElementById("out"); if (!ep) return;
    try { const r = await fetch(ep + "?format=mp3&url=" + encodeURIComponent(url)); if (!r.ok) throw new Error("HTTP " + r.status);
      const b = await r.blob(), a = el("a", { href: URL.createObjectURL(b), download: "playlist.zip" }); document.body.append(a); a.click(); a.remove();
      out.append(el("p.rw-ok", { style: { marginTop: ".5rem" } }, "✓ Downloaded via your backend.")); }
    catch (e) { out.append(el("p.rw-err", { style: { marginTop: ".5rem" } }, "Backend call failed: " + e.message)); }
  }
  render();
})();
