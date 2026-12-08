const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "might-be-the-flu-egiu29-30-evu20",
  kicker: "may · might · can · could · health",
  titleHTML: 'It <em>might</em> be the flu',
  title: "It might be the flu",
  subtitle: "Maybe, possibly, perhaps — what you can and could do — and what to say at the doctor’s.",
  stickers: ["thinking", "sparkles"],
  confetti: ["star", "sparkles", "check", "sun"],

  sections: [

    /* =================== LESSON 1 =================== */
    { type: "part", n: "01", icon: "thinking", title: "Lesson 1 · Maybe…", text: "Essential Grammar in Use · Unit 29 might / may" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "thinking",
      title: "Sure or not sure?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A skier on a wide snowy slope" src="${IMG("piste.jpg")}"><figcaption><b>A</b><small>Photo: DimiTalen · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A climber on a rock wall" src="${IMG("climbing.jpg")}"><figcaption><b>B</b><small>Photo: kallerna · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: <b>Can</b> you ski? <b>Could</b> you ski when you were seven?</li>
          <li>Are you going skiing this winter — yes, no or <b>maybe</b>?</li>
          <li>B: What <b>might</b> be difficult about climbing? Would you try it?</li>
          <li>What are you doing this weekend? Which plans are <b>sure</b> and which are only <b>possible</b>?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · might / may", sticker: "thinking",
      title: "might = maybe I will",
      html: `
        <div class="ff">
          <div><b class="t">might + verb</b>It’s possible, but I’m not sure.<br><i>I <b>might go</b> to the movies tonight.<br>Take an umbrella. It <b>might rain</b>.</i></div>
          <div><b class="t">might not</b>It’s possible that it will <b>not</b> happen.<br><i>Jake <b>might not come</b> to the party.<br>I <b>might not have</b> time.</i></div>
          <div><b class="t">short answer</b><i>“Are you going out tonight?” “I <b>might</b>.”</i><br>(= I might go out)</div>
          <div><b class="t">may = might</b><i>I <b>may</b> go to the movies. Sue <b>may not</b> come.</i><br><b>May I …?</b> = Can I …? <i>May I sit here?</i></div>
        </div>
        <div class="vs">
          <div><b class="t">sure ✓</b><i>I’m playing tennis tomorrow.<br>Rebecca is going to call later.</i></div>
          <div><b class="t">possible 🤷</b><i>I might play tennis tomorrow.<br>Rebecca might call later.</i></div>
        </div>
        <p class="note">might + <b>verb</b> (no <s>to</s>, no <s>-s</s>): <s>She mights go</s> · <s>I might to go</s> → She might go · I might go.</p>`
    },

    {
      type: "mcq", label: "sure or possible?", sticker: "check",
      title: "Sure or not sure?",
      instructions: "Read the context and choose the best sentence.",
      items: [
        { q: "I have my ticket and my seat number. → ___ the game on Saturday.", options: ["I’m watching", "I might watch"], answer: 0 },
        { q: "I don’t know yet — it depends on the weather. → ___ to the beach.", options: ["We’re going", "We might go"], answer: 1 },
        { q: "Look at those dark clouds! → It ___ later.", options: ["might rain", "rains"], answer: 0 },
        { q: "“Is Emma coming to your party?” “I’m not sure. She ___.”", options: ["might", "might come to"], answer: 0 },
        { q: "My phone is almost dead, so I ___ answer your messages tonight.", options: ["might not", "don’t might"], answer: 0 },
        { q: "The doctor’s appointment is at 3:30. It’s in my calendar. → ___ the doctor at 3:30.", options: ["I might see", "I’m seeing"], answer: 1 }
      ]
    },

    {
      type: "rephrase", label: "rewrite with might", sticker: "pencil",
      title: "Say it with might",
      instructions: "Rewrite each sentence with <b>might</b> or <b>might not</b>.",
      items: [
        { prompt: "It’s possible that I’ll be late tonight.", answers: ["I might be late tonight."] },
        { prompt: "It’s possible that it will snow on Friday.", answers: ["It might snow on Friday."] },
        { prompt: "It’s possible that Tyler will forget to call.", answers: ["Tyler might forget to call."] },
        { prompt: "It’s possible that we won’t have enough time.", answers: ["We might not have enough time."] },
        { prompt: "It’s possible that Grace isn’t at home now.", answers: ["Grace might not be at home now.", "Grace might not be home now."] },
        { prompt: "It’s possible that the store will close early today.", answers: ["The store might close early today."] }
      ]
    },

    {
      type: "rephrase", label: "Olivia’s plans", sticker: "pencil",
      title: "What’s Olivia doing tomorrow?",
      instructions: "Olivia answers your questions. Write about her — use <b>might</b> only when she isn’t sure.",
      items: [
        { prompt: "Are you going to the gym tomorrow? — <i>“Yes, at 7 a.m.”</i>", key: "She…", answers: ["She's going to the gym tomorrow.", "She is going to the gym tomorrow.", "She's going to the gym at 7 a.m.", "She is going to the gym at 7 a.m."] },
        { prompt: "Are you going to meet Ryan? — <i>“Maybe.”</i>", key: "She…", answers: ["She might meet Ryan.", "She might meet Ryan tomorrow."] },
        { prompt: "Are you working tomorrow? — <i>“No, I’m not.”</i>", key: "She…", answers: ["She isn't working tomorrow.", "She's not working tomorrow.", "She is not working tomorrow."] },
        { prompt: "Will you be at home in the evening? — <i>“Possibly.”</i>", key: "She…", answers: ["She might be at home in the evening.", "She might be home in the evening."] },
        { prompt: "Are you going to bake a cake? — <i>“Perhaps.”</i>", key: "She…", answers: ["She might bake a cake.", "She might bake a cake tomorrow."] }
      ]
    },

    { type: "part", n: "02", icon: "zap", title: "Lesson 1 · I can, I could", text: "Essential Grammar in Use · Unit 30 can / could" },

    {
      type: "rule", label: "grammar · can / could", sticker: "zap",
      title: "Can you? Could you?",
      html: `
        <div class="ff">
          <div><b class="t">can = I know how / it’s possible</b><i>I <b>can</b> play the guitar. You <b>can</b> see the ocean from my window.<br>Paul <b>can’t</b> come to the party.</i></div>
          <div><b class="t">could = can in the past</b><i>When I was six, I <b>could</b> swim.<br>I was tired, but I <b>couldn’t</b> sleep.</i></div>
          <div><b class="t">asking people to do things</b><i><b>Can you</b> open the door, please?<br><b>Could you</b> wait a moment, please? (a bit more polite)</i></div>
          <div><b class="t">asking for things / “is it OK?”</b><i><b>Can I have / Can I get</b> a glass of water?<br><b>Can I / Could I / May I</b> sit here?</i></div>
        </div>
        <p class="note">can + <b>verb</b>: <s>She cans swim</s> <s>I can to swim</s> → She can swim. · Past: <s>I can’t sleep last night</s> → I couldn’t sleep last night.</p>`
    },

    {
      type: "dragwords", label: "can / can’t / could / couldn’t", sticker: "zap",
      title: "Now or then?",
      instructions: "Put the words in the gaps. You can use a word more than once.",
      extra: [],
      items: [
        "My little brother is only one, but he [[can]] walk already.",
        "I wasn’t hungry last night, so I [[couldn’t]] eat my dinner.",
        "Speak louder, please. I [[can’t]] hear you.",
        "When my grandma was young, she [[could]] dance all night.",
        "Sorry, I [[can’t]] come to your party next Saturday. I have to work.",
        "I looked everywhere, but I [[couldn’t]] find my keys.",
        "From our hotel room, you [[can]] see the mountains.",
        "Before she moved to Boston, Mia [[couldn’t]] understand much English."
      ]
    },

    {
      type: "rephrase", label: "what do you say?", sticker: "speech",
      title: "Ask politely",
      instructions: "What do you say? Use <b>Can you / Could you / Can I / Could I</b> + <b>please</b>.",
      items: [
        { prompt: "You want your friend to <b>pass the salt</b>.", answers: ["Can you pass the salt, please?", "Could you pass the salt, please?", "Can you pass me the salt, please?", "Could you pass me the salt, please?"] },
        { prompt: "You want to <b>borrow your sister’s charger</b>.", answers: ["Can I borrow your charger, please?", "Could I borrow your charger, please?", "May I borrow your charger, please?"] },
        { prompt: "You want somebody to <b>turn off the music</b>.", answers: ["Can you turn off the music, please?", "Could you turn off the music, please?", "Can you turn the music off, please?", "Could you turn the music off, please?"] },
        { prompt: "In a café, you want <b>a glass of water</b>.", answers: ["Can I have a glass of water, please?", "Can I get a glass of water, please?", "Could I have a glass of water, please?", "Could I get a glass of water, please?", "May I have a glass of water, please?"] },
        { prompt: "You want to <b>sit</b> next to a stranger on the bus.", answers: ["Can I sit here, please?", "Could I sit here, please?", "May I sit here, please?", "May I sit here?", "Can I sit here?", "Could I sit here?"] }
      ]
    },

    {
      type: "sort", label: "what does it mean?", sticker: "puzzle",
      title: "Ability, request or possibility?",
      instructions: "Drag each sentence to the right box — or tap a sentence, then tap a box.",
      categories: [
        { name: "ability now", words: ["I can ride a horse.", "She can’t speak Spanish."] },
        { name: "ability in the past", words: ["I could read at four.", "We couldn’t find the hotel."] },
        { name: "asking somebody / for something", words: ["Could you help me?", "Can I have a napkin?", "May I come in?"] },
        { name: "possibility", words: ["It might snow tonight.", "She may not come.", "They might be late."] }
      ]
    },

    {
      type: "correct", label: "fix the mistake", sticker: "pencil",
      title: "One mistake each",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "My sister cans speak three languages.", answers: ["My sister can speak three languages."] },
        { wrong: "I might to go to the mall later.", answers: ["I might go to the mall later."] },
        { wrong: "Last night I can’t sleep because of the noise.", answers: ["Last night I couldn't sleep because of the noise."] },
        { wrong: "Take a jacket. It mights be cold.", answers: ["Take a jacket. It might be cold."] },
        { wrong: "Do you can help me with this box?", answers: ["Can you help me with this box?"] },
        { wrong: "She might comes to the concert.", answers: ["She might come to the concert."] }
      ]
    },

    {
      type: "wheel", label: "speaking · might / can / could", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🗓️", short: "weekend", q: "What <b>might</b> you do this weekend? Say three things — and how sure you are." },
        { icon: "⛷️", short: "sports", q: "<b>Can</b> you ski, skate or swim? <b>Could</b> you do it when you were seven?" },
        { icon: "🧒", short: "then", q: "What <b>could</b> you do as a little kid that you <b>can’t</b> do now?" },
        { icon: "🎸", short: "learn", q: "What <b>can’t</b> you do yet but really want to learn?" },
        { icon: "🌧️", short: "weather", q: "What <b>might</b> the weather be like tomorrow? What will you wear?" },
        { icon: "🔮", short: "future", q: "What job <b>might</b> you have in ten years? Why?" },
        { icon: "🍳", short: "cook", q: "Who <b>can</b> cook best in your family? What <b>can</b> they make?" },
        { icon: "🙋", short: "may I", q: "<b>May I</b> ask you something? — Ask me three polite questions with <b>Can / Could / May I…?</b>" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "possible", prompt: "it / rain / later", answers: ["It might rain later."] },
        { cue: "possible −", prompt: "I / have / time", answers: ["I might not have time."] },
        { cue: "possible", prompt: "we / go / to the beach", answers: ["We might go to the beach."] },
        { cue: "short answer", prompt: "“Are you coming?” “I ___.”", answers: ["I might."] },
        { cue: "ability", prompt: "she / play / the piano", answers: ["She can play the piano."] },
        { cue: "ability −", prompt: "I / hear / you", answers: ["I can't hear you.", "I cannot hear you."] },
        { cue: "past ability", prompt: "I / swim / when I was five", answers: ["I could swim when I was five."] },
        { cue: "past −", prompt: "I / sleep / last night", answers: ["I couldn't sleep last night.", "I could not sleep last night."] },
        { cue: "request", prompt: "could / you / open / the window", answers: ["Could you open the window?", "Could you open the window, please?"] },
        { cue: "ask for", prompt: "can I / have / some water", answers: ["Can I have some water?", "Can I have some water, please?"] },
        { cue: "permission", prompt: "may I / sit / here", answers: ["May I sit here?"] },
        { cue: "?", prompt: "you / ski", answers: ["Can you ski?"] }
      ]
    },

    /* =================== LESSON 2 =================== */
    { type: "part", n: "03", icon: "sparkles", title: "Lesson 2 · What’s the matter?", text: "English Vocabulary in Use · Unit 20 Health" },

    {
      type: "rule", label: "warm-up · what might happen?", sticker: "thinking",
      title: "After a cold day outside…",
      html: `
        <div class="photos one">
          <figure class="photo"><img loading="lazy" alt="An outdoor swimming pool" src="${IMG("pool.jpg")}"><figcaption><small>Photo: Bernard Gagnon · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>You swam outside for three hours and it was windy. What <b>might</b> happen tomorrow?</li>
          <li>When did you last feel sick? What was the matter?</li>
          <li>What do you do first when you don’t feel well?</li>
        </ol>`
    },

    {
      type: "rule", label: "vocabulary · common problems", sticker: "sparkles",
      title: "Common problems — and what you should do",
      html: `
        <div class="ff">
          <div><b class="t">What’s the matter?</b><i>I’ve got a <b>sore throat</b> and a <b>temperature</b>.</i><br>→ That sounds like <b>the flu</b>. You should <b>see a doctor</b>.</div>
          <div><b class="t">bleeding</b><i>I’ve cut my arm. It’s <b>bleeding</b>.</i><br>→ Put a <b>bandage</b> on it.</div>
          <div><b class="t">cough</b><i>I’ve got a terrible <b>cough</b>.</i><br>→ Go to the <b>drugstore</b> and get some <b>cough medicine</b>.</div>
          <div><b class="t">headache · feel sick</b><i>I’ve got a <b>headache</b>.</i> → Take some <b>pills / tablets</b> for the pain.<br><i>I <b>feel sick</b>.</i> → Go to the bathroom quickly!</div>
        </div>
        <p class="note"><b>American English:</b> drugstore / pharmacy (not <s>chemist</s>) · a temperature = a <b>fever</b> · <b>the</b> flu · go to <b>the</b> hospital · medicine = something you take to treat an illness.</p>`
    },

    {
      type: "match", label: "vocabulary · meanings", sticker: "sparkles",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["a sore throat", "it hurts when you swallow or speak"],
        ["a temperature", "your body is hotter than normal"],
        ["bleeding", "blood is coming out"],
        ["a bandage", "a long piece of cloth you put round a cut"],
        ["a cough", "you push air out of your chest with a loud noise"],
        ["pills / tablets", "small hard pieces of medicine you swallow"],
        ["feel sick", "you think you are going to throw up"],
        ["a drugstore", "a store where you can buy medicine"]
      ]
    },

    {
      type: "rule", label: "vocabulary · ache, pain, hurt", sticker: "thinking",
      title: "Describing pain",
      html: `
        <div class="ff">
          <div><b class="t">ache = pain that continues</b>a <b>headache</b> · a <b>stomachache</b> · a <b>backache</b><br><i>My dad <b>suffers from</b> backache. (= often has it)</i></div>
          <div><b class="t">pain = other parts of the body</b><i>I’ve got a <b>pain in</b> my shoulder / foot.</i></div>
          <div><b class="t">ache (verb)</b><i>After the hike, my feet were <b>aching</b>.</i></div>
          <div><b class="t">hurt = strong or sudden pain</b><i>My throat <b>hurts</b> when I speak.<br>I hit my leg — it really <b>hurts</b> / it’s very <b>painful</b>.</i></div>
        </div>
        <p class="note"><b>Serious illnesses:</b> a <b>patient</b> stays in the hospital · an <b>operation</b> (= surgery) is done by a <b>surgeon</b> · a <b>heart attack</b> · <b>disease</b> = a serious problem of one part of the body (heart disease, lung disease) · <b>illness</b> = serious or small, also of the mind: <i>He was off school after a long <b>illness</b>.</i> (not <s>a long disease</s>)</p>`
    },

    {
      type: "dragwords", label: "ache · pain · hurt", sticker: "pencil",
      title: "Where does it hurt?",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["bandage", "surgeon"],
      items: [
        "I ate too much pizza and now I have a [[stomachache]].",
        "Does your finger still [[hurt]]? — Yes, it’s very [[painful]].",
        "My grandpa [[suffers]] from backache. He can’t carry heavy bags.",
        "After soccer practice, my legs were [[aching]] all evening.",
        "I’ve got a [[pain]] in my left shoulder.",
        "Mom’s finger is [[bleeding]] — she cut it with a knife.",
        "She was in the hospital for a week after a serious [[illness]]."
      ]
    },

    {
      type: "mcq", label: "serious illnesses", sticker: "check",
      title: "Doctors and hospitals",
      instructions: "Choose the right word.",
      items: [
        { q: "A person who stays in the hospital is a ___.", options: ["patient", "surgeon", "medicine"], answer: 0 },
        { q: "The ___ did the operation on my uncle’s knee.", options: ["patient", "surgeon", "drugstore"], answer: 1 },
        { q: "Smoking can cause lung ___.", options: ["disease", "illness", "pain"], answer: 0 },
        { q: "Grandma needs an ___ on her eye.", options: ["operation", "ache", "attack"], answer: 0 },
        { q: "He couldn’t go to school after a long ___.", options: ["disease", "illness", "bleeding"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix the mistake", sticker: "pencil",
      title: "Fix the health words",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I've got an headache.", answers: ["I've got a headache."] },
        { wrong: "My leg hurts a lot — it's very pain.", answers: ["My leg hurts a lot — it's very painful.", "My leg hurts a lot - it's very painful.", "My leg hurts a lot, it's very painful."] },
        { wrong: "She missed two months of school after a long disease.", answers: ["She missed two months of school after a long illness."] },
        { wrong: "Look, your finger is bleed!", answers: ["Look, your finger is bleeding!"] },
        { wrong: "My grandpa suffers of backache.", answers: ["My grandpa suffers from backache."] },
        { wrong: "Put a bandage in it.", answers: ["Put a bandage on it."] }
      ]
    },

    { type: "part", n: "04", icon: "star", title: "Lesson 2 · Clinic shift", text: "Treat the patients — then give the advice out loud." },

    {
      type: "clinic", label: "game · clinic shift", sticker: "star",
      title: "Your shift at the clinic",
      instructions: "Six patients are waiting. Listen to each problem, pick the right thing from the <b>medicine cabinet</b>, then <b>say</b> your advice: <i>You should… / Take… / Put…</i>. First try = full points!",
      frame: "You should … / Put … / Take … / Go …",
      cabinet: [
        { id: "doctor", icon: "🩺", label: "see a doctor" },
        { id: "bandage", icon: "🩹", label: "a bandage" },
        { id: "cough", icon: "🧴", label: "cough medicine" },
        { id: "pills", icon: "💊", label: "pills for the pain" },
        { id: "bath", icon: "🚻", label: "the bathroom — quickly!" },
        { id: "bed", icon: "🛏️", label: "bed and hot tea" },
        { id: "sun", icon: "🕶️", label: "sunglasses" },
        { id: "snack", icon: "🍔", label: "a big burger" }
      ],
      patients: [
        { name: "Ashley", color: "#E8505B", problem: "I’ve got a sore throat and a temperature. I feel terrible.", cure: "doctor", say: "That sounds like the flu. You should see a doctor.", keys: ["see a doctor", "the doctor"] },
        { name: "Tyler", color: "#13A08A", problem: "I’ve cut my arm on a broken glass. It’s bleeding!", cure: "bandage", say: "Put a bandage on it.", keys: ["bandage"] },
        { name: "Mia", color: "#F2A33A", problem: "I’ve got a terrible cough. I can’t sleep at night.", cure: "cough", say: "Go to the drugstore and get some cough medicine.", keys: ["cough medicine", "medicine"] },
        { name: "Jordan", color: "#5B7CE8", problem: "I’ve got a headache. I might have it because of my exams.", cure: "pills", say: "Take some pills for the pain.", keys: ["pills", "tablets", "pill"] },
        { name: "Ethan", color: "#9B6BD6", problem: "I feel sick… I think it was something I ate.", cure: "bath", say: "Go to the bathroom quickly!", keys: ["bathroom"] },
        { name: "Grace", color: "#2FA4C7", problem: "I’ve got a cold. My nose is running and I can’t stop sneezing.", cure: "bed", say: "You should stay in bed and drink hot tea.", keys: ["stay in bed", "in bed", "hot tea"] }
      ]
    },

    { type: "part", n: "05", icon: "news", title: "Lesson 2 · NMT Task 3", text: "Short notices about health." },

    {
      type: "rule", label: "NMT · remember", sticker: "news",
      title: "Same words ≠ same meaning",
      html: `
        <ol class="qs">
          <li>Read sentences <b>A–H</b> first. Underline the key words.</li>
          <li>Read each notice <b>11–16</b>. Find the sentence that says the same thing <b>in other words</b>.</li>
          <li>Two sentences are <b>extra</b>. A shared word is not enough!</li>
        </ol>
        <div class="nmt3">
          <div><b>A</b>You can get your medicine here without waiting.</div>
          <div><b>B</b>You might have to wait a long time.</div>
          <div><b>C</b>You can’t swim here today.</div>
          <div><b>D</b>Students who feel sick should go to one place.</div>
          <div><b>E</b>You need to call before you come.</div>
          <div><b>F</b>This place is closed for a few days.</div>
          <div><b>G</b>Children can’t come in without an adult.</div>
          <div><b>H</b>You can get something for free.</div>
        </div>`
    },

    {
      type: "mcq", label: "NMT · Task 3", sticker: "news",
      title: "Match the notices",
      instructions: "Which sentence (A–H) matches each notice? Two letters are extra.",
      items: [
        { q: `<div class="notice"><b>11 · SCHOOL NURSE</b><br>Feeling sick in class? Come to Room 12. Please don’t go home without telling the nurse.</div>`, options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 3 },
        { q: `<div class="notice"><b>12 · CITY POOL</b><br>Closed today — the water is too cold. Open again tomorrow at 9 a.m.</div>`, options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 2 },
        { q: `<div class="notice"><b>13 · EMERGENCY ROOM</b><br>Busy night! Waiting time: up to 4 hours. Thank you for your patience.</div>`, options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 1 },
        { q: `<div class="notice"><b>14 · DR. KIM, FAMILY DOCTOR</b><br>Appointments only. Please call 555-0164 to book a time.</div>`, options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 4 },
        { q: `<div class="notice"><b>15 · PARKER DRUGSTORE</b><br>Express counter: pick up your pills in two minutes — no line!</div>`, options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 0 },
        { q: `<div class="notice"><b>16 · WEST SIDE CLINIC</b><br>Closed Monday to Wednesday for repairs. We open again on Thursday.</div>`, options: ["A", "B", "C", "D", "E", "F", "G", "H"], answer: 5 }
      ]
    },

    { type: "part", n: "06", icon: "speech", title: "Lesson 2 · Over to you", text: "Talk, drill, write." },

    {
      type: "wheel", label: "speaking · health", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🤕", short: "headache", q: "What do you usually do if you get a <b>headache</b>?" },
        { icon: "🤧", short: "colds", q: "How often do you get a <b>cold</b> or a <b>sore throat</b>? What helps you?" },
        { icon: "🦴", short: "injury", q: "Have you ever hurt your arm or leg? What happened? Did it <b>hurt</b> a lot?" },
        { icon: "💊", short: "medicine", q: "What <b>medicine</b> do you always keep at home?" },
        { icon: "🩹", short: "cut", q: "A friend cuts her finger and it’s <b>bleeding</b>. What should she do?" },
        { icon: "🌡️", short: "worse", q: "Which is worse: a <b>cough</b> or a <b>temperature</b>? Why?" },
        { icon: "🌧️", short: "might", q: "What <b>might</b> happen if you go out in the rain without a coat in winter?" },
        { icon: "🏥", short: "doctor", q: "Is it easy to <b>see a doctor</b> where you live? How do you make an appointment?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Health sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "problem", prompt: "I / have got / a sore throat", answers: ["I've got a sore throat.", "I have got a sore throat."] },
        { cue: "problem", prompt: "my arm / bleed (now)", answers: ["My arm is bleeding.", "My arm's bleeding."] },
        { cue: "advice", prompt: "put / a bandage / on it", answers: ["Put a bandage on it."] },
        { cue: "advice", prompt: "you / should / see / a doctor", answers: ["You should see a doctor."] },
        { cue: "ache", prompt: "I / have got / a headache", answers: ["I've got a headache.", "I have got a headache."] },
        { cue: "hurt", prompt: "my throat / hurt / when I speak", answers: ["My throat hurts when I speak."] },
        { cue: "pain", prompt: "I / have got / a pain / in my foot", answers: ["I've got a pain in my foot.", "I have got a pain in my foot."] },
        { cue: "feel", prompt: "I / feel / sick", answers: ["I feel sick."] },
        { cue: "might", prompt: "it / might / be / the flu", answers: ["It might be the flu."] },
        { cue: "suffer", prompt: "my dad / suffer / from backache", answers: ["My dad suffers from backache."] },
        { cue: "store", prompt: "get / some cough medicine / at the drugstore", answers: ["Get some cough medicine at the drugstore."] },
        { cue: "past", prompt: "I / couldn't / sleep / because of my cough", answers: ["I couldn't sleep because of my cough."] }
      ]
    },

    {
      type: "write", label: "writing · a sick day", sticker: "pencil",
      title: "A sick day",
      instructions: "Write about a day when you felt sick (real or invented) — <b>6–8 sentences</b>. What was the matter? What could / couldn’t you do? What did you take? Use <b>might</b> once.",
      words: ["a sore throat", "a temperature", "a cough", "a headache", "a stomachache", "feel sick", "hurt", "painful", "aching", "medicine", "pills", "a bandage", "see a doctor", "drugstore"],
      checks: [
        { label: "4+ health words from the list (they light up)", words: 4 },
        { label: "could / couldn’t or can / can’t", pattern: "\\b(could|couldn['’]?t|can|can['’]?t|cannot)\\b" },
        { label: "might / may", pattern: "\\b(might|may)\\b" },
        { label: "hurt / ache / pain", pattern: "\\b(hurt|hurts|ache|aches|aching|pain|painful)\\b" },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Last winter I woke up with a sore throat and a terrible headache. I had a temperature, so I couldn't go to school. My mom said, \"It might be the flu.\" We went to see a doctor, and she gave me some medicine. My throat hurt when I spoke, so I couldn't talk much. I stayed in bed and drank hot tea all day. After three days I felt much better."
    },

    { type: "part", n: "07", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },
    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
