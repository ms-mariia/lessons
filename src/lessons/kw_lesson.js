const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "next-year-egu24-25-evu73",
  kicker: "will be doing · will have done · when I do · compound nouns",
  titleHTML: 'This time <em>next year</em>',
  title: "This time next year",
  subtitle: "Where will you be, what will you be doing — and what will you have done by then? Plus when, if, as soon as … and words made of two words.",
  stickers: ["hourglass", "rocket"],
  confetti: ["hourglass", "rocket", "star", "sparkles", "calendar"],

  sections: [

    /* ======================= LESSON 1 ======================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Back in the day — the traps." },

    {
      type: "mcq", label: "review · last time", sticker: "repeat",
      title: "Back in the day: quick check",
      instructions: "Eight sentences from last time. Choose the right answer.",
      items: [
        { q: "I ___ play the piano, but I stopped when I was twelve.", options: ["use to", "used to", "was used to"], answer: 1 },
        { q: "___ you use to walk to school?", options: ["Did", "Were", "Used"], answer: 0 },
        { q: "There ___ be a bookstore on this corner.", options: ["use to", "was used to", "used to"], answer: 2 },
        { q: "Her eyes were red. She ___ .", options: ["had been crying", "has been crying", "was cried"], answer: 0 },
        { q: "We ___ for twenty minutes when the bus finally came.", options: ["were waiting", "had been waiting", "have been waiting"], answer: 1 },
        { q: "I can’t talk now — I ___ lunch.", options: ["have", "’ve got", "’m having"], answer: 2 },
        { q: "My parents never ___ me stay out late.", options: ["let", "allowed", "made to"], answer: 0 },
        { q: "My grandpa is ___ . He doesn’t work any more.", options: ["elderly", "retired", "middle-aged"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. What will be happening later?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "Later today, this time tomorrow",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A bakery on a town square" src="${IMG("bakery.jpg")}"><figcaption><b>A · the bakery, 7 a.m.</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Two people walking across a field in the morning mist" src="${IMG("fog.jpg")}"><figcaption><b>B · sunrise, 6 a.m.</b><small>Photo: Abdul Momin · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: The bakery opens at 7. At 4 a.m. tomorrow, what <b>will</b> the bakers <b>be doing</b>? By 9 a.m., what <b>will</b> they <b>have sold</b>?</li>
          <li>B: The two men are going to work in the field. What <b>will</b> they <b>be doing</b> at noon? By evening, what <b>will</b> they <b>have done</b>?</li>
          <li>And you: what <b>will</b> you <b>be doing</b> at this time tomorrow?</li>
          <li>What do you hope you <b>will have done</b> by the end of this year?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "hourglass", title: "In the middle — or finished?", text: "English Grammar in Use · Unit 24 A–D" },

    {
      type: "rule", label: "grammar · will be doing / will have done", sticker: "hourglass",
      title: "will be + -ing vs will have + V3",
      html: `
        <div class="ff">
          <div><b class="t">A · one picture, three times</b>Now people are standing in line for the movie.<br><i>In half an hour the theater <b>will be</b> full. Everyone <b>will be watching</b> the movie.<br>Three hours from now it <b>will be</b> empty. The movie <b>will have finished</b>. Everyone <b>will have gone</b> home.</i></div>
          <div><b class="t">B · will be doing = in the middle of it</b><i>This time next week I’<b>ll be lying</b> on the beach.<br>Don’t call between 7 and 8 — we’<b>ll be eating</b>.</i><br>Compare: <i>Let’s wait for Liz, and then we’<b>ll eat</b>.</i> (a decision, a whole action)<br><i>At 10 yesterday she <b>was working</b> · now she <b>is working</b> · at 10 tomorrow she <b>will be working</b>.</i></div>
          <div><b class="t">C · will be doing = planned, it will happen</b><i>Later in the show <b>I’ll be talking</b> to a famous chef.<br>The team’s star player is injured and <b>won’t be playing</b> on Saturday.</i><br>Here <b>will be doing</b> ≈ <b>will do</b> / <b>going to do</b>. Polite questions: <i><b>Will you be using</b> the car tonight?</i></div>
          <div><b class="t">D · will have done = finished before a future time</b><i>Sally leaves at 8:30. At 9 she won’t be home — she’<b>ll have gone</b> to work.<br>We’re late. The movie <b>will</b> already <b>have started</b> by the time we get there.</i><br><i>They’ve been married for 24 years. Next year they’<b>ll have been married</b> for 25 years.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · Mia’s Monday", sticker: "clock",
      title: "Where will Mia be?",
      instructions: "Mia’s Monday never changes: she leaves home at <b>7:30</b>, school starts at <b>8:15</b>, lunch is <b>12:30–1:00</b>, school ends at <b>3:30</b> and she gets home at <b>4:00</b>. Choose the sentence that is true.",
      items: [
        { q: "At <b>7:15</b> on Monday …", options: ["she’ll have left home.", "she’ll be having breakfast.", "she’ll be sitting in class."], answer: 1 },
        { q: "At <b>8:00</b> on Monday …", options: ["she’ll have left home.", "she’ll be leaving home.", "school will have started."], answer: 0 },
        { q: "At <b>10:00</b> on Monday …", options: ["she’ll be starting school.", "she’ll be sitting in class.", "she’ll have gone home."], answer: 1 },
        { q: "At <b>12:45</b> on Monday …", options: ["she’ll be having lunch.", "she’ll have finished lunch.", "she’ll have lunch."], answer: 0 },
        { q: "At <b>1:30</b> on Monday …", options: ["she’ll be having lunch.", "she’ll have finished lunch.", "she’ll have gone home."], answer: 1 },
        { q: "At <b>5:00</b> on Monday …", options: ["she’ll be leaving school.", "she’ll have finished school.", "she won’t have got home."], answer: 1 }
      ]
    },

    {
      type: "gapfill", label: "grammar · put the verb in", sticker: "pencil",
      title: "will be (do)ing or will have (done)?",
      instructions: "Write the verb in the right form. Short forms (’ll) are fine.",
      items: [
        { text: "Don’t call me between 6 and 7. I [[’ll be driving|will be driving|'ll be driving // drive]] home then.", why: "in the middle of it → will be + -ing" },
        { text: "The concert starts at 8 and lasts two hours. By 10:30 it [[will have finished|’ll have finished|'ll have finished // finish]].", why: "finished before 10:30 → will have + V3" },
        { text: "Next month my parents [[will have been|’ll have been|'ll have been // be]] married for twenty years.", why: "will have been + for …" },
        { text: "Look for me at the station — I [[’ll be wearing|will be wearing|'ll be wearing // wear]] a red jacket.", why: "will be + -ing: what you will see then" },
        { text: "I’m reading a book a week. By the end of the year I [[will have read|’ll have read|'ll have read // read]] fifty books.", why: "a total by a future time → will have + V3" },
        { text: "[[Will you be using|will you be using // you / use]] your laptop tonight? Can I borrow it?", why: "polite question about plans → Will you be + -ing?" },
        { text: "The team’s best player is sick, so he [[won’t be playing|will not be playing|won't be playing // not / play]] on Saturday.", why: "a planned event → won’t be + -ing" },
        { text: "Hurry up! The movie [[will have started|’ll have started|'ll have started // start]] by the time we get there.", why: "by the time … → will have + V3" }
      ]
    },

    { type: "part", n: "03", icon: "rocket", title: "Time capsule", text: "🆕 Mini-game · put the future in order" },

    {
      type: "capsule", label: "🆕 mini-game · time capsule", sticker: "rocket",
      title: "Seal the time capsule",
      instructions: "Drag each prediction to the right moment on the timeline. <b>Two predictions are wrong English</b> — leave them in the box. Press <b>Check</b>, then <b>say</b> each sentence into the mic. If the mic can’t hear you, your teacher presses ✓.",
      extra: ["I’ll have arrive at school.", "We’ll be knowing the results."],
      items: [
        { when: "Tomorrow · 7:50 a.m.", note: "The bus leaves at 7:30. The trip takes 40 minutes.", answer: "I’ll be sitting on the bus.", say: "I’ll be sitting on the bus.", keys: ["be sitting on the bus", "be on the bus"] },
        { when: "Tomorrow · 9:00 a.m.", note: "The bus gets to school at 8:10.", answer: "I’ll have arrived at school.", say: "I’ll have arrived at school.", keys: ["have arrived at school", "have gotten to school", "have got to school"] },
        { when: "Tonight · 8:30 p.m.", note: "Our family dinner is from 8 to 9. Don’t call!", answer: "We’ll be having dinner.", say: "Don’t call — we’ll be having dinner.", keys: ["be having dinner", "be eating dinner", "be eating"] },
        { when: "Saturday · 3:00 p.m.", note: "The game is from 2:00 to 4:00.", answer: "We’ll be playing basketball.", say: "We’ll be playing basketball.", keys: ["be playing basketball"] },
        { when: "Saturday · 6:00 p.m.", note: "The game ends at 4:00.", answer: "The game will have finished.", say: "The game will have finished.", keys: ["have finished", "have ended"] },
        { when: "Next June", note: "Mom and Dad got married in June 2002.", answer: "They’ll have been married for 25 years.", say: "They’ll have been married for 25 years.", keys: ["have been married for 25 years", "have been married for twenty five years", "have been married for twenty-five years"] },
        { when: "This time next year", note: "Exams end in June. Summer vacation: July and August.", answer: "I’ll be lying on a beach.", say: "This time next year I’ll be lying on a beach.", keys: ["be lying on a beach", "be lying on the beach"] },
        { when: "By 2031", note: "College starts in 2027 and takes four years.", answer: "I’ll have graduated from college.", say: "By 2031 I’ll have graduated from college.", keys: ["have graduated from college", "have graduated", "have finished college"] }
      ]
    },

    { type: "part", n: "04", icon: "key", title: "When I do, if I do", text: "English Grammar in Use · Unit 25 A–C" },

    {
      type: "rule", label: "grammar · time clauses", sticker: "key",
      title: "No will after when, if, as soon as …",
      html: `
        <div class="ff">
          <div><b class="t">A · when I do (not when I will do)</b>Amy is on a train: <i>“I’ll call you again later <b>when I arrive</b>.”</i> (not <s>when I will arrive</s>)<br><i>We’ll go out <b>when it stops</b> raining. · Don’t forget to lock the door <b>when you go</b> out.</i><br>The same after <b>while · before · after · as soon as · until / till</b>: <i>What are you going to do <b>while I’m</b> away? · Wait here <b>until I come</b> back.</i></div>
          <div><b class="t">B · when I’ve done = finished first</b><i>Can I have the book <b>when you’ve finished</b> with it?<br><b>When I’ve called</b> Kate, we can go out.</i> (first the call, then we go)<br>Same time → present simple: <i><b>When I call</b> Kate, I’ll ask her about the party.</i><br>Both OK: <i>I’ll come <b>as soon as I finish / I’ve finished</b>.</i></div>
          <div><b class="t">C · if = maybe · when = for sure</b><i>I’ll be angry <b>if it happens</b> again. (not <s>if it will happen</s>)<br>Hurry up! <b>If we don’t</b> hurry, we’ll be late.</i><br><i>I might go out later. <b>If</b> I go out, I’ll get some bread.<br>I’m going out later. <b>When</b> I go out, I’ll get some bread.</i></div>
          <div><b class="t">remember</b>main part → future: <b>I’ll call</b> / <b>we can go</b><br>when / if / until … part → <b>present</b> (I do / I’ve done)<br><i>I wonder where I’ll be <b>when I’m 40</b>.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · which is correct?", sticker: "key",
      title: "Present or will?",
      instructions: "Choose the correct form.",
      items: [
        { q: "Text me as soon as you ___ home.", options: ["get", "will get"], answer: 0 },
        { q: "I want to finish this before my parents ___ back.", options: ["will come", "come"], answer: 1 },
        { q: "When she comes, I ___ some tea.", options: ["make", "’ll make"], answer: 1 },
        { q: "Don’t cross the street until the light ___ green.", options: ["turns", "will turn"], answer: 0 },
        { q: "Mason wants to be a pilot when he ___ up.", options: ["will grow", "grows"], answer: 1 },
        { q: "You’ll feel better after you ___ some sleep.", options: ["’ve had", "’ll have"], answer: 0 },
        { q: "We ___ disappointed if they don’t come.", options: ["are", "will be"], answer: 1 },
        { q: "If the weather ___ nice on Sunday, let’s go hiking.", options: ["is", "will be"], answer: 0 }
      ]
    },

    {
      type: "gapfill", label: "grammar · when or if?", sticker: "pencil",
      title: "When or if?",
      instructions: "Write <b>when</b> (sure) or <b>if</b> (maybe).",
      items: [
        { text: "Be careful! You’ll hurt yourself [[if]] you fall.", why: "maybe you’ll fall → if" },
        { text: "I’m going to the store. [[If]] you need anything, text me.", why: "maybe you need something → if" },
        { text: "I’m away this week. I’ll call you [[when]] I get back.", why: "I will get back for sure → when" },
        { text: "[[If]] I don’t see you tomorrow, have a great weekend!", why: "maybe I won’t see you → if" },
        { text: "The movie ends at 10. [[When]] it finishes, I’m going to bed.", why: "it will finish for sure → when" },
        { text: "We can eat at home or, [[if]] you prefer, we can go out.", why: "maybe you prefer → if" }
      ]
    },

    {
      type: "rephrase", label: "grammar · finish the sentence", sticker: "chat",
      title: "What do you say?",
      instructions: "Read the situation. Finish the sentence with the words in the dark box. Use the <b>present</b> after when / until / before / as soon as.",
      items: [
        { prompt: "It’s raining hard. You and a friend don’t want to get wet. “Let’s wait until …”", key: "IT / STOP RAINING", answers: ["Let's wait until it stops raining.", "until it stops raining", "Let's wait till it stops raining."] },
        { prompt: "It’s going to get dark soon. You want to leave before that. “I’d better go now before …”", key: "IT / GET DARK", answers: ["I'd better go now before it gets dark.", "before it gets dark", "I had better go now before it gets dark."] },
        { prompt: "Your friend is thinking about buying your bike. “Let me know as soon as …”", key: "YOU / DECIDE", answers: ["Let me know as soon as you decide.", "Let me know as soon as you've decided.", "Let me know as soon as you have decided.", "as soon as you decide", "as soon as you've decided"] },
        { prompt: "Someone was very rude to you. You want an apology. “I won’t speak to him until …”", key: "HE / APOLOGIZE", answers: ["I won't speak to him until he apologizes.", "I won't speak to him until he's apologized.", "I won't speak to him until he has apologized.", "until he apologizes", "until he's apologized", "until he has apologized"] }
      ]
    },

    { type: "part", n: "05", icon: "speech", title: "Your future", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · the future", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "⏰", short: "tomorrow", q: "What <b>will</b> you <b>be doing</b> at this time tomorrow? And at 10 p.m.?" },
        { icon: "🏖️", short: "next July", q: "Where <b>will</b> you <b>be</b> and what <b>will</b> you <b>be doing</b> this time next July?" },
        { icon: "🎓", short: "by 25", q: "What do you think you <b>will have done</b> by the time you’re 25?" },
        { icon: "📚", short: "this year", q: "How many books <b>will</b> you <b>have read</b> by the end of this year? Be honest!" },
        { icon: "🏠", short: "when I…", q: "Finish it: “<b>When I finish school</b>, I …” — and “<b>As soon as I</b> get some money, I …”" },
        { icon: "🌧️", short: "if…", q: "Finish it: “<b>If</b> it rains this weekend, I …” — “<b>If</b> I don’t pass the exam, I …”" },
        { icon: "📱", short: "tonight", q: "<b>Will</b> you <b>be using</b> your phone tonight? What for?" },
        { icon: "🔮", short: "10 years", q: "Ten years from now: what <b>will</b> you <b>be doing</b>? Where <b>will</b> you <b>be living</b>?" }
      ]
    },

    { type: "part", n: "06", icon: "stopwatch", title: "Speed", text: "Future forms — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "in the middle", prompt: "this time tomorrow / I / fly / to Rome", answers: ["This time tomorrow I'll be flying to Rome.", "This time tomorrow I will be flying to Rome.", "This time tomorrow, I'll be flying to Rome."] },
        { cue: "finished", prompt: "by 9 p.m. / I / finish / my homework", answers: ["By 9 p.m. I'll have finished my homework.", "By 9 p.m. I will have finished my homework.", "By 9 p.m., I'll have finished my homework."] },
        { cue: "don’t call", prompt: "don’t call at 7 / we / eat", answers: ["Don't call at 7. We'll be eating.", "Don't call at 7, we'll be eating.", "Don't call at 7 - we'll be eating.", "Don't call at 7. We will be eating."] },
        { cue: "polite ?", prompt: "you / use / the car / tonight", answers: ["Will you be using the car tonight?"] },
        { cue: "− planned", prompt: "she / not / play / on Saturday", answers: ["She won't be playing on Saturday.", "She will not be playing on Saturday."] },
        { cue: "by the time", prompt: "the movie / start / by the time we get there", answers: ["The movie will have started by the time we get there.", "The movie will already have started by the time we get there.", "The movie'll have started by the time we get there."] },
        { cue: "for", prompt: "next year / they / be married / for 30 years", answers: ["Next year they'll have been married for 30 years.", "Next year they will have been married for 30 years.", "Next year, they'll have been married for 30 years."] },
        { cue: "when", prompt: "I / call you / when / I / arrive", answers: ["I'll call you when I arrive.", "I will call you when I arrive."] },
        { cue: "as soon as", prompt: "I / tell you / as soon as / I / know", answers: ["I'll tell you as soon as I know.", "I will tell you as soon as I know."] },
        { cue: "until", prompt: "wait here / until / I / come back", answers: ["Wait here until I come back.", "Wait here till I come back."] },
        { cue: "if", prompt: "if / we / not / hurry / we / be late", answers: ["If we don't hurry, we'll be late.", "If we do not hurry, we will be late.", "If we don't hurry we'll be late."] },
        { cue: "after", prompt: "you / feel better / after / you / have / some sleep", answers: ["You'll feel better after you've had some sleep.", "You'll feel better after you have some sleep.", "You will feel better after you have had some sleep.", "You'll feel better after you have had some sleep."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: one form at a time",
      instructions: "Write the verb form and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "in the middle", prompt: "At 10 tomorrow I ___ . (work)", answers: ["will be working", "'ll be working"] },
        { cue: "finished", prompt: "By Friday I ___ the book. (finish)", answers: ["will have finished", "'ll have finished"] },
        { cue: "go", prompt: "At 9 she won’t be home. She ___ to work. (go)", answers: ["will have gone", "'ll have gone"] },
        { cue: "when", prompt: "I’ll text you when I ___ . (arrive)", answers: ["arrive"] },
        { cue: "until", prompt: "Wait until the light ___ green. (turn)", answers: ["turns"] },
        { cue: "if", prompt: "If it ___ tomorrow, we’ll stay home. (rain)", answers: ["rains"] },
        { cue: "after", prompt: "Call me after you ___ the email. (read · finished)", answers: ["'ve read", "have read", "read"] },
        { cue: "planned", prompt: "He’s injured. He ___ tomorrow. (not play)", answers: ["won't be playing", "will not be playing"] },
        { cue: "polite ?", prompt: "___ you ___ the printer later? (use)", answers: ["Will be using", "will be using"] },
        { cue: "total", prompt: "By 30 I ___ five countries. (visit)", answers: ["will have visited", "'ll have visited"] },
        { cue: "sure", prompt: "___ I go out, I’ll buy some bread. (I’m going out later)", answers: ["When"] },
        { cue: "maybe", prompt: "___ you need help, call me. (maybe)", answers: ["If"] }
      ]
    },

    /* ======================= LESSON 2 ======================= */
    { type: "part", n: "07", icon: "repeat", title: "Lesson 2 · Last time…", text: "Will be doing, will have done, when I do." },

    {
      type: "mcq", label: "review · lesson 1", sticker: "repeat",
      title: "Do you remember?",
      instructions: "Six quick ones from last lesson. Choose the right answer.",
      items: [
        { q: "Don’t call at 8 — we ___ dinner.", options: ["’ll have", "’ll be having", "’ll have had"], answer: 1 },
        { q: "The party starts at 9. If you come at 11, most people ___ .", options: ["will be leaving", "will have left", "will leave"], answer: 1 },
        { q: "I’ll call you when I ___ .", options: ["will land", "land", "’ll have landed"], answer: 1 },
        { q: "Next year we ___ friends for ten years.", options: ["will be", "will have been", "are"], answer: 1 },
        { q: "___ it rains tomorrow, the game will be canceled. (maybe)", options: ["When", "If", "Until"], answer: 1 },
        { q: "Can I borrow the book when you ___ it?", options: ["’ll finish", "’ve finished", "will have finished"], answer: 1 }
      ]
    },

    { type: "part", n: "08", icon: "scissors", title: "Two words, one idea", text: "English Vocabulary in Use · Unit 73 A–D" },

    {
      type: "rule", label: "vocabulary · compound nouns", sticker: "scissors",
      title: "Compound nouns",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="An empty old-style barber shop with two chairs and mirrors" src="${IMG("barber.jpg")}"><figcaption><b>a hair + a cut = a haircut</b><small>Photo: Wilfredor · CC0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <div class="ff">
          <div><b class="t">A · two words → a new idea</b><b>ice hockey</b> = hockey on ice · <b>public transportation</b> = buses and trains for everyone · a <b>campsite</b> = a place for camping · a <b>babysitter</b> looks after kids when parents go out · <b>income tax</b> = money you pay the government from your income · your <b>mother tongue</b> = your first language · a <b>travel agent</b> plans trips for you · a <b>filmmaker</b> makes movies · a <b>period</b> (UK full stop) ends a sentence · a <b>haircut</b>: <i>That boy needs a haircut.</i></div>
          <div><b class="t">more you can see</b>a <b>hairdresser</b> · a <b>hairdryer</b> · a <b>wheelchair</b> · <b>toothpaste</b> · a <b>toothbrush</b> · a <b>DJ</b> (disc jockey) · a <b>chest of drawers</b> · <b>sunglasses</b> · <b>earrings</b> · <b>traffic lights</b> · a <b>crossroads</b> · an <b>ATM</b> (UK cashpoint)</div>
          <div><b class="t">B · one word or two?</b>one word: <b>wheelchair</b> · with a hyphen: <b>T-shirt</b> · two words (most of them): <b>credit card, bus stop</b>. Not sure? Check a dictionary.</div>
          <div><b class="t">C · stress</b>usually on the <b>first</b> part: <b>HAIR</b>cut · <b>IN</b>come tax · <b>TOOTH</b>paste<br>sometimes on the second: public trans<b>POR</b>tation<br><b class="t" style="margin-top:6px">D · one word, many compounds</b><b>air</b>port · <b>air</b>line · <b>air</b>craft · <b>bus</b> driver · <b>bus</b> stop · <b>bus</b> station · ID <b>card</b> · credit <b>card</b> · birthday <b>card</b></div>
        </div>`
    },

    {
      type: "sort", label: "vocabulary · group them", sticker: "scissors",
      title: "Put them in groups",
      instructions: "Drag each compound to its group — or tap a word, then tap a box.",
      categories: [
        { name: "roads", words: ["traffic lights", "crossroads", "bus stop"] },
        { name: "money", words: ["income tax", "ATM", "credit card"] },
        { name: "hair", words: ["haircut", "hairdryer"] },
        { name: "jobs", words: ["travel agent", "babysitter"] },
        { name: "air travel", words: ["airline", "aircraft"] }
      ]
    },

    {
      type: "match", label: "vocabulary · which word?", sticker: "search",
      title: "What is it?",
      instructions: "Drag each compound to its definition — or tap a word, then tap a gap.",
      pairs: [
        ["toothpaste", "you clean your teeth with it"],
        ["a chest of drawers", "furniture where you keep clothes"],
        ["a DJ", "plays music on the radio or at parties"],
        ["an ID card", "has your name and photo and shows who you are"],
        ["your mother tongue", "the first language you learn as a child"],
        ["ice hockey", "a game played on ice with sticks"],
        ["a period", "the dot at the end of a sentence"],
        ["a credit card", "a card you pay with"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · complete it", sticker: "pencil",
      title: "One compound in each gap",
      instructions: "Complete each sentence with a compound noun from this lesson.",
      items: [
        { text: "I got some cash from the [[ATM]] next to the bank.", why: "ATM (UK cashpoint)" },
        { text: "We booked our trip to Mexico through a [[travel agent]].", why: "travel agent" },
        { text: "We stayed at a nice [[campsite]] by the lake, but our tent was too small.", why: "campsite = a place for camping" },
        { text: "Grandpa can’t walk now, so he uses a [[wheelchair]].", why: "wheelchair — one word" },
        { text: "My parents went out and found a [[babysitter]] for my little brother.", why: "babysitter" },
        { text: "It was so bright and sunny that I had to wear [[sunglasses]].", why: "sunglasses — always plural" }
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 style · words in a text", sticker: "clipboard",
      title: "A letter to my future self",
      instructions: "Read the text and choose the right answer for each gap (A–D). ⏱ 4 minutes.",
      items: [
        { q: "Dear future me, when you ___ this letter, you will be 25.", options: ["A will read", "B read", "C are reading", "D will have read"], answer: 1 },
        { q: "I hope you ___ from college by then.", options: ["A will graduate", "B are graduating", "C will have graduated", "D graduated"], answer: 2 },
        { q: "Maybe you ___ in another country — maybe in Canada?", options: ["A will be living", "B will have lived", "C live", "D are lived"], answer: 0 },
        { q: "I bet you still get your ___ at the same salon on our street.", options: ["A hairdryer", "B haircut", "C hairdresser", "D cutting hair"], answer: 1 },
        { q: "Don’t forget your ___ — English is great, but you should speak Ukrainian with your kids!", options: ["A mother tongue", "B home language word", "C mother speech", "D native tongue word"], answer: 0 },
        { q: "Open the next letter ___ you turn 30.", options: ["A if", "B when", "C until", "D while"], answer: 1 }
      ]
    },

    { type: "part", n: "09", icon: "speech", title: "Over to you", text: "Spin it — compound nouns and plans." },

    {
      type: "wheel", label: "speaking · compounds & future", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "💇", short: "haircut", q: "When did you last get a <b>haircut</b>? Will you <b>be getting</b> a new style soon?" },
        { icon: "🚌", short: "transport", q: "Is <b>public transportation</b> good in your city? How will it have changed in ten years?" },
        { icon: "✈️", short: "airline", q: "Which <b>airport</b> or <b>airline</b> have you used? Where will you be flying next?" },
        { icon: "🗣️", short: "tongue", q: "What is your <b>mother tongue</b>? How many languages will you have learned by 30?" },
        { icon: "👶", short: "babysitter", q: "Have you ever been a <b>babysitter</b>? Would you like to be one?" },
        { icon: "🎧", short: "DJ", q: "If you were a <b>DJ</b> at a party, what would you play first?" },
        { icon: "💳", short: "cards", q: "What’s in your wallet: an <b>ID card</b>, a <b>credit card</b>, a <b>birthday card</b>…?" },
        { icon: "🏕️", short: "campsite", q: "Would you rather stay at a <b>campsite</b> or a hotel? Why?" }
      ]
    },

    { type: "part", n: "10", icon: "stopwatch", title: "Speed", text: "Compounds and future forms — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve answers, twice each",
      instructions: "Write the compound noun (or the full sentence) and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "teeth", prompt: "you clean your teeth with it + a brush", answers: ["toothpaste", "a toothbrush", "toothbrush"] },
        { cue: "eyes", prompt: "you wear them when it’s sunny", answers: ["sunglasses"] },
        { cue: "money", prompt: "you get cash from it (US)", answers: ["an ATM", "ATM"] },
        { cue: "job", prompt: "she plans your vacation", answers: ["a travel agent", "travel agent"] },
        { cue: "job", prompt: "he looks after kids for an evening", answers: ["a babysitter", "babysitter"] },
        { cue: "road", prompt: "red, yellow, green", answers: ["traffic lights", "a traffic light", "traffic light"] },
        { cue: "hair", prompt: "you dry your hair with it", answers: ["a hairdryer", "hairdryer"] },
        { cue: "air", prompt: "a company like Delta or KLM", answers: ["an airline", "airline"] },
        { cue: "language", prompt: "your first language", answers: ["mother tongue", "your mother tongue", "my mother tongue"] },
        { cue: "future", prompt: "this time next week / I / lie / on a beach", answers: ["This time next week I'll be lying on a beach.", "This time next week I will be lying on a beach.", "This time next week, I'll be lying on a beach."] },
        { cue: "future", prompt: "by June / I / pass / all my exams", answers: ["By June I'll have passed all my exams.", "By June I will have passed all my exams.", "By June, I'll have passed all my exams."] },
        { cue: "when", prompt: "I / buy / a new phone / when / I / save / enough money", answers: ["I'll buy a new phone when I save enough money.", "I'll buy a new phone when I've saved enough money.", "I will buy a new phone when I have saved enough money.", "I will buy a new phone when I save enough money."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: finish the compound",
      instructions: "Write the missing word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "air", prompt: "air___ (where planes land)", answers: ["port"] },
        { cue: "bus", prompt: "bus ___ (where you wait)", answers: ["stop"] },
        { cue: "bus", prompt: "bus ___ (the person)", answers: ["driver"] },
        { cue: "card", prompt: "___ card (with your photo)", answers: ["ID", "identity"] },
        { cue: "card", prompt: "___ card (you send it once a year)", answers: ["birthday"] },
        { cue: "tax", prompt: "___ tax (from your salary)", answers: ["income"] },
        { cue: "chair", prompt: "wheel___", answers: ["chair"] },
        { cue: "ice", prompt: "ice ___ (a sport)", answers: ["hockey"] },
        { cue: "hair", prompt: "hair___ (the person who cuts hair)", answers: ["dresser"] },
        { cue: "ear", prompt: "ear___ (jewelry)", answers: ["rings"] },
        { cue: "T", prompt: "a ___-shirt", answers: ["T"] },
        { cue: "film", prompt: "film___ (makes movies)", answers: ["maker"] }
      ]
    },

    { type: "part", n: "11", icon: "pencil", title: "Writing", text: "A letter to my future self." },

    {
      type: "write", label: "writing · future me", sticker: "pencil",
      title: "Dear future me",
      instructions: "Write <b>80–100 words</b>: a letter to yourself in ten years. Use <b>will be + -ing</b> twice, <b>will have + V3</b> twice, one sentence with <b>when / as soon as / until</b> + present, and at least <b>3 compound nouns</b> from the list.",
      words: ["haircut", "airport", "airline", "credit card", "ID card", "travel agent", "public transportation", "mother tongue", "sunglasses", "babysitter", "campsite", "birthday card"],
      checks: [
        { label: "will be + -ing (2 times)", pattern: "\\b(will|['’]ll)\\s+(still\\s+)?be\\s+\\w+ing\\b", min: 2 },
        { label: "will have + V3 (2 times)", pattern: "\\b(will|['’]ll)\\s+(already\\s+)?have\\s+(\\w+ed|been|done|gone|seen|made|had|got|gotten|written|read|met|found|left|taken|bought|built|become|learned|learnt|won|grown|flown|spent|kept|told)\\b", min: 2 },
        { label: "when / as soon as / until + present (no will)", pattern: "\\b(when|as soon as|until|before|after)\\s+(I|you|we|they|he|she|it)\\s+(?!will\\b)\\w+" },
        { label: "no “when I will …”", pattern: "^(?![\\s\\S]*\\b(when|as soon as|until|if)\\s+(I|you|we|they|he|she|it)\\s+will\\b)[\\s\\S]+$" },
        { label: "3+ compound nouns from the list (they light up)", words: 3 },
        { label: "80+ words", pattern: "\\b[A-Za-z’']+\\b", min: 80 }
      ],
      sample: "Dear future me, when you read this letter, you’ll be twenty-six. I hope you’ll have graduated from college and you’ll have found a job you love. Maybe you’ll be working for an airline and flying to new countries every month! I’m sure you’ll still be wearing huge sunglasses. Don’t forget your mother tongue, and speak it with your family. I bet you won’t need public transportation any more because you’ll have bought a car. As soon as you finish reading, call Mom and send Grandma a birthday card. See you soon!"
    },

    { type: "part", n: "12", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
