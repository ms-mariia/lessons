const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "misunderstood-impact3-u2",
  kicker: "misunderstood animals · could have / must have · infinitives",
  titleHTML: 'Myth <em>busters</em>',
  title: "Myth busters",
  subtitle: "Snakes, cockroaches, wasps, bats and leopard seals — the animals everyone gets wrong. Plus speculating about the past, infinitives with and without to, and a process description.",
  stickers: ["snake", "octopus"],
  confetti: ["snake", "octopus", "frog", "star", "sparkles"],

  sections: [

    /* ================= LESSON 1 ================= */
    { type: "part", n: "00", icon: "repeat", title: "Last time…", text: "Lesson 1 · Who am I? — quick check" },

    {
      type: "mcq", label: "review · last time", sticker: "repeat",
      title: "Who am I? — the traps",
      instructions: "Six sentences from the last unit. Choose the right answer.",
      items: [
        { q: "You’re really competitive, ___?", options: ["are you", "aren’t you", "don’t you"], answer: 1 },
        { q: "Your sister doesn’t like horror movies, ___?", options: ["does she", "doesn’t she", "is she"], answer: 0 },
        { q: "Let’s take a break, ___?", options: ["will we", "shall we", "don’t we"], answer: 1 },
        { q: "He never shares anything. He’s so ___ .", options: ["generous", "selfish", "outgoing"], answer: 1 },
        { q: "She’s ___ to win the race — nothing will stop her.", options: ["determined", "jealous", "shy"], answer: 0 },
        { q: "___ drives me crazy when people talk during a movie.", options: ["This", "There", "It"], answer: 2 }
      ]
    },

    { type: "part", n: "01", icon: "cat", title: "To start", text: "Lesson 1 · Popular or not?" },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "cat",
      title: "Cute or creepy?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A cat lying in the sun" src="${IMG("cat.jpg")}"><figcaption><b>A · everyone’s favorite?</b><small>Photo: Basile Morin · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="An old film camera" src="${IMG("camera.jpg")}"><figcaption><b>B · a wildlife photographer’s tool</b><small>Photo: Friedrich Haag · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>Photo A: why do people love cats and dogs but hate rats, snakes and spiders? Is it fair?</li>
          <li>How would you describe a crocodile? What would you do if you saw one in the wild?</li>
          <li>Of snakes, spiders and crocodiles, which do you like the <b>least</b>? Why?</li>
          <li>Photo B: wildlife photographers spend months near “scary” animals. Why might they do that?</li>
        </ol>
        <p>💡 A conservation biologist once said that if you don’t care about one small snake, why would you care about anything else — <b>every animal is part of a great web</b>. Do you agree?</p>`
    },

    { type: "part", n: "02", icon: "snake", title: "Learn new words", text: "Lesson 1 · Vocabulary · misunderstood animals" },

    {
      type: "rule", label: "vocabulary · bad reputation", sticker: "snake",
      title: "Why do people hate them?",
      html: `
        <div class="ff">
          <div><b class="t">yuck!</b><b>slimy</b> · <b>disgusting</b> · <b>filthy</b> (= very dirty) · covered in <b>germs</b> · <b>decay</b> (dead animals decay) · a <b>pest</b><br><i>People think cockroaches are filthy pests.</i></div>
          <div><b class="t">danger!</b><b>aggressive</b> · <b>poisonous</b> · <b>poison</b> (v. / n.) · <b>sting</b> (stung, stung) · <b>destroy</b><br><i>Most poisonous snakes prefer to hide.</i></div>
          <div><b class="t">why they matter</b><b>beneficial</b> (to) · <b>crucial</b> (= absolutely necessary) · the <b>ecosystem</b> · a <b>species</b><br><i>Every species plays a crucial role in the ecosystem.</i></div>
          <div><b class="t">getting it wrong</b>a <b>misconception</b> · <b>misunderstood</b> · <b>unpopular</b> · <b>untrue</b><br><i>It’s a common misconception that snakes are slimy.</i></div>
        </div>
        <p>🗣 <b>mis-</b> = wrongly: misunderstand, misconception · <b>un-</b> = not: unpopular, untrue</p>`
    },

    {
      type: "match", label: "vocabulary · meanings", sticker: "snake",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["slimy", "wet and slippery, like a snail"],
        ["filthy", "very dirty"],
        ["aggressive", "likely to attack"],
        ["poisonous", "can make you sick or kill you"],
        ["crucial", "absolutely necessary"],
        ["beneficial", "good for someone or something"],
        ["ecosystem", "all the living things in one environment"],
        ["misconception", "a wrong idea that many people believe"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · in context", sticker: "frog",
      title: "Popular? Unpopular?",
      instructions: "Write one word from the lesson in each gap.",
      items: [
        { text: "Why are some animals popular while others are so [[unpopular]]?" + H("not liked by many people"), why: "un- + popular." },
        { text: "Many people think snakes are [[slimy]] to touch, but their skin is smooth and dry." + H("s… = wet and slippery"), why: "slimy." },
        { text: "Another myth is that snakes are [[aggressive]] and attack humans for no reason." + H("a… = likely to attack"), why: "aggressive." },
        { text: "People think cockroaches are dirty [[pests]] that hide in filthy places." + H("p… = annoying animals or insects"), why: "pests (plural)." },
        { text: "In fact, cockroaches clean themselves as often as cats do — they aren’t covered in [[germs]]." + H("g… = tiny things that cause illness"), why: "covered in germs." },
        { text: "Most wasp species don’t [[sting]] at all." + H("s… = what a wasp or bee does"), why: "sting (stung, stung)." },
        { text: "Every species plays a [[crucial]] role in the ecosystem." + H("c… = absolutely necessary"), why: "play a crucial role in." },
        { text: "Even misunderstood animals are [[beneficial]] to humans in many ways." + H("b… to = good for"), why: "beneficial to." }
      ]
    },

    {
      type: "dragwords", label: "vocabulary · a crocodile story", sticker: "fish",
      title: "Even crocodiles matter",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["filthy", "germs"],
      items: [
        "As a child, the biologist collected snakes and lizards. Some people think these animals are [[disgusting]], but they matter.",
        "Some of the snakes she studies are [[poisonous]], so she is always careful.",
        "Crocodiles dig holes in the marshes that hold water — they play a role in the [[ecosystem]].",
        "Some people want to [[destroy]] the crocodiles because they are afraid of them.",
        "Without the crocodiles, other animals would have no water. They are [[crucial]] for the whole area.",
        "So even scary crocodiles are [[beneficial]] to other animals — and to us."
      ]
    },

    {
      type: "dragwords", label: "collocations · word partners", sticker: "puzzle",
      title: "Words that go together",
      instructions: "Complete the collocations. <b>Two words are extra.</b>",
      extra: ["make", "do"],
      items: [
        "Wasps [[have]] a bad reputation.",
        "Every animal [[plays]] a crucial role in the ecosystem.",
        "It’s a [[common]] misconception that bats are blind.",
        "Snakes don’t attack humans for no [[reason]].",
        "Some insects help [[control]] other pest populations.",
        "Bees and wasps help [[pollinate]] flowers.",
        "Vampire bats [[contribute]] to medical research.",
        "Cockroaches will hide wherever they can in order to [[survive]]."
      ]
    },

    { type: "part", n: "03", icon: "speech", title: "Surprise! Disbelief!", text: "Lesson 1 · Speaking strategy" },

    {
      type: "rule", label: "speaking · strategy", sticker: "speech",
      title: "Really? You can’t be serious!",
      html: `
        <div class="vs">
          <div><b class="t">surprise 😮</b>Wow! Really?<br>That’s amazing!<br>No way!</div>
          <div><b class="t">disbelief 🤨</b>Oh, come on! You can’t be serious.<br>That’s hard to believe.<br>You’re joking! / Are you sure about that?</div>
        </div>
        <p>💡 Surprise = you believe it, but it’s new. Disbelief = you think it might not be true.</p>`
    },

    {
      type: "dragwords", label: "speaking · dialogue", sticker: "speech",
      title: "Fun facts about animals",
      instructions: "Complete the dialogue with the phrases. <b>One phrase is extra.</b>",
      extra: ["That’s amazing!"],
      items: [
        "Leo: Did you know spiders have six or eight eyes? — Mia: [[Are you sure about that?]]",
        "Leo: Yes, I looked it up. And honeybees die after their first sting. — Mia: [[Wow! Really?]] I didn’t know that.",
        "Mia: Bees talk to each other by dancing. — Leo: [[Oh, come on! You can’t be serious.]]",
        "Leo: Look — bees have got hair on their eyes! — Mia: [[No way!]]",
        "Mia: A giant squid can have eyes as big as a basketball. — Leo: [[That’s hard to believe.]]"
      ]
    },

    {
      type: "wheel", label: "speaking · true or untrue?", sticker: "speech",
      title: "Two truths and a lie",
      start: "Spin. Tell me a surprising story about yourself on that topic — true or untrue. I react with surprise or disbelief and guess. Then swap.",
      items: [
        { icon: "🐍", short: "animal", q: "A time you met a <b>scary animal</b>." },
        { icon: "🕷️", short: "fear", q: "Something you were <b>afraid of</b> as a young child." },
        { icon: "🏆", short: "talent", q: "A strange <b>talent</b> you have." },
        { icon: "🍕", short: "food", q: "The most <b>disgusting</b> food you’ve ever tried." },
        { icon: "✈️", short: "trip", q: "Something surprising that happened on a <b>trip</b>." },
        { icon: "🐾", short: "pet", q: "A <b>pet</b> you (or a friend) had." }
      ]
    },

    /* ================= LESSON 2 ================= */
    { type: "part", n: "04", icon: "search", title: "Speculating about the past", text: "Lesson 2 · Grammar · could have / must have" },

    {
      type: "rule", label: "grammar · modals", sticker: "search",
      title: "What happened? How sure are you?",
      html: `
        <div class="ff">
          <div><b class="t">not sure 🤷</b><b>could have</b> + V3 · <b>might have</b> + V3<br><i>They canceled their hike. They could have read about the escaped bear.</i><br><i>He won’t go in the water. He might have seen a jellyfish.</i></div>
          <div><b class="t">fairly sure 🙂</b><b>may have</b> + V3<br><i>She won’t get out of the car. She may have heard the neighbor’s dogs fighting.</i></div>
          <div><b class="t">very sure ✅</b><b>must have</b> + V3<br><i>They took her to the hospital immediately. That spider must have been poisonous.</i></div>
          <div><b class="t">form</b>modal + <b>have</b> + past participle<br>must have <b>seen</b> · may have <b>been</b> · might have <b>heard</b><br><s>must have saw</s> ✗</div>
        </div>`
    },

    {
      type: "mcq", label: "grammar · how sure?", sticker: "search",
      title: "Choose the modal",
      instructions: "Look at the certainty in brackets and choose the best answer.",
      items: [
        { q: "Alice turned on the kitchen light and screamed. She ___ a mouse. (very sure)", options: ["must have seen", "might have seen", "must see"], answer: 0 },
        { q: "Don kept scratching his arms all night. Mosquitoes ___ him. (fairly sure)", options: ["must bite", "may have bitten", "may have bit"], answer: 1 },
        { q: "Julia heard something running inside the walls. It ___ a rat. (not sure)", options: ["could have been", "must have been", "could be have"], answer: 0 },
        { q: "The trash can was on its side. A raccoon ___ it over. (very sure)", options: ["might have knocked", "must have knocked", "must knocked"], answer: 1 },
        { q: "She screamed after biting into her sandwich. There ___ a bug in it. (not sure)", options: ["must have been", "might have been", "might been"], answer: 1 },
        { q: "They ran as fast as they could. They ___ a bear. (fairly sure)", options: ["may have seen", "must have seen", "may have saw"], answer: 0 }
      ]
    },

    {
      type: "rephrase", label: "grammar · speculate", sticker: "search",
      title: "Say it with a modal",
      instructions: "Rewrite each sentence with <b>could / may / might / must have</b>.",
      items: [
        { prompt: "I’m very sure that she saw a spider.", key: "very sure", answers: ["She must have seen a spider."] },
        { prompt: "Maybe he read about the shark attack. (not sure — might)", key: "not sure", answers: ["He might have read about the shark attack."] },
        { prompt: "I’m fairly sure they heard the wolves.", key: "fairly sure", answers: ["They may have heard the wolves."] },
        { prompt: "It’s possible that a wasp stung her. (could)", key: "not sure", answers: ["A wasp could have stung her."] },
        { prompt: "I’m certain the snake was scared.", key: "very sure", answers: ["The snake must have been scared."] },
        { prompt: "Perhaps the dog smelled the food. (might)", key: "not sure", answers: ["The dog might have smelled the food.", "The dog might have smelt the food."] }
      ]
    },

    {
      type: "rule", label: "vocabulary · spider bites", sticker: "thermometer",
      title: "Be prepared: spider bites",
      html: `
        <div class="article">
          <span class="tag">first aid poster</span>
          <h4>Scared of spider bites? Here’s what to do.</h4>
          <p>• A spider <b>bite</b> can <b>hurt</b> a lot. • Stay <b>calm</b> and try not to get <b>upset</b>. • If the spider might be poisonous, don’t move around: moving makes the <b>venom</b> travel through your body faster. • Wash the bite with soap and water, then put a cold, wet cloth or some ice on it. • If the bite is on an arm or a leg, keep it higher than your heart. • <b>Call for help immediately.</b></p>
        </div>
        <p>📌 <b>be scared of</b> · a <b>bite</b> / to <b>bite</b> (bit, bitten) · <b>hurt</b> · stay <b>calm</b> · get <b>upset</b> · <b>venom</b> (poison from a snake, spider or scorpion)</p>`
    },

    {
      type: "gapfill", label: "vocabulary · spider bites", sticker: "thermometer",
      title: "Stung by a scorpion?",
      instructions: "The same advice works for some scorpion stings. Write one word in each gap.",
      items: [
        { text: "My little brother is really scared [[of]] scorpions." + H("be scared …"), why: "be scared of." },
        { text: "If you are stung, try to stay [[calm]]." + H("c… = not worried"), why: "stay calm." },
        { text: "Don’t get [[upset]] — panic only makes it worse." + H("u… = worried, unhappy"), why: "get upset." },
        { text: "Don’t move too much, or the [[venom]] will spread faster." + H("v… = the poison"), why: "venom." },
        { text: "A sting can [[hurt]] a lot, so put ice on it." + H("h… = be painful"), why: "hurt (hurt, hurt)." },
        { text: "Call a doctor if you think the scorpion was [[poisonous]]." + H("p… = has poison"), why: "poisonous." }
      ]
    },

    { type: "part", n: "05", icon: "joystick", title: "Myth or fact?", text: "Lesson 2 · Game" },

    {
      type: "mythfact", label: "game · myth busters", sticker: "joystick",
      title: "Swipe: myth or fact?",
      instructions: "Read each card. Swipe <b>left</b> (or press ← Myth) if it’s a myth, <b>right</b> (Fact →) if it’s true. Then bust each myth: choose the true sentence. One try per card!",
      cards: [
        { icon: "🐍", text: "Snakes are slimy to touch.", fact: false, why: "A snake’s skin is smooth and dry.", options: ["A snake’s skin is smooth and dry.", "Only poisonous snakes are slimy.", "Snakes are slimy only in winter."], answer: 0 },
        { icon: "🐍", text: "Most snakes would rather escape or hide than attack a person.", fact: true, why: "They usually attack only if they’re surprised or attacked first." },
        { icon: "🪳", text: "Cockroaches are filthy and covered in germs.", fact: false, why: "They clean themselves all the time — as much as cats do.", options: ["They clean themselves as much as cats do.", "They only live in filthy places.", "They don’t carry germs because they eat poison."], answer: 0 },
        { icon: "🐝", text: "Most wasp species don’t sting at all.", fact: true, why: "The ones that do usually protect their young or react to people waving their hands." },
        { icon: "🦇", text: "Bats are blind, so they fly into your hair.", fact: false, why: "Bats can see, and they don’t get caught in people’s hair.", options: ["Bats can see and they avoid people’s hair.", "Bats are blind but only during the day.", "Bats fly into hair because they like warm places."], answer: 0 },
        { icon: "🧛", text: "Vampire bats suck blood through their fangs.", fact: false, why: "They make a tiny cut with their fangs and then lick the blood.", options: ["They make a small cut and lick the blood.", "They drink blood through a tube in their tongue.", "They only drink blood from humans."], answer: 0 },
        { icon: "🐄", text: "A vampire bat’s bite is lethal to a cow.", fact: false, why: "The bite isn’t lethal — the cow often doesn’t even wake up.", options: ["The bite isn’t lethal and doesn’t hurt the animal.", "Only bites on horses are lethal.", "The bite is lethal after half an hour."], answer: 0 },
        { icon: "💉", text: "Scientists study vampire bats to develop new medicines.", fact: true, why: "Their saliva keeps blood flowing — it could help people with heart problems." },
        { icon: "🦭", text: "A leopard seal tried to attack a wildlife photographer.", fact: false, why: "She tried to feed him penguins!", options: ["She tried to feed him penguins.", "She stole his camera.", "She swam away and never came back."], answer: 0 },
        { icon: "🐊", text: "Crocodile parents carry their babies in their mouths to protect them.", fact: true, why: "Crocodiles are caring parents and guard their young for up to two years." }
      ]
    },

    {
      type: "wheel", label: "speaking · what happened?", sticker: "search",
      title: "Speculate!",
      start: "Spin. Say what might, may, could or must have happened — at least three ideas, from “not sure” to “very sure”.",
      items: [
        { icon: "🩹", short: "bite", q: "Your friend shows you a strange <b>bite</b> on his arm." },
        { icon: "😱", short: "scream", q: "Your neighbor <b>screamed</b> and ran out of her garage." },
        { icon: "🚫", short: "beach", q: "Your cousin refuses to go to the <b>beach</b> again." },
        { icon: "🗑️", short: "trash", q: "There is <b>trash</b> all over the sidewalk this morning." },
        { icon: "🐕", short: "dog", q: "The dog is <b>barking</b> at the bushes all night." },
        { icon: "🎒", short: "bag", q: "Your bag has a big <b>hole</b> in it after the camping trip." }
      ]
    },

    /* ================= LESSON 3 ================= */
    { type: "part", n: "06", icon: "eye", title: "Reading: the truth about vampire bats", text: "Lesson 3 · Reading" },

    {
      type: "rule", label: "reading · before you read", sticker: "eye",
      title: "What do you know about bats?",
      html: `
        <ol class="qs">
          <li>Make two lists: five things you <b>think</b> are true about bats, and five things you’re not sure about.</li>
          <li>Why are people afraid of bats? Where do those ideas come from?</li>
        </ol>
        <p>📌 New words: <b>fangs</b> (long sharp teeth) · <b>lethal</b> (can kill) · <b>lick</b> (move your tongue over something) · a <b>myth</b> (a false story many people believe) · <b>suck</b> (pull liquid into your mouth)</p>`
    },

    {
      type: "mcq", label: "vocabulary · before you read", sticker: "eye",
      title: "Fangs, myths and licking",
      instructions: "Choose the right word.",
      items: [
        { q: "Vampires in movies have long, sharp ___ .", options: ["fangs", "germs", "wings"], answer: 0 },
        { q: "A kitten likes to ___ milk from a bowl.", options: ["suck", "lick", "sting"], answer: 1 },
        { q: "It’s a ___ that bats are blind.", options: ["myth", "venom", "species"], answer: 0 },
        { q: "Some snake bites can be ___ if you don’t get help.", options: ["lethal", "slimy", "beneficial"], answer: 0 },
        { q: "Mosquitoes ___ blood through a tiny tube.", options: ["lick", "suck", "decay"], answer: 1 }
      ]
    },

    {
      type: "rule", label: "reading · article", sticker: "openbook",
      title: "Not so scary after all",
      html: `
        <div class="article">
          <span class="tag">nature</span>
          <h4>The truth about vampire bats</h4>
          <p>There are about 1,200 species of bats. Most of them eat insects or fruit, and a few catch scorpions, frogs or other small animals. Then there are the bats everyone is afraid of: vampire bats. And yes — they really do need blood to survive.</p>
          <p>Why are people so scared of bats? Partly because of all the <b>myths</b>. Some people believe bats are flying mice. Others say bats are blind and get caught in your hair. But the biggest myth connects vampire bats with the vampires of books, movies and TV shows.</p>
          <p>Movie vampires bite people in the neck with their <b>fangs</b> and <b>suck</b> their blood. Real vampire bats do have fangs, but they only use them to make a tiny cut in an animal’s skin. When the blood starts to flow, they <b>lick</b> it with their tongues — like a kitten drinking milk.</p>
          <p>Vampire bats feed on birds, cows, horses and other farm animals. They can drink quietly from a sleeping animal for half an hour without waking it up. Their bite isn’t <b>lethal</b>, and the animal doesn’t lose enough blood to be hurt. A vampire bat can live for about two days without food, which is usually enough time to find some. It almost never bites a human unless there is nothing else to eat.</p>
          <p>Vampire bats are even useful. While they drink, they produce substances that keep blood flowing. Scientists are studying these substances to make new medicines that could one day help people with heart attacks, strokes and other circulation problems.</p>
        </div>`
    },

    {
      type: "mcq", label: "reading · after you read", sticker: "openbook",
      title: "Check your understanding",
      instructions: "Choose the right answer.",
      items: [
        { q: "What is the main idea of the article?", options: ["Vampire bats are dangerous to people.", "Vampire bats are misunderstood and even useful.", "Bats are flying mice."], answer: 1 },
        { q: "How many species of bats are there?", options: ["about 120", "about 1,200", "about 12,000"], answer: 1 },
        { q: "How do vampire bats drink blood?", options: ["They suck it through their fangs.", "They lick it from a small cut.", "They bite the neck."], answer: 1 },
        { q: "Where do vampire bats usually get blood?", options: ["from people", "from farm animals and birds", "from insects"], answer: 1 },
        { q: "Why are vampire bats beneficial?", options: ["They help scientists develop medicines.", "They eat mosquitoes.", "They pollinate flowers."], answer: 0 }
      ]
    },

    {
      type: "dragwords", label: "reading · true or false? fix it", sticker: "openbook",
      title: "Myths vs. the article",
      instructions: "Each sentence is <b>false</b>. Put in the word that makes it true. <b>Two words are extra.</b>",
      extra: ["suck", "aggressive"],
      items: [
        "Vampire bats make a small cut and then [[lick]] the blood.",
        "Their bite is not [[lethal]] — the animal is not hurt.",
        "A vampire bat can live about [[two]] days without drinking blood.",
        "Bats are not blind — that’s a [[myth]].",
        "Vampire bats are a valuable source of information for medical [[research]].",
        "A vampire bat almost [[never]] bites humans."
      ]
    },

    { type: "part", n: "07", icon: "camera", title: "Video: face to face with a leopard seal", text: "Lesson 3 · Video" },

    {
      type: "rule", label: "video · before and after", sticker: "camera",
      title: "Face to face",
      html: `
        <ol class="qs">
          <li><b>Before you watch.</b> A wildlife photographer goes into icy Antarctic water to photograph a leopard seal. What do you think will happen?</li>
          <li><b>While you watch</b> (your book’s video, scene 2.1): which three words describe the leopard seal? <i>aggressive · big · caring · disgusting · nervous · predatory · terrified · useless</i></li>
          <li><b>After you watch.</b> How did the photographer feel when he first got into the water? What did the seal do to show a threat? What did she bring him? Why did she seem disgusted? What misconception did he have — and how did she change his mind?</li>
        </ol>
        <p>🗣 Use the speaking strategy: <i>No way! She brought him penguins?</i> · <i>That’s hard to believe!</i></p>`
    },

    {
      type: "mcq", label: "video · the true story", sticker: "camera",
      title: "The seal who wanted to help",
      instructions: "Read the short summary of the true story and choose the right answer.",
      items: [
        { q: "Leopard seals live in ___ .", options: ["the Antarctic", "the Amazon", "Australia"], answer: 0 },
        { q: "Many people think leopard seals are ___ predators.", options: ["deadly", "useless", "slimy"], answer: 0 },
        { q: "At first, the seal opened her huge mouth near the camera to ___ .", options: ["eat the camera", "show a threat", "say hello"], answer: 1 },
        { q: "Then she brought the photographer ___ .", options: ["a fish", "penguins", "his lost glove"], answer: 1 },
        { q: "She seemed disgusted because he ___ .", options: ["didn’t eat the penguins", "took too many photos", "swam away"], answer: 0 }
      ]
    },

    /* ================= LESSON 4 ================= */
    { type: "part", n: "08", icon: "cat", title: "Infinitives with and without to", text: "Lesson 4 · Grammar" },

    {
      type: "rule", label: "grammar · infinitives", sticker: "cat",
      title: "to hold or hold?",
      html: `
        <div class="vs">
          <div><b class="t">with to</b>after <b>want, agree, ask, begin, decide, like, need, plan, hope</b>: <i>He doesn’t want <b>to hold</b> rats.</i><br>after adjectives: <i>She’s excited <b>to hold</b> one.</i><br>purpose: <i>She’s going to the pet store <b>to buy</b> it.</i><br>as a subject / after a noun: <i><b>To hold</b> a rat is scary! That’s the rat <b>to get</b>!</i></div>
          <div><b class="t">without to</b>after modals: <i>I can’t <b>hold</b> one!</i> (can, will, might, could, should)<br>after <b>make</b> and <b>let</b>: <i>Make him <b>try</b> it. I’ll let her <b>buy</b> it.</i><br>after <b>see, hear, watch, feel</b>: <i>We’ll watch her <b>do</b> it.</i></div>
        </div>
        <p>💡 <b>help</b> works both ways: <i>I’ll help her (to) pay for it.</i></p>`
    },

    {
      type: "mcq", label: "grammar · to or no to?", sticker: "cat",
      title: "Choose the right form",
      instructions: "Choose the correct answer.",
      items: [
        { q: "My brother really wants ___ a pet rat.", options: ["get", "to get"], answer: 1 },
        { q: "My mom will absolutely not let him ___ one.", options: ["buy", "to buy"], answer: 0 },
        { q: "He’s planning ___ money for one anyway.", options: ["save", "to save"], answer: 1 },
        { q: "I can’t wait ___ what happens when Mom finds out!", options: ["see", "to see"], answer: 1 },
        { q: "She’ll make him ___ it back to the store.", options: ["take", "to take"], answer: 0 },
        { q: "I felt something ___ up my leg.", options: ["crawl", "to crawl"], answer: 0 },
        { q: "We asked them ___ their snake at home.", options: ["leave", "to leave"], answer: 1 },
        { q: "You might ___ to see what your spider is eating!", options: ["want", "to want"], answer: 0 }
      ]
    },

    {
      type: "correct", label: "grammar · fix it", sticker: "cat",
      title: "Find and fix",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "My parents won't let me to have a snake.", answers: ["My parents won't let me have a snake."] },
        { wrong: "I decided learn more about spiders.", answers: ["I decided to learn more about spiders."] },
        { wrong: "We heard the wolves to howl all night.", answers: ["We heard the wolves howl all night."] },
        { wrong: "She went to the zoo for see the bats.", answers: ["She went to the zoo to see the bats."] },
        { wrong: "He can to hold a tarantula!", answers: ["He can hold a tarantula!"] },
        { wrong: "The guide made us to wash our hands.", answers: ["The guide made us wash our hands."] }
      ]
    },

    { type: "part", n: "09", icon: "pencil", title: "Writing: a process description", text: "Lesson 4 · Writing" },

    {
      type: "rule", label: "writing · purpose and sequence", sticker: "pencil",
      title: "How it happens, step by step",
      html: `
        <div class="vs">
          <div><b class="t">purpose</b>in order to · so that</div>
          <div><b class="t">sequence</b>before · during · after · finally · first · then · next · while · little by little · meanwhile · over time</div>
        </div>
        <div class="article">
          <span class="tag">model</span>
          <h4>How I beat my fear of spiders</h4>
          <p>When I was eight, a huge spider ran across my pillow, and after that I was terrified of spiders. I checked my bed every night. But when I turned 13, I decided I couldn’t let my fear control me.</p>
          <p><b>First</b>, I read about spiders <b>in order to</b> understand them. I learned that they eat mosquitoes and flies, so they are beneficial to us. <b>Next</b>, I watched videos of spiders building webs. <b>Little by little</b>, I felt calmer. <b>Finally</b>, I visited a zoo and let a small, harmless spider walk across my hand. Now I’m not scared of them anymore — well, not much!</p>
        </div>`
    },

    {
      type: "dragwords", label: "writing · linking words", sticker: "pencil",
      title: "Train a misunderstood puppy",
      instructions: "Put the linking words in the gaps. <b>One word is extra.</b>",
      extra: ["meanwhile"],
      items: [
        "Many people think pit bulls are aggressive, so I want to train my puppy [[so that]] people see how gentle she is.",
        "[[First]], I teach her simple commands like “sit” and “stay.”",
        "[[Then]] I give her a treat every time she listens.",
        "[[Next]], I take her to the park in [[order]] to meet other dogs and people.",
        "[[Over time]], she learns to stay calm in busy places.",
        "[[Finally]], my neighbors stop crossing the street when they see us!"
      ]
    },

    {
      type: "write", label: "writing · your turn", sticker: "pencil",
      title: "A process description",
      instructions: "Choose one: <b>(a)</b> how you would train a puppy that people misunderstand, or <b>(b)</b> how someone could control their fear of an animal. Write <b>100–140 words</b>. Show the purpose and the steps.",
      words: ["in order to", "so that", "first", "then", "next", "little by little", "over time", "finally", "beneficial", "misunderstood", "aggressive", "calm", "scared of"],
      checks: [
        { label: "purpose: in order to / so that", pattern: "\\b(in order to|so that)\\b" },
        { label: "at least 4 sequence words", pattern: "\\b(first|then|next|finally|before|after|during|while|meanwhile|little by little|over time)\\b", min: 4 },
        { label: "an infinitive without to (let / make + verb)", pattern: "\\b(let|lets|made|make|makes)\\s+(me|him|her|them|us|it|people|my \\w+)\\s+\\w+" },
        { label: "4+ words from the list (they light up)", words: 4 },
        { label: "at least 7 sentences", sentences: 7 }
      ],
      sample: "Many people are scared of pit bulls, so I want to train my puppy so that people understand her. First, I teach her to sit and stay in order to show that she listens. Then I give her a treat every time she is calm. Next, I let her meet my friends at home. Little by little, she gets used to new people. Over time, I take her to busy parks and let her play with other dogs. Finally, my neighbors see that she is gentle and not aggressive. She is a misunderstood dog, but she is also my best friend."
    },

    { type: "part", n: "10", icon: "megaphone", title: "Mission: make an impact", text: "Lesson 4 · Mission" },

    {
      type: "rule", label: "mission · make an impact", sticker: "sparkles",
      title: "Every animal is part of a web",
      html: `
        <ol class="qs">
          <li>Watch scene 2.2 in your book. What can you do to <b>learn more</b> about misunderstood animals?</li>
          <li>How can you help <b>other people</b> understand them?</li>
        </ol>
        <div class="ff">
          <div><b class="t">project 1</b>Make five <b>misunderstood-animal cards</b>: two or three facts that clear up a myth on one side, a picture and a caption on the other.</div>
          <div><b class="t">project 2</b>Plan an <b>animal quiz show</b>: the format, the questions, the teams.</div>
          <div><b class="t">project 3</b>Make a <b>poster or fact sheet</b> about a group of misunderstood animals for your school.</div>
          <div><b class="t">say it</b>Present your project in 1–2 minutes. Use: <i>It’s a common misconception that… · In fact,… · They play a crucial role in…</i></div>
        </div>`
    },

    { type: "part", n: "11", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Modals and infinitives",
      instructions: "Build the full sentence and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "very sure", prompt: "she / see / a snake", answers: ["She must have seen a snake."] },
        { cue: "not sure · might", prompt: "he / hear / a bat", answers: ["He might have heard a bat."] },
        { cue: "fairly sure", prompt: "they / be / scared", answers: ["They may have been scared."] },
        { cue: "not sure · could", prompt: "a wasp / sting / him", answers: ["A wasp could have stung him."] },
        { cue: "very sure", prompt: "the spider / be / poisonous", answers: ["The spider must have been poisonous."] },
        { cue: "let", prompt: "my mom / let / me / keep / a rat", answers: ["My mom let me keep a rat.", "My mom lets me keep a rat."] },
        { cue: "want", prompt: "I / want / hold / the snake", answers: ["I want to hold the snake."] },
        { cue: "make", prompt: "the guide / make / us / stay / calm", answers: ["The guide made us stay calm.", "The guide makes us stay calm."] },
        { cue: "hear", prompt: "we / hear / the wolves / howl", answers: ["We heard the wolves howl.", "We hear the wolves howl."] },
        { cue: "purpose", prompt: "she / go / to the zoo / see / the bats", answers: ["She went to the zoo to see the bats.", "She goes to the zoo to see the bats."] },
        { cue: "can", prompt: "I / can't / touch / it", answers: ["I can't touch it."] },
        { cue: "decide", prompt: "he / decide / learn / about spiders", answers: ["He decided to learn about spiders."] }
      ]
    },

    {
      type: "drill", label: "extra drill · words", sticker: "stopwatch",
      title: "Extra drill: the unit words",
      instructions: "Write the word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "very dirty", prompt: "f…", answers: ["filthy"] },
        { cue: "likely to attack", prompt: "a…", answers: ["aggressive"] },
        { cue: "absolutely necessary", prompt: "c…", answers: ["crucial"] },
        { cue: "good for", prompt: "b…", answers: ["beneficial"] },
        { cue: "a wrong idea", prompt: "m…", answers: ["misconception"] },
        { cue: "wet and slippery", prompt: "s…", answers: ["slimy"] },
        { cue: "poison from a snake or spider", prompt: "v…", answers: ["venom"] },
        { cue: "long sharp teeth", prompt: "f…", answers: ["fangs"] },
        { cue: "can kill", prompt: "l…", answers: ["lethal"] },
        { cue: "a false story", prompt: "m…", answers: ["myth"] },
        { cue: "stay ___ (not worried)", prompt: "c…", answers: ["calm"] },
        { cue: "all living things in one place", prompt: "e…", answers: ["ecosystem"] }
      ]
    },

    { type: "part", n: "12", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
