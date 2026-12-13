const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "can-must-should-egiu30-32-evuel48",
  kicker: "can · could · must · mustn’t · should · say · tell · ask",
  titleHTML: 'Superhero <em>rules</em>',
  title: "Superhero rules",
  subtitle: "What can you do? What must you do? What should you do? And when do we say, tell or ask?",
  stickers: ["zap", "medal"],
  confetti: ["zap", "medal", "star", "sparkles", "trophy"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "What will happen? — the traps." },

    {
      type: "mcq", label: "review · last time", sticker: "repeat",
      title: "What will happen? Quick check",
      instructions: "Eight sentences from last time. Choose the right answer.",
      items: [
        { q: "I think it ___ tomorrow. Take an umbrella.", options: ["will rain", "rains", "is rain"], answer: 0 },
        { q: "I ___ it will be cold today. It’s sunny!", options: ["think", "don’t think", "won’t think"], answer: 1 },
        { q: "Don’t worry. I ___ be late.", options: ["won’t", "don’t", "willn’t"], answer: 0 },
        { q: "It’s hot in here. ___ I open the window?", options: ["Will", "Shall", "Do"], answer: 1 },
        { q: "“The phone is ringing!” “OK, I ___ it.”", options: ["answer", "’ll answer", "’m answer"], answer: 1 },
        { q: "We ___ to the movies tonight. We have tickets.", options: ["’ll go", "’re going", "go"], answer: 1 },
        { q: "Please ___ your guitar to my party!", options: ["bring", "take", "brought"], answer: 0 },
        { q: "Tomorrow she ___ 13.", options: ["will be", "will", "be"], answer: 0 }
      ]
    },

    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. What can you do here?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "Rules everywhere",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A big old library reading room with long tables" src="${IMG("library.jpg")}"><figcaption><b>A · a library</b><small>Photo: Diliff · CC BY 2.5 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="An empty airport check-in hall" src="${IMG("airport.jpg")}"><figcaption><b>B · an airport</b><small>Photo: Jacek Rużyczka · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>can</b> you do in a library? Can you talk on the phone there? Can you eat?</li>
          <li>Do you like libraries? <b>Can</b> you read in a noisy place?</li>
          <li>B: What <b>must</b> you have at an airport? (a ticket? a passport?)</li>
          <li>What <b>mustn’t</b> you take on a plane? What <b>should</b> you take for a long flight?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "zap", title: "I can · I could", text: "Essential Grammar in Use · Unit 30" },

    {
      type: "rule", label: "grammar · can / could", sticker: "zap",
      title: "can + verb",
      html: `
        <div class="ff">
          <div><b class="t">can = I know how / it is possible ✓</b>I / you / he / she / we / they <b>can</b> swim.<br><i>I <b>can play</b> the guitar.</i><br><i>She <b>can speak</b> Spanish, but she <b>can’t speak</b> French.</i></div>
          <div><b class="t">? and short answers</b><i><b>Can</b> you <b>swim</b>? — Yes, I <b>can</b>. / No, I <b>can’t</b>.</i><br>can’t = cannot<br>not <s>Do you can…?</s> · not <s>She cans</s> · not <s>can to swim</s></div>
          <div><b class="t">the past → could / couldn’t ⏪</b><i>When I was five, I <b>could</b> swim.</i><br><i>I was tired, but I <b>couldn’t</b> sleep.</i><br><i>Ben <b>couldn’t</b> come to my party last week.</i></div>
          <div><b class="t">asking 🙏</b><i><b>Can</b> you / <b>Could</b> you open the door, please?</i><br><i><b>Can I have</b> a glass of water, please?</i> (= Can I get…?)<br><i><b>Can I</b> / <b>Could I</b> sit here?</i> (= is it OK?)</div>
        </div>
        <p class="note">💡 <b>Could you…?</b> is more polite than <b>Can you…?</b> Both are OK.</p>`
    },

    {
      type: "mcq", label: "grammar · can · can’t · could", sticker: "question",
      title: "Can, can’t or could?",
      instructions: "Choose the right answer.",
      items: [
        { q: "My little brother is two. He ___ read.", options: ["can", "can’t", "could"], answer: 1 },
        { q: "___ you ride a bike? — Yes, I can.", options: ["Do", "Can", "Are"], answer: 1 },
        { q: "When I was six, I ___ swim. Now I swim every week.", options: ["couldn’t", "can’t", "can"], answer: 0 },
        { q: "Mia ___ three languages: English, Spanish and Polish.", options: ["can speak", "cans speak", "can to speak"], answer: 0 },
        { q: "I was really tired last night, but I ___ sleep.", options: ["can’t", "couldn’t", "don’t can"], answer: 1 },
        { q: "It’s very dark. I ___ see anything!", options: ["can", "can’t", "could"], answer: 1 }
      ]
    },

    {
      type: "dragwords", label: "grammar · can’t / couldn’t + verb", sticker: "pencil",
      title: "Can’t or couldn’t?",
      instructions: "Put the words in the gaps. <b>Two chips are extra.</b>",
      extra: ["can’t to go", "couldn’t to eat"],
      items: [
        "I wasn’t hungry, so I [[couldn’t eat]] my lunch.",
        "Speak louder, please. I [[can’t hear]] you.",
        "I looked everywhere, but I [[couldn’t find]] my keys.",
        "Lily [[can’t come]] to the party tomorrow. She has a dance class.",
        "There were no buses, so we [[couldn’t go]] to the mall.",
        "Too many pizzas! I [[can’t decide]] which one I want."
      ]
    },

    {
      type: "match", label: "grammar · asking people", sticker: "speech",
      title: "What do you say?",
      instructions: "Drag each question to its situation — or tap a question, then tap a gap.",
      pairs: [
        ["You want some water.", "Can I have a glass of water, please?"],
        ["The door is closed. Your hands are full.", "Could you open the door, please?"],
        ["You want to sit next to someone on the bus.", "Can I sit here?"],
        ["The radio is very loud.", "Can you turn off the radio, please?"],
        ["You need a pen. Your friend has two.", "Could I borrow your pen?"],
        ["You want a hot chocolate at a café.", "Can I get a hot chocolate, please?"]
      ]
    },

    { type: "part", n: "03", icon: "medal", title: "Superhero academy", text: "Open a file — choose — say it." },

    {
      type: "heroes", label: "superhero game · choose & say it", sticker: "medal",
      title: "Superhero academy",
      instructions: "Six new students at the Superhero Academy! Click <b>OPEN FILE</b>, read what each hero can and can’t do, and choose the right sentence. <b>Only your first choice counts!</b> Then say the sentence aloud.",
      heroes: [
        { name: "Captain Cloud", icon: "⛅", color: "#2A9DF4", facts: ["✓ flies very fast", "✗ swimming — no!", "📅 last year: no flying"],
          q: "Captain Cloud ___ swim.", options: ["can", "can’t", "could"], answer: 1, say: "Captain Cloud can’t swim.", must: ["cannot swim"] },
        { name: "Spark Girl", icon: "⚡", color: "#F4B400", facts: ["✓ makes light with her hands", "✓ runs 100 km/h", "✗ can’t cook"],
          q: "Spark Girl ___ very fast.", options: ["can run", "cans run", "can to run"], answer: 0, say: "Spark Girl can run very fast.", must: ["can run"] },
        { name: "Mega Max", icon: "💪", color: "#E63946", facts: ["✓ lifts a bus today", "📅 age 5: couldn’t lift a chair!", "✗ can’t sing"],
          q: "When he was five, Mega Max ___ lift a chair.", options: ["can’t", "couldn’t", "doesn’t"], answer: 1, say: "When he was five, Mega Max couldn’t lift a chair.", must: ["could not lift"] },
        { name: "Doctor Echo", icon: "🦇", color: "#6C4AB6", facts: ["✓ hears everything", "📢 Academy rule: be in bed by 10 p.m.", "🌙 works at night"],
          q: "Doctor Echo ___ be in bed by 10 p.m. It’s the rule.", options: ["must", "mustn’t", "can’t"], answer: 0, say: "Doctor Echo must be in bed by 10 p.m.", must: ["must be in bed"] },
        { name: "Shadow Fox", icon: "🦊", color: "#2D3142", facts: ["✓ becomes invisible", "🚫 Academy rule: never show your face", "✗ can’t fly"],
          q: "Shadow Fox ___ show her face.", options: ["must", "mustn’t", "should"], answer: 1, say: "Shadow Fox mustn’t show her face.", must: ["must not show"] },
        { name: "Frost Kid", icon: "❄️", color: "#00A6A6", facts: ["✓ makes snow and ice", "😓 always tired and cold", "💡 teacher’s idea: more sleep, warm clothes"],
          q: "Frost Kid ___ sleep more and wear warm clothes.", options: ["should", "shouldn’t", "couldn’t"], answer: 0, say: "Frost Kid should sleep more and wear warm clothes.", must: ["should sleep more"] }
      ]
    },

    {
      type: "wheel", label: "speaking · can / could", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🏊", short: "swim", q: "<b>Can</b> you swim? When <b>could</b> you swim — at what age?" },
        { icon: "🎸", short: "music", q: "<b>Can</b> you play a musical instrument? Which one would you like to learn?" },
        { icon: "🗣️", short: "languages", q: "What languages <b>can</b> you speak? What languages <b>can</b> your parents speak?" },
        { icon: "🧒", short: "age 5", q: "What <b>could</b> you do when you were five? What <b>couldn’t</b> you do?" },
        { icon: "🦸", short: "superpower", q: "You <b>can</b> have one superpower. What is it? What <b>can</b> you do with it?" },
        { icon: "🍳", short: "cook", q: "<b>Can</b> you cook? What <b>can</b> you make?" },
        { icon: "😴", short: "sleep", q: "<b>Could</b> you sleep well last night? Why / why not?" },
        { icon: "📱", short: "phone", q: "<b>Can</b> you live one day without your phone?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 drill: can / could",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / swim", answers: ["I can swim."] },
        { cue: "−", prompt: "she / speak / French", answers: ["She can't speak French.", "She cannot speak French."] },
        { cue: "?", prompt: "you / ride / a bike", answers: ["Can you ride a bike?"] },
        { cue: "short answer ✓", prompt: "Can you swim? Yes, …", answers: ["Yes, I can."] },
        { cue: "past +", prompt: "I / read / when I was five", answers: ["I could read when I was five."] },
        { cue: "past −", prompt: "I / sleep / last night", answers: ["I couldn't sleep last night.", "I could not sleep last night."] },
        { cue: "asking", prompt: "you / open / the door, please", answers: ["Can you open the door, please?", "Could you open the door, please?"] },
        { cue: "asking for", prompt: "I / have / a glass of water, please", answers: ["Can I have a glass of water, please?", "Could I have a glass of water, please?"] },
        { cue: "is it OK?", prompt: "I / sit / here", answers: ["Can I sit here?", "Could I sit here?"] },
        { cue: "−", prompt: "we / not / see / anything", answers: ["We can't see anything.", "We cannot see anything."] },
        { cue: "past −", prompt: "Ben / come / to my party", answers: ["Ben couldn't come to my party.", "Ben could not come to my party."] },
        { cue: "? wh-", prompt: "what languages / you / speak", answers: ["What languages can you speak?"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: can · can’t · could",
      instructions: "Write one or two words and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "can not →", prompt: "→", answers: ["can't", "cannot"] },
        { cue: "could not →", prompt: "→", answers: ["couldn't"] },
        { cue: "now ✓", prompt: "I ___ swim.", answers: ["can"] },
        { cue: "now ✗", prompt: "My cat ___ talk.", answers: ["can't", "cannot"] },
        { cue: "past ✓", prompt: "At five I ___ read.", answers: ["could"] },
        { cue: "past ✗", prompt: "Last night I ___ sleep.", answers: ["couldn't"] },
        { cue: "?", prompt: "___ you help me?", answers: ["Can", "Could"] },
        { cue: "short answer", prompt: "Can she dance? Yes, she ___.", answers: ["can"] },
        { cue: "short answer", prompt: "Can he cook? No, he ___.", answers: ["can't", "cannot"] },
        { cue: "verb", prompt: "She can ___ (speak) Spanish.", answers: ["speak"] },
        { cue: "asking for", prompt: "Can I ___ a cookie, please?", answers: ["have", "get"] },
        { cue: "polite", prompt: "___ you open the window, please?", answers: ["Could", "Can"] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "04", icon: "lock", title: "Lesson 2 · must · mustn’t", text: "Essential Grammar in Use · Unit 31" },

    {
      type: "rule", label: "grammar · must / mustn’t / don’t need to", sticker: "lock",
      title: "Must or mustn’t?",
      html: `
        <div class="ff">
          <div><b class="t">must = I need to do it ❗</b><i>I’m very hungry. I <b>must eat</b> something.</i><br><i>It’s a great movie. You <b>must see</b> it!</i><br>not <s>must to see</s> · not <s>she musts</s></div>
          <div><b class="t">mustn’t = don’t do it! 🚫</b><i>You <b>mustn’t touch</b> the pictures.</i><br><i>I <b>mustn’t be</b> late.</i><br><i>I <b>mustn’t forget</b> my keys.</i></div>
          <div><b class="t">don’t need to = it isn’t necessary 🙂</b><i>You <b>don’t need to shout</b>. I can hear you.</i><br><i>We <b>don’t need to go</b> yet.</i><br>= don’t have to</div>
          <div><b class="t">the past → had to ⏪</b><i>There were no buses. We <b>had to walk</b> home.</i><br>not <s>We must walk yesterday.</s></div>
        </div>
        <div class="vs">
          <div><b class="t">mustn’t go 🚫</b>Don’t go! You must stay.</div>
          <div><b class="t">don’t need to go 🙂</b>You can go or you can stay — it’s OK.</div>
        </div>`
    },

    {
      type: "sort", label: "sort · must / mustn’t / don’t need to", sticker: "puzzle",
      title: "At the swimming pool",
      instructions: "Pool rules! Drag each phrase to the right box — or tap a phrase, then tap a box.",
      categories: [
        { name: "You must …", words: ["take a shower first", "listen to the lifeguard", "wear a swimsuit"] },
        { name: "You mustn’t …", words: ["run near the pool", "eat in the water", "push people"] },
        { name: "You don’t need to …", words: ["bring a towel — we have them", "pay on Sundays — it’s free", "swim very well — we have lessons"] }
      ]
    },

    {
      type: "mcq", label: "grammar · must or had to?", sticker: "question",
      title: "Must, mustn’t, don’t need to or had to?",
      instructions: "Choose the right answer.",
      items: [
        { q: "It’s late. I ___ go home now.", options: ["must", "had to", "mustn’t"], answer: 0 },
        { q: "Yesterday there were no buses, so I ___ walk.", options: ["must", "had to", "mustn’t"], answer: 1 },
        { q: "You ___ tell anybody. It’s a secret!", options: ["mustn’t", "don’t need to", "must"], answer: 0 },
        { q: "It’s Saturday tomorrow. I ___ get up early.", options: ["mustn’t", "don’t need to", "had to"], answer: 1 },
        { q: "My test is tomorrow. I ___ study tonight.", options: ["must", "mustn’t", "had to"], answer: 0 },
        { q: "Last week I was sick, and I ___ stay in bed.", options: ["must", "had to", "don’t need to"], answer: 1 }
      ]
    },

    { type: "part", n: "05", icon: "bulb", title: "You should…", text: "Essential Grammar in Use · Unit 32" },

    {
      type: "rule", label: "grammar · should / shouldn’t", sticker: "bulb",
      title: "Good idea or bad idea?",
      html: `
        <div class="ff">
          <div><b class="t">should = a good idea 💡</b><i>You look tired. You <b>should go</b> to bed.</i><br><i>It’s a good movie. You <b>should see</b> it.</i></div>
          <div><b class="t">shouldn’t = not a good idea 👎</b><i>You <b>shouldn’t eat</b> so much candy.</i><br><i>Tom <b>shouldn’t go</b> to bed so late.</i></div>
          <div><b class="t">I think … should</b><i>I <b>think</b> you <b>should</b> call her.</i><br><i>I <b>don’t think</b> you <b>should</b> go out.</i> (not <s>I think you shouldn’t</s>)</div>
          <div><b class="t">Do you think … should?</b><i><b>Do you think</b> I <b>should</b> buy this T-shirt?</i><br><b>must</b> is stronger than <b>should</b>: <i>It’s a fantastic movie. You <b>must</b> see it!</i></div>
        </div>`
    },

    {
      type: "rephrase", label: "grammar · I think … should", sticker: "thinking",
      title: "What do you think?",
      instructions: "Write sentences with <b>I think … should</b> (✓) or <b>I don’t think … should</b> (✗).",
      items: [
        { prompt: "We have to get up early tomorrow. (✓ we / go home now)", key: "I think…", answers: ["I think we should go home now."] },
        { prompt: "That jacket is too big for you. (✗ you / buy it)", key: "I don’t think…", answers: ["I don't think you should buy it."] },
        { prompt: "Emma has a bad cold. (✓ she / see a doctor)", key: "I think…", answers: ["I think she should see a doctor."] },
        { prompt: "It’s very cold outside. (✗ we / go to the park)", key: "I don’t think…", answers: ["I don't think we should go to the park."] },
        { prompt: "You’re always tired. (✓ you / go to bed earlier)", key: "I think…", answers: ["I think you should go to bed earlier."] },
        { prompt: "The pizza is very expensive. (✗ we / order it)", key: "I don’t think…", answers: ["I don't think we should order it."] }
      ]
    },

    {
      type: "mcq", label: "grammar · should or must?", sticker: "bulb",
      title: "Advice or rule?",
      instructions: "Choose the best answer.",
      items: [
        { q: "You look tired. You ___ go to bed early tonight.", options: ["should", "mustn’t", "can’t"], answer: 0 },
        { q: "It’s a fantastic book. You ___ read it!", options: ["must", "mustn’t", "don’t need to"], answer: 0 },
        { q: "You ___ watch TV all day. It’s sunny outside!", options: ["should", "shouldn’t", "can"], answer: 1 },
        { q: "Do you think I ___ wear the red dress or the blue one?", options: ["should", "must to", "shall to"], answer: 0 },
        { q: "I don’t think you ___ eat that cake. It’s for Grandma!", options: ["should", "shouldn’t", "mustn’t to"], answer: 0 },
        { q: "My tooth hurts. — You ___ see a dentist.", options: ["should", "shouldn’t", "couldn’t"], answer: 0 }
      ]
    },

    { type: "part", n: "06", icon: "speech", title: "Say, tell or ask?", text: "English Vocabulary in Use Elementary · Unit 48" },

    {
      type: "rule", label: "vocabulary · say / tell / ask", sticker: "speech",
      title: "Talking words",
      html: `
        <div class="ff">
          <div><b class="t">say (said) 💬</b><i>She <b>said</b>, “This is horrible!”</i><br><b>say</b> hello / goodbye / please / thank you / Happy Birthday / Congratulations!<br><i>How do you <b>say</b> “book” in Spanish?</i></div>
          <div><b class="t">tell (told) + a person 👉</b><i>He <b>told me</b> his name.</i> (not <s>He said me</s>)<br><b>tell</b> someone the time / a story / a joke / your address<br><i>Can you <b>tell me</b> where the station is?</i></div>
          <div><b class="t">ask ❓</b><b>ask</b> a question · <b>ask</b> the way · <b>ask</b> the time<br><b>ask</b> somebody <b>to</b> help you · <b>ask for</b> the check</div>
          <div><b class="t">speak · talk · answer · reply</b><b>speak</b> Japanese (languages) · <b>talk to</b> a friend<br><b>answer</b> the phone / the door · <b>reply to</b> an email / a text</div>
        </div>`
    },

    {
      type: "dragwords", label: "vocabulary · say, tell, ask…", sticker: "speech",
      title: "Which word?",
      instructions: "Put the words in the gaps. <b>Two chips are extra.</b>",
      extra: ["said", "talk"],
      items: [
        "Grandpa always [[tells]] me funny stories.",
        "Don’t forget to [[say]] thank you to your aunt.",
        "Excuse me, can you [[tell]] me the time, please?",
        "We were lost, so we [[asked]] a police officer the way.",
        "Can you [[answer]] the door, please? I’m in the shower.",
        "My cousin can [[speak]] Italian and English.",
        "I texted Leo, but he didn’t [[reply]] to my message.",
        "At the end of dinner, Dad [[asked]] for the check."
      ]
    },

    {
      type: "mcq", label: "vocabulary · what do you say?", sticker: "question",
      title: "What do you say?",
      instructions: "Choose the best sentence for each situation.",
      items: [
        { q: "You want to know the word for “tree” in French.", options: ["How do you say “tree” in French?", "How do you tell “tree” in French?", "How do you speak “tree” in French?"], answer: 0 },
        { q: "You don’t have a watch. You want to know the time.", options: ["Excuse me, can you say me the time?", "Excuse me, can you tell me the time?", "Excuse me, can you ask me the time?"], answer: 1 },
        { q: "Your class is over. You leave.", options: ["I just want to tell goodbye.", "I just want to say goodbye.", "I just want to ask goodbye."], answer: 1 },
        { q: "You want to know when the test is.", options: ["Can you tell me when the test is?", "Can you say me when the test is?", "Can you speak me when the test is?"], answer: 0 },
        { q: "The phone rings. You’re cooking.", options: ["Can you reply the phone, please?", "Can you answer the phone, please?", "Can you tell the phone, please?"], answer: 1 },
        { q: "It’s your friend’s birthday.", options: ["Happy Birthday!", "Congratulations to birthday!", "Nice birthday to you!"], answer: 0 }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "She said me her name.", answers: ["She told me her name."] },
        { wrong: "Do you can swim?", answers: ["Can you swim?"] },
        { wrong: "You must to wear a helmet.", answers: ["You must wear a helmet."] },
        { wrong: "Yesterday I must walk home.", answers: ["Yesterday I had to walk home."] },
        { wrong: "Can you say me where the bank is?", answers: ["Can you tell me where the bank is?"] }
      ]
    },

    { type: "part", n: "07", icon: "news", title: "NMT Task 3", text: "Notices with rules." },

    {
      type: "rule", label: "NMT · how to do it", sticker: "news",
      title: "Same idea — other words",
      html: `
        <ol class="qs"><li>Read sentences <b>A–G</b>. Underline one key word in each.</li><li>Read each notice <b>1–5</b>. Find the sentence that says the same thing <b>in other words</b>. Two sentences are extra.</li></ol>
        <div class="nmt3">
          <div><b>A</b>You can’t use your phone here.</div>
          <div><b>B</b>You don’t need to pay for this.</div>
          <div><b>C</b>You must show something before you go in.</div>
          <div><b>D</b>You should come early.</div>
          <div><b>E</b>You can learn a new skill here.</div>
          <div><b>F</b>You mustn’t give food to the animals.</div>
          <div><b>G</b>You can buy something cheaper today.</div>
        </div>`
    },

    {
      type: "mcq", label: "NMT · Task 3", sticker: "news",
      title: "Match the notices",
      instructions: "Which sentence (A–G) matches each notice? Two letters are extra.",
      items: [
        { q: `<div class="notice"><b>1 · CITY LIBRARY · READING ROOM</b><br>Please switch off your cell phone before you enter.</div>`, options: ["A", "B", "C", "D", "E", "F", "G"], answer: 0 },
        { q: `<div class="notice"><b>2 · MUSEUM OF SCIENCE</b><br>Entrance is free for students on Wednesdays.</div>`, options: ["A", "B", "C", "D", "E", "F", "G"], answer: 1 },
        { q: `<div class="notice"><b>3 · CITY ZOO</b><br>Please don’t feed the monkeys. They have their own special diet.</div>`, options: ["A", "B", "C", "D", "E", "F", "G"], answer: 5 },
        { q: `<div class="notice"><b>4 · SUMMER ART CAMP</b><br>Try painting and drawing with real artists. Ages 10–15.</div>`, options: ["A", "B", "C", "D", "E", "F", "G"], answer: 4 },
        { q: `<div class="notice"><b>5 · CONCERT TONIGHT</b><br>Doors open at 6:30. The best places go fast, so get here before 6!</div>`, options: ["A", "B", "C", "D", "E", "F", "G"], answer: 3 }
      ]
    },

    {
      type: "wheel", label: "speaking · must & should", sticker: "speech",
      title: "Spin and give advice",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🏫", short: "school rules", q: "What <b>must</b> you do at school? What <b>mustn’t</b> you do?" },
        { icon: "🏠", short: "home rules", q: "What <b>must</b> you do at home? Do you have to clean your room?" },
        { icon: "😴", short: "tired", q: "Your friend is always tired. What <b>should</b> she do?" },
        { icon: "📚", short: "test", q: "You have a big test next week. What <b>should</b> you do?" },
        { icon: "⏪", short: "had to", q: "What did you <b>have to</b> do last weekend?" },
        { icon: "🎁", short: "secret", q: "Tell me a rule: what <b>mustn’t</b> you <b>tell</b> your friends?" },
        { icon: "😂", short: "joke", q: "Can you <b>tell</b> a joke in English? Who <b>tells</b> the best stories in your family?" },
        { icon: "🌴", short: "visitor", q: "A friend is visiting your city. Where <b>should</b> she go? What <b>must</b> she see?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 drill: must · should · tell",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "❗", prompt: "I / go / now", answers: ["I must go now."] },
        { cue: "🚫", prompt: "you / touch / the pictures", answers: ["You mustn't touch the pictures.", "You must not touch the pictures."] },
        { cue: "🙂 not necessary", prompt: "you / shout", answers: ["You don't need to shout.", "You don't have to shout."] },
        { cue: "past", prompt: "we / walk / home / yesterday", answers: ["We had to walk home yesterday."] },
        { cue: "💡", prompt: "you / go / to bed", answers: ["You should go to bed."] },
        { cue: "👎", prompt: "you / eat / so much candy", answers: ["You shouldn't eat so much candy.", "You should not eat so much candy."] },
        { cue: "I think ✓", prompt: "she / see / a doctor", answers: ["I think she should see a doctor."] },
        { cue: "I don’t think", prompt: "we / go out", answers: ["I don't think we should go out."] },
        { cue: "?", prompt: "do you think / I / buy / it", answers: ["Do you think I should buy it?"] },
        { cue: "tell", prompt: "he / me / his name (past)", answers: ["He told me his name."] },
        { cue: "say", prompt: "she / goodbye (past)", answers: ["She said goodbye."] },
        { cue: "ask", prompt: "can I / you / a question", answers: ["Can I ask you a question?"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: one word",
      instructions: "Write one or two words and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "must not →", prompt: "→", answers: ["mustn't"] },
        { cue: "must → past", prompt: "→", answers: ["had to"] },
        { cue: "🚫", prompt: "You ___ run near the pool.", answers: ["mustn't"] },
        { cue: "🙂", prompt: "You ___ to bring a towel.", answers: ["don't need", "don't have"] },
        { cue: "💡", prompt: "You ___ drink more water.", answers: ["should"] },
        { cue: "say / tell", prompt: "___ me a story!", answers: ["Tell"] },
        { cue: "say / tell", prompt: "Don't forget to ___ thank you.", answers: ["say"] },
        { cue: "ask", prompt: "Can I ___ you a question?", answers: ["ask"] },
        { cue: "ask ___ the check", prompt: "→", answers: ["for"] },
        { cue: "languages", prompt: "Do you ___ Japanese?", answers: ["speak"] },
        { cue: "the phone", prompt: "Can you ___ the phone?", answers: ["answer"] },
        { cue: "an email", prompt: "She didn't ___ to my email.", answers: ["reply"] }
      ]
    },

    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "Rules for a superhero academy." },

    {
      type: "write", label: "writing · academy rules", sticker: "pencil",
      title: "My Superhero Academy",
      instructions: "You open a school for young superheroes! Write <b>6 sentences</b>: what students <b>can</b> learn, what they <b>must</b> and <b>mustn’t</b> do, what they <b>don’t need to</b> do, and one piece of advice with <b>should</b>.",
      words: ["can", "can't", "must", "mustn't", "don't need to", "should", "shouldn't", "tell", "ask"],
      checks: [
        { label: "can or can’t", pattern: "\\bcan['’]?t?\\b|\\bcannot\\b" },
        { label: "must", pattern: "\\bmust\\b(?!n)" },
        { label: "mustn’t", pattern: "\\bmustn['’]t\\b|\\bmust not\\b" },
        { label: "don’t need to / don’t have to", pattern: "\\bdon['’]t (need|have) to\\b" },
        { label: "should / shouldn’t", pattern: "\\bshould(n['’]t)?\\b" },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "At my Superhero Academy, students can learn to fly. They must be in bed by ten o'clock. They mustn't show their faces in the city. They don't need to wear a uniform on Fridays. They should always tell the teacher about their missions. If you have a question, you can ask me anytime!"
    },

    { type: "part", n: "09", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
