const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "final-egiu21-22-29-33-evu20-24-26",
  kicker: "final test · might · must · the passive · NMT Tasks 3, 5, 6",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · might, must, the passive, health, city life and food",
  subtitle: "Three topics in one test: it might be the flu, city rules, how it’s made. Words, grammar and three NMT tasks with a timer.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Do you remember?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Two empty chairs in a barber shop" src="${IMG("barber.jpg")}"><figcaption><b>A</b><small>Photo: Wilfredor · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A clay tennis court with red seats" src="${IMG("court.jpg")}"><figcaption><b>B</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Do you <b>have to</b> make an appointment at a barber shop? How often <b>are</b> the chairs <b>cleaned</b>, do you think?</li>
          <li>B: What <b>mustn’t</b> you do on a tennis court? Where <b>was</b> tennis <b>invented</b>, do you think? It <b>might</b> be…</li>
          <li>You have a sore throat before a match. What <b>should</b> you do? <b>Can</b> you still play?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Health · city life" },

    {
      type: "match", label: "vocabulary · match", sticker: "openbook",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["a sore throat", "it hurts when you swallow"],
        ["a temperature", "your body is hotter than normal"],
        ["a bandage", "you put it around a cut"],
        ["a drugstore", "a store where you buy medicine"],
        ["rush hour", "the time when the roads are very busy"],
        ["nightlife", "concerts, clubs and shows in the evening"],
        ["crowded", "full of people"],
        ["pollution", "dirty air and water"]
      ]
    },

    { type: "part", n: "03", icon: "clipboard", title: "Exam practice", text: "NMT Tasks 3, 5, 6 — timer on." },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "Around town",
      instructions: `<span class="timer-note">⏱ 7 minutes</span><br>Read the texts. Match choices (A–H) to (1–6). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>You might have to wait.</div>
          <div><b>B</b>You don’t have to pay.</div>
          <div><b>C</b>You mustn’t use your phone here.</div>
          <div><b>D</b>You should bring something with you.</div>
          <div><b>E</b>Something is made in this place.</div>
          <div><b>F</b>This place is being repaired.</div>
          <div><b>G</b>You have to book a time first.</div>
          <div><b>H</b>Children can’t come in alone.</div>
        </div>`,
      items: [
        { q: N("CITY POOL", "Closed until March 1. New changing rooms are being built. Sorry!"), options: L8, answer: 5 },
        { q: N("DR. KIM’S OFFICE", "Busy morning! The waiting time today is about 40 minutes."), options: L8, answer: 0 },
        { q: N("HISTORY MUSEUM", "Free entry on the first Sunday of every month."), options: L8, answer: 1 },
        { q: N("HOSPITAL · WARD 3", "Phones off, please. Our patients are resting."), options: L8, answer: 2 },
        { q: N("GREEN HILL FARM SHOP", "All our cheese is made right here on the farm from our own milk."), options: L8, answer: 4 },
        { q: N("YOGA IN THE PARK", "Classes start at 9 a.m. Bring a mat and a bottle of water."), options: L8, answer: 3 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 · words in a text", sticker: "clipboard",
      title: "A week in the city",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "When I visited my aunt in Chicago, we got ___ in traffic every morning.", options: ["stuck", "lost", "late", "busy"], answer: 0 },
        { q: "It was ___ hour, so the streets were full of cars.", options: ["busy", "rush", "fast", "quick"], answer: 1 },
        { q: "Downtown, there was nowhere to ___, so we took the train.", options: ["stop", "stay", "park", "leave"], answer: 2 },
        { q: "The city has a lively ___ — there are concerts every night.", options: ["nightlife", "night out", "nighttime", "nightclub"], answer: 0 },
        { q: "But the ___ is bad: on some days the sky looks gray.", options: ["crime", "pollution", "value", "mix"], answer: 1 },
        { q: "I loved it, but by Friday I was completely ___.", options: ["stressful", "crowded", "exhausted", "lively"], answer: 2 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "Feeling better",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last week I had a terrible cold. My mom said, “You ___ go to school today.”", options: ["don’t should", "shouldn’t", "mustn’t to", "can’t to"], answer: 1 },
        { q: "I ___ stay in bed for three days.", options: ["had to", "must", "should to", "have"], answer: 0 },
        { q: "The doctor said, “It ___ be the flu, but I’m not sure.”", options: ["can to", "mights", "might", "must to"], answer: 2 },
        { q: "I ___ sleep well because of my cough.", options: ["can’t to", "couldn’t", "mightn’t", "wasn’t"], answer: 1 },
        { q: "Good news: my bike ___ — it’s ready to ride!", options: ["has repaired", "is repairing", "was repair", "has been repaired"], answer: 3 },
        { q: "Tomorrow I ___ go back to school.", options: ["can", "might to", "musts", "have"], answer: 0 }
      ]
    },

    { type: "part", n: "04", icon: "brain", title: "Grammar", text: "The passive · might · must · should" },

    {
      type: "mcq", label: "grammar · mixed", sticker: "brain",
      title: "Choose the right form",
      instructions: "Choose the correct option.",
      items: [
        { q: "This bread ___ every morning in our kitchen.", options: ["bakes", "is baked", "is bake"], answer: 1 },
        { q: "The Eiffel Tower ___ in 1889.", options: ["was built", "built", "is built"], answer: 0 },
        { q: "Look! The road ___.", options: ["is repairing", "has repaired", "is being repaired"], answer: 2 },
        { q: "My phone ___! I can’t find it anywhere.", options: ["has been stolen", "has stolen", "is stealing"], answer: 0 },
        { q: "You ___ wear a seat belt in a car. It’s the law.", options: ["might", "must", "could"], answer: 1 },
        { q: "You ___ bring food — there’s a café inside.", options: ["mustn’t", "can’t", "don’t have to"], answer: 2 },
        { q: "I think you ___ see a doctor about that cough.", options: ["should", "must to", "have"], answer: 0 },
        { q: "___ I open the window? It’s hot in here.", options: ["Might", "May", "Must"], answer: 1 }
      ]
    },

    {
      type: "gapfill", label: "grammar · the passive", sticker: "brain",
      title: "How chocolate is made",
      instructions: "Write the verb in the <b>passive</b>.",
      items: [
        { text: "Cocoa beans [[are grown]] in hot countries." + H("grow"), why: "present passive: are + V3." },
        { text: "They [[are picked]] by hand." + H("pick"), why: "they → are picked." },
        { text: "Then they [[are dried]] in the sun." + H("dry"), why: "dry → dried." },
        { text: "The first chocolate bar [[was made]] in 1847." + H("make"), why: "past passive: was + V3." },
        { text: "Today, chocolate [[is eaten]] all over the world." + H("eat"), why: "eat → eaten." },
        { text: "These cookies [[were invented]] by a woman in Massachusetts." + H("invent"), why: "past, plural → were + V3." },
        { text: "Look — a new chocolate shop [[is being built]] downtown." + H("build"), why: "right now → is being + V3." },
        { text: "Oh no! All the cookies [[have been eaten]]!" + H("eat"), why: "result now → have been + V3." }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "You don't must park here.", answers: ["You mustn't park here.", "You must not park here."] },
        { wrong: "I have a sore throat and I have temperature.", answers: ["I have a sore throat and I have a temperature."] },
        { wrong: "She should to stay in bed.", answers: ["She should stay in bed."] },
        { wrong: "The bridge was build in 1920.", answers: ["The bridge was built in 1920."] },
        { wrong: "Did you have to waited long?", answers: ["Did you have to wait long?"] },
        { wrong: "It might rains tomorrow.", answers: ["It might rain tomorrow."] },
        { wrong: "English is speak all over the world.", answers: ["English is spoken all over the world."] },
        { wrong: "The city center is very crowd on weekends.", answers: ["The city center is very crowded on weekends."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "Is city life healthy?" },

    {
      type: "write", label: "writing · is city life healthy?", sticker: "pencil",
      title: "Is city life healthy?",
      instructions: "Write <b>80–110 words</b>. Is it healthy to live in a big city? What are the advantages and disadvantages? What should people do to stay healthy there? Use <b>must / have to / should</b>, <b>might</b> and one <b>passive</b> sentence.",
      words: ["must", "mustn’t", "have to", "don’t have to", "should", "shouldn’t", "might", "rush hour", "pollution", "crowded", "stressful", "exhausted", "nightlife", "advantages", "disadvantages", "is made", "are grown", "was built"],
      checks: [
        { label: "must / have to / should", pattern: "\\b(must|mustn't|mustn’t|have to|has to|should|shouldn't|shouldn’t)\\b" },
        { label: "might", pattern: "\\bmight\\b" },
        { label: "a passive (is / are / was / were + V3)", pattern: "\\b(is|are|was|were|been)\\s+(\\w+ed|made|built|grown|eaten|done|written|sold|taken|given|seen|known)\\b" },
        { label: "no “should to / must to / don’t must”", pattern: "^(?![\\s\\S]*\\b(should to|must to|don't must|don’t must|might to)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "Living in a big city has advantages and disadvantages. There is great nightlife, and a lot of things are made and sold there, so you can buy almost anything. But the air pollution is bad, and the streets are crowded at rush hour. Life can be stressful, and people might feel exhausted. I think people should walk or ride a bike, not take the car every day. You don’t have to go to a gym — parks are free. You mustn’t forget to sleep well, too. Big cities might not be very healthy, but they are exciting."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
