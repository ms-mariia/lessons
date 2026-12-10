const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "might-be-egiu29-30-evuel46",
  kicker: "might · may · can · could · turn on",
  titleHTML: 'It <em>might</em> be…',
  title: "It might be…",
  subtitle: "Maybe yes, maybe no. What can you do, what couldn’t you do — and can you turn the music down, please?",
  stickers: ["detective", "search"],
  confetti: ["detective", "search", "oldkey", "star", "sparkles"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "detective", title: "Lesson 1 · Maybe, maybe not", text: "might and may (Essential Grammar in Use, Unit 29)" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "detective",
      title: "What’s the story?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A woman lying on a pier reading a book next to her bike" src="${IMG("readingbike.jpg")}"><figcaption><b>A</b><small>Photo: Jules Verne Times Two · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A red brick clock tower in a park" src="${IMG("clocktower.jpg")}"><figcaption><b>B</b><small>Photo: Mykola Swarnyk · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Where is she? What is she reading, do you think? Is she sure about her plans for the afternoon?</li>
          <li>B: What is this building? What’s inside, maybe? What time is it?</li>
          <li>Are you 100% sure about your plans for this weekend? What’s <b>sure</b>, and what’s only <b>maybe</b>?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · might / may", sticker: "search",
      title: "Sure or maybe?",
      html: `
        <div class="ff">
          <div><b class="t">might + verb</b>I / you / he / she / we / they <b>might go · might be · might rain</b><br><i>Take an umbrella. It <b>might rain</b>.</i> <small>(= maybe it will rain)</small></div>
          <div><b class="t">might not</b><i>I <b>might not</b> go to school tomorrow. I feel sick.</i> <small>(= maybe I won’t go)</small><br><i>“Are you coming to the game?” “I <b>might</b>.”</i></div>
        </div>
        <div class="vs">
          <div><b class="t">sure ✓</b><i>I’m playing tennis tomorrow.</i><br><i>Mia is going to call later.</i></div>
          <div><b class="t">maybe 🤷</b><i>I <b>might</b> play tennis tomorrow.</i><br><i>Mia <b>might</b> call later.</i></div>
        </div>
        <div class="ff">
          <div><b class="t">may = might</b><i>I <b>may</b> go to the mall later.</i> = <i>I might go.</i><br><i>Leo <b>may not</b> come.</i> = <i>He might not come.</i></div>
          <div><b class="t">May I … ?</b>= Is it OK to … ? / Can I … ?<br><i>“<b>May I</b> sit here?” “Yes, of course.”</i></div>
        </div>
        <p class="note">Never <s>might to go</s>, <s>might goes</s>: <b>might + verb</b>, the same for everybody.</p>`
    },

    {
      type: "sort", label: "sure or maybe?", sticker: "search",
      title: "100% sure or just maybe?",
      instructions: "Drag each sentence to the right box — or tap a sentence, then tap a box.",
      categories: [
        { name: "100% sure ✓", words: ["I’m meeting Ava at six.", "We’re going to visit Grandma.", "The movie starts at eight.", "I’m not going out tonight."] },
        { name: "maybe 🤷", words: ["I might meet Ava later.", "We may visit Grandma.", "It might snow tonight.", "I might not go out tonight."] }
      ]
    },

    {
      type: "rephrase", label: "grammar · might / might not", sticker: "pencil",
      title: "Say it with might",
      instructions: "Write the sentence with <b>might</b> or <b>might not</b>.",
      items: [
        { prompt: "maybe I’ll see you at the mall", key: "I might…", answers: ["I might see you at the mall."] },
        { prompt: "maybe Josh will forget his keys", key: "Josh might…", answers: ["Josh might forget his keys."] },
        { prompt: "maybe it will be cold tomorrow", key: "It might…", answers: ["It might be cold tomorrow."] },
        { prompt: "maybe I won’t have time for lunch", key: "I might not…", answers: ["I might not have time for lunch."] },
        { prompt: "maybe Ella won’t come to practice", key: "Ella might not…", answers: ["Ella might not come to practice."] },
        { prompt: "maybe we’ll be late", key: "We might…", answers: ["We might be late."] }
      ]
    },

    {
      type: "mcq", label: "Ryan’s Saturday", sticker: "calendar",
      title: "Ryan isn’t sure",
      instructions: "You ask Ryan about his plans for Saturday. Read his answer and choose the right sentence about him.",
      items: [
        { q: "“Are you going to the soccer game?” — “Yes, at two o’clock.”", options: ["He’s going to the game at two.", "He might go to the game at two."], answer: 0 },
        { q: "“Are you going to get up early?” — “Maybe.”", options: ["He’s going to get up early.", "He might get up early."], answer: 1 },
        { q: "“Will you be at home in the evening?” — “Possibly.”", options: ["He’ll be at home in the evening.", "He might be at home in the evening."], answer: 1 },
        { q: "“Are you working at the café?” — “No, I’m not.”", options: ["He isn’t working at the café.", "He might not work at the café."], answer: 0 },
        { q: "“Are you going to play video games?” — “I might.”", options: ["He might play video games.", "He’s playing video games."], answer: 0 },
        { q: "“Are you going shopping?” — “Perhaps.”", options: ["He’s going shopping.", "He might go shopping."], answer: 1 }
      ]
    },

    {
      type: "dragwords", label: "might or might not?", sticker: "thinking",
      title: "Maybe yes, maybe no",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["might to", "mights"],
      items: [
        "Take your jacket. It [[might]] get cold tonight.",
        "I’m very tired. I [[might not]] go to the party.",
        "Buy a ticket! You [[might]] be lucky.",
        "Call Mom first. She [[might not]] be at home.",
        "“Are you coming with us?” “I don’t know. I [[might]].”",
        "Don’t wait for me. I [[might not]] finish before six."
      ]
    },

    {
      type: "mcq", label: "May I … ?", sticker: "speech",
      title: "Is it OK?",
      instructions: "Choose the polite question.",
      items: [
        { q: "You want to sit next to somebody on the bus.", options: ["May I sit here?", "May I to sit here?", "I may sit here?"], answer: 0 },
        { q: "You have a question in class.", options: ["May I ask a question?", "Might I ask a question?", "May I asking a question?"], answer: 0 },
        { q: "You want to use a friend’s charger.", options: ["May I use your charger?", "May use I your charger?", "I might use your charger?"], answer: 0 },
        { q: "You want to open the window on a hot day.", options: ["May I open the window?", "May I opening the window?", "Do I may open the window?"], answer: 0 }
      ]
    },

    { type: "part", n: "02", icon: "search", title: "Mystery photos", text: "It might be… Maybe it’s…" },

    {
      type: "mystery", label: "game · what might it be?", sticker: "search",
      title: "What might it be?",
      instructions: "Six photos, very close up. First <b>say</b> what it might be: <i>“It might be a… It might not be a…”</i> Then choose. A wrong guess makes the photo clearer. <b>First guess right = 2 points.</b>",
      items: [
        { img: "camel.jpg", fx: 52, fy: 52, zoom: 6, options: ["a horse", "a camel", "a dog", "a rock"], answer: 1, label: "A camel in the desert", alt: "A camel in the Gobi Desert", credit: "Photo: Bernard Gagnon · CC0 · Wikimedia Commons", say: "At first I thought it might be a horse, but it’s a camel!" },
        { img: "polarbear.jpg", fx: 62, fy: 20, zoom: 5, options: ["a cloud", "a sheep", "a polar bear", "snow"], answer: 2, label: "A polar bear on the ice", alt: "A polar bear jumping between pieces of drift ice", credit: "Photo: Andreas Weith · CC BY-SA 4.0 · Wikimedia Commons", say: "At first I thought it might be snow, but it’s a polar bear!" },
        { img: "camera.jpg", fx: 54, fy: 78, zoom: 4.5, options: ["a camera", "a clock", "a phone", "a radio"], answer: 0, label: "An old film camera", alt: "An old film camera", credit: "Photo: Friedrich Haag · CC BY-SA 4.0 · Wikimedia Commons", say: "At first I thought it might be a clock, but it’s a camera!" },
        { img: "warthog.jpg", fx: 38, fy: 66, zoom: 4.5, options: ["a cat", "a warthog", "a cow", "a tree"], answer: 1, label: "A warthog at a waterhole", alt: "A warthog drinking at a waterhole", credit: "Photo: Charles J. Sharp · CC BY-SA 4.0 · Wikimedia Commons", say: "At first I thought it might be a cow, but it’s a warthog!" },
        { img: "diving-helmet.jpg", fx: 50, fy: 40, zoom: 5, options: ["a lamp", "a helmet", "a bell", "a pot"], answer: 1, label: "An old diving helmet", alt: "An old brass diving helmet", credit: "Photo: MelnikovI · CC BY-SA 4.0 · Wikimedia Commons", say: "At first I thought it might be a bell, but it’s a diving helmet!" },
        { img: "cat.jpg", fx: 72, fy: 30, zoom: 5, options: ["a rabbit", "a pillow", "a cat", "a mouse"], answer: 2, label: "A cat asleep in a chair", alt: "A cat sleeping on its back in a chair", credit: "Photo: Basile Morin · CC BY-SA 4.0 · Wikimedia Commons", say: "At first I thought it might be a pillow, but it’s a cat!" }
      ]
    },

    {
      type: "wheel", label: "speaking · maybe!", sticker: "speech",
      title: "Spin: maybe, maybe not",
      start: "Spin the wheel. Answer with <b>might / might not / may</b> — then ask me the same question.",
      items: [
        { icon: "🌤️", short: "weekend", q: "What <b>might</b> you do this weekend? Say two things." },
        { icon: "🎁", short: "birthday", q: "What <b>might</b> you get for your next birthday?" },
        { icon: "🌍", short: "trip", q: "Where <b>might</b> you go next summer?" },
        { icon: "🎬", short: "tonight", q: "What <b>might</b> you watch tonight? What <b>might</b> you <b>not</b> have time for?" },
        { icon: "🧑‍🏫", short: "future job", q: "What job <b>might</b> you have when you’re 25?" },
        { icon: "🌧️", short: "weather", q: "What <b>might</b> the weather be like tomorrow?" },
        { icon: "📱", short: "phone", q: "Who <b>might</b> text you today?" },
        { icon: "🙋", short: "May I", q: "Ask me three polite questions with <b>May I … ?</b>" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 speed drill",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "maybe", prompt: "it / rain / tonight", answers: ["It might rain tonight."] },
        { cue: "maybe not", prompt: "I / go / to school / tomorrow", answers: ["I might not go to school tomorrow."] },
        { cue: "maybe", prompt: "Ava / call / later", answers: ["Ava might call later."] },
        { cue: "may", prompt: "we / be / late", answers: ["We may be late."] },
        { cue: "sure", prompt: "I / play / tennis / tomorrow (plan)", answers: ["I'm playing tennis tomorrow.", "I am playing tennis tomorrow."] },
        { cue: "maybe", prompt: "I / play / tennis / tomorrow", answers: ["I might play tennis tomorrow."] },
        { cue: "polite ?", prompt: "May / I / sit / here", answers: ["May I sit here?"] },
        { cue: "short answer", prompt: "“Are you coming?” “I …”", answers: ["I might.", "I might"] },
        { cue: "maybe not", prompt: "Leo / be / at home", answers: ["Leo might not be at home."] },
        { cue: "maybe", prompt: "you / be / lucky", answers: ["You might be lucky."] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "03", icon: "medal", title: "Lesson 2 · I can, I couldn’t", text: "can and could (Essential Grammar in Use, Unit 30)" },

    {
      type: "rule", label: "grammar · can / could", sticker: "medal",
      title: "Can you? Could you?",
      html: `
        <div class="ff">
          <div><b class="t">can = I know how / it’s possible</b><i>I <b>can</b> play the guitar.</i> · <i>She <b>can’t</b> speak French.</i><br><i>“<b>Can</b> you swim?” “Yes, I can.”</i><br><i>Sorry, I <b>can’t</b> come to your party.</i></div>
          <div><b class="t">past → could / couldn’t</b><i>When I was six, I <b>could</b> ride a bike.</i><br><i>I was tired, but I <b>couldn’t</b> sleep.</i><br><i>Leo <b>couldn’t</b> come yesterday.</i></div>
        </div>
        <div class="ff">
          <div><b class="t">asking people to do things</b><i><b>Can you</b> open the door, please?</i><br><i><b>Could you</b> wait a minute, please?</i> <small>(a bit more polite)</small></div>
          <div><b class="t">asking for things / asking if it’s OK</b><i><b>Can I have</b> a glass of water, please?</i> · <i><b>Can I get</b> a hot chocolate?</i><br><i><b>Can I</b> sit here?</i> · <i><b>Could I</b> borrow your pen?</i></div>
        </div>
        <p class="note"><b>can / could + verb</b>: <s>I can to swim</s>, <s>she cans</s>, <s>I could went</s> ✗</p>`
    },

    {
      type: "dragwords", label: "can or can’t?", sticker: "medal",
      title: "Can or can’t?",
      instructions: "Put the words in the gaps. <b>One word is extra.</b>",
      extra: ["can to"],
      items: [
        "Turn the music down, please. I [[can’t]] hear you.",
        "I love this window! You [[can]] see the ocean from here.",
        "Have you seen my keys? I [[can’t]] find them anywhere.",
        "She got the job because she [[can]] speak three languages.",
        "Sorry, we [[can’t]] come to your game on Saturday.",
        "[[Can]] you ride a horse?"
      ]
    },

    {
      type: "mcq", label: "can’t or couldn’t?", sticker: "calendar",
      title: "Now or before?",
      instructions: "Choose <b>can’t</b> (now / future) or <b>couldn’t</b> (past).",
      items: [
        { q: "I was really tired last night, but I ___ sleep.", options: ["can’t", "couldn’t"], answer: 1 },
        { q: "Ella doesn’t know what to do. She ___ decide.", options: ["can’t", "couldn’t"], answer: 0 },
        { q: "I wasn’t hungry, so I ___ finish my pizza.", options: ["can’t", "couldn’t"], answer: 1 },
        { q: "Josh ___ come to the movies next Friday. He has a test.", options: ["can’t", "couldn’t"], answer: 0 },
        { q: "When I was five, I ___ swim. Now I swim every week!", options: ["can’t", "couldn’t"], answer: 1 },
        { q: "I wanted to call you yesterday, but I ___ find your number.", options: ["can’t", "couldn’t"], answer: 1 }
      ]
    },

    {
      type: "rephrase", label: "what do you say?", sticker: "speech",
      title: "Ask nicely",
      instructions: "What do you say? Use <b>Can you / Could you … ?</b> or <b>Can I / Could I … ?</b> + <b>please</b>.",
      items: [
        { prompt: "🥤 you want some water (have)", key: "Can I…", answers: ["Can I have some water, please?", "Could I have some water, please?", "Can I have a glass of water, please?", "Could I have a glass of water, please?"] },
        { prompt: "🧂 you want your dad to pass the salt", key: "Could you…", answers: ["Could you pass the salt, please?", "Can you pass the salt, please?"] },
        { prompt: "✏️ you want to use your friend’s pen", key: "Can I…", answers: ["Can I use your pen, please?", "Could I use your pen, please?"] },
        { prompt: "🔊 your brother’s music is too loud (turn down)", key: "Can you…", answers: ["Can you turn the music down, please?", "Could you turn the music down, please?", "Can you turn down the music, please?", "Could you turn down the music, please?"] },
        { prompt: "⏳ you want your friend to wait a minute", key: "Could you…", answers: ["Could you wait a minute, please?", "Can you wait a minute, please?", "Could you wait a moment, please?", "Can you wait a moment, please?"] }
      ]
    },

    { type: "part", n: "04", icon: "bulb", title: "Turn it on!", text: "Phrasal verbs (Vocabulary in Use Elementary, Unit 46)" },

    {
      type: "rule", label: "vocabulary · phrasal verbs", sticker: "bulb",
      title: "Verb + little word",
      html: `
        <p>A phrasal verb = <b>verb + particle</b> (on, off, up, down…). The little word changes the meaning!</p>
        <div class="ff">
          <div><b class="t">get up / on / off</b><i>I <b>got up</b> at 6:30.</i><br><i><b>Get on</b> the bus — it’s leaving!</i><br><i>We <b>got off</b> the bus at the museum.</i></div>
          <div><b class="t">turn on / off / up / down</b><i><b>Turn on</b> the light. It’s dark.</i> · <i><b>Turn</b> the TV <b>off</b>.</i><br><i><b>Turn</b> it <b>up</b> — I can’t hear!</i> · <i><b>Turn</b> it <b>down</b> — it’s too loud.</i></div>
          <div><b class="t">put on · come on · go on / off</b><i>It’s cold. <b>Put on</b> your coat. / <b>Put</b> your coat <b>on</b>.</i><br><i><b>Come on!</b> We’re late!</i><br><i><b>Go on</b> = continue · <b>went off</b> = left</i></div>
          <div><b class="t">one verb, two meanings</b><b>take off</b>: the plane <b>took off</b> (left the ground) · she <b>took off</b> her shoes (removed)<br><b>turn down</b>: <b>turned down</b> the TV (less loud) · <b>turned down</b> the invitation (said no)</div>
        </div>`
    },

    {
      type: "match", label: "phrasal verbs · what next?", sticker: "bulb",
      title: "What happens next?",
      instructions: "Drag the right reply to each sentence — or tap a reply, then tap a gap.",
      pairs: [
        ["It’s 7 a.m. and your alarm is ringing.", "Time to get up!"],
        ["The bus is here.", "Let’s get on."],
        ["This is our stop.", "Let’s get off the bus."],
        ["My favorite show starts in a minute.", "Turn on the TV!"],
        ["I’m trying to study!", "Please turn your music down."],
        ["It’s snowing outside.", "Put on your boots."]
      ]
    },

    {
      type: "dragwords", label: "on · off · up · down", sticker: "zap",
      title: "Choose the little word",
      instructions: "Put the little words in the gaps.",
      items: [
        "It’s so dark in here. Turn [[on]] the light, please.",
        "Our plane takes [[off]] at 6:15 and lands at 8:00.",
        "Come [[on]]! It’s time to get [[up]]. You’ll be late!",
        "When we got home, we took [[off]] our wet shoes.",
        "It’s late. Turn [[off]] the TV and go to bed.",
        "Get [[off]] the bus at the library, then walk for two minutes.",
        "The game is too quiet. Can you turn it [[up]]?"
      ]
    },

    {
      type: "rephrase", label: "say it with a phrasal verb", sticker: "pencil",
      title: "Shorter, please!",
      instructions: "Change the words in <b>bold</b> to a phrasal verb. Keep the tense.",
      items: [
        { prompt: "The plane <b>left the ground</b> at noon.", key: "took…", answers: ["The plane took off at noon."] },
        { prompt: "I <b>removed</b> my hat and scarf.", key: "took…", answers: ["I took off my hat and scarf.", "I took my hat and scarf off."] },
        { prompt: "She <b>continued</b> singing all night.", key: "went…", answers: ["She went on singing all night."] },
        { prompt: "Jake <b>said no to</b> the invitation.", key: "turned…", answers: ["Jake turned down the invitation.", "Jake turned the invitation down."] }
      ]
    },

    {
      type: "mcq", label: "what’s happening?", sticker: "eye",
      title: "What’s happening?",
      instructions: "Look at the picture clue and choose the sentence.",
      items: [
        { q: "🧍‍♀️👢 It’s snowing and Ava is getting ready to go out.", options: ["She’s putting on her boots.", "She’s taking off her boots.", "She’s turning on her boots."], answer: 0 },
        { q: "✈️⬆️ The plane is leaving the ground.", options: ["The plane is getting off.", "The plane is taking off.", "The plane is turning up."], answer: 1 },
        { q: "🚌🚶 The bus stops and the kids walk in.", options: ["They’re getting off the bus.", "They’re getting on the bus.", "They’re going off the bus."], answer: 1 },
        { q: "🔥🍕 Dad wants to make pizza.", options: ["He’s turning on the oven.", "He’s turning down the oven.", "He’s putting on the oven."], answer: 0 },
        { q: "🏠👟 Leo gets home after soccer.", options: ["He’s taking off his shoes.", "He’s taking on his shoes.", "He’s getting off his shoes."], answer: 0 },
        { q: "🎉🙅‍♀️ Mia doesn’t want to go to the party.", options: ["She’s turning down the invitation.", "She’s turning off the invitation.", "She’s taking off the invitation."], answer: 0 }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "detective",
      title: "Find the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I can to play the piano.", answers: ["I can play the piano."] },
        { wrong: "Last year I can’t swim, but now I can.", answers: ["Last year I couldn't swim, but now I can.", "Last year I could not swim, but now I can."] },
        { wrong: "It might to rain this afternoon.", answers: ["It might rain this afternoon."] },
        { wrong: "Can you turn down the light? It’s too dark.", answers: ["Can you turn on the light? It's too dark.", "Can you turn the light on? It's too dark."] },
        { wrong: "She cans speak Spanish.", answers: ["She can speak Spanish."] },
        { wrong: "Put off your coat. It’s cold outside.", answers: ["Put on your coat. It's cold outside.", "Put your coat on. It's cold outside."] }
      ]
    },

    {
      type: "wheel", label: "speaking · can & could", sticker: "speech",
      title: "Spin: can you?",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🎸", short: "talents", q: "What <b>can</b> you do well? What <b>can’t</b> you do at all?" },
        { icon: "🧒", short: "age 6", q: "What <b>could</b> you do when you were six? What <b>couldn’t</b> you do?" },
        { icon: "🌙", short: "sleep", q: "Did you ever have a night when you <b>couldn’t</b> sleep? Why?" },
        { icon: "🙏", short: "requests", q: "Ask me three things with <b>Could you … , please?</b>" },
        { icon: "⏰", short: "get up", q: "What time do you <b>get up</b> on school days? And on Sundays?" },
        { icon: "📺", short: "turn on", q: "What’s the first thing you <b>turn on</b> when you get home?" },
        { icon: "🧥", short: "put on", q: "What do you <b>put on</b> when it’s really cold?" },
        { icon: "🙅", short: "turn down", q: "Did you ever <b>turn down</b> an invitation? Why?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 speed drill",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / can / ride / a horse", answers: ["I can ride a horse."] },
        { cue: "past −", prompt: "I / can / sleep / last night", answers: ["I couldn't sleep last night.", "I could not sleep last night."] },
        { cue: "request", prompt: "could / you / open / the window", answers: ["Could you open the window, please?", "Could you open the window?"] },
        { cue: "ask for", prompt: "can / I / have / some water", answers: ["Can I have some water, please?", "Can I have some water?"] },
        { cue: "?", prompt: "you / can / swim", answers: ["Can you swim?"] },
        { cue: "phrasal", prompt: "turn / the TV / on", answers: ["Turn on the TV.", "Turn the TV on."] },
        { cue: "phrasal · past", prompt: "we / get / off / the bus / at the museum", answers: ["We got off the bus at the museum."] },
        { cue: "phrasal", prompt: "put / your coat / on", answers: ["Put on your coat.", "Put your coat on."] },
        { cue: "phrasal · now", prompt: "the plane / take off", answers: ["The plane is taking off."] },
        { cue: "past −", prompt: "she / can / come / yesterday", answers: ["She couldn't come yesterday.", "She could not come yesterday."] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "My Saturday — maybe!" },

    {
      type: "write", label: "writing · a message", sticker: "pencil",
      title: "Maybe this Saturday…",
      instructions: "Write a message to a friend (<b>6+ sentences</b>): two things you <b>might</b> do on Saturday, one thing you <b>might not</b> do, one thing you <b>can’t / couldn’t</b> do, one question with <b>Could you … ?</b> and <b>two phrasal verbs</b>.",
      words: ["might", "might not", "may", "can", "can’t", "couldn’t", "Could you", "Can I", "get up", "put on", "turn on", "turn off", "come on", "get on", "get off"],
      checks: [
        { label: "might — 2 times", pattern: "\\bmight\\b", min: 2 },
        { label: "might not", pattern: "\\bmight not\\b" },
        { label: "can’t / couldn’t", pattern: "\\b(can['’]?t|cannot|couldn['’]?t|could not)\\b" },
        { label: "a question with Could you / Can you … ?", pattern: "\\b(could|can) you\\b[^.!?]*\\?" },
        { label: "2 phrasal verbs (get up, put on, turn off…)", pattern: "\\b(get|gets|got|getting|turn|turns|turned|turning|put|puts|putting|take|takes|took|taking|come|go|went)\\s+(the \\w+ |my \\w+ |your \\w+ |it |them )?(up|on|off|down)\\b", min: 2 },
        { label: "no “might to / can to”", pattern: "^(?![\\s\\S]*\\b(might|can|could) to\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Hi Mia! I’m not sure about Saturday yet. I might get up late, and then I might go to the ice rink. I might not finish my project, so Mom might be angry! Last Saturday I couldn’t go out because it was raining. Could you send me the bus times, please? We can get on the bus near my house. Come on, it’ll be fun!"
    },

    { type: "part", n: "06", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
