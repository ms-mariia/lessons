const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "birthday-queen-a2",
  kicker: "coming soon · plans · presents · shopping",
  titleHTML: 'Birthday <em>Queen</em>',
  title: "Birthday Queen",
  subtitle: "Your birthday is coming! Plans, presents, the best birthdays ever, a shopping trip — and a little surprise at the end.",
  stickers: ["crown", "bdcake"],
  confetti: ["crown", "balloon", "gift", "sparkles", "star", "redheart"],

  sections: [

    /* ================= 1 · BALLOONS ================= */
    { type: "part", n: "01", icon: "balloon", title: "Pop the balloons", text: "Twelve balloons — twelve quick questions." },

    {
      type: "balloons", label: "speaking · quick questions", sticker: "balloon",
      title: "Pop, read, answer!",
      instructions: "Pop a balloon and answer fast — one or two sentences. Then pop the next one!",
      banner: "👑 YOUR BIRTHDAY IS COMING! 👑",
      items: [
        "When is your birthday?", "What do you want to do on your birthday?", "Do you want a big party or a small party?", "Who do you want at your party?",
        "What cake do you want this year?", "What present do you really want?", "What do you usually do on your birthday?", "Does your family have a birthday tradition?",
        "What was your best birthday present?", "What was your best birthday party?", "Do you like surprises?", "Are you excited about your birthday?"
      ]
    },

    {
      type: "rule", label: "look and talk", sticker: "sparkles",
      title: "Party pics",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A green birthday balloon and a gift bag" src="${IMG("balloon.jpg")}"><figcaption><b>A</b><small>Photo: Friedrich Haag · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A sparkler burning in the dark" src="${IMG("sparkler.jpg")}"><figcaption><b>B</b><small>Photo: High Contrast · CC BY 3.0 DE · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What color <b>is</b> the balloon? What <b>is</b> in the bag, do you think?</li>
          <li>B: <b>Do</b> you like sparklers? <b>Do</b> you want sparklers or candles on your cake this year?</li>
          <li>Which photo <b>is</b> more “you”? Why? What <b>was</b> on your cake last year?</li>
        </ol>`
    },

    /* ================= 2 · BE or DO ================= */
    { type: "part", n: "02", icon: "gift", title: "Team BE or Team DO?", text: "Ten presents. Open them one by one." },

    {
      type: "gifts", label: "be or do · unwrap", sticker: "gift",
      title: "Unwrap ten presents",
      instructions: "Tap a present to open it. Choose the right word. Then press <b>Check</b>.",
      items: [
        { q: "___ you like chocolate cake?", options: ["Are", "Do", "Does"], answer: 1 },
        { q: "___ your party at home or at a café?", options: ["Is", "Does", "Do"], answer: 0 },
        { q: "My best friend ___ pink. She loves it!", options: ["like", "likes", "is like"], answer: 1 },
        { q: "My mom ___ a cake for me every year.", options: ["makes", "make", "is make"], answer: 0 },
        { q: "___ your sister want a new phone?", options: ["Do", "Is", "Does"], answer: 2 },
        { q: "I ___ nervous about my birthday. I’m so excited!", options: ["don’t", "’m not", "doesn’t"], answer: 1 },
        { q: "My friends ___ really funny.", options: ["is", "do", "are"], answer: 2 },
        { q: "We ___ sing at my parties. We dance!", options: ["don’t", "aren’t", "doesn’t"], answer: 0 },
        { q: "What ___ you want for your birthday?", options: ["are", "do", "does"], answer: 1 },
        { q: "My dad ___ like loud music.", options: ["isn’t", "don’t", "doesn’t"], answer: 2 }
      ]
    },

    {
      type: "gapfill", label: "party invitation · write it", sticker: "loveletter",
      title: "You’re invited!",
      instructions: "Read the invitation and write the missing words: <b>is, are, do, does, don’t, doesn’t</b> or the verb with <b>-s</b>.",
      items: [
        { text: "Hi everyone! My birthday party [[is]] on Saturday.", why: "party = it → is." },
        { text: "It [[starts]] at 5 p.m. at my house." + H("start"), why: "it → starts." },
        { text: "My mom [[makes]] the best cake in the world!" + H("make"), why: "my mom = she → makes." },
        { text: "My dad [[doesn’t|doesnt|does not]] like loud music, so we can dance only until 9 😅", why: "he → doesn’t." },
        { text: "You [[don’t|dont|do not]] need a big present. Just come!", why: "you → don’t." },
        { text: "[[Do]] you like pizza? We have three!", why: "you → Do…?" },
        { text: "My brother [[is]] the DJ. He loves pop music.", why: "he → is." },
        { text: "Where [[do]] you live? I can send you the address.", why: "you → do." }
      ]
    },

    /* ================= 3 · SHOPPING ================= */
    { type: "part", n: "03", icon: "bags", title: "Birthday shopping", text: "Where do you buy it? What do you say?" },

    {
      type: "sort", label: "shopping · where do you buy it?", sticker: "bags",
      title: "Party shopping list",
      instructions: "Where do you buy these things? Put them in the right store.",
      categories: [
        { name: "bakery", words: ["a cake", "cookies", "fresh bread"] },
        { name: "gift shop", words: ["a birthday card", "a cute mug", "a teddy bear"] },
        { name: "department store", words: ["a dress", "new shoes", "a handbag"] },
        { name: "grocery store", words: ["juice", "chips", "fruit"] }
      ]
    },

    {
      type: "dragwords", label: "shopping · at the store", sticker: "dress",
      title: "A dress for the party",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["floor", "change"],
      items: [
        "SALESPERSON: Hi! Can I [[help]] you?",
        "YOU: Yes, please. I’m [[looking]] for a dress for my birthday party.",
        "SALESPERSON: Great! What [[size]] are you?",
        "YOU: Small. And I like black or dark red — not pink, please! What [[color]] is this one?",
        "SALESPERSON: It’s burgundy. It’s very pretty.",
        "YOU: Can I [[try]] it on?",
        "SALESPERSON: Sure! … It looks amazing on you!",
        "YOU: Thank you! How much [[does]] it cost?",
        "SALESPERSON: It’s $40. Cash or [[card]]?",
        "YOU: Card, please. — SALESPERSON: Here’s your [[receipt]]. Happy birthday!"
      ]
    },

    {
      type: "match", label: "party talk · match", sticker: "speech",
      title: "Questions and answers",
      instructions: "Drag each answer to its question — or tap an answer, then tap a gap.",
      pairs: [
        ["When is your birthday?", "On December 2nd."],
        ["Where is the party?", "At my house."],
        ["What time does it start?", "At 5 p.m."],
        ["Who do you want to invite?", "My best friends."],
        ["What do you want for your birthday?", "A new phone case."],
        ["Does your mom make the cake?", "Yes, she does."],
        ["Are your friends nice?", "Yes, they are."],
        ["Do you like surprises?", "No, I don’t!"]
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "My sister like chocolate cake.", answers: ["My sister likes chocolate cake."] },
        { wrong: "Do the party start at five?", answers: ["Does the party start at five?"] },
        { wrong: "She don't want a big party.", answers: ["She doesn't want a big party.", "She does not want a big party."] },
        { wrong: "I am like pink.", answers: ["I like pink."] },
        { wrong: "Where you buy cakes?", answers: ["Where do you buy cakes?"] },
        { wrong: "My friends is very funny.", answers: ["My friends are very funny."] }
      ]
    },

    /* ================= 4 · SPEED ================= */
    { type: "part", n: "04", icon: "zap", title: "Speed", text: "Fast, faster, birthday fast!" },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Ten quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "+", prompt: "she / like →", answers: ["she likes"] },
        { cue: "+", prompt: "my mom / make →", answers: ["my mom makes"] },
        { cue: "?", prompt: "you / like? →", answers: ["do you like"] },
        { cue: "?", prompt: "she / want? →", answers: ["does she want"] },
        { cue: "−", prompt: "I / not / like →", answers: ["i don't like", "i do not like"] },
        { cue: "−", prompt: "he / not / want →", answers: ["he doesn't want", "he does not want"] },
        { cue: "be", prompt: "it / be / my birthday →", answers: ["it's my birthday", "it is my birthday"] },
        { cue: "be", prompt: "we / be / at home →", answers: ["we're at home", "we are at home"] },
        { cue: "be · ?", prompt: "the party / be / at 5? →", answers: ["is the party at 5"] },
        { cue: "be · −", prompt: "I / not / be / nervous →", answers: ["i'm not nervous", "i am not nervous"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: shopping words",
      instructions: "Write the word and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "store", prompt: "You buy a cake here →", answers: ["bakery", "a bakery", "the bakery"] },
        { cue: "store", prompt: "You buy medicine here →", answers: ["pharmacy", "drugstore", "a pharmacy", "a drugstore"] },
        { cue: "store", prompt: "A big store with clothes, shoes, bags →", answers: ["department store", "a department store"] },
        { cue: "store", prompt: "You buy fruit, juice, chips here →", answers: ["grocery store", "supermarket", "a grocery store", "a supermarket"] },
        { cue: "clothes", prompt: "Can I ___ it on?", answers: ["try"] },
        { cue: "S · M · L", prompt: "What ___ are you?", answers: ["size"] },
        { cue: "money", prompt: "How much ___ it cost?", answers: ["does"] },
        { cue: "money", prompt: "Cash or ___?", answers: ["card"] },
        { cue: "paper", prompt: "Here’s your ___.", answers: ["receipt"] },
        { cue: "help", prompt: "Can I ___ you?", answers: ["help"] }
      ]
    },

    /* ================= 5 · CAKE ================= */
    { type: "part", n: "05", icon: "bdcake", title: "Make a wish", text: "Close your eyes. Wish. Blow!" },

    {
      type: "cake", label: "make a wish", sticker: "bdcake",
      title: "Blow out the candles",
      banner: "Practice your wish, queen! 👑",
      top: "HAPPY B-DAY",
      candles: 12,
      hint: "A practice cake before your big day! Make a wish. Then blow into the mic — or tap the candles.",
      done: "🎉 <b>Your wish is in the air!</b> Now tell me: what do you want for your birthday this year? (Your real wish stays a secret!)"
    },

    /* ================= 6 · WRITING ================= */
    { type: "part", n: "06", icon: "pencil", title: "My wishlist", text: "Five things I want this year." },

    {
      type: "write", label: "writing · my birthday wishlist", sticker: "pencil",
      title: "My birthday wishlist",
      instructions: "Write <b>5–6 sentences</b> about your birthday. What do you want? What do you like? What does your family usually do? Then read them to me.",
      words: ["I want", "I like", "I love", "I don’t like", "my mom", "my dad", "my friends", "usually", "cake", "party", "present", "dress", "doesn’t", "likes", "makes"],
      checks: [
        { label: "I want …", pattern: "\\bi want\\b" },
        { label: "a verb with -s (likes, makes, wants…)", pattern: "\\b(likes|makes|wants|loves|gives|buys|sings|has|goes)\\b" },
        { label: "don’t or doesn’t — once", pattern: "\\b(don't|doesn't|don’t|doesn’t|do not|does not)\\b" },
        { label: "3+ words from the list (they light up)", words: 3 },
        { label: "at least 5 sentences", sentences: 5 }
      ],
      sample: "My birthday is in December. I want a small party with my best friends. I love chocolate cake, and my mom usually makes it. I want a new phone case and a burgundy dress. My dad doesn’t like loud music, but we always dance!"
    },

    /* ================= 7 · LETTER ================= */
    { type: "part", n: "07", icon: "loveletter", title: "A letter for you", text: "From me. Open it." },

    {
      type: "letter", label: "for you", sticker: "loveletter",
      title: "You’ve got mail 💌",
      to: "for Masha",
      hint: "Tap the envelope to open your letter.",
      html: `
        <p class="hi">Dear Masha,</p>
        <p>Your birthday is almost here! 🎂👑 Happy early birthday! I hope your day is <b>amazing</b> — enjoy every minute of it.</p>
        <p>I wish you a lot of <b>happy</b> days, a lot of <b>laughing</b> with your friends, and a lot of <b>love</b> from your family.</p>
        <p>I wish you to be <b>brave</b>. Every week you <b>speak</b> more English, and you <b>make</b> fewer mistakes — I see it, and I’m really proud of you!</p>
        <p>Don’t be afraid of mistakes. Mistakes are <b>normal</b>. They help you learn. Step by step, you <b>are</b> a stronger English speaker every month.</p>
        <p>Stay bright, stay bold, stay <b>you</b>. The world <b>needs</b> girls like you! 🐆</p>
        <p class="sig">With love,<br>your English teacher 💜</p>`
    },

    /* ================= 8 · SELF-CHECK ================= */
    { type: "part", n: "08", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
