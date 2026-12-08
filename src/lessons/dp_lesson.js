const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "dont-panic-impact2-u8",
  kicker: "danger · past simple vs past continuous · present perfect continuous",
  titleHTML: 'Don’t <em>panic!</em>',
  title: "Don’t panic!",
  subtitle: "Avalanches, wildfires, storms and earthquakes — what happens when things go wrong, and how do people survive?",
  stickers: ["storm", "skier"],
  confetti: ["lightning", "snowflake", "fire", "compass", "star"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "01", icon: "skier", title: "To start", text: "Lesson 1 · Fear and danger" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "skier",
      title: "Brave or crazy?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A skier on a wide snowy slope" src="${IMG("piste.jpg")}"><figcaption><b>A</b><small>Photo: DimiTalen · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A woman climbing a rock wall with a rope" src="${IMG("climbing.jpg")}"><figcaption><b>B</b><small>Photo: kallerna · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Look at photo A. How does it make you feel? How do you think the skier feels?</li>
          <li>Photo B: would you try it? What could go wrong — and what could the climber do to stay safe?</li>
          <li>Can you control your fear? What do you do when you feel afraid? Give an example.</li>
          <li>When can it be <b>good</b> to feel fear? When can it be <b>bad</b>?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "lightning", title: "Learn new words", text: "Lesson 1 · Vocabulary" },

    {
      type: "rule", label: "vocabulary · disasters", sticker: "storm",
      title: "When disaster strikes",
      html: `
        <div class="ff">
          <div><b class="t">the event</b><b>disaster</b> · <b>wildfire</b> · <b>strike</b> (struck, struck) · <b>shake</b> (shook, shaken)<br><i>An earthquake struck the city. The ground was shaking.</i></div>
          <div><b class="t">before</b><b>warning</b> · <b>carefully</b><br><i>There was no warning. Listen carefully to the instructions.</i></div>
          <div><b class="t">during</b><b>breathe</b> · <b>escape</b> · <b>terrible</b><br><i>The smoke was so thick that we couldn’t breathe. We had to escape!</i></div>
          <div><b class="t">after</b><b>survivor</b> (survive → survivor)<br><i>Rescue teams looked for survivors for days.</i></div>
        </div>`
    },

    {
      type: "match", label: "vocabulary · meanings", sticker: "storm",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["breathe", "take air into your body"],
        ["carefully", "with a lot of attention, so nothing goes wrong"],
        ["disaster", "a sudden event that causes a lot of damage"],
        ["escape", "get away from a dangerous place"],
        ["shake", "move quickly from side to side or up and down"],
        ["strike", "hit or happen suddenly (lightning, a storm…)"],
        ["survivor", "a person who is still alive after a dangerous event"],
        ["terrible", "very bad"],
        ["warning", "information that something bad might happen"],
        ["wildfire", "a big fire that spreads quickly through forests or grass"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · in context", sticker: "fire",
      title: "The night the hills burned",
      instructions: "Read Nora’s story and write one word in each gap. Change the form if you need to.",
      items: [
        { text: "Last summer, a huge [[wildfire]] started in the hills near my aunt’s town in California." + H("w… = a fire in a forest"), why: "wildfire." },
        { text: "At two in the morning, everyone’s phone got the same [[warning]]: “Leave now!”" + H("w…"), why: "warning." },
        { text: "We packed [[carefully]] but quickly — documents, water, medicine and the cat." + H("care → ?"), why: "carefully (adverb)." },
        { text: "Outside, the air was full of smoke, and it was hard to [[breathe]]." + H("b…"), why: "breathe (verb) — breath is the noun." },
        { text: "The wind was [[shaking]] the trees, and we could see orange light on the hills." + H("shake → -ing"), why: "was shaking." },
        { text: "We drove for an hour on a small road. Luckily, we managed to [[escape]] before the fire reached the town." + H("e…"), why: "escape." },
        { text: "The next day the news was [[terrible]]: more than two hundred homes were gone." + H("very bad"), why: "terrible." },
        { text: "Lightning [[struck|strikes]] the dry hills again a week later, and a second fire started." + H("strike → past"), why: "struck (strike – struck – struck)." },
        { text: "Firefighters found a few [[survivors]] — a family and their dog — in a car near the lake." + H("survive → person, plural"), why: "survivors." },
        { text: "It was the worst [[disaster]] in the town’s history, but everyone from my aunt’s street was OK." + H("d…"), why: "disaster." }
      ]
    },

    { type: "part", n: "03", icon: "eye", title: "Stay one step ahead", text: "Lesson 1 · Vocabulary · suffix -tion" },

    {
      type: "rule", label: "vocabulary · stay safe + -tion", sticker: "eye",
      title: "Predict it, prevent it",
      html: `
        <div class="ff">
          <div><b class="t">new words</b><b>pay attention to</b> = notice, watch carefully<br><b>predict</b> = say that something will happen<br><b>prevent</b> = stop something from happening<br><b>unexpected</b> = sudden and surprising</div>
          <div><b class="t">verb → noun: -tion</b>predict → predic<b>tion</b> · prevent → preven<b>tion</b> · protect → protec<b>tion</b> · erupt → erup<b>tion</b><br>-ate → -ation: evacuate → evacu<b>ation</b> · prepare → prepar<b>ation</b><br>watch out! destroy → destruc<b>tion</b> · describe → descrip<b>tion</b></div>
        </div>
        <p>💡 The stress goes on the syllable <b>before -tion</b>: pre-DIC-tion, e-RUP-tion, e-vac-u-A-tion.</p>`
    },

    {
      type: "gapfill", label: "word building · -tion", sticker: "build",
      title: "Make the noun",
      instructions: "Write the noun with <b>-tion</b>.",
      items: [
        { text: "predict → [[prediction]]", why: "prediction." },
        { text: "prevent → [[prevention]]", why: "prevention." },
        { text: "protect → [[protection]]", why: "protection." },
        { text: "erupt → [[eruption]]", why: "eruption." },
        { text: "evacuate → [[evacuation]]", why: "evacuation (-ate → -ation)." },
        { text: "prepare → [[preparation]]", why: "preparation." },
        { text: "destroy → [[destruction]]", why: "destruction (spelling changes)." },
        { text: "inform → [[information]]", why: "information." }
      ]
    },

    {
      type: "dragwords", label: "words · stay safe", sticker: "eye",
      title: "Be ready",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["protection", "eruption"],
      items: [
        "Scientists still can’t [[predict]] exactly when an earthquake will strike.",
        "Please [[pay attention to]] the warnings on your phone and on the radio.",
        "You can [[prevent]] many wildfires: never leave a campfire burning.",
        "The storm was completely [[unexpected]] — the forecast said “sunny all day”.",
        "The [[evacuation]] of the town started at midnight, and it took six hours.",
        "Good [[preparation]] can save your life: know where your emergency kit is."
      ]
    },

    { type: "part", n: "04", icon: "speech", title: "Telling a story", text: "Lesson 1 · Speaking strategy" },

    {
      type: "rule", label: "speaking · strategy", sticker: "speech",
      title: "Tell it — and show interest",
      html: `
        <div class="ff">
          <div><b class="t">telling a story</b><b>First of all,</b> there was this terrible noise outside.<br><b>The next thing I knew,</b> the ground started to shake.<br><b>Suddenly,</b> all the books fell off the shelves.</div>
          <div><b class="t">showing interest</b><b>Wow! I bet that was scary!</b><br><b>So what happened then?</b><br><b>No way! What did you do?</b></div>
        </div>`
    },

    {
      type: "dragwords", label: "speaking · dialogue", sticker: "speech",
      title: "The tornado warning",
      instructions: "Complete the dialogue. <b>Two phrases are extra.</b>",
      extra: ["In conclusion", "As far as I know"],
      items: [
        "Tyler: Did I ever tell you about the tornado in Oklahoma? [[First of all]], my phone started beeping in the middle of the night.",
        "Mia: [[No way]]! What did it say?",
        "Tyler: “Tornado warning. Take shelter now.” [[The next thing I knew]], my dad was shouting, “Basement! Now!”",
        "Mia: Wow! [[I bet that was scary]]!",
        "Tyler: It was. We sat in the dark for twenty minutes. Then, [[suddenly]], everything went quiet.",
        "Mia: [[So what happened then]]? Was your house OK?"
      ]
    },

    {
      type: "wheel", label: "speaking · tell me a story", sticker: "speech",
      title: "True or invented?",
      start: "Spin the wheel and tell a story about the topic — real or invented. Use <b>First of all… / The next thing I knew… / Suddenly…</b> I’ll show interest and then guess: is it true?",
      items: [
        { icon: "⛈️", short: "storm", q: "A storm you remember — where were you and what were you doing?" },
        { icon: "🗺️", short: "lost", q: "A time you (or someone you know) got lost." },
        { icon: "🐍", short: "animal", q: "A scary animal you saw." },
        { icon: "🔦", short: "blackout", q: "A power outage — what happened when the lights went out?" },
        { icon: "🩹", short: "accident", q: "A small accident at home or in sport." },
        { icon: "⏰", short: "late", q: "A time you were really, really late." },
        { icon: "👂", short: "noise", q: "A strange noise in the night." },
        { icon: "🎁", short: "surprise", q: "The most unexpected surprise you ever had." }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "05", icon: "brain", title: "Past simple vs. past continuous", text: "Lesson 2 · Grammar" },

    {
      type: "rule", label: "grammar · talking about the past", sticker: "brain",
      title: "The long bar and the lightning bolt",
      html: `
        <div class="dtl"><div class="dbar">We were watching TV… <small>past continuous · in progress</small></div><div class="dbolt">⚡ …when the lights went out! <small>past simple · the event</small></div></div>
        <div class="ff">
          <div><b class="t">past continuous</b>was / were + <b>-ing</b><br>an action <b>in progress</b> at a moment in the past — the background<br><i>At 9 p.m. it <b>was raining</b>. The birds <b>weren’t flying</b> north.</i></div>
          <div><b class="t">past simple</b>finished actions, one after another, or a short event that <b>interrupts</b><br><i>The elephants <b>heard</b> the noise, <b>turned</b> around and <b>ran</b>.</i></div>
          <div><b class="t">when / while</b><b>when</b> + past simple: I was sleeping <b>when</b> the phone rang.<br><b>while</b> + past continuous: <b>While</b> we were hiking, it started to snow.</div>
          <div><b class="t">questions</b>What <b>were</b> you <b>doing</b> when it started? (in progress)<br>What <b>did</b> you <b>do</b> when it started? (your reaction)</div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · choose", sticker: "brain",
      title: "Background or event?",
      instructions: "Choose the correct option.",
      items: [
        { q: "We ___ dinner when the ground started to shake.", options: ["had", "were having", "have had"], answer: 1 },
        { q: "When the alarm went off, everyone ___ the building.", options: ["left", "was leaving", "leaves"], answer: 0 },
        { q: "While I ___ to the bus stop, it started to hail.", options: ["walked", "was walking", "am walking"], answer: 1 },
        { q: "The dog ___ under the bed all through the storm.", options: ["was hiding", "hid", "has hidden"], answer: 0 },
        { q: "What ___ when you heard the warning? — I grabbed my phone and ran.", options: ["were you doing", "did you do", "you did"], answer: 1 },
        { q: "What ___ when the power went out? — I was taking a shower!", options: ["did you do", "were you doing", "you were doing"], answer: 1 },
        { q: "Lightning ___ the tree while we ___ under it.", options: ["was striking / stood", "struck / were standing", "struck / stood"], answer: 1 },
        { q: "The birds ___ loudly the day before the earthquake ___.", options: ["were singing / struck", "sang / was striking", "were singing / was striking"], answer: 0 }
      ]
    },

    {
      type: "gapfill", label: "grammar · in a story", sticker: "cat",
      title: "Rocky’s rescue",
      instructions: "Put the verbs in the past simple or the past continuous.",
      items: [
        { text: "Last September, a hurricane [[hit|struck]] a small town on the coast of Florida." + H("hit"), why: "past simple — a finished event." },
        { text: "For two days, it [[was raining|rained]] non-stop, and the streets turned into rivers." + H("rain"), why: "was raining — background, in progress." },
        { text: "On the third morning, a rescue team [[was looking]] for people in a small boat…" + H("look"), why: "was looking — in progress…" },
        { text: "…when they [[noticed]] something on the roof of a car." + H("notice"), why: "…when + past simple: the event." },
        { text: "A gray cat [[was sitting]] there, wet and very angry." + H("sit"), why: "was sitting — what was happening at that moment." },
        { text: "One of the rescuers [[climbed]] onto the car and carefully picked the cat up." + H("climb"), why: "past simple — a finished action." },
        { text: "Nobody [[knew]] who the cat belonged to." + H("know"), why: "knew — state verb, no -ing." },
        { text: "A week later, a girl named Hailey [[was scrolling]] through the news when she saw a photo…" + H("scroll"), why: "was scrolling — background." },
        { text: "“I [[recognized]] him immediately — it was my Rocky!” she said." + H("recognize"), why: "past simple." },
        { text: "When the rescuers [[brought]] Rocky home, he ran straight to his favorite chair." + H("bring"), why: "brought (bring – brought – brought)." }
      ]
    },

    {
      type: "rephrase", label: "grammar · questions", sticker: "mic",
      title: "Interview a survivor",
      instructions: "Write the questions. Then <b>role-play</b>: I’m the survivor, you’re the reporter.",
      items: [
        { prompt: "what / you / do / when the earthquake started", key: "in progress", answers: ["What were you doing when the earthquake started?"] },
        { prompt: "what / you / do / when you felt the first shake", key: "your reaction", answers: ["What did you do when you felt the first shake?"] },
        { prompt: "where / your family / sit / at that moment", key: "in progress", answers: ["Where was your family sitting at that moment?"] },
        { prompt: "the animals / act / strangely / before it", key: "in progress", answers: ["Were the animals acting strangely before it?"] },
        { prompt: "how / you / escape / from the building", key: "finished", answers: ["How did you escape from the building?"] },
        { prompt: "anyone / help / you", key: "finished", answers: ["Did anyone help you?"] }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix the tense",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I was sleeping when the earthquake was striking.", answers: ["I was sleeping when the earthquake struck."] },
        { wrong: "While we hiked, it started to snow.", answers: ["While we were hiking, it started to snow."] },
        { wrong: "What were you do when the lights went out?", answers: ["What were you doing when the lights went out?"] },
        { wrong: "She was knowing the way, so we followed her.", answers: ["She knew the way, so we followed her."] },
        { wrong: "The dolphins was swimming in a circle around the swimmers.", answers: ["The dolphins were swimming in a circle around the swimmers."] },
        { wrong: "When we saw the shark, we were swimming back to the boat as fast as we could.", answers: ["When we saw the shark, we swam back to the boat as fast as we could."] }
      ]
    },

    { type: "part", n: "06", icon: "compass", title: "Storm on the mountain", text: "Lesson 2 · Survival game" },

    {
      type: "story", label: "survival game · choose and survive", sticker: "compass",
      title: "Storm on the mountain",
      instructions: "You’re hiking in Colorado with your friend Josh. To move on, choose the <b>right verb form</b>. Then make the <b>safe choice</b> — a wrong one gets a warning, but no point. Points: first try only.",
      endTitle: "Rescued!",
      ending: "You stayed calm, paid attention to the warnings and made smart choices. Press <b>Check</b> to see your score.",
      retell: "🎙 Now retell the whole story in 6–8 sentences: <b>First of all… · The next thing I knew… · Suddenly… · While we were… · when…</b> I’ll show interest!",
      steps: [
        { icon: "sun-cloud", place: "Morning, 8,000 feet", text: "It was a beautiful morning. We ___ up the trail when the sky suddenly turned dark.", options: ["were walking", "walked"], answer: 0,
          choice: { q: "What do you do first?", options: [
            { t: "Stop and check the weather app and the map.", ok: true, msg: "Smart. Always pay attention to the warning signs." },
            { t: "Keep going — it’s only a few clouds.", ok: false, msg: "⚠️ Bad idea. Mountain storms come fast and they’re often unexpected." } ] } },
        { icon: "phone", place: "Phone buzz", text: "While I ___ the map, my phone buzzed with a thunderstorm warning.", options: ["was checking", "checked"], answer: 0 },
        { icon: "map", place: "Decision time", text: "We ___ to turn back right away.", options: ["decided", "were deciding"], answer: 0,
          choice: { q: "Which way down?", options: [
            { t: "Take a “shortcut” through the forest.", ok: false, msg: "⚠️ Shortcuts are how hikers get lost. Stay on a trail you know." },
            { t: "Go back down the same trail you came up.", ok: true, msg: "Yes — a trail you know is the safest way down." } ] } },
        { icon: "lightning", place: "Halfway down", text: "We were going down the trail when lightning ___ a tree across the valley.", options: ["struck", "was striking"], answer: 0 },
        { icon: "rain", place: "The storm", text: "It ___ hard, and we were wet and cold.", options: ["was raining", "rained"], answer: 0,
          choice: { q: "Where do you wait for the storm to pass?", options: [
            { t: "Under the tallest tree around.", ok: false, msg: "⚠️ No! Lightning often strikes the tallest thing nearby." },
            { t: "Low down in a dip, away from tall trees and high rocks.", ok: true, msg: "Right — stay low and away from tall trees and high ground." } ] } },
        { icon: "footprints", place: "Slippery rocks", text: "While we ___ there, Josh slipped and hurt his ankle.", options: ["were waiting", "waited"], answer: 0 },
        { icon: "telephone", place: "Help!", text: "I ___ 911 and gave them our exact location.", options: ["called", "was calling"], answer: 0,
          choice: { q: "The rescuers are on their way. What now?", options: [
            { t: "Leave Josh and run down for help.", ok: false, msg: "⚠️ Don’t split up — rescuers look for a group in one place." },
            { t: "Stay together, keep warm and save your phone battery.", ok: true, msg: "Exactly — stay calm, stay together, save your energy." } ] } },
        { icon: "medal", place: "Two hours later", text: "Two hours later, a rescue team ___ us. We were safe!", options: ["found", "was finding"], answer: 0 }
      ]
    },

    /* ================= LESSON 3 ================= */
    { type: "part", n: "07", icon: "snowflake", title: "Reading: Buried", text: "Lesson 3 · The power of snow" },

    {
      type: "match", label: "reading · new words", sticker: "snowflake",
      title: "Before you read: synonyms",
      instructions: "Find a synonym for each word. You’ll meet them in the story.",
      pairs: [
        ["eventually", "finally, after a long time"],
        ["scream", "shout very loudly because you’re scared"],
        ["sense", "feel"],
        ["terrified", "extremely scared"]
      ]
    },

    {
      type: "rule", label: "reading · visualize", sticker: "snowflake",
      title: "Buried",
      html: `
        <p>💡 <b>Strategy: visualize.</b> As you read, try to <b>see a picture</b> of each moment in your mind — the snow, the colors, the sounds.</p>
        <div class="model">
          <p>I’ve been snowboarding since I was ten, and I’ve been working as a mountain guide in Colorado for six years. I know the mountains well. But one morning last March, I learned how small I really am.</p>
          <p>It was a perfect day: blue sky, fresh snow, no wind. My friends Ethan and Grace were waiting for me at a safe spot below. I was the last one to go down. I was halfway down the slope when I heard a strange, deep sound — like thunder under my feet. Then I heard Grace <b>scream</b>.</p>
          <p>I turned around. The whole slope above me was moving. It was an avalanche. I was <b>terrified</b>. I tried to ride to the side, but the snow was faster. It hit me like a wave and pulled me down. Everything went white, then dark. I couldn’t <b>sense</b> which way was up.</p>
          <p>When the snow <b>eventually</b> stopped, I was buried up to my chest. I remembered my training: I made a space in front of my face so I could breathe, and I started digging with my hands. Ten minutes later, Ethan and Grace found me. Grace was crying. “We thought we’d lost you,” she said.</p>
          <p>Has it changed me? Yes. I still love the mountains, but now I check the avalanche reports every single day — and I never ride alone. Life is a gift. Don’t waste it.</p>
        </div>
        <p>🎨 After reading: describe <b>four pictures</b> of the story — what do you see in each one?</p>`
    },

    {
      type: "mcq", label: "reading · understand", sticker: "search",
      title: "What happened?",
      instructions: "Choose the correct answer.",
      items: [
        { q: "How long has the writer been snowboarding?", options: ["for six years", "since he was ten", "since last March"], answer: 1 },
        { q: "What were Ethan and Grace doing when the avalanche started?", options: ["They were waiting at a safe spot.", "They were riding down the slope.", "They were checking the reports."], answer: 0 },
        { q: "What did the writer hear first?", options: ["Grace’s scream", "a deep sound like thunder", "the wind"], answer: 1 },
        { q: "Why couldn’t he escape to the side?", options: ["The snow was faster than him.", "He was terrified and stopped.", "There were trees on the side."], answer: 0 },
        { q: "What did he do first when the snow stopped?", options: ["He called for help.", "He made a space to breathe.", "He started to scream."], answer: 1 },
        { q: "What does he do differently now?", options: ["He doesn’t go to the mountains.", "He checks avalanche reports and never rides alone.", "He only rides on sunny days."], answer: 1 },
        { q: "Which sentence shows what was <b>in progress</b> at that moment?", options: ["I turned around.", "I was halfway down the slope…", "The snow hit me like a wave."], answer: 1 },
        { q: "What is the message of the story?", options: ["Snowboarding is too dangerous.", "Avalanches are easy to predict.", "Respect nature and value your life."], answer: 2 }
      ]
    },

    {
      type: "dragwords", label: "reading · new words", sticker: "snowflake",
      title: "Use the new words",
      instructions: "Put the words in the gaps. <b>One word is extra.</b>",
      extra: ["carefully"],
      items: [
        "We waited for the bus for an hour, and [[eventually]] it came.",
        "My little sister is [[terrified]] of thunder — she hides under the blanket.",
        "Dogs can [[sense]] an earthquake before people feel it.",
        "When she saw the spider, she let out a loud [[scream]]."
      ]
    },

    { type: "part", n: "08", icon: "volcano", title: "Video: A Day in Pompeii", text: "Lesson 3 · Scene 8.1" },

    {
      type: "rule", label: "video · before and while you watch", sticker: "volcano",
      title: "A city under ash",
      html: `
        <ol class="qs">
          <li>What do you know about Pompeii? Where is it, and what happened there?</li>
          <li>Why do you think people lived so close to a volcano?</li>
          <li>While you watch: <b>pay attention to</b> what people were doing when the eruption started, and what they did next.</li>
        </ol>
        <p>After you watch: which moment was the most <b>terrible</b>? Could the people have escaped? Why didn’t many of them leave earlier?</p>`
    },

    {
      type: "gapfill", label: "video · fact file", sticker: "volcano",
      title: "Pompeii fact file",
      instructions: "Write one word in each gap — a verb in the past or a <b>-tion</b> noun.",
      items: [
        { text: "In AD 79, Mount Vesuvius in Italy [[erupted]] after hundreds of years of silence." + H("erupt"), why: "erupted — past simple event." },
        { text: "The [[eruption]] went on for about two days." + H("erupt → noun"), why: "eruption." },
        { text: "Many people in Pompeii [[were going]] about their normal day when the sky turned black." + H("go — in progress"), why: "were going — background." },
        { text: "Thousands of people managed to [[escape]], but some stayed in their homes." + H("e…"), why: "escape." },
        { text: "The [[destruction]] was complete: ash and stones covered the whole city." + H("destroy → noun"), why: "destruction." },
        { text: "A young man, Pliny the Younger, watched from across the bay and later wrote a famous [[description]] of the disaster." + H("describe → noun"), why: "description." }
      ]
    },

    {
      type: "rule", label: "video · your turn", sticker: "mic",
      title: "Choose one",
      html: `
        <ol class="qs">
          <li><b>Interview:</b> you are Pliny the Younger, I’m a reporter. Tell me what you saw: <i>“First of all… The next thing I knew…”</i></li>
          <li><b>Diary:</b> imagine you lived near Pompeii in AD 79. Tell me your diary entry for that day — what were you doing when it started?</li>
          <li><b>Another volcano:</b> tell me about another famous eruption you know (or find one at home for next time).</li>
        </ol>`
    },

    /* ================= LESSON 4 ================= */
    { type: "part", n: "09", icon: "fire", title: "Present perfect vs. present perfect continuous", text: "Lesson 4 · Grammar" },

    {
      type: "rule", label: "grammar · how long?", sticker: "fire",
      title: "Result or activity?",
      html: `
        <div class="ff">
          <div><b class="t">present perfect</b>have / has + V3<br><b>results, numbers, how many</b><br><i>The fire <b>has burned</b> 300 square miles. He <b>has fought</b> many fires.</i></div>
          <div><b class="t">present perfect continuous</b>have / has <b>been</b> + -ing<br><b>an activity that is still going on</b> — how long<br><i>The fire <b>has been burning</b> since 3 a.m. He<b>’s been fighting</b> it for six hours.</i></div>
          <div><b class="t">state verbs — no -ing</b>be, know, like, love, have (= own), believe<br><i>He<b>’s been</b> a firefighter for ten years. He <b>has always loved</b> his job.</i><br><s>He’s been loving his job.</s></div>
          <div><b class="t">for / since</b><b>for</b> + a period: for three days<br><b>since</b> + a start point: since Monday, since 2020<br><i>How long <b>have</b> you <b>been learning</b> English?</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · choose", sticker: "fire",
      title: "How many or how long?",
      instructions: "Choose the best option.",
      items: [
        { q: "Firefighters ___ all night, and they’re really tired.", options: ["have worked", "have been working", "worked"], answer: 1 },
        { q: "The fire ___ more than 40 homes so far.", options: ["has destroyed", "has been destroying", "is destroying"], answer: 0 },
        { q: "I ___ my best friend since kindergarten.", options: ["have been knowing", "have known", "know"], answer: 1 },
        { q: "It ___ since this morning. The roads are flooded.", options: ["has rained", "has been raining", "rains"], answer: 1 },
        { q: "She ___ three marathons this year.", options: ["has been running", "has run", "is running"], answer: 1 },
        { q: "How long ___ for the rescue team? — For two hours.", options: ["have you waited", "have you been waiting", "did you wait"], answer: 1 },
        { q: "My grandpa ___ a volunteer firefighter for 20 years.", options: ["has been", "has been being", "is"], answer: 0 },
        { q: "You look tired. ___ all day?", options: ["Have you studied", "Have you been studying", "Did you study"], answer: 1 }
      ]
    },

    {
      type: "gapfill", label: "grammar · news report", sticker: "news",
      title: "Breaking news: Pine Valley fire",
      instructions: "Write the present perfect or the present perfect continuous. Use contractions if you like.",
      items: [
        { text: "The wildfire in Pine Valley, first reported on Sunday, [[has been spreading]] fast over the last four days." + H("spread — still going on"), why: "has been spreading — an activity in progress." },
        { text: "So far, it [[has destroyed|has already destroyed]] more than 60 square miles of forest." + H("destroy — a result"), why: "has destroyed — a result / a number." },
        { text: "Firefighters [[have been working]] day and night since Monday." + H("work — how long"), why: "have been working — duration." },
        { text: "Helicopters [[have dropped]] water on the fire more than 200 times." + H("drop — how many"), why: "have dropped — how many times." },
        { text: "Since this morning, families [[have been packing]] their cars and leaving the town." + H("pack — still going on"), why: "have been packing." },
        { text: "Many of them [[have lived]] in Pine Valley all their lives." + H("live"), why: "have lived (also possible: have been living)." },
        { text: "“I [[have never seen|’ve never seen]] anything like this,” says the fire chief." + H("never / see"), why: "have never seen — experience." },
        { text: "The town [[has opened]] three shelters for people who had to leave." + H("open — a result"), why: "has opened — a result." }
      ]
    },

    {
      type: "rephrase", label: "grammar · how long?", sticker: "mic",
      title: "Ask me how long",
      instructions: "Write the question. Then <b>ask me</b> — and answer it yourself too.",
      items: [
        { prompt: "how long / you / learn / English", key: "activity", answers: ["How long have you been learning English?"] },
        { prompt: "how long / you / like / your favorite band", key: "state verb", answers: ["How long have you liked your favorite band?"] },
        { prompt: "how long / you / know / your best friend", key: "state verb", answers: ["How long have you known your best friend?"] },
        { prompt: "how long / you / live / in your home", key: "both OK", answers: ["How long have you lived in your home?", "How long have you been living in your home?"] },
        { prompt: "how long / you / play / your favorite sport or game", key: "activity", answers: ["How long have you been playing your favorite sport?", "How long have you been playing your favorite game?", "How long have you been playing your favorite sport or game?"] }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix the verb",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I have been knowing him for years.", answers: ["I have known him for years.", "I've known him for years."] },
        { wrong: "The fire has been burning since three days.", answers: ["The fire has been burning for three days."] },
        { wrong: "She has been fought fires all her life.", answers: ["She has fought fires all her life.", "She has been fighting fires all her life."] },
        { wrong: "How long are you waiting here?", answers: ["How long have you been waiting here?"] },
        { wrong: "We have been visiting the volcano twice.", answers: ["We have visited the volcano twice.", "We've visited the volcano twice."] },
        { wrong: "It has rain since this morning.", answers: ["It has been raining since this morning.", "It's been raining since this morning."] }
      ]
    },

    { type: "part", n: "10", icon: "megaphone", title: "Sentence stress", text: "Lesson 4 · Pronunciation" },

    {
      type: "rule", label: "pronunciation · strong and weak", sticker: "megaphone",
      title: "Say the important words loud",
      html: `
        <p>Words with <b>meaning</b> are strong: nouns, verbs, adjectives, adverbs, question words and negatives (<b>never, didn’t, not</b>). Small grammar words (a, the, he, in, have, was) are quick and weak.</p>
        <ol class="qs stress">
          <li>I’ve <b>never</b> <b>seen</b> a <b>tornado</b>.</li>
          <li><b>Where</b> were you <b>standing</b> when it <b>struck</b>?</li>
          <li>Have you <b>ever</b> <b>been</b> <b>skiing</b>?</li>
          <li><b>What’s</b> the <b>scariest</b> <b>animal</b> you’ve <b>ever</b> <b>seen</b>?</li>
          <li><b>Which</b> <b>natural</b> <b>disaster</b> are you <b>most</b> <b>afraid</b> of?</li>
        </ol>
        <p>🎙 Read each question with strong beats — then answer it with details.</p>`
    },

    {
      type: "mcq", label: "pronunciation · strong words", sticker: "megaphone",
      title: "Which word is weak?",
      instructions: "Say the sentence aloud. Which word is <b>quick and weak</b>?",
      items: [
        { q: "He has survived an avalanche.", options: ["survived", "an", "avalanche"], answer: 1 },
        { q: "Did you see the fire?", options: ["see", "the", "fire"], answer: 1 },
        { q: "Where did you see the spider?", options: ["Where", "did", "spider"], answer: 1 },
        { q: "We didn’t hear the warning.", options: ["didn’t", "hear", "the"], answer: 2 },
        { q: "She was climbing in the mountains.", options: ["was", "climbing", "mountains"], answer: 0 },
        { q: "They never go skiing alone.", options: ["They", "never", "alone"], answer: 0 }
      ]
    },

    { type: "part", n: "11", icon: "pencil", title: "A narrative essay", text: "Lesson 4 · Writing" },

    {
      type: "rule", label: "writing · narrative essay", sticker: "pencil",
      title: "End with the message",
      html: `
        <p>A narrative essay tells a story. The <b>last paragraph</b> says why the story matters — its <b>message</b>.</p>
        <div class="model">
          <p>Hannah Price has been hiking since she was a little girl. She knows the forests of Washington State very well. But even experienced hikers can make mistakes.</p>
          <p>One October afternoon, Hannah was walking alone on a mountain trail when a thick fog came down. She couldn’t see the trail, and her phone had no signal. She was getting colder and colder, and it was getting dark. First of all, she stopped and stayed calm. Then she put on all her warm clothes and found a dry place under a rock. The next morning, a rescue team heard her whistle and found her.</p>
          <p class="end">Hannah was lucky, and she knows it. Her mistake was that she didn’t tell anyone where she was going. Now she always shares her plans and carries a whistle, a map and a warm jacket. Since that day, she has been teaching other young hikers how to be prepared.</p>
        </div>
        <p>👉 Which paragraph is the <b>concluding paragraph</b>? What’s the message?</p>`
    },

    {
      type: "write", label: "writing · your story", sticker: "pencil",
      title: "A story of survival",
      instructions: "Write a true story about survival (120–150 words) — about you, someone you know or a famous person. Use <b>three paragraphs</b>, and end with a strong <b>concluding paragraph</b> with the message.",
      words: ["disaster", "warning", "escape", "survivor", "terrible", "breathe", "carefully", "strike", "struck", "shake", "unexpected", "predict", "prevent", "pay attention to", "eventually", "terrified", "scream", "First of all", "The next thing I knew", "Suddenly"],
      checks: [
        { label: "past continuous (was / were + -ing)", pattern: "\\b(was|were)\\s+\\w+ing\\b" },
        { label: "past simple with when or while", pattern: "\\b(when|while)\\b" },
        { label: "present perfect (continuous) in the ending", pattern: "\\b(has|have|'s|'ve)\\s+(been\\s+\\w+ing|\\w+ed|\\w+en|been)\\b" },
        { label: "a storytelling phrase: First of all / The next thing I knew / Suddenly", pattern: "(first of all|the next thing i knew|suddenly)" },
        { label: "5+ words from the unit (they light up)", words: 5 },
        { label: "at least 8 sentences", sentences: 8 }
      ],
      sample: "My grandpa has lived in a small town in the mountains all his life. He knows the weather there very well, but one winter it surprised even him.\n\nIt was snowing hard, and he was driving home from work when his car suddenly stopped. First of all, he called my grandma. The next thing he knew, the snow was covering the windows. He didn't panic. He stayed in the car, kept the window open a little so he could breathe and waited carefully. Eventually, a snowplow driver saw his lights and helped him.\n\nGrandpa says he was lucky, but he was also prepared: he always carries a blanket, water and a flashlight in his car. Since that night, he has been telling everyone in our family to pay attention to the weather warnings."
    },

    { type: "part", n: "12", icon: "backpack", title: "Mission: Be prepared", text: "Lesson 4 · Mission" },

    {
      type: "wheel", label: "speaking · be prepared", sticker: "backpack",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 3–4 sentences — then ask me the same question.",
      items: [
        { icon: "⚠️", short: "danger", q: "Have you ever been in a dangerous situation? Were you prepared? Were you in control?" },
        { icon: "🧗", short: "adventure", q: "What adventure would you like to experience? What are the risks?" },
        { icon: "🎒", short: "kit", q: "What would you put in an emergency kit? Name five things and say why." },
        { icon: "🌪️", short: "disasters", q: "Which natural disasters can happen where you live? How can people prepare?" },
        { icon: "📱", short: "warnings", q: "Do you pay attention to weather warnings? What did you do the last time you got one?" },
        { icon: "😱", short: "fear", q: "Which natural disaster are you most afraid of? Why?" },
        { icon: "🧠", short: "brave", q: "Is it brave or silly to take big risks for a perfect photo? Explain." },
        { icon: "💡", short: "advice", q: "What’s the best advice you can give someone who is going hiking alone?" }
      ]
    },

    { type: "part", n: "13", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "background + event", prompt: "I / sleep / when / the earthquake / strike", answers: ["I was sleeping when the earthquake struck."] },
        { cue: "while", prompt: "while / we / hike / it / start / to snow", answers: ["While we were hiking, it started to snow.", "While we were hiking it started to snow."] },
        { cue: "? · in progress", prompt: "what / you / do / when / the lights / go out", answers: ["What were you doing when the lights went out?"] },
        { cue: "? · reaction", prompt: "what / you / do / when / you / hear / the warning", answers: ["What did you do when you heard the warning?"] },
        { cue: "past simple ×3", prompt: "the dog / hear / the noise / and / run / away", answers: ["The dog heard the noise and ran away."] },
        { cue: "− · past continuous", prompt: "the birds / not / fly / north", answers: ["The birds weren't flying north.", "The birds were not flying north."] },
        { cue: "duration", prompt: "the fire / burn / since / 3 a.m.", answers: ["The fire has been burning since 3 a.m.", "The fire's been burning since 3 a.m."] },
        { cue: "result", prompt: "the fire / destroy / 40 homes", answers: ["The fire has destroyed 40 homes."] },
        { cue: "state verb", prompt: "I / know / her / for / five years", answers: ["I have known her for five years.", "I've known her for five years."] },
        { cue: "? · duration", prompt: "how long / you / wait", answers: ["How long have you been waiting?"] },
        { cue: "duration", prompt: "he / be / a firefighter / for / ten years", answers: ["He has been a firefighter for ten years.", "He's been a firefighter for ten years."] },
        { cue: "how many", prompt: "she / climb / three mountains / this year", answers: ["She has climbed three mountains this year.", "She's climbed three mountains this year."] }
      ]
    },

    {
      type: "drill", label: "extra drill · words", sticker: "stopwatch",
      title: "Extra drill: words of the unit",
      instructions: "Write the word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "verb → noun", prompt: "predict →", answers: ["prediction"] },
        { cue: "verb → noun", prompt: "prevent →", answers: ["prevention"] },
        { cue: "verb → noun", prompt: "erupt →", answers: ["eruption"] },
        { cue: "verb → noun", prompt: "evacuate →", answers: ["evacuation"] },
        { cue: "verb → noun", prompt: "destroy →", answers: ["destruction"] },
        { cue: "past", prompt: "strike →", answers: ["struck"] },
        { cue: "past", prompt: "shake →", answers: ["shook"] },
        { cue: "person", prompt: "survive →", answers: ["survivor"] },
        { cue: "synonym", prompt: "extremely scared", answers: ["terrified"] },
        { cue: "synonym", prompt: "finally, after a long time", answers: ["eventually"] },
        { cue: "opposite", prompt: "expected →", answers: ["unexpected"] },
        { cue: "w…", prompt: "information that something bad might happen", answers: ["warning", "a warning"] }
      ]
    },

    { type: "part", n: "14", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
