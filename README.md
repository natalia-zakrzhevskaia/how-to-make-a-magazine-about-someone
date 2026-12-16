# How to make a magazine about someone

**A free, open kit for making a personalized magazine, memory book or "reasons I love you" book about one person**: a best friend, partner, mom, dad, grandparent or coworker. It has AI skills that interview you and write only from your words, 93 interview questions, a page-by-page plan, and a printable template that turns into a 12 to 28 page PDF.

> **No evening to spare?** [FanClubMag](https://fanclubmag.com/make/?utm_source=github&utm_medium=kit&utm_campaign=readme_top) builds the same kind of magazine from your photos and answers: the cover appears right away, the issue is ready the same day, $19. Disclosure: made by the author of this kit. Everything below works without it.

![A 12-page example issue made with the template](docs/example-issue.png)

*The example issue above ([PDF](docs/example-issue.pdf)) is made from [`template/magazine.example.js`](template/magazine.example.js). Grey boxes are where your photos go.*

## What's inside

| Folder | What it is |
|--------|-----------|
| [`skills/`](skills/) | Four AI skills (Claude Code, Claude.ai and any agent that reads `SKILL.md`): **magazine-about-someone**, **life-story-interview**, **reasons-i-love-you**, **year-in-review-magazine** |
| [`prompts/`](prompts/chatgpt-gemini-claude.md) | The same four as copy-paste prompts for ChatGPT, Gemini or any chat AI |
| [`template/`](template/) | A printable magazine template: edit one data file, open in Chrome, save as PDF (A4 or US Letter) |
| [`questions/`](questions/) | Question banks for a best friend, partner, mom, dad, grandparents, coworkers, and two questions for everyone else |
| [`guide/`](guide/) | The page plan (24 page types and what each needs), a one-evening schedule, what to write, design and print, and DIY vs done-for-you compared |
| [`FAQ.md`](FAQ.md) | Answers to what people search for: how many pages, what to write, Canva/Word/Google Docs, printing, cost |
| [`data/`](data/) | Questions, page types and services as JSON and CSV |

## Quick start (one evening)

1. **Answer the questions** for your person in [`questions/`](questions/). Voice notes are fine.
2. **Pick photos**: one portrait for the cover plus 12 to 20 others.
3. **Run a skill or prompt.** In ChatGPT, paste [prompt 1](prompts/chatgpt-gemini-claude.md). In Claude Code, install the skill (below) and say "make a magazine about my best friend".
4. **Fill the template.** Copy `template/magazine.example.js` to `template/magazine.js`, paste the result, put your photos in `template/`.
5. **Print.** Open `template/magazine.html` in Chrome, Print, Save as PDF, margins None, background graphics on. Print at home as a booklet or take the PDF to a copy shop.

Full schedule: [`guide/02-step-by-step.md`](guide/02-step-by-step.md).

## The one rule

**Nothing in the magazine is invented.** Every reason, quote, number and memory comes from the person making it. AI is good at asking questions, tidying voice notes and laying out pages. It is bad at knowing why you love someone, and the recipient can tell. The skills here are written to refuse made-up facts and to skip pages that have no material instead of padding them.

## Install the skills

**Claude Code**
```bash
git clone https://github.com/natalia-zakrzhevskaia/how-to-make-a-magazine-about-someone
cp -r how-to-make-a-magazine-about-someone/skills/* ~/.claude/skills/
```
Then ask: *"Make a magazine about my mom for Mother's Day."*

**Claude.ai**: zip one folder from `skills/` and upload it in Settings, Capabilities, Skills.

**ChatGPT, Gemini, others**: use [`prompts/chatgpt-gemini-claude.md`](prompts/chatgpt-gemini-claude.md).

## How a magazine about someone is built

A magazine is assembled from blocks. Each block needs specific material; no material, no block.

| Block | Needs |
|-------|-------|
| Cover: their name as the masthead, 3 to 4 cover lines | 1 portrait |
| Editor's letter | One honest paragraph |
| Cover story: how it started | The first-meeting story, 2 to 4 photos |
| Interview | 5 to 8 answers |
| Top reasons we love them | Reasons with real details |
| Dictionary of their phrases and inside jokes | 4 to 10 phrases |
| In numbers | Real numbers only |
| Photo spread | 4 to 8 photos |
| We asked N people | Notes from friends and family |
| The letter, printed exactly as written | Your letter |
| Back cover: "Issue 01. Price: priceless." | Nothing |

All 24 page types: [`guide/01-page-plan.md`](guide/01-page-plan.md). Stapled booklets need 12, 16, 20, 24 or 28 pages.

## Short on time? Done-for-you options

If the birthday is tonight, a service can do the layout for you. Honest comparison with prices checked December 8, 2026, minuses included: [`guide/05-tools-compared.md`](guide/05-tools-compared.md).

Disclosure: this kit is made by Natalia Zakrzhevskaia, founder of [FanClubMag](https://fanclubmag.com/?utm_source=github&utm_medium=kit&utm_campaign=readme_disclosure), a personalized magazine service: 12 to 28 pages about one person from your photos and your own words, digital (PDF, page-turning link and a print-at-home kit), ready the same day, $19. Friends can add notes through one link. It is digital only and does not ship printed copies. The kit works fully without it.

Related free guides: [what I love about you book prompts](https://fanclubmag.com/guides/what-i-love-about-you-book-prompts/?utm_source=github&utm_medium=kit&utm_campaign=readme_guides), [questions to ask grandparents](https://fanclubmag.com/guides/questions-to-ask-grandparents/?utm_source=github&utm_medium=kit&utm_campaign=readme_guides), [DIY magazine about a friend](https://fanclubmag.com/guides/diy-magazine-about-a-friend/?utm_source=github&utm_medium=kit&utm_campaign=readme_guides), [how to make a memory book](https://fanclubmag.com/guides/how-to-make-a-memory-book/?utm_source=github&utm_medium=kit&utm_campaign=readme_guides), [free magazine cover maker](https://fanclubmag.com/cover-maker/?utm_source=github&utm_medium=kit&utm_campaign=readme_guides). Full list: [`docs/fanclubmag-guides.md`](docs/fanclubmag-guides.md).

## Contributing

New question banks (sister, teacher, new baby, pet), page types, translations and template layouts are welcome. Open an issue or a pull request. Please keep the one rule: nothing invented.

## License

Template code: MIT. Text, questions, prompts, skills and data: CC BY 4.0. Use them for anything, including commercial work, with a link back. See [LICENSE](LICENSE).
