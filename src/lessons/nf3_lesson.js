const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-egiu25-30-evuel42-46",
  kicker: "final test · plans · will · might",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · plans, will, shall, might and can",
  subtitle: "Three topics in one test: big plans, the future and maybe. Words, grammar, reading and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Any plans?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A bakery on a town square" src="${IMG("bakery.jpg")}"><figcaption><b>A</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="An old movie theater sign and a film festival marquee on a city street" src="${IMG("castro.jpg")}"><figcaption><b>B</b><small>Photo: Dllu · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>might</b> they sell here? What <b>are</b> you <b>going to</b> buy next time you go to a bakery? <b>Shall</b> we get some cookies?</li>
          <li>B: <b>Are</b> you <b>going</b> to the movies this weekend? Who’s <b>coming along</b>? What time does the movie <b>start</b>?</li>
          <li>What <b>are</b> you <b>doing</b> tomorrow? Do you think it <b>will</b> rain?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "come · get · turn" },

    {
      type: "sort", label: "vocabulary · come, get or turn?", sticker: "openbook",
      title: "Three verbs, three bags",
      instructions: "Which verb goes with each phrase: <b>come</b>, <b>get</b> or <b>turn</b>?",
      categories: [
        { name: "come", words: ["in!", "from Ukraine", "and see me", "on! Hurry up!"] },
        { name: "get", words: ["a taxi", "wet", "a ticket", "sick"] },
        { name: "turn", words: ["on the light", "off the TV", "up the music", "down an invitation"] }
      ]
    },

    {
      type: "gapfill", label: "grammar · the right form", sticker: "calendar",
      title: "My weekend",
      instructions: "Write the missing words. Look at the hints.",
      items: [
        { text: "I [['m meeting|am meeting|’m meeting]] Ava at the mall on Saturday — we arranged it yesterday." + H("meet · arranged"), why: "Arrangement → present continuous." },
        { text: "The movie [[starts]] at 7:30, so don’t be late." + H("start · timetable"), why: "Timetable → present simple." },
        { text: "Look at those black clouds! It [['s going to|is going to|’s going to]] rain." + H("rain · I can see it"), why: "We can see it → going to." },
        { text: "“I’m thirsty.” “I [['ll get|will get|’ll get]] you some water.”" + H("get · offer now"), why: "Offer / decision now → I’ll." },
        { text: "[[Shall]] we go for a walk after lunch?" + H("suggestion"), why: "Shall we…? = Let’s…?" },
        { text: "Take an umbrella. It [[might]] rain later." + H("maybe"), why: "Maybe → might." },
        { text: "When I was five, I [[couldn't|could not|couldn’t]] swim." + H("not able · past"), why: "Past of can’t → couldn’t." },
        { text: "What time do you usually [[get]] home from school?" + H("arrive"), why: "get home = arrive home." }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "going to · will · shall · might · can / could" },

    {
      type: "correct", label: "grammar · say it another way", sticker: "calendar",
      title: "Say it another way",
      instructions: "Write a new sentence. Start with the words in brackets.",
      items: [
        { wrong: "Maybe I'll go to the party. (I might…)", answers: ["I might go to the party."] },
        { wrong: "I plan to buy a new phone. (I'm going to…)", answers: ["I'm going to buy a new phone.", "I am going to buy a new phone."] },
        { wrong: "Do you want me to open the window? (Shall I…?)", answers: ["Shall I open the window?"] },
        { wrong: "Let's meet at six. (Shall we…?)", answers: ["Shall we meet at six?"] },
        { wrong: "Is it OK if I sit here? (May I…?)", answers: ["May I sit here?"] },
        { wrong: "Please wait a minute. (Could you…?)", answers: ["Could you wait a minute, please?", "Could you wait a minute?", "Could you please wait a minute?"] }
      ]
    },

    {
      type: "mcq", label: "grammar · which form?", sticker: "brain",
      title: "Which form?",
      instructions: "Choose the correct option.",
      items: [
        { q: "Don’t worry — I ___ late tomorrow.", options: ["won’t be", "don’t be", "not be"], answer: 0 },
        { q: "I think Liam ___ the game. He’s the best player.", options: ["is winning", "will win", "wins"], answer: 1 },
        { q: "“Are you coming to my party on Friday?” “___ I’m not sure yet.”", options: ["I might.", "I will.", "I’m going."], answer: 0 },
        { q: "My grandma ___ speak three languages.", options: ["can", "cans", "can to"], answer: 0 },
        { q: "___ you help me with this box, please?", options: ["Shall", "Could", "Might"], answer: 1 },
        { q: "It’s late. Let’s ___ a taxi.", options: ["get", "come", "turn"], answer: 0 },
        { q: "Please ___ off your shoes when you come in.", options: ["take", "put", "turn"], answer: 0 },
        { q: "It’s cold outside. ___ on your jacket!", options: ["Put", "Take", "Get"], answer: 0 }
      ]
    },

    { type: "part", n: "04", icon: "openbook", title: "Reading", text: "Ava’s busy week." },

    {
      type: "tf2", label: "reading · plans and maybe", sticker: "openbook",
      title: "Ava’s busy week",
      instructions: "Read Ava’s blog post. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>Ava’s busy week</h4>
          <p>My week is crazy! On Monday I’m meeting my cousin Mia — she’s coming from Chicago, and her plane gets in at 4:15. On Tuesday I’m going to start guitar lessons. I can’t play yet, but I’m going to practice every day.</p>
          <p>On Wednesday it might rain, so we might not go to the park. If it rains, I think I’ll stay home and watch a movie. On Thursday Dad’s getting a new car — he’s so excited! On Friday I’m having a party. Shall I invite Noah? I’m not sure. He might be busy.</p>
          <p>And on Saturday? I’m going to sleep until noon!</p></div>`,
      items: [
        { q: "Ava’s cousin is coming from Chicago.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Ava can already play the guitar.", answer: false, fix: ["She can’t play yet.", "She plays every day.", "She teaches guitar."], fixAnswer: 0 },
        { q: "It will definitely rain on Wednesday.", answer: false, fix: ["It’s going to snow.", "It might rain.", "It never rains."], fixAnswer: 1 },
        { q: "Ava’s dad is getting a new car on Thursday.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Ava is sure that Noah will come to the party.", answer: false, fix: ["Noah isn’t invited.", "Noah is having a party.", "Noah might be busy."], fixAnswer: 2 },
        { q: "On Saturday Ava is going to sleep late.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Tomorrow I meet my friends at 5. We arranged it.", answers: ["Tomorrow I'm meeting my friends at 5. We arranged it.", "Tomorrow I am meeting my friends at 5. We arranged it."] },
        { wrong: "I'm going buy a new bike.", answers: ["I'm going to buy a new bike.", "I am going to buy a new bike."] },
        { wrong: "Shall I to help you?", answers: ["Shall I help you?"] },
        { wrong: "She might comes later.", answers: ["She might come later."] },
        { wrong: "I can to swim.", answers: ["I can swim."] },
        { wrong: "Turn down the TV, I can't hear anything.", answers: ["Turn up the TV, I can't hear anything."] },
        { wrong: "This is our stop. Let's get on the bus.", answers: ["This is our stop. Let's get off the bus."] },
        { wrong: "Where do you come?", answers: ["Where do you come from?"] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "My plans for next weekend." },

    {
      type: "write", label: "writing · next weekend", sticker: "pencil",
      title: "My plans for next weekend",
      instructions: "Write <b>60–90 words</b>. What are you doing next weekend (arrangements)? What are you going to do? What might happen? Use <b>I’m …ing</b>, <b>going to</b>, <b>will / won’t</b> and <b>might</b>.",
      words: ["I’m meeting", "going to", "will", "won’t", "I think", "probably", "might", "Shall we", "can", "come along", "get up", "get home", "turn off", "put on"],
      checks: [
        { label: "going to", pattern: "\\bgoing to\\b" },
        { label: "present continuous for a plan (I’m …ing)", pattern: "\\b(am|is|are|'m|’m|'s|’s|'re|’re)\\s+(?!going to)\\w+ing\\b" },
        { label: "might", pattern: "\\bmight\\b" },
        { label: "will / ’ll / won’t", pattern: "(\\bwill\\b|'ll\\b|’ll\\b|\\bwon't\\b|\\bwon’t\\b)" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Next weekend is going to be great! On Saturday I’m meeting my friends at the mall at eleven. We’re going to buy a present for Mia’s birthday. In the evening we might go to the movies, but I’m not sure. I think it will rain, so I’ll put on my warm jacket. On Sunday I’m going to get up late. My cousins are coming to see us, and I think we’ll play board games."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
