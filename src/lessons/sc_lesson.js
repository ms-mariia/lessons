const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "small-change-egiu65-70-evu19",
  kicker: "money · a / an · plurals · some · a or the",
  titleHTML: 'Small <em>change</em>',
  title: "Small change",
  subtitle: "Coins, bills, rent and savings — and the little words in front of them: a, an, some, the.",
  stickers: ["coin", "moneybag"],
  confetti: ["coin", "banknote", "moneybag", "sparkles", "check"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "coin", title: "Warm-up", text: "Earn it, spend it." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "coin",
      title: "Earn it, spend it",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Two street musicians playing guitars" src="${IMG("buskers.jpg")}"><figcaption><b>A</b><small>Photo: Touam (Hervé Agnoux) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A very big bookstore with several floors" src="${IMG("bookshop.jpg")}"><figcaption><b>B</b><small>Photo: Wilfredor · CC0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: These musicians play in the street. How much money do you think they <b>earn</b> in a day?</li>
          <li>B: A big bookstore. Do you <b>spend</b> money on books? What do you usually spend your money on?</li>
          <li>Do you pay with <b>cash</b> or with a <b>card</b>? What about your parents?</li>
          <li>Are you <b>saving up</b> for something now?</li>
        </ol>`
    },

    /* ================= 2 · MONEY ================= */
    { type: "part", n: "02", icon: "banknote", title: "Money", text: "English Vocabulary in Use · Unit 19" },

    {
      type: "rule", label: "vocabulary · money", sticker: "banknote",
      title: "Bills, coins and bank accounts",
      html: `
        <div class="ff">
          <div><b class="t">💵 cash</b>the <b>currency</b> (the type of money): the dollar, the euro, the hryvnia · a <b>bill</b> (UK note): a twenty-dollar bill · a <b>coin</b>: a one-euro coin · <b>cash</b> = bills and coins · an <b>ATM</b> (UK cashpoint)</div>
          <div><b class="t">🏦 the bank</b>a <b>bank account</b> · <b>check</b> your account online · <b>borrow</b> money <b>from</b> someone ↔ <b>lend</b> money <b>to</b> someone · a <b>loan</b> (money you borrow from a bank) · a student loan · <b>owe</b> (you have to pay it back) · <b>pay back</b></div>
          <div><b class="t">💰 good or bad?</b><b>earn</b> (get money for work) · <b>save up</b> for a new phone · <b>waste</b> money (use it badly) · I <b>can’t afford</b> it (I don’t have enough money) · <b>a large amount</b> of money · <b>good value</b> (worth the money)</div>
          <div><b class="t">🏠 where you live</b>pay the <b>rent</b> · a <b>deposit</b> (money you get back at the end) · the <b>landlord</b> (owns the apartment) · <b>charge</b> (ask someone to pay) · college <b>fees</b> / <b>tuition</b></div>
        </div>
        <div class="note">🇺🇸 Americans <b>rent</b> things for a long or a short time: rent an apartment, rent a bike for a day, rent a car. (British: hire a bike.)</div>`
    },

    {
      type: "match", label: "money · match", sticker: "puzzle",
      title: "What does it mean?",
      instructions: "Match each word with its meaning — drag, or tap one and then the other.",
      pairs: [
        ["cash", "bills and coins"],
        ["currency", "the type of money in a country"],
        ["ATM", "a machine that gives you money"],
        ["a loan", "money you borrow from a bank"],
        ["owe", "have to pay money back"],
        ["earn", "get money for your work"],
        ["waste", "use money badly"],
        ["can’t afford", "don’t have enough money for it"],
        ["rent", "money you pay every month to live somewhere"],
        ["deposit", "money you get back when you leave"]
      ]
    },

    {
      type: "gapfill", label: "money · one word", sticker: "moneybag",
      title: "Saving up",
      instructions: "Write <b>one</b> word in each gap.",
      items: [
        { text: "I’m saving [[up]] for a new laptop. My old one is really slow.", why: "save up for something." },
        { text: "I work at a café on weekends and [[earn]] about 2,000 hryvnias a month.", why: "earn = get money for work." },
        { text: "I put all the money into my bank [[account]].", why: "a bank account." },
        { text: "Every Sunday I [[check]] my account online.", why: "check = look at the details." },
        { text: "My brother [[lent]] me 500 hryvnias last week.", why: "lend → lent (past)." },
        { text: "So now I [[owe]] him 500 hryvnias.", why: "owe = have to pay back." },
        { text: "I want a new phone too, but I can’t [[afford]] it right now.", why: "can’t afford = don’t have enough money." },
        { text: "My friends always [[waste]] money on snacks and games.", why: "waste money = use it badly." },
        { text: "Do you have any [[cash]]? This café doesn’t take cards.", why: "cash = bills and coins." },
        { text: "The ATM gave me a fifty-dollar [[bill]].", why: "🇺🇸 bill (UK note)." }
      ]
    },

    /* ================= 3 · A / AN + PLURALS ================= */
    { type: "part", n: "03", icon: "label", title: "a, an and plurals", text: "Essential Grammar in Use · Units 65–66" },

    {
      type: "rule", label: "grammar · a / an + plurals", sticker: "label",
      title: "An hour, a uniform, two wallets",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">1</b><p><b>a / an</b> = one thing, or what it is: <i>I have <b>a</b> bank account.</i> · <i>My mom is <b>a</b> doctor.</i> <s>is doctor</s> · Listen to the <b>sound</b>, not the letter: <b>an</b> ATM, <b>an</b> hour (h is silent) · <b>a</b> euro, <b>a</b> university, <b>a</b> uniform (they start with a “you” sound)</p></div>
          <div class="ln g"><b class="dot">2</b><p>plurals: coin<b>s</b>, bus<b>es</b>, wallet<b>s</b>, part<b>ies</b>, knife → kni<b>ves</b> · irregular: man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, person → <b>people</b>, tooth → <b>teeth</b>, foot → <b>feet</b>, mouse → <b>mice</b></p></div>
          <div class="ln g"><b class="dot">3</b><p>always plural: <b>jeans, pants, shorts, pajamas, glasses, scissors</b>: <i>My jeans <b>are</b> new.</i> · <i>a pair of jeans</i> · <b>people</b> and <b>the police</b> + plural verb: <i>The people <b>are</b> nice.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "a / an + plurals · choose", sticker: "label",
      title: "One or many?",
      instructions: "Choose the correct option.",
      items: [
        { q: "I need to find ___ ATM.", options: ["a", "an", "—"], answer: 1 },
        { q: "The movie is two hours long, not ___ hour.", options: ["a", "—", "an"], answer: 2 },
        { q: "My sister studies at ___ university in Lviv.", options: ["a", "an", "—"], answer: 0 },
        { q: "My dad is ___.", options: ["engineer", "an engineer", "a engineer"], answer: 1 },
        { q: "There were three ___ in the store.", options: ["womans", "women", "womens"], answer: 1 },
        { q: "How many ___ live in your city?", options: ["peoples", "persons", "people"], answer: 2 },
        { q: "These jeans ___ really expensive!", options: ["are", "is", "was"], answer: 0 },
        { q: "I brush my ___ twice a day.", options: ["tooths", "teeth", "teeths"], answer: 1 },
        { q: "Where are my ___? I can’t read without them.", options: ["glass", "a glasses", "glasses"], answer: 2 },
        { q: "The police ___ looking for the thief.", options: ["are", "is", "has"], answer: 0 }
      ]
    },

    /* ================= 4 · COUNTABLE / UNCOUNTABLE ================= */
    { type: "part", n: "04", icon: "moneybag", title: "a coin — but money", text: "Essential Grammar in Use · Units 67–68" },

    {
      type: "rule", label: "grammar · countable and uncountable", sticker: "moneybag",
      title: "You can count coins — not money",
      html: `
        <div class="vs">
          <div><b class="t">countable</b>a coin → two coins<br>a bill → some bills<br>a wallet, a bank account, a loan<br><i>How <b>many</b> coins do you have?</i></div>
          <div><b class="t">uncountable</b>money, cash — no a, no -s<br><i>I have <b>some</b> money.</i> <s>a money</s> <s>moneys</s><br>also: <b>advice, bread, furniture, hair, information, music, news, weather, work, water, rice</b><br><i>How <b>much</b> money do you have?</i></div>
        </div>
        <div class="lines">
          <div class="ln g"><b class="dot">+</b><p><b>a … of</b>: a bottle of water · a piece of cake · a piece of advice · a cup of coffee · a bowl of rice · a loaf of bread</p></div>
          <div class="ln g"><b class="dot">!</b><p><b>a</b> cake (the whole cake) ↔ <b>some</b> cake (a piece of it) · <i>The news <b>is</b> good.</i> · <i>Money <b>isn’t</b> everything.</i></p></div>
        </div>`
    },

    {
      type: "sort", label: "a or some?", sticker: "coin",
      title: "Into the wallet",
      instructions: "Can you say <b>a / an</b> with the word, or only <b>some</b>?",
      categories: [
        { name: "a / an", words: ["coin", "bill", "wallet", "bank account", "loan", "receipt", "ATM"] },
        { name: "some (no a)", words: ["money", "cash", "advice", "information", "news", "furniture", "bread"] }
      ]
    },

    /* ================= 5 · A or THE ================= */
    { type: "part", n: "05", icon: "receipt", title: "a or the?", text: "Essential Grammar in Use · Units 69–70" },

    {
      type: "rule", label: "grammar · a / an and the", sticker: "receipt",
      title: "A wallet… The wallet!",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">a</b><p>first time, one of many: <i>I found <b>a</b> wallet on the bus.</i> · <i>Is there <b>an</b> ATM near here?</i></p></div>
          <div class="ln g"><b class="dot">the</b><p>we know which one: <i><b>The</b> wallet was full of money.</i> · <i>Can you close <b>the</b> door?</i> · only one: <b>the</b> sun, <b>the</b> sky, <b>the</b> same, <b>the</b> first, <b>the</b> best · <b>the</b> top / end / middle of … · in <b>the</b> morning / afternoon / evening</p></div>
          <div class="ln g"><b class="dot">—</b><p>no the: watch <b>TV</b> · have <b>breakfast / lunch / dinner</b> · <b>next / last</b> week · at <b>night</b></p></div>
        </div>`
    },

    {
      type: "gapfill", label: "story · a, an, the or some", sticker: "receipt",
      title: "The lost wallet",
      instructions: "Write <b>a</b>, <b>an</b>, <b>the</b> or <b>some</b>.",
      items: [
        { text: "Last Saturday I found [[a]] wallet on the bus.", why: "first time we mention it." },
        { text: "[[The]] wallet was red and very old.", why: "now we know which wallet." },
        { text: "Inside there was [[some]] money — about 800 hryvnias.", why: "money is uncountable → some." },
        { text: "There was also [[a]] bank card and a photo of a dog.", why: "one card." },
        { text: "On [[the]] card I saw a name: Olivia Parker.", why: "the card from the wallet." },
        { text: "I went to [[the]] police station near my house.", why: "we know which one — near my house." },
        { text: "[[An]] officer said, “Thank you! We’ll call her.”", why: "an + vowel sound." },
        { text: "In [[the]] evening, Olivia called me.", why: "in the evening." },
        { text: "She wanted to give me [[some]] cash, but I said no.", why: "cash is uncountable → some." },
        { text: "It was [[the]] best thing I did all week!", why: "the + best." }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I don't have a money.", answers: ["I don't have any money.", "I don't have money.", "I do not have any money."] },
        { wrong: "My aunt is lawyer.", answers: ["My aunt is a lawyer."] },
        { wrong: "We waited for a hour.", answers: ["We waited for an hour."] },
        { wrong: "Can you give me an advice?", answers: ["Can you give me some advice?", "Can you give me a piece of advice?", "Can you give me advice?"] },
        { wrong: "My new jeans is too long.", answers: ["My new jeans are too long."] },
        { wrong: "There are three childs in the park.", answers: ["There are three children in the park."] },
        { wrong: "I borrowed my friend 100 hryvnias.", answers: ["I lent my friend 100 hryvnias.", "I borrowed 100 hryvnias from my friend."] },
        { wrong: "The news are really good today.", answers: ["The news is really good today."] }
      ]
    },

    /* ================= 6 · TALK ================= */
    { type: "part", n: "06", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me the same question." },

    {
      type: "wheel", label: "speaking · money and me", sticker: "speech",
      title: "Spin the coin",
      start: "Spin the wheel. Answer in 3–4 sentences. Watch a / an / some / the!",
      items: [
        { icon: "🐷", short: "saving", q: "Are you <b>saving up</b> for something? What is it, and how much does it cost?" },
        { icon: "💸", short: "wasting", q: "What do people your age <b>waste</b> money on?" },
        { icon: "💳", short: "cash or card", q: "Do you prefer <b>cash</b> or a <b>card</b>? Why?" },
        { icon: "🤝", short: "lending", q: "Do you <b>lend</b> money to friends? Have you ever <b>borrowed</b> money?" },
        { icon: "💼", short: "earning", q: "Have you ever <b>earned</b> money? How can teenagers earn money?" },
        { icon: "🎁", short: "a gift", q: "What’s <b>the best</b> thing you’ve ever bought? Was it <b>good value</b>?" },
        { icon: "🏠", short: "rent", q: "In the future, would you <b>rent</b> an apartment with friends? How much is the rent in your city?" },
        { icon: "🌍", short: "currency", q: "What <b>currency</b> do they use in Poland, the US and Japan? Which coins and bills do you know?" }
      ]
    },

    /* ================= 7 · SPEED ================= */
    { type: "part", n: "07", icon: "stopwatch", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "a or an?", prompt: "___ hour", answers: ["an", "an hour"] },
        { cue: "a or an?", prompt: "___ university", answers: ["a", "a university"] },
        { cue: "a or an?", prompt: "___ ATM", answers: ["an", "an atm"] },
        { cue: "plural", prompt: "child →", answers: ["children"] },
        { cue: "plural", prompt: "person →", answers: ["people"] },
        { cue: "plural", prompt: "wallet →", answers: ["wallets"] },
        { cue: "a or some?", prompt: "___ money", answers: ["some", "some money"] },
        { cue: "a or some?", prompt: "___ coin", answers: ["a", "a coin"] },
        { cue: "🇺🇸", prompt: "note → a twenty-dollar ___", answers: ["bill", "a twenty-dollar bill"] },
        { cue: "🇺🇸", prompt: "cashpoint →", answers: ["atm", "an atm"] },
        { cue: "money word", prompt: "I can’t a___ it.", answers: ["afford", "i can't afford it"] },
        { cue: "past of lend", prompt: "She ___ me $5.", answers: ["lent", "she lent me $5"] }
      ]
    },

    /* ================= 8 · WRITING ================= */
    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "Money and me." },

    {
      type: "write", label: "writing · money and me", sticker: "pencil",
      title: "Money and me",
      instructions: "Write <b>6–8 sentences</b>: How do you get money? What do you spend it on? What are you saving up for? Do you ever waste money? Use <b>a / an</b>, <b>some</b> and <b>the</b>.",
      words: ["earn", "save up", "spend", "waste", "afford", "cash", "card", "bank account", "borrow", "lend", "owe", "pocket money", "good value"],
      checks: [
        { label: "a / an — 2 times", pattern: "\\b(a|an)\\s+[a-z]", min: 2 },
        { label: "some — once", pattern: "\\bsome\\b" },
        { label: "no “a money / moneys / an advice”", pattern: "^(?![\\s\\S]*\\b(a money|an? cash|moneys|an advice|advices|informations)\\b)[\\s\\S]+$" },
        { label: "4+ money words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "I get some pocket money from my parents every week. I don’t earn money yet, but in summer I want to get a job at a café. I usually spend my money on coffee and books. Sometimes I waste money on snacks. Now I’m saving up for a new phone, because I can’t afford it right now. I keep the money in a bank account and check it every Sunday."
    },

    /* ================= 9 · SELF-CHECK ================= */
    { type: "part", n: "09", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
