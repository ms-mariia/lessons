const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "here-and-there-evuel43-44",
  kicker: "take · took · taken · bring · brought",
  titleHTML: 'Here &amp; <em>there</em>',
  title: "Here and there",
  subtitle: "How long does it take? What do you take with you — and what do you bring back?",
  stickers: ["metro", "backpack"],
  confetti: ["metro", "camera", "gift", "sparkles", "check"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "metro", title: "Warm-up", text: "Next stop: the weekend." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "metro",
      title: "A day out",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A skier on a wide snowy slope" src="${IMG("piste.jpg")}"><figcaption><b>A</b><small>Photo: DimiTalen · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A woman climbing a rock wall with a rope" src="${IMG("climbing.jpg")}"><figcaption><b>B</b><small>Photo: kallerna · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: How long do you think it <b>takes</b> to ski down this slope? Have you ever <b>taken</b> ski lessons?</li>
          <li>B: What do you need to <b>take</b> with you when you go climbing?</li>
          <li>How do you get to school? Do you <b>take the bus</b>? How long does it <b>take</b>?</li>
          <li>When you visit your grandparents, what do you <b>bring</b> them?</li>
        </ol>`
    },

    /* ================= 2 · IT TAKES ================= */
    { type: "part", n: "02", icon: "stopwatch", title: "It takes 20 minutes", text: "English Vocabulary in Use Elementary · Unit 43" },

    {
      type: "rule", label: "vocabulary · take + time", sticker: "stopwatch",
      title: "How long does it take?",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">+</b><p><b>It takes</b> (me / Alan / us) + time + <b>to</b> + verb: <i>It <b>takes</b> me 20 minutes <b>to get</b> to school.</i> · past: <i>It <b>took</b> me two hours <b>to do</b> my homework yesterday.</i></p></div>
          <div class="ln g"><b class="dot">?</b><p><i>How long <b>does</b> it <b>take</b> to get to the station?</i> — <i>Fifteen minutes by taxi.</i> · past: <i>How long <b>did</b> it <b>take</b> you to learn to swim?</i></p></div>
          <div class="ln g"><b class="dot">!</b><p>forms: <b>take – took – taken</b>. <i>It has <b>taken</b> me a week to finish this book.</i></p></div>
        </div>`
    },

    {
      type: "gapfill", label: "it takes · write it", sticker: "stopwatch",
      title: "How long?",
      instructions: "Write the missing words. Look at the hints.",
      items: [
        { text: "It [[takes]] me 15 minutes to walk to school." + H("now, every day"), why: "It takes + person + time." },
        { text: "Yesterday it [[took]] me an hour to get home because of the traffic." + H("yesterday"), why: "past → took." },
        { text: "How long [[does it take|does it take you]] to get to the mall by bus?" + H("question, now"), why: "How long does it take…?" },
        { text: "How long [[did it take|did it take you]] you to paint your room?" + H("question, past"), why: "How long did it take…?" },
        { text: "It takes about ten hours [[to]] fly from New York to Paris.", why: "It takes + time + to + verb." },
        { text: "It took my brother three years to [[learn|learn to]] play the guitar." + H("learn"), why: "to + first form." },
        { text: "Making pizza at home [[takes]] a long time, but it’s fun." + H("now"), why: "Making pizza takes…" },
        { text: "This book is so long! It has [[taken]] me a month to read it." + H("take · V3"), why: "has + taken." }
      ]
    },

    /* ================= 3 · TAKE COLLOCATIONS ================= */
    { type: "part", n: "03", icon: "camera", title: "Take a photo, take the bus", text: "Expressions with take" },

    {
      type: "rule", label: "vocabulary · take + noun", sticker: "camera",
      title: "Things we take",
      html: `
        <div class="ff">
          <div><b class="t">🚇 transport</b>take <b>the bus / the train / the subway / a taxi</b> · <i>How does Nick get to work? He <b>takes the train</b>.</i> · 🇺🇸 subway (UK: the underground)</div>
          <div><b class="t">🎓 school</b>take <b>a course / lessons / a test / an exam</b> · <i>I want to <b>take</b> some Spanish lessons.</i> · take <b>notes</b> (write in class)</div>
          <div><b class="t">📸 actions</b>take <b>a photo / a picture</b> · take <b>a look (at)</b> · take <b>a break</b> (a short rest) · take <b>turns</b> (one after another) · take <b>your time</b> (don’t hurry) · take <b>care of</b> (look after)</div>
          <div><b class="t">🎒 with you</b>take <b>an umbrella / some water / your passport</b> (with you) · <i>You can’t <b>take</b> your camera into the museum.</i></div>
        </div>`
    },

    {
      type: "sort", label: "take, make or do?", sticker: "puzzle",
      title: "Three verbs, three bags",
      instructions: "Which verb goes with each phrase: <b>take</b>, <b>make</b> or <b>do</b>?",
      categories: [
        { name: "take", words: ["a photo", "the bus", "a test", "a break", "a look", "your time"] },
        { name: "make", words: ["a mistake", "a cake", "friends", "a noise"] },
        { name: "do", words: ["homework", "the dishes", "exercise", "your best"] }
      ]
    },

    /* ================= 4 · BRING or TAKE ================= */
    { type: "part", n: "04", icon: "gift", title: "Bring or take?", text: "English Vocabulary in Use Elementary · Unit 44" },

    {
      type: "rule", label: "vocabulary · bring and take", sticker: "gift",
      title: "Here or there?",
      html: `
        <div class="vs">
          <div><b class="t">take = from here → there</b>(like <b>go</b>)<br><i>Are you going to school? <b>Take</b> your books.</i><br><i>Please <b>take</b> this form to the office.</i></div>
          <div><b class="t">bring = from there → here</b>(like <b>come</b>)<br><i>Are you going to the kitchen? Can you <b>bring</b> me a glass of water?</i><br><i>Come to my party and <b>bring</b> your guitar!</i></div>
        </div>
        <div class="lines">
          <div class="ln g"><b class="dot">1</b><p><b>bring somebody something</b>: <i>She always <b>brings</b> me flowers.</i> · <i>I’ve <b>brought</b> you some apples.</i> · forms: <b>bring – brought – brought</b></p></div>
          <div class="ln g"><b class="dot">2</b><p><b>bring it back</b> (return it here) · <b>take it back</b> (return it there): <i>Take my umbrella and <b>bring it back</b> tomorrow.</i> · <i>The shoes were too small, so I <b>took them back</b> to the store.</i></p></div>
          <div class="ln g"><b class="dot">3</b><p><b>bring a friend / bring your lunch / bring something to a party</b> · <i>Everybody is going to <b>bring</b> food to the party.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "bring or take · choose", sticker: "gift",
      title: "Here or there?",
      instructions: "Choose <b>bring</b> or <b>take</b> in the correct form.",
      items: [
        { q: "Are you going to the store? ___ an umbrella. It’s raining.", options: ["Bring", "Take"], answer: 1 },
        { q: "Are you going to the kitchen? Can you ___ me some juice?", options: ["bring", "take"], answer: 0 },
        { q: "“Don’t forget to ___ your books tomorrow!” the teacher said.", options: ["bring", "take"], answer: 0 },
        { q: "___ your camera with you when you go to Hawaii. It’s beautiful there!", options: ["Bring", "Take"], answer: 1 },
        { q: "My aunt always ___ us cookies when she visits.", options: ["takes", "brings"], answer: 1 },
        { q: "Yesterday my friend ___ me a present from London.", options: ["brought", "took"], answer: 0 },
        { q: "Can you ___ these letters to the post office, please?", options: ["bring", "take"], answer: 1 },
        { q: "You can borrow my book, but please ___ it back on Monday.", options: ["take", "bring"], answer: 1 },
        { q: "The jeans were too big, so I ___ them back to the store.", options: ["brought", "took"], answer: 1 },
        { q: "Come to my house on Saturday and ___ your little sister!", options: ["bring", "take"], answer: 0 }
      ]
    },

    {
      type: "gapfill", label: "story · take or bring", sticker: "backpack",
      title: "The camping trip",
      instructions: "Write the correct form of <b>take</b> or <b>bring</b>: take, takes, took, taken, bring, brings, brought.",
      items: [
        { text: "Last weekend my class went camping. We [[took]] the train to the mountains.", why: "past · from here to there → took." },
        { text: "It [[took]] us three hours to get there.", why: "It took + time." },
        { text: "I [[took]] my camera, a warm sweater and some snacks.", why: "with me → took." },
        { text: "Our teacher, Mr. Carter, [[brought]] his guitar, and we sang songs at night.", why: "he came with it → brought." },
        { text: "Emma [[took]] amazing photos of the stars.", why: "take a photo → took." },
        { text: "On the second day, we [[took]] a break and swam in the lake.", why: "take a break." },
        { text: "When I got home, I said, “Mom, I’ve [[brought]] you a present!”", why: "to here → have brought." },
        { text: "It was a little rock from the lake. Next time I’ll [[bring]] her something better!", why: "to her (here) → bring." },
        { text: "My friend Jake [[takes]] his dog on every trip — but not this time!" + H("always"), why: "present simple → takes." },
        { text: "I’ve never [[taken]] so many photos in two days!", why: "have + taken." }
      ]
    },

    /* ================= 5 · READING ================= */
    { type: "part", n: "05", icon: "envelope", title: "Reading", text: "A message from a friend." },

    {
      type: "tf2", label: "reading · a message", sticker: "envelope",
      title: "Party on Saturday!",
      instructions: "Read the message. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="msg"><div class="from">Chloe · 7:15 PM</div>
          <p>Hi! The party is on Saturday at 5 at my place. You can take the subway to Central Station — it takes about 20 minutes from your house — and then it’s a five-minute walk.</p>
          <p>Please bring some snacks or a drink. Ryan is bringing his speaker, so we’ll have music. My mom is making a big cake, so don’t bring dessert!</p>
          <p>Oh, and can you bring back my blue sweater? You took it home after the movie last week. 😄 See you!</p></div>`,
      items: [
        { q: "The party starts at 5.", answer: true, fix: [], fixAnswer: 0 },
        { q: "It takes about an hour to get to Central Station.", answer: false, fix: ["It takes about 20 minutes.", "It takes five minutes.", "You can’t take the subway."], fixAnswer: 0 },
        { q: "Chloe wants her friend to bring dessert.", answer: false, fix: ["She wants her friend to bring a cake.", "She wants snacks or a drink — not dessert.", "She doesn’t want anything."], fixAnswer: 1 },
        { q: "Ryan is bringing a speaker.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Chloe’s friend has Chloe’s blue sweater.", answer: true, fix: [], fixAnswer: 0 },
        { q: "The friend took the sweater home after a party.", answer: false, fix: ["After a soccer game.", "After school.", "After the movie last week."], fixAnswer: 2 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "It takes me 20 minutes get to school.", answers: ["It takes me 20 minutes to get to school."] },
        { wrong: "How long it takes to get to the airport?", answers: ["How long does it take to get to the airport?"] },
        { wrong: "Yesterday it taked me two hours to do my homework.", answers: ["Yesterday it took me two hours to do my homework."] },
        { wrong: "Can I make a photo here?", answers: ["Can I take a photo here?", "Can I take a picture here?"] },
        { wrong: "Come to my party and take your guitar!", answers: ["Come to my party and bring your guitar!"] },
        { wrong: "She always brings to me flowers.", answers: ["She always brings me flowers."] },
        { wrong: "I have bringed you some apples.", answers: ["I have brought you some apples.", "I've brought you some apples."] },
        { wrong: "We took the underground to Times Square.", answers: ["We took the subway to Times Square."] }
      ]
    },

    /* ================= 6 · TALK ================= */
    { type: "part", n: "06", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · take and bring", sticker: "speech",
      title: "Spin the line",
      start: "Spin the wheel. Answer in 3–4 sentences. Use take / took or bring / brought.",
      items: [
        { icon: "🏫", short: "school", q: "How do you get to school? How long does it <b>take</b>?" },
        { icon: "🎒", short: "your bag", q: "What do you always <b>take</b> with you when you leave home?" },
        { icon: "🎁", short: "presents", q: "What do you usually <b>bring</b> to a birthday party?" },
        { icon: "📸", short: "photos", q: "When did you last <b>take</b> a lot of photos? Where were you?" },
        { icon: "🏖️", short: "vacation", q: "What did you <b>bring back</b> from your last trip?" },
        { icon: "📚", short: "lessons", q: "Would you like to <b>take</b> lessons in something new? What?" },
        { icon: "⏳", short: "how long", q: "How long did it <b>take</b> you to learn to ride a bike or swim?" },
        { icon: "☕", short: "breaks", q: "When do you <b>take a break</b> when you study? What do you do?" }
      ]
    },

    /* ================= 7 · SPEED ================= */
    { type: "part", n: "07", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "past", prompt: "take →", answers: ["took"] },
        { cue: "V3", prompt: "take →", answers: ["taken"] },
        { cue: "past", prompt: "bring →", answers: ["brought"] },
        { cue: "V3", prompt: "bring →", answers: ["brought"] },
        { cue: "take a…", prompt: "take a ___ (with a camera)", answers: ["photo", "picture"] },
        { cue: "take a…", prompt: "take a ___ (a short rest)", answers: ["break"] },
        { cue: "take a…", prompt: "take a ___ at this (look)", answers: ["look"] },
        { cue: "🇺🇸", prompt: "the underground →", answers: ["the subway", "subway"] },
        { cue: "time", prompt: "It ___ me 10 minutes. (now)", answers: ["takes", "it takes me 10 minutes"] },
        { cue: "time", prompt: "It ___ me an hour. (yesterday)", answers: ["took", "it took me an hour"] },
        { cue: "here or there?", prompt: "Can you ___ me a glass of water?", answers: ["bring"] },
        { cue: "here or there?", prompt: "___ an umbrella with you!", answers: ["take"] }
      ]
    },

    /* ================= 8 · WRITING ================= */
    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "My best day out." },

    {
      type: "write", label: "writing · a day out", sticker: "pencil",
      title: "My best day out",
      instructions: "Write <b>6–8 sentences</b> about a great day out or a trip. How did you get there? How long did it take? What did you take with you? What did you bring back?",
      words: ["took", "take", "brought", "bring", "bring back", "took a photo", "took a break", "the bus", "the train", "the subway", "a taxi", "it took"],
      checks: [
        { label: "It took … to …", pattern: "\\bit took\\b" },
        { label: "brought or bring — once", pattern: "\\b(brought|bring|brings)\\b" },
        { label: "no “taked / bringed / brang”", pattern: "^(?![\\s\\S]*\\b(taked|bringed|brang|broughted)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Last summer my family went to the mountains for the weekend. We took the train, and it took us about four hours to get there. I took my camera, a warm sweater and a lot of snacks. On the first day we climbed a small mountain and took a break at the top. I took about a hundred photos! My dad brought his guitar, so we sang songs in the evening. I brought back a little rock for my best friend."
    },

    /* ================= 9 · SELF-CHECK ================= */
    { type: "part", n: "09", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
