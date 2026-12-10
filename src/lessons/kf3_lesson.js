const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-egu7-12-evu70-72",
  kicker: "final test · prefixes · what’s new · how long",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · present perfect, prefixes and suffixes",
  subtitle: "Three topics in one test: prefixes, what’s new and how long. Grammar, word building, exam tasks and writing.",
  stickers: ["hourglass", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "How long has it been?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A half-finished jigsaw puzzle on a table" src="${IMG("puzzle.jpg")}"><figcaption><b>A</b><small>Photo: kallerna · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="The bow of the Titanic on the sea floor" src="${IMG("titanic-bow.jpg")}"><figcaption><b>B</b><small>Photo: NOAA / IFE / URI · public domain</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: How long <b>has</b> this person <b>been doing</b> the puzzle, do you think? <b>Have</b> you ever <b>finished</b> a 1,000-piece puzzle? Is it possible or <b>impossible</b> in one day?</li>
          <li>B: This ship <b>has been lying</b> on the ocean floor for more than a hundred years. What do you know about it? Which <b>invention</b> or story do you find the most <b>unbelievable</b>?</li>
          <li>What’s new in your life? What <b>have</b> you <b>been doing</b> lately?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Prefixes · noun suffixes · adjective suffixes" },

    {
      type: "match", label: "vocabulary · match", sticker: "openbook",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["unreliable", "you can’t trust it to work or to be on time"],
        ["misunderstand", "get the wrong meaning"],
        ["overcharge", "ask somebody to pay too much"],
        ["improvement", "when something gets better"],
        ["weakness", "a part of you that isn’t strong"],
        ["popularity", "when a lot of people like something"],
        ["reasonable", "fair and not too expensive"],
        ["careless", "not thinking about what you’re doing"]
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 style · words in a text", sticker: "clipboard",
      title: "A new start",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Moving to a new city was the most ___ thing that has happened to me this year.", options: ["expected", "unexpected", "expectation", "unexpecting"], answer: 1 },
        { q: "At first I felt really ___ at my new school.", options: ["comfortable", "comfort", "uncomfortable", "discomfortable"], answer: 2 },
        { q: "But my classmates have been very ___.", options: ["help", "helpless", "helping", "helpful"], answer: 3 },
        { q: "My biggest ___ is that I’m a little shy.", options: ["weak", "weakness", "weakly", "weaken"], answer: 1 },
        { q: "My English teacher says I’ve made a big ___ this month.", options: ["improve", "improving", "improvement", "improved"], answer: 2 },
        { q: "So far it’s been the most ___ year of my life!", options: ["forgettable", "unforgettable", "forgetful", "unforgotten"], answer: 1 }
      ]
    },

    {
      type: "gapfill", label: "NMT Task 6 style · word building", sticker: "openbook",
      title: "Build the word",
      instructions: "Write the word in brackets in the correct form. Add a prefix or a suffix.",
      items: [
        { text: "It’s [[impossible]] to finish a 5,000-piece puzzle in one evening." + H("possible"), why: "possible → im-possible." },
        { text: "Sorry, I [[misheard]] you. I thought you said “Tuesday.”" + H("hear · past"), why: "mis- + heard." },
        { text: "The café [[overcharged]] us — we paid $40 for two sodas!" + H("charge · past"), why: "over- + charged." },
        { text: "“Went” is an [[irregular]] verb." + H("regular"), why: "r → ir-regular." },
        { text: "The [[invention]] of the light bulb changed the world." + H("invent"), why: "invent + -ion." },
        { text: "My dad works for the [[government]]." + H("govern"), why: "govern + -ment." },
        { text: "Swimming is great for your [[fitness]]." + H("fit"), why: "fit + -ness." },
        { text: "My cousin is very [[musical]] — she plays three instruments." + H("music"), why: "music + -al." },
        { text: "Be [[careful]]! The floor is wet." + H("care"), why: "care + -ful." },
        { text: "This old phone is [[useless]] — it doesn’t even turn on." + H("use"), why: "use + -less = without use." }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "present perfect · present perfect continuous · for / since" },

    {
      type: "mcq", label: "grammar · what’s new · how long", sticker: "hourglass",
      title: "Simple or continuous?",
      instructions: "Choose the correct option.",
      items: [
        { q: "I ___ my phone. Have you seen it?", options: ["lost", "’ve lost", "’ve been losing"], answer: 1 },
        { q: "Your hands are blue! ___", options: ["Have you been painting?", "Have you painted?", "Do you paint?"], answer: 0 },
        { q: "She ___ three books this month.", options: ["’s been reading", "’s read", "reads"], answer: 1 },
        { q: "How long ___ English?", options: ["have you learned", "are you learning", "have you been learning"], answer: 2 },
        { q: "We’ve lived here ___ 2019.", options: ["for", "since", "from"], answer: 1 },
        { q: "I haven’t seen him ___ ages.", options: ["since", "for", "ago"], answer: 1 },
        { q: "“Where’s Tom?” “He’s ___ to the store.”", options: ["been", "gone", "went"], answer: 1 },
        { q: "I’ve ___ finished my homework — can I go out now?", options: ["yet", "just", "ever"], answer: 1 },
        { q: "Have you ever ___ sushi?", options: ["eaten", "ate", "been eating"], answer: 0 },
        { q: "When ___ learning the guitar?", options: ["have you started", "did you start", "have you been starting"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "NMT Task 6 style · ⏱ 5 minutes" },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "clipboard",
      title: "Hi from Denver!",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the message. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Hi! I ___ at a music camp in Denver for two weeks now.", options: ["am", "was", "have been", "had"], answer: 2 },
        { q: "I ___ a lot of new friends.", options: ["make", "have made", "am making", "made"], answer: 1 },
        { q: "We ___ for the big concert since Monday.", options: ["practice", "practiced", "have been practicing", "are practiced"], answer: 2 },
        { q: "It’s the first time I ___ on a real stage!", options: ["sing", "sang", "am singing", "have sung"], answer: 3 },
        { q: "The food here is ___ — not expensive and really tasty.", options: ["reasonable", "reasoning", "unreasonable", "reason"], answer: 0 },
        { q: "I ___ my mom yet, so please tell her I’m OK!", options: ["didn’t call", "haven’t called", "don’t call", "haven’t been calling"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I have seen this movie yesterday.", answers: ["I saw this movie yesterday."] },
        { wrong: "I'm living here since 2020.", answers: ["I've lived here since 2020.", "I have lived here since 2020.", "I've been living here since 2020.", "I have been living here since 2020."] },
        { wrong: "How long do you know Emma?", answers: ["How long have you known Emma?"] },
        { wrong: "She's been knowing him for years.", answers: ["She's known him for years.", "She has known him for years."] },
        { wrong: "It's unpossible to sleep with this noise.", answers: ["It's impossible to sleep with this noise.", "It is impossible to sleep with this noise."] },
        { wrong: "Sorry, I misunderstanded you.", answers: ["Sorry, I misunderstood you."] },
        { wrong: "Happyness is more important than money.", answers: ["Happiness is more important than money."] },
        { wrong: "The trip was very enjoy.", answers: ["The trip was very enjoyable."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "What’s new in my life." },

    {
      type: "write", label: "writing · what’s new in my life", sticker: "pencil",
      title: "What’s new in my life",
      instructions: "Write <b>80–120 words</b>. What has happened in your life lately? What have you been doing — and for how long? Use the present perfect, the present perfect continuous, <b>for</b> or <b>since</b>, and at least <b>4 words with a prefix or a suffix</b>.",
      words: ["just", "already", "yet", "ever", "never", "for", "since", "lately", "recently", "so far", "unexpected", "unbelievable", "impossible", "improvement", "happiness", "ability", "helpful", "careful", "useful", "enjoyable", "unforgettable"],
      checks: [
        { label: "present perfect (have / has + V3)", pattern: "\\b(have|has|'ve|’ve)\\s+(just\\s+|already\\s+|never\\s+|ever\\s+|recently\\s+)?(\\w+ed|been|done|made|seen|met|had|read|won|lost|found|got|gone|taken|written|begun|started|known)\\b" },
        { label: "present perfect continuous (have been + -ing)", pattern: "\\b(have|has|'ve|’ve|'s|’s)\\s+been\\s+\\w+ing\\b" },
        { label: "for or since", pattern: "\\b(for|since)\\b" },
        { label: "no “since two years” (for + period!)", pattern: "^(?![\\s\\S]*\\bsince\\s+(two|three|four|five|six|a|many|\\d+)\\s+(years|months|weeks|days|hours)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "A lot has happened lately! I’ve just started a new job at a café near my school. I’ve been working there since January, and so far it’s been really enjoyable. My boss is helpful and the customers are mostly friendly. I’ve also been learning Spanish for three months. It isn’t impossible, but irregular verbs are a nightmare! I haven’t been to Spain yet, but I’m saving money. My biggest improvement this year? I’ve become more careful with money. It’s been an unforgettable winter."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
