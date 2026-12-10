const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "going-places-egiu25-26-evuel43",
  kicker: "plans · going to · take",
  titleHTML: 'Going <em>places</em>',
  title: "Going places",
  subtitle: "What are you doing on Saturday? What are you going to do? And what do you take with you?",
  stickers: ["luggage", "map"],
  confetti: ["luggage", "map", "star", "sparkles", "tickets"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "luggage", title: "Lesson 1 · Warm-up", text: "Two photos about trips." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "luggage",
      title: "Where are they going?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Old brown suitcases next to a brick wall" src="${IMG("luggage.jpg")}"><figcaption><b>A</b><small>Photo: Acabashi · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A woman climbing a rock wall with a rope" src="${IMG("climbing.jpg")}"><figcaption><b>B</b><small>Photo: kallerna · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Look at the old suitcases. Where <b>are</b> the people <b>going</b>, do you think? By train? By bus?</li>
          <li>Do you have plans for this weekend? What <b>are</b> you <b>doing</b> on Saturday?</li>
          <li>B: She’s climbing. <b>Is</b> she <b>going to</b> get to the top? Would you like to try?</li>
          <li>How long <b>does it take</b> you to get to school?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "calendar", title: "What are you doing tomorrow?", text: "Essential Grammar in Use · Unit 25" },

    {
      type: "rule", label: "grammar · plans with -ing", sticker: "calendar",
      title: "I’m doing it tomorrow",
      html: `
        <div class="ff">
          <div><b class="t">it’s in my calendar 📅</b>We use <b>am / is / are + -ing</b> for plans with a <b>day or time</b> — we arranged them:<br><i>I<b>’m meeting</b> Ava on Saturday.</i><br><i>We<b>’re having</b> a party tomorrow.</i></div>
          <div><b class="t">− and ?</b><i>Ben <b>isn’t coming</b> to the party.</i><br><i><b>Are</b> you <b>going</b> out tonight?</i><br><i>What <b>are</b> you <b>doing</b> this weekend?</i></div>
          <div><b class="t">time words</b>tonight · tomorrow · this evening · on Sunday · next week · this weekend · at 5 o’clock</div>
          <div><b class="t">timetables 🚆 → present simple</b>Trains, buses, movies, classes:<br><i>The train <b>leaves</b> at 7:30.</i><br><i>What time <b>does</b> the movie <b>start</b>?</i></div>
        </div>
        <div class="vs">
          <div><b class="t">people → -ing</b><i>I<b>’m going</b> to a concert tomorrow.</i><br><i>What time <b>are</b> you <b>leaving</b>?</i></div>
          <div><b class="t">timetable → simple</b><i>The concert <b>starts</b> at 7:30.</i><br><i>What time <b>does</b> your bus <b>leave</b>?</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · plan or timetable?", sticker: "calendar",
      title: "Plan or timetable?",
      instructions: "Choose the right words.",
      items: [
        { q: "I ___ my grandma on Sunday.", options: ["’m visiting", "visit"], answer: 0 },
        { q: "The bus ___ at 8:15 every morning.", options: ["is leaving", "leaves"], answer: 1 },
        { q: "___ you ___ out tonight?", options: ["Are … going", "Do … go"], answer: 0 },
        { q: "What time ___ the movie ___?", options: ["is … starting", "does … start"], answer: 1 },
        { q: "My sister ___ to the party. She’s sick.", options: ["isn’t coming", "doesn’t come"], answer: 0 },
        { q: "We ___ pizza tonight. Dad ordered it!", options: ["’re having", "have"], answer: 0 },
        { q: "Our English class ___ at 4 and ___ at 5.", options: ["starts … finishes", "is starting … is finishing"], answer: 0 },
        { q: "What ___ you ___ tomorrow afternoon?", options: ["are … doing", "do … do"], answer: 0 }
      ]
    },

    {
      type: "dragwords", label: "grammar · Mia’s busy week", sticker: "calendar",
      title: "Mia’s busy week",
      instructions: "Look at Mia’s calendar and put the verbs in the gaps. <b>Two verbs are extra.</b>",
      extra: ["is go", "are meeting"],
      items: [
        "📅 Mon — swimming with Zoe → On Monday Mia [[is going]] swimming with Zoe.",
        "📅 Tue — dentist at 4 → On Tuesday she [[is seeing]] the dentist.",
        "📅 Wed — Grandpa’s birthday → On Wednesday she [[is having]] dinner with Grandpa.",
        "📅 Thu — the movies with Ella → On Thursday she [[is going]] to the movies.",
        "📅 Fri — tennis ✗ (rain!) → On Friday she [[isn’t playing]] tennis.",
        "📅 Sat — Ben and Leo come over → On Saturday Ben and Leo [[are coming]] over.",
        "🚆 the train to Chicago: 9:40 → The train [[leaves]] at 9:40.",
        "🎬 the movie: 7:00–8:45 → The movie [[finishes]] at 8:45."
      ]
    },

    {
      type: "rephrase", label: "grammar · questions", sticker: "question",
      title: "Ask about the future",
      instructions: "Write the question. All the questions are about the future.",
      items: [
        { prompt: "you / go out / tonight", key: "?", answers: ["Are you going out tonight?"] },
        { prompt: "what / you / do / this weekend", key: "?", answers: ["What are you doing this weekend?"] },
        { prompt: "your dad / work / tomorrow", key: "?", answers: ["Is your dad working tomorrow?"] },
        { prompt: "when / your friends / come", key: "?", answers: ["When are your friends coming?"] },
        { prompt: "what time / the bus / leave", key: "?", answers: ["What time does the bus leave?"] },
        { prompt: "who / you / meet / on Saturday", key: "?", answers: ["Who are you meeting on Saturday?"] }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I play soccer with my friends tomorrow.", answers: ["I'm playing soccer with my friends tomorrow.", "I am playing soccer with my friends tomorrow."] },
        { wrong: "Do you go to the party on Saturday?", answers: ["Are you going to the party on Saturday?"] },
        { wrong: "The train is leaving every day at 6:30.", answers: ["The train leaves every day at 6:30."] },
        { wrong: "Emma don't coming to school tomorrow.", answers: ["Emma isn't coming to school tomorrow.", "Emma is not coming to school tomorrow."] },
        { wrong: "What time does you meet your friends?", answers: ["What time are you meeting your friends?"] }
      ]
    },

    {
      type: "sort", label: "grammar · people or timetable?", sticker: "calendar",
      title: "Calendar or timetable?",
      instructions: "Drag each sentence to the right box — or tap a sentence, then tap a box.",
      categories: [
        { name: "📅 my plan → -ing", words: ["I’m seeing the dentist on Friday.", "We’re having a party tonight.", "Mom isn’t working tomorrow.", "Are you coming with us?"] },
        { name: "🚆 timetable → simple", words: ["The train leaves at 7:30.", "The movie starts at 8.", "The store opens at 10.", "Our class finishes at 5."] }
      ]
    },

    {
      type: "wheel", label: "speaking · my plans", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer with <b>I’m …ing</b> — then ask me the same question!",
      items: [
        { icon: "🌙", short: "tonight", q: "What <b>are</b> you <b>doing</b> tonight?" },
        { icon: "☀️", short: "Saturday", q: "What <b>are</b> you <b>doing</b> on Saturday morning?" },
        { icon: "🎂", short: "birthday", q: "Is anybody in your family <b>having</b> a birthday soon? What <b>are</b> you <b>doing</b>?" },
        { icon: "🎬", short: "movie", q: "<b>Are</b> you <b>going</b> to the movies this month? What time do movies usually <b>start</b>?" },
        { icon: "🚌", short: "bus", q: "Do you take a bus to school? What time <b>does</b> it <b>leave</b>?" },
        { icon: "👭", short: "friends", q: "<b>Are</b> you <b>meeting</b> your friends this week? Where?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 drill: plans and timetables",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+ · plan", prompt: "I / meet / my friends / tonight", answers: ["I'm meeting my friends tonight.", "I am meeting my friends tonight."] },
        { cue: "? · plan", prompt: "you / go out / tomorrow", answers: ["Are you going out tomorrow?"] },
        { cue: "− · plan", prompt: "she / not / come / to the party", answers: ["She isn't coming to the party.", "She's not coming to the party.", "She is not coming to the party."] },
        { cue: "? · plan", prompt: "what / you / do / on Sunday", answers: ["What are you doing on Sunday?"] },
        { cue: "timetable", prompt: "the train / leave / at 7:30", answers: ["The train leaves at 7:30."] },
        { cue: "timetable ?", prompt: "what time / the movie / start", answers: ["What time does the movie start?"] },
        { cue: "+ · plan", prompt: "we / have / a party / on Saturday", answers: ["We're having a party on Saturday.", "We are having a party on Saturday."] },
        { cue: "+ · plan", prompt: "my parents / go / to Miami / next week", answers: ["My parents are going to Miami next week."] },
        { cue: "timetable", prompt: "the class / finish / at 5", answers: ["The class finishes at 5."] },
        { cue: "? · plan", prompt: "who / you / see / tomorrow", answers: ["Who are you seeing tomorrow?"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: -ing or timetable?",
      instructions: "Write the verb in the right form and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "plan", prompt: "I ___ (see) Ava tomorrow.", answers: ["'m seeing", "am seeing"] },
        { cue: "timetable", prompt: "The bus ___ (leave) at 6.", answers: ["leaves"] },
        { cue: "plan", prompt: "We ___ (have) pizza tonight.", answers: ["'re having", "are having"] },
        { cue: "plan −", prompt: "He ___ (not / come) today.", answers: ["isn't coming", "is not coming", "'s not coming"] },
        { cue: "timetable", prompt: "The movie ___ (start) at 8.", answers: ["starts"] },
        { cue: "plan ?", prompt: "Are you ___ (go) out tonight?", answers: ["going"] },
        { cue: "plan", prompt: "They ___ (fly) to Denver on Monday.", answers: ["'re flying", "are flying"] },
        { cue: "timetable", prompt: "The store ___ (close) at 9.", answers: ["closes"] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "03", icon: "thinking", title: "Lesson 2 · I’m going to …", text: "Essential Grammar in Use · Unit 26" },

    {
      type: "rule", label: "grammar · going to", sticker: "thinking",
      title: "I decided → I’m going to do it",
      html: `
        <div class="ff">
          <div><b class="t">I decided 💭</b><b>am / is / are going to + verb</b><br><i>I<b>’m going to buy</b> new sneakers.</i><br><i>Leo <b>is going to sell</b> his bike.</i><br><i>Your hands are dirty! — I know. I<b>’m going to wash</b> them.</i></div>
          <div><b class="t">− and ?</b><i>I<b>’m not going to have</b> breakfast. I’m not hungry.</i><br><i><b>Are</b> you <b>going to invite</b> Ben?</i><br><i>What <b>are</b> you <b>going to wear</b>?</i></div>
          <div><b class="t">I can see it now 👀</b>Something <b>is going to happen</b>:<br><i>Look at those black clouds! It<b>’s going to rain</b>.</i><br><i>It’s 8:55 and I’m still at home. I<b>’m going to be</b> late!</i></div>
          <div><b class="t">-ing or going to?</b><i>I<b>’m playing</b> tennis with Julia tomorrow.</i> (we arranged it 📅)<br><i>I<b>’m going to play</b> more tennis.</i> (my idea, my plan 💭)</div>
        </div>`
    },

    {
      type: "dragwords", label: "grammar · going to + verb", sticker: "thinking",
      title: "What are they going to do?",
      instructions: "Put the verbs in the gaps. <b>Two are extra.</b>",
      extra: ["going to sleeps", "go to eat"],
      items: [
        "I’m so hungry! I’m [[going to eat]] this sandwich.",
        "My little brother is tired. He’s [[going to lie down]] for an hour.",
        "It’s Mom’s birthday on Friday. We’re [[going to give]] her flowers.",
        "It’s a nice day. I don’t want to take the bus. I’m [[going to walk]].",
        "My favorite show is on TV tonight. I’m [[going to watch]] it.",
        "My shoes are very dirty. I’m [[going to clean]] them."
      ]
    },

    {
      type: "mcq", label: "grammar · it’s going to happen", sticker: "eye",
      title: "What’s going to happen?",
      instructions: "Look at the picture words and choose.",
      items: [
        { q: "☁️☁️🌧️ Black clouds in the sky…", options: ["It’s going to rain.", "It’s going to be sunny."], answer: 0 },
        { q: "⏰ 8:58 — school starts at 9, and Mia is still at home…", options: ["She’s going to be late.", "She’s going to be early."], answer: 0 },
        { q: "🧗 The climber is very near the top…", options: ["She’s going to get to the top.", "She isn’t going to climb."], answer: 0 },
        { q: "🍽️ Eli is running with a big plate of spaghetti… and there’s a ball on the floor! ⚽", options: ["He’s going to fall.", "He’s going to cook."], answer: 0 },
        { q: "🥶 It’s freezing outside and Ben has no coat or hat…", options: ["He’s going to be cold.", "He’s going to be hot."], answer: 0 },
        { q: "⚽ The ball is flying into the goal… 1 second left!", options: ["They’re going to win!", "They’re going to lose!"], answer: 0 }
      ]
    },

    {
      type: "rephrase", label: "grammar · going to ? and −", sticker: "question",
      title: "Ask and answer",
      instructions: "Write the sentence with <b>going to</b>.",
      items: [
        { prompt: "what / you / wear / to the party", key: "?", answers: ["What are you going to wear to the party?"] },
        { prompt: "you / invite / Leo", key: "?", answers: ["Are you going to invite Leo?"] },
        { prompt: "I / not / have / lunch / today", key: "−", answers: ["I'm not going to have lunch today.", "I am not going to have lunch today."] },
        { prompt: "my sister / learn / to drive", key: "+", answers: ["My sister is going to learn to drive.", "My sister's going to learn to drive."] },
        { prompt: "where / they / stay / in New York", key: "?", answers: ["Where are they going to stay in New York?"] }
      ]
    },

    { type: "part", n: "04", icon: "bus", title: "Take", text: "English Vocabulary in Use Elementary · Unit 43" },

    {
      type: "rule", label: "vocabulary · take / took / taken", sticker: "bus",
      title: "Take it with you",
      html: `
        <div class="ff">
          <div><b class="t">time ⏱️</b><b>It takes + person + time</b><br><i>It <b>takes me</b> 25 minutes to get to school.</i><br><i>Yesterday my homework <b>took me</b> two hours!</i><br><i>How long <b>does it take</b> to get to the station? — Ten minutes.</i></div>
          <div><b class="t">take something with you 🎒</b><i>It’s raining. <b>Take</b> an umbrella!</i><br><i>Are you going to the beach? <b>Take</b> some water with you.</i><br><i>You can’t <b>take</b> your dog into the store.</i></div>
          <div><b class="t">transport 🚌</b><b>take</b> the bus · the train · the subway · a taxi<br><i>How do you get to school? I <b>take</b> the bus.</i><br><i>We <b>took</b> a taxi from the airport.</i></div>
          <div><b class="t">learning 📚</b><b>take</b> a course · <b>take</b> lessons · <b>take</b> an exam<br><i>I want to <b>take</b> guitar lessons.</i><br><i>At the end of the course you <b>take</b> an exam.</i></div>
        </div>
        <div class="vs"><div><b class="t">take → took → taken</b><i>I <b>took</b> the bus yesterday. How long did it <b>take</b>?</i></div></div>`
    },

    {
      type: "dragwords", label: "vocabulary · take", sticker: "bus",
      title: "Take what?",
      instructions: "Put the words in the gaps. <b>Two are extra.</b>",
      extra: ["a shower", "makes"],
      items: [
        "It [[takes]] me 15 minutes to walk to school.",
        "Yesterday the trip to my aunt’s house [[took]] four hours!",
        "There’s no bus at night, so we’re going to take [[a taxi]].",
        "In New York my cousin takes [[the subway]] to work.",
        "My sister wants to learn Spanish. She’s taking [[a course]] at the library.",
        "It’s going to be hot. Take some [[water]] with you."
      ]
    },

    {
      type: "rephrase", label: "vocabulary · how long does it take?", sticker: "timer",
      title: "How long does it take?",
      instructions: "Write the full sentence with <b>take</b>.",
      items: [
        { prompt: "it / take / me / 20 minutes / to get to school", key: "+", answers: ["It takes me 20 minutes to get to school."] },
        { prompt: "how long / it / take / to get to the station", key: "?", answers: ["How long does it take to get to the station?"] },
        { prompt: "yesterday / my homework / take / me / two hours", key: "past", answers: ["Yesterday my homework took me two hours."] },
        { prompt: "how / you / get to school? — I / take / the bus", key: "+", answers: ["I take the bus."] },
        { prompt: "we / take / a taxi / from the airport", key: "past", answers: ["We took a taxi from the airport."] }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I going to buy a new bike.", answers: ["I'm going to buy a new bike.", "I am going to buy a new bike."] },
        { wrong: "She is going to visits her aunt.", answers: ["She is going to visit her aunt.", "She's going to visit her aunt."] },
        { wrong: "Look at the clouds! It goes to rain.", answers: ["Look at the clouds! It's going to rain.", "Look at the clouds! It is going to rain."] },
        { wrong: "It takes to me 30 minutes to get home.", answers: ["It takes me 30 minutes to get home."] },
        { wrong: "It's cold. Make a jacket with you.", answers: ["It's cold. Take a jacket with you."] }
      ]
    },

    {
      type: "match", label: "vocabulary · take with you", sticker: "backpack",
      title: "What do you take with you?",
      instructions: "Match the situation with the thing you take — tap a thing, then tap a gap.",
      pairs: [
        ["It’s raining.", "an umbrella"],
        ["You want to take photos.", "a camera"],
        ["You’re going to another country.", "a passport"],
        ["You’re going to your English lesson.", "a notebook and a pen"],
        ["You need to text a friend.", "a phone"],
        ["You’re going to the beach.", "a towel"]
      ]
    },

    { type: "part", n: "05", icon: "luggage", title: "Pack your bag!", text: "Read the plans — pack — say it." },

    {
      type: "pack", label: "suitcase game · pack it & say it", sticker: "luggage",
      title: "Zoe’s weekend at the lake",
      instructions: "Zoe is going to the lake this weekend. Read her plans. Drag the right thing into each pocket of her suitcase. <b>Three things stay on the shelf.</b> Press <b>Check</b>, then say it: <i>It’s going to rain, so she’s taking an umbrella.</i>",
      noteTitle: "📝 Zoe’s plans",
      tag: "✈ LAKE TRIP",
      plans: [
        { icon: "rain", text: "It’s <b>going to rain</b> on Sunday.", item: "umbrella", label: "an umbrella", cue: "Rain on Sunday → ?", say: "It's going to rain, so she's taking an umbrella.", must: ["going to", "umbrella"] },
        { icon: "sailboat", text: "She’s <b>going to take</b> lots of photos of the lake.", item: "camera", label: "a camera", cue: "Photos of the lake → ?", say: "She's going to take photos, so she's taking a camera.", must: ["going to", "camera"] },
        { icon: "metro", text: "She’s <b>going to read</b> on the train.", item: "openbook", label: "a book", cue: "Reading on the train → ?", say: "She's going to read on the train, so she's taking a book.", must: ["going to", "book"] },
        { icon: "swimmer", text: "She’s <b>going to swim</b> in the lake every morning.", item: "diving-mask", label: "a swim mask", cue: "Swimming in the lake → ?", say: "She's going to swim, so she's taking a swim mask.", must: ["going to", "mask"] },
        { icon: "speech", text: "She’s <b>going to call</b> her mom every evening.", item: "mobile", label: "her phone", cue: "Calling Mom → ?", say: "She's going to call her mom, so she's taking her phone.", must: ["going to", "phone"] },
        { icon: "footprints", text: "She’s <b>going to walk</b> in the mountains, but she doesn’t know the way.", item: "map", label: "a map", cue: "Walking in the mountains → ?", say: "She's going to walk in the mountains, so she's taking a map.", must: ["going to", "map"] }
      ],
      extra: [ { item: "pizza", label: "a pizza" }, { item: "laptop", label: "a laptop" }, { item: "skate", label: "ice skates" } ],
      sayTip: "A line opens when its pocket is right. Press 🎤 and say the <b>whole sentence</b> with <b>going to</b> and <b>taking</b>."
    },

    { type: "part", n: "06", icon: "news", title: "NMT Task 3", text: "Short notices about trips." },

    {
      type: "rule", label: "NMT · how to do it", sticker: "news",
      title: "Same idea — other words",
      html: `
        <ol class="qs"><li>Read sentences <b>A–F</b>. Then read each notice <b>1–4</b>.</li><li>Find the sentence that means the same <b>in other words</b>. Two sentences are extra.</li></ol>
        <div class="nmt3">
          <div><b>A</b>You can’t take big bags inside.</div>
          <div><b>B</b>The trip isn’t happening on the first day.</div>
          <div><b>C</b>The bus leaves at a different time this week.</div>
          <div><b>D</b>You need to bring some things with you.</div>
          <div><b>E</b>You can take lessons here.</div>
          <div><b>F</b>You can get there faster by train.</div>
        </div>`
    },

    {
      type: "mcq", label: "NMT · Task 3", sticker: "news",
      title: "Match the notices",
      instructions: "Which sentence (A–F) matches each notice? Two letters are extra.",
      items: [
        { q: `<div class="notice"><b>1 · CITY MUSEUM</b><br>Please leave backpacks and large bags at the front desk.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 0 },
        { q: `<div class="notice"><b>2 · SCHOOL TRIP TO THE LAKE</b><br>Sorry! Because of the storm, the trip is moving from Monday to Friday.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 1 },
        { q: `<div class="notice"><b>3 · BUS 12</b><br>From Monday to Friday this week, the first bus leaves at 7:15, not 6:45.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 2 },
        { q: `<div class="notice"><b>4 · CITY POOL</b><br>Open swim this Saturday! Don’t forget a towel and a lock for your locker.</div>`, options: ["A", "B", "C", "D", "E", "F"], answer: 3 }
      ]
    },

    {
      type: "wheel", label: "speaking · going to + take", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🎒", short: "school", q: "How long <b>does it take</b> you to get to school? Do you <b>take</b> the bus?" },
        { icon: "🏖️", short: "summer", q: "What <b>are</b> you <b>going to do</b> next summer?" },
        { icon: "🛍️", short: "buy", q: "What <b>are</b> you <b>going to buy</b> next? Why?" },
        { icon: "🧳", short: "trip", q: "You’re going on a trip. What <b>do</b> you always <b>take</b> with you?" },
        { icon: "🎸", short: "lessons", q: "Would you like to <b>take</b> lessons? What lessons?" },
        { icon: "⏱️", short: "homework", q: "How long did your homework <b>take</b> you yesterday?" },
        { icon: "🌦️", short: "weather", q: "Look out of the window. What <b>is going to happen</b> with the weather?" },
        { icon: "🎉", short: "weekend", q: "What <b>are</b> you <b>doing</b> this weekend — and what <b>are</b> you <b>going to do</b> after that?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 drill: going to + take",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / buy / a new phone", answers: ["I'm going to buy a new phone.", "I am going to buy a new phone."] },
        { cue: "?", prompt: "you / invite / Ben", answers: ["Are you going to invite Ben?"] },
        { cue: "−", prompt: "she / not / eat / breakfast", answers: ["She isn't going to eat breakfast.", "She's not going to eat breakfast.", "She is not going to eat breakfast."] },
        { cue: "? wh-", prompt: "what / you / wear", answers: ["What are you going to wear?"] },
        { cue: "I can see it", prompt: "it / rain", answers: ["It's going to rain.", "It is going to rain."] },
        { cue: "I can see it", prompt: "we / be / late", answers: ["We're going to be late.", "We are going to be late."] },
        { cue: "take + time", prompt: "it / take / me / 20 minutes", answers: ["It takes me 20 minutes."] },
        { cue: "take ?", prompt: "how long / it / take", answers: ["How long does it take?"] },
        { cue: "take · past", prompt: "we / take / a taxi", answers: ["We took a taxi."] },
        { cue: "take with you", prompt: "take / an umbrella", answers: ["Take an umbrella."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: going to",
      instructions: "Write <b>am / is / are going to</b> + verb and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "I", prompt: "I ___ (watch) a movie.", answers: ["'m going to watch", "am going to watch"] },
        { cue: "he", prompt: "He ___ (sell) his bike.", answers: ["'s going to sell", "is going to sell"] },
        { cue: "they", prompt: "They ___ (visit) us.", answers: ["'re going to visit", "are going to visit"] },
        { cue: "she −", prompt: "She ___ (not / come).", answers: ["isn't going to come", "is not going to come", "'s not going to come"] },
        { cue: "we", prompt: "We ___ (win)!", answers: ["'re going to win", "are going to win"] },
        { cue: "it", prompt: "It ___ (snow).", answers: ["'s going to snow", "is going to snow"] },
        { cue: "take → past", prompt: "take →", answers: ["took"] },
        { cue: "take", prompt: "I ___ the bus to school.", answers: ["take"] }
      ]
    },

    { type: "part", n: "07", icon: "pencil", title: "Writing", text: "My plans." },

    {
      type: "write", label: "writing · my next weekend", sticker: "pencil",
      title: "My next weekend",
      instructions: "Write <b>6 sentences</b> about your next weekend. Use <b>I’m …ing</b> (a plan with a day or time) twice, <b>going to</b> twice, one timetable sentence (<i>The bus leaves at…</i>) and <b>take</b> once.",
      words: ["I'm meeting", "I'm going", "We're having", "I'm going to", "We're going to", "leaves at", "starts at", "it takes", "I'm taking", "take the bus"],
      checks: [
        { label: "plans with -ing: I’m / we’re …ing — twice", pattern: "(\\b(am|is|are)|'m|'s|'re)\\s+(?!going to\\b)\\w+ing\\b", min: 2 },
        { label: "going to + verb — twice", pattern: "\\bgoing to\\s+\\w+", min: 2 },
        { label: "a timetable: leaves / starts / finishes / opens / closes at", pattern: "\\b(leaves|starts|finishes|opens|closes|arrives)\\s+at\\b" },
        { label: "take / takes / took / taking", pattern: "\\b(take|takes|took|taking)\\b" },
        { label: "3+ phrases from the list (they light up)", words: 3 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "On Saturday I'm meeting my friend Kira at the mall. Our bus leaves at 11 o'clock. It takes about 20 minutes to get there. We're going to buy a present for her sister. In the evening my family is having dinner at Grandma's. On Sunday I'm going to sleep late and watch a movie."
    },

    { type: "part", n: "08", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
