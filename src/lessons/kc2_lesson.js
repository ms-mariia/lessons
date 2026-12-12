const IMG = f => "assets/img/" + f;
const L8 = ["A", "B", "C", "D", "E", "F", "G", "H"];
const N = (t, b) => `<div class="notice"><b>${t}</b>${b}</div>`;
const LESSON = {
  id: "nmt-checkpoint-2-egu-evu",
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
          <figure class="photo"><img loading="lazy" alt="Shelves of medicine boxes in a pharmacy" src="${IMG("chemist.jpg")}"><figcaption><b>A</b><small>Photo: Wilfredor · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A pepperoni pizza on a plate" src="${IMG("pizza.jpg")}"><figcaption><b>B</b><small>Photo: Rjcastillo · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: <b>How long have you been</b> feeling tired lately? What will you <b>have done</b> by the end of this school year?</li>
          <li>B: What did you <b>use to</b> eat as a kid that you don’t eat now? What <b>will you be doing</b> this time on Saturday?</li>
        </ol>
        <div class="ff">
          <div><b class="t">the plan</b>Tasks 1–6 · 32 points · 60 minutes. Watch the clock: Task 2 and Task 4 take the longest.</div>
          <div><b class="t">task 1</b>Don’t match single words — read the whole text and find its main idea.</div>
          <div><b class="t">task 4</b>Look at grammar clues around the gap: who / which, commas, tenses, linking words.</div>
          <div><b class="t">tasks 5–6</b>Check collocations (make / do, say / tell) and tenses before you choose.</div>
        </div>`
    },

    { type: "part", n: "02", icon: "clipboard", title: "The test", text: "Tasks 1–6 · 60 minutes · timer on." },

    {
      type: "mcq", label: "NMT Task 1 · texts and headings", sticker: "clipboard",
      title: "Teens who made a difference",
      instructions: `<span class="timer-note">⏱ 10 minutes</span><br>Read the texts (1–5). Match the headings (A–H) to the texts. There are three headings you do not need to use.
        <div class="choices">
          <div><b>A</b>A project that started by accident</div>
          <div><b>B</b>Learning from older people</div>
          <div><b>C</b>Not as easy as it looks</div>
          <div><b>D</b>Money for a good cause</div>
          <div><b>E</b>A change of plans</div>
          <div><b>F</b>Help for new students</div>
          <div><b>G</b>A record-breaking result</div>
          <div><b>H</b>Technology for the environment</div>
        </div>`,
      items: [
        { q: N("1", "When Ethan’s grandmother moved in with his family, he started asking her about life in the 1960s. Three months later, his school podcast has interviewed twelve retired neighbors, and he has learned more history than in any class."), options: L8, answer: 1 },
        { q: N("2", "Ava had been trying to fix her bike for an hour when she filmed a short video about her mistakes. She posted it as a joke, but it has now been watched by more than 200,000 people, and she has started a channel about repairs."), options: L8, answer: 0 },
        { q: N("3", "The school band had planned to play at the town festival, but heavy rain flooded the park. Instead, they performed online from the gym, and more people watched them than ever before."), options: L8, answer: 4 },
        { q: N("4", "Every spring, students in Room 14 sell homemade cookies and lemonade. This year they collected $1,200, which will be given to the local animal shelter."), options: L8, answer: 3 },
        { q: N("5", "Most people think that being a lifeguard means sitting in the sun all day. In fact, you need to pass difficult tests, and you have to stay focused for hours at a time."), options: L8, answer: 2 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 2 · long text", sticker: "clipboard",
      title: "From reluctant reader to young author",
      instructions: `<span class="timer-note">⏱ 15 minutes</span><br>Read the text. For questions 6–10, choose the correct answer (A–D).
        <div class="article"><h4>From reluctant reader to young author</h4>
        <p>When Noah Ramirez was ten, he used to hide his library books under his bed and pretend he had read them. “I didn’t hate stories,” he explains. “I just found reading slow. My older sister had always been the reader in the family, and I felt I could never be as good as her.”</p>
        <p>Everything changed the summer he turned twelve. His family had been driving across the country for nearly a week when their car broke down in a small town in Nevada. They had to wait three days for a new part, and the only place with air conditioning was the public library. “I picked up a comic book just to have something to do,” Noah says. “By the end of the second day, I had read the whole series.”</p>
        <p>The librarian, an elderly woman called Mrs. Cole, noticed him and suggested a few adventure novels. Noah took one with him — and finished it on the drive back.</p>
        <p>Now seventeen, Noah has been writing his own fantasy novel for almost two years. He has already finished eleven chapters, and a small publisher has shown interest. “By this time next year, I’ll have finished the book — I hope!” he laughs. He still sends Mrs. Cole a postcard every summer.</p>
        <p>“People think readers are born,” Noah says. “I think they’re made. You just need the right book at the right moment.”</p></div>`,
      items: [
        { q: "6 · Why did Noah avoid reading as a child?", options: ["He didn’t like stories.", "He felt he couldn’t compare with his sister.", "His school had no library.", "His parents didn’t allow comics."], answer: 1 },
        { q: "7 · Why did the family stay in the small town?", options: ["They wanted to visit the library.", "They were waiting for their car to be repaired.", "Noah was sick.", "It was too hot to drive."], answer: 1 },
        { q: "8 · What did Noah read first in the library?", options: ["an adventure novel", "a history book", "a comic book", "a fantasy novel"], answer: 2 },
        { q: "9 · What is true about Noah’s novel?", options: ["It has already been published.", "He started it last month.", "He has been working on it for nearly two years.", "Mrs. Cole is helping him write it."], answer: 2 },
        { q: "10 · What is Noah’s main idea at the end?", options: ["Some people are born readers.", "Libraries should have more comics.", "Anyone can enjoy reading with the right book.", "Teenagers should write novels."], answer: 2 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 3 · short texts", sticker: "clipboard",
      title: "Notices around town",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the texts (11–16). Match the choices (A–H) to the texts. There are two choices you do not need to use.
        <div class="choices">
          <div><b>A</b>You get a discount if you do something first.</div>
          <div><b>B</b>This service is temporarily unavailable.</div>
          <div><b>C</b>You need to arrive earlier than usual.</div>
          <div><b>D</b>Something has been found.</div>
          <div><b>E</b>You have to sign up in advance.</div>
          <div><b>F</b>The opening hours have changed.</div>
          <div><b>G</b>Only people over a certain age can take part.</div>
          <div><b>H</b>You are asked to leave something outside.</div>
        </div>`,
      items: [
        { q: N("11 · SCIENCE MUSEUM", "The planetarium is closed for repairs until March 20. We apologize for any inconvenience."), options: L8, answer: 1 },
        { q: N("12 · LOST & FOUND", "A blue backpack was left in Room 8 after Friday’s exam. Ask at the front office."), options: L8, answer: 3 },
        { q: N("13 · COOKING WORKSHOP", "Places are limited. Register online by Wednesday to reserve your spot."), options: L8, answer: 4 },
        { q: N("14 · CITY GYM", "From Monday, we’ll be open from 6 a.m. to 11 p.m., seven days a week."), options: L8, answer: 5 },
        { q: N("15 · CORNER CAFÉ", "Show this flyer at the counter and get 20% off any drink."), options: L8, answer: 0 },
        { q: N("16 · ART GALLERY", "Please leave large bags and umbrellas in the lockers by the entrance."), options: L8, answer: 7 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 4 · gapped text", sticker: "clipboard",
      title: "The town that turned off its lights",
      instructions: `<span class="timer-note">⏱ 12 minutes</span><br>Read the text. Choose the part (A–H) that fits each gap (17–22). There are two parts you do not need to use.
        <div class="article"><p>Every year, the small town of Millbrook holds “Dark Night”, an evening when everyone turns off their lights for two hours. The idea came from a group of high school students <b>(17)</b> ___. At first, many residents were unhappy about it, <b>(18)</b> ___. However, the students explained that light pollution affects birds, insects and even our sleep.</p>
        <p>The first Dark Night took place five years ago, <b>(19)</b> ___. People went outside with blankets and looked at the stars, <b>(20)</b> ___. Since then, the event has become more and more popular. This year, local businesses have joined in too, <b>(21)</b> ___. “We hope that by 2030, every town in the state will have had its own Dark Night,” says one of the organizers, <b>(22)</b> ___.</p></div>
        <div class="choices">
          <div><b>A</b>who had been studying the night sky for a science project</div>
          <div><b>B</b>because they thought the streets would be dangerous</div>
          <div><b>C</b>and it was a bigger success than anyone expected</div>
          <div><b>D</b>something many of them hadn’t done since childhood</div>
          <div><b>E</b>and even the supermarket switches off its sign</div>
          <div><b>F</b>who is now studying astronomy in college</div>
          <div><b>G</b>which was built in the nineteenth century</div>
          <div><b>H</b>although nobody had ever heard about it</div>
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
      title: "The big race",
      instructions: `<span class="timer-note">⏱ 7 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap (23–27).`,
      items: [
        { q: "23 · Thousands of students take ___ in the city race every year.", options: ["place", "part", "care", "turns"], answer: 1 },
        { q: "24 · Before you start, you need to pay ___ to the instructions.", options: ["interest", "notice", "attention", "care"], answer: 2 },
        { q: "25 · Halfway through, I wanted to give ___, but my friends cheered me on.", options: ["in", "off", "away", "up"], answer: 3 },
        { q: "26 · Last year it was ___ to finish in under an hour — the track was too long.", options: ["impossible", "unpossible", "inpossible", "dispossible"], answer: 0 },
        { q: "27 · My coach says my ___ to stay calm is my biggest strength.", options: ["able", "ability", "enable", "ably"], answer: 1 }
      ]
    },

    {
      type: "mcq", label: "NMT Task 6 · grammar in context", sticker: "clipboard",
      title: "A long day",
      instructions: `<span class="timer-note">⏱ 8 minutes</span><br>Read the text. Choose the correct option (A–D) for each gap (28–32).`,
      items: [
        { q: "28 · By the time we got to the theater, the movie ___ .", options: ["already started", "has already started", "had already started", "was already starting"], answer: 2 },
        { q: "29 · “I ___ for this bus for forty minutes! Where is it?”", options: ["am waiting", "have been waiting", "wait", "had waited"], answer: 1 },
        { q: "30 · When I was younger, I ___ to bed at nine every night.", options: ["used to go", "was used to go", "use to go", "used to going"], answer: 0 },
        { q: "31 · Don’t call me at eight tonight — I ___ dinner with my family.", options: ["’ll have had", "’ll be having", "have", "am going have"], answer: 1 },
        { q: "32 · I’ll text you as soon as I ___ home.", options: ["will get", "’ll have got", "got", "get"], answer: 3 }
      ]
    },

    { type: "part", n: "03", icon: "tools", title: "After the test", text: "Typical traps — fix them." },

    {
      type: "correct", label: "find and fix", sticker: "tools",
      title: "One mistake in each",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "I live here since 2015.", answers: ["I’ve lived here since 2015.", "I have lived here since 2015.", "I’ve been living here since 2015.", "I have been living here since 2015."] },
        { wrong: "She has been knowing him for years.", answers: ["She has known him for years.", "She’s known him for years."] },
        { wrong: "We were waiting for an hour when the bus finally came.", answers: ["We had been waiting for an hour when the bus finally came.", "We’d been waiting for an hour when the bus finally came."] },
        { wrong: "I am used to play soccer every Saturday when I was ten.", answers: ["I used to play soccer every Saturday when I was ten."] },
        { wrong: "I’ll call you when I will arrive.", answers: ["I’ll call you when I arrive.", "I will call you when I arrive."] },
        { wrong: "By next June, I will finish school.", answers: ["By next June, I will have finished school.", "By next June, I’ll have finished school."] },
        { wrong: "It was very unpolite of him.", answers: ["It was very impolite of him."] },
        { wrong: "My parents never let me to stay out late.", answers: ["My parents never let me stay out late."] }
      ]
    },

    { type: "part", n: "04", icon: "star", title: "Error log", text: "Every mistake — analyze it by task type and re-do it with a reason." },

    { type: "review", label: "error log", title: "My mistakes today" }
  ]
};
