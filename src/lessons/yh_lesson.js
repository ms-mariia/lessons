const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "when-i-was-little-egiu36-evu14",
  kicker: "used to · growing up · NMT Task 5",
  titleHTML: 'When I was <em>little</em>',
  title: "When I was little",
  subtitle: "Things you used to do — and the words for every stage of life, from a baby to elderly.",
  stickers: ["balloon", "frame"],
  confetti: ["balloon", "cupcake", "gift", "star", "sparkles"],

  sections: [

    /* =================== LESSON 1 =================== */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Warm-up review: the traps from the final test." },

    {
      type: "mcq", label: "review · final test traps", sticker: "repeat",
      title: "Don’t fall in again!",
      instructions: "Eight quick ones from the final test. Choose the right answer.",
      items: [
        { q: "This bridge ___ in 1932.", options: ["built", "was built", "is building"], answer: 1 },
        { q: "Where ___ you born?", options: ["are", "did", "were"], answer: 2 },
        { q: "Rice ___ in China and India.", options: ["is grown", "grows by", "is grow"], answer: 0 },
        { q: "It’s Saturday! I ___ get up early today.", options: ["mustn’t", "don’t have to", "haven’t to"], answer: 1 },
        { q: "You ___ touch that — it’s very hot!", options: ["mustn’t", "don’t have to", "don’t need"], answer: 0 },
        { q: "Last year I ___ wear glasses at school.", options: ["must", "had to", "have to"], answer: 1 },
        { q: "Take an umbrella. It ___ rain later.", options: ["might", "can", "must to"], answer: 0 },
        { q: "When I was five, I ___ swim.", options: ["can", "could", "might"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "balloon", title: "Lesson 1 · I used to…", text: "Essential Grammar in Use · Unit 36" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "balloon",
      title: "When you were little…",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A green birthday balloon and a gift bag" src="${IMG("balloon.jpg")}"><figcaption><b>A</b><small>Photo: Friedrich Haag · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Homemade cookies on a black plate" src="${IMG("cookies.jpg")}"><figcaption><b>B</b><small>Photo: Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What did you do on your birthday when you were little? Did you have a party every year?</li>
          <li>Did you get balloons? What was your best present ever?</li>
          <li>B: Who made cookies or cakes in your family? Did you help?</li>
          <li>What did you like to eat when you were six? Do you still like it?</li>
        </ol>
        <p class="note">Listen to your teacher: <i>“When I was little, I <b>used to</b> have a party every year…”</i> What does <b>used to</b> mean?</p>`
    },

    {
      type: "rule", label: "grammar · used to", sticker: "frame",
      title: "Then — but not now",
      html: `
        <div class="vs">
          <div><b class="t">then (past)</b>Dave <b>used to work</b> in a factory.</div>
          <div><b class="t">now</b>He <b>works</b> in a supermarket.</div>
        </div>
        <p class="note"><b>used to + verb</b> = it was true before, but it isn’t true now.</p>
        <div class="ff">
          <div><b class="t">+ all persons</b>I / you / he / she / we / they <b>used to</b> + verb<br><i>When I was a child, I <b>used to like</b> candy.<br>My mom <b>used to have</b> very long hair.<br>We <b>used to live</b> near the park, so we <b>used to see</b> them a lot.</i></div>
          <div><b class="t">− negative</b><b>didn’t use to</b> + verb<br><i>I <b>didn’t use to like</b> tomatoes. Now I love them!</i></div>
          <div><b class="t">? question</b><b>Did</b> you <b>use to</b> + verb?<br><i>Where <b>did</b> you <b>use to live</b> before you came here?</i></div>
          <div><b class="t">⚠️ only for the past</b>Now → present simple:<br><i>We usually <b>get up</b> early.</i><br><s>We use to get up early</s> ✗<br><i>I <b>used to play</b> tennis. These days I <b>play</b> volleyball.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · then or now?", sticker: "thinking",
      title: "Used to or the present?",
      instructions: "Is it the past (and not now) — or now? Choose the right form.",
      items: [
        { q: "I ___ tennis. I stopped playing three years ago.", options: ["used to play", "play", "use to play"], answer: 0 },
        { q: "“Do you do any sport?” “Yes, I ___ basketball every Friday.”", options: ["used to play", "play", "use to play"], answer: 1 },
        { q: "“Do you have a bike?” “No, I ___ one, but I sold it.”", options: ["used to have", "have", "use to have"], answer: 0 },
        { q: "Nathan ___ a waiter. Now he’s the manager of a hotel.", options: ["is", "used to be", "uses to be"], answer: 1 },
        { q: "Lily loves music. She ___ to the radio every evening.", options: ["used to listen", "listens", "use to listen"], answer: 1 },
        { q: "We ___ near the airport, but we moved downtown last year.", options: ["used to live", "live", "lived to"], answer: 0 },
        { q: "When I was a child, I never ___ fish, but I eat it now.", options: ["used to eat", "eat", "use eat"], answer: 0 },
        { q: "What games ___ when you were little?", options: ["did you used to play", "did you use to play", "you used to play"], answer: 1 }
      ]
    },

    {
      type: "dragwords", label: "grammar · forms", sticker: "pencil",
      title: "Used, use or did?",
      instructions: "Put the right word in each gap. You can use a word more than once. <b>One word is extra.</b>",
      extra: ["uses"],
      items: [
        "My grandpa [[used]] to drive a school bus.",
        "I didn’t [[use]] to like math, but now it’s OK.",
        "[[Did]] you use to have a pet?",
        "Where did your mom [[use]] to work?",
        "We [[used]] to go to the beach every summer.",
        "They didn’t [[use]] to have a car.",
        "[[Did]] your brother use to cry a lot?",
        "There [[used]] to be a movie theater on our street."
      ]
    },

    {
      type: "rephrase", label: "build the sentence", sticker: "frame",
      title: "A few years ago…",
      instructions: "It was true before, but not now. Write a sentence with <b>used to</b>.",
      items: [
        { prompt: "Mia had long hair. (Now it’s short.)", answers: ["Mia used to have long hair.", "She used to have long hair."] },
        { prompt: "Jack played soccer. (Now he doesn’t.)", answers: ["Jack used to play soccer.", "He used to play soccer."] },
        { prompt: "My aunt was a taxi driver. (Now she’s a nurse.)", answers: ["My aunt used to be a taxi driver.", "She used to be a taxi driver."] },
        { prompt: "They lived in the country. (Now they live in the city.)", answers: ["They used to live in the country."] },
        { prompt: "Grandpa wore glasses. (Now he doesn’t.)", answers: ["Grandpa used to wear glasses.", "He used to wear glasses."] },
        { prompt: "This building was a hotel. (Now it’s a school.)", answers: ["This building used to be a hotel.", "It used to be a hotel."] }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I use to play the piano when I was a child.", answers: ["I used to play the piano when I was a child."] },
        { wrong: "We use to get up at seven every day.", answers: ["We usually get up at seven every day.", "We get up at seven every day."] },
        { wrong: "Did you used to live here?", answers: ["Did you use to live here?"] },
        { wrong: "She didn’t used to like cats.", answers: ["She didn't use to like cats.", "She did not use to like cats."] },
        { wrong: "My dad used to working in a bank.", answers: ["My dad used to work in a bank."] },
        { wrong: "Where you used to go to school?", answers: ["Where did you use to go to school?"] }
      ]
    },

    { type: "part", n: "02", icon: "puzzle", title: "Lesson 1 · Mini-game", text: "Find the pairs — then say it." },

    {
      type: "memory", label: "mini-game · memory pairs", sticker: "puzzle",
      title: "Ages and stages",
      instructions: "Flip two cards. Find the <b>stage</b> and its <b>age</b> — eight pairs. Then a speaking round opens: say <b>then → now</b> with <b>used to</b>.",
      sayTitle: "🎤 Then → now",
      sayTip: "Say the full sentence: <i>He used to …, but now he’s …</i>",
      pairs: [
        { a: "a baby", b: "up to 12 months" },
        { a: "a toddler", b: "1–3 years old, learning to walk" },
        { a: "a child", b: "3–12 years old: your childhood" },
        { a: "a teenager", b: "13–19: in your teens" },
        { a: "an adult", b: "18+" },
        { a: "middle-aged", b: "40+, in the middle of life" },
        { a: "retired", b: "stopped work at 60 or 65" },
        { a: "elderly", b: "80+: old age" }
      ],
      say: [
        { icon: "👴", who: "Grandpa Joe", then: "a bus driver", now: "retired", model: "He used to be a bus driver, but now he’s retired.", keys: ["used to be a bus driver", "used to drive a bus"] },
        { icon: "👩", who: "Mom", then: "played the guitar", now: "no time", model: "She used to play the guitar, but now she doesn’t have time.", keys: ["used to play the guitar", "used to play guitar"] },
        { icon: "🧒", who: "my brother", then: "a toddler, cried a lot", now: "a teenager", model: "He used to cry a lot, but now he’s a teenager.", keys: ["used to cry"] },
        { icon: "👧", who: "me", then: "long hair", now: "short hair", model: "I used to have long hair, but now it’s short.", keys: ["used to have long hair"] }
      ]
    },

    { type: "part", n: "03", icon: "speech", title: "Lesson 1 · Talk & drill", text: "Your childhood — with used to." },

    {
      type: "wheel", label: "speaking · when you were little", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences with <b>used to</b> — then ask me the same question.",
      items: [
        { icon: "🧸", short: "toys", q: "What toys <b>did</b> you <b>use to</b> play with?" },
        { icon: "📺", short: "cartoons", q: "What cartoons <b>did</b> you <b>use to</b> watch? Do you still watch them?" },
        { icon: "🍦", short: "food", q: "What food <b>did</b> you <b>use to</b> love — or hate?" },
        { icon: "🏡", short: "home", q: "Where <b>did</b> you <b>use to</b> live? What was it like?" },
        { icon: "😴", short: "bedtime", q: "What time <b>did</b> you <b>use to</b> go to bed when you were eight?" },
        { icon: "🎂", short: "birthdays", q: "What <b>did</b> you <b>use to</b> do on your birthday?" },
        { icon: "🏫", short: "school", q: "Who <b>used to</b> be your best friend in first grade?" },
        { icon: "🙅", short: "didn’t", q: "Name something you <b>didn’t use to</b> like — but you like it now." }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / used to / play / tennis", answers: ["I used to play tennis."] },
        { cue: "+", prompt: "she / used to / have / long hair", answers: ["She used to have long hair."] },
        { cue: "+", prompt: "we / used to / live / in the country", answers: ["We used to live in the country."] },
        { cue: "−", prompt: "I / not / used to / like / tomatoes", answers: ["I didn't use to like tomatoes.", "I did not use to like tomatoes."] },
        { cue: "?", prompt: "you / used to / have / a pet", answers: ["Did you use to have a pet?"] },
        { cue: "?", prompt: "where / you / used to / live", answers: ["Where did you use to live?"] },
        { cue: "+", prompt: "my dad / used to / be / a waiter", answers: ["My dad used to be a waiter."] },
        { cue: "+", prompt: "there / used to / be / a park here", answers: ["There used to be a park here."] },
        { cue: "now", prompt: "I / usually / get up / at seven", answers: ["I usually get up at seven."] },
        { cue: "−", prompt: "he / not / used to / wear / glasses", answers: ["He didn't use to wear glasses.", "He did not use to wear glasses."] },
        { cue: "?", prompt: "what / you / used to / watch", answers: ["What did you use to watch?"] },
        { cue: "+", prompt: "they / used to / go / to the beach", answers: ["They used to go to the beach."] }
      ]
    },

    /* =================== LESSON 2 =================== */
    { type: "part", n: "04", icon: "frame", title: "Lesson 2 · Growing up", text: "English Vocabulary in Use · Unit 14" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "stadium",
      title: "There used to be…",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An old scoreboard above an empty stadium" src="${IMG("scoreboard.jpg")}"><figcaption><b>C</b><small>Photo: DXR · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>This stadium is old and empty now. What do you think it <b>used to</b> be like?</li>
          <li>What <b>used to</b> be in your town that isn’t there now? <i>There used to be…</i></li>
          <li>How old are the people in your family? Who is the youngest? Who is the oldest?</li>
        </ol>`
    },

    {
      type: "rule", label: "vocabulary · ages and stages", sticker: "frame",
      title: "From a baby to elderly",
      html: `
        <div class="ff">
          <div><b class="t">A · stages</b><b>birth</b> → <b>a baby</b> (0–12 months) → <b>a toddler</b> (1–3) → <b>a child</b> (3–12: your <b>childhood</b>) → <b>a teenager</b> (13–19: <b>in your teens</b>) → <b>an adult</b> (18+) → <b>middle-aged</b> (40+) → <b>retired</b> (60–65: <b>retirement</b>) → <b>old age</b>: people are <b>elderly</b></div>
          <div><b class="t">B · about how old?</b>I’m in my <b>early</b> twenties (21–23).<br>My parents are in their <b>mid</b>-forties (44–46).<br>Grandma is in her <b>late</b> seventies (77–79).<br>Grandpa is <b>nearly / almost</b> eighty.<br>Our coach is <b>approximately / roughly</b> thirty.</div>
          <div><b class="t">⚠️ common mistakes</b>He’s 30. / He’s 30 years old.<br><s>He has 30.</s> ✗ <s>He’s 30 years.</s> ✗<br>a <b>30-year-old</b> man <s>a 30-years-old man</s> ✗</div>
          <div><b class="t">C · past and present</b><b>be brought up</b> (on a farm) · <b>grow up</b> (in the city) · <b>strict</b> parents · <b>let</b> me / <b>allow</b> me to · <b>be allowed to</b> · <b>at first</b> · <b>in the end</b> · <b>manage to</b> · <b>stay out late</b> · <b>dead</b> ≠ <b>alive</b></div>
        </div>
        <p class="note"><b>let</b> = <b>allow</b>, but <b>let</b> is more informal: <i>My dad <b>let</b> me drive.</i> = <i>I <b>was allowed to</b> drive.</i><br>You’re not allowed to use phones here. <s>It’s not allowed to use phones here.</s> ✗</p>`
    },

    {
      type: "mcq", label: "vocabulary · how old?", sticker: "thinking",
      title: "Which stage?",
      instructions: "Choose the best word.",
      items: [
        { q: "Ella is only eight months old — she’s still ___.", options: ["a toddler", "a baby", "a child"], answer: 1 },
        { q: "Ryan was 22 last month, so he’s in his ___.", options: ["early twenties", "late twenties", "teens"], answer: 0 },
        { q: "Our neighbor is 35, so she’s in her ___.", options: ["early thirties", "mid-thirties", "late thirties"], answer: 1 },
        { q: "Ben is just over a year old and he’s starting to walk — he’s ___ now.", options: ["a toddler", "a teenager", "a baby"], answer: 0 },
        { q: "My parents are 52 and 48, so they’re both ___.", options: ["elderly", "middle-aged", "retired"], answer: 1 },
        { q: "Mr. Brown was a teacher for 40 years, but he’s ___ now.", options: ["retired", "a retirement", "elderly"], answer: 0 },
        { q: "My cousins are 14 and 16, so they’re both in their ___.", options: ["teenagers", "teens", "childhood"], answer: 1 },
        { q: "He’s ___.", options: ["30 years", "has 30", "30 years old"], answer: 2 }
      ]
    },

    {
      type: "match", label: "vocabulary · past and present", sticker: "frame",
      title: "What does it mean?",
      instructions: "Drag each word to its meaning — or tap a word, then tap a gap.",
      pairs: [
        ["looked after until you are an adult", "brought up"],
        ["very hard about rules", "strict"],
        ["give permission", "allow"],
        ["finally, after a lot of time", "in the end"],
        ["at the beginning", "at first"],
        ["was able to do it, but it was difficult", "managed to"],
        ["not go home until late", "stay out late"],
        ["living; the opposite of dead", "alive"]
      ]
    },

    {
      type: "rule", label: "reading · a family story", sticker: "openbook",
      title: "Grandma Ruth",
      html: `
        <div class="story">
          <p>My grandma Ruth is in her late seventies now, but she still remembers her childhood very well. She was <b>brought up</b> on a small farm in Iowa. Her parents were very <b>strict</b>. As a teenager, she <b>wasn’t allowed to</b> go to dances in town, and she <b>used to</b> get up at five to help with the cows.</p>
          <p>When she was nineteen, she decided to move to Chicago. <b>At first</b> it was hard — she didn’t know anybody and she didn’t have much money. But she <b>managed to</b> find a job in a bakery, and <b>in the end</b> she opened her own bakery! She met my grandpa there. He <b>used to</b> buy a cookie every morning. 🍪</p>
          <p>My mom had a very different <b>childhood</b>. She <b>grew up</b> in the city, and when she was in her <b>teens</b>, her parents <b>let</b> her <b>stay out late</b> on weekends. My mom is the same with me — but only until ten!</p>
        </div>`
    },

    {
      type: "mcq", label: "reading · true or false", sticker: "openbook",
      title: "True or false?",
      instructions: "Read the story again. Choose <b>True</b> or <b>False</b>.",
      items: [
        { q: "Ruth was brought up in a big city.", options: ["True", "False"], answer: 1 },
        { q: "Her parents let her do what she wanted.", options: ["True", "False"], answer: 1 },
        { q: "She used to help with the cows early in the morning.", options: ["True", "False"], answer: 0 },
        { q: "Life in Chicago was easy at first.", options: ["True", "False"], answer: 1 },
        { q: "She managed to open her own bakery.", options: ["True", "False"], answer: 0 },
        { q: "Ruth’s daughter grew up in the city.", options: ["True", "False"], answer: 0 }
      ]
    },

    {
      type: "rephrase", label: "vocabulary · say it differently", sticker: "pencil",
      title: "Say it in other words",
      instructions: "Rewrite the sentence with the word in brackets. Keep the meaning.",
      items: [
        { prompt: "It was hard, but finally I did it. (in the end)", answers: ["It was hard, but in the end I did it."] },
        { prompt: "My parents let me stay up and watch TV. (allowed)", answers: ["I was allowed to stay up and watch TV."] },
        { prompt: "My aunt looked after me in Texas. (brought up)", answers: ["I was brought up in Texas.", "I was brought up in Texas by my aunt.", "My aunt brought me up in Texas."] },
        { prompt: "They’re almost thirty now. (nearly)", answers: ["They're nearly thirty now.", "They are nearly thirty now."] },
        { prompt: "I didn’t go home until late. (stayed out)", answers: ["I stayed out late."] },
        { prompt: "My grandparents don’t work anymore. (retired)", answers: ["My grandparents are retired.", "My grandparents are retired now."] }
      ]
    },

    {
      type: "mcq", label: "grammar · let or allow", sticker: "thinking",
      title: "Let or allow?",
      instructions: "Choose the right form.",
      items: [
        { q: "My parents ___ me go to the concert.", options: ["let", "allowed", "let to"], answer: 0 },
        { q: "My parents ___ me to go to the concert.", options: ["let", "allowed", "were allowed"], answer: 1 },
        { q: "I ___ to go to the concert.", options: ["let", "was allowed", "allowed"], answer: 1 },
        { q: "You ___ to use your phone in class.", options: ["aren’t allowed", "don’t let", "aren’t let"], answer: 0 },
        { q: "Did your parents ___ you have a pet?", options: ["allow", "let", "allowed"], answer: 1 },
        { q: "My mom ___ me stay out late on school nights.", options: ["doesn’t let", "isn’t allowed", "doesn’t allow"], answer: 0 }
      ]
    },

    { type: "part", n: "05", icon: "newspaper", title: "Lesson 2 · NMT Task 5", text: "Words in a text — growing up." },

    {
      type: "rule", label: "NMT · remember", sticker: "news",
      title: "Task 5: words in a text",
      html: `
        <ol class="qs">
          <li>Read the whole text first — what is it about?</li>
          <li>For each gap, look at the words <b>before and after</b> it: a preposition, <b>to</b>, an adjective?</li>
          <li>Check all four options. Only <b>one</b> fits the grammar <b>and</b> the meaning.</li>
        </ol>`
    },

    {
      type: "mcq", label: "NMT Task 5", sticker: "stopwatch",
      title: "Growing up by the ocean",
      instructions: "Read the text and choose the right word (A–D) for each gap. ⏱ About 5 minutes.",
      items: [
        { q: "I was brought ___ in a small town by the ocean.", options: ["out", "on", "up", "in"], answer: 2 },
        { q: "My parents weren’t very ___ — I could do almost anything I wanted.", options: ["strict", "retired", "elderly", "alive"], answer: 0 },
        { q: "In my ___, my friends and I used to go surfing every weekend.", options: ["childhood", "teens", "adult", "birth"], answer: 1 },
        { q: "My parents ___ me stay out late in the summer.", options: ["allowed", "let", "managed", "were allowed"], answer: 1 },
        { q: "At ___ I was scared of big waves, but I got used to them.", options: ["end", "start", "first", "last"], answer: 2 },
        { q: "After a lot of practice, I ___ to win a local competition!", options: ["managed", "let", "allowed", "grew"], answer: 0 }
      ]
    },

    { type: "part", n: "06", icon: "speech", title: "Lesson 2 · Talk, drill & write", text: "Your family and your childhood." },

    {
      type: "wheel", label: "speaking · growing up", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "👵", short: "family", q: "How old are the people in your family? Use <b>in his early / mid / late …</b>" },
        { icon: "🏙️", short: "grow up", q: "Where did you <b>grow up</b>? Where were your parents <b>brought up</b>?" },
        { icon: "📏", short: "strict", q: "Are your parents <b>strict</b>? What do they <b>let</b> you do?" },
        { icon: "🌙", short: "late", q: "Are you <b>allowed to stay out late</b>? Until what time?" },
        { icon: "🧓", short: "retired", q: "Do you know anybody who is <b>retired</b>? What do they do all day?" },
        { icon: "🏆", short: "managed", q: "Tell me about something hard that you <b>managed to</b> do. How did it feel <b>in the end</b>?" },
        { icon: "🧸", short: "toddler", q: "What were you like as a <b>toddler</b>? What did you <b>use to</b> do?" },
        { icon: "🎓", short: "adult", q: "What is the best age: a child, a teenager or an adult? Why?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Ten sentences, twice each",
      instructions: "Write the sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "age", prompt: "he / 30", answers: ["He's 30.", "He is 30.", "He's 30 years old.", "He is 30 years old."] },
        { cue: "age", prompt: "a / 30 / year / old / man", answers: ["a 30-year-old man", "A 30-year-old man."] },
        { cue: "stage", prompt: "she / 2 years old / toddler", answers: ["She's a toddler.", "She is a toddler."] },
        { cue: "stage", prompt: "they / 15 / in their …", answers: ["They're in their teens.", "They are in their teens."] },
        { cue: "past", prompt: "I / bring up / on a farm", answers: ["I was brought up on a farm."] },
        { cue: "past", prompt: "she / grow up / in the city", answers: ["She grew up in the city."] },
        { cue: "let", prompt: "my dad / let / me / drive", answers: ["My dad let me drive.", "My dad lets me drive."] },
        { cue: "passive", prompt: "I / allow / to stay out late", answers: ["I was allowed to stay out late.", "I'm allowed to stay out late.", "I am allowed to stay out late."] },
        { cue: "past", prompt: "in the end / I / manage / to pass", answers: ["In the end I managed to pass.", "In the end, I managed to pass."] },
        { cue: "used to", prompt: "my grandma / used to / work / in a bakery", answers: ["My grandma used to work in a bakery."] }
      ]
    },

    {
      type: "write", label: "writing · my childhood", sticker: "pencil",
      title: "When I was little",
      instructions: "Write <b>6–8 sentences</b> about your childhood or a person in your family. Use <b>used to</b> three times and words from the unit.",
      words: ["used to", "didn't use to", "brought up", "grew up", "childhood", "in my teens", "toddler", "strict", "let me", "allowed to", "at first", "in the end", "managed to", "stay out late", "retired", "elderly", "middle-aged"],
      checks: [
        { label: "used to — 3 times", pattern: "\\bused to\\b", min: 3 },
        { label: "a negative or a question: didn’t use to / did … use to", pattern: "\\b(didn['’]t|did not|did \\w+) use to\\b" },
        { label: "let or allowed", pattern: "\\b(let|lets|allowed)\\b" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "I grew up in a small town near Kyiv. When I was a toddler, I used to cry a lot at night. My parents weren’t very strict, but they didn’t let me watch TV after nine. I used to have a big black dog called Bim. In my childhood I didn’t use to like soup, but now I love it. At first I was scared of school, but in the end I managed to make a lot of friends. My grandma used to bake cookies for me every Sunday."
    },

    { type: "part", n: "07", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
