/* ============================================================================
   APP — boot sequence and engine→UI notifications.
   ============================================================================ */
Bus.on("toast", t => UI.toast(esc(t.text), t.tone));
Bus.on("news", n => { if (n.big && G && Shell.built) UI.toast("📰 " + esc(n.text), n.tone === "bad" ? "bad" : n.tone === "good" ? "good" : "info", 5000); });
Bus.on("defection", ({ p, from, to }) => {
  if (!Shell.built) return;
  if (from === G.player) UI.toast("💔 <b>" + esc(p.name) + "</b> has left you for " + esc(Game.pname(to)) + ".", "bad", 6000);
  else if (to === G.player) UI.toast("🎉 <b>" + esc(p.name) + "</b> joins " + esc(Game.pname(to)) + "!", "good", 5000);
});
Bus.on("community", () => { if (UI.cur === "insights") UI.refresh(); });

function boot() {
  if (Settings.reducedMotion) document.body.classList.add("reduce");
  bindGlobalEvents();
  Learn.load();
  try { Electorate.build(); Leg.index(); } catch (e) { console.error(e); }
  setTimeout(() => Learn.fetchCommunity(), 1500);
  SetupUI.render();
  const b = $("#boot"); if (b) { b.classList.add("out"); setTimeout(() => b.remove(), 450); }
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
