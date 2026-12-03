const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const L6 = ["A", "B", "C", "D", "E", "F"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "final-egiu1-8-23-evuel38",
  kicker: "final test · be or do · have · now or always",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · be, do, have, present simple and continuous",
  subtitle: "Three topics in one test: Team BE and Team DO, have, now or always. Words, grammar, short texts and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk about each photo." },

    {
      type: "rule", label: "speaking · look and talk", sticker: "speech",
      title: "What’s happening?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A cat sleeping on its back in a chair" src="${IMG("cat.jpg")}"><figcaption><b>A</b><small>Photo: Basile Morin · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Two street musicians playing guitars" src="${IMG("buskers.jpg")}"><figcaption><b>B</b><small>Photo: Touam (Hervé Agnoux) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>is</b> the cat <b>doing</b>? <b>Do</b> you <b>have</b> a pet? What <b>does</b> it usually <b>do</b> all day?</li>
          <li>B: What <b>are</b> they <b>doing</b>? <b>Do</b> you play an instrument? <b>Does</b> anyone in your family play?</li>
          <li>What <b>do</b> you usually <b>have</b> for breakfast? What <b>are</b> you <b>wearing</b> today?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Phrases with have" },

    {
      type: "match", label: "vocabulary · have phrases", sticker: "openbook",
      title: "What does it mean?",
      instructions: "Drag each meaning to its phrase — or tap a meaning, then tap a gap.",
      pairs: [
        ["have a look", "look at something"],
        ["have a go", "try to do something"],
        ["have a good time", "enjoy yourself"],
        ["have a word", "talk to someone for a short time"],
        ["have the time", "know what time it is"],
        ["have a moment", "have a little free time"],
        ["have my hair cut", "go to the hairdresser"],
        ["Have a good trip!", "what you say before someone travels"]
      ]
    },

    {
      type: "gapfill", label: "grammar · have / has", sticker: "openbook",
      title: "Have, has, don’t or doesn’t?",
      instructions: "Write <b>have</b>, <b>has</b>, <b>don’t have</b> or <b>doesn’t have</b>.",
      items: [
        { text: "I [[have]] a cat and two fish.", why: "I → have." },
        { text: "My sister [[has]] long red hair.", why: "she → has." },
        { text: "We [[don’t have|dont have|do not have]] a car, so we take the bus." + H("−"), why: "we → don’t have." },
        { text: "My dad [[doesn’t have|doesnt have|does not have]] time for breakfast in the morning." + H("−"), why: "he → doesn’t have." },
        { text: "Do you [[have]] a pen? I forgot mine.", why: "Do you have…?" },
        { text: "Does your school [[have]] a swimming pool?", why: "Does + have (no -s)." },
        { text: "Have a [[good]] time at the party!", why: "have a good time." },
        { text: "Can I [[have]] a look at your photos?", why: "have a look." }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "Team BE or Team DO · now or always" },

    {
      type: "mcq", label: "grammar · be or do?", sticker: "brain",
      title: "Team BE or Team DO?",
      instructions: "Choose the correct option.",
      items: [
        { q: "___ you hungry?", options: ["Do", "Are", "Is"], answer: 1 },
        { q: "___ you like pizza?", options: ["Are", "Does", "Do"], answer: 2 },
        { q: "Where ___ your brother work?", options: ["does", "is", "do"], answer: 0 },
        { q: "My friends ___ at the mall right now.", options: ["do", "is", "are"], answer: 2 },
        { q: "She ___ like horror movies.", options: ["isn’t", "doesn’t", "don’t"], answer: 1 },
        { q: "I ___ tired today.", options: ["’m not", "don’t", "doesn’t"], answer: 0 },
        { q: "What ___ your sister’s name?", options: ["does", "is", "are"], answer: 1 },
        { q: "How often ___ they go swimming?", options: ["are", "does", "do"], answer: 2 },
        { q: "___ it cold outside?", options: ["Is", "Does", "Do"], answer: 0 },
        { q: "My mom ___ a teacher. She works at my school.", options: ["does", "is", "do"], answer: 1 }
      ]
    },

    {
      type: "mcq", label: "grammar · now or always?", sticker: "brain",
      title: "Now or always?",
      instructions: "Choose the correct option.",
      items: [
        { q: "Look! Our cat ___ on the sofa.", options: ["sleeps", "is sleeping", "sleep"], answer: 1 },
        { q: "Our cat ___ 16 hours a day!", options: ["sleeps", "is sleeping", "sleep"], answer: 0 },
        { q: "Shh! I ___ to music.", options: ["listen", "listens", "’m listening"], answer: 2 },
        { q: "I ___ to music every evening.", options: ["listen", "’m listening", "listens"], answer: 0 },
        { q: "It ___ a lot in November.", options: ["is raining", "rains", "rain"], answer: 1 },
        { q: "Take an umbrella — it ___!", options: ["rains", "rain", "’s raining"], answer: 2 },
        { q: "What ___ you doing right now?", options: ["are", "do", "does"], answer: 0 },
        { q: "What ___ your dad usually do on Sundays?", options: ["is", "does", "do"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "Short texts — like Task 3 of the NMT." },

    {
      type: "mcq", label: "NMT style · short texts", sticker: "clipboard",
      title: "Where can you see it?",
      instructions: `Read the texts. Match choices (A–F) to (1–4). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>at a hair salon</div>
          <div><b>B</b>at a swimming pool</div>
          <div><b>C</b>at a café</div>
          <div><b>D</b>in a school library</div>
          <div><b>E</b>at a train station</div>
          <div><b>F</b>at a pet store</div>
        </div>`,
      items: [
        { q: N("PLEASE NOTE", "Have your hair cut on Tuesdays and get a free wash! Book online or call us."), options: L6, answer: 0 },
        { q: N("QUIET, PLEASE", "You can borrow three books for two weeks. Please don’t eat or drink near the computers."), options: L6, answer: 3 },
        { q: N("TODAY’S SPECIAL", "Hot chocolate and a cookie — only $3. Have a seat and we’ll bring it to your table."), options: L6, answer: 2 },
        { q: N("NEW!", "Fish, food for cats and dogs, and toys for every pet. Ask us for advice — we love animals!"), options: L6, answer: 5 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Do you are happy?", answers: ["Are you happy?"] },
        { wrong: "She don't like milk.", answers: ["She doesn't like milk.", "She does not like milk."] },
        { wrong: "My brother have a new bike.", answers: ["My brother has a new bike."] },
        { wrong: "Does she has a dog?", answers: ["Does she have a dog?"] },
        { wrong: "Look! It snows!", answers: ["Look! It's snowing!", "Look! It is snowing!"] },
        { wrong: "I am play tennis every Saturday.", answers: ["I play tennis every Saturday."] }
      ]
    },

    { type: "part", n: "05", icon: "stopwatch", title: "Extra drill", text: "Make it automatic." },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Ten quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "?", prompt: "you / be / tired →", answers: ["are you tired"] },
        { cue: "?", prompt: "you / like / cats →", answers: ["do you like cats"] },
        { cue: "?", prompt: "she / have / a sister →", answers: ["does she have a sister"] },
        { cue: "−", prompt: "he / not / have / a car →", answers: ["he doesn't have a car", "he does not have a car"] },
        { cue: "−", prompt: "I / not / be / hungry →", answers: ["i'm not hungry", "i am not hungry"] },
        { cue: "now", prompt: "she / read →", answers: ["she's reading", "she is reading"] },
        { cue: "every day", prompt: "she / read →", answers: ["she reads"] },
        { cue: "now · ?", prompt: "what / you / do →", answers: ["what are you doing"] },
        { cue: "usually · ?", prompt: "what / you / do →", answers: ["what do you do"] },
        { cue: "phrase", prompt: "enjoy yourself = have a good ___", answers: ["time"] }
      ]
    },

    { type: "part", n: "06", icon: "pencil", title: "Writing", text: "Me and my family." },

    {
      type: "write", label: "writing · my family", sticker: "pencil",
      title: "My family: always and right now",
      instructions: "Write <b>6–7 sentences</b>. What does your family usually do on Sundays? What are they doing right now? Use <b>have / has</b> at least twice.",
      words: ["usually", "always", "never", "right now", "at the moment", "have", "has", "doesn’t have", "don’t have", "have breakfast", "have a good time", "is", "are", "does"],
      checks: [
        { label: "have or has", pattern: "\\b(have|has)\\b" },
        { label: "present continuous (am / is / are + -ing)", pattern: "\\b(am|is|are|'m|’m|'s|’s|'re|’re)\\s+\\w+ing\\b" },
        { label: "a verb with -s (likes, works, has…)", pattern: "\\b(\\w+s|has|does|goes)\\b" },
        { label: "3+ words from the list (they light up)", words: 3 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "On Sundays my family usually has a big breakfast together. My dad makes pancakes, and my mom has coffee. My brother never gets up before eleven! We usually go for a walk in the park. Right now my mom is reading a book, and my dad is watching soccer. My cat is sleeping on my bed. We always have a good time together."
    },

    { type: "part", n: "07", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
