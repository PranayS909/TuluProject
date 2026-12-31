/* ===================================================================
   STORIES — the list shown on the homepage and the dashboard.
   To add a story: give it a page (like story.html), a picture, its
   number of levels, and the localStorage keys its page uses to
   remember progress. It then appears in both places.
=================================================================== */
const STORIES = [
  {
    title: "Little Red Riding Hood",
    desc: "Listen along as more and more English words turn into Tulu.",
    href: "story.html",
    image: "images/red-riding-hood.png",
    levels: 5,
    progressKey: "tuluStoryUnlocked", // highest level unlocked, set by story.js
    visitedKey: "tuluStoryLevel",     // set as soon as the story is opened
  },
  {
    title: "Anu’s Bisu Holiday",
    desc: "A Tulu New Year by the sea, with whole conversations switching to Tulu.",
    href: "story-bisu.html",
    image: "images/anus-bisu-holiday.jpg",
    photo: true, // a full-frame picture: fills its frame (cut-out illustrations sit on white)
    levels: 5,
    progressKey: "tuluBisuStoryUnlocked", // STORY_KEYS in story-bisu-data.js
    visitedKey: "tuluBisuStoryLevel",
  },
];

// How far the learner has got on this device: 0 = not opened yet,
// otherwise the highest level unlocked (at least 1 once opened).
function storyProgress(story) {
  try {
    const unlocked = Number(localStorage.getItem(story.progressKey)) || 0;
    const opened = story.visitedKey && localStorage.getItem(story.visitedKey) !== null;
    return Math.min(story.levels, Math.max(unlocked, opened ? 1 : 0));
  } catch (e) {
    return 0; // storage blocked
  }
}

// Draws one card per story, with this device's progress, then a "coming
// soon" card. Used by the homepage and the dashboard.
function renderStoryCards(grid) {
  grid.classList.toggle('has-many', STORIES.length > 1);
  STORIES.forEach(story => {
    const reached = storyProgress(story);
    const card = document.createElement('a');
    card.className = 'story-card card card-link';
    card.href = story.href;
    card.innerHTML = `
      <div class="story-card-media${story.photo ? ' story-card-media--photo' : ''}"><img src="${story.image}" alt="" loading="lazy"></div>
      <div class="story-card-body">
        <h3>${story.title}</h3>
        <p>${story.desc}</p>
        <span class="story-card-progress">
          <span class="story-card-bar" aria-hidden="true"><span style="width:${(reached / story.levels) * 100}%"></span></span>
          ${reached ? `Level ${reached} of ${story.levels} unlocked` : `${story.levels} levels`}
        </span>
        <span class="btn ${reached ? 'btn-dark' : 'btn-primary'} story-card-btn">${reached ? 'Continue' : 'Start the story'} <span class="arr" aria-hidden="true">→</span></span>
      </div>
    `;
    grid.appendChild(card);
  });

  const soon = document.createElement('div');
  soon.className = 'story-card story-card--soon';
  soon.innerHTML = '<p class="num">More soon</p><h3>More stories are on the way.</h3><p>New stories will appear here as they are recorded.</p>';
  grid.appendChild(soon);
}
