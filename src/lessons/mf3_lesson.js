const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "final-egiu13-14-25-26-37-38-evuel13-42-43",
  kicker: "final test · was doing · going to · there is · 20 sentences",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · past continuous, plans, there is / there was",
  subtitle: "Three topics in one test: lights out, going places, home sweet home. Twenty sentences, short texts and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk about each photo." },

    {
      type: "rule", label: "speaking · look and talk", sticker: "speech",
      title: "Look and talk",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Wooden bookshelves in a bright bookstore" src="${IMG("bookstore.jpg")}"><figcaption><b>A</b><small>Photo: PantheraLeo1359531 · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Two people walking across a field in the morning mist" src="${IMG("fog.jpg")}"><figcaption><b>B</b><small>Photo: Abdul Momin · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>is there</b> in the photo? <b>Are there</b> any books in your living room?</li>
          <li>B: What <b>were</b> the people <b>doing</b>? What <b>are</b> they <b>going to</b> do next?</li>
          <li>What <b>were</b> you <b>doing</b> at 8 o’clock yesterday? What <b>are</b> you <b>going to</b> do this weekend?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "take or come? · the living room" },

    {
      type: "sort", label: "vocabulary · take or come?", sticker: "openbook",
      title: "Take or come?",
      instructions: "Which verb goes with each phrase?",
      categories: [
        { name: "take", words: ["the bus", "an umbrella", "a taxi", "lessons", "an exam"] },
        { name: "come", words: ["home", "back", "in", "from Ukraine", "along"] }
      ]
    },

    {
      type: "mcq", label: "vocabulary · which word?", sticker: "openbook",
      title: "Which word is right?",
      instructions: "Choose the correct word.",
      items: [
        { q: "It’s dark in here. Please switch on the ___.", options: ["rug", "light", "armchair"], answer: 1 },
        { q: "All my books are on the ___.", options: ["bookshelf", "curtains", "carpet"], answer: 0 },
        { q: "Close the ___, please. The sun is in my eyes.", options: ["lamp", "coffee table", "curtains"], answer: 2 },
        { q: "Where’s the ___? I want to change the channel.", options: ["remote control", "light switch", "rug"], answer: 0 },
        { q: "How long does it ___ to get to school?", options: ["come", "make", "take"], answer: 2 },
        { q: "Where do you ___ from?", options: ["come", "take", "go"], answer: 0 },
        { q: "___ in! The door’s open.", options: ["Take", "Come", "Go"], answer: 1 },
        { q: "It’s going to rain. ___ an umbrella with you.", options: ["Come", "Make", "Take"], answer: 2 }
      ]
    },

    { type: "part", n: "03", icon: "pencil", title: "20 sentences", text: "Ten gaps + ten mistakes." },

    {
      type: "gapfill", label: "20 sentences · part 1", sticker: "pencil",
      title: "Fill the gaps",
      instructions: "Write the correct form. Look at the word in brackets.",
      items: [
        { text: "At 8 p.m. I [[was watching]] TV." + H("watch"), why: "a moment in the past → was + -ing." },
        { text: "We [[were having]] dinner when the lights went out." + H("have"), why: "we → were + -ing." },
        { text: "What [[were you doing]] at 10 o’clock?" + H("you / do"), why: "question: were + you + -ing." },
        { text: "I was reading when my phone [[rang]]." + H("ring"), why: "the short action → past simple: rang." },
        { text: "Look at those clouds! It [[is going to|’s going to|'s going to]] rain." + H("going to"), why: "we can see it → is going to." },
        { text: "We [[are going to visit|’re going to visit|'re going to visit]] Grandma on Saturday." + H("visit · plan"), why: "a plan → are going to + verb." },
        { text: "I [[am meeting|’m meeting|'m meeting]] Ella at 5 tomorrow." + H("meet · it’s arranged"), why: "an arrangement → am + -ing." },
        { text: "[[There’s|There's|There is]] a big sofa in our living room." + H("one sofa"), why: "one thing → there’s." },
        { text: "[[There are]] two lamps next to the bed." + H("two lamps"), why: "two things → there are." },
        { text: "[[There was]] a party at my house last night." + H("past"), why: "past, one thing → there was." }
      ]
    },

    {
      type: "correct", label: "20 sentences · part 2", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I was sleep when you called.", answers: ["I was sleeping when you called."] },
        { wrong: "What you were doing at 9?", answers: ["What were you doing at 9?"] },
        { wrong: "While I walked home, it started to rain.", answers: ["While I was walking home, it started to rain."] },
        { wrong: "I going to buy new shoes.", answers: ["I'm going to buy new shoes.", "I am going to buy new shoes."] },
        { wrong: "Are you go to watch the game?", answers: ["Are you going to watch the game?"] },
        { wrong: "It takes me 20 minutes for get to school.", answers: ["It takes me 20 minutes to get to school."] },
        { wrong: "Yesterday I come home at 6.", answers: ["Yesterday I came home at 6."] },
        { wrong: "There is two chairs in my room.", answers: ["There are two chairs in my room."] },
        { wrong: "Is there any books on the shelf?", answers: ["Are there any books on the shelf?"] },
        { wrong: "There was a lot of people at the party.", answers: ["There were a lot of people at the party."] }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "Short texts — NMT Task 3." },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "What is it about?",
      instructions: `Read the texts. Match choices (A–H) to (1–6). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>a party at home</div>
          <div><b>B</b>a trip next week</div>
          <div><b>C</b>something you need to take</div>
          <div><b>D</b>a lost phone</div>
          <div><b>E</b>a place with no lights</div>
          <div><b>F</b>a sofa for sale</div>
          <div><b>G</b>a lesson that starts later</div>
          <div><b>H</b>a store that is closed</div>
        </div>`,
      items: [
        { q: N("BIRTHDAY PARTY", "There’s going to be a party at our apartment on Saturday at 6. Everybody is welcome!"), options: L8, answer: 0 },
        { q: N("SCHOOL TRIP", "Next Friday we’re going to the science museum. The bus leaves at 8."), options: L8, answer: 1 },
        { q: N("ART CLASS", "Don’t forget to take your paints and an old T-shirt!"), options: L8, answer: 2 },
        { q: N("HAVE YOU SEEN IT?", "I was waiting for the bus on Main Street and I lost my pink phone. Please call Ruby."), options: L8, answer: 3 },
        { q: N("STAIRS", "The lights aren’t working. Be careful when you come down!"), options: L8, answer: 4 },
        { q: N("FOR SALE", "Big gray sofa, only two years old. $80. Call Josh."), options: L8, answer: 5 }
      ]
    },

    { type: "part", n: "05", icon: "stopwatch", title: "Extra drill", text: "Make it automatic." },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: quick sentences",
      instructions: "Write the sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "past cont. · +", prompt: "I / watch TV →", answers: ["i was watching tv"] },
        { cue: "past cont. · ?", prompt: "you / sleep →", answers: ["were you sleeping"] },
        { cue: "past cont. · −", prompt: "they / not / listen →", answers: ["they weren't listening", "they were not listening"] },
        { cue: "going to · +", prompt: "we / visit Grandma →", answers: ["we're going to visit grandma", "we are going to visit grandma"] },
        { cue: "going to · ?", prompt: "you / buy it →", answers: ["are you going to buy it"] },
        { cue: "going to · −", prompt: "I / not / go →", answers: ["i'm not going to go", "i am not going to go"] },
        { cue: "there · one", prompt: "a lamp →", answers: ["there's a lamp", "there is a lamp"] },
        { cue: "there · two", prompt: "two chairs →", answers: ["there are two chairs"] },
        { cue: "there · ?", prompt: "any books →", answers: ["are there any books"] },
        { cue: "there · past", prompt: "a party →", answers: ["there was a party"] },
        { cue: "take", prompt: "it / 20 minutes →", answers: ["it takes 20 minutes"] },
        { cue: "come → past", prompt: "→", answers: ["came"] }
      ]
    },

    { type: "part", n: "06", icon: "pencil", title: "Writing", text: "My home and my plans." },

    {
      type: "write", label: "writing · my home and my plans", sticker: "pencil",
      title: "My home and my plans",
      instructions: "Write <b>6–7 sentences</b>. What is there in your living room? What were you doing at 8 p.m. yesterday? What are you going to do this weekend?",
      words: ["there’s", "there are", "there was", "sofa", "armchair", "lamp", "rug", "curtains", "bookshelf", "was watching", "were having", "going to", "take", "come"],
      checks: [
        { label: "there is / there are", pattern: "\\bthere(’s|'s| is| are)\\b" },
        { label: "was / were + -ing", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
        { label: "going to + verb", pattern: "\\b(am|is|are|’m|'m|’s|'s|’re|'re)\\s+going\\s+to\\s+\\w+" },
        { label: "no “there is two / I going to”", pattern: "^(?![\\s\\S]*\\b(there is two|there's two|there’s two|i going to)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "There’s a big sofa and an armchair in our living room. There are two lamps and a lot of books on the bookshelf. Yesterday at 8 p.m. I was watching a movie with my sister. My parents were having dinner in the kitchen. This weekend I’m going to visit my grandma. We’re going to take the bus because it’s far."
    },

    { type: "part", n: "07", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
