const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-egu1-4-19-23-73-78",
  kicker: "final test · the world · places · my life right now",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · articles, place names, present and future",
  subtitle: "Three topics in one test: the sky and the world, places on the map, your life right now. Grammar, words, exam tasks and writing.",
  stickers: ["map", "clipboard"],
  confetti: ["map", "star", "sparkles", "check", "trophy"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Where in the world?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A camel in the Gobi Desert" src="${IMG("camel.jpg")}"><figcaption><b>A</b><small>Photo: Bernard Gagnon · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Lightning in a dark night sky" src="${IMG("lightning.jpg")}"><figcaption><b>B</b><small>Photo: Mathias Krumbholz · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Where is <b>the</b> Gobi Desert? Name three deserts, mountains or seas — with or without <b>the</b>?</li>
          <li>B: Are you afraid of storms? What do you usually do when there’s lightning in <b>the</b> sky?</li>
          <li>What are you doing these days? What are you going to do this summer?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "The world · places · my life right now" },

    {
      type: "match", label: "vocabulary · match", sticker: "map",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["the Arctic", "the very cold area around the North Pole"],
        ["a desert", "a very dry place with sand or rocks"],
        ["a canal", "a river that people have built"],
        ["a continent", "a very big piece of land, like Asia"],
        ["an orbit", "the path of a planet around the sun"],
        ["the elderly", "old people as a group"],
        ["catch up", "talk and share news after a long time"],
        ["run late", "be behind your plan or schedule"]
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 style · words in a text", sticker: "clipboard",
      title: "My life right now",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "These days I ___ most of my free time with my friends.", options: ["pass", "spend", "take", "use"], answer: 1 },
        { q: "We often ___ out at the mall after school.", options: ["go", "stay", "hang", "sit"], answer: 2 },
        { q: "I’m always ___ late for school because of the traffic.", options: ["running", "going", "walking", "being"], answer: 0 },
        { q: "I still can’t make ___ my mind about university.", options: ["out", "off", "in", "up"], answer: 3 },
        { q: "My parents want me to ___ to a university in Kyiv.", options: ["apply", "ask", "enter for", "join"], answer: 0 },
        { q: "Whatever happens, I’ll keep you ___!", options: ["sent", "posted", "written", "told"], answer: 1 }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "the or no the? · present and future" },

    {
      type: "mcq", label: "grammar · articles and place names", sticker: "map",
      title: "the — or nothing?",
      instructions: "Choose the correct option.",
      items: [
        { q: "___ moon looks huge tonight.", options: ["A", "The", "–"], answer: 1 },
        { q: "What time do you usually go to ___ bed?", options: ["–", "the", "a"], answer: 0 },
        { q: "My mom went to ___ school to talk to my teacher.", options: ["–", "a", "the"], answer: 2 },
        { q: "___ dogs are smarter than cats, I think.", options: ["–", "The", "A"], answer: 0 },
        { q: "___ dogs next door bark all night!", options: ["–", "The", "A"], answer: 1 },
        { q: "We swam in ___ Black Sea.", options: ["–", "a", "the"], answer: 2 },
        { q: "My dream is to climb ___ Mount Everest.", options: ["–", "the", "a"], answer: 0 },
        { q: "They live in ___ Netherlands.", options: ["–", "the", "a"], answer: 1 },
        { q: "We should do more to help ___ elderly.", options: ["the", "–", "an"], answer: 0 },
        { q: "Let’s meet in ___ Central Park.", options: ["the", "a", "–"], answer: 2 }
      ]
    },

    {
      type: "mcq", label: "grammar · present and future", sticker: "calendar",
      title: "Now, always or next?",
      instructions: "Choose the correct option.",
      items: [
        { q: "Listen! Someone ___ the piano.", options: ["plays", "is playing", "will play"], answer: 1 },
        { q: "Water ___ at 100 °C.", options: ["boils", "is boiling", "will boil"], answer: 0 },
        { q: "Sorry, I ___ what you mean.", options: ["am not understanding", "won’t understand", "don’t understand"], answer: 2 },
        { q: "The train ___ at 7:40 tomorrow. It’s on the timetable.", options: ["leaves", "left", "has left"], answer: 0 },
        { q: "I ___ my grandma on Sunday. It’s all arranged.", options: ["visit", "’m visiting", "’ll visit"], answer: 1 },
        { q: "Look at those black clouds! It ___ rain.", options: ["will", "rains", "’s going to"], answer: 2 },
        { q: "“The phone’s ringing.” — “I ___ it.”", options: ["’ll get", "’m getting", "get"], answer: 0 },
        { q: "Text me as soon as you ___ home.", options: ["will get", "get", "are getting"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "NMT Task 6 style · ⏱ 5 minutes" },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "clipboard",
      title: "A postcard from the mountains",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the postcard. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Hi! Greetings from ___ Carpathians!", options: ["a", "the", "–", "an"], answer: 1 },
        { q: "We ___ in a small wooden house this week.", options: ["stay", "stayed", "’re staying", "’ve stayed"], answer: 2 },
        { q: "Yesterday we climbed ___ Hoverla, the highest mountain in Ukraine.", options: ["–", "the", "a", "an"], answer: 0 },
        { q: "The view from the top was ___ beautiful view I’ve ever seen.", options: ["more", "the most", "most", "a most"], answer: 1 },
        { q: "Tomorrow we ___ a boat trip on a mountain lake — Dad has already booked it.", options: ["take", "took", "would take", "’re taking"], answer: 3 },
        { q: "I think I ___ come back here next summer!", options: ["will", "am", "would", "going"], answer: 0 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I go to the bed at eleven.", answers: ["I go to bed at eleven."] },
        { wrong: "The life is beautiful.", answers: ["Life is beautiful."] },
        { wrong: "My cousin lives in the Italy.", answers: ["My cousin lives in Italy."] },
        { wrong: "The Mount Everest is in Asia.", answers: ["Mount Everest is in Asia."] },
        { wrong: "I'm knowing the answer.", answers: ["I know the answer."] },
        { wrong: "Look! It snows!", answers: ["Look! It's snowing!", "Look! It is snowing!"] },
        { wrong: "I will meet Chloe at 6 tomorrow — we booked a table.", answers: ["I'm meeting Chloe at 6 tomorrow — we booked a table.", "I am meeting Chloe at 6 tomorrow — we booked a table.", "I'm meeting Chloe at 6 tomorrow - we booked a table."] },
        { wrong: "If it will rain, we'll stay home.", answers: ["If it rains, we'll stay home.", "If it rains, we will stay home."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "A place I want to see." },

    {
      type: "write", label: "writing · a place I want to see", sticker: "pencil",
      title: "A place I want to see",
      instructions: "Write <b>80–120 words</b>. Which place in the world do you want to visit? Name at least <b>3 real places</b> (cities, mountains, seas, buildings — with or without <b>the</b>). What are you doing these days to get ready? What are you going to do there?",
      words: ["the", "going to", "will", "I’m", "these days", "at the moment", "I think", "I hope", "desert", "mountains", "the sea", "a continent", "the elderly", "catch up", "make up my mind"],
      checks: [
        { label: "going to", pattern: "\\bgoing to\\b" },
        { label: "will / ’ll", pattern: "(\\bwill\\b|'ll\\b|’ll\\b)" },
        { label: "present continuous", pattern: "\\b(am|is|are|'m|’m|'s|’s|'re|’re)\\s+\\w+ing\\b" },
        { label: "no “the Italy / the Mount … / the Lake …”", pattern: "^(?![\\s\\S]*\\bthe\\s+(italy|france|spain|ukraine|japan|mount|lake|central park|kyiv|paris|london|rome)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "I’ve always wanted to visit Japan. These days I’m watching a lot of Japanese vlogs and I’m learning a few words. I’m going to spend a week in Tokyo first. I want to see the Tokyo Skytree and walk along the Sumida River at night. Then I’m going to take a train to Mount Fuji. I hope the sky will be clear, because the view must be amazing. I think I’ll also try a hot spring in the mountains. It won’t be cheap, so I’m saving money right now!"
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
