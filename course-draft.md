# Tulu course: 10-unit draft

**Status:** draft for review. **All ten units are built on the website** (`unit1.js` to `unit10.js`), following the lessons and exercises below. Units 8, 9 and 10 are the old Reading, Out and About and Culture units, moved and expanded: Unit 8 reads about 40 words from Units 1 to 7, Unit 9 has the days quiz and the good morning and good night wishes, and Unit 10 has the wishes for special days and a course review. The Tuluva mess lesson has moved from Unit 9 into Unit 6.

This plan combines two sources:

- **The live course.** Units 1 to 5 on the website, the word lists in `vocab-data.js`, and `unit1.js` to `unit5.js`. Everything from the live course has a native-speaker recording.
- **The new word list.** `tulu-english-words.md`, from Tulunada Mahathme. It has 197 new words plus 6 case endings, and none of them has a recording yet.

## Key

| Tag | Meaning |
|---|---|
| **Live** | Already on the website, with recordings. Can be reused as it is. |
| **Live, moved** | Already on the website, but in a different unit today. |
| **New** | From the new word list. Needs a recording, and a Tulu speaker should check it. |

Live words are written the way the course spells them today. New words are given in Kannada script with the pronunciation from the word list.

## Exercise types

Every lesson opens with **Learn** cards: tap a card to hear the word and see what it means. Its **Exercises** line then lists the games that follow. Each unit ends with a **Checkpoint**.

These game types already exist in the unit engine (`unit-engine.js`), so a lesson that uses them only needs its word list:

| Game | What the learner does |
|---|---|
| **Match** | Tap a Tulu word, then its meaning. |
| **Drag** | Drag words onto meanings, photos or dot counts. |
| **Listen and pick** | Hear a word, then choose the right one. |
| **Build** | Tap words or pieces in the right order. |
| **Sort** | Put words into two or three groups. |
| **Dialogue** | Role-play a short conversation, choosing each reply. |
| **Quiz** | Answer multiple-choice questions. |
| **Alphabet chart**, **Letter sounds**, **Read** | The Kannada script games used in Unit 8. |
| **Video**, **Proverbs**, **Tongue twisters** | Special lessons for a clip, proverbs or twisters. |

Four new game types would need building:

| New game | Used in | What the learner does |
|---|---|---|
| **Family tree** | Lesson 2.4 | Fill in the empty boxes on a family tree. |
| **Tap the picture** | Unit 4 | Hear a body part, then tap it on a photo. Needs photos of a face, a hand and a whole person. |
| **Price tag** | Lesson 5.5 | Hear a price in Tulu, then tap the matching price tag. |
| **Tense table** | Lesson 7.3 | Fill the missing past, present or future form of a verb. |

A fifth, **Question and answer** (Unit 3 checkpoint: hear a question, pick a sensible reply), can be made from the existing Quiz with recorded questions.

## The 10 units at a glance

| Unit | Title | What the learner can do by the end | Built from |
|---|---|---|---|
| 1 | First Words | Greet people, say yes and no, count to 20 | Live Unit 1, plus a few new words |
| 2 | Me, You and My Family | Talk about themselves and their whole family | Live family words, plus new pronouns and relatives |
| 3 | Asking Questions | Ask who, what, where, when, why and how | Live questions, plus new question words |
| 4 | My Body and Colours | Name parts of the body and describe colours | All new |
| 5 | At the Market | Buy fish, vegetables and fruit, and ask prices up to 1000 | Live market words, plus new produce and numbers |
| 6 | Home and Kitchen | Name rooms and everyday things, cook and order a meal | New house and kitchen words, plus the live mess lesson |
| 7 | Actions and Tenses | Use verbs in the past, present and future, and add case endings | Live simple sentences, plus new verbs, tenses and endings |
| 8 | Reading Tulu | Read Tulu written in the Kannada script | Live Unit 3 |
| 9 | Out and About | Give directions, talk about days, time and weather | Live Unit 5 |
| 10 | Culture and Celebrations | Talk about rituals, festivals and Yakshagana, and give wishes | Live Unit 4, plus new wishes |

**Why this order:**

- **Units 1 to 3** give learners enough to hold a first conversation.
- **Units 4 to 7** grow vocabulary around the learner's own world: body, market, home, actions.
- **Unit 8, reading,** comes after learners know several hundred words, so every word they read is one they already know. The new word list is already in Kannada script, which makes this easy.
- **Units 9 and 10** take learners out into Tulu Nadu: travel, then culture.

**Stories:**

- **Little Red Riding Hood** fits after Unit 2. It uses family, greetings and numbers.
- **Anu's Bisu Holiday** fits after Unit 5, as a reward. It uses market words, places and full sentences.

---

## Unit 1: First Words

**Goal:** greet someone, be polite, say yes and no, and count to 20.

### Lesson 1.1: Greetings (Live)

| Tulu | English |
|---|---|
| Namaskara | Hello / greetings |
| Swagatha | Welcome |
| Bale | Come / welcome |
| Bannaga | Welcome / upon your arrival |
| Saavu | Greetings / bowing to you |
| Yencha ullar? | How are you? |
| Yaan usar ulle | I am fine |
| Yencha undu? | How is it going? |
| Yedde ponna? | Is everything going well? |
| Kushi aand thikaad | Glad to meet you |
| Solmelu | Thank you |
| Barpe | Goodbye |

New, for this lesson: ಎಡ್ಡೆಪ್ಪುಲು, *eDDeppulu*, "Greetings". It's the root of the wishes in Unit 9 and Unit 10.

**Exercises:** **Match** the greetings (live), then **Listen and pick** (live).

### Lesson 1.2: Yes, no and being polite (mixed)

| Tulu | English | Tag |
|---|---|---|
| ಅಂದ್ *and* | Yes | New |
| att / ata | No / isn't it (a statement) | Live |
| ijji / ijja | No / isn't it (something isn't there) | Live |
| Ulai bale | Come in (polite) | Live |
| Ulai bola | Come in (casual) | Live |
| ಬಲ *bala* | Come (casual) | New |
| Kullule | Please sit down | Live |

Teaching point: polite and casual forms (bale and bala, Ulai bale and Ulai bola).

**Exercises:** **Sort** into polite or casual (the live game, moved here from Unit 2), then a **Dialogue** (new script): a guest arrives at the door, and the learner picks *Ulai bale* or *Ulai bola*, then *Kullule*.

### Lesson 1.3: Numbers 1 to 20 (Live)

onji, raDD, mUji, nAl, ain, Aji, El, enma, orumba, patt, pattonji, padiraDD, padimUji, padinAl, padinain, padinAji, padinel, padinenma, padinorumba, irva.

The word list spells 8 as *eDma* and 12 as *padraaD*. Teach the course spelling first and show the other one as "also heard".

**Exercises:** **Drag**: count the dots (live), then **Listen and pick** the number you hear.

### Bonus: Tongue twisters (Live)

The four existing twisters.

**Exercises:** **Tongue twisters** ("Say it with me" pacer), **Match** the twisters, **Build**: twist the order. All live.

### Checkpoint

**Quiz**: the live "Quick quiz", covering greetings, numbers and polite words.

---

## Unit 2: Me, You and My Family

**Goal:** say who you are, talk about other people, and name the whole family.

### Lesson 2.1: I, you, we and they (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಯಾನ್ | I | yaan |
| ಈ | You | ee |
| ಎನ್ನ | My | enna |
| ನಿನ್ನ | Your | ninna |
| ನಿಕಲ್ನ | Your (plural) | nikalna |
| ನಮ್ಮ | Our (including the listener) | namma |
| ಎಂಕಲ್ನ | Our (not including the listener) | enkalna |
| ಆಯೆ | He | aaye |
| ಆಲ್ | She | aal |
| ಆರ್ | He / she (respectful) | aar |
| ಮೇರ್ | He / she (respectful, nearby) | mehr |
| ಅಕುಲು | They | akulu |
| ಮೊಕುಲು | They (nearby) | mokulu |
| ಅಕಲ್ನ | Their | akalna |
| ಮೊಕಲ್ನ | Their (nearby) | mokalna |

Teaching points:

- **Two kinds of "our."** *namma* includes the person you're talking to and *enkalna* doesn't. English has no equivalent, so this is worth its own short game.
- **Near and far forms.** Tulu has separate words for people nearby (*mehr*, *mokulu*).

Tie-in: learners already know *yaan* from "Yaan usar ulle".

**Exercises:** **Match** each pronoun to its meaning, then a **Quiz** on which "our" fits a situation (*namma* or *enkalna*), then **Sort** into near or far (*aar* / *mehr*, *akulu* / *mokulu*).

### Lesson 2.2: Names (Live)

| Tulu | English |
|---|---|
| Erena pudar enchina? | What is your name? (polite) |
| pudar enchine? | What's your name? (casual) |
| Yenna pudar… | My name is… |

Tie-in: *enna* (my) from Lesson 2.1 appears inside "Yenna pudar".

**Exercises:** **Dialogue**: meet someone and introduce yourself, then **Build** "Yenna pudar …" with your own name.

### Lesson 2.3: Close family (Live)

appae (amma) for mother, amme (ayye / poppa) for father, mage (son), magal (daughter), bAlae (child), bAlelu / jOkulu (children), palaye (aNNe) (elder brother), paldi / pali (akka) (elder sister), megye (younger brother), megdi / tangaDi (younger sister), ajje (grandfather), ajji (abba) (grandmother).

**Exercises:** **Drag**: "Who's who?", dropping each word onto the family member (live).

### Lesson 2.4: The wider family (mixed)

These relatives are already live:

| Tulu | English |
|---|---|
| pijje / pijji | Great-grandfather / great-grandmother |
| pulli | Grandchild |
| talli | Great-grandchild |
| kaNDane / kaNDani | Husband |
| boDedi | Wife |
| mAmu / mAme | Father-in-law / paternal uncle |
| mAmi | Mother-in-law / paternal aunt |
| marmaye | Son-in-law / nephew |
| marmal | Daughter-in-law / niece |
| tammala / tammale | Maternal uncle |
| bhAve | Elder brother-in-law / sister's husband |
| nanike / maitine | Younger brother-in-law |
| attai / atyae | Sister-in-law (brother's wife) |
| maitidi | Sister-in-law (husband's sister) |
| arvatte | Nephew |

These are new:

| Tulu | English | Pronunciation |
|---|---|---|
| ದೊಡ್ಡಪ್ಪ / ನೇಲ್ಯಮ್ಮೆರ್ | Father's elder brother | doDDappa / nehlyammer |
| ದೊಡ್ಡಮ್ಮ / ನೇಲ್ಯಪ್ಪೆ | Mother's elder sister | doDDamma / nehlyappe |
| ತಿದ್ದಿ / ಚಿಕ್ಕ / ಎಲ್ಯಮ್ಮೆರ್ | Father's younger brother | tiddi / chikka / elyammer |
| ಚಿಕ್ಕಿ / ಎಲ್ಯಪ್ಪೆ | Mother's younger sister | chikki / elyappe |

These are about family and friends in general, and are live: kuTuma (family), kuTumbadalli (relatives), dOsti (friend), sisTer (friends / well-wishers).

**Exercises:** **Family tree** (new type): fill in the empty boxes. Then **Sort** relatives into mother's side or father's side.

### Checkpoint

**Quiz** mixing pronouns, names and family words.

---

## Unit 3: Asking Questions

**Goal:** ask and answer simple questions.

### Lesson 3.1: Question words (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಏರ್ | Who | ehr |
| ಏರೆಗ್ | To whom | ehreg |
| ದಾದ | What | daada |
| ಒವ್ | Which | ov |
| ಒಲ್ಪ | Where | olpa |
| ಏಪ / ಎದಗ | When | ehpa / edaga |
| ಎಂಚ | How | encha |
| ಒಯ್ಟ್ | In what | oyT |
| ದಾಯೆ | Why | daaye |

Tie-in: *encha* is the start of "Encha ullar?" (How are you?), which learners met in Unit 1.

**Exercises:** **Match** each question word to its meaning, then **Listen and pick**.

### Lesson 3.2: This, that, here and there (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಇಂದು | This | indu |
| ಅವ್ | That | av |
| ಮುಲ್ಪ | Here | mulpa |
| ಅಲ್ಪ | There | alpa |

**Exercises:** **Sort** into near (*indu*, *mulpa*) or far (*av*, *alpa*).

### Lesson 3.3: Everyday questions (Live)

| Tulu | English |
|---|---|
| undu dAde? | What is this? |
| nekk Eth? | How much is this? |
| gaNTae EtAND? | What time is it? |
| Ir dUra pOvondullar? | Where are you going? (polite) |
| vanas aanda? / vaNas aanDa? | Did you have food? |
| Cha aanda? | Did you have tea or coffee? |
| Ullara? | Are you there? |
| encha ulla? | How are you? (casual) |

**Exercises:** **Match**: "Everyday phrases", **Drag**: "Questions & verbs", and the **Dialogue** "At the shop". All live, from today's Unit 2.

### Lesson 3.4: Want and don't want (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಬೋಡು | Want | bohDu |
| ಬೊಡ್ಚಿ | Don't want | boDchi |

To do: write 4 to 6 short example sentences with a Tulu speaker, for instance pairing these words with food from Unit 5.

**Exercises:** **Dialogue**: someone offers you food, and you answer with *bohDu* or *boDchi*.

### Checkpoint

**Question and answer** (new type): hear a question, pick a sensible answer.

---

## Unit 4: My Body and Colours (all new)

**Goal:** name the parts of the body and describe things by colour.

### Lesson 4.1: Head and face

| Tulu | English | Pronunciation |
|---|---|---|
| ತರೆ | Head | tare |
| ಕುಚ್ಚಿ / ಕುಜಲ್ | Hair | kucchi / kujal |
| ಮುಂಡ | Forehead | munDa |
| ಕುರ್ಬು | Eyebrow | kurbu |
| ಕಣ್ಣ್ | Eye | kaNN |
| ಕಣ್ಣರೆಂಕೆ | Eyelid | kaNNarenke |
| ಕೆಬಿ | Ear | kebi |
| ಮೂ೦ಕು | Nose | moonku |
| ಕೆಪ್ಪೆ | Cheek | keppe |
| ಬಿಮ್ಮ | Lip | bimma |
| ಕೂಲಿ / ಪರು | Tooth | kooli / paru |
| ನಾಲಯಿ | Tongue | naalayi |
| ಕೆಕ್ಕಿಲ್ / ಕಂಟೆಲ್ | Neck | kekkil / kanTel |
| ದೊಂಡೆ | Throat | donDe |

**Exercises:** **Tap the picture** (new type): hear *kebi*, tap the ear on a photo of a face. Then **Listen and pick**.

### Lesson 4.2: Hands and fingers

| Tulu | English | Pronunciation |
|---|---|---|
| ಕೈ | Hand | kai |
| ರಟ್ಟೆ | Arm | raTTe |
| ಅಂಗೈ | Palm | angai |
| ಬಿರೆಲ್ | Finger | birel |
| ಕೊಂಬಬಿರೆಲ್ | Thumb | kombabirel |
| ನಡ್ಪತ್ ಬಿರೆಲ್ | Middle finger | naDpat birel |
| ಉಂಗಿಲ ಬಿರೆಲ್ | Ring finger | ungila birel |
| ಕಿನ್ನಿಬಿರೆಲ್ | Little finger | kinnibirel |

**Exercises:** **Tap the picture** on a photo of a hand, then **Match** the five fingers.

### Lesson 4.3: The body

| Tulu | English | Pronunciation |
|---|---|---|
| ತಿಗಲೆ | Chest | tigale |
| ತಿಗಲೆದಗೂಡು | Rib cage | tigaledagooDu |
| ಬೆರಿ | Back | beri |
| ಬೆರಿಮುಲ್ಲು | Spine | berimullu |
| ನಟ್ಟೆಲ್ | Waist | naTTel |
| ಮಟ್ಟೆಲ್ | Lap | maTTel |
| ಕಾರ್ | Leg | kaar |
| ತುಡೆ | Thigh | tuDe |
| ಮೊರಂಪು | Knee | morampu |
| ಪಾದ | Foot | paada |
| ಎಲ್ಕೊಟೆ | Skeleton | elkoTe |

Left out on purpose: the word list's word for "breast" (ಮಿರೆ). It's accurate, but this course is for children. Add it back if you'd rather keep the list complete.

Teaching point: *beri* is the back of the body. *pira* (Unit 9) is "back" as a direction.

**Exercises:** **Tap the picture** on a photo of a whole person, then **Listen and pick**. A short **Quiz** checks *beri* (back of the body) against *pira* (back, the direction).

### Lesson 4.4: Colours

| Tulu | English | Pronunciation |
|---|---|---|
| ಬೊಲ್ದು | White | boldu |
| ಕಪ್ಪು | Black | kappu |
| ಕೆಂಪು | Red | kempu |
| ಮಂಜೊಲು | Yellow | manjolu |
| ಪಚ್ಚೆ | Green | pacche |
| ನೀಲಿ | Blue | neeli |
| ಗುಲಾಬಿ | Pink | gulaabi |

Tie-in: yellow (*manjolu*) and turmeric (*manjol*, Unit 6) are nearly the same word. Learners will enjoy spotting that.

**Exercises:** **Match** each colour name to a colour swatch, then a **Quiz** such as "What colour is a banana?"

### Checkpoint

**Quiz** mixing body parts and colours. The picture games need your own photos of a face, a hand and a whole person, since the site uses no vector illustrations.

---

## Unit 5: At the Market

**Goal:** shop for food, name produce and fish, and ask and understand prices.

### Lesson 5.1: Staples (Live)

| Tulu | English |
|---|---|
| Ari | Raw rice |
| Urpel Ari | Boiled (parboiled) rice |
| Nuji | Broken rice |
| Artha | Flour |
| Baajil | Beaten rice (poha) |
| Bele | Lentils |
| Enme | Cooking oil |
| Nenpu | Ghee |
| Neer | Water |
| Pela | Milk |

**Exercises:** **Match** the staples (live).

### Lesson 5.2: Fish and seafood (Live)

| Tulu | English |
|---|---|
| Meen | Fish |
| Bangude | Mackerel |
| Anjal / Surmai | Kingfish |
| Boothai | Sardines |
| Muru | Reef cod |
| Yetti | Prawns |
| Denji | Crab |
| Noonji | Squid |

**Exercises:** **Listen and pick**, then **Drag** each name onto a photo of the fish.

### Lesson 5.3: Vegetables (mixed)

These vegetables are already live: Ulli / Nirulli (onion), Bollulli (garlic), Inji (ginger), Munchi (chilli), Paji Munchi (green chilli), Kanja Munchi (dried red chilli), Kanchala (bitter gourd), Kumbala (pumpkin), Bende (okra), maNoli (ivy gourd), touthe (cucumber), moolangi (radish), koththambari (coriander), Thev (taro leaves), Padpe (amaranth).

These are new:

| Tulu | English | Pronunciation |
|---|---|---|
| ಕಜಿಪು ನಟ್ಟಿಕಾಯ್ | Vegetable | kajipu naTTikaay |
| ಬಟಾಟೆ | Potato | baTaaTe |
| ಕೆರೆಂಗ್ | Sweet potato | kereng |
| ಬದನೆ | Brinjal | badane |
| ಲತ್ತನೆ / ಲತ್ತಂಡೆ | Long beans | lattane / lattanDe |
| ಇರೆಕೋಸ್ | Cabbage | irekohs |
| ತೆಕ್ಕರೆ | Mangalore cucumber | tekkare |
| ತುರೆ | Bottle gourd | ture |
| ಕರ್ಕು೦ಬುಡ | Ash gourd | karkumbuDa |
| ಪೀರೆ | Ridge gourd | peere |
| ಲಾಂಬು | Mushroom | laambu |
| ತಾರಾಯಿ | Coconut | taaraayi |
| ಬೇವರೆ ತೊಪ್ಪು | Neem leaves | behvare toppu |

**Exercises:** **Match** the vegetables, then **Listen and pick**.

### Lesson 5.4: Fruit (mixed)

These fruits are already live: Pelakaayi (jackfruit), Gua (guava), Booruda (watermelon), Parangi Pelakaayi (papaya or pineapple, depending on the area).

These are new:

| Tulu | English | Pronunciation |
|---|---|---|
| ಆಲಫಲ | Fruits | aalaphala |
| ಕುಕ್ಕು | Mango | kukku |
| ಪಂರ್ದ್ | Banana | parnd |
| ಕಾಯ್ | Raw banana | kaay |
| ಗಂಡ್ ಕಾಯಿ | Papaya | ganD kaayi |
| ನಾರಂಗಾಯ್ | Lemon | naarangaay |
| ದ್ರಾಕ್ಷೆ | Grapes | draakshe |
| ಚಿಕ್ಕು | Chikoo (sapodilla) | chikku |
| ಮುಸುಂಬಿ | Sweet lime | musumbi |
| ಗಜಿಲಪಂರ್ದ್ | Dates | gajilaparnd |
| ನೆಲ್ಲಿಕಾಯ್ | Gooseberry | nellikaay |
| ನೇರೊಲ್ | Jamun (java plum) | nehrol |
| ಈರೋಲ್ | Palm fruit | eerohl |

**Different words for the same thing.** The word list gives a second Tulu word for several things the course already teaches. Show these as "also heard", once a Tulu speaker has checked them:

| English | Course word | Word list |
|---|---|---|
| Jackfruit | Pelakaayi | ಗುಜ್ಜೆ gujje |
| Guava | Gua | ಪೆರಂಗಾಯ್ perangaay |
| Watermelon | Booruda | ಬಚ್ಚ೦ಗಾಯಿ bacchangaayi |
| Pumpkin | Kumbala | ಕೆಂಬುಡೆ kembuDe |
| Ginger | Inji | ಶುಂಠಿ shunThi |
| Pineapple | Parangi Pelakaayi | ಪರೆಂಗಿಪೆಲಕಾಯಿ parengipelakaayi (removed from the list earlier, because it is the same word) |

**Exercises:** **Sort** into vegetable or fruit (covers 5.3 and 5.4), then a short **Quiz** on the "also heard" words, such as gujje for jackfruit.

### Lesson 5.5: Prices and big numbers (mixed)

- **Live:** the tens from 20 to 100 (irva, muppa, nalpa, aiva, ajipa, elpa, enpa, sonpa, nUdu), the question "nekk Eth?" (How much is this?), and the "At the shop" dialogue.
- **New:**

| Tulu | English | Pronunciation |
|---|---|---|
| ಇರ್ನೂದು | 200 | irnoodu |
| ಮುನ್ನೂದು | 300 | munnoodu |
| ನಾಲ್ನೂದು | 400 | naalnoodu |
| ಐನೂದು | 500 | ainoodu |
| ಆಜಿನೂದು | 600 | aajinoodu |
| ಏಲ್ನೂದು | 700 | ehlnoodu |
| ಎಡ್ಮನೂದು | 800 | eDmanoodu |
| ಒರ್೦ಬನೂದು | 900 | orumbanoodu |
| ಸಾರ | 1000 | saara |

Teaching point: the hundreds are built from the numbers 2 to 9 plus *noodu* (hundred), so learners can work most of them out.

**Exercises:** **Price tag** (new type): hear *ainoodu*, tap ₹500. Then a **Dialogue**: haggling at the stall, extending the live "At the shop" script.

### Checkpoint

**Drag**: "At the market" (live), then a **Quiz**. Finishing the unit points the learner to the story *Anu's Bisu Holiday*.

---

## Unit 6: Home and Kitchen

**Goal:** name the parts of a traditional house, talk about cooking, and order a meal.

### Lesson 6.1: The house (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಇಲ್ಲ್ | House | ill |
| ಇಲ್ಲೊಕ್ಕೆಲ್ | Housewarming | illokkel |
| ಪಾಗರ | Compound wall | paagara |
| ಜಾಲ್ | Courtyard | jaal |
| ಜಗಲಿ | Veranda | jagali |
| ಮುಟ್ಟು / ಮುಟ್ಟುಕಲ್ | Stairs | muTTu / muTTukal |
| ತಡ್ಯ | Threshold | taDya |
| ಬಾಕಿಲ್ / ಕಡಿ | Door | baakil / kaDi |
| ದಾರಂದ | Door frame | daaranda |
| ಚಿಲ್ಕ | Latch | chilka |
| ತರ್ಕೋಲು | Key | tarkohlu |
| ಕಂಡಿ | Window | kanDi |
| ಅದೆ | Room | ade |
| ಚಾವಡಿ | Hall | chaavaDi |
| ಅಡ್ಪಿಲ್ | Kitchen | aDpil |
| ನೆಲ | Floor | nela |
| ಅಟ್ಟ | Attic | aTTa |
| ಮಾಡ್ | Roof | maaD |
| ಓಡು / ಓಡಿಲ್ | Roof tile | ohDu / ohDil |
| ಪಕ್ಕಾಸ್ | Rafter | pakkaas |

Culture tie-in: the *chaavaDi* (hall) and the tiled roof are features of the traditional Tulu Nadu *guttu* house. One photo would make this lesson much easier to follow.

**Exercises:** **Drag** the words onto a photo of a traditional house (door, roof, veranda, courtyard).

### Lesson 6.2: Grains and pulses (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ನುಪ್ಪು | Cooked rice | nuppu |
| ರಾಗಿ | Ragi (finger millet) | raagi |
| ಗೋದಿ | Wheat | gohdi |
| ಸಾಗ್ | Sago | saag |
| ಉರ್ದು | Urad dal (black gram) | urdu |
| ಪದೆಂಗಿ | Green gram | padengi |
| ತೊಗರಿ | Toor dal | togari |
| ಕುಡು | Horse gram | kuDu |
| ಅಬರೆ | Field beans | abare |

Teaching point: *Ari* (Unit 5) is raw rice and *nuppu* is cooked rice. English uses one word for both.

**Exercises:** **Match** the grains, then a **Quiz** on *Ari* (raw rice) against *nuppu* (cooked rice).

### Lesson 6.3: The spice box (mixed)

These spices are already live: Uppu (salt), Churki (black pepper), Thore (cumin), Sarsu (mustard seeds), Enme (sesame or cooking oil).

These are new:

| Tulu | English | Pronunciation |
|---|---|---|
| ಮಂಜಲ್ / ಮಂಜೊಲ್ | Turmeric | manjal / manjol |
| ಮೆತ್ತೆ | Fenugreek | mette |
| ದಾಸೆಮಿ | Mustard | daasemi |
| ಸಂಬರ | Coriander | sambara |
| ಇಂಗ್ | Asafoetida | ing |
| ಎದ್ಮೇ | Sesame | edmeh |
| ಬೀಜ | Cashew | beeja |

**Different words for the same thing**, to be checked by a Tulu speaker:

| English | Course word | Word list |
|---|---|---|
| Black pepper | Churki | ಎಡ್ದೆಮುಂಚಿ eDdemunchi |
| Cumin | Thore | ಜೀರ್ಗೆ / ಜೀರ್ದೆರ jeerge / jeerdera |
| Coriander | koththambari | ಸಂಬರ sambara |
| Mustard | Sarsu | ದಾಸೆಮಿ daasemi |

**Exercises:** **Listen and pick**, then **Match** the "also heard" spice words to their course words.

### Lesson 6.4: Cooking (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ದಿಕ್ಕೆಲ್ | Stove | dikkel |
| ಕನಕ್ | Firewood | kanak |
| ಕಜಿಪು | Curry | kajipu |

**Exercises:** **Sort** into cooking things (*dikkel*, *kanak*) or food (*nuppu*, *kajipu*).

### Lesson 6.5: At a Tuluva mess (Live, moved from today's Unit 5)

| Tulu | English |
|---|---|
| Neer Dosa | Thin, lacy rice crêpes |
| Kori Rotti | Chicken curry with crisp rice wafers |
| Bangude Pulimunchi | Mackerel in a sour, spicy masala |
| Urpel Ari | Boiled rice |
| Onji glass neer korle | Please give me a glass of water |
| Vanas bhaari laikeyundu | The food is very tasty |

Practice: the live "Ordering lunch" dialogue.

**Exercises:** **Match** the dishes, then the **Dialogue** "Ordering lunch" (live).

### Checkpoint

**Sort** into house, kitchen or spice box, using the live "Where does it belong?" game, then a **Quiz**.

---

## Unit 7: Actions and Tenses

**Goal:** use common verbs, talk about the past, present and future, and understand case endings.

### Lesson 7.1: Important verbs (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಪೋಲ | Go | pohla |
| ಬಲ | Come | bala |
| ಕುಲ್ದು | Sit | kuldu |
| ಉಂತುದು | Stand | untudu |
| ತೂಲ | See | toola |
| ಮಲ್ಪು | Do | malpu |
| ಪತ್ತ್ | Catch / hold | patt |
| ಬುಡು | Leave | buDu |

Teaching points:

- *patt* means "catch" here, but it is also the number 10. A good "same sound, different meaning" moment.
- *Kullule* (Please sit down, Unit 1) comes from the same root as *kuldu* (sit).

**Exercises:** **Match** the verbs, then **Listen and pick**: hear a command, pick what it means.

### Lesson 7.2: Simple sentences (Live, from today's Unit 2)

| Tulu | English |
|---|---|
| yAn pOpae | I go |
| Aye pOpe | He goes |
| mOlu pOpal | She goes |
| yAn sAleg pOpae | I go to school |
| enkulu dinola pEpar Oduva | We read the newspaper daily |

Teaching point: Tulu puts the verb last (subject, object, verb). Practice with the live "Build the sentence" game.

**Exercises:** **Build** the sentence (live).

### Lesson 7.3: Past, present and future (New)

The pattern for "I": the verb ending changes and the person stays the same.

| Verb | Command | I did (past) | I am doing (now) | I will (future) |
|---|---|---|---|---|
| See | ತೂಲ toola | ತೂತೆ toote | ತೂವೊಂದುಲ್ಲೆ toovondulle | ತೂಪೆ toope |
| Drink | ಪರ್ par | ಪರ್ತೆ parte | ಪರೊಂದುಲ್ಲೆ parondulle | ಪರ್ಪೆ parpe |
| Run | ಬಲ್ಪು balpu | ಬಲ್ತೇ balteh | ಬಲ್ತೊಂದುಲ್ಲೆ baltondulle | ಬಲಿಪುವೆ balipuve |
| Give | ಕೊರು koru | ಕೊರ್ಯೆ korye | ಕೊರೊಂದುಲ್ಲೆ korondulle | ಕೊರ್ಪೆ korpe |
| Dance | ನಲ್ಪು nalpu | ನಲ್ತೆ nalte | ನಲ್ತೊಂದುಲ್ಲೆ naltondulle | ನಲ್ಪ್ವೆ nalpve |
| Keep | ದೀಲ deela | ದೀಯೆ deeye | ದೀವೊಂದುಲ್ಲೆ deevondulle | ದೀಪೆ deepe |

Teaching points:

- **The "now" ending.** Every "now" form ends in *-ondulle*. Learners met *ulle* in "Yaan usar ulle" (I am fine).
- **The future ending.** Most future forms end in *-pe*.
- **A link to culture.** *nalpu* (dance) is related to *nalike* (dance), as in Pili Nalike (Unit 10).

**Exercises:** **Sort** the verb forms into past, now or future, then a **Tense table** (new type): fill the gap, for example *toote* / ___ / *toope*.

### Lesson 7.4: Case endings (New)

Endings added to a noun change what it means in a sentence.

| Ending | Meaning | Example | Pronunciation |
|---|---|---|---|
| -ಎ -e | The one doing it (subject) | ರಾಮೆ | raame (Rama) |
| -ನ್ -n | The one it's done to (object) | ರಾವಣನ್ | raavaNan (Ravana) |
| -ರ್ದ್ -rd | From / by | ರಾಮರ್ದ್ | raamard (by Rama) |
| -ಗ್ -g | To | ರಾವಣಗ್ | raavaNag (to Ravana) |
| -ಅ -a | Of / 's | ಆಯನ | aayana (his) |
| -ಡ್ / ಡ -D / -Da | In / at | ಇಲ್ಲಡ್ | illaD (in the house) |

Tie-ins:

- *sAleg* in "yAn sAleg pOpae" is *sAle* + *-g* (to school).
- *Kudlag pova* (Unit 9) is *Kudla* + *-g* (to Mangaluru).
- *illaD* uses *ill* (house) from Unit 6.

The example names come from the source page. Swapping them for everyday words, such as *ajjig* (to grandmother), would suit children better. A Tulu speaker should check any changes.

**Exercises:** **Build** a word from its pieces (*ill* + *-D* = *illaD*), then a **Quiz**: "Which ending means *to*?"

### Checkpoint

**Quiz** mixing verbs, tenses and endings, then **Build** two or three full sentences.

---

## Unit 8: Reading Tulu (Live, today's Unit 3)

**Goal:** read Tulu printed in the Kannada script.

- **Lesson 8.1: Vowels.** The live vowel chart and letter sounds. Exercises: **Alphabet chart** and **Letter sounds** (live).
- **Lesson 8.2: Consonants.** The live consonant chart, letter sounds and "Find the letter". Exercises: **Alphabet chart**, **Letter sounds** and **Quiz**: "Find the letter" (live).
- **Lesson 8.3: Words you already know.** Expand this from 10 words to about 40, drawn from Units 1 to 7. Every new word in this plan already comes in Kannada script (for example ತರೆ, ಇಲ್ಲ್, ಕೆಂಪು, ಕುಕ್ಕು), so this costs nothing to write. Exercises: **Read** the words (live game, with more words).
- **Lesson 8.4: Signboards and menus.** The live lesson. Consider adding fruit and vegetable names from Unit 5 as "market signs". Exercises: **Read** the signboards (live).
- **Bonus: Proverbs.** The live lesson: five proverbs and a meaning quiz. Exercises: **Proverbs** and **Quiz**: "What does it mean?" (live).

Link from this unit to the Tulu Lipi page for learners who want the traditional Tigalari-based script.

---

## Unit 9: Out and About (Live, today's Unit 5, without the mess lesson)

**Goal:** find the way, take an auto-rickshaw, and talk about days, time and weather.

### Lesson 9.1: Directions and places (Live)

| Tulu | English |
|---|---|
| edoru | Forward / straight on |
| pira | Back |
| tenta | Left |
| balatha | Right |
| kadal | Sea / beach |
| ooru | Town / village |
| angadi | Shop |
| maarga | Road |

Tie-in: *alpa* and *mulpa* (there and here, Unit 3) fit naturally into direction practice.

**Exercises:** **Match** the directions (live).

### Lesson 9.2: Taking an auto-rickshaw (Live)

| Tulu | English |
|---|---|
| Ir dUra pOvondullar? | Where are you going? |
| Kudlag pova | Let's go to Mangaluru |
| edoru nilpisi | Stop up ahead |

**Exercises:** **Dialogue**: taking an auto-rickshaw (live).

### Lesson 9.3: Days of the week (Live)

| Tulu | English |
|---|---|
| Aitara | Sunday |
| Somara | Monday |
| Angare | Tuesday |
| Budara | Wednesday |
| Gurvara | Thursday |
| Sukrara | Friday |
| Sanyara | Saturday |

**Exercises:** **Match** the days, then a **Quiz** such as "Which day comes after *Somara*?"

### Lesson 9.4: Times of day and wishes (mixed)

These times of day are live: kandele (morning), madhyana (afternoon), bayya (evening), raatri (night).

These wishes are new:

| Tulu | English | Pronunciation |
|---|---|---|
| ಪುಲ್ಯಕಾಂಡೆದ ಎಡ್ಡೆಪ್ಪುಲು | Good morning | pulyakaanDeda eDDeppulu |
| ರಾತ್ರೆದ ಎಡ್ಡೆಪ್ಪುಲು / ತಿರ್ಲ್ ದಿರ್ಲ್ | Good night | raatreda eDDeppulu / tirl dirl |

Tie-in: *raatreda* in "Good night" comes from *raatri* (night), taught in the same lesson.

**Exercises:** **Sort**: "Days, times or weather?" (live, covers 9.3 to 9.5), then a **Quiz** on the wishes: "It's bedtime. What do you say?"

### Lesson 9.5: Weather (Live)

| Tulu | English |
|---|---|
| barsa | Rain |
| bisilu | Sunshine / heat |
| chali | Cold |

**Exercises:** Included in the 9.4 sorting game, plus **Listen and pick**.

### Bonus: Coastal slang (Live)

| Tulu | English |
|---|---|
| Maare | Friend / mate |
| Khanditha | Definitely |
| Bombaat | Awesome |
| Gottunda? | Do you get it? |
| Andaa? | Is that so? |
| Chindi | Fantastic |

Today the course has a "Coastal slang" bonus in both Unit 2 and Unit 5. This plan merges them into this one.

**Exercises:** **Match** the slang (live).

### Checkpoint

**Quiz**: the live "Quick quiz".

---

## Unit 10: Culture and Celebrations (Live, today's Unit 4)

**Goal:** understand and use the words of Tulu Nadu's rituals, festivals and theatre, and give wishes for special days.

### Lesson 10.1: Ritual words (Live)

| Tulu | English |
|---|---|
| daiva | A local deity or ancestral spirit |
| bhoota | Spirit (another word for daiva) |
| sthana | The shrine where a Kola is held |
| paddana | A sung oral epic |
| naga kallu | Naga stones |
| naga bana | A sacred grove of naga stones |
| nagamandala | The multi-day serpent ceremony |

**Exercises:** **Match** the ritual words (live).

### Lesson 10.2: Festivals and food (Live)

| Tulu | English |
|---|---|
| Bisu Parba | The Tulu New Year |
| bisu kanni | The lucky first sight of the New Year |
| Aati | The monsoon month |
| Aati Kalenja | A folk performer who visits homes in Aati |
| pili | Tiger |
| nalike | Dance |
| taase | The drums played for Pili Nalike |
| kori | Chicken curry |
| rotti | Thin, crisp rice wafers |

**Exercises:** **Drag**: festivals and food (live).

### Lesson 10.3: On the Yakshagana stage (Live)

| Tulu | English |
|---|---|
| mela | A Yakshagana troupe |
| himmela | The musicians, seated behind |
| mummela | The actors, dancing in front |
| Bhagavata | The lead singer who narrates |
| chende | A loud, high cylindrical drum |
| maddale | A barrel drum |
| prasanga | A traditional Yakshagana play |

**Exercises:** **Match** the stage words (live).

### Lesson 10.4: Wishes for special days (New)

| Tulu | English | Pronunciation |
|---|---|---|
| ಪುಟ್ಟು ಪರ್ಬದ ಎಡ್ಡೆಪ್ಪುಲು | Happy birthday | puTTu parbada eDDeppulu |
| ಮದ್ಮೆದ ದಿನತ್ತ ಎಡ್ಡೆಪ್ಪುಲು | Happy wedding anniversary | madmeda dinatta eDDeppulu |

Tie-ins:

- *parba* (festival) is the same word as in *Bisu Parba*. A birthday is a "birth festival".
- *illokkel* (housewarming, Unit 6) also belongs here.
- A proposed extra wish, "Happy Bisu", would need checking with a Tulu speaker.

**Exercises:** **Match** each wish to its occasion, then a **Dialogue**: it's a friend's birthday, or a housewarming.

### Bonus: Paddana listening (Live)

The YouTube clip of Divakara parava, sung by Vandana Rai Karkala.

**Exercises:** **Video**: the clip, with a short listening note (live).

### Final checkpoint

The live "Where does it belong?" sorting game and the culture quiz. This could also serve as an end-of-course quiz across all 10 units.

---

## What this plan needs before it can go live

### 1. Recordings

| Unit | New items to record |
|---|---|
| 1 | 3 (eDDeppulu, and, bala) |
| 2 | 19 (15 pronouns, 4 relatives) |
| 3 | 15 (question words, this/that, want) |
| 4 | 40 (33 body parts, 7 colours) |
| 5 | 35 (13 vegetables, 13 fruit, 9 numbers), plus 5 "also heard" words if you keep them |
| 6 | 39 (20 house, 9 grains, 7 spices, 3 cooking), plus 2 "also heard" words |
| 7 | 36 (7 verbs, since *bala* is already in Unit 1; 23 tense forms, since *toola* is in both tables; 6 case-ending examples) |
| 8 | None |
| 9 | 2 (good morning, good night) |
| 10 | 2 (birthday, anniversary) |

That's roughly 190 new recordings in total. Units 8 to 10 are almost entirely ready now.

### 2. A check by a Tulu speaker

- **Pronunciations.** Every pronunciation in the new word list was worked out from the Kannada spelling. The source page didn't give any.
- **"Also heard" words.** The pairs listed in Units 5 and 6 (gujje, perangaay, bacchangaayi, kembuDe, shunThi, eDdemunchi, jeerge, sambara, daasemi). Are these regional words, or does one of them need correcting?
- **Spellings that don't agree:**
  - 8 is *enma* in the course but *eDma* in the word list.
  - 12 is *padiraDD* in the course but *padraaD* in the word list.
  - Milk is *Pela* in the course but *per* in the tongue twister.
- **Example sentences.** These still need to be written for "want" and "don't want" (Unit 3) and for the case endings (Unit 7).

### 3. Website changes

- **Saved progress uses fixed unit names.** Progress, XP and the unit-completion records in Supabase are tied to `unit-1` to `unit-5`. Reordering would move today's Unit 3 to 8, Unit 4 to 10 and Unit 5 to 9. Two ways to handle this:
  - Keep each unit's internal key (for example `unit-3`) and change only its number and position on the page.
  - Or move learners' saved progress to the new keys.

  The new units need new keys and XP amounts added to `complete_unit` in Supabase.
- **Moved content.** The mess lesson moves from Unit 5 to Unit 6, and the two coastal slang bonuses become one.
- **Photos.** Unit 4 needs a body picture and Unit 6 a house picture. They must be photos or supplied images, not vector illustrations.
