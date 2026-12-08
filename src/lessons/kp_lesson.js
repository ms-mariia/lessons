const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "whats-new-egu7-8-evu71",
  kicker: "present perfect · just · already · yet · noun suffixes",
  titleHTML: 'What’s <em>new?</em>',
  title: "What’s new?",
  subtitle: "Something has happened — and it matters now. Then: build nouns in the suffix factory.",
  stickers: ["newspaper", "phone"],
  confetti: ["newspaper", "zap", "star", "sparkles", "check"],

  sections: [

    /* ======================= LESSON 1 ======================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Warm-up review: prefixes from Word lab." },

    {
      type: "mcq", label: "review · last lesson", sticker: "repeat",
      title: "Remember the lab?",
      instructions: "Eight quick ones. Choose the word with the right prefix.",
      items: [
        { q: "Nobody can swim across the ocean — it’s ___.", options: ["unpossible", "impossible", "dispossible"], answer: 1 },
        { q: "We lost 0–5 again. We’re so ___ this season!", options: ["unlucky", "dislucky", "inlucky"], answer: 0 },
        { q: "I ___ with you — pizza is not a breakfast food.", options: ["misagree", "unagree", "disagree"], answer: 2 },
        { q: "Sorry, I ___ you. I thought you said “seven”.", options: ["disheard", "misheard", "overheard"], answer: 1 },
        { q: "The taxi driver ___ us — $50 for five minutes!", options: ["overcharged", "mischarged", "uncharged"], answer: 0 },
        { q: "Let’s ___ our bags and go to the beach.", options: ["dispack", "unpack", "repack"], answer: 1 },
        { q: "In most states it’s ___ to drive at 14.", options: ["unlegal", "inlegal", "illegal"], answer: 2 },
        { q: "“Buy – bought” is an ___ verb.", options: ["irregular", "unregular", "inregular"], answer: 0 }
      ]
    },

    { type: "part", n: "01", icon: "newspaper", title: "Warm-up", text: "Two photos. What has happened? Have you ever…?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "newspaper",
      title: "Have you ever…?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A huge hot spring with blue, yellow and orange colors, seen from above" src="${IMG("prismatic.jpg")}"><figcaption><b>A · Grand Prismatic Spring, Yellowstone</b><small>Photo: Carsten Steger · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="People skating on an outdoor ice rink in the evening" src="${IMG("rink.jpg")}"><figcaption><b>B · an ice rink</b><small>Photo: Dori · CC BY-SA 3.0 US · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: <b>Have you ever seen</b> a place like this? Is it the most colorful place <b>you’ve ever seen</b>?</li>
          <li>Which national parks or famous places <b>have you been to</b>? Which <b>haven’t you been to yet</b>?</li>
          <li>B: <b>Have you ever skated</b>? How many times <b>have you fallen</b>? 😅</li>
          <li>What <b>have you done</b> this week that you’re proud of? What <b>haven’t you done yet</b>?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "zap", title: "Something has happened", text: "English Grammar in Use · Unit 7 A–B" },

    {
      type: "rule", label: "grammar · present perfect 1", sticker: "zap",
      title: "Past action → result now",
      html: `
        <div class="ff">
          <div><b class="t">form</b><b>have / has + V3</b> (past participle)<br><i>I’ve lost · she’s broken · they’ve gone · it has stopped</i><br>V3 = -ed (finished) or irregular (lost, done, written)</div>
          <div><b class="t">new information</b>Breaking news! Something has just happened:<br><i>Ow! I’<b>ve cut</b> my finger. · There’<b>s been</b> an accident on Main Street.</i></div>
          <div><b class="t">result now</b>The action is past, but we care about <b>now</b>:<br><i>He’<b>s lost</b> his key. (= he doesn’t have it now)<br>I’<b>ve forgotten</b> her name. (= I can’t remember it now)</i></div>
          <div><b class="t">gone vs been</b><b>has gone to</b> = is there now / on the way<br><b>has been to</b> = went and came back<br><i>Mia has gone to Denver. (She’s there.) · Mia has been to Denver. (She’s back.)</i></div>
        </div>`
    },

    {
      type: "rephrase", label: "grammar · what has happened?", sticker: "search",
      title: "Before → now",
      instructions: "Look at the change. Write <b>one sentence</b> in the present perfect with the verb in the dark box.",
      items: [
        { prompt: "My phone was on the table. Now it isn’t there.", key: "DISAPPEAR", answers: ["My phone has disappeared.", "My phone's disappeared."] },
        { prompt: "Last month a pizza cost $12. Now it costs $15.", key: "GO UP", answers: ["The price of pizza has gone up.", "The price has gone up.", "Pizza has gone up.", "The pizza price has gone up."] },
        { prompt: "Leo didn’t have long hair before. Now his hair is long.", key: "GROW", answers: ["Leo has grown his hair.", "Leo's grown his hair.", "Leo has grown long hair.", "Leo's hair has grown."] },
        { prompt: "Her Spanish was weak. Now it’s much better.", key: "IMPROVE", answers: ["Her Spanish has improved.", "Her Spanish has improved a lot."] },
        { prompt: "It was snowing an hour ago. It isn’t snowing now.", key: "STOP", answers: ["It has stopped snowing.", "It's stopped snowing."] },
        { prompt: "I washed my favorite T-shirt. Now it’s too small.", key: "SHRINK", answers: ["My T-shirt has shrunk.", "My favorite T-shirt has shrunk.", "It has shrunk."] }
      ]
    },

    {
      type: "mcq", label: "grammar · gone or been?", sticker: "map",
      title: "Gone or been?",
      instructions: "Is the person <b>there now</b> (gone) or <b>back</b> (been)?",
      items: [
        { q: "Sorry, Jake isn’t here. He’s ___ to the gym. He’ll be back at 8.", options: ["gone", "been"], answer: 0 },
        { q: "Hi! I’ve just ___ to the mall — look at my new sneakers!", options: ["gone", "been"], answer: 1 },
        { q: "Where have you ___? I’ve called you five times!", options: ["gone", "been"], answer: 1 },
        { q: "My parents have ___ to Miami for a week. I’m home alone!", options: ["gone", "been"], answer: 0 },
        { q: "Have you ever ___ to a real concert?", options: ["gone", "been"], answer: 1 },
        { q: "Ella isn’t in class. I think she’s ___ home — she felt sick.", options: ["gone", "been"], answer: 0 }
      ]
    },

    { type: "part", n: "03", icon: "phone", title: "just · already · yet", text: "English Grammar in Use · Unit 7 C–D" },

    {
      type: "rule", label: "grammar · just / already / yet", sticker: "phone",
      title: "Three little time words",
      html: `
        <div class="ff">
          <div><b class="t">just</b>= a short time ago<br>have <b>just</b> + V3<br><i>“Hungry?” “No, I’ve <b>just</b> had lunch.”</i></div>
          <div><b class="t">already</b>= sooner than you expected<br>have <b>already</b> + V3<br><i>“Pay the bill!” “I’ve <b>already</b> paid it.”</i></div>
          <div><b class="t">yet</b>= until now (we expect it to happen)<br><b>? and −</b>, at the <b>end</b><br><i>Has the movie started <b>yet</b>? · I haven’t replied <b>yet</b>.</i></div>
          <div><b class="t">American English 🇺🇸</b>Americans often use the <b>past simple</b> here too:<br><i>I just had lunch. · Did you eat yet? · He already left.</i><br>Both are correct!</div>
        </div>`
    },

    {
      type: "chat", label: "🆕 mini-game · group chat", sticker: "phone",
      title: "Chat with Madison",
      instructions: "Madison is texting you. Tap the <b>best reply</b> — one try per message. Read your reply out loud before you send it!",
      contact: "Madison 🌸", avatar: "🌸",
      end: "Chat finished — press Check. Then read the whole chat out loud: you are both people!",
      items: [
        { them: "heyyy are u hungry? 🍕 we’re ordering pizza", options: ["No thanks, I’ve just had dinner.", "No thanks, I’ve had dinner yet.", "No thanks, I just have dinner."], answer: 0, reply: "ok more for us 😂" },
        { them: "did u see the new episode??", options: ["Not already! No spoilers!", "Not yet! No spoilers!", "Yet not! No spoilers!"], answer: 1, reply: "my lips are sealed 🤐" },
        { them: "don’t forget to send me the project file", options: ["I’ve already sent it! Check your email.", "I’ve sent it already yet!", "I already have send it!"], answer: 0, reply: "omg u’re fast 🙌" },
        { them: "is Ryan still at school?", options: ["No, he’s gone home.", "No, he’s been home.", "No, he has go home."], answer: 0, reply: "ugh I wanted to ask him something" },
        { them: "where were u today?? u weren’t in math", options: ["I’ve been to the dentist. All good now 😁", "I’ve gone to the dentist. All good now 😁", "I’ve went to the dentist. All good now 😁"], answer: 0, reply: "glad ur ok!!" },
        { them: "have u decided about the trip?", options: ["Not yet — I haven’t decided.", "Yes, I haven’t decided yet.", "No, I’ve decided yet."], answer: 0, reply: "tell me tomorrow ok?" },
        { them: "where’s my blue hoodie?? 😭", options: ["Sorry! I’ve lost it… joking, it’s in my bag 😅", "Sorry! I lose it… joking, it’s in my bag 😅", "Sorry! I’ve losed it… joking, it’s in my bag 😅"], answer: 0, reply: "NOT funny 😤😂" },
        { them: "big news: our team has won the final!!! 🏆", options: ["No way! I’ve just seen it online!", "No way! I’ve just saw it online!", "No way! I’ve seen it just online!"], answer: 0, reply: "best day ever 🎉" }
      ]
    },

    { type: "part", n: "04", icon: "map", title: "In my life so far", text: "English Grammar in Use · Unit 8 A–B" },

    {
      type: "rule", label: "grammar · present perfect 2", sticker: "map",
      title: "A period until now",
      html: `
        <div class="ff">
          <div><b class="t">my life (until now)</b><i>Have you <b>ever</b> eaten sushi? · I’ve <b>never</b> been to Canada.<br>She’s read that book <b>three times</b>.</i></div>
          <div><b class="t">the best … ever</b>superlative + <b>I’ve ever</b> + V3<br><i>It’s the most boring movie <b>I’ve ever seen</b>.</i></div>
          <div><b class="t">recently & so far</b><b>recently · in the last few days · so far · since…</b><br><i>Have you heard from Ben <b>recently</b>? · There haven’t been any problems <b>so far</b>.</i></div>
          <div><b class="t">today · this week</b>…when the period is <b>not finished</b>:<br><i>I’ve drunk three cups of coffee <b>today</b>. · Have you seen Tom <b>this morning</b>?</i></div>
        </div>`
    },

    {
      type: "dragwords", label: "grammar · life so far", sticker: "map",
      title: "Complete the answers",
      instructions: "Drag the words into the gaps. <b>Two are extra.</b>",
      extra: ["have gone", "since"],
      items: [
        "“Can you ski?” — “I don’t know. I’ve [[never]] tried.”",
        "This is the best burger I’ve [[ever]] had!",
        "“Is everything OK with the new phone?” — “Yes, no problems [[so far]].”",
        "I’ve had four energy drinks [[today]]. That’s too many!",
        "Have you seen any good movies [[recently]]?",
        "“What’s the book about?” — “No idea. I [[haven’t read]] it.”"
      ]
    },

    { type: "part", n: "05", icon: "star", title: "It’s the first time…", text: "English Grammar in Use · Unit 8 C" },

    {
      type: "rule", label: "grammar · the first time", sticker: "star",
      title: "It’s the first time I’ve…",
      html: `
        <div class="vs">
          <div><b class="t">✓ present perfect</b>It’s the <b>first</b> time I<b>’ve driven</b> a car.<br>This is the <b>second</b> time this <b>has happened</b>.<br>It’s the <b>third</b> time he<b>’s called</b> tonight.</div>
          <div><b class="t">✗ not present simple</b><s>It’s the first time I drive a car.</s><br>= I’ve <b>never</b> driven a car <b>before</b>.<br>= I <b>haven’t</b> driven a car <b>before</b>.</div>
        </div>`
    },

    {
      type: "rephrase", label: "grammar · first time", sticker: "star",
      title: "Say it another way",
      instructions: "Rewrite the sentence. Start with the words in the dark box.",
      items: [
        { prompt: "Zoe has never ridden a horse before.", key: "IT’S THE FIRST TIME", answers: ["It's the first time Zoe has ridden a horse.", "It's the first time she has ridden a horse.", "It's the first time Zoe's ridden a horse.", "It's the first time she's ridden a horse."] },
        { prompt: "It’s the first time I’ve seen snow.", key: "I’VE NEVER", answers: ["I've never seen snow before.", "I have never seen snow before."] },
        { prompt: "My phone has died twice today. (This is the 2nd time.)", key: "THIS IS THE SECOND TIME", answers: ["This is the second time my phone has died today.", "This is the second time my phone has died."] },
        { prompt: "The kids have never seen a giraffe before.", key: "IT’S THE FIRST TIME", answers: ["It's the first time the kids have seen a giraffe.", "It's the first time they have seen a giraffe.", "It's the first time they've seen a giraffe."] },
        { prompt: "Ben hasn’t played tennis before.", key: "BEN HAS NEVER", answers: ["Ben has never played tennis before.", "Ben has never played tennis."] }
      ]
    },

    { type: "part", n: "06", icon: "brain", title: "NMT · tense in a text", text: "Choose A–D, like NMT." },

    {
      type: "mcq", label: "NMT · Task 5 style", sticker: "brain",
      title: "Our robot team",
      instructions: "Read the post and choose the correct option for each gap.",
      items: [
        { q: "Our school robotics team (1) ___ a lot this year.", options: ["A has grown", "B grows", "C was grown", "D is growing up"], answer: 0 },
        { q: "We (2) ___ to three competitions so far, and we won one of them!", options: ["A went", "B have been", "C have gone", "D are going"], answer: 1 },
        { q: "Last month our robot, Bolt, (3) ___ in the state final.", options: ["A has competed", "B competes", "C competed", "D has been competing"], answer: 2 },
        { q: "It’s the first time our school (4) ___ a team to the final.", options: ["A sends", "B is sending", "C has sent", "D sent"], answer: 2 },
        { q: "We haven’t heard the final results (5) ___.", options: ["A already", "B just", "C yet", "D ever"], answer: 2 },
        { q: "Honestly, it’s the best year I’ve (6) ___ had at school.", options: ["A never", "B ever", "C yet", "D just"], answer: 1 }
      ]
    },

    { type: "part", n: "07", icon: "speech", title: "Over to you", text: "Spin — answer — then ask me." },

    {
      type: "wheel", label: "speaking · have you ever…?", sticker: "speech",
      title: "Spin and talk",
      start: "Spin. Answer with the present perfect + one detail in the past simple (when? where? how was it?). Then ask me.",
      items: [
        { icon: "✈️", short: "flying", q: "<b>Have you ever flown</b> somewhere far? Where did you go?" },
        { icon: "🌶️", short: "food", q: "What’s the <b>strangest food you’ve ever eaten</b>?" },
        { icon: "🎬", short: "movie", q: "What’s the <b>best movie you’ve seen recently</b>?" },
        { icon: "🏆", short: "proud", q: "What <b>have you achieved this year</b> that you’re proud of?" },
        { icon: "📵", short: "phone", q: "<b>Have you ever lost</b> your phone? What happened?" },
        { icon: "🗺️", short: "places", q: "Which US state or city <b>haven’t you been to yet</b> but really want to see?" },
        { icon: "🎤", short: "first time", q: "What scary thing <b>have you done</b> in your life? When did you do it? How did you feel?" },
        { icon: "📚", short: "so far", q: "How many books <b>have you read so far</b> this year?" }
      ]
    },

    { type: "part", n: "08", icon: "stopwatch", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Present perfect, fast",
      instructions: "Build the sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "I / lose / my key", answers: ["I've lost my key.", "I have lost my key."] },
        { cue: "just", prompt: "she / just / leave", answers: ["She's just left.", "She has just left."] },
        { cue: "already", prompt: "we / already / eat", answers: ["We've already eaten.", "We have already eaten."] },
        { cue: "− yet", prompt: "I / not / finish / yet", answers: ["I haven't finished yet.", "I have not finished yet."] },
        { cue: "? yet", prompt: "you / do / the homework / yet", answers: ["Have you done the homework yet?"] },
        { cue: "ever", prompt: "you / ever / be / to Florida", answers: ["Have you ever been to Florida?"] },
        { cue: "never", prompt: "I / never / see / a whale", answers: ["I've never seen a whale.", "I have never seen a whale."] },
        { cue: "gone", prompt: "Dad / go / to work", answers: ["Dad's gone to work.", "Dad has gone to work."] },
        { cue: "best ever", prompt: "the best pizza / I / ever / eat", answers: ["It's the best pizza I've ever eaten.", "The best pizza I've ever eaten.", "This is the best pizza I've ever eaten.", "It's the best pizza I have ever eaten."] },
        { cue: "first time", prompt: "first time / I / drive / a car", answers: ["It's the first time I've driven a car.", "It's the first time I have driven a car.", "This is the first time I've driven a car."] }
      ]
    },

    {
      type: "drill", label: "extra drill · V3", sticker: "stopwatch",
      title: "Extra drill: V3 forms",
      instructions: "Write the <b>past participle (V3)</b> and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "V3", prompt: "lose", answers: ["lost"] },
        { cue: "V3", prompt: "forget", answers: ["forgotten"] },
        { cue: "V3", prompt: "break", answers: ["broken"] },
        { cue: "V3", prompt: "go", answers: ["gone"] },
        { cue: "V3", prompt: "be", answers: ["been"] },
        { cue: "V3", prompt: "write", answers: ["written"] },
        { cue: "V3", prompt: "eat", answers: ["eaten"] },
        { cue: "V3", prompt: "shrink", answers: ["shrunk"] },
        { cue: "V3", prompt: "fly", answers: ["flown"] },
        { cue: "V3", prompt: "ride", answers: ["ridden"] },
        { cue: "V3", prompt: "grow", answers: ["grown"] },
        { cue: "V3", prompt: "see", answers: ["seen"] }
      ]
    },

    /* ======================= LESSON 2 ======================= */
    { type: "part", n: "09", icon: "repeat", title: "Lesson 2 · Last time…", text: "Warm-up review: present perfect." },

    {
      type: "mcq", label: "review · last lesson", sticker: "repeat",
      title: "Remember?",
      instructions: "Eight quick ones from last lesson.",
      items: [
        { q: "“Where’s Kayla?” “She’s ___ to the library. She’ll be back soon.”", options: ["been", "gone", "went"], answer: 1 },
        { q: "I haven’t done my homework ___.", options: ["already", "just", "yet"], answer: 2 },
        { q: "“Do you want a sandwich?” “No, thanks. I’ve ___ eaten.”", options: ["yet", "just", "ever"], answer: 1 },
        { q: "It’s the first time I ___ a horse.", options: ["ride", "’ve ridden", "rode"], answer: 1 },
        { q: "This is the funniest video I’ve ___ seen!", options: ["never", "ever", "already"], answer: 1 },
        { q: "Oh no! I ___ my password.", options: ["’ve forgotten", "’ve forgot", "forget"], answer: 0 },
        { q: "There ___ any problems so far.", options: ["weren’t", "haven’t been", "hasn’t been"], answer: 1 },
        { q: "Her English ___ a lot this year.", options: ["has improved", "improves", "is improved"], answer: 0 }
      ]
    },

    { type: "part", n: "10", icon: "tools", title: "A · Verb → noun", text: "English Vocabulary in Use · Unit 71 A" },

    {
      type: "rule", label: "vocabulary · -ion / -ment", sticker: "tools",
      title: "Verb + -ion / -ment",
      html: `
        <div class="ff">
          <div><b class="t">-ion / -ation</b>invent → <b>invention</b><br>discuss → <b>discussion</b><br>translate → <b>translation</b><br>relax → <b>relaxation</b></div>
          <div><b class="t">-ment</b>improve → <b>improvement</b><br>govern → <b>government</b><br>manage → <b>management</b><br>develop → <b>development</b></div>
        </div>
        <p class="note">A suffix at the <b>end</b> tells you the word is a <b>noun</b>. <i>We had a long <b>discussion</b> about the trip. · We need an <b>improvement</b> in the weather!</i></p>`
    },

    { type: "part", n: "11", icon: "brain", title: "B · Adjective → noun", text: "English Vocabulary in Use · Unit 71 B" },

    {
      type: "rule", label: "vocabulary · -ness / -ity", sticker: "brain",
      title: "Adjective + -ness / -ity",
      html: `
        <div class="ff">
          <div><b class="t">-ness</b>weak → <b>weakness</b><br>happy → <b>happiness</b> (y → i)<br>ill → <b>illness</b><br>fit → <b>fitness</b></div>
          <div><b class="t">-ity</b>stupid → <b>stupidity</b><br>popular → <b>popularity</b><br>similar → <b>similarity</b><br>able → <b>ability</b> (opp <b>inability</b>)</div>
        </div>
        <p class="note"><b>Stress can move!</b> re<b>LAX</b> → relax<b>A</b>tion · <b>STU</b>pid → stu<b>PI</b>dity · <b>PO</b>pular → popu<b>LA</b>rity</p>`
    },

    {
      type: "factory", label: "🆕 mini-game · suffix factory", sticker: "tools",
      title: "Suffix factory · round 1",
      instructions: "A crate rolls in. <b>Drag it</b> into the right machine — or tap a machine. One try per crate! Say the new word out loud.",
      machines: ["-ion", "-ation", "-ment", "-ness", "-ity"],
      items: [
        { w: "invent", pos: "verb", m: "-ion", out: "invention" },
        { w: "happy", pos: "adjective", m: "-ness", out: "happiness", note: "y → i" },
        { w: "improve", pos: "verb", m: "-ment", out: "improvement" },
        { w: "similar", pos: "adjective", m: "-ity", out: "similarity" },
        { w: "relax", pos: "verb", m: "-ation", out: "relaxation" },
        { w: "ill", pos: "adjective", m: "-ness", out: "illness" },
        { w: "govern", pos: "verb", m: "-ment", out: "government" },
        { w: "popular", pos: "adjective", m: "-ity", out: "popularity" },
        { w: "discuss", pos: "verb", m: "-ion", out: "discussion" },
        { w: "fit", pos: "adjective", m: "-ness", out: "fitness" },
        { w: "develop", pos: "verb", m: "-ment", out: "development" },
        { w: "stupid", pos: "adjective", m: "-ity", out: "stupidity" }
      ]
    },

    {
      type: "gapfill", label: "vocabulary · spell the noun", sticker: "pencil",
      title: "Write the noun",
      instructions: "Write the noun from the word in brackets. Watch the spelling!",
      items: [
        { text: "Doctors say ten minutes of [[relaxation]] before bed helps you sleep. (relax)", why: "relax + -ation" },
        { text: "The [[government]] has built a new bridge in our city. (govern)", why: "govern + -ment" },
        { text: "Money can’t buy [[happiness]]. (happy)", why: "happy → happi + -ness" },
        { text: "My biggest [[weakness]]? Chocolate. (weak)", why: "weak + -ness" },
        { text: "Her [[ability]] to remember names is amazing. (able)", why: "able → ability" },
        { text: "I’m working on a [[translation]] of my favorite song. (translate)", why: "translate → translation" }
      ]
    },

    { type: "part", n: "12", icon: "palette", title: "C · People and jobs", text: "English Vocabulary in Use · Unit 71 C" },

    {
      type: "rule", label: "vocabulary · -er / -or / -ist", sticker: "palette",
      title: "Who does it?",
      html: `
        <div class="ff">
          <div><b class="t">-er</b>ballet <b>dancer</b><br>pop <b>singer</b><br>professional soccer <b>player</b></div>
          <div><b class="t">-or</b>company <b>director</b><br><b>translator</b><br>movie <b>actor</b></div>
          <div><b class="t">-ist</b><b>artist</b> (Picasso)<br><b>economist</b><br><b>scientist</b></div>
        </div>
        <p class="note">Stress again: eco<b>NO</b>mics → e<b>CO</b>nomist. 🇬🇧 a footballer = 🇺🇸 a soccer player.</p>`
    },

    {
      type: "factory", label: "🆕 mini-game · suffix factory", sticker: "palette",
      title: "Suffix factory · round 2: people",
      instructions: "Now the factory makes <b>people</b>. Drag each crate into -er, -or or -ist.",
      machines: ["-er", "-or", "-ist"],
      items: [
        { w: "sing", pos: "verb", m: "-er", out: "singer" },
        { w: "act", pos: "verb", m: "-or", out: "actor" },
        { w: "science", pos: "noun", m: "-ist", out: "scientist" },
        { w: "dance", pos: "verb", m: "-er", out: "dancer" },
        { w: "translate", pos: "verb", m: "-or", out: "translator" },
        { w: "art", pos: "noun", m: "-ist", out: "artist" },
        { w: "direct", pos: "verb", m: "-or", out: "director" },
        { w: "economics", pos: "noun", m: "-ist", out: "economist" }
      ]
    },

    {
      type: "mcq", label: "pronunciation · stress", sticker: "speech",
      title: "Where’s the stress?",
      instructions: "Say both words out loud. Choose where the <b>main stress</b> is in the noun.",
      items: [
        { q: "relax → relaxation", options: ["RE-lax-a-tion", "re-LAX-a-tion", "re-lax-A-tion"], answer: 2 },
        { q: "stupid → stupidity", options: ["STU-pid-i-ty", "stu-PID-i-ty", "stu-pid-I-ty"], answer: 1 },
        { q: "similar → similarity", options: ["SIM-i-lar-i-ty", "sim-i-LAR-i-ty", "sim-I-lar-i-ty"], answer: 1 },
        { q: "economics → economist", options: ["e-CON-o-mist", "EC-o-no-mist", "e-con-O-mist"], answer: 0 },
        { q: "improve → improvement", options: ["IM-prove-ment", "im-PROVE-ment", "im-prove-MENT"], answer: 1 },
        { q: "popular → popularity", options: ["POP-u-lar-i-ty", "pop-U-lar-i-ty", "pop-u-LAR-i-ty"], answer: 2 }
      ]
    },

    { type: "part", n: "13", icon: "brain", title: "NMT · word formation", text: "Change the word in CAPITALS." },

    {
      type: "gapfill", label: "NMT · word formation", sticker: "brain",
      title: "The app that changed my mornings",
      instructions: "Read the text. Change the word in CAPITALS so it fits the gap.",
      items: [
        { text: "Last year a high school student made an amazing [[invention]] — a sleep app. (INVENT)", why: "a + noun → invention" },
        { text: "Its [[popularity]] grew fast: two million downloads in a month! (POPULAR)", why: "its + noun → popularity" },
        { text: "The app helps you track your [[fitness]] and your sleep. (FIT)", why: "fit + -ness" },
        { text: "Many users say there is a big [[improvement]] in how they feel. (IMPROVE)", why: "a big + noun → improvement" },
        { text: "A famous [[scientist]] from Boston tested the app. (SCIENCE)", why: "a person → scientist" },
        { text: "She found a [[similarity]] between the app and real sleep labs. (SIMILAR)", why: "a + noun → similarity" },
        { text: "The [[management]] of a big tech company wants to buy it. (MANAGE)", why: "the + noun → management" },
        { text: "Now the app needs a [[translator]] for every new language. (TRANSLATE)", why: "a person → translator" }
      ]
    },

    { type: "part", n: "14", icon: "speech", title: "Over to you", text: "Use the new nouns." },

    {
      type: "wheel", label: "speaking · nouns in action", sticker: "speech",
      title: "Spin and talk",
      start: "Spin. Answer in 3–4 sentences and use the noun in bold. Then ask me.",
      items: [
        { icon: "💡", short: "invention", q: "What’s the most useful <b>invention</b> of the last 20 years? Why?" },
        { icon: "😊", short: "happiness", q: "What does <b>happiness</b> mean for you? Name three small things." },
        { icon: "💪", short: "weakness", q: "What’s your biggest <b>weakness</b> as a student? Your biggest strength?" },
        { icon: "🏃", short: "fitness", q: "How do you take care of your <b>fitness</b>?" },
        { icon: "🎨", short: "artist", q: "Who’s your favorite <b>artist</b>, <b>singer</b> or <b>actor</b>? Have you ever seen them live?" },
        { icon: "🔬", short: "scientist", q: "Would you like to be a <b>scientist</b>, a <b>translator</b> or a company <b>director</b>? Why?" },
        { icon: "📈", short: "improvement", q: "What <b>improvement</b> have you made this year — in school, sport or English?" },
        { icon: "🗣️", short: "discussion", q: "What was the last big <b>discussion</b> in your family about?" }
      ]
    },

    { type: "part", n: "15", icon: "stopwatch", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Word → noun, fast",
      instructions: "Write the noun and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "verb → noun", prompt: "invent", answers: ["invention"] },
        { cue: "verb → noun", prompt: "discuss", answers: ["discussion"] },
        { cue: "verb → noun", prompt: "relax", answers: ["relaxation"] },
        { cue: "verb → noun", prompt: "improve", answers: ["improvement"] },
        { cue: "verb → noun", prompt: "manage", answers: ["management"] },
        { cue: "adj → noun", prompt: "happy", answers: ["happiness"] },
        { cue: "adj → noun", prompt: "ill", answers: ["illness"] },
        { cue: "adj → noun", prompt: "similar", answers: ["similarity"] },
        { cue: "adj → noun", prompt: "able", answers: ["ability"] },
        { cue: "person", prompt: "science", answers: ["scientist"] },
        { cue: "person", prompt: "direct", answers: ["director"] },
        { cue: "person", prompt: "dance", answers: ["dancer"] }
      ]
    },

    {
      type: "drill", label: "extra drill · mixed", sticker: "stopwatch",
      title: "Extra drill: mixed",
      instructions: "Write the missing word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "noun", prompt: "translate → a ___ (the text)", answers: ["translation"] },
        { cue: "person", prompt: "translate → a ___ (the person)", answers: ["translator"] },
        { cue: "noun", prompt: "govern → the ___", answers: ["government"] },
        { cue: "noun", prompt: "develop → ___", answers: ["development"] },
        { cue: "noun", prompt: "weak → ___", answers: ["weakness"] },
        { cue: "noun", prompt: "fit → ___", answers: ["fitness"] },
        { cue: "noun", prompt: "popular → ___", answers: ["popularity"] },
        { cue: "noun", prompt: "stupid → ___", answers: ["stupidity"] },
        { cue: "opposite", prompt: "ability ↔ ___", answers: ["inability"] },
        { cue: "person", prompt: "art → ___", answers: ["artist"] },
        { cue: "person", prompt: "act → ___", answers: ["actor"] },
        { cue: "person", prompt: "economics → ___", answers: ["economist"] }
      ]
    },

    { type: "part", n: "16", icon: "pencil", title: "Writing", text: "News from my life." },

    {
      type: "write", label: "writing · what’s new?", sticker: "pencil",
      title: "What’s new in my life?",
      instructions: "Write <b>80–100 words</b>: a message to a friend you haven’t seen for a long time. Tell her what <b>has happened</b> recently. Use the present perfect <b>4 times</b> (just / already / yet / ever / never) and <b>4 nouns</b> from the lesson.",
      words: ["invention", "discussion", "translation", "relaxation", "improvement", "government", "management", "development", "weakness", "happiness", "illness", "fitness", "popularity", "similarity", "ability", "inability", "singer", "dancer", "actor", "director", "translator", "artist", "scientist", "economist"],
      checks: [
        { label: "present perfect 4 times (have / has + V3)", pattern: "\\b(have|has|’ve|'ve|’s|'s|haven’t|haven't|hasn’t|hasn't)\\s+(just\\s+|already\\s+|never\\s+|ever\\s+|not\\s+)?(\\w+ed|been|gone|done|seen|lost|eaten|written|grown|made|had|got|gotten|found|bought|read|won|met|left|taken|given|heard|forgotten|broken|started|finished|tried)\\b", min: 4 },
        { label: "just / already / yet / ever / never", pattern: "\\b(just|already|yet|ever|never)\\b" },
        { label: "4 nouns from the lesson (they light up)", words: 4 },
        { label: "80+ words", pattern: "^\\s*(\\S+\\s+){79,}\\S+" }
      ],
      sample: "Hi Madison! It’s been ages! So much has happened. I’ve just joined the school dance team — I’ve never been so tired in my life, but my fitness has really improved. I’ve already performed twice! We haven’t won anything yet, but our director says our biggest weakness is confidence. Also, my brother has built a strange invention: a robot that makes toast. Its popularity in our house is huge. Oh, and I’ve finally read the book you gave me — it’s the best story I’ve ever read. What about you? Have you started your translation course yet?"
    },

    { type: "part", n: "17", icon: "star", title: "My mistakes", text: "Read them, fix them, +1 point for each." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
