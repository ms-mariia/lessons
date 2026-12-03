const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-evuel39-41-egiu36",
  kicker: "final test · go · do · make · used to",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · go, do, make, used to",
  subtitle: "Three topics in one test: go and do, make, and life back then. Words, grammar, reading and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Do you remember?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An outdoor swimming pool with mountains behind it" src="${IMG("pool.jpg")}"><figcaption><b>A</b><small>Photo: Bernard Gagnon · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Potato pancakes on a plate" src="${IMG("deruny.jpg")}"><figcaption><b>B</b><small>Photo: Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: When did you last <b>go swimming</b>? Where did you <b>go</b>? Did you <b>use to</b> swim a lot when you were little?</li>
          <li>B: Who <b>makes</b> the best food in your family? What did they <b>use to make</b> for you?</li>
          <li>Who <b>does</b> the dishes and the laundry at home? Who <b>makes</b> the beds?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "go · do · make" },

    {
      type: "sort", label: "vocabulary · go, do or make?", sticker: "openbook",
      title: "Three verbs, three bags",
      instructions: "Which verb goes with each phrase: <b>go</b>, <b>do</b> or <b>make</b>?",
      categories: [
        { name: "go", words: ["swimming", "shopping", "home", "out with friends"] },
        { name: "do", words: ["homework", "the dishes", "the laundry", "your best"] },
        { name: "make", words: ["a mistake", "your bed", "a noise", "friends"] }
      ]
    },

    {
      type: "gapfill", label: "vocabulary · the right form", sticker: "openbook",
      title: "My busy weekend",
      instructions: "Write the correct form of <b>go</b>, <b>do</b> or <b>make</b>.",
      items: [
        { text: "Last Saturday we [[went]] skating at the new ice rink." + H("past"), why: "go skating → went." },
        { text: "Then I [[did]] my homework — all of it!" + H("past"), why: "do homework → did." },
        { text: "My brother [[made]] a big mess in the kitchen." + H("past"), why: "make a mess → made." },
        { text: "On Sundays my dad usually [[does]] the laundry." + H("every week"), why: "do the laundry → does." },
        { text: "Mom is in the kitchen right now. She’s [[making]] pancakes." + H("now"), why: "make → making." },
        { text: "Are you [[going]] out tonight?" + H("now / plan"), why: "go out → going." },
        { text: "Sad movies always [[make]] me cry." + H("always"), why: "make me + verb." },
        { text: "Have you [[done]] the dishes yet?" + H("V3"), why: "do → done." }
      ]
    },

    { type: "part", n: "03", icon: "rewind", title: "Grammar", text: "used to · past simple · past continuous" },

    {
      type: "correct", label: "grammar · used to", sticker: "rewind",
      title: "Then — but not now",
      instructions: "Write a sentence with <b>used to</b> or <b>didn’t use to</b>. Start with the words in brackets.",
      items: [
        { wrong: "When I was little, I went swimming every summer. (I used to…)", answers: ["I used to go swimming every summer."] },
        { wrong: "My grandma made bread every Sunday. (My grandma used to…)", answers: ["My grandma used to make bread every Sunday."] },
        { wrong: "I didn't like vegetables. Now I love them. (I didn't…)", answers: ["I didn't use to like vegetables.", "I did not use to like vegetables."] },
        { wrong: "My parents went out a lot before I was born. (My parents used to…)", answers: ["My parents used to go out a lot."] },
        { wrong: "Ask your mom: do your homework after dinner? (Did you…)", answers: ["Did you use to do your homework after dinner?"] },
        { wrong: "This house was a bakery. (This house used to…)", answers: ["This house used to be a bakery."] }
      ]
    },

    {
      type: "mcq", label: "grammar · past tenses", sticker: "rewind",
      title: "Which form?",
      instructions: "Choose the correct option.",
      items: [
        { q: "When I was a kid, I ___ cartoons every morning.", options: ["used to watch", "use to watch", "was watching"], answer: 0 },
        { q: "I ___ the dishes when the phone rang.", options: ["did", "was doing", "used to do"], answer: 1 },
        { q: "We ___ shopping yesterday and bought new sneakers.", options: ["went", "used to go", "were going"], answer: 0 },
        { q: "___ you use to make your bed when you were little?", options: ["Do", "Were", "Did"], answer: 2 },
        { q: "My dad ___ use to cook, but now he loves it.", options: ["didn’t", "doesn’t", "wasn’t"], answer: 0 },
        { q: "While Mom ___ dinner, I set the table.", options: ["made", "was making", "used to make"], answer: 1 },
        { q: "Last summer we ___ camping for the first time.", options: ["used to go", "were going", "went"], answer: 2 },
        { q: "There ___ be a movie theater on our street. Now it’s a supermarket.", options: ["use to", "used to", "was used to"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "openbook", title: "Reading", text: "Grandma’s kitchen." },

    {
      type: "tf2", label: "reading · then and now", sticker: "openbook",
      title: "Grandma’s kitchen",
      instructions: "Read Lily’s story. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>Grandma’s kitchen</h4>
          <p>When I was little, I used to spend every summer at my grandma’s house. Every morning she made pancakes, and I used to help her — well, I mostly made a mess! In the afternoons we went to the lake, and in the evenings we did puzzles on the kitchen table.</p>
          <p>One evening, while we were doing a really big puzzle, the lights went out. Grandma didn’t panic. She lit a candle and told me stories about her own childhood. She didn’t use to have a TV, so her family used to sing songs after dinner.</p>
          <p>Now I’m older and I don’t go there every summer, but I still make Grandma’s pancakes every Sunday. They never taste the same!</p></div>`,
      items: [
        { q: "Lily used to spend every summer at her grandma’s house.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Lily was a great help in the kitchen.", answer: false, fix: ["She mostly made a mess.", "She did all the cooking.", "She never went into the kitchen."], fixAnswer: 0 },
        { q: "In the evenings they went swimming.", answer: false, fix: ["They watched TV.", "They did puzzles.", "They went shopping."], fixAnswer: 1 },
        { q: "The lights went out while they were doing a puzzle.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Grandma’s family used to watch TV after dinner.", answer: false, fix: ["They used to go out.", "They used to do homework.", "They used to sing songs."], fixAnswer: 2 },
        { q: "Lily still makes the pancakes.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I made my homework after school.", answers: ["I did my homework after school."] },
        { wrong: "Let's go to swimming on Saturday.", answers: ["Let's go swimming on Saturday."] },
        { wrong: "Don't do so much noise!", answers: ["Don't make so much noise!"] },
        { wrong: "I use to live in a small town.", answers: ["I used to live in a small town."] },
        { wrong: "Did you used to play outside?", answers: ["Did you use to play outside?"] },
        { wrong: "While I cooked, I burned my finger.", answers: ["While I was cooking, I burned my finger."] },
        { wrong: "This song makes me to feel happy.", answers: ["This song makes me feel happy."] },
        { wrong: "We goed out last night.", answers: ["We went out last night."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "My weekends — then and now." },

    {
      type: "write", label: "writing · then and now", sticker: "pencil",
      title: "My weekends: then and now",
      instructions: "Write <b>60–90 words</b>. What did you use to do on weekends when you were little? What do you usually do now? Use <b>go</b>, <b>do</b> and <b>make</b> phrases.",
      words: ["used to", "didn’t use to", "go swimming", "go shopping", "go out", "do homework", "do the dishes", "make my bed", "make a mess", "make friends", "now", "usually"],
      checks: [
        { label: "used to + verb", pattern: "\\bused to\\s+\\w+" },
        { label: "didn’t use to (no d!)", pattern: "\\b(didn't|didn’t|did not)\\s+use to\\b" },
        { label: "no “use to” after I / we / they (needs d!)", pattern: "^(?![\\s\\S]*\\b(i|we|they|he|she)\\s+use to\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "When I was little, I used to spend every weekend with my grandparents. We used to go swimming in the lake, and my grandma used to make pancakes for me. I didn’t use to do any homework on weekends! Now things are different. On Saturdays I usually do my homework in the morning and then go out with my friends. On Sundays I make my bed, do the dishes and help my mom. I miss my old weekends sometimes."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
