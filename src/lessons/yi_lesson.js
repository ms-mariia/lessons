const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "if-egiu99-100-egu38-40-evu32",
  kicker: "if I do · if I did · if I were you · school",
  titleHTML: 'What <em>if</em>…?',
  title: "What if…?",
  subtitle: "If it rains, we’ll stay home. If I had a million dollars, I’d… And words for school life.",
  stickers: ["shuffle", "books"],
  confetti: ["shuffle", "books", "star", "sparkles", "bulb"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Checkpoint 2 — the traps." },

    {
      type: "mcq", label: "review · last time", sticker: "repeat",
      title: "Checkpoint 2: don’t fall in again",
      instructions: "Eight traps from your Checkpoint. Choose the right answer.",
      items: [
        { q: "I woke up with a terrible ___ throat.", options: ["sore", "sick", "pain"], answer: 0 },
        { q: "My mom said I should ___ a doctor.", options: ["see", "look", "visit to"], answer: 0 },
        { q: "We got ___ in a traffic jam for an hour.", options: ["stopped", "stuck", "held"], answer: 1 },
        { q: "The streets are crowded at rush ___.", options: ["time", "hour", "moment"], answer: 1 },
        { q: "When I was little, there ___ a park behind our house.", options: ["use to be", "used to be", "was used to be"], answer: 1 },
        { q: "This bridge ___ in 1932.", options: ["built", "was built", "is building"], answer: 1 },
        { q: "You ___ walk on the grass — there’s a sign.", options: ["mustn’t", "don’t have to", "needn’t"], answer: 0 },
        { q: "My grandpa is the ___ person in our family.", options: ["most old", "oldest", "older"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. What if…?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "Real or imaginary?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="People with umbrellas in a narrow street on a rainy day" src="${IMG("rain.jpg")}"><figcaption><b>A</b><small>Photo: David Kernan · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A polar bear jumping between pieces of drift ice" src="${IMG("polarbear.jpg")}"><figcaption><b>B</b><small>Photo: Andreas Weith · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: It might rain this weekend. <b>If it rains</b>, what <b>will</b> you <b>do</b>?</li>
          <li><b>If</b> you <b>forget</b> your umbrella, what <b>will</b> happen?</li>
          <li>B: Imagine you <b>lived</b> in the Arctic. What <b>would</b> your life <b>be</b> like?</li>
          <li><b>If</b> you <b>met</b> a polar bear, what <b>would</b> you <b>do</b>? 😅</li>
        </ol>
        <p class="note">💡 A = it can really happen → <b>if + present, will</b>. B = we only imagine it → <b>if + past, would</b>. That’s the whole lesson!</p>`
    },

    { type: "part", n: "02", icon: "umbrella", title: "If we go…", text: "Essential Grammar in Use · Unit 99" },

    {
      type: "rule", label: "grammar · if + present", sticker: "umbrella",
      title: "Real if: it can happen",
      html: `
        <div class="ff">
          <div><b class="t">if + present → will / can / imperative</b><i><b>If</b> we <b>go</b> by bus, it<b>’ll be</b> cheaper.</i><br><i><b>If</b> you<b>’re</b> hungry, <b>have</b> something to eat.</i><br><i><b>If</b> the phone <b>rings</b>, <b>can</b> you answer it?</i></div>
          <div><b class="t">no will after if ❗</b><i>If you <b>see</b> Ann tomorrow, tell her to call me.</i><br>not <s>If you will see</s><br><i>What shall we do if it <b>rains</b>?</i> (not <s>if it will rain</s>)</div>
          <div><b class="t">if at the start or in the middle</b><i><b>If</b> you don’t hurry, you’ll miss the bus.</i><br>= <i>You’ll miss the bus <b>if</b> you don’t hurry.</i><br>(comma only when <b>if</b> is first)</div>
          <div><b class="t">if or when?</b><b>if</b> = maybe: <i>If I go out, I’ll call you.</i><br><b>when</b> = for sure: <i>When I get home, I’ll have a shower.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · which is right?", sticker: "question",
      title: "Which is right?",
      instructions: "Choose the right form. Remember: <b>no will after if</b>.",
      items: [
        { q: "If I ___ late tonight, don’t wait for me.", options: ["’m", "’ll be", "would be"], answer: 0 },
        { q: "If you don’t study, you ___ the test.", options: ["fail", "’ll fail", "failed"], answer: 1 },
        { q: "Will you call me if I ___ you my number?", options: ["give", "’ll give", "gave"], answer: 0 },
        { q: "If there ___ a fire, the alarm will ring.", options: ["will be", "is", "was"], answer: 1 },
        { q: "I ___ surprised if Jake comes to the party. He hates parties!", options: ["’ll be", "’m", "was"], answer: 0 },
        { q: "What will you do if they ___ you?", options: ["invite", "will invite", "invited"], answer: 0 }
      ]
    },

    {
      type: "match", label: "grammar · if-sentences", sticker: "puzzle",
      title: "Make a sentence",
      instructions: "Drag each ending to its beginning — or tap an ending, then tap a gap.",
      pairs: [
        ["If you don’t hurry,", "you’ll miss the bus."],
        ["If you pass the exam,", "you’ll get a certificate."],
        ["If you’re hungry,", "there’s pizza in the fridge."],
        ["If you need money,", "I can lend you some."],
        ["If it’s sunny tomorrow,", "let’s go to the beach."],
        ["If you see Maya,", "tell her to call me."]
      ]
    },

    {
      type: "dragwords", label: "grammar · if or when?", sticker: "calendar",
      title: "If or when?",
      instructions: "Put in <b>if</b> or <b>when</b>. <b>if</b> = maybe, <b>when</b> = for sure.",
      extra: [],
      items: [
        "[[If]] I’m late this evening, start dinner without me.",
        "I’m going to the store now. [[When]] I come back, we can have lunch.",
        "[[If]] you don’t want to go out, we can watch a movie at home.",
        "Is it OK [[if]] I open the window?",
        "Ella is still in high school. [[When]] she finishes, she wants to go to college.",
        "Shall we have a picnic tomorrow [[if]] the weather is nice?"
      ]
    },

    { type: "part", n: "03", icon: "moneybag", title: "If I had…", text: "Essential Grammar in Use · Unit 100" },

    {
      type: "rule", label: "grammar · if + past → would", sticker: "moneybag",
      title: "Imaginary if: just a dream",
      html: `
        <div class="ff">
          <div><b class="t">if + past → would (’d)</b><i>Dan doesn’t have money. <b>If</b> he <b>had</b> the money, he<b>’d buy</b> a fast car.</i><br>had = <b>now</b>, not past! It’s imaginary.</div>
          <div><b class="t">wouldn’t · could</b><i>She <b>wouldn’t be</b> happy if she <b>lived</b> in a village.</i><br><i>If we <b>had</b> a car, we <b>could</b> travel more.</i></div>
          <div><b class="t">if I were you 💡</b><i>I <b>wouldn’t</b> go there <b>if I were you</b>.</i> (= advice)<br>if I / he / she / it <b>was</b> or <b>were</b> — both OK</div>
          <div><b class="t">no would after if ❗</b><i>If I <b>knew</b> the answer, I’d tell you.</i><br>not <s>If I would know</s></div>
        </div>
        <div class="vs">
          <div><b class="t">real 🌧 maybe</b><i>If I <b>have</b> time, I<b>’ll go</b> today.</i><br><i>I’ll buy it if it <b>isn’t</b> too expensive.</i></div>
          <div><b class="t">imaginary 💭 not true</b><i>If I <b>had</b> time, I<b>’d go</b> today. (but I don’t)</i><br><i>I’d buy it if it <b>wasn’t</b> so expensive. (but it is)</i></div>
        </div>`
    },

    {
      type: "dragwords", label: "grammar · imaginary if", sticker: "thinking",
      title: "Dreams",
      instructions: "Put the words in the gaps. <b>Two chips are extra.</b>",
      extra: ["will buy", "would knew"],
      items: [
        "I don’t know the answer. If I [[knew]] it, I’d tell you.",
        "If I had a million dollars, I [[would travel]] around the world.",
        "It’s raining. If we went out, we [[would get]] wet.",
        "I [[wouldn’t]] eat that if I were you. It looks old!",
        "If my house [[was]] closer to school, I could walk there.",
        "What would you do if you [[found]] a wallet in the street?"
      ]
    },

    {
      type: "mcq", label: "grammar · real or imaginary?", sticker: "question",
      title: "Real or imaginary?",
      instructions: "Read the situation and choose the right sentence.",
      items: [
        { q: "Maybe I’ll have time today.", options: ["If I have time, I’ll go to the gym.", "If I had time, I’d go to the gym."], answer: 0 },
        { q: "I’m very busy today. I don’t have time.", options: ["If I have time, I’ll go to the gym.", "If I had time, I’d go to the gym."], answer: 1 },
        { q: "The jacket is very expensive.", options: ["I’ll buy it if it isn’t so expensive.", "I’d buy it if it wasn’t so expensive."], answer: 1 },
        { q: "I don’t know the price. Maybe it’s cheap.", options: ["I’ll buy it if it isn’t too expensive.", "I’d buy it if it wasn’t too expensive."], answer: 0 },
        { q: "My friend can’t swim.", options: ["If she can swim, we’ll go to the pool.", "If she could swim, we’d go to the pool."], answer: 1 },
        { q: "Your friend wants to stay out all night. You don’t like the idea.", options: ["If I were you, I wouldn’t do it.", "If I am you, I won’t do it."], answer: 0 }
      ]
    },

    { type: "part", n: "04", icon: "shuffle", title: "Chain reaction", text: "One if knocks down the next." },

    {
      type: "chain", label: "domino game · real & imaginary if", sticker: "shuffle",
      title: "What if…? Chain reaction",
      instructions: "Every ending becomes the next <b>if</b>! Choose the right ending — <b>only your first choice counts</b> — and watch the domino fall. When a chain is finished, say it all aloud.",
      chains: [
        { title: "🌧 Chain 1 · a <b>real</b> Monday (it can happen)", kind: "real",
          say: "If I wake up late, I’ll miss the bus. If I miss the bus, I’ll be late for school. If I’m late for school, my teacher will be angry. If my teacher is angry, I’ll have to stay after school.",
          must: ["will miss the bus", "will be late"],
          links: [
            { if: "If I wake up late, …", options: ["I’ll miss the bus.", "I’d miss the bus.", "I miss the bus."], answer: 0 },
            { if: "If I miss the bus, …", options: ["I was late for school.", "I’ll be late for school.", "I’d be late for school."], answer: 1 },
            { if: "If I’m late for school, …", options: ["my teacher will be angry.", "my teacher would be angry.", "my teacher will angry."], answer: 0 },
            { if: "If my teacher is angry, …", options: ["I’d have to stay after school.", "I have to stayed after school.", "I’ll have to stay after school."], answer: 2 }
          ] },
        { title: "💭 Chain 2 · an <b>imaginary</b> million dollars (just a dream)", kind: "unreal",
          say: "If I won a million dollars, I would buy a big house. If I bought a big house, I would have a swimming pool. If I had a swimming pool, I would invite all my friends. If I invited all my friends, we would have a party every weekend.",
          must: ["would buy", "would have"],
          links: [
            { if: "If I won a million dollars, …", options: ["I’ll buy a big house.", "I would buy a big house.", "I bought a big house."], answer: 1 },
            { if: "If I bought a big house, …", options: ["I would have a swimming pool.", "I will have a swimming pool.", "I would had a swimming pool."], answer: 0 },
            { if: "If I had a swimming pool, …", options: ["I invited all my friends.", "I’ll invite all my friends.", "I would invite all my friends."], answer: 2 },
            { if: "If I invited all my friends, …", options: ["we would have a party every weekend.", "we will have a party every weekend.", "we would to have a party every weekend."], answer: 0 }
          ] }
      ]
    },

    {
      type: "wheel", label: "speaking · what if…?", sticker: "speech",
      title: "Spin and imagine",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🌧", short: "rain", q: "<b>If</b> it <b>rains</b> this weekend, what <b>will</b> you do?" },
        { icon: "📱", short: "phone", q: "What <b>will</b> you do <b>if</b> you <b>lose</b> your phone?" },
        { icon: "💰", short: "million", q: "What <b>would</b> you do <b>if</b> you <b>had</b> a million dollars?" },
        { icon: "🦸", short: "superpower", q: "<b>If</b> you <b>could</b> have one superpower, what <b>would</b> it be?" },
        { icon: "✈️", short: "travel", q: "<b>If</b> you <b>could</b> live in any country, where <b>would</b> you live? Why?" },
        { icon: "🐻‍❄️", short: "animal", q: "<b>If</b> you <b>were</b> an animal, what animal <b>would</b> you be?" },
        { icon: "🎂", short: "birthday", q: "<b>If</b> you <b>have</b> a party for your birthday, who <b>will</b> you invite?" },
        { icon: "🤔", short: "advice", q: "Your friend can’t sleep. Give advice: <b>If I were you, I’d…</b>" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 drill: if",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "real", prompt: "if / it / rain / we / stay home", answers: ["If it rains, we'll stay home.", "If it rains, we will stay home."] },
        { cue: "real", prompt: "if / you / not / hurry / you / miss the bus", answers: ["If you don't hurry, you'll miss the bus.", "If you don't hurry, you will miss the bus."] },
        { cue: "real ?", prompt: "what / you / do / if / you / lose your phone", answers: ["What will you do if you lose your phone?"] },
        { cue: "imperative", prompt: "if / you / be / hungry / eat something", answers: ["If you're hungry, eat something.", "If you are hungry, eat something."] },
        { cue: "imaginary", prompt: "if / I / have / money / I / buy a car", answers: ["If I had money, I'd buy a car.", "If I had money, I would buy a car."] },
        { cue: "imaginary", prompt: "if / I / know / the answer / I / tell you", answers: ["If I knew the answer, I'd tell you.", "If I knew the answer, I would tell you."] },
        { cue: "advice", prompt: "I / not / go there / if I were you", answers: ["I wouldn't go there if I were you.", "I would not go there if I were you."] },
        { cue: "imaginary ?", prompt: "what / you / do / if / you / win a million dollars", answers: ["What would you do if you won a million dollars?"] },
        { cue: "could", prompt: "if / we / have / a car / we / travel more", answers: ["If we had a car, we could travel more."] },
        { cue: "when (sure)", prompt: "when / I / get home / I / call you", answers: ["When I get home, I'll call you.", "When I get home, I will call you."] },
        { cue: "real", prompt: "I / be / surprised / if / he / come", answers: ["I'll be surprised if he comes.", "I will be surprised if he comes."] },
        { cue: "imaginary", prompt: "she / not / be / happy / if / she / live in a village", answers: ["She wouldn't be happy if she lived in a village.", "She would not be happy if she lived in a village."] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "05", icon: "bulb", title: "Lesson 2 · If I knew…", text: "English Grammar in Use · Units 38–40 (the core)" },

    {
      type: "rule", label: "grammar · if I do / if I did / if I knew", sticker: "bulb",
      title: "One more step",
      html: `
        <div class="ff">
          <div><b class="t">if I take / if I took</b><i>Shall we take the bus? — <b>If</b> we <b>take</b> the bus, it<b>’ll be</b> cheaper.</i> (maybe)<br><i>We’re taking the train. <b>If</b> we <b>took</b> the bus, it<b>’d be</b> cheaper.</i> (we won’t)</div>
          <div><b class="t">if + past = present meaning</b><i>I’d call Paul <b>if I knew</b> his number.</i> (I don’t know it)<br><i>What would you do <b>if you found</b> a wallet?</i><br><i>If I won the lottery, I <b>might</b> buy a house.</i></div>
          <div><b class="t">I wish I knew … 🌠</b><i>I <b>wish</b> I <b>knew</b> his number.</i> (but I don’t)<br><i>I <b>wish</b> I <b>could</b> fly.</i> · <i>I <b>wish</b> it <b>weren’t</b> so cold.</i></div>
          <div><b class="t">if I had known — just recognize it 👀</b><i>If I <b>had known</b> about the party, I <b>would have gone</b>.</i><br>= the past: I didn’t know, so I didn’t go.</div>
        </div>
        <p class="note">💡 Never <b>would</b> in the if-part: <i>If we <b>went</b> by bus…</i> not <s>If we would go</s>.</p>`
    },

    {
      type: "rephrase", label: "grammar · it isn’t true, but…", sticker: "thinking",
      title: "Imagine it",
      instructions: "Write a sentence with <b>if</b> + past and <b>would</b>.",
      items: [
        { prompt: "We don’t stay at a hotel because it costs too much. (If we stayed…)", key: "If we stayed at a hotel…", answers: ["If we stayed at a hotel, it would cost too much.", "If we stayed at a hotel, it'd cost too much."] },
        { prompt: "I don’t call Paul because I don’t know his number. (I’d call…)", key: "I’d call Paul if…", answers: ["I'd call Paul if I knew his number.", "I would call Paul if I knew his number."] },
        { prompt: "I don’t have time, so I don’t help you. (If I had…)", key: "If I had time…", answers: ["If I had time, I'd help you.", "If I had time, I would help you."] },
        { prompt: "She doesn’t speak French, so she doesn’t get the job. (If she spoke…)", key: "If she spoke French…", answers: ["If she spoke French, she'd get the job.", "If she spoke French, she would get the job."] },
        { prompt: "It’s cold, so we don’t go for a walk. (We’d go…)", key: "We’d go for a walk if…", answers: ["We'd go for a walk if it wasn't so cold.", "We'd go for a walk if it weren't so cold.", "We would go for a walk if it wasn't so cold.", "We would go for a walk if it weren't so cold."] },
        { prompt: "I don’t know the answer. (I wish…)", key: "I wish…", answers: ["I wish I knew the answer."] }
      ]
    },

    {
      type: "mcq", label: "grammar · would / were / had known", sticker: "question",
      title: "Choose the right form",
      instructions: "Choose the right answer.",
      items: [
        { q: "If somebody ___ me a car, I’d drive to the ocean.", options: ["gave", "would give", "gives"], answer: 0 },
        { q: "___ you be angry if your friend read your diary?", options: ["Will", "Would", "Did"], answer: 1 },
        { q: "If I ___ you, I’d say sorry.", options: ["am", "were", "would be"], answer: 1 },
        { q: "I wish I ___ play the piano.", options: ["can", "could", "would"], answer: 1 },
        { q: "If I had known you were sick, I ___ you.", options: ["would visit", "would have visited", "will visit"], answer: 1 },
        { q: "What would you do if you ___ a snake in your bed?", options: ["found", "would find", "find"], answer: 0 }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "pencil",
      title: "Fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "If it will rain tomorrow, we'll stay home.", answers: ["If it rains tomorrow, we'll stay home.", "If it rains tomorrow, we will stay home."] },
        { wrong: "If I would know his number, I'd call him.", answers: ["If I knew his number, I'd call him.", "If I knew his number, I would call him."] },
        { wrong: "I wish I can speak Chinese.", answers: ["I wish I could speak Chinese."] },
        { wrong: "If I am you, I wouldn't buy it.", answers: ["If I were you, I wouldn't buy it.", "If I was you, I wouldn't buy it."] },
        { wrong: "If we took a taxi, it will be faster.", answers: ["If we took a taxi, it would be faster.", "If we took a taxi, it'd be faster."] },
        { wrong: "What would you do if you would lose your phone?", answers: ["What would you do if you lost your phone?"] }
      ]
    },

    { type: "part", n: "06", icon: "books", title: "School life", text: "English Vocabulary in Use Pre-intermediate & Intermediate · Unit 32" },

    {
      type: "rule", label: "vocabulary · school", sticker: "books",
      title: "School: from preschool to college",
      html: `
        <div class="ff">
          <div><b class="t">the school system (US)</b>age 3–5 <b>preschool</b> · 5 <b>kindergarten</b> · 6–11 <b>elementary school</b> · 11–14 <b>middle school</b> · 14–18 <b>high school</b> → <b>college / university</b>, or <b>vocational training</b> (training for a job)<br><b>public</b> school = free · <b>private</b> school = parents pay</div>
          <div><b class="t">the school day</b>The day <b>is divided into</b> 6–7 <b>classes</b>. Students <b>study</b> about ten <b>subjects</b>: English, <b>math</b>, history, science…<br>a <b>lunch break</b> · the <b>schedule</b> (BrE timetable) · two <b>semesters</b> a year</div>
          <div><b class="t">exams</b><b>take</b> an exam / a test · <b>pass</b> ≠ <b>fail</b> an exam<br><b>leave</b> school · <b>go on</b> to college · <b>get</b> a job</div>
          <div><b class="t">school rules 📏</b><b>break</b> the rules → <b>get into trouble</b> → <b>be punished</b> / <b>stay after school</b><br><b>wear a uniform</b> · <b>dress</b> the way you want · a <b>strict</b> teacher · a <b>relaxed atmosphere</b></div>
        </div>`
    },

    {
      type: "match", label: "vocabulary · school collocations", sticker: "puzzle",
      title: "Word partners",
      instructions: "Drag each ending to its verb — or tap an ending, then tap a gap.",
      pairs: [
        ["go", "to school"],
        ["leave", "school at 18"],
        ["take", "an exam"],
        ["wear", "a uniform"],
        ["study", "ten subjects"],
        ["stay", "after school"],
        ["get", "into trouble"],
        ["break", "the rules"]
      ]
    },

    {
      type: "dragwords", label: "vocabulary · my school", sticker: "pencil",
      title: "Ava’s school",
      instructions: "Put the words in the gaps. <b>Two chips are extra.</b>",
      extra: ["timetables", "break up"],
      items: [
        "Ava goes to a [[public]] school, so her parents don’t pay for it.",
        "Her school day is [[divided]] into seven classes.",
        "Her favorite [[subject]] is math.",
        "At her school you don’t have to wear a uniform — you can [[dress]] the way you want.",
        "The teachers are not very [[strict]], and the atmosphere is relaxed.",
        "Last week Ava used her phone in class and got into [[trouble]]."
      ]
    },

    {
      type: "mcq", label: "vocabulary · which word?", sticker: "question",
      title: "Which word?",
      instructions: "Choose the right word.",
      items: [
        { q: "We ___ ten subjects this year.", options: ["study", "learn out", "make"], answer: 0 },
        { q: "The school day is divided ___ seven classes.", options: ["into", "out of", "on"], answer: 0 },
        { q: "There’s a short ___ between classes.", options: ["break", "rest", "stop"], answer: 0 },
        { q: "My little sister goes to ___. She’s seven.", options: ["elementary school", "high school", "college"], answer: 0 },
        { q: "I have to ___ an exam in history next week.", options: ["take", "make", "write out"], answer: 0 },
        { q: "After high school, many students go ___ to college.", options: ["on", "up", "off"], answer: 0 }
      ]
    },

    { type: "part", n: "07", icon: "news", title: "NMT Task 6", text: "Grammar in a text." },

    {
      type: "mcq", label: "NMT · Task 6", sticker: "news",
      title: "If I were the principal…",
      instructions: "Read Zoe’s blog post. Choose the correct option (A–D) for each gap. ⏱ 6 minutes.",
      items: [
        { q: "Our school is OK, but if I ___ the principal, I would change a few things.", options: ["am", "were", "would be", "will be"], answer: 1 },
        { q: "First, classes would start at 9:30. If students ___ more sleep, they would learn better.", options: ["get", "got", "will get", "would get"], answer: 1 },
        { q: "Second, students could ___ the way they want — no more boring uniforms!", options: ["wear", "dress", "put", "take"], answer: 1 },
        { q: "If you ___ the rules, you’d help clean the cafeteria instead of staying after school.", options: ["broke", "break", "would break", "breaks"], answer: 0 },
        { q: "And next week? If it ___ sunny on Friday, our class will have a lesson in the park.", options: ["will be", "would be", "is", "was"], answer: 2 },
        { q: "I really wish I ___ change the schedule. Maybe one day!", options: ["can", "could", "will", "would"], answer: 1 }
      ]
    },

    {
      type: "wheel", label: "speaking · school & if", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel and answer in 2–3 sentences. Then ask me!",
      items: [
        { icon: "🏫", short: "principal", q: "<b>If</b> you <b>were</b> the principal, what <b>would</b> you change at your school?" },
        { icon: "👕", short: "uniform", q: "Do you have to <b>wear a uniform</b>? <b>Would</b> you like to <b>dress</b> the way you want?" },
        { icon: "📏", short: "rules", q: "What happens at your school <b>if</b> you <b>break the rules</b>?" },
        { icon: "📚", short: "subjects", q: "How many <b>subjects</b> do you <b>study</b>? Which one <b>would</b> you drop <b>if</b> you <b>could</b>?" },
        { icon: "🧑‍🏫", short: "teachers", q: "Are your teachers <b>strict</b> or relaxed? Which is better? Why?" },
        { icon: "🎓", short: "after school", q: "What <b>will</b> you do <b>when</b> you <b>leave</b> school? College or a job?" },
        { icon: "🌠", short: "I wish", q: "Finish the sentence: <b>I wish my school had…</b>" },
        { icon: "📝", short: "exams", q: "What <b>will</b> you do <b>if</b> you <b>pass</b> the NMT with a great score?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 drill: if & school",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "imaginary", prompt: "if / we / take / the bus / it / be / cheaper", answers: ["If we took the bus, it would be cheaper.", "If we took the bus, it'd be cheaper."] },
        { cue: "imaginary", prompt: "I / call / Paul / if / I / know / his number", answers: ["I'd call Paul if I knew his number.", "I would call Paul if I knew his number."] },
        { cue: "wish", prompt: "I / wish / I / can / fly", answers: ["I wish I could fly."] },
        { cue: "wish", prompt: "I / wish / it / not / be / so cold", answers: ["I wish it wasn't so cold.", "I wish it weren't so cold."] },
        { cue: "advice", prompt: "if / I / be / you / I / say sorry", answers: ["If I were you, I'd say sorry.", "If I were you, I would say sorry.", "If I was you, I'd say sorry."] },
        { cue: "might", prompt: "if / I / win / the lottery / I / might / buy a house", answers: ["If I won the lottery, I might buy a house."] },
        { cue: "school", prompt: "students / wear / a uniform (must)", answers: ["Students must wear a uniform."] },
        { cue: "school", prompt: "he / get / into trouble (past)", answers: ["He got into trouble."] },
        { cue: "school", prompt: "she / pass / the exam (past)", answers: ["She passed the exam."] },
        { cue: "real", prompt: "if / you / break the rules / you / stay after school", answers: ["If you break the rules, you'll stay after school.", "If you break the rules, you will stay after school.", "If you break the rules, you'll have to stay after school.", "If you break the rules, you will have to stay after school."] },
        { cue: "real", prompt: "when / I / leave school / I / go on to college", answers: ["When I leave school, I'll go on to college.", "When I leave school, I will go on to college."] },
        { cue: "recognize", prompt: "if / I / had known / I / would have come (just copy)", answers: ["If I had known, I would have come."] }
      ]
    },

    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "My dream school." },

    {
      type: "write", label: "writing · if I were the principal", sticker: "pencil",
      title: "If I were the principal",
      instructions: "Write <b>7 sentences</b> about your dream school. Use <b>if I were…</b>, <b>would</b> at least 3 times, one <b>real</b> if-sentence (<b>if</b> + present, <b>will</b>), <b>I wish…</b>, and 3 school words or phrases.",
      words: ["subject", "uniform", "strict", "rules", "schedule", "lunch break", "get into trouble", "relaxed atmosphere", "take an exam", "dress"],
      checks: [
        { label: "if I were / if I was", pattern: "\\bif (I|you|he|she|we|they) (were|was)\\b" },
        { label: "would / ’d — 3 times", pattern: "\\bwould\\b|['’]d\\b", min: 3 },
        { label: "a real if: if + present … will", pattern: "\\bif [^.?!]*\\b(will|['’]ll)\\b|\\b(will|['’]ll)\\b[^.?!]*\\bif\\b" },
        { label: "I wish …", pattern: "\\bwish\\b" },
        { label: "3 school words from the list (they light up)", words: 3 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "If I were the principal of my school, I would change a lot of things. Classes would start at nine, and every subject would have a lot of projects. Students wouldn't have to wear a uniform, so they could dress the way they want. The teachers wouldn't be too strict, and the atmosphere would be relaxed. If students broke the rules, they would help in the school garden. I wish our lunch break was longer! If I pass the NMT, I'll go on to college and study to become a teacher."
    },

    { type: "part", n: "09", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
