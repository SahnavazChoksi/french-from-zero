{
// SOLO: the page runs as a normal website, without Claude. Features that need Claude are hidden.
const SOLO = !window.claude?.use;
const $ = i => document.getElementById(i), esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const SPK = '<svg class="spk" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9zm12.5 3a4 4 0 0 0-2-3.5v7a4 4 0 0 0 2-3.500zM13.500 3.200v2.100a7 7 0 0 1 0 13.400v2.100a9 9 0 0 0 0-17.600z"/></svg>';
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];

/* ---------- saved progress: this browser, and the account when available ---------- */
const KEY = 'french-zero-v1';
let S = { done:{}, cards:{}, saved:[], sq:[], miss:[], best:{}, days:[], draft:'', tr:[], seen:[], level:'easy', lists:{}, ts:0, word:'spaghetti', slow:false, voice:'', b:null };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) {}
GEN.seen = new Set(S.seen); GEN.onSeen = () => { S.seen = [...GEN.seen].slice(-4000); save(false); };
const moreNouns = () => { GEN.more = Object.values(S.lists).flatMap(x => x.split(';')).map(x => x.split('|')).filter(x => /^(un|une) [a-zà-ÿœ]+$/.test(x[0])).map(([f, e]) => ({ g:f.startsWith('une') ? 'f' : 'm', w:f.split(' ')[1], e })); }; moreNouns();
let doc = null, timer = 0, writing = false;
function save(sync = true) {
  if (sync) S.ts = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  if (sync && doc) { clearTimeout(timer); timer = setTimeout(push, 1500); }
}
async function push() {
  if (writing) { timer = setTimeout(push, 1500); return; }
  writing = true;
  try { await doc.set({ json: JSON.stringify({ done:S.done, cards:S.cards, saved:S.saved, lists:S.lists, sq:S.sq, miss:S.miss, best:S.best, days:S.days, ts:S.ts }) }); } catch (e) {}
  writing = false;
}
async function connect() {
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const d = db.doc('data/users/' + id + '/progress'), snap = await d.get();
    if (snap.metadata?.fromCache && !snap.exists) return;
    if (snap.exists) {
      const o = JSON.parse(snap.data().json), had = JSON.stringify([S.done, S.saved]);
      S.done = { ...o.done, ...S.done };
      for (const k in o.cards) if (!S.cards[k] || o.cards[k][1] > S.cards[k][1]) S.cards[k] = o.cards[k];
      if (o.ts > S.ts) { S.saved = o.saved || []; S.miss = o.miss || []; S.sq = o.sq || []; }
      S.lists = { ...(o.lists || {}), ...S.lists };
      for (const k in o.best || {}) S.best[k] = Math.max(S.best[k] || 0, o.best[k]);
      S.days = [...new Set([...S.days, ...(o.days || [])])].sort().slice(-120);
      if (JSON.stringify([S.done, S.saved]) !== had && !quiz && view !== 'check' && view !== 'translate') route(true);
      save(false);
    }
    doc = d; if (S.ts) push();
  } catch (e) {}
}

/* ---------- voice ---------- */
let noVoice = 0, voices = [], tts = null, sayTimer = 0, toastT = 0;
const toast = t => { $('toast').textContent = t; clearTimeout(toastT); toastT = setTimeout(() => $('toast').textContent = '', 5000); };
const synth = window.speechSynthesis;
function loadVoices() {
  try { voices = synth ? synth.getVoices().filter(v => /^fr/i.test(v.lang)) : []; } catch (e) { voices = []; }
  const nm = v => (/ca/i.test(v.lang.slice(2)) ? 'Canada: ' : /fr/i.test(v.lang.slice(2)) ? 'France: ' : v.lang + ': ') + v.name.replace(/Microsoft |Google |Online \(Natural\)/g, '');
  $('voice').innerHTML = voices.map(v => `<option value="${esc(v.voiceURI)}">${esc(nm(v))}</option>`).join('') + (tts ? '<option value="claude">Claude voice</option>' : '') || '<option value="">No French voice found</option>';
  if ([...$('voice').options].some(o => o.value === S.voice)) $('voice').value = S.voice;
  $('vnote').textContent = voices.length ? 'Voices come from your device. Try both a France and a Canada voice, because the test can use different accents.' : tts ? 'Your device has no French voice, so a Claude voice reads the French.' : 'To hear the words, add French in your device settings under text-to-speech or language, then reload.';
  if (SOLO) $('vnote').textContent += ' Your progress is saved in this browser only.';
}
function speak(text, slow = S.slow) {
  text = text.replace(/…/g, ' ').trim(); try { synth?.cancel(); tts?.stop(); } catch (e) {}
  const v = voices.find(x => x.voiceURI === $('voice').value) || voices[0];
  const viaClaude = () => tts ? tts.speak(text, { rate: slow ? .7 : .95, language: 'fr' }).catch(e => { if (/invalid|argument|language/i.test((e?.code || '') + (e?.message || ''))) return tts.speak(text, { rate: slow ? .7 : .95 }); throw e; }).catch(e => { if (!/stop|replac|abort|cancel/i.test(e?.code || '')) toast(e?.code === 'rate_limited' ? 'Too fast. Wait a moment, then tap again.' : 'The voice did not play. Tap again.'); }) : noVoice++ || toast('No French voice on this device. Add French in your device text-to-speech settings.');
  if ($('voice').value === 'claude' || !synth || (!v && tts)) return viaClaude();
  const u = new SpeechSynthesisUtterance(text); let started = false;
  if (v) u.voice = v; u.lang = v ? v.lang : 'fr-FR'; u.rate = slow ? .55 : .9;
  u.onstart = () => started = true;
  u.onerror = e => { if (!/interrupt|cancel/.test(e.error)) { started = true; viaClaude(); } };
  clearTimeout(sayTimer); sayTimer = setTimeout(() => { if (!started && tts) { synth.cancel(); viaClaude(); } }, 2500);
  synth.speak(u);
}
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recOff = !Rec;
function hearYou(target, btn, out) {
  let r; try { synth?.cancel(); r = new Rec(); r.lang = 'fr-FR'; r.maxAlternatives = 3; } catch (e) { recOff = true; out.textContent = 'Speaking check is not available here.'; return; }
  btn.disabled = true; out.textContent = 'Listening. Say it now.'; let got = false;
  const snd = t => FR.say(t).replace(/[^a-zü\u207f]/g, '');
  r.onresult = e => {
    got = true; const T = snd(target); let best = [0, ''];
    for (const a of e.results[0]) { const s = snd(a.transcript), p = Math.round(100 * (1 - lev(T, s) / Math.max(T.length, s.length, 1))); if (p >= best[0]) best = [p, a.transcript]; }
    out.textContent = `I heard "${best[1]}". ` + (best[0] >= 85 ? 'Very clear!' : best[0] >= 60 ? 'Close. Listen again, then copy it slowly.' : 'Not yet. Play it slowly and try one part at a time.');
  };
  r.onerror = e => { got = true; if (/not-allowed|service/.test(e.error)) recOff = true; out.textContent = /not-allowed|service/.test(e.error) ? 'The microphone is not available here. Open this page in Chrome on a computer, or just repeat out loud.' : 'I could not hear you. Try again, closer to the microphone.'; };
  r.onend = () => { btn.disabled = false; if (!got) out.textContent = 'I heard nothing. Try again.'; };
  try { r.start(); } catch (e) { btn.disabled = false; out.textContent = 'Try again in a moment.'; }
}
function lev(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }

/* ---------- mouth picture and sound card ---------- */
// half width, half height of the opening; round = lips pushed forward; nose = air in the nose
const M = { ah:[30,21], ay:[34,9], eh:[32,14], ee:[38,5], oh:[15,14,1], aw:[19,18,1], oo:[9,8,1], 'ü':[8,6,1], eu:[13,10,1], uh:[20,9], 'ahⁿ':[28,20,0,1], 'ohⁿ':[15,13,1,1], 'ehⁿ':[32,14,0,1], 'uhⁿ':[21,12,0,1], '':[34,0] };
const shape = v => { if (!v) return M['']; v = v.replace('yeu', 'eu').replace('eey', 'ee').replace('ay-ee', 'ay').replace('ehy', 'eh'); if (/ü.?eh/.test(v)) return M['ehⁿ']; if (/^ü/.test(v)) return M['ü']; return M[v] || M[v.replace(/^[wy]/, '')] || M.eh; };
function mouth(v) {
  const [w, h, r, n] = shape(v), ow = w + (r ? 11 : 9), oh = h + (r ? 12 : 9), y = 92;
  const lip = `M${75 - ow} ${y}Q${75 - ow * .5} ${y - oh * 1.25} ${75 - 6} ${y - oh}Q75 ${y - oh + 4} ${75 + 6} ${y - oh}Q${75 + ow * .5} ${y - oh * 1.25} ${75 + ow} ${y}Q${75 + ow * .55} ${y + oh * 1.35} 75 ${y + oh * 1.2}Q${75 - ow * .55} ${y + oh * 1.35} ${75 - ow} ${y}Z`;
  return `<path d="M58 40Q60 56 66 54Q75 61 84 54Q90 56 92 40" fill="none" stroke="#a8503f" stroke-width="3" stroke-linecap="round"/>${n ? '<path d="M64 60q-7 5-4 12M86 60q7 5 4 12M75 63v11" fill="none" stroke="#2f2a94" stroke-width="4" stroke-linecap="round"/>' : ''}<path d="${lip}" fill="#c93a55"/>${h ? `<ellipse cx="75" cy="${y}" rx="${w}" ry="${h}" fill="#4a1024"/>${h > 7 && !r ? `<path d="M${75 - w * .7} ${y - h * .62}Q75 ${y - h * 1.05} ${75 + w * .7} ${y - h * .62}L${75 + w * .62} ${y - h * .3}Q75 ${y - h * .5} ${75 - w * .62} ${y - h * .3}Z" fill="#fff"/>` : ''}${h > 11 ? `<ellipse cx="75" cy="${y + h * .62}" rx="${w * .55}" ry="${h * .32}" fill="#e8798c"/>` : ''}` : `<path d="M${75 - w} ${y}Q75 ${y + 5} ${75 + w} ${y}" fill="none" stroke="#4a1024" stroke-width="3"/>`}`;
}
const mouthSvg = (v, id = '') => `<svg class="mouth" ${id ? `id="${id}"` : ''} viewBox="0 0 150 150" role="img" aria-label="Mouth shape for ${esc(v || 'closed lips')}">${mouth(v)}</svg>`;
let anim = [];
const flat = t => FR.phrase(t).flatMap((p, wi) => p.syl.map((s, i) => ({ t: s[0], v: s[1], last: i === p.syl.length - 1, end: i === p.syl.length - 1 && (p.link ? '‿' + p.link : ' '), link: p.link })));
function sayCard() {
  const w = S.word.trim() || 'bonjour', sy = flat(w), one = !/\s/.test(w);
  if (!sy.length) { $('say').textContent = 'Type a French word with letters.'; return; }
  const words = w.split(/\s+/), toks = one ? w.split(/(?<=['’])|-/).flatMap(x => /['’]$/.test(x) ? [{ g:x, s:FR.say(x + 'a').replace(/ah$/, ''), k:'cons', n:"' = the vowel is dropped" }] : FR.read(x)) : [];
  $('say').innerHTML = `<div class="top"><div><div class="big" lang="fr">${esc(w)}</div><div class="small">Sounds like</div><div class="syl" id="syl">${sy.map((s, i) => `<span>${s.last && s.t ? '<b>' + esc(s.t) + '</b>' : esc(s.t)}</span>${s.end ? esc(s.end) : ' · '}`).join('')}</div></div>${mouthSvg(sy[sy.length - 1].v, 'mouth')}</div>
  <div class="row" style="margin-top:12px"><button class="main" id="play">${SPK} Listen</button><button id="playslow">Slowly</button>${recOff ? '' : '<button id="mic">Say it yourself</button>'}</div><div id="heard" class="small" role="status"></div>
  ${toks.length ? `<div class="tiles">${toks.filter(t => t.g).map(t => `<div class="${t.k}"><b lang="fr">${esc(t.g)}</b><span>${t.s ? esc(t.s) : 'silent'}</span></div>`).join('')}</div>` : ''}
  ${toks.length && view === 'sounds' ? `<ul class="notes">${[...new Set(toks.filter(t => t.n).map(t => t.n.startsWith(t.g) ? esc(t.n) : `<b>${esc(t.g)}</b>: ${esc(t.n)}`))].map(x => `<li>${x}</li>`).join('')}</ul>` : ''}`;
  const run = slow => { speak(w, slow); anim.forEach(clearTimeout); anim = []; const sp = $('syl').querySelectorAll('span'), d = slow ? 460 : 240; sy.forEach((s, i) => anim.push(setTimeout(() => { sp.forEach((x, j) => x.classList.toggle('now', j === i)); $('mouth').innerHTML = mouth(s.v); }, 180 + i * d))); anim.push(setTimeout(() => { sp.forEach(x => x.classList.remove('now')); $('mouth').innerHTML = mouth(''); }, 400 + sy.length * d)); };
  $('play').onclick = () => run(S.slow); $('playslow').onclick = () => run(true); if ($('mic')) $('mic').onclick = e => hearYou(w, e.currentTarget, $('heard'));
}

/* ---------- small pieces ---------- */
const artcl = f => esc(f).replace(/^(un|le|mon|ton|son|ce) /i, '<span class="m">$1</span> ').replace(/^(une|la|ma|ta|sa|cette) /i, '<span class="f">$1</span> ');
const MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.500L6 21z"/></svg>';
// save a word or sentence: data-star, data-en. Save a question: data-sq = its number in Qs
const Qs = [], qKey = q => [q.k, q.audio || q.pass || '', q.q || q.fr, q.sub || '', q.a || ''].join('|'), hasQ = q => S.sq.some(x => qKey(x) === qKey(q));
const star = (f, e) => `<button class="star" data-star="${esc(f)}" data-en="${esc(e)}"></button>`;
const saveQ = q => `<button class="star wide" data-sq="${Qs.push(q) - 1}"></button>`;
function paint(root = document) {
  root.querySelectorAll('.star').forEach(b => { const w = b.dataset.star != null, on = w ? S.saved.some(x => x[0] === b.dataset.star) : hasQ(Qs[b.dataset.sq]); if (b.dataset.on === String(on)) return; b.dataset.on = on; b.setAttribute('aria-pressed', on); b.innerHTML = MARK + (w ? '' : on ? 'Question saved' : 'Save question'); if (w) { b.title = on ? 'Saved. Tap to remove' : 'Save'; b.setAttribute('aria-label', (on ? 'Remove from saved: ' : 'Save: ') + b.dataset.star); } });
}
function toggleStar(b) {
  if (b.dataset.star != null) { const f = b.dataset.star, i = S.saved.findIndex(x => x[0] === f); if (i >= 0) S.saved.splice(i, 1); else S.saved.push([f, b.dataset.en || 'my sentence']); toast(i >= 0 ? 'Removed from Saved.' : 'Saved. Find it in the Saved tab.'); }
  else { const q = Qs[b.dataset.sq], i = S.sq.findIndex(x => qKey(x) === qKey(q)); if (i >= 0) S.sq.splice(i, 1); else { const c = {}; ['k', 'q', 'sub', 'opts', 'a', 'why', 'say', 'pass', 'audio', 'fr', 'en', 'i', 'right', 'tiles'].forEach(k => { if (q[k] != null && q[k] !== '') c[k] = q[k]; }); if (q.k === 'dict') delete c.why; S.sq.unshift(c); S.sq = S.sq.slice(0, 200); } toast(i >= 0 ? 'Removed from Saved.' : 'Question saved. Find it in the Saved tab.'); }
  save(); paint();
}
const again = q => ({ ...q, opts:q.opts && shuffle(q.opts), ...(q.k === 'order' ? { tiles:shuffle(q.tiles), put:[] } : {}) });
const frBtn = (f, e, en = e) => (en ? '<div class="sv">' : '') + `<button class="item"  data-say="${esc(f)}">${SPK}<span><b lang="fr">${artcl(f)}</b><small>${esc(FR.say(f))}</small>${e ? `<em>${esc(e)}</em>` : ''}</span></button>` + (en ? star(f, en) + '</div>' : '');
const rich = t => t.replace(/&(?!#)/g, '&amp;').replace(/\[\[(.+?)\]\]/g, (_, w) => `<button class="fr" lang="fr" data-say="${esc(w)}">${esc(w)}</button>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const conjGrid = (v, t) => `<div class="conj">${FR.P.map(s => { const r = FR.build({ s, v, t, o:'', w:'' }); return frBtn(r.fr.slice(0, -1).toLowerCase(), r.en.slice(0, -1).replace(/^(You|He|She|We|They)/, x => x.toLowerCase())); }).join('')}</div>`;
const block = b => typeof b === 'string' ? `<p>${rich(b)}</p>` : b.ex ? `<div class="ex">${b.ex.map(e => frBtn(...e)).join('')}</div>` : b.t ? `<div class="scroll"><table><thead><tr>${b.t[0].map(c => `<th>${rich(c)}</th>`).join('')}</tr></thead><tbody>${b.t.slice(1).map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : b.conj ? `<h3 style="margin:18px 0 10px">${b.conj[0]}: ${FR.TENSES[b.conj[1]].n.toLowerCase()}</h3>` + conjGrid(...b.conj) : b.abc ? `<div class="abc">${Object.entries(ABC).map(([l, s]) => `<button data-say="${l === 'Y' ? 'i grec' : l}"><b>${l}</b><small>${s}</small></button>`).join('')}</div>` : '';
const cardsOf = l => l.b.flatMap(b => b.ex || []);
const allCards = () => LESSONS.filter(l => S.done[l.id]).flatMap(cardsOf).concat(S.saved);

/* ---------- quiz ---------- */
let quiz = null;
const norm = s => s.toLowerCase().replace(/[.?!,…]/g, '').replace(/\s+/g, ' ').trim();
function makeQ([fr, en], pool, kind) {
  const n = fr.split(' ').filter(x => /[a-zà-ÿ]/i.test(x)).length;
  if (kind === 'order' && n < 3) kind = 'listen';
  const others = shuffle(pool.filter(p => p[0] !== fr && p[1] !== en && (kind !== 'listen' || FR.say(p[0]) !== FR.say(fr)))).slice(0, 3);
  if (kind === 'listen') return { k:'listen', fr, en, opts: shuffle([fr, ...others.map(o => o[0])]), a: fr };
  if (kind === 'mean') return { k:'mean', fr, en, opts: shuffle([en, ...others.map(o => o[1])]), a: en };
  if (kind === 'tofr') return { k:'tofr', fr, en, opts: shuffle([fr, ...others.map(o => o[0])]), a: fr };
  return { k:'order', fr, en, tiles: shuffle(fr.replace(/[.?!]/g, '').trim().split(/\s+/)), put: [] };
}
let clock = 0;
const day = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function streak() { let n = 0; const d = new Date(); if (!S.days.includes(day(d))) d.setDate(d.getDate() - 1); while (S.days.includes(day(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
function startQuiz(qs, title, onEnd, exam) { clearInterval(clock); quiz = { qs, i:0, ok:0, title, onEnd, exam, end:exam ? Date.now() + exam * 1000 : 0 }; const me = quiz; if (exam) clock = setInterval(() => { if (quiz !== me) return clearInterval(clock); const s = Math.max(0, Math.round((me.end - Date.now()) / 1000)); if ($('clk')) $('clk').textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')} left`; if (!s) { me.i = me.qs.length; toast('Time is up.'); drawQ(); } }, 500); drawQ(); $('quiz').scrollIntoView({ block:'start' }); }
function drawQ() {
  const Q = quiz, el = $('quiz'); if (!el) return;
  if (Q.i >= Q.qs.length) { if (Q.exam) Q.qs.forEach(x => { if (x.done) record(x); }); Q.ok = Q.qs.filter(x => x.good).length; const p = Math.round(100 * Q.ok / Q.qs.length); const msg = Q.onEnd(p); el.innerHTML = `<h2>${Q.ok} of ${Q.qs.length} correct</h2><p style="margin-top:10px">${msg}</p>`; el.insertAdjacentHTML('beforeend', (Q.after || '') + `<details class="all" ${Q.exam ? 'open' : ''}><summary>See all questions and answers</summary><ol>${Q.qs.map(x => `<li><b class="${x.good ? 'good' : 'f'}">${x.good ? 'Correct' : x.done ? 'Wrong' : 'Not answered'}</b><br>${qText(x)}<div>${saveQ(x)}</div></li>`).join('')}</ol></details>`); paint(el); quiz = null; return; }
  if (Q.qs[Q.i].snap) { el.innerHTML = Q.qs[Q.i].snap; bindNav(); return; }
  const q = Q.qs[Q.i]; if (q.k !== 'num') GEN.mark(q); let h = `<div class="row qtop">${Q.i ? '<button id="pv">← Previous</button>' : ''}${Q.exam ? `<button id="sk">${q.done ? 'Next' : 'Skip'} →</button>` : ''}${saveQ(q)}</div><div class="small">${esc(Q.title)}: question ${Q.i + 1} of ${Q.qs.length}${Q.exam ? '. <b id="clk"></b>' : ''}</div>`;
  if (q.k === 'custom') h += (q.pass ? `<div class="pass" lang="fr">${esc(q.pass)}</div>` : '') + (q.audio ? `<div class="row" style="margin:12px 0"><button class="main" data-say="${esc(q.audio)}">${SPK} Play</button><button data-say="${esc(q.audio)}" data-slow="1">Slowly</button></div>` : '') + `<h3>${esc(q.q)}</h3>${q.sub ? `<div class="small">${esc(q.sub)}</div>` : ''}`;
  if (q.k === 'spot') h += `<h3>Tap the wrong word</h3><div class="spot" lang="fr">${q.q.split(' ').map((w, i) => `<button data-w="${i}">${esc(w)}</button>`).join('')}</div>`;
  if (q.k === 'dict') h += `<h3>Write what you hear</h3><div class="small">It means: ${esc(q.en)}</div><div class="row" style="margin:12px 0"><button class="main" data-say="${esc(q.fr)}">${SPK} Play</button><button data-say="${esc(q.fr)}" data-slow="1">Slowly</button></div><form id="df" class="row"><input id="din" lang="fr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Type the French" style="flex:1;min-width:200px"><button class="main">Check</button></form>`;
  if (q.k === 'listen') h += `<h3>What do you hear?</h3><div class="row" style="margin-top:12px"><button class="main" data-say="${esc(q.fr)}">${SPK} Play</button><button data-say="${esc(q.fr)}" data-slow="1">Slowly</button></div>`;
  if (q.k === 'mean') h += `<h3>What does this mean?</h3><button class="item" style="margin-top:12px" data-say="${esc(q.fr)}">${SPK}<b lang="fr">${esc(q.fr)}</b></button>`;
  if (q.k === 'tofr') h += `<h3>How do you say "${esc(q.en)}"?</h3>`;
  if (q.k === 'num') h += `<h3>Which number do you hear?</h3><div class="row" style="margin:12px 0"><button class="main" data-say="${esc(q.fr)}">${SPK} Play</button><button data-say="${esc(q.fr)}" data-slow="1">Slowly</button></div><form id="nf" class="row"><input id="nin" inputmode="numeric" autocomplete="off" aria-label="Type the number" style="width:120px"><button class="main">Check</button></form>`;
  if (q.k === 'speak') h += `<h3>Say this out loud</h3><div style="margin:12px 0">${frBtn(q.fr, q.en)}</div><div class="row">${recOff ? '' : '<button id="qmic">Check my voice</button>'}<button class="main" id="said">I said it well</button><button id="again">I need more practice</button></div><p id="qh" class="small" role="status" style="margin-top:10px"></p>`;
  if (q.k === 'order') h += `<h3>Build: "${esc(q.en)}"</h3><div class="slot row" id="slot"></div><div class="row" id="pool"></div><div class="row" style="margin-top:16px"><button class="main" id="chk">Check</button></div>`;
  if (q.opts) h += `<div class="opts">${q.opts.map((o, i) => `<button data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
  el.innerHTML = h + '<div id="fb" role="status"></div>'; bindNav();
  if (Q.exam && q.pick) el.querySelectorAll('[data-o]').forEach(b => { if (q.opts[b.dataset.o] === q.pick) b.classList.add('on'); });
  if (q.audio && Q.i && !q.done) speak(q.audio);
  if (q.k === 'spot') el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const ix = [].concat(q.i), good = ix.includes(+b.dataset.w); el.querySelectorAll('[data-w]').forEach(x => { x.disabled = true; if (+x.dataset.w === ix[0]) x.classList.add('right'); }); if (!good) b.classList.add('wrong'); judge(good); });
  if (q.k === 'dict') $('df').onsubmit = e => { e.preventDefault(); const v = $('din').value.trim(); if (!v) return; $('din').disabled = true; e.target.querySelector('button').disabled = true; const c = s => norm(s.replace(/’/g, "'")), good = c(v) === c(q.fr), a = c(q.fr).split(' '), t = c(v).split(' '); q.why = good ? '' : a.filter(w => !t.includes(w)).length ? 'Listen for: ' + a.filter(w => !t.includes(w)).join(', ') + '.' : 'Check the order and extra words.'; judge(good); };
  if (q.k === 'listen' || q.k === 'num' || q.k === 'dict') { if (Q.i) speak(q.fr); }
  if (q.opts) el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const good = q.opts[b.dataset.o] === q.a; q.pick = q.opts[b.dataset.o]; if (Q.exam) return judge(good); el.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (q.opts[x.dataset.o] === q.a) x.classList.add('right'); }); if (!good) b.classList.add('wrong'); judge(good); });
  if (q.k === 'order') { const dr = () => { $('slot').innerHTML = q.put.map((t, i) => `<button data-b="${i}" lang="fr">${esc(q.tiles[t])}</button>`).join(''); $('pool').innerHTML = q.tiles.map((t, i) => q.put.includes(i) ? '' : `<button data-t="${i}" lang="fr">${esc(t)}</button>`).join(''); $('slot').querySelectorAll('button').forEach(b => b.onclick = () => { q.put.splice(+b.dataset.b, 1); dr(); }); $('pool').querySelectorAll('button').forEach(b => b.onclick = () => { q.put.push(+b.dataset.t); dr(); }); }; dr(); $('chk').onclick = () => { if (q.put.length < q.tiles.length) return toast('Use all the words.'); $('chk').disabled = true; el.querySelectorAll('#slot button').forEach(b => b.disabled = true); judge(norm(q.put.map(i => q.tiles[i]).join(' ')) === norm(q.fr)); }; }
  if (q.k === 'num') $('nf').onsubmit = e => { e.preventDefault(); const v = $('nin').value.trim(); if (!v) return; $('nin').disabled = true; e.target.querySelector('button').disabled = true; judge(v === q.en); };
  if (q.k === 'speak') { $('said').onclick = () => judge(true); $('again').onclick = () => judge(false); if ($('qmic')) $('qmic').onclick = e => hearYou(q.fr, e.currentTarget, $('qh')); }
}
function record(q) {
  const good = q.good, td = day(new Date()); if (!S.days.includes(td)) { S.days.push(td); save(); }
  if (q.k === 'custom') { if (!good) APP.miss?.({ q:q.q, sub:q.sub || '', opts:[...q.opts], a:q.a, why:q.why || '', say:q.say || '', pass:q.pass || '', audio:q.audio || '' }); else if (q.redo) { S.miss = S.miss.filter(m => m !== q.redo); save(); } }
  if (q.fr && q.k !== 'num') { const c = S.cards[q.fr] || [0, 0], box = good ? Math.min(c[0] + 1, 5) : 0; S.cards[q.fr] = [box, Date.now() + [0, 1, 3, 7, 16, 35][box] * 864e5]; save(); }
}
// question and answer as text, for the results and the Saved page
const qText = q => `${q.pass || q.audio ? `<span lang="fr" class="small">${esc(q.pass || q.audio)}</span><br>` : ''}${q.k === 'spot' ? `<span lang="fr">${esc(q.q)}</span> → <b lang="fr">${esc(q.right)}</b>` : q.k === 'custom' ? `${esc(q.q)}${q.sub ? ` <span class="small">${esc(q.sub)}</span>` : ''}<br><b>${esc(q.a)}</b>` : `<b lang="fr">${esc(q.fr)}</b> = ${esc(q.en)}`}${q.why ? `<br><span class="small">${esc(q.why)}</span>` : ''}`;
function bindNav() {
  const Q = quiz, el = $('quiz'), mv = d => () => { try { synth?.cancel(); tts?.stop(); } catch (e) {} Q.i += d; drawQ(); }; if ($('pv')) $('pv').onclick = mv(-1); if ($('sk')) $('sk').onclick = mv(1); if ($('nx')) $('nx').onclick = mv(1); paint(el);
}
function judge(good) {
  const Q = quiz, q = Q.qs[Q.i]; q.good = good; q.done = true; if (Q.exam) { Q.i++; drawQ(); return; }
  record(q);
  document.querySelectorAll('#said,#again').forEach(b => b.disabled = true);
  if (q.fr && q.k !== 'listen' && q.k !== 'num' && q.k !== 'speak' && q.k !== 'dict') speak(q.fr); else if (q.say) speak(q.say);
  $('fb').innerHTML = `<p style="margin-top:14px"><b class="${good ? '' : 'f'}">${good ? 'Correct.' : 'Not this time.'}</b> ${q.k === 'spot' ? `<b lang="fr">${esc(q.right)}</b>. ` : ''}${q.k === 'dict' ? `<span lang="fr">${esc(q.fr)}</span> = ${esc(q.en)} ${esc(q.why || '')}` : q.why ? esc(q.why) : q.k === 'speak' ? '' : `<span lang="fr">${esc(q.fr)}</span> = ${esc(q.en)}`}${q.audio ? `<br><span lang="fr">${esc(q.audio)}</span>` : ''}</p><button class="main" id="nx">Next</button>`;
  $('quiz').querySelectorAll('input').forEach(x => x.setAttribute('value', x.value)); q.snap = $('quiz').innerHTML; bindNav(); $('nx').focus({ preventScroll:true });
}
function lessonQuiz(l) {
  const c = shuffle(cardsOf(l)), pool = cardsOf(l).length > 3 ? cardsOf(l) : LESSONS.flatMap(cardsOf), kinds = ['listen', 'mean', 'order', 'tofr', 'listen', 'order'];
  return [...l.q.map(q => ({ k:'custom', q:q[0], opts:shuffle(q[1]), a:q[1][q[2]], why:q[3] })), ...c.slice(0, 6).map((x, i) => makeQ(x, pool, kinds[i])), ...GEN.forLesson(l.id)];
}
/* ---------- views ---------- */
let view = 'learn'; const V = $('view');
const nextLesson = () => LESSONS.find(l => !S.done[l.id]) || LESSONS[LESSONS.length - 1];
const views = {
  learn() {
    const n = Object.keys(S.done).filter(k => LESSONS.some(l => l.id === k)).length, nx = nextLesson();
    V.innerHTML = `<h2>30 lessons, one small step each</h2><div class="bar"><i style="width:${n / LESSONS.length * 100}%"></i></div><p>${n ? `${n} of ${LESSONS.length} done. ` : ''}${streak() > 1 ? `${streak()} days in a row. ` : ''}Go in order. Each lesson explains one rule, lets you hear it, and ends with a short quiz.</p>
    <div class="stages">${STAGES.map((s, i) => `<section><h3>${s}</h3><ol>${LESSONS.map((l, k) => l.s !== i ? '' : `<li><a href="#lesson-${l.id}"><span class="dot ${S.done[l.id] ? 'done' : l === nx ? 'next' : ''}">${S.done[l.id] ? '✓' : k + 1}</span><span><b>${l.t}</b><small>${l.g}</small></span></a></li>`).join('')}</ol></section>`).join('')}</div>`;
  },
  lesson(id) {
    const i = LESSONS.findIndex(l => l.id === id), l = LESSONS[i]; if (!l) return go('learn'); const nx = LESSONS[i + 1];
    V.innerHTML = `<article class="lesson"><p><a href="#learn">All lessons</a></p><h1>${l.t}</h1><p class="small">Lesson ${i + 1} of ${LESSONS.length}. ${l.g}.</p>${l.b.map(block).join('')}<div class="quiz" id="quiz"><h2>Check yourself</h2><p style="margin-top:8px">A short quiz. Get 70% to finish the lesson.</p><button class="main" id="sq">Start the quiz</button></div>
    <div class="row" style="margin-top:24px">${i ? `<a href="#lesson-${LESSONS[i - 1].id}">Back: ${LESSONS[i - 1].t}</a>` : ''}${nx ? `<a style="margin-inline-start:auto" href="#lesson-${nx.id}">Next: ${nx.t}</a>` : ''}</div></article>`;
    const st = () => { startQuiz(lessonQuiz(l), l.t, p => { if (p >= 70) { S.done[l.id] = 1; save(); } setTimeout(() => { const b = $('rq'); if (b) b.onclick = st; }); return (p >= 70 ? 'Lesson finished. These words are now in your daily review.' : 'You need 70%. Read the lesson again and listen to the examples, then retry.'); }); quiz.after = `<div class="row"><button id="rq">Try again</button>${nx ? `<a href="#lesson-${nx.id}">Next lesson: ${nx.t}</a>` : ''}</div>`; };
    $('sq').onclick = st;
  },
  sounds() {
    V.innerHTML = `<h2>All the vowel sounds</h2><p style="margin-top:8px">French spelling looks hard but it is regular. The same letters nearly always make the same sound. Copy the mouth, then tap a word.</p>
    <div class="ex" style="margin-top:18px">${SOUNDS.map(([s, how, sp, w]) => `<div style="display:grid;grid-template-columns:96px 1fr;gap:14px;border-top:1px solid var(--line);padding-top:12px">${mouthSvg(s).replace('class="mouth"', 'class="mouth" style="width:96px;height:96px"')}<div style="line-height:1.4"><b style="font-size:23px">${s}</b><br>${how}<br><span class="small">Spelled ${sp}</span><br>${w.map(x => rich(`[[${x}]]`)).join(' ')}</div></div>`).join('')}</div>
    <h2 style="margin-top:28px">How to read any word</h2><ol style="max-width:66ch"><li>Cross out the silent end: final e, and most final consonants except c, r, f, l.</li><li>Find vowel teams: ou, oi, au, eau, ai, eu.</li><li>Find nose sounds: a vowel + n or m, with no vowel after it.</li><li>Check c, g and s against the letter that follows.</li><li>Say every part evenly, and make the last one a little longer.</li></ol><p class="small">The sound guide is made by rules, so a rare word or a name can be wrong. The voice is the better judge.</p>
    <h2 style="margin:28px 0 12px">The alphabet</h2>${block({ abc:1 })}`;
  },
  words() {
    let W = { ...WORDS, ...S.lists }, T = Object.keys(W), cur = T[0];
    V.innerHTML = `<h2>Words you will really use</h2><p style="margin-top:8px"><span class="m">Blue = masculine</span> (un, le). <span class="f">Red = feminine</span> (une, la). Always learn the small word with the noun.</p><input id="find" type="search" placeholder="Search French or English" aria-label="Search words" style="width:min(100%,380px)"><div class="row" id="tp" style="margin:14px 0"></div><form id="nl" class="row" ${SOLO ? 'hidden' : ''} style="margin-bottom:18px"><input id="nt" maxlength="60" aria-label="Topic for a new word list" placeholder="Any topic: hospital, cars…" style="flex:1;max-width:380px"><button>Make a new word list</button></form><div class="ex" id="wl"></div><button class="main" id="wq">Quiz me on this list</button><div id="qbox"></div>
    <h2 style="margin-top:40px">Turn English words into French</h2><p style="margin-top:8px">Change the ending and you often have the French word. Try to guess before you tap.</p><div class="ex">${BUILD.map(([a, b, x]) => `<div style="border-top:1px solid var(--line);padding-top:10px"><h3>${a} → <span class="f">${b}</span></h3>${x.map(([e, f]) => `<div style="padding:4px 0">${e} → ${rich(`[[${f}]]`)}</div>`).join('')}</div>`).join('')}</div>`;
    const list = () => { const q = $('find').value.trim().toLowerCase(), pl = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return (q ? T.flatMap(t => W[t].split(';')).filter(x => pl(x.toLowerCase()).includes(pl(q))) : W[cur].split(';')).map(x => x.split('|')); };
    const dr = () => { $('tp').innerHTML = T.map(t => `<button class="${t === cur && !$('find').value ? 'on' : ''}" data-t="${esc(t)}">${esc(t)}</button>`).join(''); const l = list(); $('wl').innerHTML = l.map(x => frBtn(...x)).join('') || '<p>No word found. Type the French word in the Sounds page to hear it.</p>'; paint($('wl')); $('wq').disabled = l.length < 4; $('tp').querySelectorAll('button').forEach(b => b.onclick = () => { cur = b.dataset.t; $('find').value = ''; dr(); }); };
    $('nl').onsubmit = async e => {
      e.preventDefault(); const topic = $('nt').value.trim() || 'any useful daily topic', b = e.target.querySelector('button'); b.disabled = true; b.textContent = 'Making your list…';
      const had = T.flatMap(t => W[t].split(';').map(x => x.split('|')[0]));
      try { const l = await APP.words(topic, had); S.lists[l.name] = l.items.map(x => x.join('|')).join(';'); const k = Object.keys(S.lists); if (k.length > 30) delete S.lists[k[0]]; save(); moreNouns(); W = { ...WORDS, ...S.lists }; T = Object.keys(W); cur = l.name; if ($('find')) { $('find').value = $('nt').value = ''; dr(); } } catch (err) { toast(err.message || 'It did not work. Try again.'); }
      b.disabled = false; b.textContent = 'Make a new word list';
    };
    $('find').oninput = dr; dr();
    $('wq').onclick = () => { const l = list(); $('qbox').innerHTML = '<div class="quiz" id="quiz"></div>'; startQuiz(GEN.fresh(l).slice(0, 10).map((x, i) => makeQ(x, l, ['listen', 'mean', 'tofr'][i % 3])), 'Words', p => p >= 70 ? 'Good work. Pick the next list.' : 'Listen to the list again, then retry.'); };
  },
  sentences() {
    let b = S.b && FR.VB[S.b.v] ? S.b : { s:'je', v:'apprendre', t:'present', o:0, w:0, neg:false, q:false, qw:'' }, goal = null; const back = [];
    V.innerHTML = `<h2>Make your own sentences</h2><p style="margin-top:8px">Pick the blocks. The site shows the correct sentence and the rule behind every change. After a while you will know it before you look.</p><div id="goal"></div><div class="sent" id="out" aria-live="polite"></div>
    <div class="two"><div class="ctl"><div><h3>Who</h3><div class="row" id="cs"></div></div><div><h3><label for="cv">Verb (action)</label></h3><select id="cv" style="width:100%">${Object.values(FR.VB).map(v => `<option value="${v.inf}">${v.inf} = ${v.inf === 'pouvoir' ? 'can' : v.en[0]}</option>`).join('')}</select></div><div><h3>The rest</h3><div class="row" id="co"></div></div></div>
    <div class="ctl"><div><h3>Time</h3><div class="row" id="ct"></div></div><div><h3>When</h3><div class="row" id="cw"></div></div><div><h3>Change it</h3><div class="row" id="cx"></div></div></div></div>
    <div class="row" style="margin-top:22px"><button id="pvs">← Previous</button><button id="rnd">Surprise me</button><button id="chal">Challenge me</button><button id="keep">Save this sentence</button></div>
    <div id="mine"></div><h2 id="tt" style="margin:36px 0 12px"></h2><div id="tab"></div>`;
    const get = x => { const W = FR.WHEN[x.t], O = FR.VB[x.v].o; return FR.build({ ...x, o:x.o < 0 ? '' : O[x.o], w:x.w ? W[x.w - 1] : '' }); };
    const chips = (id, arr, on, fn) => { $(id).innerHTML = arr.map((a, i) => `<button class="${on(a, i) ? 'on' : ''}" aria-pressed="${!!on(a, i)}" data-i="${i}">${a[1]}</button>`).join(''); $(id).querySelectorAll('button').forEach(e => e.onclick = () => { const i = +e.dataset.i; fn(arr[i], i); dr(); $(id).querySelector(`[data-i="${i}"]`)?.focus({ preventScroll:true }); }); };
    const random = () => { const v = pick(Object.keys(FR.VB)), t = pick(Object.keys(FR.TENSES)), q = Math.random() < .3; return { s:pick(FR.P), v, t, o:Math.random() * FR.VB[v].o.length | 0, w:Math.random() < .4 ? 1 + (Math.random() * FR.WHEN[t].length | 0) : 0, neg:!q && Math.random() < .3, q, qw:q && Math.random() < .5 ? pick(['pourquoi', 'quand', 'comment']) : '' }; };
    const dr = () => {
      const r = get(b), O = FR.VB[b.v].o; S.b = b; save(false);
      const win = goal && r.en === goal.en;
      $('goal').innerHTML = goal ? `<div class="quiz" style="margin-top:0"><h3>${win ? 'Correct!' : `Build this: "${esc(goal.en)}"`}</h3><p style="margin:8px 0 0">${win ? `<b lang="fr">${esc(r.fr)}</b>` : 'Choose the blocks below until it matches.'}</p><div class="row" style="margin-top:10px"><button id="gn" class="${win ? 'main' : ''}">${win ? 'Next challenge' : 'Another one'}</button><button id="gx">Stop</button></div></div>` : '';
      if (goal) { $('gn').onclick = () => { goal = get(random()); dr(); }; $('gx').onclick = () => { goal = null; dr(); }; if (win) speak(r.fr); }
      $('out').innerHTML = `<div class="parts" lang="fr">${r.parts.map(([k, t]) => `<div class="${k}"><small lang="en">${{ who:'who', verb:'verb', what:'the rest', when:'when', ask:'question' }[k]}</small>${esc(t)}</div>`).join('')}</div><p style="margin:14px 0 2px;font-size:20px"><b lang="fr">${esc(r.fr)}</b></p><p class="sg" style="margin-bottom:4px">${esc(FR.say(r.fr))}</p><p>${esc(r.en)}</p><div class="row"><button class="main" data-say="${esc(r.fr)}">${SPK} Listen</button><button data-say="${esc(r.fr)}" data-slow="1">Slowly</button></div><h3 style="margin:20px 0 6px">Why it looks like this</h3><ol style="margin:0;padding-inline-start:22px">${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
      chips('cs', FR.P.map(p => [p, `<b lang="fr">${p}</b> ${p === 'on' ? 'we (spoken)' : p === 'tu' ? 'you (friend)' : p === 'vous' ? 'you (polite, many)' : p === 'elles' ? 'they (women)' : FR.EN[p]}`]), a => a[0] === b.s, a => b.s = a[0]);
      $('cv').value = b.v;
      chips('co', [...O.map((o, i) => [i, esc(o.split('|')[0].replace('@', '')) + ' <small class="' + (b.o === i ? '' : 'sg') + '">' + esc(o.split('|')[1]) + '</small>']), ...(['être', 'pouvoir', 'devoir', 'vouloir', 'avoir', 'faire'].includes(b.v) ? [] : [[-1, 'nothing']])], a => a[0] === b.o, a => b.o = a[0]);
      chips('ct', Object.entries(FR.TENSES).map(([k, t]) => [k, `${t.n} <small class="${b.t === k ? '' : 'sg'}">${t.fr}</small>`]), a => a[0] === b.t, a => { b.t = a[0]; b.w = 0; });
      chips('cw', [[0, 'no time word'], ...FR.WHEN[b.t].map((w, i) => [i + 1, esc(w.split('|')[0]) + ' <small class="' + (b.w === i + 1 ? '' : 'sg') + '">' + w.split('|')[1] + '</small>'])], a => a[0] === b.w, a => b.w = a[0]);
      chips('cx', [['neg', 'Not (ne … pas)'], ['q', 'Question'], ['pourquoi', 'Why?'], ['quand', 'When?'], ['comment', 'How?']], a => a[0] === 'neg' ? b.neg : a[0] === 'q' ? b.q : b.qw === a[0], a => { if (a[0] === 'neg') b.neg = !b.neg; else if (a[0] === 'q') { b.q = !b.q; b.qw = ''; } else { b.qw = b.qw === a[0] ? '' : a[0]; b.q = true; } });
      $('tt').textContent = `${b.v}: ${FR.TENSES[b.t].n.toLowerCase()}, every person`; $('tab').innerHTML = `<p>${FR.TENSES[b.t].how}</p>` + conjGrid(b.v, b.t);
      $('mine').innerHTML = S.saved.length ? `<p style="margin:18px 0 0"><a href="#saved">See my saved words and sentences (${S.saved.length})</a></p>` : ''; $('pvs').disabled = !back.length; paint(V);
    };
    $('cv').onchange = e => { b.v = e.target.value; b.o = 0; dr(); };
    $('pvs').onclick = () => { if (back.length) { b = back.pop(); goal = null; dr(); } }; $('rnd').onclick = () => { back.push({ ...b }); b = random(); goal = null; dr(); }; $('chal').onclick = () => { goal = get(random()); dr(); $('goal').scrollIntoView({ block:'center' }); };
    $('keep').onclick = () => { const r = get(b); if (S.saved.some(x => x[0] === r.fr)) return toast('Already saved.'); S.saved.push([r.fr, r.en]); save(); dr(); toast('Saved. Find it in the Saved tab.'); };
    dr();
  },
  practice() {
    const now = Date.now(), all = allCards(), due = all.filter(c => !S.cards[c[0]] || S.cards[c[0]][1] <= now), LV = { easy:'Easy: present tense', medium:'Medium: past, future, questions', hard:'Hard: all six tenses' };
    const set = (n, kind) => { const c = GEN.many(n, () => GEN.sentence(S.level)), pool = GEN.many(24, () => GEN.sentence(S.level)).concat(c); return c.map((x, i) => typeof kind === 'function' ? kind(x) : makeQ(x, pool, kind)); };
    const base = all.length >= 6 ? all : cardsOf(LESSONS[0]).concat(cardsOf(LESSONS[3]));
    const modes = [['Listening', 'Hear it, choose it.', () => set(10, 'listen')], ['Build sentences', 'Put the words in the right order.', () => set(8, 'order')], ['Meaning', 'French to English.', () => set(10, 'mean')], ['Dictation', 'Hear a sentence and write it. Accents count.', () => set(8, x => ({ k:'dict', fr:x[0], en:x[1] }))], ['Speaking', 'Read out loud and check your voice.', () => set(8, x => ({ k:'speak', fr:x[0], en:x[1] }))], ['Numbers', { easy:'0 to 99.', medium:'0 to 999.', hard:'0 to 9999.' }[S.level], () => GEN.many(10, () => GEN.number(S.level))]];
    const daily = ['Daily review', '', () => shuffle(due.length && all.length ? due : base).slice(0, 12).map((c, i) => makeQ(c, base.length > 3 ? base : LESSONS.flatMap(cardsOf), ['listen', 'order', 'mean', 'tofr'][i % 4]))];
    V.innerHTML = `<h2>Practice</h2><p style="margin-top:8px">Every round makes new sentences. You do not see an old one again until the new ones run out.</p><div class="row" id="lv" style="margin-bottom:18px">${Object.entries(LV).map(([k, t]) => `<button data-l="${k}" class="${k === S.level ? 'on' : ''}" aria-pressed="${k === S.level}">${t}</button>`).join('')}</div>
      <div class="ex">${modes.map((m, i) => `<button class="item" style="grid-template-columns:1fr;padding:14px 16px" data-m="${i}"><span><b>${m[0]}</b><em>${m[1]}</em></span></button>`).join('')}</div>
      <h3 style="margin-top:10px">Daily review</h3><p style="margin:6px 0 12px">${all.length ? `${due.length} ready now. ` : 'Finish a lesson to fill this. '}This one repeats on purpose. It brings back words from your lessons just before you forget them.</p><button class="main" id="dr">Start daily review</button><div id="qbox"></div>`;
    $('lv').querySelectorAll('button').forEach(b => b.onclick = () => { S.level = b.dataset.l; save(false); views.practice(); });
    const run = m => { $('qbox').innerHTML = '<div class="quiz" id="quiz"></div>'; startQuiz(m[2](), m[0], p => { setTimeout(() => { if ($('more')) $('more').onclick = () => run(m); }); return p >= 80 ? 'Strong.' : 'Good effort. A new round will help.'; }); quiz.after = '<button class="main" id="more">Another round</button>'; };
    V.querySelectorAll('[data-m]').forEach(b => b.onclick = () => run(modes[b.dataset.m])); $('dr').onclick = () => run(daily);
  },
  saved() {
    V.innerHTML = `<h2>Saved</h2><p style="margin-top:8px">Tap the bookmark on any word, sentence or question to keep it here. Saved words also come up in your daily review.</p><div id="qbox"></div>
      <h3 style="margin:24px 0 10px">Questions (<span id="nq"></span>)</h3><div id="ql"></div><h3 style="margin:32px 0 10px">Words and sentences (<span id="nw"></span>)</h3><div id="sl"></div>`;
    const run = (name, make) => { $('qbox').innerHTML = '<div class="quiz" id="quiz"></div>'; startQuiz(make(), name, p => { dr(); setTimeout(() => { if ($('more')) $('more').onclick = () => run(name, make); }); return p >= 80 ? 'Strong. You can remove the ones you know.' : 'Good effort. Try them again tomorrow.'; }); quiz.after = '<button class="main" id="more">Try again</button>'; };
    const dr = () => {
      $('nq').textContent = S.sq.length; $('nw').textContent = S.saved.length;
      $('ql').innerHTML = S.sq.length ? `<button class="main" id="qg">Practise my saved questions</button><div class="qlist">${S.sq.map(q => `<div><details><summary>${esc({ listen:'Listening question', dict:'Dictation', num:'Number', speak:'Speaking: ' + q.en, order:'Build: ' + q.en, tofr:'Say: ' + q.en, mean:q.fr }[q.k] || q.q)}</summary>${qText(q)}</details>${saveQ(q)}</div>`).join('')}</div>` : '<p class="small">Nothing yet. Press "Save question" above any quiz question.</p>';
      $('sl').innerHTML = S.saved.length ? `<button class="main" id="wg" style="margin-bottom:14px">Quiz me on these</button><div class="ex">${S.saved.map(x => frBtn(...x)).join('')}</div>` : '<p class="small">Nothing yet. Tap the bookmark beside any French word.</p>';
      if ($('qg')) $('qg').onclick = () => run('Saved questions', () => shuffle(S.sq).slice(0, 15).map(again));
      if ($('wg')) $('wg').onclick = () => { const pool = S.saved.concat(cardsOf(LESSONS[0]), cardsOf(LESSONS[3])); run('Saved words', () => shuffle(S.saved).slice(0, 12).map((c, i) => makeQ(c, pool, ['mean', 'listen', 'tofr', 'order'][i % 4]))); };
      paint(V);
    };
    dr();
  },
  test() {
    V.innerHTML = `<h2>TEF and TCF: the French exams</h2><p style="margin-top:8px">For permanent residence through Express Entry, Canada accepts two French exams: <b>TEF Canada</b> and <b>TCF Canada</b>. You need only one. Results are measured in <b>NCLC</b> levels, and must be less than 2 years old when you create your profile and when you apply.</p>
    <p>To qualify for the French-language draws you need <b>NCLC 7 in all four skills</b>. Three strong skills and one weak one is not enough.</p>
    <h3 style="margin:22px 0 8px">Score you need for NCLC 7</h3><div class="scroll"><table><thead><tr><th>Skill</th><th>TEF Canada</th><th>TCF Canada</th></tr></thead><tbody><tr><td>Listening</td><td>249 to 279</td><td>458 to 502</td></tr><tr><td>Reading</td><td>207 to 232</td><td>453 to 498</td></tr><tr><td>Writing</td><td>310 to 348</td><td>10 to 11</td></tr><tr><td>Speaking</td><td>310 to 348</td><td>10 to 11</td></tr></tbody></table></div>
    <p class="small">The TEF Canada numbers use the column "Équivalence ancien score" on your result paper, which is the one Express Entry asks for. Check <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html" target="_blank" rel="noopener">the official canada.ca page</a> before you book, because rules can change.</p>
    <h3 style="margin:26px 0 8px">What happens in each test</h3><div class="scroll"><table><thead><tr><th>Part</th><th>TEF Canada</th><th>TCF Canada</th></tr></thead><tbody><tr><td>Listening</td><td>40 questions, 40 min</td><td>39 questions, 35 min</td></tr><tr><td>Reading</td><td>40 questions, 60 min</td><td>39 questions, 60 min</td></tr><tr><td>Writing</td><td>2 tasks, 60 min</td><td>3 tasks, 60 min</td></tr><tr><td>Speaking</td><td>2 tasks, 15 min</td><td>3 tasks, 12 min</td></tr></tbody></table></div><p class="small">Formats change from time to time, so confirm them with your test centre.</p>
    <h2 style="margin-top:32px">The honest road from zero</h2><p style="margin-top:8px">NCLC 7 is an upper-intermediate level, close to B2. Schools commonly plan around 600 hours of study to reach it from zero. This site gives you the base: reading, sounds, grammar and sentence building, up to roughly A2. After that you need real French every day.</p>
    <div class="stages">${[['A1: first steps', 'Lessons 1 to 22 here. You can introduce yourself, ask simple questions and read signs.', 'Do one lesson a day, plus daily review.'], ['A2: daily life', 'Lessons 23 to 30, and Make sentences until all six tenses feel easy.', 'Start slow French podcasts. Write five sentences a day.'], ['B1: real conversations', 'Tell stories, give reasons, understand clear speech.', 'Join a class or find a speaking partner. Watch Radio-Canada and TV5MONDE with French subtitles.'], ['B2: test level', 'Argue an opinion, follow normal-speed audio, write a clear text.', 'Do timed practice tests. Get a teacher to correct your writing and speaking.']].map(x => `<section><h3>${x[0]}</h3><p style="margin:8px 0">${x[1]}</p><p class="small">${x[2]}</p></section>`).join('')}</div>
    <p style="margin-top:20px">Free classes: PR holders and some other newcomers can take government-funded French classes in Canada. Students and work permit holders usually cannot, so check your college, public library and local francophone centre.</p>
    <h2 style="margin:32px 0 12px">Phrases that save you in the speaking test</h2><div class="ex">${[['Pouvez-vous répéter, s\'il vous plaît ?', 'Can you repeat, please?'], ['Je vous appelle au sujet de votre annonce.', 'I am calling about your ad.'], ['Je voudrais savoir si …', 'I would like to know if …'], ['Quels sont les horaires ?', 'What are the opening hours?'], ['Est-ce que le prix est négociable ?', 'Is the price negotiable?'], ['Je comprends votre point de vue, mais …', 'I understand your point of view, but …'], ['C\'est une excellente occasion.', 'It is an excellent opportunity.'], ['Laissez-moi réfléchir un instant.', 'Let me think for a moment.']].map(x => frBtn(...x)).join('')}</div>`;
  }
};
const go = h => { location.hash = h; };
function route(keep) {
  const h = location.hash.slice(1) || 'learn', isL = h.startsWith('lesson-'); view = isL ? 'lesson' : views[h] ? h : 'learn'; quiz = null; anim.forEach(clearTimeout);
  $('hero').hidden = !(view === 'learn' || view === 'sounds');
  document.querySelectorAll('nav a').forEach(a => { const on = a.hash === '#' + (isL ? 'learn' : view); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) a.parentNode.scrollLeft = a.offsetLeft - 60; });
  if (view === 'sounds') { $('htitle').textContent = 'Say any word'; $('htext').textContent = 'Type a French word. You see its parts, how each letter sounds, which letters are silent, and how your mouth should move.'; $('hbtn').innerHTML = ['grenouille', 'heureux', 'fauteuil', 'montagne', 'printemps', 'juillet'].map(w => `<button data-try="${w}" style="color:var(--ink)">${w}</button>`).join(''); }
  else { const n = nextLesson(), any = Object.keys(S.done).length; $('htitle').textContent = 'French from zero'; $('htext').textContent = 'Learn the sounds first, then the letters, then build your own words and sentences. You learn rules, not lists. Every French word here can be tapped to hear it.'; $('hbtn').innerHTML = `<button class="go" id="cont">${any ? 'Continue: ' + n.t : 'Start lesson 1'}</button>`; $('cont').onclick = () => go('lesson-' + n.id); }
  if (!$('hero').hidden) sayCard();
  (views[view])(h.slice(7)); paint(); if (keep !== true) scrollTo(0, 0);
}
document.addEventListener('click', e => { const st = e.target.closest('.star'); if (st) return toggleStar(st); const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say, b.dataset.slow ? true : S.slow); const t = e.target.closest('[data-try]'); if (t) { S.word = $('word').value = t.dataset.try; save(false); sayCard(); $('play').click(); } });
$('wform').onsubmit = e => { e.preventDefault(); S.word = $('word').value; save(false); sayCard(); $('play')?.click(); };
$('word').value = S.word; $('slow').checked = S.slow; $('slow').onchange = e => { S.slow = e.target.checked; save(false); };
$('voice').onchange = e => { S.voice = e.target.value; save(false); speak('Bonjour, comment ça va ?'); };
addEventListener('hashchange', route);
loadVoices(); try { synth.onvoiceschanged = loadVoices; } catch (e) {}
window.APP = { views, miss:null, add:f => f({ $, V, S, SPK, esc, save, speak, shuffle, pick, toast, frBtn, norm, startQuiz, makeQ, paint }), start() { route(); } };
if (window.claude?.use) { connect(); claude.use('tts').then(t => { tts = t; loadVoices(); }).catch(() => {}); }
}
