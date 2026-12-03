const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "final-egiu65-73-87-90-evu19-23",
  kicker: "final test · money · articles · comparatives · NMT Tasks 3, 5, 6",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · articles, comparatives, money and shopping",
  subtitle: "Three topics in one test: small change, out and about, price check. Words, grammar and three NMT tasks with a timer.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "coin"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Do you remember?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A very big bookstore with several floors" src="${IMG("bookshop.jpg")}"><figcaption><b>A</b><small>Photo: Wilfredor · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A small movie theater on a street" src="${IMG("movies.jpg")}"><figcaption><b>B</b><small>Photo: Trougnouf (Benoit Brummer) · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Are books <b>cheaper</b> online or in a bookstore? What’s <b>the best</b> book you’ve ever bought?</li>
          <li>B: How often do you <b>go to the movies</b>? Is it <b>good value</b> or <b>a rip-off</b>?</li>
          <li>Are you <b>saving up</b> for something right now? Have you ever <b>borrowed</b> money from a friend?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "coin", title: "Words", text: "Money · shopping" },

    {
      type: "match", label: "vocabulary · match", sticker: "coin",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["save up", "keep money for something you want later"],
        ["borrow", "take money and give it back later"],
        ["owe", "have to pay someone back"],
        ["can’t afford", "don’t have enough money for it"],
        ["good value", "worth the money"],
        ["a refund", "money you get back from a store"],
        ["a bargain", "something cheap and good"],
        ["the checkout", "the place where you pay"]
      ]
    },

    { type: "part", n: "03", icon: "clipboard", title: "Exam practice", text: "NMT Tasks 3, 5, 6 — timer on." },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "Around the mall",
      instructions: `<span class="timer-note">⏱ 7 minutes</span><br>Read the texts. Match choices (A–H) to (1–6). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>You can get your money back.</div>
          <div><b>B</b>You can pay less if you buy two.</div>
          <div><b>C</b>You can’t pay with cash here.</div>
          <div><b>D</b>Students pay less here.</div>
          <div><b>E</b>Something has stopped working.</div>
          <div><b>F</b>A store is looking for workers.</div>
          <div><b>G</b>The store is closing forever.</div>
          <div><b>H</b>You need to show a ticket.</div>
        </div>`,
      items: [
        { q: N("SHOES & MORE", "Not happy with your shoes? Bring them back within 30 days with the receipt — no questions asked."), options: L8, answer: 0 },
        { q: N("JUICE BAR", "Buy one smoothie, get the second one half price!"), options: L8, answer: 1 },
        { q: N("SELF-CHECKOUT", "Card payments only. Sorry for any inconvenience."), options: L8, answer: 2 },
        { q: N("CITY CINEMA", "Tuesdays: $5 tickets for anyone with a student ID."), options: L8, answer: 3 },
        { q: N("ATM", "Out of order. The nearest ATM is next to the food court."), options: L8, answer: 4 },
        { q: N("BOOK NOOK", "We need friendly weekend helpers aged 16+. Ask at the front desk."), options: L8, answer: 5 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 · words in a text", sticker: "clipboard",
      title: "Saving up",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last year I really wanted new headphones, but I couldn’t ___ them.", options: ["afford", "pay", "spend", "cost"], answer: 0 },
        { q: "I didn’t want to ___ money from my parents.", options: ["lend", "borrow", "owe", "earn"], answer: 1 },
        { q: "So I started to ___ up — a little every week.", options: ["put", "keep", "save", "take"], answer: 2 },
        { q: "I ___ some money by walking my neighbor’s dog.", options: ["won", "earned", "gained", "made up"], answer: 1 },
        { q: "After four months, I found the headphones on sale — a real ___!", options: ["bargain", "rip-off", "receipt", "refund"], answer: 0 },
        { q: "They were much better ___ than the cheap ones I had before.", options: ["price", "cost", "value", "money"], answer: 2 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "Mall or market?",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "On Saturdays my mom and I usually go to ___ farmers’ market near our house.", options: ["a", "the", "an", "–"], answer: 1 },
        { q: "Fruit there is ___ than in the supermarket.", options: ["fresh", "more fresh", "fresher", "freshest"], answer: 2 },
        { q: "It isn’t as cheap ___ the supermarket, but it tastes better.", options: ["than", "like", "as", "that"], answer: 2 },
        { q: "Then we often go to ___ movies.", options: ["the", "a", "–", "an"], answer: 0 },
        { q: "City Cinema is ___ movie theater in town.", options: ["older", "the oldest", "the most old", "oldest"], answer: 1 },
        { q: "We always buy ___ popcorn and two drinks.", options: ["a", "some", "many", "an"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "brain", title: "Grammar", text: "Articles · plurals · comparisons" },

    {
      type: "mcq", label: "grammar · mixed", sticker: "brain",
      title: "Choose the right form",
      instructions: "Choose the correct option.",
      items: [
        { q: "I need ___ new phone. Mine is broken.", options: ["a", "an", "some"], answer: 0 },
        { q: "How much ___ do you have?", options: ["moneys", "a money", "money"], answer: 2 },
        { q: "The ___ are playing in the yard.", options: ["childs", "children", "childrens"], answer: 1 },
        { q: "My dad is at ___ work, and my mom is in ___ bed with a cold.", options: ["– … –", "the … the", "a … a"], answer: 0 },
        { q: "We’re flying to ___ Netherlands in May.", options: ["–", "a", "the"], answer: 2 },
        { q: "This jacket is ___ more expensive than that one — $40 more!", options: ["much", "a bit", "very"], answer: 0 },
        { q: "It’s ___ store in the mall.", options: ["the busiest", "busier", "the most busy"], answer: 0 },
        { q: "My bag is the same ___ yours.", options: ["like", "as", "than"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Can you borrow me 50 hryvnias? I'll pay you back tomorrow.", answers: ["Can you lend me 50 hryvnias? I'll pay you back tomorrow.", "Can you lend me 50 hryvnias? I will pay you back tomorrow."] },
        { wrong: "I can't afford buying it.", answers: ["I can't afford to buy it.", "I can't afford it."] },
        { wrong: "This store is more cheaper than that one.", answers: ["This store is cheaper than that one."] },
        { wrong: "She isn't as tall than her brother.", answers: ["She isn't as tall as her brother.", "She is not as tall as her brother."] },
        { wrong: "I spent all my moneys on clothes.", answers: ["I spent all my money on clothes."] },
        { wrong: "We went to the Paris last summer.", answers: ["We went to Paris last summer."] },
        { wrong: "He is an university student.", answers: ["He is a university student.", "He's a university student."] },
        { wrong: "It's the most good pizza in town.", answers: ["It's the best pizza in town.", "It is the best pizza in town."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "Is it worth it?" },

    {
      type: "write", label: "writing · is it worth it?", sticker: "pencil",
      title: "Is it worth it?",
      instructions: "Write <b>80–110 words</b>. Compare two things you want to buy (two phones, two pairs of sneakers…). Which is better value? How are you going to get the money — save up, earn, borrow?",
      words: ["cheaper", "more expensive", "better", "not as … as", "the best", "good value", "a bargain", "a rip-off", "save up", "earn", "borrow", "afford", "on sale", "refund"],
      checks: [
        { label: "comparative + than", pattern: "\\b(\\w+er|more \\w+|better|worse|less \\w+)\\s+than\\b" },
        { label: "a superlative (the …est / the most / the best)", pattern: "\\bthe\\s+(\\w+est|most\\s+\\w+|best|worst)\\b" },
        { label: "no “more cheaper / moneys / the Paris”", pattern: "^(?![\\s\\S]*\\b(more\\s+\\w+er|moneys|more\\s+better)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "I want new sneakers, and I can’t decide between two pairs. The white ones are $60 and the black ones are $95. The black ones are much more comfortable, but they’re also more expensive. The white ones aren’t as nice as the black ones, but they’re a bargain right now because they’re on sale. I think the black ones are better value because they will last longer. I can’t afford them yet, so I’m going to save up. I also earn a little money by helping my aunt in her shop."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
