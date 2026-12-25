// Quiz 24/12/2026 — Class Diary 24/12/2026 (file 261224).
// Science: STEM Module Project · Presentation (dự án “Design a Seed That Travels”, Science Book p.87 — làm từ diary 18/12, tiếp 22/12, thuyết trình 24/12)
//   + Module Wrap-Up “Rediscover the Phenomenon” p.115 (Module: Communication). Đáp án = chữ đỏ trong diary (ảnh trang sạch là ảnh riêng).
// Math: Homework check Workbook 14-6 Understanding Perimeter (14 · 16 · 2 inches) + Lesson 53 slide “Which container holds the most?” (56 · 42 · 31 cubes).
// Language Arts: Unit 3 Week 2 · Homework check Practice Book 179–180 (long i: i_e) · EQ “How do plants change as they grow?” · Big Book “Mystery Vine”
//   (Drive, đã mở đọc 19 trang) · Genre Realistic Fiction · Retell (Beginning/Middle/End) · HFW green, grow, pretty, should, together, water + phiếu Notebook
//   · Shared Read “Time to Plant” (RWC p.48, video pTDPAQoxXRU — lời thoại lấy từ phụ đề video) · Genre Play (video DM45oSN-HGc) · Writing Practice RWC 58–59.
//   Bonus quiz cho 3 link: bonus-links.js 123–125.
// Ảnh: web/assets/2026-12-24/ (web/_reference/tao_anh_2026-12-24.py).
(()=>{
  const IMG=name=>`assets/2026-12-24/${name}.webp`;
  const S="assets/mascot/academy/science.webp",M="assets/mascot/academy/math.webp",L="assets/mascot/academy/language.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const vis=(field,visual)=>({...field,visual});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const sci=card(S),math=card(M),la=card(L);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links)=>({id,title:"Bonus · Video & game",byline:"Links from the Class Diary 24/12",mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── SCIENCE · STEM Module Project · Module Wrap-Up ─────────────────────────
  const FROG="A frog is making a sound. It is using its throat to croak.";
  const WAYS=["air","water","animals"],MAT=["construction paper","glue","tissue paper","tape"];
  const SCI_Q=[
    sci("STEM Module Project · Design a Seed That Travels · Presentation","Engineering Challenge (Science Book, page 87). Today we present our seed to the class.",[
      choice("today","What do we do today in the STEM Module Project?",["We present our seed that travels.","We build a megaphone.","We plant pumpkins."],"We present our seed that travels.","🎤"),
      choice("farmer","A farmer wants to design a way to spread seeds across a ___.",["farm","river","city"],"farm","🚜"),
      multi("ways","1. List three ways seeds travel. Choose 3.",[...WAYS,"cars"],WAYS,"🌬️"),
      choice("circle","2. Circle how your seed will travel. Our class circled ___.",WAYS,"air","⭕"),
      multi("mat","Sample materials: Choose 4.",[...MAT,"rocks"],MAT,"🧰"),
      choice("math","6. MATH Connection: Measure how far your seed ___.",["travels","grows","drinks"],"travels","📏"),
      free("tell","Presentation: tell the class how your seed travels.","🗣️")
    ],"A farmer wants to design a way to spread seeds across a farm. Seeds travel by air, water and animals. Our class circled air. Sample materials: construction paper, glue, tissue paper, tape. Build and test your design. MATH Connection: measure how far your seed travels.",{readingId:"seed"}),
    sci("Module Wrap-Up · Rediscover the Phenomenon","Science Book, page 115. What do you think this frog is doing? Draw or write your answer.",[
      choice("doing","What do you think this frog is doing?",[FROG,"A frog is eating a fly. It is using its tongue.","A frog is sleeping on a lily pad."],FROG,"🐸"),
      choice("throat","The frog is using its ___ to croak.",["throat","legs","eyes"],"throat","🗣️"),
      select("says","The frog says ___!",["Croak","Moo","Buzz"],"Croak","💬"),
      choice("project","Look at your ___ to help you answer the question.",["project","lunch box","shoes"],"project","📒"),
      choice("module","Module Wrap-Up · Module: ___",["Communication","Plants","Weather"],"Communication","📢")
    ],"Module Wrap-Up (page 115): "+FROG+" Look at your project to help you answer the question. Module: Communication.",{readingId:"wrap"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-24-science",
    uploadDate:"2026-12-24",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"24/12/2026 · Unit 2 Module 2 · STEM Module Project: Presentation · Module Wrap-Up",scoreByField:true,
      groups:groupsOf([["STEM Module Project","Design a Seed That Travels · Presentation",1],["Module Wrap-Up","Rediscover the Phenomenon · page 115",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-2412","Remember — Science",[
          "📅 Class Diary: 24/12/2026",
          "(24/12) STEM Module Project: Design a Seed That Travels — Presentation. A farmer wants to design a way to spread seeds across a farm.",
          "(24/12) Seeds travel by air, water and animals. Sample materials: construction paper, glue, tissue paper, tape.",
          "(24/12) Module Wrap-Up: What do you think this frog is doing? "+FROG,
          "(24/12) Module: Communication."
        ],"Unit 2 Module 2 · Module Wrap-Up"),
        {id:"seed",title:"Design a Seed That Travels",byline:"STEM Module Project · Science Book page 87 · Class Diary 18/12–24/12",mode:"reference",images:[IMG("sci-seed-project")],
          text:"A farmer wants to design a way to spread seeds across a farm. Use what you have learned. Design a model seed to help the farmer.\n1. List three ways seeds travel.\n2. Circle how your seed will travel.\n3. Draw your seed on the next page.\n4. List the materials you will need.\n5. Build and test your design.\n6. MATH Connection: Measure how far your seed travels."},
        {id:"wrap",title:"Module Wrap-Up · Rediscover the Phenomenon",byline:"Science Book page 115 · Module: Communication",mode:"reference",images:[IMG("sci-wrapup")],
          text:"What do you think this frog is doing? Draw or write your answer.\nLook at your project to help you answer the question."}
      ]}
  });

  // ───────────────────────── MATH · Homework check 14-6 · Lesson 53 ─────────────────────────
  const SRC="Source: Class Diary 24/12/2026";
  const CUBES=[["pink","56"],["green","42"],["blue","31"]];
  const cubeTable=ask=>({kind:"table",head:["Container","Cubes"],rows:CUBES.map(([c,n])=>[c,c===ask?"?":n])});
  const ORDER=["the pink container","the green container","the blue container"];
  const MATH_Q=[
    math("Homework check · Workbook 14-6 · Understanding Perimeter",`${SRC} · Workbook 14-6. Count how many inches around each shape.`,[
      fill("p1","1. ___ inches","14","📐"),
      fill("p2","2. ___ inches","16","📐"),
      fixed("p3","3. The sides of this triangle are all equal. The perimeter of this triangle is 6 inches. How long is each side?",["18 inches","6 inches","3 inches","2 inches"],"2 inches","🔺"),
      vis(fill("p3b","Check: ___ + 2 + 2 = 6 inches","2","➕"),{kind:"row",items:["?","text:+","text:2","text:+","text:2","text:=","text:6"]})
    ],"1. 14 inches · 2. 16 inches · 3. Each side is 2 inches: 2 + 2 + 2 = 6 inches.",{readingId:"wb146"}),
    math("Lesson 53 · Which container holds the most?",`${SRC} · Lesson 53 slides. Which container holds the most? Which holds the least?`,[
      choice("most","I think this one holds the most. Which container holds the most?",ORDER,"the pink container","🩷"),
      choice("least","Which container holds the least?",ORDER,"the blue container","💙"),
      choice("less","The blue container is taller, but it holds ___ than the green container.",["less","more","the same"],"less","📏"),
      choice("taller","Does a taller container always hold more?",["No. The blue container is taller, but it holds less.","Yes. Taller always holds more."],"No. The blue container is taller, but it holds less.","🤔"),
      choice("check","You can check by filling each with ___.",["cubes","water bottles","pencils"],"cubes","🧊")
    ],"The pink container holds the most. The blue container is taller, but it holds less than the green container. The blue container holds the least. You can check by filling each with cubes.",{readingId:"l53"}),
    math("Lesson 53 · Check with cubes",`${SRC} · Lesson 53 slides. The containers are filled with cubes.`,[
      vis(fill("c56","The pink container holds ___ cubes.","56"),cubeTable("pink")),
      vis(fill("c42","The green container holds ___ cubes.","42"),cubeTable("green")),
      vis(fill("c31","The blue container holds ___ cubes.","31"),cubeTable("blue")),
      fixed("o1","Put the containers in order from holds the most to holds the least. What is FIRST?",ORDER,"the pink container","1️⃣"),
      fixed("o2","What is NEXT?",ORDER,"the green container","2️⃣"),
      fixed("o3","What is LAST (holds the least)?",ORDER,"the blue container","3️⃣"),
      vis(choice("big","56 cubes · 42 cubes · 31 cubes. Which number shows the container that holds the most?",["56","42","31"],"56"),{kind:"row",items:["text:56","text:42","text:31"]})
    ],"56 cubes (most) · 42 cubes · 31 cubes (least). The containers are in order from holds the most to holds the least: pink, green, blue.",{readingId:"l53"})
  ];
  registerQuiz({
    id:"math-lesson-53-capacity",
    uploadDate:"2026-12-24",
    subjectKey:"math",
    title:"Math – Lesson 53",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"24/12/2026 · Homework check 14-6 Understanding Perimeter · Lesson 53: Which container holds the most?",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook 14-6 · Understanding Perimeter",1],["Lesson 53","Holds the most · holds the least",2]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-2412","Remember — Math",[
          "📅 Class Diary: 24/12/2026",
          "(24/12) Homework check · Understanding Perimeter: Count how many inches around each shape. 1. 14 inches · 2. 16 inches.",
          "(24/12) The sides of this triangle are all equal. The perimeter is 6 inches. Each side is 2 inches.",
          "(24/12 · L53) Which container holds the most? Which holds the least? The blue container is taller, but it holds less than the green container.",
          "(24/12 · L53) [table:Container|Cubes] You can check by filling each with cubes ¦ pink = 56 cubes (most) ¦ green = 42 cubes ¦ blue = 31 cubes (least)",
          "(24/12) Homework: Workbook, lesson 53, page 56."
        ],"Lesson 53"),
        {id:"wb146",title:"Understanding Perimeter",byline:"Homework check · Workbook 14-6 · Class Diary 24/12",mode:"reference",images:[IMG("math-wb-14-6")],text:"Count how many inches around each shape.\n3. The sides of this triangle are all equal. The perimeter of this triangle is 6 inches. How long is each side?"},
        {id:"l53",title:"Lesson 53 · Which container holds the most?",byline:"Lesson 53 slides · Class Diary 24/12",mode:"reference",images:[IMG("math-l53-1"),IMG("math-l53-2")],text:"Which container holds the most? Which holds the least?\nThe blue container is taller, but it holds less than the green container.\nThe containers are in order from holds the most to holds the least. You can check by filling each with cubes."}
      ]}
  });

  // ───────────────────────── LANGUAGE ARTS · Unit 3 Week 2 ─────────────────────────
  const HFW=["green","grow","pretty","should","together","water"];
  const RF="Realistic fiction stories are made-up stories that have characters, settings, and events that could happen in real life.";
  const PLAY="A play is a story intended to be performed. It often has a narrator telling the story, and a setting. It has dialogue spoken by each character.";
  const SENS="Sensory details add information to your writing. They can tell how something looks, feels, sounds, smells, or tastes.";
  const BME=["The family plant some seeds.","They see the mystery vine. They take the pumpkins from the vine.","They make pumpkin pie and bread, and want to plant another vine next spring."];
  const LONG=[["will","slide","slid","slide"],["nine","his","nip","nine"],["fin","pin","fine","fine"],["bit","lick","bite","bite"],["pine","pin","dip","pine"]];
  const LA_Q=[
    la("Homework check · Practice Book 179 · Long i: i_e","The word rid has a short i sound. Add e to the end to make ride. The i_e spelling stands for the long i sound you hear in ride.",[
      choice("ride","rid + e = ___",["ride","red","rod"],"ride","🚲"),
      choice("rule","The i_e spelling stands for the ___ i sound.",["long","short","silent"],"long","🔤"),
      ...[["smile","😊"],["kite","🪁"],["dime","🪙"],["bike","🚲"]].map(([w,icon],i)=>select("w"+w,`${i+1}. Look at the picture: ${icon} — which word names it?`,["smile","dime","kite","bike"],w,icon))
    ],"rid → ride: the i_e spelling stands for the long i sound. 1. smile · 2. kite · 3. dime · 4. bike.",{readingId:"pb179"}),
    la("Homework check · Practice Book 180 · Long i","A. Read the words. Choose the word that has the long i sound.",[
      ...LONG.map(([a,b,c,ans],i)=>fixed("l"+ans,`${i+1}. ${a} · ${b} · ${c}`,[a,b,c],ans,"🔍")),
      choice("quit","B. Add one letter: quit → ___",["quite","quiet","quilt"],"quite","➕"),
      choice("rip","B. Add one letter: rip → ___",["ripe","trip","rips"],"ripe","➕")
    ],"Long i words: slide · nine · fine · bite · pine. Add e: quit → quite · rip → ripe.",{readingId:"pb180"}),
    la("Listening Comprehension · Big Book · Mystery Vine","Essential question: How do plants change as they grow? Listen and read along with the story “Mystery Vine”.",[
      choice("genre","What is the genre of “Mystery Vine”?",["Realistic Fiction","Play","Fantasy"],"Realistic Fiction","📖"),
      choice("rf","Realistic fiction stories are made-up stories that have characters, settings, and events that could happen in ___.",["real life","a dream","outer space"],"real life","🌍"),
      choice("spring","Last spring the family planted lots of ___.",["seeds","trees","rocks"],"seeds","🌱"),
      choice("first","In the garden, what came first?",["lettuce and peas","pumpkins","jack-o’-lanterns"],"lettuce and peas","🥬"),
      choice("blossom","The vine grew on, and overnight came ___ blossoms, big and bright.",["yellow","blue","black"],"yellow","🌼"),
      choice("fall","Fall is here. Surprise! The Mystery Vine is growing ___.",["pumpkins","carrots","radishes"],"pumpkins","🎃"),
      choice("save","“We roast the seeds, but I save mine…” to plant another ___.",["Mystery Vine","tomato plant","sunflower"],"Mystery Vine","💛")
    ],"Mystery Vine is realistic fiction. Last spring the family planted lots of seeds. First came lettuce and peas. The vine grew yellow blossoms. In the fall, the Mystery Vine was growing pumpkins! They made pumpkin breads and pies, and saved seeds to plant another Mystery Vine.",{readingId:"vine"}),
    la("Retell the story · Beginning, Middle, End","Retell “Mystery Vine”.",[
      fixed("b","BEGINNING: What happens FIRST?",BME,BME[0],"1️⃣"),
      fixed("m","MIDDLE: What happens NEXT?",BME,BME[1],"2️⃣"),
      fixed("e","END: What happens LAST?",BME,BME[2],"3️⃣")
    ],"BEGINNING: "+BME[0]+" MIDDLE: "+BME[1]+" END: "+BME[2],{readingId:"retell"}),
    la("High-frequency words","Read the example sentences. Choose the missing word.",[
      select("h1","My new bike is ___ and white.",HFW,"green","🚲"),
      select("h2","The grass will ___.",HFW,"grow","🌱"),
      select("h3","This is a ___ dress.",HFW,"pretty","👗"),
      select("h4","When ___ I come to see you?",HFW,"should","🙋"),
      select("h5","We can play ___.",HFW,"together","🤝"),
      select("h6","Do you want a drink of ___?",HFW,"water","💧")
    ],"My new bike is green and white. The grass will grow. This is a pretty dress. When should I come to see you? We can play together. Do you want a drink of water?",{readingId:"hfw",wordBank:HFW}),
    la("High-frequency words · Notebook","Choose the correct high frequency word to complete the sentence. Write it in your notebook.",[
      select("n1","1. The frog is ___.",HFW,"green","🐸"),
      select("n2","2. We play ___ at break time.",HFW,"together","⚽"),
      select("n3","3. Fish swim in the ___.",HFW,"water","🐟"),
      select("n4","4. Plants need sun to ___.",HFW,"grow","☀️"),
      select("n5","5. The flower is very ___.",HFW,"pretty","🌸"),
      select("n6","6. You ___ wash your hands.",HFW,"should","🧼")
    ],"1. The frog is green. 2. We play together at break time. 3. Fish swim in the water. 4. Plants need sun to grow. 5. The flower is very pretty. 6. You should wash your hands.",{readingId:"hfwnb",wordBank:HFW}),
    la("Shared Read · Time to Plant!","Read the play “Time to Plant!” (RWC Book, page 48). Watch the video.",[
      choice("genre","What is the genre of “Time to Plant!”?",["Play","Realistic Fiction","Poem"],"Play","🎭"),
      choice("beth","Who says: “Dad, can we plant a garden?”",["Beth","Mike","Gramps"],"Beth","👧"),
      choice("gramps","What does Gramps say?",["We can plant vegetables.","Yes! That will be fine!","Yum! Let’s do it together."],"We can plant vegetables.","👴"),
      select("mike","Mike: “Yum! Let’s do it ___.”",HFW,"together","🤝"),
      choice("seeds","“I will drop in ___ seeds.”",["five","two","ten"],"five","🌱"),
      choice("made","Sun and water made them ___.",["grow","sleep","fall"],"grow","☀️"),
      choice("all","They pick piles and piles. Yikes, that’s a lot! What do they do?",["They give bags of vegetables away.","They throw the vegetables away.","They eat them all."],"They give bags of vegetables away.","🛍️")
    ],"Beth: Dad, can we plant a garden? Dad: Yes! That will be fine! Gramps: We can plant vegetables. Mike: Yum! Let’s do it together. I will drop in five seeds. Sun and water made them grow. They pick piles and piles — they can’t eat them all, so they give bags of vegetables away: “This bag is for you.” “They are such pretty vegetables.”",{readingId:"plant"}),
    la("Genre: Play","Look at the Shared Read slides. Answer the questions.",[
      choice("play","A play is a story intended to be ___.",["performed","painted","sung only"],"performed","🎭"),
      choice("cast","The ___ is all of the characters that are going to be in the story.",["cast","narrator","setting"],"cast","👥"),
      choice("narr","The ‘narrator’ is the ___ of the person telling the story.",["voice","picture","name"],"voice","🎙️"),
      choice("bold","We can see the characters’ names in bold. That means that they are going to say the line. This is called ___.",["dialogue","setting","a title"],"dialogue","💬"),
      multi("who","Who is in the cast of “Time to Plant!”? Choose 4.",["Beth","Mike","Gramps","Dad","Curly"],["Beth","Mike","Gramps","Dad"],"🧑‍🌾")
    ],PLAY+" The cast is all of the characters that are going to be in the story. The narrator is the voice of the person telling the story. The names in bold say the line: this is called dialogue.",{readingId:"playgenre"}),
    la("Writing Practice · Write Sentences","RWC Book, pages 58 and 59. Talk about the foods that Beth and Mike grow.",[
      choice("spinach","“If I had a garden, I would grow ___.”",["spinach","pumpkins","apples"],"spinach","🥬"),
      multi("sens","“Spinach is green and tastes yummy.” Which words are sensory details? Choose 2.",["green","yummy","Spinach","is"],["green","yummy"],"👅"),
      choice("trait","Writing Trait: Sensory details add information to your writing. They can tell how something looks, feels, sounds, smells, or ___.",["tastes","costs","weighs"],"tastes","✍️"),
      choice("i","Writing Skill: Remember, the word I is always ___.",["capitalized","small","underlined"],"capitalized","🔠"),
      multi("model","“If I had a garden, I would grow carrots. Carrots are orange and taste yummy.” Sensory details? Choose 2.",["orange","yummy","garden","grow"],["orange","yummy"],"🥕"),
      free("mine","Write sentences about what you would grow. Use sensory details.","✏️")
    ],"If I had a garden, I would grow spinach. Spinach is green and tastes yummy. Sensory details: green, yummy. Example: If I had a garden, I would grow carrots. Carrots are orange and taste yummy. "+SENS+" Remember, the word I is always capitalized.",{readingId:"write"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-24-language",
    uploadDate:"2026-12-24",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"24/12/2026 · Unit 3 Week 2 · Long i (i_e) · Big Book: Mystery Vine · HFW green, grow, pretty, should, together, water · Shared Read: Time to Plant! · Writing Practice",scoreByField:true,
      groups:groupsOf([["Homework check","Practice Book 179–180 · long i",2],["Big Book","Mystery Vine · Realistic Fiction · Retell",2],["High-frequency words","examples · notebook",2],["Shared Read","Time to Plant! · Genre: Play",2],["Writing Practice","RWC pages 58–59",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-2412","Remember — Language Arts",[
          "📅 Class Diary: 24/12/2026",
          "(24/12) Long i: The word rid has a short i sound. Add e to the end to make ride. The i_e spelling stands for the long i sound you hear in ride.",
          "(24/12) Essential question: How do plants change as they grow?",
          "(24/12) Big Book: Mystery Vine.",
          "Realistic Fiction: "+RF,
          "(24/12) [table:Retell|Mystery Vine] Beginning, Middle, End ¦ BEGINNING = "+BME[0]+" ¦ MIDDLE = "+BME[1]+" ¦ END = "+BME[2],
          "(24/12) High-frequency words: green · grow · pretty · should · together · water",
          "Example: My new bike is green and white. The grass will grow. This is a pretty dress. When should I come to see you? We can play together. Do you want a drink of water?",
          "(24/12) Shared Read: Time to Plant! (RWC Book, page 48).",
          "Play: "+PLAY,
          "(24/12) The cast is all of the characters that are going to be in the story. The ‘narrator’ is the voice of the person telling the story. Names in bold say the line: this is called dialogue.",
          "Writing Trait: "+SENS,
          "Writing Skill: Remember, the word I is always capitalized.",
          "(24/12) Homework: Practice Book, pages 184 and 187. Review today’s new lesson carefully."
        ],"Unit 3 Week 2"),
        {id:"pb179",title:"Long i: i_e",byline:"Homework check · Practice Book page 179",mode:"reference",images:[IMG("la-pb179")],text:"The word rid has a short i sound. Add e to the end to make ride. The i_e spelling stands for the long i sound you hear in ride.\nA. Read the words in the box. Listen for the long i sound. Write the word that names each picture: smile · dime · kite · bike"},
        {id:"pb180",title:"Long i",byline:"Homework check · Practice Book page 180",mode:"reference",images:[IMG("la-pb180")],text:"A. Read the words. Circle the word that has the long i sound. Write the word on the line.\nB. Add one letter to make a new word. Then write the word."},
        {id:"vine",title:"Mystery Vine",byline:"Literature Big Book · Realistic Fiction · Class Diary 24/12",mode:"reference",images:[IMG("la-vine-cover")],text:"Essential question: How do plants change as they grow?\n"+RF},
        {id:"retell",title:"Retell the story",byline:"Beginning, Middle, End · Mystery Vine",mode:"reference",images:[IMG("la-retell")],text:BME.map((t,i)=>`${["BEGINNING","MIDDLE","END"][i]}: ${t}`).join("\n")},
        {id:"hfw",title:"High-frequency words",byline:"Class Diary 24/12",mode:"reference",images:[IMG("la-hfw")],text:"My new bike is green and white.\nThe grass will grow.\nThis is a pretty dress.\nWhen should I come to see you?\nWe can play together.\nDo you want a drink of water?"},
        {id:"hfwnb",title:"High Frequency Words · Notebook",byline:"Take out the notebook and copy · 24/12/2026",mode:"reference",images:[IMG("la-hfw-notebook")],text:"Choose the correct high frequency word to complete the sentence. Write it in your notebook."},
        {id:"plant",title:"Time to Plant!",byline:"Shared Read · RWC Book page 48 · Genre: Play",mode:"reference",images:[IMG("la-time-to-plant"),IMG("la-shared-dialogue")],text:"Essential question: How do plants change as they grow?\nRead to find out what happens when it is time to plant."},
        {id:"playgenre",title:"Genre: Play",byline:"Shared Read slides · Class Diary 24/12",mode:"reference",images:[IMG("la-shared-cast"),IMG("la-shared-dialogue")],text:PLAY+"\nThe cast is all of the characters that are going to be in the story.\nThe ‘narrator’ is the voice of the person telling the story.\nWe can see the characters’ names in bold. That means that they are going to say the line. This is called dialogue."},
        {id:"write",title:"Writing Practice · Write Sentences",byline:"RWC Book pages 58–59",mode:"reference",images:[IMG("la-writing-58"),IMG("la-writing-59")],text:"Talk about the foods that Beth and Mike grow.\nListen: If I had a garden, I would grow spinach. Spinach is green and tastes yummy.\nUnderline the sensory details. Circle the word “I”.\nWrite sentences about what you would grow. Use sensory details."},
        bonus("bonus-la-2412",[
          {label:"Big Book: Mystery Vine (Google Drive)",url:"https://drive.google.com/file/d/1d2lojBup7yNLCgR9YAVJpgmcoHoLluwn/view?usp=drive_link"},
          {label:"Video: Time to Plant!",url:"https://www.youtube.com/watch?v=pTDPAQoxXRU"},
          {label:"Video: Plays for Kids",url:"https://youtu.be/DM45oSN-HGc"}
        ])
      ]}
  });
})();
