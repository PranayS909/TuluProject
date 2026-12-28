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
