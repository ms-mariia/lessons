const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "how-often-egiu94",
  kicker: "always · usually · often · sometimes · never",
  titleHTML: 'How <em>often?</em>',
  title: "How often?",
  subtitle: "Habits, routines and the little words that say how often. Where do they go in a sentence?",
  stickers: ["calendar", "check"],
  confetti: ["calendar", "check", "star", "sparkles", "pencil"],

  sections: [

    /* ================= 1 · WARM-UP ================= */
    { type: "part", n: "01", icon: "calendar", title: "Warm-up", text: "Your week in two photos." },

    {
      type: "rule", label: "warm-up · look and talk", sticker: "calendar",
      title: "Every day or never?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A big breakfast with eggs, beans and sausages" src="${IMG("breakfast.jpg")}"><figcaption><b>A</b><small>Photo: Acabashi · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A half-finished jigsaw puzzle on a table" src="${IMG("puzzle.jpg")}"><figcaption><b>B</b><small>Photo: kallerna · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Do you <b>usually</b> eat a big breakfast? What do you <b>usually</b> have?</li>
          <li>Do you <b>ever</b> skip breakfast? When?</li>
          <li>B: Do you <b>often</b> do puzzles? Who in your family <b>always</b> finishes them?</li>
          <li>What do you do <b>every day</b>? What do you <b>never</b> do?</li>
        </ol>`
    },

    /* ================= 2 · THE SCALE ================= */
    { type: "part", n: "02", icon: "check", title: "From always to never", text: "English Grammar in Use · Unit 94" },

    {
      type: "rule", label: "vocabulary · how often", sticker: "check",
      title: "The frequency scale",
      html: `
        <div class="scale">
          <div><b>always</b><i>100%</i><span class="dots"><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u class=on></u></span></div>
          <div><b>usually</b><i>90%</i><span class="dots"><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u></u></span></div>
          <div><b>often</b><i>70%</i><span class="dots"><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u class=on></u><u></u><u></u></span></div>
          <div><b>sometimes</b><i>50%</i><span class="dots"><u class=on></u><u class=on></u><u class=on></u><u></u><u></u><u></u><u></u></span></div>
          <div><b>rarely</b><i>10%</i><span class="dots"><u class=on></u><u></u><u></u><u></u><u></u><u></u><u></u></span></div>
          <div><b>never</b><i>0%</i><span class="dots"><u></u><u></u><u></u><u></u><u></u><u></u><u></u></span></div>
        </div>
        <div class="ff">
          <div><b class="t">same as rarely</b><b>hardly ever</b>, <b>seldom</b> · <i>We <b>hardly ever</b> eat out.</i></div>
          <div><b class="t">in questions</b><b>ever</b> = at any time · <i>Do you <b>ever</b> skip breakfast?</i> — <i>Yes, sometimes. / No, never.</i></div>
          <div><b class="t">How often?</b><b>every day · once a week · twice a month · three times a year · on weekdays · on weekends · once in a while</b> — these go at the <b>end</b>: <i>I go swimming <b>twice a week</b>.</i></div>
        </div>`
    },

    {
      type: "match", label: "how often · match", sticker: "check",
      title: "What does it mean?",
      instructions: "Drag each meaning to its word — or tap a meaning, then tap a gap.",
      pairs: [
        ["always", "every time, 100%"],
        ["usually", "almost every time"],
        ["sometimes", "about half the time"],
        ["hardly ever", "almost never"],
        ["never", "not one time, 0%"],
        ["once a week", "one time every week"],
        ["twice a month", "two times every month"],
        ["on weekends", "on Saturday and Sunday"]
      ]
    },

    /* ================= 3 · WORD ORDER ================= */
    { type: "part", n: "03", icon: "puzzle", title: "Where does it go?", text: "Three rules — that’s all." },

    {
      type: "rule", label: "grammar · word order", sticker: "puzzle",
      title: "Three places",
      html: `
        <div class="lines">
          <div class="ln"><b class="dot">1</b><p><b>before</b> the main verb: <i>I <b>always</b> drink tea in the morning.</i> · <i>Lily <b>often</b> goes to the mall.</i> (not <s>I drink always</s>, not <s>Lily goes often</s>)</p></div>
          <div class="ln"><b class="dot">2</b><p><b>after</b> am / is / are / was / were: <i>I’m <b>always</b> hungry.</i> · <i>They are <b>never</b> at home on Saturdays.</i> (not <s>I always am</s>)</p></div>
          <div class="ln"><b class="dot">3</b><p><b>between</b> two verbs: <i>I can <b>never</b> find my keys.</i> · <i>It doesn’t <b>often</b> snow here.</i> · <i>Do you <b>usually</b> walk to school?</i> · <i>I will <b>always</b> remember it.</i></p></div>
          <div class="ln"><b class="dot">+</b><p><b>also · both · all</b> go in the same places: <i>I <b>also</b> play tennis.</i> · <i>My sisters are <b>both</b> students.</i> · <i>My cousins <b>all</b> live in Lviv.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "word order · choose", sticker: "puzzle",
      title: "Which one is right?",
      instructions: "Choose the correct sentence.",
      items: [
        { q: "always", options: ["I always drink tea in the morning.", "I drink always tea in the morning.", "Always I drink tea in the morning."], answer: 0 },
        { q: "often", options: ["She late is often.", "She is often late.", "She often is late."], answer: 1 },
        { q: "never", options: ["We go never to the movies.", "We never go to the movies.", "We never to go the movies."], answer: 1 },
        { q: "usually", options: ["Do you usually walk to school?", "Do usually you walk to school?", "You do usually walk to school?"], answer: 0 },
        { q: "usually", options: ["My dad usually is tired after work.", "My dad is tired usually after work.", "My dad is usually tired after work."], answer: 2 },
        { q: "never", options: ["I can’t never find my keys.", "I never can find my keys.", "I can never find my keys."], answer: 2 },
        { q: "also", options: ["Jake also plays tennis.", "Jake plays also tennis.", "Also Jake tennis plays."], answer: 0 },
        { q: "ever", options: ["Are ever you late for school?", "Are you ever late for school?", "Do you ever are late for school?"], answer: 1 },
        { q: "all", options: ["My cousins live all in Kyiv.", "All my cousins in Kyiv live.", "My cousins all live in Kyiv."], answer: 2 },
        { q: "always", options: ["I will always love pizza.", "I will love always pizza.", "Always I will love pizza."], answer: 0 }
      ]
    },

    {
      type: "correct", label: "add the word", sticker: "pencil",
      title: "Put it in the right place",
      instructions: "Write the sentence again with the word in brackets.",
      items: [
        { wrong: "My cat is hungry. (always)", answers: ["My cat is always hungry."] },
        { wrong: "I walk to school. (usually)", answers: ["I usually walk to school."] },
        { wrong: "We eat out. (rarely)", answers: ["We rarely eat out."] },
        { wrong: "My bus isn't late. (usually)", answers: ["My bus isn't usually late.", "My bus is not usually late."] },
        { wrong: "I don't drink soda. (often)", answers: ["I don't often drink soda.", "I do not often drink soda."] },
        { wrong: "I can find my charger. (never)", answers: ["I can never find my charger."] },
        { wrong: "What time do you get up? (usually)", answers: ["What time do you usually get up?"] },
        { wrong: "My parents are tired in the evening. (often)", answers: ["My parents are often tired in the evening."] }
      ]
    },

    {
      type: "gapfill", label: "also · both · all", sticker: "speech",
      title: "Also, both or all?",
      instructions: "Write <b>also</b>, <b>both</b> or <b>all</b>.",
      items: [
        { text: "I play soccer. I [[also]] play basketball.", why: "one more thing → also." },
        { text: "My sisters are twins. They [[both]] have long hair.", why: "two people → both." },
        { text: "I have five cousins. They [[all]] live in Lviv.", why: "more than two → all." },
        { text: "Ethan is funny. He is [[also]] very smart.", why: "after is → also." },
        { text: "My mom and dad [[both]] work in a hospital.", why: "two people → both." },
        { text: "We [[all]] love pizza in my family — even my grandma!", why: "the whole family → all." }
      ]
    },

    /* ================= 4 · ROUTINES ================= */
    { type: "part", n: "04", icon: "sun", title: "A normal day", text: "Routine words — and a habit tracker." },

    {
      type: "dragwords", label: "words · a day in my life", sticker: "sun",
      title: "Grace’s normal week",
      instructions: "Put the words in the gaps. <b>Two words are extra.</b>",
      extra: ["do", "play"],
      items: [
        "On weekdays I get up at 6:30, and I always [[make]] my bed. My mom is very happy!",
        "I never [[skip]] breakfast — I’m always hungry in the morning.",
        "I usually [[take]] the bus to school. It’s only ten minutes.",
        "After school I often [[hang]] out with my friends at the mall.",
        "In the evening I [[walk]] the dog and do my homework.",
        "On Fridays I sometimes [[stay]] up late and watch movies.",
        "On weekends I always [[sleep]] in until ten!",
        "We [[hardly]] ever eat out — my dad loves cooking."
      ]
    },

    {
      type: "tf2", label: "reading · a habit tracker", sticker: "check",
      title: "Tyler’s habit tracker",
      instructions: "Look at Tyler’s tracker for one week. True or false? If it’s false, choose the correct sentence.",
      text: `<table class="tracker">
          <tr><th></th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th><th>Sun</th></tr>
          <tr><td>🐕 walk the dog</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td></tr>
          <tr><td>⏰ get up before 7</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=y>✓</td><td class=n>–</td><td class=n>–</td></tr>
          <tr><td>🎮 play video games</td><td class=y>✓</td><td class=n>–</td><td class=y>✓</td><td class=n>–</td><td class=y>✓</td><td class=y>✓</td><td class=n>–</td></tr>
          <tr><td>🏊 go swimming</td><td class=n>–</td><td class=y>✓</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=y>✓</td><td class=n>–</td></tr>
          <tr><td>🧹 clean my room</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=y>✓</td></tr>
          <tr><td>😬 late for school</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td><td class=n>–</td></tr>
        </table>`,
      items: [
        { q: "Tyler always walks the dog.", answer: true, fix: [], fixAnswer: 0 },
        { q: "He often gets up before 7 on weekends.", answer: false, fix: ["He never gets up before 7 on weekends.", "He always gets up before 7 on weekends.", "He sometimes gets up before 7 on weekends."], fixAnswer: 0 },
        { q: "He is never late for school.", answer: true, fix: [], fixAnswer: 0 },
        { q: "He goes swimming three times a week.", answer: false, fix: ["He never goes swimming.", "He goes swimming twice a week.", "He goes swimming every day."], fixAnswer: 1 },
        { q: "He plays video games every day.", answer: false, fix: ["He plays video games once a week.", "He never plays video games.", "He plays video games four times a week."], fixAnswer: 2 },
        { q: "He cleans his room once a week.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    /* ================= 5 · TALK ================= */
    { type: "part", n: "05", icon: "speech", title: "Over to you", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · how often do you…?", sticker: "speech",
      title: "Spin the week",
      start: "Spin the wheel. Answer with always, usually, often, sometimes, hardly ever or never — and say one more sentence.",
      items: [
        { icon: "🥞", short: "breakfast", q: "Do you <b>ever</b> skip breakfast? What do you <b>usually</b> have?" },
        { icon: "🛏️", short: "bed", q: "Do you <b>always</b> make your bed? Be honest!" },
        { icon: "🌙", short: "late", q: "How <b>often</b> do you stay up late? Why?" },
        { icon: "😴", short: "weekends", q: "Do you <b>usually</b> sleep in on weekends? Until what time?" },
        { icon: "🛍️", short: "the mall", q: "How <b>often</b> do you hang out with friends at the mall?" },
        { icon: "📱", short: "phone", q: "How <b>often</b> do you check your phone? Are you <b>always</b> online?" },
        { icon: "🍕", short: "eating out", q: "How <b>often</b> does your family eat out? Where?" },
        { icon: "🧽", short: "chores", q: "Do you <b>ever</b> do the dishes? Who <b>usually</b> does them at home?" }
      ]
    },

    /* ================= 6 · SPEED ================= */
    { type: "part", n: "06", icon: "zap", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick sentences, twice each",
      instructions: "Write the sentence with the word in brackets and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "always", prompt: "I / drink tea →", answers: ["i always drink tea"] },
        { cue: "never", prompt: "she / eat meat →", answers: ["she never eats meat"] },
        { cue: "usually", prompt: "he / be / tired →", answers: ["he's usually tired", "he is usually tired"] },
        { cue: "often", prompt: "we / be / late →", answers: ["we're often late", "we are often late"] },
        { cue: "sometimes", prompt: "they / play soccer →", answers: ["they sometimes play soccer", "sometimes they play soccer"] },
        { cue: "rarely", prompt: "my dad / watch TV →", answers: ["my dad rarely watches tv"] },
        { cue: "always", prompt: "I / can / help you →", answers: ["i can always help you"] },
        { cue: "never", prompt: "it / snow / here →", answers: ["it never snows here"] },
        { cue: "usually · ?", prompt: "you / walk to school? →", answers: ["do you usually walk to school"] },
        { cue: "ever · ?", prompt: "you / be / late? →", answers: ["are you ever late"] },
        { cue: "often · −", prompt: "I / not / eat fish →", answers: ["i don't often eat fish", "i do not often eat fish"] },
        { cue: "also", prompt: "she / play / tennis →", answers: ["she also plays tennis"] }
      ]
    },

    {
      type: "drill", label: "extra drill · automaticity", sticker: "stopwatch",
      title: "Extra drill: how often?",
      instructions: "Write the word or phrase and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "1 time a week", prompt: "→", answers: ["once a week"] },
        { cue: "2 times a month", prompt: "→", answers: ["twice a month"] },
        { cue: "3 times a year", prompt: "→", answers: ["three times a year"] },
        { cue: "100%", prompt: "→", answers: ["always"] },
        { cue: "0%", prompt: "→", answers: ["never"] },
        { cue: "50%", prompt: "→", answers: ["sometimes"] },
        { cue: "almost never", prompt: "→", answers: ["hardly ever", "rarely", "seldom"] },
        { cue: "Monday – Friday", prompt: "on ___", answers: ["weekdays", "on weekdays"] },
        { cue: "Saturday + Sunday", prompt: "on ___", answers: ["weekends", "on weekends"] },
        { cue: "get up late", prompt: "I sleep ___ on Sundays.", answers: ["in"] },
        { cue: "go to bed late", prompt: "I stay ___ late.", answers: ["up"] },
        { cue: "no breakfast", prompt: "I ___ breakfast.", answers: ["skip"] }
      ]
    },

    /* ================= 7 · WRITING ================= */
    { type: "part", n: "07", icon: "pencil", title: "Writing", text: "My habit tracker." },

    {
      type: "write", label: "writing · my week", sticker: "pencil",
      title: "My normal week",
      instructions: "Write <b>6–8 sentences</b> about your normal week. Use <b>5 different</b> words from the scale. Use <b>am / is / are</b> with one of them.",
      words: ["always", "usually", "often", "sometimes", "hardly ever", "never", "once a week", "twice a week", "on weekends", "on weekdays", "make my bed", "skip breakfast", "sleep in", "stay up late", "hang out", "walk the dog", "eat out"],
      checks: [
        { label: "am / is / are + always, never…", pattern: "\\b(am|is|are|'m|'s|'re|’m|’s|’re)\\s+(always|usually|often|sometimes|rarely|never)\\b" },
        { label: "no “always am / never is”", pattern: "^(?![\\s\\S]*\\b(always|usually|often|never|rarely)\\s+(am|is|are)\\b)[\\s\\S]+$" },
        { label: "5+ words from the list (they light up)", words: 5 },
        { label: "at least 6 sentences", sentences: 6 }
      ],
      sample: "On weekdays I always get up at seven. I usually skip breakfast because I’m never hungry in the morning. I often hang out with my friends after school. I sometimes stay up late on Fridays and watch movies. On weekends I always sleep in until ten. We hardly ever eat out, but we order pizza once a week. My brother is always late for everything!"
    },

    /* ================= 8 · SELF-CHECK ================= */
    { type: "part", n: "08", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
