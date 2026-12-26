// French engine: spelling -> sound, and sentence building. No page code in here.
const FR = (() => {
  const V = 'aeiouyàâäéèêëîïôöùûüœæ';
  const isV = c => !!c && V.includes(c);
  const N = 'ⁿ';

  // Words that break the reading rules: letters=sound, pieces split by |
  const ODD = {
    monsieur:'m=m|on=uh|s=s|ieu=yeu|r=', femme:'f=f|e=ah|mm=m|e=', femmes:'f=f|e=ah|mm=m|es=', est:'est=eh', et:'et=ay', eu:'eu=ü',
    'est-ce':'est=eh|-ce=s', "aujourd'hui":"au=oh|j=zh|ou=oo|r=r|d'h=d|ui=üee", oui:'ou=w|i=ee', messieurs:'m=m|e=ay|ss=s|ieu=yeu|rs=',
    ville:'v=v|i=ee|ll=l|e=', villes:'v=v|i=ee|ll=l|es=', mille:'m=m|i=ee|ll=l|e=', village:'v=v|i=ee|ll=l|a=ah|g=zh|e=', million:'m=m|i=ee|ll=l|i=y|on=ohⁿ', tranquille:'t=t|r=r|an=ahⁿ|qu=k|i=ee|ll=l|e=',
    six:'s=s|i=ee|x=s', dix:'d=d|i=ee|x=s', huit:'h=|ui=üee|t=t', sept:'s=s|e=eh|p=|t=t', neuf:'n=n|eu=eu|f=f', cinq:'c=s|in=ehⁿ|q=k', vingt:'v=v|in=ehⁿ|gt=', soixante:'s=s|oi=wah|x=s|an=ahⁿ|t=t|e=',
    deuxième:'d=d|eu=eu|x=z|i=y|è=eh|m=m|e=', second:'s=s|e=uh|c=g|on=ohⁿ|d=', fils:'f=f|i=ee|l=|s=s', bus:'b=b|u=ü|s=s', gaz:'g=g|a=ah|z=z', pays:'p=p|ay=ay-ee|s=', août:'aoû=oo|t=t', mars:'m=m|a=ah|r=r|s=s',
    ouest:'ou=w|e=eh|s=s|t=t', sud:'s=s|u=ü|d=d', chef:'ch=sh|e=eh|f=f', clef:'c=k|l=l|ef=ay', examen:'e=eh|x=gz|a=ah|m=m|en=ehⁿ', pied:'p=p|i=y|ed=ay', nez:'n=n|ez=ay', client:'c=k|l=l|i=ee|en=ahⁿ|t=', patient:'p=p|a=ah|t=s|i=y|en=ahⁿ|t=', chez:'ch=sh|ez=ay', assez:'a=ah|ss=s|ez=ay',
    'peut-être':'p=p|eu=eu|t-=t|ê=eh|t=t|r=r|e=', faisait:'f=f|ai=uh|s=z|ait=eh', faisais:'f=f|ai=uh|s=z|ais=eh', faisaient:'f=f|ai=uh|s=z|aient=eh', faisions:'f=f|ai=uh|s=z|i=y|ons=ohⁿ', faisiez:'f=f|ai=uh|s=z|i=y|ez=ay', faisons:'f=f|ai=uh|s=z|ons=ohⁿ',
    'est-il':'est=eht|-il=eel', gentil:'g=zh|en=ahⁿ|t=t|il=ee', avril:'a=ah|v=v|r=r|i=ee|l=l', 'week-end':'w=w|ee=ee|k-=k|e=eh|n=n|d=d', film:'f=f|i=ee|l=l|m=m', films:'f=f|i=ee|l=l|m=m|s=', club:'c=k|l=l|u=eu|b=b',
    toronto:'t=t|o=oh|r=r|on=ohⁿ|t=t|o=oh', montréal:'m=m|on=ohⁿ|t=|r=r|é=ay|a=ah|l=l', technicien:'t=t|e=eh|ch=k|n=n|i=ee|c=s|ien=yehⁿ', orchestre:'o=aw|r=r|ch=k|e=eh|s=s|t=t|r=r|e=', programme:'p=p|r=r|o=oh|g=g|r=r|a=ah|mm=m|e=',
    ordinateur:'o=aw|r=r|d=d|i=ee|n=n|a=ah|t=t|eu=eu|r=r', plus:'p=p|l=l|u=ü|s=', tous:'t=t|ou=oo|s=', temps:'t=t|em=ahⁿ|ps=', longtemps:'l=l|on=ohⁿ|g=|t=t|em=ahⁿ|ps=', corps:'c=k|o=aw|r=r|ps=',
    'faut':'f=f|au=oh|t=', compte:'c=k|om=ohⁿ|p=|t=t|e=', août_:'', yeux:'y=y|eu=eu|x=', œuf:'œu=eu|f=f', œufs:'œu=eu|fs=', œil:'œ=eu|il=y', automne:'au=oh|t=t|o=aw|mn=n|e=', parc:'p=p|a=ah|r=r|c=k', avec:'a=ah|v=v|e=eh|c=k', porc:'p=p|o=aw|r=r|c=', blanc:'b=b|l=l|an=ahⁿ|c=', banc:'b=b|an=ahⁿ|c=',
    ils:'i=ee|l=l|s=', elles:'e=eh|ll=l|es=', "quelqu'un":"qu=k|e=eh|l=l|qu'=k|un=uhⁿ", indien:'in=ehⁿ|d=d|ien=yehⁿ', dessus:'d=d|e=uh|ss=s|u=ü|s=', maintenant:'m=m|ain=ehⁿ|t=t|e=|n=n|an=ahⁿ|t=', samedi:'s=s|a=ah|m=m|e=|d=d|i=ee', médecin:'m=m|é=ay|d=d|e=|c=s|in=ehⁿ', européen:'eu=eu|r=r|o=oh|p=p|é=ay|en=ehⁿ', hier:'h=|i=y|e=eh|r=r', test:'t=t|e=eh|s=s|t=t', tennis:'t=t|e=eh|nn=n|i=ee|s=s', déjà:'d=d|é=ay|j=zh|à=ah', direct:'d=d|i=ee|r=r|e=eh|c=k|t=t', sport:'s=s|p=p|o=aw|r=r|t=', respect:'r=r|e=eh|s=s|p=p|e=eh|ct=', ai:'ai=ay', quai:'qu=k|ai=ay', biscuit:'b=b|i=ee|s=s|c=k|ui=üee|t=', enfin:'en=ahⁿ|f=f|in=ehⁿ', job:'j=j|o=aw|b=b', taxi:'t=t|a=ah|x=ks|i=ee', dessert:'d=d|e=eh|ss=s|e=eh|r=r|t=', essayer:'e=eh|ss=s|a=eh|y=y|er=ay', cher:'ch=sh|e=eh|r=r', grec:'g=g|r=r|e=eh|c=k', 'dix-sept':'d=d|i=ee|x-=s|s=|e=eh|p=|t=t', 'dix-huit':'d=d|i=ee|x-=z|h=|ui=üee|t=t', 'dix-neuf':'d=d|i=ee|x-=z|n=n|eu=eu|f=f', yaourt:'y=y|a=ah|ou=oo|r=r|t=t', ticket:'t=t|i=ee|ck=k|et=eh', août2:''
  };
  const ER_SOUNDED = new Set(['mer','fer','cher','hiver','amer','ver','super','enfer','hier']);
  const SHORT_E = new Set(['le','de','je','me','te','se','ce','ne','que']);
  const SHORT_ES = new Set(['les','des','mes','tes','ses','ces']);

  const NOTE = {
    ['ah'+N]:'an, am, en, em: nose sound. Open mouth, no "n" at the end', ['oh'+N]:'on, om: nose sound with round lips, no "n" at the end', ['eh'+N]:'in, ain, ein, im: nose sound with a smile, no "n" at the end', ['uh'+N]:'un, um: nose sound. Many people say it like "in"',
    sh:'ch = "sh"', zh:'j, or g before e / i = soft sound in "measure"', ny:'gn = "ny" like canyon', wah:'oi = "wah"', oo:'ou = "oo"', 'ü':'u: say "ee" but round your lips', 'üee':'ui: very quick "ü" then "ee"', eu:'eu: say "ay" but round your lips'
  };

  function odd(w) {
    return ODD[w].split('|').map(p => { const k = p.lastIndexOf('='); const s = p.slice(k + 1); return tok(p.slice(0, k), s); });
  }
  function tok(g, s, n) {
    let k = !s ? 'silent' : s.includes(N) ? 'nasal' : /^(w|y)?(ah|ay|eh|uh|ee|oh|oo|aw|ü|eu|üee|ay-ee|ehy|eel|eey|wahy|yeu|eht)$/.test(s) ? 'vowel' : 'cons';
    return { g, s, k, n: n || NOTE[s] || (k === 'silent' ? 'silent: do not say it' : '') };
  }

  // Read one word. third = true when the subject is ils / elles (-ent is silent)
  function read(word, third) {
    const w = word.toLowerCase();
    if (ODD[w]) return odd(w);
    const out = []; let i = 0;
    const push = (len, s, n) => { out.push(tok(w.substr(i, len), s, n)); i += len; };
    const spoken = () => out.some(t => t.k === 'vowel' || t.k === 'nasal');
    if (SHORT_E.has(w)) { const c = w.slice(0, -1); return [tok(c, { j:'zh', c:'s', qu:'k' }[c] || c), tok('e', 'uh')]; }
    if (SHORT_ES.has(w)) return [tok(w[0], w[0] === 'c' ? 's' : w[0]), tok('es', 'ay', 'short word: -es = "ay"')];
    while (i < w.length) {
      const r = w.slice(i), p = w[i - 1], c = w[i], nx = w[i + 1]; let m;
      const test = re => (m = r.match(re));
      // endings
      if (third && r === 'aient') { push(5, 'eh', 'aient = "eh"'); continue; }
      if (third && r === 'ent' && spoken()) { push(3, '', '-ent after ils / elles is silent'); continue; }
      if ((r === 'e' || r === 'es') && spoken()) { push(r.length, '', 'final -e is silent, but you say the consonant before it'); continue; }
      if (test(/^(er|ers|ez)$/) && w.length > 3 && !ER_SOUNDED.has(w) && !(r === 'ers' && w !== 'premiers')) { push(r.length, 'ay', '-' + r + ' at the end = "ay"'); continue; }
      if (r === 'et' && i) { push(2, 'eh', '-et at the end = "eh"'); continue; }
      if (test(/^(d|t|p|s|x|z|g)+$/) && i) { push(r.length, '', 'final consonant: usually silent'); continue; }
      // y + ill family
      if (test(/^(a|ou|eu|œ|ue|e)(ill?)(?=$|e|a|o|i|é|s$)/) && (m[2] === 'ill' || /^(s?)$/.test(r.slice(m[0].length)))) {
        push(m[1].length, { a:'ah', e:'eh', ou:'oo' }[m[1]] || 'eu'); push(m[2].length, 'y', 'il / ill after a vowel = "y"'); continue;
      }
      if (test(/^ill(?=[eoaué])/) && !/^ille(s|nt)?$/.test(r) && p && !isV(p)) { out.push(tok('i','ee'), tok('ll','y','ll after i = "y"')); i += 3; continue; }
      if (test(/^ill/) && p && !isV(p)) { push(3, 'eey', 'ill = "eey"'); continue; }
      if (test(/^tion/)) { push(1, p === 's' ? 't' : 's', '-tion = "syohⁿ"'); out.push(tok('i', 'y'), tok('on', 'oh' + N)); i += 3; continue; }
      // vowel teams
      if (test(/^eau/)) { push(3, 'oh', 'eau = "oh"'); continue; }
      if (test(/^au/)) { push(2, 'oh', 'au = "oh"'); continue; }
      if (test(/^(œu|eu)/)) { push(2, 'eu'); continue; }
      if (test(/^oin(?![aeiouyéè n])/)) { push(3, 'weh' + N, 'oin = "w" + nose sound'); continue; }
      if (test(/^oy(?=[aeiouéè])/)) { out.push(tok('o','wah','oy before a vowel = "wah-y"'), tok('y','y')); i += 2; continue; }
      if (test(/^o[iî]/)) { push(2, 'wah'); continue; }
      if (test(/^o[uùû]/)) { const a = w[i + 2]; push(2, isV(a) && w.slice(i + 2) !== 'e' && w.slice(i + 2) !== 'es' ? 'w' : 'oo', 'ou = "oo"'); continue; }
      if (test(/^(ain|aim|ein|eim)(?![aeiouyéèêàâ nm])/)) { push(3, 'eh' + N); continue; }
      if (third && r === 'ient') { push(1, 'ee'); continue; }
      if (r === 'ient' && !/[vt]/.test(p)) { push(1, 'ee'); continue; }
      if (test(/^uin/)) { push(3, 'üeh' + N, 'uin = "ü" + nose sound'); continue; }
      if (test(/^ien(?![aeiouyéè n])/)) { push(3, 'yeh' + N, 'ien = "y" + nose sound'); continue; }
      if (test(/^(an|am|en|em)(?![aeiouyéèêàâhnm])/)) { push(2, 'ah' + N); continue; }
      if (test(/^(on|om)(?![aeiouyéèêàâhnm])/)) { push(2, 'oh' + N); continue; }
      if (test(/^(in|im|yn|ym)(?![aeiouyéèêàâhnm])/)) { push(2, 'eh' + N); continue; }
      if (test(/^(un|um)(?![aeiouyéèêàâhnm])/)) { push(2, 'uh' + N); continue; }
      if (test(/^ay(?=[aeiouéè])/)) { out.push(tok('a','eh','ay before a vowel = "eh-y"'), tok('y','y')); i += 2; continue; }
      if (r === 'ai' && !/^(m|vr|bal|ess|dél)ai$/.test(w)) { push(2, 'ay', 'final -ai on a verb = "ay"'); continue; }
      if (test(/^(ai|aî|ei|ay)/)) { push(2, 'eh', m[1] + ' = "eh"'); continue; }
      if (test(/^ui/)) { push(2, 'üee'); continue; }
      // single vowels
      if (c === 'é') { push(1, 'ay', 'é = "ay"'); continue; }
      if ('èêë'.includes(c)) { push(1, 'eh', c + ' = "eh"'); continue; }
      if ('àâa'.includes(c)) { push(1, 'ah', 'a = "ah"'); continue; }
      if (c === 'ô') { push(1, 'oh', 'ô = "oh"'); continue; }
      if (c === 'o') { push(1, /^o(ss|s[aeiouéi])/.test(r) ? 'oh' : /^o([bcdfglmnprstv])(\1|[^aeiouyéèhlr])|^o[bcdfglmnprtv]es?$|^or|^o(ch|gn|qu)e/.test(r) ? 'aw' : 'oh', 'o = "oh" or a more open "aw"'); continue; }
      if ('îï'.includes(c)) { push(1, 'ee', c + ' = "ee"'); continue; }
      if ('ûüù'.includes(c)) { push(1, 'ü'); continue; }
      if (c === 'u') { push(1, 'ü'); continue; }
      if (c === 'i' || c === 'y') {
        const rest = r.slice(1);
        if (isV(nx) && !/^(e|es)$/.test(rest) && !(third && rest === 'ent')) push(1, /[bcdfgkptv][rl]$/.test(w.slice(0, i)) ? 'ee' : 'y', c + ' before a vowel = quick "y"');
        else push(1, 'ee', c + ' = "ee"'); continue;
      }
      if (c === 'e') {
        const closed = /^e([bcdfglmnprstvz])\1/.test(r) || /^ex/.test(r) || /^e[bcdfglmnprst][bcdfgjkmnpqstvz]/.test(r) || /^e(rl|sl)/.test(r) || /^e[cflr]s?$/.test(r) || /^e[lr][^aeiouyéèêàhlr]/.test(r);
        const a = out[out.length - 1], b = out.length > 1 && out[out.length - 2];
        if (!closed && a && b && a.k === 'cons' && (vow(b)) && isV(r.replace(/^e(ch|ph|th|gn|[^aeiouyéèêàâ])/, '')[0])) { push(1, '', 'weak e in the middle: usually dropped in normal speech'); continue; }
        push(1, closed ? 'eh' : 'uh', closed ? 'e before two consonants, or a sounded last consonant = "eh"' : 'plain e = soft "uh"'); continue;
      }
      // consonants
      if (test(/^ch/)) { push(2, 'sh'); continue; }
      if (test(/^ph/)) { push(2, 'f', 'ph = "f"'); continue; }
      if (test(/^th/)) { push(2, 't', 'th = "t", never English "th"'); continue; }
      if (test(/^gn/)) { push(2, 'ny'); continue; }
      if (test(/^qu/)) { push(2, 'k', 'qu = "k", no "w"'); continue; }
      if (test(/^gu(?=[eiyéèê])/)) { push(2, 'g', 'gu before e / i = hard "g"'); continue; }
      if (test(/^ge(?=[aou])/)) { push(2, 'zh', 'the e keeps the g soft'); continue; }
      if (test(/^g(?=[eiyéèê])/)) { push(1, 'zh'); continue; }
      if (test(/^cc(?=[eiéè])/)) { push(2, 'ks'); continue; }
      if (test(/^sc(?=[eiéè])/)) { push(2, 's'); continue; }
      if (test(/^c(?=[eiyéèê])/)) { push(1, 's', 'c before e / i = "s"'); continue; }
      if (c === 'ç') { push(1, 's', 'ç = "s"'); continue; }
      if (test(/^(cqu|cq)/)) { push(m[0].length, 'k'); continue; }
      if (test(/^([bcdfglmnprstz])\1/)) { push(2, c === 'c' ? 'k' : c, 'double consonant = one sound'); continue; }
      if (c === 'c') { push(1, 'k', 'c = "k"'); continue; }
      if (c === 's') { push(1, isV(p) && isV(nx) ? 'z' : 's', isV(p) && isV(nx) ? 's between two vowels = "z"' : ''); continue; }
      if (c === 'x') { push(1, p === 'e' && i === 1 && isV(nx) ? 'gz' : 'ks'); continue; }
      if (c === 'j') { push(1, 'zh'); continue; }
      if (c === 'h') { push(1, '', 'h is always silent'); continue; }
      if (c === 'q') { push(1, 'k'); continue; }
      if (c === 'r') { push(1, 'r', 'r: made at the back of the throat, like a soft gargle'); continue; }
      if (/[a-z]/.test(c)) { push(1, c); continue; }
      push(1, '', ' ');
    }
    return out;
  }

  const vow = t => t.k === 'vowel' || t.k === 'nasal';
  function syll(tokens) {
    const s = tokens.filter(t => t.s), out = []; let cur = '', seen = null, i = 0;
    for (; i < s.length; i++) {
      const t = s[i];
      if (vow(t)) { if (seen) { out.push([cur, seen]); cur = ''; } cur += t.s; seen = t.s; continue; }
      if (!seen) { cur += t.s; continue; }
      let j = i; while (j < s.length && !vow(s[j])) j++;
      if (j === s.length) { cur += s.slice(i).map(x => x.s).join(''); break; }
      const run = s.slice(i, j).map(x => x.s); let k = run.length === 1 ? 0 : run.length - 1;
      if (run[run.length - 1] === 'y' || run[run.length - 1] === 'w') k = Math.max(0, run.length - 2);
      if (run.length > 1 && /^[rl]$/.test(run[run.length - 1]) && /^[bdfgkptv]$/.test(run[run.length - 2])) k = run.length - 2;
      cur += run.slice(0, k).join(''); out.push([cur, seen]); cur = run.slice(k).join(''); seen = null; i = j - 1;
    }
    if (cur) out.push([cur, seen]);
    return out; // [text, vowel]
  }

  const LINK = { les:'z', des:'z', mes:'z', tes:'z', ses:'z', ces:'z', nos:'z', vos:'z', nous:'z', vous:'z', ils:'z', elles:'z', deux:'z', trois:'z', aux:'z', dans:'z', très:'z', chez:'z', six:'z', dix:'z', un:'n', mon:'n', ton:'n', son:'n', on:'n', en:'n', est:'t', petit:'t', grand:'t', sont:'t' };
  const ASPIRE = new Set(['huit','haricots','homard','haut','héros','onze']);
  const startsV = w => /^[aeiouyàâéèêëîïôûùœh]/i.test(w) && !ASPIRE.has(w.toLowerCase()) && !/^(y[aeiou]|oui$)/i.test(w);

  // Read a phrase: list of { w, syl:[[text, vowel]] , link }
  function phrase(text) {
    const words = text.replace(/[’]/g, "'").replace(/[.,!?;:«»()…]/g, ' ').split(/\s+/).filter(x => /[a-zà-ÿœ]/i.test(x));
    let third = false; const res = [];
    words.forEach((full, ix) => {
      const lw = full.toLowerCase(); let toks = [];
      if (/^(qu')?(ils|elles)$/.test(lw)) third = true;
      const parts = ODD[lw] ? [lw] : lw.split(/(?<=')|-/);
      parts.forEach(p => { if (/'$/.test(p)) { const c = p.slice(0, -1); toks.push(tok(p, { j:'zh', c:'s', qu:'k', lorsqu:'lawrsk', puisqu:'püeesk' }[c] || c)); } else if (p) toks = toks.concat(read(p, third)); });
      const syl = syll(toks); const next = words[ix + 1]; const last = lw.split("'").pop();
      let link = ''; if (next && LINK[last] && startsV(next.split("'")[0] || next)) link = LINK[last];
      if (link && (last === 'six' || last === 'dix')) syl[syl.length - 1][0] = syl[syl.length - 1][0].replace(/s$/, '');
      if (third && !/^(qu')?(ils|elles|ne)$/.test(lw) && !/^n'?$/.test(lw)) third = false;
      res.push({ w: full, syl, link });
    });
    return res;
  }
  const say = text => phrase(text).map(p => p.syl.map(s => s[0]).join('-') + (p.link ? '‿' + p.link : '')).join(' ').replace(/‿(\w) /g, '‿$1');

  /* ---------- sentences ---------- */
  const el = w => startsV(w);
  const P = ['je','tu','il','elle','on','nous','vous','ils','elles'];
  const IX = { je:0, tu:1, il:2, elle:2, on:2, nous:3, vous:4, ils:5, elles:5 };
  const EN = { je:'I', tu:'you', il:'he', elle:'she', on:'we', nous:'we', vous:'you', ils:'they', elles:'they' };
  const er = inf => { const s = inf.slice(0, -2); return [s+'e', s+'es', s+'e', (/g$/.test(s) ? s+'e' : s)+'ons', s+'ez', s+'ent']; };
  const F = s => s.split(' ');
  // present forms, past participle, future stem, helper, English [base, he-form, past]
  const VB = {};
  const add = (inf, en, o = {}) => { const pr = o.pr ? F(o.pr) : er(inf); VB[inf] = { inf, pr, pp: o.pp || inf.slice(0, -2) + 'é', fu: o.fu || (/re$/.test(inf) ? inf.slice(0, -1) : inf), aux: o.aux || 'avoir', im: o.im || pr[3].slice(0, -3), en: en.split('/'), kind: o.pr ? (o.kind || 'irregular') : '-er', o: o.o || [] }; };
  // objects: French|English|n = "un/du/des" turns into "de" after pas
  add('être','be/is/was',{pr:'suis es est sommes êtes sont',pp:'été',fu:'ser',im:'ét',o:['@fatigué|tired','@content|happy','@prêt|ready','@étudiant|a student','au travail|at work','à la maison|at home','en retard|late']});
  add('avoir','have/has/had',{pr:'ai as a avons avez ont',pp:'eu',fu:'aur',o:['une voiture|a car|n','un examen|an exam|n','du travail|some work|n','des amis ici|friends here|n','le temps|the time']});
  add('aller','go/goes/went',{pr:'vais vas va allons allez vont',pp:'allé',fu:'ir',aux:'être',im:'all',o:['au travail|to work',"à l'école|to school",'à Montréal|to Montréal','au magasin|to the store','chez le médecin|to the doctor']});
  add('faire','do/does/did',{pr:'fais fais fait faisons faites font',pp:'fait',fu:'fer',o:['les courses|the shopping','du sport|sports|n','le ménage|the housework',"l'exercice|the exercise"]});
  add('parler','speak/speaks/spoke',{o:['français|French','anglais|English','avec le professeur|with the teacher','au téléphone|on the phone']});
  add('manger','eat/eats/ate',{im:'mange',o:['une pomme|an apple|n','du pain|bread|n','de la soupe|soup|n','au restaurant|at the restaurant']});
  add('boire','drink/drinks/drank',{pr:'bois bois boit buvons buvez boivent',pp:'bu',o:['un café|a coffee|n',"de l'eau|water|n",'du thé|tea|n']});
  add('aimer','like/likes/liked',{o:['le café|coffee','la musique|music','le Canada|Canada','les films|movies']});
  add('habiter','live/lives/lived',{o:['à Toronto|in Toronto','au Canada|in Canada','dans un appartement|in an apartment','ici|here']});
  add('travailler','work/works/worked',{o:['dans un magasin|in a store','le soir|in the evening','avec une équipe|with a team','ici|here']});
  add('étudier','study/studies/studied',{o:['le français|French','à la bibliothèque|at the library','le soir|in the evening']});
  add('regarder','watch/watches/watched',{o:['la télé|TV','un film|a movie|n','les nouvelles|the news']});
  add('écouter','listen to/listens to/listened to',{o:['la radio|the radio','de la musique|music|n','le professeur|the teacher']});
  add('chercher','look for/looks for/looked for',{o:['un emploi|a job|n','un appartement|an apartment|n','les clés|the keys']});
  add('acheter','buy/buys/bought',{pr:'achète achètes achète achetons achetez achètent',pp:'acheté',fu:'achèter',kind:'-er',o:['un billet|a ticket|n','du pain|bread|n','une maison|a house|n']});
  add('prendre','take/takes/took',{pr:'prends prends prend prenons prenez prennent',pp:'pris',o:['le bus|the bus','un taxi|a taxi|n','le métro|the subway','une photo|a photo|n']});
  add('comprendre','understand/understands/understood',{pr:'comprends comprends comprend comprenons comprenez comprennent',pp:'compris',o:['la question|the question','le texte|the text','le français|French']});
  add('apprendre','learn/learns/learned',{pr:'apprends apprends apprend apprenons apprenez apprennent',pp:'appris',o:['le français|French','un nouveau mot|a new word|n','les verbes|the verbs']});
  add('lire','read/reads/read',{pr:'lis lis lit lisons lisez lisent',pp:'lu',o:['un livre|a book|n','le journal|the newspaper','la lettre|the letter']});
  add('écrire','write/writes/wrote',{pr:'écris écris écrit écrivons écrivez écrivent',pp:'écrit',o:['un message|a message|n','une lettre|a letter|n','un courriel|an email|n']});
  add('voir','see/sees/saw',{pr:'vois vois voit voyons voyez voient',pp:'vu',fu:'verr',o:['un problème|a problem|n','la maison|the house','le médecin|the doctor']});
  add('vouloir','want/wants/wanted',{pr:'veux veux veut voulons voulez veulent',pp:'voulu',fu:'voudr',o:['un café|a coffee|n','apprendre le français|to learn French','partir|to leave','habiter ici|to live here']});
  add('pouvoir','can',{pr:'peux peux peut pouvons pouvez peuvent',pp:'pu',fu:'pourr',o:['parler français|speak French','venir|come','attendre|wait','comprendre la question|understand the question']});
  add('devoir','have to/has to/had to',{pr:'dois dois doit devons devez doivent',pp:'dû',fu:'devr',o:['travailler|work','étudier|study','partir|leave','passer un examen|take an exam']});
  add('finir','finish/finishes/finished',{pr:'finis finis finit finissons finissez finissent',pp:'fini',kind:'-ir',o:['le travail|the work',"l'exercice|the exercise",'le livre|the book']});
  add('choisir','choose/chooses/chose',{pr:'choisis choisis choisit choisissons choisissez choisissent',pp:'choisi',kind:'-ir',o:['un livre|a book|n','une date|a date|n','la bonne réponse|the right answer']});
  add('attendre','wait for/waits for/waited for',{pr:'attends attends attend attendons attendez attendent',pp:'attendu',kind:'-re',o:['le bus|the bus','un ami|a friend|n','la réponse|the answer']});
  add('vendre','sell/sells/sold',{pr:'vends vends vend vendons vendez vendent',pp:'vendu',kind:'-re',o:['une voiture|a car|n','des légumes|vegetables|n','la maison|the house']});
  add('partir','leave/leaves/left',{pr:'pars pars part partons partez partent',pp:'parti',aux:'être',o:['en vacances|on vacation','ce soir|this evening','avec un ami|with a friend']});
  add('venir','come/comes/came',{pr:'viens viens vient venons venez viennent',pp:'venu',fu:'viendr',aux:'être',o:['ici|here','avec un ami|with a friend','en bus|by bus']});
  add('arriver','arrive/arrives/arrived',{aux:'être',o:['à la gare|at the station','au bureau|at the office','en retard|late']});

  add('trouver','find/finds/found',{o:['un emploi|a job|n','la solution|the solution','les clés|the keys']});
  add('visiter','visit/visits/visited',{o:['un musée|a museum|n','la ville|the city',"l'appartement|the apartment"]});
  add('préparer','prepare/prepares/prepared',{o:['le dîner|dinner',"l'entrevue|the interview",'un gâteau|a cake|n']});
  add('laver','wash/washes/washed',{o:['la voiture|the car','les légumes|the vegetables','les fenêtres|the windows']});
  add('fermer','close/closes/closed',{o:['la porte|the door','le magasin|the store','la fenêtre|the window']});
  add('aider','help/helps/helped',{o:['un client|a customer|n','les enfants|the children','un collègue|a colleague|n']});
  add('inviter','invite/invites/invited',{o:['des amis|friends|n','les voisins|the neighbours','un collègue|a colleague|n']});
  add('utiliser','use/uses/used',{o:['un ordinateur|a computer|n','le logiciel|the software','la carte|the card']});
  add('oublier','forget/forgets/forgot',{o:['le rendez-vous|the appointment','les clés|the keys','un mot|a word|n']});
  add('porter','wear/wears/wore',{o:['un manteau|a coat|n','des lunettes|glasses|n','une chemise|a shirt|n']});
  add('jouer','play/plays/played',{o:['au soccer|soccer','aux cartes|cards','dans le parc|in the park']});
  add('marcher','walk/walks/walked',{o:['dans la rue|in the street','dans le parc|in the park','avec un ami|with a friend']});
  add('cuisiner','cook/cooks/cooked',{o:['le soir|in the evening','à la maison|at home','pour les amis|for the friends']});
  add('gagner','win/wins/won',{o:['le match|the game','un prix|a prize|n']});
  add('rester','stay/stays/stayed',{aux:'être',o:['à la maison|at home',"à l'hôtel|at the hotel",'ici|here']});
  add('rentrer','come back/comes back/came back',{aux:'être',o:['à la maison|home','en bus|by bus','avec un ami|with a friend']});
  add('ouvrir','open/opens/opened',{pr:'ouvre ouvres ouvre ouvrons ouvrez ouvrent',pp:'ouvert',o:['la porte|the door','un compte|an account|n','le magasin|the store']});
  add('dormir','sleep/sleeps/slept',{pr:'dors dors dort dormons dormez dorment',pp:'dormi',o:['à la maison|at home','dans le train|on the train','chez un ami|at a friend\'s place']});
  add('mettre','put/puts/put',{pr:'mets mets met mettons mettez mettent',pp:'mis',o:['le livre sur la table|the book on the table','du sucre dans le café|sugar in the coffee|n']});
  add('recevoir','receive/receives/received',{pr:'reçois reçois reçoit recevons recevez reçoivent',pp:'reçu',fu:'recevr',o:['un message|a message|n','une lettre|a letter|n','le colis|the package']});
  add('perdre','lose/loses/lost',{pr:'perds perds perd perdons perdez perdent',pp:'perdu',kind:'-re',o:['les clés|the keys','le match|the game','du temps|time|n']});
  add('répondre','answer/answers/answered',{pr:'réponds réponds répond répondons répondez répondent',pp:'répondu',kind:'-re',o:['au téléphone|the phone','à la question|the question','au client|the customer']});

  const TENSES = {
    present:{ n:'Now / usually', fr:'présent', how:'Take the form of the verb that matches the person.' },
    near:{ n:'Going to', fr:'futur proche', how:'aller (to go) in the present + the basic verb. The easiest future.' },
    past:{ n:'Did it (finished)', fr:'passé composé', how:'helper verb (avoir or être) in the present + past form.' },
    was:{ n:'Used to / was', fr:'imparfait', how:'Take the nous form, remove -ons, add -ais -ais -ait -ions -iez -aient.' },
    will:{ n:'Will', fr:'futur simple', how:'Future stem (usually the whole verb) + -ai -as -a -ons -ez -ont.' },
    would:{ n:'Would', fr:'conditionnel', how:'Future stem + the endings of the "was" tense. Good for polite requests.' }
  };
  const IMP = ['ais','ais','ait','ions','iez','aient'], FUT = ['ai','as','a','ons','ez','ont'];
  const WHEN = {
    present:['maintenant|now',"aujourd'hui|today",'tous les jours|every day','le matin|in the morning'], near:['demain|tomorrow','ce soir|tonight','la semaine prochaine|next week'],
    past:['hier|yesterday','ce matin|this morning','la semaine dernière|last week'], was:['avant|before',"à l'époque|back then"], will:['demain|tomorrow',"l'année prochaine|next year",'bientôt|soon'], would:['un jour|one day','plus tard|later']
  };
  const QW = { '':'', pourquoi:'why', quand:'when', comment:'how' };

  function conj(inf, tense, s) {
    const v = VB[inf], i = IX[s];
    if (tense === 'present') return [v.pr[i], ''];
    if (tense === 'near') return [VB.aller.pr[i], v.inf];
    if (tense === 'past') { let pp = v.pp; if (v.aux === 'être') pp += { elle:'e', nous:'s', on:'s', ils:'s', elles:'es' }[s] || ''; return [VB[v.aux].pr[i], pp]; }
    if (tense === 'was') { let st = v.im; if (inf === 'manger' && (i === 3 || i === 4)) st = 'mang'; return [st + IMP[i], '']; }
    return [v.fu + (tense === 'will' ? FUT : IMP)[i], ''];
  }
  const agree = (a, s) => a + ({ elle:'e', nous:'s', on:'s', ils:'s', elles:'es' }[s] || '');

  function build({ s, v, t, o, w, neg, q, qw }) {
    const vb = VB[v], [main, extra] = conj(v, t, s), steps = [];
    let [ofr, oen, on] = o ? o.split('|') : ['', '', ''];
    steps.push(`Person: ${s} = ${s === 'on' ? '"we" in daily speech (verb like il)' : s === 'vous' ? 'you (polite, or many people)' : s === 'tu' ? 'you (friend, family)' : EN[s]}.`);
    steps.push(`Verb: ${v} → ${[main, extra].filter(Boolean).join(' ')}. ${TENSES[t].how}`);
    if (ofr[0] === '@') { const b = ofr.slice(1); ofr = agree(b, s); if (ofr !== b) steps.push(`The describing word matches the person: ${b} → ${ofr}.`); if (oen === 'a student' && ['on','nous','ils','elles'].includes(s)) oen = 'students'; }
    if (t === 'past' && vb.aux === 'être') steps.push('This verb uses être as helper, so the past form matches the person (elle → +e, many → +s).');
    if (neg) {
      steps.push(`Make it "not": put ${el(main) ? "n'" : 'ne'} before ${main} and pas after it.`);
      if (on === 'n' && v !== 'être') { const b = ofr; ofr = ofr.replace(/^(une|un|du|de la|des|de l') ?/, (x) => ''); ofr = (el(ofr) ? "d'" : 'de ') + ofr; steps.push(`After pas, "${b.match(/^(une|un|du|de la|des|de l')/)[0]}" becomes ${el(ofr.replace(/^d'|^de /, '')) ? "d'" : 'de'}.`); }
    }
    let subj = s; const after = neg ? (el(main) ? "n'" + main : 'ne ' + main) : main;
    if (s === 'je' && !neg && el(main)) { subj = "j'"; steps.push("je + vowel → j' (two vowels do not meet)."); }
    const vp = after + (neg ? ' pas' : '') + (extra ? ' ' + extra : '');
    let core = subj + (subj === "j'" ? '' : ' ') + vp;
    const [wfr, wen] = w ? w.split('|') : ['', ''];
    let head = '';
    if (q) { head = (qw ? qw + ' ' : '') + (/^(il|elle|on)/.test(s) ? "est-ce qu'" : 'est-ce que '); steps.push(`Question: put est-ce que in front${qw ? ', and ' + qw + ' before that' : ''}. Nothing else moves.`); }
    let fr = head + core + (ofr ? ' ' + ofr : '') + (wfr ? ' ' + wfr : ''); fr = fr[0].toUpperCase() + fr.slice(1) + (q ? ' ?' : '.');
    const parts = [head && ['ask', head.trim()], ['who', subj], ['verb', vp], ofr && ['what', ofr], wfr && ['when', wfr]].filter(Boolean);
    return { fr, en: english(s, v, t, oen, wen, neg, q, qw), parts, steps };
  }
  function english(s, v, t, oen, wen, neg, q, qw) {
    const S = EN[s], i = IX[s], he = s === 'il' || s === 'elle', e = VB[v].en, be = s === 'je' ? 'am' : he ? 'is' : 'are', was = s === 'je' || he ? 'was' : 'were';
    const can = v === 'pouvoir', isBe = v === 'être', base = can ? 'be able to' : e[0]; let a, m;
    const prog = t === 'present' && wen === 'now' && !['être','avoir','aimer','vouloir','pouvoir','devoir','comprendre','voir','habiter'].includes(v);
    if (prog) [a, m] = [be, e[0].replace(/^(\S+)/, x => (/^(forget|win|put)$/.test(x) ? x + x.slice(-1) : /[^eo]e$/.test(x) ? x.slice(0, -1) : x) + 'ing')];
    else if (v === 'devoir' && t === 'would') [a, m] = ['should', ''];
    else if (t === 'present') { if (isBe) [a, m] = [be, '']; else if (can) [a, m] = ['can', '']; else if (!neg && !q) [a, m] = ['', he ? e[1] : e[0]]; else [a, m] = [he ? 'does' : 'do', base]; }
    else if (t === 'near') [a, m] = [be, 'going to ' + base];
    else if (t === 'past') { if (isBe) [a, m] = [was, '']; else if (can) [a, m] = [was, 'able to']; else if (!neg && !q) [a, m] = ['', e[2]]; else [a, m] = ['did', base]; }
    else if (t === 'was') { if (isBe) [a, m] = [was, '']; else if (can) [a, m] = ['could', '']; else if (!neg && !q) [a, m] = ['', 'used to ' + base]; else [a, m] = ['did', 'use to ' + base]; }
    else if (t === 'will') [a, m] = ['will', base]; else [a, m] = can ? ['could', ''] : ['would', base];
    const n = neg ? 'not' : '';
    let r = q ? [QW[qw || ''], a, S, n, m] : [S, a === 'can' && neg ? 'cannot' : a, a === 'can' ? '' : n, m];
    r = [...r, oen, wen].filter(Boolean).join(' ');
    return r[0].toUpperCase() + r.slice(1) + (q ? '?' : '.');
  }
  return { read, syll, phrase, say, build, conj, VB, P, IX, EN, TENSES, WHEN, QW, vow, N };
})();
if (typeof module !== 'undefined') module.exports = FR;
