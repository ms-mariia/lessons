const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "prime-time-review",
  kicker: "character · present perfect · for / since / ago · take / bring",
  titleHTML: 'Prime <em>time</em>',
  title: "Prime time",
  subtitle: "Tonight’s show: five rounds, one big board — and you are the only contestant.",
  stickers: ["trophy", "mic"],
  confetti: ["trophy", "star", "sparkles", "moneybag", "medal"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "mic", title: "Warm-up", text: "Before the show starts." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "mic",
      title: "Have you ever…?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An almost empty airport hall with check-in desks" src="${IMG("airport.jpg")}"><figcaption><b>A</b><small>Photo: Jacek Rużyczka · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="People ice skating on an outdoor rink at night" src="${IMG("rink.jpg")}"><figcaption><b>B</b><small>Photo: Dori · CC BY-SA 3.0 US · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: <b>Have you ever flown</b>? Where to? <b>How long did it take</b>?</li>
          <li>What do you always <b>take</b> with you on a trip? What did you <b>bring back</b> last time?</li>
          <li>B: <b>Have you ever been</b> ice skating? When <b>did you</b> last go?</li>
          <li>Are you <b>confident</b> on the ice — or a bit <b>nervous</b>?</li>
        </ol>`
    },

    /* ================= 2 · ROUND 1 ================= */
    { type: "part", n: "02", icon: "cool", title: "Round 1 · Meet the contestants", text: "What are they like?" },

    {
      type: "match", label: "round 1 · character words", sticker: "cool",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["sensible", "practical — doesn’t do stupid things"],
        ["talented", "very good at something, like music or art"],
        ["creative", "full of new ideas"],
        ["patient", "can wait and doesn’t get angry"],
        ["serious", "doesn’t laugh or joke much"],
        ["reliable", "people can trust him or her"]
      ]
    },

    {
      type: "dragwords", label: "round 1 · who’s who", sticker: "cool",
      title: "Tonight’s players",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["lazy", "shy"],
      items: [
        "Ryan wants to share his prize money with his whole team. He’s so [[generous]].",
        "Brooke never shares anything — not even a cookie! She’s a bit [[mean]].",
        "Kayla’s hands are shaking and she can’t say a word. She’s very [[nervous]].",
        "Tyler answers every question loudly, with a big smile. He’s really [[confident]].",
        "Our host always tells the truth about the score. He’s [[honest]].",
        "Jordan wants the answer NOW and hates waiting. He’s so [[impatient]].",
        "Megan practices for the quiz every evening. She’s very [[hard-working]].",
        "Cody is never late and always does what he promises. He’s [[reliable]]."
      ]
    },

    /* ================= 3 · ROUND 2 ================= */
    { type: "part", n: "03", icon: "news", title: "Round 2 · Breaking news", text: "Something has happened in the studio!" },

    {
      type: "gapfill", label: "round 2 · present perfect", sticker: "news",
      title: "What has happened?",
      instructions: "Put the verb in the <b>present perfect</b>.",
      items: [
        { text: "Oh no! Tyler [[has forgotten|'s forgotten]] the answer!" + H("forget"), why: "has + V3: forget → forgotten." },
        { text: "Look! Somebody [[has taken|'s taken]] my microphone." + H("take"), why: "take → taken." },
        { text: "Listen, everybody — we [[have just won|'ve just won]] a car!" + H("just / win"), why: "just goes before V3: have just won." },
        { text: "[[Have you ever been]] on TV?" + H("you / ever / be"), why: "Have + you + ever + been." },
        { text: "I [[haven't seen|have not seen]] the final round yet." + H("not / see"), why: "yet → haven’t + V3." },
        { text: "My grandma [[has never flown|'s never flown]] in a plane." + H("never / fly"), why: "fly → flown." }
      ]
    },

    /* ================= 4 · ROUND 3 ================= */
    { type: "part", n: "04", icon: "hourglass", title: "Round 3 · Then or now?", text: "Finished time — or until now?" },

    {
      type: "mcq", label: "round 3 · perfect or past", sticker: "hourglass",
      title: "Beat the clock",
      instructions: "Choose the right answer.",
      items: [
        { q: "I ___ my phone last week, but I found it.", options: ["have lost", "lost"], answer: 1 },
        { q: "I ___ my phone! I can’t call you.", options: ["have lost", "lost"], answer: 0 },
        { q: "We’ve known each other ___ we were six.", options: ["for", "since", "ago"], answer: 1 },
        { q: "My cousin moved to Denver two years ___.", options: ["ago", "for", "since"], answer: 0 },
        { q: "How long ___ you had your dog?", options: ["have", "did", "do"], answer: 0 },
        { q: "When ___ you start learning English?", options: ["did", "have", "has"], answer: 0 },
        { q: "She has been sick ___ three days.", options: ["for", "since", "ago"], answer: 0 },
        { q: "___ you ever eaten sushi?", options: ["Have", "Did", "Do"], answer: 0 }
      ]
    },

    /* ================= 5 · THE BIG BOARD ================= */
    { type: "part", n: "05", icon: "moneybag", title: "Round 4 · The big board", text: "Pick a tile. One try each. Find the Daily Double!" },

    {
      type: "board", label: "round 4 · game board", sticker: "moneybag",
      title: "The big board",
      instructions: "Choose any tile. You get <b>one try</b>. 🎤 tiles are speaking — your teacher decides. One tile is a <b>Daily Double</b> (×2)!",
      cats: [
        { name: "What are you like?", tiles: [
          { v: 100, kind: "mcq", q: "She always tells the truth. She’s ___.", options: ["generous", "honest", "serious"], answer: 1 },
          { v: 200, kind: "type", q: "The opposite of <b>patient</b> is ___.", answers: ["impatient"] },
          { v: 300, kind: "talk", q: "🎤 Describe your best friend with <b>three</b> character words. Give an example for each one." }
        ] },
        { name: "Have you ever…?", tiles: [
          { v: 100, kind: "mcq", q: "break → V3?", options: ["broke", "broken", "breaked"], answer: 1 },
          { v: 200, kind: "type", q: "Add <b>already</b>:<br>We have bought the tickets.", answers: ["We have already bought the tickets.", "We've already bought the tickets."] },
          { v: 300, kind: "talk", q: "🎤 Tell me <b>three</b> things you have never done — and <b>one</b> thing you have done many times." }
        ] },
        { name: "How long?", tiles: [
          { v: 100, kind: "mcq", q: "I’ve lived here ___ 2019.", options: ["for", "since", "ago"], answer: 1 },
          { v: 200, kind: "mcq", q: "She arrived three days ___.", options: ["ago", "for", "since"], answer: 0 },
          { v: 300, kind: "type", dd: true, q: "Make the question:<br>how long / you / know / your best friend?", answers: ["How long have you known your best friend?"] }
        ] },
        { name: "Make, do or take?", tiles: [
          { v: 100, kind: "mcq", q: "You look tired. ___ a break!", options: ["Make", "Do", "Take"], answer: 2 },
          { v: 200, kind: "mcq", q: "Don’t worry about the test. Just ___ your best.", options: ["make", "do", "take"], answer: 1 },
          { v: 300, kind: "type", q: "Fix it:<br>I did a mistake yesterday.", answers: ["I made a mistake yesterday."] }
        ] },
        { name: "Bring or take?", tiles: [
          { v: 100, kind: "mcq", q: "Come to my party and ___ your guitar!", options: ["bring", "take"], answer: 0 },
          { v: 200, kind: "type", q: "It ___ me 20 minutes to walk to school yesterday.", answers: ["took"] },
          { v: 300, kind: "talk", q: "🎤 How long does it take you to get to school? What do you take with you every day?" }
        ] }
      ]
    },

    /* ================= 6 · ROUND 5 ================= */
    { type: "part", n: "06", icon: "search", title: "Round 5 · Spot the mistake", text: "One mistake in each sentence." },

    {
      type: "correct", label: "round 5 · find and fix", sticker: "search",
      title: "Fix it for the final",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I have seen this movie yesterday.", answers: ["I saw this movie yesterday."] },
        { wrong: "I live here since 2020.", answers: ["I have lived here since 2020.", "I've lived here since 2020."] },
        { wrong: "Can you take me a glass of water, please?", answers: ["Can you bring me a glass of water, please?", "Can you bring me a glass of water please?"] },
        { wrong: "Please don't make photos in the museum.", answers: ["Please don't take photos in the museum.", "Please do not take photos in the museum."] },
        { wrong: "It takes me twenty minutes for walk to school.", answers: ["It takes me twenty minutes to walk to school."] },
        { wrong: "How long do you know Jake?", answers: ["How long have you known Jake?"] }
      ]
    },

    /* ================= 7 · HOT SEAT ================= */
    { type: "part", n: "07", icon: "speech", title: "The hot seat", text: "Spin, answer, then ask me." },

    {
      type: "wheel", label: "speaking · hot seat", sticker: "speech",
      title: "Spin the hot seat",
      start: "Spin the wheel. Answer in 3 sentences — then ask me the same question.",
      items: [
        { icon: "✈️", short: "ever", q: "What is the most interesting place you <b>have ever been</b> to? When <b>did you go</b>?" },
        { icon: "⏳", short: "how long", q: "<b>How long have you known</b> your best friend? How did you meet?" },
        { icon: "📱", short: "since", q: "<b>How long have you had</b> your phone? What was your first phone like?" },
        { icon: "😎", short: "character", q: "Are you more <b>confident</b> or <b>shy</b>? Has that changed since you were ten?" },
        { icon: "🎒", short: "take", q: "What do you <b>take</b> with you to school every day? What do you sometimes forget?" },
        { icon: "🎁", short: "bring", q: "What did you <b>bring back</b> from your last trip? Who did you give it to?" },
        { icon: "🚌", short: "it takes", q: "<b>How long does it take</b> you to get ready in the morning?" },
        { icon: "🙈", short: "never", q: "Tell me something you <b>have never done</b> but really want to do." }
      ]
    },

    /* ================= 8 · SPEED ================= */
    { type: "part", n: "08", icon: "zap", title: "Lightning round", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · lightning round", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "V3", prompt: "go →", answers: ["gone"] },
        { cue: "V3", prompt: "fly →", answers: ["flown"] },
        { cue: "V3", prompt: "take →", answers: ["taken"] },
        { cue: "past", prompt: "bring →", answers: ["brought"] },
        { cue: "V3", prompt: "forget →", answers: ["forgotten"] },
        { cue: "for or since?", prompt: "___ Monday", answers: ["since", "since monday"] },
        { cue: "for or since?", prompt: "___ two hours", answers: ["for", "for two hours"] },
        { cue: "+ just", prompt: "I / finish / my homework", answers: ["I have just finished my homework.", "I've just finished my homework."] },
        { cue: "?", prompt: "you / ever / be / to New York", answers: ["Have you ever been to New York?"] },
        { cue: "it takes", prompt: "it / take / me / 10 minutes / to walk home (every day)", answers: ["It takes me 10 minutes to walk home.", "It takes me ten minutes to walk home."] },
        { cue: "opposite", prompt: "generous ↔", answers: ["mean"] },
        { cue: "opposite", prompt: "honest ↔", answers: ["dishonest"] }
      ]
    },

    /* ================= 9 · WRITING ================= */
    { type: "part", n: "09", icon: "pencil", title: "Writing", text: "My life so far — in six sentences." },

    {
      type: "write", label: "writing · then & now", sticker: "pencil",
      title: "Me: then & now",
      instructions: "Write <b>6–8 sentences</b> about you. Use the <b>present perfect</b> with <b>for</b> or <b>since</b>, one sentence with <b>ago</b>, one <b>character</b> word and one sentence with <b>take</b> or <b>bring</b>.",
      words: ["for", "since", "ago", "ever", "never", "just", "already", "yet", "confident", "shy", "patient", "reliable", "hard-working", "creative", "it takes", "take", "bring"],
      checks: [
        { label: "have / has + V3", pattern: "\\b(have|has|'ve|'s|’ve|’s)\\s+(never\\s+|just\\s+|already\\s+|ever\\s+)?\\w+(ed|en|wn|ne|ght|own|ade|ad|en|ost|et|eft|ung|unk|ept|ought|aught)\\b" },
        { label: "for or since", pattern: "\\b(for|since)\\b" },
        { label: "… ago", pattern: "\\bago\\b" },
        { label: "take or bring", pattern: "\\b(take|takes|took|taken|bring|brings|brought)\\b" },
        { label: "no “since two years / for 2020”", pattern: "^(?![\\s\\S]*\\b(since\\s+(two|three|four|five|six|\\d+)\\s+(years|months|weeks|days|hours)|for\\s+(19|20)\\d\\d)\\b)[\\s\\S]+$" },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "I have lived in Kyiv since I was born. I started dancing five years ago, and I have danced in three shows since then. I have known my best friend for seven years — she is very reliable. I have never flown in a plane, but I really want to. It takes me fifteen minutes to get to school. I always take my headphones with me, and last summer I brought my mom a cool magnet from Lviv."
    },

    /* ================= 10 · SELF-CHECK ================= */
    { type: "part", n: "10", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
