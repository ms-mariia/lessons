const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "art-in-the-open-impact2-u7",
  kicker: "public art · past simple vs present perfect · someone / anywhere",
  titleHTML: 'Art in the <em>open</em>',
  title: "Art in the open",
  subtitle: "Art isn’t only in galleries. Murals, statues, wish walls and street art — who makes it, why, and what does it change?",
  stickers: ["palette", "framed"],
  confetti: ["palette", "palette2", "framed", "sparkles", "star"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "framed", title: "To start", text: "Lesson 1 · Is it art?" },

    {
      type: "rule", label: "to start · look and talk", sticker: "framed",
      title: "Inside or outside?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Two street musicians playing guitars" src="${IMG("buskers.jpg")}"><figcaption><b>A</b><small>Photo: Touam (Hervé Agnoux) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A red brick clock tower in a park" src="${IMG("clocktower.jpg")}"><figcaption><b>B</b><small>Photo: Mykola Swarnyk · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A big old library reading room with long tables" src="${IMG("library.jpg")}"><figcaption><b>C</b><small>Photo: Diliff · CC BY 2.5 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Which of these is <b>art</b> for you? Music on the street? A building? Why / why not?</li>
          <li>What are the differences between art in a gallery and art in the street or in a park? Where do you prefer to look at art?</li>
          <li>Think of a piece of art or a photograph you love. Describe it and explain why you love it.</li>
        </ol>`
    },

    {
      type: "rule", label: "vocabulary · public art", sticker: "palette",
      title: "Words for art in public spaces",
      html: `
        <div class="ff">
          <div><b class="t">what</b>a <b>mural</b> (a large painting on a wall) · a <b>statue</b> · a <b>sculpture</b> · an <b>exhibition</b> · a <b>display</b> · <b>temporary</b> ↔ <b>permanent</b></div>
          <div><b class="t">where</b>in a <b>public space</b> (streets, parks, squares) · it <b>surrounds</b> you · it’s <b>free</b> to see · people stop to <b>view</b> it (= look at it) · an amazing <b>sight</b></div>
          <div><b class="t">why</b>it <b>shows</b> / <b>represents</b> … · it <b>deals with</b> a <b>topic</b> · <b>social</b> / <b>political</b> topics · it makes people <b>aware of</b> a problem · it changes <b>society</b> · it brings <b>joy</b></div>
          <div><b class="t">when it ends</b>they <b>take</b> it <b>down</b> · sell it to <b>raise money for charity</b> · <b>in honor of</b> someone · the <b>residents</b> (people who live there) decide</div>
        </div>`
    },

    {
      type: "match", label: "vocabulary · match", sticker: "palette",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["mural", "a large painting on a wall"],
        ["society", "people living together in an organized group"],
        ["joy", "a feeling of great happiness"],
        ["political", "connected with the government and laws"],
        ["temporary", "for a short time only"],
        ["represent", "be a sign or symbol of something"],
        ["raise money", "collect money for something"],
        ["take down", "remove"],
        ["surround", "be all around something"],
        ["resident", "a person who lives in a place"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · in context", sticker: "palette2",
      title: "The Kindness Wall",
      instructions: "Read the story of a (made-up) town and write one word or phrase in each gap. Use the hints.",
      items: [
        { text: "Last spring, a group of teenagers in a small town in Ohio wanted to make people more [[aware]] of loneliness." + H("a… of = knowing about"), why: "aware of." },
        { text: "They asked the town for a [[public space]] — an old wall next to the bus station." + H("a place everyone can use"), why: "public space." },
        { text: "Their mural [[shows|showed]] dozens of people helping each other: carrying groceries, sharing umbrellas, fixing bikes." + H("s… = represent"), why: "shows." },
        { text: "It [[deals]] with a serious topic: people who feel alone." + H("d… with = is about"), why: "deals with." },
        { text: "Loneliness is a big [[social]] problem, especially for older people." + H("s… = connected with society"), why: "social." },
        { text: "The wall is [[surrounded]] by benches, so people can sit and talk." + H("s… = with things all around"), why: "surrounded by." },
        { text: "Anyone can [[view]] the mural — it’s open 24 hours a day…" + H("v… = look at"), why: "view." },
        { text: "…and it’s completely [[free]]." + H("f… = no money needed"), why: "free." },
        { text: "The town planned to [[take]] the mural down after a year, but the residents said no." + H("t… down = remove"), why: "take down." },
        { text: "Now it’s a permanent part of the town, and it brings [[joy]] to everyone who walks by." + H("j… = great happiness"), why: "joy." }
      ]
    },

    {
      type: "sort", label: "reading skill · why is it there?", sticker: "eye",
      title: "Why is it there?",
      instructions: "Public art can do different things. Sort the examples.",
      categories: [
        { name: "brings people together", words: ["A whole neighborhood paints its houses in bright colors together.", "Students and police paint a mural side by side."] },
        { name: "sends a message", words: ["Thousands of ceramic flowers remember soldiers who died in a war.", "A red outline of a polar bear on a glacier warns about global warming."] },
        { name: "just because it’s beautiful", words: ["A huge metal flower opens every morning and closes every evening.", "A mirror sculpture reflects the sky and the city."] }
      ]
    },

    { type: "part", n: "02", icon: "speech", title: "Asking for more information", text: "Lesson 1 · Speaking strategy" },

    {
      type: "rule", label: "speaking strategy", sticker: "speech",
      title: "Tell me more!",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">?</b><p><b>What’s it like?</b> · <b>What does it look like?</b></p></div>
          <div class="ln"><b class="dot">?</b><p><b>How big / wide / high / long is it?</b></p></div>
          <div class="ln"><b class="dot">?</b><p><b>Who created / designed / painted it?</b> · <b>Where is it?</b></p></div>
          <div class="ln"><b class="dot">?</b><p><b>How was it built / transported / put up?</b> (passive: was + V3)</p></div>
        </div>`
    },

    {
      type: "dragwords", label: "speaking · dialogue", sticker: "speech",
      title: "The Bean",
      instructions: "Complete the dialogue. <b>Two words are extra.</b>",
      extra: ["transport", "whose"],
      items: [
        "MAYA: How was your trip to Chicago? — LUKE: Amazing! The best thing was a giant mirror sculpture called Cloud Gate. Everyone calls it the Bean.",
        "MAYA: Cool! What’s it [[like]]?",
        "LUKE: It’s shiny and curved, so it [[reflects]] the sky and all the buildings around it.",
        "MAYA: How [[big]] is it? — LUKE: About 10 meters high. You can walk under it!",
        "MAYA: [[Who]] designed it? — LUKE: Anish Kapoor, a British artist.",
        "MAYA: And [[where]] is it exactly? — LUKE: In Millennium Park, right in the city center.",
        "MAYA: How was it [[built]]? — LUKE: It’s made of 168 steel plates, but you can’t see the joins at all.",
        "MAYA: Wow, I’d love to [[see]] it one day!"
      ]
    },

    {
      type: "wheel", label: "speaking · your public art", sticker: "palette",
      title: "Spin the space",
      start: "Spin the wheel. Plan a piece of public art for that place: what is it, how big, what does it show, what message? Then I ask you questions — and you ask me about mine.",
      items: [
        { icon: "🏫", short: "your school", q: "a piece of art for <b>your school</b>" },
        { icon: "🚏", short: "a bus stop", q: "a piece of art for <b>a bus stop</b>" },
        { icon: "🚇", short: "the metro", q: "a piece of art for <b>a metro station</b>" },
        { icon: "🏥", short: "a hospital", q: "a piece of art for <b>a children’s hospital</b>" },
        { icon: "🌉", short: "a bridge", q: "a piece of art for <b>a bridge</b>" },
        { icon: "🛝", short: "a playground", q: "a piece of art for <b>a playground</b>" },
        { icon: "🅿️", short: "a parking garage", q: "a piece of art for <b>a gray parking garage</b>" },
        { icon: "🌳", short: "a park", q: "a piece of art for <b>a city park</b>" }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "03", icon: "brain", title: "Past simple vs. present perfect", text: "Lesson 2 · Grammar" },

    {
      type: "rule", label: "grammar · talking about the past", sticker: "brain",
      title: "When? or Up to now?",
      html: `
        <div class="vs">
          <div><b class="t">past simple — finished time</b><i>In 2014 she <b>made</b> a film.</i><br><i>We <b>visited</b> the festival <b>last summer</b>.</i><br><i><b>When did</b> you <b>take</b> that photo?</i><br>yesterday · last week · in 2019 · two years ago · when…?</div>
          <div><b class="t">present perfect — up to now</b><i><b>Have</b> you <b>ever seen</b> a mural like this?</i><br><i>She <b>has lived</b> in Rio <b>since</b> 2019.</i><br><i>I <b>haven’t finished</b> it <b>yet</b>. They<b>’ve already</b> painted it.</i><br>ever · never · yet · already · since · for · just</div>
        </div>
        <div class="lines">
          <div class="ln"><b class="dot">!</b><p>A conversation often starts with the present perfect and continues with the past simple: <i>“<b>Have</b> you ever <b>been</b> to Chicago?” “Yes, I <b>went</b> there last year. I <b>saw</b> the Bean.”</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · choose", sticker: "brain",
      title: "Finished or up to now?",
      instructions: "Choose the correct option.",
      items: [
        { q: "I ___ a real street-art festival. I’d love to go!", options: ["never saw", "have never seen", "didn’t ever see"], answer: 1 },
        { q: "We ___ the art festival last summer.", options: ["visited", "have visited", "had visit"], answer: 0 },
        { q: "___ you ever ___ a mural?", options: ["Did / paint", "Have / paint", "Have / painted"], answer: 2 },
        { q: "She ___ in Rio since 2019.", options: ["has lived", "lives", "lived"], answer: 0 },
        { q: "The city ___ the old statue down in 2015.", options: ["has taken", "took", "has took"], answer: 1 },
        { q: "I ___ my art project yet.", options: ["didn’t finish", "don’t finish", "haven’t finished"], answer: 2 },
        { q: "When ___ that photo?", options: ["did you take", "have you taken", "have you take"], answer: 0 },
        { q: "They ___ the wall already — it looks amazing!", options: ["painted", "have painted", "had paint"], answer: 1 },
        { q: "The museum ___ free since last year.", options: ["has been", "was", "is being"], answer: 0 },
        { q: "Yesterday we ___ a great exhibition.", options: ["have seen", "have saw", "saw"], answer: 2 }
      ]
    },

    {
      type: "gapfill", label: "grammar · in context", sticker: "pencil",
      title: "The Wish Wall",
      instructions: "Write the verb in the past simple or the present perfect.",
      items: [
        { text: "Two years ago, a teenager named Harper [[painted]] an old wall in her town black." + H("paint"), why: "two years ago → past simple." },
        { text: "She [[wrote]] one question on it in white: “What’s your dream?”" + H("write"), why: "a finished event → wrote." },
        { text: "Since then, more than 3,000 people [[have written|’ve written|'ve written]] their dreams on the wall." + H("write · since then"), why: "since → present perfect." },
        { text: "Some people [[have come|’ve come|'ve come]] from other cities just to see it." + H("come · up to now"), why: "up to now → have come." },
        { text: "Last month a TV channel [[made]] a short film about it." + H("make · last month"), why: "last month → past simple." },
        { text: "Harper [[has already started|’s already started|'s already started]] a second wall in another town." + H("already / start"), why: "already → present perfect." },
        { text: "[[Have you ever seen]] a wall like this?" + H("you / ever / see"), why: "ever → present perfect question." },
        { text: "I [[saw]] one in Lviv last year, and I wrote “travel the world.”" + H("see · last year"), why: "last year → saw." }
      ]
    },

    { type: "part", n: "04", icon: "map", title: "City of murals", text: "Lesson 2 · Reading" },

    {
      type: "rule", label: "reading · new words", sticker: "map",
      title: "Before you read",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>graffiti</b> — words or pictures painted on walls, often without permission · <b>illegal</b> — against the law ↔ <b>legal</b></p></div>
          <div class="ln"><b class="dot">2</b><p><b>permission</b> — when someone says you can do something · <b>respect</b> — think something is important and treat it well</p></div>
        </div>`
    },

    {
      type: "tf2", label: "reading · city of murals", sticker: "map",
      title: "Philadelphia: the city of murals",
      instructions: "Read the text. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>The city of murals</h4>
          <p>In the early 1980s, many walls in Philadelphia were covered in graffiti — names and tags that people painted at night without permission. Graffiti like this is illegal, and the city spent a lot of money cleaning it. In 1984, the city tried a different idea. Instead of punishing young graffiti writers, a new anti-graffiti program invited them to paint murals — with permission from the owners of the walls.</p>
          <p>The idea worked. Today Philadelphia has more than 4,000 murals, and people call it the “City of Murals.” Artists work together with the people who live in each neighborhood: they ask residents what they want to see, so people respect the result. Some murals honor local heroes, some show the history of the area, and some are simply full of color.</p>
          <p>The program also runs free art classes for teenagers and even works with people in prison. Visitors can take mural tours on foot or by trolley. For many people, the murals have changed the way they see their own streets.</p></div>`,
      items: [
        { q: "Graffiti without permission is illegal.", answer: true, fix: [], fixAnswer: 0 },
        { q: "The city started the program in 1994.", answer: false, fix: ["It started the program in 1984.", "It started the program in 2004.", "It never started a program."], fixAnswer: 0 },
        { q: "The program paid graffiti writers to clean the walls.", answer: false, fix: ["It sent graffiti writers to prison.", "It invited them to paint murals with permission.", "It asked them to leave the city."], fixAnswer: 1 },
        { q: "Philadelphia has more than 4,000 murals.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Artists choose the design without talking to residents.", answer: false, fix: ["Residents paint the murals alone.", "Tourists choose the design.", "Artists ask residents what they want to see."], fixAnswer: 2 },
        { q: "The program only works with professional artists.", answer: false, fix: ["It also runs art classes for teenagers.", "It only works with tourists.", "It doesn’t work with anyone."], fixAnswer: 0 }
      ]
    },

    {
      type: "mcq", label: "reading · main idea", sticker: "map",
      title: "What’s the main idea?",
      instructions: "Choose the best summary of the text.",
      items: [
        { q: "The text is mainly about…", options: ["how to remove graffiti cheaply", "how a city turned a graffiti problem into thousands of community murals", "the most famous murals in the US", "why street art should be illegal"], answer: 1 }
      ]
    },

    /* ================= LESSON 3 ================= */
    { type: "part", n: "05", icon: "clapper", title: "Video: Streets of Afghanistan", text: "Lesson 3 · Scene 7.1" },

    {
      type: "rule", label: "video · before you watch", sticker: "clapper",
      title: "Before you watch",
      html: `
        <ol class="qs">
          <li>Where do you usually look at photographs? What are they of?</li>
          <li>What type of photography interests you? How do you feel when you look at it?</li>
          <li>Shannon Galpin took huge photographs of daily life back to Afghanistan and put them up in streets and parks. What do you think people felt when they saw them?</li>
        </ol>`
    },

    {
      type: "rule", label: "video · watch", sticker: "clapper",
      title: "Watch scene 7.1",
      html: `
        <p>Watch how people react to the photos. Which emotions do you see? Say them and give an example from the video.</p>
        <div class="chips-static"><span>anger</span><span>boredom</span><span>curiosity</span><span>excitement</span><span>fear</span><span>interest</span><span>joy</span><span>sadness</span></div>
        <ol class="qs">
          <li>Why does Shannon think it’s important for children to see their country in a beautiful way?</li>
          <li>Should art projects about hope be in places where there is war? Why?</li>
        </ol>`
    },

    { type: "part", n: "06", icon: "search", title: "Someone, anywhere, nothing", text: "Lesson 3 · Indefinite pronouns" },

    {
      type: "rule", label: "grammar · indefinite pronouns", sticker: "search",
      title: "People, places and things — without details",
      html: `
        <table class="grid">
          <tr><th></th><th>every-</th><th>some-</th><th>any-</th><th>no-</th></tr>
          <tr><th>-one / -body</th><td>everyone</td><td>someone</td><td>anyone</td><td>no one</td></tr>
          <tr><th>-where</th><td>everywhere</td><td>somewhere</td><td>anywhere</td><td>nowhere</td></tr>
          <tr><th>-thing</th><td>everything</td><td>something</td><td>anything</td><td>nothing</td></tr>
        </table>
        <div class="lines">
          <div class="ln"><b class="dot">+</b><p><b>some-</b> in positive sentences and offers: <i><b>Someone</b> has painted a heart on the gate.</i> · <i>Would you like <b>something</b> to drink?</i></p></div>
          <div class="ln"><b class="dot">?</b><p><b>any-</b> in questions and after not: <i>Did <b>anyone</b> call?</i> · <i>I didn’t see <b>anything</b>.</i> · also = it doesn’t matter which: <i>Sit <b>anywhere</b>.</i></p></div>
          <div class="ln"><b class="dot">0</b><p><b>no-</b> with a positive verb: <i><b>No one</b> came.</i> · <i>There’s <b>nothing</b> here.</i> (not <s>There isn’t nothing</s>)</p></div>
          <div class="ln"><b class="dot">1</b><p>all of them take a <b>singular</b> verb: <i>Everyone <b>loves</b> it.</i> · <i>Nobody <b>knows</b>.</i> · <b>not everyone</b> = some people don’t</p></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · choose", sticker: "search",
      title: "Which one fits?",
      instructions: "Choose the correct option.",
      items: [
        { q: "You can’t paint ___ you like — you need permission.", options: ["somewhere", "anywhere", "nowhere"], answer: 1 },
        { q: "___ has painted a heart on our school gate. Who was it?", options: ["Someone", "Anyone", "No one"], answer: 0 },
        { q: "There’s ___ in the fridge — it’s completely empty.", options: ["anything", "something", "nothing"], answer: 2 },
        { q: "I looked ___ for my phone, but I couldn’t find it.", options: ["everywhere", "anywhere", "nowhere"], answer: 0 },
        { q: "___ loves this statue — some people think it’s ugly.", options: ["No one", "Not everyone", "Anyone"], answer: 1 },
        { q: "I didn’t see ___ I knew at the festival.", options: ["no one", "someone", "anyone"], answer: 2 },
        { q: "We have ___ to sit — all the benches are taken.", options: ["nowhere", "anywhere", "everywhere"], answer: 0 },
        { q: "Would you like ___ to drink?", options: ["anything", "something", "nothing"], answer: 1 },
        { q: "___ in my class has a phone. All 25 of us!", options: ["Someone", "Anyone", "Everyone"], answer: 2 },
        { q: "Did ___ call while I was out?", options: ["anyone", "no one", "everyone"], answer: 0 }
      ]
    },

    {
      type: "gapfill", label: "grammar · in context", sticker: "search",
      title: "Art for everyone",
      instructions: "Write one indefinite pronoun in each gap.",
      items: [
        { text: "Public art is [[everywhere]]: in parks, in metro stations, even at bus stops." + H("in all places"), why: "everywhere." },
        { text: "But not [[everyone|everybody]] likes it." + H("all people"), why: "not everyone." },
        { text: "When [[someone|somebody]] paints a huge mural, people start talking." + H("a person"), why: "someone." },
        { text: "Some people say the money should go to [[something]] more useful, like schools." + H("a thing"), why: "something." },
        { text: "Others say a city without art has [[nothing]] to say." + H("not one thing"), why: "nothing." },
        { text: "If you can’t think of [[anywhere]] to go this weekend, try an art walk." + H("any place"), why: "anywhere after can’t." },
        { text: "You don’t need [[anything]] — just comfortable shoes." + H("not one thing, after don’t"), why: "anything after don’t." },
        { text: "And [[no one|nobody]] will ask you for a ticket." + H("not one person"), why: "no one." }
      ]
    },

    { type: "part", n: "07", icon: "pencil", title: "How to… ", text: "Lesson 3 · Writing: explaining a process" },

    {
      type: "rule", label: "writing · explaining a process", sticker: "pencil",
      title: "Step by step",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>Introduction:</b> say what you are going to explain. <i>In this essay, I’m going to explain how you can…</i></p></div>
          <div class="ln"><b class="dot">2</b><p><b>Steps:</b> <b>First</b>, … <b>Second</b>, … <b>Then</b> … <b>Next</b>, … <b>After that</b>, … <b>Finally</b>, … (<b>At the end</b> = at the end of the process)</p></div>
          <div class="ln"><b class="dot">3</b><p><b>Useful verbs:</b> you should… · you’ll need to… · make sure you… · don’t forget to… · ask for permission · sketch out your design</p></div>
        </div>`
    },

    {
      type: "mcq", label: "writing · linkers", sticker: "pencil",
      title: "How to start a street-art club",
      instructions: "Choose the best linker for each step.",
      items: [
        { q: "___, find a teacher who can help you.", options: ["Finally", "First", "After that"], answer: 1 },
        { q: "___, ask your principal for permission to use a wall.", options: ["Second", "At the end", "First"], answer: 0 },
        { q: "___ make posters and invite other students to join.", options: ["First", "Then", "Finally"], answer: 1 },
        { q: "___, choose a wall together and sketch out a design.", options: ["Finally", "First", "Next"], answer: 2 },
        { q: "___, buy paint, brushes and gloves.", options: ["After that", "First", "Second"], answer: 0 },
        { q: "___, paint your mural and celebrate with a party!", options: ["Next", "Finally", "Second"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I have seen this mural last week.", answers: ["I saw this mural last week."] },
        { wrong: "She lives in Rio since 2019.", answers: ["She has lived in Rio since 2019.", "She's lived in Rio since 2019."] },
        { wrong: "When have you painted it?", answers: ["When did you paint it?"] },
        { wrong: "There isn't nothing on the wall.", answers: ["There isn't anything on the wall.", "There is nothing on the wall.", "There's nothing on the wall."] },
        { wrong: "Everyone love this statue.", answers: ["Everyone loves this statue."] },
        { wrong: "Would you like anything to drink? I made lemonade.", answers: ["Would you like something to drink? I made lemonade."] },
        { wrong: "You need a permission to paint here.", answers: ["You need permission to paint here."] },
        { wrong: "The poppies were took down after several months.", answers: ["The poppies were taken down after several months."] }
      ]
    },

    {
      type: "rule", label: "mission · learn from art", sticker: "framed",
      title: "Mission: Learn from art",
      html: `
        <p><i>“Hope is more powerful than fear.”</i> — Shannon Galpin</p>
        <ol class="qs">
          <li>Watch scene 7.2.</li>
          <li>Think of public art in your city (a mural, a statue, a monument). What’s the message? What does it teach you?</li>
          <li>Think of a positive message you’d like to share. How could you use art to communicate it? Describe your idea — I’ll ask questions!</li>
        </ol>`
    },

    { type: "part", n: "08", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "ever · ?", prompt: "you / see / a mural →", answers: ["have you ever seen a mural"] },
        { cue: "last week", prompt: "we / visit / a gallery →", answers: ["we visited a gallery"] },
        { cue: "since 2020", prompt: "she / live / in Rio →", answers: ["she has lived in rio", "she's lived in rio"] },
        { cue: "yet · −", prompt: "I / finish / it →", answers: ["i haven't finished it yet", "i have not finished it yet"] },
        { cue: "already", prompt: "they / paint / the wall →", answers: ["they've already painted the wall", "they have already painted the wall"] },
        { cue: "some + person", prompt: "→", answers: ["someone", "somebody"] },
        { cue: "no + place", prompt: "→", answers: ["nowhere"] },
        { cue: "every + thing", prompt: "→", answers: ["everything"] },
        { cue: "question", prompt: "Is there ___ to do here?", answers: ["anything"] },
        { cue: "word", prompt: "a large painting on a wall →", answers: ["mural", "a mural"] },
        { cue: "word", prompt: "remove (2 words) →", answers: ["take down"] },
        { cue: "linker", prompt: "the last step: F… →", answers: ["finally"] }
      ]
    },

    { type: "part", n: "09", icon: "pencil", title: "Your essay", text: "Explain a process." },

    {
      type: "write", label: "writing · how to…", sticker: "pencil",
      title: "How to create public art in your area",
      instructions: "Write an essay (<b>10–14 sentences</b>): how can someone create a piece of public art in your town? Introduction → steps with linkers → a short conclusion.",
      words: ["first", "second", "then", "next", "after that", "finally", "permission", "public space", "mural", "residents", "aware", "deal with", "view", "free", "joy", "someone", "everyone", "anything"],
      checks: [
        { label: "starts the steps with First", pattern: "\\bfirst\\b" },
        { label: "ends with Finally", pattern: "\\bfinally\\b" },
        { label: "two more linkers (second / then / next / after that)", pattern: "\\b(second|then|next|after that)\\b[\\s\\S]*\\b(second|then|next|after that)\\b" },
        { label: "an indefinite pronoun (someone, anything, everyone…)", pattern: "\\b(some|any|every|no)(one|body|thing|where)\\b|\\bno one\\b" },
        { label: "5+ words from the list (they light up)", words: 5 },
        { label: "at least 10 sentences", sentences: 10 }
      ],
      sample: "Do you ever wish your neighborhood looked more exciting? One simple way to change a place is to create a piece of public art. In this essay, I’m going to explain how you can paint a mural in your town. First, decide what your mural will show. Think of a topic that will bring people joy or make them aware of a problem. Second, choose a public space where a lot of people walk every day. Then you’ll need to get permission from the owner of the wall and from the town council. Next, talk to the residents and ask them what they want to see. After that, sketch out your design and buy everything you need. Finally, paint your mural and invite everyone to view it. Take lots of photos and share them online. If you follow these steps, anyone can make their town more beautiful."
    },

    { type: "part", n: "10", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
