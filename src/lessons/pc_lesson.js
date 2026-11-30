const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "price-check-egiu87-90-evu23",
  kicker: "cheaper · better · not as … as · the best",
  titleHTML: 'Price <em>check</em>',
  title: "Price check",
  subtitle: "Mall or market? Cheaper, better, the best deal ever. Compare everything — and learn to shop like a pro.",
  stickers: ["cart", "receipt"],
  confetti: ["cart", "receipt", "label", "coin", "sparkles"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "store", title: "Warm-up", text: "Three places to shop. Which one is more “you”?" },

    {
      type: "rule", label: "warm-up · look and compare", sticker: "store",
      title: "Small shop, big store",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A small butcher shop with a bike outside" src="${IMG("butcher.jpg")}"><figcaption><b>A</b><small>Photo: Wilfredor · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Wooden bookshelves in a bright bookstore" src="${IMG("bookstore.jpg")}"><figcaption><b>B</b><small>Photo: PantheraLeo1359531 · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Shelves of medicine boxes in a pharmacy" src="${IMG("chemist.jpg")}"><figcaption><b>C</b><small>Photo: Wilfredor · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Which place looks <b>cozier</b>? Which one looks <b>more modern</b>?</li>
          <li>Where do you think things are <b>cheaper</b> — in a small local shop or in a big store?</li>
          <li>What is <b>the best</b> place to shop in your city? Why?</li>
          <li>Do you prefer shopping online or in real stores? Which is <b>easier</b>?</li>
        </ol>`
    },

    /* ================= 2 · COMPARATIVES ================= */
    { type: "part", n: "02", icon: "label", title: "Cheaper or more expensive?", text: "Essential Grammar in Use · Units 87–88" },

    {
      type: "rule", label: "grammar · comparatives", sticker: "label",
      title: "-er or more?",
      html: `
        <div class="tags">
          <span class="tag green"><small>sneakers A</small>$45</span>
          <span class="tag"><small>sneakers B</small>$48</span>
          <span class="tag sale"><small>sneakers C</small>$120</span>
        </div>
        <div class="ff">
          <div><b class="t">short words → -er</b>cheap → <b>cheaper</b> · old → <b>older</b> · nice → <b>nicer</b><br>big → <b>bigger</b> · hot → <b>hotter</b> (double letter)<br>easy → <b>easier</b> · busy → <b>busier</b> (y → i)</div>
          <div><b class="t">long words → more</b>expensive → <b>more expensive</b> · comfortable → <b>more comfortable</b> · convenient → <b>more convenient</b> · modern → <b>more modern</b></div>
          <div><b class="t">irregular</b>good → <b>better</b> · bad → <b>worse</b> · far → <b>further / farther</b></div>
          <div><b class="t">+ than</b><i>Sneakers A are <b>cheaper than</b> sneakers C.</i> · <i>I’m <b>taller than</b> her / than she is.</i> · <b>a bit</b> cheaper ($45 vs $48) · <b>much</b> more expensive ($45 vs $120) · <b>more than</b> $100 · <b>less than</b> $50</div>
        </div>`
    },

    {
      type: "gapfill", label: "comparatives · write it", sticker: "label",
      title: "Price tags",
      instructions: "Write the comparative form of the word in brackets.",
      items: [
        { text: "Shopping online is [[easier]] than going to the mall." + H("easy"), why: "easy → easier (y → i)." },
        { text: "The new mall is much [[bigger]] than the old one." + H("big"), why: "big → bigger (double g)." },
        { text: "Fruit at the farmers’ market is [[fresher]] than at the supermarket." + H("fresh"), why: "short word → -er." },
        { text: "This jacket is [[more expensive]] than I expected." + H("expensive"), why: "long word → more." },
        { text: "My sister’s taste in clothes is [[better]] than mine." + H("good"), why: "good → better." },
        { text: "The line at the checkout is [[longer]] than usual today." + H("long"), why: "long → longer." },
        { text: "These sneakers are [[more comfortable]] than my old ones." + H("comfortable"), why: "long word → more." },
        { text: "The weather was [[worse]] than yesterday, so we stayed inside the mall." + H("bad"), why: "bad → worse." },
        { text: "Is the market [[further|farther]] from your house than the mall?" + H("far"), why: "far → further / farther." },
        { text: "It’s [[hotter]] inside the store than outside!" + H("hot"), why: "hot → hotter (double t)." }
      ]
    },

    {
      type: "mcq", label: "a bit or much? · choose", sticker: "receipt",
      title: "Compare the prices",
      instructions: "Look at the numbers and choose the best option.",
      items: [
        { q: "Jeans A: $40. Jeans B: $42. → Jeans A are ___ than jeans B.", options: ["a bit cheaper", "much cheaper", "much more expensive"], answer: 0 },
        { q: "Phone A: $300. Phone B: $900. → Phone B is ___ than phone A.", options: ["a bit more expensive", "much more expensive", "much cheaper"], answer: 1 },
        { q: "Checkout 1: 2 people. Checkout 5: 20 people. → The line at checkout 5 is ___.", options: ["a bit shorter", "much longer", "a bit longer"], answer: 1 },
        { q: "Yesterday I felt terrible. Today I feel OK. → I feel ___ today.", options: ["much better", "much worse", "a bit worse"], answer: 0 },
        { q: "“Were your boots $100?” — “No, ___ that. They were $120.”", options: ["less than", "more than", "as much as"], answer: 1 },
        { q: "The movie was short — ___ an hour and a half.", options: ["more than", "less than", "the same as"], answer: 1 },
        { q: "Ryan was born in May, his cousin in June of the same year. → Ryan is ___ his cousin.", options: ["a bit older than", "much older than", "older as"], answer: 0 },
        { q: "You go shopping ___ me — every weekend!", options: ["much more than", "much more as", "much than"], answer: 0 },
        { q: "My bag is heavy, but yours is ___!", options: ["more heavier", "much heavier", "much more heavy"], answer: 1 },
        { q: "It’s ___ to buy a ticket online than at the station.", options: ["easier", "more easy", "the easiest"], answer: 0 }
      ]
    },

    /* ================= 3 · NOT AS … AS ================= */
    { type: "part", n: "03", icon: "scale", title: "Not as … as", text: "Essential Grammar in Use · Unit 89" },

    {
      type: "rule", label: "grammar · not as … as / the same as", sticker: "scale",
      title: "Two ways to say it",
      html: `
        <div class="vs">
          <div><b class="t">than</b><i>The mall is <b>bigger than</b> the market.</i><br><i>You go out <b>more than</b> me.</i></div>
          <div><b class="t">not as … as</b><i>The market <b>isn’t as big as</b> the mall.</i><br><i>I <b>don’t</b> go out <b>as much as</b> you.</i></div>
        </div>
        <div class="lines">
          <div class="ln"><b class="dot">!</b><p>after <b>as</b> we never use than: <i>not as big <s>than</s> → not as big <b>as</b></i></p></div>
          <div class="ln"><b class="dot">=</b><p><b>the same as</b>: <i>My phone is <b>the same as</b> yours.</i> · <i>I paid <b>the same price as</b> you.</i> (not <s>the same like</s>)</p></div>
          <div class="ln"><b class="dot">#</b><p><b>not as much / many … as</b>: <i>I don’t have <b>as much</b> money <b>as</b> you.</i> · <i>This store doesn’t have <b>as many</b> customers <b>as</b> that one.</i></p></div>
        </div>`
    },

    {
      type: "correct", label: "say it another way", sticker: "scale",
      title: "Same meaning, new words",
      instructions: "Write a sentence with the same meaning. Start with the words after the arrow.",
      items: [
        { wrong: "The mall is bigger than the market. → The market isn't…", answers: ["The market isn't as big as the mall.", "The market is not as big as the mall."] },
        { wrong: "Online shopping is more convenient than going to stores. → Going to stores isn't…", answers: ["Going to stores isn't as convenient as online shopping.", "Going to stores is not as convenient as online shopping."] },
        { wrong: "You shop more than me. → I don't…", answers: ["I don't shop as much as you.", "I don't shop as much as you do.", "I do not shop as much as you."] },
        { wrong: "Megan got to the mall earlier than us. → We didn't…", answers: ["We didn't get to the mall as early as Megan.", "We didn't get to the mall as early as Megan did.", "We did not get to the mall as early as Megan."] },
        { wrong: "This store has more customers than that one. → That store doesn't…", answers: ["That store doesn't have as many customers as this one.", "That store does not have as many customers as this one."] },
        { wrong: "My bag cost $50. Your bag cost $50 too. → My bag cost…", answers: ["My bag cost the same as your bag.", "My bag cost the same as yours.", "My bag cost the same as your bag did."] }
      ]
    },

    /* ================= 4 · SUPERLATIVES ================= */
    { type: "part", n: "04", icon: "trophy", title: "The best deal ever", text: "Essential Grammar in Use · Unit 90" },

    {
      type: "rule", label: "grammar · superlatives", sticker: "trophy",
      title: "Number one",
      html: `
        <div class="receipt">
          <div class="r"><span>STORE AWARDS 2026</span><span>★</span></div><hr>
          <div class="r"><span>the cheapest</span><span>Dollar Shop</span></div>
          <div class="r"><span>the busiest</span><span>Central Mall</span></div>
          <div class="r"><span>the most expensive</span><span>Luxe</span></div>
          <div class="r"><span>the best coffee</span><span>Bean Bar</span></div><hr>
          <div class="r"><span>THANK YOU!</span><span>:)</span></div>
        </div>
        <div class="ff">
          <div><b class="t">short → the -est</b>cheap → <b>the cheapest</b> · big → <b>the biggest</b> · busy → <b>the busiest</b></div>
          <div><b class="t">long → the most</b>popular → <b>the most popular</b> · convenient → <b>the most convenient</b></div>
          <div><b class="t">irregular</b>good → <b>the best</b> · bad → <b>the worst</b> · far → <b>the furthest</b></div>
          <div><b class="t">+ I’ve ever…</b><i>It’s <b>the best</b> pizza <b>I’ve ever had</b>.</i> · <i>the <b>worst</b> movie I’ve ever seen</i> · <b>in</b> the city / <b>in</b> the world (not <s>of the city</s>)</div>
        </div>`
    },

    {
      type: "gapfill", label: "superlatives · write it", sticker: "trophy",
      title: "Store awards",
      instructions: "Write the superlative with <b>the</b>.",
      items: [
        { text: "This is [[the cheapest]] store in town." + H("cheap"), why: "the + -est." },
        { text: "Saturday is [[the busiest]] day at the mall." + H("busy"), why: "busy → the busiest." },
        { text: "That was [[the best]] pizza I’ve ever had!" + H("good"), why: "good → the best." },
        { text: "This mall has [[the widest]] range of shoes in the city." + H("wide"), why: "wide → the widest." },
        { text: "This is [[the most convenient]] supermarket — it’s right next to my house." + H("convenient"), why: "long → the most." },
        { text: "Black Friday is [[the worst]] time to go shopping — there are lines everywhere!" + H("bad"), why: "bad → the worst." },
        { text: "Which is [[the most popular]] store at your mall?" + H("popular"), why: "long → the most." },
        { text: "That’s [[the biggest]] shopping cart I’ve ever seen!" + H("big"), why: "big → the biggest." }
      ]
    },

    /* ================= 5 · SHOPPING WORDS ================= */
    { type: "part", n: "05", icon: "cart", title: "Shopping like a pro", text: "English Vocabulary in Use · Unit 23" },

    {
      type: "rule", label: "vocabulary · shopping", sticker: "cart",
      title: "At the supermarket — and at the market",
      html: `
        <div class="ff">
          <div><b class="t">in a supermarket</b>the <b>entrance</b> · <b>aisles</b> · <b>shelves</b> · <b>items</b> · a <b>basket</b> / a <b>shopping cart</b> · the <b>checkout</b> · the <b>cashier</b> · <b>self-checkout</b> · wait <b>in line</b> · <b>candy</b> (🇬🇧 sweets)</div>
          <div><b class="t">prices</b>a <b>special offer</b> · <b>on sale</b> · <b>buy one, get one free</b> · a <b>bargain</b> (very cheap and good) · a <b>rip-off</b> (much too expensive) · <b>fresh</b> bread</div>
          <div><b class="t">the mall</b>everything is <b>under one roof</b> · it’s <b>convenient</b> · a <b>wide range of</b> stores · <b>take it back</b> · get a <b>refund</b> · <b>exchange</b> it / they <b>replace</b> it</div>
          <div><b class="t">the market</b><b>stalls</b> · a great <b>atmosphere</b> · <b>haggle</b> = try to agree a lower price · a <b>farmers’ market</b></div>
          <div><b class="t">useful verbs</b>it <b>makes</b> me hungry / angry · I’m more <b>likely</b> to buy it · <b>throw</b> food <b>away</b> · go <b>window-shopping</b> · an <b>impulse buy</b></div>
        </div>`
    },

    {
      type: "match", label: "words · match", sticker: "basket",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["checkout", "the place where you pay"],
        ["aisle", "a path between shelves"],
        ["line", "people waiting one after another"],
        ["special offer", "a price lower than usual"],
        ["refund", "money you get back"],
        ["haggle", "try to agree a lower price"],
        ["stall", "a small table or shop at a market"],
        ["rip-off", "much too expensive"]
      ]
    },

    {
      type: "dragwords", label: "reading · secrets of the supermarket", sticker: "receipt",
      title: "A cashier’s secrets",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["refund", "stall"],
      items: [
        "I worked as a cashier for two years, and I learned a few secrets. Ever wondered why milk is always at the back of the store? So you walk past hundreds of [[items]] to get it!",
        "The bakery is near the [[entrance]] because fresh bread smells amazing — and hungry shoppers spend more.",
        "Shopping [[carts]] are getting bigger and bigger, so a few things look like nothing.",
        "Expensive brands are on the middle [[shelves]], right at eye level.",
        "Candy is next to the [[checkout]], at kids’ eye level. Parents who are waiting in [[line]] often give in.",
        "“Buy one, get one free” is a special [[offer]] that makes us buy things we don’t need.",
        "Slow music makes us walk more slowly and stay [[longer]] in the store.",
        "And stores move products to new [[aisles]] every few months, so we have to look around.",
        "My advice? Make a list, don’t shop when you’re hungry — and you’ll be less [[likely]] to buy junk."
      ]
    },

    /* ================= 6 · NMT ================= */
    { type: "part", n: "06", icon: "clipboard", title: "Exam practice", text: "Comparatives in a text — like Task 6 of the NMT." },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "clipboard",
      title: "Mall or market?",
      instructions: "Read Tyler’s blog post and choose the correct option for each gap (A–D).",
      items: [
        { q: "There are two places to shop near my house: a big mall and a small farmers’ market. The mall is much ___ than the market.", options: ["big", "bigger", "biggest", "more big"], answer: 1 },
        { q: "It has ___ range of stores in the city.", options: ["a wide", "a wider", "the widest", "most wide"], answer: 2 },
        { q: "Everything is under one roof, so it’s ___ convenient when the weather is bad.", options: ["more", "most", "the most", "much"], answer: 0 },
        { q: "But the market has a nicer atmosphere. It isn’t as crowded ___ the mall.", options: ["than", "like", "that", "as"], answer: 3 },
        { q: "The vegetables there are ___ than in the supermarket…", options: ["fresher", "freshest", "more fresh", "the fresher"], answer: 0 },
        { q: "…and they are often a bit ___ too.", options: ["cheap", "cheapest", "cheaper", "more cheap"], answer: 2 },
        { q: "Last Saturday I bought ___ tomatoes I’ve ever eaten!", options: ["the best", "better", "the better", "best"], answer: 0 },
        { q: "My mom thinks haggling is ___ part of the day.", options: ["the funner", "funniest", "the most fun", "more fun"], answer: 2 },
        { q: "She always pays less ___ the price on the sign.", options: ["as", "than", "that", "then"], answer: 1 },
        { q: "Online shopping is easy, but for me it’s not the same ___ a real market.", options: ["as", "than", "like", "with"], answer: 0 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "This store is more cheaper than that one.", answers: ["This store is cheaper than that one."] },
        { wrong: "The mall is bigger as the market.", answers: ["The mall is bigger than the market."] },
        { wrong: "It's the most big store in the city.", answers: ["It's the biggest store in the city.", "It is the biggest store in the city."] },
        { wrong: "My phone is gooder than yours.", answers: ["My phone is better than yours."] },
        { wrong: "This is the worse day of my life!", answers: ["This is the worst day of my life!"] },
        { wrong: "She isn't as tall than her sister.", answers: ["She isn't as tall as her sister.", "She is not as tall as her sister."] },
        { wrong: "Today is more hot than yesterday.", answers: ["Today is hotter than yesterday."] },
        { wrong: "My bag is the same like yours.", answers: ["My bag is the same as yours."] }
      ]
    },

    /* ================= 7 · TALK ================= */
    { type: "part", n: "07", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · compare it", sticker: "speech",
      title: "Spin the cart",
      start: "Spin the wheel. Answer in 3–4 sentences. Use -er / more / not as … as / the best.",
      items: [
        { icon: "🏬", short: "mall or market", q: "Mall or market — which is <b>better</b> for you? Why?" },
        { icon: "💻", short: "online", q: "Is shopping online <b>easier</b> or <b>more fun</b> than going to stores?" },
        { icon: "🛒", short: "supermarket", q: "What is <b>the most convenient</b> supermarket for your family? Why?" },
        { icon: "💸", short: "bargain", q: "What is <b>the best</b> bargain you’ve ever found?" },
        { icon: "🤦‍♀️", short: "rip-off", q: "What is <b>the worst</b> rip-off you’ve ever bought?" },
        { icon: "🍫", short: "impulse buy", q: "Do you often buy candy at the checkout? Are you more <b>likely</b> to buy things when you’re hungry?" },
        { icon: "🔁", short: "refund", q: "Have you ever taken something back to a store? Did you get a refund?" },
        { icon: "👟", short: "then and now", q: "Are clothes <b>more expensive</b> now than three years ago? What’s <b>cheaper</b>?" }
      ]
    },

    /* ================= 8 · SPEED ================= */
    { type: "part", n: "08", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick forms, twice each",
      instructions: "Write the form and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "-er", prompt: "cheap →", answers: ["cheaper"] },
        { cue: "-er", prompt: "big →", answers: ["bigger"] },
        { cue: "-er", prompt: "easy →", answers: ["easier"] },
        { cue: "-er", prompt: "good →", answers: ["better"] },
        { cue: "-er", prompt: "bad →", answers: ["worse"] },
        { cue: "-er", prompt: "expensive →", answers: ["more expensive"] },
        { cue: "the -est", prompt: "cheap →", answers: ["the cheapest"] },
        { cue: "the -est", prompt: "busy →", answers: ["the busiest"] },
        { cue: "the -est", prompt: "good →", answers: ["the best"] },
        { cue: "the -est", prompt: "bad →", answers: ["the worst"] },
        { cue: "the -est", prompt: "popular →", answers: ["the most popular"] },
        { cue: "bigger → not as … as", prompt: "The market isn't as ___ as the mall.", answers: ["big"] }
      ]
    },

    /* ================= 9 · WRITING ================= */
    { type: "part", n: "09", icon: "pencil", title: "Writing", text: "Compare two places." },

    {
      type: "write", label: "writing · mall or market?", sticker: "pencil",
      title: "My favorite place to shop",
      instructions: "Compare <b>two places</b> where you shop (a mall, a market, a supermarket, a website…). Write <b>8–10 sentences</b>. Which one is better? Why?",
      words: ["cheaper", "more expensive", "better", "worse", "not as", "as … as", "the best", "the most", "convenient", "a wide range of", "atmosphere", "special offer", "bargain", "refund", "in line", "checkout"],
      checks: [
        { label: "comparative + than", pattern: "\\b(\\w+er|more \\w+|better|worse|less \\w+)\\s+than\\b" },
        { label: "not as … as", pattern: "\\bnot\\s+as\\b[\\s\\S]{1,40}?\\bas\\b|n't\\s+as\\b[\\s\\S]{1,40}?\\bas\\b|n’t\\s+as\\b[\\s\\S]{1,40}?\\bas\\b" },
        { label: "a superlative (the …est / the most / the best)", pattern: "\\bthe\\s+(\\w+est|most\\s+\\w+|best|worst)\\b" },
        { label: "no “more cheaper / more better / as … than”", pattern: "^(?![\\s\\S]*\\b(more\\s+\\w+er|most\\s+\\w+est|more\\s+better|more\\s+worse)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 8 sentences", sentences: 8 }
      ],
      sample: "I usually shop in two places: Central Mall and a small farmers’ market near my house. The mall is much bigger than the market, and it has a wide range of stores. It’s also more convenient because everything is under one roof. But the market has a better atmosphere. The vegetables there are fresher and a bit cheaper than in the supermarket. The market isn’t as crowded as the mall on Saturdays. At the mall you often wait in line at the checkout for ages. The best thing about the market is that you can haggle! I think the market is my favorite place to shop."
    },

    /* ================= 10 · SELF-CHECK ================= */
    { type: "part", n: "10", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
