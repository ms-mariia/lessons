const IMG = f => "assets/img/" + f;
const H = v => ` <span class=hint>(${v})</span>`;
const LESSON = {
  id: "ugly-but-edible-impact2-u6",
  kicker: "Impact 2 · Unit 6",
  titleHTML: 'Ugly but <em>edible</em>',
  title: "Ugly but edible",
  subtitle: "About a third of the world’s food never gets eaten. Why — and what can we do about it?",
  stickers: ["apple", "basket"],
  confetti: ["apple", "bread", "pizza", "sparkles", "check"],

  sections: [

    /* ================= 1 · TO START ================= */
    { type: "part", n: "01", icon: "apple", title: "To start", text: "Would you eat it?" },

    {
      type: "rule", label: "to start · look and talk", sticker: "apple",
      title: "Would you eat it all?",
      html: `
        <div class="photos">
          <figure class="photo"><img loading="lazy" alt="A big breakfast with eggs, beans and sausages" src="${IMG("breakfast.jpg")}"><figcaption><b>A · a huge breakfast</b><small>Photo: Acabashi · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
          <figure class="photo"><img loading="lazy" alt="A pink building with a bakery on the ground floor" src="${IMG("bakery.jpg")}"><figcaption><b>B · a neighborhood bakery</b><small>Photo: Johann Jaritz · CC BY-SA 4.0 · Wikimedia Commons</small></figcaption></figure>
        </div>
        <ol class="qs">
          <li>A: Could you finish a breakfast like this? What usually happens to the food people leave on their plates?</li>
          <li>B: What do you think a bakery does with the bread it doesn’t sell by the evening?</li>
          <li>When was the last time you tried a completely new food? Did you like it?</li>
          <li>Would you buy a carrot with two “legs” or a strangely shaped apple? Why or why not?</li>
        </ol>`
    },

    /* ================= 2 · WORDS 1 ================= */
    { type: "part", n: "02", icon: "basket", title: "Words: ugly produce", text: "Learn new words 1–2" },

    {
      type: "rule", label: "vocabulary · food waste", sticker: "basket",
      title: "From the field to the landfill",
      html: `
        <div class="ff">
          <div><b class="t">🥕 the food</b><b>produce</b> (fruit and vegetables) · <b>fresh</b> (recently picked) ↔ <b>rotten</b> (no longer good to eat) · <b>edible</b> (safe to eat) · <b>nutritious</b> (full of things that are good for you)</div>
          <div><b class="t">🗑️ the problem</b><b>waste</b> (n. / v.) · <b>reject</b> (refuse to accept) · <b>throw away</b> (put in the trash) · a <b>landfill</b> (a huge place where trash is buried) · <b>shocking</b> (very surprising and bad)</div>
          <div><b class="t">📢 the action</b>a <b>campaign</b> (planned actions to change something) · <b>supply</b> (give people what they need) · a <b>challenge</b> (something difficult that tests you)</div>
        </div>
        <div class="note">🇺🇸 American English: trash / garbage, trash can, cafeteria, tons, organize. (British: rubbish / bin, canteen, tonnes, organise.)</div>`
    },

    {
      type: "match", label: "vocabulary · match", sticker: "puzzle",
      title: "Match the words",
      instructions: "Match each word with its meaning — drag, or tap one and then the other.",
      pairs: [
        ["produce", "fruit and vegetables"],
        ["edible", "safe to eat"],
        ["nutritious", "full of good things for your body"],
        ["rotten", "no longer good to eat"],
        ["fresh", "recently picked or made"],
        ["reject", "refuse to accept"],
        ["throw away", "put in the trash"],
        ["landfill", "a place where trash is buried"],
        ["campaign", "planned actions to change something"],
        ["shocking", "very surprising and upsetting"]
      ]
    },

    {
      type: "gapfill", label: "vocabulary · one word", sticker: "basket",
      title: "The pig farmer who started a movement",
      instructions: "Write <b>one</b> word from the box: campaign, edible, landfill, nutritious, produce, shocking, supply, waste, rotten, rejected.",
      items: [
        { text: "As a teenager, Tom kept pigs and fed them food that other people didn’t want. He hated food [[waste]].", why: "food waste (n.)." },
        { text: "Local bakeries and stores would [[supply]] him with bread and vegetables for free.", why: "supply someone with something." },
        { text: "Behind the supermarket he found boxes of fresh [[produce]] in the trash.", why: "produce = fruit and vegetables." },
        { text: "The supermarket had [[rejected]] them because they were the wrong shape.", why: "reject → rejected." },
        { text: "But the fruit wasn’t [[rotten]] at all — it was perfectly good.", why: "rotten ↔ fresh." },
        { text: "It was tasty, [[nutritious]] and full of vitamins.", why: "nutritious = good for your body." },
        { text: "It was also perfectly [[edible]] for humans.", why: "edible = safe to eat." },
        { text: "Every year, millions of tons of good food end up in a [[landfill]].", why: "a landfill." },
        { text: "Tom found these numbers [[shocking]].", why: "shocking = very surprising and bad." },
        { text: "So he started a [[campaign]] to tell people about the problem.", why: "start a campaign." }
      ]
    },

    /* ================= 3 · READING 1 ================= */
    { type: "part", n: "03", icon: "openbook", title: "Reading", text: "Ugly is the new beautiful." },

    {
      type: "tf2", label: "reading · ugly food", sticker: "openbook",
      title: "Ugly is the new beautiful",
      instructions: "Read the article. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>Ugly is the new beautiful</h4>
          <p>Next time you’re at the supermarket, look closely at the carrots. Are they all straight and the same size? That’s not an accident. Many supermarkets reject fruit and vegetables that look “wrong” — too small, too curly or with strange lumps — because they think customers want everything to look perfect. In some countries, up to 40 percent of produce never reaches the stores. Most of it is perfectly edible, but it ends up rotting in fields or in landfills.</p>
          <p>Some people are fighting back. At free public feasts, volunteers cook unwanted vegetables and serve thousands of people a tasty, nutritious lunch. At “Disco Soup” parties, people chop vegetables and make soup while a DJ plays music. A French supermarket chain even started selling “ugly” fruit and vegetables at lower prices — and in the first two days of the campaign, customers bought more than a ton of them.</p>
          <p>So what can you do? Eat what’s on your plate, try the funny-looking apple, and tell your friends about the problem. Changing habits starts with small decisions.</p></div>`,
      items: [
        { q: "Supermarkets often reject produce because of how it looks.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Most rejected produce is not safe to eat.", answer: false, fix: ["Most of it is rotten.", "Most of it is perfectly edible.", "Most of it goes to other stores."], fixAnswer: 1 },
        { q: "In some countries, up to 40 percent of produce never reaches the stores.", answer: true, fix: [], fixAnswer: 0 },
        { q: "At the free feasts, the food is cooked by famous chefs.", answer: false, fix: ["Volunteers cook unwanted vegetables.", "Supermarkets cook the food.", "Farmers cook the food at home."], fixAnswer: 0 },
        { q: "At Disco Soup parties, people make soup and listen to music.", answer: true, fix: [], fixAnswer: 0 },
        { q: "The French supermarket sold ugly produce at higher prices.", answer: false, fix: ["They gave it away for free.", "They didn’t sell it at all.", "They sold it at lower prices."], fixAnswer: 2 },
        { q: "Customers didn’t want to buy the ugly fruit and vegetables.", answer: false, fix: ["They bought more than a ton in two days.", "They only bought ugly carrots.", "They complained to the store."], fixAnswer: 0 },
        { q: "The writer thinks small decisions can change our habits.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    /* ================= 4 · SPEAKING ================= */
    { type: "part", n: "04", icon: "speech", title: "Speaking strategy", text: "Sorry? I didn’t catch that." },

    {
      type: "rule", label: "speaking · asking for repetition", sticker: "speech",
      title: "Sorry, what did you say?",
      html: `
        <div class="vs">
          <div><b class="t">asking for repetition</b>Sorry? I didn’t <b>get / catch</b> that.<br>Excuse me, but can you <b>repeat</b> that, please?<br>I’m sorry; I didn’t <b>hear</b> what you said.</div>
          <div><b class="t">repeating information</b>No problem. I was <b>just saying</b> that…<br>Sure. I <b>just said</b> that…<br>No problem. <b>What I said was</b> (that)…</div>
        </div>`
    },

    {
      type: "gapfill", label: "speaking · complete the dialogue", sticker: "speech",
      title: "A noisy cafeteria",
      instructions: "Complete the phrases. Write <b>one</b> word in each gap.",
      items: [
        { text: "Mia: We’re organizing a Disco Soup party on Friday! — Noah: Sorry? I didn’t [[catch|get]] that.", why: "I didn’t catch / get that." },
        { text: "Mia: No problem. What I [[said]] was that we’re having a Disco Soup party.", why: "What I said was…" },
        { text: "Noah: Excuse me, but can you [[repeat]] that, please? Disco what?", why: "Can you repeat that, please?" },
        { text: "Mia: Sure. I just [[said]] “Disco Soup”. We cook soup from unwanted vegetables and dance.", why: "I just said…" },
        { text: "Ava: I’m sorry; I didn’t [[hear]] what you said. Where do the vegetables come from?", why: "I didn’t hear what you said." },
        { text: "Mia: No problem. I was just [[saying]] that the supermarket gives them to us for free.", why: "I was just saying that…" }
      ]
    },

    /* ================= 5 · GRAMMAR 1 ================= */
    { type: "part", n: "05", icon: "calendar", title: "Grammar: the future", text: "going to · will · present continuous" },

    {
      type: "rule", label: "grammar · talking about the future", sticker: "calendar",
      title: "Three ways to talk about the future",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">1</b><p><b>going to</b> — a plan or intention: <i>I’m <b>going to start</b> making my own lunches.</i> · <i><b>Are</b> you <b>going to try</b> this?</i> · something we can see coming: <i>Those bananas <b>are going to go</b> bad.</i></p></div>
          <div class="ln g"><b class="dot">2</b><p><b>will / won’t</b> — predictions and opinions (often with <i>I think, probably, maybe</i>): <i>I think we <b>will buy</b> more ugly food in the future.</i> · <i>My brother probably <b>won’t eat</b> this.</i> · quick decisions and offers: <i>I’<b>ll help</b> you chop.</i></p></div>
          <div class="ln g"><b class="dot">3</b><p><b>present continuous</b> — fixed arrangements (time / place / people): <i>I’<b>m speaking</b> to the principal at 3:00.</i> · <i>What’<b>s</b> the cafeteria <b>serving</b> tomorrow?</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "future · choose", sticker: "calendar",
      title: "Plan, prediction or arrangement?",
      instructions: "Choose the best option.",
      items: [
        { q: "I’ve decided. I ___ stop buying snacks I don’t need.", options: ["will", "’m going to", "’m stopping"], answer: 1 },
        { q: "I’m sure people ___ eat more ugly fruit in the future.", options: ["will", "are eating", "are going"], answer: 0 },
        { q: "We ___ the principal at 2:30 tomorrow. It’s in her calendar.", options: ["will meet", "meet", "’re meeting"], answer: 2 },
        { q: "Look at these bananas! They ___ go bad soon.", options: ["are going to", "will", "are going"], answer: 0 },
        { q: "“This bag is so heavy!” “Wait, I ___ carry it.”", options: ["’m carrying", "’ll", "’m going to"], answer: 1 },
        { q: "What ___ the cafeteria ___ for lunch tomorrow?", options: ["does … serve", "will … serving", "is … serving"], answer: 2 },
        { q: "My little brother probably ___ eat this soup. He hates carrots.", options: ["won’t", "isn’t going", "doesn’t"], answer: 0 },
        { q: "“What ___ with these soft apples?” “I’m going to make a pie.”", options: ["will you do", "are you going to do", "do you do"], answer: 1 },
        { q: "We ___ a Disco Soup party on Saturday. The DJ is booked.", options: ["will have", "have", "’re having"], answer: 2 },
        { q: "Maybe one day supermarkets ___ sell only perfect fruit.", options: ["won’t", "aren’t going", "aren’t"], answer: 0 }
      ]
    },

    {
      type: "rule", label: "vocabulary · cooking with leftovers", sticker: "cooking",
      title: "A pie from leftovers",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">1</b><p><b>chop</b> (cut into small pieces) → <b>fry</b> (cook in hot oil) → <b>boil</b> (cook in very hot water)</p></div>
          <div class="ln g"><b class="dot">2</b><p><b>mash</b> (press until soft, like mashed potatoes) → <b>bake</b> (cook in the oven) → <b>leftovers</b> (food left after a meal)</p></div>
        </div>`
    },

    {
      type: "gapfill", label: "recipe · cooking verbs + future", sticker: "cooking",
      title: "Tonight’s leftover pie",
      instructions: "Write the verb in the correct form. Use the hints.",
      items: [
        { text: "We have some [[leftover|leftovers]] vegetables from yesterday, so tonight we’re making a pie." + H("food left after a meal"), why: "leftover vegetables." },
        { text: "First, I’m going to [[chop]] the onions and carrots into small pieces." + H("cut"), why: "chop = cut into small pieces." },
        { text: "Then I’m going to [[fry]] them in a little oil." + H("cook in hot oil"), why: "fry." },
        { text: "My sister is [[boiling]] the potatoes right now." + H("boil · now"), why: "present continuous: is boiling." },
        { text: "When they’re soft, she’s going to [[mash]] them with some milk." + H("press until soft"), why: "mash." },
        { text: "Finally, we’ll [[bake]] the pie in the oven for 30 minutes." + H("cook in the oven"), why: "bake." },
        { text: "I think everyone [[will love|'ll love]] it!" + H("love · prediction"), why: "prediction → will love." },
        { text: "We [[aren't going to throw|are not going to throw|'re not going to throw]] anything away." + H("not / throw · plan"), why: "plan → aren’t going to throw." }
      ]
    },

    /* ================= 6 · READING 2 ================= */
    { type: "part", n: "06", icon: "pizza", title: "Reading", text: "What happens in the school cafeteria?" },

    {
      type: "rule", label: "vocabulary · reading 2", sticker: "pizza",
      title: "Words for the text",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">1</b><p><b>rush</b> (do something very fast) · <b>involve</b> (make someone take part) · a <b>decision</b> (a choice you make)</p></div>
          <div class="ln g"><b class="dot">2</b><p>antonyms: <b>increase</b> (go up) ↔ <b>decrease</b> (go down)</p></div>
        </div>`
    },

    {
      type: "tf2", label: "reading · school cafeteria", sticker: "pizza",
      title: "Lunch in 20 minutes",
      instructions: "Read the text. True or false? If it’s false, choose the correct sentence.",
      text: `<div class="art"><h4>Lunch in 20 minutes</h4>
          <p>The bell rings, and you rush into the cafeteria. You have only 20 minutes, and you also want to talk to your friends. So you eat half your pizza and throw the rest away. Sound familiar? In the US, almost a third of the food served in school cafeterias ends up in the trash — and it costs about a billion dollars a year.</p>
          <p>Some schools are finding simple ways to decrease this waste. When recess comes <b>before</b> lunch, students burn off energy first and arrive hungry, so they eat more. Longer lunch breaks help too: students who don’t have to rush throw away less food.</p>
          <p>Other schools involve students in decisions. When students helped to choose the menu, some schools reduced waste by 36 percent. And at one school, every Friday students turn leftover fruit into desserts for everyone. Food that can’t be eaten can still be composted to help grow new produce.</p></div>`,
      items: [
        { q: "In the US, about one third of cafeteria food is thrown away.", answer: true, fix: [], fixAnswer: 0 },
        { q: "The wasted food costs about a million dollars a year.", answer: false, fix: ["It costs nothing.", "It costs about a billion dollars a year.", "It costs about ten dollars per student."], fixAnswer: 1 },
        { q: "When recess is before lunch, students eat more.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Shorter lunch breaks help students waste less food.", answer: false, fix: ["Longer lunch breaks help students waste less food.", "Lunch breaks don’t change anything.", "Students should skip lunch."], fixAnswer: 0 },
        { q: "Students don’t want to help choose the menu.", answer: false, fix: ["Only teachers choose the menu.", "The menu is chosen by parents.", "When students chose the menu, waste decreased by 36 percent."], fixAnswer: 2 },
        { q: "At one school, leftover fruit becomes dessert on Fridays.", answer: true, fix: [], fixAnswer: 0 },
        { q: "Food that can’t be eaten must go to a landfill.", answer: false, fix: ["It can be composted.", "It is sold to stores.", "It is given back to farmers to sell."], fixAnswer: 0 },
        { q: "“Decrease” in the text means “go down”.", answer: true, fix: [], fixAnswer: 0 }
      ]
    },

    /* ================= 7 · GRAMMAR 2 ================= */
    { type: "part", n: "07", icon: "thinking", title: "Grammar: if…", text: "Conditionals: cause and effect" },

    {
      type: "rule", label: "grammar · conditionals", sticker: "thinking",
      title: "If you’re hungry…",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">0</b><p>always true — <b>if + present, present</b>: <i>If food <b>looks</b> bad, we <b>throw</b> it away.</i></p></div>
          <div class="ln g"><b class="dot">1</b><p>a real future result — <b>if + present, will</b>: <i>If you <b>don’t eat</b> this lunch, it <b>will go</b> to a landfill.</i> · <i>If we <b>make</b> a smoothie, it<b>’ll be</b> delicious.</i></p></div>
          <div class="ln g"><b class="dot">!</b><p>advice — <b>if + present, imperative</b>: <i>If you’re hungry, <b>don’t buy</b> extra food.</i> · <i>If there’s food in the fridge, <b>eat</b> that first.</i></p></div>
        </div>
        <div class="note">⚠️ No <b>will</b> after <b>if</b>: <s>If you will cook too much…</s> → <i>If you <b>cook</b> too much, you’ll waste food.</i> · Comma when <b>if</b> comes first.</div>`
    },

    {
      type: "match", label: "conditionals · match", sticker: "thinking",
      title: "Match the halves",
      instructions: "Match the beginnings and endings to make logical sentences.",
      pairs: [
        ["If you don’t finish your pasta,", "you can have it for lunch tomorrow."],
        ["If you find some soft tomatoes,", "make a sauce with them."],
        ["If you cook too much rice,", "put some in the freezer."],
        ["If you don’t like this vegetable,", "try it with some cheese."],
        ["If you plan your meals,", "you’ll waste less food."],
        ["If bread gets old,", "it gets hard."],
        ["If we compost fruit peels,", "they turn into soil."],
        ["If the bananas are brown,", "use them in a cake."]
      ]
    },

    {
      type: "gapfill", label: "conditionals · write it", sticker: "thinking",
      title: "If… then…",
      instructions: "Write the verb in the correct form.",
      items: [
        { text: "If you [[leave|keep]] milk out of the fridge, it goes bad." + H("leave"), why: "zero conditional: present, present." },
        { text: "If we [[talk]] more about food waste, people will change their habits." + H("talk"), why: "no will after if." },
        { text: "If I cook dinner tonight, I [[will use|'ll use]] the leftover chicken." + H("use"), why: "first conditional: will use." },
        { text: "If you’re not hungry, [[don't take|do not take]] so much food." + H("not / take · advice"), why: "imperative." },
        { text: "If the cafeteria serves pizza tomorrow, I [[won't bring|will not bring]] my lunch." + H("not / bring"), why: "won’t bring." },
        { text: "If you [[don't eat|do not eat]] your apple now, it will go rotten." + H("not / eat"), why: "if + don’t eat." },
        { text: "If water [[boils]], it turns into steam." + H("boil"), why: "zero conditional: always true." },
        { text: "If we [[go]] to the market on Saturday, we’ll buy some ugly carrots." + H("go"), why: "if + present." },
        { text: "If you have old bread, [[make]] some French toast!" + H("make · advice"), why: "imperative." },
        { text: "If more stores sell ugly produce, less food [[will go]] to landfills." + H("go"), why: "result → will go." }
      ]
    },

    /* ================= 8 · WRITING SKILLS ================= */
    { type: "part", n: "08", icon: "label", title: "Writing skills", text: "Cause and effect" },

    {
      type: "rule", label: "writing · cause and effect", sticker: "label",
      title: "That’s why… As a result…",
      html: `
        <div class="lines">
          <div class="ln g"><b class="dot">→</b><p><b>because</b> + sentence · <b>because of</b> + noun: <i>We waste food <b>because</b> we buy too much.</i> · <i><b>Because of</b> the rain, the market was empty.</i></p></div>
          <div class="ln g"><b class="dot">→</b><p><b>As a result</b>, … / <b>That’s why</b> … / <b>For this reason</b> (<b>For these reasons</b>), … — at the start of the <b>next</b> sentence (the effect): <i>Food in landfills produces gas. <b>That’s why</b> it adds to global warming.</i></p></div>
          <div class="ln g"><b class="dot">→</b><p><b>as a result of</b> + noun: <i>Rivers get dirty <b>as a result of</b> chemicals from landfills.</i></p></div>
        </div>`
    },

    {
      type: "mcq", label: "linkers · choose", sticker: "label",
      title: "Link cause and effect",
      instructions: "Choose the best linker.",
      items: [
        { q: "We bought too much bread. ___, we had to throw some away.", options: ["Because", "As a result", "Because of"], answer: 1 },
        { q: "Students throw food away ___ they don’t have enough time to eat.", options: ["because", "because of", "that’s why"], answer: 0 },
        { q: "___ the long lunch break, students wasted less food.", options: ["That’s why", "Because", "Because of"], answer: 2 },
        { q: "Landfill gas keeps heat in the atmosphere. ___ it causes global warming.", options: ["That’s why", "Because of", "As a result of"], answer: 0 },
        { q: "Rivers become dirty ___ chemicals from landfills.", options: ["as a result", "as a result of", "that’s why"], answer: 1 },
        { q: "Ugly produce is cheap, tasty and nutritious. For these ___, I always buy it.", options: ["reason", "results", "reasons"], answer: 2 },
        { q: "The store sold ugly fruit at low prices. ___, it sold over a ton in two days.", options: ["As a result", "Because of", "Because"], answer: 0 },
        { q: "Food is wasted ___ supermarkets want perfect-looking produce.", options: ["because of", "because", "as a result"], answer: 1 }
      ]
    },

    {
      type: "correct", label: "fix it", sticker: "tools",
      title: "Find and fix the mistake",
      instructions: "Each sentence has <b>one</b> mistake. Write the correct sentence.",
      items: [
        { wrong: "If you will cook too much, you will waste food.", answers: ["If you cook too much, you will waste food.", "If you cook too much, you'll waste food."] },
        { wrong: "I think we are buying more ugly food in the future.", answers: ["I think we will buy more ugly food in the future.", "I think we'll buy more ugly food in the future."] },
        { wrong: "Look at that milk! It will go bad. It smells terrible already.", answers: ["Look at that milk! It's going to go bad. It smells terrible already.", "Look at that milk! It is going to go bad. It smells terrible already."] },
        { wrong: "We waste food because of we buy too much.", answers: ["We waste food because we buy too much."] },
        { wrong: "Supermarkets reject a lot of produces.", answers: ["Supermarkets reject a lot of produce."] },
        { wrong: "Please don't throw away it!", answers: ["Please don't throw it away!", "Please do not throw it away!"] },
        { wrong: "If bread gets old, it will gets hard.", answers: ["If bread gets old, it gets hard.", "If bread gets old, it will get hard."] },
        { wrong: "I meet the principal at 3:00 tomorrow. It's all arranged.", answers: ["I'm meeting the principal at 3:00 tomorrow. It's all arranged.", "I am meeting the principal at 3:00 tomorrow. It's all arranged."] }
      ]
    },

    /* ================= 9 · TALK ================= */
    { type: "part", n: "09", icon: "speech", title: "Mission: take only what you need", text: "Spin it — answer, then ask me." },

    {
      type: "wheel", label: "speaking · mission", sticker: "speech",
      title: "Spin the plate",
      start: "Spin the wheel. Answer in 4–5 sentences. Use going to / will and if.",
      items: [
        { icon: "🗑️", short: "at home", q: "What food does your family throw away most often? Why?" },
        { icon: "🍎", short: "ugly food", q: "Would you buy ugly fruit and vegetables if they were cheaper? Why or why not?" },
        { icon: "🏫", short: "school lunch", q: "How long is your lunch break? What could your school do to waste less food?" },
        { icon: "📸", short: "food ads", q: "Do food ads make food look better than it really is? Is that OK?" },
        { icon: "🥕", short: "market", q: "Farmers’ market or supermarket? Where would you rather buy produce, and why?" },
        { icon: "🍲", short: "leftovers", q: "You have some old bread, two soft tomatoes and an egg. What are you going to make?" },
        { icon: "📅", short: "next week", q: "What are three things you’re going to change next week to waste less food?" },
        { icon: "🌍", short: "in 50 years", q: "How will people buy and eat food in 50 years? Will there still be food waste?" }
      ]
    },

    /* ================= 10 · SPEED ================= */
    { type: "part", n: "10", icon: "stopwatch", title: "Speed", text: "Make it automatic." },

    {
      type: "drill", label: "automaticity · speed drill", sticker: "stopwatch",
      title: "Twelve quick answers, twice each",
      instructions: "Write the answer and press <b>Enter</b>. Each one must be right <b>twice</b>.",
      items: [
        { cue: "word", prompt: "safe to eat", answers: ["edible"] },
        { cue: "word", prompt: "fruit and vegetables", answers: ["produce"] },
        { cue: "opposite", prompt: "fresh ↔", answers: ["rotten"] },
        { cue: "opposite", prompt: "increase ↔", answers: ["decrease"] },
        { cue: "phrasal verb", prompt: "put in the trash", answers: ["throw away"] },
        { cue: "cooking", prompt: "cook in the oven", answers: ["bake"] },
        { cue: "cooking", prompt: "cut into small pieces", answers: ["chop"] },
        { cue: "plan", prompt: "I / make / a pie", answers: ["i am going to make a pie"] },
        { cue: "prediction", prompt: "I think / it / be / delicious", answers: ["i think it will be delicious"] },
        { cue: "arrangement", prompt: "we / meet / at 3", answers: ["we are meeting at 3"] },
        { cue: "if", prompt: "If you / not / eat it, it / go / bad", answers: ["if you do not eat it it will go bad", "if you don't eat it it'll go bad"] },
        { cue: "linker", prompt: "___ of the rain (cause + noun)", answers: ["because", "because of the rain"] }
      ]
    },

    /* ================= 11 · WRITING ================= */
    { type: "part", n: "11", icon: "pencil", title: "Writing", text: "Why do people throw food away?" },

    {
      type: "write", label: "writing · cause and effect", sticker: "pencil",
      title: "Why do we throw food away?",
      instructions: "Write <b>3 paragraphs (10–12 sentences)</b>. Explain at least <b>three</b> causes of food waste and their effects. Use <b>because / because of</b>, <b>as a result</b>, <b>that’s why</b> and <b>for these reasons</b>. Finish with one suggestion using <b>if</b>.",
      words: ["waste", "throw away", "reject", "landfill", "rotten", "edible", "produce", "leftovers", "nutritious", "campaign", "decrease", "shocking"],
      checks: [
        { label: "because / because of", pattern: "\\bbecause\\b" },
        { label: "as a result", pattern: "\\bas a result\\b" },
        { label: "that’s why", pattern: "\\bthat['’]s why\\b|\\bthat is why\\b" },
        { label: "an if-sentence", pattern: "\\bif\\b" },
        { label: "5+ unit words (they light up)", words: 5 },
        { label: "at least 10 sentences", sentences: 10 }
      ],
      sample: "People throw food away for many reasons. First, we often buy more than we need because supermarkets offer “buy one, get one free” deals. As a result, food goes bad in the fridge before we can eat it. Second, many people don’t know how to use leftovers. That’s why perfectly edible rice, bread and vegetables end up in the trash. Third, supermarkets reject produce that looks strange. Because of this, tons of nutritious fruit and vegetables rot in fields or go to landfills. This is shocking, because food in landfills produces gas that adds to global warming. For these reasons, we all need to change our habits. If we plan our meals and buy only what we need, we will decrease food waste a lot."
    },

    /* ================= 12 · SELF-CHECK ================= */
    { type: "part", n: "12", icon: "star", title: "Self-check", text: "What to look at again." },

    { type: "review", label: "self-check", title: "My mistakes today" }
  ]
};
