const IMG = f => "assets/img/" + f;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "nmt-checkpoint-2-egiu-evu",
  kicker: "checkpoint 2 · full NMT test · 32 tasks · 60 minutes",
  titleHTML: 'Checkpoint <em>2</em>',
  title: "Checkpoint 2 · full NMT test",
  subtitle: "All six NMT tasks, 60 minutes, one point for each answer. Read the choices first, never leave a gap empty — and write every mistake into the error log.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Before the test", text: "Two minutes to warm up, then the timer starts." },

    {
      type: "rule", label: "warm-up · strategy", sticker: "speech",
      title: "Ready, steady…",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A huge hot spring with blue, yellow and orange colors, seen from above" src="${IMG("prismatic.jpg")}"><figcaption><b>A · Grand Prismatic Spring, Yellowstone</b><small>Photo: Carsten Steger · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A sparkler burning in the dark" src="${IMG("sparkler.jpg")}"><figcaption><b>B</b><small>Photo: High Contrast · CC BY 3.0 DE · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Would you like to visit this place? What <b>must</b> tourists remember there? What <b>might</b> happen if you don’t follow the rules?</li>
          <li>B: What celebrations did you <b>use to</b> love as a kid? How <b>is</b> your favorite holiday <b>celebrated</b> in your family?</li>
        </ol>
        <div class="ff">
          <div><b class="t">the plan</b>Tasks 1–6 · 32 points · 60 minutes. Watch the clock: Task 2 and Task 4 take the longest.</div>
          <div><b class="t">task 1</b>Read the whole text and find its main idea — don’t match one single word.</div>
          <div><b class="t">task 3</b>The notice and the answer say the same thing in <b>different</b> words.</div>
          <div><b class="t">tasks 5–6</b>Check collocations, prepositions and tenses before you choose.</div>
        </div>`
    },

    { type: "part", n: "02", icon: "clipboard", title: "The test", text: "Tasks 1–6 · 60 minutes · timer on." },

    {
      type: "mcq", label: "NMT Task 1 · texts and headings", sticker: "clipboard",
      title: "Small towns, big ideas",
      instructions: `<span class="timer-note">⏱ 10 minutes</span><br>Read the texts (1–5). Match the headings (A–H) to the texts. There are three headings you do not need to use.
        <div class="choices">
          <div><b>A</b>A street that belongs to people, not cars</div>
          <div><b>B</b>Healthy food at a fair price</div>
          <div><b>C</b>A building with a new life</div>
          <div><b>D</b>Too expensive for most families</div>
          <div><b>E</b>Rules that nobody follows</div>
          <div><b>F</b>Learning to live with old age</div>
          <div><b>G</b>Help when you feel sick</div>
          <div><b>H</b>A night out without a car</div>
        </div>`,
      items: [
        { q: N("1", "Every Saturday, Main Street in Oakdale is closed to traffic. Kids ride bikes, neighbors put out tables, and musicians play on the corners. Drivers have to use the side streets until 6 p.m."), options: L8, answer: 0 },
        { q: N("2", "The old train station in Riverton was built in 1910. For years nobody used it. Now it has been turned into a library and a café, and it is the busiest place in town."), options: L8, answer: 2 },
        { q: N("3", "At the farmers’ market in Lakeview, fruit and vegetables are grown by local families and sold the same morning. Students with a school card get 20% off everything."), options: L8, answer: 1 },
        { q: N("4", "Until last year, people in Greenfield couldn’t get home after 10 p.m. unless someone drove them. Now a free night bus runs every half an hour on Fridays and Saturdays."), options: L8, answer: 7 },
        { q: N("5", "If you have a sore throat or a temperature, you don’t need to wait for an appointment in Hillside any more. A nurse can see you at the new walk-in clinic from 8 a.m. to 8 p.m."), options: L8, answer: 6 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 2 · long text", sticker: "clipboard",
      title: "The bakery on Elm Street",
      instructions: `<span class="timer-note">⏱ 15 minutes</span><br>Read the text. For questions 6–10, choose the correct answer (A–D).
        <div class="article"><h4>The bakery on Elm Street</h4>
        <p>When Grace Miller was a little girl, she used to spend every Sunday at her grandmother’s bakery. “I couldn’t reach the table, so I stood on a box,” she remembers. “My job was to put the cherries on the cakes. I probably ate more cherries than I used!”</p>
        <p>The bakery was opened in 1968, and for almost fifty years it was the heart of Elm Street. But when Grace’s grandmother retired, nobody in the family wanted to take it over, and the bakery was closed. “For a few years the windows were dark, and the whole street felt sad,” Grace says.</p>
        <p>Grace was studying to be an accountant at the time. “It was a good, safe job, but I didn’t feel happy. My mom said I should follow my heart, not my bank account.” So in 2023, at the age of twenty-six, Grace reopened the bakery.</p>
        <p>It wasn’t easy. The old ovens had to be repaired, and Grace had to learn her grandmother’s recipes from a handwritten notebook. “Some pages were so old I could hardly read them,” she laughs. Now the bread is baked every morning at five, and there is often a line outside before the doors open.</p>
        <p>Grace’s advice for young people? “You don’t have to know everything at the start. You just have to start.”</p></div>`,
      items: [
        { q: "6 · What did Grace do at the bakery as a child?", options: ["She sold cakes.", "She decorated cakes with cherries.", "She cleaned the tables.", "She baked bread."], answer: 1 },
        { q: "7 · Why was the bakery closed?", options: ["It was too expensive to run.", "The building was damaged.", "No one in the family wanted to run it.", "There were no customers."], answer: 2 },
        { q: "8 · How did Grace feel about her studies?", options: ["She loved them.", "She thought the job was safe but she wasn’t happy.", "She found them too difficult.", "She couldn’t afford them."], answer: 1 },
        { q: "9 · What was difficult when Grace reopened the bakery?", options: ["She couldn’t find any staff.", "The recipes were hard to read.", "The street was closed.", "She had no money for flour."], answer: 1 },
        { q: "10 · What is Grace’s main advice?", options: ["Become an accountant first.", "Always listen to your grandmother.", "Don’t wait until you know everything — just begin.", "Open a business in a small town."], answer: 2 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "Notices around town",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the texts (11–16). Match the choices (A–H) to the texts. There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>You must not use your phone here.</div>
          <div><b>B</b>You can get something cheaper on certain days.</div>
          <div><b>C</b>Something will be repaired soon.</div>
          <div><b>D</b>You don’t have to pay to come in.</div>
          <div><b>E</b>You should bring something with you.</div>
          <div><b>F</b>Children have to be with an adult.</div>
          <div><b>G</b>This place may be closed because of the weather.</div>
          <div><b>H</b>You need to book in advance.</div>
        </div>`,
      items: [
        { q: N("11 · CITY POOL", "Kids under 10 are not allowed in the pool without a parent or guardian."), options: L8, answer: 5 },
        { q: N("12 · DR. PATEL’S OFFICE", "Please switch off all mobile devices in the waiting room. Thank you!"), options: L8, answer: 0 },
        { q: N("13 · SUNNY SIDE DINER", "Every Tuesday: all burgers half price!"), options: L8, answer: 1 },
        { q: N("14 · PARK ZOO", "Entrance is free for everyone on the first Sunday of each month."), options: L8, answer: 3 },
        { q: N("15 · MOUNTAIN TRAIL", "In case of heavy snow, the trail can close without warning. Check the website before you go."), options: L8, answer: 6 },
        { q: N("16 · COOKING CLASS", "Places are limited — reserve your spot online at least two days before."), options: L8, answer: 7 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 4 · gapped text", sticker: "clipboard",
      title: "How chocolate is made",
      instructions: `<span class="timer-note">⏱ 12 minutes</span><br>Read the text. Choose the part (A–H) that fits each gap (17–22). There are two parts you do not need to use.
        <div class="article"><p>Most people eat chocolate, but few know how it is made. It all starts with cocoa beans, <b>(17)</b> ___. The beans are picked by hand <b>(18)</b> ___. Then they are left in the sun for about a week.</p>
        <p>After that, the beans are sent to factories, <b>(19)</b> ___. The shells are removed, and the inside of the bean is turned into a thick paste. Sugar and milk are added <b>(20)</b> ___. Finally, the chocolate is poured into molds <b>(21)</b> ___.</p>
        <p>Next time you open a chocolate bar, remember: it has been on a long journey, <b>(22)</b> ___.</p></div>
        <div class="choices">
          <div><b>A</b>which are grown in hot countries near the equator</div>
          <div><b>B</b>because machines might damage them</div>
          <div><b>C</b>where they are cleaned and roasted</div>
          <div><b>D</b>to make the chocolate sweet and smooth</div>
          <div><b>E</b>and cooled until it is hard</div>
          <div><b>F</b>from a small farm to your hand</div>
          <div><b>G</b>so you should never eat it</div>
          <div><b>H</b>who used to work in the city</div>
        </div>`,
      items: [
        { q: "Gap 17", options: L8, answer: 0 },
        { q: "Gap 18", options: L8, answer: 1 },
        { q: "Gap 19", options: L8, answer: 2 },
        { q: "Gap 20", options: L8, answer: 3 },
        { q: "Gap 21", options: L8, answer: 4 },
        { q: "Gap 22", options: L8, answer: 5 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 5 · words in a text", sticker: "clipboard",
      title: "A bad day",
      instructions: `<span class="timer-note">⏱ 7 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap (23–27).`,
      items: [
        { q: "23 · I woke up with a terrible ___ throat and couldn’t talk.", options: ["sick", "hurt", "sore", "pain"], answer: 2 },
        { q: "24 · My mom said I should ___ a doctor.", options: ["see", "look", "watch", "visit to"], answer: 0 },
        { q: "25 · The doctor gave me some ___ medicine and told me to rest.", options: ["cold", "cough", "flu", "fever"], answer: 1 },
        { q: "26 · On the way home we got ___ in a traffic jam for an hour.", options: ["stopped", "stuck", "kept", "held"], answer: 1 },
        { q: "27 · It was rush ___, and the streets were really crowded.", options: ["time", "day", "moment", "hour"], answer: 3 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "My hometown",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap (28–32).`,
      items: [
        { q: "28 · When I was little, there ___ a big park behind our house.", options: ["use to be", "used to be", "was used to be", "used to being"], answer: 1 },
        { q: "29 · Ten years ago, a shopping mall ___ there.", options: ["built", "was built", "is built", "has built"], answer: 1 },
        { q: "30 · You ___ walk on the grass in the new square — there’s a sign.", options: ["don’t have to", "mustn’t", "needn’t", "don’t need"], answer: 1 },
        { q: "31 · It’s cloudy. It ___ rain later, so take an umbrella.", options: ["might", "must", "can’t", "should to"], answer: 0 },
        { q: "32 · My grandpa is the ___ person in our family.", options: ["most old", "older", "oldest", "more old"], answer: 2 }
      ]
    },

    { type: "part", n: "03", icon: "tools", title: "After the test", text: "Typical traps — fix them." },

    {
      type: "correct", label: "find and fix", sticker: "tools",
      title: "One mistake in each",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "You should to drink more water.", answers: ["You should drink more water."] },
        { wrong: "We don’t must wear a uniform at my school.", answers: ["We don’t have to wear a uniform at my school.", "We mustn’t wear a uniform at my school."] },
        { wrong: "This bridge was build in 1932.", answers: ["This bridge was built in 1932."] },
        { wrong: "Rice is grow in China and India.", answers: ["Rice is grown in China and India."] },
        { wrong: "I use to play the piano when I was seven.", answers: ["I used to play the piano when I was seven."] },
        { wrong: "Did you used to have a pet?", answers: ["Did you use to have a pet?"] },
        { wrong: "She can to speak three languages.", answers: ["She can speak three languages."] },
        { wrong: "I live in this town since 2019.", answers: ["I’ve lived in this town since 2019.", "I have lived in this town since 2019.", "I’ve been living in this town since 2019.", "I have been living in this town since 2019."] }
      ]
    },

    { type: "part", n: "04", icon: "star", title: "Error log", text: "Every mistake — analyze it by task type and re-do it with a reason." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
