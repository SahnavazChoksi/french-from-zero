// Quick built-in checker for common beginner mistakes. It never claims a sentence is perfect.
const CHECK = (() => {
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
  const vowel = w => /^[aeiouhàâéèêëîïôùûœ]/i.test(w) && !/^(huit|onze|haut|oui|yaourt)/i.test(w);
  const forms = {}, infs = new Set(Object.keys(FR.VB)), known = new Set(), accent = {}, gender = {};
  for (const v in FR.VB) for (const t of ['present', 'was', 'will', 'would']) for (const s of ['je', 'tu', 'il', 'nous', 'vous', 'ils']) { const f = FR.conj(v, t, s)[0]; (forms[f] = forms[f] || []).push({ v, t, i: FR.IX[s] }); known.add(f); }
  infs.forEach(x => known.add(x));
  const learn = t => t.toLowerCase().split(/[^a-zà-ÿœ]+/).forEach(w => w && known.add(w));
  Object.values(WORDS).forEach(l => l.split(';').forEach(x => { const f = x.split('|')[0]; learn(f); const m = f.match(/^(un|une|le|la) ([a-zà-ÿœ]+)$/); if (m) gender[m[2]] = /^(un|le)$/.test(m[1]) ? 'm' : 'f'; }));
  LESSONS.forEach(l => l.b.forEach(b => b.ex && b.ex.forEach(e => learn(e[0])))); TASKS.forEach(t => learn(t[1]));
  known.forEach(w => { const p = plain(w); if (p !== w && !known.has(p)) accent[p] = w; });
  const SUBJ = { je:0, "j'":0, tu:1, il:2, elle:2, on:2, nous:3, vous:4, ils:5, elles:5 }, SKIP = new Set(['ne', "n'", 'me', "m'", 'te', "t'", 'se', "s'", 'le', 'la', "l'", 'les', 'lui', 'leur', 'y', 'en', 'nous', 'vous']);
  return text => {
    const T = text.toLowerCase().replace(/’/g, "'").replace(/([.,!?;:])/g, ' $1 ').replace(/\b(j|n|m|t|s|l|d|c|qu)'/g, "$1' ").split(/\s+/).filter(Boolean), out = [], add = (wrong, right, why) => { if (!out.some(o => o.wrong === wrong)) out.push({ wrong, right, why }); };
    const neg = T.some(x => x === 'ne' || x === "n'");
    T.forEach((w, i) => {
      const n = T[i + 1] || '', p = T[i - 1] || '';
      if (/^(je|ne|le|la|de|me|te|se|ce|que)$/.test(w) && n && vowel(n) && !(w === 'ce' && !/^(est|étais|était)$/.test(n)) && !(w === 'la' && n === 'où')) { const e = w === 'que' ? "qu'" : w[0] + "'"; add(w + ' ' + n, e + n, `${w} becomes ${e} before a vowel or silent h.`); }
      if (w === 'à' && (n === 'le' || n === 'les') || w === 'de' && (n === 'le' || n === 'les') && !/(er|ir|re)$/.test(T[i + 2] || '')) { const j = { àle:'au', àles:'aux', dele:'du', deles:'des' }[w + n]; add(w + ' ' + n, j, `${w} + ${n} always joins into ${j}.`); }
      if (accent[w] && !known.has(w)) add(w, accent[w], 'The accent is missing. It changes the sound.');
      if (w === 'a' && /^(vais|vas|va|allons|allez|vont|habite|habites|habitez|travaille|suis|sommes|êtes|allé|allée)$/.test(p)) add(p + ' a', p + ' à', 'à with an accent = to / at. Without it, a = has.');
      if (w in SUBJ && !(p in SUBJ && SUBJ[p] !== SUBJ[w])) {
        let k = i + 1; while (SKIP.has(T[k])) k++; const v = T[k];
        const f = v && forms[v], q = T.slice(i + 1, k).includes(w);
        if (f && !f.some(x => x.i === SUBJ[w]) || v && infs.has(v) && !f) { const g = f ? f[0] : { v, t:'present' }; const s = ['je', 'tu', 'il', 'nous', 'vous', 'ils'][SUBJ[w]], r = FR.conj(g.v, g.t, s)[0]; add(v, r, f ? `With ${w} the verb ${g.v} is "${r}".` : `"${v}" is the basic form. With ${w} it must change: "${r}".`); }
        const nx = T.slice(k + 1), be = v === 'suis' || v === 'es' || v === 'est' || v === 'sommes' || v === 'êtes' || v === 'sont';
        if (be && nx.slice(0, 3).includes('ans') || be && /^(faim|soif)$/.test(nx[0])) { const r = FR.conj('avoir', 'present', ['je', 'tu', 'il', 'nous', 'vous', 'ils'][SUBJ[w]])[0]; add(v, r, 'French uses "have" for age, hunger and thirst: ' + (SUBJ[w] === 0 ? "j'ai" : w + ' ' + r) + '.'); }
        if (be && infs.has(nx[0])) add(v + ' ' + nx[0], FR.conj(nx[0], 'present', ['je', 'tu', 'il', 'nous', 'vous', 'ils'][SUBJ[w]])[0], 'French has no "am + -ing". Use one verb only.');
        if (f && !neg && nx[0] === 'pas') add(v + ' pas', (vowel(v) ? "n'" : 'ne ') + v + ' pas', '"Not" needs two pieces in writing: ne … pas.');
      }
      if (w === 'pas' && /^(un|une|du|des)$/.test(n) && !(/^(du|des)$/.test(n) && T.some(x => (forms[x] || []).some(y => /^(venir|rentrer|arriver|partir)$/.test(y.v)))) && !T.some(x => /^(est|suis|es|sommes|êtes|sont|était)$/.test(x))) { const o = T[i + 2] || ''; add('pas ' + n, vowel(o) ? "pas d'" : 'pas de', `After pas, ${n} becomes ${vowel(o) ? "d'" : 'de'}.`); }
      if (gender[n] && !(p in SUBJ)) { const g = gender[n], fix = { un:'une', le:'la', une:'un', la:'le', mon:'ma', ma:'mon', ton:'ta', ta:'ton', son:'sa', sa:'son' }[w]; const isM = /^(un|le|mon|ton|son)$/.test(w), poss = /^(mon|ton|son|ma|ta|sa)$/.test(w);
        if (fix && poss && vowel(n)) { if (!isM) add(w + ' ' + n, fix + ' ' + n, 'Before a vowel use mon, ton, son.'); } else if (fix && isM !== (g === 'm')) add(w + ' ' + n, fix + ' ' + n, `${n} is ${g === 'm' ? 'masculine' : 'feminine'}.`); }
    });
    return out;
  };
})();
