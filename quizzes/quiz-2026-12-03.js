// Quiz 03/12/2026 — Class Diary 03/12/2026 + nội dung các link và file gửi kèm.
// Language Arts: Unit 2 Week 5 · homework check Practice Book 154 (plural -es, depink) · Oral Vocabulary Review (che Answer Key) ·
//   Phonics ch, -tch, wh, ph (Let’s read) · Research and Inquiry: Make a School Map (RWC 174).
//   Link: video bquLJVI9veQ (Digraph Review Song: CK, SH, CH, TH — KHÔNG có wh/ph như diary ghi) → bonus 109; Baamboozle 577948 → bonus 102 (đã có).
// Science: Unit 2 Module 2 · Lesson 1 · Inquiry Activity: Animal Messages (Science Book 88–89) · Lesson 1 Review (90–91) ·
//   “Read and comprehend the attached file” = NKL/Tháng 11/Animal Communication.pdf (slide Lesson 1: Essential Question, Energy and Communication, Animals Communicate…).
//   Homework “Play the game to review” (user dặn check kĩ): Wordwall 61947543 “How Animals Communicate” (6 câu, ảnh) → bonus 110;
//   claude.ai/artifact/JzFcJTEUZhsVP41eBJzFQF “Animal Talk!” (16 câu, xáo thứ tự mỗi lượt; đã chơi 2 lượt) → bonus 111.
//   Dữ liệu 2 game xuất ra window.SCI_HW_GAMES_0312 → dùng ở bonus-links.js và bộ tổng hợp Science Lesson 1.
//   “Vocabulary Check: Animal Communication” nằm trên nền tảng số của trường (không mở được) — từ vựng đã có trong bộ tổng hợp.
// Math: Lesson 48 (one before, one after, between — hundred chart) · homework check Workbook lesson 46 page 47 + lesson 47 page 48 (depink).
// Ảnh: web/assets/2026-12-03/ (web/_reference/tao_anh_2026-12-02_03.py).
(()=>{
  const IMG=name=>`assets/2026-12-03/${name}.webp`;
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
  const vis=(field,visual)=>({...field,visual});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),math=card(M),sci=card(S);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="03/12")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ── Dữ liệu 2 game homework Science (nguyên văn) ──
  const WW_Q="How is this animal sending a message?",WW_CH=["sound","smell","touch and movement","see"];
  window.SCI_HW_GAMES_0312={
    wordwall:{url:"https://wordwall.net/resource/61947543/how-animals-communicate",question:WW_Q,choices:WW_CH,
      rows:[["skunk","smell","ww-1-skunk","🦨"],["cats","touch and movement","ww-2-cats","🐈"],["tiger","see","ww-3-tiger","🐅"],["rattlesnake","sound","ww-4-rattlesnake","🐍"],["bird","sound","ww-5-bird","🐦"],["polar bears","touch and movement","ww-6-polar-bears","🐻‍❄️"]].map(([animal,answer,img,icon])=>({animal,answer,img:IMG(img),icon}))},
    animalTalk:{url:"https://claude.ai/artifact/JzFcJTEUZhsVP41eBJzFQF",
      rows:[
        ["Word Power","Ding, ding! The bell makes a ___.","sound",["energy"],"🔔"],
        ["Word Power","A good breakfast gives me ___ to play.","energy",["sound"],"🥣"],
        ["Word Power","Friends talk and wave to ___.","communicate",["energy"],"👋"],
        ["Word Power","Boom! The drum makes a loud ___.","sound",["energy"],"🥁"],
        ["Word Power","I am so tired. I have no ___ left.","energy",["sound"],"😴"],
        ["Sound or Move?","A frog croaks. Is that a sound or a move?","Sound",["Move"],"🐸"],
        ["Sound or Move?","A bee does a little dance. Sound or move?","Move",["Sound"],"🐝"],
        ["Sound or Move?","An owl says hoo, hoo! Sound or move?","Sound",["Move"],"🦉"],
        ["Sound or Move?","A peacock opens its big feathers. Sound or move?","Move",["Sound"],"🦚"],
        ["Sound or Move?","A wolf howls at the moon. Sound or move?","Sound",["Move"],"🐺"],
        ["Sound or Move?","A happy dog wags its tail. Sound or move?","Move",["Sound"],"🐕"],
        ["Animal Talk","Can animals send messages to each other?","Yes",["No"],"🐾"],
        ["Animal Talk","A cat hisses and puffs up. What does it mean?","Stay away!",["Let us play!"],"🐈"],
        ["Animal Talk","A puppy scratches at the door. What does it want?","To go outside",["To read a book"],"🐶"],
        ["Animal Talk","A calf says moo to find its mom. How is it talking?","With a sound",["With a letter","With a phone"],"🐄"],
        ["Animal Talk","Who can communicate?","People and animals",["Only people"],"🐟"]
      ]}
  };
  // Ảnh từng câu (chụp màn hình câu hỏi trong game, chưa chọn đáp án) → phần tử thứ 6 của mỗi dòng (user 03/12: câu cần hình để đối chiếu).
  ["bell","breakfast","wave","drum","tired","frog","bee","owl","peacock","wolf","dog","paws","cat","puppy","calf","fish"]
    .forEach((name,i)=>window.SCI_HW_GAMES_0312.animalTalk.rows[i].push(IMG("at-"+name)));

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const OV=["locate","route","model","separate","height"];
  const DEF={locate:"to find something",route:"a way or path",model:"a copy or example",separate:"to keep apart",height:"how tall something is"};
  const TEAMS="Team 1: Cheese · Chess · Who · Whale · Thin · Stuff\nTeam 2: Chimp · Chin · What · When · Three · Bust\nTeam 3: Check · Bench · Lunch · Bring · Where · Lost";
  const ROOM=["Students","Tables and chairs","Teachers","Window","TV","Board"];
  const LA_Q=[
    la("Homework check · Practice Book 154","A. Circle the word that completes each sentence.",[
      choice("dish","Dad has a lot of ___.",["dishes","dish"],"dishes","🍽️"),
      choice("box","The truck is filled with many ___.",["boxes","boxs"],"boxes","🚚"),
      choice("dress","Mom has one ___.",["dress","dresses"],"dress","👗"),
      choice("bench","Chad and Chuck sit on ___.",["benches","benchs"],"benches","🪑"),
      choice("buzz","The bee ___ by the flowers.",["buzzes","buzzs"],"buzzes","🐝"),
      free("new","B. Use one of the words you circled above to write a new sentence.","✍️")
    ],"Dad has a lot of dishes. The truck is filled with many boxes. Mom has one dress. Chad and Chuck sit on benches. The bee buzzes by the flowers.",{readingId:"pb154"}),
    {...la("Oral Vocabulary Review","locate · route · model · separate · height",[
      ...OV.map(w=>select(`d-${w}`,DEF[w],OV,w,"📖")),
      select("height","You’re so tall. What is your ___?",OV,"height","🦒"),
      select("locate","Please can you help me ___ my eraser?",OV,"locate","🔍"),
      select("route","What ___ did you take to school today?",OV,"route","🎒"),
      select("model","My grandpa built a ___ car for me.",OV,"model","🚗"),
      select("separate","Please ___ the dogs and the cats.",OV,"separate","🐶")
    ],"locate: to find something · route: a way or path · model: a copy or example · separate: to keep apart · height: how tall something is. 1. height 2. locate 3. route 4. model 5. separate.",{readingId:"ov"}),wordBank:OV},
    la("Phonics · Consonant Digraphs ch, -tch, wh, ph","Let’s read! Team 1 · Team 2 · Team 3.",[
      select("cheese","cheese begins with ___",["ch","wh","ph"],"ch","🧀"),
      select("whale","whale begins with ___",["wh","ch","ph"],"wh","🐋"),
      select("chimp","chimp begins with ___",["ch","wh","th"],"ch","🐒"),
      select("what","what begins with ___",["wh","ch","th"],"wh","❓"),
      select("bench","bench ends with ___",["ch","wh","ph"],"ch","🪑"),
      select("lunch","lunch ends with ___",["ch","sh","th"],"ch","🍱"),
      select("where","where begins with ___",["wh","ch","ph"],"wh","📍"),
      multi("chWords","Which words have ch? Choose 4.",["Chess","Chin","Check","Lunch","When","Thin"],["Chess","Chin","Check","Lunch"],"🔤"),
      multi("whWords","Which words begin with wh? Choose 4.",["Who","What","When","Where","Three","Bring"],["Who","What","When","Where"],"🔤"),
      multi("none","Which words have no ch and no wh? Choose 4.",["Stuff","Bust","Bring","Lost","Cheese","Whale"],["Stuff","Bust","Bring","Lost"],"🚫")
    ],"Let’s read: "+TEAMS.replace(/\n/g," / ")+". ch: cheese, chess, chimp, chin, check, bench, lunch · wh: who, whale, what, when, where.",{readingId:"letsread"}),
    la("Research and Inquiry · Make a School Map","Reading and Writing Practice Book, page 174.",[
      choice("step1","Step 1: ___ a room in your school to create a map of.",["Pick","Eat","Paint"],"Pick","1️⃣"),
      choice("room","Which room did our class pick?",["Class 1A4","the swimming pool","the zoo"],"Class 1A4","🏫"),
      choice("step2","Step 2: ___ the things in the room to include in your map.",["List","Hide","Throw"],"List","2️⃣"),
      multi("things","Which things did we list for our map of Class 1A4? Choose 6.",[...ROOM,"A lion","A big ship"],ROOM,"📝"),
      free("myRoom","Which room in your school would you pick for a map?","🗺️"),
      draw("drawMap","Draw a map of your classroom.","🖍️")
    ],"Step 1: Pick a room in your school to create a map of → Class 1A4. Step 2: List the things in the room to include in your map → Students · Tables and chairs · Teachers · Window · TV · Board.",{readingId:"rwc174"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-03-language",
    uploadDate:"2026-12-03",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"03/12/2026 · Unit 2 Week 5 · Plural -es · Oral vocabulary review · ch, -tch, wh, ph · Make a School Map",scoreByField:true,
      groups:groupsOf([["Homework check","Practice Book 154",1],["Oral Vocabulary Review","locate · route · model · separate · height",1],["Phonics","ch, -tch, wh, ph · Let’s read",1],["Research and Inquiry","Make a School Map · RWC 174",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-0312","Remember — Language Arts",[
          "📅 Class Diary: 03/12/2026",
          "(03/12) Homework check: Practice Book, page 154. dishes · boxes · dress · benches · buzzes",
          "(03/12) Re-introduce the Essential Question: "+EQ,
          "(03/12) Oral Vocabulary Review: locate: to find something · route: a way or path · model: a copy or example · separate: to keep apart · height: how tall something is",
          "(03/12) Phonics: Consonant Digraphs: ch, -tch, wh, ph",
          "(03/12) Research and Inquiry: Make a School Map. Step 1: Pick a room in your school. Step 2: List the things in the room to include in your map.",
          "(03/12) Homework: Practice Book, pages 148 and 151."
        ],"Unit 2 Week 5"),
        {id:"pb154",title:"Practice Book 154",byline:"Homework check · Class Diary 03/12",mode:"reference",images:[IMG("la-pb154")],text:"A. Circle the word that completes each sentence.\n1. Dad has a lot of (dish, dishes). 2. The truck is filled with many (boxes, boxs). 3. Mom has one (dresses, dress). 4. Chad and Chuck sit on (benches, benchs). 5. The bee (buzzs, buzzes) by the flowers.\nB. Use one of the words you circled above to write a new sentence."},
        {id:"ov",title:"Oral Vocabulary Review",byline:"LOCATE – ROUTE – MODEL – SEPARATE – HEIGHT",mode:"reference",images:[IMG("la-oral-vocab-review")],text:"LOCATE: to find something · ROUTE: a way or path · MODEL: a copy or example · SEPARATE: to keep apart · HEIGHT: how tall something is\nA. Fill in the blank with the correct word.\n1. You’re so tall. What is your ___? 2. Please can you help me ___ my eraser? 3. What ___ did you take to school today? 4. My grandpa built a ___ car for me. 5. Please ___ the dogs and the cats."},
        {id:"letsread",title:"Let’s read",byline:"Phonics practice · Class Diary 03/12",mode:"reference",images:[IMG("la-lets-read")],text:TEAMS},
        {id:"rwc174",title:"Make a School Map",byline:"Research and Inquiry · Reading and Writing Practice Book page 174",mode:"reference",images:[IMG("la-rwc-174")],text:"Step 1: Pick a room in your school to create a map of.\nStep 2: List the things in the room to include in your map."},
        bonus("bonus-la-0312",[
          {label:"Video: Digraph Review Song (CK, SH, CH, TH)",url:"https://youtu.be/bquLJVI9veQ?si=sJFktQ7L40N-9myB"},
          {label:"Game: TH/CH/SH/WH/PH (Baamboozle)",url:"https://www.baamboozle.com/game/577948"}
        ])
      ]}
  });

  // ───────────────────────── SCIENCE · Unit 2 Module 2 · Lesson 1 ─────────────────────────
  const MSG="Baby birds chirp when they are hungry. Adult birds feed their offspring when they hear this message. Many kinds of animals communicate their needs.";
  const SUMM="Animals can communicate what they need, or for help and protection.";
  const TRUE2="Animals can use different parts of their bodies to communicate.";
  const AC_EQ="How do animals communicate?";
  const AC=["Communicate means to give information.","Energy is the ability to do work.","Sound is a form of energy that comes from objects that vibrate.","When an object vibrates, it moves back and forth.",
    "Animals use their body parts to communicate.","Animals also send messages using body movements.","Male peacocks use their feathers to attract a mate.","Chameleons change their skin color to show their mood.",
    "Male cicadas use a muscle on their bodies to make sounds.","Baby birds chirp when they are ready to eat."];
  const SCI_Q=[
    sci("Inquiry Activity · Animal Messages","Science Book, pages 88 and 89. Ask a question, investigate, record data, and communicate.",[
      choice("hungry","Baby birds chirp when they are ___.",["hungry","sleepy","cold"],"hungry","🐣"),
      choice("feed","Adult birds ___ their offspring when they hear this message.",["feed","hide","wash"],"feed","🐦"),
      choice("needs","Many kinds of animals communicate their ___.",["needs","names","colors"],"needs","💬"),
      fixed("first","What do we do FIRST?",["Ask a Question","Investigate","Communicate"],"Ask a Question","1️⃣"),
      fixed("next","What do we do NEXT? Research the answer, then record data in the table.",["Ask a Question","Investigate","Communicate"],"Investigate","🔎"),
      fixed("last","What do we do LAST? Explain how animal behaviors help animals survive.",["Ask a Question","Investigate","Communicate"],"Communicate","🗣️"),
      pic(choice("cham","Our question: How do chameleons communicate? They communicate through ___.",["colors","smells","songs"],"colors","🦎"),IMG("sci-photo-chameleon")),
      choice("mood","They change color to show their ___ or hide.",["mood","food","home"],"mood","🎨"),
      choice("protect","The chameleon changes color to hide so it can ___ itself.",["protect","feed","clean"],"protect","🛡️")
    ],MSG+" Ask a Question: How do chameleons communicate? What I Learned: They communicate through colors. They change color to show their mood or hide. Communicate: The chameleon changes color to hide so it can protect itself.",{readingId:"msg"}),
    sci("Lesson 1 Review","Student Book, pages 90 and 91. Explain the phenomenon.",[
      pic(choice("sealions","What are these sea lions doing?",["They are communicating by opening their mouths and making a loud sound.","They are eating fish.","They are sleeping."],"They are communicating by opening their mouths and making a loud sound.","🦭"),IMG("sci-photo-sea-lions")),
      choice("summ","Summarize It: How does communication help an animal survive?",[SUMM,"Animals communicate to grow bigger.","Animals communicate to change their homes."],SUMM,"📝"),
      choice("true","Think about animal communication. Which is true? Put a ✔.",[TRUE2,"Animals can only communicate using their mouths."],TRUE2,"✔️"),
      multi("ways","List two ways animals communicate. Choose 2.",["sounds","movements/actions","letters","phones"],["sounds","movements/actions"],"✌️"),
      draw("draw","Draw a picture of how an animal communicates to survive.","🖍️")
    ],"The sea lions are communicating by opening their mouths and making a loud sound. Summarize It: "+SUMM+" True: "+TRUE2+" Two ways animals communicate: sounds, movements/actions.",{readingId:"review"}),
    sci("Read and comprehend · Animal Communication","Module: Communication · Lesson 1: Animal Communication (the attached file).",[
      choice("eq","In Lesson 1 we learned how sea lions, peacocks, chameleons, cicadas and baby birds send messages with sounds, colors and movements. So the Essential Question of Lesson 1 is ___.",[AC_EQ,"How do animals grow?","Where do animals live?"],AC_EQ,"❓"),
      choice("means","Communicate means to give ___.",["information","food","energy"],"information","💬"),
      pic(choice("body","Animals use their ___ to communicate.",["body parts","toys","phones"],"body parts","🐘"),IMG("sci-photo-elephant")),
      choice("move","Animals also send messages using body ___.",["movements","colors of the sky","books"],"movements","💃"),
      pic(choice("peacock","Male peacocks use their ___ to attract a mate.",["feathers","teeth","tails of fur"],"feathers","🦚"),IMG("sci-photo-peacock")),
      pic(choice("chameleon","Chameleons change their skin ___ to show their mood.",["color","size","sound"],"color","🦎"),IMG("sci-photo-chameleon")),
      pic(choice("cicada","Male cicadas use a ___ on their bodies to make sounds.",["muscle","wing","leaf"],"muscle","🦗"),IMG("sci-photo-cicada")),
      pic(choice("babybirds","Baby birds chirp when they are ready to ___.",["eat","sleep","fly away"],"eat","🐣"),IMG("sci-photo-baby-birds")),
      choice("vibrate","Sound is a form of energy that comes from objects that ___.",["vibrate","sleep","shine"],"vibrate","〰️"),
      choice("survive","Three-Dimensional Thinking: Explain how animal behaviors help animals survive. Example from our class:",["The chameleon changes color to hide so it can protect itself.","The chameleon changes color because it is sleepy.","The chameleon changes color to make a loud sound."],"The chameleon changes color to hide so it can protect itself.","🧠")
    ],"Essential Question: "+AC_EQ+" "+AC.join(" "),{readingId:"ac"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-03-science",
    uploadDate:"2026-12-03",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"03/12/2026 · Unit 2 Module 2 · Lesson 1 · Animal Messages · Lesson 1 Review · Animal Communication",scoreByField:true,
      groups:groupsOf([["Inquiry Activity","Animal Messages · Science Book 88–89",1],["Lesson 1 Review","Student Book 90–91",1],["Animal Communication","Read and comprehend the attached file",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-0312","Remember — Science",[
          "📅 Class Diary: 03/12/2026",
          "(03/12) Essential Question: "+AC_EQ,
          "(03/12) Inquiry Activity: Animal Messages (Science Book, pages 88 and 89). "+MSG,
          "(03/12) How do chameleons communicate? They communicate through colors. They change color to show their mood or hide.",
          "(03/12) Lesson 1 Review: How does communication help an animal survive? "+SUMM,
          "(03/12) "+TRUE2+" Two ways animals communicate: sounds · movements/actions",
          "(03/12) Communicate means to give information. Animals use their body parts to communicate. Animals also send messages using body movements.",
          "(03/12) Male peacocks use their feathers to attract a mate. Chameleons change their skin color to show their mood.",
          "(03/12) Male cicadas use a muscle on their bodies to make sounds. Baby birds chirp when they are ready to eat.",
          "(03/12) Homework: Play the game to review (How Animals Communicate · Animal Talk!). Vocabulary Check: Animal Communication. Read and comprehend the attached file."
        ],"Unit 2 Module 2 · Lesson 1"),
        {id:"msg",title:"Animal Messages",byline:"Inquiry Activity · Science Book pages 88–89",mode:"reference",images:[IMG("sci-animal-messages-88"),IMG("sci-animal-messages-89")],text:MSG+"\nAsk a Question: What question do you have about animal communication?\nInvestigate: 1. Research the answer to your question. Use books and online resources to answer your question. 2. Record Data: Write about what you learned in the table.\nCommunicate: Explain how animal behaviors help animals survive."},
        {id:"review",title:"Lesson 1 Review",byline:"Student Book pages 90–91",mode:"reference",images:[IMG("sci-summarize-it"),IMG("sci-lesson-review-91")],text:"Explain the phenomenon: What are these sea lions doing?\nSummarize It: How does communication help an animal survive?\n1. Think about animal communication. Which of the following is true? Put a ✔ if the statement is true. · Animals can only communicate using their mouths. · Animals can use different parts of their bodies to communicate.\n2. List two ways animals communicate.\n3. Draw a picture of how an animal communicates to survive."},
        {id:"ac",title:"Animal Communication",byline:"Module: Communication · Lesson 1 slides (attached file)",mode:"reference",images:[2,3,4,5,6,7,8].map(n=>IMG(`sci-ac-${n}`)),text:"What are these sea lions doing?\nEssential Question: "+AC_EQ+"\n\nEnergy and Communication: "+AC.slice(0,4).join(" ")+"\n\nAnimals Communicate: "+AC.slice(4).join(" ")+"\n\nPerform the Inquiry Activity: Animal Messages. Three-Dimensional Thinking: Explain how animal behaviors help animals survive.\nComplete the Lesson Review."},
        bonus("bonus-sci-0312",[
          {label:"Play the game: How Animals Communicate (Wordwall)",url:"https://wordwall.net/resource/61947543/how-animals-communicate"},
          {label:"Play the game: Animal Talk!",url:"https://claude.ai/artifact/JzFcJTEUZhsVP41eBJzFQF"}
        ])
      ]}
  });

  // ───────────────────────── MATH · Lesson 48 ─────────────────────────
  const tens=(n,left=0,color="green")=>({kind:"counters",cols:10,rows:[...Array.from({length:n},()=>[color,10]),...(left?[[color,left]]:[])]});
  const chart=(from,ask)=>({kind:"row",items:Array.from({length:10},(_,i)=>from+i===ask?"?":`text:${from+i}`)});
  const WB46="Source: Workbook lesson 46, page 47 · Tens and Ones (homework check, Class Diary 03/12/2026)",WB47="Source: Workbook lesson 47, page 48 · Expanded Form (homework check, Class Diary 03/12/2026)";
  const L48="Source: Lesson 48 slides · hundred chart 51–70 (Class Diary 03/12/2026) · new question types";
  const MATH_Q=[
    math("Homework check · Workbook lesson 46 · Tens and Ones",`${WB46}. Count the tens and ones. Then write the numbers.`,[
      vis(fill("n93","Count the tens and ones. What is the number?","93"),tens(9,3,"gray")),
      vis(fill("t93","93 = ___ tens 3 ones","9"),{kind:"table",head:["Tens","Ones"],rows:[["?","3"]]}),
      vis(fill("n65","Count the tens and ones. What is the number?","65"),tens(6,5,"gray")),
      vis(fill("o65","65 = 6 tens ___ ones","5"),{kind:"table",head:["Tens","Ones"],rows:[["6","?"]]}),
      vis(choice("est","Estimation: About how many cubes are shown in the picture?",["70","50","30","10"],"70"),tens(7,2,"gray"))
    ],"9 tens 3 ones = 93 · 6 tens 5 ones = 65 · 7 tens and 2 ones is about 70.",{readingId:"wb46"}),
    math("Homework check · Workbook lesson 47 · Expanded Form",`${WB47}. Draw the tens and ones. Then write the numbers.`,[
      vis(fill("e36","3 tens + 6 ones = ___","36"),tens(3,6,"gray")),
      fill("e30","30 + 6 = ___","36","➕"),
      choice("reason","Reasoning: The number in the tens place is even, and it is greater than 6. The digit in the ones place is odd, and it is between 3 and 7. Which number matches the clues?",["95","94","85","82"],"85","🕵️")
    ],"3 tens + 6 ones = 36 · 30 + 6 = 36. Tens digit even and greater than 6 → 8. Ones digit odd and between 3 and 7 → 5. The number is 85.",{readingId:"wb47"}),
    math("Lesson 48 · One before, one after, between",`${L48}. You can use a hundred chart to find the number that is one before or one after.`,[
      vis(fill("b53","One before 53 is ___.","52"),chart(51,52)),
      vis(fill("a53","One after 53 is ___.","54"),chart(51,54)),
      vis(fill("btw","The number between 52 and 54 is ___.","53"),chart(51,53)),
      vis(fill("b60","One before 60 is ___.","59"),chart(51,59)),
      vis(fill("a60","One after 60 is ___.","61"),chart(61,61)),
      choice("btw60","60 is between ___.",["59 and 61","58 and 60","60 and 62"],"59 and 61","↔️"),
      vis(fill("a66","Use the chart. One after 66 is ___.","67"),chart(61,67)),
      vis(fill("b58","Use the chart. One before 58 is ___.","57"),chart(51,57))
    ],"One before 53 is 52. One after 53 is 54. The number between 52 and 54 is 53. One before 60 is 59. One after 60 is 61. 60 is between 59 and 61. One after 66 is 67. One before 58 is 57.",{readingId:"l48"})
  ];
  registerQuiz({
    id:"math-lesson-48-before-after-between",
    uploadDate:"2026-12-03",
    subjectKey:"math",
    title:"Math – Lesson 48: One Before, One After, Between",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"03/12/2026 · Lesson 48 · Hundred chart: one before, one after, between · Homework check lessons 46–47",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook lesson 46 · page 47",1],["Homework check","Workbook lesson 47 · page 48",1],["One before, one after, between","Lesson 48 · hundred chart",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-0312","Remember — Math",[
          "📅 Class Diary: 03/12/2026",
          "(03/12 · L46) Homework check (Workbook, page 47): 9 tens 3 ones = 93 · 6 tens 5 ones = 65 · Estimation: about 70",
          "(03/12 · L47) Homework check (Workbook, page 48): 3 tens + 6 ones = 36 · 30 + 6 = 36 · Reasoning: 85",
          "(03/12 · L48) You can use a hundred chart to find the number that is one before 53: 52. One after 53 is 54.",
          "(03/12 · L48) The number between 52 and 54 is 53. One before 60 is 59. One after 60 is 61. 60 is between 59 and 61.",
          "(03/12) Homework: Workbook, lesson 48, page 49."
        ],"Lessons 46–48"),
        {id:"wb46",title:"Tens and Ones",byline:"Workbook lesson 46 · page 47 · Homework check",mode:"reference",images:[IMG("math-wb-l46")],text:"Count the tens and ones. Then write the numbers.\nEstimation 4. About how many cubes are shown in the picture? 70 · 50 · 30 · 10"},
        {id:"wb47",title:"Expanded Form",byline:"Workbook lesson 47 · page 48 · Homework check",mode:"reference",images:[IMG("math-wb-l47")],text:"Draw the tens and ones. Then write the numbers. ___ tens + ___ ones = ___ · ___ + ___ = ___\nReasoning 4. The number in the tens place is even, and it is greater than 6. The digit in the ones place is odd, and it is between 3 and 7. Which number matches the clues? 95 · 94 · 85 · 82"},
        {id:"l48",title:"Lesson 48 · Hundred chart",byline:"Lesson slides · Class Diary 03/12",mode:"reference",images:[IMG("math-l48-1"),IMG("math-l48-2")],text:"You can use a hundred chart to find the number that is one before 53. ___, 53 → One before 53 is 52.\nFind the number that is one after 53. 53, ___ → One after 53 is 54.\nFind the number between 52 and 54. 52, ___, 54 → The number between 52 and 54 is 53.\nOne before 60 is 59. One after 60 is 61. 60 is between 59 and 61."}
      ]}
  });
})();
