/* ============================================================================
   NARRATOR — optional free AI voices for leaders and headlines.
   Providers, tried in order (setting "auto"):
     1. Chrome's built-in on-device model (Prompt API / Gemini Nano) — free,
        private, works offline where the browser supports it.
     2. Pollinations.ai text API — free, no key. Only game text is sent.
   The game never waits on AI: a written line appears instantly and the AI
   line replaces it if it arrives in time. Everything works with it off.
   ============================================================================ */
const Narrator = {
  cache: {}, last: 0, failures: 0, session: null, provider: null,
  enabled() { return Settings.narrator !== "off" && this.failures < 4; },
  async builtin(prompt) {
    const LM = (typeof self !== "undefined" && (self.LanguageModel || (self.ai && self.ai.languageModel))) || null;
    if (!LM) return null;
    try {
      if (LM.availability && (await LM.availability()) !== "available") return null;
      if (!this.session) this.session = await LM.create({ initialPrompts: [{ role: "system", content: this.rules }] });
      return await this.session.prompt(prompt);
    } catch (e) { return null; }
  },
  async pollinations(prompt) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const url = "https://text.pollinations.ai/" + encodeURIComponent(this.rules + "\n\n" + prompt) + "?model=openai&private=true&seed=" + Math.floor(Math.random() * 1e6);
      const r = await fetch(url, { signal: ctl.signal });
      if (!r.ok) return null;
      return await r.text();
    } catch (e) { return null; } finally { clearTimeout(t); }
  },
  rules: "You voice characters in a political strategy video game set in Uttar Pradesh, India. Reply in character in at most 2 short sentences (under 45 words). Light Hinglish is welcome. Stay civil: no slurs, no hate towards any religion or caste, no allegations of real crimes about real people, no real-world news claims. Do not use quotation marks.",
  clean(s) {
    if (!s) return null;
    s = String(s).replace(/<[^>]+>/g, "").split(/\n+/).filter(l => !/pollinations|sponsor|advert|🌸/i.test(l)).join(" ").replace(/^["'\s]+|["'\s]+$/g, "").trim();
    if (s.length < 3) return null;
    return s.length > 280 ? s.slice(0, 277) + "…" : s;
  },
  async ask(prompt) {
    if (!this.enabled()) return null;
    if (this.cache[prompt]) return this.cache[prompt];
    const now = Date.now(); if (now - this.last < 2500) return null; this.last = now;
    let out = null;
    if (Settings.narrator === "auto" || Settings.narrator === "builtin") out = this.clean(await this.builtin(prompt));
    if (!out && (Settings.narrator === "auto" || Settings.narrator === "cloud")) out = this.clean(await this.pollinations(prompt));
    if (out) { this.cache[prompt] = out; this.failures = 0; } else this.failures++;
    return out;
  },
  /* a leader answers the party chief */
  leaderReply(p, message, mood) {
    const P = PARTIES[p.party];
    const prompt = "Character: " + p.name + ", " + (p.role || "leader") + " of the " + P.name + ", from " + p.home + " (" + JATIS.find(j => j.id === p.jati).name + " community). Mood: " + mood + ". Loyalty " + Math.round(p.loyal) + "/100. The party chief says to you: " + message + "\nReply in character.";
    return this.ask(prompt);
  },
  headline(text) { return this.ask("Rewrite this as one punchy Indian TV news ticker headline (max 14 words): " + text); }
};
