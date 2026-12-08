// Quiz 26/11/2026 — Class Diary 26/11/2026 + nội dung các link trong diary.
// Science: Unit 2 Module 2 · Lesson 1 Animal Communication · Inquiry Activity: Animal Sounds (Science Book 80–81) · Animals Use Energy (Read Aloud
//   “The Energy Challenge”) · Make Your Claim (Student Book 83) · Energy and Communication · Extra link video Z-2LjBgEEhE → bonus 99.
// Math: Lesson 45 (homework check Workbook 10-8 Odd and Even Numbers depink + slide “Count 23 cubes … groups of 10 and left over”; dạng linh động: counters, tapframe).
// Language Arts: Unit 2 Week 5 · homework check Practice Book 147 + 155 (depink) · Shared Read “Which Way on the Map?” reread (RWC 163, 165) ·
//   Writing and Grammar (RWC 166–167: irregular plural nouns, proper nouns) · Phonics practice (Lesson 3) · Link: video DXvp4Ybx0W4, Baamboozle 577948 → bonus 100–101.
// Ảnh: web/assets/2026-11-26/ (web/_reference/tao_anh_2026-11-17_27.py).
(()=>{
  const IMG=name=>`assets/2026-11-26/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp",S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const draw=(id,label,icon)=>({id,label,type:"draw",icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),math=card(M),sci=card(S);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="26/11")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── SCIENCE · Unit 2 Module 2 · Lesson 1 Animal Communication ─────────────────────────
  const VOC=["communicate","sound","vibrate"],SOUNDS=["barking","chirping","buzzing"];
  const ENERGY1="Ella Elephant called excitedly to her friends, Victor Viper and Francesca Firefly. “Come and read this!” she said.";
  const ENERGY2="Victor and Francesca came over to see. The sign read: Energy Challenge. The first team of animals to complete the three tasks of the challenge will win a prize.";
  const CLAIM1="Animals can only send messages with their mouths.",CLAIM2="Animals can use their mouths or other body parts to send messages.";
  const SCI_Q=[
    {...sci("Vocabulary / Word Wall","communicate · sound · vibrate",[
      select("communicate","to give information about something",VOC,"communicate","💬"),
      select("sound","a form of energy that comes from objects that vibrate",VOC,"sound","🔊"),
      select("vibrate","to move back and forth",VOC,"vibrate","〰️")
    ],"communicate: to give information about something · sound: a form of energy that comes from objects that vibrate · vibrate: to move back and forth."),wordBank:VOC},
    sci("Inquiry Activity · Animal Sounds","Science Book, pages 80 and 81. Make a prediction: What animal sounds do you think you will hear outside?",[
      select("dog","Investigate and record data. Animal: dog → Animal Sound: ___",SOUNDS,"barking","🐶"),
      select("bird","Animal: bird → Animal Sound: ___",SOUNDS,"chirping","🐦"),
      select("bee","Animal: bee → Animal Sound: ___",SOUNDS,"buzzing","🐝"),
      choice("predict","Our class prediction: “I will hear a dog barking, a bird chirping, and a bee ___.”",["buzzing","roaring","mooing"],"buzzing","🔮"),
      choice("match","Did your observations match your prediction? Explain.",["Yes, when we went outside we heard some of the animal sounds.","No, we did not go outside.","No, animals do not make sounds."],"Yes, when we went outside we heard some of the animal sounds.","✅")
    ],"Make a prediction: I will hear a dog barking, a bird chirping, and a bee buzzing. Record data: dog → barking · bird → chirping · bee → buzzing. Yes, when we went outside we heard some of the animal sounds."),
    sci("Animals Use Energy · Read Aloud: The Energy Challenge","Listen to the story. Then answer.",[
      choice("ella","Who called excitedly to her friends?",["Ella Elephant","Victor Viper","Francesca Firefly"],"Ella Elephant","🐘"),
      multi("friends","Who are Ella’s friends? Choose 2.",["Victor Viper","Francesca Firefly","Mitch","Steph"],["Victor Viper","Francesca Firefly"],"🐍"),
      choice("sign","What did the sign read?",["Energy Challenge","Food Challenge","Sound Challenge"],"Energy Challenge","🪧"),
      choice("tasks","The first team of animals to complete the ___ tasks of the challenge will win a prize.",["three","two","ten"],"three","3️⃣"),
      choice("energy","The animals use ___ to complete each task.",["energy","paper","water"],"energy","⚡"),
      pic(choice("light","Which detail in the picture helps you understand how Francesca makes a light pattern?",["Francesca the firefly is glowing.","Ella has a sign that says Task 2.","Victor is smiling."],"Francesca the firefly is glowing.","✨"),IMG("sci-energy-q6"))
    ],ENERGY1+" "+ENERGY2+" The animals use energy to complete each task. Francesca the firefly makes a light pattern: she glows.",{readingId:"energy"}),
    sci("Make Your Claim · How do animals send messages?","Student Book, page 83. Circle the claim you agree with. Add evidence from this lesson.",[
      choice("claim","Which claim does the evidence support?",[CLAIM2,CLAIM1],CLAIM2,"✔️"),
      choice("sealion","Evidence: Sea lions use their ___ to make a loud sound.",["mouth","tail","wings"],"mouth","🦭"),
      choice("rattle","Evidence: Rattle snakes use their ___.",["tail","mouth","ears"],"tail","🐍"),
      free("reason","Talk About It: How does your evidence support your claim? Write your idea.","🗣️")
    ],"Claim: "+CLAIM2+" Evidence: Sea lions use their mouth to make a loud sound. Rattle snakes use their tail.",{readingId:"claim"}),
    sci("Energy and Communication","Watch the online video: Animal Communication. Read the text and draw a picture.",[
      choice("ways","Animals can communicate in many ___.",["ways","colors","houses"],"ways","🗨️"),
      choice("means","Communicate means to give ___.",["information","food","water"],"information","ℹ️"),
      draw("draw","Draw a picture of how an animal communicates.","🖍️")
    ],"Animals can communicate in many ways. Communicate means to give information. Watch Animal Communication to learn about how animals send messages.",{readingId:"commun"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-26-science",
    uploadDate:"2026-11-26",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"26/11/2026 · Unit 2 Module 2 · Lesson 1 Animal Communication · Animal Sounds · The Energy Challenge · Make Your Claim",scoreByField:true,
      groups:groupsOf([["Vocabulary","communicate · sound · vibrate",1],["Inquiry Activity","Animal Sounds · Science Book 80–81",1],["Animals Use Energy","The Energy Challenge",1],["Make Your Claim","How do animals send messages?",1],["Energy and Communication","Communicate means to give information",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-2611","Remember — Science",[
          "📅 Class Diary: 26/11/2026",
          "(26/11) Lesson 1: Animal Communication",
          "(26/11) Inquiry Activity: Animal Sounds (Science Book, pages 80 and 81)",
          "(26/11) Make a prediction: I will hear a dog barking, a bird chirping, and a bee buzzing.",
          "(26/11) Record data: dog → barking · bird → chirping · bee → buzzing",
          "(26/11) Did your observations match your prediction? Yes, when we went outside we heard some of the animal sounds.",
          "(26/11) Read Aloud: The Energy Challenge. The animals use energy to complete each task.",
          "(26/11) Make Your Claim: How do animals send messages? "+CLAIM2,
          "(26/11) Evidence: Sea lions use their mouth to make a loud sound. Rattle snakes use their tail.",
          "(26/11) Energy and Communication: Animals can communicate in many ways. Communicate means to give information.",
          "(26/11) Homework: Reread the story “The Energy Challenge”. Re-watch the videos."
        ],"Unit 2 Module 2 · Lesson 1"),
        {id:"energy",title:"The Energy Challenge",byline:"Read Aloud · Animals Use Energy",mode:"reference",images:[IMG("sci-energy-challenge"),IMG("sci-energy-q6")],text:ENERGY1+"\n\n"+ENERGY2+"\n\n5. The animals use energy to complete each task.\n6. Which detail in the picture helps you understand how Francesca makes a light pattern? Circle your answer."},
        {id:"claim",title:"Make Your Claim",byline:"Student Book page 83",mode:"reference",images:[IMG("sci-make-claim-83")],text:"How do animals send messages?\nCircle the claim you agree with.\nClaim: "+CLAIM1+"\nClaim: "+CLAIM2+"\nAdd evidence from this lesson to the statement you chose.\nReasoning: Talk About It. How does your evidence support your claim?"},
        {id:"commun",title:"Energy and Communication",byline:"Student Book · Go Online: Animal Communication",mode:"reference",images:[IMG("sci-energy-communication")],text:"Animals can communicate in many ways. Communicate means to give information.\nGo Online: Watch Animal Communication to learn about how animals send messages.\n1. Draw a picture of how an animal communicates."},
        bonus("bonus-sci-2611",[{label:"Extra link: Guess The Animal Sounds For Kids",url:"https://www.youtube.com/watch?v=Z-2LjBgEEhE"}])
      ]}
  });

  // ───────────────────────── MATH · Lesson 45 ─────────────────────────
  const vis=(field,visual)=>({...field,visual});
  const cubes=n=>({kind:"counters",cols:10,rows:[...Array.from({length:Math.floor(n/10)},()=>["purple",10]),...(n%10?[["purple",n%10]]:[])]});
  const EO=["even","odd"];
  const SRC="Source: Lesson 45 slides (Class Diary 26/11/2026)",WB="Source: Workbook 10-8 Odd and Even Numbers (homework check, Class Diary 26/11/2026)";
  const MATH_Q=[
    math("Homework check · Odd and Even Numbers",`${WB}. Draw counters to show each number. Try to make equal rows. Then circle odd or even.`,[
      vis(select("h8","8 is ___.",EO,"even"),{kind:"counters",cols:5,rows:[["gray",4],["gray",4]]}),
      vis(select("h7","7 is ___.",EO,"odd"),{kind:"counters",cols:5,rows:[["red",4],["red",3]]}),
      select("h15","15 is ___.",EO,"odd","🔢"),
      select("h16","16 is ___.",EO,"even","🔢"),
      vis(choice("alg","Algebra: The shaded numbers are 21, 23, 25, 27, 29, 31, 33, 35, 37, 39. The shaded numbers are ___.",["less than 20","even","greater than 40","odd"],"odd"),{kind:"table",head:["21","23","25","27","29"],rows:[["31","33","35","37","39"]]})
    ],"8 is even · 7 is odd · 15 is odd · 16 is even. The shaded numbers 21, 23, 25 … 39 end with 1, 3, 5, 7, 9, so they are odd.",{readingId:"wb108"}),
    math("Lesson 45 · Groups of 10 and left over",`${SRC}. Count 23 cubes. How many groups of 10 are there? How many are left over?`,[
      choice("groups","You can make groups of ___.",["10","5","2"],"10","🧊"),
      fill("g23","23 is ___ groups of 10 …","2","🔟"),
      fill("l23","… and ___ left over.","3","➕"),
      vis(fill("g36","How many groups of 10?","3"),cubes(36)),
      vis(fill("l36","How many left over?","6"),cubes(36)),
      vis(fill("g14","How many groups of 10?","1"),cubes(14)),
      vis(fill("l14","How many left over?","4"),cubes(14))
    ],"So, 23 is 2 groups of 10 and 3 left over. 36 is 3 groups of 10 and 6 left over. 14 is 1 group of 10 and 4 left over.",{readingId:"l45"}),
    math("Lesson 45 · Make groups of 10",`${SRC} · new question types. Tap a box to put a cube. Fill each row of 10 first.`,[
      {id:"t23",label:"Show 23 cubes: 2 groups of 10 and 3 left over.",type:"tapframe",cols:10,cells:30,answer:23,color:"purple"},
      {id:"t17",label:"Show 1 group of 10 and 7 left over.",type:"tapframe",cols:10,cells:30,answer:17,color:"purple"},
      {id:"t25",label:"Show 2 groups of 10 and 5 left over.",type:"tapframe",cols:10,cells:30,answer:25,color:"purple"}
    ],"23 = 2 groups of 10 and 3 left over · 17 = 1 group of 10 and 7 left over · 25 = 2 groups of 10 and 5 left over.")
  ];
  registerQuiz({
    id:"math-lesson-45-groups-of-ten",
    uploadDate:"2026-11-26",
    subjectKey:"math",
    title:"Math – Lesson 45 (groups of 10 and left over)",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"26/11/2026 · Lesson 45 · Groups of 10 and left over · Homework check: odd and even",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook 10-8 · Odd and Even Numbers",1],["Groups of 10","Count 23 cubes",1],["Make groups of 10","Tap the boxes",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-2611","Remember — Math Lesson 45",[
          "📅 Class Diary: 26/11/2026",
          "(26/11 · L45) Homework check (Workbook 10-8 Odd and Even Numbers): 8 even · 7 odd · 15 odd · 16 even. The shaded numbers are odd.",
          "(26/11 · L45) Count 23 cubes. How many groups of 10 are there? How many are left over?",
          "(26/11 · L45) You can make groups of 10. Count how many are left over.",
          "(26/11 · L45) So, 23 is 2 groups of 10 and 3 left over.",
          "(26/11) Homework: Workbook, lesson 45, page 46."
        ],"Lesson 45"),
        {id:"wb108",title:"Odd and Even Numbers",byline:"Workbook 10-8 · Homework check",mode:"reference",images:[IMG("math-wb-10-8")],text:"Draw counters to show each number. Try to make equal rows. Then circle odd or even.\nAlgebra: Find the pattern. Complete the sentence. The shaded numbers are ___."},
        {id:"l45",title:"Groups of 10 and left over",byline:"Math · Lesson 45 slides",mode:"reference",images:[IMG("math-l45-groups-1"),IMG("math-l45-groups-2")],text:"Count 23 cubes. How many groups of 10 are there? How many are left over?\nYou can make groups of 10. I can make 2 groups of 10.\nCount how many are left over. There are 3 left.\nSo, 23 is 2 groups of 10 and 3 left over."}
      ]}
  });

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const HFW=["walk","many","by","place","around"],SP=["wh","ch","ph","tch"];
  const MARIA="The maps show the many places in Chatham. The photos show what the town and children look like in real life. This helps me understand how to use the map of the town.";
  const IRR="Irregular plural nouns use new words to name more than one. They do not end in -s or -es.";
  const PHON="chip · lunch · check · pitch · fetch · such · which · when · graph · rich · chat · cat · catch · whiz · whip · benches · bunches · lunches · inches · patches · wishes · dishes · sketches";
  const LA_Q=[
    la("Homework check · Practice Book 147","Read the words in the box: whisk · chin · Phil · graph · pitch · lunch · when · catch. Match each word with a sound-spelling.",[
      select("whisk","whisk",SP,"wh","🥄"),
      select("chin","chin",SP,"ch","🙂"),
      select("phil","Phil",SP,"ph","👦"),
      select("graph","graph",SP,"ph","📊"),
      select("pitch","pitch",SP,"tch","⚾"),
      select("lunch","lunch",SP,"ch","🍱"),
      select("whenw","when",SP,"wh","⏰"),
      select("catchw","catch",SP,"tch","🧤")
    ],"wh: whisk, when · ch: chin, lunch · ph: Phil, graph · tch: pitch, catch.",{readingId:"pb147"}),
    {...la("Homework check · Practice Book 155","Complete each sentence with a word from the box: walk · many · by · place · around.",[
      select("p1","This is a good ___ to eat.",HFW,"place","🧺"),
      select("p2","Ed will ___ fast.",HFW,"walk","🚶"),
      select("p3","Ned sits ___ the tree.",HFW,"by","🌳"),
      select("p4","She has ___ socks.",HFW,"many","🧦"),
      select("p5","We go ___ the rock.",HFW,"around","🪨")
    ],"This is a good place to eat. · Ed will walk fast. · Ned sits by the tree. · She has many socks. · We go around the rock.",{readingId:"pb155"}),wordBank:HFW},
    la("Shared Read · Which Way on the Map? (reread)","Reading and Writing Companion, pages 163 and 165. Genre: nonfiction text.",[
      choice("genre","“Which Way on the Map?” gives facts about real places and uses maps to give information. What is the genre?",["nonfiction text","fantasy","realistic fiction"],"nonfiction text","📘"),
      select("m153","Map on page 153: What does the map show?",["A school with red bricks.","A playground.","A post office."],"A school with red bricks.","🏫"),
      select("m155","Map on page 155: What does the map show?",["A school with red bricks.","A playground.","A post office."],"A playground.","🛝"),
      select("m157","Map on page 157: What does the map show?",["A school with red bricks.","A playground.","A post office."],"A post office.","🏤"),
      choice("topic","Topic and details (page 165). What is the topic?",["Place on a map.","A trip to the zoo.","How to cook lunch."],"Place on a map.","🗺️"),
      multi("details","Which are the details? Choose 3.",["They use a map to find a school.","They find the playground.","They find the post office.","They eat lunch at the zoo."],["They use a map to find a school.","They find the playground.","They find the post office."],"🔎")
    ],"Genre: nonfiction text — gives facts about real places, can use maps to give information. Page 153: a school with red bricks · Page 155: a playground · Page 157: a post office. Topic: Place on a map. Details: They use a map to find a school. They find the playground. They find the post office.",{readingId:"rwc163"}),
    la("Writing and Grammar · Write About the Shared Read","What do the photographs and the maps help readers understand? Read what Maria wrote.",[
      choice("chatham","Which is the proper noun in Maria’s writing?",["Chatham","maps","town"],"Chatham","🏙️"),
      choice("irr","Which is an irregular plural noun in Maria’s writing?",["children","maps","photos"],"children","🧒"),
      choice("irrdef","Irregular plural nouns use new words to name more than one. They do not end in ___.",["-s or -es","a vowel","a capital letter"],"-s or -es","📏"),
      choice("child","One child. Two ___.",["children","childs","childes"],"children","👫"),
      choice("noticed","What did we notice about Maria’s writing?",["Maria used proper nouns and irregular nouns.","Maria used only verbs.","Maria wrote a poem."],"Maria used proper nouns and irregular nouns.","📝")
    ],"Maria: “"+MARIA+"” Chatham is a proper noun. children is an irregular plural noun. "+IRR+" I noticed that Maria used proper nouns and irregular nouns.",{readingId:"maria"}),
    la("Phonics · Lesson 3 Phonics Practice Activity","Read the words and the sentences.",[
      select("x-chip","chip",SP,"ch","🍟"),
      select("x-whip","whip",SP,"wh","🥛"),
      select("x-fetch","fetch",SP,"tch","🐕"),
      select("x-graph","graph",SP,"ph","📊"),
      select("x-which","which",SP,"wh","❓"),
      choice("noDG","Which word does NOT have ch, tch, wh or ph?",["cat","catch","chat"],"cat","🐱"),
      choice("hatch","Read: “When will the chick hatch?” Which word has tch?",["hatch","chick","When"],"hatch","🐣"),
      choice("chunk","Read: “A chunk of lunch fell on Steph’s chin.” Where did the lunch fall?",["on Steph’s chin","on the desk","on the floor"],"on Steph’s chin","🙂")
    ],PHON+". When will the chick hatch? A chunk of lunch fell on Steph’s chin.",{readingId:"phon"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-26-language",
    uploadDate:"2026-11-26",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"26/11/2026 · Unit 2 Week 5 · Which Way on the Map? · Topic and details · Irregular plural nouns · ch, tch, wh, ph",scoreByField:true,
      groups:groupsOf([["Homework check","Practice Book 147 and 155",2],["Shared Read","Which Way on the Map? · RWC 163, 165",1],["Writing and Grammar","Irregular plural nouns · proper nouns · RWC 166–167",1],["Phonics","Lesson 3 Phonics Practice Activity",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-2611","Remember — Language Arts",[
          "📅 Class Diary: 26/11/2026",
          "(26/11) Homework check: Practice Book, pages 147 and 155.",
          "(26/11) Re-introduce the Essential Question: "+EQ,
          "(26/11) Reread the story “Which Way on the Map?” (Reading and Writing Companion Book, page 150)",
          "(26/11) Genre: nonfiction text — gives facts about real places · can use maps to give information.",
          "(26/11) Review the high-frequency words: around, by, many, place, walk.",
          "(26/11) Review the consonant digraphs ch, wh, and ph, and the trigraph -tch.",
          "(26/11) [table:Map|What the Map Shows] Follow the Map — the maps in “Which Way on the Map?” (Reading and Writing Companion, page 163) ¦ Map on page 153 = A school with red bricks. ¦ Map on page 155 = A playground. ¦ Map on page 157 = A post office.",
          "(26/11) [table:Topic or detail|From “Which Way on the Map?”] Topic and details (Reading and Writing Companion, page 165) ¦ Topic = Place on a map. ¦ Detail = They use a map to find a school. ¦ Detail = They find the playground. ¦ Detail = They find the post office.",
          "(26/11) Irregular plural nouns: "+IRR,
          "(26/11) I noticed that Maria used proper nouns and irregular nouns.",
          "(26/11) Homework: Practice Book, pages 152 and 153."
        ],"Unit 2 Week 5"),
        {id:"pb147",title:"Practice Book 147 · ch, tch, wh, ph",byline:"Homework check · Class Diary 26/11",mode:"reference",images:[IMG("la-pb147")],text:"The letters ch and tch stand for the sound you hear at the beginning of chip and the end of ditch. The letters wh stand for the sound at the beginning of when. The letters ph stand for the sound at the end of graph.\nRead the words in the box. Match each word with a sound-spelling below. Write the word.\nwhisk · chin · Phil · graph · pitch · lunch · when · catch\n1. wh  2. ch  3. ph  4. tch"},
        {id:"pb155",title:"Practice Book 155 · High-frequency words",byline:"Homework check · Class Diary 26/11",mode:"reference",images:[IMG("la-pb155")],text:"A. Complete each sentence with a word from the box. walk · many · by · place · around\nB. Write your own sentence using a word from the box."},
        {id:"rwc163",title:"Which Way on the Map? · Map and Topic",byline:"Reading and Writing Companion pages 163 and 165 · Nonfiction",mode:"reference",images:[IMG("la-rwc-163"),IMG("la-rwc-165")],text:"Map · What the Map Shows: Page 153 · Page 155 · Page 157\nTopic · Detail · Detail · Detail"},
        {id:"maria",title:"Write About the Shared Read",byline:"Writing and Grammar · Reading and Writing Companion page 166",mode:"reference",images:[IMG("la-rwc-166")],text:"What do the photographs and the maps help readers understand? Read what Maria wrote below.\nStudent Model: "+MARIA+"\nGrammar: "+IRR+"\nCircle an irregular plural noun. Draw a box around a proper noun. Write what you notice about Maria’s writing."},
        {id:"phon",title:"Lesson 3 Phonics Practice Activity",byline:"Phonics · Class Diary 26/11",mode:"reference",images:[IMG("la-phonics-practice")],text:PHON+"\nWhen will the chick hatch?\nA chunk of lunch fell on Steph’s chin."},
        bonus("bonus-la-2611",[
          {label:"Video: Which Way on the Map?",url:"https://www.youtube.com/watch?v=ng-ujm2Ugxs"},
          {label:"Video: ph | Fun Phonics",url:"https://youtu.be/DXvp4Ybx0W4"},
          {label:"Game: TH/CH/SH/WH/PH (Baamboozle)",url:"https://www.baamboozle.com/game/577948"}
        ])
      ]}
  });
})();
