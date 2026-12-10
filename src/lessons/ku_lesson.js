const IMG = f => "assets/img/" + f;
const LESSON = {
  id: "then-and-now-egu16-18-evu14",
  kicker: "had been doing · have (got) · used to · growing up",
  titleHTML: 'Back <em>in the day</em>',
  title: "Back in the day",
  subtitle: "What had been happening before? What have you got — and what do you have for breakfast? What did you use to do as a kid? Plus ages, stages and growing up.",
  stickers: ["framed", "hourglass"],
  confetti: ["framed", "camera", "star", "sparkles", "rewind"],

  sections: [

    /* ======================= LESSON 1 ======================= */
    { type: "part", n: "00", icon: "repeat", title: "Lesson 1 · Last time…", text: "Error log from Final test 3 — the traps." },

    {
      type: "mcq", label: "review · final test traps", sticker: "repeat",
      title: "Don’t fall in again",
      instructions: "Eight traps from the final test. Choose the right answer.",
      items: [
        { q: "I ___ this phone for three years and it still works.", options: ["have", "’ve had", "’ve been having"], answer: 1 },
        { q: "We ___ each other since kindergarten.", options: ["’ve known", "’ve been knowing", "know"], answer: 0 },
        { q: "Your hands are dirty! What ___?", options: ["have you done", "have you been doing", "did you do yet"], answer: 1 },
        { q: "She’s written four emails ___ lunch.", options: ["for", "since", "from"], answer: 1 },
        { q: "I haven’t seen my cousins ___ two years.", options: ["since", "for", "ago"], answer: 1 },
        { q: "It’s ___ to drive without a license. (legal)", options: ["unlegal", "illegal", "inlegal"], answer: 1 },
        { q: "The ___ of the telephone changed the world. (invent)", options: ["invention", "inventment", "inventness"], answer: 0 },
        { q: "Thanks — that tip was really ___. (use)", options: ["useless", "useful", "usable"], answer: 1 }
      ]
    },

    { type: "part", n: "01", icon: "search", title: "Warm-up", text: "Two photos. What had been going on before?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "search",
      title: "Before the photo was taken",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A grandmother cooking on a fire in an old kitchen" src="${IMG("grandmakitchen.jpg")}"><figcaption><b>A · Grandma’s kitchen</b><small>Photo: Mithun Kunwar (edit: Radomianin) · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A small movie theater on a street" src="${IMG("movies.jpg")}"><figcaption><b>B · the old movie theater</b><small>Photo: Trougnouf (Benoit Brummer) · CC BY 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: When the grandkids came in, the whole house smelled amazing. What <b>had</b> she <b>been doing</b> all morning?</li>
          <li>Did your grandparents <b>use to</b> cook for you when you were little? What <b>did</b> they <b>use to</b> make?</li>
          <li>B: When the lights came on, people’s eyes were red. What <b>had</b> they <b>been watching</b>?</li>
          <li>Places change. Was there a place in your town that <b>used to</b> be something else?</li>
        </ol>`
    },

    { type: "part", n: "02", icon: "hourglass", title: "It had been raining", text: "English Grammar in Use · Unit 16 A–D" },

    {
      type: "rule", label: "grammar · past perfect continuous", sticker: "hourglass",
      title: "had been + -ing",
      html: `
        <div class="ff">
          <div><b class="t">A · evidence in the past</b>Yesterday morning the street was wet. It wasn’t raining — but <b>it had been raining</b>.<br><i>My hands were dirty because I’<b>d been fixing</b> my bike.<br>We’<b>d been playing</b> for half an hour <b>when</b> it started to rain.</i></div>
          <div><b class="t">form</b><b>had been + -ing</b> (I’d / she’d been …)<br>− <i>She hadn’t been living there long.</i><br>? <i>How long had you been waiting?</i></div>
          <div><b class="t">B · have been vs had been</b>now: <i>I’<b>ve been waiting</b> for 20 minutes.</i> (the bus isn’t here yet)<br>past: <i>At last the bus came. I’<b>d been waiting</b> for 20 minutes.</i></div>
          <div><b class="t">C · was doing vs had been doing</b><i>Kate <b>was lying</b> on the couch</i> (at that moment). <i>She was tired because she’<b>d been working</b> hard</i> (before).</div>
        </div>
        <div class="vs">
          <div><b class="t">D · not continuous</b><b>know, have</b> (= own), <b>like</b>…: <i>We <b>had known</b> each other for years.</i> (not <s>had been knowing</s>)</div>
          <div><b class="t">story signal</b>Something happened → <b>what had been going on before?</b><br><i>When I got home, the kitchen was a mess. My brother <b>had been baking</b>.</i></div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · which is right?", sticker: "hourglass",
      title: "was doing / had been doing / have been doing",
      instructions: "Choose the right form.",
      items: [
        { q: "When I finally got to the café, Emma was angry. She ___ for 40 minutes.", options: ["was waiting", "had been waiting", "has been waiting"], answer: 1 },
        { q: "It was so loud next door last night. Our neighbors ___ a party.", options: ["were having", "had been having", "have been having"], answer: 0 },
        { q: "I’m training for a half-marathon. I ___ every day since March.", options: ["’d been running", "’ve been running", "was running"], answer: 1 },
        { q: "Max was out of breath when he called me. He ___.", options: ["had been running", "has been running", "had run yet"], answer: 0 },
        { q: "I was sad when I sold my old bike. I ___ it since I was ten.", options: ["’d been having", "’d had", "was having"], answer: 1 },
        { q: "The old diner closed last year. My grandpa ___ there every Sunday for 30 years.", options: ["has been going", "was going", "had been going"], answer: 2 }
      ]
    },

    {
      type: "rephrase", label: "grammar · what had been happening?", sticker: "search",
      title: "Explain it with had been + -ing",
      instructions: "Read the situation. Write <b>one sentence</b> with <b>had been + -ing</b> and the words in the dark box.",
      items: [
        { prompt: "The kids came in. Their shoes were muddy and they were tired.", key: "PLAY SOCCER", answers: ["They had been playing soccer.", "They'd been playing soccer.", "The kids had been playing soccer."] },
        { prompt: "Lily woke up at 3 a.m. and didn’t know where she was. She was scared.", key: "HAVE A BAD DREAM", answers: ["She had been having a bad dream.", "She'd been having a bad dream.", "Lily had been having a bad dream."] },
        { prompt: "When I came home, Dad was sitting on the couch. He had just turned off the TV.", key: "WATCH A MOVIE", answers: ["He had been watching a movie.", "He'd been watching a movie.", "Dad had been watching a movie."] },
        { prompt: "The people at the bus stop were angry. The bus was very late.", key: "WAIT A LONG TIME", answers: ["They had been waiting a long time.", "They'd been waiting a long time.", "They had been waiting for a long time.", "They'd been waiting for a long time.", "The people had been waiting a long time.", "The people had been waiting for a long time."] },
        { prompt: "Mia was disappointed when the concert was canceled.", key: "LOOK FORWARD TO IT", answers: ["She had been looking forward to it.", "She'd been looking forward to it.", "Mia had been looking forward to it."] }
      ]
    },

    { type: "part", n: "03", icon: "gift", title: "Have or have got?", text: "English Grammar in Use · Unit 17 A–C" },

    {
      type: "rule", label: "grammar · have and have got", sticker: "gift",
      title: "I have = I’ve got … but not always",
      html: `
        <div class="ff">
          <div><b class="t">A · own, family, illness, plans</b>same meaning:<br><i>They <b>have</b> a new car. = They’<b>ve got</b> a new car.<br>I have a headache. = I’ve got a headache.<br>I have a dentist appointment tomorrow.</i><br>Not continuous: <s>I’m having a cold</s></div>
          <div><b class="t">past = had</b><i>She <b>had</b> long hair as a kid.</i> (not <s>had got</s>)<br>? <i><b>Did</b> you have a phone at ten?</i> − <i>I <b>didn’t have</b> my key.</i></div>
          <div><b class="t">B · questions & negatives</b><i><b>Do</b> you <b>have</b> any questions? / <b>Have</b> you <b>got</b> any questions?<br>She <b>doesn’t have</b> a car. / She <b>hasn’t got</b> a car.</i><br>🇺🇸 In American English, <b>do you have</b> is the usual form.</div>
          <div><b class="t">C · have = do / experience (no got!)</b>have <b>breakfast / lunch / a snack / a cup of coffee</b> · have <b>a shower / a swim / a break / a rest / a party / a vacation</b> · have <b>an accident / a dream</b> · have <b>a look / a chat / a conversation</b> · have <b>trouble / fun / a good time</b> · have <b>a baby</b><br><i>Where’s Mark? He’s <b>having</b> a shower.</i> ✓ continuous is fine here</div>
        </div>`
    },

    {
      type: "sort", label: "have got: yes or no?", sticker: "gift",
      title: "Can you say “have got” here?",
      instructions: "Drag each phrase: can we say <b>have got</b> — or only <b>have</b>? Tap a phrase, then tap a box.",
      categories: [
        { name: "have = have got", words: ["two brothers", "a sore throat", "a new laptop", "a driving lesson tomorrow", "plenty of time"] },
        { name: "only have", words: ["breakfast", "a shower", "a good time", "a chat", "trouble finding it"] }
      ]
    },

    {
      type: "correct", label: "fix the have", sticker: "tools",
      title: "One mistake each",
      instructions: "Each sentence has <b>one</b> mistake with <b>have</b>. Write the correct sentence.",
      items: [
        { wrong: "I can’t come to the phone, I’m having a cold.", answers: ["I can't come to the phone, I have a cold.", "I can't come to the phone, I've got a cold."] },
        { wrong: "Lisa had got very long hair when she was little.", answers: ["Lisa had very long hair when she was little."] },
        { wrong: "How often have you a shower?", answers: ["How often do you have a shower?"] },
        { wrong: "I usually haven’t a big breakfast.", answers: ["I don't usually have a big breakfast.", "I usually don't have a big breakfast."] },
        { wrong: "Had you any problems on your trip?", answers: ["Did you have any problems on your trip?"] },
        { wrong: "The last time I saw Josh, he was having a beard.", answers: ["The last time I saw Josh, he had a beard."] }
      ]
    },

    {
      type: "dragwords", label: "have + noun", sticker: "gift",
      title: "Have a…",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["dinner", "swim"],
      items: [
        "I bumped into my old coach at the mall and we stopped to have a [[chat]].",
        "Can you have a [[look]] at my essay before I send it?",
        "We’ve been working for three hours. Let’s have a [[break]]!",
        "My aunt had a [[baby]] last week — a little girl!",
        "Did you have any [[trouble]] finding the hotel?",
        "We’re having a [[party]] on Saturday. Do you want to come?"
      ]
    },

    { type: "part", n: "04", icon: "speech", title: "Before that…", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · had been / have", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "😴", short: "tired", q: "Think of a day you were <b>totally exhausted</b>. What <b>had you been doing</b>?" },
        { icon: "😡", short: "annoyed", q: "When were you last really annoyed because you <b>had been waiting</b> for someone? How long?" },
        { icon: "🎉", short: "party", q: "When did your family last <b>have a party</b>? Did you <b>have a good time</b>?" },
        { icon: "🍳", short: "breakfast", q: "What do you usually <b>have for breakfast</b>? What did you <b>have</b> today?" },
        { icon: "📱", short: "got", q: "What gadgets <b>have you got</b>? Which one <b>did you have</b> first?" },
        { icon: "💭", short: "dream", q: "Have you ever <b>had a crazy dream</b>? What <b>had you been doing</b> the evening before?" },
        { icon: "😅", short: "trouble", q: "What do you sometimes <b>have trouble</b> with — at school or at home?" },
        { icon: "🏃", short: "out of breath", q: "Tell me about a time you arrived somewhere <b>out of breath</b>. Why? What <b>had happened</b>?" }
      ]
    },

    { type: "part", n: "05", icon: "stopwatch", title: "Speed", text: "had been + -ing and have — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "had been", prompt: "my hands / dirty / I / fix my bike", answers: ["My hands were dirty because I had been fixing my bike.", "My hands were dirty because I'd been fixing my bike."] },
        { cue: "had been", prompt: "we / play / for an hour / when / it / start / to rain", answers: ["We had been playing for an hour when it started to rain.", "We'd been playing for an hour when it started to rain."] },
        { cue: "? had been", prompt: "how long / you / wait", answers: ["How long had you been waiting?"] },
        { cue: "− had been", prompt: "she / not live / there long", answers: ["She hadn't been living there long.", "She had not been living there long."] },
        { cue: "know (not -ing)", prompt: "we / know / each other / for years", answers: ["We had known each other for years.", "We'd known each other for years."] },
        { cue: "now", prompt: "I / wait / for 20 minutes (the bus isn’t here)", answers: ["I have been waiting for 20 minutes.", "I've been waiting for 20 minutes."] },
        { cue: "have got", prompt: "she / two brothers", answers: ["She has got two brothers.", "She's got two brothers."] },
        { cue: "− have", prompt: "I / not / have / any questions", answers: ["I don't have any questions.", "I do not have any questions.", "I haven't got any questions."] },
        { cue: "? have", prompt: "you / have / a car / when you lived in Chicago", answers: ["Did you have a car when you lived in Chicago?"] },
        { cue: "past have", prompt: "Lisa / long hair / as a kid", answers: ["Lisa had long hair as a kid."] },
        { cue: "have + -ing", prompt: "Mark / a shower (now)", answers: ["Mark is having a shower.", "Mark's having a shower."] },
        { cue: "? have", prompt: "you / have / trouble / finding it", answers: ["Did you have trouble finding it?"] }
      ]
    },

    /* ======================= LESSON 2 ======================= */
    { type: "part", n: "06", icon: "repeat", title: "Lesson 2 · Last time…", text: "had been doing · have / have got" },

    {
      type: "mcq", label: "review · last lesson", sticker: "repeat",
      title: "Remember Lesson 1?",
      instructions: "Six quick ones. Choose the right answer.",
      items: [
        { q: "The ground was wet. It ___.", options: ["had been raining", "has been raining", "was raining yet"], answer: 0 },
        { q: "At last the bus came. I ___ for half an hour.", options: ["’ve been waiting", "’d been waiting", "was waited"], answer: 1 },
        { q: "We were best friends. We ___ each other since first grade.", options: ["’d been knowing", "’d known", "knew since"], answer: 1 },
        { q: "“Are you OK?” “Not really. ___ a headache.”", options: ["I’m having", "I’ve got", "I had got"], answer: 1 },
        { q: "___ a phone when you were eight?", options: ["Had you", "Did you have", "Had you got"], answer: 1 },
        { q: "Sorry, I can’t talk now — I ___ lunch with my grandma.", options: ["have got", "’m having", "’ve got"], answer: 1 }
      ]
    },

    { type: "part", n: "07", icon: "rewind", title: "I used to…", text: "English Grammar in Use · Unit 18 A–F" },

    {
      type: "rule", label: "grammar · used to", sticker: "rewind",
      title: "Not any more",
      html: `
        <div class="ff">
          <div><b class="t">A–B · often in the past, not now</b><i>Nicole <b>used to travel</b> a lot. Now she stays at home.<br>I <b>used to play</b> tennis, but I don’t play much now.</i><br>Also states: <i>This store <b>used to be</b> a movie theater. I never <b>used to like</b> coffee.</i></div>
          <div><b class="t">C · past only</b>There is no <s>I use to</s> for now — use the present simple:<br>past <i>we <b>used to live</b> · there <b>used to be</b></i><br>now <i>we <b>live</b> · there <b>is</b></i></div>
          <div><b class="t">D · ? and −</b><i><b>Did</b> you <b>use to</b> eat a lot of candy?</i> (no -d!)<br><i>I <b>didn’t use to</b> like him.</i><br>Short answer: <i>“Do you skate?” “Not now, but I <b>used to</b>.”</i></div>
          <div><b class="t">E–F · don’t mix them up</b><i>I <b>used to watch</b> TV a lot.</i> = habit, finished<br><i>I <b>was watching</b> TV when Rob called.</i> = in the middle of<br><i>I <b>used to live</b> alone.</i> ≠ <i>I’<b>m used to living</b> alone</i> (= it’s normal for me)</div>
        </div>`
    },

    {
      type: "gapfill", label: "grammar · used to", sticker: "rewind",
      title: "Complete with used to / use to / didn’t use to",
      instructions: "Write the missing words. Look at the verb in brackets.",
      items: [
        { text: "Sophie [[used to ride]] a scooter, but last year she sold it and bought a bike. (ride)", why: "habit/state, finished → used to + verb" },
        { text: "What games [[did you use to play]] when you were a kid? (you / play)", why: "question → did … use to (no -d)" },
        { text: "I [[didn't use to like|did not use to like|never used to like]] mushrooms, but now I love them. (not / like)", why: "negative → didn’t use to" },
        { text: "There [[used to be]] a bookstore on our street. Now it’s a coffee shop. (be)", why: "there used to be" },
        { text: "It only takes me 20 minutes to get to school now. It [[used to take]] almost an hour. (take)", why: "used to + base verb" },
        { text: "Ethan and I [[used to be]] best friends, but we aren’t friends any more. (be)", why: "state that isn’t true now" }
      ]
    },

    { type: "part", n: "08", icon: "framed", title: "The family album", text: "🆕 Mini-game · then and now" },

    {
      type: "album", label: "🆕 mini-game · then & now", sticker: "framed",
      title: "The family album",
      instructions: "Open each page. Drag the <b>time machine</b> from then to now, choose the right sentence (<b>one try</b>), then <b>say it</b> into the mic. If the mic can’t hear you, your teacher presses ✓.",
      items: [
        { who: "Grandma Rose", thenIcon: "house", nowIcon: "metro", thenYear: "1975", thenCap: "on a farm in Iowa", nowCap: "an apartment in Chicago",
          options: ["She used to live on a farm, but now she lives in the city.", "She use to live on a farm, but now she lives in the city.", "She used to living on a farm, but now she used to live in the city."], answer: 0,
          why: "used to + base verb for the past · present simple for now", say: "She used to live on a farm, but now she lives in the city.", keys: ["used to live on a farm"] },
        { who: "Mason", thenIcon: "icecream", nowIcon: "apple", thenYear: "2015", thenCap: "candy every day", nowCap: "fruit and salads",
          options: ["He was used to eat a lot of candy, but now he eats fruit.", "He used to eat a lot of candy, but now he eats fruit.", "He used to eating a lot of candy, but now he eats fruit."], answer: 1,
          why: "was used to ≠ used to", say: "He used to eat a lot of candy, but now he eats fruit.", keys: ["used to eat a lot of candy", "used to eat candy"] },
        { who: "Our street", thenIcon: "film", nowIcon: "store", thenYear: "1998", thenCap: "the Rex movie theater", nowCap: "a supermarket",
          options: ["There use to be a movie theater, but now there's a supermarket.", "There was used to be a movie theater, but now there's a supermarket.", "There used to be a movie theater, but now there's a supermarket."], answer: 2,
          why: "there used to be … / now there is …", say: "There used to be a movie theater, but now there's a supermarket.", keys: ["used to be a movie theater", "used to be a movie theatre", "used to be a cinema"] },
        { who: "Ava", thenIcon: "eyeroll", nowIcon: "coffee", thenYear: "2019", thenCap: "“Coffee? Yuck!”", nowCap: "two cups a day",
          options: ["She didn't use to like coffee, but now she drinks it every day.", "She didn't used to like coffee, but now she drinks it every day.", "She used to not liking coffee, but now she drinks it every day."], answer: 0,
          why: "negative → didn’t use to (no -d)", say: "She didn't use to like coffee, but now she drinks it every day.", keys: ["did not use to like coffee", "didn't use to like coffee", "never used to like coffee"] },
        { who: "Dad", thenIcon: "tv", nowIcon: "swimmer", thenYear: "2020", thenCap: "TV every evening", nowCap: "swimming three times a week",
          options: ["He used to watch TV every evening, but now he goes swimming.", "He used to watching TV every evening, but now he goes swimming.", "He was watching TV every evening, but now he used to go swimming."], answer: 0,
          why: "used to watch = a habit that stopped", say: "He used to watch TV every evening, but now he goes swimming.", keys: ["used to watch tv", "used to watch television"] },
        { who: "Chloe", thenIcon: "phone", nowIcon: "mobile", thenYear: "2012", thenCap: "her first old phone", nowCap: "a new smartphone",
          options: ["Did she used to have an old phone? Yes, she did.", "She used to have an old phone, but now she has a smartphone.", "She uses to have an old phone, but now she has a smartphone."], answer: 1,
          why: "used to have (past) · has (now)", say: "She used to have an old phone, but now she has a smartphone.", keys: ["used to have an old phone", "used to have a old phone"] }
      ]
    },

    {
      type: "correct", label: "fix the used to", sticker: "tools",
      title: "Used to — fix it",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I use to play the piano when I was a kid.", answers: ["I used to play the piano when I was a kid."] },
        { wrong: "Did you used to walk to school?", answers: ["Did you use to walk to school?"] },
        { wrong: "My brother used to playing video games all night.", answers: ["My brother used to play video games all night."] },
        { wrong: "We used to live in Lviv, but now we are living in Kyiv for good.", answers: ["We used to live in Lviv, but now we live in Kyiv.", "We used to live in Lviv, but now we live in Kyiv for good."] }
      ]
    },

    { type: "part", n: "09", icon: "calendar", title: "Growing up", text: "English Vocabulary in Use · Unit 14 A–C" },

    {
      type: "rule", label: "vocabulary · ages and stages", sticker: "calendar",
      title: "From baby to retired",
      html: `
        <div class="ff">
          <div><b class="t">A · ages and stages</b><b>birth</b> → a <b>baby</b> (0–1) → a <b>toddler</b> (1–3) → a <b>child</b> (3–12): your <b>childhood</b> → a <b>teenager</b> (13–19): you’re <b>in your teens</b> → an <b>adult</b> (18+) → <b>middle-aged</b> (40+) → <b>retirement</b> (about 65): people are <b>retired</b> → <b>old age</b>: we say <b>elderly</b> people</div>
          <div><b class="t">B · about how old?</b>She’s in her <b>early twenties</b> (21–23) · <b>mid-fifties</b> (54–56) · <b>late seventies</b> (77–79)<br>He’s <b>nearly / almost</b> eighty. · She’s <b>roughly / approximately</b> thirty.<br>⚠ He’s 30 / 30 years old (not <s>has 30</s>) · a <b>30-year-old</b> man (not <s>30-years-old</s>)</div>
          <div><b class="t">C · past and present</b>be <b>brought up</b> (= looked after until you’re an adult) · <b>grow up</b> in the city · be <b>dead</b> ↔ <b>alive</b> · <b>strict</b> parents · <b>at first</b> (= at the beginning) · <b>in the end</b> (= finally) · <b>manage to</b> do something (= do it, but it was hard) · <b>stay out late</b></div>
          <div><b class="t">let & allow</b><i>My dad <b>let</b> me drive his car.</i> (let + person + verb)<br><i>I <b>was allowed to</b> stay up late.</i> (allow + to, often passive)<br><i>You’<b>re not allowed to</b> use phones here.</i> (not <s>It’s not allowed to…</s>)</div>
        </div>`
    },

    {
      type: "match", label: "vocabulary · ages and stages", sticker: "calendar",
      title: "Who is it?",
      instructions: "Drag each word to its description — or tap a word, then tap a gap.",
      pairs: [
        ["a toddler", "a little kid who is just learning to walk"],
        ["a teenager", "someone who is 13–19 years old"],
        ["middle-aged", "about 45 — in the middle of your life"],
        ["retired", "doesn’t work any more, usually after 65"],
        ["elderly", "a polite word for old people"],
        ["childhood", "the time when you are a child"],
        ["strict", "doesn’t let you do what you want"],
        ["in the end", "finally, after a long time"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · growing up", sticker: "pencil",
      title: "Grandpa Joe’s story",
      instructions: "Complete the story with one word in each gap.",
      items: [
        { text: "My grandpa Joe was [[brought]] up in a small town in Ohio.", why: "be brought up" },
        { text: "His parents were very [[strict]]: he wasn’t allowed to stay out late or watch TV on school nights.", why: "strict parents" },
        { text: "When he was in his [[teens]], he worked at a gas station every weekend.", why: "in his teens = 13–19" },
        { text: "At [[first]] he hated the job, but then he started to like it.", why: "at first = at the beginning" },
        { text: "He saved money for six years, and in the [[end]] he bought his own car.", why: "in the end = finally" },
        { text: "It was hard, but he [[managed]] to go to college too.", why: "manage to = do it, but it was hard" },
        { text: "My dad [[grew]] up in the city. His parents let him do almost anything!", why: "grow – grew – grown" },
        { text: "Now Grandpa is in his late seventies. He’s [[retired]], but he still fixes cars for fun.", why: "retired = doesn’t work any more" }
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 style · words in a text", sticker: "clipboard",
      title: "Growing up in the 90s",
      instructions: "Read the text and choose the right word for each gap (A–D). ⏱ 4 minutes.",
      items: [
        { q: "My mom grew up in a small town in the 1990s. Her parents were quite strict, so she wasn’t ___ to have a TV in her room.", options: ["A let", "B allowed", "C made", "D managed"], answer: 1 },
        { q: "Kids ___ to play outside all day and come home only for dinner.", options: ["A were used", "B use", "C used", "D using"], answer: 2 },
        { q: "Her parents never ___ her stay out late on school nights.", options: ["A let", "B allowed", "C gave", "D made"], answer: 0 },
        { q: "___ first, she found her new school in the city scary.", options: ["A In", "B On", "C By", "D At"], answer: 3 },
        { q: "It wasn’t easy, but she ___ to make friends quickly.", options: ["A could", "B managed", "C succeeded", "D got"], answer: 1 },
        { q: "In the ___, those friends became her friends for life.", options: ["A last", "B finish", "C end", "D final"], answer: 2 }
      ]
    },

    { type: "part", n: "10", icon: "speech", title: "When I was little", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · childhood", sticker: "speech",
      title: "Spin and talk",
      start: "Spin the wheel. Answer in 2–3 sentences — then ask me the same question.",
      items: [
        { icon: "🏠", short: "brought up", q: "Where were you <b>brought up</b>? Did you <b>use to</b> live somewhere else?" },
        { icon: "🧸", short: "toys", q: "What toys or games did you <b>use to</b> love when you were a <b>toddler</b> or a child?" },
        { icon: "🚫", short: "allowed", q: "What <b>weren’t you allowed to</b> do when you were little? What do your parents <b>let</b> you do now?" },
        { icon: "🌙", short: "late", q: "How late <b>are you allowed to</b> stay out now? Is it fair?" },
        { icon: "👵", short: "grandparents", q: "Tell me about your grandparents. Are they <b>retired</b>? What did they <b>use to</b> do?" },
        { icon: "🍬", short: "food", q: "What food did you <b>use to</b> hate as a kid? Do you like it now?" },
        { icon: "🏙️", short: "town", q: "What <b>used to be</b> in your neighborhood that isn’t there any more?" },
        { icon: "💪", short: "managed", q: "Tell me about something hard that you <b>managed to</b> do <b>in the end</b>." }
      ]
    },

    { type: "part", n: "11", icon: "stopwatch", title: "Speed", text: "used to and growing up — automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve sentences, twice each",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "used to", prompt: "I / play tennis / but now I don’t", answers: ["I used to play tennis, but now I don't.", "I used to play tennis but now I don't."] },
        { cue: "? used to", prompt: "you / eat a lot of candy / as a kid", answers: ["Did you use to eat a lot of candy as a kid?"] },
        { cue: "− used to", prompt: "I / not / like / him", answers: ["I didn't use to like him.", "I did not use to like him."] },
        { cue: "there", prompt: "there / be / a movie theater / here", answers: ["There used to be a movie theater here."] },
        { cue: "now", prompt: "we / used to live / in a village / now / we / live / in a city", answers: ["We used to live in a village, but now we live in a city.", "We used to live in a village and now we live in a city.", "We used to live in a village, now we live in a city."] },
        { cue: "short answer", prompt: "“Do you skate?” “Not now, but I …”", answers: ["Not now, but I used to.", "I used to."] },
        { cue: "passive", prompt: "I / bring up / in Odesa", answers: ["I was brought up in Odesa."] },
        { cue: "let", prompt: "my parents / let / me / stay out late", answers: ["My parents let me stay out late."] },
        { cue: "allowed", prompt: "I / not / allow / stay out late", answers: ["I wasn't allowed to stay out late.", "I was not allowed to stay out late.", "I'm not allowed to stay out late.", "I am not allowed to stay out late."] },
        { cue: "age", prompt: "she / 30 / a ___-year-old woman", answers: ["She is a 30-year-old woman.", "She's a 30-year-old woman.", "She is a thirty-year-old woman."] },
        { cue: "manage", prompt: "it was hard / but / I / manage / pass", answers: ["It was hard, but I managed to pass.", "It was hard but I managed to pass."] },
        { cue: "teens", prompt: "my cousins / be / in their teens", answers: ["My cousins are in their teens."] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: the right form",
      instructions: "Write the missing words and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "? used to", prompt: "Did you ___ walk to school?", answers: ["use to"] },
        { cue: "+ used to", prompt: "I ___ walk to school.", answers: ["used to"] },
        { cue: "now", prompt: "I used to walk, but now I ___ the bus.", answers: ["take"] },
        { cue: "had been", prompt: "She was tired. She ___ all day. (work)", answers: ["had been working", "'d been working"] },
        { cue: "know", prompt: "We ___ each other for years. (past, know)", answers: ["had known", "'d known"] },
        { cue: "have", prompt: "Where’s Mark? He’s ___ a shower.", answers: ["having"] },
        { cue: "have", prompt: "___ you have a phone when you were ten?", answers: ["Did"] },
        { cue: "13–19", prompt: "She’s in her ___.", answers: ["teens"] },
        { cue: "1–3", prompt: "a little kid learning to walk = a ___", answers: ["toddler"] },
        { cue: "65+", prompt: "He doesn’t work any more. He’s ___.", answers: ["retired"] },
        { cue: "finally", prompt: "In the ___, we won.", answers: ["end"] },
        { cue: "at the beginning", prompt: "At ___, I didn’t like it.", answers: ["first"] }
      ]
    },

    { type: "part", n: "12", icon: "pencil", title: "Writing", text: "When I was a kid." },

    {
      type: "write", label: "writing · when I was a kid", sticker: "pencil",
      title: "When I was a kid",
      instructions: "Write <b>80–100 words</b> about your childhood and how things have changed. Use <b>used to</b> 3 times, <b>didn’t use to</b> once, <b>let</b> or <b>allowed to</b>, and at least <b>3 words</b> from the list.",
      words: ["brought up", "grew up", "childhood", "strict", "allowed", "let me", "at first", "in the end", "managed to", "in my teens", "toddler", "stay out late"],
      checks: [
        { label: "used to + verb (3 times)", pattern: "\\bused to\\s+\\w+", min: 3 },
        { label: "didn’t use to (once)", pattern: "\\b(didn['’]t|did not|never)\\s+used? to\\b" },
        { label: "let … / allowed to …", pattern: "\\b(let|lets|allowed to)\\b" },
        { label: "no “use to” after I/we/he… in + sentences", pattern: "^(?![\\s\\S]*\\b(I|we|you|they|he|she|it)\\s+use to\\b)[\\s\\S]+$" },
        { label: "3+ words from the list (they light up)", words: 3 },
        { label: "80+ words", pattern: "\\b[A-Za-z’']+\\b", min: 80 }
      ],
      sample: "I was brought up in Kharkiv, but we moved to Kyiv when I was in my teens. When I was a toddler, I used to sleep with a huge teddy bear. My parents were quite strict: I wasn’t allowed to have a phone until I was eleven. I used to play outside with my cousins every evening, and we used to build forts in the yard. I didn’t use to like reading, but now I read every night. At first, my new school was scary, but in the end I made great friends. Now my parents let me stay out late on Fridays."
    },

    { type: "part", n: "13", icon: "star", title: "Error log", text: "Every mistake — we review them next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
