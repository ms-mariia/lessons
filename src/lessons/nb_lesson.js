const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "main-character-day-a2plus",
  kicker: "★ birthday special ★ memories · plans · wishes",
  titleHTML: 'Main Character <em>Day</em>',
  title: "Main Character Day",
  subtitle: "Your birthday is coming, and this story is about you. Best birthday memories, this year’s plans, presents — and a secret letter at the end.",
  stickers: ["sparkles", "bdcake"],
  confetti: ["sparkles", "star", "balloon", "gift", "shooting-star", "party"],

  sections: [

    /* ================= 1 · BALLOONS ================= */
    { type: "part", n: "01", icon: "balloon", title: "Pop the balloons", text: "Twelve balloons — twelve quick questions. Then, now and next!" },

    {
      type: "balloons", label: "speaking · quick questions", sticker: "balloon",
      title: "Pop, read, answer!",
      instructions: "Pop a balloon and answer fast — two sentences. Watch the tense!",
      banner: "✦ YOUR BIRTHDAY IS COMING! ✦",
      items: [
        "What are you doing on your birthday this year?", "What did you do on your last birthday?", "What do you usually eat on your birthday?", "Who was at your last birthday party?",
        "What were you doing at 8 a.m. on your last birthday?", "What was the best present you got last year?", "Party at home or going out — what do you prefer?", "Are you having a party this year?",
        "What present do you really want this year?", "What was your favorite birthday when you were little?", "How do you feel the night before your birthday?", "What do you want to try this year that you didn’t do last year?"
      ]
    },

    {
      type: "rule", label: "look and talk", sticker: "sparkles",
      title: "Three birthday scenes",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A green birthday balloon and a gift bag" src="${IMG("balloon.jpg")}"><figcaption><b>A</b><small>Photo: Friedrich Haag · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A sparkler burning in the dark" src="${IMG("sparkler.jpg")}"><figcaption><b>B</b><small>Photo: High Contrast · CC BY 3.0 DE · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Half a cake with tiny sugar flowers" src="${IMG("halfcake.jpg")}"><figcaption><b>C</b><small>Photo: Anna.Massini · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Who <b>left</b> this bag, do you think? What <b>is</b> inside?</li>
          <li>B: Imagine this photo is from a party. What <b>were</b> people <b>doing</b> when somebody <b>took</b> it?</li>
          <li>C: Half the cake <b>is</b> gone! Who <b>ate</b> it? Make up a funny story.</li>
        </ol>`
    },

    /* ================= 2 · FLASHBACK ================= */
    { type: "part", n: "02", icon: "rewind", title: "Flashback", text: "Last year’s birthday. Ten presents — open them one by one." },

    {
      type: "gifts", label: "past simple or continuous · unwrap", sticker: "gift",
      title: "Unwrap ten memories",
      instructions: "Tap a present to open it. Choose the right form. Then press <b>Check</b>.",
      items: [
        { q: "When I woke up, my mom ___ pancakes in the kitchen.", options: ["made", "was making", "makes"], answer: 1 },
        { q: "In the evening we ___ to a pizza place.", options: ["went", "were going", "go"], answer: 0 },
        { q: "While we ___ the cake, the lights went out!", options: ["ate", "eat", "were eating"], answer: 2 },
        { q: "My grandma ___ me a really cute bracelet.", options: ["gave", "was giving", "gives"], answer: 0 },
        { q: "___ you at home on your last birthday?", options: ["Was", "Did", "Were"], answer: 2 },
        { q: "I ___ any homework that day — no way!", options: ["didn’t do", "wasn’t do", "don’t did"], answer: 0 },
        { q: "Where ___ you celebrate last year?", options: ["were", "did", "was"], answer: 1 },
        { q: "It ___ snowing when my friends arrived.", options: ["were", "did", "was"], answer: 2 },
        { q: "We ___ a great time — everybody was dancing.", options: ["had", "were having", "have"], answer: 0 },
        { q: "My dad dropped the cake while he ___ photos!", options: ["took", "was taking", "takes"], answer: 1 }
      ]
    },

    /* ================= 3 · TODAY ================= */
    { type: "part", n: "03", icon: "calendar", title: "Every year vs. this year", text: "Family traditions — and this year’s plans." },

    {
      type: "rule", label: "grammar · traditions and plans", sticker: "calendar",
      title: "Usually — but this year…",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">↻</b><p><b>every year, usually, always, never</b> → present simple: <i>Every year my mom <b>makes</b> pancakes for my birthday breakfast.</i></p></div>
          <div class="ln"><b class="dot">★</b><p><b>this year + a plan with a day / time</b> → present continuous: <i>This year we<b>’re having</b> a party at a café on Saturday. I<b>’m wearing</b> my new dress.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "traditions or plans?", sticker: "calendar",
      title: "Every year vs. this year",
      instructions: "Choose the correct option.",
      items: [
        { q: "Every year my mom ___ pancakes for my birthday breakfast.", options: ["makes", "is making"], answer: 0 },
        { q: "This year we ___ a party at a bowling alley on Saturday. Dad booked it!", options: ["have", "are having"], answer: 1 },
        { q: "My grandma always ___ me at exactly 7 a.m. on my birthday.", options: ["calls", "is calling"], answer: 0 },
        { q: "My friends ___ to my place at 6 on Saturday — it’s all planned.", options: ["come", "are coming"], answer: 1 },
        { q: "We never ___ presents before breakfast. It’s a family rule.", options: ["open", "are opening"], answer: 0 },
        { q: "This year I ___ my new outfit — it’s already in my closet!", options: ["wear", "’m wearing"], answer: 1 },
        { q: "My dad usually ___ all the photos.", options: ["takes", "is taking"], answer: 0 },
        { q: "What ___ on your birthday this year?", options: ["do you do", "are you doing"], answer: 1 },
        { q: "We usually ___ pizza, but this year we’re going to a sushi place.", options: ["order", "are ordering"], answer: 0 },
        { q: "My cousins ___ from Lviv for my birthday. They have tickets for Tuesday.", options: ["are coming", "come"], answer: 0 }
      ]
    },

    {
      type: "dragwords", label: "words · group chat", sticker: "phone2",
      title: "The birthday group chat",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["did", "went"],
      items: [
        "CHLOE: Your birthday is SO soon!!! 🎉 What are you doing?",
        "YOU: Eeek, yes! We’re [[having]] a party at my place on Saturday at 6!",
        "EMMA: Yay! Are we [[going]] shopping before the party? I still need a present for you 😏",
        "YOU: Haha, no need! Just come and [[have]] fun.",
        "CHLOE: I’m [[doing]] my hair at a salon on Saturday morning 💇‍♀️",
        "EMMA: Who is [[making]] the cake this time?",
        "YOU: My mom. She [[made]] an amazing one last year too 😋",
        "CHLOE: Last year we [[had]] such a good time! Remember the karaoke? 🎤",
        "YOU: Haha yes! I [[took]] like 200 photos that night 📸"
      ]
    },

    /* ================= 4 · SHOPPING ================= */
    { type: "part", n: "04", icon: "bags", title: "Party shopping", text: "Decorations, snacks, a new outfit." },

    {
      type: "gapfill", label: "shopping · write it", sticker: "bags",
      title: "At the mall",
      instructions: "Write the missing word: <b>help, floor, size, try, are, by, change, bag</b>.",
      items: [
        { text: "SALESPERSON: Hi! Can I [[help]] you?", why: "Can I help you?" },
        { text: "YOU: Yes. Where can I find party decorations? — They’re on the second [[floor]], next to the toys.", why: "on the second floor." },
        { text: "YOU: Do you have these jeans in a smaller [[size]]?", why: "size = S, M, L." },
        { text: "YOU: Can I [[try]] them on, please?", why: "try on = put on clothes in the store." },
        { text: "YOU: How much [[are]] these balloons?", why: "balloons = plural → are." },
        { text: "YOU: Can I pay [[by]] card?", why: "pay by card / pay in cash." },
        { text: "CASHIER: Here’s your receipt and your [[change]] — $3.", why: "change = money back." },
        { text: "CASHIER: Do you need a [[bag]]? — No, thanks, I have one.", why: "a shopping bag." }
      ]
    },

    /* ================= 5 · READING ================= */
    { type: "part", n: "05", icon: "openbook", title: "Story time", text: "A birthday that went wrong — and then right." },

    {
      type: "tf2", label: "reading · a birthday story", sticker: "openbook",
      title: "The worst — and best — birthday",
      instructions: "Read Madison’s story. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="bubble"><b class="who">Madison</b>
          <p>Last year my birthday started really badly. It was raining, and while I was walking to school, a car drove through a big puddle. My new jeans were wet and dirty!</p>
          <p>At school nobody said “Happy birthday.” Not one person! I was so sad. But after lunch, when I opened the classroom door, everybody was hiding behind the desks. They jumped up and shouted “Surprise!”</p></div>
        <div class="bubble r"><b class="who">Madison</b>
          <p>My best friend Ashley was holding a huge chocolate cake, and our teacher was taking photos. In the evening we had pizza at home and played board games until 11. It was the best birthday ever! 💖</p></div>`,
      items: [
        { q: "It was sunny on Madison’s birthday.", answer: false, fix: ["It was raining.", "It was snowing.", "It was windy."], fixAnswer: 0 },
        { q: "A car made her jeans wet.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Her classmates forgot about her birthday.", answer: false, fix: ["They were sick that day.", "They were planning a surprise.", "They were on a school trip."], fixAnswer: 1 },
        { q: "Ashley was holding a cake.", answer: true, fix: [], fixAnswer: 0 },
        { q: "The teacher was singing.", answer: false, fix: ["The teacher was eating cake.", "The teacher was sleeping.", "The teacher was taking photos."], fixAnswer: 2 },
        { q: "In the evening they went to a restaurant.", answer: false, fix: ["They played soccer.", "They had pizza at home and played board games.", "They went to the movies."], fixAnswer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "While I opened my presents, my phone rang.", answers: ["While I was opening my presents, my phone rang."] },
        { wrong: "We was at a café on my birthday.", answers: ["We were at a café on my birthday."] },
        { wrong: "Did you went to the party?", answers: ["Did you go to the party?"] },
        { wrong: "I didn't saw the cake.", answers: ["I didn't see the cake.", "I did not see the cake."] },
        { wrong: "My mom is making pancakes every Sunday.", answers: ["My mom makes pancakes every Sunday."] },
        { wrong: "Look! It snows!", answers: ["Look! It's snowing!", "Look! It is snowing!"] },
        { wrong: "We had a fun at the party.", answers: ["We had fun at the party."] },
        { wrong: "My grandma buyed me a bracelet.", answers: ["My grandma bought me a bracelet."] }
      ]
    },

    /* ================= 6 · SPEED ================= */
    { type: "part", n: "06", icon: "zap", title: "Speed", text: "Birthday verbs. Fast!" },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve birthday verbs, twice each",
      instructions: "Write the past simple and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "past", prompt: "buy →", answers: ["bought"] },
        { cue: "past", prompt: "give →", answers: ["gave"] },
        { cue: "past", prompt: "make →", answers: ["made"] },
        { cue: "past", prompt: "have →", answers: ["had"] },
        { cue: "past", prompt: "eat →", answers: ["ate"] },
        { cue: "past", prompt: "wear →", answers: ["wore"] },
        { cue: "past", prompt: "sing →", answers: ["sang"] },
        { cue: "past", prompt: "blow →", answers: ["blew"] },
        { cue: "past", prompt: "get →", answers: ["got"] },
        { cue: "past", prompt: "come →", answers: ["came"] },
        { cue: "past cont.", prompt: "we / dance →", answers: ["we were dancing"] },
        { cue: "past cont.", prompt: "she / sleep →", answers: ["she was sleeping"] }
      ]
    },

    /* ================= 7 · CAKE ================= */
    { type: "part", n: "07", icon: "bdcake", title: "Make a wish", text: "Close your eyes. Wish. Blow!" },

    {
      type: "cake", label: "make a wish", sticker: "bdcake",
      title: "Blow out the candles",
      banner: "✦ Practice your wish! ✦",
      top: "HAPPY B-DAY",
      candles: 12,
      hint: "A practice cake before your big day! Make a wish. Then blow into the mic — or tap the candles.",
      done: "🎉 <b>Wish sent!</b> Now tell me: what are you doing on your birthday — and what do you want this year? (Your real wish stays a secret!)"
    },

    /* ================= 8 · WRITING ================= */
    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "My best birthday ever." },

    {
      type: "write", label: "writing · my best birthday", sticker: "pencil",
      title: "My best birthday ever",
      instructions: "Write <b>6–8 sentences</b> about your best birthday. Where were you? What were people doing when you arrived? What did you get? End with 1–2 sentences about your plans for this birthday.",
      words: ["was", "were", "was doing", "were doing", "while", "when", "had a party", "had fun", "had a good time", "gave", "got", "made", "ate", "this year"],
      checks: [
        { label: "past continuous (was / were + -ing)", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
        { label: "when or while", pattern: "\\b(when|while)\\b" },
        { label: "no “buyed / gived / maked / eated”", pattern: "^(?![\\s\\S]*\\b(buyed|gived|maked|eated|haved|singed|comed|getted)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "My best birthday was two years ago. When I woke up, my parents were singing in the kitchen. My mom was making pancakes with chocolate. In the afternoon my friends came, and we had a party at home. While we were dancing, my cat jumped on the table and ate some cake! My grandma gave me a beautiful bracelet. We had a really good time. This year we’re having a small party at home, and I want a new phone case."
    },

    /* ================= 9 · LETTER ================= */
    { type: "part", n: "09", icon: "loveletter", title: "A letter for you", text: "From me. Open it." },

    {
      type: "letter", label: "for you", sticker: "loveletter",
      title: "You’ve got mail 💌",
      to: "for Nicole",
      hint: "Tap the envelope to open your letter.",
      html: `
        <p class="hi">Dear Nicole,</p>
        <p>Your birthday is almost here! 🎂✨ Happy early birthday! On your day, you are the main character — so enjoy every minute of it.</p>
        <p>I wish you a year full of <b>fun</b>, good friends and moments that you want to remember forever. I hope you <b>have</b> a lot of reasons to smile — big ones and tiny ones.</p>
        <p>I wish you to <b>believe</b> in yourself. Every lesson you <b>speak</b> more, you <b>understand</b> more, and your stories in English <b>get</b> better and better. I can really see it, and I’m so proud of you!</p>
        <p>Remember: mistakes are part of every good story. The main character never gives up — she just <b>tries</b> again. 💪</p>
        <p>Have the most amazing birthday. You deserve it!</p>
        <p class="sig">With love,<br>your English teacher 💜</p>`
    },

    /* ================= 10 · SELF-CHECK ================= */
    { type: "part", n: "10", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
