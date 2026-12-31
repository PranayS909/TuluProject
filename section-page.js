/* ===================================================================
   SECTION PAGES — language, land, culture, tools, lessons and faq.html,
   for signed-in learners, who don't see the homepage. Each one takes its
   sections (data-sections on <main>) from index.html, so the words live in
   one place. Visitors are sent to the same section of the homepage.
   Loads in the head, after account-nav.js; script.js does the rest.
=================================================================== */
const SECTION_FOR_PAGE = { lessons:'course' }; // where the page and section names differ

(() => {
  if (TuluAccountNav.isSignedIn()) return;
  const page = location.pathname.split('/').pop().replace(/\.html$/, '');
  location.replace('index.html#' + (SECTION_FOR_PAGE[page] || page));
})();

document.addEventListener('DOMContentLoaded', async () => {
  if (!TuluAccountNav.isSignedIn()) return;
  const main = document.getElementById('sectionPage');
  const loading = document.getElementById('sectionLoading');
  try {
    const res = await fetch('index.html');
    if (!res.ok) throw new Error(`index.html: ${res.status}`);
    const home = new DOMParser().parseFromString(await res.text(), 'text/html');

    const sections = main.dataset.sections.split(' ').map(id => {
      const section = home.getElementById(id);
      if (!section) throw new Error(`index.html has no #${id}`);
      return section;
    });
    // The first heading is this page's title. It stays an <h2> so it keeps
    // its styling, but screen readers are told it's the main heading.
    const title = sections[0].querySelector('h2');
    if (title){ title.setAttribute('role', 'heading'); title.setAttribute('aria-level', '1'); }
    sections.forEach(section => {
      section.querySelectorAll('a[href^="#"]').forEach(a => a.setAttribute('href', 'index.html' + a.getAttribute('href')));
      main.append(document.adoptNode(section));
    });
    loading.remove();

    // from script.js; each does nothing if its section isn't here
    initCourse();
    initSceneAudio();
    initReveal();
  } catch (err){
    console.warn('Could not load this page:', err.message || err);
    loading.innerHTML = '<p>We couldn\'t load this page.</p><button type="button" class="btn">Try again</button>';
    loading.querySelector('button').addEventListener('click', () => location.reload());
  }
});
