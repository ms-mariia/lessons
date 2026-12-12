const IMG = f => "assets/img/" + f;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const T = (n, b) => `<div class="notice"><b>${n}</b>${b}</div>`;
const LESSON = {
  id: "nmt-checkpoint-2-egiu-evu-el",
  kicker: "checkpoint 2 · full NMT test · 32 tasks · 60 minutes",
  titleHTML: 'Checkpoint <em>2</em>',
  title: "Checkpoint 2 · full NMT test",
  subtitle: "All six NMT tasks, 60 minutes, one point for each answer. Never leave a gap empty — a guess can still be a point.",
  stickers: ["trophy", "clipboard"],
  confetti: ["trophy", "star", "sparkles", "check", "medal"],

  sections: [

    { type: "part", n: "01", icon: "speech", title: "Before the test", text: "Two minutes to warm up, then the timer starts." },

    {
      type: "rule", label: "warm-up · strategy", sticker: "speech",
      title: "Ready, steady…",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A small butcher shop with a bike outside" src="${IMG("butcher.jpg")}"><figcaption><b>A</b><small>Photo: Wilfredor · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="Shelves of medicine boxes in a pharmacy" src="${IMG("chemist.jpg")}"><figcaption><b>B</b><small>Photo: Wilfredor · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: What <b>might</b> people buy here? <b>Are you going to</b> go shopping this weekend?</li>
          <li>B: What <b>should</b> you do if you have a cold? What do you <b>have to</b> do when you go to a drugstore?</li>
        </ol>
        <div class="ff">
          <div><b class="t">the plan</b>Tasks 1–6 · 32 points · 60 minutes. Start with Task 3 (your easiest points) if you like.</div>
          <div><b class="t">the rule</b>No points are lost for a wrong answer — <b>never leave a gap empty</b>.</div>
          <div><b class="t">the trick</b>Underline the key words in A–H first. Same word ≠ same meaning!</div>
          <div><b class="t">after</b>Every mistake goes into the error log — we analyze it task by task next time.</div>
        </div>`
    },

    { type: "part", n: "02", icon: "clipboard", title: "The test", text: "Tasks 1–6 · 60 minutes · timer on." },

    {
      type: "mcq", label: "NMT Task 1 · texts and headings", sticker: "clipboard",
      title: "After-school clubs",
      instructions: `<span class="timer-note">⏱ 10 minutes</span><br>Read the texts (1–5). Match the headings (A–H) to the texts. There are three headings you do not need to use.
        <div class="choices">
          <div><b>A</b>Bring your own lunch</div>
          <div><b>B</b>You don’t need any experience</div>
          <div><b>C</b>Only for older students</div>
          <div><b>D</b>Meet at a different place this week</div>
          <div><b>E</b>Help people in your town</div>
          <div><b>F</b>Make something you can take home</div>
          <div><b>G</b>The club is looking for a new leader</div>
          <div><b>H</b>It doesn’t cost anything</div>
        </div>`,
      items: [
        { q: T("1 · ROBOT CLUB", "Never built a robot before? No problem! Our members will show you everything, step by step. Thursdays, Room 12."), options: L8, answer: 1 },
        { q: T("2 · COOKING CLUB", "This month we’re baking bread and cookies. Everything you make, you can put in a box and carry home for your family."), options: L8, answer: 5 },
        { q: T("3 · HELPING HANDS", "On Saturdays we pick up trash in the park and read stories to kids at the library. Come and make our town a better place!"), options: L8, answer: 4 },
        { q: T("4 · CHESS CLUB", "The gym is closed on Friday, so this week we’ll play in the library on the second floor. Same time as usual!"), options: L8, answer: 3 },
        { q: T("5 · MOVIE CLUB", "We watch a movie and talk about it every Monday. Tickets? Popcorn? You don’t have to pay a cent."), options: L8, answer: 7 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 2 · long text", sticker: "clipboard",
      title: "The dog walker",
      instructions: `<span class="timer-note">⏱ 15 minutes</span><br>Read the text. For questions 6–10, choose the correct answer (A–D).
        <div class="article"><h4>The dog walker</h4>
        <p>Last summer, fourteen-year-old Lily Parker decided she wanted to earn some money. Her parents said she was too young for most jobs, so she had to think of something different. Lily loves animals, and her neighborhood is full of busy families with dogs. “Why not walk them?” she thought.</p>
        <p>First, she made a small poster and asked her mom to help her with the words. Then she put it up at the supermarket and at the bus stop. For a week nothing happened, and Lily was sure nobody would call. But on Saturday morning her phone rang. It was Mrs. Brown from the next street. She had to work late every day, and her old dog, Max, was alone for hours.</p>
        <p>Soon Lily had five dogs to walk. It wasn’t always easy. Once it started raining and two of the dogs ran after a cat, so Lily got home wet and very tired. “I almost gave up that day,” she says. “But the next morning Max was waiting for me at the door, and I couldn’t say no.”</p>
        <p>By the end of August, Lily had enough money to buy a new bike. And next summer? “I’m going to start a dog-walking club with my friends,” she says. “We might even make a website.”</p></div>`,
      items: [
        { q: "6 · Why did Lily need a different idea?", options: ["She didn’t like working.", "Her parents thought she was too young for most jobs.", "There were no jobs in her town.", "She wanted to buy a dog."], answer: 1 },
        { q: "7 · What did Lily do first?", options: ["She called her neighbors.", "She bought a dog.", "She made a poster.", "She asked for a job at the supermarket."], answer: 2 },
        { q: "8 · Why did Mrs. Brown call Lily?", options: ["Her dog was alone for a long time every day.", "Her dog was sick.", "She wanted to sell her dog.", "She saw Lily in the park."], answer: 0 },
        { q: "9 · What happened on the rainy day?", options: ["Lily lost a dog.", "Lily stopped the job.", "Two dogs ran after a cat and Lily got very tired.", "Mrs. Brown didn’t pay her."], answer: 2 },
        { q: "10 · What are Lily’s plans for next summer?", options: ["To buy a bike.", "To work in a supermarket.", "To get a dog of her own.", "To start a club with her friends."], answer: 3 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "Around town",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the texts (11–16). Match the choices (A–H) to the texts. There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>You can’t use your phone here.</div>
          <div><b>B</b>You pay less on one day of the week.</div>
          <div><b>C</b>You need to book first.</div>
          <div><b>D</b>You must be quiet here.</div>
          <div><b>E</b>The place is closed for a short time.</div>
          <div><b>F</b>You can get help with something.</div>
          <div><b>G</b>You must not eat here.</div>
          <div><b>H</b>Bring something with you.</div>
        </div>`,
      items: [
        { q: N("11 · CITY POOL", "Closed Monday to Wednesday for cleaning. See you on Thursday!"), options: L8, answer: 4 },
        { q: N("12 · LIBRARY · STUDY ROOM", "Please turn off your phone before you come in."), options: L8, answer: 0 },
        { q: N("13 · BIKE SHOP", "Flat tire? Our team will fix it while you wait. Just ask!"), options: L8, answer: 5 },
        { q: N("14 · PIZZA PLACE", "Every Tuesday: two pizzas for the price of one!"), options: L8, answer: 1 },
        { q: N("15 · DANCE CLASS", "Don’t forget your water bottle and a towel!"), options: L8, answer: 7 },
        { q: N("16 · SCHOOL HALLWAY", "Test in progress — please don’t talk here until 11:30."), options: L8, answer: 3 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 4 · gapped text", sticker: "clipboard",
      title: "A weekend in the mountains",
      instructions: `<span class="timer-note">⏱ 12 minutes</span><br>Read the text. Choose the part (A–H) that fits each gap (17–22). There are two parts you do not need to use.
        <div class="article"><p>Last weekend my family went to the mountains. We left early on Saturday morning <b>(17)</b> ___. The drive took four hours, and my little brother kept asking, “Are we there yet?” When we finally arrived, the weather was perfect <b>(18)</b> ___. We put on our hiking boots and started walking up the trail. After about an hour, Dad stopped and said, “We should take a break here.” <b>(19)</b> ___. We sat on some rocks, ate our sandwiches and took lots of photos.</p>
        <p>In the afternoon, dark clouds came in <b>(20)</b> ___. We had to hurry back to the cabin, and we got there just before the rain started. In the evening we played board games and Mom told funny stories <b>(21)</b> ___. On Sunday we didn’t have to get up early, so we all slept until ten. I’m sure we’ll go back next year <b>(22)</b> ___.</p></div>
        <div class="choices">
          <div><b>A</b>because we wanted to miss the traffic</div>
          <div><b>B</b>and the sky was bright blue</div>
          <div><b>C</b>Everyone was happy to rest for a while</div>
          <div><b>D</b>so we decided to turn back</div>
          <div><b>E</b>about when she was a kid</div>
          <div><b>F</b>because it was the best trip ever</div>
          <div><b>G</b>but nobody wanted to go swimming</div>
          <div><b>H</b>and we bought a new car</div>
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
      title: "Dear Grandma",
      instructions: `<span class="timer-note">⏱ 7 minutes</span><br>Read the letter. Choose the correct option (A–D) for each gap (23–27).`,
      items: [
        { q: "23 · Thank you for the birthday present! I’ll ___ you all about my party.", options: ["say", "tell", "speak", "talk"], answer: 1 },
        { q: "24 · My friends ___ at six, and we played games all evening.", options: ["came", "took", "made", "put"], answer: 0 },
        { q: "25 · At nine, Mom ___ off the music.", options: ["took", "put", "turned", "got"], answer: 2 },
        { q: "26 · She ___ it was time to go home.", options: ["told", "said", "asked", "spoke"], answer: 1 },
        { q: "27 · Everyone ___ their coats on and left.", options: ["put", "took", "got", "made"], answer: 0 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "Picnic plans",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the messages. Choose the correct option (A–D) for each gap (28–32).`,
      items: [
        { q: "28 · Next Saturday we ___ a picnic in the park — we’ve already invited everyone.", options: ["are having", "have", "had", "will be have"], answer: 0 },
        { q: "29 · It ___ rain, so bring an umbrella just in case.", options: ["might", "must", "should", "can’t"], answer: 0 },
        { q: "30 · You ___ bring food — my mom is making sandwiches for everyone.", options: ["mustn’t", "don’t have to", "can’t", "shouldn’t"], answer: 1 },
        { q: "31 · “This basket is really heavy.” “Don’t worry, I ___ carry it.”", options: ["’m going", "’m", "’ll", "would"], answer: 2 },
        { q: "32 · When I was five, I ___ swim, but now I swim every week.", options: ["can’t", "couldn’t", "mustn’t", "don’t have to"], answer: 1 }
      ]
    },

    { type: "part", n: "03", icon: "tools", title: "After the test", text: "Typical traps — fix them." },

    {
      type: "correct", label: "find and fix", sticker: "tools",
      title: "One mistake in each",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "She said me a funny story.", answers: ["She told me a funny story."] },
        { wrong: "Can you say me the time, please?", answers: ["Can you tell me the time, please?"] },
        { wrong: "You must to wear a helmet.", answers: ["You must wear a helmet."] },
        { wrong: "Shall I to open the window?", answers: ["Shall I open the window?"] },
        { wrong: "It might rains tomorrow.", answers: ["It might rain tomorrow."] },
        { wrong: "He don’t have to get up early on Sundays.", answers: ["He doesn’t have to get up early on Sundays.", "He does not have to get up early on Sundays."] },
        { wrong: "I’m going buy a new phone.", answers: ["I’m going to buy a new phone.", "I am going to buy a new phone."] },
        { wrong: "Could you turn of the TV, please?", answers: ["Could you turn off the TV, please?"] }
      ]
    },

    { type: "part", n: "04", icon: "star", title: "Error log", text: "Every mistake — we analyze them task by task next time." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
