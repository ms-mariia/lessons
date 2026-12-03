const IMG = f => "assets/img/" + f;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b, img, alt, cr) => `<div class="notice"><b>${t}</b>${img ? `<figure class="nimg"><img loading="lazy" alt="${alt}" src="${IMG(img)}"><small>${cr}</small></figure>` : ""}${b}</div>`;
const LESSON = {
  id: "exam-mode-checkpoint1-nmt-1-5-6",
  kicker: "checkpoint · NMT Tasks 1, 5, 6 · timer on",
  titleHTML: 'Exam <em>mode</em>',
  title: "Exam mode",
  subtitle: "A real test run: short texts, words in a text, grammar in a text. Read the strategy, start the timer — and see where you are now.",
  stickers: ["clipboard", "stopwatch"],
  confetti: ["clipboard", "check", "star", "trophy", "sparkles"],

  sections: [

    /* ================= 00 · REVIEW ================= */
    { type: "part", n: "00", icon: "repeat", title: "Last time…", text: "Warm-up review: Right now · On the map." },

    {
      type: "mcq", label: "review · last lessons", sticker: "repeat",
      title: "Remember?",
      instructions: "Twelve quick questions. Don’t think too long — then we check together.",
      items: [
        { q: "Shh! The baby ___.", options: ["sleeps", "is sleeping", "sleep"], answer: 1 },
        { q: "Sorry, I ___ what you mean.", options: ["don’t understand", "’m not understanding", "not understand"], answer: 0 },
        { q: "My cousin ___ in Lviv. She was born there.", options: ["is living", "live", "lives"], answer: 2 },
        { q: "I ___ Chloe at 6 tomorrow. We booked a table.", options: ["meet", "’m meeting", "’ll meet"], answer: 1 },
        { q: "“It’s cold in here.” — “I ___ the window.”", options: ["’ll close", "’m closing", "close"], answer: 0 },
        { q: "Look at those clouds! It ___ rain.", options: ["will", "rains", "’s going to"], answer: 2 },
        { q: "Call me when you ___ home.", options: ["will get", "get", "are getting"], answer: 1 },
        { q: "We spent a week in ___ Alps.", options: ["the", "–", "an"], answer: 0 },
        { q: "My sister plays ___ piano.", options: ["a", "the", "–"], answer: 1 },
        { q: "___ Lake Michigan is huge.", options: ["The", "A", "–"], answer: 2 },
        { q: "How much ___ are you taking?", options: ["luggage", "luggages", "a luggage"], answer: 0 },
        { q: "When we arrived, the movie ___.", options: ["already started", "has already started", "had already started"], answer: 2 }
      ]
    },

    /* ================= 01 · TASK 1 ================= */
    { type: "part", n: "01", icon: "clipboard", title: "Task 1 · short texts", text: "Notices and ads: match them to what they are about." },

    {
      type: "rule", label: "strategy · task 1", sticker: "clipboard",
      title: "How to do Task 1",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p>Read the <b>8 choices first</b>. Underline the key word in each: <i>discount, timetable, volunteers…</i></p></div>
          <div class="ln"><b class="dot">2</b><p>Read each text and ask: <b>what is its purpose?</b> To sell? To warn? To invite? To ask for help?</p></div>
          <div class="ln"><b class="dot">3</b><p>Look for <b>synonyms</b>, not the same words: <i>helpers</i> = volunteers, <i>20% off</i> = discount, <i>win</i> = competition.</p></div>
          <div class="ln"><b class="dot">4</b><p>Two choices are <b>extra</b>. If two texts seem to fit one choice, check the <b>small details</b> (Is it paid? Is it free?).</p></div>
        </div>`
    },

    {
      type: "mcq", label: "NMT Task 1 · match", sticker: "stopwatch",
      title: "Read the texts",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the texts below. Match choices (A–H) to (1–6). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>offers a discount for students</div>
          <div><b>B</b>warns about a change in the timetable</div>
          <div><b>C</b>asks for volunteers</div>
          <div><b>D</b>is about something someone has lost</div>
          <div><b>E</b>describes a paid job for teenagers</div>
          <div><b>F</b>invites people to a free sports event</div>
          <div><b>G</b>gives safety instructions</div>
          <div><b>H</b>announces a competition</div>
        </div>`,
      items: [
        { q: N("CITY POOL", "From Monday, March 3, the pool will open at 9 a.m. instead of 7 a.m. Evening sessions stay the same. We apologize for any inconvenience.", "pool.jpg", "An outdoor swimming pool with mountains behind it", "Photo: Bernard Gagnon · CC BY-SA 4.0 · Wikimedia Commons"), options: L8, answer: 1 },
        { q: N("FOUND", "Near the tennis courts: a blue backpack with a water bottle and a math textbook inside. Call the front desk, describe it and pick it up."), options: L8, answer: 3 },
        { q: N("HAPPY PAWS SHELTER", "Love animals? We need helpers on weekends to walk our dogs and clean the cages. No experience needed — just a big heart! Sign up at reception.", "cat.jpg", "A cat sleeping on its back in a chair", "Photo: Basile Morin · CC BY-SA 4.0 · Wikimedia Commons"), options: L8, answer: 2 },
        { q: N("SUMMER AT RIVERSIDE CAFÉ", "We’re looking for friendly 16- and 17-year-olds to serve ice cream in July and August. $12 an hour, flexible hours. Email us your CV."), options: L8, answer: 4 },
        { q: N("SPORTZONE", "This weekend only: show your student ID at the checkout and get 20% off all sneakers and backpacks."), options: L8, answer: 0 },
        { q: N("YOUNG WRITERS 2027", "Write a short story (max. 500 words) about your hometown and win a new tablet! Open to ages 14–18. Deadline: April 15."), options: L8, answer: 7 }
      ]
    },

    /* ================= 02 · TASK 5 ================= */
    { type: "part", n: "02", icon: "openbook", title: "Task 5 · words in a text", text: "Collocations, confusables, word choice." },

    {
      type: "rule", label: "strategy · task 5", sticker: "openbook",
      title: "How to do Task 5",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p>Read the <b>whole text</b> first — get the topic and the time (past? present?).</p></div>
          <div class="ln"><b class="dot">2</b><p>Look at the words <b>after</b> the gap: <i>___ part <b>in</b></i> → take · <i>___ attention <b>to</b></i> → pay · <i>___ <b>up</b></i> → give.</p></div>
          <div class="ln"><b class="dot">3</b><p>Watch the <b>confusables</b>: affect / effect · make / do · say / tell · win / earn · spend / pass.</p></div>
          <div class="ln"><b class="dot">4</b><p>Read the sentence again <b>with your answer</b>. Does it sound natural?</p></div>
        </div>`
    },

    {
      type: "mcq", label: "NMT Task 5 · round 1", sticker: "stopwatch",
      title: "My first marathon",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last spring I decided to ___ part in a city marathon.", options: ["make", "take", "do", "have"], answer: 1 },
        { q: "I had never run more than 10 kilometers, so I needed a training ___.", options: ["plan", "map", "list", "rule"], answer: 0 },
        { q: "My coach told me to ___ attention to my breathing.", options: ["give", "make", "pay", "take"], answer: 2 },
        { q: "On the day of the race, thousands of runners ___ at the start line.", options: ["collected", "added", "kept", "gathered"], answer: 3 },
        { q: "At kilometer 30 I almost ___ up, but the crowd cheered me on.", options: ["gave", "put", "took", "made"], answer: 0 },
        { q: "When I crossed the finish line, I felt so proud — I had ___ my goal.", options: ["won", "achieved", "gained", "earned"], answer: 1 }
      ]
    },

    /* ================= 03 · TASK 6 ================= */
    { type: "part", n: "03", icon: "brain", title: "Task 6 · grammar in a text", text: "Tenses, articles, comparisons." },

    {
      type: "rule", label: "strategy · task 6", sticker: "brain",
      title: "How to do Task 6",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p>Find the <b>time words</b>: <i>last summer</i> → past simple · <i>while</i> → past continuous · <i>before / already</i> → had done · <i>since / ever</i> → have done.</p></div>
          <div class="ln"><b class="dot">2</b><p>After <b>if / when / as soon as</b> about the future → present: <i>If the weather <b>is</b> good, we’ll…</i></p></div>
          <div class="ln"><b class="dot">3</b><p>Articles: first time → <b>a / an</b>, we know which → <b>the</b>, superlatives → <b>the most / the -est</b>.</p></div>
          <div class="ln"><b class="dot">4</b><p>Check <b>agreement</b>: he / she / it → -s · they <b>were</b>, not was.</p></div>
        </div>`
    },

    {
      type: "mcq", label: "NMT Task 6 · round 1", sticker: "stopwatch",
      title: "A trip to remember",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last summer my family ___ to Portugal for the first time.", options: ["go", "went", "has gone", "had gone"], answer: 1 },
        { q: "We ___ never ___ abroad before, so we were very excited.", options: ["have … been", "did … be", "had … been", "were … being"], answer: 2 },
        { q: "On the first day, while we ___ along the beach, it started to rain.", options: ["walked", "have walked", "walk", "were walking"], answer: 3 },
        { q: "We ran into ___ small café to wait for the rain to stop.", options: ["a", "the", "an", "–"], answer: 0 },
        { q: "It was ___ beautiful café I’ve ever seen.", options: ["more", "the most", "most", "the more"], answer: 1 },
        { q: "Next year we ___ visit Spain — we’ve already booked the tickets!", options: ["will", "would", "are", "are going to"], answer: 3 }
      ]
    },

    /* ================= 04 · ROUND 2 ================= */
    { type: "part", n: "04", icon: "zap", title: "Round 2", text: "Same tasks, new texts. Can you beat your time?" },

    {
      type: "mcq", label: "NMT Task 5 · round 2", sticker: "stopwatch",
      title: "Screen time",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Many teenagers ___ more than six hours a day on their phones.", options: ["pass", "spend", "take", "use"], answer: 1 },
        { q: "Experts say this can ___ your sleep and your mood.", options: ["effect", "touch", "affect", "change into"], answer: 2 },
        { q: "Doctors ___ switching off all screens an hour before bed.", options: ["recommend", "advise to", "offer", "insist"], answer: 0 },
        { q: "Instead, ___ a book or listen to some quiet music.", options: ["look", "watch", "see", "read"], answer: 3 },
        { q: "Some apps can ___ track of how much time you spend online.", options: ["hold", "keep", "take", "make"], answer: 1 },
        { q: "Small changes like these can make a big ___.", options: ["difference", "change", "effect", "result"], answer: 0 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · round 2", sticker: "stopwatch",
      title: "Our school garden",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Our school garden ___ in 2020, when a group of students asked the principal for an empty corner of the yard.", options: ["started", "was starting", "has started", "starts"], answer: 0 },
        { q: "Since then, it ___ one of the most popular places at school.", options: ["became", "becomes", "had become", "has become"], answer: 3 },
        { q: "Every Friday, students ___ vegetables and flowers there.", options: ["are planting", "plant", "planted", "have planted"], answer: 1 },
        { q: "Right now we ___ a small greenhouse.", options: ["build", "built", "are building", "have built"], answer: 2 },
        { q: "If the weather ___ good, we’ll finish it next month.", options: ["is", "will be", "was", "would be"], answer: 0 },
        { q: "The vegetables we grow are much ___ than the ones from the supermarket.", options: ["fresh", "freshest", "more fresh", "fresher"], answer: 3 }
      ]
    },

    /* ================= 05 · EXTRA DRILL ================= */
    { type: "part", n: "05", icon: "stopwatch", title: "Extra drill", text: "The traps from today — make them automatic." },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Twelve traps, twice each",
      instructions: "Write the missing word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "collocation", prompt: "___ part in a race", answers: ["take"] },
        { cue: "collocation", prompt: "___ attention to", answers: ["pay"] },
        { cue: "phrasal verb", prompt: "Don’t give ___!", answers: ["up"] },
        { cue: "collocation", prompt: "___ time on your phone", answers: ["spend"] },
        { cue: "collocation", prompt: "___ track of", answers: ["keep"] },
        { cue: "collocation", prompt: "make a big ___", answers: ["difference"] },
        { cue: "verb or noun?", prompt: "It can ___ your sleep. (verb)", answers: ["affect"] },
        { cue: "verb or noun?", prompt: "It has a bad ___ on sleep. (noun)", answers: ["effect"] },
        { cue: "while…", prompt: "while we ___ (walk) →", answers: ["were walking"] },
        { cue: "before…", prompt: "We ___ never ___ (be) abroad before. →", answers: ["had been", "had never been"] },
        { cue: "since…", prompt: "Since then, it ___ (become) popular. →", answers: ["has become"] },
        { cue: "if + future", prompt: "If it ___ (be) sunny, we’ll go. →", answers: ["is"] }
      ]
    },

    /* ================= 06 · SELF-CHECK ================= */
    { type: "part", n: "06", icon: "star", title: "Error log", text: "Write down every mistake. These are next lesson’s warm-up." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
