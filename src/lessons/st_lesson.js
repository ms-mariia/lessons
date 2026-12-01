const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "strange-tales-impact2-u5-6-review",
  kicker: "extreme life · food waste · flash fiction",
  titleHTML: 'Strange <em>tales</em>',
  title: "Strange tales",
  subtitle: "Two units, one big question: could we ever grow food in the harshest places? Review the words and grammar — then write a very short, very strange story.",
  stickers: ["shooting-star", "pencil"],
  confetti: ["shooting-star", "sparkles", "star", "pencil", "crystal"],

  sections: [

    /* ================= 1 · CONNECT IDEAS ================= */
    { type: "part", n: "01", icon: "crystal", title: "Connect ideas", text: "Unit 5: life in extreme places. Unit 6: food and waste. How are they connected?" },

    {
      type: "rule", label: "warm-up · story starters", sticker: "crystal",
      title: "Every picture is a story",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Lightning in a dark night sky" src="${IMG("lightning.jpg")}"><figcaption><b>A</b><small>Photo: Mathias Krumbholz · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Two people walking across a field in the morning mist" src="${IMG("fog.jpg")}"><figcaption><b>B</b><small>Photo: Abdul Momin · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A broken glass door at the end of a corridor" src="${IMG("brokenglass.jpg")}"><figcaption><b>C</b><small>Photo: Trougnouf · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Do you think it will <b>ever</b> be possible to grow food in extreme environments — deserts, the Arctic, even Mars? Why / why not?</li>
          <li>Which unit word comes to mind for each photo? <i>harsh, bizarre, remarkable, rotten, a lack of…</i></li>
          <li>Choose one photo. Give me the <b>first sentence</b> of a story about it.</li>
        </ol>`
    },

    /* ================= 2 · WORDS ================= */
    { type: "part", n: "02", icon: "openbook", title: "Words from two units", text: "Life in the Extreme + Are You Going to Eat That?" },

    {
      type: "gapfill", label: "vocabulary · units 5–6", sticker: "openbook",
      title: "Farming on Mars?",
      instructions: "Read the article and write one word in each gap. Use the hints.",
      items: [
        { text: "Could we ever grow food on Mars? The [[conditions]] there are extremely harsh." + H("c… = temperature, water, light in a place"), why: "conditions." },
        { text: "It’s freezing at night, and there is a total [[lack]] of water." + H("a l… of = not having"), why: "a lack of." },
        { text: "Scientists are looking for plants that can [[tolerate|handle]] the cold." + H("t… / h… = deal with something difficult"), why: "tolerate = handle." },
        { text: "Some plants don’t just survive in tough places — they [[thrive]]." + H("grow and do very well"), why: "thrive." },
        { text: "Tiny tardigrades are [[remarkable]] creatures: they can live even in space." + H("r… = extraordinary"), why: "remarkable." },
        { text: "Life can [[exist]] in places that look completely dead." + H("e… = live, be real"), why: "exist." },
        { text: "Back on Earth, we [[waste]] about a third of all the food we grow." + H("w… = use badly, lose"), why: "waste." },
        { text: "Supermarkets often [[reject]] fruit that looks strange." + H("r… = refuse to accept"), why: "reject." },
        { text: "But ugly carrots are just as [[nutritious]] as pretty ones." + H("n… = full of good things for your body"), why: "nutritious." },
        { text: "Most of the food that goes to a landfill is still [[edible]]." + H("e… = safe to eat"), why: "edible." }
      ]
    },

    /* ================= 3 · GRAMMAR ================= */
    { type: "part", n: "03", icon: "brain", title: "Grammar mix", text: "Present perfect · as … as · the future · if · past perfect · would" },

    {
      type: "rule", label: "grammar · quick reminder", sticker: "brain",
      title: "Six tools, one page",
      html: `
        <div class="ff">
          <div><b class="t">present perfect</b>experience, no time: <i>I<b>’ve never seen</b> a tardigrade.</i> · <i>the most bizarre thing I<b>’ve ever eaten</b></i></div>
          <div><b class="t">as … as</b><i>Ugly carrots are <b>just as</b> nutritious <b>as</b> pretty ones.</i> · <i>It isn’t <b>as</b> cold <b>as</b> the Arctic.</i></div>
          <div><b class="t">the future</b><b>going to</b> = plan / I can see it · <b>will</b> = prediction, quick decision · <b>present continuous</b> = arrangement</div>
          <div><b class="t">if</b>always true: <i>If you <b>heat</b> ice, it <b>melts</b>.</i> · real future: <i>If we <b>don’t eat</b> it, it<b>’ll go</b> bad.</i> (no will after if)</div>
          <div><b class="t">past perfect</b>the earlier past: <i>When I got home, my brother <b>had</b> already <b>eaten</b> my pizza.</i></div>
          <div><b class="t">used to / would</b>old habits: <i>When I was a kid, I <b>would</b> / <b>used to</b> climb trees every day.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar mix · choose", sticker: "brain",
      title: "Twelve quick choices",
      instructions: "Choose the correct option.",
      items: [
        { q: "I ___ a snake in real life. Have you?", options: ["have never seen", "never saw", "had never see"], answer: 0 },
        { q: "It’s the most bizarre creature I ___.", options: ["have ever seen", "ever saw", "had ever see"], answer: 0 },
        { q: "Ugly carrots are ___ tasty as pretty ones.", options: ["just as", "as just", "so"], answer: 0 },
        { q: "This summer wasn’t ___ last summer.", options: ["as hot than", "as hot as", "so hot than"], answer: 1 },
        { q: "Look at those black bananas! They ___ go bad very soon.", options: ["will", "are going to", "are going"], answer: 1 },
        { q: "We ___ a food fair on Saturday — the tickets are booked.", options: ["’re having", "will have", "have"], answer: 0 },
        { q: "If you ___ hungry, don’t go grocery shopping.", options: ["will be", "are", "would be"], answer: 1 },
        { q: "If we don’t eat these leftovers tonight, they ___ bad.", options: ["went", "will go", "had gone"], answer: 1 },
        { q: "If you heat ice, it ___.", options: ["melts", "will melt", "melted"], answer: 0 },
        { q: "When we arrived, the show ___.", options: ["has already started", "already starts", "had already started"], answer: 2 },
        { q: "When I was little, my grandpa ___ take me fishing every summer.", options: ["would", "was", "had"], answer: 0 },
        { q: "I think people ___ eat insects in the future.", options: ["are", "will", "would"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I have seen this documentary last week.", answers: ["I saw this documentary last week."] },
        { wrong: "It's the most remarkable place I ever visited.", answers: ["It's the most remarkable place I've ever visited.", "It's the most remarkable place I have ever visited.", "It is the most remarkable place I have ever visited."] },
        { wrong: "Ugly food is as nutritious than pretty food.", answers: ["Ugly food is as nutritious as pretty food."] },
        { wrong: "If it will rain, we'll stay at home.", answers: ["If it rains, we'll stay at home.", "If it rains, we will stay at home."] },
        { wrong: "This bag is so heavy! — Wait, I'm going to carry it for you.", answers: ["This bag is so heavy! — Wait, I'll carry it for you.", "This bag is so heavy! — Wait, I will carry it for you.", "Wait, I'll carry it for you."] },
        { wrong: "These creatures tolerate high heat and thrives in hot springs.", answers: ["These creatures tolerate high heat and thrive in hot springs."] },
        { wrong: "There is a lack of waters in the desert.", answers: ["There is a lack of water in the desert."] },
        { wrong: "When I got home, my brother already ate my pizza.", answers: ["When I got home, my brother had already eaten my pizza."] }
      ]
    },

    /* ================= 4 · TALK ================= */
    { type: "part", n: "04", icon: "megaphone", title: "Strong opinions", text: "Say it strongly — and ask me to repeat if you didn’t catch it." },

    {
      type: "wheel", label: "speaking · strong opinions", sticker: "megaphone",
      title: "Spin and react",
      start: "Spin and react with a strong opinion: I’m absolutely sure… / There’s no way… / I totally disagree… Then I’ll challenge you. If you don’t catch something, ask: Sorry, could you say that again?",
      items: [
        { icon: "🥕", short: "ugly fruit", q: "“Ugly fruit and vegetables should be cheaper.”" },
        { icon: "🏫", short: "cafeteria", q: "“Schools should not let students throw food away.”" },
        { icon: "🚀", short: "Mars", q: "“Humans will live on Mars in 50 years.”" },
        { icon: "🦓", short: "zoos", q: "“Zoos are the best place to see rare creatures.”" },
        { icon: "🦗", short: "insects", q: "“Eating insects is the future.”" },
        { icon: "🧗", short: "extreme sports", q: "“Extreme sports should be banned for teenagers.”" },
        { icon: "🛒", short: "supermarkets", q: "“Supermarkets should give leftover food away for free.”" },
        { icon: "🐙", short: "bizarre animals", q: "“Bizarre animals are more interesting than cute ones.”" }
      ]
    },

    /* ================= 5 · FLASH FICTION ================= */
    { type: "part", n: "05", icon: "shooting-star", title: "Express yourself: flash fiction", text: "A whole story in under 300 words." },

    {
      type: "mcq", label: "reading · a flash fiction story", sticker: "shooting-star",
      title: "The Last Strawberry",
      instructions: `Read the story. Then answer the questions.
        <div class="story"><span class="words">165 words</span><h4>The Last Strawberry</h4><span class="by">a flash fiction story</span>
          <p>On Mars, nothing thrives. The conditions are too harsh: freezing nights, red dust everywhere and a total lack of water. But in Greenhouse 3, Ava had done the impossible. After 214 days, her strawberry plant had produced one fruit — small, bright red and perfectly edible.</p>
          <p>Nobody on the base had eaten fresh food for months. Breakfast, lunch and dinner were the same gray paste: nutritious, the scientists said, and terrible. Ava wasn’t going to waste this. Tonight, she decided, she would cut the strawberry into twelve tiny pieces, one for every person on the base.</p>
          <p>At 6 p.m. she opened the greenhouse door. The plant was there. The leaves were there. The strawberry wasn’t.</p>
          <p>Then she heard it — a quiet, happy sound under the table. Something small, blue and lumpy was sitting in the red dust, with red juice all over its face. It looked up at her with three shining eyes.</p>
          <p>“Well,” Ava whispered, “I guess life on Mars exists after all.”</p>
        </div>`,
      items: [
        { q: "Why was the strawberry so special?", options: ["It was the biggest strawberry ever grown.", "Nobody on the base had eaten fresh food for months.", "It was Ava’s birthday present."], answer: 1 },
        { q: "What was Ava’s plan?", options: ["To eat it alone at night.", "To sell it to the scientists.", "To share it with everyone on the base."], answer: 2 },
        { q: "Which sentence builds the suspense?", options: ["“The plant was there. The leaves were there. The strawberry wasn’t.”", "“Breakfast, lunch and dinner were the same gray paste.”", "“On Mars, nothing thrives.”"], answer: 0 },
        { q: "Who ate the strawberry?", options: ["One of the scientists.", "A strange creature.", "Ava, by mistake."], answer: 1 },
        { q: "What is the twist at the end?", options: ["Ava is not really on Mars.", "The strawberry was never real.", "There is life on Mars — the thing everyone thought was impossible."], answer: 2 }
      ]
    },

    {
      type: "rule", label: "writing · how flash fiction works", sticker: "pencil",
      title: "Small story, big punch",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>A strong first line.</b> Throw the reader straight into the world: <i>On Mars, nothing thrives.</i></p></div>
          <div class="ln"><b class="dot">2</b><p><b>One moment, one problem, one or two characters.</b> No time for long introductions.</p></div>
          <div class="ln"><b class="dot">3</b><p><b>Show, don’t tell.</b> Not <i>She was shocked</i> — but <i>The strawberry wasn’t.</i> Short sentences = suspense.</p></div>
          <div class="ln"><b class="dot">4</b><p><b>A twist or an open ending.</b> Surprise the reader — or let them guess what happens next.</p></div>
        </div>
        <div class="ff">
          <div><b class="t">past tenses</b>past simple for the action · past continuous for the background · <b>had done</b> for the earlier past · <b>was going to / would</b> for plans in the past</div>
          <div><b class="t">story verbs</b>whisper · stare · freeze · grab · rush · crawl · gasp · shiver — better than <i>say, look, go</i></div>
        </div>`
    },

    {
      type: "sort", label: "show or tell?", sticker: "eye",
      title: "Show, don’t tell",
      instructions: "Is the writer <b>telling</b> us the feeling — or <b>showing</b> it?",
      categories: [
        { name: "telling", words: ["She was scared.", "He was very angry.", "The room was cold.", "Ava was happy."] },
        { name: "showing", words: ["Her hands were shaking.", "He slammed the door and didn’t say a word.", "She could see her breath in the air.", "Ava laughed and danced around the greenhouse."] }
      ]
    },

    /* ================= 6 · SPEED ================= */
    { type: "part", n: "06", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "V3", prompt: "see →", answers: ["seen"] },
        { cue: "V3", prompt: "eat →", answers: ["eaten"] },
        { cue: "V3", prompt: "throw →", answers: ["thrown"] },
        { cue: "V3", prompt: "grow →", answers: ["grown"] },
        { cue: "synonym", prompt: "tolerate = h…", answers: ["handle"] },
        { cue: "synonym", prompt: "creature = a…", answers: ["animal"] },
        { cue: "synonym", prompt: "remarkable = e…", answers: ["extraordinary"] },
        { cue: "opposite", prompt: "fresh ↔ r…", answers: ["rotten"] },
        { cue: "opposite", prompt: "increase ↔ d…", answers: ["decrease"] },
        { cue: "if + present", prompt: "If it ___ (rain), we’ll stay in.", answers: ["rains"] },
        { cue: "past perfect", prompt: "When I arrived, they ___ (leave).", answers: ["had left", "had already left"] },
        { cue: "plan", prompt: "I’ve decided: I ___ (cook) tonight.", answers: ["'m going to cook", "am going to cook", "i'm going to cook", "i am going to cook"] }
      ]
    },

    /* ================= 7 · WRITING ================= */
    { type: "part", n: "07", icon: "pencil", title: "Your strange tale", text: "Mission: an unusual environment, creature or food." },

    {
      type: "write", label: "writing · flash fiction", sticker: "pencil",
      title: "Write a flash fiction story",
      instructions: "Write a story of <b>120–200 words</b>. Choose a topic: <b>an unusual environment or creature</b> or <b>an unusual food</b>. Give it a title. Start with a strong first line, show (don’t tell) and end with a twist or an open ending.",
      words: ["harsh", "conditions", "a lack of", "thrive", "tolerate", "remarkable", "bizarre", "creature", "exist", "edible", "rotten", "nutritious", "waste", "leftovers", "whispered", "stared", "froze", "grabbed", "gasped"],
      checks: [
        { label: "past perfect (had + V3)", pattern: "\\bhad\\s+(\\w+ed|been|done|seen|eaten|grown|thrown|gone|made|found|taken|left|known|become|given|written|fallen|forgotten|hidden)\\b" },
        { label: "past continuous (was / were + -ing)", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
        { label: "a line of dialogue in quotes", pattern: "[\"“][^\"”]{3,}[\"”]" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 10 sentences", sentences: 10 }
      ],
      sample: "The Fridge\n\nThe fridge had been closed for three weeks. Nobody in the dorm wanted to open it. Then one night, while everyone was sleeping, Leo heard a strange noise from the kitchen — a soft, wet sound, like someone chewing. He grabbed his phone and walked down the dark corridor. The fridge door was open. The light was on. The leftovers from the party were gone: the pizza, the rotten salad, even the old cheese. On the top shelf sat a small green creature with a very round stomach. It stared at Leo. Leo stared back. “Thank you,” the creature said politely. “Nobody has fed me this well for years.” Then it closed the door from the inside."
    },

    /* ================= 8 · SELF-CHECK ================= */
    { type: "part", n: "08", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
