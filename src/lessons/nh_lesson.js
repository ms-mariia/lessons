const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "dear-dora-egiu31-33-evuel48",
  kicker: "must · should · have to · say · tell · ask",
  titleHTML: 'Dear <em>Dora</em>',
  title: "Dear Dora",
  subtitle: "What you must do, what you should do, what you don’t have to do — and how to say it, tell it and ask it.",
  stickers: ["envelope", "loveletter"],
  confetti: ["envelope", "loveletter", "newspaper", "star", "sparkles"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "00", icon: "rewind", title: "Last time…", text: "Final test traps — quick check" },

    {
      type: "mcq", label: "last time · final test traps", sticker: "rewind",
      title: "Remember these?",
      instructions: "Choose the right answer. These were the tricky ones on the test.",
      items: [
        { q: "Look at those black clouds! It ___ rain.", options: ["’s going to", "will maybe", "might to"], answer: 0 },
        { q: "“The phone is ringing.” “OK, I ___ answer it.”", options: ["’m going to", "’ll", "am answering"], answer: 1 },
        { q: "I’m not sure. I ___ go to the party.", options: ["might", "might to", "will can"], answer: 0 },
        { q: "When I was five, I ___ swim.", options: ["can’t", "couldn’t", "don’t can"], answer: 1 },
        { q: "It’s cold. ___ your jacket!", options: ["Put on", "Put off", "Turn on"], answer: 0 },
        { q: "___ we go to the movies tonight?", options: ["Shall", "Will", "Might"], answer: 0 }
      ]
    },

    { type: "part", n: "01", icon: "envelope", title: "Lesson 1 · You must, you should", text: "must · mustn’t · don’t need to (Essential Grammar in Use, Unit 31) · should (Unit 32)" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "eye",
      title: "Rules and advice",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A huge hot spring with blue, yellow and orange colors, seen from above" src="${IMG("prismatic.jpg")}"><figcaption><b>A · Grand Prismatic Spring, Yellowstone</b><small>Photo: Carsten Steger · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A kitchen sink full of dirty dishes" src="${IMG("sink.jpg")}"><figcaption><b>B</b><small>Photo: W.carter · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: The water here is very, very hot. What can visitors do? What can’t they do?</li>
          <li>B: Whose dishes are these, do you think? What’s a good idea now?</li>
          <li>Who gives you advice at home? Is it good advice?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · must / mustn’t / don’t need to", sticker: "envelope",
      title: "Must, mustn’t, don’t need to",
      html: `
        <div class="ff">
          <div><b class="t">must + verb</b>= I need to do it. The same for everybody: <b>I / you / she / we must go</b><br><i>I’m so hungry. I <b>must eat</b> something.</i><br><i>This song is amazing. You <b>must hear</b> it!</i></div>
          <div><b class="t">past → had to</b>For yesterday, last week… use <b>had to</b> (not <s>must</s>)<br><i>The bus didn’t come, so we <b>had to walk</b> home.</i></div>
          <div><b class="t">mustn’t ⛔</b>= don’t do it! It’s wrong.<br><i>You <b>mustn’t touch</b> the hot water.</i><br><i>I <b>mustn’t forget</b> my keys.</i></div>
          <div><b class="t">don’t need to 🆗</b>= it isn’t necessary (you can, but you don’t have to)<br><i>You <b>don’t need to shout</b>. I can hear you.</i><br><i>I <b>don’t need to go</b> yet. I can stay.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">mustn’t go</b>Stay here! Don’t go.</div>
          <div><b class="t">don’t need to go</b>You can stay — or go. It’s OK.</div>
        </div>
        <p class="note">Never <s>must to go</s>, <s>she musts</s>: <b>must + verb</b>.</p>`
    },

    {
      type: "dragwords", label: "must + verb", sticker: "pencil",
      title: "What must they do?",
      instructions: "Put the verbs in the gaps. <b>Two verbs are extra.</b>",
      extra: ["swim", "sell"],
      items: [
        "My room is a mess. I must [[clean]] it before Mom gets home.",
        "This show is so funny. You must [[watch]] it!",
        "We have a test on Friday. We must [[study]] tonight.",
        "It’s 8:25 and school starts at 8:30. I must [[hurry]]!",
        "Grandma’s birthday is tomorrow. I must [[call]] her.",
        "The dog is hungry. Somebody must [[feed]] him."
      ]
    },

    {
      type: "mcq", label: "must or had to?", sticker: "calendar",
      title: "Now or yesterday?",
      instructions: "Choose <b>must</b> (now / future) or <b>had to</b> (past).",
      items: [
        { q: "It’s late. I ___ go to bed now.", options: ["must", "had to"], answer: 0 },
        { q: "Yesterday there was no bus, so I ___ walk to school.", options: ["must", "had to"], answer: 1 },
        { q: "Last Saturday my brother ___ work all day.", options: ["must", "had to"], answer: 1 },
        { q: "I ___ remember to buy milk on the way home.", options: ["must", "had to"], answer: 0 },
        { q: "The movie was sold out, so we ___ go home.", options: ["must", "had to"], answer: 1 },
        { q: "Your hands are dirty. You ___ wash them before dinner.", options: ["must", "had to"], answer: 0 }
      ]
    },

    {
      type: "sort", label: "mustn’t or don’t need to?", sticker: "thinking",
      title: "Don’t do it — or it’s not necessary?",
      instructions: "Drag each sentence to the right box — or tap a sentence, then tap a box.",
      categories: [
        { name: "mustn’t ⛔ (don’t do it!)", words: ["You mustn’t run near the pool.", "You mustn’t lose your passport.", "I mustn’t be late for the bus.", "We mustn’t forget Mia’s birthday."] },
        { name: "don’t need to 🆗 (not necessary)", words: ["You don’t need to bring food. We have pizza.", "I don’t need to get up early. It’s Sunday!", "You don’t need to call. Just send a text.", "We don’t need to hurry. We have lots of time."] }
      ]
    },

    {
      type: "rule", label: "grammar · should", sticker: "bulb",
      title: "Should = it’s a good idea",
      html: `
        <div class="ff">
          <div><b class="t">should / shouldn’t + verb</b>= a good idea / not a good idea<br><i>You look tired. You <b>should go</b> to bed.</i><br><i>You <b>shouldn’t eat</b> so much candy.</i></div>
          <div><b class="t">I think … should</b><i>I think you <b>should</b> call her.</i><br><b class="t">I don’t think … should</b><i>I <b>don’t think</b> you <b>should</b> go out. It’s too late.</i> <small>(not <s>I think you shouldn’t</s>)</small></div>
          <div><b class="t">Do you think I should … ?</b><i><b>Do you think I should buy</b> these sneakers?</i><br><i>“Shall I tell Mom?” “Yes, I think you <b>should</b>.”</i></div>
          <div><b class="t">ought to = should</b><i>You <b>ought to</b> say sorry.</i> = <i>You should say sorry.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">should 💡</b><i>It’s a good movie. You <b>should</b> see it.</i></div>
          <div><b class="t">must ‼️ (stronger)</b><i>It’s an amazing movie! You <b>must</b> see it!</i></div>
        </div>`
    },

    {
      type: "advice", label: "game · advice column", sticker: "loveletter",
      title: "Dear Dora…",
      instructions: "You are <b>Dora</b>, the advice writer of a teen magazine. Open each letter, choose the best reply (the meaning <b>and</b> the grammar must be right), then read Dora’s advice out loud.",
      items: [
        { from: "Sleepy in Seattle", letter: "I play video games until 2 a.m., and in the morning I can’t open my eyes at school. My teacher is not happy. What can I do?",
          options: ["You should stop playing earlier and go to bed before eleven.", "You should to stop playing earlier.", "You don’t need to sleep. Games are fun!"], answer: 0,
          say: "You should go to bed before eleven.", keys: ["should go to bed", "should stop playing"] },
        { from: "Nervous Noah", letter: "My big piano concert is tomorrow, and I keep forgetting the last part. My stomach hurts when I think about it!",
          options: ["You must practiced today.", "You mustn’t practice today.", "You must practice the last part again today — and you shouldn’t worry so much."], answer: 2,
          say: "You must practice again today.", keys: ["must practice", "must practise"] },
        { from: "Lost in L.A.", letter: "I’m going to a new school next week, and I don’t know anybody there. I’m really shy. Should I just stay quiet?",
          options: ["I think you shouldn’t talk to anybody.", "I don’t think you should stay quiet. Say hi and ask people questions!", "You mustn’t say hi."], answer: 1,
          say: "I don't think you should stay quiet.", keys: ["don't think you should stay quiet", "dont think you should stay quiet"] },
        { from: "Sad Sophie", letter: "I borrowed my sister’s favorite sweater and I spilled juice on it. She doesn’t know yet. Help!",
          options: ["You ought to tell her and say sorry.", "You ought tell her.", "You don’t need to say anything. She won’t see it."], answer: 0,
          say: "You ought to tell her and say sorry.", keys: ["ought to tell her", "should tell her"] },
        { from: "Busy Ben", letter: "I have soccer practice, piano, art club AND a lot of homework. I have no time to see my friends. Do you think I should stop something?",
          options: ["Yes, I think you should stop one club. You mustn’t do everything!", "Yes, I think you should to stop one club.", "No. You must do more clubs."], answer: 0,
          say: "I think you should stop one club.", keys: ["you should stop one club", "should stop one club"] },
        { from: "Worried Will", letter: "My friend’s birthday party is on Saturday. Everybody is going to wear something fancy. I don’t have money for new clothes!",
          options: ["You must buy new clothes.", "You don’t need to buy anything new. Your favorite shirt is fine!", "You mustn’t to go."], answer: 1,
          say: "You don't need to buy anything new.", keys: ["don't need to buy", "dont need to buy", "don't have to buy"] }
      ]
    },

    {
      type: "rephrase", label: "I think … should", sticker: "thinking",
      title: "What do you think?",
      instructions: "Write a sentence with <b>I think … should</b>, <b>I don’t think … should</b> or <b>Do you think I should … ?</b>",
      items: [
        { prompt: "Max has a bad cough. (see a doctor) 👍", key: "I think Max…", answers: ["I think Max should see a doctor.", "I think he should see a doctor."] },
        { prompt: "That jacket is too big for you. (buy it) 👎", key: "I don’t think…", answers: ["I don't think you should buy it.", "I don't think you should buy that jacket."] },
        { prompt: "We have a test tomorrow. (stay up late) 👎", key: "I don’t think…", answers: ["I don't think we should stay up late."] },
        { prompt: "You’re trying on a dress in a store. You ask your friend. (buy?)", key: "Do you think…", answers: ["Do you think I should buy it?", "Do you think I should buy this dress?", "Do you think I should buy the dress?"] },
        { prompt: "You want a pet. You ask your mom. (get a cat?)", key: "Do you think…", answers: ["Do you think I should get a cat?", "Do you think we should get a cat?"] },
        { prompt: "Lily is very good at drawing. (take art classes) 👍", key: "I think Lily…", answers: ["I think Lily should take art classes.", "I think she should take art classes."] }
      ]
    },

    {
      type: "wheel", label: "speaking · advice", sticker: "speech",
      title: "Spin: what should I do?",
      start: "Spin the wheel. Give advice with <b>should / shouldn’t / must / mustn’t / don’t need to</b> — then ask me for advice too.",
      items: [
        { icon: "📱", short: "phone", q: "Your friend is on her phone 8 hours a day. What <b>should</b> she do?" },
        { icon: "🐶", short: "new dog", q: "Your family is getting a dog. What <b>must</b> you do every day? What <b>mustn’t</b> you do?" },
        { icon: "🧳", short: "trip", q: "A friend is visiting your city for the first time. What <b>should</b> she see? What <b>shouldn’t</b> she do?" },
        { icon: "😴", short: "tired", q: "You’re always tired in the morning. What <b>should</b> you change?" },
        { icon: "🏫", short: "school rules", q: "Name three things you <b>mustn’t</b> do at school — and one thing you <b>don’t need to</b> do." },
        { icon: "🎂", short: "party", q: "Your little cousin’s party is on Saturday. Do you think you <b>should</b> help? What <b>should</b> you bring?" },
        { icon: "📚", short: "test", q: "What <b>should</b> students do the night before a big test?" },
        { icon: "💸", short: "money", q: "You want new headphones, but you have no money. What <b>should</b> you do?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 1 speed drill",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "necessary", prompt: "I / must / go / now", answers: ["I must go now."] },
        { cue: "past", prompt: "we / have to / walk / home / yesterday", answers: ["We had to walk home yesterday."] },
        { cue: "don’t do it!", prompt: "you / mustn’t / touch / it", answers: ["You mustn't touch it.", "You must not touch it."] },
        { cue: "not necessary", prompt: "you / need / not / shout", answers: ["You don't need to shout.", "You do not need to shout."] },
        { cue: "good idea", prompt: "you / should / go / to bed", answers: ["You should go to bed."] },
        { cue: "bad idea", prompt: "he / should / not / eat / so much candy", answers: ["He shouldn't eat so much candy.", "He should not eat so much candy."] },
        { cue: "I think 👍", prompt: "you / should / call / her", answers: ["I think you should call her."] },
        { cue: "I think 👎", prompt: "we / should / go out / tonight", answers: ["I don't think we should go out tonight."] },
        { cue: "?", prompt: "you think / I / should / buy / it", answers: ["Do you think I should buy it?"] },
        { cue: "= should", prompt: "you / ought / say / sorry", answers: ["You ought to say sorry."] }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "02", icon: "rewind", title: "Lesson 2 · Last time…", text: "must · mustn’t · don’t need to · should" },

    {
      type: "mcq", label: "last time · lesson 1", sticker: "rewind",
      title: "Quick check",
      instructions: "Choose the right answer.",
      items: [
        { q: "You ___ run in the library. It’s against the rules.", options: ["mustn’t", "don’t need to", "should"], answer: 0 },
        { q: "It’s Saturday! I ___ get up early.", options: ["mustn’t", "don’t need to", "had to"], answer: 1 },
        { q: "Last night there were no buses, so we ___ take a taxi.", options: ["must", "had to", "should"], answer: 1 },
        { q: "I ___ you should go out. It’s raining.", options: ["think", "don’t think", "mustn’t"], answer: 1 }
      ]
    },

    { type: "part", n: "03", icon: "tennis", title: "I have to…", text: "have to / has to / had to (Essential Grammar in Use, Unit 33)" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "tennis",
      title: "What are the rules?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A clay tennis court with red seats" src="${IMG("court.jpg")}"><figcaption><b>C</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>What sport do people play here? What do the players <b>have to</b> do? What can’t they do?</li>
          <li>What time do you <b>have to</b> get up on school days? And on Sundays?</li>
          <li>What did you <b>have to</b> do last weekend?</li>
        </ol>`
    },

    {
      type: "rule", label: "grammar · have to", sticker: "clipboard",
      title: "Have to = it’s necessary",
      html: `
        <div class="ff">
          <div><b class="t">have to / has to + verb</b>I / you / we / they <b>have to</b> · he / she / it <b>has to</b><br><i>I <b>have to</b> wear a uniform at school.</i><br><i>Ava <b>has to</b> get up at six. Practice starts at seven.</i></div>
          <div><b class="t">past → had to</b><i>I was late yesterday. I <b>had to</b> wait for the bus.</i></div>
          <div><b class="t">? and − with do / does / did</b><i>What time <b>do</b> you <b>have to</b> leave?</i><br><i><b>Does</b> Leo <b>have to</b> work on Sundays?</i><br><i>Why <b>did</b> they <b>have to</b> go home early?</i></div>
          <div><b class="t">don’t / doesn’t / didn’t have to 🆗</b>= it isn’t necessary<br><i>It’s a holiday, so I <b>don’t have to</b> get up early.</i><br><i>We <b>didn’t have to</b> wait long — the bus came in two minutes.</i></div>
        </div>
        <div class="vs">
          <div><b class="t">must = my opinion</b><i>It’s a great book. You <b>must</b> read it!</i> <small>(or have to)</small></div>
          <div><b class="t">have to = a fact / a rule</b><i>Jake <b>has to</b> go to the dentist at four.</i> <small>(not my opinion)</small></div>
        </div>`
    },

    {
      type: "dragwords", label: "have to · has to · had to", sticker: "pencil",
      title: "Have, has or had?",
      instructions: "Put <b>have to</b>, <b>has to</b> or <b>had to</b> in the gaps.",
      items: [
        "My eyes aren’t very good. I [[have to]] wear glasses.",
        "My brother is a doctor. He [[has to]] work at night sometimes.",
        "There was no elevator, so we [[had to]] walk to the tenth floor.",
        "In basketball, you [[have to]] throw the ball into the basket.",
        "Ella’s mom isn’t home today, so Ella [[has to]] cook dinner.",
        "I forgot my lunch yesterday, so I [[had to]] buy a sandwich."
      ]
    },

    {
      type: "rephrase", label: "questions with have to", sticker: "question",
      title: "Ask the question",
      instructions: "Write the question. Some are <b>present</b> (do / does) and some are <b>past</b> (did).",
      items: [
        { prompt: "“I have to get up early tomorrow.” — What time…?", key: "What time do you…", answers: ["What time do you have to get up?", "What time do you have to get up tomorrow?"] },
        { prompt: "“Noah had to wait a long time.” — How long…?", key: "How long did…", answers: ["How long did he have to wait?", "How long did Noah have to wait?"] },
        { prompt: "“Mia has to go somewhere.” — Where…?", key: "Where does…", answers: ["Where does she have to go?", "Where does Mia have to go?"] },
        { prompt: "“We had to pay a lot.” — How much…?", key: "How much did…", answers: ["How much did you have to pay?"] },
        { prompt: "“I don’t have to go to school tomorrow.” — Why…?", key: "Why don’t…", answers: ["Why don't you have to go to school tomorrow?", "Why don't you have to go to school?"] }
      ]
    },

    {
      type: "mcq", label: "must or have to?", sticker: "scale",
      title: "Opinion or fact?",
      instructions: "Choose the right answer. Sometimes <b>both</b> are correct!",
      items: [
        { q: "This pizza is amazing. You ___ try it!", options: ["must", "have to", "both are correct"], answer: 2 },
        { q: "Kate won’t be at practice today. She ___ go to the dentist. (a fact)", options: ["must", "has to", "both are correct"], answer: 1 },
        { q: "I didn’t have my key yesterday, so I ___ wait outside.", options: ["must", "had to", "both are correct"], answer: 1 },
        { q: "In this museum you ___ buy a ticket before you go in. (a rule)", options: ["must", "have to", "both are correct"], answer: 2 },
        { q: "Josh is in a hurry. He ___ meet his coach in five minutes.", options: ["must", "has to", "both are correct"], answer: 1 }
      ]
    },

    { type: "part", n: "04", icon: "speech", title: "Say, tell, ask", text: "Talking (Vocabulary in Use Elementary, Unit 48)" },

    {
      type: "rule", label: "vocabulary · say / tell / ask", sticker: "speech",
      title: "Say it, tell me, ask her",
      html: `
        <div class="ff">
          <div><b class="t">say (said – said)</b>report words: <i>She <b>said</b>, “This is horrible!” · He <b>said</b> that he was hungry.</i><br><b>say</b> hello / goodbye / please / thank you / Happy Birthday / Happy New Year / Congratulations!<br>language: <i>How do you <b>say</b> “book” in Spanish?</i></div>
          <div><b class="t">tell (told – told) + a person</b><i>He <b>told me</b> his name.</i> <small>(not <s>said me</s>)</small><br><b>tell</b> someone the time / a story / a joke / your name / your address / your phone number<br><i>Can you <b>tell me</b> where the bus station is?</i></div>
          <div><b class="t">ask = questions</b><i>My sister <b>asked</b> me where I was going.</i><br><b>ask</b> someone the way / the time · <b>ask</b> someone <b>to</b> do something · <b>ask for</b> something<br><i>I <b>asked</b> him <b>to</b> turn off his radio. · She <b>asked for</b> the check.</i></div>
          <div><b class="t">speak · talk · answer · reply</b><b>speak</b> Japanese (languages) · <b>talk to</b> a friend<br><b>answer</b> the phone / the door / a question<br><b>reply to</b> an email / a text</div>
        </div>
        <p class="note">Common mistakes: <s>He said me his name</s> → He <b>told</b> me his name · <s>Can you say me…?</s> → Can you <b>tell</b> me…? · <s>Do you talk Japanese?</s> → Do you <b>speak</b> Japanese?</p>`
    },

    {
      type: "dragwords", label: "say or tell?", sticker: "speech",
      title: "Say or tell?",
      instructions: "Put the right word in each gap. Watch the tense!",
      extra: ["says", "talks"],
      items: [
        "Can you [[tell]] me where the restroom is, please?",
        "She [[told]] me her phone number, but I forgot it.",
        "I [[said]] goodbye and left.",
        "“Please [[tell]] me a story!” the little boy [[said]].",
        "“Sit down, everybody!” the coach [[said]].",
        "Grandpa always [[tells]] funny jokes at dinner."
      ]
    },

    {
      type: "match", label: "verb + words", sticker: "puzzle",
      title: "Which verb goes with it?",
      instructions: "Drag the right ending to each verb — or tap an ending, then tap a gap.",
      pairs: [
        ["say", "Happy Birthday"],
        ["answer", "the door"],
        ["ask for", "the check"],
        ["reply to", "a text"],
        ["tell", "someone a joke"],
        ["talk to", "your best friend"],
        ["ask", "someone to help you"],
        ["speak", "Spanish"]
      ]
    },

    {
      type: "rephrase", label: "what do you say?", sticker: "question",
      title: "What do you say?",
      instructions: "Write what you say. Use <b>say / tell / ask / answer</b>.",
      items: [
        { prompt: "🌳 You want to know the word for “tree” in Spanish.", key: "How do you…", answers: ["How do you say tree in Spanish?", "How do you say 'tree' in Spanish?", "How do you say \"tree\" in Spanish?"] },
        { prompt: "🕒 You want to know the time. (Excuse me, can you…)", key: "Excuse me, can you…", answers: ["Excuse me, can you tell me the time?", "Excuse me, can you tell me the time, please?"] },
        { prompt: "👋 Camp is over. You want to say goodbye to your coach.", key: "I just want to…", answers: ["I just want to say goodbye.", "I just want to say goodbye to you."] },
        { prompt: "📅 You want to know when the concert is. (Can you…)", key: "Can you…", answers: ["Can you tell me when the concert is?", "Can you tell me when the concert is, please?"] },
        { prompt: "📞 The phone is ringing. You’re in the shower. (to your brother)", key: "Can you…", answers: ["Can you answer the phone, please?", "Can you answer the phone?", "Could you answer the phone, please?"] }
      ]
    },

    {
      type: "correct", label: "correct the mistakes", sticker: "detective",
      title: "Fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "He said me his address.", answers: ["He told me his address."] },
        { wrong: "Can you say me where the station is?", answers: ["Can you tell me where the station is?"] },
        { wrong: "Do you talk French?", answers: ["Do you speak French?"] },
        { wrong: "You must to wear a helmet.", answers: ["You must wear a helmet."] },
        { wrong: "She have to get up at six.", answers: ["She has to get up at six."] },
        { wrong: "I didn't had to wait long.", answers: ["I didn't have to wait long."] }
      ]
    },

    {
      type: "wheel", label: "speaking · have to & talking", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "⏰", short: "mornings", q: "What time do you <b>have to</b> get up on school days? Do you <b>have to</b> get up early on Sundays?" },
        { icon: "🧹", short: "chores", q: "What do you <b>have to</b> do at home? What does your brother / sister / mom <b>have to</b> do?" },
        { icon: "🏫", short: "yesterday", q: "What did you <b>have to</b> do yesterday? What <b>didn’t</b> you <b>have to</b> do?" },
        { icon: "😂", short: "joke", q: "<b>Tell</b> me a joke or a funny story. Who <b>tells</b> the best jokes in your family?" },
        { icon: "🗣️", short: "languages", q: "What languages do you <b>speak</b>? How do you <b>say</b> “Thank you” in three languages?" },
        { icon: "📲", short: "texts", q: "Do you always <b>reply to</b> texts fast? Who do you <b>talk to</b> every day?" },
        { icon: "❓", short: "ask", q: "When did you last <b>ask</b> someone <b>for</b> help? What did you <b>ask</b> them <b>to</b> do?" },
        { icon: "🎉", short: "say", q: "When do we <b>say</b> “Congratulations!”, “Happy New Year!” and “Cheers!”?" }
      ]
    },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Lesson 2 speed drill",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "she / have to / get up / at six", answers: ["She has to get up at six."] },
        { cue: "past", prompt: "I / have to / wait / for the bus", answers: ["I had to wait for the bus."] },
        { cue: "−", prompt: "we / have to / go / to school / tomorrow", answers: ["We don't have to go to school tomorrow.", "We do not have to go to school tomorrow."] },
        { cue: "?", prompt: "what time / you / have to / leave", answers: ["What time do you have to leave?"] },
        { cue: "? past", prompt: "why / he / have to / go home", answers: ["Why did he have to go home?"] },
        { cue: "− he", prompt: "Leo / have to / work / on Sundays", answers: ["Leo doesn't have to work on Sundays.", "Leo does not have to work on Sundays."] },
        { cue: "tell", prompt: "she / tell / me / her name (past)", answers: ["She told me her name."] },
        { cue: "say", prompt: "I / say / goodbye (past)", answers: ["I said goodbye."] },
        { cue: "ask", prompt: "I / ask / him / to turn off / the TV (past)", answers: ["I asked him to turn off the TV."] },
        { cue: "language", prompt: "how / you / say / “cat” / in Spanish", answers: ["How do you say cat in Spanish?", "How do you say 'cat' in Spanish?", "How do you say \"cat\" in Spanish?"] }
      ]
    },

    { type: "part", n: "05", icon: "pencil", title: "Writing", text: "Your turn to be Dora" },

    {
      type: "write", label: "writing · an advice letter", sticker: "loveletter",
      title: "Dear Dora… — your reply",
      instructions: "A reader writes: <i>“I want to have a sleepover, but my room is tiny and messy, and my parents are worried about noise.”</i> Write Dora’s reply (<b>6+ sentences</b>) with <b>should</b>, <b>shouldn’t</b>, <b>must</b> or <b>mustn’t</b>, <b>don’t need to / don’t have to</b>, <b>have to</b> and one of <b>tell / ask / say</b>.",
      words: ["should", "shouldn’t", "must", "mustn’t", "don’t need to", "don’t have to", "have to", "has to", "I think", "I don’t think", "ask", "tell", "say", "talk to"],
      checks: [
        { label: "should or shouldn’t", pattern: "\\bshould(n['’]?t| not)?\\b" },
        { label: "must or mustn’t", pattern: "\\bmust(n['’]?t| not)?\\b" },
        { label: "don’t need to / don’t have to", pattern: "\\b(don['’]?t|do not|doesn['’]?t)\\s+(need|have) to\\b" },
        { label: "have to / has to", pattern: "\\b(have|has) to\\b" },
        { label: "ask / tell / say", pattern: "\\b(ask|asks|asked|tell|tells|told|say|says|said)\\b" },
        { label: "no “must to / should to”", pattern: "^(?![\\s\\S]*\\b(must|should|mustn['’]?t|shouldn['’]?t) to\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "Dear Ella, don’t worry — sleepovers are fun! First, you should clean your room. You don’t need to buy anything new. Just put your things away. I think you should talk to your parents and ask them for a time. You have to stop the noise at ten. You mustn’t play loud music at night. Tell your friends the rules before the party! Love, Dora"
    },

    { type: "part", n: "06", icon: "star", title: "My mistakes today", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
