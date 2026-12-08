const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "future-bot-egiu27-28-evuel45",
  kicker: "will · won’t · shall · get",
  titleHTML: 'Future <em>bot</em>',
  title: "Future bot",
  subtitle: "What will happen tomorrow? Shall I help? And why is it getting dark so early?",
  stickers: ["robot", "crystal"],
  confetti: ["robot", "crystal", "star", "sparkles", "shooting-star"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "crystal", title: "Lesson 1 · Tomorrow I’ll be…", text: "will and won’t for the future." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "crystal",
      title: "What will happen?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A big scoreboard at a sports game" src="${IMG("scoreboard.jpg")}"><figcaption><b>A</b><small>Photo: DXR · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A road in thick fog" src="${IMG("fog.jpg")}"><figcaption><b>B</b><small>Photo: Abdul Momin · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: The game isn’t over yet. Who do you think <b>will win</b>? Why?</li>
          <li>Do you think your favorite team <b>will win</b> its next game?</li>
          <li>B: Look at the fog! <b>Will</b> it <b>be</b> sunny tomorrow, do you think?</li>
          <li>Where <b>will</b> you <b>be</b> at ten o’clock tomorrow?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · will + verb", sticker: "crystal",
      title: "will / won’t",
      html: `
        <div class="ff">
          <div><b class="t">+ will (’ll)</b>I / you / he / she / it / we / they <b>will</b> + be / win / come<br><i>Today Ella is in Chicago. Tomorrow she<b>’ll be</b> in Denver.</i><br><i>Leave the cookies on the table. My brother <b>will eat</b> them!</i></div>
          <div><b class="t">− won’t = will not</b><i>I <b>won’t be</b> at home tomorrow.</i><br><i>Don’t drink cola at night. You <b>won’t sleep</b>.</i></div>
          <div><b class="t">? Will … ?</b><i><b>Will</b> you <b>be</b> at home tonight?</i><br><i><b>Will</b> it <b>rain</b> tomorrow?</i></div>
          <div><b class="t">I think … will</b><i>I think Mia <b>will pass</b> the test.</i><br><i>I <b>don’t think</b> it <b>will rain</b>. <s>I think it won’t rain</s></i><br><i>We<b>’ll probably</b> go out tonight.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">already decided / arranged 📅</b>I’m doing · I’m going to<br><i>We<b>’re going</b> to the movies on Saturday. We have tickets!</i> <s>We will go</s></div>
          <div><b class="t">not decided · I think / I expect 🔮</b>will<br><i>I think we<b>’ll have</b> a great time.</i></div>
        </div>
        <p class="big"><b>shall</b> = will, but only with <b>I</b> and <b>we</b>: <i>I shall be late. We shall win.</i> It’s formal — Americans usually say <b>will</b>. <s>Tom shall be late</s> → Tom <b>will</b> be late.</p>`
    },

    {
      type: "mcq", label: "grammar · was · is · will be", sticker: "map",
      title: "Where’s Ella?",
      instructions: "Ella is traveling around the US. <b>Today</b> she’s in Chicago. Choose the right form.",
      items: [
        { q: "Yesterday ___ in Detroit.", options: ["she was", "she’s", "she’ll be"], answer: 0 },
        { q: "Tomorrow ___ in Denver.", options: ["she was", "she’s", "she’ll be"], answer: 2 },
        { q: "At the moment ___ in a café near the lake.", options: ["she was", "she’s", "she’ll be"], answer: 1 },
        { q: "Next week ___ in San Francisco.", options: ["she was", "she’s", "she’ll be"], answer: 2 },
        { q: "Three days ago ___ in New York.", options: ["she was", "she’s", "she’ll be"], answer: 0 },
        { q: "At the end of her trip ___ very tired!", options: ["she was", "she’s", "she’ll be"], answer: 2 }
      ]
    },

    {
      type: "gapfill", label: "grammar · will or won’t", sticker: "pencil",
      title: "will or won’t?",
      instructions: "Write <b>will (’ll)</b> or <b>won’t</b>.",
      items: [
        { text: "Don’t eat so much candy before dinner. You [[won’t|will not]] be hungry.", why: "a bad result → won’t." },
        { text: "“Are you ready?” “Almost! I [[will|’ll|'ll]] be ready in two minutes.”", why: "the future → I’ll." },
        { text: "Take your jacket. It [[will|’ll|'ll]] be cold tonight.", why: "a prediction → It’ll be." },
        { text: "I’m going to my grandma’s this weekend, so I [[won’t|will not]] be at the party.", why: "I’m not there → won’t." },
        { text: "It’s Mia’s birthday on Friday. She [[will|’ll|'ll]] be twelve.", why: "the future → She’ll be." },
        { text: "Sorry I forgot your book. It [[won’t|will not]] happen again!", why: "a promise → won’t happen." },
        { text: "Don’t worry about the test. It [[won’t|will not]] be difficult.", why: "not difficult → won’t be." },
        { text: "Go to bed early and you [[will|’ll|'ll]] feel better in the morning.", why: "the result → you’ll feel." }
      ]
    },

    {
      type: "rephrase", label: "grammar · I think / I don’t think", sticker: "thinking",
      title: "What do you think?",
      instructions: "Write the sentence with <b>I think … will</b> (👍) or <b>I don’t think … will</b> (👎).",
      items: [
        { prompt: "👍 Lily will win the race", key: "I think…", answers: ["I think Lily will win the race."] },
        { prompt: "👎 it won’t snow tomorrow", key: "I don’t think…", answers: ["I don't think it will snow tomorrow."] },
        { prompt: "👍 you’ll love this movie", key: "I think…", answers: ["I think you will love this movie."] },
        { prompt: "👎 the test won’t be hard", key: "I don’t think…", answers: ["I don't think the test will be hard."] },
        { prompt: "👎 Max won’t come to the party", key: "I don’t think…", answers: ["I don't think Max will come to the party."] },
        { prompt: "👍 we’ll be late", key: "I think…", answers: ["I think we will be late."] }
      ]
    },

    {
      type: "sort", label: "sort · decided or not?", sticker: "calendar",
      title: "Calendar or crystal ball?",
      instructions: "Is it <b>already decided / arranged</b> or a <b>prediction / not decided</b>? Drag each sentence — or tap it, then tap a box.",
      categories: [
        { name: "📅 decided · I’m doing / going to", words: ["We’re flying to Miami on Monday.", "I’m going to paint my room.", "Dad’s working late tonight.", "They’re having a party on Saturday."] },
        { name: "🔮 prediction · will", words: ["I think it’ll rain.", "You’ll love the new teacher.", "Maybe I’ll be a vet one day.", "The game will be exciting."] }
      ]
    },

    {
      type: "mcq", label: "which is right?", sticker: "question",
      title: "will or I’m doing?",
      instructions: "Choose the right answer.",
      items: [
        { q: "We ___ to the concert tonight. We have tickets!", options: ["’ll go", "’re going"], answer: 1 },
        { q: "“What ___ tomorrow evening?” “Nothing special.”", options: ["will you do", "are you doing"], answer: 1 },
        { q: "I’m sure Grandma ___ us some cookies. She always does!", options: ["will give", "is giving"], answer: 0 },
        { q: "“Why are you putting on your shoes?” “I ___ out.”", options: ["’ll go", "’m going"], answer: 1 },
        { q: "Do you think it ___ tomorrow?", options: ["will snow", "is snowing"], answer: 0 },
        { q: "___ at home tomorrow evening?", options: ["Will you be", "Shall you be"], answer: 0 }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix the future",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I think it won’t rain today.", answers: ["I don't think it will rain today."] },
        { wrong: "Tom shall be late tomorrow.", answers: ["Tom will be late tomorrow.", "Tom'll be late tomorrow."] },
        { wrong: "We will go to the movies tonight. We have tickets.", answers: ["We're going to the movies tonight. We have tickets.", "We are going to the movies tonight. We have tickets."] },
        { wrong: "Will you to come to my party?", answers: ["Will you come to my party?"] },
        { wrong: "She wills be 13 next month.", answers: ["She will be 13 next month.", "She'll be 13 next month."] },
        { wrong: "I won’t to forget your birthday.", answers: ["I won't forget your birthday.", "I will not forget your birthday."] }
      ]
    },

    {
      type: "wheel", label: "speaking · predictions", sticker: "crystal",
      title: "Spin the crystal ball",
      start: "Spin the wheel. Answer with <b>will</b> — then ask me the same question.",
      items: [
        { icon: "🕙", short: "10 a.m.", q: "Where <b>will</b> you <b>be</b> at ten o’clock tomorrow? And at midnight tonight?" },
        { icon: "🏆", short: "winner", q: "Who do you think <b>will win</b> the next big game or show?" },
        { icon: "🌦️", short: "weather", q: "What <b>will</b> the weather <b>be</b> like tomorrow, do you think?" },
        { icon: "🔟", short: "10 years", q: "What <b>will</b> you <b>be</b> like in ten years? Where <b>will</b> you live?" },
        { icon: "📱", short: "phones", q: "Do you think people <b>will</b> still <b>use</b> phones in 50 years? What <b>will</b> they use?" },
        { icon: "🎂", short: "birthday", q: "How old <b>will</b> you <b>be</b> on your next birthday? <b>Will</b> you <b>have</b> a party?" },
        { icon: "📚", short: "next week", q: "Do you think next week <b>will be</b> easy or busy? Why?" },
        { icon: "🎬", short: "movie", q: "Think of a new movie or game. Do you think it <b>will be</b> good?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / be / at home / tomorrow", answers: ["I'll be at home tomorrow.", "I will be at home tomorrow."] },
        { cue: "−", prompt: "you / not / sleep", answers: ["You won't sleep.", "You will not sleep."] },
        { cue: "?", prompt: "you / be / at school / tomorrow", answers: ["Will you be at school tomorrow?"] },
        { cue: "I think", prompt: "it / rain", answers: ["I think it will rain.", "I think it'll rain."] },
        { cue: "I don’t think", prompt: "it / rain", answers: ["I don't think it will rain.", "I don't think it'll rain."] },
        { cue: "+", prompt: "she / be / 13 / next year", answers: ["She'll be 13 next year.", "She will be 13 next year."] },
        { cue: "−", prompt: "it / not / happen / again", answers: ["It won't happen again.", "It will not happen again."] },
        { cue: "probably", prompt: "we / go out / tonight", answers: ["We'll probably go out tonight.", "We will probably go out tonight."] },
        { cue: "?", prompt: "the test / be / difficult", answers: ["Will the test be difficult?"] },
        { cue: "I think", prompt: "you / love / this book", answers: ["I think you'll love this book.", "I think you will love this book."] },
        { cue: "−", prompt: "I / not / be / late", answers: ["I won't be late.", "I will not be late."] },
        { cue: "? 📅 arranged", prompt: "what / you / do / tomorrow", answers: ["What are you doing tomorrow?"] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "02", icon: "robot", title: "Lesson 2 · I’ll help! Shall I…?", text: "Offers and decisions you make right now." },

    {
      type: "rule", label: "grammar · I’ll · Shall I / Shall we", sticker: "robot",
      title: "I’ll do it!",
      html: `
        <div class="ff">
          <div><b class="t">offer 🤝</b><i>“My bag is so heavy.” “<b>I’ll carry</b> it for you.”</i><br><i><b>I’ll call</b> you tomorrow, OK?</i></div>
          <div><b class="t">decide now 💡</b><i>I’m tired. <b>I think I’ll go</b> to bed early.</i><br><i>It’s raining. <b>I don’t think I’ll go</b> out.</i></div>
          <div><b class="t">Shall I … ? 🙋</b>= Is it a good idea? Do you want me to?<br><i>It’s hot in here. <b>Shall I open</b> the window?</i><br><i>I’m going to a party. What <b>shall I wear</b>?</i></div>
          <div><b class="t">Shall we … ? 👯</b><i>It’s a nice day. <b>Shall we go</b> for a walk?</i><br><i>“Let’s go out.” “OK. What time <b>shall we meet</b>?”</i></div>
        </div>
        <div class="vs">
          <div><b class="t">NOT present simple ✗</b><i>I’ll call you tomorrow.</i> <s>I call you tomorrow</s><br><i>I think I’ll go to bed.</i> <s>I think I go to bed</s></div>
          <div><b class="t">decided BEFORE → not I’ll</b><i>I<b>’m working</b> tomorrow.</i> <s>I’ll work</s><br><i>I<b>’m going to sell</b> my old bike.</i> <s>I’ll sell</s></div>
        </div>`
    },

    {
      type: "helper", label: "game · helper bot", sticker: "robot",
      title: "Helper bot on Maple Street",
      instructions: "You’re a helper robot! Fly to each neighbor, read the problem and pick the best <b>offer</b>. Then say it out loud — the site listens. <b>First try = 1 point</b>, saying it = 1 more.",
      building: "Maple Street 12",
      ask: "What does the robot say? Pick the best offer.",
      people: [
        { name: "Mrs. Lopez", color: "#FF6B35", problem: "These grocery bags are so heavy!", options: ["I’ll carry them for you.", "I carry them for you.", "Shall I open the window?"], answer: 0, say: "I’ll carry them for you.", keys: ["carry them", "carry the bags", "carry your bags"], no: "Careful: an offer right now = I’ll + verb." },
        { name: "Jake", color: "#2EC4B6", problem: "It’s so dark in here. I can’t read!", options: ["Shall I turn off the light?", "Shall I turn on the light?", "I turn on the light."], answer: 1, say: "Shall I turn on the light?", keys: ["turn on the light", "turn the light on"], no: "Dark room → the light needs to go on." },
        { name: "Mia", color: "#B892F0", problem: "Phew! It’s really hot in this room.", options: ["Shall I close the window?", "I open the window.", "Shall I open the window?"], answer: 2, say: "Shall I open the window?", keys: ["open the window"], no: "Hot room → fresh air!" },
        { name: "Mr. Kim", color: "#FFB703", problem: "I’m so hungry, and there’s no food at home.", options: ["I’ll make you a sandwich.", "I make you a sandwich.", "I’ll eat a sandwich."], answer: 0, say: "I’ll make you a sandwich.", keys: ["make you a sandwich", "make a sandwich"], no: "Help him — don’t eat his lunch! 😄" },
        { name: "Ava", color: "#E5484D", problem: "I don’t understand this math problem.", options: ["I’ll go to bed.", "I’ll show you.", "I show you."], answer: 1, say: "I’ll show you.", keys: ["show you"], no: "Offer to help with the math." },
        { name: "Ben", color: "#3A86FF", problem: "This TV show is so boring.", options: ["Shall I turn off the TV?", "Shall I turn on the TV?", "I turn off the TV."], answer: 0, say: "Shall I turn off the TV?", keys: ["turn off the tv", "turn the tv off"], no: "Boring show → switch it off." },
        { name: "Grandpa Joe", color: "#8D6E63", problem: "The doorbell is ringing, but I’m in the kitchen!", options: ["Shall I answer the door?", "I answer the door.", "Shall I turn off the light?"], answer: 0, say: "Shall I answer the door?", keys: ["answer the door", "get the door", "open the door"], no: "Somebody is at the door…" },
        { name: "Emma", color: "#06D6A0", problem: "I need to call my mom, but my phone is dead.", options: ["I lend you my phone.", "Shall I call you tomorrow?", "I’ll lend you my phone."], answer: 2, say: "I’ll lend you my phone.", keys: ["lend you my phone", "give you my phone"], no: "She needs a phone right now." }
      ]
    },

    {
      type: "dragwords", label: "grammar · I think I’ll / I don’t think I’ll", sticker: "thinking",
      title: "Decide now",
      instructions: "Put the verbs in the gaps. <b>Two words are extra</b> — after <b>I’ll</b> we use the <b>base form</b>.",
      extra: ["watching", "bought"],
      items: [
        "I’m so hungry. I think I’ll [[have]] a sandwich.",
        "It’s raining. I don’t think I’ll [[play]] soccer today.",
        "I love these sneakers! I think I’ll [[buy]] them.",
        "I feel really tired. I think I’ll [[go]] to bed early.",
        "This game is too expensive. I don’t think I’ll [[get]] it.",
        "There’s a great show on TV tonight. I think I’ll [[stay]] home."
      ]
    },

    {
      type: "mcq", label: "which is right?", sticker: "question",
      title: "I call or I’ll call?",
      instructions: "Choose the right answer.",
      items: [
        { q: "I ___ you tomorrow, OK?", options: ["call", "’ll call"], answer: 1 },
        { q: "I haven’t cleaned my room yet. I ___ it later.", options: ["do", "’ll do"], answer: 1 },
        { q: "I love basketball. I ___ a lot of games on TV.", options: ["watch", "’ll watch"], answer: 0 },
        { q: "Jake ___ a new bike. He told me last week.", options: ["will buy", "is going to buy"], answer: 1 },
        { q: "“This is Ava’s pencil case.” “OK. I ___ it to her.”", options: ["give", "’ll give"], answer: 1 },
        { q: "I can’t come tomorrow night. I ___ at my aunt’s café.", options: ["’ll work", "’m working"], answer: 1 }
      ]
    },

    {
      type: "rephrase", label: "grammar · Shall we … ?", sticker: "speech",
      title: "Let’s… Shall we…?",
      instructions: "Your friend has an idea. Ask a question with <b>shall we</b> and the words in the box.",
      items: [
        { prompt: "“Let’s go out tonight.”", key: "where", answers: ["Where shall we go?"] },
        { prompt: "“Let’s have a picnic.”", key: "what / take", answers: ["What shall we take?"] },
        { prompt: "“Let’s watch a movie.”", key: "which movie / watch", answers: ["Which movie shall we watch?"] },
        { prompt: "“Let’s have a party.”", key: "who / invite", answers: ["Who shall we invite?"] },
        { prompt: "“Let’s meet tomorrow.”", key: "what time / meet", answers: ["What time shall we meet?"] }
      ]
    },

    { type: "part", n: "03", icon: "umbrella", title: "Lesson 2 · get", text: "get tired · get a taxi · get home" },

    {
      type: "rule", label: "vocabulary · get / got / got", sticker: "umbrella",
      title: "One verb, three jobs",
      html: `
        <div class="photos one">
          <figure class="photo"><img loading="lazy" alt="A street in a heavy snowstorm" src="${IMG("snowstorm.jpg")}"><figcaption><b>It’s getting cold!</b><small>Photo: Wilfredor · CC0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <div class="ff">
          <div><b class="t">A · get + adjective = a change</b>It’s light → it’s <b>getting dark</b> → it’s dark.<br>She’s sick → she’s <b>getting better</b> → she’s well.<br><i>I’m <b>getting tired</b>. It’s raining — I’m <b>getting wet</b>!</i></div>
          <div><b class="t">B · get + noun = buy or find</b>get <b>a ticket</b> · get <b>some milk</b> · get <b>a taxi</b> · get <b>a job</b> · get <b>a doctor</b><br><i>Do you want a drink? I can <b>get</b> some juice.</i></div>
          <div><b class="t">C · expressions</b><b>get married</b> · <b>get to</b> a place (= arrive) · <b>get back</b> (= come back) · <b>get home</b><br><i>Call me when you <b>get to</b> Chicago. How can I <b>get to</b> the airport?</i></div>
          <div><b class="t">NO “to” ✗</b><i>When I <b>get home</b>, I have a snack.</i> <s>get to home</s><br><i>We <b>get there</b> at 6.</i> <s>get to there</s></div>
        </div>`
    },

    {
      type: "dragwords", label: "words · get + adjective", sticker: "umbrella",
      title: "What’s happening?",
      instructions: "Put the adjectives in the gaps. <b>Two words are extra.</b>",
      extra: ["hot", "light"],
      items: [
        "The sun is going down. It’s getting [[dark]].",
        "Close the window, please. I’m getting [[cold]].",
        "She was sick last week, but she’s getting [[better]] now.",
        "It’s raining and I don’t have an umbrella! I’m getting [[wet]]!",
        "We walked for five hours. We got really [[tired]].",
        "I ate three burgers and I got [[sick]]."
      ]
    },

    {
      type: "match", label: "get = buy or find", sticker: "shop",
      title: "What do you get if…",
      instructions: "Drag each thing to the situation — or tap a thing, then tap a gap.",
      pairs: [
        ["you’re thirsty?", "a drink"],
        ["somebody is very sick?", "a doctor"],
        ["you want to read the news?", "a newspaper"],
        ["you need to get to the airport fast?", "a taxi"],
        ["you want to earn some money?", "a job"],
        ["it’s raining and you want to go out?", "an umbrella"]
      ]
    },

    {
      type: "gapfill", label: "get · expressions", sticker: "map",
      title: "Get there!",
      instructions: "Write <b>get to / get home / get back / get there / get married</b> in the right form.",
      items: [
        { text: "When you [[get to]] Chicago, call me!" + H("arrive in"), why: "get to + a place = arrive." },
        { text: "What time do you usually [[get home]] after school?" + H("arrive home"), why: "get home — no to." },
        { text: "My cousin is [[getting married]] in June!" + H("marry"), why: "is getting married." },
        { text: "The bus [[gets to]] our school at 8:15." + H("arrives at"), why: "he/she/it → gets to." },
        { text: "See you when you [[get back]] from your trip!" + H("return"), why: "get back = come back." },
        { text: "It’s a long drive. We’ll [[get there]] at nine o’clock." + H("arrive"), why: "get there — no to." }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix the get",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "When I get to home, I have a snack.", answers: ["When I get home, I have a snack."] },
        { wrong: "We get to there at 6.", answers: ["We get there at 6."] },
        { wrong: "It’s get dark.", answers: ["It's getting dark.", "It is getting dark."] },
        { wrong: "My sister gets married last year.", answers: ["My sister got married last year."] },
        { wrong: "How can I get the airport?", answers: ["How can I get to the airport?"] }
      ]
    },

    {
      type: "wheel", label: "speaking · offers & get", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me.",
      items: [
        { icon: "🍕", short: "offer", q: "Your friend is hungry and tired. Make two offers: <b>I’ll …</b> / <b>Shall I …?</b>" },
        { icon: "🌧️", short: "rainy day", q: "It’s raining on Saturday. What <b>shall we</b> do? Give three ideas." },
        { icon: "🏠", short: "get home", q: "What time do you usually <b>get home</b>? How do you <b>get there</b>?" },
        { icon: "😴", short: "tired", q: "When do you <b>get tired</b>? What do you do then?" },
        { icon: "💍", short: "married", q: "At what age do people usually <b>get married</b> in your country?" },
        { icon: "🎁", short: "present", q: "Your friend’s birthday is next week. What <b>shall we get</b> her?" },
        { icon: "🌙", short: "dark", q: "In winter it <b>gets dark</b> early. Do you like it? What do you do in the evenings?" },
        { icon: "🎉", short: "party", q: "Let’s have a party! Who <b>shall we</b> invite? What <b>shall we</b> eat?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "offer", prompt: "I / carry / your bag", answers: ["I'll carry your bag.", "I will carry your bag."] },
        { cue: "Shall I…?", prompt: "open / the window", answers: ["Shall I open the window?"] },
        { cue: "decide now", prompt: "I think / I / go / to bed", answers: ["I think I'll go to bed.", "I think I will go to bed."] },
        { cue: "Shall we…?", prompt: "where / go", answers: ["Where shall we go?"] },
        { cue: "get + adj · now", prompt: "it / get / dark", answers: ["It's getting dark.", "It is getting dark."] },
        { cue: "get + adj · now", prompt: "I / get / tired", answers: ["I'm getting tired.", "I am getting tired."] },
        { cue: "get = buy", prompt: "I / need / get / some milk", answers: ["I need to get some milk."] },
        { cue: "arrive", prompt: "what time / you / get home", answers: ["What time do you get home?"] },
        { cue: "past", prompt: "they / get married / in 2020", answers: ["They got married in 2020."] },
        { cue: "offer", prompt: "I / call / you / tomorrow", answers: ["I'll call you tomorrow.", "I will call you tomorrow."] },
        { cue: "Shall we…?", prompt: "what time / meet", answers: ["What time shall we meet?"] },
        { cue: "future · no to", prompt: "we / get there / at 9", answers: ["We'll get there at 9.", "We will get there at 9."] }
      ]
    },

    {
      type: "write", label: "writing · a message", sticker: "phone",
      title: "Saturday plans",
      instructions: "Write a message to a friend about Saturday (<b>6+ sentences</b>): two predictions with <b>will / I think … will</b>, one offer (<b>I’ll … / Shall I …?</b>), one question with <b>Shall we …?</b> and <b>get</b> two times.",
      words: ["will", "won’t", "I think", "I don’t think", "probably", "I’ll", "Shall I", "Shall we", "get home", "get to", "get tired", "getting", "get some"],
      checks: [
        { label: "will / ’ll / won’t — 2 times", pattern: "(\\bwill\\b|\\bwon['’]t\\b|['’]ll\\b)", min: 2 },
        { label: "I think … will / I don’t think … will", pattern: "\\bthink\\b[^.!?]*(\\bwill\\b|['’]ll\\b)" },
        { label: "an offer: I’ll … or Shall I …?", pattern: "\\b(I['’]ll|I will|Shall I)\\b" },
        { label: "a question with Shall we …?", pattern: "\\bshall we\\b" },
        { label: "get / gets / getting / got — 2 times", pattern: "\\b(get|gets|getting|got)\\b", min: 2 },
        { label: "no “get to home / get to there”", pattern: "^(?![\\s\\S]*\\bget(s|ting)? to (home|there)\\b)[\\s\\S]+$" },
        { label: "4+ phrases from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Hi Ava! I think Saturday will be fun. They say it’ll be sunny, so shall we go to the park? I’ll bring some sandwiches. Shall I get some juice too? I usually get home at two, so I’ll call you then. I don’t think we’ll get tired — we can play all day!"
    },

    { type: "part", n: "04", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
