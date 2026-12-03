const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "boss-level-checkpoint1-past-tenses",
  kicker: "final test · was / did / was doing / used to / have done · words",
  titleHTML: 'Boss <em>level</em>',
  title: "Boss level",
  subtitle: "Seven levels, one boss. Everything we’ve done about the past — plus the words for people and take / bring. Can you clear them all?",
  stickers: ["joystick", "trophy"],
  confetti: ["joystick", "trophy", "star", "sparkles", "zap"],

  sections: [

    /* ================= START ================= */
    { type: "part", n: "00", icon: "joystick", title: "Press start", text: "Warm up your story brain." },

    {
      type: "rule", label: "warm-up · tell the story", sticker: "joystick",
      title: "What happened?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="People with umbrellas in a narrow street on a rainy day" src="${IMG("rain.jpg")}"><figcaption><b>A</b><small>Photo: David Kernan · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A woman lying on a pier reading a book next to her bike" src="${IMG("readingbike.jpg")}"><figcaption><b>B</b><small>Photo: Jules Verne Times Two · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: It <b>was raining</b>. What <b>were</b> the people <b>doing</b>? What <b>happened</b> next? Tell a story in 4 sentences.</li>
          <li>B: Where <b>was</b> she? How <b>did</b> she <b>get</b> there? What <b>was</b> she <b>reading</b> when her phone <b>rang</b>?</li>
          <li>Have you <b>ever</b> read a book outside? When <b>did</b> you last <b>get</b> caught in the rain?</li>
        </ol>`
    },

    /* ================= LEVEL 1 ================= */
    { type: "part", n: "01", icon: "star", title: "Level 1 · was / were", text: "Easy start." },

    {
      type: "gapfill", label: "level 1 · was or were", sticker: "star",
      title: "Where were you?",
      instructions: "Write <b>was</b>, <b>were</b>, <b>wasn’t</b> or <b>weren’t</b>.",
      items: [
        { text: "I [[was]] at home all day yesterday.", why: "I → was." },
        { text: "My friends [[were]] at the mall.", why: "they → were." },
        { text: "[[Were]] you tired after the trip?", why: "you → Were…?" },
        { text: "The movie [[wasn’t|wasnt|was not]] good, so we left early." + H("−"), why: "it → wasn’t." },
        { text: "Where [[were]] you at 8 o’clock last night?", why: "you → were." },
        { text: "The tickets [[weren’t|werent|were not]] expensive — only $5." + H("−"), why: "they → weren’t." },
        { text: "It [[was]] cold, and the streets [[were]] empty.", why: "it → was, streets → were." },
        { text: "“Was Emma at school?” — “No, she [[wasn’t|wasnt]].”", why: "short answer: No, she wasn’t." }
      ]
    },

    /* ================= LEVEL 2 ================= */
    { type: "part", n: "02", icon: "zap", title: "Level 2 · past simple", text: "Regular, irregular, did / didn’t." },

    {
      type: "mcq", label: "level 2 · past simple", sticker: "zap",
      title: "What did you do?",
      instructions: "Choose the correct option.",
      items: [
        { q: "Last weekend we ___ a movie at home.", options: ["watch", "watched", "watching"], answer: 1 },
        { q: "My dad ___ me a new phone for my birthday.", options: ["buyed", "bought", "buys"], answer: 1 },
        { q: "I ___ to the party. I was sick.", options: ["didn’t go", "didn’t went", "don’t went"], answer: 0 },
        { q: "___ you see Jake yesterday?", options: ["Were", "Do", "Did"], answer: 2 },
        { q: "What time ___ home?", options: ["did you get", "did you got", "you got"], answer: 0 },
        { q: "She ___ her keys and couldn’t get in.", options: ["losed", "lost", "lose"], answer: 1 },
        { q: "We ___ pizza and ___ board games.", options: ["eat … play", "ate … played", "ate … plaied"], answer: 1 },
        { q: "“Did you like the concert?” — “Yes, I ___.”", options: ["liked", "was", "did"], answer: 2 }
      ]
    },

    /* ================= LEVEL 3 ================= */
    { type: "part", n: "03", icon: "rewind", title: "Level 3 · was doing or did?", text: "Background vs. the event." },

    {
      type: "gapfill", label: "level 3 · past continuous or past simple", sticker: "rewind",
      title: "The worst Monday",
      instructions: "Write the verb in the past continuous (<b>was / were + -ing</b>) or the past simple.",
      items: [
        { text: "On Monday morning it [[was raining]] really hard." + H("rain"), why: "background → was raining." },
        { text: "I [[was running]] to the bus stop when I fell into a puddle." + H("run"), why: "background action → was running." },
        { text: "While I [[was cleaning]] my shoes, the bus left!" + H("clean"), why: "while → past continuous." },
        { text: "So I [[called]] my mom." + H("call"), why: "one event → past simple." },
        { text: "She [[was driving]] to work, so she couldn’t answer." + H("drive"), why: "in progress → was driving." },
        { text: "When I finally [[got]] to school, the lesson had already started." + H("get"), why: "when + event → got." },
        { text: "My classmates [[were writing]] a test when I walked in." + H("write"), why: "background → were writing." },
        { text: "The teacher [[looked]] at me and smiled: “Nice shoes!”" + H("look"), why: "short action → looked." }
      ]
    },

    /* ================= LEVEL 4 ================= */
    { type: "part", n: "04", icon: "rewind", title: "Level 4 · used to", text: "Then — but not now." },

    {
      type: "correct", label: "level 4 · used to", sticker: "rewind",
      title: "Then and now",
      instructions: "Write a sentence with <b>used to</b> or <b>didn’t use to</b>. Follow the example in brackets.",
      items: [
        { wrong: "I had long hair when I was little. (I used to…)", answers: ["I used to have long hair."] },
        { wrong: "We lived in a small apartment. Now we live in a house. (We used to…)", answers: ["We used to live in a small apartment."] },
        { wrong: "My brother didn't like vegetables. Now he loves them. (My brother didn't…)", answers: ["My brother didn't use to like vegetables.", "My brother did not use to like vegetables."] },
        { wrong: "My parents went dancing every Saturday. (My parents used to…)", answers: ["My parents used to go dancing every Saturday."] },
        { wrong: "Ask your grandma: play outside a lot? (Did you…)", answers: ["Did you use to play outside a lot?"] },
        { wrong: "I was afraid of the dark. Now I'm not. (I used to…)", answers: ["I used to be afraid of the dark."] }
      ]
    },

    /* ================= LEVEL 5 ================= */
    { type: "part", n: "05", icon: "shooting-star", title: "Level 5 · have you ever…?", text: "Present perfect: experiences, been / gone." },

    {
      type: "mcq", label: "level 5 · present perfect", sticker: "shooting-star",
      title: "Life so far",
      instructions: "Choose the correct option.",
      items: [
        { q: "___ you ever ___ sushi?", options: ["Did … eat", "Have … eaten", "Have … ate"], answer: 1 },
        { q: "I ___ to London. I’d love to go!", options: ["have never been", "have never gone", "never was"], answer: 0 },
        { q: "“Where’s Chloe?” — “She ___ to the store. She’ll be back soon.”", options: ["has been", "has gone", "went"], answer: 1 },
        { q: "My mom ___ three books this month.", options: ["has read", "has readed", "have read"], answer: 0 },
        { q: "“Have you finished your homework?” — “No, I ___.”", options: ["didn’t", "haven’t", "hasn’t"], answer: 1 },
        { q: "This is the best pizza I’ve ever ___.", options: ["eat", "ate", "eaten"], answer: 2 },
        { q: "___ your brother ever ___ a horse?", options: ["Has … ridden", "Have … ridden", "Has … rode"], answer: 0 },
        { q: "We ___ that movie twice. Let’s watch something else.", options: ["saw yet", "have seen", "has seen"], answer: 1 }
      ]
    },

    /* ================= LEVEL 6 ================= */
    { type: "part", n: "06", icon: "calendar", title: "Level 6 · for, since, ago", text: "Then & Now — perfect or past?" },

    {
      type: "gapfill", label: "level 6 · perfect or past", sticker: "calendar",
      title: "How long?",
      instructions: "Write <b>for</b>, <b>since</b> or <b>ago</b> — or the correct verb form.",
      items: [
        { text: "I’ve known my best friend [[since]] first grade.", why: "since + a point in time." },
        { text: "We’ve lived here [[for]] six years.", why: "for + a period." },
        { text: "I met her three years [[ago]].", why: "time + ago → past simple." },
        { text: "My cousin has had a dog [[since]] 2022.", why: "since + year." },
        { text: "How long [[have you had]] your phone?" + H("you / have"), why: "how long → have you had." },
        { text: "I [[got]] it two months ago." + H("get"), why: "ago → past simple." },
        { text: "Megan [[has been]] sick since Monday." + H("be"), why: "since → has been." },
        { text: "When [[did you start]] learning English?" + H("you / start"), why: "when…? → past simple." }
      ]
    },

    /* ================= LEVEL 7 · WORDS ================= */
    { type: "part", n: "07", icon: "speech", title: "Level 7 · words", text: "What’s she like? · take or bring?" },

    {
      type: "match", label: "level 7 · what’s he like?", sticker: "speech",
      title: "People words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["reliable", "you can always trust them to help"],
        ["confident", "sure of yourself"],
        ["shy", "nervous with new people"],
        ["hard-working", "works a lot and doesn’t give up"],
        ["generous", "happy to give things to others"],
        ["honest", "always tells the truth"],
        ["patient", "can wait calmly"],
        ["creative", "has lots of new ideas"]
      ]
    },

    {
      type: "mcq", label: "level 7 · take, bring, it takes", sticker: "speech",
      title: "Take or bring?",
      instructions: "Choose the correct option.",
      items: [
        { q: "It ___ me 20 minutes to walk to school.", options: ["takes", "brings", "makes"], answer: 0 },
        { q: "Are you going to the kitchen? Can you ___ me some water?", options: ["take", "bring", "get to"], answer: 1 },
        { q: "___ an umbrella with you — it’s going to rain.", options: ["Bring", "Take", "Make"], answer: 1 },
        { q: "My aunt always ___ us cookies when she visits.", options: ["brings", "takes", "does"], answer: 0 },
        { q: "Can I ___ a photo of you?", options: ["make", "do", "take"], answer: 2 },
        { q: "You can borrow my book, but please ___ it back on Monday.", options: ["take", "bring", "go"], answer: 1 }
      ]
    },

    /* ================= BOSS ================= */
    { type: "part", n: "08", icon: "trophy", title: "The boss", text: "Ten mistakes. One shot each. Fix them all!" },

    {
      type: "correct", label: "boss · fix it", sticker: "trophy",
      title: "Defeat the boss",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "We was at the beach last summer.", answers: ["We were at the beach last summer."] },
        { wrong: "Did you went to the party?", answers: ["Did you go to the party?"] },
        { wrong: "I didn't saw the message.", answers: ["I didn't see the message.", "I did not see the message."] },
        { wrong: "While I watched TV, the lights went out.", answers: ["While I was watching TV, the lights went out."] },
        { wrong: "My grandpa use to work on a farm.", answers: ["My grandpa used to work on a farm."] },
        { wrong: "I have seen this movie last week.", answers: ["I saw this movie last week."] },
        { wrong: "She has gone to Paris twice — she loved it!", answers: ["She has been to Paris twice — she loved it!", "She has been to Paris twice - she loved it!", "She has been to Paris twice, she loved it!"] },
        { wrong: "I have lived here since five years.", answers: ["I have lived here for five years.", "I've lived here for five years."] },
        { wrong: "We moved here before two years.", answers: ["We moved here two years ago."] },
        { wrong: "Have you ever ate octopus?", answers: ["Have you ever eaten octopus?"] }
      ]
    },

    /* ================= SPEED ================= */
    { type: "part", n: "09", icon: "stopwatch", title: "Bonus round", text: "Irregular verbs — fast!" },

    {
      type: "drill", label: "bonus · irregular verbs", sticker: "stopwatch",
      title: "Twelve verbs, twice each",
      instructions: "Write <b>past simple + V3</b> with a space (go → <i>went gone</i>) and press <b>Enter</b>.",
      items: [
        { cue: "verb", prompt: "go →", answers: ["went gone"] },
        { cue: "verb", prompt: "see →", answers: ["saw seen"] },
        { cue: "verb", prompt: "eat →", answers: ["ate eaten"] },
        { cue: "verb", prompt: "be →", answers: ["was were been", "was/were been", "was been", "were been"] },
        { cue: "verb", prompt: "buy →", answers: ["bought bought"] },
        { cue: "verb", prompt: "write →", answers: ["wrote written"] },
        { cue: "verb", prompt: "take →", answers: ["took taken"] },
        { cue: "verb", prompt: "give →", answers: ["gave given"] },
        { cue: "verb", prompt: "lose →", answers: ["lost lost"] },
        { cue: "verb", prompt: "ride →", answers: ["rode ridden"] },
        { cue: "verb", prompt: "know →", answers: ["knew known"] },
        { cue: "verb", prompt: "fall →", answers: ["fell fallen"] }
      ]
    },

    /* ================= ERROR LOG ================= */
    { type: "part", n: "10", icon: "star", title: "Error log", text: "Every mistake you made today — the review game uses them." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
