const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "how-long-egu9-12-evu72",
  kicker: "have been doing · for · since · how long · adjective suffixes",
  titleHTML: 'How <em>long?</em>',
  title: "How long?",
  subtitle: "Something has been going on — and the evidence is everywhere. Then: how long, for, since, and adjectives that end in -al, -able, -ful, -less.",
  stickers: ["detective", "hourglass"],
  confetti: ["detective", "search", "hourglass", "star", "sparkles"],

  sections: [

    /* ======================= LESSON 1 ======================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Warm-up review: What’s new? — present perfect + noun suffixes." },

    {
      type: "mcq", label: "review · last lesson", sticker: "repeat",
      title: "Remember What’s new?",
      instructions: "Eight quick ones from last time. Choose the right answer.",
      items: [
        { q: "“Where’s Ava?” “She ___ to the gym. She’ll be back at six.”", options: ["has been", "has gone", "went yet"], answer: 1 },
        { q: "I can’t open the door. I ___ my key!", options: ["’ve lost", "lost yet", "’m losing"], answer: 0 },
        { q: "“Have you finished the essay?” “Not ___.”", options: ["already", "just", "yet"], answer: 2 },
        { q: "This is the best pizza I’ve ___ had.", options: ["never", "ever", "yet"], answer: 1 },
        { q: "Doctors say ten minutes of ___ before bed helps. (relax)", options: ["relaxness", "relaxment", "relaxation"], answer: 2 },
        { q: "Money can’t buy ___. (happy)", options: ["happiness", "happyness", "happity"], answer: 0 },
        { q: "There has been a big ___ in my English. (improve)", options: ["improvation", "improvement", "improveness"], answer: 1 },
        { q: "Her ___ to remember names is amazing. (able)", options: ["ableness", "ability", "abletion"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. Something has been happening here…" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "What’s been going on?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A street covered in deep snow at night" src="${IMG("snowstorm.jpg")}"><figcaption><b>A · the morning after</b><small>Photo: Wilfredor · CC0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A kitchen sink full of dirty dishes" src="${IMG("sink.jpg")}"><figcaption><b>B · Sunday afternoon</b><small>Photo: W.carter · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>has been happening</b> here? How long do you think it <b>has been snowing</b>?</li>
          <li>What <b>have</b> the people in this street <b>been doing</b> all morning, do you think?</li>
          <li>B: Somebody <b>has been cooking</b>. What do you think they <b>have been making</b>? Who <b>hasn’t done</b> the dishes yet? 😅</li>
          <li>What <b>have you been doing</b> a lot recently? What <b>have you been trying</b> to do for weeks?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "hourglass", title: "It’s been raining", text: "English Grammar in Use · Unit 9 A–C" },

    {
      type: "rule", label: "grammar · present perfect continuous", sticker: "hourglass",
      title: "have / has been + -ing",
      html: `
        <div class="ff">
          <div><b class="t">form</b><b>have / has been + -ing</b><br><i>I’ve been working · she’s been crying · it’s been raining</i><br>? <i>Have you been waiting long?</i> − <i>He hasn’t been feeling well.</i></div>
          <div><b class="t">A · just stopped — but you can see it</b>The activity has <b>recently</b> stopped, and there is evidence <b>now</b>:<br><i>The ground is wet. It’<b>s been raining</b>.<br>Why are you out of breath? <b>Have you been running</b>?</i></div>
          <div><b class="t">B · still going on: how long?</b>Started in the past, <b>still happening</b> — with <b>how long, for, since</b>:<br><i>It’s been snowing <b>for</b> six hours. · I’ve been learning Spanish <b>since</b> September.</i><br>Also repeated actions: <i>They’ve been going to that café for years.</i></div>
          <div><b class="t">C · am doing vs have been doing</b><i>Shh! I’<b>m working</b>.</i> = now<br><i>I’<b>ve been working</b> hard. Now I’m going to take a break.</i> = up to now<br><i>Hurry up! We’re waiting. · We’<b>ve been waiting</b> for an hour!</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · now or up to now?", sticker: "timer",
      title: "Am doing or have been doing?",
      instructions: "Choose the right form.",
      items: [
        { q: "Ruby ___ English for six years.", options: ["is learning", "has been learning", "learns"], answer: 1 },
        { q: "Hi, Ethan! I ___ for you — I need to ask you something.", options: ["’ve been looking", "look", "’m looked"], answer: 0 },
        { q: "Why ___ at me like that? Stop it!", options: ["have you been looking", "are you looking", "do you look"], answer: 1 },
        { q: "Ms. Carter is a coach. She ___ the team since 2019.", options: ["is coaching", "coaches", "has been coaching"], answer: 2 },
        { q: "“Is Leo on vacation?” “No, he ___ — he’s at the office.”", options: ["’s working", "’s been working", "has worked"], answer: 0 },
        { q: "Grace looks exhausted. She ___ very hard recently.", options: ["is training", "has been training", "trains"], answer: 1 }
      ]
    },

    {
      type: "rephrase", label: "grammar · how long?", sticker: "hourglass",
      title: "Turn the facts into one sentence",
      instructions: "Write <b>one sentence</b> with <b>have / has been + -ing</b> and the time word in the dark box.",
      items: [
        { prompt: "We are waiting for the bus. We started waiting 25 minutes ago.", key: "FOR", answers: ["We have been waiting for 25 minutes.", "We've been waiting for 25 minutes.", "We have been waiting for the bus for 25 minutes.", "We've been waiting for the bus for 25 minutes."] },
        { prompt: "I’m learning Korean. I started classes in October.", key: "SINCE", answers: ["I have been learning Korean since October.", "I've been learning Korean since October."] },
        { prompt: "Noah is working at a pizza place. He started there on May 3.", key: "SINCE", answers: ["Noah has been working at a pizza place since May 3.", "Noah's been working at a pizza place since May 3.", "Noah has been working there since May 3.", "He has been working there since May 3.", "He's been working there since May 3."] },
        { prompt: "It’s snowing. It started snowing six hours ago.", key: "FOR", answers: ["It has been snowing for six hours.", "It's been snowing for six hours."] },
        { prompt: "My parents go to the same beach every summer. The first time was 20 years ago.", key: "FOR", answers: ["My parents have been going to the same beach for 20 years.", "My parents have been going there for 20 years.", "They have been going there for 20 years.", "They've been going there for 20 years.", "My parents have been going to the same beach every summer for 20 years."] }
      ]
    },

    { type: "part", n: "03", icon: "palette", title: "Painting or painted?", text: "English Grammar in Use · Unit 10 A–D" },

    {
      type: "rule", label: "grammar · continuous vs simple", sticker: "palette",
      title: "The activity or the result?",
      html: `
        <div class="vs">
          <div><b class="t">have been doing · the ACTIVITY</b>Maybe not finished. We think about the action:<br><i>There’s paint on her jeans. She’<b>s been painting</b> her room.</i><br><i>My hands are dirty — I’<b>ve been fixing</b> my bike.</i><br><b>How long?</b> <i>I’ve been reading this book for a week.</i></div>
          <div><b class="t">have done · the RESULT</b>Finished. We think about what is done:<br><i>The room was green. Now it’s yellow. She’<b>s painted</b> it.</i><br><i>My bike is OK now — I’<b>ve fixed</b> it.</i><br><b>How much / how many / how many times?</b> <i>I’ve read 80 pages.</i></div>
        </div>
        <div class="ff">
          <div><b class="t">D · no continuous</b><b>know, like, believe, have (= own)…</b> stay simple:<br><i>I’ve <b>known</b> her for years.</i> (not <s>been knowing</s>)<br><i>How long have you <b>had</b> that phone?</i></div>
          <div><b class="t">but…</b><b>want</b> and <b>mean</b> can be continuous:<br><i>I’ve been meaning to call you, but I keep forgetting.</i><br><i>I’ve been wanting a dog for ages!</i></div>
        </div>`
    },

    {
      type: "cases", label: "🆕 mini-game · case files", sticker: "detective",
      title: "The detective’s desk",
      instructions: "Eight cases on the board. Open a folder, read the evidence and give your verdict — <b>one try</b> per question. Continuous for the <b>activity</b>, simple for the <b>result</b> and <b>how much / how many</b>.",
      items: [
        { who: "Mia", icon: "footprints", clue: "Mia comes in with a red face. She’s out of breath and she’s wearing running shoes.", time: "She left at 6:40. Now it’s 7:20.",
          options: ["She’s run.", "She’s been running.", "She runs."], answer: 1, why: "We see the evidence of the activity → continuous.",
          q2: "How long?", options2: ["for 40 minutes", "since 40 minutes", "40 minutes ago"], answer2: 0, why2: "a period of time → for" },
        { who: "Kate", icon: "palette", clue: "Kate has paint on her jeans. Two walls of her room are yellow. Two are still green.", time: "She started at 1 p.m. Now it’s 5 p.m.",
          options: ["She’s painted her room.", "She painted her room.", "She’s been painting her room."], answer: 2, why: "Not finished — we’re thinking about the activity.",
          q2: "How long?", options2: ["for 1 p.m.", "since 1 p.m.", "from four hours"], answer2: 1, why2: "the start point → since" },
        { who: "Kate · next day", icon: "frame", clue: "Yesterday the room was green. Today all four walls are yellow, and the brushes are clean and put away.",
          options: ["She’s been painting her room.", "She’s painted her room.", "She’s painting her room."], answer: 1, why: "Finished — we see the result.",
          q2: "How many walls?", options2: ["She’s been painting four walls.", "She’s painted four walls."], answer2: 1, why2: "how many → simple" },
        { who: "Maple Street", icon: "snow", clue: "Cars are under the snow and it’s still falling. Nobody has gone to school.", time: "It started at 9 p.m. yesterday.",
          options: ["It’s been snowing all night.", "It snows all night.", "It’s snowing all night."], answer: 0, why: "Started in the past, still going on → have been + -ing.",
          q2: "How long?", options2: ["for 9 p.m. yesterday", "since 12 hours", "since 9 p.m. yesterday"], answer2: 2, why2: "the start point → since" },
        { who: "Dad", icon: "cooking", clue: "The sink is full of pans, there’s flour on Dad’s shirt, and the kitchen smells of pancakes.",
          options: ["He cooks.", "He’s been cooking.", "He’s cooked."], answer: 1, why: "Evidence of an activity (flour, pans) → continuous.",
          q2: "There are 20 pancakes on the plate. How many?", options2: ["He’s made 20 pancakes.", "He’s been making 20 pancakes."], answer2: 0, why2: "how many → simple" },
        { who: "Chloe", icon: "camera", clue: "Chloe got her camera when she was 12. She’s 17 now and she still uses it every day.",
          options: ["She’s been having her camera for five years.", "She has her camera for five years.", "She’s had her camera for five years."], answer: 2, why: "have (= own) is not used in the continuous.",
          q2: "There are 3,000 photos on her laptop.", options2: ["She’s been taking 3,000 photos.", "She’s taken 3,000 photos."], answer2: 1, why2: "how many → simple" },
        { who: "Amy", icon: "tv", clue: "Amy’s eyes are red, there are tissues everywhere, and a sad movie is paused on the TV.", time: "The movie started at 8:00. Now it’s 9:30.",
          options: ["She’s cried.", "She cries.", "She’s been crying."], answer: 2, why: "We see the evidence → continuous.",
          q2: "How long has she been watching it?", options2: ["for an hour and a half", "an hour and a half ago", "since an hour and a half"], answer2: 0, why2: "a period → for" },
        { who: "Leo", icon: "openbook", clue: "Leo started a fantasy novel on Saturday. His bookmark is on page 150. He hasn’t finished it.",
          q: "How long?", options: ["He’s read it since Saturday.", "He’s been reading it since Saturday.", "He reads it since Saturday."], answer: 1, why: "how long + not finished → continuous.",
          q2: "How much?", options2: ["He’s been reading 150 pages.", "He’s read 150 pages."], answer2: 1, why2: "how much → simple" }
      ]
    },

    {
      type: "mcq", label: "grammar · simple or continuous?", sticker: "search",
      title: "Activity or result?",
      instructions: "Choose the best form.",
      items: [
        { q: "Look! Somebody ___ that window.", options: ["has been breaking", "has broken", "is breaking"], answer: 1 },
        { q: "You look tired. ___ hard?", options: ["Have you worked", "Did you work", "Have you been working"], answer: 2 },
        { q: "“___ in a restaurant?” “No, never.”", options: ["Have you ever worked", "Have you ever been working", "Are you ever working"], answer: 0 },
        { q: "This is an old guitar. I ___ it since I was ten.", options: ["’ve been having", "’ve had", "have"], answer: 1 },
        { q: "“Sorry I’m late.” “That’s OK. I ___ long.”", options: ["haven’t waited", "didn’t wait yet", "haven’t been waiting"], answer: 2 },
        { q: "“Is it still raining?” “No, it ___.”", options: ["’s been stopping", "’s stopped", "stops"], answer: 1 },
        { q: "I ___ the book you lent me, but I haven’t finished it yet.", options: ["’ve been reading", "’ve read", "read"], answer: 0 },
        { q: "My sister is a singer. She ___ three albums.", options: ["has been making", "has made", "is making"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "speech", title: "What have you been doing?", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · lately", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 3–4 sentences — then ask me the same question.",
      items: [
        { icon: "📺", short: "watching", q: "What series <b>have you been watching</b> lately? How many episodes <b>have you seen</b>?" },
        { icon: "🎧", short: "listening", q: "What music <b>have you been listening</b> to recently? Why?" },
        { icon: "📚", short: "studying", q: "Which subject <b>have you been studying</b> most this month? <b>Has</b> it <b>been</b> hard?" },
        { icon: "😴", short: "tired", q: "<b>Have you been feeling</b> tired recently? What <b>have you been doing</b> late at night?" },
        { icon: "📱", short: "phone", q: "How long <b>have you had</b> your phone? What apps <b>have you been using</b> most?" },
        { icon: "🏃", short: "sport", q: "<b>Have you been doing</b> any sport? How long <b>have you been doing</b> it?" },
        { icon: "💭", short: "meaning", q: "What <b>have you been meaning</b> to do for weeks — but haven’t done yet?" },
        { icon: "✅", short: "done", q: "What <b>have you done</b> this week that you’re proud of? How many tests <b>have you had</b>?" }
      ]
    },

    { type: "part", n: "05", icon: "stopwatch", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "evidence", prompt: "the ground is wet · it / rain", answers: ["It has been raining.", "It's been raining."] },
        { cue: "how long?", prompt: "I / wait / for an hour", answers: ["I have been waiting for an hour.", "I've been waiting for an hour."] },
        { cue: "?", prompt: "you / run? (out of breath)", answers: ["Have you been running?"] },
        { cue: "since", prompt: "she / learn / Spanish / since May", answers: ["She has been learning Spanish since May.", "She's been learning Spanish since May."] },
        { cue: "result", prompt: "I / fix / my bike (it’s OK now)", answers: ["I have fixed my bike.", "I've fixed my bike."] },
        { cue: "activity", prompt: "I / fix / my bike (dirty hands)", answers: ["I have been fixing my bike.", "I've been fixing my bike."] },
        { cue: "how many?", prompt: "he / write / three songs", answers: ["He has written three songs.", "He's written three songs."] },
        { cue: "how long? ?", prompt: "how long / you / learn / English", answers: ["How long have you been learning English?"] },
        { cue: "know ≠ -ing", prompt: "we / know / each other / for years", answers: ["We have known each other for years.", "We've known each other for years."] },
        { cue: "−", prompt: "he / not / feel / well / recently", answers: ["He hasn't been feeling well recently.", "He has not been feeling well recently."] },
        { cue: "now", prompt: "Shh! I / work (right now)", answers: ["Shh! I'm working.", "Shh! I am working.", "I'm working.", "I am working."] },
        { cue: "mean", prompt: "I / mean / to call you", answers: ["I have been meaning to call you.", "I've been meaning to call you."] }
      ]
    },

    /* ======================= LESSON 2 ======================= */
    { type: "part", n: "06", icon: "repeat", title: "Lesson 2 · Last time…", text: "Warm-up review: have been doing or have done?" },

    {
      type: "mcq", label: "review · last lesson", sticker: "repeat",
      title: "Activity or result — again",
      instructions: "Six quick ones from Lesson 1.",
      items: [
        { q: "Why are your clothes so dirty? What ___?", options: ["have you done", "have you been doing", "are you doing"], answer: 1 },
        { q: "I ___ five emails this morning.", options: ["’ve sent", "’ve been sending", "send"], answer: 0 },
        { q: "How long ___ that jacket?", options: ["have you been having", "have you had", "do you have"], answer: 1 },
        { q: "It ___ all day. I’m staying home.", options: ["’s raining", "’s been raining", "rains"], answer: 1 },
        { q: "Hurry up! We ___ for you!", options: ["’re waiting", "’ve waited", "wait"], answer: 0 },
        { q: "She ___ since she was eight.", options: ["has danced", "is dancing", "has been dancing"], answer: 2 }
      ]
    },

    { type: "part", n: "07", icon: "mclock", title: "How long have you…?", text: "English Grammar in Use · Units 11–12" },

    {
      type: "rule", label: "grammar · how long + for / since", sticker: "mclock",
      title: "Started in the past — still true now",
      html: `
        <div class="photos one" style="grid-template-columns:1fr;max-width:560px">
          <figure class="photo"><img loading="lazy" alt="A red brick clock tower in a park" src="${IMG("clocktower.jpg")}"><figcaption><b>How long has this clock been here? How long have people been meeting under it?</b><small>Photo: Mykola Swarnyk · CC BY-SA 3.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <div class="vs">
          <div><b class="t">11 · present → present perfect</b><i>They are married.</i> → <i>They’<b>ve been</b> married <b>for</b> 20 years.</i><br><s>They are married for 20 years.</s><br><i>Do you have a car?</i> → <i>How long <b>have</b> you <b>had</b> it?</i><br><b>always</b> + simple: <i>I’ve always lived here.</i><br><b>live / work</b>: both OK — <i>I’ve lived / I’ve been living here for years.</i></div>
          <div><b class="t">11 D · haven’t … since / for</b><i>I <b>haven’t seen</b> Tom <b>since</b> Monday.</i> (Monday = the last time)<br><i>Sarah <b>hasn’t called for</b> ages.</i></div>
        </div>
        <div class="ff">
          <div><b class="t">12 A–B · for / since</b><b>for</b> + a period: for two hours · for ages · for a week<br><b>since</b> + the start: since 8 o’clock · since Monday · since I got up<br>In negatives you can say <b>in</b>: <i>I haven’t had a vacation in two years.</i><br><s>for all day</s> → <i>all day</i></div>
          <div><b class="t">12 C–D · when? vs how long?</b><i><b>When did</b> it start raining?</i> → past simple: <i>an hour ago</i><br><i><b>How long has</b> it <b>been</b> raining?</i> → <i>for an hour / since 1 o’clock</i><br><i>It’s (been) two years <b>since</b> I last saw Joe.</i></div>
        </div>`
    },

    {
      type: "sort", label: "for or since?", sticker: "mclock",
      title: "for or since?",
      instructions: "Drag each time phrase to <b>for</b> or <b>since</b> — or tap a phrase, then tap a box.",
      categories: [
        { name: "for", words: ["three weeks", "ages", "a long time", "20 minutes", "six months"] },
        { name: "since", words: ["Christmas", "2019", "lunchtime", "I was a kid", "last Friday"] }
      ]
    },

    {
      type: "mcq", label: "grammar · which is right?", sticker: "mclock",
      title: "Present or present perfect?",
      instructions: "Choose the right form.",
      items: [
        { q: "Olivia is a friend of mine. I ___ her very well.", options: ["know", "’ve been knowing", "’m knowing"], answer: 0 },
        { q: "I love your apartment. How long ___ here?", options: ["do you live", "have you lived", "are you living"], answer: 1 },
        { q: "The weather ___ terrible since we arrived.", options: ["is", "was", "has been"], answer: 2 },
        { q: "That’s a really old bike. How long ___ it?", options: ["have you had", "do you have", "have you been having"], answer: 0 },
        { q: "I ___ in this town all my life.", options: ["’ve lived for", "’ve always lived", "live since"], answer: 1 },
        { q: "“___ in Atlanta?” “Ten years ago.”", options: ["How long have you lived", "How long do you live", "When did you move"], answer: 2 }
      ]
    },

    {
      type: "rephrase", label: "grammar · it’s been … since", sticker: "hourglass",
      title: "Say it another way",
      instructions: "Rewrite the sentence. Start with the words in the dark box.",
      items: [
        { prompt: "I haven’t seen Jake for two years.", key: "IT’S BEEN", answers: ["It's been two years since I saw Jake.", "It's been two years since I last saw Jake.", "It has been two years since I saw Jake.", "It has been two years since I last saw Jake."] },
        { prompt: "We haven’t been to the movies for ages.", key: "IT’S AGES", answers: ["It's ages since we went to the movies.", "It's ages since we last went to the movies."] },
        { prompt: "They got married five years ago.", key: "THEY’VE", answers: ["They've been married for five years.", "They've been married five years."] },
        { prompt: "When did you start learning English?", key: "HOW LONG", answers: ["How long have you been learning English?"] }
      ]
    },

    { type: "part", n: "08", icon: "star", title: "Musical, helpful, careless", text: "English Vocabulary in Use · Unit 72 A–C" },

    {
      type: "rule", label: "vocabulary · adjective suffixes", sticker: "star",
      title: "Nouns and verbs → adjectives",
      html: `
        <div class="ff">
          <div><b class="t">A · -al</b>= “about / related to the noun”<br><b>music</b> → a <b>musical</b> instrument · <b>politics</b> → a <b>political</b> issue<br><b>electricity</b> → an <b>electrical</b> problem · <b>person</b> → my <b>personal</b> opinion<br>also: <b>national</b> holiday · <b>cultural</b> · <b>traditional</b> clothes · <b>normal</b> · <b>annual</b> (every year)</div>
          <div><b class="t">B · -able</b>often with <b>un-</b> for the opposite:<br>an <b>enjoyable</b> party · a <b>comfortable</b> couch · a <b>suitable</b> dress · <b>reliable</b> information · <b>fashionable</b> clothes · a <b>reasonable</b> price · a <b>sociable</b> person<br>sometimes the <b>un-</b> word is more common: an <b>unforgettable</b> trip · an <b>unbelievable</b> story</div>
          <div><b class="t">C · -ful and -less</b><b>-ful</b> = full of / having: <b>colorful</b> · <b>helpful</b> · <b>peaceful</b><br><b>-less</b> = without (only some!): <b>useful ↔ useless</b> · <b>painful ↔ painless</b> · <b>careful ↔ careless</b><br>⚠ one L: use<b>ful</b>, care<b>ful</b> (<s>usefull</s>)</div>
          <div><b class="t">more suffixes</b><b>-y</b> cloud → <b>cloudy</b> · <b>-ous</b> fame → <b>famous</b>, danger → <b>dangerous</b><br><b>-ive</b> attract → <b>attractive</b>, create → <b>creative</b></div>
        </div>`
    },

    {
      type: "gapfill", label: "vocabulary · spell the adjective", sticker: "pencil",
      title: "Write the adjective",
      instructions: "Make an adjective from the word in brackets. Watch the spelling!",
      items: [
        { text: "Be [[careful]] — the floor is wet. (care)", why: "care + -ful (one L)" },
        { text: "Thanksgiving is a [[national]] holiday in the US. (nation)", why: "nation + -al" },
        { text: "This old phone is [[useless]] — it can’t even take photos. (use)", why: "use + -less = without use" },
        { text: "We stayed in a small, [[peaceful]] village by a lake. (peace)", why: "peace + -ful" },
        { text: "The concert was so [[enjoyable]] — we danced all night. (enjoy)", why: "enjoy + -able" },
        { text: "Thanks for the map — it was really [[helpful]]. (help)", why: "help + -ful" },
        { text: "It’s [[dangerous]] to swim here — there are strong currents. (danger)", why: "danger + -ous" },
        { text: "That’s just my [[personal]] opinion. (person)", why: "person + -al" }
      ]
    },

    {
      type: "mcq", label: "vocabulary · which adjective?", sticker: "star",
      title: "Pick the adjective",
      instructions: "Choose the best word.",
      items: [
        { q: "Don’t worry — the injection is ___. You won’t feel a thing.", options: ["painful", "painless", "pained"], answer: 1 },
        { q: "My grandpa’s car is 20 years old, but it’s never broken down. It’s very ___.", options: ["reliable", "suitable", "sociable"], answer: 0 },
        { q: "$5 for a big pizza? That’s a very ___ price.", options: ["fashionable", "reasonable", "comfortable"], answer: 1 },
        { q: "The festival happens every August. It’s an ___ event.", options: ["annual", "electrical", "unbelievable"], answer: 0 },
        { q: "He’s a ___ driver — he always looks at his phone.", options: ["careful", "careless", "caring"], answer: 1 },
        { q: "Is a T-shirt ___ for a job interview?", options: ["suitable", "personal", "musical"], answer: 0 }
      ]
    },

    {
      type: "gapfill", label: "NMT · word formation", sticker: "brain",
      title: "A night to remember",
      instructions: "Read the story. Change the word in CAPITALS so it fits the gap.",
      items: [
        { text: "Every October our town has a big [[cultural]] festival in the park. (CULTURE)", why: "culture + -al" },
        { text: "This year we had a [[wonderful]] time — the weather was perfect. (WONDER)", why: "wonder + -ful" },
        { text: "Musicians played [[traditional]] songs from all over the world. (TRADITION)", why: "tradition + -al" },
        { text: "The tickets were [[reasonable]] — only $10. (REASON)", why: "reason + -able" },
        { text: "At 10 p.m. there was an [[electrical]] problem and the lights went out for a minute. (ELECTRICITY)", why: "electricity → electrical" },
        { text: "We met a [[famous]] DJ from Chicago! (FAME)", why: "fame → famous" },
        { text: "At midnight there were [[colorful]] fireworks over the lake. (COLOR)", why: "color + -ful (American spelling)" },
        { text: "It was an [[unforgettable]] night. (FORGET)", why: "un + forget + t + -able" }
      ]
    },

    { type: "part", n: "09", icon: "speech", title: "How long…?", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · how long", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer with <b>for / since</b> — then ask me.",
      items: [
        { icon: "🏠", short: "home", q: "How long <b>have you lived</b> in your home? <b>Have you always lived</b> in the same city?" },
        { icon: "🤝", short: "friend", q: "Who is your oldest friend? How long <b>have you known</b> each other? <b>When did</b> you meet?" },
        { icon: "🗣️", short: "English", q: "How long <b>have you been learning</b> English? What has been the most useful thing?" },
        { icon: "📱", short: "phone", q: "How long <b>have you had</b> your phone? Is it reliable?" },
        { icon: "🎉", short: "party", q: "Describe an <b>unforgettable</b> party or trip. <b>When</b> was it?" },
        { icon: "⏳", short: "haven’t", q: "What <b>haven’t you done for</b> ages? Why not?" },
        { icon: "🧥", short: "fashion", q: "Is it important to wear <b>fashionable</b> clothes? Or <b>comfortable</b> ones?" },
        { icon: "🏞️", short: "peaceful", q: "Where is the most <b>peaceful</b> place you know? How often do you go there?" }
      ]
    },

    { type: "part", n: "10", icon: "stopwatch", title: "Speed", text: "for, since, how long — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Ten sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "how long? · know", prompt: "how long / you / know / Emma", answers: ["How long have you known Emma?"] },
        { cue: "married", prompt: "they / be / married / for ten years", answers: ["They have been married for ten years.", "They've been married for ten years."] },
        { cue: "since", prompt: "I / not / see / him / since Monday", answers: ["I haven't seen him since Monday.", "I have not seen him since Monday."] },
        { cue: "when?", prompt: "when / you / start / your course", answers: ["When did you start your course?"] },
        { cue: "always", prompt: "I / always / live / here", answers: ["I have always lived here.", "I've always lived here."] },
        { cue: "it’s been", prompt: "it / be / two years / since I last saw her", answers: ["It's been two years since I last saw her.", "It has been two years since I last saw her."] },
        { cue: "how long? · have", prompt: "how long / she / have / that car", answers: ["How long has she had that car?"] },
        { cue: "for", prompt: "he / be / sick / for three days", answers: ["He has been sick for three days.", "He's been sick for three days."] },
        { cue: "in (−)", prompt: "we / not / have / a vacation / in two years", answers: ["We haven't had a vacation in two years.", "We have not had a vacation in two years."] },
        { cue: "all day", prompt: "I / work / all day", answers: ["I have been working all day.", "I've been working all day."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: build the adjective",
      instructions: "Write the adjective and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "-al", prompt: "music →", answers: ["musical"] },
        { cue: "-al", prompt: "politics →", answers: ["political"] },
        { cue: "-al", prompt: "electricity →", answers: ["electrical"] },
        { cue: "-able", prompt: "comfort →", answers: ["comfortable"] },
        { cue: "-able", prompt: "rely →", answers: ["reliable"] },
        { cue: "un- -able", prompt: "believe (opposite) →", answers: ["unbelievable"] },
        { cue: "-ful", prompt: "use →", answers: ["useful"] },
        { cue: "-less", prompt: "pain (no pain) →", answers: ["painless"] },
        { cue: "-y", prompt: "cloud →", answers: ["cloudy"] },
        { cue: "-ous", prompt: "danger →", answers: ["dangerous"] },
        { cue: "-ive", prompt: "create →", answers: ["creative"] },
        { cue: "-ive", prompt: "attract →", answers: ["attractive"] }
      ]
    },

    { type: "part", n: "11", icon: "pencil", title: "Writing", text: "My life in numbers." },

    {
      type: "write", label: "writing · my life in numbers", sticker: "pencil",
      title: "My life in numbers",
      instructions: "Write <b>80–100 words</b> about you: how long you’ve lived, known, had and been doing things. Use <b>for</b>, <b>since</b>, <b>have been + -ing</b> and at least <b>3 adjectives</b> from the lesson.",
      words: ["useful", "reliable", "comfortable", "peaceful", "unforgettable", "enjoyable", "careful", "fashionable", "personal", "traditional"],
      checks: [
        { label: "for … (a period)", pattern: "\\bfor\\s+(\\w+\\s+)?(year|years|month|months|week|weeks|day|days|hour|hours|ages|a long time|a while)\\b" },
        { label: "since … (a start point)", pattern: "\\bsince\\b" },
        { label: "have / has been + -ing (2 times)", pattern: "\\b(have|has|'ve|’ve|'s|’s)\\s+been\\s+\\w+ing\\b", min: 2 },
        { label: "3+ adjectives from the list (they light up)", words: 3 },
        { label: "80+ words", pattern: "\\b[A-Za-z’']+\\b", min: 80 }
      ],
      sample: "I’ve lived in Kyiv all my life, and we’ve been living in the same apartment since I was five. It’s small but very comfortable. I’ve known my best friend Emma for ten years — she’s the most reliable person I know. I’ve been learning English since second grade, and I’ve been preparing for the NMT for a few months. I’ve had my phone for two years; it’s still useful, but the battery is useless now! I haven’t been on vacation in two years, so this summer has to be unforgettable."
    },

    { type: "part", n: "12", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
