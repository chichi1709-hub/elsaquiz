// Quiz 18/11/2026 — Class Diary 18/11/2026 + nội dung các link trong diary.
// Language Arts: Unit 2 Week 5 (EQ: How can you find your way around?) · Build Knowledge (RWC 146–147, map) · Oral Vocabulary locate, route ·
//   Phonics: Consonant Digraphs ch, -tch, wh, ph (Let’s read + câu đọc) · Phonemic Awareness: Phoneme Addition.
//   Link: video mtsx8V3mE8o, FrdxnYuLwTI · Baamboozle 5059149 → bonus 93–95 trong bonus-links.js.
// Wellbeing: Unit 1.5 Lesson 2 Our community (What is a community? · My communities · On the way to school · Wellbeing Book page 36).
// Math: Lesson 42 Ordinals Through Twentieth (homework check Workbook 10-2 depink + slide “Numbers can tell position”; dạng linh động: hàng người vẽ bằng code, tapframe).
// Ảnh: web/assets/2026-11-18/ (web/_reference/tao_anh_2026-11-17_27.py).
(()=>{
  const IMG=name=>`assets/2026-11-18/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp",W="assets/mascot/academy/success.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const draw=(id,label,icon)=>({id,label,type:"draw",icon});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),math=card(M),wb=card(W);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="18/11")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const DG=["ch","tch","wh","ph"],VOC=["locate","route"];
  const WAYS=["phones","compass","street signs","ask for help","buildings and landmarks"];
  const RULE="The letters ch and tch stand for the sound you hear at the beginning of chip and the end of ditch. The letters wh stand for the sound at the beginning of when. The letters ph stand for the sound at the end of graph.";
  const LA_Q=[
    la("Build Knowledge · Essential Question","Look at the picture on page 146 (Reading and Writing Companion Book). Then answer.",[
      choice("eq","This week we look at a family with a map. We talk about phones, a compass, street signs, asking for help, buildings and landmarks. So the Essential Question of Week 5 is ___.",[EQ,"How do people help out in the community?","Where do animals live together?"],EQ,"❓"),
      choice("map","This is a ___. It shows where places are.",["map","book","phone"],"map","🗺️"),
      choice("who","Who is using the map?",["The family is using the map.","The teacher is using the map.","Nobody is using the map."],"The family is using the map.","👨‍👩‍👦"),
      choice("doing","What is the family doing?",["looking at the map","eating lunch","playing a game"],"looking at the map","👀"),
      choice("help","How could this map help the family?",["The map could help them find a place they want to go.","The map could help them cook dinner.","The map could help them go to sleep."],"The map could help them find a place they want to go.","📍")
    ],"Essential Question: "+EQ+" This is a map. A map shows where places are. The family is using the map. They are looking at the map. The map could help them find a place they want to go.",{readingId:"knowledge"}),
    la("Build Vocabulary · How We Find Our Way Around","Reading and Writing Companion Book, page 147. Talk with your partner about ways we can find our way around.",[
      multi("ways","Which words are on the word web “How We Find Our Way Around”? Choose 5.",[...WAYS,"a pillow","a toothbrush"],WAYS,"🧭"),
      choice("compass","Which one is on the word web?",["compass","crayon","cookie"],"compass","🧭"),
      free("write","Write a word about how we can find our way around.","✏️")
    ],"How We Find Our Way Around: phones · compass · street signs · ask for help · buildings and landmarks.",{readingId:"vocab147"}),
    {...la("Oral Vocabulary · locate, route","Define · Example · Ask.",[
      select("locate","To ___ means “to find.”",VOC,"locate","🔍"),
      select("route","A ___ is the road or way to take to get somewhere.",VOC,"route","🛣️"),
      select("ex-locate","Tim looked all over the house to ___ his missing shoe.",VOC,"locate","👟"),
      select("ex-route","We take the same ___ to school every day.",VOC,"route","🏫"),
      free("ask","What do you see on your route to school?","🚸")
    ],"Define: To locate means “to find.” Example: Tim looked all over the house to locate his missing shoe. Define: A route is the road or way to take to get somewhere. Example: We take the same route to school every day.",{readingId:"oral"}),wordBank:VOC},
    la("Phonics · Consonant Digraphs: ch, -tch, wh, ph","Two or three letters stand for one sound.",[
      choice("chip","The letters ch and tch stand for the sound you hear at the beginning of ___ and the end of ditch.",["chip","ship","whip"],"chip","🍟"),
      choice("when","The letters wh stand for the sound at the beginning of ___.",["when","ten","hen"],"when","⏰"),
      choice("graph","The letters ph stand for the sound at the end of ___.",["graph","grass","grab"],"graph","📊"),
      select("cheese","Cheese: which letters do you see?",DG,"ch","🧀"),
      select("whale","Whale: which letters do you see?",DG,"wh","🐋"),
      select("bench","Bench: which letters do you see at the end?",DG,"ch","🪑"),
      select("catch","Catch: which letters do you see at the end?",DG,"tch","🧤"),
      select("steph","Steph: which letters do you see at the end?",DG,"ph","👧")
    ],RULE+" cheese, bench (ch) · catch (tch) · whale (wh) · Steph (ph).",{readingId:"phonics"}),
    la("Phonics · Let’s read","Read the words of Team 1, Team 2 and Team 3.",[
      multi("noch","Which words do NOT have ch, wh or tch? Choose 5.",["Thin","Stuff","Three","Bust","Lost","Cheese","Whale","Chimp","Lunch"],["Thin","Stuff","Three","Bust","Lost"],"🔎"),
      multi("wh","Which words have wh? Choose 4.",["Who","Whale","What","When","Chin","Check"],["Who","Whale","What","When"],"🐳"),
      choice("pitch","Read: “Chad will pitch.” Who will pitch?",["Chad","Steph","Mitch"],"Chad","⚾"),
      choice("stephc","Read: “Steph will catch.” Who will catch?",["Steph","Chad","Mitch"],"Steph","🧤"),
      choice("mitch","Read: “What lunch will Mitch choose?” Which word has tch?",["Mitch","lunch","What"],"Mitch","🍱")
    ],"Team 1: Cheese, Chess, Who, Whale, Thin, Stuff · Team 2: Chimp, Chin, What, When, Three, Bust · Team 3: Check, Bench, Lunch, Bring, Where, Lost. Chad will pitch. Steph will catch. What lunch will Mitch choose?",{readingId:"phonics"}),
    la("Phonemic Awareness · Phoneme Addition","Say a word: at. Repeat the word and add the sound /ch/ to the beginning to make a new word: /ch/ /at/, chat.",[
      choice("chat","at, add /ch/ → ___",["chat","cat","hat"],"chat","💬"),
      choice("chill","ill, add /ch/ → ___",["chill","hill","will"],"chill","🥶"),
      choice("wheat","eat, add /hw/ → ___",["wheat","heat","seat"],"wheat","🌾"),
      choice("chin","in, add /ch/ → ___",["chin","pin","win"],"chin","🙂"),
      choice("chant","ant, add /ch/ → ___",["chant","pant","can't"],"chant","🎶"),
      choice("wham","am, add /hw/ → ___",["wham","ham","jam"],"wham","💥")
    ],"at → chat · ill → chill · eat → wheat · in → chin · ant → chant · am → wham.")
  ];
  registerQuiz({
    id:"class-diary-2026-11-18-language",
    uploadDate:"2026-11-18",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"18/11/2026 · Unit 2 Week 5 · How can you find your way around? · locate, route · ch, -tch, wh, ph · Phoneme addition",scoreByField:true,
      groups:groupsOf([["Build Knowledge","Essential Question · map",1],["Build Vocabulary","How We Find Our Way Around · RWC 147",1],["Oral Vocabulary","locate · route",1],["Phonics","Consonant digraphs ch, -tch, wh, ph",2],["Phonemic Awareness","Phoneme addition",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-1811","Remember — Language Arts",[
          "📅 Class Diary: 18/11/2026",
          "(18/11) Unit 2 Week 5 · Essential Question: "+EQ,
          "(18/11) This is a map. A map shows where places are. The family is using the map. The map could help them find a place they want to go.",
          "(18/11) How We Find Our Way Around: phones · compass · street signs · ask for help · buildings and landmarks",
          "(18/11) Locate: To locate means “to find.” Example: Tim looked all over the house to locate his missing shoe.",
          "(18/11) Route: A route is the road or way to take to get somewhere. Example: We take the same route to school every day.",
          "(18/11) Consonant Digraphs: ch, -tch, wh, ph",
          "(18/11) "+RULE,
          "(18/11) Phoneme Addition: at, /ch/ → chat · ill → chill · eat, /hw/ → wheat · in → chin · ant → chant · am, /hw/ → wham",
          "(18/11) Homework: Review the new lesson you learned today."
        ],"Unit 2 Week 5"),
        {id:"knowledge",title:"Build Knowledge",byline:"Reading and Writing Companion page 146 · Unit 2 Week 5",mode:"reference",images:[IMG("la-build-knowledge")],
          text:"Essential Question: "+EQ+"\nWhat clues in the photo tell you where the people are?\nThis is a map. What is this? It is a map. A map shows where places are. Who is using the map? The family is using the map.\nWhat is the family doing? (looking at the map)\nHow could this map help the family? The map could help them find a place they want to go."},
        {id:"vocab147",title:"Build Vocabulary · How We Find Our Way Around",byline:"Reading and Writing Companion page 147",mode:"reference",images:[IMG("la-build-vocab-147")],text:"Talk with your partner about ways we can find our way around.\nWrite words about how we can find our way around.\nphones · compass · street signs · ask for help · buildings and landmarks"},
        {id:"oral",title:"Oral Vocabulary Routine",byline:"locate · route",mode:"reference",images:[IMG("la-oral-vocab")],text:"Define: To locate means “to find.”\nExample: Tim looked all over the house to locate his missing shoe.\nAsk: How can you locate information in a book?\nDefine: A route is the road or way to take to get somewhere.\nExample: We take the same route to school every day.\nAsk: What do you see on your route to school?"},
        {id:"phonics",title:"Consonant Digraphs: ch, -tch, wh, ph",byline:"Phonics · Class Diary 18/11",mode:"reference",images:[IMG("la-lets-read"),IMG("la-read-sentences")],text:RULE+"\nLet’s read — Team 1: Cheese, Chess, Who, Whale, Thin, Stuff · Team 2: Chimp, Chin, What, When, Three, Bust · Team 3: Check, Bench, Lunch, Bring, Where, Lost\nChad will pitch. Steph will catch. What lunch will Mitch choose?"},
        bonus("bonus-la-1811",[
          {label:"Warm-up video: Maps and Directions",url:"https://youtu.be/mtsx8V3mE8o"},
          {label:"Video: Consonant Pairs Ch, Sh, Wh, Th",url:"https://youtu.be/FrdxnYuLwTI"},
          {label:"Game: ch wh phonics (Baamboozle)",url:"https://www.baamboozle.com/game/5059149"}
        ])
      ]}
  });

  // ───────────────────────── WELLBEING · Unit 1.5 · Lesson 2 Our community ─────────────────────────
  const COMM=["My family","My class","My school","My city"],WAY=["shops","park","hospital","motorbikes","cafe","houses"];
  const WB_Q=[
    wb("Today’s Big Question · What is a community?","A big word: community.",[
      choice("group","A community is a group of ___.",["people","toys","books"],"people","👥"),
      choice("together","They live, learn or play ___.",["together","alone","at night"],"together","🤝"),
      choice("help","They ___ each other.",["help","hide from","forget"],"help","💞"),
      multi("criteria","Success criteria — by the end of today… Choose 3.",["I can say what a community is.","I can name my communities.","I can draw places in my community.","I can fly like a bird."],["I can say what a community is.","I can name my communities.","I can draw places in my community."],"✅")
    ],"What is a community? A community is a group of people. They live, learn or play together. They help each other.",{readingId:"wbSlides"}),
    wb("I belong to… My communities","Name your communities.",[
      multi("mine","I belong to… my communities. Choose 4.",[...COMM,"My toy box","My bed"],COMM,"🏘️"),
      choice("school","Bonus: What is the name of our school?",["Alaska Academy","Pond School","Camp Playland"],"Alaska Academy","⭐")
    ],"My communities: my family, my class, my school, my city. Our school is Alaska Academy."),
    wb("What do you see? On the way to school","Look at the pictures.",[
      multi("way","What do we see on the way to school? Choose 6.",[...WAY,"a volcano","a spaceship"],WAY,"🚸"),
      free("you","What do YOU see on the way to school? Write one place.","🏪")
    ],"On the way to school: shops · park · hospital · motorbikes · cafe · houses.",{readingId:"wbWay"}),
    wb("Wellbeing Book · page 36","Activity 5.2b What is community? What do you think about when you hear the word ‘community’? What does it mean?",[
      free("think","What do you think about when you hear the word ‘community’? Write one word.","💭"),
      free("super","Super bonus: Write: My community has a ___.","✏️"),
      draw("draw","Draw a place in your community.","🖍️")
    ],"Our class ideas: My family · Police station · school · My city. Super bonus: Write: My community has a ___.",{readingId:"wbPage36"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-18-wellbeing",
    uploadDate:"2026-11-18",
    subjectKey:"wellbeing",
    title:"Wellbeing",
    subject:{name:"Wellbeing",icon:"💞",accent:"#e45d9c",soft:"#fff0f6",subtitle:"18/11/2026 · Unit 1.5 · Lesson 2 Our community · What is a community?",scoreByField:true,
      groups:groupsOf([["What is a community?","Today’s Big Question",1],["My communities","family · class · school · city",1],["On the way to school","What do you see?",1],["Wellbeing Book","page 36 · Activity 5.2b",1]]),
      questions:WB_Q,
      readings:[
        notes("notes-wb-1811","Remember — Wellbeing",[
          "📅 Class Diary: 18/11/2026",
          "(18/11) Unit 1.5 · Lesson 2: Our community",
          "(18/11) Community: A community is a group of people. They live, learn or play together. They help each other.",
          "(18/11) I belong to… My communities: My family · My class · My school · My city",
          "(18/11) On the way to school: shops · park · hospital · motorbikes · cafe · houses",
          "(18/11) Wellbeing Book, page 36 · Activity 5.2b What is community? Super bonus: Write: My community has a ___.",
          "(18/11) Homework: Review."
        ],"Unit 1.5"),
        {id:"wbSlides",title:"What is a community?",byline:"Wellbeing · Unit 1.5 Lesson 2",mode:"reference",images:[IMG("wb-community-1"),IMG("wb-community-2")],text:"Today’s Big Question: What is a community?\nBy the end of today… I can say what a community is. I can name my communities. I can draw places in my community.\nA community is a group of people. They live, learn or play together. They help each other.\nI belong to… My communities: My family · My class · My school · My city\nBonus: What is the name of our school?"},
        {id:"wbWay",title:"On the way to school",byline:"What do you see?",mode:"reference",images:[IMG("wb-on-the-way")],text:"shops · park · hospital · motorbikes · cafe · houses"},
        {id:"wbPage36",title:"Wellbeing Book page 36",byline:"Activity 5.2b What is community?",mode:"reference",images:[IMG("wb-book-36")],text:"What do you think about when you hear the word ‘community’? What does it mean?\nSuper bonus: Write: My community has a ___."}
      ]}
  });

  // ───────────────────────── MATH · Lesson 42: Ordinals Through Twentieth ─────────────────────────
  // Dạng linh động (feedback-math-flexible-quiz): hàng người xếp hàng vẽ bằng code (giống slide “Who is 17th in line?”), tapframe từ vị trí 1st.
  const vis=(field,visual)=>({...field,visual});
  const KID="emoji:🧒",line=(n,at,mark)=>({kind:"row",items:Array.from({length:n},(_,i)=>i===at-1?`emoji:${mark}`:KID)});
  const ORD=["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th","13th","14th","15th","16th","17th","18th","19th","20th"];
  const SRC="Source: Lesson 42 slides (Class Diary 18/11/2026)",WB="Source: Workbook 10-2 Using Numbers 11 to 20 (homework check, Class Diary 18/11/2026)";
  const MATH_Q=[
    math("Homework check · Using Numbers 11 to 20",`${WB}. Write the numbers.`,[
      fill("m12","twelve = 12. 1 more than 12 is ___.","13","➕"),
      fill("f12","twelve = 12. 1 fewer than 12 is ___.","11","➖"),
      fill("m17","seventeen = 17. 2 more than 17 is ___.","19","➕"),
      fill("f17","seventeen = 17. 2 fewer than 17 is ___.","15","➖"),
      fill("m19","nineteen = 19. 1 more than 19 is ___.","20","➕"),
      fill("f13","thirteen = 13. 2 fewer than 13 is ___.","11","➖"),
      choice("jeff","Number Sense: Jeff has 16 checkers. His friend gives him 2 more checkers. Which number tells how many checkers he has now?",["14","15","17","18"],"18","🔴"),
      choice("birds","Reasonableness: There are 12 birds in the tree. 1 bird flies away. Which tells how many birds are left in the tree?",["less than 10","between 10 and 12","between 12 and 15","more than 12"],"between 10 and 12","🐦")
    ],"1 more than 12 is 13 · 1 fewer than 12 is 11 · 2 more than 17 is 19 · 2 fewer than 17 is 15 · 1 more than 19 is 20 · 2 fewer than 13 is 11. Jeff: 16 + 2 = 18. Birds: 12 − 1 = 11, between 10 and 12.",{readingId:"wb102"}),
    math("Lesson 42 · Numbers can tell position",`${SRC}. Who is 17th in line? “I am 17th in line!”`,[
      choice("pos","Numbers can tell ___.",["position","color","size"],"position","📍"),
      select("w1","1st is read ___.",["first","one","once"],"first","🥇"),
      select("w2","2nd is read ___.",["second","two","twice"],"second","🥈"),
      select("w3","3rd is read ___.",["third","three","thirty"],"third","🥉"),
      select("w17","17th is read ___.",["seventeenth","seventeen","seventy"],"seventeenth","🧍"),
      select("w20","20th is read ___.",["twentieth","twenty","twelve"],"twentieth","🏁"),
      choice("after16","Count in line: 15th, 16th, ___, 18th.",["17th","19th","7th"],"17th","🔢"),
      choice("after19","Which comes right after 19th?",["20th","18th","21st"],"20th","➡️")
    ],"Numbers can tell position: 1st (first), 2nd (second), 3rd (third), 4th … 17th (seventeenth) … 20th (twentieth). 15th, 16th, 17th, 18th, 19th, 20th."),
    math("Lesson 42 · Who is in line?",`${SRC} · new question types. Count from the LEFT. The first child is 1st.`,[
      vis(choice("cap6","The child with the cap 🧢 is ___ in line.",["6th","5th","7th"],"6th"),line(10,6,"🧢")),
      vis(choice("crown9","The child with the crown 👑 is ___ in line.",["9th","8th","10th"],"9th"),line(10,9,"👑")),
      vis(choice("star13","The star ⭐ is ___ in line.",["13th","12th","14th"],"13th"),line(15,13,"⭐")),
      vis(choice("girl17","The girl 👧 is ___ in line.",["17th","16th","18th"],"17th"),line(20,17,"👧")),
      {id:"tap11",label:"Tap the boxes from the 1st to the 11th.",type:"tapframe",cols:10,cells:20,answer:11,color:"blue"},
      {id:"tap20",label:"Tap the boxes from the 1st to the 20th.",type:"tapframe",cols:10,cells:20,answer:20,color:"red"}
    ],"Count from the left: 1st, 2nd, 3rd … The cap is 6th, the crown is 9th, the star is 13th, the girl is 17th.")
  ];
  registerQuiz({
    id:"math-lesson-42-ordinals",
    uploadDate:"2026-11-18",
    subjectKey:"math",
    title:"Math – Lesson 42 (ordinals through twentieth)",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"18/11/2026 · Lesson 42: Ordinals Through Twentieth · 1st to 20th",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook 10-2 · Using Numbers 11 to 20",1],["Numbers can tell position","1st, 2nd, 3rd … 20th",1],["Who is in line?","Count from the left",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-1811","Remember — Math Lesson 42",[
          "📅 Class Diary: 18/11/2026",
          "(18/11 · L42) Ordinals Through Twentieth",
          "(18/11 · L42) Homework check (Workbook 10-2): twelve 12, 1 more 13, 1 fewer 11 · seventeen 17, 2 more 19, 2 fewer 15 · nineteen 19, 1 more 20, 1 fewer 18.",
          "(18/11 · L42) Numbers can tell position: 1st, 2nd, 3rd, 4th, 5th … 17th … 20th.",
          "(18/11 · L42) Who is 17th in line? I am 17th in line!",
          "(18/11) Homework: Workbook, lesson 42, page 43."
        ],"Lesson 42"),
        {id:"wb102",title:"Using Numbers 11 to 20",byline:"Workbook 10-2 · Homework check",mode:"reference",images:[IMG("math-wb-10-2")],text:"Write the numbers. 1 more · 1 fewer · 2 more · 2 fewer"},
        {id:"l42",title:"Ordinals Through Twentieth",byline:"Math · Lesson 42 slides",mode:"reference",images:[IMG("math-l42-ordinals-1"),IMG("math-l42-ordinals-2")],text:"Numbers can tell position. Who is 17th in line? I am 17th in line!\n1st 2nd 3rd 4th 5th 6th 7th 8th 9th 10th 11th 12th 13th 14th 15th 16th 17th 18th 19th 20th"}
      ]}
  });
})();
