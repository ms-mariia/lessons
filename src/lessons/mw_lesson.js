const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "will-shall-egiu27-28-evuel44",
  kicker: "will · won’t · I’ll · shall · bring",
  titleHTML: 'What <em>will</em> happen?',
  title: "What will happen?",
  subtitle: "Tomorrow she’ll be in Miami. I think you’ll win! I’ll help you. Shall we go? And bring or take?",
  stickers: ["crystal", "gift"],
  confetti: ["crystal", "star", "sparkles", "shooting-star", "gift"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Checkpoint 2 — the traps." },

    {
      type: "mcq", label: "review · last time", sticker: "repeat",
      title: "Checkpoint 2: quick check",
      instructions: "Eight sentences like the ones in your test. Choose the right answer.",
      items: [
        { q: "At 8 o’clock last night I ___ TV.", options: ["was watching", "watched", "am watching"], answer: 0 },
        { q: "She was reading when the phone ___.", options: ["rang", "was ringing", "rings"], answer: 0 },
        { q: "Look at those black clouds! It ___ rain.", options: ["is going to", "goes to", "going"], answer: 0 },
        { q: "I ___ my friends on Saturday. We have tickets for the movies.", options: ["’m meeting", "meet", "meeting"], answer: 0 },
        { q: "___ two lamps in my room.", options: ["There is", "There are", "It is"], answer: 1 },
        { q: "___ a big storm last night.", options: ["There was", "There were", "It was"], answer: 0 },
        { q: "How long does it ___ you to get to school?", options: ["take", "took", "takes"], answer: 0 },
        { q: "My new friend comes ___ Poland.", options: ["from", "of", "out"], answer: 0 }
      ]
    },

    { type: "part", n: "01", icon: "trophy", title: "Warm-up", text: "Two photos. What will happen?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "trophy",
      title: "Who will win?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An old scoreboard above an empty stadium" src="${IMG("scoreboard.jpg")}"><figcaption><b>A</b><small>Photo: DXR · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A clay tennis court with red seats" src="${IMG("court.jpg")}"><figcaption><b>B</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: The stadium is empty now. Who <b>will</b> play here next weekend? Who <b>will win</b>, do you think?</li>
          <li>Do you like soccer or basketball? Which team <b>will win</b> the next big game?</li>
          <li>B: A tennis court. <b>Will</b> it <b>be</b> sunny tomorrow? <b>Will</b> people <b>play</b> here?</li>
          <li>Where <b>will</b> you <b>be</b> at 10 o’clock tomorrow? I<b>’ll be</b> at…</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "crystal", title: "Tomorrow she’ll be…", text: "Essential Grammar in Use · Unit 27" },

    {
      type: "rule", label: "grammar · will / won’t", sticker: "crystal",
      title: "will + verb",
      html: `
        <div class="ff">
          <div><b class="t">will + verb 🔮</b>I / you / he / she / we / they <b>will</b> (’ll) <b>be</b> / <b>win</b> / <b>come</b>.<br><i>Today she’s in New York. Tomorrow she<b>’ll be</b> in Chicago.</i><br><i>Call me tonight. I<b>’ll be</b> at home.</i></div>
          <div><b class="t">− and ?</b><b>won’t</b> = will not<br><i>I <b>won’t be</b> at school tomorrow.</i><br><i><b>Will</b> you <b>be</b> at home tonight? — Yes, I <b>will</b>. / No, I <b>won’t</b>.</i></div>
          <div><b class="t">I think … will</b><i>I <b>think</b> Ella <b>will win</b>.</i><br><i>I <b>don’t think</b> it <b>will rain</b>.</i> (not <s>I think it won’t rain</s>)<br><i>Do you think the test <b>will be</b> hard?</i></div>
          <div><b class="t">probably</b><i>We<b>’ll probably</b> go out tonight.</i><br><i>She<b>’ll probably</b> be late.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">we think / we know → will</b><i>It <b>will be</b> cold tomorrow.</i><br><i>Ben <b>will be</b> 13 next week.</i></div>
          <div><b class="t">a plan we made → -ing / going to</b><i>We<b>’re going</b> to the movies on Saturday.</i> (We have tickets!)<br>not <s>We will go</s></div>
        </div>
        <p class="note">💡 <b>shall</b> = will with <b>I</b> and <b>we</b>, but in American English we just say <b>will</b>. We use <b>shall</b> in questions: <i>Shall I…? Shall we…?</i> (Lesson 2)</p>`
    },

    {
      type: "dragwords", label: "grammar · was · is · will be", sticker: "map",
      title: "Leo’s trip",
      instructions: "Leo is traveling around the US. Put in <b>he was</b>, <b>he’s</b> or <b>he’ll be</b>. <b>Two chips are extra.</b>",
      extra: ["he will", "he were"],
      items: [
        "🗓 yesterday — Boston → Yesterday [[he was]] in Boston.",
        "🗓 now — New York → At the moment [[he’s]] in New York.",
        "🗓 tomorrow — Washington → Tomorrow [[he’ll be]] in Washington.",
        "🗓 last week — Chicago → Last week [[he was]] in Chicago.",
        "🗓 next week — Miami → Next week [[he’ll be]] in Miami.",
        "🗓 the end of the trip 😴 → At the end of his trip [[he’ll be]] very tired."
      ]
    },

    {
      type: "mcq", label: "grammar · will or won’t?", sticker: "question",
      title: "Will or won’t?",
      instructions: "Choose <b>will</b> or <b>won’t</b>.",
      items: [
        { q: "Don’t drink cola before bed. You ___ sleep.", options: ["will", "won’t"], answer: 1 },
        { q: "It’s Ella’s birthday on Friday. She ___ be 14.", options: ["will", "won’t"], answer: 0 },
        { q: "Take a coat. It ___ be cold this evening.", options: ["will", "won’t"], answer: 0 },
        { q: "I’m sorry I was late. It ___ happen again.", options: ["will", "won’t"], answer: 1 },
        { q: "The sun is shining. It ___ rain today.", options: ["will", "won’t"], answer: 1 },
        { q: "Wait for me! I ___ be ready in two minutes.", options: ["will", "won’t"], answer: 0 }
      ]
    },

    {
      type: "rephrase", label: "grammar · I think / I don’t think", sticker: "thinking",
      title: "What do you think?",
      instructions: "Write sentences with <b>I think … will</b> (✓) or <b>I don’t think … will</b> (✗).",
      items: [
        { prompt: "(✓) our team / win / the game", key: "I think…", answers: ["I think our team will win the game."] },
        { prompt: "(✗) it / rain / tomorrow", key: "I don’t think…", answers: ["I don't think it will rain tomorrow.", "I don't think it'll rain tomorrow."] },
        { prompt: "(✓) Mom / like / her present", key: "I think…", answers: ["I think Mom will like her present."] },
        { prompt: "(✗) the test / be / difficult", key: "I don’t think…", answers: ["I don't think the test will be difficult."] },
        { prompt: "(✗) I / be / at home / tonight", key: "I don’t think…", answers: ["I don't think I will be at home tonight.", "I don't think I'll be at home tonight."] },
        { prompt: "(✓) you / enjoy / the movie", key: "I think…", answers: ["I think you will enjoy the movie.", "I think you'll enjoy the movie."] }
      ]
    },

    {
      type: "mcq", label: "grammar · plan or prediction?", sticker: "calendar",
      title: "Plan or prediction?",
      instructions: "Which is right? Remember: a plan we already made → <b>-ing</b>.",
      items: [
        { q: "We ___ to the movies tonight. We have tickets.", options: ["’ll go", "’re going"], answer: 1 },
        { q: "I’m sure Grandma ___ us. She’s very kind.", options: ["will help", "is helping"], answer: 0 },
        { q: "“What ___ tomorrow evening?” “Nothing. I’m free.”", options: ["will you do", "are you doing"], answer: 1 },
        { q: "Do you think it ___ tomorrow?", options: ["will snow", "is snowing"], answer: 0 },
        { q: "Ben can’t come on Saturday. He ___ his grandparents.", options: ["’ll visit", "’s visiting"], answer: 1 },
        { q: "___ at home this evening?", options: ["Will you be", "Shall you be"], answer: 0 }
      ]
    },

    { type: "part", n: "03", icon: "crystal", title: "Fortune cookies", text: "Crack — choose — say it." },

    {
      type: "fortune", label: "fortune cookie game · choose & say it", sticker: "crystal",
      title: "The fortune cookie shop",
      instructions: "Click a cookie to crack it. Read the little paper and choose the right words. <b>Only your first choice counts!</b> Then say the whole sentence: <i>Tomorrow you will be very tired.</i>",
      cookies: [
        { ctx: "You’re going to bed at 2 a.m. tonight.", text: "Tomorrow you ___ be very tired.", options: ["will", "won’t"], answer: 0, say: "Tomorrow you will be very tired.", must: ["will be very tired"] },
        { ctx: "You studied every day this week.", text: "You ___ fail the test. Don’t worry!", options: ["will", "won’t"], answer: 1, say: "You won’t fail the test.", must: ["will not fail"] },
        { ctx: "Your best friend’s birthday is next Sunday. You have a great present.", text: "She ___ love your present.", options: ["will", "won’t"], answer: 0, say: "She will love your present.", must: ["will love"] },
        { ctx: "Your team is training very hard.", text: "I think your team ___ the game.", options: ["will win", "wins", "is winning"], answer: 0, say: "I think your team will win the game.", must: ["will win"] },
        { ctx: "The weather app shows ☀️ all week.", text: "I ___ it will rain this week.", options: ["think", "don’t think"], answer: 1, say: "I don’t think it will rain this week.", must: ["do not think", "will rain"] },
        { ctx: "You’re taking your umbrella today.", text: "You ___ get wet.", options: ["will", "won’t"], answer: 1, say: "You won’t get wet.", must: ["will not get wet"] },
        { ctx: "Next year you’re going to a new school.", text: "You ___ make a lot of new friends.", options: ["will", "won’t"], answer: 0, say: "You will make a lot of new friends.", must: ["will make"] },
        { ctx: "It’s 11 a.m. on a school day.", text: "At 11 a.m. tomorrow you ___ at school.", options: ["’ll be", "are", "were"], answer: 0, say: "At 11 a.m. tomorrow you will be at school.", must: ["will be at school"] }
      ]
    },

    {
      type: "wheel", label: "speaking · will", sticker: "speech",
      title: "Spin and predict",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🕙", short: "10 a.m.", q: "Where <b>will</b> you <b>be</b> at 10 o’clock tomorrow?" },
        { icon: "🌦️", short: "weather", q: "What <b>will</b> the weather <b>be</b> like tomorrow, do you think?" },
        { icon: "⚽", short: "game", q: "Which team <b>will win</b> the next big game? Why do you think so?" },
        { icon: "🎂", short: "birthday", q: "How old <b>will</b> you <b>be</b> next year? What <b>will</b> your birthday <b>be</b> like?" },
        { icon: "🏫", short: "5 years", q: "What <b>will</b> your life <b>be</b> like in five years?" },
        { icon: "📱", short: "future", q: "<b>Will</b> people <b>use</b> phones in 50 years? What <b>will</b> they <b>use</b>?" },
        { icon: "🌙", short: "midnight", q: "Where <b>will</b> you <b>be</b> at midnight tonight?" },
        { icon: "📝", short: "test", q: "Do you think the next English test <b>will be</b> easy or difficult? Why?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 drill: will",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / be / at home / tonight", answers: ["I'll be at home tonight.", "I will be at home tonight."] },
        { cue: "−", prompt: "I / not / be / at school / tomorrow", answers: ["I won't be at school tomorrow.", "I will not be at school tomorrow."] },
        { cue: "?", prompt: "you / be / at home / this evening", answers: ["Will you be at home this evening?"] },
        { cue: "I think", prompt: "Ella / win", answers: ["I think Ella will win."] },
        { cue: "I don’t think", prompt: "it / rain", answers: ["I don't think it will rain.", "I don't think it'll rain."] },
        { cue: "+", prompt: "she / be / 14 / next month", answers: ["She'll be 14 next month.", "She will be 14 next month."] },
        { cue: "−", prompt: "you / not / sleep", answers: ["You won't sleep.", "You will not sleep."] },
        { cue: "probably", prompt: "we / probably / go out", answers: ["We'll probably go out.", "We will probably go out."] },
        { cue: "?", prompt: "do you think / the test / be / hard", answers: ["Do you think the test will be hard?"] },
        { cue: "plan! (tickets)", prompt: "we / go / to the movies / on Saturday", answers: ["We're going to the movies on Saturday.", "We are going to the movies on Saturday."] },
        { cue: "+", prompt: "it / be / cold / tomorrow", answers: ["It'll be cold tomorrow.", "It will be cold tomorrow."] },
        { cue: "? wh-", prompt: "where / you / be / at 10 tomorrow", answers: ["Where will you be at 10 tomorrow?"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: will / won’t",
      instructions: "Write one or two words and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "will not →", prompt: "→", answers: ["won't"] },
        { cue: "I will →", prompt: "→", answers: ["I'll"] },
        { cue: "she will →", prompt: "→", answers: ["she'll"] },
        { cue: "we will →", prompt: "→", answers: ["we'll"] },
        { cue: "will / won’t", prompt: "Don't worry. You ___ be late.", answers: ["won't"] },
        { cue: "will / won’t", prompt: "Take a coat. It ___ be cold.", answers: ["will", "'ll"] },
        { cue: "✗", prompt: "I ___ think it will rain.", answers: ["don't", "do not"] },
        { cue: "?", prompt: "___ you be at home?", answers: ["Will"] },
        { cue: "tomorrow", prompt: "Tomorrow she'll ___ in Miami.", answers: ["be"] },
        { cue: "yesterday", prompt: "Yesterday she ___ in Boston.", answers: ["was"] },
        { cue: "now", prompt: "Now she ___ in New York.", answers: ["is", "'s"] },
        { cue: "short answer", prompt: "Will you come? Yes, I ___.", answers: ["will"] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "04", icon: "gift", title: "Lesson 2 · I’ll help you!", text: "Essential Grammar in Use · Unit 28" },

    {
      type: "rule", label: "grammar · I’ll · shall", sticker: "gift",
      title: "I’ll do it! Shall we go?",
      html: `
        <div class="ff">
          <div><b class="t">I’ll … = I decide now ⚡</b><i>“My bag is heavy.” “<b>I’ll carry</b> it for you.”</i><br><i>“<b>I’ll call</b> you tomorrow, OK?” “OK, bye!”</i></div>
          <div><b class="t">I think I’ll … / I don’t think I’ll …</b><i>I’m tired. <b>I think I’ll go</b> to bed.</i><br><i>It’s raining. <b>I don’t think I’ll go</b> out.</i></div>
          <div><b class="t">not the present simple ✗</b><i><b>I’ll call</b> you tomorrow.</i> (not <s>I call you</s>)<br><i>I think <b>I’ll have</b> pizza.</i> (not <s>I have</s>)</div>
          <div><b class="t">decided before → -ing / going to</b><i>I<b>’m working</b> tomorrow.</i> (not <s>I’ll work</s>)<br><i>I<b>’m going to sell</b> my old bike.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">Shall I …? = Do you want me to…?</b><i>It’s hot in here. <b>Shall I open</b> the window?</i><br><i>“<b>Shall I call</b> you tonight?” “Yes, please.”</i></div>
          <div><b class="t">Shall we …? = Is it a good idea?</b><i>It’s a nice day. <b>Shall we go</b> for a walk?</i><br><i>What time <b>shall we meet</b>? Where <b>shall we go</b>?</i></div>
        </div>`
    },

    {
      type: "match", label: "grammar · I’ll …", sticker: "gift",
      title: "Problem → offer",
      instructions: "Drag each offer to its problem — or tap an offer, then tap a gap.",
      pairs: [
        ["My bag is really heavy.", "I’ll carry it for you."],
        ["I’m so thirsty!", "I’ll get you some water."],
        ["I don’t understand this exercise.", "I’ll show you how to do it."],
        ["Oh no, I don’t have any money!", "I’ll lend you five dollars."],
        ["The phone is ringing.", "I’ll answer it."],
        ["I missed the bus.", "I’ll drive you to school."]
      ]
    },

    {
      type: "mcq", label: "grammar · which is right?", sticker: "question",
      title: "Which is right?",
      instructions: "Choose the right words.",
      items: [
        { q: "I ___ you tomorrow, OK?", options: ["call", "’ll call"], answer: 1 },
        { q: "I haven’t done my homework yet. I ___ it later.", options: ["do", "’ll do"], answer: 1 },
        { q: "I love movies. I ___ a lot of movies on the weekend.", options: ["watch", "’ll watch"], answer: 0 },
        { q: "I’m hungry. I think I ___ a sandwich.", options: ["have", "’ll have"], answer: 1 },
        { q: "My sister ___ a new laptop. She told me last week.", options: ["will buy", "is going to buy"], answer: 1 },
        { q: "I can’t come tomorrow. I ___.", options: ["’m working", "’ll work"], answer: 0 }
      ]
    },

    {
      type: "dragwords", label: "grammar · shall I / shall we", sticker: "question",
      title: "Shall I …? Shall we …?",
      instructions: "Put in the right words. <b>Two chips are extra.</b>",
      extra: ["Shall you", "shall they"],
      items: [
        "It’s dark in here. [[Shall I]] turn on the light?",
        "It’s a sunny day. [[Shall we]] go to the park?",
        "This show is boring. [[Shall I]] turn off the TV?",
        "Let’s go out tonight. What time [[shall we]] meet?",
        "You look hungry. [[Shall I]] make some sandwiches?",
        "Let’s have a party! Who [[shall we]] invite?"
      ]
    },

    { type: "part", n: "05", icon: "gift", title: "Bring or take?", text: "English Vocabulary in Use Elementary · Unit 44" },

    {
      type: "rule", label: "vocabulary · bring / brought / brought", sticker: "gift",
      title: "Bring or take?",
      html: `
        <div class="vs">
          <div><b class="t">take = go ➡️ from here to there</b><i>Are you going to school? <b>Take</b> your books.</i><br><i>Please <b>take</b> this letter to the office.</i></div>
          <div><b class="t">bring = come ⬅️ from there to here</b><i>Are you going to the kitchen? Can you <b>bring</b> me a glass?</i><br><i>Come to my party and <b>bring</b> your guitar!</i></div>
        </div>
        <div class="ff">
          <div><b class="t">bring somebody something</b><i>Grandma always <b>brings</b> me cookies.</i><br><i>I’ve <b>brought</b> you some flowers. — Oh, thank you!</i></div>
          <div><b class="t">bring something back</b><i>You can take my umbrella and <b>bring it back</b> tomorrow.</i><br><i>“Thanks! I’ll <b>bring it back</b> on Friday.”</i></div>
          <div><b class="t">forms</b><b>bring – brought – brought</b><br>take – took – taken</div>
          <div><b class="t">in your bag</b>What do you always <b>bring</b> to your English lesson? What do you <b>take</b> to school?</div>
        </div>`
    },

    {
      type: "dragwords", label: "vocabulary · bring or take?", sticker: "gift",
      title: "Bring or take?",
      instructions: "Put the words in the gaps. <b>Two chips are extra.</b>",
      extra: ["took", "bringing"],
      items: [
        "Are you going to the store? [[Take]] an umbrella. It’s raining.",
        "Are you going to the kitchen? Can you [[bring]] me some juice?",
        "“Don’t forget to [[bring]] your books to class tomorrow!” the teacher said.",
        "[[Take]] your camera when you go to the beach.",
        "Yesterday my aunt [[brought]] me a big box of chocolates.",
        "You can borrow my book. Please [[bring]] it back on Friday.",
        "Can you [[take]] these letters to the post office, please?",
        "Everybody is going to [[bring]] food to the party at my house."
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I call you tomorrow, OK?", answers: ["I'll call you tomorrow, OK?", "I will call you tomorrow, OK?"] },
        { wrong: "I think it won't rain today.", answers: ["I don't think it will rain today.", "I don't think it'll rain today."] },
        { wrong: "She will to be 13 next week.", answers: ["She will be 13 next week.", "She'll be 13 next week."] },
        { wrong: "Tom shall be late tomorrow.", answers: ["Tom will be late tomorrow.", "Tom'll be late tomorrow."] },
        { wrong: "Can you take me a glass of water from the kitchen?", answers: ["Can you bring me a glass of water from the kitchen?"] },
        { wrong: "Yesterday Grandpa bringed me a present.", answers: ["Yesterday Grandpa brought me a present."] }
      ]
    },

    { type: "part", n: "06", icon: "megaphone", title: "Exam practice", text: "Grammar in a text — like NMT Task 6." },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "megaphone",
      title: "Next weekend",
      instructions: "Read Mia’s message to Kate. Choose the correct option for each gap (A–D).",
      items: [
        { q: "Hi Kate! Next weekend my family ___ to the lake. We booked a cabin.", options: ["will go", "is going", "goes", "went"], answer: 1 },
        { q: "I think it ___ sunny — the weather app says 77 degrees!", options: ["is", "was", "will be", "be"], answer: 2 },
        { q: "Please ___ your swimsuit and a towel when you come.", options: ["take", "bring", "brought", "bringing"], answer: 1 },
        { q: "Mom says she ___ pancakes for everyone on Sunday morning.", options: ["will make", "makes", "made", "make"], answer: 0 },
        { q: "The bus to the lake ___ at 8:15, so don’t be late!", options: ["leaves", "will leaving", "is leave", "left"], answer: 0 },
        { q: "Text me tonight. ___ I call you after dinner?", options: ["Will", "Shall", "Do", "Am"], answer: 1 }
      ]
    },

    {
      type: "wheel", label: "speaking · offers & bring", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🧺", short: "heavy bag", q: "Your friend’s bag is very heavy. What do you say? (<b>I’ll …</b>)" },
        { icon: "🎉", short: "party", q: "You’re having a party. What <b>shall</b> your friends <b>bring</b>?" },
        { icon: "🍕", short: "Friday", q: "It’s Friday night. What <b>shall we</b> do? Make three suggestions." },
        { icon: "🎁", short: "trips", q: "What do people <b>bring</b> you from trips? What do you <b>bring</b> them?" },
        { icon: "🎒", short: "school", q: "What do you always <b>take</b> to school?" },
        { icon: "😴", short: "11 p.m.", q: "It’s 11 p.m. and you’re very tired. What do you say? (<b>I think I’ll …</b>)" },
        { icon: "☔", short: "rain", q: "It’s raining and your friend has no umbrella. Make an offer." },
        { icon: "📚", short: "book", q: "A friend asks: “Can I borrow your book?” What do you say? (<b>… bring it back</b>)" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 drill: I’ll · shall · bring",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "offer", prompt: "my bag is heavy → I / carry / it", answers: ["I'll carry it.", "I will carry it."] },
        { cue: "offer", prompt: "I / call / you / tomorrow", answers: ["I'll call you tomorrow.", "I will call you tomorrow."] },
        { cue: "decide now", prompt: "I think / I / go / to bed", answers: ["I think I'll go to bed.", "I think I will go to bed."] },
        { cue: "decide now ✗", prompt: "I don't think / I / go out", answers: ["I don't think I'll go out.", "I don't think I will go out."] },
        { cue: "Shall I?", prompt: "open / the window", answers: ["Shall I open the window?"] },
        { cue: "Shall I?", prompt: "turn on / the light", answers: ["Shall I turn on the light?"] },
        { cue: "Shall we?", prompt: "go / for a walk", answers: ["Shall we go for a walk?"] },
        { cue: "Shall we?", prompt: "what time / meet", answers: ["What time shall we meet?"] },
        { cue: "bring", prompt: "can you / bring / me / some water", answers: ["Can you bring me some water?"] },
        { cue: "take", prompt: "take / your umbrella", answers: ["Take your umbrella."] },
        { cue: "bring · past", prompt: "she / bring / me / flowers", answers: ["She brought me flowers."] },
        { cue: "bring back", prompt: "bring / it / back / tomorrow", answers: ["Bring it back tomorrow."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: bring or take?",
      instructions: "Write one word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "bring → past", prompt: "→", answers: ["brought"] },
        { cue: "take → past", prompt: "→", answers: ["took"] },
        { cue: "here → there", prompt: "Go to school and ___ your books.", answers: ["take"] },
        { cue: "there → here", prompt: "Come to my house and ___ your guitar.", answers: ["bring"] },
        { cue: "offer", prompt: "I ___ help you.", answers: ["'ll", "will"] },
        { cue: "?", prompt: "___ I open the window?", answers: ["Shall"] },
        { cue: "?", prompt: "Where ___ we go?", answers: ["shall"] },
        { cue: "back", prompt: "Bring it ___ on Monday.", answers: ["back"] },
        { cue: "I think", prompt: "I ___ I'll have pizza.", answers: ["think"] },
        { cue: "go", prompt: "I don't think I'll ___ out.", answers: ["go"] },
        { cue: "past", prompt: "Yesterday she ___ me a present.", answers: ["brought"] },
        { cue: "?", prompt: "What time ___ we meet?", answers: ["shall"] }
      ]
    },

    { type: "part", n: "07", icon: "pencil", title: "Writing", text: "Plans for the weekend." },

    {
      type: "write", label: "writing · a message to a friend", sticker: "pencil",
      title: "A message about the weekend",
      instructions: "Write <b>6 sentences</b> to a friend about next weekend. Use <b>will / won’t</b>, <b>I think … will</b>, an offer with <b>I’ll …</b>, a question with <b>Shall we …?</b> and <b>bring</b> or <b>take</b>.",
      words: ["I think", "will be", "won't", "I'll", "Shall we", "Shall I", "bring", "take", "probably"],
      checks: [
        { label: "will / ’ll — twice", pattern: "\\bwill\\b|['’]ll\\b", min: 2 },
        { label: "won’t or I don’t think … will", pattern: "\\bwon['’]t\\b|\\bdon['’]t think\\b" },
        { label: "Shall I …? or Shall we …?", pattern: "\\bshall\\s+(I|we)\\b" },
        { label: "bring / brought / take / took", pattern: "\\b(bring|brings|brought|take|takes|took)\\b" },
        { label: "3+ words from the list (they light up)", words: 3 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Hi Mia! I think the weather will be great on Saturday. It won't rain, so shall we go to the lake? I'll make some sandwiches for us. Please bring your swimsuit and a towel. I think my brother will come too. We'll probably come home at 6."
    },

    { type: "part", n: "08", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
