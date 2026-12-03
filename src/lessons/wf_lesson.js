const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "word-lab-evu70-prefixes",
  kicker: "prefixes · un- dis- im- in- ir- il- · mis- over- re-",
  titleHTML: 'Word <em>lab</em>',
  title: "Word lab",
  subtitle: "Add a tiny piece at the front — and the word changes its meaning. Mix, test, fuse.",
  stickers: ["microscope", "zap"],
  confetti: ["microscope", "zap", "star", "sparkles", "check"],

  sections: [

    /* ================= 00 · LAST TIME ================= */
    { type: "part", n: "00", icon: "repeat", title: "Last time…", text: "Warm-up review: exam collocations from Exam mode." },

    {
      type: "mcq", label: "review · last lessons", sticker: "repeat",
      title: "Remember?",
      instructions: "Eight quick questions. Don’t think too long — then we check together.",
      items: [
        { q: "Over 200 students ___ part in the school science fair.", options: ["made", "took", "did", "had"], answer: 1 },
        { q: "Please ___ attention to the instructions before you start.", options: ["pay", "give", "take", "make"], answer: 0 },
        { q: "The math problem was hard, but she didn’t give ___.", options: ["in", "off", "up", "out"], answer: 2 },
        { q: "After a year of practice, Mia finally ___ her goal.", options: ["won", "achieved", "earned", "gained"], answer: 1 },
        { q: "I use an app to keep ___ of my spending.", options: ["track", "trace", "eye", "count"], answer: 0 },
        { q: "Volunteers can really ___ a difference in a small town.", options: ["do", "take", "make", "have"], answer: 2 },
        { q: "Too much screen time can ___ your sleep.", options: ["effect", "affect", "infect", "afford"], answer: 1 },
        { q: "We apologize for any ___ — the elevator is out of order.", options: ["inconvenience", "deadline", "discount", "difference"], answer: 0 }
      ]
    },

    /* ================= 01 · WARM-UP ================= */
    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. Possible or impossible?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "Possible or impossible?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A woman climbing a rock wall on a rope" src="${IMG("climbing.jpg")}"><figcaption><b>A</b><small>Photo: kallerna · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="An empty building with a broken glass door" src="${IMG("brokenglass.jpg")}"><figcaption><b>B</b><small>Photo: Trougnouf · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Could you do this? Is it <b>possible</b> for you — or <b>impossible</b>? Do you need to be very <b>fit</b>?</li>
          <li>Is it <b>comfortable</b> up there? What feeling would you have?</li>
          <li>B: What happened here, do you think? Was it an accident — or was somebody <b>dishonest</b>?</li>
          <li>Is it <b>legal</b> to go into an empty building like this? Would you go in?</li>
        </ol>
        <p class="note">Look at the <b>bold</b> words. How can we say the <b>opposite</b> with one small piece at the front?</p>`
    },

    /* ================= 02 · A · ADJECTIVES ================= */
    { type: "part", n: "02", icon: "microscope", title: "A · With adjectives", text: "English Vocabulary in Use · Unit 70 A" },

    {
      type: "rule", label: "vocabulary · opposites", sticker: "microscope",
      title: "One piece = the opposite",
      html: `
        <div class="ff">
          <div><b class="t">un-</b><b>happy → unhappy</b><br><i>He looked <b>unhappy</b> after the call.</i></div>
          <div><b class="t">dis-</b><b>honest → dishonest</b> <small>(honest = tells the truth)</small><br><i>Taking money from a friend’s bag is <b>dishonest</b>.</i></div>
          <div><b class="t">im-</b><b>possible → impossible</b><br><i>It’s <b>impossible</b> to finish this in ten minutes.</i></div>
          <div><b class="t">in-</b><b>correct → incorrect</b> <small>(correct = right)</small><br><i>Three of my answers were <b>incorrect</b>.</i></div>
          <div><b class="t">ir-</b><b>regular → irregular</b><br><i>“Go — went — gone” is an <b>irregular</b> verb.</i></div>
          <div><b class="t">il-</b><b>legal → illegal</b> <small>(legal = allowed by law)</small><br><i>In most states it’s <b>illegal</b> to text and drive.</i></div>
        </div>
        <p class="note">Spelling tip: <b>im-</b> often comes before <b>p</b>, <b>ir-</b> before <b>r</b>, <b>il-</b> before <b>l</b>. But <b>un-</b> is the most common of all.</p>`
    },

    {
      type: "lab", label: "mini-game · word lab", sticker: "zap",
      title: "Fuse the opposites",
      instructions: "Put the right <b>element</b> on each word to make its opposite. Press <b>Check</b> — right words fuse and glow.",
      elements: [
        { sym: "Un", p: "un", n: 1, name: "not", c: "#3BB7A6" },
        { sym: "Dis", p: "dis", n: 2, name: "not", c: "#7A6CF0" },
        { sym: "Im", p: "im", n: 3, name: "before p", c: "#F08A3E" },
        { sym: "In", p: "in", n: 4, name: "not", c: "#E85D8A" },
        { sym: "Ir", p: "ir", n: 5, name: "before r", c: "#2F8CD8" },
        { sym: "Il", p: "il", n: 6, name: "before l", c: "#9BB83A" }
      ],
      items: [
        { root: "possible", answer: "im" },
        { root: "honest", answer: "dis" },
        { root: "legal", answer: "il" },
        { root: "correct", answer: "in" },
        { root: "regular", answer: "ir" },
        { root: "happy", answer: "un" },
        { root: "comfortable", answer: "un" },
        { root: "necessary", answer: "un" },
        { root: "fair", answer: "un" },
        { root: "lucky", answer: "un" },
        { root: "usual", answer: "un" },
        { root: "able", answer: "un", mean: "can’t" }
      ]
    },

    /* ================= 03 · B · UN- ================= */
    { type: "part", n: "03", icon: "sparkles", title: "B · un-", text: "The most common prefix — ten useful words." },

    {
      type: "rule", label: "vocabulary · un-", sticker: "sparkles",
      title: "Ten words with un-",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>uncomfortable</b> — <i>These new sneakers are so <b>uncomfortable</b>.</i> · <b>unnecessary</b> = not needed — <i>Don’t bring snacks; it’s <b>unnecessary</b>.</i></p></div>
          <div class="ln"><b class="dot">2</b><p><b>unusual</b> = different, not common — <i>Zephyr is an <b>unusual</b> name.</i> · <b>unexpected</b> = you didn’t think it would happen — <i>Our win was totally <b>unexpected</b>.</i></p></div>
          <div class="ln"><b class="dot">3</b><p><b>unbelievable</b> = very surprising (very good or very bad) — <i>The view from the top was <b>unbelievable</b>.</i> · <b>unable to</b> = could not — <i>We were <b>unable to</b> find a taxi.</i></p></div>
          <div class="ln"><b class="dot">4</b><p><b>unfit</b> = not healthy, not in good condition — <i>I’m so <b>unfit</b>; the stairs kill me.</i> · <b>unlucky</b> — <i>She was <b>unlucky</b> to lose by one point.</i></p></div>
          <div class="ln"><b class="dot">5</b><p><b>unlikely</b> = it probably won’t happen — <i>It’s <b>unlikely</b> to snow tomorrow.</i> · <b>unfair</b> = doesn’t treat people equally — <i>They got more time than us — that’s <b>unfair</b>!</i></p></div>
        </div>
        <div class="vs">
          <div><b class="t">🔊 stress stays the same</b>un<b>LUCK</b>y · unbe<b>LIEV</b>able · un<b>FAIR</b></div>
          <div><b class="t">not ✗</b><s>UN-lucky</s> · <s>UN-believable</s> — don’t stress the prefix!</div>
        </div>`
    },

    {
      type: "gapfill", label: "agree with me", sticker: "speech",
      title: "Say it in other words",
      instructions: "B agrees with A, but uses a different word. Write <b>one</b> word with <b>un-</b>.",
      items: [
        { text: "A: Nobody thought our team would win! — B: I know, it was totally [[unexpected]].", why: "nobody thought it would happen → unexpected" },
        { text: "A: This bus seat is really hard. — B: Yes, it’s so [[uncomfortable]].", why: "not comfortable" },
        { text: "A: He probably won’t come today. — B: Yeah, it’s very [[unlikely]].", why: "probably won’t happen → unlikely" },
        { text: "A: He gets tired after one flight of stairs. — B: He’s really [[unfit]].", why: "not in good condition → unfit" },
        { text: "A: They got extra time and we didn’t! — B: That’s so [[unfair]].", why: "not equal → unfair" },
        { text: "A: Thaddeus? What a strange name! — B: Yes, very [[unusual]].", why: "strange, not common → unusual" },
        { text: "A: You didn’t need to bring food — we had plenty. — B: Oh, so it was [[unnecessary]].", why: "not needed → unnecessary" },
        { text: "A: He hit the post three times and lost. — B: He was so [[unlucky]].", why: "bad luck → unlucky" },
        { text: "A: Her voice was amazing — I still can’t believe it! — B: Yes, it was [[unbelievable]].", why: "very surprising → unbelievable" },
        { text: "A: We couldn’t open the door at all. — B: Right, we were [[unable]] to get in.", why: "could not → unable to" }
      ]
    },

    /* ================= 04 · C · VERBS ================= */
    { type: "part", n: "04", icon: "oldkey", title: "C · With verbs", text: "Each prefix has its own job." },

    {
      type: "rule", label: "vocabulary · verbs", sticker: "oldkey",
      title: "Five jobs",
      html: `
        <div class="ff">
          <div><b class="t">dis- = the opposite</b><b>agree → disagree</b> — <i>I <b>disagree</b> with you about that movie.</i><br><b>appear → disappear</b> — <i>The cat <b>disappeared</b> under the bed.</i></div>
          <div><b class="t">un- = undo the action</b><b>lock → unlock</b> · <b>pack → unpack</b> · <b>get dressed → get undressed</b><br><i>I <b>unlocked</b> the door and <b>unpacked</b> my bag.</i></div>
          <div><b class="t">over- = too much</b><b>charge → overcharge</b> — <i>The taxi driver <b>overcharged</b> us by $10.</i></div>
          <div><b class="t">mis- = do it wrong</b><b>understand → misunderstand</b> · <b>hear → mishear</b><br><i>Sorry, I <b>misheard</b> you — Kyle, not Lyle?</i></div>
          <div><b class="t">re- = again</b><b>write → rewrite</b> — <i>My teacher asked me to <b>rewrite</b> the essay.</i></div>
        </div>`
    },

    {
      type: "lab", label: "mini-game · word lab", sticker: "zap",
      title: "Fuse the verbs",
      instructions: "Which element changes the verb in the right way? Think about the <b>job</b> of each prefix.",
      tip: "Drag an element onto a verb — or tap the element, then tap the verb.",
      elements: [
        { sym: "Dis", p: "dis", n: 2, name: "opposite", c: "#7A6CF0" },
        { sym: "Un", p: "un", n: 1, name: "undo", c: "#3BB7A6" },
        { sym: "Ov", p: "over", n: 7, name: "too much", c: "#F08A3E" },
        { sym: "Mi", p: "mis", n: 8, name: "wrongly", c: "#E85D8A" },
        { sym: "Re", p: "re", n: 9, name: "again", c: "#2F8CD8" }
      ],
      items: [
        { root: "agree", answer: "dis", mean: "have a different opinion" },
        { root: "appear", answer: "dis", mean: "go out of sight" },
        { root: "lock", answer: "un", mean: "open with a key" },
        { root: "pack", answer: "un", mean: "take things out of a bag" },
        { pre: "get", root: "dressed", answer: "un", mean: "take off your clothes" },
        { root: "charge", answer: "over", mean: "ask too much money" },
        { root: "understand", answer: "mis", mean: "understand wrongly" },
        { root: "write", answer: "re", mean: "write again" }
      ]
    },

    {
      type: "mcq", label: "logic · what happened next?", sticker: "thinking",
      title: "What happened next?",
      instructions: "Choose the sentence that logically comes next.",
      items: [
        { q: "Jenna got back from her trip at midnight.", options: ["She unpacked her suitcase.", "She overcharged her suitcase.", "She disagreed with her suitcase."], answer: 0 },
        { q: "His essay had too many mistakes.", options: ["He misheard it.", "He had to rewrite it.", "He unlocked it."], answer: 1 },
        { q: "I said “thirteen,” but she wrote “thirty.”", options: ["She disappeared.", "She got undressed.", "She misheard me."], answer: 2 },
        { q: "The bill said $90, but the menu price was $60.", options: ["They overcharged us.", "They misunderstood us.", "They unpacked us."], answer: 0 },
        { q: "Everyone loved the plan except Owen.", options: ["He rewrote.", "He disagreed.", "He disappeared the plan."], answer: 1 },
        { q: "We looked away for a second, and the dog was gone.", options: ["It had unlocked.", "It had disappeared.", "It had misheard."], answer: 1 }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Lab accident: fix the prefix",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Running a marathon tomorrow? That’s unpossible!", answers: ["Running a marathon tomorrow? That’s impossible!", "Running a marathon tomorrow? That's impossible!"] },
        { wrong: "Parking here is unlegal.", answers: ["Parking here is illegal."] },
        { wrong: "“Swim” is an inregular verb.", answers: ["“Swim” is an irregular verb.", "\"Swim\" is an irregular verb.", "Swim is an irregular verb."] },
        { wrong: "I’m sorry, but I misagree with you.", answers: ["I’m sorry, but I disagree with you.", "I'm sorry, but I disagree with you."] },
        { wrong: "The hotel overcharge us $20 last night.", answers: ["The hotel overcharged us $20 last night."] },
        { wrong: "She was unhonest about her grades.", answers: ["She was dishonest about her grades."] }
      ]
    },

    /* ================= 05 · NMT ================= */
    { type: "part", n: "05", icon: "clipboard", title: "NMT · words in a text", text: "Task 5 style: one story, six gaps." },

    {
      type: "mcq", label: "NMT · Task 5 style", sticker: "clipboard",
      title: "The unexpected champion",
      instructions: "Read the story line by line. Choose the word (A–D) that best fits each gap.",
      items: [
        { q: "Last fall our school chess club took part in the state finals. Nobody thought we could win — our victory was completely ___.", options: ["A unexpected", "B unable", "C unfair", "D unusual"], answer: 0 },
        { q: "Our best player, Ruby, was sick, so the coach said it was ___ for us to get to the top three.", options: ["A unlucky", "B unlikely", "C unfit", "D uncomfortable"], answer: 1 },
        { q: "In the semifinal, the other team said one of our moves was ___ and against the rules.", options: ["A dishonest", "B incorrect", "C illegal", "D irregular"], answer: 2 },
        { q: "The judge checked the video and said they had ___ the rule — our move was fine.", options: ["A misheard", "B misunderstood", "C disagreed", "D rewritten"], answer: 1 },
        { q: "The final lasted four hours, and the chairs were really ___, but nobody wanted to leave.", options: ["A uncomfortable", "B unnecessary", "C impossible", "D unhappy"], answer: 0 },
        { q: "When we won, my little brother said it was ___ — and he’s right!", options: ["A unbelievable", "B unable", "C unfit", "D unlocked"], answer: 0 }
      ]
    },

    /* ================= 06 · TALK ================= */
    { type: "part", n: "06", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · prefix questions", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 3–4 sentences — use the word in bold — then ask me the same question.",
      items: [
        { icon: "🍣", short: "unusual", q: "What’s the most <b>unusual</b> food you’ve ever tried?" },
        { icon: "🎧", short: "misheard", q: "Have you ever <b>misheard</b> the words of a song? What did you hear?" },
        { icon: "⚖️", short: "unfair", q: "What’s something <b>unfair</b> at school? What would you change?" },
        { icon: "😬", short: "uncomfortable", q: "When do you feel <b>uncomfortable</b>? In what situations?" },
        { icon: "🙅", short: "disagree", q: "What do you and your parents often <b>disagree</b> about?" },
        { icon: "🎁", short: "unexpected", q: "Tell me about something <b>unexpected</b> that happened to you." },
        { icon: "💸", short: "overcharged", q: "Have you or your family ever been <b>overcharged</b>? What happened?" },
        { icon: "🔮", short: "unlikely", q: "Name something that’s <b>unlikely</b> to happen this year — and something likely." }
      ]
    },

    /* ================= 07 · SPEED ================= */
    { type: "part", n: "07", icon: "stopwatch", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve opposites, twice each",
      instructions: "Write the opposite and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "opposite", prompt: "possible →", answers: ["impossible"] },
        { cue: "opposite", prompt: "honest →", answers: ["dishonest"] },
        { cue: "opposite", prompt: "legal →", answers: ["illegal"] },
        { cue: "opposite", prompt: "regular →", answers: ["irregular"] },
        { cue: "opposite", prompt: "correct →", answers: ["incorrect"] },
        { cue: "opposite", prompt: "fair →", answers: ["unfair"] },
        { cue: "opposite", prompt: "likely →", answers: ["unlikely"] },
        { cue: "opposite", prompt: "agree →", answers: ["disagree"] },
        { cue: "opposite", prompt: "appear →", answers: ["disappear"] },
        { cue: "opposite", prompt: "lock →", answers: ["unlock"] },
        { cue: "opposite", prompt: "pack →", answers: ["unpack"] },
        { cue: "opposite", prompt: "get dressed →", answers: ["get undressed"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: one word, twice each",
      instructions: "Write <b>one</b> word with a prefix and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "could not", prompt: "We were ___ to come.", answers: ["unable"] },
        { cue: "not needed", prompt: "It’s ___.", answers: ["unnecessary"] },
        { cue: "write again", prompt: "Please ___ it.", answers: ["rewrite"] },
        { cue: "too much money", prompt: "They ___ me.", answers: ["overcharged", "overcharge"] },
        { cue: "heard wrongly", prompt: "Sorry, I ___ you.", answers: ["misheard"] },
        { cue: "understood wrongly", prompt: "I ___ the question.", answers: ["misunderstood"] },
        { cue: "very surprising", prompt: "The show was ___!", answers: ["unbelievable"] },
        { cue: "not in good condition", prompt: "I’m so ___.", answers: ["unfit"] },
        { cue: "didn’t think it would happen", prompt: "It was ___.", answers: ["unexpected"] },
        { cue: "strange, not common", prompt: "What an ___ name!", answers: ["unusual"] },
        { cue: "bad luck", prompt: "You were ___.", answers: ["unlucky"] },
        { cue: "not right", prompt: "Two answers were ___.", answers: ["incorrect"] }
      ]
    },

    /* ================= 08 · WRITING ================= */
    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "A day that went wrong — or right." },

    {
      type: "write", label: "writing · an unexpected day", sticker: "pencil",
      title: "An unexpected day",
      instructions: "Write <b>80–100 words</b> about a day when something <b>unexpected</b> happened. Use <b>6 words</b> from the list — at least one verb (<b>dis- / un- / mis- / over- / re-</b>).",
      words: ["unexpected", "unbelievable", "unlucky", "unfair", "unable", "uncomfortable", "unusual", "unlikely", "unnecessary", "unfit", "impossible", "incorrect", "illegal", "dishonest", "disagree", "disappear", "unlock", "unpack", "overcharge", "misunderstand", "mishear", "rewrite"],
      checks: [
        { label: "6+ prefix words (they light up)", words: 6 },
        { label: "a prefix verb: dis- / un- / mis- / over- / re-", pattern: "\\b(disagree\\w*|disappear\\w*|unlock\\w*|unpack\\w*|undressed|overcharg\\w*|misunderst\\w*|mishear\\w*|misheard|rewr\\w+)\\b" },
        { label: "no “unpossible / unlegal / unhonest / inregular / misagree”", pattern: "^(?![\\s\\S]*\\b(unpossible|unlegal|unhonest|inregular|unregular|misagree|uncorrect)\\b)[\\s\\S]+$" },
        { label: "80+ words", pattern: "^\\s*(\\S+\\s+){79,}\\S+" }
      ],
      sample: "Last spring I had a really unusual day. In the morning I was unable to unlock my front door because my key broke, so I was late for school. Then my teacher said my essay was incorrect and asked me to rewrite it — I thought that was unfair! After school I went to a café, and the waiter overcharged me. It seemed impossible that anything good could happen. But in the evening my mom gave me an unexpected present: concert tickets! The concert was unbelievable. Sometimes an unlucky day ends well."
    },

    /* ================= 09 · SELF-CHECK ================= */
    { type: "part", n: "09", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
