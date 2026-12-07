const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "market-day-review",
  kicker: "money · a / the · -er / the -est · NMT",
  titleHTML: 'Market <em>day</em>',
  title: "Market day",
  subtitle: "Coins, bills, a / the and the best deal ever — one big review game. Roll the die and race to the checkout!",
  stickers: ["shop", "coin"],
  confetti: ["coin", "moneybag", "cart", "star", "sparkles"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "shop", title: "Warm-up", text: "Two photos — talk for one minute each." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "shop",
      title: "Busy city",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A crowded hall of a big train station" src="${IMG("station.jpg")}"><figcaption><b>A</b> · Grand Central Terminal<small>Photo: mattbuck · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A big pizza on a wooden board" src="${IMG("pizza.jpg")}"><figcaption><b>B</b><small>Photo: Rjcastillo · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Where are all these people going — to <b>work</b>, to <b>school</b>, <b>home</b>? How do you get to school, and what time do you <b>get home</b>?</li>
          <li>Is it <b>cheaper</b> to travel by train or by bus in your city? Which is <b>faster</b>?</li>
          <li>B: What’s <b>the best</b> pizza you’ve ever had? Where was it?</li>
          <li>Is pizza <b>cheaper</b> at home or in a restaurant? Which is <b>tastier</b>?</li>
        </ol>`
    },

    /* ================= 2 · ROUND 1 · MONEY ================= */
    { type: "part", n: "02", icon: "coin", title: "Round 1 · Money", text: "Small change — do you remember?" },

    {
      type: "match", label: "money · meanings", sticker: "coin",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["earn", "get money for your work"],
        ["owe", "have to pay money back"],
        ["a loan", "money a bank lends you"],
        ["can’t afford", "don’t have enough money for it"],
        ["waste", "spend money badly"],
        ["rent", "what you pay every month for an apartment"],
        ["currency", "the type of money in a country"],
        ["a bargain", "something good and very cheap"]
      ]
    },

    {
      type: "sort", label: "count it or not?", sticker: "moneybag",
      title: "Count it or not?",
      instructions: "Can you count it? Drag each word to the right box — or tap a word, then tap a box.",
      categories: [
        { name: "count it · a / an, -s", words: ["coin", "bill", "wallet", "bank account", "loan", "ATM"] },
        { name: "can’t count it · no a, no -s", words: ["money", "cash", "advice", "bread", "furniture", "information"] }
      ]
    },

    /* ================= 3 · ROUND 2 · BOARD GAME ================= */
    { type: "part", n: "03", icon: "cart", title: "Round 2 · Race to the checkout", text: "Roll, land, answer — collect $8." },

    {
      type: "race", label: "board game · roll and answer", sticker: "cart",
      title: "Race to the checkout",
      instructions: "Roll the die and move your cart. Answer the question on your square: a right answer = <b>$1</b>. 🎤 squares — talk, and your teacher decides. You need <b>$8</b> to pay at the checkout. Not enough? Back to START!",
      goal: 8, cols: 6, token: "cart",
      kinds: {
        start: { icon: "shop", name: "" },
        end: { icon: "moneybag", name: "pay here" },
        money: { icon: "coin", name: "money", legend: "money words" },
        art: { icon: "map", name: "a / the", legend: "a, an, the or —" },
        comp: { icon: "scale", name: "compare", legend: "-er / the -est" },
        talk: { icon: "mic", name: "talk", legend: "talk (teacher decides)" },
        bonus: { icon: "gift", name: "offer", legend: "special offer: move on" },
        trap: { icon: "zap", name: "rip-off", legend: "rip-off: go back" }
      },
      cells: [
        { k: "start" },
        { k: "money", task: { q: "Money you borrow from a bank: <b>a l____</b>", a: ["loan", "a loan"] } },
        { k: "art", task: { q: "I’m so tired. I’m going to ___ bed.", o: ["the", "a", "— (nothing)"], a: 2 } },
        { k: "comp", task: { q: "cheap → ________ than", a: ["cheaper"] } },
        { k: "talk", task: { say: true, q: "Mall or market? Compare them in <b>3 sentences</b>." } },
        { k: "money", task: { q: "I love those sneakers, but I can’t ___ them.", o: ["afford", "earn", "owe"], a: 0 } },
        { k: "bonus", label: "Special offer", text: "Move 2 squares forward.", move: 2 },
        { k: "art", task: { q: "Let’s go to ___ movies on Saturday!", o: ["the", "— (nothing)", "a"], a: 0 } },
        { k: "comp", task: { q: "good → the ____", a: ["best", "the best"] } },
        { k: "money", task: { q: "You work and you get money: you <b>e___</b> money.", a: ["earn"] } },
        { k: "art", task: { q: "My aunt is ___ engineer.", o: ["a", "an", "the"], a: 1 } },
        { k: "trap", label: "Rip-off", text: "You paid too much! Go back 3 squares.", move: 3 },
        { k: "talk", task: { say: true, q: "What are you <b>saving up for</b>? How much do you need?" } },
        { k: "comp", task: { q: "This store is ________ (convenient) than the market.", a: ["more convenient"] } },
        { k: "money", task: { q: "You pay it every month to live in an apartment: <b>r___</b>", a: ["rent"] } },
        { k: "art", task: { q: "Next summer we’re flying to ___ Netherlands.", o: ["— (nothing)", "the", "a"], a: 1 } },
        { k: "comp", task: { q: "The market isn’t as big ___ the mall.", o: ["than", "as", "like"], a: 1 } },
        { k: "bonus", label: "Buy one, get one free", text: "Move 2 squares forward.", move: 2 },
        { k: "money", task: { q: "I ___ my brother $20. I have to pay him back.", o: ["lend", "owe", "borrow"], a: 1 } },
        { k: "art", task: { q: "one child → two ________", a: ["children"] } },
        { k: "talk", task: { say: true, q: "What’s <b>the best</b> place to shop in your city? Why?" } },
        { k: "comp", task: { q: "It’s the ______ (bad) pizza I’ve ever had!", a: ["worst"] } },
        { k: "money", task: { q: "Can you ___ me $5? I’ll pay you back on Friday.", o: ["borrow", "lend", "owe"], a: 1 } },
        { k: "trap", label: "Rip-off", text: "Too expensive! Go back 3 squares.", move: 3 },
        { k: "art", task: { q: "How much ___ do you have in your wallet?", o: ["money", "moneys", "a money"], a: 0 } },
        { k: "comp", task: { q: "busy → the _______", a: ["busiest", "the busiest"] } },
        { k: "money", task: { q: "Bills and coins together: <b>c___</b>", a: ["cash"] } },
        { k: "talk", task: { say: true, q: "Tell me about a <b>bargain</b> or a <b>rip-off</b> you got." } },
        { k: "art", task: { q: "I love ___ music, but I don’t like ___ music in this café.", o: ["— … the", "the … the", "the … —"], a: 0 } },
        { k: "end" }
      ]
    },

    /* ================= 4 · ROUND 3 · OUT AND ABOUT ================= */
    { type: "part", n: "04", icon: "map", title: "Round 3 · Out and about", text: "the — or nothing?" },

    {
      type: "mcq", label: "a / the · story", sticker: "map",
      title: "A Saturday in New York",
      instructions: "Choose <b>the</b> or <b>—</b> (nothing).",
      items: [
        { q: "On Saturday morning Ella didn’t go to ___ school.", options: ["the", "—"], answer: 1 },
        { q: "She took ___ subway to Central Park.", options: ["the", "—"], answer: 0 },
        { q: "She had breakfast in a little café on ___ Fifth Avenue.", options: ["the", "—"], answer: 1 },
        { q: "Then she visited ___ Metropolitan Museum of Art.", options: ["the", "—"], answer: 0 },
        { q: "Ella loves ___ art, especially old paintings.", options: ["the", "—"], answer: 1 },
        { q: "___ paintings in this museum are amazing.", options: ["The", "—"], answer: 0 },
        { q: "In the afternoon she went to ___ movies with her cousin.", options: ["the", "—"], answer: 0 },
        { q: "She got ___ home at nine and went straight to ___ bed.", options: ["— … —", "the … the", "— … the"], answer: 0 }
      ]
    },

    /* ================= 5 · ROUND 4 · COMPARE ================= */
    { type: "part", n: "05", icon: "scale", title: "Round 4 · Price check", text: "Compare it — two ways." },

    {
      type: "rephrase", label: "say it another way", sticker: "scale",
      title: "Same meaning, new words",
      instructions: "Write the sentence again with the words in the box. The meaning stays the same.",
      items: [
        { prompt: "The mall is bigger than the market.", key: "not as … as", answers: ["The market isn't as big as the mall.", "The market is not as big as the mall.", "The market isn’t as big as the mall."] },
        { prompt: "My phone is cheaper than yours.", key: "not as … as", answers: ["Your phone isn't as cheap as mine.", "Your phone is not as cheap as mine."] },
        { prompt: "I paid $20. You paid $20 too.", key: "the same … as", answers: ["I paid the same price as you.", "You paid the same price as me.", "I paid the same as you.", "You paid the same as me."] },
        { prompt: "I have never had a better pizza than this one.", key: "the best … ever", answers: ["This is the best pizza I've ever had.", "This is the best pizza I have ever had.", "It's the best pizza I've ever had.", "It is the best pizza I have ever had."] }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "pencil",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "This store is more cheaper than that one.", answers: ["This store is cheaper than that one."] },
        { wrong: "I don't have many moneys.", answers: ["I don't have much money.", "I do not have much money."] },
        { wrong: "It's the most good café in the city.", answers: ["It's the best café in the city.", "It is the best café in the city."] },
        { wrong: "My sister is a engineer.", answers: ["My sister is an engineer."] },
        { wrong: "We went to the Paris last summer.", answers: ["We went to Paris last summer."] },
        { wrong: "The market isn't as big than the mall.", answers: ["The market isn't as big as the mall.", "The market is not as big as the mall."] }
      ]
    },

    /* ================= 6 · NMT ================= */
    { type: "part", n: "06", icon: "clipboard", title: "Exam practice", text: "NMT Task 6 · grammar in context" },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "Saving up for a bike",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last spring I decided to save up for ___ new bike.", options: ["a", "an", "the", "—"], answer: 0 },
        { q: "I didn’t have ___ money, so I found a little job.", options: ["many", "much", "a lot", "few"], answer: 1 },
        { q: "I walked my neighbor’s dogs, and she paid me ten dollars ___ hour.", options: ["a", "an", "the", "—"], answer: 1 },
        { q: "After four months I had ___ money than I needed!", options: ["much", "more", "most", "the most"], answer: 1 },
        { q: "The bike in the sports store downtown was the ___ in town.", options: ["cheaper", "cheapest", "most cheap", "more cheap"], answer: 1 },
        { q: "It isn’t as light ___ my best friend’s bike, but I love it.", options: ["than", "like", "as", "that"], answer: 2 }
      ]
    },

    /* ================= 7 · TALK ================= */
    { type: "part", n: "07", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · money and the city", sticker: "speech",
      title: "Spin the price tag",
      start: "Spin the wheel. Answer in 3–4 sentences — then ask me the same question.",
      items: [
        { icon: "💳", short: "cash or card", q: "<b>Cash</b> or <b>card</b> — which do you use more? Why?" },
        { icon: "🐷", short: "saving up", q: "What are you <b>saving up for</b>? How long will it take?" },
        { icon: "🏬", short: "mall or market", q: "Mall or market — which is <b>better</b> for you? Use <b>not as … as</b>." },
        { icon: "🎟️", short: "expensive", q: "What’s <b>the most expensive</b> thing you’ve ever bought?" },
        { icon: "🍕", short: "best café", q: "What’s <b>the best</b> café or pizza place in your city?" },
        { icon: "🎬", short: "the movies", q: "How often do you go to <b>the movies</b>? What did you see last?" },
        { icon: "✈️", short: "dream trip", q: "Which country would you love to visit — <b>the</b> US, Japan, <b>the</b> UK…? Why?" },
        { icon: "🛍️", short: "bargain", q: "Tell me about a <b>bargain</b> you found — or a <b>rip-off</b>!" }
      ]
    },

    /* ================= 8 · SPEED ================= */
    { type: "part", n: "08", icon: "zap", title: "Speed", text: "Twelve quick answers." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "comparative", prompt: "cheap →", answers: ["cheaper"] },
        { cue: "comparative", prompt: "expensive →", answers: ["more expensive"] },
        { cue: "superlative", prompt: "good →", answers: ["the best"] },
        { cue: "comparative", prompt: "bad →", answers: ["worse"] },
        { cue: "superlative", prompt: "big →", answers: ["the biggest"] },
        { cue: "comparative", prompt: "busy →", answers: ["busier"] },
        { cue: "plural", prompt: "one child → two …", answers: ["children"] },
        { cue: "plural", prompt: "one person → two …", answers: ["people"] },
        { cue: "a or some?", prompt: "___ money", answers: ["some money"] },
        { cue: "the or —?", prompt: "go to ___ bed", answers: ["go to bed"] },
        { cue: "the or —?", prompt: "go to ___ movies", answers: ["go to the movies"] },
        { cue: "the or —?", prompt: "___ Black Sea", answers: ["the Black Sea"] }
      ]
    },

    /* ================= 9 · WRITING ================= */
    { type: "part", n: "09", icon: "pencil", title: "Writing", text: "Mall or market?" },

    {
      type: "write", label: "writing · my choice", sticker: "pencil",
      title: "Mall or market — my choice",
      instructions: "Write <b>6–8 sentences</b>: where do you prefer to shop and why? Compare two places.",
      words: ["cheaper", "more convenient", "not as … as", "the best", "a bargain", "a rip-off", "special offer", "haggle", "save up", "can’t afford", "cash", "a wide range of"],
      checks: [
        { label: "comparative + than", pattern: "\\b(\\w+er|more \\w+|better|worse)\\s+than\\b" },
        { label: "not as … as", pattern: "\\b(not|isn't|isn’t|aren't|aren’t|don't|don’t|doesn't|doesn’t)\\s+as\\s+(\\w+\\s+){1,3}as\\b" },
        { label: "a superlative (the …est / the most / the best)", pattern: "\\bthe\\s+(\\w+est|most\\s+\\w+|best|worst)\\b" },
        { label: "no “more cheaper / moneys / the Paris”", pattern: "^(?![\\s\\S]*\\b(more\\s+\\w+er|moneys|the\\s+(Paris|Kyiv|Lviv|Ukraine|Poland|Europe)|as\\s+\\w+\\s+than)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "I prefer the farmers’ market to the mall. The fruit there is fresher and often cheaper than in the supermarket. The market isn’t as convenient as the mall, because it’s far from my home. But it has a great atmosphere, and you can haggle! The mall has a wide range of stores, but some things there are a rip-off. The best bargain I’ve ever found was a sweater for five dollars at the market."
    },

    /* ================= 10 · SELF-CHECK ================= */
    { type: "part", n: "10", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
