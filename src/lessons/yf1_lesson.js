const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "final-egiu18-20-25-28-evu16-17",
  kicker: "final test · then and now · the week ahead · home",
  titleHTML: 'Final <em>test</em>',
  title: "Final test · present perfect vs past, future forms, homes",
  subtitle: "Three topics in one test: then and now, the week ahead, a room with a view. Words, grammar, exam tasks and writing.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Warm-up", text: "Talk for one minute about each photo." },

    {
      type: "rule", label: "speaking · one minute each", sticker: "speech",
      title: "Do you remember?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A city street with apartments and balconies above stores" src="${IMG("castro.jpg")}"><figcaption><b>A</b><small>Photo: Dllu · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A big breakfast with eggs, beans and sausages" src="${IMG("breakfast.jpg")}"><figcaption><b>B</b><small>Photo: Acabashi · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Would you like to live <b>downtown</b> or <b>on the outskirts</b>? How long <b>have</b> you <b>lived</b> in your home?</li>
          <li>B: What <b>are</b> you <b>doing</b> this weekend? Are you going to <b>stay in</b> or <b>go out</b>?</li>
          <li>When did you last <b>have a late night</b>? Do you ever <b>take a nap</b>?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "openbook", title: "Words", text: "Daily life · homes" },

    {
      type: "match", label: "vocabulary · match", sticker: "openbook",
      title: "Match the words",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["stay in", "not go out in the evening"],
        ["take a nap", "sleep for a short time in the day"],
        ["get takeout", "buy food from a restaurant to eat at home"],
        ["fall asleep", "start to sleep"],
        ["on the outskirts", "at the edge of a city"],
        ["rent", "pay money every month to live in a place"],
        ["elevator", "it takes you up and down in a building"],
        ["has character", "is interesting and different"]
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 style · words in a text", sticker: "clipboard",
      title: "Moving downtown",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "Last year my family moved from a house on the outskirts to an apartment ___.", options: ["downtown", "uptown", "inside", "central"], answer: 0 },
        { q: "We live on the top ___, so the view is amazing.", options: ["stair", "level", "floor", "flat"], answer: 2 },
        { q: "The building is old, but it has a lot of ___.", options: ["personality", "character", "style of", "nature"], answer: 1 },
        { q: "There’s no ___, so we take the stairs every day — great exercise!", options: ["lift up", "escalator", "elevator", "ladder"], answer: 2 },
        { q: "We don’t own the apartment — we ___ it.", options: ["rent", "borrow", "lend", "hire"], answer: 0 },
        { q: "On Fridays we usually stay ___ and get takeout.", options: ["home in", "on", "at", "in"], answer: 3 }
      ]
    },

    { type: "part", n: "03", icon: "brain", title: "Grammar", text: "Then and now · the week ahead" },

    {
      type: "mcq", label: "grammar · present perfect or past simple", sticker: "rewind",
      title: "How long? When?",
      instructions: "Choose the correct option.",
      items: [
        { q: "We ___ in this apartment since 2021.", options: ["live", "have lived", "lived"], answer: 1 },
        { q: "We ___ here three years ago.", options: ["moved", "have moved", "move"], answer: 0 },
        { q: "I’ve known my best friend ___ ten years.", options: ["since", "ago", "for"], answer: 2 },
        { q: "How long ___ your phone?", options: ["do you have", "have you had", "did you have"], answer: 1 },
        { q: "When ___ learning English?", options: ["did you start", "have you started", "do you start"], answer: 0 },
        { q: "Our neighbors ___ last week. Now the apartment is empty.", options: ["have left", "leave", "left"], answer: 2 },
        { q: "I ___ my keys! I can’t find them anywhere.", options: ["have lost", "lose", "was losing"], answer: 0 },
        { q: "My grandparents have had this cottage ___ 1995.", options: ["for", "since", "ago"], answer: 1 }
      ]
    },

    {
      type: "mcq", label: "grammar · future forms", sticker: "calendar",
      title: "The week ahead",
      instructions: "Choose the correct option.",
      items: [
        { q: "I ___ my cousin on Saturday. We’ve already bought the tickets.", options: ["’ll meet", "’m meeting", "meet"], answer: 1 },
        { q: "The train ___ at 6:15 tomorrow morning.", options: ["leaves", "is going to leave", "will leaving"], answer: 0 },
        { q: "I’ve decided: I ___ a new desk for my room.", options: ["’ll buy", "buy", "’m going to buy"], answer: 2 },
        { q: "“I’m so hungry!” — “I ___ you a sandwich.”", options: ["’ll make", "’m making", "make"], answer: 0 },
        { q: "Look at the sky! It ___ snow.", options: ["will", "’s going to", "snows"], answer: 1 },
        { q: "I think it ___ a great party.", options: ["will be", "is being", "is"], answer: 0 },
        { q: "What ___ you doing on Friday evening?", options: ["do", "will", "are"], answer: 2 },
        { q: "Call me when you ___ home.", options: ["will get", "get", "are getting"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "clipboard", title: "Exam practice", text: "NMT Task 3 + Task 6" },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "In our building",
      instructions: `<span class="timer-note">⏱ 7 minutes</span><br>Read the texts. Match choices (A–H) to (1–6). There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>Someone is looking for a person to share an apartment.</div>
          <div><b>B</b>The elevator will not work for a short time.</div>
          <div><b>C</b>People are selling things before they leave.</div>
          <div><b>D</b>Residents must be quiet at certain times.</div>
          <div><b>E</b>Someone has found something.</div>
          <div><b>F</b>There is a new place for bikes.</div>
          <div><b>G</b>The building is looking for a new manager.</div>
          <div><b>H</b>A party is planned for everyone in the building.</div>
        </div>`,
      items: [
        { q: N("ROOMMATE WANTED", "Big sunny room in a 2-bedroom apartment downtown. $450 a month. Non-smokers only."), options: L8, answer: 0 },
        { q: N("PLEASE NOTE", "Repairs on Thursday from 9 a.m. to 1 p.m. Please use the stairs."), options: L8, answer: 1 },
        { q: N("EVERYTHING MUST GO!", "We’re moving to Lviv. Sofa, lamps, books and a coffee table — all cheap. Apt. 12, Saturday."), options: L8, answer: 2 },
        { q: N("NIGHT RULES", "No loud music after 10 p.m. Your neighbors need their sleep!"), options: L8, answer: 3 },
        { q: N("KEYS", "A set of keys with a blue key ring was left near the mailboxes. Ask at apartment 3."), options: L8, answer: 4 },
        { q: N("ROOFTOP SUMMER EVENING", "Bring a snack and meet your neighbors on the roof, Friday at 7. Music and lemonade on us!"), options: L8, answer: 7 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "Our new home",
      instructions: `<span class="timer-note">⏱ 5 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap.`,
      items: [
        { q: "My family ___ in our new apartment for six months now.", options: ["lives", "lived", "has lived", "is living"], answer: 2 },
        { q: "We ___ here last summer, right before school started.", options: ["have moved", "moved", "move", "had move"], answer: 1 },
        { q: "Since then, I ___ a lot of new friends in the building.", options: ["made", "make", "was making", "have made"], answer: 3 },
        { q: "This weekend we ___ a party for our neighbors — the invitations are ready!", options: ["are having", "have", "will have had", "had"], answer: 0 },
        { q: "If the weather ___ good, we’ll have it on the roof.", options: ["will be", "is", "was", "would be"], answer: 1 },
        { q: "I think it ___ the best party of the year!", options: ["is being", "will be", "was", "has been"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I live here since 2020.", answers: ["I have lived here since 2020.", "I've lived here since 2020."] },
        { wrong: "We have moved here two years ago.", answers: ["We moved here two years ago."] },
        { wrong: "I know her for five years.", answers: ["I have known her for five years.", "I've known her for five years."] },
        { wrong: "I will meet Ashley tomorrow at 5 — it's all planned.", answers: ["I'm meeting Ashley tomorrow at 5 — it's all planned.", "I am meeting Ashley tomorrow at 5 — it's all planned.", "I'm meeting Ashley tomorrow at 5 - it's all planned."] },
        { wrong: "If it will rain, I'll stay in.", answers: ["If it rains, I'll stay in.", "If it rains, I will stay in."] },
        { wrong: "We live on the top flour.", answers: ["We live on the top floor."] },
        { wrong: "Our apartment has a beautiful view to the park.", answers: ["Our apartment has a beautiful view of the park."] },
        { wrong: "I usually fall sleep at midnight.", answers: ["I usually fall asleep at midnight."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "My home and my week." },

    {
      type: "write", label: "writing · my home", sticker: "pencil",
      title: "My home and my week ahead",
      instructions: "Write <b>80–110 words</b>. How long have you lived in your home? What do you like about it? What are you doing this week — and what are you going to change in your room?",
      words: ["have lived", "since", "for", "ago", "downtown", "on the outskirts", "floor", "view", "balcony", "elevator", "stay in", "go out", "I’m meeting", "going to", "will"],
      checks: [
        { label: "have / has + V3 with for or since", pattern: "\\b(have|has|'ve|’ve)\\s+\\w+[\\s\\S]{0,30}\\b(for|since)\\b" },
        { label: "a future form (going to / will / I’m + -ing)", pattern: "\\b(going to|will|'ll|’ll)\\b|\\b(am|'m|’m|are|'re|’re)\\s+\\w+ing\\b" },
        { label: "no “I live here since…”", pattern: "^(?![\\s\\S]*\\b(live|lives|know|knows)\\s+\\w*\\s*(here\\s+)?since\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "We have lived in our apartment for eight years. We moved here when I was seven. It’s on the outskirts of Kyiv, on the ninth floor, so we have a great view of the park. The building has an elevator, but it’s often broken! This week is busy. On Wednesday I’m meeting my friends after school, and on Friday I’m going to stay in and watch a movie. I’m also going to paint my room light green. I think it will look amazing."
    },

    { type: "part", n: "06", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
