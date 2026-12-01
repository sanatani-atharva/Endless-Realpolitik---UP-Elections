/**
 * UP 2027 — free community learning backend (Google Apps Script).
 *
 * What it does: every game POSTs anonymous counts (which AI strategy won,
 * which bills passed, what players chose in dilemmas, who won with which
 * party). This script adds them into one aggregate JSON and serves it back
 * on GET ?action=stats. All players' games then train the same AI.
 *
 * Cost: free (Google Apps Script quotas are far above what a hobby game needs).
 * Privacy: no names, emails or IP addresses are stored. Only game ids & counts.
 *
 * SETUP (5 minutes)
 *   1. Go to https://script.google.com → New project. Delete the sample code.
 *   2. Paste this whole file. Save.
 *   3. Deploy → New deployment → gear icon → "Web app".
 *        Execute as: Me      Who has access: Anyone
 *   4. Authorise when asked. Copy the "Web app URL" (ends with /exec).
 *   5. In the game folder open js/config.js and set:
 *        const COMMUNITY_URL = "https://script.google.com/macros/s/XXXX/exec";
 *   6. Redeploy your website. Done.
 *
 * To reset all statistics: run resetStats() once from the editor.
 */

var MAX_EVENTS = 300;       // per request
var KEY_RE = /^[A-Za-z0-9_.:+>\-]{1,80}$/;

function doGet(e) {
  var stats = load_();
  return ContentService.createTextOutput(JSON.stringify(stats)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(8000);
  } catch (err) {
    return ContentService.createTextOutput('{"ok":false,"busy":true}').setMimeType(ContentService.MimeType.JSON);
  }
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (body.v !== 1 || !body.e || !body.e.length) return ok_();
    var stats = load_();
    var events = body.e.slice(0, MAX_EVENTS);
    for (var i = 0; i < events.length; i++) apply_(stats, events[i]);
    stats.updated = new Date().toISOString();
    save_(stats);
    return ok_();
  } catch (err) {
    return ContentService.createTextOutput('{"ok":false}').setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/* ---- aggregation rules (mirror js/engine/learning.js) ---- */
function apply_(S, ev) {
  if (!ev || typeof ev !== "object") return;
  if (ev.k === "arm" && key_(ev.p) && key_(ev.a)) {
    var a = (S.arms[ev.p] = S.arms[ev.p] || {});
    a[ev.a] = a[ev.a] || [0, 0];
    a[ev.a][ev.w ? 0 : 1]++;
  } else if (ev.k === "bill" && key_(ev.id)) {
    var b = (S.bills[ev.id] = S.bills[ev.id] || [0, 0]);
    b[0]++; if (ev.p) b[1]++;
    if (ev.sel && typeof ev.sel === "object") {
      for (var c in ev.sel) {
        var k = ev.id + "." + c + "." + ev.sel[c];
        if (!key_(k)) continue;
        var x = (S.clauses[k] = S.clauses[k] || [0, 0]);
        x[0]++; if (ev.p) x[1]++;
      }
    }
  } else if (ev.k === "ev" && key_(ev.id) && ev.c >= 0 && ev.c < 4) {
    var e = (S.events[ev.id] = S.events[ev.id] || [0, 0, 0, 0]);
    e[ev.c]++;
  } else if (ev.k === "game" && key_(ev.p) && key_(ev.diff)) {
    var w = (S.wins[ev.p + ":" + ev.diff] = S.wins[ev.p + ":" + ev.diff] || [0, 0]);
    w[0]++; if (ev.won) w[1]++;
    S.games++;
  }
}
function key_(s) { return typeof s === "string" && KEY_RE.test(s); }

/* ---- storage: one JSON blob in Script Properties (chunked if large) ---- */
function load_() {
  var p = PropertiesService.getScriptProperties();
  var n = Number(p.getProperty("chunks") || 0), raw = "";
  for (var i = 0; i < n; i++) raw += p.getProperty("c" + i) || "";
  var S = raw ? JSON.parse(raw) : null;
  return S || { arms: {}, bills: {}, clauses: {}, events: {}, wins: {}, games: 0, updated: null };
}
function save_(S) {
  var p = PropertiesService.getScriptProperties();
  var raw = JSON.stringify(S), size = 8000, n = Math.ceil(raw.length / size), props = { chunks: String(n) };
  for (var i = 0; i < n; i++) props["c" + i] = raw.substr(i * size, size);
  p.setProperties(props, false);
}
function ok_() { return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON); }
function resetStats() { PropertiesService.getScriptProperties().deleteAllProperties(); }
