// Quiz 27/11/2026 — Class Diary 27/11/2026 + nội dung các link trong diary.
// Close Reading: Math Review — Workbook lesson 42 (10-7 Ordinals Through Twentieth, page 43) + lesson 43 (10-6 Counting by 10s to 100, page 44) (depink; dạng linh động: kệ sách vẽ bằng code, counters).
// Science: Unit 2 Module 2 · Lesson 1 · Inquiry Activity: Animal Sounds · Read Aloud “Light and Sound Are Energy” (Everyday Energy) · Read the text (sound, vibrate) ·
//   Play the game: Wordwall 60964182 “Sources Of Sound” → bonus 104.
// Wellbeing: Unit 1.5 Lesson 3 · What makes a super classmate? (Key words · A super classmate… · Activity 5.3B Wellbeing Book page 38).
// Language Arts: Unit 2 Week 5 · homework check Practice Book 152 + 153 (depink) · Plural Nouns with -es (poster nửa trên) · Phoneme Addition (Practice Book 146) ·
//   Spelling (Practice Book 149) · Anchor Text “Fun with Maps” (diary ghi “Fun Map”; Literature Anthology 86–93) · Topic and Relevant Details · RWC 168.
//   Link: Baamboozle 852100, video XW6Kc5kD6rY → bonus 103, 105.
// Ảnh: web/assets/2026-11-27/ (web/_reference/tao_anh_2026-11-17_27.py).
(()=>{
  const IMG=name=>`assets/2026-11-27/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp",S="assets/mascot/academy/science.webp",W="assets/mascot/academy/success.webp";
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
  const la=card(L),math=card(M),sci=card(S),wb=card(W);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="27/11")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const ES="We add -es to some nouns that end in -s, -x, -z, -ch, or -sh.";
  const SPELL=["whip","whale","catch","match","chin","graph","many","around"];
  const FUN1="A map is a drawing of a place. A map shows us where we are. It shows us how to get around, too.";
  const FUN2="A map can be of a small place. This is a map of Phil’s room. How many windows do you see? What is next to Phil’s bed? What is by the door?";
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const LA_Q=[
    la("Homework check · Practice Book 152 and 153","Trace and write C and c: “Chad can chat.” Add -es to make the word mean “more than one.”",[
      choice("chad","Copy the sentence: Chad can ___.",["chat","cat","hat"],"chat","✍️"),
      fill("dress","dress → ___","dresses","👗"),
      fill("brush","brush → ___","brushes","🪥"),
      fill("peach","peach → ___","peaches","🍑"),
      fill("box","box → ___","boxes","📦"),
      choice("glass","Circle the word that means “more than one.”",["glasses","glass"],"glasses","🥛"),
      choice("fox","Circle the word that means “more than one.”",["foxes","fox"],"foxes","🦊")
    ],"Chad can chat. dress → dresses · brush → brushes · peach → peaches · box → boxes. More than one: glasses, foxes.",{readingId:"pb153"}),
    la("Structural Analysis · Plural Nouns with -es",ES,[
      multi("ends","We add -es to nouns that end in… Choose 5.",["-s","-x","-z","-ch","-sh","-t"],["-s","-x","-z","-ch","-sh"],"🔤"),
      fill("p-fox","fox → ___","foxes","🦊"),
      fill("p-watch","watch → ___","watches","⌚"),
      fill("p-sandwich","sandwich → ___","sandwiches","🥪"),
      fill("p-bus","bus → ___","buses","🚌"),
      fill("p-dish","Add -es: dish → ___","dishes","🍽️"),
      fill("p-match","Add -es: match → ___","matches","🔥"),
      fill("p-class","Add -es: class → ___","classes","🏫"),
      choice("b-fox","Choose the correct word: I see two (fox / foxes).",["foxes","fox"],"foxes","👀"),
      choice("b-bus","Choose the correct word: There are four (bus / buses).",["buses","bus"],"buses","🚌")
    ],ES+" Examples: fox → foxes · glass → glasses · watch → watches · sandwich → sandwiches · bus → buses. dish → dishes · match → matches · class → classes.",{readingId:"plural"}),
    la("Phonemic Awareness · Phoneme Addition (Practice Book 146)","Listen to each word. Add the beginning sound. Circle the picture of the new word you made.",[
      choice("fox","ox, add /f/ → ___",["fox","fan","socks"],"fox","🦊"),
      choice("hat","at, add /h/ → ___",["hat","hut","rat"],"hat","🎩"),
      choice("pup","up, add /p/ → ___",["pup","cup","up"],"pup","🐶"),
      choice("door","or, add /d/ → ___",["door","core","dog"],"door","🚪"),
      choice("chin","in, add /ch/ → ___",["chin","pin","fan"],"chin","🙂"),
      choice("chat","at, add /ch/ → ___",["chat","cat","bat"],"chat","💬")
    ],"ox → fox · at → hat · up → pup · or → door · in → chin · at → chat.",{readingId:"pb146"}),
    la("Spelling · Practice Book 149","Listen carefully as the teacher reads aloud. Which word is spelled correctly?",[
      choice("s-whip","Grandma will ___ the cream.",["whip","wip","whipp"],"whip","🥄"),
      choice("s-whale","A big ___ swims in the sea.",["whale","wale","whal"],"whale","🐋"),
      choice("s-catch","Steph will ___ the ball.",["catch","cach","kach"],"catch","🧤"),
      choice("s-match","Find the two socks that ___.",["match","mach","matsh"],"match","🔥"),
      choice("s-chin","A chunk of lunch fell on Steph’s ___.",["chin","shin","chinn"],"chin","🙂"),
      choice("s-graph","In Math we made a picture ___.",["graph","graf","grafh"],"graph","📊"),
      choice("s-many","We see ___ stars at night. (high-frequency word)",["many","meny","manny"],"many","🔢"),
      choice("s-around","The dog runs ___ the tree. (high-frequency word)",["around","arownd","arond"],"around","🔄")
    ],"Spelling words: "+SPELL.join(" · ")+". High-frequency words: many, around.",{readingId:"pb149"}),
    la("Anchor Text · Fun with Maps","Read the story “Fun with Maps” (Literature Anthology Book, page 86). Learn how to use a map.",[
      choice("drawing","A map is a drawing of a ___.",["place","person","story"],"place","🗺️"),
      choice("shows","A map shows us where we are. It shows us how to get ___, too.",["around","by","many"],"around","🔄"),
      choice("small","“A map can be of a small place.” Which small place is on page 87?",["Phil’s room","a town","a park"],"Phil’s room","🛏️"),
      pic(choice("windows","Look at the map of Phil’s room. How many windows do you see?",["2","1","4"],"2","🪟"),IMG("la-fun-with-maps")),
      choice("genre","“Fun with Maps” gives facts and uses real maps to teach us. "+GENRE_HINT+" What is the genre?",["nonfiction text","fantasy","realistic fiction"],"nonfiction text","📘"),
      choice("symbol","Build Vocabulary: symbol means ___.",["a thing that stands for something else","a big map of a town","a kind of street"],"a thing that stands for something else","🔣")
    ],FUN1+" "+FUN2+" Genre: nonfiction text. symbol: a thing that stands for something else.",{readingId:"funmaps"}),
    la("Topic and Relevant Details · Respond to the Anchor Text","Topic: Maps. Reading and Writing Practice Book, page 168.",[
      choice("topic","What is the topic of “Fun with Maps”?",["Maps","Pets","Food"],"Maps","🗺️"),
      multi("details","Which are details? Choose 3.",["Maps show us where we are and how to get around.","There are maps for all kinds of places.","Maps have symbols and a key that tells what the symbols stand for.","Maps are only for pirates."],["Maps show us where we are and how to get around.","There are maps for all kinds of places.","Maps have symbols and a key that tells what the symbols stand for."],"🔎"),
      choice("streets","Which map shows the names of streets?",["The map of the town","Phil’s room","Bell Park"],"The map of the town","🏙️"),
      choice("keys","Which maps use a key?",["Treasure Island and Bell Park","Phil’s room and the town","Only Phil’s room"],"Treasure Island and Bell Park","🔑"),
      choice("eq","This week we read “Which Way on the Map?” and “Fun with Maps”, and we talked about maps, symbols and keys. So the Essential Question of Week 5 is ___.",[EQ,"How do people help out in the community?","What makes a community?"],EQ,"❓")
    ],"Topic: Maps. Details: Maps show us where we are and how to get around. There are maps for all kinds of places. Maps have symbols and a key that tells what the symbols stand for. The map of the town shows the names of streets (pages 88–89). Treasure Island and Bell Park use a key (pages 90–93).",{readingId:"rwc168"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-27-language",
    uploadDate:"2026-11-27",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"27/11/2026 · Unit 2 Week 5 · Plural nouns with -es · Phoneme addition · Spelling · Fun with Maps · Topic and details",scoreByField:true,
      groups:groupsOf([["Homework check","Practice Book 152 and 153",1],["Structural Analysis","Plural nouns with -es",1],["Phonemic Awareness","Phoneme addition · Practice Book 146",1],["Spelling","Practice Book 149",1],["Anchor Text","Fun with Maps · symbol",1],["Topic and Relevant Details","Maps · RWC 168",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-2711","Remember — Language Arts",[
          "📅 Class Diary: 27/11/2026",
          "(27/11) Homework check: Practice Book, pages 152 and 153. Chad can chat. dresses · brushes · peaches · boxes",
          "(27/11) Re-introduce the Essential Question: "+EQ,
          "(27/11) Plural Nouns with -es: "+ES+" fox → foxes · glass → glasses · watch → watches · sandwich → sandwiches · bus → buses",
          "(27/11) Phoneme Addition: at, /ch/ → chat · ill → chill · eat, /hw/ → wheat · in → chin · ant → chant · am, /hw/ → wham",
          "(27/11) Spelling (Practice Book, page 149): "+SPELL.join(" · "),
          "(27/11) Read the story “Fun with Maps” (Literature Anthology Book, page 86). Genre: nonfiction text.",
          "(27/11) Symbol: a thing that stands for something else",
          "(27/11) Topic: Maps. Details: Maps show us where we are and how to get around. · There are maps for all kinds of places. · Maps have symbols and a key that tells what the symbols stand for.",
          "(27/11) Which map shows the names of streets? The map of the town (88–89). Which maps use a key? Treasure Island and Bell Park (90–93).",
          "(27/11) Homework: Practice Book, pages 150, 150A, and 150B."
        ],"Unit 2 Week 5"),
        {id:"pb153",title:"Practice Book 152 and 153",byline:"Homework check · Class Diary 27/11",mode:"reference",images:[IMG("la-pb152"),IMG("la-pb153")],text:"Trace and write C and c. Then copy the sentence: Chad can chat.\nAdd the ending -es to naming words that end in ss, z, x, sh, and ch to make them mean “more than one.” dish + es = dishes\nA. Add -es to make the word mean “more than one.” 1. dress 2. brush 3. peach 4. box\nB. Circle the word that means “more than one.” 5. glass · glasses 6. foxes · fox"},
        {id:"plural",title:"Plural Nouns with -es",byline:"Structural Analysis · Class Diary 27/11",mode:"reference",images:[IMG("la-plural-es")],text:"Definition: "+ES+"\nExamples: fox → foxes · glass → glasses · watch → watches · sandwich → sandwiches · bus → buses\nLet’s Practice! A. Add -es: dish · box · peach · match · class\nB. Choose the correct word: I see two (fox / foxes). She has three (watch / watches). We like (sandwich / sandwiches). There are four (bus / buses). He has two (glass / glasses)."},
        {id:"pb146",title:"Practice Book 146 · Phoneme Addition",byline:"Phonemic Awareness · Class Diary 27/11",mode:"reference",images:[IMG("la-pb146")],text:"Listen to each word your teacher says. Add the beginning sound. Circle the picture of the new word you made.\n1. ox + /f/ 2. at + /h/ 3. up + /p/ 4. or + /d/ 5. in + /ch/"},
        {id:"pb149",title:"Practice Book 149 · Spelling",byline:"Spelling test · Class Diary 27/11",mode:"reference",images:[IMG("la-pb149")],text:"1. whip 2. whale 3. catch 4. match 5. chin 6. graph · High-Frequency Words: 7. many 8. around"},
        {id:"funmaps",title:"Fun with Maps",byline:"Anchor Text · Literature Anthology pages 86–87 · Genre: Nonfiction",mode:"reference",images:[IMG("la-fun-with-maps")],text:"Essential Question: "+EQ+" Learn how to use a map.\n\n"+FUN1+"\n\n"+FUN2+"\n\nBuild Vocabulary — symbol: a thing that stands for something else"},
        {id:"rwc168",title:"Respond to the Anchor Text",byline:"Reading and Writing Practice Book page 168",mode:"reference",images:[IMG("la-rwc-168")],text:"Topic: Maps\nDetail: Maps show us where we are and how to get around. · Detail: There are maps for all kinds of places. · Detail: Maps have symbols and a key that tells what the symbols stand for.\nRetell the text in your own words. Write about the text.\nWhich map shows the names of streets? · Which maps use a key?"},
        bonus("bonus-la-2711",[
          {label:"Game: Plural -s or -es (Baamboozle)",url:"https://www.baamboozle.com/game/852100"},
          {label:"Video: Fun with Maps",url:"https://www.youtube.com/watch?v=XW6Kc5kD6rY"}
        ])
      ]}
  });

  // ───────────────────────── SCIENCE · Unit 2 Module 2 · Lesson 1 ─────────────────────────
  const VOC=["communicate","sound","vibrate"];
  const LSE="Energy is the ability to do work. Almost everything we do uses energy. Plants, animals, and people use food for energy. Electricity is a form of energy that gives some things the power to work. We use electricity when we turn on a light or make a telephone call. Light and sound are also forms of energy.";
  const READ="Energy is the ability to do work. We use energy every day. Sound is a form of energy that comes from objects that vibrate. When an object vibrates, it moves back and forth. We can hear sounds. We can make sounds. We can use sounds to communicate.";
  const SCI_Q=[
    {...sci("Vocabulary / Word Wall","communicate · sound · vibrate",[
      select("communicate","to give information about something",VOC,"communicate","💬"),
      select("sound","a form of energy that comes from objects that vibrate",VOC,"sound","🔊"),
      select("vibrate","to move back and forth",VOC,"vibrate","〰️")
    ],"communicate: to give information about something · sound: a form of energy that comes from objects that vibrate · vibrate: to move back and forth."),wordBank:VOC},
    sci("Read Aloud · Light and Sound Are Energy","Everyday Energy (pages 14–15). Listen. Then answer.",[
      choice("work","Energy is the ability to do ___.",["work","sleep","nothing"],"work","💪"),
      choice("food","Plants, animals, and people use ___ for energy.",["food","toys","paper"],"food","🥪"),
      choice("grow","Food gives people energy to grow and ___.",["live","sing","draw"],"live","🌱"),
      choice("deliver","An outlet, switch, and plug work together to deliver ___.",["electricity","water","food"],"electricity","🔌"),
      multi("use","We use electricity when we turn on… Choose 3.",["a light","a fan","a television","a book","a pillow"],["a light","a fan","a television"],"💡"),
      choice("forms","Light and sound are also forms of ___.",["energy","food","water"],"energy","⚡")
    ],LSE+" Food gives people energy to grow and live. An outlet, switch, and plug work together to deliver electricity. We use electricity when we turn on a light, a fan, or a television.",{readingId:"lse"}),
    sci("Read the text · Sound","Inquiry Activity: Animal Sounds (Science Book, pages 80 and 81).",[
      choice("objects","Sound is a form of energy that comes from objects that ___.",["vibrate","sleep","shine"],"vibrate","〰️"),
      choice("moves","When an object vibrates, it moves ___.",["back and forth","up to the sky","very far away"],"back and forth","↔️"),
      choice("comm","We can use sounds to ___.",["communicate","eat","grow"],"communicate","🗣️"),
      choice("ears","We hear sound when it travels to our ___.",["ears","eyes","hands"],"ears","👂"),
      choice("every","We use energy ___.",["every day","only at night","never"],"every day","📅")
    ],READ+" We hear sound when it travels to our ears.",{readingId:"lse"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-27-science",
    uploadDate:"2026-11-27",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"27/11/2026 · Unit 2 Module 2 · Lesson 1 · Light and Sound Are Energy · Sound comes from objects that vibrate",scoreByField:true,
      groups:groupsOf([["Vocabulary","communicate · sound · vibrate",1],["Light and Sound Are Energy","Everyday Energy",1],["Read the text","Sound · vibrate · ears",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-2711","Remember — Science",[
          "📅 Class Diary: 27/11/2026",
          "(27/11) Inquiry Activity: Animal Sounds (Science Book, pages 80 and 81)",
          "(27/11) Read Aloud: Light and Sound Are Energy. Energy is the ability to do work. Plants, animals, and people use food for energy.",
          "(27/11) Electricity is a form of energy that gives some things the power to work. Light and sound are also forms of energy.",
          "(27/11) Sound is a form of energy that comes from objects that vibrate. When an object vibrates, it moves back and forth.",
          "(27/11) We can hear sounds. We can make sounds. We can use sounds to communicate.",
          "(27/11) We hear sound when it travels to our ears.",
          "(27/11) Homework: Play the game to review (Sources Of Sound). Reread the story “Light and Sound Are Energy”."
        ],"Unit 2 Module 2 · Lesson 1"),
        {id:"lse",title:"Light and Sound Are Energy",byline:"Read Aloud · Everyday Energy (pages 14–15)",mode:"reference",images:[IMG("sci-light-sound")],text:LSE+"\n\nFood gives people energy to grow and live.\nAn outlet, switch, and plug work together to deliver electricity.\nWe use electricity when we turn on a light, a fan, or a television.\n\nRead the text: "+READ+"\n2. We hear sound when it travels to our ears."},
        bonus("bonus-sci-2711",[{label:"Play the game: Sources Of Sound (Wordwall)",url:"https://wordwall.net/resource/60964182/sources-of-sound"}])
      ]}
  });

  // ───────────────────────── WELLBEING · Unit 1.5 · Lesson 3 ─────────────────────────
  const SUPER=["listens carefully.","helps others.","shares.","tidies up.","waits for a turn."];
  const KEYW=["classmate","good choice","poor choice","help","tidy","take turns"];
  const WB_Q=[
    wb("Today’s Big Question · What makes a super classmate?","Look: Super classmates! What do they do? Are YOU a super classmate?",[
      multi("keys","Key words. Choose 6.",[...KEYW,"homework","lunch box"],KEYW,"🔑"),
      multi("super","A super classmate… Choose 5.",[...SUPER,"shouts in class.","takes other people’s toys."],SUPER,"🦸"),
      choice("tidy","A super classmate ___ up.",["tidies","messes","gives"],"tidies","🧹"),
      choice("turn","A super classmate waits for a ___.",["turn","bus","snack"],"turn","✋"),
      choice("good","Sharing toys is a ___.",["good choice","poor choice"],"good choice","👍")
    ],"Key words: classmate · good choice · poor choice · help · tidy · take turns. A super classmate listens carefully, helps others, shares, tidies up and waits for a turn.",{readingId:"wbSuper"}),
    wb("Activity 5.3B · Wellbeing Book page 38","A super classmate. Draw a picture of a super classmate. What makes them so great? Add to your picture!",[
      draw("draw","Everyone: Draw a super classmate.","🖍️"),
      free("two","Bonus: Write 2 things they do.","✏️"),
      multi("words","Super bonus: Write the words. Which two words? Choose 2.",["helps","shares","shouts","runs"],["helps","shares"],"⭐"),
      multi("book","In the Wellbeing Book, what are the super classmates doing? Choose 2.",["Sharing toys!","Cleaning up!","Throwing toys!","Sleeping in class!"],["Sharing toys!","Cleaning up!"],"📗")
    ],"Activity 5.3B: Everyone — draw a super classmate. Bonus — draw 2 things they do. Super bonus — write the words: helps, shares. Wellbeing Book: Sharing toys! Cleaning up!",{readingId:"wbBook"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-27-wellbeing",
    uploadDate:"2026-11-27",
    subjectKey:"wellbeing",
    title:"Wellbeing",
    subject:{name:"Wellbeing",icon:"💞",accent:"#e45d9c",soft:"#fff0f6",subtitle:"27/11/2026 · Unit 1.5 · Lesson 3 · What makes a super classmate?",scoreByField:true,
      groups:groupsOf([["A super classmate","Key words · What do they do?",1],["Wellbeing Book","page 38 · Activity 5.3B",1]]),
      questions:WB_Q,
      readings:[
        notes("notes-wb-2711","Remember — Wellbeing",[
          "📅 Class Diary: 27/11/2026",
          "(27/11) Unit 1.5 · Lesson 3: Rules rule!",
          "(27/11) Today’s Big Question: What makes a super classmate?",
          "(27/11) Key words: classmate · good choice · poor choice · help · tidy · take turns",
          "(27/11) A super classmate… listens carefully · helps others · shares · tidies up · waits for a turn",
          "(27/11) Activity 5.3B (page 38): Draw a super classmate. Bonus: Draw 2 things they do. Super bonus: Write the words: helps, shares.",
          "(27/11) Homework: Wellbeing Book, page 38 (if you haven’t finished yet)."
        ],"Unit 1.5"),
        {id:"wbSuper",title:"What makes a super classmate?",byline:"Wellbeing · Unit 1.5 Lesson 3",mode:"reference",images:[IMG("wb-super-classmate-1"),IMG("wb-super-classmate-2")],text:"Key words: classmate · good choice · poor choice · help · tidy · take turns\nLook: Super classmates! These are super classmates! What do they do? Are YOU a super classmate?\nRead with me: A super classmate… listens carefully. helps others. shares. tidies up. waits for a turn."},
        {id:"wbBook",title:"Wellbeing Book page 38",byline:"Activity 5.3B A super classmate",mode:"reference",images:[IMG("wb-book-38")],text:"Draw a picture of a super classmate. What makes them so great? Add to your picture!\nEveryone: Draw a super classmate. Bonus: Draw 2 things they do. Super bonus: Write the words: helps, shares.\nSharing toys! · Cleaning up!"}
      ]}
  });

  // ───────────────────────── MATH · Close Reading: Math Review (Workbook lessons 42 and 43) ─────────────────────────
  // Dạng linh động: kệ sách 1st–20th vẽ bằng code (giống câu Reasoning 7), hàng chục bằng counters (giống Workbook 10-6).
  const vis=(field,visual)=>({...field,visual});
  const tens=n=>({kind:"counters",cols:10,rows:Array.from({length:n},()=>["gray",10])});
  const SHELF=["text:1st","text:2nd","text:3rd","text:4th","?","text:8th","text:9th","text:10th","text:11th","text:12th","?","text:18th","text:19th","text:20th"];
  const WB7="Source: Workbook 10-7 Ordinals Through Twentieth, page 43 (Close Reading, Class Diary 27/11/2026)",WB6="Source: Workbook 10-6 Counting by 10s to 100, page 44 (Close Reading, Class Diary 27/11/2026)";
  const MATH_Q=[
    math("Workbook 10-7 · Ordinals Through Twentieth",`${WB7}. Reasoning: How many books are missing?`,[
      vis(choice("missing","The books are numbered 1st to 20th. How many books are missing?",["10","9","8","7"],"8"),{kind:"row",items:SHELF}),
      vis(fill("gap1","After the 4th book, the 5th, 6th and ___ books are missing. (Write the number.)","7"),{kind:"row",items:SHELF}),
      vis(choice("gap2","Which books are missing after the 12th book?",["13th to 17th","13th to 15th","14th to 18th"],"13th to 17th"),{kind:"row",items:SHELF}),
      select("o2","Circle the second toy. second = ___",["2nd","20th","12th"],"2nd","🧸"),
      select("o9","Draw a box around the ninth toy. ninth = ___",["9th","19th","90th"],"9th","🔲"),
      select("o11","Cross out the eleventh toy. eleventh = ___",["11th","1st","7th"],"11th","❌"),
      select("o13","Draw a triangle around the thirteenth toy. thirteenth = ___",["13th","30th","3rd"],"13th","🔺"),
      select("o17","Draw a line above the seventeenth toy. seventeenth = ___",["17th","70th","7th"],"17th","➖")
    ],"Missing books: 5th, 6th, 7th (3 books) and 13th, 14th, 15th, 16th, 17th (5 books): 3 + 5 = 8. second = 2nd · ninth = 9th · eleventh = 11th · thirteenth = 13th · seventeenth = 17th.",{readingId:"wb107"}),
    math("Workbook 10-6 · Counting by 10s to 100",`${WB6}. Count by tens. Then write the numbers.`,[
      vis(fill("c4","4 tens = ___","40"),tens(4)),
      vis(fill("c6","6 tens = ___","60"),tens(6)),
      vis(fill("c10","10 tens = ___","100"),tens(10)),
      select("w60","60 is written ___.",["sixty","sixteen","six"],"sixty","✏️"),
      select("w100","100 is written ___.",["one hundred","ten","one thousand"],"one hundred","✏️"),
      choice("laura","Journal: Laura wants to show 70 in tens. How many tens will she draw?",["7","70","17"],"7","📓"),
      choice("how","How do you know?",["I count 10, 20, 30, 40, 50, 60, 70: that is 7 numbers.","70 has a 0, so it is 0 tens.","I count by ones to 70."],"I count 10, 20, 30, 40, 50, 60, 70: that is 7 numbers.","🤔")
    ],"4 tens = 40 (forty) · 6 tens = 60 (sixty) · 10 tens = 100 (one hundred). 7, I know because I say 7 numbers when I count: 10, 20, 30, 40, 50, 60, 70.",{readingId:"wb106"})
  ];
  registerQuiz({
    id:"math-review-2026-11-27-close-reading",
    uploadDate:"2026-11-27",
    subjectKey:"math",
    title:"Math – Close Reading: Math Review (Workbook lessons 42 and 43)",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"27/11/2026 · Close Reading · Math Review · Ordinals Through Twentieth · Counting by 10s to 100",scoreByField:true,
      groups:groupsOf([["Ordinals Through Twentieth","Workbook 10-7 · page 43",1],["Counting by 10s to 100","Workbook 10-6 · page 44",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-2711","Remember — Math Review",[
          "📅 Class Diary: 27/11/2026",
          "(27/11 · L42) Close Reading: Review and complete the Math Workbook, lesson 42 (page 43): Ordinals Through Twentieth.",
          "(27/11 · L42) Reasoning: How many books are missing? 8",
          "(27/11 · L43) Workbook, lesson 43 (page 44): Counting by 10s to 100. 4 tens = 40 forty · 6 tens = 60 sixty · 10 tens = 100 one hundred",
          "(27/11 · L43) Journal: Laura wants to show 70 in tens. 7 — I know because I say 7 numbers when I count: 10, 20, 30, 40, 50, 60, 70."
        ],"Math Review"),
        {id:"wb107",title:"Ordinals Through Twentieth",byline:"Workbook 10-7 · page 43",mode:"reference",images:[IMG("math-wb-10-7")],text:"1. Circle the second toy. 2. Draw a line under the fifth toy. 3. Draw a box around the ninth toy. 4. Cross out the eleventh toy. 5. Draw a triangle around the thirteenth toy. 6. Draw a line above the seventeenth toy.\nReasoning 7. How many books are missing?"},
        {id:"wb106",title:"Counting by 10s to 100",byline:"Workbook 10-6 · page 44",mode:"reference",images:[IMG("math-wb-10-6")],text:"10 ten · 20 twenty · 30 thirty · 40 forty · 50 fifty · 60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 one hundred\nCount by tens. Then write the numbers.\nJournal 4. Laura wants to show 70 in tens. How many tens will she draw? How do you know?"}
      ]}
  });
})();
