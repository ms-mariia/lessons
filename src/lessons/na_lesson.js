const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "a-an-the-egiu65-73",
  kicker: "a · an · some · the · no article",
  titleHTML: 'A, an <em>or the?</em>',
  title: "A, an or the?",
  subtitle: "One thing or many, count it or not, any one or this one — and when English needs no little word at all.",
  stickers: ["cart", "basket"],
  confetti: ["cart", "apple", "bread", "star", "sparkles"],

  sections: [

    /* ======================= LESSON 1 ======================= */
    { type: "part", n: "00", icon: "rewind", title: "Last time…", text: "Checkpoint 2 — the traps." },

    {
      type: "mcq", label: "last time · checkpoint traps", sticker: "rewind",
      title: "Don’t fall in again",
      instructions: "These were the tricky ones on the test. Choose the right answer.",
      items: [
        { q: "My grandpa ___ me a funny story about his school.", options: ["said", "told", "talked"], answer: 1 },
        { q: "Excuse me, can you ___ me the time, please?", options: ["say", "tell", "speak"], answer: 1 },
        { q: "You must ___ a helmet on a bike.", options: ["wear", "to wear", "wearing"], answer: 0 },
        { q: "It might ___ tomorrow, so take an umbrella.", options: ["rains", "rain", "to rain"], answer: 1 },
        { q: "He ___ have to get up early on Sundays.", options: ["don’t", "doesn’t", "isn’t"], answer: 1 },
        { q: "Could you turn ___ the TV, please? I’m trying to sleep.", options: ["of", "off", "out"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "eye", title: "Lesson 1 · A, an, some", text: "Essential Grammar in Use, Units 65–68" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "eye",
      title: "What can you see?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A big breakfast with eggs, beans and sausages" src="${IMG("breakfast.jpg")}"><figcaption><b>A</b><small>Photo: Acabashi · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Wooden bookshelves in a bright bookstore" src="${IMG("bookstore.jpg")}"><figcaption><b>B</b><small>Photo: PantheraLeo1359531 · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What’s on the plate? Use <b>a / an / some</b>: <i>There’s a… There are some… There’s some…</i></li>
          <li>What do you usually have for breakfast? <i>I have some… and a…</i></li>
          <li>B: What can you buy in this place? Name five things.</li>
          <li>Is there <b>a</b> bookstore near your home? What’s <b>the</b> name of <b>the</b> best store in your town?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · a / an + plurals", sticker: "books",
      title: "One thing — or two or more",
      html: `
        <div class="ff">
          <div><b class="t">a or an? — listen to the sound</b><b>a</b> + consonant sound: a book, a horse, <b>a university</b> (/ju/), <b>a European</b> city<br><b>an</b> + vowel sound: an apple, an umbrella, <b>an hour</b> (h is silent)<br><b>another</b> = an + other, one word: <i>Can I have another cookie?</i></div>
          <div><b class="t">what it is · jobs</b><i>A rose is <b>a</b> flower. Tennis is <b>a</b> game.</i><br><i>She’s <b>a</b> dentist. (not She’s dentist)</i><br><i>He’s <b>an</b> engineer.</i></div>
          <div><b class="t">plural spelling</b>bus → bus<b>es</b> · box → box<b>es</b> · potato → potato<b>es</b><br>baby → bab<b>ies</b> · city → cit<b>ies</b> but day → day<b>s</b>, boy → boy<b>s</b><br>shelf → shel<b>ves</b> · knife → kni<b>ves</b></div>
          <div><b class="t">no -s plurals</b>man → men · woman → women · child → children<br>foot → feet · tooth → teeth · mouse → mice<br>sheep → sheep · fish → fish · <b>person → people</b></div>
        </div>
        <div class="vs">
          <div><b class="t">always plural</b>jeans · glasses · pajamas · shorts · scissors<br><i>I need <b>a pair of</b> jeans / some new jeans (not a jeans)</i></div>
          <div><b class="t">plural verb</b><i>A lot of people <b>speak</b> English. (not speaks)</i><br><i>The police <b>want</b> to talk to you. (not wants)</i></div>
        </div>`
    },

    {
      type: "sort", label: "a or an? · sound, not letter", sticker: "speech",
      title: "a or an?",
      instructions: "Say each one out loud, then drag it to the right box — or tap a word, then tap a box.",
      categories: [
        { name: "a", words: ["university", "horse", "European country", "new airport"] },
        { name: "an", words: ["hour", "umbrella", "old car", "interesting book"] }
      ]
    },

    {
      type: "gapfill", label: "plurals", sticker: "pencil",
      title: "Write the plural",
      instructions: "Write the plural of the word in brackets.",
      items: [
        { text: "There are three [[women]] at the bus stop. (woman)", why: "irregular: woman → women" },
        { text: "My little brother lost two [[teeth]] this week. (tooth)", why: "tooth → teeth" },
        { text: "We need new [[shelves]] for all these books. (shelf)", why: "-f → -ves" },
        { text: "There were a lot of [[babies]] at the swimming pool. (baby)", why: "consonant + y → -ies" },
        { text: "We made [[sandwiches]] for the trip. (sandwich)", why: "-ch → -es" },
        { text: "Most [[people]] in my class have a phone. (person)", why: "person → people" }
      ]
    },

    {
      type: "rule", label: "grammar · count it or not?", sticker: "scale",
      title: "A bottle — some water",
      html: `
        <div class="vs">
          <div><b class="t">countable — you can count it</b>a car · two cars · an idea · three keys<br>Singular needs <b>a/an</b>: <i>We can’t get in without <b>a</b> key.</i><br>Plural: <b>some</b> apples, <b>many</b> cars</div>
          <div><b class="t">uncountable — one form only</b>water · rice · salt · money · music · tennis<br><s>a money</s> · <s>two musics</s><br><b>some</b> money · <b>some</b> water · <i>Money isn’t everything.</i></div>
        </div>
        <div class="ff">
          <div><b class="t">a … of + uncountable</b>a <b>bottle</b> of water · a <b>glass</b> of milk · a <b>cup</b> of tea<br>a <b>piece</b> of paper / cake · a <b>bar</b> of chocolate<br>a <b>loaf</b> of bread · a <b>jar</b> of honey · a <b>bowl</b> of soup · a <b>carton</b> of milk</div>
          <div><b class="t">be careful! — no a/an, no -s</b>advice · bread · furniture · hair · information · news · weather · work<br><i>I need <b>some</b> advice. · It’s nice weather today. · I’ve got <b>a</b> new <b>job</b>. (not a new work)</i></div>
          <div><b class="t">both!</b><b>a</b> cake (the whole one) · <b>some</b> cake / <b>a piece of</b> cake<br><b>a</b> chicken (alive) · <b>some</b> chicken (food)<br><b>a</b> paper (= a newspaper) · <b>some</b> paper (to write on)</div>
          <div><b class="t">a/an or some?</b><i>She bought <b>a</b> hat, <b>some</b> shoes and <b>some</b> perfume.</i><br><i>Would you like <b>some</b> cheese / <b>a</b> cookie?</i></div>
        </div>`
    },

    {
      type: "match", label: "a … of", sticker: "basket",
      title: "What goes together?",
      instructions: "Drag each word to its container — or tap a word, then tap a gap.",
      pairs: [
        ["a carton of", "milk"],
        ["a loaf of", "bread"],
        ["a bar of", "chocolate"],
        ["a jar of", "honey"],
        ["a bowl of", "soup"],
        ["a cup of", "tea"]
      ]
    },

    {
      type: "cart", label: "shopping game · a / an / some", sticker: "cart",
      title: "Saturday at the Corner Market",
      instructions: "Tap a product on the shelf and choose the right word: <b>a</b>, <b>an</b>, <b>some</b> or <b>a … of</b>. First try = 1 point. When the list is full, read it out loud.",
      store: "Corner Market",
      items: [
        { img: "apple", word: "apple", answer: "an", options: ["a", "an", "some"], tip: "<b>a</b>pple starts with a vowel <b>sound</b>." },
        { img: "bread", word: "bread", answer: "some", options: ["a", "an", "some"], tip: "Bread is uncountable — no <b>a</b>. (or: a loaf of bread)" },
        { img: "umbrella", word: "umbrella", answer: "an", options: ["a", "an", "some"], tip: "<b>u</b>mbrella — vowel sound /ʌ/." },
        { img: "coffee", word: "coffee", answer: "some", options: ["a", "an", "some"], tip: "Coffee in a bag is uncountable." },
        { img: "books", word: "books", answer: "some", options: ["a", "an", "some"], tip: "Plural → <b>some</b>, not a." },
        { img: "coin", word: "money", answer: "some", options: ["a", "an", "some"], tip: "Money is uncountable — never <s>a money</s>." },
        { img: "notebook", word: "notebook", answer: "a", options: ["a", "an", "some"], tip: "One notebook, consonant sound → <b>a</b>." },
        { img: "cake", word: "cake", answer: "a piece of", options: ["a piece of", "a loaf of", "an"], tip: "A slice of a cake = <b>a piece of</b> cake." },
        { img: "luggage", word: "luggage", answer: "some", options: ["a", "an", "some"], tip: "Luggage is uncountable — like furniture." },
        { img: "hourglass", word: "hour of free time", answer: "an", options: ["a", "an", "some"], tip: "<b>h</b>our — the h is silent: /aʊər/ → <b>an</b>." }
      ]
    },

    {
      type: "mcq", label: "countable or uncountable?", sticker: "scale",
      title: "Which is right?",
      instructions: "Choose the right answer.",
      items: [
        { q: "Can I talk to you? I need some ___ .", options: ["advice", "advices", "an advice"], answer: 0 },
        { q: "The guide gave us some useful ___ about the city.", options: ["information", "informations", "an information"], answer: 0 },
        { q: "My sister has long black ___ .", options: ["hair", "hairs", "a hair"], answer: 0 },
        { q: "It’s hard to find ___ in this town.", options: ["a work", "a job", "some job"], answer: 1 },
        { q: "We had ___ on our vacation — sunny every day!", options: ["a wonderful weather", "wonderful weather", "wonderful weathers"], answer: 1 },
        { q: "I want to write a shopping list. Do you have ___ ?", options: ["a paper", "some paper", "papers"], answer: 1 }
      ]
    },

    { type: "part", n: "02", icon: "search", title: "Lesson 1 · a/an or the?", text: "Essential Grammar in Use, Units 69–70" },

    {
      type: "rule", label: "grammar · a/an and the", sticker: "search",
      title: "Any one — or this one",
      html: `
        <div class="vs">
          <div><b class="t">a / an = one of many</b><i>I’ve got <b>a</b> car.</i> (there are a lot of cars)<br><i>Is there <b>a</b> hotel near here?</i><br><i>Chicago is <b>a</b> big city.</i></div>
          <div><b class="t">the = clear which one</b><i>I’m going to wash <b>the</b> car.</i> (my car)<br><i>The hotel was great.</i> (our hotel)<br><i>Washington is <b>the</b> capital of the US.</i> (only one)</div>
        </div>
        <div class="ff">
          <div><b class="t">first a — then the</b><i>I bought <b>a</b> jacket and <b>a</b> shirt. <b>The</b> jacket was cheap, but <b>the</b> shirt was expensive.</i></div>
          <div><b class="t">we both know which</b><b>the</b> door · the floor · the light (of this room)<br><b>the</b> kitchen · the yard (of this house)<br><b>the</b> station · the airport · the city center (of this town)</div>
          <div><b class="t">there is only one</b><b>the</b> sun · the moon · the sky · the world · the sea · the country<br><b>the</b> same · the best · the first floor · the nearest bank<br><b>the</b> top · the middle · the end · the left · the right</div>
          <div><b class="t">the: yes / no</b><b>the</b> radio · <b>the</b> internet · play <b>the</b> piano / the guitar · <b>the</b> police<br>but: watch <b>TV</b> · have <b>breakfast</b> / lunch / dinner · <b>next</b> week · <b>last</b> month</div>
        </div>`
    },

    {
      type: "gapfill", label: "a / an / the", sticker: "pencil",
      title: "A story in eight gaps",
      instructions: "Write <b>a</b>, <b>an</b> or <b>the</b>.",
      items: [
        { text: "Last weekend we stayed at [[a]] small hotel by the lake.", why: "first time — one of many" },
        { text: "[[The]] hotel was old, but the rooms were really nice.", why: "now we know which hotel" },
        { text: "On Saturday morning I had [[an]] egg and some toast for breakfast.", why: "vowel sound" },
        { text: "We went for [[a]] walk in the woods after breakfast.", why: "go for a walk" },
        { text: "[[The]] sky was blue and the sun was shining.", why: "only one sky" },
        { text: "In the evening Dad played [[the]] guitar and we sang.", why: "play the + instrument" },
        { text: "My room was on [[the]] second floor.", why: "the + first / second floor" },
        { text: "It was [[the]] best weekend of the year!", why: "the best" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 speed drill",
      instructions: "Write the phrase or sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "a/an", prompt: "___ hour", answers: ["an hour"] },
        { cue: "a/an", prompt: "___ university", answers: ["a university"] },
        { cue: "plural", prompt: "one child → two ___", answers: ["children", "two children"] },
        { cue: "plural", prompt: "one knife → two ___", answers: ["knives", "two knives"] },
        { cue: "job", prompt: "she / be / dentist", answers: ["She is a dentist.", "She's a dentist."] },
        { cue: "uncountable", prompt: "I / need / advice", answers: ["I need some advice."] },
        { cue: "a … of", prompt: "___ bread (one)", answers: ["a loaf of bread"] },
        { cue: "a … of", prompt: "___ chocolate (one)", answers: ["a bar of chocolate"] },
        { cue: "a or the?", prompt: "Can you open ___ window? (there's only one)", answers: ["the window", "the"] },
        { cue: "a or the?", prompt: "Is there ___ bank near here?", answers: ["a bank", "a"] },
        { cue: "the?", prompt: "I watch ___ TV every evening.", answers: ["TV", "I watch TV every evening."] },
        { cue: "the?", prompt: "I listen to ___ radio in the car.", answers: ["the radio", "the"] }
      ]
    },

    /* ======================= LESSON 2 ======================= */
    { type: "part", n: "03", icon: "map", title: "Lesson 2 · school, home, the movies", text: "Essential Grammar in Use, Unit 71" },

    {
      type: "rule", label: "grammar · go to school / go home / go to the movies", sticker: "map",
      title: "With the or without?",
      html: `
        <div class="vs">
          <div><b class="t">no the — the place’s main purpose</b>go to <b>school</b> · be at school<br>go to <b>work</b> · be at work · start / finish work<br>go to <b>college</b> · be in college<br>go to <b>bed</b> · be in bed<br>go to <b>church</b> · go to <b>prison</b> · be in prison<br>go <b>home</b> · be at <b>home</b> (not <s>go to home</s>)</div>
          <div><b class="t">with the</b>go to <b>the movies</b> · go to <b>the theater</b><br>go to <b>the bank</b> · the post office · the station · the airport<br>go to <b>the city center</b> · the mall<br>go to <b>the doctor</b> · go to <b>the dentist</b><br>go to <b>the hospital</b> · be in the hospital (American English)</div>
        </div>`
    },

    {
      type: "gapfill", label: "where are they? where do they go?", sticker: "pencil",
      title: "Do you need the?",
      instructions: "Complete the sentences. Use <b>the</b> only where you need it.",
      items: [
        { text: "I need to get some cash. I have to go to [[the bank]]. (bank)", why: "the bank" },
        { text: "I’m so tired. I’m going to [[bed]]. Good night! (bed)", why: "go to bed — no the" },
        { text: "If you want to catch a plane, you go to [[the airport]]. (airport)", why: "the airport" },
        { text: "We went to their house, but they weren’t at [[home]]. (home)", why: "at home — no the" },
        { text: "My tooth hurts. I have to go to [[the dentist]] tomorrow. (dentist)", why: "the dentist" },
        { text: "Kids in the US start [[school]] at the age of five or six. (school)", why: "start school — no the" },
        { text: "Let’s go to [[the movies]] on Saturday! (movies)", why: "go to the movies" }
      ]
    },

    { type: "part", n: "04", icon: "thinking", title: "Lesson 2 · flowers or the flowers?", text: "Essential Grammar in Use, Units 72–73" },

    {
      type: "rule", label: "grammar · in general vs these ones · names of places", sticker: "thinking",
      title: "All flowers — or these flowers?",
      html: `
        <div class="vs">
          <div><b class="t">in general — no the</b><i><b>Flowers</b> are beautiful.</i> (all flowers)<br><i>I don’t like <b>cold weather</b>.</i><br><i>I hate <b>exams</b>. I love <b>music</b>.</i><br>sports: <i>I play <b>basketball</b>.</i><br>languages, school subjects: <i><b>English</b> is easy. I like <b>history</b>.</i></div>
          <div><b class="t">these ones — the</b><i><b>The flowers</b> in your yard are beautiful.</i><br><i><b>The weather</b> isn’t very good today.</i><br><i><b>The music</b> in this movie is amazing.</i><br><i>Do you know much about <b>the history</b> of your country?</i></div>
        </div>
        <div class="ff">
          <div><b class="t">places — usually no the</b>countries, states, cities: <b>France</b>, <b>Texas</b>, <b>Cairo</b>, <b>Peru</b><br>streets, squares, parks: <b>Fifth Avenue</b>, <b>Times Square</b>, <b>Central Park</b><br>airports, stations, universities: <b>Kennedy Airport</b>, <b>Harvard University</b></div>
          <div><b class="t">places — the</b><b>the</b> United States · the United Kingdom · the Czech Republic<br>plural names: <b>the</b> Netherlands · the Philippines · the Alps<br>water: <b>the</b> Atlantic · the Black Sea · the Amazon · the Mississippi<br>hotels, museums, theaters: <b>the</b> Grand Hotel · the Science Museum</div>
        </div>`
    },

    {
      type: "mcq", label: "in general or these ones?", sticker: "thinking",
      title: "Which is right?",
      instructions: "Choose the right answer.",
      items: [
        { q: "My favorite sport is ___ .", options: ["soccer", "the soccer"], answer: 0 },
        { q: "I like this hotel. ___ are very big.", options: ["Rooms", "The rooms"], answer: 1 },
        { q: "Everybody needs ___ .", options: ["friends", "the friends"], answer: 0 },
        { q: "“Where’s ___?” “It’s in the fridge.”", options: ["milk", "the milk"], answer: 1 },
        { q: "We swam in the lake. ___ was really cold.", options: ["Water", "The water"], answer: 1 },
        { q: "___ is used a lot in international business.", options: ["English", "The English"], answer: 0 }
      ]
    },

    {
      type: "sort", label: "names of places", sticker: "map",
      title: "the or no the?",
      instructions: "Drag each name to the right box — or tap a name, then tap a box.",
      categories: [
        { name: "the", words: ["Netherlands", "Alps", "Atlantic", "United States", "Grand Hotel"] },
        { name: "no the", words: ["Texas", "Fifth Avenue", "Kennedy Airport", "Harvard University", "Central Park"] }
      ]
    },

    {
      type: "correct", label: "find and fix", sticker: "tools",
      title: "Fix the article",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I’m tired. I’m going to the bed.", answers: ["I'm tired. I'm going to bed.", "I am tired. I am going to bed."] },
        { wrong: "Do you live near city center?", answers: ["Do you live near the city center?"] },
        { wrong: "We went to movies last night.", answers: ["We went to the movies last night."] },
        { wrong: "My favorite subject is the history.", answers: ["My favorite subject is history."] },
        { wrong: "She’s from the Canada.", answers: ["She's from Canada.", "She is from Canada."] },
        { wrong: "The Amazon is a river in the South America.", answers: ["The Amazon is a river in South America."] }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "A weekend in New York",
      instructions: `<span class="timer-note">⏱ 6 minutes</span><br>Read the blog post. Choose the correct option (A–D) for each gap (28–32).`,
      items: [
        { q: "28 · Last month my family spent ___ amazing weekend in New York.", options: ["a", "an", "the", "—"], answer: 1 },
        { q: "29 · We stayed at ___ Plaza Hotel near Central Park.", options: ["a", "an", "the", "—"], answer: 2 },
        { q: "30 · On Saturday we walked along ___ Fifth Avenue and did some shopping.", options: ["a", "an", "the", "—"], answer: 3 },
        { q: "31 · My brother bought ___ new jeans, and I got a T-shirt.", options: ["a", "an", "some", "a pair"], answer: 2 },
        { q: "32 · In the evening we took a boat trip on ___ Hudson River.", options: ["a", "an", "the", "—"], answer: 2 }
      ]
    },

    {
      type: "wheel", label: "speaking · articles", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — watch your <b>a / an / the</b>. Then ask me the same question.",
      items: [
        { icon: "🎒", short: "bag", q: "What’s in your bag right now? <i>There’s a… there are some…</i>" },
        { icon: "🍳", short: "breakfast", q: "What did you have for breakfast today? And what’s <b>the</b> best breakfast in the world?" },
        { icon: "🏙️", short: "town", q: "Describe your town: is there <b>a</b> park, <b>a</b> mall, <b>a</b> river? What’s <b>the</b> best place there?" },
        { icon: "🎵", short: "in general", q: "Talk about things in general: Do you like <b>music</b>, <b>exams</b>, <b>cold weather</b>, <b>dogs</b>?" },
        { icon: "🌍", short: "travel", q: "Which countries would you like to visit? Use <b>the</b> where you need it (the United States, the Alps…)." },
        { icon: "🏫", short: "places", q: "How often do you go to <b>the</b> movies, <b>the</b> doctor, <b>the</b> mall? What time do you go to <b>bed</b>?" },
        { icon: "💼", short: "jobs", q: "What do your family members do? <i>My mom is a…</i> What would you like to be?" },
        { icon: "📚", short: "school", q: "What’s your favorite subject and why? Is <b>English</b> easy or difficult for you?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 speed drill",
      instructions: "Write the sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "go …", prompt: "I'm tired. I / go / bed", answers: ["I'm going to bed.", "I am going to bed."] },
        { cue: "go …", prompt: "she / go / home / now", answers: ["She's going home now.", "She is going home now."] },
        { cue: "go …", prompt: "let's / go / movies", answers: ["Let's go to the movies."] },
        { cue: "go …", prompt: "I / have to / go / dentist", answers: ["I have to go to the dentist."] },
        { cue: "in general", prompt: "I / love / music", answers: ["I love music."] },
        { cue: "this one", prompt: "___ music in this movie is great.", answers: ["The music in this movie is great.", "The"] },
        { cue: "sport", prompt: "I / play / basketball", answers: ["I play basketball."] },
        { cue: "place", prompt: "she / be / from / Netherlands", answers: ["She's from the Netherlands.", "She is from the Netherlands."] },
        { cue: "place", prompt: "he / live / in / Texas", answers: ["He lives in Texas."] },
        { cue: "place", prompt: "we / swim / in / Atlantic", answers: ["We swam in the Atlantic.", "We swim in the Atlantic."] },
        { cue: "place", prompt: "Times Square / be / in / New York", answers: ["Times Square is in New York."] },
        { cue: "a or the?", prompt: "Washington is ___ capital of the US.", answers: ["the capital", "the", "Washington is the capital of the US."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "My town for a visitor." },

    {
      type: "write", label: "writing · my town", sticker: "pencil",
      title: "Welcome to my town",
      instructions: "A visitor from the US is coming to your town. Write <b>6+ sentences</b>: what there is, the best places, what people like. Use <b>a/an</b>, <b>some</b>, <b>the</b> and things in general with <b>no article</b>.",
      words: ["there is a", "there are some", "the best", "the city center", "the river", "the park", "go to the movies", "a lot of", "people love", "music", "food", "sports", "go home", "at home"],
      checks: [
        { label: "a / an + one thing", pattern: "\\b(a|an)\\s+\\w+" },
        { label: "some + plural or uncountable", pattern: "\\bsome\\s+\\w+" },
        { label: "the + clear which one", pattern: "\\bthe\\s+(best|nearest|biggest|city center|center|river|park|station|airport|movies|mall|same)\\b" },
        { label: "no “the” before country / city names", pattern: "^(?![\\s\\S]*\\bthe (Ukraine|Kyiv|Lviv|Odesa|Kharkiv|Zaporizhzhia|France|Poland|Texas|Paris|London)\\b)[\\s\\S]+$" },
        { label: "4+ phrases from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Welcome to my town! It is a small town on a river. There is a big park in the center, and there are some nice cafes near the river. The best place for kids is the new mall. People here love music and sports, so there is a concert in the park every summer. You should try some local food at the market. In the evening we often go to the movies, and then we go home by bus."
    },

    { type: "part", n: "06", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
