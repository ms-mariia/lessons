const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-impact2-quantifiers-units-7-8",
  kicker: "final test · quantifiers · public art · danger",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · quantifiers, Impact 2, Units 7–8",
  subtitle: "Three topics in one test: How much is enough?, Art in the Open, Don’t Panic! Words, grammar, speaking strategies, reading and a story.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "One minute for each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Connect the topics",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A crowded hall of a big train station" src="${IMG("station.jpg")}"><figcaption><b>A</b> · Grand Central Terminal<small>Photo: mattbuck · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Lightning in a dark sky over a town" src="${IMG("lightning.jpg")}"><figcaption><b>B</b><small>Photo: Mathias Krumbholz · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Are there <b>too many</b> people here, or is there <b>enough</b> space? Is a station a good <b>public space</b> for a <b>mural</b> or a <b>sculpture</b>? What would you put there?</li>
          <li>B: Tell me a short story: <i>I was … when the lightning <b>struck</b>.</i> Use <b>First of all, … The next thing I knew, … Suddenly, …</b></li>
          <li>React to my story with two phrases: <b>Wow! I bet that was scary!</b> · <b>So what happened then?</b></li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Art in the Open and Don’t Panic!" },

    {
      type: "match", label: "vocabulary · match", sticker: "openbook",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["mural", "a large painting on a wall"],
        ["temporary", "for a short time only"],
        ["resident", "a person who lives in a place"],
        ["take down", "remove"],
        ["disaster", "a sudden event that causes a lot of damage"],
        ["survivor", "a person who is still alive after a dangerous event"],
        ["warning", "information that something bad might happen"],
        ["escape", "get away from a dangerous place"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · word forms", sticker: "openbook",
      title: "Make the noun",
      instructions: "Write the noun with <b>-tion</b> of the word in brackets.",
      items: [
        { text: "The weather service made a [[prediction]]: heavy rain all weekend." + H("predict"), why: "predict → prediction." },
        { text: "Fire [[prevention]] starts with you: never leave a campfire burning." + H("prevent"), why: "prevent → prevention." },
        { text: "The [[evacuation]] of the town started at midnight." + H("evacuate"), why: "-ate → -ation." },
        { text: "Good [[preparation]] can save lives in an earthquake." + H("prepare"), why: "prepare → preparation." },
        { text: "The storm caused terrible [[destruction]] along the coast." + H("destroy"), why: "spelling changes: destroy → destruction." },
        { text: "Wear a helmet for [[protection]] when you climb." + H("protect"), why: "protect → protection." }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "Quantifiers · past simple, past continuous, present perfect (continuous) · someone / anywhere" },

    {
      type: "mcq", label: "grammar · mixed", sticker: "brain",
      title: "Ten choices",
      instructions: "Choose the correct option.",
      items: [
        { q: "How ___ water do we have left for the trip?", options: ["many", "much", "few"], answer: 1 },
        { q: "Don’t worry, we still have ___ minutes before the train leaves.", options: ["a few", "a little", "few"], answer: 0 },
        { q: "Very ___ people came to see the new statue — it was raining.", options: ["a few", "few", "little"], answer: 1 },
        { q: "Can you give me some ___ about the art club?", options: ["informations", "information", "an information"], answer: 1 },
        { q: "Is there ___ milk in the fridge?", options: ["some", "any", "a"], answer: 1 },
        { q: "I ___ the Bean in Chicago last summer.", options: ["have seen", "saw", "was seeing"], answer: 1 },
        { q: "The town ___ three new murals since 2020.", options: ["has painted", "painted", "was painting"], answer: 0 },
        { q: "We ___ dinner when the earthquake struck.", options: ["had", "were having", "have had"], answer: 1 },
        { q: "The firefighters are exhausted. They ___ the fire since early morning.", options: ["have fought", "have been fighting", "fought"], answer: 1 },
        { q: "I looked everywhere, but I couldn’t find my phone ___.", options: ["anywhere", "somewhere", "nowhere"], answer: 0 }
      ]
    },

    {
      type: "gapfill", label: "grammar · too / enough", sticker: "backpack",
      title: "Too or enough?",
      instructions: "Write <b>too</b>, <b>too much</b>, <b>too many</b> or <b>enough</b>.",
      items: [
        { text: "My backpack is [[too]] heavy — I can’t carry it up the mountain.", why: "too + adjective." },
        { text: "You’ve packed [[too many]] T-shirts. You only need three.", why: "too many + plural noun." },
        { text: "There isn’t [[enough]] water for everyone. We need two more bottles.", why: "enough + noun." },
        { text: "Is the tent big [[enough]] for four people?", why: "adjective + enough." }
      ]
    },

    {
      type: "dragwords", label: "speaking strategies", sticker: "megaphone",
      title: "Ask for more — and show interest",
      instructions: "Complete the dialogue. <b>Two words are extra.</b>",
      extra: ["much", "make"],
      items: [
        "LIAM: Have you seen the new sculpture in the park? — ZOE: No! What’s it [[like]]?",
        "LIAM: It’s a giant metal bird. — ZOE: How [[big]] is it?",
        "LIAM: About six meters high. — ZOE: Wow! Who [[designed]] it?",
        "LIAM: A local artist. And guess what — last night it was hit by lightning! First [[of]] all, there was a huge flash.",
        "ZOE: No [[way]]! What did you do?",
        "LIAM: The next thing I [[knew]], everyone was running out of the park.",
        "ZOE: I [[bet]] that was scary!",
        "LIAM: It was. But the bird is fine — so [[what]] happened then? The mayor called it “the bravest bird in town”!"
      ]
    },

    { type: "part", n: "04", icon: "map", title: "Reading", text: "Art after a disaster." },

    {
      type: "tf2", label: "reading · true or false", sticker: "map",
      title: "The wall that stayed",
      instructions: "Read the text. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>The wall that stayed <small style="font:500 13px var(--mono);color:var(--muted)">· a story</small></h4>
          <p>Two years ago, a tornado struck the small town of Maple Grove, Kansas. Most residents were sleeping when the warning came at 3 a.m. Many families escaped to their basements, and amazingly, there were no deaths. But the storm destroyed a lot of houses, and very few trees were left standing.</p>
          <p>Only one wall of the old fire station survived. A group of teenagers had an idea: why not turn it into a mural? They didn’t have much money, so they raised money with a bake sale and asked local artists for help. The painting was supposed to be temporary, but the town loved it, and nobody wanted to take it down.</p>
          <p>The mural shows the night of the storm — and the morning after, when neighbors were helping each other. Since then, the teenagers have been painting a new small picture on it every spring. “The wall represents our town,” says one of them. “It was hurt, but it’s still standing.”</p></div>`,
      items: [
        { q: "Most people were awake when the warning came.", answer: false, fix: ["Most residents were sleeping.", "Nobody heard the warning.", "The warning came in the afternoon."], fixAnswer: 0 },
        { q: "Nobody died in the tornado.", answer: true, fix: [], fixAnswer: 0 },
        { q: "A lot of trees were still standing after the storm.", answer: false, fix: ["All the trees were new.", "Very few trees were left standing.", "There were no trees in the town."], fixAnswer: 1 },
        { q: "The teenagers had a lot of money for the project.", answer: false, fix: ["The town paid for everything.", "They didn’t have much money, so they raised money.", "The artists paid them."], fixAnswer: 1 },
        { q: "The mural was planned as a temporary painting.", answer: true, fix: [], fixAnswer: 0 },
        { q: "The teenagers have added new pictures to the wall.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "How many money do you need for the paint?", answers: ["How much money do you need for the paint?"] },
        { wrong: "There are too much people in this elevator.", answers: ["There are too many people in this elevator."] },
        { wrong: "She isn't enough old to drive.", answers: ["She isn't old enough to drive.", "She is not old enough to drive."] },
        { wrong: "I have visited the street-art festival last year.", answers: ["I visited the street-art festival last year."] },
        { wrong: "While we walked home, it started to rain.", answers: ["While we were walking home, it started to rain."] },
        { wrong: "I've been knowing her since we were kids.", answers: ["I've known her since we were kids.", "I have known her since we were kids."] },
        { wrong: "There isn't nothing in the box.", answers: ["There isn't anything in the box.", "There is nothing in the box.", "There's nothing in the box."] },
        { wrong: "Everyone love the new mural.", answers: ["Everyone loves the new mural."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "A short story." },

    {
      type: "write", label: "writing · narrative paragraph", sticker: "pencil",
      title: "A story of survival",
      instructions: "Write <b>100–140 words</b>: a story (real or invented) about a storm, a fire or another dangerous moment. Use the past simple and the past continuous, two story phrases (First of all… / The next thing I knew… / Suddenly…), one quantifier (a few, a little, too many, enough…) and end with a message.",
      words: ["first of all", "the next thing I knew", "suddenly", "eventually", "terrified", "warning", "escape", "survivor", "disaster", "a few", "a little", "enough", "too many", "carefully", "breathe"],
      checks: [
        { label: "past continuous (was / were + -ing)", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
        { label: "two story phrases", pattern: "\\b(first of all|the next thing i knew|suddenly|eventually)\\b[\\s\\S]*\\b(first of all|the next thing i knew|suddenly|eventually)\\b" },
        { label: "a quantifier (a few / a little / enough / too many / too much)", pattern: "\\b(a few|a little|enough|too many|too much|very few|very little)\\b" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "Last summer I was hiking with my cousin in the mountains when the weather suddenly changed. First of all, the sky went dark and the wind got stronger. We were walking along a narrow path when we heard thunder. The next thing I knew, lightning struck a tree a few meters away. I was terrified, but my cousin told me to breathe and walk carefully. We didn’t have enough water, and there were too many rocks on the path to run. Eventually, we found a small cabin and waited there for an hour. When the storm passed, we walked down slowly. Now I always check the warnings before a hike — the mountains don’t forgive mistakes."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
