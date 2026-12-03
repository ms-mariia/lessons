const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-impact2-units-4-6",
  kicker: "final test · journeys · extreme life · food",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · Impact 2, Units 4–6",
  subtitle: "Three units in one test: Deep Dive, Life in the Extreme, Are You Going to Eat That? Words, grammar, speaking strategies, reading and a persuasive paragraph.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "One minute for each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Connect the units",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A polar bear on the ice" src="${IMG("polarbear.jpg")}"><figcaption><b>A</b><small>Photo: Andreas Weith · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Bread and pastries in a neighborhood bakery" src="${IMG("bakery.jpg")}"><figcaption><b>B</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: How does this animal <b>tolerate</b> such <b>harsh conditions</b>? Would you go on a <b>journey</b> to the Arctic? Why / why not?</li>
          <li>B: What happens to the bread that the bakery doesn’t sell? Give two ideas to stop food <b>waste</b>.</li>
          <li>Give me one <b>suggestion</b> and one <b>strong opinion</b> about each photo.</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Units 4, 5 and 6" },

    {
      type: "match", label: "vocabulary · match", sticker: "openbook",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["set off", "start a journey"],
        ["reach", "arrive at a place, often after a long time"],
        ["attempt", "a try at something difficult"],
        ["remains", "parts of something old that are left"],
        ["bizarre", "very strange"],
        ["rare", "not common"],
        ["landfill", "a place where trash is buried"],
        ["nutritious", "full of things that are good for your body"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · word forms", sticker: "openbook",
      title: "Change the word",
      instructions: "Write the correct form of the word in brackets.",
      items: [
        { text: "Her second attempt to swim the channel was a big [[success]]." + H("succeed"), why: "noun → success." },
        { text: "Only a few people have been [[successful|successfully]] in climbing it in winter." + H("success"), why: "adjective → successful." },
        { text: "Sand, heat and a lack of water are [[typical]] of a desert." + H("type"), why: "adjective → typical." },
        { text: "Tardigrades are truly [[remarkable]] creatures." + H("remark"), why: "adjective → remarkable." },
        { text: "Ugly vegetables are just as [[nutritious]] as pretty ones." + H("nutrition"), why: "adjective → nutritious." },
        { text: "Is this mushroom [[edible]]? I don’t want to get sick." + H("eat"), why: "can be eaten → edible." }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "Past · present perfect · comparisons · future · if" },

    {
      type: "mcq", label: "grammar · mixed", sticker: "brain",
      title: "Ten choices",
      instructions: "Choose the correct option.",
      items: [
        { q: "When I was little, my grandpa ___ take me fishing every Sunday.", options: ["would", "was", "had"], answer: 0 },
        { q: "There ___ be a bakery on our street, but it closed.", options: ["would", "used to", "was used to"], answer: 1 },
        { q: "By the time the divers reached the bottom, they ___ out of air.", options: ["almost ran", "had almost run", "have almost run"], answer: 1 },
        { q: "I ___ a tardigrade, but I’d love to see one under a microscope.", options: ["have never seen", "never saw", "had never seen"], answer: 0 },
        { q: "It’s the most bizarre creature I ___.", options: ["ever saw", "have ever seen", "had ever see"], answer: 1 },
        { q: "The Atacama isn’t ___ as the Sahara.", options: ["as big", "so bigger", "bigger"], answer: 0 },
        { q: "Look at those bananas! They ___ go bad very soon.", options: ["will", "are going to", "would"], answer: 1 },
        { q: "If you ___ food in the fridge, it lasts longer.", options: ["keep", "will keep", "kept"], answer: 0 },
        { q: "If we don’t eat these leftovers tonight, they ___ bad.", options: ["go", "will go", "went"], answer: 1 },
        { q: "We ___ a food fair on Saturday — the tickets are booked.", options: ["’re going", "’re having", "will have had"], answer: 1 }
      ]
    },

    {
      type: "dragwords", label: "speaking strategies", sticker: "megaphone",
      title: "Suggest, insist, ask again",
      instructions: "Complete the dialogue. <b>Two words are extra.</b>",
      extra: ["make", "think"],
      items: [
        "EMMA: We need an idea for the school project. [[How]] about a video on food waste?",
        "JAKE: Good idea! Why [[don’t]] we film the cafeteria at lunch?",
        "EMMA: Or we [[could]] interview the cooks.",
        "JAKE: [[Shall]] we ask Ms. Parker for permission first?",
        "EMMA: Yes. And I’m [[absolutely]] sure people will be shocked by the numbers.",
        "JAKE: There’s no [[way]] they’ll believe it’s 30%!",
        "EMMA: Sorry, could you [[say]] that again? It’s so noisy here.",
        "JAKE: I said 30%! Let’s [[start]] tomorrow."
      ]
    },

    { type: "part", n: "04", icon: "map", title: "Reading", text: "A journey in harsh conditions." },

    {
      type: "tf2", label: "reading · true or false", sticker: "map",
      title: "Across the ice",
      instructions: "Read the text. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>Across the ice <small style="font:500 13px var(--mono);color:var(--muted)">· a story</small></h4>
          <p>Two friends, Ava and Lucas, set off on a 60-day journey across the frozen north of Canada. Nobody had made the trip on skis without help from planes or dogs, and many experts thought it was impossible.</p>
          <p>The conditions were harsh: temperatures of –40 °C, strong winds and almost no daylight in the first weeks. Each of them pulled a sled of 90 kilos with food, a tent and fuel. Their meals were not exciting — dried meat, nuts and chocolate — but they were very nutritious, and they didn’t waste a single bite.</p>
          <p>On day 41 they nearly gave up when Lucas hurt his knee. They rested for two days and then continued, more slowly. Finally, on day 63, they reached the small town at the end of their route. Unfortunately, they were three days late, but their attempt was a success: they were the first to do it.</p></div>`,
      items: [
        { q: "Other people had done the same trip before.", answer: false, fix: ["Nobody had done it without help before.", "They did it with dogs.", "Planes carried them part of the way."], fixAnswer: 0 },
        { q: "The weather was very harsh.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Their food was delicious and exciting.", answer: false, fix: ["They didn’t take any food.", "It wasn’t exciting, but it was very nutritious.", "They threw a lot of food away."], fixAnswer: 1 },
        { q: "They almost gave up because of an injury.", answer: true, fix: [], fixAnswer: 0 },
        { q: "They reached the town on day 60.", answer: false, fix: ["They reached it on day 41.", "They never reached it.", "They reached it on day 63."], fixAnswer: 2 },
        { q: "Their attempt was successful.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "We would live in a small village when I was a kid.", answers: ["We used to live in a small village when I was a kid."] },
        { wrong: "I have seen a polar bear at the zoo last year.", answers: ["I saw a polar bear at the zoo last year."] },
        { wrong: "When we arrived, the boat already left.", answers: ["When we arrived, the boat had already left."] },
        { wrong: "This desert is as hot than the Sahara.", answers: ["This desert is as hot as the Sahara."] },
        { wrong: "If it will snow, we'll stay home.", answers: ["If it snows, we'll stay home.", "If it snows, we will stay home."] },
        { wrong: "How about to go to the farmers' market?", answers: ["How about going to the farmers' market?"] },
        { wrong: "These plants can tolerate a lack of waters.", answers: ["These plants can tolerate a lack of water."] },
        { wrong: "Although it was cold, but we swam in the lake.", answers: ["Although it was cold, we swam in the lake.", "It was cold, but we swam in the lake."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "A persuasive paragraph." },

    {
      type: "write", label: "writing · persuasive paragraph", sticker: "pencil",
      title: "Make me agree",
      instructions: "Write <b>100–140 words</b>. Choose one: <b>Supermarkets should sell ugly fruit and vegetables at half price</b> OR <b>Schools should take students on a trip to an extreme environment</b>. Give at least two reasons, use one contrast word (but, however, although) and finish with a strong opinion.",
      words: ["first of all", "another reason", "for example", "however", "although", "but", "I’m absolutely sure", "there’s no way", "waste", "edible", "nutritious", "landfill", "harsh", "conditions", "journey", "remarkable"],
      checks: [
        { label: "two reasons (first of all / another reason / also)", pattern: "\\b(first of all|firstly|first|another reason|secondly|also|in addition)\\b[\\s\\S]*\\b(another reason|secondly|also|in addition|finally)\\b" },
        { label: "a contrast word (but / however / although)", pattern: "\\b(but|however|although|even though)\\b" },
        { label: "a strong opinion", pattern: "(absolutely|definitely|there's no way|there’s no way|i strongly|i'm sure|i’m sure|i totally)" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "I’m absolutely sure that supermarkets should sell ugly fruit and vegetables at half price. First of all, ugly carrots are just as nutritious and tasty as pretty ones. If stores reject them, farmers throw them away and they end up in a landfill. Another reason is money: many families can’t afford fresh food, and cheaper vegetables would help them eat better. Some people say shoppers won’t buy strange-looking fruit. However, when supermarkets in some countries tried this, the boxes of ugly produce sold out quickly. There’s no way we can keep wasting a third of our food. Half price for ugly fruit is a small change that could make a huge difference."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
