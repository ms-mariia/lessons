const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "final-evuel39-40-egiu10-12-94",
  kicker: "final test · go and do · the past · how often · 20 sentences",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · go and do, past simple, how often",
  subtitle: "Three topics in one test: go and do, where were you?, how often. Twenty sentences, short texts and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk about each photo." },

    {
      type: "rule", label: "speaking · look and talk", sticker: "speech",
      title: "Last weekend",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An outdoor swimming pool with mountains behind it" src="${IMG("pool.jpg")}"><figcaption><b>A</b><small>Photo: Bernard Gagnon · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="People skating on an outdoor ice rink in the evening" src="${IMG("rink.jpg")}"><figcaption><b>B</b><small>Photo: Dori · CC BY-SA 3.0 US · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: How <b>often</b> do you go swimming? When <b>did</b> you last <b>go</b>?</li>
          <li>B: <b>Did</b> you go skating last winter? Who <b>were</b> you with?</li>
          <li>Where <b>were</b> you last Saturday? What <b>did</b> you <b>do</b>?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "go or do? · how often?" },

    {
      type: "sort", label: "vocabulary · go or do?", sticker: "openbook",
      title: "Go or do?",
      instructions: "Which verb goes with each phrase?",
      categories: [
        { name: "go", words: ["swimming", "skating", "home", "out", "shopping"] },
        { name: "do", words: ["homework", "the dishes", "the laundry", "exercise", "nothing"] }
      ]
    },

    {
      type: "mcq", label: "vocabulary · how often", sticker: "calendar",
      title: "Which one is right?",
      instructions: "Choose the correct sentence.",
      items: [
        { q: "always", options: ["I always am late.", "I am always late.", "Always I am late."], answer: 1 },
        { q: "usually", options: ["We usually go swimming on Fridays.", "We go usually swimming on Fridays.", "We go swimming usually on Fridays."], answer: 0 },
        { q: "never", options: ["She never does the dishes.", "She does never the dishes.", "She does the dishes never."], answer: 0 },
        { q: "often", options: ["Do often you go out?", "Do you go often out?", "Do you often go out?"], answer: 2 },
        { q: "once a week", options: ["I go once a week skating.", "I go skating once a week.", "I once a week go skating."], answer: 1 },
        { q: "hardly ever", options: ["My dad hardly ever does the laundry.", "My dad does hardly ever the laundry.", "Hardly ever my dad does the laundry."], answer: 0 }
      ]
    },

    { type: "part", n: "03", icon: "pencil", title: "20 sentences", text: "Ten gaps + ten mistakes." },

    {
      type: "gapfill", label: "20 sentences · part 1", sticker: "pencil",
      title: "Where were you?",
      instructions: "Write <b>was</b>, <b>were</b>, <b>did</b>, <b>didn’t</b> or the past simple of the verb.",
      items: [
        { text: "I [[was]] at home yesterday.", why: "I → was." },
        { text: "My parents [[were]] at work.", why: "they → were." },
        { text: "We [[went]] swimming last Saturday." + H("go"), why: "go → went." },
        { text: "[[Did]] you do your homework?", why: "Did + verb?" },
        { text: "No, I [[didn’t|didnt|did not]]. I was too tired.", why: "short answer: No, I didn’t." },
        { text: "My sister [[did]] the dishes after dinner." + H("do"), why: "do → did." },
        { text: "Where [[were]] you at 8 o’clock?", why: "you → were." },
        { text: "We [[didn’t|didnt|did not]] go out — it was raining.", why: "didn’t + verb." },
        { text: "Tyler [[came]] home very late." + H("come"), why: "come → came." },
        { text: "It [[wasn’t|wasnt|was not]] cold, so we went skating outside." + H("−"), why: "it → wasn’t." }
      ]
    },

    {
      type: "correct", label: "20 sentences · part 2", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I goed to the mall yesterday.", answers: ["I went to the mall yesterday."] },
        { wrong: "Did you went out last night?", answers: ["Did you go out last night?"] },
        { wrong: "We was at the pool.", answers: ["We were at the pool."] },
        { wrong: "She didn't did her homework.", answers: ["She didn't do her homework.", "She did not do her homework."] },
        { wrong: "Let's go to shopping!", answers: ["Let's go shopping!"] },
        { wrong: "I make my homework every day.", answers: ["I do my homework every day."] },
        { wrong: "He goes often to the gym.", answers: ["He often goes to the gym."] },
        { wrong: "I always am hungry after school.", answers: ["I am always hungry after school.", "I'm always hungry after school."] },
        { wrong: "Where you were on Sunday?", answers: ["Where were you on Sunday?"] },
        { wrong: "We didn't went skating.", answers: ["We didn't go skating.", "We did not go skating."] }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "Short texts — NMT Task 3." },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "What is it about?",
      instructions: `Read the texts. Match choices (A–H) to (1–6). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>a place that is closed for one day</div>
          <div><b>B</b>a lost pet</div>
          <div><b>C</b>a free lesson</div>
          <div><b>D</b>a change of time</div>
          <div><b>E</b>a rule about phones</div>
          <div><b>F</b>a birthday party</div>
          <div><b>G</b>something for sale</div>
          <div><b>H</b>a job for students</div>
        </div>`,
      items: [
        { q: N("ICE RINK", "Sorry! The rink is closed on Monday, January 26. See you on Tuesday!"), options: L8, answer: 0 },
        { q: N("HAVE YOU SEEN MAX?", "Our small brown dog ran away from the park on Sunday. Please call us!"), options: L8, answer: 1 },
        { q: N("TRY IT!", "Come to our first swimming lesson for free. Saturdays at 10 a.m."), options: L8, answer: 2 },
        { q: N("SCHOOL BUS", "From next week, the bus leaves at 7:30, not at 7:45."), options: L8, answer: 3 },
        { q: N("LIBRARY", "Please turn off your phone. No calls in the reading room."), options: L8, answer: 4 },
        { q: N("BIKE — $50", "Red, good as new. My daughter is too tall for it now. Call Megan."), options: L8, answer: 6 }
      ]
    },

    { type: "part", n: "05", icon: "stopwatch", title: "Extra drill", text: "Make it automatic." },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Ten quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "past", prompt: "go →", answers: ["went"] },
        { cue: "past", prompt: "do →", answers: ["did"] },
        { cue: "past", prompt: "come →", answers: ["came"] },
        { cue: "past", prompt: "see →", answers: ["saw"] },
        { cue: "past", prompt: "have →", answers: ["had"] },
        { cue: "past · ?", prompt: "you / go out →", answers: ["did you go out"] },
        { cue: "past · −", prompt: "I / not / do / it →", answers: ["i didn't do it", "i did not do it"] },
        { cue: "always", prompt: "I / be / late →", answers: ["i'm always late", "i am always late"] },
        { cue: "never", prompt: "she / do / the dishes →", answers: ["she never does the dishes"] },
        { cue: "2 times a week", prompt: "→", answers: ["twice a week"] }
      ]
    },

    { type: "part", n: "06", icon: "pencil", title: "Writing", text: "My last weekend." },

    {
      type: "write", label: "writing · my last weekend", sticker: "pencil",
      title: "My last weekend",
      instructions: "Write <b>6–7 sentences</b>. Where were you last weekend? What did you do? How often do you do these things?",
      words: ["was", "were", "went", "did", "didn’t", "go swimming", "go out", "go shopping", "do homework", "do the dishes", "always", "usually", "often", "sometimes", "never", "once a week"],
      checks: [
        { label: "was or were", pattern: "\\b(was|were)\\b" },
        { label: "didn’t + verb", pattern: "\\b(didn't|didn’t|did not)\\s+\\w+" },
        { label: "no “goed / didn’t went”", pattern: "^(?![\\s\\S]*\\b(goed|doed|comed|didn't went|didn’t went|didn't did|didn’t did)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Last weekend I was at home on Saturday morning. I did my homework and then I did the dishes. In the afternoon my friends and I went shopping at the mall. On Sunday we went swimming. I usually go swimming once a week. I didn’t go out on Sunday evening because I was tired."
    },

    { type: "part", n: "07", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
