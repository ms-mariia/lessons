const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "who-am-i-impact3-u1",
  kicker: "identity · personality · question tags · it",
  titleHTML: 'Who am <em>I?</em>',
  title: "Who am I?",
  subtitle: "Personality, birth order and the things that make you you — plus question tags, “it” for emphasis and a compare-and-contrast essay.",
  stickers: ["mirror", "puzzle"],
  confetti: ["mirror", "puzzle", "palette", "star", "sparkles"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "mirror", title: "To start", text: "Lesson 1 · Who are you?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "mirror",
      title: "Describe yourself",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A sparkler burning in the dark" src="${IMG("sparkler.jpg")}"><figcaption><b>A</b><small>Photo: High Contrast · CC BY 3.0 DE · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A woman lying on a pier reading a book next to her bike" src="${IMG("readingbike.jpg")}"><figcaption><b>B</b><small>Photo: Jules Verne Times Two · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Photo A is from a celebration, photo B is a quiet afternoon. How would you describe the people who enjoy each one? How might they describe <b>themselves</b>?</li>
          <li>Describe yourself in <b>five or six words</b>. Now think of five or six words you would <b>never</b> use to describe yourself.</li>
          <li>What are you <b>passionate about</b>? Why?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "puzzle", title: "Learn new words", text: "Lesson 1 · Vocabulary · personality" },

    {
      type: "rule", label: "vocabulary · identity and personality", sticker: "puzzle",
      title: "Personality is tricky",
      html: `
        <div class="ff">
          <div><b class="t">who you are</b><b>identity</b> = your beliefs, values, actions<br><b>personality</b> = the qualities that make you different from other people<br><i>Your identity is a product of your family, your friends and your culture.</i></div>
          <div><b class="t">people &amp; energy</b><b>outgoing</b> · <b>self-confident</b> · <b>enthusiastic</b> (about) · <b>energetic</b> · <b>shy</b><br><i>She loves parties and is enthusiastic about meeting new people.</i></div>
          <div><b class="t">getting things done</b><b>organized</b> · <b>responsible</b> · <b>ambitious</b> · <b>determined</b> (to do)<br><i>He’s determined to get what he wants.</i></div>
          <div><b class="t">being good to others</b><b>optimistic</b> · <b>generous</b> · <b>patient</b> · a great <b>sense of humor</b><br><i>Your friends laugh at your stories — you have a great sense of humor.</i></div>
        </div>
        <figure class="photo wide"><img loading="lazy" alt="A half-finished jigsaw puzzle on a table" src="${IMG("puzzle.jpg")}"><figcaption><small>Photo: kallerna · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        <p>💡 Understanding yourself — and how other people see you — can really be a <b>puzzle</b>. You may see yourself as <b>determined</b>; your brother may call you <b>stubborn</b>!</p>`
    },

    {
      type: "match", label: "vocabulary · meanings", sticker: "puzzle",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["outgoing", "friendly; you enjoy meeting new people"],
        ["self-confident", "sure of yourself and your abilities"],
        ["enthusiastic", "full of excitement and interest"],
        ["energetic", "always active, full of energy"],
        ["organized", "you plan things and keep them in order"],
        ["responsible", "people can trust you to do the right thing"],
        ["ambitious", "you want to be very successful"],
        ["determined", "you don’t let anything stop you"],
        ["optimistic", "you believe good things will happen"],
        ["generous", "you happily give and share"],
        ["patient", "you can wait calmly"],
        ["shy", "nervous with people you don’t know"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · in context", sticker: "microscope",
      title: "The teen who didn’t give up",
      instructions: "Read about inventor <b>Jack Andraka</b> and write one word in each gap.",
      items: [
        { text: "By the age of 14, Jack Andraka was already very [[enthusiastic]] about science." + H("e… = full of interest"), why: "enthusiastic about." },
        { text: "He was [[ambitious]]: he wanted to find a cheap, fast test for a type of cancer." + H("a… = wants to succeed"), why: "ambitious." },
        { text: "Some adults thought he wasn’t realistic, but Jack was [[optimistic]] that his idea could work." + H("o… = believes it will be fine"), why: "optimistic." },
        { text: "He was [[determined]] to prove them wrong, so he kept trying again and again." + H("d… to do"), why: "determined to + verb." },
        { text: "He stayed [[organized]]: he kept careful notes of every experiment." + H("o… = keeps things in order"), why: "organized (British: organised)." },
        { text: "He won a big international science fair, and now he feels much more [[self-confident]]." + H("s…-c… = sure of yourself"), why: "self-confident." },
        { text: "TV shows love his [[outgoing]] personality — he talks easily to anyone." + H("o… = friendly, sociable"), why: "outgoing." },
        { text: "He is also [[generous]] with his time and helps other young scientists." + H("g… = gives and shares"), why: "generous." }
      ]
    },

    {
      type: "mcq", label: "vocabulary · four more traits", sticker: "eyeroll",
      title: "Fair, odd, self-conscious or stubborn?",
      instructions: "Which trait does each speaker describe? Then say: is it <b>positive</b> or <b>negative</b>?",
      items: [
        { q: "“You never change your mind! Just listen to me for once.”", options: ["stubborn", "fair", "odd", "self-conscious"], answer: 0 },
        { q: "“You put ketchup on your ice cream? Wow!”", options: ["fair", "odd", "stubborn", "self-conscious"], answer: 1 },
        { q: "“I like our coach. On her team, everyone gets a chance to play.”", options: ["odd", "self-conscious", "fair", "stubborn"], answer: 2 },
        { q: "“Oh, come on. Nobody is looking at you. Let’s dance!”", options: ["stubborn", "self-conscious", "odd", "fair"], answer: 1 },
        { q: "A person who treats everyone in the same, honest way is…", options: ["fair", "odd", "stubborn", "shy"], answer: 0 },
        { q: "A person who refuses to take advice is…", options: ["patient", "stubborn", "generous", "fair"], answer: 1 }
      ]
    },

    {
      type: "rule", label: "word building · -ous", sticker: "build",
      title: "Full of it: -ous",
      html: `
        <div class="ff">
          <div><b class="t">noun → adjective</b>adventure → advent<b>urous</b> · ambition → ambit<b>ious</b> · danger → danger<b>ous</b> · fame → fam<b>ous</b> · nerve → nerv<b>ous</b></div>
          <div><b class="t">watch the spelling</b>curiosity → cur<b>ious</b> · generosity → gener<b>ous</b> · jealousy → jeal<b>ous</b> · humor → humor<b>ous</b> (funny)</div>
        </div>
        <p>💡 <b>-ous</b> = “full of / having”. An <b>adventurous</b> person is full of adventure — they like exploring a cave or trying new sports.</p>`
    },

    {
      type: "gapfill", label: "word building · -ous", sticker: "build",
      title: "Make the adjective",
      instructions: "Write the adjective with <b>-ous</b>.",
      items: [
        { text: "She loves hiking and exploring caves. She’s very [[adventurous]]." + H("adventure"), why: "adventurous." },
        { text: "He wants to be the boss of a big company one day. He’s [[ambitious]]." + H("ambition"), why: "ambitious." },
        { text: "Always asking questions? You’re [[curious]]!" + H("curiosity"), why: "curious." },
        { text: "My grandma shares everything she has. She’s so [[generous]]." + H("generosity"), why: "generous." },
        { text: "I always feel [[nervous]] before a test." + H("nerve"), why: "nervous." },
        { text: "Climbing without a rope is [[dangerous]]." + H("danger"), why: "dangerous." }
      ]
    },

    {
      type: "dragwords", label: "collocations · personality", sticker: "puzzle",
      title: "Words that go together (1)",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["do", "make"],
      items: [
        "If you love parties, you’re probably enthusiastic [[about]] meeting new people.",
        "My best friend has a great [[sense]] of humor — I laugh all day with her.",
        "He’s stubborn and unwilling to [[take]] advice.",
        "I’m passionate [[about]] music; I play the guitar every day.",
        "On weekends I like getting [[together]] with friends to explore the city.",
        "She’s determined [[to]] win the competition this year.",
        "You learn your values [[from]] your family.",
        "As teens, we often [[spend]] more time with friends than with our parents.",
        "Patient people often enjoy helping at an animal shelter or taking [[part]] in a clean-up event.",
        "If you [[get]] excellent grades, you’re probably organized and responsible."
      ]
    },

    { type: "part", n: "03", icon: "speech", title: "Comparing and contrasting", text: "Lesson 1 · Speaking strategy" },

    {
      type: "rule", label: "speaking · strategy", sticker: "speech",
      title: "So am I! / Not me!",
      html: `
        <div class="vs">
          <div><b class="t">comparing (the same)</b>You’re outgoing? <b>So am I!</b><br><b>Just like you</b>, I’m self-confident.<br><b>We’re alike because we’re both</b> patient.</div>
          <div><b class="t">contrasting (different)</b>You’re shy? <b>Not me!</b> I’m not shy <b>at all</b>.<br><b>Unlike you</b>, I’m optimistic.<br>I’m determined, <b>but you’re just</b> stubborn!</div>
        </div>
        <p>💡 <b>So am I / So do I / So can I</b> — the verb copies the first sentence: <i>You love pizza? — So do I!</i></p>`
    },

    {
      type: "dragwords", label: "speaking · dialogue", sticker: "speech",
      title: "My aunt and uncle are visiting",
      instructions: "Nick’s aunt and uncle are visiting this week, and he isn’t happy about it. Complete the dialogue. <b>Two phrases are extra.</b> Then read it with me — you’re Nick.",
      extra: ["So am I", "both"],
      items: [
        "Nick: I’m not. My aunt always says, “You’re [[just like]] your uncle Jack!”",
        "Ella: Well, are you and your uncle [[alike]]?",
        "Nick: No, we’re very different. [[Unlike]] him, I’m active and outgoing. All he does is watch TV.",
        "Ella: Is he funny? Optimistic? Generous, [[like]] you?",
        "Nick: [[No way]]! He never gives me anything, not even on my birthday."
      ]
    },

    {
      type: "wheel", label: "speaking · compare and contrast", sticker: "speech",
      title: "Me vs. you",
      start: "Spin the wheel. Say how <b>you</b> are about it — then compare yourself with me (or with a parent): <b>So am I / Not me / Just like… / Unlike… / We’re both…</b>",
      items: [
        { icon: "🎉", short: "parties", q: "Parties and new people: are you outgoing or shy?" },
        { icon: "📚", short: "school", q: "School: are you organized and responsible?" },
        { icon: "⚡", short: "energy", q: "Weekends: energetic or relaxed?" },
        { icon: "🌤️", short: "future", q: "The future: optimistic or worried?" },
        { icon: "😂", short: "humor", q: "Who has a better sense of humor in your family?" },
        { icon: "🧱", short: "stubborn", q: "Are you determined — or stubborn? Give an example." },
        { icon: "⏳", short: "patience", q: "Waiting in line: patient or not at all?" },
        { icon: "🎁", short: "sharing", q: "Generous? What do you share, and what don’t you share?" }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "04", icon: "question", title: "Question tags", text: "Lesson 2 · Grammar" },

    {
      type: "rule", label: "grammar · question tags", sticker: "question",
      title: "…, isn’t she?",
      html: `
        <div class="vs">
          <div><b class="t">+ sentence → − tag</b>Alicia <b>is</b> friendly, <b>isn’t she</b>?<br>You<b>’re</b> nervous, <b>aren’t you</b>?<br>Lin <b>plays</b> the flute, <b>doesn’t she</b>?<br>Maria <b>has changed</b> a lot, <b>hasn’t she</b>?</div>
          <div><b class="t">− sentence → + tag</b>Rick <b>doesn’t live</b> near here, <b>does he</b>?<br>Sue <b>couldn’t</b> do it, <b>could she</b>?<br>Greg’s brothers <b>won’t</b> be there, <b>will they</b>?<br>You <b>aren’t</b> jealous, <b>are you</b>?</div>
        </div>
        <ul class="qs">
          <li>Use the <b>same helper verb</b> (be, do, have, can, will, would…) and a <b>pronoun</b>: <i>Carla and Lea → they</i>.</li>
          <li>No helper verb in the sentence? Use <b>do / does / did</b>: <i>He won, didn’t he?</i></li>
          <li>🎵 <b>Falling ↘</b> = you’re sure and want agreement. <b>Rising ↗</b> = you really don’t know.</li>
        </ul>`
    },

    {
      type: "mcq", label: "grammar · choose the tag", sticker: "question",
      title: "Pick the tag",
      instructions: "Choose the correct question tag.",
      items: [
        { q: "Carla and Lea want to join the team, ___?", options: ["don’t they", "doesn’t she", "aren’t they"], answer: 0 },
        { q: "You’re not as enthusiastic about poetry as your sister, ___?", options: ["aren’t you", "are you", "do you"], answer: 1 },
        { q: "Maria has changed a lot, ___?", options: ["hasn’t she", "isn’t she", "didn’t she"], answer: 0 },
        { q: "Your sisters didn’t go shopping, ___?", options: ["didn’t they", "did they", "do they"], answer: 1 },
        { q: "You would help us if Ana can’t come, ___?", options: ["will you", "wouldn’t you", "would you"], answer: 1 },
        { q: "Greg’s brothers won’t be at the party, ___?", options: ["will they", "won’t they", "are they"], answer: 0 },
        { q: "Barton Seaver is the most interesting chef around, ___?", options: ["isn’t it", "isn’t he", "doesn’t he"], answer: 1 },
        { q: "Your best friend can sing, ___?", options: ["can’t she", "doesn’t she", "can she"], answer: 0 }
      ]
    },

    {
      type: "match", label: "grammar · logical answers", sticker: "speech",
      title: "Question → answer",
      instructions: "Match each question with the most logical answer.",
      pairs: [
        ["Your new classmate is friendly, isn’t she?", "Yes. She’s outgoing. You’ll like her."],
        ["You’re nervous about the competition, aren’t you?", "I am. I’m not sure I’m ready."],
        ["Rick doesn’t live near here, does he?", "No, he doesn’t. He lives quite far away."],
        ["Lin plays the flute, doesn’t she?", "Yes, she does. And the guitar, too."],
        ["Sue couldn’t make herself sing on stage, could she?", "No. She’s too shy."],
        ["The game last night was exciting, wasn’t it?", "Yes, it was. And we finally won!"]
      ]
    },

    {
      type: "rule", label: "vocabulary · teen chefs", sticker: "cooking",
      title: "Teen chefs on TV",
      html: `
        <p>Everyone loves cooking shows! The chefs are usually self-confident and energetic, but they’re not always patient or organized, <b>are they</b>? They’re almost always very <b>competitive</b> — they want to win by making the best food they can.</p>
        <p>On some shows, teen chefs compete to see who’s the best cook. These teens can be surprisingly <b>cooperative</b>, even while they’re competing. They make friends and they’re interested in what everyone else is doing. Of course, one chef may be <b>jealous</b> of another, but in the end most of them are still <b>helpful</b> and kind to each other. They’re <b>open-minded</b> enough to know that only one person can win — but all of them can be friends.</p>
        <div class="ff">
          <div><b class="t">new words</b><b>competitive</b> = you really want to win · <b>cooperative</b> = you work well with others · <b>jealous of</b> = unhappy because someone has what you want · <b>helpful</b> = you help · <b>open-minded</b> = ready to accept new ideas</div>
        </div>`
    },

    {
      type: "gapfill", label: "grammar · tags + new words", sticker: "cooking",
      title: "Word + tag",
      instructions: "Write the missing adjective <b>and</b> the question tag. Example: Lisa doesn’t like working in groups. She isn’t very cooperative, <b>is she</b>?",
      items: [
        { text: "Lisa doesn’t like working in groups. She isn’t very [[cooperative]], [[is she]]?", why: "cooperative · − sentence → + tag." },
        { text: "Athletes train hard to be the best. They can be very [[competitive]], [[can’t they|cant they]]?", why: "competitive · can → can’t they." },
        { text: "Tim is funny but shy. He should be more [[outgoing]], [[shouldn’t he|shouldnt he]]?", why: "outgoing · should → shouldn’t he." },
        { text: "Ms. Larkin always shows us where to find good information. She’s really [[helpful]], [[isn’t she|isnt she]]?", why: "helpful · is → isn’t she." },
        { text: "You hate it when your friend wins. You aren’t [[jealous]], [[are you]]?", why: "jealous · aren’t → are you." },
        { text: "My grandpa listens to new ideas. He’s very [[open-minded]], [[isn’t he|isnt he]]?", why: "open-minded · is → isn’t he." }
      ]
    },

    {
      type: "rephrase", label: "grammar · comment with a tag", sticker: "speech",
      title: "React with a tag",
      instructions: "Comment on each situation. Use the word in brackets and a question tag.",
      items: [
        { prompt: "Angela is a really talented cook. “I want to be like her!” (you / not / jealous)", key: "− → +", answers: ["You aren't jealous, are you?", "You're not jealous, are you?"] },
        { prompt: "Pat and Tim refused to listen to Julia’s ideas. (they / not / very open-minded)", key: "− → +", answers: ["They aren't very open-minded, are they?", "They're not very open-minded, are they?", "They weren't very open-minded, were they?"] },
        { prompt: "The Whitley twins have 17 tennis trophies. (they / competitive)", key: "+ → −", answers: ["They're competitive, aren't they?", "They are competitive, aren't they?"] },
        { prompt: "Sam won’t help collect plastic bottles. (he / not / very helpful)", key: "− → +", answers: ["He isn't very helpful, is he?", "He's not very helpful, is he?"] },
        { prompt: "“Here, let me help you with those dishes.” (you / helpful)", key: "+ → −", answers: ["You're helpful, aren't you?", "You are helpful, aren't you?"] },
        { prompt: "Mia shares her lunch with everyone. (she / generous)", key: "+ → −", answers: ["She's generous, isn't she?", "She is generous, isn't she?"] }
      ]
    },

    { type: "part", n: "05", icon: "tennis", title: "Question-tag ping-pong", text: "Lesson 2 · Game" },

    {
      type: "pingpong", label: "game · ping-pong", sticker: "tennis",
      title: "Hit it back!",
      instructions: "The bot serves a sentence — return the right <b>tag</b> before the timer runs out. Points: first hit only. Too fast? Tick <b>no timer</b>.",
      seconds: 12,
      balls: [
        { s: "You’re ready for the match, ___?", options: ["aren’t you", "are you", "don’t you"], answer: 0, reply: "I am! Let’s play." },
        { s: "Your brother doesn’t like losing, ___?", options: ["doesn’t he", "does he", "is he"], answer: 1, reply: "No, he’s really competitive." },
        { s: "Lin plays the flute, ___?", options: ["doesn’t she", "isn’t she", "don’t she"], answer: 0, reply: "Yes — and the guitar, too." },
        { s: "We can’t give up now, ___?", options: ["can we", "can’t we", "do we"], answer: 0, reply: "No way! We’re determined." },
        { s: "Your parents have met my mom, ___?", options: ["haven’t they", "didn’t they", "don’t they"], answer: 0, reply: "Yes, at the school concert." },
        { s: "Jack Andraka won the science fair, ___?", options: ["didn’t he", "wasn’t he", "won’t he"], answer: 0, reply: "He did. He was only 15!" },
        { s: "She wasn’t self-conscious on stage, ___?", options: ["wasn’t she", "was she", "did she"], answer: 1, reply: "Not at all. She loved it." },
        { s: "They’ll help us clean up, ___?", options: ["won’t they", "will they", "don’t they"], answer: 0, reply: "Sure, they’re very cooperative." },
        { s: "Your cousin is a bit stubborn, ___?", options: ["isn’t he", "is he", "doesn’t he"], answer: 0, reply: "A bit? He’s super stubborn!" },
        { s: "You wouldn’t lie to me, ___?", options: ["wouldn’t you", "would you", "will you"], answer: 1, reply: "Never!" },
        { s: "The twins are really open-minded, ___?", options: ["aren’t they", "are they", "isn’t it"], answer: 0, reply: "Yes, they try everything." },
        { s: "Your sister has never been jealous of you, ___?", options: ["has she", "hasn’t she", "is she"], answer: 0, reply: "Never — she’s too kind." }
      ]
    },

    {
      type: "wheel", label: "speaking · agree or disagree", sticker: "speech",
      title: "Agree or disagree?",
      start: "Spin the wheel. Make a sentence with a <b>question tag</b> about the topic — I’ll agree or disagree and explain. Then I make one for you!",
      items: [
        { icon: "🏞️", short: "place", q: "(a place) / the most beautiful place / ever → <i>Lviv is the most beautiful place ever, isn’t it?</i>" },
        { icon: "🎤", short: "singer", q: "(a singer) / the most popular singer / right now" },
        { icon: "🎬", short: "actor", q: "(an actor) / the most talented actor / on TV" },
        { icon: "🎮", short: "game", q: "(a video game) / your favorite video game" },
        { icon: "🍿", short: "movie", q: "(a movie) / the most exciting movie / ever" },
        { icon: "👩‍🍳", short: "chef", q: "(a person) / the best cook / in your family" }
      ]
    },

    /* ================= LESSON 3 ================= */
    { type: "part", n: "06", icon: "openbook", title: "Reading: Why am I me?", text: "Lesson 3 · Birth order" },

    {
      type: "rule", label: "reading · before you read", sticker: "openbook",
      title: "Oldest, middle, youngest — or only?",
      html: `
        <ol class="qs">
          <li>Look at the title: <b>Why am I me?</b> What do you think the text is about?</li>
          <li>Are you the oldest, the middle, the youngest or an only child? Do you think it changed your personality?</li>
        </ol>
        <div class="ff">
          <div><b class="t">new words</b><b>bossy</b> = always telling others what to do · <b>ignore</b> = pay no attention to · <b>perfectionist</b> = someone who wants everything to be perfect · <b>selfish</b> = thinks only about himself / herself · <b>spoiled</b> = gets everything he / she wants (British: <i>spoilt</i>)</div>
        </div>`
    },

    {
      type: "rule", label: "reading · text", sticker: "openbook",
      title: "Why am I me?",
      html: `
        <figure class="photo wide"><img loading="lazy" alt="A grandmother cooking in an old kitchen" src="${IMG("grandmakitchen.jpg")}"><figcaption><small>Photo: Mithun Kunwar (edit: Radomianin) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        <div class="readtext">
        <p>Have you ever wondered why you are the way you are — and why you’re so different from your brothers and sisters? People have asked these questions for a long time, and researchers are still looking for answers. One idea they are exploring is that <b>birth order</b> influences the person we become.</p>
        <p><b>The oldest child</b> is often described as confident, organized, dutiful and determined to get what he or she wants. Oldest children are seen as born leaders, people-pleasers and <b>perfectionists</b>. Because they’re the oldest, their younger brothers and sisters sometimes find them <b>bossy</b> — too ready to tell everybody what to do.</p>
        <p><b>The middle child</b> may become competitive to get more attention. Middle children sometimes feel that their family <b>ignores</b> them. Because they usually avoid conflict, they can be flexible and easygoing. Their families may see them as secretive, and they are often more influenced by their friends than by their family — maybe because their friends give them more attention.</p>
        <p><b>The youngest child</b> is the baby of the family. Parents spend a lot of time with them and often give them what they want, so they can be <b>spoiled</b> — and their brothers and sisters sometimes get jealous. Youngest children enjoy being the center of attention. They are seen as outgoing, open-minded and likely to take risks.</p>
        <p>And <b>only children</b>? Many people think that a child with no brothers or sisters grows up wanting lots of attention, or that they are <b>selfish</b> and unwilling to share. But because they spend so much time with adults, they are also described as confident, determined and responsible.</p>
        </div>`
    },

    {
      type: "sort", label: "reading · who is it?", sticker: "openbook",
      title: "Birth order traits",
      instructions: "According to the text, who is described like this? Drag each phrase — or tap it, then tap a box.",
      categories: [
        { name: "oldest", words: ["a born leader", "a perfectionist", "bossy"] },
        { name: "middle", words: ["avoids conflict", "easygoing", "secretive"] },
        { name: "youngest", words: ["spoiled", "the center of attention", "takes risks"] },
        { name: "only child", words: ["unwilling to share", "spends time with adults"] }
      ]
    },

    {
      type: "mcq", label: "reading · check", sticker: "search",
      title: "Read again",
      instructions: "Choose the correct answer.",
      items: [
        { q: "What is the main idea of the text?", options: ["Birth order may influence your personality.", "Only children are always selfish.", "Middle children have the best life."], answer: 0 },
        { q: "Why do younger brothers and sisters sometimes find the oldest child bossy?", options: ["The oldest child ignores them.", "The oldest child tells everyone what to do.", "The oldest child is jealous."], answer: 1 },
        { q: "Why might middle children be influenced more by their friends?", options: ["Their friends give them more attention.", "They don’t like their family.", "Their friends are older."], answer: 0 },
        { q: "Why can youngest children be spoiled?", options: ["They take risks.", "Their parents often give them what they want.", "They are secretive."], answer: 1 },
        { q: "Why are only children often confident and responsible?", options: ["They have lots of friends.", "They spend a lot of time with adults.", "They are the center of attention."], answer: 1 },
        { q: "Who is likely to take risks?", options: ["the oldest child", "the middle child", "the youngest child"], answer: 2 }
      ]
    },

    {
      type: "dragwords", label: "collocations · reading", sticker: "puzzle",
      title: "Words that go together (2)",
      instructions: "Complete the phrases from the text. <b>Two words are extra.</b>",
      extra: ["make", "do"],
      items: [
        "Researchers are trying to find [[answers]] to these old questions.",
        "Birth order may [[influence]] the person we become.",
        "Oldest children are often seen as born [[leaders]].",
        "Middle children may be competitive to [[get]] more attention.",
        "Because they hate arguments, they usually [[avoid]] conflict.",
        "They are often more influenced [[by]] their friends than by their family.",
        "Youngest children enjoy being the [[center]] of attention.",
        "They are open-minded and likely to [[take]] risks.",
        "Some people think only children are unwilling [[to]] share.",
        "Oldest children are determined to [[get]] what they want."
      ]
    },

    {
      type: "rule", label: "reading · after you read", sticker: "speech",
      title: "What do you think?",
      html: `
        <ol class="qs">
          <li>Does birth order seem like a good way to describe personality? Why or why not?</li>
          <li>From your own experience, is the text right about you and your brothers, sisters or friends?</li>
          <li>Find the words in the text that describe <b>you</b>. Read them to me — can I guess your birth order?</li>
          <li>What <b>other factors</b> might affect your personality? Give two or three and explain.</li>
        </ol>`
    },

    { type: "part", n: "07", icon: "palette", title: "Video: What makes up an identity?", text: "Lesson 3 · Scene 1.1" },

    {
      type: "mcq", label: "video · before you watch", sticker: "palette",
      title: "Predict",
      instructions: "The video is called <b>What Makes Up an Identity?</b> Predict the main idea.",
      items: [
        { q: "The video will probably…", options: ["compare your identity with your family’s and friends’", "talk about the things you like and do that help shape your identity", "tell you how to make yourself better"], answer: 1 }
      ]
    },

    {
      type: "rule", label: "video · while and after you watch", sticker: "tv",
      title: "Watch scene 1.1",
      html: `
        <ol class="qs">
          <li><b>While you watch:</b> which factors does the video say are important parts of your identity? sports · clothes · gadgets · food · music · house · pets · other people</li>
          <li><b>After you watch:</b> How can music change how we feel? Why is a personal style important — to <b>fit in</b>, to <b>stand out</b>, or both? What do most teens <b>associate</b> with happy memories? How do parents <b>influence</b> our world view?</li>
          <li>The video asks: <b>“What else makes you you?”</b> Answer in 3–4 sentences.</li>
        </ol>`
    },

    {
      type: "wheel", label: "speaking · my identity", sticker: "palette",
      title: "What makes you you?",
      start: "Spin the wheel and talk for 30–40 seconds. Use: <b>fit in · stand out · be influenced by · associate … with · I’m passionate about…</b>",
      items: [
        { icon: "🎧", short: "music", q: "Music: what do you listen to, and how does it make you feel?" },
        { icon: "👕", short: "style", q: "Clothes: does your style help you fit in or stand out?" },
        { icon: "🍲", short: "food", q: "Food: which meal do you associate with a happy memory?" },
        { icon: "👨‍👩‍👧", short: "family", q: "Family: how did your parents influence your world view?" },
        { icon: "👯", short: "friends", q: "Friends: are you more influenced by your friends or your family?" },
        { icon: "🏆", short: "passion", q: "Passion: what are you passionate about, and why?" }
      ]
    },

    /* ================= LESSON 4 ================= */
    { type: "part", n: "08", icon: "sun-cloud", title: "Using it", text: "Lesson 4 · Grammar" },

    {
      type: "rule", label: "grammar · it", sticker: "sun-cloud",
      title: "It’s raining. It drives me crazy!",
      html: `
        <div class="ff">
          <div><b class="t">weather</b><b>It’s</b> raining again. <b>It was</b> cold and windy at the beach.</div>
          <div><b class="t">time &amp; dates</b><b>It’s</b> six o’clock already! <b>It’s</b> my birthday tomorrow.</div>
          <div><b class="t">distance</b><b>It’s</b> a half-mile walk from here. <b>It takes</b> 45 minutes to get there.</div>
          <div><b class="t">emphasis / opinion</b><b>It’s strange that</b> we’ve had so much rain. · I <b>hate it when</b> the alarm goes off. · <b>It drives me crazy when</b> I have to hurry. · <b>It makes me</b> a little angry <b>when</b> people interrupt me.</div>
        </div>
        <p>💡 English needs a subject: <s>Is raining.</s> → <b>It</b> is raining. · <s>I love when she smiles.</s> → I love <b>it</b> when she smiles.</p>`
    },

    {
      type: "sort", label: "grammar · how is it used?", sticker: "sun-cloud",
      title: "Weather, time, distance or emphasis?",
      instructions: "How is <b>it</b> used in each sentence? Drag — or tap, then tap a box.",
      categories: [
        { name: "weather", words: ["It’s snowing in the mountains.", "It was really foggy this morning."] },
        { name: "time", words: ["It’s almost midnight!", "It’s the 15th today."] },
        { name: "distance", words: ["It’s ten miles to the lake.", "It’s a short walk to school."] },
        { name: "emphasis", words: ["It’s great that you won.", "I hate it when people are late."] }
      ]
    },

    {
      type: "dragwords", label: "grammar · it for emphasis", sticker: "zany",
      title: "It drives me crazy!",
      instructions: "Complete the sentences. <b>Two phrases are extra.</b>",
      extra: ["it's raining", "it takes"],
      items: [
        "[[It drives me crazy when]] my friends don’t answer my texts!",
        "I [[love it when]] people give me compliments.",
        "[[It makes me]] a little angry when someone interrupts me.",
        "[[It’s strange that]] she didn’t call — she always calls.",
        "[[It’s a shame that]] you can’t come to the party.",
        "I [[hate it when]] my brother is bossy."
      ]
    },

    {
      type: "correct", label: "grammar · fix it", sticker: "pencil",
      title: "Where’s the it?",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Is raining again. Another bad hair day!", answers: ["It is raining again. Another bad hair day!", "It's raining again. Another bad hair day!"] },
        { wrong: "I hate when the alarm goes off.", answers: ["I hate it when the alarm goes off."] },
        { wrong: "Is six o'clock already. Wake up!", answers: ["It is six o'clock already. Wake up!", "It's six o'clock already. Wake up!"] },
        { wrong: "It's great what she won the competition.", answers: ["It's great that she won the competition.", "It is great that she won the competition."] },
        { wrong: "Takes 45 minutes to get to my favorite restaurant.", answers: ["It takes 45 minutes to get to my favorite restaurant."] },
        { wrong: "It drives crazy me when I have to hurry.", answers: ["It drives me crazy when I have to hurry."] }
      ]
    },

    {
      type: "wheel", label: "speaking · the it cube", sticker: "zany",
      title: "Roll the cube",
      start: "Spin and finish the sentence about <b>you</b> — then ask me. Add one more sentence to explain.",
      items: [
        { icon: "😤", short: "crazy", q: "It drives me crazy when…" },
        { icon: "😍", short: "love it", q: "I love it when…" },
        { icon: "😠", short: "angry", q: "It makes me a little angry when…" },
        { icon: "😊", short: "happy", q: "It makes me happy when…" },
        { icon: "🤔", short: "strange", q: "It’s strange that…" },
        { icon: "⚖️", short: "not fair", q: "It’s not fair that…" }
      ]
    },

    { type: "part", n: "09", icon: "pencil", title: "Compare and contrast", text: "Lesson 4 · Writing" },

    {
      type: "rule", label: "writing · model", sticker: "pencil",
      title: "My grandfather and I",
      html: `
        <div class="vs">
          <div><b class="t">compare (similar)</b><b>alike</b> · <b>both</b> · <b>in the same way</b> · <b>too</b></div>
          <div><b class="t">contrast (different)</b><b>although</b> · <b>but</b> · <b>on the other hand</b> · <b>unlike</b></div>
        </div>
        <div class="readtext">
        <p>I come from a big family, and I share some personality traits with several people in it. But I’m clearly most like my grandfather, <b>although</b> we’re different in some ways, <b>too</b>.</p>
        <p>My grandfather and I <b>both</b> love being outside. We <b>both</b> enjoy riding our bikes and watching baseball, and we’re adventurous, <b>too</b>. In summer we go fishing at the lake, then cook our dinner at the campsite. We’re <b>alike</b> in that way.</p>
        <p>Winter is a different story. <b>Unlike</b> my grandfather, I love being out in the snow. I have snowball fights with my friends, <b>but</b> he prefers sitting by the fire with a book. Sometimes we play cards, <b>although</b> I’m too energetic to sit still for long. <b>On the other hand</b>, when we play my video games, I have a great time because I’m competitive — and he isn’t competitive at all!</p>
        <p>It doesn’t really matter what we do together. I love spending time with him. We’re a good fit!</p>
        </div>`
    },

    {
      type: "mcq", label: "writing · linking words", sticker: "pencil",
      title: "Compare or contrast?",
      instructions: "Choose the best linking word.",
      items: [
        { q: "My sister and I are ___ outgoing — we love parties.", options: ["both", "unlike", "although"], answer: 0 },
        { q: "___ my mom, I’m not patient at all.", options: ["Both", "Unlike", "Too"], answer: 1 },
        { q: "We look the same, ___ our personalities are very different.", options: ["too", "both", "but"], answer: 2 },
        { q: "My dad is organized, and I’m organized, ___.", options: ["too", "although", "unlike"], answer: 0 },
        { q: "___ we argue sometimes, we’re best friends.", options: ["Too", "Although", "Both"], answer: 1 },
        { q: "My brother is shy. ___, I’m very outgoing.", options: ["On the other hand", "In the same way", "Alike"], answer: 0 }
      ]
    },

    {
      type: "write", label: "writing · your essay", sticker: "pencil",
      title: "Me and a family member",
      instructions: "Compare and contrast <b>your</b> personality with a family member’s (120–150 words). Paragraph 1: introduce the person. Paragraph 2: how you’re <b>alike</b>. Paragraph 3: how you’re <b>different</b>. End with a short conclusion: more alike or more different?",
      words: ["outgoing", "shy", "self-confident", "enthusiastic", "energetic", "organized", "responsible", "ambitious", "determined", "optimistic", "generous", "patient", "stubborn", "competitive", "open-minded", "sense of humor", "alike", "both", "too", "although", "unlike", "on the other hand"],
      checks: [
        { label: "comparing: alike / both / too / in the same way", pattern: "\\b(alike|both|too|in the same way)\\b" },
        { label: "contrasting: although / but / unlike / on the other hand", pattern: "\\b(although|unlike|on the other hand)\\b" },
        { label: "6+ personality words (they light up)", words: 6 },
        { label: "at least 9 sentences", sentences: 9 }
      ],
      sample: "There are five people in my family, but the person I'm most like is my older sister, Diana, although we're different in some ways, too.\n\nDiana and I are both outgoing and we both have a great sense of humor. We love going to concerts and we're enthusiastic about music. We're also both determined: when we want something, we work hard for it.\n\nOn the other hand, we're very different at home. Unlike me, Diana is organized and responsible — her room is always perfect. I'm a bit messy. She's patient, but I'm not patient at all, especially in lines! She's also more optimistic than me.\n\nIn the end, I think we're more alike than different. It makes me happy when we spend time together."
    },

    { type: "part", n: "10", icon: "microscope", title: "Mission: Be determined", text: "Lesson 4 · Mission + Make an impact" },

    {
      type: "rule", label: "mission · be determined", sticker: "microscope",
      title: "4,000 tries",
      html: `
        <p>Inventor <b>Jack Andraka</b> needed a special protein for his cancer test. It took him <b>4,000 tries</b> to find it. Then it took him <b>200 tries</b> to find a lab scientist who would accept his project. He didn’t give up.</p>
        <ol class="qs">
          <li>What three words best describe Jack?</li>
          <li>How hard do you try to get something you want or need? Do you give up easily?</li>
          <li>Would you try 200 times? 4,000 times? How would you feel if you failed so many times?</li>
        </ol>
        <p><b>Make an impact — choose a project:</b></p>
        <ul class="qs">
          <li>📊 <b>A survey</b> about personality traits: choose positive and negative traits, interview ten people, report the results.</li>
          <li>📝 <b>A report</b> on other factors that influence personality: research online and present it.</li>
          <li>💌 <b>An advice column</b>: write a letter about a problem young people face — then we answer it together.</li>
        </ul>`
    },

    { type: "part", n: "11", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve tags, twice each",
      instructions: "Write the full sentence <b>with the tag</b> and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+ → −", prompt: "she / be / outgoing", answers: ["She's outgoing, isn't she?", "She is outgoing, isn't she?"] },
        { cue: "− → +", prompt: "you / not / be / jealous", answers: ["You aren't jealous, are you?", "You're not jealous, are you?"] },
        { cue: "do-tag", prompt: "he / play / the drums", answers: ["He plays the drums, doesn't he?"] },
        { cue: "past", prompt: "they / win / the game", answers: ["They won the game, didn't they?"] },
        { cue: "− past", prompt: "she / not / call / you", answers: ["She didn't call you, did she?"] },
        { cue: "can", prompt: "you / can / swim", answers: ["You can swim, can't you?"] },
        { cue: "won't", prompt: "they / not / be / late (will)", answers: ["They won't be late, will they?"] },
        { cue: "perfect", prompt: "Maria / change / a lot", answers: ["Maria has changed a lot, hasn't she?", "Maria's changed a lot, hasn't she?"] },
        { cue: "it · weather", prompt: "rain / again (now)", answers: ["It's raining again.", "It is raining again."] },
        { cue: "it · emphasis", prompt: "I / hate / when / people / interrupt / me", answers: ["I hate it when people interrupt me."] },
        { cue: "it · distance", prompt: "be / ten miles / to the lake", answers: ["It's ten miles to the lake.", "It is ten miles to the lake."] },
        { cue: "it · emphasis", prompt: "drive / me / crazy / when / I / have to / hurry", answers: ["It drives me crazy when I have to hurry."] }
      ]
    },

    {
      type: "drill", label: "extra drill · words", sticker: "stopwatch",
      title: "Extra drill: words of the unit",
      instructions: "Write the word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "o…", prompt: "loves meeting new people", answers: ["outgoing"] },
        { cue: "d…", prompt: "doesn’t let anything stop them", answers: ["determined"] },
        { cue: "s…", prompt: "won’t change their mind", answers: ["stubborn"] },
        { cue: "s…-c…", prompt: "worried about what others think of you", answers: ["self-conscious"] },
        { cue: "o…-m…", prompt: "ready to accept new ideas", answers: ["open-minded"] },
        { cue: "c…", prompt: "works well with others", answers: ["cooperative", "co-operative"] },
        { cue: "b…", prompt: "always telling others what to do", answers: ["bossy"] },
        { cue: "s…", prompt: "thinks only of himself", answers: ["selfish"] },
        { cue: "-ous", prompt: "adventure →", answers: ["adventurous"] },
        { cue: "-ous", prompt: "ambition →", answers: ["ambitious"] },
        { cue: "collocation", prompt: "a great ___ of humor", answers: ["sense"] },
        { cue: "collocation", prompt: "to ___ risks", answers: ["take"] }
      ]
    },

    { type: "part", n: "12", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
