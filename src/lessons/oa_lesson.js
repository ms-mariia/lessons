const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "out-and-about-egiu71-73-nmt6",
  kicker: "go to work · go to the movies · I love music · the Alps",
  titleHTML: 'Out and <em>about</em>',
  title: "Out and about",
  subtitle: "Go home or go to the home? Music or the music? The last little rules for a / the — and an exam-style text.",
  stickers: ["tickets", "skate"],
  confetti: ["tickets", "film", "star", "sparkles", "check"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "tickets", title: "Warm-up", text: "Where do you go?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "tickets",
      title: "Friday night",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A small movie theater on a street" src="${IMG("movies.jpg")}"><figcaption><b>A</b><small>Photo: Trougnouf (Benoit Brummer) · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="People skating on an outdoor ice rink in the evening" src="${IMG("rink.jpg")}"><figcaption><b>B</b><small>Photo: Dori · CC BY-SA 3.0 US · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: How often do you <b>go to the movies</b>? What was the last movie you saw?</li>
          <li>B: Can you skate? Is there an <b>ice rink</b> in your city?</li>
          <li>What time do you usually <b>go to school</b> and <b>get home</b>?</li>
          <li>What do you <b>love</b> and what do you <b>hate</b>: music, sports, school subjects…?</li>
        </ol>`
    },

    /* ================= 2 · GO TO … ================= */
    { type: "part", n: "02", icon: "metro", title: "Go to work, go to the movies", text: "Essential Grammar in Use · Unit 71" },

    {
      type: "rule", label: "grammar · places", sticker: "metro",
      title: "Home, school, bed — no the",
      html: `
        <div class="ff">
          <div><b class="t">no the</b>go to <b>work / school / college / bed / church / prison</b><br>be <b>at work / at school / in bed / in prison</b><br><b>go home</b> · <b>get home</b> · <b>be at home</b> <s>go to home</s><br><i>I’m tired. I’m going to bed.</i></div>
          <div><b class="t">the</b>go to <b>the movies / the theater / the bank / the post office / the station / the airport / the mall</b><br>go to <b>the doctor / the dentist</b><br>🇺🇸 go to <b>the hospital</b> · be in <b>the hospital</b><br><i>I have to go to the bank.</i></div>
        </div>
        <div class="note">⚠️ <i>Kids go <b>to school</b> at 8.</i> (as students) — <i>Mom went <b>to the school</b> to talk to my teacher.</i> (just the building)</div>`
    },

    {
      type: "mcq", label: "places · choose", sticker: "metro",
      title: "Where are you going?",
      instructions: "Choose the correct option.",
      items: [
        { q: "What time do you usually go to ___?", options: ["the work", "work", "a work"], answer: 1 },
        { q: "I’m tired. I want to go ___.", options: ["home", "to home", "the home"], answer: 0 },
        { q: "Let’s go to ___ on Saturday. There’s a new comedy.", options: ["movies", "a movies", "the movies"], answer: 2 },
        { q: "I have a toothache. I need to go to ___.", options: ["dentist", "the dentist", "a dentists"], answer: 1 },
        { q: "My little brother is six. He goes to ___ now.", options: ["school", "the school", "a school"], answer: 0 },
        { q: "It’s 11 p.m. Why aren’t you in ___?", options: ["the bed", "a bed", "bed"], answer: 2 },
        { q: "Grandma broke her arm. She’s in ___.", options: ["hospital", "the hospital", "a hospitals"], answer: 1 },
        { q: "We need some cash. Let’s go to ___.", options: ["the bank", "bank", "a banks"], answer: 0 },
        { q: "What time did you get ___ last night?", options: ["to home", "the home", "home"], answer: 2 },
        { q: "My sister wants to go to ___ and study law.", options: ["college", "the college", "a college"], answer: 0 }
      ]
    },

    /* ================= 3 · GENERAL ================= */
    { type: "part", n: "03", icon: "redheart", title: "I love music, I hate exams", text: "Essential Grammar in Use · Unit 72" },

    {
      type: "rule", label: "grammar · in general", sticker: "redheart",
      title: "In general — no the",
      html: `
        <div class="vs">
          <div><b class="t">in general → no the</b>I love <b>music</b>.<br>I hate <b>exams</b>.<br><b>Dogs</b> are friendly.<br>I’m not interested in <b>politics</b>.<br>My favorite subject is <b>history</b>.<br><b>Life</b> is beautiful.</div>
          <div><b class="t">specific → the</b>I don’t like <b>the music</b> in this café.<br><b>The exam</b> yesterday was easy.<br><b>The dogs</b> next door are noisy.<br>Did you read <b>the news</b> about our school?<br><b>The history</b> of our town is interesting.<br>Can you pass <b>the salt</b>?</div>
        </div>
        <div class="note">💬 Useful: I <b>love / like / don’t mind / don’t like / hate / can’t stand</b> … · I’m (not) <b>interested in</b> … · I know a lot / a little / nothing <b>about</b> …</div>`
    },

    {
      type: "gapfill", label: "general or specific · write it", sticker: "redheart",
      title: "Music or the music?",
      instructions: "Write the word in brackets — with <b>the</b> or without it.",
      items: [
        { text: "I really love [[music]], especially rock." + H("music"), why: "music in general." },
        { text: "Turn it down! [[The music]] is too loud." + H("music"), why: "this music, now." },
        { text: "I can’t stand [[spiders]]. They’re scary." + H("spiders"), why: "all spiders, in general." },
        { text: "[[The spider]] in the bathroom is huge! Help!" + H("spider"), why: "one specific spider." },
        { text: "I’m not very interested in [[sports]]." + H("sports"), why: "in general." },
        { text: "My favorite subject is [[biology]]." + H("biology"), why: "school subjects → no the." },
        { text: "Did you like [[the movie]] we saw on Friday?" + H("movie"), why: "a specific movie." },
        { text: "[[Vegetables]] are good for you." + H("vegetables"), why: "in general." },
        { text: "[[The vegetables]] in this soup are too hard." + H("vegetables"), why: "the ones in this soup." },
        { text: "Do you think [[money]] makes people happy?" + H("money"), why: "money in general." }
      ]
    },

    /* ================= 4 · PLACE NAMES ================= */
    { type: "part", n: "04", icon: "map", title: "Names of places", text: "Essential Grammar in Use · Unit 73" },

    {
      type: "rule", label: "grammar · names of places", sticker: "map",
      title: "Sweden — but the Amazon",
      html: `
        <div class="ff">
          <div><b class="t">no the</b>continents: <b>Europe, Asia, Africa</b><br>countries: <b>Ukraine, Poland, Japan</b><br>cities: <b>Kyiv, Lviv, New York</b><br>one mountain: <b>Hoverla, Everest</b><br>streets, squares, parks: <b>Khreshchatyk, Fifth Avenue, Central Park</b><br>airports, universities: <b>Boryspil Airport, Harvard University</b></div>
          <div><b class="t">the</b>oceans, seas, rivers: <b>the Atlantic, the Black Sea, the Dnipro, the Amazon</b><br>mountain ranges: <b>the Alps, the Carpathians</b><br>plural names: <b>the Netherlands, the Philippines</b><br>States / Kingdom / Republic: <b>the United States, the UK, the Czech Republic</b><br>hotels, museums, theaters: <b>the Hilton, the Louvre</b><br>names with <b>of</b>: <b>the Statue of Liberty</b></div>
        </div>`
    },

    {
      type: "sort", label: "the or no the?", sticker: "map",
      title: "Pin the place",
      instructions: "Does the name need <b>the</b>?",
      categories: [
        { name: "the …", words: ["Dnipro", "Black Sea", "Alps", "United States", "Netherlands", "Louvre", "Pacific"] },
        { name: "no the", words: ["Poland", "Kyiv", "Asia", "Everest", "Central Park", "Khreshchatyk", "Boryspil Airport"] }
      ]
    },

    {
      type: "mcq", label: "names · choose", sticker: "map",
      title: "Map quiz",
      instructions: "Choose the correct option.",
      items: [
        { q: "___ is the longest river in South America.", options: ["The Amazon", "Amazon", "An Amazon"], answer: 0 },
        { q: "I’d love to visit ___ one day.", options: ["the Japan", "Japan", "a Japan"], answer: 1 },
        { q: "Hoverla is the highest mountain in ___.", options: ["Carpathians", "a Carpathians", "the Carpathians"], answer: 2 },
        { q: "New York is in ___.", options: ["the United States", "United States", "a United States"], answer: 0 },
        { q: "We went skiing in ___ last winter.", options: ["Alps", "the Alps", "an Alps"], answer: 1 },
        { q: "Our plane landed at ___.", options: ["the Boryspil Airport", "a Boryspil Airport", "Boryspil Airport"], answer: 2 },
        { q: "Odesa is on ___.", options: ["the Black Sea", "Black Sea", "a Black Sea"], answer: 0 },
        { q: "___ is the main street in Kyiv.", options: ["The Khreshchatyk", "Khreshchatyk", "A Khreshchatyk"], answer: 1 },
        { q: "The Mona Lisa is in ___ in Paris.", options: ["Louvre", "a Louvre", "the Louvre"], answer: 2 },
        { q: "Amsterdam is the capital of ___.", options: ["the Netherlands", "Netherlands", "a Netherlands"], answer: 0 }
      ]
    },

    /* ================= 5 · NMT ================= */
    { type: "part", n: "05", icon: "megaphone", title: "Exam practice", text: "Grammar in a text — like Task 6 of the NMT." },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "tickets",
      title: "A Saturday in Kyiv",
      instructions: "Read the story and choose the correct option for each gap (A–D).",
      items: [
        { q: "Last Saturday I didn’t have to go to ___, so I slept until ten.", options: ["the school", "school", "a school", "schools"], answer: 1 },
        { q: "My cousin Ashley came to Kyiv from ___ for the weekend.", options: ["the Poland", "a Poland", "Poland", "Polands"], answer: 2 },
        { q: "First we walked along ___ and had coffee.", options: ["Khreshchatyk", "the Khreshchatyk", "a Khreshchatyk", "Khreshchatyks"], answer: 0 },
        { q: "Then we took a boat trip on ___.", options: ["Dnipro", "a Dnipro", "Dnipros", "the Dnipro"], answer: 3 },
        { q: "Ashley loves ___, so we went to a museum after that.", options: ["the history", "a history", "history", "histories"], answer: 2 },
        { q: "___ museum was small, but very interesting.", options: ["A", "The", "—", "An"], answer: 1 },
        { q: "In the evening we went to ___ to see a comedy.", options: ["the movies", "movies", "a movies", "movie"], answer: 0 },
        { q: "___ was really funny — we laughed a lot!", options: ["Movie", "A movie", "Movies", "The movie"], answer: 3 },
        { q: "We got ___ at eleven.", options: ["to home", "the home", "home", "at home"], answer: 2 },
        { q: "It was ___ best weekend of the month!", options: ["a", "—", "the", "an"], answer: 2 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I usually go to the bed at eleven.", answers: ["I usually go to bed at eleven."] },
        { wrong: "What time do you go to home?", answers: ["What time do you go home?"] },
        { wrong: "I love the animals, especially cats.", answers: ["I love animals, especially cats."] },
        { wrong: "Let's go to movies tonight.", answers: ["Let's go to the movies tonight.", "Let us go to the movies tonight."] },
        { wrong: "My dad goes to the work by car.", answers: ["My dad goes to work by car."] },
        { wrong: "We swam in Black Sea last summer.", answers: ["We swam in the Black Sea last summer."] },
        { wrong: "I want to visit the Canada.", answers: ["I want to visit Canada."] },
        { wrong: "I'm not interested in the politics.", answers: ["I'm not interested in politics.", "I am not interested in politics."] }
      ]
    },

    /* ================= 6 · TALK ================= */
    { type: "part", n: "06", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me the same question." },

    {
      type: "wheel", label: "speaking · out and about", sticker: "speech",
      title: "Spin the ticket",
      start: "Spin the wheel. Answer in 3–4 sentences. Watch the — and no the!",
      items: [
        { icon: "🎬", short: "movies", q: "How often do you <b>go to the movies</b>? Do you prefer comedies or horror movies?" },
        { icon: "🏫", short: "school", q: "How do you <b>get to school</b>? What time do you <b>get home</b>?" },
        { icon: "🎵", short: "music", q: "What kind of <b>music</b> do you love? What music <b>can’t you stand</b>?" },
        { icon: "📚", short: "subjects", q: "Which school subjects are you <b>interested in</b>? Which do you hate?" },
        { icon: "🏔️", short: "travel", q: "<b>The Carpathians</b> or <b>the Black Sea</b>? Where do you prefer to go in summer?" },
        { icon: "🌍", short: "countries", q: "Which country would you like to visit? Name a river or a famous place there." },
        { icon: "🛌", short: "weekend", q: "What time do you go to <b>bed</b> on Saturday? Do you stay in <b>bed</b> late on Sunday?" },
        { icon: "⛸️", short: "winter fun", q: "What do you like doing in winter? Is there an ice rink near your <b>home</b>?" }
      ]
    },

    /* ================= 7 · SPEED ================= */
    { type: "part", n: "07", icon: "stopwatch", title: "Speed", text: "the — or nothing? Fast!" },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the phrase with <b>the</b> or without it and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "go to…", prompt: "work", answers: ["go to work", "work"] },
        { cue: "go to…", prompt: "movies", answers: ["go to the movies", "the movies"] },
        { cue: "go…", prompt: "home", answers: ["go home", "home"] },
        { cue: "go to…", prompt: "bed", answers: ["go to bed", "bed"] },
        { cue: "go to…", prompt: "dentist", answers: ["go to the dentist", "the dentist"] },
        { cue: "🇺🇸 be in…", prompt: "hospital", answers: ["be in the hospital", "in the hospital", "the hospital"] },
        { cue: "in general", prompt: "I love ___ music", answers: ["i love music", "music"] },
        { cue: "country", prompt: "Japan", answers: ["japan"] },
        { cue: "river", prompt: "Dnipro", answers: ["the dnipro"] },
        { cue: "mountains", prompt: "Alps", answers: ["the alps"] },
        { cue: "street", prompt: "Khreshchatyk", answers: ["khreshchatyk"] },
        { cue: "country", prompt: "United States", answers: ["the united states"] }
      ]
    },

    /* ================= 8 · WRITING ================= */
    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "My perfect Saturday." },

    {
      type: "write", label: "writing · my perfect Saturday", sticker: "pencil",
      title: "My perfect Saturday",
      instructions: "Write <b>6–8 sentences</b> about your perfect Saturday in your city: where you go, what you do, what you love and hate. Use <b>go home / go to bed</b> (no the), <b>go to the movies / the mall</b> (the) and at least one real place name.",
      words: ["go to the movies", "go to the mall", "go home", "get home", "go to bed", "in bed", "love", "hate", "can't stand", "interested in", "music", "the river", "park"],
      checks: [
        { label: "no “go to home / go to the bed / go to the work”", pattern: "^(?![\\s\\S]*\\b(go(es)? to home|to the bed|to the work|to the school at)\\b)[\\s\\S]+$" },
        { label: "the — 2 times", pattern: "\\bthe\\b", min: 2 },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "On my perfect Saturday I stay in bed until ten. Then I meet my friends downtown and we walk along Khreshchatyk. I love music, so we often listen to street musicians. In the afternoon we go to the mall or to the movies. I can’t stand horror movies, so we usually watch a comedy. In the evening we walk by the Dnipro and take photos. I get home at nine and go to bed late."
    },

    /* ================= 9 · SELF-CHECK ================= */
    { type: "part", n: "09", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
