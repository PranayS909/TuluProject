/* ===================================================================
   404 PAGE — shows the address that wasn't found, suggests the closest
   real page ("Did you mean…?"), and plays "Ullara?" (Are you there?).
   Keep SITE_PAGES in step when pages are added or renamed.
=================================================================== */
const SITE_PAGES = [
  ['index.html', 'Home'],
  ['unit1.html', 'Unit 1: First words'], ['unit2.html', 'Unit 2: Me, You and My Family'],
  ['unit3.html', 'Unit 3: Asking questions'], ['unit4.html', 'Unit 4: My body and colours'],
  ['unit5.html', 'Unit 5: At the market'], ['unit6.html', 'Unit 6: Home and kitchen'],
  ['unit7.html', 'Unit 7: Actions and tenses'],
  ['unit8.html', 'Unit 8: Reading Tulu'], ['unit9.html', 'Unit 9: Out and about'],
  ['unit10.html', 'Unit 10: Culture and celebrations'], ['story.html', 'Story time'],
  ['study.html', 'Words & phrases'], ['dictionary.html', 'Dictionary'],
  ['tulu-lipi.html', 'Learn Tulu Lipi'], ['transliterator.html', 'Transliterator & keyboard'],
  ['contribute.html', 'Suggest a word'], ['dashboard.html', 'Your dashboard'], ['settings.html', 'Settings'],
  ['language.html', 'The language'], ['land.html', 'The land'], ['culture.html', 'The culture'], ['tools.html', 'Tools'], ['lessons.html', 'Every lesson'], ['faq.html', 'Questions'], ['register.html', 'Sign in'],
  ['tigalari-script.html', 'The Tigalari script'], ['tulu-mahabharato.html', 'Tulu Mahabharato'],
  ['paddana-tradition.html', 'The Paddana tradition'], ['kannada-script-today.html', 'Kannada script today'],
  ['active-revival.html', 'An active revival'], ['related-tongues.html', 'Two related tongues'],
  ['bhoota-kola.html', 'Bhoota Kola'], ['nagaradhane.html', 'Nagaradhane'], ['kambala.html', 'Kambala'],
  ['aliyasantana.html', 'Aliyasantana'], ['everyday-cuisine.html', 'Everyday cuisine'],
  ['festivals.html', 'Festivals'], ['yakshagana.html', 'Yakshagana'], ['pili-nalike.html', 'Pili Nalike'],
  ['privacy.html', 'Privacy Policy'], ['terms.html', 'Terms of Service'],
];

// Edit distance between two strings (how many single-letter changes apart).
function distance(a, b){
  const d = Array.from({ length:a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++){
    for (let j = 1; j <= b.length; j++){
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
}

// "/TuluProject/Unit-1.htm" -> "unit1"; compare names without punctuation.
const simplify = (s) => s.toLowerCase().replace(/\.html?$/, '').replace(/[^a-z0-9]/g, '');

document.addEventListener('DOMContentLoaded', () => {
  const asked = decodeURIComponent(location.pathname.split('/').filter(Boolean).pop() || '');
  document.getElementById('missingPath').textContent = location.pathname + location.search;

  // closest page by name, if it's close enough to be a likely typo
  const wanted = simplify(asked);
  if (wanted){
    let best = null;
    SITE_PAGES.forEach(([file, title]) => {
      const name = simplify(file);
      const score = distance(wanted, name) / Math.max(wanted.length, name.length);
      // also catch partial names like "kola" -> bhoota-kola, "lipi" -> tulu-lipi
      const partial = wanted.length >= 4 && name.includes(wanted) ? 0.2 : 1;
      const s = Math.min(score, partial);
      if (!best || s < best.s) best = { file, title, s };
    });
    if (best && best.s <= 0.45){
      const link = document.getElementById('suggestLink');
      link.href = best.file;
      link.textContent = best.title;
      document.getElementById('suggest').hidden = false;
    }
  }

  // "Ullara?" — the site's own recording
  const btn = document.getElementById('ullaraBtn');
  btn.addEventListener('click', () => {
    const clip = new Audio('audio/greetings/are-you-there.m4a');
    btn.classList.add('is-playing');
    const done = () => btn.classList.remove('is-playing');
    clip.addEventListener('ended', done);
    clip.addEventListener('error', done);
    clip.play().catch(done);
  });
});
