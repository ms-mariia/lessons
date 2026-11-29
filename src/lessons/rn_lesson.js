const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "right-now-egu1-4-19-23",
  kicker: "live · I’m doing · I do · I’ll do · I’m going to do",
  titleHTML: 'Right <em>now</em>',
  title: "Right now",
  subtitle: "What’s happening now, what always happens, and what’s going to happen next. One review of all the present and future forms.",
  stickers: ["mobile", "calendar"],
  confetti: ["mobile", "calendar", "star", "sparkles", "check"],

  sections: [

    /* ================= 00 · REVIEW ================= */
    { type: "part", n: "00", icon: "repeat", title: "Last time…", text: "Quick review before we start: On the map · The same sky · Pack light." },

    {
      type: "mcq", label: "review · last lessons", sticker: "repeat",
      title: "Remember?",
      instructions: "Twelve quick questions from the last lessons. Don’t think too long — then we check together.",
      items: [
        { q: "We spent a week in ___ last summer.", options: ["the Alps", "Alps", "an Alps"], answer: 0 },
        { q: "Chicago is on ___.", options: ["the Lake Michigan", "Lake Michigan", "a Lake Michigan"], answer: 1 },
        { q: "My sister plays ___ in a band.", options: ["drums", "a drums", "the drums"], answer: 2 },
        { q: "We should do more to help ___.", options: ["the homeless", "the homelesses", "homeless"], answer: 0 },
        { q: "Let’s meet in ___ at noon.", options: ["the Times Square", "Times Square", "a Times Square"], answer: 1 },
        { q: "___ flows into the Black Sea.", options: ["Dnipro", "A Dnipro", "The Dnipro"], answer: 2 },
        { q: "I usually go to ___ at eleven.", options: ["bed", "the bed", "a bed"], answer: 0 },
        { q: "___ is getting warmer every year.", options: ["Earth", "The earth", "An earth"], answer: 1 },
        { q: "How much ___ are you taking?", options: ["luggages", "a luggage", "luggage"], answer: 2 },
        { q: "Can you give me some ___ about the trip?", options: ["information", "informations", "an information"], answer: 0 },
        { q: "She’s never ___ to the United States.", options: ["went", "been", "gone to"], answer: 1 },
        { q: "When we arrived, the movie ___.", options: ["already started", "has already started", "had already started"], answer: 2 }
      ]
    },

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "mobile", title: "Warm-up", text: "Live: what’s happening?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "mobile",
      title: "What’s happening?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="Two street musicians playing guitars" src="${IMG("buskers.jpg")}"><figcaption><b>A</b><small>Photo: Touam (Hervé Agnoux) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A woman lying on a pier reading a book next to her bike" src="${IMG("readingbike.jpg")}"><figcaption><b>B</b><small>Photo: Jules Verne Times Two · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="People with umbrellas in a narrow street on a rainy day" src="${IMG("rain.jpg")}"><figcaption><b>C</b><small>Photo: David Kernan · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>are</b> these two guys <b>doing</b> right now? What do you think they <b>do</b> for a living?</li>
          <li>B: Where is she? What <b>is</b> she <b>reading</b>, do you think? How often <b>do</b> you <b>read</b> outside?</li>
          <li>C: It’s pouring. What <b>are</b> you <b>going to do</b> this afternoon if it’s like this in Kyiv? What <b>will</b> you take with you?</li>
          <li>What <b>are</b> you <b>into</b> these days — a series, a game, a book?</li>
        </ol>`
    },

    /* ================= 2 · NOW or IN GENERAL ================= */
    { type: "part", n: "02", icon: "sparkles", title: "Now or in general?", text: "English Grammar in Use · Units 1–3" },

    {
      type: "rule", label: "grammar · I am doing / I do", sticker: "sparkles",
      title: "Two presents",
      html: `
        <div class="vs">
          <div><b class="t">I am doing — now / around now</b>
            • right now: <i>Shh! I’m <b>trying</b> to work.</i><br>
            • these days (not this second): <i>I’m <b>reading</b> a great book at the moment.</i><br>
            • temporary: <i>I’m <b>staying</b> with my aunt until our apartment is ready.</i><br>
            • changing: <i>Your English <b>is getting</b> better. Prices <b>are going up</b>.</i><br>
            • too often 😤: <i>You’re <b>always losing</b> your keys!</i></div>
          <div><b class="t">I do — in general</b>
            • habits: <i>I <b>get up</b> at 7 on school days.</i><br>
            • facts: <i>Water <b>boils</b> at 100 °C. Rice <b>doesn’t grow</b> in cold places.</i><br>
            • permanent: <i>My grandparents <b>live</b> in Lviv.</i><br>
            • how often: <i>How often <b>do</b> you <b>go</b> to the gym?</i><br>
            • every time: <i>I <b>always</b> take the bus.</i> (not I’m always taking)</div>
        </div>
        <div class="lines">
          <div class="ln"><b class="dot">⏱</b><p>signal words: <b>now, right now, at the moment, today, this week, these days, Look! Listen!</b> → continuous · <b>usually, always, every day, often, on Mondays, never</b> → simple</p></div>
        </div>`
    },

    {
      type: "gapfill", label: "status updates · write it", sticker: "mobile",
      title: "Status updates",
      instructions: "Write the verb in the present continuous or the present simple. Use short forms where you can.",
      items: [
        { text: "Can I call you back? I [[’m having|am having|'m having]] dinner right now." + H("have"), why: "right now → continuous." },
        { text: "We [[have|usually have]] dinner at seven on weekdays." + H("have"), why: "habit → simple." },
        { text: "My cousin [[’s learning|is learning|'s learning]] Korean these days — she wants to study in Seoul." + H("learn"), why: "around now, not this second → continuous." },
        { text: "Look at those clouds! The weather [[’s changing|is changing|'s changing]]." + H("change"), why: "a change happening now → continuous." },
        { text: "How often [[do you go]] to the movies?" + H("you / go"), why: "how often → simple." },
        { text: "I [[’m staying|am staying|'m staying]] at my grandma’s this week because my parents are away." + H("stay"), why: "temporary → continuous." },
        { text: "My dad [[works]] in a hospital. He’s a nurse." + H("work"), why: "permanent → simple." },
        { text: "Why [[are you laughing]]? What’s so funny?" + H("you / laugh"), why: "now → continuous." },
        { text: "My little brother is so annoying! He [[’s always taking|is always taking|'s always taking]] my charger." + H("always / take"), why: "always + -ing = too often, annoying." },
        { text: "The sun [[rises]] in the east." + H("rise"), why: "fact → simple." }
      ]
    },

    /* ================= 3 · STATE VERBS ================= */
    { type: "part", n: "03", icon: "brain", title: "No -ing, please", text: "English Grammar in Use · Units 2E and 4" },

    {
      type: "rule", label: "grammar · state verbs", sticker: "brain",
      title: "Verbs that don’t like -ing",
      html: `
        <div class="ff">
          <div><b class="t">mind &amp; feelings</b><b>know, understand, believe, remember, mean, think</b> (= believe), <b>like, love, hate, want, need, prefer</b> · <i>I <b>don’t understand</b> this word. What does it <b>mean</b>?</i> (not I’m not understanding)</div>
          <div><b class="t">have &amp; be</b><b>belong to, own, contain, consist of, seem, fit</b> · <i>This phone <b>belongs</b> to my sister.</i> · <i>These jeans <b>don’t fit</b> me.</i></div>
          <div><b class="t">senses</b><b>see, hear, smell, taste</b> → simple · <i>This soup <b>tastes</b> amazing. Do you <b>hear</b> that?</i> · but <b>look / feel</b> = both OK: <i>You <b>look</b> / You’re <b>looking</b> tired.</i></div>
          <div><b class="t">two meanings</b><i>I <b>think</b> it’s a good idea.</i> (opinion) · <i>I’m <b>thinking</b> of quitting the gym.</i> (= considering) · <i>He <b>is</b> rude.</i> (always) · <i>He’s <b>being</b> rude today.</i> (behaving now)</div>
          <div><b class="t">saying = doing</b><b>I promise, I suggest, I apologize, I agree, I insist, I recommend, I refuse</b> · <i>I <b>promise</b> I won’t be late.</i> (not I’m promising) · <i>I <b>suggest</b> you call him tomorrow.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "state verbs · choose", sticker: "brain",
      title: "-ing or not?",
      instructions: "Choose the correct option.",
      items: [
        { q: "Sorry, I ___ what you mean. Can you say it again?", options: ["’m not understanding", "don’t understand"], answer: 1 },
        { q: "Who ___ this backpack? It’s been here all day.", options: ["does … belong to", "is … belonging to"], answer: 0 },
        { q: "Mmm, something ___ really good! Are you baking?", options: ["is smelling", "smells"], answer: 1 },
        { q: "I ___ of dyeing my hair blue. What do you think?", options: ["’m thinking", "think"], answer: 0 },
        { q: "I ___ it’s a terrible idea, to be honest.", options: ["’m thinking", "think"], answer: 1 },
        { q: "Why ___ so quiet today? Is something wrong?", options: ["are you being", "are you"], answer: 1 },
        { q: "Stop it! You ___ really silly right now.", options: ["’re being", "are"], answer: 0 },
        { q: "I ___ I’ll pay you back on Friday.", options: ["’m promising", "promise"], answer: 1 },
        { q: "These sneakers ___ me anymore. My feet are growing!", options: ["don’t fit", "aren’t fitting"], answer: 0 },
        { q: "I ___ the name of this song. It’s on the tip of my tongue!", options: ["’m not remembering", "can’t remember"], answer: 1 }
      ]
    },

    /* ================= 4 · FUTURE ================= */
    { type: "part", n: "04", icon: "calendar", title: "What’s next?", text: "English Grammar in Use · Units 19–23" },

    {
      type: "rule", label: "grammar · future forms", sticker: "calendar",
      title: "Five ways to talk about the future",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>I’m doing</b> = it’s arranged (time, place, people): <i>I’m <b>meeting</b> Chloe at 5 tomorrow.</i> · <i>What <b>are</b> you <b>doing</b> on Saturday?</i></p></div>
          <div class="ln"><b class="dot">2</b><p><b>I do</b> = timetables, schedules: <i>The train <b>leaves</b> at 8:15.</i> · <i>The concert <b>starts</b> at 7.</i> · also after <b>when / before / after / until / as soon as / if</b>: <i>Text me when you <b>get</b> home.</i></p></div>
          <div class="ln"><b class="dot">3</b><p><b>I’m going to do</b> = I’ve already decided: <i>I’m <b>going to</b> apply to a university in Lviv.</i> · I can see it now: <i>Look at the sky — it’s <b>going to</b> rain.</i></p></div>
          <div class="ln"><b class="dot">4</b><p><b>I’ll do</b> = I decide now · offer · promise: <i>“It’s cold.” — “I’<b>ll</b> close the window.”</i> · <i>I’<b>ll</b> give you a hand.</i> · <i>I <b>won’t</b> tell anyone.</i> · <b>Shall I / Shall we…?</b> = do you want me to / let’s decide: <i><b>Shall</b> we order pizza?</i></p></div>
          <div class="ln"><b class="dot">5</b><p><b>will</b> for predictions (opinion): with <b>I think / I don’t think / probably / I’m sure / I wonder</b>: <i>I’m sure you’<b>ll</b> pass.</i> · <i>I <b>don’t think</b> it’<b>ll</b> be hard.</i> · but <b>I hope</b> + present: <i>I hope it <b>doesn’t</b> rain.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "future · choose", sticker: "calendar",
      title: "Chat about the weekend",
      instructions: "Choose the best option for each message.",
      items: [
        { q: "“Do you have plans for Saturday?” — “Yes, I ___ my cousins in Bila Tserkva. We bought the tickets yesterday.”", options: ["’ll visit", "’m visiting", "visit"], answer: 1 },
        { q: "“Oops, I forgot to text Ryan!” — “No worries, I ___ him now.”", options: ["’ll text", "’m texting", "text"], answer: 0 },
        { q: "Our bus ___ at 7:40, so don’t be late.", options: ["will leave", "is going to leave", "leaves"], answer: 2 },
        { q: "Look at Ashley’s face — she ___ cry!", options: ["’ll", "’s going to", "cries"], answer: 1 },
        { q: "“This box is so heavy!” — “Wait, I ___ you a hand.”", options: ["’ll give", "’m giving", "give"], answer: 0 },
        { q: "Call me as soon as you ___ at the station.", options: ["will arrive", "arrive", "’re going to arrive"], answer: 1 },
        { q: "I’ve decided: I ___ for a summer job in June.", options: ["’ll apply", "apply", "’m going to apply"], answer: 2 },
        { q: "Don’t worry about the test. I’m sure you ___ fine.", options: ["’ll do", "’re doing", "do"], answer: 0 },
        { q: "I hope it ___ on Saturday — we’re having a picnic.", options: ["won’t rain", "doesn’t rain", "isn’t raining"], answer: 1 },
        { q: "___ we take a taxi or walk?", options: ["Will", "Do", "Shall"], answer: 2 }
      ]
    },

    /* ================= 5 · NMT ================= */
    { type: "part", n: "05", icon: "megaphone", title: "Exam practice", text: "Tenses in a text — like Task 6 of the NMT." },

    {
      type: "mcq", label: "NMT style · grammar in context", sticker: "envelope",
      title: "A message from Chicago",
      instructions: "Read Taylor’s message to a friend and choose the correct option for each gap (A–D).",
      items: [
        { q: "Hi! Sorry I haven’t written for ages. I ___ in Chicago with my aunt this year.", options: ["live", "’m living", "lived", "will live"], answer: 1 },
        { q: "She ___ in a big apartment near the lake, so I have my own room!", options: ["lives", "is living", "live", "will live"], answer: 0 },
        { q: "My school ___ at 8:30, but I get up really early because the bus is slow.", options: ["is starting", "will start", "starts", "start"], answer: 2 },
        { q: "My English ___ better every week — people even think I’m from here!", options: ["gets", "is getting", "got", "will get"], answer: 1 },
        { q: "I ___ American food, but I really miss my mom’s cooking.", options: ["’m liking", "like", "likes", "will like"], answer: 1 },
        { q: "Right now I ___ this on the train, so sorry for any typos.", options: ["write", "’m writing", "wrote", "’ll write"], answer: 1 },
        { q: "Big news: on Saturday we ___ a basketball game! My aunt bought the tickets last week.", options: ["see", "’ll see", "’re seeing", "saw"], answer: 2 },
        { q: "I think it ___ amazing — the stadium is huge.", options: ["is being", "will be", "is", "was"], answer: 1 },
        { q: "I ___ you lots of photos, I promise.", options: ["’ll send", "send", "’m sending", "sent"], answer: 0 },
        { q: "Write back when you ___ time! I want all the news.", options: ["will have", "are having", "have", "had"], answer: 2 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I'm not knowing the answer.", answers: ["I don't know the answer."] },
        { wrong: "Listen! Somebody plays the piano next door.", answers: ["Listen! Somebody is playing the piano next door."] },
        { wrong: "How often are you going to the gym?", answers: ["How often do you go to the gym?"] },
        { wrong: "Water is boiling at 100 degrees.", answers: ["Water boils at 100 degrees."] },
        { wrong: "I will meet Jake at 6 tomorrow. We booked a table.", answers: ["I'm meeting Jake at 6 tomorrow. We booked a table.", "I am meeting Jake at 6 tomorrow. We booked a table."] },
        { wrong: "Text me when you will get home.", answers: ["Text me when you get home."] },
        { wrong: "The phone is ringing. I answer it.", answers: ["The phone is ringing. I'll answer it.", "The phone is ringing. I will answer it."] },
        { wrong: "I hope you will have a great birthday.", answers: ["I hope you have a great birthday."] }
      ]
    },

    /* ================= 6 · TALK ================= */
    { type: "part", n: "06", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me the same question." },

    {
      type: "wheel", label: "speaking · my life right now", sticker: "speech",
      title: "Spin the feed",
      start: "Spin the wheel. Answer in 3–4 sentences. Mix now, usually and the future.",
      items: [
        { icon: "📺", short: "these days", q: "What series or game <b>are</b> you <b>into</b> these days? How often <b>do</b> you play or watch it?" },
        { icon: "🏫", short: "school day", q: "What <b>do</b> you usually <b>do</b> after school? What <b>are</b> you <b>doing</b> differently this year?" },
        { icon: "📈", short: "changes", q: "What <b>is getting</b> better or worse in your life right now? Your English? Your sleep?" },
        { icon: "😤", short: "annoying", q: "Who <b>is always doing</b> something annoying in your family? What do they do?" },
        { icon: "📅", short: "this weekend", q: "What <b>are</b> you <b>doing</b> this weekend? Anything arranged?" },
        { icon: "🎯", short: "decided", q: "What <b>are</b> you <b>going to do</b> after you finish school? Have you decided?" },
        { icon: "🔮", short: "predictions", q: "What <b>will</b> your life be like in ten years, do you think? Where <b>will</b> you live?" },
        { icon: "🤝", short: "promises", q: "Make me three promises for next week. Start with <b>I promise I’ll…</b> / <b>I won’t…</b>" }
      ]
    },

    /* ================= 7 · SPEED ================= */
    { type: "part", n: "07", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the form and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "now", prompt: "she / work →", answers: ["she's working", "she is working"] },
        { cue: "every day", prompt: "she / work →", answers: ["she works"] },
        { cue: "now · ?", prompt: "you / listen? →", answers: ["are you listening"] },
        { cue: "usually · ?", prompt: "you / listen? →", answers: ["do you listen"] },
        { cue: "usually · −", prompt: "he / eat meat →", answers: ["he doesn't eat meat", "he does not eat meat"] },
        { cue: "too often", prompt: "you / always / complain →", answers: ["you're always complaining", "you are always complaining"] },
        { cue: "state verb", prompt: "I / not / understand →", answers: ["i don't understand", "i do not understand"] },
        { cue: "arranged", prompt: "we / meet / at 5 →", answers: ["we're meeting at 5", "we are meeting at 5"] },
        { cue: "timetable", prompt: "the train / leave / at 9 →", answers: ["the train leaves at 9"] },
        { cue: "decided before", prompt: "I / buy a bike →", answers: ["i'm going to buy a bike", "i am going to buy a bike"] },
        { cue: "decide now", prompt: "I / help you →", answers: ["i'll help you", "i will help you"] },
        { cue: "offer", prompt: "___ I open the window?", answers: ["shall"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: twelve more, twice each",
      instructions: "Write the form and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "now", prompt: "it / rain →", answers: ["it's raining", "it is raining"] },
        { cue: "in general · −", prompt: "it / rain much in summer →", answers: ["it doesn't rain much in summer", "it does not rain much in summer"] },
        { cue: "these days", prompt: "I / read a great book →", answers: ["i'm reading a great book", "i am reading a great book"] },
        { cue: "how often?", prompt: "how often / she / go →", answers: ["how often does she go"] },
        { cue: "changing", prompt: "prices / go up →", answers: ["prices are going up"] },
        { cue: "opinion", prompt: "I / think / it's true →", answers: ["i think it's true", "i think it is true"] },
        { cue: "considering", prompt: "I / think of / quit →", answers: ["i'm thinking of quitting", "i am thinking of quitting"] },
        { cue: "senses", prompt: "this soup / taste / great →", answers: ["this soup tastes great"] },
        { cue: "saying = doing", prompt: "I / promise →", answers: ["i promise"] },
        { cue: "I can see it", prompt: "look! he / fall →", answers: ["he's going to fall", "he is going to fall", "look he's going to fall", "look he is going to fall"] },
        { cue: "after when", prompt: "call me when you / arrive →", answers: ["call me when you arrive"] },
        { cue: "I hope", prompt: "I hope you / win →", answers: ["i hope you win"] }
      ]
    },

    /* ================= 8 · WRITING ================= */
    { type: "part", n: "08", icon: "pencil", title: "Writing", text: "A message to a friend." },

    {
      type: "write", label: "writing · my life right now", sticker: "pencil",
      title: "My life right now",
      instructions: "Write a message (<b>8–10 sentences</b>) to a friend you haven’t seen for a long time. What’s new these days? What do you usually do? What are you doing this weekend? What are you going to do this year? One prediction and one promise.",
      words: ["these days", "at the moment", "usually", "always", "is getting", "I’m going to", "I’m meeting", "I think", "will", "I promise", "I hope", "as soon as", "hang out", "keep me posted"],
      checks: [
        { label: "present continuous (now / these days)", pattern: "\\b(am|is|are|'m|'s|'re)\\s+\\w+ing\\b" },
        { label: "present simple with a frequency word", pattern: "\\b(usually|always|often|never|every)\\b" },
        { label: "going to", pattern: "\\bgoing to\\b" },
        { label: "will / ’ll / won’t", pattern: "(\\bwill\\b|'ll\\b|’ll\\b|\\bwon't\\b|\\bwon’t\\b)" },
        { label: "no “I’m knowing / I’m wanting / I’m liking”", pattern: "^(?![\\s\\S]*\\b(am|'m|’m|is|are)\\s+(knowing|wanting|liking|understanding|believing|needing|remembering)\\b)[\\s\\S]+$" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 8 sentences", sentences: 8 }
      ],
      sample: "Hi Emma! Sorry I haven’t written for so long. These days I’m studying really hard because I have big exams this year. I usually get up at seven and go to school by bus. At the moment I’m also taking a pottery class, and I love it. My English is getting better too — I’m watching a lot of series without subtitles. This weekend I’m meeting my cousins, and we’re going to the ice rink. After school I’m going to apply to a university in Lviv. I think it’ll be hard, but I hope I get in. I promise I’ll send you photos from the rink. Keep me posted about your news!"
    },

    /* ================= 9 · SELF-CHECK ================= */
    { type: "part", n: "09", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
