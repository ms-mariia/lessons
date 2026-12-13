const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "breaking-news-egu42-46-evu74",
  kicker: "is done · was done · has been done · have something done · word partners",
  titleHTML: 'Breaking <em>news</em>',
  title: "Breaking news",
  subtitle: "When the action matters more than who did it — the passive. Plus have your hair cut, and words that always go together.",
  stickers: ["tv", "news"],
  confetti: ["tv", "news", "star", "sparkles", "medal"],

  sections: [

    /* ======================= LESSON 1 ======================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Checkpoint 2 — the traps." },

    {
      type: "mcq", label: "review · last time", sticker: "repeat",
      title: "Checkpoint 2: don’t fall in again",
      instructions: "Eight traps from the checkpoint. Choose the right answer.",
      items: [
        { q: "I ___ here since 2015.", options: ["live", "’ve lived", "lived"], answer: 1 },
        { q: "She ___ him for years.", options: ["has been knowing", "has known", "knows"], answer: 1 },
        { q: "We ___ for an hour when the bus finally came.", options: ["were waiting", "had been waiting", "have been waiting"], answer: 1 },
        { q: "When I was ten, I ___ soccer every Saturday.", options: ["used to play", "was used to play", "am used to playing"], answer: 0 },
        { q: "I’ll call you when I ___ .", options: ["will arrive", "arrive", "’ll have arrived"], answer: 1 },
        { q: "By next June, I ___ school.", options: ["will finish", "will have finished", "finish"], answer: 1 },
        { q: "It was very ___ of him not to say thank you.", options: ["unpolite", "impolite", "dispolite"], answer: 1 },
        { q: "My parents never let me ___ out late.", options: ["to stay", "stay", "staying"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. Who did it? Does it matter?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "Made, found, discovered",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An old film camera" src="${IMG("camera.jpg")}"><figcaption><b>A · an old film camera</b><small>Photo: Friedrich Haag · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Huge rock terraces under the sea near Yonaguni, Japan" src="${IMG("yonaguni.jpg")}"><figcaption><b>B · rock terraces near Yonaguni Island, Japan</b><small>Photo: Melkov · CC0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: When do you think this camera <b>was made</b>? Where <b>are</b> cameras like this <b>sold</b> today? <b>Have</b> you ever <b>been asked</b> to take a photo of strangers?</li>
          <li>B: These “steps” <b>were found</b> by a diver in 1986. Were they <b>made</b> by people or by nature? What do you think?</li>
          <li>Who did it — or what happened? Which is more interesting in a news story?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "news", title: "It was built in 1981", text: "English Grammar in Use · Unit 42" },

    {
      type: "rule", label: "grammar · passive 1", sticker: "news",
      title: "be + past participle",
      html: `
        <div class="vs">
          <div><b class="t">active · what the subject does</b>Somebody <b>built</b> this house in 1981.<br>The company <b>employs</b> 200 people.</div>
          <div><b class="t">passive · what happens to the subject</b>This house <b>was built</b> in 1981.<br>200 people <b>are employed</b> by the company.</div>
        </div>
        <div class="ff">
          <div><b class="t">why the passive?</b>We don’t know who, or it isn’t important:<br><i>A lot of money <b>was stolen</b>. Is this room <b>cleaned</b> every day?</i></div>
          <div><b class="t">who did it? → by</b><i>This house was built <b>by my grandfather</b>.</i> Use <b>by</b> only when the “who” is new or important.</div>
          <div><b class="t">present simple</b>am / is / are + V3<br><i>How <b>is</b> this word <b>pronounced</b>? I’m not <b>invited</b> to parties very often.</i></div>
          <div><b class="t">past simple</b>was / were + V3<br><i>We <b>were woken up</b> by a loud noise. “Did you go?” “No, I <b>wasn’t invited</b>.”</i></div>
        </div>
        <p class="note">⚠️ Some verbs can’t be passive: my camera <b>disappeared</b> (not <s>was disappeared</s>), the boat <b>sank</b>, Robert’s parents <b>died</b>.</p>`
    },

    {
      type: "gapfill", label: "grammar · present or past passive", sticker: "pencil",
      title: "Put the verb in",
      instructions: "Write the verb in the passive — present or past.",
      items: [
        { text: "Paper [[is made|is made // make]] from wood.", why: "a general fact → present passive" },
        { text: "The Eiffel Tower [[was built|was built // build]] for the 1889 World’s Fair.", why: "in 1889 → past passive" },
        { text: "In the US, elections for president [[are held|are held // hold]] every four years.", why: "every four years → present" },
        { text: "Fortunately, nobody [[was injured|was injured // injure]] in the accident last night.", why: "last night → past" },
        { text: "How [[is your name spelled|is your name spelt // your name / spell]]? With one “l” or two?", why: "question: is + subject + V3" },
        { text: "The house can’t be seen from the road. It [[is surrounded|is surrounded // surround]] by trees.", why: "a situation now → present" },
        { text: "I never got your letter. It [[was sent|was sent // send]] to the wrong address.", why: "a past event → past" },
        { text: "When [[was the telephone invented|was the phone invented // the telephone / invent]]?", why: "past question: was + subject + V3" }
      ]
    },

    { type: "part", n: "03", icon: "build", title: "It’s being built", text: "English Grammar in Use · Unit 43" },

    {
      type: "rule", label: "grammar · passive 2", sticker: "build",
      title: "be done · been done · being done",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>will / can / must / going to + be + V3</b> — <i>The room <b>will be cleaned</b> later. A mystery is something that <b>can’t be explained</b>. A new mall <b>is going to be built</b>.</i></p></div>
          <div class="ln"><b class="dot">2</b><p><b>has / have been + V3</b> — <i>The trip <b>has been cancelled</b>. Have you ever <b>been bitten</b> by a dog?</i> · <b>had been + V3</b> — <i>The vegetables <b>had been cooked</b> too long.</i></p></div>
          <div class="ln"><b class="dot">3</b><p><b>is / was being + V3</b> — <i>A new bridge <b>is being built</b>. I think we <b>were being followed</b>.</i> · <b>should / might have been + V3</b> — <i>It <b>might have been sent</b> to the wrong address.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · which form?", sticker: "build",
      title: "Pick the passive",
      instructions: "Choose the correct form.",
      items: [
        { q: "Look! The street ___ — we can’t park here today.", options: ["is repaired", "is being repaired", "has repaired"], answer: 1 },
        { q: "The results ___ next Tuesday.", options: ["will announce", "will be announced", "are announcing"], answer: 1 },
        { q: "“Is the concert still on?” “No, it ___ .”", options: ["has been canceled", "has canceled", "is canceling"], answer: 0 },
        { q: "The road is in terrible condition. It should ___ years ago.", options: ["be fixed", "have fixed", "have been fixed"], answer: 2 },
        { q: "When I got home, my room ___ — Mom had done it for me.", options: ["had been cleaned", "was cleaning", "has been cleaned"], answer: 0 },
        { q: "Something must ___ before it’s too late.", options: ["do", "be done", "been done"], answer: 1 },
        { q: "I didn’t know our conversation ___ .", options: ["was being recorded", "was recording", "is recorded"], answer: 0 },
        { q: "Have you ever ___ by a bee?", options: ["stung", "been stung", "being stung"], answer: 1 }
      ]
    },

    {
      type: "gapfill", label: "grammar · active or passive?", sticker: "pencil",
      title: "Did it happen — or did someone do it?",
      instructions: "Active or passive? Write the verb in the past simple.",
      items: [
        { text: "While I was on vacation, my camera [[was stolen|was stolen // steal]] from my hotel room.", why: "somebody stole it → passive" },
        { text: "While I was on vacation, my camera [[disappeared|disappeared // disappear]] from my hotel room.", why: "disappear has no passive" },
        { text: "The boat hit a rock and [[sank|sank // sink]] quickly.", why: "sink (here) → active" },
        { text: "Fortunately, everybody [[was rescued|was rescued // rescue]].", why: "somebody rescued them → passive" },
        { text: "Ben [[was fired|was fired // fire]] from his job. He wasn’t very good at it.", why: "his boss fired him → passive" },
        { text: "Sue [[resigned|resigned // resign]] from her job because she didn’t enjoy it.", why: "she did it herself → active" }
      ]
    },

    { type: "part", n: "04", icon: "tv", title: "Breaking news", text: "🆕 Mini-game · rewrite the headlines before the clock runs out." },

    {
      type: "ticker", label: "🆕 news game · breaking news", sticker: "tv",
      title: "You’re the night editor",
      instructions: "A reporter sends you active sentences. Rewrite each one in the <b>passive</b> for the news ticker — begin with the words given. You have <b>45 seconds</b> for each story (or switch the timer off). A point only for a right <b>first</b> try.",
      seconds: 45,
      items: [
        { active: "Scientists <b>have discovered</b> a new species of frog in Peru.", start: "A new species of frog…", answers: ["A new species of frog has been discovered in Peru.", "A new species of frog has been discovered in Peru by scientists."], hint: "have discovered → has been + V3." },
        { active: "Police <b>arrested</b> two teenagers after the concert last night.", start: "Two teenagers…", answers: ["Two teenagers were arrested after the concert last night.", "Two teenagers were arrested by police after the concert last night.", "Two teenagers were arrested by the police after the concert last night."], hint: "arrested (past) → were + V3." },
        { active: "Workers <b>are repairing</b> the Golden Gate Bridge this week.", start: "The Golden Gate Bridge…", answers: ["The Golden Gate Bridge is being repaired this week.", "The Golden Gate Bridge is being repaired by workers this week."], hint: "are repairing → is being + V3." },
        { active: "The city <b>will open</b> a new skate park in June.", start: "A new skate park…", answers: ["A new skate park will be opened in June.", "A new skate park will be opened by the city in June.", "A new skate park will be opened in June by the city."], hint: "will open → will be + V3." },
        { active: "Somebody <b>stole</b> a famous painting from a museum in Boston.", start: "A famous painting…", answers: ["A famous painting was stolen from a museum in Boston."], hint: "stole → was + stolen." },
        { active: "They <b>are going to build</b> 300 new homes near the river.", start: "300 new homes…", answers: ["300 new homes are going to be built near the river.", "Three hundred new homes are going to be built near the river."], hint: "are going to build → are going to be + V3." },
        { active: "Organizers <b>have canceled</b> the marathon because of the storm.", start: "The marathon…", answers: ["The marathon has been canceled because of the storm.", "The marathon has been cancelled because of the storm.", "The marathon has been canceled by the organizers because of the storm.", "The marathon has been canceled by organizers because of the storm."], hint: "have canceled → has been + V3." },
        { active: "They <b>should have warned</b> residents about the flood.", start: "Residents…", answers: ["Residents should have been warned about the flood."], hint: "should have warned → should have been + V3." }
      ]
    },

    {
      type: "rephrase", label: "grammar · no “somebody”", sticker: "speech",
      title: "Without “somebody” or “they”",
      instructions: "Write a passive sentence. Begin with the words in the dark box.",
      items: [
        { prompt: "Somebody cleans the gym every evening.", key: "THE GYM …", answers: ["The gym is cleaned every evening."] },
        { prompt: "They canceled all flights because of the fog.", key: "ALL FLIGHTS …", answers: ["All flights were canceled because of the fog.", "All flights were cancelled because of the fog."] },
        { prompt: "People warned us not to go out alone.", key: "WE …", answers: ["We were warned not to go out alone."] },
        { prompt: "They have built two new hotels near the airport.", key: "TWO NEW HOTELS …", answers: ["Two new hotels have been built near the airport."] },
        { prompt: "They are building a new road around the city.", key: "A NEW ROAD …", answers: ["A new road is being built around the city."] },
        { prompt: "Nobody had cleaned the windows for ages.", key: "THE WINDOWS …", answers: ["The windows hadn't been cleaned for ages.", "The windows had not been cleaned for ages."] }
      ]
    },

    { type: "part", n: "05", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · passive", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🏙️", short: "my town", q: "What <b>has been built</b> in your town recently? What <b>is being built</b> now?" },
        { icon: "📱", short: "phone", q: "Where <b>was</b> your phone <b>made</b>? <b>Have</b> you ever <b>had</b> a phone <b>stolen</b> or <b>broken</b>?" },
        { icon: "🎉", short: "parties", q: "<b>Were</b> you <b>invited</b> to a party last month? What <b>was</b> served?" },
        { icon: "🏫", short: "school", q: "What <b>are</b> students <b>allowed</b> to do at your school? What <b>is</b> never <b>allowed</b>?" },
        { icon: "🐝", short: "ever", q: "<b>Have</b> you ever <b>been bitten</b> by a dog or <b>stung</b> by a bee? What happened?" },
        { icon: "🔮", short: "2050", q: "What <b>will be invented</b> by 2050? What <b>won’t be used</b> any more?" },
        { icon: "🍕", short: "food", q: "Which dishes <b>are made</b> in Ukraine for holidays? How <b>is</b> your favorite one <b>cooked</b>?" },
        { icon: "📺", short: "news", q: "Tell me a news story you heard this week — use at least two passive forms." }
      ]
    },

    { type: "part", n: "06", icon: "stopwatch", title: "Speed", text: "Passive forms — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Ten sentences, twice each",
      instructions: "Build the passive sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "present", prompt: "cheese / make / from milk", answers: ["Cheese is made from milk."] },
        { cue: "past", prompt: "this bridge / build / in 1932", answers: ["This bridge was built in 1932."] },
        { cue: "past −", prompt: "I / not / invite / to the party", answers: ["I wasn't invited to the party.", "I was not invited to the party."] },
        { cue: "present ?", prompt: "how / this word / pronounce", answers: ["How is this word pronounced?"] },
        { cue: "future", prompt: "the results / announce / tomorrow", answers: ["The results will be announced tomorrow."] },
        { cue: "now", prompt: "the road / repair / at the moment", answers: ["The road is being repaired at the moment."] },
        { cue: "pres. perf.", prompt: "the trip / cancel", answers: ["The trip has been canceled.", "The trip has been cancelled."] },
        { cue: "ever ?", prompt: "you / ever / bite / by a dog", answers: ["Have you ever been bitten by a dog?"] },
        { cue: "modal", prompt: "something / must / do", answers: ["Something must be done."] },
        { cue: "past perf.", prompt: "the room / clean / before we arrived", answers: ["The room had been cleaned before we arrived."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: V3",
      instructions: "Write the past participle and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "V3", prompt: "build", answers: ["built"] },
        { cue: "V3", prompt: "steal", answers: ["stolen"] },
        { cue: "V3", prompt: "write", answers: ["written"] },
        { cue: "V3", prompt: "bite", answers: ["bitten"] },
        { cue: "V3", prompt: "sting", answers: ["stung"] },
        { cue: "V3", prompt: "hold", answers: ["held"] },
        { cue: "V3", prompt: "wake", answers: ["woken"] },
        { cue: "V3", prompt: "bring up", answers: ["brought up"] },
        { cue: "V3", prompt: "find", answers: ["found"] },
        { cue: "V3", prompt: "forget", answers: ["forgotten"] }
      ]
    },

    /* ======================= LESSON 2 ======================= */
    { type: "part", n: "07", icon: "repeat", title: "Lesson 2 · Last time…", text: "The passive — quick check." },

    {
      type: "mcq", label: "review · lesson 1", sticker: "repeat",
      title: "Passive: quick check",
      instructions: "Choose the right answer.",
      items: [
        { q: "Paper ___ from wood.", options: ["makes", "is made", "is making"], answer: 1 },
        { q: "My phone ___ — I can’t find it anywhere!", options: ["has disappeared", "has been disappeared", "was disappeared"], answer: 0 },
        { q: "A new school ___ near our house at the moment.", options: ["is built", "is being built", "has built"], answer: 1 },
        { q: "The winner ___ next week.", options: ["will announce", "will be announced", "is announcing"], answer: 1 },
        { q: "The letter might ___ to the wrong address.", options: ["have sent", "be sent", "have been sent"], answer: 2 },
        { q: "Two hundred people ___ to the wedding.", options: ["invited", "were invited", "were inviting"], answer: 1 }
      ]
    },

    { type: "part", n: "08", icon: "gift", title: "I was given…", text: "English Grammar in Use · Unit 44" },

    {
      type: "rule", label: "grammar · passive 3", sticker: "gift",
      title: "given, offered, born — and get",
      html: `
        <div class="ff">
          <div><b class="t">two objects</b>My grandpa gave <b>me</b> <b>this watch</b>. → <i><b>I was given</b> this watch.</i> (most often we begin with the person)<br>also: ask, offer, pay, show, tell — <i>I’ve <b>been offered</b> the job. Tim <b>is paid</b> a lot.</i></div>
          <div><b class="t">being + V3</b><i>I don’t like <b>being told</b> what to do. Steve hates <b>being kept</b> waiting. We got in without <b>being seen</b>.</i></div>
          <div><b class="t">born</b><i>I <b>was born</b> in Kyiv. Where <b>were</b> you <b>born</b>?</i> (not <s>Where are you born?</s>) · but: How many babies <b>are born</b> every day?</div>
          <div><b class="t">get + V3</b>things that happen, often by accident: <i>Nobody <b>got hurt</b>. I don’t <b>get invited</b> to many parties. He <b>got stung</b> by a bee.</i></div>
        </div>`
    },

    {
      type: "gapfill", label: "grammar · given, being, get", sticker: "pencil",
      title: "Complete it",
      instructions: "Write the verb in the correct passive form.",
      items: [
        { text: "I [[was given|was given // give]] a new laptop for my birthday.", why: "two objects → begin with the person" },
        { text: "Have you [[been offered|been offered // offer]] the summer job yet?", why: "present perfect passive" },
        { text: "I don’t like [[being told|being told // tell]] what to do.", why: "like + being + V3" },
        { text: "We climbed over the fence without [[being seen|being seen // see]].", why: "without + being + V3" },
        { text: "Where [[were you born|were you born // you / be born]]?", why: "always past: were you born" },
        { text: "There was a fight at the game, but luckily nobody [[got hurt|was hurt // hurt]].", why: "get + V3 = something happened" }
      ]
    },

    { type: "part", n: "09", icon: "barber", title: "I had my hair cut", text: "English Grammar in Use · Unit 46" },

    {
      type: "rule", label: "grammar · have something done", sticker: "barber",
      title: "Somebody else does it for you",
      html: `
        <div class="vs">
          <div><b class="t">I did it myself</b>Lisa <b>repaired</b> the roof.</div>
          <div><b class="t">I arranged for somebody</b>Lisa <b>had the roof repaired</b>.</div>
        </div>
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>have + object + V3</b> — <i>Where did you <b>have your hair cut</b>? We’re <b>having the house painted</b>. How often do you <b>have your car serviced</b>?</i> (not <s>have serviced your car</s>)</p></div>
          <div class="ln"><b class="dot">2</b><p><b>get + object + V3</b> = the same, more informal — <i>You should <b>get your eyes tested</b>. When are you going to <b>get the roof fixed</b>?</i></p></div>
          <div class="ln"><b class="dot">3</b><p><b>something bad happened to you</b> — <i>They <b>had their bags stolen</b> on the trip. Have you ever <b>had your bike stolen</b>?</i></p></div>
        </div>`
    },

    {
      type: "rephrase", label: "grammar · had it done", sticker: "barber",
      title: "Not by yourself",
      instructions: "Write a sentence with <b>have something done</b>. Begin with the words in the dark box.",
      items: [
        { prompt: "I didn’t cut my hair myself. A hairdresser did it.", key: "I HAD …", answers: ["I had my hair cut.", "I had it cut."] },
        { prompt: "We didn’t clean the carpets ourselves.", key: "WE HAD …", answers: ["We had the carpets cleaned.", "We had them cleaned."] },
        { prompt: "My eyes need to be checked. (should / get)", key: "I SHOULD …", answers: ["I should get my eyes checked.", "I should get my eyes tested.", "I should have my eyes checked.", "I should have my eyes tested."] },
        { prompt: "A builder is painting our house this week.", key: "WE’RE …", answers: ["We're having our house painted this week.", "We are having our house painted this week.", "We're having the house painted this week.", "We are having the house painted this week."] },
        { prompt: "Somebody stole Ella’s bike last week.", key: "ELLA HAD …", answers: ["Ella had her bike stolen last week."] },
        { prompt: "How often does a mechanic service your car?", key: "HOW OFTEN DO YOU …", answers: ["How often do you have your car serviced?", "How often do you get your car serviced?"] }
      ]
    },

    { type: "part", n: "10", icon: "puzzle", title: "Word partners", text: "English Vocabulary in Use · Unit 74" },

    {
      type: "rule", label: "vocabulary · word partners", sticker: "puzzle",
      title: "Words that go together",
      html: `
        <p>Some words just sound right together. In other languages they can be different — so learn them <b>as pairs</b>.</p>
        <div class="ff">
          <div><b class="t">not like Ukrainian</b><b>spend</b> time (not <s>pass</s>) · <b>miss</b> the bus (not <s>lose</s>) · <b>have</b> a baby (not <s>get</s>) · <b>make</b> a mistake · a <b>serious</b> injury · it <b>depends on</b> · it’s quite <b>likely</b></div>
          <div><b class="t">verb + noun</b><b>tell</b> a joke · <b>lose</b> weight (opp <b>put on</b> weight) · <b>go on</b> a diet · <b>predict</b> the future · <b>score</b> a goal · the alarm <b>went off</b> · <b>fall in</b> love · <b>expect</b> a baby</div>
          <div><b class="t">adjective + noun = “big”</b>a <b>large</b> number / amount · a <b>wide</b> choice / vocabulary · a <b>loud</b> noise · of <b>great</b> importance · <b>great</b> fun · <b>heavy</b> traffic (opp <b>light</b>)</div>
          <div><b class="t">adverb + adjective</b><b>terribly</b> sorry · <b>well</b> aware · <b>vitally</b> important · <b>fast</b> asleep · <b>wide</b> awake</div>
        </div>`
    },

    {
      type: "match", label: "vocabulary · find the partner", sticker: "puzzle",
      title: "Which word goes with it?",
      instructions: "Drag each word to its partner — or tap a word, then tap a gap.",
      pairs: [
        ["___ traffic (a lot of cars)", "heavy"],
        ["___ asleep", "fast"],
        ["___ awake", "wide"],
        ["___ important", "vitally"],
        ["___ sorry", "terribly"],
        ["___ aware of the problem", "well"],
        ["a very ___ noise", "loud"],
        ["a ___ amount of money", "large"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · complete it", sticker: "pencil",
      title: "Fix the partner",
      instructions: "Write the word that goes with the word in bold.",
      items: [
        { text: "I’m sorry I’m late — I [[missed|missed // lost]] the bus.", why: "miss the bus" },
        { text: "We [[spent|spent // passed]] three days in Chicago.", why: "spend time" },
        { text: "Why does he [[make|make // do]] so many mistakes?", why: "make a mistake" },
        { text: "Tom [[told|told // said]] me a really funny joke.", why: "tell a joke" },
        { text: "The doctor said Dad should go on a diet and [[lose|lose // ≠ put on]] weight.", why: "lose weight / put on weight" },
        { text: "Our neighbor’s alarm [[went off|went off // go off, past]] at 3 a.m. and woke everyone up.", why: "an alarm goes off" },
        { text: "We won 2–1, and my sister [[scored|scored // a goal, past]] the first goal!", why: "score a goal" },
        { text: "I’m not sure if we’ll go. It depends [[on|on // of]] the weather.", why: "depend on" }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 style · grammar in context", sticker: "clipboard",
      title: "The mystery under the sea",
      instructions: "Read the text and choose the correct option for each gap. <span class=\"timer-note\">⏱ 6 minutes</span><div class=\"article\"><p>Near Yonaguni Island in Japan, huge stone “steps” lie under the sea. They <b>(1)</b> ___ by a local diver in 1986. Since then, they <b>(2)</b> ___ by hundreds of scientists and tourists. Some people believe the steps <b>(3)</b> ___ by an ancient people thousands of years ago. Others say they <b>(4)</b> ___ by nature. Today, the area <b>(5)</b> ___ carefully, and divers must follow strict rules. One thing is certain: the mystery <b>(6)</b> ___ for many years to come.</p></div>",
      items: [
        { q: "(1)", options: ["discovered", "were discovered", "have been discovered", "are discovering"], answer: 1 },
        { q: "(2)", options: ["have been visited", "visited", "were visiting", "have visited"], answer: 0 },
        { q: "(3)", options: ["built", "were built", "are building", "have built"], answer: 1 },
        { q: "(4)", options: ["formed", "were formed", "are forming", "had formed"], answer: 1 },
        { q: "(5)", options: ["protects", "is protecting", "is being protected", "protected"], answer: 2 },
        { q: "(6)", options: ["will discuss", "will be discussed", "is discussing", "discusses"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "tools",
      title: "One mistake in each",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "Where are you born?", answers: ["Where were you born?"] },
        { wrong: "My bag was disappeared at the airport.", answers: ["My bag disappeared at the airport."] },
        { wrong: "I had cut my hair yesterday.", answers: ["I had my hair cut yesterday.", "I got my hair cut yesterday."] },
        { wrong: "A new mall is building near our school.", answers: ["A new mall is being built near our school."] },
        { wrong: "We passed a great weekend in the mountains.", answers: ["We spent a great weekend in the mountains."] },
        { wrong: "There was a big traffic on the way to school.", answers: ["There was heavy traffic on the way to school."] }
      ]
    },

    { type: "part", n: "11", icon: "speech", title: "Over to you", text: "Spin it — have something done and word partners." },

    {
      type: "wheel", label: "speaking · lesson 2", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "💇", short: "hair", q: "Where do you usually <b>have your hair cut</b>? When did you last <b>get it done</b>?" },
        { icon: "🎁", short: "given", q: "What’s the best thing you’ve ever <b>been given</b>? Who was it from?" },
        { icon: "👂", short: "told", q: "Do you mind <b>being told</b> what to do? Who usually does it?" },
        { icon: "🚌", short: "missed", q: "Tell me about a time you <b>missed the bus</b> or <b>made a big mistake</b>." },
        { icon: "😂", short: "joke", q: "<b>Tell me a joke</b> — in English, if you can!" },
        { icon: "🔮", short: "future", q: "Is it possible to <b>predict the future</b>? What is <b>quite likely</b> to happen this year?" },
        { icon: "🚗", short: "traffic", q: "Is there <b>heavy traffic</b> in your city? When is it the worst?" },
        { icon: "🌙", short: "awake", q: "When are you usually <b>fast asleep</b> — and when are you still <b>wide awake</b>?" }
      ]
    },

    { type: "part", n: "12", icon: "stopwatch", title: "Speed", text: "Lesson 2 — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Ten sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "given", prompt: "I / give / a watch / for my birthday", answers: ["I was given a watch for my birthday."] },
        { cue: "offered", prompt: "she / offer / the job (pres. perf.)", answers: ["She's been offered the job.", "She has been offered the job."] },
        { cue: "being", prompt: "I / hate / keep / waiting", answers: ["I hate being kept waiting."] },
        { cue: "born ?", prompt: "where / you / be born", answers: ["Where were you born?"] },
        { cue: "get", prompt: "nobody / hurt / in the accident", answers: ["Nobody got hurt in the accident.", "Nobody was hurt in the accident."] },
        { cue: "had done", prompt: "I / my hair / cut / yesterday", answers: ["I had my hair cut yesterday.", "I got my hair cut yesterday."] },
        { cue: "now", prompt: "we / our house / paint / this week", answers: ["We're having our house painted this week.", "We are having our house painted this week."] },
        { cue: "should", prompt: "you / should / get / your eyes / test", answers: ["You should get your eyes tested."] },
        { cue: "bad luck", prompt: "they / their bags / steal / on vacation", answers: ["They had their bags stolen on vacation."] },
        { cue: "partner", prompt: "I'm / sorry / I / miss / the bus", answers: ["I'm sorry I missed the bus.", "I am sorry I missed the bus.", "I'm sorry, I missed the bus."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: word partners",
      instructions: "Write the missing partner and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "time", prompt: "___ three days in Paris", answers: ["spend", "spent"] },
        { cue: "bus", prompt: "___ the bus", answers: ["miss", "missed"] },
        { cue: "joke", prompt: "___ me a joke", answers: ["tell", "told"] },
        { cue: "weight", prompt: "lose weight ≠ ___ weight", answers: ["put on"] },
        { cue: "traffic", prompt: "a lot of cars = ___ traffic", answers: ["heavy"] },
        { cue: "asleep", prompt: "___ asleep", answers: ["fast"] },
        { cue: "awake", prompt: "___ awake", answers: ["wide"] },
        { cue: "sorry", prompt: "___ sorry", answers: ["terribly"] },
        { cue: "goal", prompt: "___ a goal", answers: ["score"] },
        { cue: "depend", prompt: "it depends ___ the weather", answers: ["on"] }
      ]
    },

    { type: "part", n: "13", icon: "pencil", title: "Writing", text: "Your own news story." },

    {
      type: "write", label: "writing · news story", sticker: "pencil",
      title: "Breaking news from my town",
      instructions: "Write a short news story (<b>80–100 words</b>) about something that happened in your town or school — real or invented. Use <b>4 different passive forms</b>, one sentence with <b>have / get something done</b>, and at least <b>3 word partners</b> from the list.",
      words: ["heavy traffic", "a large number of", "a large amount of", "a wide choice", "a loud noise", "great fun", "of great importance", "well aware", "vitally important", "terribly sorry", "went off", "scored", "missed", "spent", "likely"],
      checks: [
        { label: "4 passive forms (be / been / being + V3)", pattern: "\\b(is|are|was|were|be|been|being)\\s+(\\w+ed|built|stolen|given|taken|made|found|seen|told|held|known|shown|written|broken|sold|paid|kept|left|hurt|cut|put|chosen|done|brought|caught|thrown|won|hit|bitten|stung|woken)\\b", min: 4 },
        { label: "have / get something done", pattern: "\\b(have|has|had|having|get|got|getting)\\s+(my|his|her|their|our|your|the|a|its)\\s+\\w+(\\s+\\w+)?\\s+(\\w+ed|cut|stolen|built|made|done|broken|fixed|painted|checked|tested)\\b" },
        { label: "3+ word partners from the list (they light up)", words: 3 },
        { label: "80+ words", pattern: "\\b[A-Za-z’']+\\b", min: 80 }
      ],
      sample: "Last Saturday, a new skate park was opened in our town. It was built in only four months, and a large number of teenagers came to the opening. Free pizza was served, and there was a wide choice of drinks. Unfortunately, there was heavy traffic near the park, so I missed the start. While the music was being played, a fire alarm suddenly went off, but nobody got hurt. My friend had her phone stolen, which was terrible. Still, it was great fun, and the park will be used by everyone."
    },

    { type: "part", n: "14", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
