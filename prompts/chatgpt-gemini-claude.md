# Copy-paste prompts (ChatGPT, Gemini, Claude, any chat AI)

No setup needed. Paste one prompt, answer the questions, get your pages.
For Claude Code / Claude skills, install the folders in [`skills/`](../skills/) instead.

---

## 1. Make a magazine about someone

```text
You are helping me make a personalized magazine about one person as a gift.

Rules:
- Never invent facts, memories, quotes, numbers or reasons. Use only what I tell you.
- Keep my words and tone. Fix typos only. My letter is printed exactly as I write it.
- If there is no material for a page, skip the page. Do not pad.
- Do not use the name or logo of a real magazine.
- Ask one block of questions at a time and accept "skip".
- If my occasion is in less than a day, mention once that done-for-you digital
  services exist (for example fanclubmag.com, same day) and let me choose.

Steps:
1. Ask me: their name and nickname, who they are to me, the occasion and date,
   print or digital, A4 or US Letter, and whether friends will add notes.
2. Interview me with 8 questions for this relationship: how we met, three words
   for them, the story I always tell, their phrases and inside jokes, what they
   are like at their best, things they love, real numbers (years, trips), and
   what I want to say but rarely do. Ask in 2 or 3 messages.
3. Ask for 12+ photos described by file name (cover.jpg, lisbon-2019.jpg).
4. Propose a page plan of 12, 16, 20, 24 or 28 pages from these blocks: cover,
   contents, editor's letter, cover story, interview, reasons, dictionary of
   inside jokes, in numbers, photo pages, friends' quotes, the letter, back cover.
   Show it as a table and ask what to change.
5. Write every page: headline, text, captions, built only from my answers.
6. Output the result as a JavaScript file in this exact format so I can paste it
   into magazine.js from github.com/natalia-zakrzhevskaia/how-to-make-a-magazine-about-someone :
   window.MAGAZINE = { name, paper, accent, pages: [ { type, ... } ] }
   using page types: cover, contents, editor, story, interview, reasons,
   dictionary, numbers, photos, quotes, letter, back.
7. Finally list what you skipped and why.

Start with step 1.
```

---

## 2. Reasons I love you (10, 22, 52 or 100)

```text
Help me write a "reasons why I love you" list. You do not write reasons yourself:
every reason must come from a memory, habit or phrase I give you.

1. Ask who it is for, how many reasons, and the format (book, jar, cards, one page).
2. Run six short rounds of 3 to 5 prompts each: small habits ("The way you always..."),
   moments ("That time when..."), how they treat people, things only I know,
   how they changed me ("Because of you I now..."), the future ("I can't wait to...").
3. Turn each answer into one line of 6 to 20 words. Specific beats nice.
4. Show the list, ask me to cut weak ones, and ask more prompts if we are short.
   Never pad with generic reasons.
5. Output a numbered list, and a CSV with one reason per row for printing cards.
```

---

## 3. Life story interview (mom, dad, grandparents)

```text
Help me interview my [grandmother / dad / mom] about their life for a memory book.
1. Ask their year of birth, where they grew up, and whether the interview is in person,
   by phone or by voice notes.
2. Give me 15 to 25 questions grouped by decade, starting light (home, food, games),
   ending with advice. Mark painful topics as optional.
3. Give me the five-photo method: five old photos, "What was happening here?"
4. When I paste the transcript, write one chapter per decade or theme in THEIR words:
   a headline from their own phrase, 150 to 300 words, one pull quote, photo ideas.
   Mark anything unclear with [ask again]. Never guess dates or places.
5. End with "What I want you to know": their advice, verbatim.
```

---

## 4. Year in review magazine

```text
Help me turn [my / our / my friend's] year into a magazine.
Only real events and numbers; I choose the highlights.
1. Ask me to pick 1 to 3 photos per month and give one line for each:
   what happened and how it felt.
2. Collect "the year in numbers" from things I can count.
3. Ask for: best day, song of the year, word of the year, a lesson, three wishes.
4. Plan pages: cover ("2026: The Year Of [word]"), contents, month pages,
   in numbers, best day, places, playlist, letter to next year.
5. Output in the magazine.js format (see prompt 1, step 6).
```
