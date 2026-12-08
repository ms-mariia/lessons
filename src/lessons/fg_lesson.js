const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "big-plans-egiu25-26-evuel42",
  kicker: "I’m doing · I’m going to · come",
  titleHTML: 'Big <em>plans</em>',
  title: "Big plans",
  subtitle: "What are you doing this weekend? What are you going to do? And who’s coming along?",
  stickers: ["calendar", "tickets"],
  confetti: ["calendar", "tickets", "party", "star", "sparkles"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "calendar", title: "Lesson 1 · What are you doing tomorrow?", text: "Plans that are already in your calendar." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "tickets",
      title: "Any plans?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Two street musicians playing guitars" src="${IMG("buskers.jpg")}"><figcaption><b>A</b><small>Photo: Touam (Hervé Agnoux) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>These two are <b>playing</b> in the park <b>on Saturday</b>. It’s in their calendar. Would you go and listen?</li>
          <li>What <b>are you doing</b> after this lesson?</li>
          <li><b>Are you doing</b> anything special this weekend? Who <b>are you meeting</b>?</li>
          <li>Do you write your plans in a planner or on your phone?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · am / is / are + -ing for the future", sticker: "calendar",
      title: "Now or tomorrow?",
      html: `
        <div class="ff">
          <div><b class="t">now</b><i>Shh! Dad <b>is sleeping</b>.</i><br><i>We<b>’re playing</b> a game right now.</i></div>
          <div><b class="t">future 📅</b><i>Lily <b>is playing</b> tennis <b>tomorrow</b>.</i><br><i>I<b>’m not working</b> next week.</i></div>
        </div>
        <p class="big">I <b>am doing</b> something tomorrow = I <b>have arranged</b> it. It’s already in my calendar — there’s a ticket, an appointment or a friend who knows.</p>
        <div class="lines">
          <div class="ln"><b class="dot">+</b><i>She’s <b>going</b> to the dentist on Friday. · We’re <b>having</b> a party next weekend.</i></div>
          <div class="ln"><b class="dot">?</b><i><b>Are</b> you <b>meeting</b> your friends tonight? · What <b>are</b> you <b>doing</b> tomorrow evening?</i></div>
          <div class="ln"><b class="dot">−</b><i>I’m <b>not going</b> out tonight. I’m <b>staying</b> at home.</i></div>
        </div>
        <p class="note">Time words help: <b>tonight · tomorrow · on Friday · this weekend · next week · at 6</b></p>`
    },

    {
      type: "mcq", label: "now or future?", sticker: "calendar",
      title: "Now or later?",
      instructions: "Is the sentence about <b>now</b> or about the <b>future</b>?",
      items: [
        { q: "Shh! The baby is sleeping.", options: ["now", "future"], answer: 0 },
        { q: "We’re flying to Denver on Friday.", options: ["now", "future"], answer: 1 },
        { q: "Look! Max is climbing the tree again!", options: ["now", "future"], answer: 0 },
        { q: "I’m seeing the doctor at four tomorrow.", options: ["now", "future"], answer: 1 },
        { q: "Mom’s on the phone. She’s talking to Grandma.", options: ["now", "future"], answer: 0 },
        { q: "Are you coming to my party next Saturday?", options: ["now", "future"], answer: 1 }
      ]
    },

    {
      type: "rephrase", label: "grammar · questions", sticker: "question",
      title: "Ask about the plans",
      instructions: "Write the question. All the questions are about the <b>future</b>.",
      items: [
        { prompt: "you / go out / tonight", key: "?", answers: ["Are you going out tonight?"] },
        { prompt: "you / work / next week", key: "?", answers: ["Are you working next week?"] },
        { prompt: "what / you / do / on Saturday", key: "?", answers: ["What are you doing on Saturday?"] },
        { prompt: "what time / your cousins / come", key: "?", answers: ["What time are your cousins coming?"] },
        { prompt: "where / Jake / go / this summer", key: "?", answers: ["Where is Jake going this summer?", "Where's Jake going this summer?"] },
        { prompt: "who / you / meet / after school", key: "?", answers: ["Who are you meeting after school?"] }
      ]
    },

    {
      type: "planner", label: "planner game · listen, plan & say", sticker: "mobile",
      title: "Ava’s crazy week",
      instructions: "Your friend Ava sent you a voice message. Press ▶ and listen (or read the text). Then put her plans into the right days, press <b>Check</b> and say each plan: <i>On Monday she’s seeing the doctor.</i>",
      from: "Ava", avatar: "mobile", time: "0:38",
      audio: "Hi! Oh my gosh, my week is crazy. On Monday after school, I'm seeing the doctor. It's just a checkup. On Tuesday, I'm playing tennis with Leo. Wednesday is free! On Thursday evening, Dad and I are going to a concert. It starts at seven thirty. On Friday, I'm having pizza with the girls. On Saturday, it's Mia's birthday. She's having a party at her house, and of course I'm going! And on Sunday, we're visiting Grandma. So, are you doing anything on Wednesday? Let's meet!",
      audioHTML: "Hi! Oh my gosh, my week is crazy. On <b>Monday</b> after school, I’m seeing the doctor. It’s just a checkup. On <b>Tuesday</b>, I’m playing tennis with Leo. <b>Wednesday</b> is free! On <b>Thursday</b> evening, Dad and I are going to a concert. It starts at 7:30. On <b>Friday</b>, I’m having pizza with the girls. On <b>Saturday</b>, it’s Mia’s birthday. She’s having a party at her house, and of course I’m going! And on <b>Sunday</b>, we’re visiting Grandma. So, are you doing anything on Wednesday? Let’s meet!",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      notes: [
        { icon: "thermometer", label: "see the doctor", day: 0, key: "is seeing the doctor", say: "On Monday she’s seeing the doctor." },
        { icon: "tennis", label: "play tennis with Leo", day: 1, key: "is playing tennis", say: "On Tuesday she’s playing tennis with Leo." },
        { icon: "tickets", label: "go to a concert", day: 3, keys: ["are going to a concert", "is going to a concert"], say: "On Thursday she and her dad are going to a concert." },
        { icon: "pizza", label: "have pizza with the girls", day: 4, key: "is having pizza", say: "On Friday she’s having pizza with the girls." },
        { icon: "bdcake", label: "go to Mia’s party", day: 5, keys: ["is going to mia's party", "is going to mia is party", "is going to a party", "is going to the party", "is going to mias party"], say: "On Saturday she’s going to Mia’s party." },
        { icon: "house", label: "visit Grandma", day: 6, keys: ["are visiting grandma", "is visiting grandma", "are visiting her grandma", "is visiting her grandma"], say: "On Sunday they’re visiting Grandma." },
        { icon: "skate", label: "go skating", day: null },
        { icon: "film", label: "go to the movies", day: null }
      ],
      sayTip: "A line opens when its day is right. Press 🎤 and say the whole sentence — with <b>is / are + -ing</b>."
    },

    {
      type: "dragwords", label: "grammar · your reply", sticker: "mobile",
      title: "Reply to Ava",
      instructions: "Write back to Ava. Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["do", "is"],
      items: [
        "Hi Ava! Wednesday is perfect — I’m not [[doing]] anything after school.",
        "My brother and I [[are]] going to the mall at four.",
        "The movie at the mall [[starts]] at 5:30. Want to see it?",
        "What time [[does]] your tennis lesson finish on Tuesday?",
        "And Saturday — [[are]] you taking the bus to Mia’s party?",
        "I’m [[meeting]] Zoe there too, so we can all go together!"
      ]
    },
    {
      type: "rule", label: "grammar · people or timetables?", sticker: "tickets",
      title: "Your plan or the timetable?",
      html: `
        <div class="vs">
          <div><b class="t">people’s plans → I’m doing</b><i>I<b>’m going</b> to a concert tomorrow.</i><br><i>What time <b>are you leaving</b>?</i><br><i>I<b>’m staying</b> at home tonight. <s>I stay</s></i></div>
          <div><b class="t">timetables → it starts</b><i>The concert <b>starts</b> at 7:30.</i><br><i>What time <b>does</b> your train <b>leave</b>?</i><br><i>The movie <b>finishes</b> at 9.</i></div>
        </div>
        <p class="note">Trains, buses, movies, classes, stores — they follow a <b>timetable</b> → present simple. People make <b>arrangements</b> → present continuous.</p>`
    },

    {
      type: "sort", label: "sort · plan or timetable", sticker: "bus",
      title: "Plan or timetable?",
      instructions: "Drag each sentence to the right box — or tap a sentence, then tap a box.",
      categories: [
        { name: "a person’s plan (I’m doing)", words: ["I’m meeting Zoe at six.", "We’re having a barbecue on Sunday.", "Are you coming to the game?", "My aunt is visiting us next week."] },
        { name: "a timetable (it starts)", words: ["The bus leaves at 7:45.", "The game starts at eight.", "The store opens at nine tomorrow.", "Our flight lands at noon."] }
      ]
    },

    {
      type: "gapfill", label: "grammar · in context", sticker: "pencil",
      title: "Plans for the weekend",
      instructions: "Write the verb in the <b>present continuous</b> (I’m doing) or the <b>present simple</b> (it starts).",
      items: [
        { text: "“[[Are you going]] out tonight?” “No, I’m too tired.”" + H("you / go"), why: "a person’s plan → Are you going." },
        { text: "We’re going to a concert tonight. It [[starts]] at 7:30." + H("start"), why: "a timetable → starts." },
        { text: "My cousin [[is getting]] married next month!" + H("get"), why: "an arrangement → is getting." },
        { text: "Hurry up! The last bus [[leaves]] at midnight." + H("leave"), why: "a timetable → leaves." },
        { text: "There’s a party tomorrow, but I [[am not going|'m not going|’m not going]]." + H("not / go"), why: "a person’s plan → I’m not going." },
        { text: "What time [[does the movie begin]]?" + H("the movie / begin"), why: "a timetable → does the movie begin." },
        { text: "I [[am working|'m working|’m working]] on Saturday, so I can’t come." + H("work"), why: "a person’s plan → I’m working." },
        { text: "Our English class [[finishes]] at 4:15 on Fridays." + H("finish"), why: "a timetable → finishes." }
      ]
    },

    {
      type: "wheel", label: "speaking · your plans", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🌙", short: "tonight", q: "What <b>are you doing</b> tonight?" },
        { icon: "📅", short: "weekend", q: "<b>Are you doing</b> anything fun this weekend? Who <b>are you meeting</b>?" },
        { icon: "🎂", short: "party", q: "Is anybody in your family <b>having</b> a birthday soon? <b>Are you having</b> a party?" },
        { icon: "🦷", short: "doctor", q: "<b>Are you seeing</b> a doctor or a dentist this month?" },
        { icon: "🎬", short: "movie", q: "Is there a movie you want to see? What time <b>does</b> it <b>start</b>?" },
        { icon: "✈️", short: "trip", q: "<b>Are you going</b> anywhere on vacation this year?" },
        { icon: "🏫", short: "school", q: "What time <b>does</b> school <b>start</b> tomorrow? What time <b>do</b> you <b>finish</b>?" },
        { icon: "🎁", short: "gift", q: "<b>Are you buying</b> a present for anybody soon? For who?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Ten plans, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+ · plan", prompt: "I / meet / Zoe / tonight", answers: ["I'm meeting Zoe tonight.", "I am meeting Zoe tonight."] },
        { cue: "? · plan", prompt: "you / go out / tonight", answers: ["Are you going out tonight?"] },
        { cue: "− · plan", prompt: "I / not / work / next week", answers: ["I'm not working next week.", "I am not working next week."] },
        { cue: "+ · plan", prompt: "we / have / a party / on Saturday", answers: ["We're having a party on Saturday.", "We are having a party on Saturday."] },
        { cue: "? · plan", prompt: "what / you / do / tomorrow", answers: ["What are you doing tomorrow?"] },
        { cue: "timetable", prompt: "the train / leave / at 8", answers: ["The train leaves at 8.", "The train leaves at eight."] },
        { cue: "+ · plan", prompt: "she / see / the dentist / on Friday", answers: ["She's seeing the dentist on Friday.", "She is seeing the dentist on Friday."] },
        { cue: "timetable ?", prompt: "what time / the movie / start", answers: ["What time does the movie start?"] },
        { cue: "− · plan", prompt: "Lisa / not / come / to the party", answers: ["Lisa isn't coming to the party.", "Lisa is not coming to the party."] },
        { cue: "+ · plan", prompt: "my parents / go / to Chicago / next week", answers: ["My parents are going to Chicago next week."] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "02", icon: "lightning", title: "Lesson 2 · I’m going to…", text: "Decisions — and things we can see coming." },

    {
      type: "rule", label: "grammar · going to = I’ve decided", sticker: "bulb",
      title: "I’ve decided!",
      html: `
        <p class="big">I <b>am going to</b> do something = I <b>have decided</b> to do it. It’s my <b>intention</b>.</p>
        <div class="lines">
          <div class="ln"><b class="dot">+</b><i>I<b>’m going to buy</b> new sneakers on Saturday. · She<b>’s going to sell</b> her bike.</i></div>
          <div class="ln"><b class="dot">?</b><i>What <b>are</b> you <b>going to wear</b> to the party? · <b>Are</b> you <b>going to invite</b> Sam?</i></div>
          <div class="ln"><b class="dot">−</b><i>I<b>’m not going to have</b> breakfast. I’m not hungry.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">“Your hands are dirty.”</b><i>“I know. I<b>’m going to wash</b> them.” (I’ve decided.)</i></div>
          <div><b class="t">arranged with others 📅</b><i>I<b>’m playing</b> tennis with Leo tomorrow. (= Lesson 1)</i></div>
        </div>`
    },

    {
      type: "dragwords", label: "grammar · going to + verb", sticker: "bulb",
      title: "What are they going to do?",
      instructions: "Put the verbs in the gaps. <b>Two verbs are extra.</b>",
      extra: ["sleep", "drive"],
      items: [
        "My hands are so dirty. I’m going to [[wash]] them.",
        "It’s a beautiful day. I’m not going to take the bus — I’m going to [[walk]].",
        "I’m starving! I’m going to [[eat]] this sandwich right now.",
        "It’s Mom’s birthday on Sunday. We’re going to [[give]] her flowers.",
        "Owen feels really tired. He’s going to [[lie down]] for an hour.",
        "Your favorite show is on tonight. Are you going to [[watch]] it?",
        "It’s cold outside. What are you going to [[wear]]?",
        "My cousin is going to [[stay]] with us for a week."
      ]
    },

    {
      type: "rule", label: "grammar · something is going to happen", sticker: "storm",
      title: "I can see it coming!",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Lightning in a dark purple sky" src="${IMG("lightning.jpg")}"><figcaption><b>B</b><small>Photo: Mathias Krumbholz · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <p class="big">Something <b>is going to happen</b> = I can see <b>now</b> that it’s sure to happen.</p>
        <div class="lines">
          <div class="ln"><b class="dot">⛈</b><i>Look at the sky! It<b>’s going to rain</b>. (black clouds now → rain)</i></div>
          <div class="ln"><b class="dot">⏰</b><i>It’s 8:55 and I’m still in bed. I<b>’m going to be</b> late! (now → late)</i></div>
        </div>
        <ol class="qs"><li>Look at photo B. What’s going to happen? What are you going to do?</li></ol>`
    },

    {
      type: "mcq", label: "what’s going to happen?", sticker: "storm",
      title: "What’s going to happen?",
      instructions: "Look at the situation. Choose what is going to happen.",
      items: [
        { q: "🌑☁️ The sky is black and it’s very windy.", options: ["It’s going to rain.", "It’s going to be sunny.", "It rains every day."], answer: 0 },
        { q: "📚 The shelf has too many books and it’s bending.", options: ["The shelf falls.", "The shelf is going to fall.", "The shelf is falling tomorrow."], answer: 1 },
        { q: "⚽ He is running toward the ball and the goal is open.", options: ["He’s going to kick the ball.", "He kicks the ball every day.", "He’s kicking the ball next week."], answer: 0 },
        { q: "🍳 The pan is smoking and nobody is in the kitchen.", options: ["Dinner is going to burn.", "Dinner burns.", "Dinner is burning next week."], answer: 0 },
        { q: "⏰ It’s 8:58. Class starts at 9 and the school is 20 minutes away.", options: ["I’m late tomorrow.", "I’m going to be late.", "I’m not going to be late."], answer: 1 },
        { q: "🧊 The ice cream is in the sun and it’s 95°F.", options: ["It’s going to melt.", "It melts tomorrow.", "It’s going to be cold."], answer: 0 }
      ]
    },

    {
      type: "rephrase", label: "grammar · which future?", sticker: "bulb",
      title: "Which future?",
      instructions: "The dark box tells you the situation. Write the full sentence.",
      items: [
        { prompt: "I / wear / my new jacket", key: "DECIDED", answers: ["I'm going to wear my new jacket.", "I am going to wear my new jacket."] },
        { prompt: "we / have dinner / with Grandma / on Sunday", key: "ARRANGED", answers: ["We're having dinner with Grandma on Sunday.", "We are having dinner with Grandma on Sunday."] },
        { prompt: "the bus / leave / at 7:45", key: "TIMETABLE", answers: ["The bus leaves at 7:45."] },
        { prompt: "Look! that glass / fall", key: "WE CAN SEE IT", answers: ["Look! That glass is going to fall.", "Look! That glass's going to fall.", "That glass is going to fall."] },
        { prompt: "I / learn / to play the guitar", key: "DECIDED", answers: ["I'm going to learn to play the guitar.", "I am going to learn to play the guitar."] },
        { prompt: "Mia / see / the dentist / tomorrow", key: "ARRANGED", answers: ["Mia's seeing the dentist tomorrow.", "Mia is seeing the dentist tomorrow."] }
      ]
    },
    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix the future",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I stay at home this evening.", answers: ["I'm staying at home this evening.", "I am staying at home this evening."] },
        { wrong: "Do you go out tonight?", answers: ["Are you going out tonight?"] },
        { wrong: "Look at those clouds! It rains.", answers: ["Look at those clouds! It's going to rain.", "Look at those clouds! It is going to rain."] },
        { wrong: "I going to buy a new phone case.", answers: ["I'm going to buy a new phone case.", "I am going to buy a new phone case."] },
        { wrong: "She's going to has a party.", answers: ["She's going to have a party.", "She is going to have a party."] },
        { wrong: "What time is the train leaving every morning?", answers: ["What time does the train leave every morning?"] }
      ]
    },

    { type: "part", n: "03", icon: "house", title: "Come in! Come back! Come along!", text: "English Vocabulary in Use Elementary · Unit 42" },

    {
      type: "rule", label: "vocabulary · come / came / come", sticker: "house",
      title: "Go there, come here",
      html: `
        <div class="vs">
          <div><b class="t">go ➜ there</b><i>away from the speaker: I <b>go</b> to school at 8.</i></div>
          <div><b class="t">come ⬅ here</b><i>toward the speaker: <b>Come</b> here! · She <b>came</b> to my house.</i></div>
        </div>
        <div class="ff">
          <div><b class="t">A · in / out</b><b>Come in!</b> (someone knocks at the door) · She <b>came out of</b> the store with two big bags. · The ticket <b>comes out of</b> the machine.</div>
          <div><b class="t">B · back / home</b><b>come back</b> = return here: He <b>came back</b> from Texas yesterday. · <b>come home</b>: What time did you <b>come home</b> last night?</div>
          <div><b class="t">C · other uses</b>Where <b>do</b> you <b>come from</b>? — I <b>come from</b> Ukraine. / I’m from Ukraine. · We’re going bowling. Do you want to <b>come along</b>? (= come with us) · <b>Come and see</b> me some time. (= visit me)</div>
          <div><b class="t">⚠ common mistake</b>I <b>come from</b> Ukraine. <s>I’m coming from Ukraine.</s><br>come → <b>came</b> → come</div>
        </div>`
    },

    {
      type: "match", label: "come · meanings", sticker: "house",
      title: "What does it mean?",
      instructions: "Drag each meaning to its phrase — or tap a meaning, then tap a gap.",
      pairs: [
        ["Come in!", "you can enter the room"],
        ["come out of", "leave a place (and you see it)"],
        ["come back", "return to this place"],
        ["come home", "return to your house"],
        ["come from", "be born in / live in a country"],
        ["come along", "come with us"],
        ["come and see me", "visit me"],
        ["Come here!", "move closer to me"]
      ]
    },

    {
      type: "mcq", label: "go or come?", sticker: "house",
      title: "Go or come?",
      instructions: "Choose the right verb.",
      items: [
        { q: "Somebody knocks at your door. You say: “___ in!”", options: ["Go", "Come"], answer: 1 },
        { q: "Bye, Mom! I’m ___ to school now.", options: ["going", "coming"], answer: 0 },
        { q: "My dad is in Seattle this week. He’s ___ back on Friday.", options: ["going", "coming"], answer: 1 },
        { q: "We’re having a barbecue. Do you want to ___ along?", options: ["go", "come"], answer: 1 },
        { q: "“Where do you ___ from?” “I’m from Ukraine.”", options: ["go", "come"], answer: 1 },
        { q: "I don’t want to stay here. Let’s ___ to the park!", options: ["go", "come"], answer: 0 }
      ]
    },
    {
      type: "gapfill", label: "vocabulary · come in context", sticker: "pencil",
      title: "Come in the right form",
      instructions: "Write <b>one or two words</b> in each gap.",
      items: [
        { text: "I put a dollar in, but the soda didn’t come [[out of]] the machine." + H("2 words"), why: "come out of." },
        { text: "“I’m going to Miami tomorrow.” “When are you coming [[back]]?”" + H("1 word"), why: "come back = return." },
        { text: "The teacher came [[into|in]] the classroom and started the lesson." + H("1 word"), why: "came into / came in." },
        { text: "“Where does your dad come [[from]]?” “He’s from Poland.”" + H("1 word"), why: "come from." },
        { text: "We’re going skating. Do you want to come [[along]]?" + H("1 word"), why: "come along = come with us." },
        { text: "My sister [[came]] home really late last night." + H("come in the past"), why: "come → came." }
      ]
    },

    {
      type: "wheel", label: "speaking · over to you", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🏠", short: "home", q: "What time do you usually <b>come home</b> from school?" },
        { icon: "🗺️", short: "from", q: "Where does your family <b>come from</b>? Where do your grandparents live?" },
        { icon: "🚪", short: "class", q: "What do you do when you <b>come into</b> your classroom?" },
        { icon: "☀️", short: "summer", q: "What <b>are you going to do</b> this summer?" },
        { icon: "👟", short: "buy", q: "What <b>are you going to buy</b> next? Why?" },
        { icon: "🎓", short: "future", q: "What <b>are you going to be</b> when you finish school?" },
        { icon: "🎉", short: "along", q: "Your friends are going to the movies. Do you always <b>come along</b>?" },
        { icon: "⛈️", short: "weather", q: "Look out of the window. What’s the weather <b>going to</b> be like tonight?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Going to + come, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+ · decided", prompt: "I / buy / new sneakers", answers: ["I'm going to buy new sneakers.", "I am going to buy new sneakers."] },
        { cue: "? · decided", prompt: "what / you / wear / to the party", answers: ["What are you going to wear to the party?"] },
        { cue: "− · decided", prompt: "I / not / have / breakfast", answers: ["I'm not going to have breakfast.", "I am not going to have breakfast."] },
        { cue: "I can see it", prompt: "look! it / rain", answers: ["Look! It's going to rain.", "Look! It is going to rain."] },
        { cue: "I can see it", prompt: "I / be / late", answers: ["I'm going to be late.", "I am going to be late."] },
        { cue: "? · decided", prompt: "you / invite / Sam", answers: ["Are you going to invite Sam?"] },
        { cue: "come · past", prompt: "he / come back / from Texas / yesterday", answers: ["He came back from Texas yesterday."] },
        { cue: "come ?", prompt: "where / you / come from", answers: ["Where do you come from?"] },
        { cue: "come ?", prompt: "you / want / to come along", answers: ["Do you want to come along?"] },
        { cue: "come · past ?", prompt: "what time / you / come home / last night", answers: ["What time did you come home last night?"] }
      ]
    },

    {
      type: "write", label: "writing · a message", sticker: "pencil",
      title: "Message to a friend",
      instructions: "Write a message (6+ sentences) to a friend about next weekend: two things <b>you’re doing</b> (arranged), two things <b>you’re going to do</b> (decided), one thing you can see is <b>going to happen</b>, and invite your friend: <i>Do you want to come along?</i>",
      words: ["I'm meeting", "we're having", "I'm going to", "it's going to", "starts at", "come along", "come back", "come home", "come and see"],
      checks: [
        { label: "present continuous for a plan (I’m meeting / we’re having…) — 2 times", pattern: "\\b(am|'m|’m|is|'s|’s|are|'re|’re)\\s+(?!going to\\b)\\w+ing\\b", min: 2 },
        { label: "going to + verb — 2 times", pattern: "\\bgoing to\\s+\\w+", min: 2 },
        { label: "come + in / back / home / along / and see / from", pattern: "\\b(come|comes|came|coming)\\s+(in|into|back|home|along|and see|from|out)\\b" },
        { label: "4+ phrases from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Hi Zoe! I have big plans for next weekend. On Saturday morning I'm meeting my cousin at the mall, and in the evening we're having a family dinner. I'm going to buy a new phone case, and I'm going to clean my room on Sunday — finally! The weather app says it's going to rain on Sunday, so I'm going to stay home. We're going skating on Saturday afternoon. Do you want to come along?"
    },

    { type: "part", n: "04", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },
    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
