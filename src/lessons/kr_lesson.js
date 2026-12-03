const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const CLUE = t => `<div class="clue">🔐 <b>VAULT CODE</b><span>${t}</span></div>`;
const LESSON = {
  id: "the-vault-review-egu",
  kicker: "mission · four rooms · one code",
  titleHTML: 'The <em>Vault</em>',
  title: "The Vault",
  subtitle: "A night mission in New York. Four rooms, four traps you already know — and one code that opens the vault.",
  stickers: ["lock-key", "oldkey"],
  confetti: ["gold", "moneybag", "oldkey", "star", "sparkles"],

  sections: [

    /* ================= 00 · LAST TIME ================= */
    { type: "part", n: "00", icon: "repeat", title: "Last time…", text: "Security check: the traps from your error log." },

    {
      type: "mcq", label: "review · error log", sticker: "repeat",
      title: "Security check",
      instructions: "Eight traps from last time. Answer fast — the guards are watching.",
      items: [
        { q: "Last spring I decided to ___ part in a city race.", options: ["make", "take", "do"], answer: 1 },
        { q: "Please pay ___ to the instructions.", options: ["attention", "interest", "care"], answer: 0 },
        { q: "Don’t give ___ — you’re almost there!", options: ["in", "off", "up"], answer: 2 },
        { q: "Too much coffee can ___ your sleep.", options: ["affect", "effect", "infect"], answer: 0 },
        { q: "I ___ three hours on this project yesterday.", options: ["passed", "spent", "took"], answer: 1 },
        { q: "This app helps me keep ___ of my homework.", options: ["track", "note", "eye"], answer: 0 },
        { q: "While we ___ to school, it started to snow.", options: ["walked", "have walked", "were walking"], answer: 2 },
        { q: "We ___ never seen snow before that winter.", options: ["had", "have", "were"], answer: 0 }
      ]
    },

    /* ================= 01 · BRIEFING ================= */
    { type: "part", n: "01", icon: "detective", title: "Briefing", text: "Your mission, two places, one minute each." },

    {
      type: "rule", label: "speaking · mission briefing", sticker: "detective",
      title: "Agent, you’re in New York",
      html: `
        <div class="brief">
          <div><b class="t">Room 1</b>Now or always?</div>
          <div><b class="t">Room 2</b>What’s next?</div>
          <div><b class="t">Room 3</b>the — or nothing?</div>
          <div><b class="t">Room 4</b>The right word</div>
        </div>
        <p>Every room hides <b>one digit</b> of the vault code. Solve the room, check it, then read the 🔐 clue.</p>
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="The main hall of a huge, busy train station in New York" src="${IMG("station.jpg")}"><figcaption><b>A</b> · Grand Central Terminal<small>Photo: mattbuck · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A long reading room with lamps, desks and people studying" src="${IMG("library.jpg")}"><figcaption><b>B</b> · the New York Public Library<small>Photo: Diliff · CC BY 2.5 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What are the people <b>doing</b> right now? Where do you think they’<b>re going</b>?</li>
          <li>Why is it <i>Grand Central Terminal</i> but <i><b>the</b> New York Public Library</i>?</li>
          <li>B: What do people usually <b>do</b> here? Do you study better in a library or at home?</li>
          <li>Your mission is tonight. What <b>are you going to</b> do first? What <b>will</b> you do if something goes wrong?</li>
        </ol>`
    },

    /* ================= 02 · ROOM 1 ================= */
    { type: "part", n: "02", icon: "mobile", title: "Room 1 · Now or always?", text: "Present simple, present continuous, verbs that don’t like -ing." },

    {
      type: "gapfill", label: "room 1 · present forms", sticker: "mobile",
      title: "The guard’s messages",
      instructions: "Write the correct present form of the verb in brackets." + CLUE("Digit 1 = how many of your answers end in <b>-ing</b>?"),
      items: [
        { text: "Shh! The guard [[is sleeping|'s sleeping]]" + H("sleep") + " in his chair.", why: "happening now → is + -ing." },
        { text: "He [[lives]]" + H("live") + " in Brooklyn — he was born there.", why: "permanent → present simple." },
        { text: "Sorry, I [[don't understand|do not understand]]" + H("not understand") + " the map.", why: "understand is a state verb — no -ing." },
        { text: "Why [[are you laughing]]" + H("you / laugh") + "? This is serious!", why: "right now → are you + -ing." },
        { text: "This room [[smells]]" + H("smell") + " of old books.", why: "smell = has a smell → state, no -ing." },
        { text: "I [['m thinking|am thinking]]" + H("think") + " about the code — give me a minute.", why: "think = use your brain now → -ing is OK." },
        { text: "The alarm [[goes]]" + H("go") + " off at midnight every night.", why: "a fixed habit → present simple." },
        { text: "Who does this key [[belong]]" + H("belong") + " to?", why: "belong is a state verb; does + base form." }
      ]
    },

    /* ================= 03 · ROOM 2 ================= */
    { type: "part", n: "03", icon: "calendar", title: "Room 2 · What’s next?", text: "Five ways to talk about the future." },

    {
      type: "mcq", label: "room 2 · future forms", sticker: "calendar",
      title: "The plan for tonight",
      instructions: "Choose the correct option." + CLUE("Digit 2 = how many correct answers use <b>going to</b>?"),
      items: [
        { q: "I ___ the boss at 6 tomorrow. We booked a table at a diner.", options: ["will meet", "’m meeting", "meet"], answer: 1 },
        { q: "Look at those black clouds! It ___ rain.", options: ["will", "’s going to", "rains"], answer: 1 },
        { q: "“The phone’s ringing.” — “I ___ it.”", options: ["’ll get", "’m going to get", "get"], answer: 0 },
        { q: "The last train ___ at 11:40. It’s on the timetable.", options: ["is leaving", "will be leaving", "leaves"], answer: 2 },
        { q: "Text me as soon as you ___ inside.", options: ["will get", "get", "are getting"], answer: 1 },
        { q: "I’ve decided: I ___ apply to a university in Kyiv.", options: ["’m going to", "’ll", "am"], answer: 0 },
        { q: "I think robots ___ do most jobs one day.", options: ["are doing", "will", "do"], answer: 1 },
        { q: "We ___ a party on Saturday — it’s all planned and everybody’s invited.", options: ["’re having", "will have", "have"], answer: 0 }
      ]
    },

    /* ================= 04 · ROOM 3 ================= */
    { type: "part", n: "04", icon: "map", title: "Room 3 · the — or nothing?", text: "Places, groups, things there’s only one of." },

    {
      type: "sort", label: "room 3 · articles and place names", sticker: "map",
      title: "Sort the map",
      instructions: "Does it need <b>the</b>? Drag each word to the right box — or tap a word, then tap a box." + CLUE("Digit 3 = how many words are in the <b>no the</b> box?"),
      categories: [
        { name: "the ___", words: ["Netherlands", "Alps", "Black Sea", "New York Public Library", "elderly", "White House"] },
        { name: "no the", words: ["Mount Everest", "Central Park", "Lake Michigan", "Times Square"] }
      ]
    },

    /* ================= 05 · ROOM 4 ================= */
    { type: "part", n: "05", icon: "brain", title: "Room 4 · The right word", text: "Collocations — like Task 5 of the NMT." },

    {
      type: "mcq", label: "room 4 · NMT Task 5 style", sticker: "brain",
      title: "An agent’s diary",
      instructions: `<span class="timer-note">⏱ 4 minutes</span><br>Read the diary. Choose the correct option (A–D) for each gap.` + CLUE("Digit 4 = how many correct answers are option <b>A</b>?"),
      items: [
        { q: "These days I ___ most of my free time training for missions.", options: ["A · pass", "B · spend", "C · take", "D · use"], answer: 1 },
        { q: "On weekends I sometimes hang ___ with other agents at a café.", options: ["A · out", "B · up", "C · on", "D · off"], answer: 0 },
        { q: "I still can’t make ___ my mind about my next city.", options: ["A · out", "B · off", "C · in", "D · up"], answer: 3 },
        { q: "My boss ___ sleeping eight hours before every mission.", options: ["A · recommends", "B · advises to", "C · offers", "D · insists"], answer: 0 },
        { q: "One small mistake can make a big ___.", options: ["A · difference", "B · change", "C · effect", "D · result"], answer: 0 },
        { q: "I hate it when I’m running ___ for a meeting.", options: ["A · late", "B · slow", "C · behind", "D · after"], answer: 0 }
      ]
    },

    /* ================= 06 · THE VAULT ================= */
    { type: "part", n: "06", icon: "lock-key", title: "The vault", text: "Four digits. One try at a time." },

    {
      type: "vault", label: "escape game · open the vault", sticker: "lock-key",
      title: "Crack the code",
      instructions: "Use ▲ ▼ (or type the digits) to set the code from the four rooms. Then press <b>Check</b>.",
      code: [3, 2, 4, 4],
      clues: [
        "Room 1 · how many answers end in <b>-ing</b>?",
        "Room 2 · how many answers use <b>going to</b>?",
        "Room 3 · how many words are in the <b>no the</b> box?",
        "Room 4 · how many answers are option <b>A</b>?"
      ],
      prize: "moneybag",
      openTitle: "Vault open!",
      openText: "Mission complete, agent. Now — the alarm. 🚨"
    },

    /* ================= 07 · ALARM ================= */
    { type: "part", n: "07", icon: "bell", title: "The alarm!", text: "Six mistakes set it off. Fix them to escape." },

    {
      type: "correct", label: "fix it · your typical mistakes", sticker: "bell",
      title: "Switch off the alarm",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "After the mission I'll go to the bed.", answers: ["After the mission I'll go to bed.", "After the mission I will go to bed."] },
        { wrong: "The life is too short to be bored.", answers: ["Life is too short to be bored."] },
        { wrong: "I'm knowing the way out.", answers: ["I know the way out."] },
        { wrong: "If the guard will wake up, we'll run.", answers: ["If the guard wakes up, we'll run.", "If the guard wakes up, we will run."] },
        { wrong: "Look! It snows outside!", answers: ["Look! It's snowing outside!", "Look! It is snowing outside!"] },
        { wrong: "I passed two hours in that room.", answers: ["I spent two hours in that room."] }
      ]
    },

    /* ================= 08 · TALK ================= */
    { type: "part", n: "08", icon: "speech", title: "Interrogation", text: "Spin it — answer, then question me." },

    {
      type: "wheel", label: "speaking · interrogation", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 3–4 sentences — then ask me the same question.",
      items: [
        { icon: "🗽", short: "travel", q: "Which city or country would you <b>love to visit</b>? Name two places there — with or without <b>the</b>!" },
        { icon: "📱", short: "these days", q: "What <b>are you doing</b> these days that you didn’t do last year?" },
        { icon: "📅", short: "weekend", q: "What <b>are you doing</b> this weekend? Is it arranged or just an idea?" },
        { icon: "🎓", short: "future", q: "What <b>are you going to</b> do after school? Have you <b>made up your mind</b>?" },
        { icon: "⏰", short: "late", q: "Are you <b>always running late</b>? For what — and why?" },
        { icon: "🏃", short: "race", q: "Did you ever <b>take part</b> in a competition? Did you <b>give up</b> or keep going?" },
        { icon: "📵", short: "phone", q: "How much time do you <b>spend</b> on your phone? Does it <b>affect</b> your sleep?" },
        { icon: "🔮", short: "2035", q: "What <b>will</b> your life be like in ten years? What <b>won’t</b> change?" }
      ]
    },

    /* ================= 09 · SPEED ================= */
    { type: "part", n: "09", icon: "stopwatch", title: "Speed", text: "Make the traps automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve traps, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "now", prompt: "Shh! The baby ___ (sleep).", answers: ["is sleeping", "'s sleeping"] },
        { cue: "state verb", prompt: "Sorry, I ___ (not understand).", answers: ["don't understand", "do not understand"] },
        { cue: "arranged", prompt: "I ___ (meet) Chloe at 6 tomorrow.", answers: ["'m meeting", "am meeting"] },
        { cue: "I can see it", prompt: "Look at the clouds! It ___ (rain).", answers: ["'s going to rain", "is going to rain"] },
        { cue: "decide now", prompt: "The phone’s ringing. I ___ (get) it.", answers: ["'ll get", "will get"] },
        { cue: "timetable", prompt: "The train ___ (leave) at 7:40.", answers: ["leaves"] },
        { cue: "when + …", prompt: "Call me when you ___ (get) home.", answers: ["get"] },
        { cue: "the or nothing?", prompt: "go to / bed →", answers: ["go to bed"] },
        { cue: "the or nothing?", prompt: "climb / Mount Everest →", answers: ["climb Mount Everest"] },
        { cue: "the or nothing?", prompt: "swim in / Black Sea →", answers: ["swim in the Black Sea"] },
        { cue: "the or nothing?", prompt: "help / elderly →", answers: ["help the elderly"] },
        { cue: "the or nothing?", prompt: "live in / Netherlands →", answers: ["live in the Netherlands"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: twelve collocations",
      instructions: "Write the missing word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "collocation", prompt: "___ part in a race", answers: ["take"] },
        { cue: "collocation", prompt: "___ attention to", answers: ["pay"] },
        { cue: "collocation", prompt: "___ time on your phone", answers: ["spend"] },
        { cue: "collocation", prompt: "keep ___ of your homework", answers: ["track"] },
        { cue: "collocation", prompt: "make a big ___", answers: ["difference"] },
        { cue: "verb", prompt: "It can ___ your sleep.", answers: ["affect"] },
        { cue: "noun", prompt: "It has a bad ___ on your sleep.", answers: ["effect"] },
        { cue: "phrasal verb", prompt: "make ___ your mind", answers: ["up"] },
        { cue: "phrasal verb", prompt: "hang ___ with friends", answers: ["out"] },
        { cue: "phrasal verb", prompt: "Don’t give ___!", answers: ["up"] },
        { cue: "be behind", prompt: "I’m running ___.", answers: ["late"] },
        { cue: "collocation", prompt: "___ to a university", answers: ["apply"] }
      ]
    },

    /* ================= 10 · ERROR LOG ================= */
    { type: "part", n: "10", icon: "star", title: "Error log", text: "What’s still in your log? We fix it next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
