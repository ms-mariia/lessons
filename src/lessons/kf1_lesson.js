const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "final-egu13-15-69-72-evu42-43",
  kicker: "final test · sport · stories · travel",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · present perfect, past perfect, articles",
  subtitle: "Three topics in one test: competitive sport, books and movies, traveling light. Grammar, words, reading and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Do you remember?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A football cup trophy" src="${IMG("facup.jpg")}"><figcaption><b>A</b><small>Photo: Carlos yo · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Suitcases and bags" src="${IMG("luggage.jpg")}"><figcaption><b>B</b><small>Photo: Acabashi · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Have you ever <b>won</b> a competition? When was it? What <b>had</b> you <b>done</b> to get ready?</li>
          <li>B: How much <b>luggage</b> do you usually take on a trip? Give me some <b>advice</b> on packing.</li>
          <li>What’s the last <b>movie</b> or <b>novel</b> that surprised you? Had you read a <b>review</b> before?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Sport · books and movies · travel" },

    {
      type: "match", label: "vocabulary · match", sticker: "openbook",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["tournament", "a competition with many games or teams"],
        ["tie", "when both teams have the same score"],
        ["beat", "win against someone"],
        ["captain", "the leader of a team"],
        ["thriller", "an exciting story full of danger"],
        ["author", "a person who writes books"],
        ["review", "an article that says if a book or movie is good"],
        ["luggage", "bags and suitcases for a trip"]
      ]
    },

    {
      type: "mcq", label: "vocabulary · word choice", sticker: "openbook",
      title: "Pick the right word",
      instructions: "Choose the correct option.",
      items: [
        { q: "Our team ___ the final 3–1!", options: ["beat", "won", "scored", "defeated"], answer: 1 },
        { q: "We ___ the Tigers 2–0 last Saturday.", options: ["won", "lost", "beat", "drew"], answer: 2 },
        { q: "The match ended in a 1–1 ___.", options: ["score", "tie", "result", "final"], answer: 1 },
        { q: "She broke the world ___ in the 100 meters.", options: ["record", "result", "score", "win"], answer: 0 },
        { q: "This movie is ___ on a true story.", options: ["made", "written", "based", "put"], answer: 2 },
        { q: "I need a book for the trip. Have you read any good ___ lately?", options: ["posters", "novels", "actors", "directors"], answer: 1 },
        { q: "I don’t feel ___ going to the movies tonight.", options: ["as", "to", "for", "like"], answer: 3 },
        { q: "Could you give me some ___ about cheap hostels in Rome?", options: ["advice", "advices", "an advice", "tips of"], answer: 0 }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "Have done or did? · Had done · a / an / the / some" },

    {
      type: "mcq", label: "grammar · present perfect or past simple", sticker: "brain",
      title: "Now or then?",
      instructions: "Choose the correct option.",
      items: [
        { q: "Our team ___ the cup three times so far.", options: ["won", "has won", "had won"], answer: 1 },
        { q: "They ___ the final in 2022.", options: ["won", "have won", "had won"], answer: 0 },
        { q: "“Where’s Tyler?” — “He ___ home. He isn’t here.”", options: ["has been", "went", "has gone"], answer: 2 },
        { q: "It ___ all week — I’m so tired of this weather!", options: ["has rained", "rained", "had rained"], answer: 0 },
        { q: "When ___ the tournament start?", options: ["has", "did", "had"], answer: 1 },
        { q: "She ___ on this team since 2023.", options: ["played", "had played", "has played"], answer: 2 },
        { q: "Have you ever ___ a horror movie alone?", options: ["watched", "watch", "watching"], answer: 0 },
        { q: "Two years ago they ___ to a new stadium.", options: ["have moved", "moved", "had moved"], answer: 1 }
      ]
    },

    {
      type: "gapfill", label: "grammar · past perfect", sticker: "rewind",
      title: "The match we almost missed",
      instructions: "Write the verb in the past perfect (<b>had + V3</b>) or the past simple.",
      items: [
        { text: "When we got to the stadium, the match [[had already started]]." + H("already / start"), why: "earlier action → had already started." },
        { text: "We were late because we [[had missed|’d missed|'d missed]] the bus." + H("miss"), why: "the reason, earlier → had missed." },
        { text: "I was nervous — I [[had never seen|’d never seen|'d never seen]] a live final before." + H("never / see"), why: "before that moment → had never seen." },
        { text: "At halftime I realized I [[had left|’d left|'d left]] my ticket at home!" + H("leave"), why: "earlier → had left." },
        { text: "Luckily, the security guard [[let]] us stay." + H("let"), why: "the next event → past simple." },
        { text: "By the end of the night, our team [[had won|’d won|'d won]] the cup." + H("win"), why: "by then → had won." }
      ]
    },

    {
      type: "mcq", label: "grammar · articles and countables", sticker: "luggage",
      title: "a, an, the, some — or nothing?",
      instructions: "Choose the correct option.",
      items: [
        { q: "How much ___ are you taking?", options: ["luggages", "a luggage", "luggage"], answer: 2 },
        { q: "I need ___ advice.", options: ["some", "an", "a"], answer: 0 },
        { q: "We stayed in ___ hostel near the beach. ___ hostel was cheap but clean.", options: ["the … A", "a … The", "a … A"], answer: 1 },
        { q: "She’s ___ engineer.", options: ["a", "the", "an"], answer: 2 },
        { q: "I love ___ music, but I don’t like ___ music at this party.", options: ["– … the", "the … the", "– … –"], answer: 0 },
        { q: "There ___ a lot of traffic this morning.", options: ["were", "was", "are"], answer: 1 },
        { q: "Can I have ___ glass of water?", options: ["some", "an", "a"], answer: 2 },
        { q: "The news ___ really good!", options: ["is", "are", "were"], answer: 0 }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "NMT Task 6 style · ⏱ 5 minutes" },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "clipboard",
      title: "A trip to the final",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last spring, my cousin and I traveled to Madrid to see ___ Champions League final.", options: ["a", "the", "an", "–"], answer: 1 },
        { q: "We ___ never ___ to Spain before, so we were super excited.", options: ["have … been", "had … been", "did … go", "were … been"], answer: 1 },
        { q: "We only took two backpacks — no heavy ___.", options: ["luggage", "luggages", "a luggage", "the luggages"], answer: 0 },
        { q: "When we arrived at the stadium, thousands of fans ___ already ___.", options: ["have … arrived", "were … arriving", "had … arrived", "did … arrive"], answer: 2 },
        { q: "Our team ___ 2–1 after an incredible match.", options: ["has won", "won", "had won", "wins"], answer: 1 },
        { q: "It’s the best trip I ___!", options: ["had ever", "ever had", "have ever had", "have ever have"], answer: 2 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I have seen this movie last weekend.", answers: ["I saw this movie last weekend."] },
        { wrong: "We won them 3–0.", answers: ["We beat them 3–0.", "We beat them 3-0."] },
        { wrong: "When I arrived, the movie already started.", answers: ["When I arrived, the movie had already started."] },
        { wrong: "Can you give me an advice?", answers: ["Can you give me some advice?", "Can you give me a piece of advice?", "Can you give me advice?"] },
        { wrong: "How many luggage do you have?", answers: ["How much luggage do you have?"] },
        { wrong: "She is best player on the team.", answers: ["She is the best player on the team.", "She's the best player on the team."] },
        { wrong: "They have moved here in 2020.", answers: ["They moved here in 2020."] },
        { wrong: "The informations are wrong.", answers: ["The information is wrong."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "One unforgettable day." },

    {
      type: "write", label: "writing · an unforgettable day", sticker: "pencil",
      title: "A day I’ll never forget",
      instructions: "Write <b>80–120 words</b> about a match, a movie night or a trip you’ll never forget. What had happened before? What has changed since then?",
      words: ["won", "beat", "lost", "a tie", "tournament", "the final", "a novel", "a review", "based on", "luggage", "advice", "the best", "had already", "had never", "have ever", "since"],
      checks: [
        { label: "past perfect (had + V3)", pattern: "\\b(had|'d|’d)\\s+(never\\s+|already\\s+|just\\s+)?(\\w+ed|been|done|seen|won|lost|left|gone|made|had|taken|eaten|beaten|read|written|met|bought|forgotten)\\b" },
        { label: "present perfect (have / has + V3)", pattern: "\\b(have|has|'ve|’ve|'s|’s)\\s+(never\\s+|ever\\s+|already\\s+|just\\s+)?(\\w+ed|been|done|seen|won|lost|gone|made|had|taken|read|written|met|bought|forgotten)\\b" },
        { label: "no “an advice / luggages / informations”", pattern: "^(?![\\s\\S]*\\b(an advice|luggages|informations|advices|newses)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "Last March our school team played in the city tournament. We had trained every day for two months, but we had never played in a final before. The match was incredible. At halftime it was a 1–1 tie, and I was so nervous that I couldn’t eat. Then our captain scored, and we beat the best team in the city 2–1. It’s the best day I’ve ever had. Since then I’ve played in three more tournaments, and I’ve never felt so proud again."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
