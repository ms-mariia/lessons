const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "game-night-review",
  kicker: "go · do · make · the past · how often",
  titleHTML: 'Game <em>night</em>',
  title: "Game night",
  subtitle: "Roll the die, move your frog, answer the cards — everything from the last lessons in one game.",
  stickers: ["frog", "trophy"],
  confetti: ["frog", "trophy", "star", "sparkles", "medal"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "skier", title: "Warm-up", text: "Two photos, lots of questions." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "skier",
      title: "What did they do?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A skier on a snowy slope in the mountains" src="${IMG("piste.jpg")}"><figcaption><b>A</b><small>Photo: DimiTalen · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A grandmother cooking in her kitchen" src="${IMG("grandmakitchen.jpg")}"><figcaption><b>B</b><small>Photo: Mithun Kunwar (edit: Radomianin) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: This skier <b>went skiing</b> last winter. <b>Did</b> you <b>go</b> skiing or skating last winter? Where <b>were</b> you?</li>
          <li>How <b>often</b> do you go to the mountains? Once a year? Never?</li>
          <li>B: What is she <b>making</b>? Who usually <b>makes</b> dinner in your home?</li>
          <li>What chores do you <b>do</b> at home? What <b>did</b> you <b>do</b> last Sunday?</li>
        </ol>`
    },

    /* ================= 2 · THE GAME ================= */
    { type: "part", n: "02", icon: "frog", title: "Game night", text: "The board game — 12 cards to win." },

    {
      type: "race", label: "board game · roll and answer", sticker: "trophy",
      title: "Frog race",
      instructions: "Press <b>Roll the die</b>. Land on <b>❓</b> — answer a card. Right = stay. Wrong = back 2 squares. <b>🎤</b> — talk for 30 seconds. <b>🌠</b> — jump +3. <b>🐍</b> — slide back 3. <b>⭐</b> — roll again. At the finish you answer the cards that are left.",
      token: "frog", cols: 6, wrongBack: 2,
      squares: ["start","q","q","talk","ladder","q","q","q","slide","q","talk","star","q","q","ladder","q","talk","q","slide","q","talk","q","q","finish"],
      talk: [
        "Tell me <b>three things you did</b> last weekend. Use <b>went</b>, <b>did</b> and <b>made</b>.",
        "What do you <b>always</b> do in the morning? What do you <b>never</b> do?",
        "<b>Where were you</b> last Friday at 7 p.m.? Who <b>were</b> you with?",
        "What chores do you <b>do</b> at home? Who <b>makes</b> the biggest mess?"
      ],
      cards: [
        { q: "Last Saturday I ___ shopping with my mom.", options: ["go", "went", "did"], answer: 1 },
        { q: "Past simple: <b>do</b> → ?", answers: ["did"] },
        { q: "Where ___ you yesterday at 5?", options: ["was", "did", "were"], answer: 2 },
        { q: "I ___ my homework after dinner.", options: ["do", "make", "go"], answer: 0 },
        { q: "Make a question: <i>you / go / to the movies / last weekend</i>", answers: ["Did you go to the movies last weekend?"] },
        { q: "Which one is right?", options: ["I never am late for school.", "I am never late for school.", "Never I am late for school."], answer: 1 },
        { q: "Oops! Sorry, I ___ a mistake.", options: ["did", "took", "made"], answer: 2 },
        { q: "Make it negative: <i>We went to the park.</i>", answers: ["We didn't go to the park.", "We did not go to the park."] },
        { q: "“How often do you go swimming?” “___ a week.”", options: ["Twice", "Two", "Second"], answer: 0 },
        { q: "My sister ___ the dishes every evening.", options: ["makes", "does", "do"], answer: 1 },
        { q: "Past simple: <b>make</b> → ?", answers: ["made"] },
        { q: "Which one is right?", options: ["She goes usually to the gym.", "Usually she go to the gym.", "She usually goes to the gym."], answer: 2 }
      ]
    },

    /* ================= 3 · GO, DO OR MAKE ================= */
    { type: "part", n: "03", icon: "puzzle", title: "Go, do or make?", text: "Which verb goes first?" },

    {
      type: "sort", label: "sort · go / do / make", sticker: "puzzle",
      title: "Three teams",
      instructions: "Drag each phrase to the right verb — or tap a phrase, then tap a box.",
      categories: [
        { name: "go", words: ["shopping", "swimming", "home", "to bed"] },
        { name: "do", words: ["the dishes", "homework", "exercise", "the laundry"] },
        { name: "make", words: ["a mess", "breakfast", "a mistake", "my bed"] }
      ]
    },

    /* ================= 4 · THE PAST ================= */
    { type: "part", n: "04", icon: "detective", title: "Last weekend", text: "was / were · did · went, made, did" },

    {
      type: "mcq", label: "was / were / did", sticker: "detective",
      title: "Choose the right word",
      instructions: "Tap the right answer.",
      items: [
        { q: "Where ___ you last night?", options: ["was", "were", "did"], answer: 1 },
        { q: "___ you go to the party on Friday?", options: ["Were", "Was", "Did"], answer: 2 },
        { q: "My mom ___ at work yesterday.", options: ["was", "were", "did"], answer: 0 },
        { q: "We ___ go to school on Saturday.", options: ["weren't", "didn't", "wasn't"], answer: 1 },
        { q: "___ it cold in the mountains?", options: ["Did", "Were", "Was"], answer: 2 },
        { q: "What ___ you do last weekend?", options: ["did", "were", "was"], answer: 0 }
      ]
    },

    {
      type: "dragwords", label: "past simple · story", sticker: "pencil",
      title: "Ella’s Saturday",
      instructions: "Put the words in the gaps. <b>Two words are wrong English</b> — leave them.",
      extra: ["goed", "maked"],
      items: [
        "Last Saturday Ella [[went]] skating with her friends.",
        "Before that, she [[did]] her homework — all of it!",
        "In the afternoon she [[made]] a cake with her grandma.",
        "The cake [[was]] delicious.",
        "Her brothers [[were]] at a soccer game.",
        "She [[didn't]] go to bed late — she was very tired."
      ]
    },

    /* ================= 5 · HOW OFTEN ================= */
    { type: "part", n: "05", icon: "calendar", title: "How often?", text: "always · usually · often · never — where do they go?" },

    {
      type: "mcq", label: "how often · word order", sticker: "calendar",
      title: "Which one is right?",
      instructions: "Tap the correct sentence.",
      items: [
        { q: "Tap the right sentence.", options: ["I do always my homework.", "I always do my homework.", "Always I do my homework."], answer: 1 },
        { q: "Tap the right sentence.", options: ["She is usually tired on Mondays.", "She usually is tired on Mondays."], answer: 0 },
        { q: "Tap the right sentence.", options: ["We twice a week go to the gym.", "We go to the gym twice a week."], answer: 1 },
        { q: "Tap the right sentence.", options: ["Do often you make breakfast?", "You often make breakfast?", "Do you often make breakfast?"], answer: 2 }
      ]
    },

    {
      type: "correct", label: "find and fix", sticker: "pencil",
      title: "Fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Where you were yesterday?", answers: ["Where were you yesterday?"] },
        { wrong: "Did you went to the movies?", answers: ["Did you go to the movies?"] },
        { wrong: "I go always to school by bus.", answers: ["I always go to school by bus."] },
        { wrong: "We goed shopping on Sunday.", answers: ["We went shopping on Sunday."] },
        { wrong: "Sorry, I did a mistake.", answers: ["Sorry, I made a mistake."] },
        { wrong: "My brother don't do the dishes.", answers: ["My brother doesn't do the dishes.", "My brother does not do the dishes."] }
      ]
    },

    /* ================= 6 · NMT TASK 3 ================= */
    { type: "part", n: "06", icon: "news", title: "NMT Task 3", text: "Four notices — quick round." },

    {
      type: "rule", label: "NMT · sentences", sticker: "news",
      title: "Read A–F first",
      html: `
        <div class="nmt3">
          <div><b>A</b>You can learn a winter sport here.</div>
          <div><b>B</b>Somebody made a mistake.</div>
          <div><b>C</b>You need to do something before you come.</div>
          <div><b>D</b>You can’t go swimming today.</div>
          <div><b>E</b>You can get something for free.</div>
          <div><b>F</b>Children must come with an adult.</div>
        </div>
        <p class="hint">Two sentences are extra. The same word in the notice ≠ the right answer!</p>`
    },

    {
      type: "mcq", label: "NMT · Task 3", sticker: "news",
      title: "Match the notices",
      instructions: "Which sentence (A–F) matches each notice?",
      items: [
        { q: `<div class="notice"><b>1 · SNOW PEAK SKI SCHOOL</b><br>Lessons for beginners every weekend. Ages 8 and up.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 0 },
        { q: `<div class="notice"><b>2 · CITY POOL</b><br>Closed today for cleaning. Open again tomorrow at 9 a.m.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 3 },
        { q: `<div class="notice"><b>3 · SORRY!</b><br>Yesterday’s message said the movie starts at 6. It starts at 7.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 1 },
        { q: `<div class="notice"><b>4 · YOGA FOR TEENS</b><br>Please fill out the form on our website before your first class.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 2 }
      ]
    },

    /* ================= 7 · TALK ================= */
    { type: "part", n: "07", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · review", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🛍️", short: "shopping", q: "How often do you <b>go shopping</b>? What did you buy last time?" },
        { icon: "🏊", short: "sports", q: "Do you <b>go swimming</b> or <b>do</b> any sport? How often?" },
        { icon: "🧽", short: "chores", q: "What chores do you <b>always</b> do? What do you <b>never</b> do?" },
        { icon: "🎬", short: "movies", q: "When did you last <b>go to the movies</b>? What did you see?" },
        { icon: "🥞", short: "breakfast", q: "Who <b>made</b> breakfast this morning? What was it?" },
        { icon: "📍", short: "yesterday", q: "<b>Where were you</b> yesterday at 4 p.m.? What <b>were</b> you doing there?" },
        { icon: "❌", short: "mistakes", q: "Did you <b>make a mistake</b> today? What was it?" },
        { icon: "🏆", short: "best day", q: "What was the best day of last month? Where did you <b>go</b>? What did you <b>do</b>?" }
      ]
    },

    /* ================= 8 · SPEED ================= */
    { type: "part", n: "08", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "past", prompt: "I / go / shopping / on Saturday", answers: ["I went shopping on Saturday."] },
        { cue: "past", prompt: "she / do / her homework", answers: ["She did her homework."] },
        { cue: "past −", prompt: "we / not / go / to school", answers: ["We didn't go to school.", "We did not go to school."] },
        { cue: "past ?", prompt: "you / make / a cake", answers: ["Did you make a cake?"] },
        { cue: "was / were", prompt: "where / you / yesterday", answers: ["Where were you yesterday?"] },
        { cue: "was / were", prompt: "my dad / at home", answers: ["My dad was at home."] },
        { cue: "always", prompt: "I / do / the dishes", answers: ["I always do the dishes."] },
        { cue: "never", prompt: "she / be / late", answers: ["She is never late.", "She's never late."] },
        { cue: "how often?", prompt: "you / go / swimming", answers: ["How often do you go swimming?"] },
        { cue: "twice a week", prompt: "we / go / to the gym", answers: ["We go to the gym twice a week."] },
        { cue: "make or do?", prompt: "he / ___ / a mess / every day", answers: ["He makes a mess every day."] },
        { cue: "past", prompt: "they / make / a mistake", answers: ["They made a mistake."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: quick forms",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "past", prompt: "go →", answers: ["went"] },
        { cue: "past", prompt: "do →", answers: ["did"] },
        { cue: "past", prompt: "make →", answers: ["made"] },
        { cue: "past", prompt: "is →", answers: ["was"] },
        { cue: "past", prompt: "are →", answers: ["were"] },
        { cue: "past", prompt: "see →", answers: ["saw"] },
        { cue: "past", prompt: "buy →", answers: ["bought"] },
        { cue: "past", prompt: "play →", answers: ["played"] },
        { cue: "verb?", prompt: "___ swimming", answers: ["go"] },
        { cue: "verb?", prompt: "___ the laundry", answers: ["do"] },
        { cue: "verb?", prompt: "___ my bed", answers: ["make"] },
        { cue: "2 × a week", prompt: "→", answers: ["twice a week"] }
      ]
    },

    /* ================= 9 · SELF-CHECK ================= */
    { type: "part", n: "09", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
