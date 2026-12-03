// Quiz 02/12/2026 — Class Diary 02/12/2026 + nội dung các link trong diary.
// Language Arts: Unit 2 Week 5 · homework check Practice Book 156–157 (irregular plural nouns, depink) · Essential Question · Oral Vocabulary (notebook 01/12) ·
//   Grammar: Irregular Plural Nouns · Reread “Fun with Maps” (diary ghi “Fun Map”) + Writing and Grammar RWC 171 · Paired Selection “North, East, South, or West?” (RWC 172–173, bản đồ Chester Zoo).
//   Link: video 9oM6-Clo8n8 (Irregular Nouns Are Crazy!), Baamboozle 472525 (Regular & Irregular plurals), video XW6Kc5kD6rY (Fun with Maps) → bonus 107, 108, 105.
// Wellbeing: Unit 1.5 Lesson 3 · What rules do we have in class? What new rules could we add? · Activity 5.3c My class rule book (Wellbeing Book page 39).
//   Link: video _51zT-PTgS0 “I Can Follow the Rules” → bonus 106.
// Math: homework check Workbook lesson 45 page 46 (Counting with Groups of 10 and Leftovers, depink) · Lesson 46 Tens and Ones · Lesson 47 Expand Form
//   (dạng linh động: counters, bảng Tens | Ones, tapframe; số liệu lấy y slide/Workbook).
// Ảnh: web/assets/2026-12-02/ (web/_reference/tao_anh_2026-12-02_03.py).
(()=>{
  const IMG=name=>`assets/2026-12-02/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp",W="assets/mascot/academy/success.webp";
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
  const la=card(L),math=card(M),wb=card(W);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="02/12")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const IRR="Irregular plural nouns use new words to name more than one. They do not end in -s or -es.";
  const OV=["locate","route","height","model","separate"];
  const NESW="Many maps show directions. North, East, South, and West are directions. Directions tell us which way to go.";
  const NESW2="Look at the map of the zoo. Find each direction. Is the lion north or south of the snack bar? Are the chimps closer to the east or west?";
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const MAPS="Maps help us find our way around and help us know where we are.";
  const LA_Q=[
    la("Homework check · Practice Book 156 and 157",IRR+" Say the nouns and their plurals.",[
      fill("child","child → ___","children","🧒"),
      fill("man","man → ___","men","👨"),
      fill("mouse","mouse → ___","mice","🐭"),
      fill("foot","foot → ___","feet","🦶"),
      choice("bushes","Write an irregular plural noun: The ___ can run in the bushes.",["mice","mouses","mouse"],"mice","🌿"),
      choice("swing","Three ___ swing up and down.",["children","childs","child"],"children","🛝"),
      choice("draft1","Draft Model: “Three mouse run and run.” Fix the error.",["Three mice run and run.","Three mouses run and run.","Three mousees run and run."],"Three mice run and run.","✏️"),
      choice("draft2","Draft Model: “They have little foot.” Fix the error.",["They have little feet.","They have little foots.","They have little footes."],"They have little feet.","✏️")
    ],"child → children · man → men · mouse → mice · foot → feet. The mice can run in the bushes. Three children swing up and down. Revise the draft: Three mice run and run. They have little feet.",{readingId:"pb156"}),
    la("Grammar · Irregular Plural Nouns",IRR,[
      choice("new","Irregular plural nouns use new ___ to name more than one.",["words","colors","maps"],"words","🆕"),
      choice("end","Irregular plural nouns do not end in ___.",["-s or -es","-ing","-ed"],"-s or -es","🔚"),
      multi("which","Which are irregular plural nouns? Choose 3.",["children","feet","mice","boxes","dogs"],["children","feet","mice"],"🔎"),
      choice("tooth","Video: one tooth → many ___",["teeth","tooths","toothes"],"teeth","🦷"),
      choice("goose","Video: one goose → many ___",["geese","gooses","goosees"],"geese","🪿"),
      choice("same","Video: Some words do not change at all. One sheep → many ___",["sheep","sheeps","sheepes"],"sheep","🐑")
    ],IRR+" child → children · foot → feet · mouse → mice · tooth → teeth · goose → geese · person → people. Some words do not change: sheep, fish, deer.",{readingId:"irr"}),
    {...la("Oral Vocabulary · Notebook 01/12/2026","Review last week’s oral vocabulary words: height, locate, model, route, and separate. Choose the word.",[
      select("locate","Help me ___ my pencil.",OV,"locate","✏️"),
      select("route","We took a new ___ to school.",OV,"route","🛣️"),
      select("height","The tower has great ___.",OV,"height","🗼"),
      select("model","I have a ___ plane.",OV,"model","✈️"),
      select("separate","___ the red and blue blocks.",OV,"separate","🧱")
    ],"1) Help me locate my pencil. 2) We took a new route to school. 3) The tower has great height. 4) I have a model plane. 5) Separate the red and blue blocks.",{readingId:"ov"}),wordBank:OV},
    la("Anchor Text · Fun with Maps (reread) · Writing and Grammar","Reread the story “Fun with Maps” (Literature Anthology Book, page 86). Reading and Writing Practice Book, page 171: Write About the Anchor Text.",[
      choice("help","Think about the different kinds of maps in the text. How can maps help us?",[MAPS,"Maps help us cook dinner.","Maps help us sing a song."],MAPS,"🗺️"),
      multi("remember","Remember: Choose 3.",["Use supporting details.","Capitalize proper nouns.","Use irregular plural nouns correctly.","Write very fast."],["Use supporting details.","Capitalize proper nouns.","Use irregular plural nouns correctly."],"✅"),
      choice("goal","My Goal: I can use text evidence to respond to a ___ text.",["nonfiction","fantasy","silly"],"nonfiction","🎯"),
      free("write","Write your answer: How can maps help us?","✍️"),
      choice("eq","This week we read “Which Way on the Map?”, “Fun with Maps” and “North, East, South, or West?”. We talked about maps, keys and directions. So the Essential Question of Week 5 is ___.",[EQ,"How do people help out in the community?","Where do animals live together?"],EQ,"❓")
    ],"How can maps help us? "+MAPS+" Remember: Use supporting details. Capitalize proper nouns. Use irregular plural nouns correctly. Essential Question: "+EQ,{readingId:"rwc171"}),
    la("Paired Selection · North, East, South, or West?","Reread the story (Literature Anthology Book, page 94). Reading and Writing Practice Book, pages 172 and 173. Look at the map of Chester Zoo.",[
      multi("dir","Underline the words that name directions. Choose 4.",["North","East","South","West","Zoo","Lion"],["North","East","South","West"],"🧭"),
      choice("way","Directions tell us which way to ___.",["go","eat","sleep"],"go","➡️"),
      pic(choice("lion","Is the lion north or south of the snack bar?",["south","north"],"south","🦁"),IMG("la-chester-zoo")),
      pic(choice("chimps","Are the chimps closer to the east or west?",["east","west"],"east","🐒"),IMG("la-chester-zoo")),
      pic(choice("eastAnimal","Draw a box around the animal that is East on the map. Which animal is it?",["the chimp","the lion","the sheep"],"the chimp","📦"),IMG("la-chester-zoo")),
      pic(choice("north","Which animals are North on the map?",["the sheep","the lion","the frog"],"the sheep","🐑"),IMG("la-chester-zoo")),
      choice("key","Circle the key on the map. In the key, W = ___.",["West","Water","Welcome"],"West","🔑"),
      choice("genre","“North, East, South, or West?” tells real facts about directions on a map. "+GENRE_HINT+" What is the genre?",["Nonfiction","Fantasy","Realistic fiction"],"Nonfiction","📘")
    ],NESW+" The lion is south of the snack bar. The chimps are closer to the east. The sheep are north. Key: N = North · E = East · S = South · W = West. Genre: Nonfiction.",{readingId:"nesw"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-02-language",
    uploadDate:"2026-12-02",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"02/12/2026 · Unit 2 Week 5 · Irregular plural nouns · Oral vocabulary · Fun with Maps · North, East, South, or West?",scoreByField:true,
      groups:groupsOf([["Homework check","Practice Book 156 and 157",1],["Grammar","Irregular plural nouns",1],["Oral Vocabulary","height · locate · model · route · separate",1],["Anchor Text","Fun with Maps · RWC 171",1],["Paired Selection","North, East, South, or West? · RWC 172–173",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-0212","Remember — Language Arts",[
          "📅 Class Diary: 02/12/2026",
          "(02/12) Homework check: Practice Book, pages 156 and 157. child → children · man → men · mouse → mice · foot → feet",
          "(02/12) Re-introduce the Essential Question: "+EQ,
          "(02/12) Oral Vocabulary: Help me locate my pencil. · We took a new route to school. · The tower has great height. · I have a model plane. · Separate the red and blue blocks.",
          "(02/12) Irregular plural nouns: use new words to name more than one. They do not end in -s or -es.",
          "(02/12) Reread the story “Fun with Maps” (Literature Anthology Book, page 86).",
          "(02/12) How can maps help us? "+MAPS,
          "(02/12) Reread “North, East, South, or West?” (page 94). Genre: Nonfiction. "+NESW,
          "(02/12) Homework: Practice Book, page 154."
        ],"Unit 2 Week 5"),
        {id:"pb156",title:"Practice Book 156 and 157",byline:"Homework check · Class Diary 02/12",mode:"reference",images:[IMG("la-pb156"),IMG("la-pb157")],text:IRR+"\nA. Say the nouns and their plurals: child · children · man · men · mouse · mice · foot · feet\nB. Write an irregular plural noun from above to complete each sentence. 1. The ___ can run in the bushes. 2. Three ___ swing up and down.\nA. Read the draft model. Circle the errors. Draft Model: Three mouse run and run. They have little foot.\nB. Revise the draft by fixing the errors you found. Make sure to use irregular plural nouns correctly."},
        {id:"irr",title:"Irregular Plural Nouns",byline:"Grammar · Class Diary 02/12",mode:"reference",images:[IMG("la-irregular-plurals")],text:IRR},
        {id:"ov",title:"Oral Vocabulary",byline:"Notebook · Oral Vocabulary 01/12/2026",mode:"reference",images:[IMG("la-vocab-cards"),IMG("la-oral-vocab-notebook")],text:"Review last week’s oral vocabulary words height, locate, model, route, and separate.\n1) Help me locate my pencil.\n2) We took a new route to school.\n3) The tower has great height.\n4) I have a model plane.\n5) Separate the red and blue blocks."},
        {id:"rwc171",title:"Write About the Anchor Text",byline:"Reading and Writing Practice Book page 171",mode:"reference",images:[IMG("la-rwc-171")],text:"My Goal: I can use text evidence to respond to a nonfiction text.\nThink about the different kinds of maps in the text. How can maps help us? Talk about the question. Write your answer below.\nRemember: Use supporting details. Capitalize proper nouns. Use irregular plural nouns correctly."},
        {id:"nesw",title:"North, East, South, or West?",byline:"Paired Selection · Literature Anthology pages 94–95 · Genre: Nonfiction",mode:"reference",images:[IMG("la-north-east-south-west")],text:"Compare Texts: Read about the directions on a map.\n\n"+NESW+"\n\n"+NESW2+"\n\nKey: N = North · E = East · S = South · W = West\n\nRWC 172–173: Read to find out about directions on a map. Underline the words that name directions. Talk about how the picture of the compass helps you understand the text. Circle the key on the map. Draw a box around the animal that is East on the map. Talk about how the key on the map can help you."},
        bonus("bonus-la-0212",[
          {label:"Video: Irregular Nouns Are Crazy!",url:"https://youtu.be/9oM6-Clo8n8"},
          {label:"Game: Regular & Irregular plurals (Baamboozle)",url:"https://www.baamboozle.com/game/472525"},
          {label:"Video: Fun with Maps",url:"https://www.youtube.com/watch?v=XW6Kc5kD6rY"}
        ])
      ]}
  });

  // ───────────────────────── WELLBEING · Unit 1.5 · Lesson 3 ─────────────────────────
  const RULES=["No eating in class","Don’t shout out","Sit nicely","Look at the board","No playing with toys","Don’t sleep in class."];
  const WB_Q=[
    wb("Today’s Big Questions","What rules do we have in class? What new rules could we add?",[
      multi("rules","Which are our class rules? Choose 6.",[...RULES,"Run in the classroom","Shout out the answers"],RULES,"📋"),
      choice("shh","A boy puts his finger on his lips and says “shh”. Which rule is it?",["Don’t shout out","No eating in class","Look at the board"],"Don’t shout out","🤫"),
      choice("eat","A sandwich and an apple with a big ✖. Which rule is it?",["No eating in class","Sit nicely","Don’t sleep in class."],"No eating in class","🥪"),
      choice("board","A boy looks at the ABC board. Which rule is it?",["Look at the board","No playing with toys","Don’t shout out"],"Look at the board","🧑‍🏫"),
      choice("toys","Blocks and a toy car with a red ⊘. Which rule is it?",["No playing with toys","Sit nicely","No eating in class"],"No playing with toys","🧸")
    ],"Our class rules: No eating in class · Don’t shout out · Sit nicely · Look at the board · No playing with toys · Don’t sleep in class.",{readingId:"wbRules"}),
    wb("Activity 5.3c · My class rule book (Wellbeing Book page 39)","Draw and write 4 rules you’d like your class to have.",[
      choice("draw4","How many rules do we draw and write?",["4","2","10"],"4","4️⃣"),
      choice("partner","Talk to your talking partner about ___ each rule is important.",["why","when","where"],"why","🗣️"),
      draw("book","Draw the rules of your classroom.","🖍️"),
      free("write","You can write the rule below your drawing if you would like to.","✏️")
    ],"Activity 5.3c My class rule book: Draw the rules of your classroom below. Talk to your talking partner about why each rule is important. You can write the rule below your drawing if you would like to. Example: 1. No eating in class 2. Don’t shout out 3. Sit nicely 4. No playing with toys.",{readingId:"wbBook"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-02-wellbeing",
    uploadDate:"2026-12-02",
    subjectKey:"wellbeing",
    title:"Wellbeing",
    subject:{name:"Wellbeing",icon:"💞",accent:"#e45d9c",soft:"#fff0f6",subtitle:"02/12/2026 · Unit 1.5 · Lesson 3 · What rules do we have in class? · My class rule book",scoreByField:true,
      groups:groupsOf([["Class rules","What rules do we have in class?",1],["My class rule book","Wellbeing Book page 39 · Activity 5.3c",1]]),
      questions:WB_Q,
      readings:[
        notes("notes-wb-0212","Remember — Wellbeing",[
          "📅 Class Diary: 02/12/2026",
          "(02/12) Unit 1.5 · Lesson 3",
          "(02/12) Warm-up video: I Can Follow the Rules. Rules keep us safe. Be kind to one another!",
          "(02/12) Today’s Big Questions: What rules do we have in class? What new rules could we add?",
          "(02/12) Class rules: No eating in class · Don’t shout out · Sit nicely · Look at the board · No playing with toys · Don’t sleep in class.",
          "(02/12) Activity 5.3c My class rule book (Wellbeing Book, page 39): Draw and write 4 rules you’d like your class to have.",
          "(02/12) Homework: Complete the Wellbeing Book, page 39 (if you haven’t finished yet)."
        ],"Unit 1.5"),
        {id:"wbRules",title:"What rules do we have in class?",byline:"Wellbeing · Unit 1.5 Lesson 3",mode:"reference",images:[IMG("wb-big-question-1"),IMG("wb-big-question-2"),IMG("wb-class-rules")],text:"Today’s Big Question: What rules do we have in class? What new rules could we add?\nNo eating in class · Don’t shout out · Sit nicely · Look at the board · No playing with toys · Don’t sleep in class."},
        {id:"wbBook",title:"Wellbeing Book page 39",byline:"Activity 5.3c My class rule book",mode:"reference",images:[IMG("wb-rule-book")],text:"Draw and write 4 rules you’d like your class to have.\nDraw the rules of your classroom below. Talk to your talking partner about why each rule is important. You can write the rule below your drawing if you would like to."},
        bonus("bonus-wb-0212",[{label:"Video: I Can Follow the Rules",url:"https://youtu.be/_51zT-PTgS0"}])
      ]}
  });

  // ───────────────────────── MATH · Lesson 46 Tens and Ones · Lesson 47 Expand Form ─────────────────────────
  const tens=(n,left=0,color="purple")=>({kind:"counters",cols:10,rows:[...Array.from({length:n},()=>[color,10]),...(left?[[color,left]]:[])]});
  const TO=(t,o)=>({kind:"table",head:["Tens","Ones"],rows:[[String(t),String(o)]]});
  const WB45="Source: Workbook lesson 45, page 46 · Counting with Groups of 10 and Leftovers (homework check, Class Diary 02/12/2026)";
  const L46="Source: Lesson 46 slides · Tens and Ones (Class Diary 02/12/2026) · new question types";
  const L47="Source: Lesson 47 slides · Expand Form (Class Diary 02/12/2026) · new question types";
  const MATH_Q=[
    math("Homework check · Counting with Groups of 10 and Leftovers",`${WB45}. Circle groups of 10. Write the numbers.`,[
      vis(fill("g25","25 is ___ groups of 10 and 5 left over.","2"),tens(2,5,"gray")),
      vis(fill("l25","25 is 2 groups of 10 and ___ left over.","5"),tens(2,5,"gray")),
      vis(fill("g46","46 is ___ groups of 10 and 6 left over.","4"),tens(4,6,"gray")),
      vis(fill("l46","46 is 4 groups of 10 and ___ left over.","6"),tens(4,6,"gray")),
      choice("ben","Journal: 10 beads fit on a bracelet. Ben has 34 beads. How many bracelets can he make?",["3","4","34"],"3","📿"),
      choice("benLeft","How many beads will be left over?",["4","3","10"],"4","📿")
    ],"25 is 2 groups of 10 and 5 left over. 46 is 4 groups of 10 and 6 left over. 34 beads = 3 groups of 10 and 4 left over: Ben can make 3 bracelets, and 4 beads are left over.",{readingId:"wb45"}),
    math("Lesson 46 · Tens and Ones",`${L46}. 35 stands for 3 tens and 5 ones.`,[
      vis(fill("t35","How many tens?","3"),tens(3,5)),
      vis(fill("o35","How many ones?","5"),tens(3,5)),
      choice("tensDigit","The 3 in 35 is the ___ digit.",["tens","ones"],"tens","🔢"),
      choice("onesDigit","The 5 in 35 is the ___ digit.",["ones","tens"],"ones","🔢"),
      choice("digits","35 has ___ digits.",["2","3","5"],"2","✌️"),
      select("left","The tens digit goes on the ___.",["left","right"],"left","⬅️"),
      select("right","The ones digit goes on the ___.",["right","left"],"right","➡️"),
      vis(fill("tab35","Use a workmat. What is the number?","35"),TO(3,5))
    ],"35 stands for 3 tens and 5 ones. The 3 in 35 is the tens digit. The 5 in 35 is the ones digit. 35 has 2 digits. You can use a workmat to show the tens and ones. The tens digit goes on the left. The ones digit goes on the right. Word bank: ones, digit.",{readingId:"l46"}),
    math("Lesson 47 · Expand Form",`${L47}. There are 26 cubes. Two-digit numbers can be shown in different ways.`,[
      vis(fill("e2t","26 = ___ tens 6 ones","2"),tens(2,6,"red")),
      vis(fill("e6o","26 = 2 tens ___ ones","6"),tens(2,6,"red")),
      choice("val20","You can show the value of the tens and ones. 2 tens is ___.",["20","2","26"],"20","🔟"),
      choice("val6","6 ones is ___.",["6","60","26"],"6","1️⃣"),
      fill("add","20 + 6 = ___","26","➕"),
      vis(fill("tab26","The number can be written as the tens added to the ones. What is the number?","26"),TO(2,6)),
      {id:"show26",label:"Show 26: 2 tens and 6 ones.",type:"tapframe",cols:10,cells:30,answer:26,color:"red"}
    ],"There are 26 cubes. You can show the number as tens and ones: 2 tens 6 ones. You can show the value of the tens and ones: 2 tens is 20, 6 ones is 6. The number can be written as the tens added to the ones: 2 tens + 6 ones = 26 · 20 + 6 = 26.",{readingId:"l47"})
  ];
  registerQuiz({
    id:"math-lesson-46-47-tens-ones-expand-form",
    uploadDate:"2026-12-02",
    subjectKey:"math",
    title:"Math – Lesson 46: Tens and Ones · Lesson 47: Expand Form",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"02/12/2026 · Lesson 46 Tens and Ones · Lesson 47 Expand Form · Groups of 10 and leftovers",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook lesson 45 · page 46",1],["Tens and Ones","Lesson 46 · digits · workmat",1],["Expand Form","Lesson 47 · 2 tens + 6 ones = 26",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-0212","Remember — Math",[
          "📅 Class Diary: 02/12/2026",
          "(02/12 · L45) Homework check (Workbook, page 46): 25 is 2 groups of 10 and 5 left over. 46 is 4 groups of 10 and 6 left over.",
          "(02/12 · L46) Tens and Ones: 35 stands for 3 tens and 5 ones. The 3 in 35 is the tens digit. The 5 in 35 is the ones digit. 35 has 2 digits.",
          "(02/12 · L46) The tens digit goes on the left. The ones digit goes on the right. Word bank: ones, digit",
          "(02/12 · L47) Expand Form: 26 = 2 tens 6 ones. 2 tens is 20, 6 ones is 6. 2 tens + 6 ones = 26 · 20 + 6 = 26",
          "(02/12) Homework: Workbook, lesson 46, page 47 · Workbook, lesson 47, page 48."
        ],"Lessons 46–47"),
        {id:"wb45",title:"Counting with Groups of 10 and Leftovers",byline:"Workbook lesson 45 · page 46 · Homework check",mode:"reference",images:[IMG("math-wb-l45")],text:"Circle groups of 10. Write the numbers.\n1. ___ is ___ groups of 10 and ___ left over. 2. ___ is ___ groups of 10 and ___ left over.\nJournal 3. 10 beads fit on a bracelet. Ben has 34 beads. Draw a picture to show all the bracelets he can make with his beads. Then draw the beads that will be left over."},
        {id:"l46",title:"Lesson 46 · Tens and Ones",byline:"Lesson slides · Class Diary 02/12",mode:"reference",images:[IMG("math-l46-tens-ones-1"),IMG("math-l46-tens-ones-2")],text:"35 stands for 3 tens and 5 ones. The 3 in 35 is the tens digit. The 5 in 35 is the ones digit. 35 has 2 digits.\nYou can use a workmat to show the tens and ones: 3 tens 5 ones.\nThe tens digit goes on the left. The ones digit goes on the right.\nWord Bank: ones · digit"},
        {id:"l47",title:"Lesson 47 · Expand Form",byline:"Lesson slides · Class Diary 02/12",mode:"reference",images:[IMG("math-l47-expand-1"),IMG("math-l47-expand-2")],text:"Two-digit numbers can be shown in different ways. There are 26 cubes.\nYou can show the number as tens and ones: 2 tens 6 ones.\nYou can show the value of the tens and ones: 2 tens is 20, 6 ones is 6.\nThe number can be written as the tens added to the ones: 2 tens + 6 ones = 26 · 20 + 6 = 26."}
      ]}
  });
})();
