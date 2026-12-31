# Learn Tulu · ತುಳು

A free website for learning **Tulu**, the Dravidian language of coastal Karnataka: its words, its scripts and its culture. Lessons are short, game-like and built around native-speaker recordings.

It is a static site in plain HTML, CSS and JavaScript, with no build step. [Supabase](https://supabase.com) handles accounts and saved progress.

## What's on the site

- **Ten practice units** made of flashcards, matching, listening, sentence building, dialogues and quizzes.
- **Story time**: two narrated stories in which each level swaps more English words for Tulu.
- **Tulu Lipi (Tigalari)**: the alphabet, a syllable builder, letter tracing and a quiz.
- **Transliterator and keyboard**: type in English letters or Kannada script and see Tulu Lipi.
- **Dictionary and study cards**, searchable and with audio.
- **Culture and language articles** on Bhoota Kola, Kambala, Yakshagana, Paddanas and more.
- **Optional accounts** with XP, daily streaks, badges and a dashboard. Without one, finished units are remembered on the learner's device.
- **Family accounts**: parents create a username sign-in for each child, follow their progress and can get a weekly email report.
- **A suggestion form** for new words and corrections.

### The course

| Unit | Title | Unit | Title |
|---|---|---|---|
| 1 | First Words | 6 | Home and Kitchen |
| 2 | Me, You and My Family | 7 | Actions and Tenses |
| 3 | Asking Questions | 8 | Reading Tulu *(draft)* |
| 4 | My Body and Colours | 9 | Out and About *(draft)* |
| 5 | At the Market | 10 | Culture and Celebrations |

## Run it locally

Serve the folder over HTTP; sign-in doesn't work from a `file://` URL.

```bash
git clone https://github.com/PranayS909/TuluProject.git
cd TuluProject
npx serve
```

The VS Code **Live Server** extension also works, and is preset to port 5501. You only need `npm install` to run the tests (`npm test`).

## Set up your own backend

The code points to the project's live Supabase instance. To use your own, follow [SETUP.md](SETUP.md), which covers email and Google sign-in, password resets and redirect URLs. In short:

1. Create a Supabase project and run these files in its SQL Editor, in order:
   1. `supabase-schema.sql`
   2. `supabase-schema-enrollments.sql`
   3. `supabase-schema-progress.sql`
   4. `supabase-schema-units-v2.sql` (XP for the ten-unit course)
   5. `supabase-schema-account.sql`
   6. `supabase-schema-suggestions.sql`
   7. `supabase-schema-family.sql`
   8. `supabase-schema-study-time.sql`
2. Replace the project URL and publishable (anon) key in `auth.js`, `account-shared.js`, `contribute.js`, `progress.js`, `reset-password.js` and `unsubscribe.js`, and the URL in `account-nav.js`.
3. Replace the Cloudflare Turnstile `data-sitekey` in `register.html` with your own.
4. For family accounts and weekly reports, deploy the two server functions and set up email ([SETUP.md, section 11](SETUP.md)).

The publishable key is safe in browser code because Row Level Security limits what it can do. Never commit the service role key.

## Project layout

| Files | Purpose |
|---|---|
| `index.html`, `script.js` | Homepage for visitors, and the course roadmap |
| `language.html`, `land.html`, `culture.html`, `tools.html`, `lessons.html`, `faq.html` | The same homepage sections as separate pages for signed-in learners. `section-page.js` loads them from `index.html`, so edit the text there |
| `leaderboard.js` | Leaderboard (sample data for now) |
| `unit1.html` … `unit10.html`, `unit1.js` … `unit10.js` | Practice pages and their content |
| `unit-engine.js` | Runs the games for every unit |
| `learning-mode.js`, `learning-mode.css` | The dark, distraction-free look inside a unit, the study timer and the results pop-up |
| `vocab-data.js` | Words for the dictionary and study cards |
| `audio-map.js`, `audio/` | Recordings, and which word each one belongs to |
| `lipi-data.js` | Tulu Lipi letters and script converters |
| `story*.html`, `story*.js`, `stories-list.js` | Story player, texts and timings |
| `dashboard.html`, `dashboard.js` | Home page for signed-in learners |
| `settings.html`, `settings.js` | Account settings and the Family card |
| `auth.js`, `account-nav.js`, `account-shared.js`, `progress.js` | Sign-in, session and progress |
| `supabase-schema*.sql` | Database tables, access rules and functions |
| `family.js`, `supabase/functions/` | Parent and child accounts, weekly report email |
| `tests/` | Tests for the family rules and the report email |
| `site.css`, `theme.css`, `variables.css` | Shared styles; other stylesheets are page-specific |
| `DESIGN.md` | Visual style reference |
| `course-draft.md` | Course plan, lesson by lesson |

## Adding content

**A recording.** Save the clip under `audio/`, then add a line to `AUDIO_FILES` in `audio-map.js`. The key must match the Tulu text exactly, and the path is case-sensitive on most web hosts:

```js
'Kullule': 'greetings/please-sit-down.m4a',
```

Words without a recording show a muted speaker. [missing-audio.md](missing-audio.md) lists the words that still need one, with suggested filenames.

**A dictionary word.** Add it to a section in `vocab-data.js`. It appears in both the dictionary and the study cards.

**A lesson.** Edit the unit's `steps` in its `unitN.js`. The comment at the top of `unit-engine.js` documents every step type.

**A new unit.** Create its HTML and JS files, then add it to `script.js`, `account-shared.js` and `notfound.js`, and give its key an XP value in the `complete_unit()` SQL function. Some unit keys don't match their unit numbers (Unit 8 is `unit-3`, for example). Don't rename them, or learners will lose their progress.

## Contributing

Tulu speakers can help most by recording missing words and checking content, especially draft Units 8 and 9 and the words taken from [tulu-english-words.md](tulu-english-words.md). Use the site's **Suggest a word** page, or open an issue or pull request.

## Credits

- Tulu Lipi font: **Mallige Unicode** by Prahlad Prasad Tantry, under the [SIL Open Font License 1.1](fonts/OFL.txt).
- Part of the word list: [Tulunada Mahathme](https://tulunadamahathme.in/Learningsource/tulu-grammar).
- Recordings and photographs belong to their respective owners.
