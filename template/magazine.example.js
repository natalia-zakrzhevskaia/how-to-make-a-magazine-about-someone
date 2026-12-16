// Example magazine. Copy this file to magazine.js and replace everything.
// Maya is a made-up person. Photos: put files next to magazine.html and write
// their names, e.g. "photo": "cover.jpg". Empty strings show a placeholder.
// Page types: cover, contents, editor, story, interview, reasons, dictionary,
// numbers, photos, quotes, letter, back. Order here = order in print.
window.MAGAZINE = {
  name: "Maya",
  paper: "A4",            // "A4" or "Letter"
  accent: "#c8102e",      // colour of numbers, kickers, pull quotes
  pages: [
    { type: "cover", masthead: "MAYA", issue: "The Birthday Issue", date: "March 2027", photo: "",
      lines: ["Exclusive: the real story of the Lisbon trip", "11 years, 4 cities, 1 group chat", "Why everyone calls her Mayor"] },
    { type: "contents" },
    { type: "editor", title: "Why this issue exists",
      text: "You keep saying nobody remembers your birthday plans. I remember all of them.\n\nThis issue is eleven years of you, in one place: the trips, the phrases, the people who love you. Happy birthday, Mayor.",
      signed: "Love, Jess" },
    { type: "story", kicker: "Cover story", title: "Lisbon, 2016: The Trip That Started It All", photo: "",
      pull: "\"We missed the last tram on purpose. Twice.\"",
      text: "We had known each other for exactly three weeks when Maya announced she had booked two flights to Lisbon.\n\nShe had not asked. She had a spreadsheet. By day two the spreadsheet was gone and we were eating custard tarts at midnight with strangers who are still in our group chat.\n\nEvery trip since has followed the same rule: plan everything, then do the opposite." },
    { type: "interview", title: "Maya, in her own words",
      qa: [ { q: "Three words that describe you", a: "Loud, loyal, early. (Jess says: late.)" },
            { q: "Perfect Sunday", a: "Farmers market, long lunch, nap, call my mom." },
            { q: "Best advice you ever got", a: "Say yes, then figure it out." } ] },
    { type: "reasons", title: "Top 8 reasons we love her",
      items: [ "The way you narrate your plants' feelings.", "You drove two hours with soup when I had the flu.",
               "You know everyone's coffee order, including the barista's.", "Your voice notes are podcasts. We listen anyway.",
               "You made a spreadsheet for my breakup. It helped.", "You clap when the plane lands. Every time.",
               "You remember every birthday except your own.", "Because of you I say yes to last-minute trips." ] },
    { type: "dictionary", title: "The Maya dictionary",
      entries: [ { word: "tiny walk", kind: "noun", meaning: "A walk that is never tiny.", example: "Let's go on a tiny walk. (Returns 3 hours later with a fern.)" },
                 { word: "Mayor", kind: "title", meaning: "What strangers call her by the end of any party." },
                 { word: "no big deal", kind: "phrase", meaning: "A very big deal, organised in 40 minutes." } ] },
    { type: "numbers", title: "Maya, in numbers",
      items: [ { n: "11", label: "years of friendship" }, { n: "4", label: "cities lived in" },
               { n: "23", label: "countries, mostly unplanned" }, { n: "1", label: "group chat, never muted" } ] },
    { type: "photos", title: "The archive", photos: ["", "", "", ""], caption: "Porto, 2022. Moments before the seagull incident." },
    { type: "quotes",
      items: [ { name: "Sam", text: "She found me a job, a flat and a cat in the same week." },
               { name: "Mom", text: "She organised her own fifth birthday party. Nothing has changed." },
               { name: "Leo", text: "The only person who makes airport delays fun." } ] },
    { type: "letter", to: "Maya",
      text: "I still think about the night we missed the tram on purpose.\n\nYou taught me that plans are a starting point, not a promise.\n\nThis year I hope you get one birthday you did not have to organise. This is me trying.",
      signed: "Jess" },
    { type: "back", issue: "Issue 01", line: "Price: priceless." }
  ]
};
