const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "how-its-made-egiu21-22-evu24",
  kicker: "passive · food · NMT Task 6",
  titleHTML: 'How it’s <em>made</em>',
  title: "How it’s made",
  subtitle: "Things are made, grown, picked and sold — the passive — plus fruit, vegetables, meat and seafood.",
  stickers: ["cooking", "basket"],
  confetti: ["apple", "bread", "cooking", "star", "sparkles"],

  sections: [

    /* =================== LESSON 1 =================== */
    { type: "part", n: "01", icon: "cooking", title: "Lesson 1 · It’s made from…", text: "Essential Grammar in Use · Unit 21 is done / was done" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "cooking",
      title: "Who did it? Does it matter?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Three potato pancakes on a white plate with a glass of applesauce" src="${IMG("deruny.jpg")}"><figcaption><b>A</b><small>Photo: Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="The bow of the Titanic at the bottom of the ocean" src="${IMG("titanic-bow.jpg")}"><figcaption><b>B</b> · the Titanic, 3,800 m deep<small>Photo: NOAA / IFE / URI · public domain</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What are these? What <b>are</b> they <b>made</b> from? How <b>are</b> they <b>cooked</b>?</li>
          <li>What <b>are</b> they usually <b>eaten</b> with in your family — sour cream or something sweet?</li>
          <li>B: The Titanic <b>was built</b> in Belfast more than 100 years ago. What do you know about it?</li>
          <li>The ship <b>was found</b> in 1985. Do you think it should <b>be left</b> there? Why?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · passive 1", sticker: "cooking",
      title: "The thing is the star",
      html: `
        <div class="vs">
          <div><b class="t">active</b>Somebody <b>cleans</b> the kitchen every day.<br>Somebody <b>cleaned</b> the kitchen yesterday.</div>
          <div><b class="t">passive</b>The kitchen <b>is cleaned</b> every day.<br>The kitchen <b>was cleaned</b> yesterday.</div>
        </div>
        <div class="ff">
          <div><b class="t">present: am / is / are + V3</b><i>Cheese <b>is made</b> from milk.<br>Bananas <b>are grown</b> in hot countries.<br>How often <b>are</b> the windows <b>cleaned</b>?</i></div>
          <div><b class="t">past: was / were + V3</b><i>This bridge <b>was built</b> in 1932.<br>We <b>weren’t invited</b> to the party.<br>When <b>was</b> the radio <b>invented</b>?</i></div>
          <div><b class="t">was / were born</b><i>I <b>was born</b> in Kyiv. Where <b>were</b> you <b>born</b>?</i><br><s>I am born</s> ✗</div>
          <div><b class="t">passive + by …</b>who did it<br><i>The light bulb <b>was invented by</b> Thomas Edison.<br>I <b>was bitten by</b> a dog last summer.</i></div>
        </div>
        <p class="note">V3 = past participle: cleaned, invented — and irregular ones: <b>made, built, taken, eaten, grown, sold, stolen, written, given, found</b>.</p>`
    },

    {
      type: "dragwords", label: "grammar · present or past", sticker: "pencil",
      title: "Is, are, was or were?",
      instructions: "Put the right word in each gap. You can use a word more than once.",
      items: [
        "Paper [[is]] made from wood.",
        "Olives [[are]] grown in Greece and Spain.",
        "This house [[was]] built in 1910.",
        "The first pizzas [[were]] made in Naples.",
        "How often [[are]] these rooms cleaned?",
        "My bike [[was]] stolen last week.",
        "Where [[were]] your parents born?",
        "English [[is]] spoken all over the world."
      ]
    },

    {
      type: "rephrase", label: "build the sentence", sticker: "pencil",
      title: "Make passive sentences",
      instructions: "Write a passive sentence from the words. 1–4 are <b>present</b>, 5–8 are <b>past</b>.",
      items: [
        { prompt: "(butter / make / from milk)", answers: ["Butter is made from milk."] },
        { prompt: "(these apples / grow / in Ukraine?)", answers: ["Are these apples grown in Ukraine?"] },
        { prompt: "(the floors / clean / every morning)", answers: ["The floors are cleaned every morning."] },
        { prompt: "(this word / not / use / very often)", answers: ["This word isn't used very often.", "This word is not used very often."] },
        { prompt: "(the cake / eat / in ten minutes)", answers: ["The cake was eaten in ten minutes."] },
        { prompt: "(two people / injure / in the accident)", answers: ["Two people were injured in the accident."] },
        { prompt: "(when / the Eiffel Tower / build?)", answers: ["When was the Eiffel Tower built?"] },
        { prompt: "(we / not / invite / to the wedding)", answers: ["We weren't invited to the wedding.", "We were not invited to the wedding."] }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I am born in Lviv.", answers: ["I was born in Lviv."] },
        { wrong: "Soccer plays in almost every country.", answers: ["Soccer is played in almost every country."] },
        { wrong: "When was invented the telephone?", answers: ["When was the telephone invented?"] },
        { wrong: "Rice is grow in China and India.", answers: ["Rice is grown in China and India."] },
        { wrong: "Somebody took my bag, but nothing stolen.", answers: ["Somebody took my bag, but nothing was stolen."] },
        { wrong: "This song was written from my favorite singer.", answers: ["This song was written by my favorite singer."] }
      ]
    },

    { type: "part", n: "02", icon: "tools", title: "Factory line", text: "From the farm to the store — say every step in the passive." },

    {
      type: "factory", label: "mini-game · factory line", sticker: "tools",
      title: "From farm to store",
      instructions: "Three production lines. <b>1</b> Tap the steps in the right order. <b>2</b> Stamp each box with the right passive. <b>3</b> Say the whole process out loud. One try for the order and for each stamp.",
      products: [
        {
          name: "Chocolate", icon: "🍫", title: "How is chocolate made?",
          say: "First, the cocoa beans are picked. Then they are dried in the sun. After that, they are roasted. Finally, they are mixed with sugar and milk.",
          steps: [
            { icon: "🌳", active: "pick the cocoa beans", passive: "are picked", frame: "The cocoa beans ___.", options: ["are picked", "is picked", "picked"], key: "are picked" },
            { icon: "☀️", active: "dry them in the sun", passive: "are dried", frame: "They ___ in the sun.", options: ["are dried", "are dry", "were drying"], key: "are dried" },
            { icon: "🔥", active: "roast them", passive: "are roasted", frame: "They ___.", options: ["are roasted", "roast", "is roasted"], key: "are roasted" },
            { icon: "🥛", active: "mix them with sugar and milk", passive: "are mixed", frame: "They ___ with sugar and milk.", options: ["are mixed", "are mix", "mixed"], key: "are mixed" }
          ]
        },
        {
          name: "French fries", icon: "🍟", title: "How are French fries made?",
          say: "First, the potatoes are grown on a farm. Then they are washed and peeled. After that, they are cut into long pieces. Finally, they are fried in hot oil.",
          steps: [
            { icon: "🚜", active: "grow the potatoes on a farm", passive: "are grown", frame: "The potatoes ___ on a farm.", options: ["are grown", "are growed", "grow"], key: "are grown" },
            { icon: "🚿", active: "wash and peel them", passive: "are washed and peeled", frame: "They ___ and peeled.", options: ["are washed", "is washed", "wash"], key: "are washed" },
            { icon: "🔪", active: "cut them into long pieces", passive: "are cut", frame: "They ___ into long pieces.", options: ["are cut", "are cutted", "cut"], key: "are cut" },
            { icon: "🍳", active: "fry them in hot oil", passive: "are fried", frame: "They ___ in hot oil.", options: ["are fried", "are frying", "is fried"], key: "are fried" }
          ]
        },
        {
          name: "Olive oil", icon: "🫒", title: "How is olive oil made?",
          say: "First, the olives are picked from the trees. Then they are washed. After that, they are crushed. Finally, the oil is put into bottles and sold.",
          steps: [
            { icon: "🌿", active: "pick the olives from the trees", passive: "are picked", frame: "The olives ___ from the trees.", options: ["are picked", "is picked", "were pick"], key: "are picked" },
            { icon: "💧", active: "wash them", passive: "are washed", frame: "They ___.", options: ["are washed", "washed", "are wash"], key: "are washed" },
            { icon: "⚙️", active: "crush them", passive: "are crushed", frame: "They ___ into a paste.", options: ["are crushed", "crushes", "is crushed"], key: "are crushed" },
            { icon: "🍾", active: "put the oil into bottles", passive: "is put", frame: "The oil ___ into bottles and sold.", options: ["is put", "are put", "is putted"], key: "is put" }
          ]
        }
      ]
    },

    { type: "part", n: "03", icon: "speech", title: "Talk & drill", text: "Lesson 1 ends here." },

    {
      type: "wheel", label: "speaking · passive", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "👶", short: "born", q: "Where and when <b>were</b> you <b>born</b>? Where <b>were</b> your parents <b>born</b>?" },
        { icon: "🏠", short: "home", q: "When <b>was</b> your building <b>built</b>? Is it old or new?" },
        { icon: "🧽", short: "chores", q: "How often <b>is</b> your room <b>cleaned</b>? And by who?" },
        { icon: "🎁", short: "gift", q: "What’s the best present you <b>were given</b>? Who was it <b>given</b> by?" },
        { icon: "🥟", short: "dish", q: "What is your favorite dish <b>made</b> from? How <b>is</b> it <b>cooked</b>?" },
        { icon: "📱", short: "stolen", q: "<b>Was</b> anything ever <b>stolen</b> from you or your friend? What happened?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Make the passive sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "present", prompt: "cheese / make / from milk", answers: ["Cheese is made from milk."] },
        { cue: "present", prompt: "bananas / grow / in hot countries", answers: ["Bananas are grown in hot countries."] },
        { cue: "past", prompt: "this house / build / in 1950", answers: ["This house was built in 1950."] },
        { cue: "past", prompt: "I / born / in Kyiv", answers: ["I was born in Kyiv."] },
        { cue: "past ?", prompt: "where / you / born", answers: ["Where were you born?"] },
        { cue: "past −", prompt: "we / not / invite", answers: ["We weren't invited.", "We were not invited."] },
        { cue: "present ?", prompt: "how often / the windows / clean", answers: ["How often are the windows cleaned?"] },
        { cue: "past + by", prompt: "this book / write / by my aunt", answers: ["This book was written by my aunt."] },
        { cue: "present −", prompt: "this room / not / use", answers: ["This room isn't used.", "This room is not used."] },
        { cue: "past", prompt: "my phone / steal / yesterday", answers: ["My phone was stolen yesterday."] },
        { cue: "present", prompt: "English / speak / here", answers: ["English is spoken here."] },
        { cue: "past ?", prompt: "when / the radio / invent", answers: ["When was the radio invented?"] }
      ]
    },

    /* =================== LESSON 2 =================== */
    { type: "part", n: "04", icon: "cake", title: "Lesson 2 · It’s being done", text: "Essential Grammar in Use · Unit 22 is being done / has been done" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "cake",
      title: "What has happened here?",
      html: `
        <div class="photos one">
          <figure class="photo"><img loading="lazy" alt="Half of a cream cake with sugar flowers; the other half of the plate is empty" src="${IMG("halfcake.jpg")}"><figcaption><b>C</b><small>Photo: Anna.Massini · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Look! Half of the cake <b>has been eaten</b>. Who ate it, do you think?</li>
          <li>What kind of cake is it? What <b>is</b> it <b>made</b> from?</li>
          <li>At a birthday party, what <b>is</b> usually <b>eaten</b> first — the cake or the snacks?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · passive 2", sticker: "cake",
      title: "Happening now or already done?",
      html: `
        <div class="vs">
          <div><b class="t">is / are being + V3</b>it’s happening <b>now</b><br><i>The door <b>is being painted</b>. (somebody is painting it)<br>Some new houses <b>are being built</b> near the park.</i></div>
          <div><b class="t">has / have been + V3</b>it’s <b>done</b> — we see the result now<br><i>The door <b>has been painted</b>. (somebody has painted it)<br>My keys <b>have been stolen</b>!</i></div>
        </div>
        <div class="ff">
          <div><b class="t">continuous vs simple</b><i>The kitchen <b>is being cleaned</b> at the moment.<br>The kitchen <b>is cleaned</b> every day.</i></div>
          <div><b class="t">present perfect vs past</b><i>The room <b>has been cleaned</b>. (it’s clean now)<br>The room <b>was cleaned</b> yesterday. (finished time)</i></div>
          <div><b class="t">questions & negatives</b><i><b>Has</b> this shirt <b>been washed</b>?<br>I <b>haven’t been invited</b>. 😢</i></div>
        </div>`
    },

    {
      type: "mcq", label: "now or done?", sticker: "thinking",
      title: "What’s happening? What has happened?",
      instructions: "Choose the right form.",
      items: [
        { q: "You can’t use the bathroom right now. It ___.", options: ["is being cleaned", "has been cleaned", "was cleaned"], answer: 0 },
        { q: "The window is broken. It ___ by a ball!", options: ["is being broken", "has been broken", "is broken by"], answer: 1 },
        { q: "Look! A new café ___ across the street. It opens in May.", options: ["is being built", "has been built", "builds"], answer: 0 },
        { q: "My car isn’t at the garage anymore. It ___.", options: ["is being repaired", "has been repaired", "repairs"], answer: 1 },
        { q: "I can’t find my wallet. I think it ___!", options: ["is being stolen", "has been stolen", "stole"], answer: 1 },
        { q: "Sorry, our soup of the day ___ at the moment. Please wait ten minutes.", options: ["is being made", "has been made", "is made"], answer: 0 },
        { q: "___ the dishes ___ yet? The kitchen looks clean.", options: ["Are … being washed", "Have … been washed", "Were … washing"], answer: 1 },
        { q: "The pizzas ___ in the oven right now — they smell amazing!", options: ["have been baked", "are being baked", "bake"], answer: 1 }
      ]
    },

    {
      type: "dragwords", label: "grammar · all passive forms", sticker: "pencil",
      title: "Which passive?",
      instructions: "Put the verbs in the gaps. <b>Two are extra.</b>",
      extra: ["is being stolen", "were invite"],
      items: [
        "The washing machine was broken, but it’s OK now. It [[has been repaired]].",
        "The washing machine [[was repaired]] yesterday afternoon.",
        "A bakery is a place where bread [[is made]].",
        "How old is this church? When [[was it built]]?",
        "My sunglasses [[were stolen]] at the beach last week.",
        "We can’t use the gym today. The floor [[is being painted]].",
        "I’m not going to the party. I [[haven’t been invited]].",
        "These strawberries [[are grown]] in our garden."
      ]
    },

    { type: "part", n: "05", icon: "apple", title: "Food", text: "English Vocabulary in Use · Unit 24 food" },

    {
      type: "rule", label: "vocabulary · food", sticker: "apple",
      title: "What’s in the basket?",
      html: `
        <div class="ff">
          <div><b class="t">🍍 fruit</b>pineapple · peach · strawberry · a <b>bunch</b> of grapes · olives · pear · melon · lemon · coconut</div>
          <div><b class="t">🥦 vegetables</b>beans · peas · onion · garlic · carrot · mushrooms · eggplant · zucchini · pepper · cabbage · broccoli · spinach</div>
          <div><b class="t">🥗 salad</b>a mix of <b>uncooked</b> things: lettuce · tomato · cucumber · onion<br><b>salad dressing</b> = oil and vinegar (or oil and lemon)</div>
          <div><b class="t">🥩 meat, fish & seafood</b>cow → <b>beef</b> · calf → <b>veal</b> · lamb → <b>lamb</b> · pig → <b>pork</b> · chicken → <b>chicken</b><br>salmon · shrimp · mussels · crab</div>
        </div>
        <p class="note">Someone who doesn’t eat meat is a <b>vegetarian</b>. In British English: eggplant = aubergine, zucchini = courgette, shrimp = prawns.</p>`
    },

    {
      type: "sort", label: "sort · food groups", sticker: "basket",
      title: "Put them on the right shelf",
      instructions: "Drag each word to its group — or tap a word, then tap a box.",
      categories: [
        { name: "fruit", words: ["pineapple", "peach", "melon", "coconut"] },
        { name: "vegetables", words: ["garlic", "spinach", "eggplant", "zucchini"] },
        { name: "meat", words: ["veal", "pork"] },
        { name: "fish & seafood", words: ["salmon", "mussels"] }
      ]
    },

    {
      type: "mcq", label: "odd one out", sticker: "thinking",
      title: "Which one doesn’t belong?",
      instructions: "Choose the odd one out.",
      items: [
        { q: "beef · lamb · crab · pork", options: ["beef", "lamb", "crab", "pork"], answer: 2 },
        { q: "strawberry · peach · garlic · pear", options: ["strawberry", "peach", "garlic", "pear"], answer: 2 },
        { q: "peach · onion · pepper · zucchini", options: ["peach", "onion", "pepper", "zucchini"], answer: 0 },
        { q: "shrimp · broccoli · mussels · crab", options: ["shrimp", "broccoli", "mussels", "crab"], answer: 1 },
        { q: "carrots · chicken · beans · eggplant", options: ["carrots", "chicken", "beans", "eggplant"], answer: 1 }
      ]
    },

    {
      type: "match", label: "food · words", sticker: "apple",
      title: "What do we call it?",
      instructions: "Drag each word to its meaning — or tap a word, then tap a gap.",
      pairs: [
        ["meat from a cow", "beef"],
        ["meat from a calf", "veal"],
        ["meat from a pig", "pork"],
        ["a person who doesn’t eat meat", "vegetarian"],
        ["many grapes that grow together", "a bunch"],
        ["oil and vinegar on a salad", "salad dressing"]
      ]
    },

    { type: "part", n: "06", icon: "megaphone", title: "Exam practice", text: "Grammar in a text — like Task 6 of the NMT." },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "tickets",
      title: "The farmers’ market",
      instructions: "Read the story and choose the correct option for each gap (A–D).",
      items: [
        { q: "Our town’s farmers’ market ___ every Saturday morning.", options: ["holds", "is held", "is holding", "held"], answer: 1 },
        { q: "It ___ in 1998 by a group of local farmers.", options: ["started", "was starting", "was started", "has started"], answer: 2 },
        { q: "All the fruit and vegetables ___ on farms near the town.", options: ["are grown", "grow", "are growing", "have grown"], answer: 0 },
        { q: "The strawberries are the best — they ___ the same morning.", options: ["pick", "are picking", "were picked", "have picked"], answer: 2 },
        { q: "Last month the market ___ in the local newspaper.", options: ["was written about", "wrote about", "is written", "has written"], answer: 0 },
        { q: "Right now a new roof ___ over the stalls, so it’s a bit noisy.", options: ["builds", "is being built", "has been built", "was built"], answer: 1 },
        { q: "Some of the old stalls ___ already, and they look great.", options: ["have been painted", "are painting", "painted", "were paint"], answer: 0 },
        { q: "Everything you buy ___ in paper bags — no plastic!", options: ["puts", "is putting", "is put", "has put"], answer: 2 }
      ]
    },

    { type: "part", n: "07", icon: "speech", title: "Talk, drill & write", text: "Use the passive and the food words." },

    {
      type: "wheel", label: "speaking · food", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🍍", short: "fruit", q: "Which fruit do you eat most? Which fruit is the most expensive in your country?" },
        { icon: "🥦", short: "veggies", q: "Which vegetables do you hate? Which ones <b>are grown</b> in your family’s garden?" },
        { icon: "🥗", short: "salad", q: "What do you usually put in a salad? Oil and vinegar, or something else?" },
        { icon: "🦐", short: "seafood", q: "Do you like seafood — shrimp, mussels, crab? Have you ever tried them?" },
        { icon: "🌱", short: "vegetarian", q: "Could you be a vegetarian? Why or why not?" },
        { icon: "🏗️", short: "my city", q: "What <b>is being built</b> in your city right now? What <b>has</b> recently <b>been opened</b>?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Make the passive sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "now", prompt: "the door / paint", answers: ["The door is being painted."] },
        { cue: "done", prompt: "the door / paint", answers: ["The door has been painted."] },
        { cue: "now", prompt: "new houses / build", answers: ["New houses are being built."] },
        { cue: "done", prompt: "my keys / steal", answers: ["My keys have been stolen."] },
        { cue: "done −", prompt: "I / not / invite", answers: ["I haven't been invited.", "I have not been invited."] },
        { cue: "done ?", prompt: "this shirt / wash", answers: ["Has this shirt been washed?"] },
        { cue: "now", prompt: "my car / repair", answers: ["My car is being repaired."] },
        { cue: "every day", prompt: "the kitchen / clean", answers: ["The kitchen is cleaned every day."] },
        { cue: "yesterday", prompt: "the kitchen / clean", answers: ["The kitchen was cleaned yesterday."] },
        { cue: "meat", prompt: "a pig → ?", answers: ["pork"] },
        { cue: "meat", prompt: "a calf → ?", answers: ["veal"] },
        { cue: "no meat", prompt: "a person who doesn't eat meat", answers: ["a vegetarian", "vegetarian"] }
      ]
    },

    {
      type: "write", label: "writing · a dish from my country", sticker: "pencil",
      title: "How it’s made",
      instructions: "Write <b>6–8 sentences</b> about a dish from your country. What is it made from? How is it cooked? When is it eaten? Use the <b>passive</b> 4 times and <b>4 food words</b>.",
      words: ["is made", "are made", "is cooked", "are fried", "is eaten", "are cut", "is mixed", "is served", "onion", "garlic", "carrot", "mushrooms", "cabbage", "pork", "beef", "peas", "beans", "pepper"],
      checks: [
        { label: "passive (is / are / was / were + V3) — 4 times", pattern: "\\b(is|are|was|were)\\s+(\\w+\\s+)?(\\w+ed|made|eaten|cut|put|grown|given|taken|done|sold|bought|known|written|served|fried|cooked|mixed|baked|boiled)\\b", min: 4 },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Borscht is a red soup from Ukraine. It is made from beets, cabbage, carrots, potatoes and onion. Sometimes beef or pork is added, but it can be cooked for vegetarians too. First, the vegetables are washed and cut. Then they are cooked in a big pot for about an hour. Borscht is usually eaten with sour cream and garlic bread. In my family it is cooked by my grandma every Sunday."
    },

    { type: "part", n: "08", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
