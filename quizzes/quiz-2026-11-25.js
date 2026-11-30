// Quiz 25/11/2026 — Class Diary 25/11/2026 + nội dung các link trong diary.
// Language Arts: Unit 2 Week 5 · High-frequency words around, by, many, place, walk (Example + Notebook) · Structural Analysis: Plural Nouns with -es ·
//   Shared Read “Which Way on the Map?” (RWC 150–151) · Writing Practice (RWC 160–161: supporting details, proper nouns).
//   Link: video uQwlDUAQY6g, ng-ujm2Ugxs · Baamboozle 374315 · Liveworksheets 47664 → bonus 96–98 trong bonus-links.js.
// Wellbeing: Unit 1.5 Lesson 3 Rules rule! (Why do we need rules? · Class Chaos · Silly Rules · Wellbeing Book page 37).
// Math: Lesson 43 Counting by 10s to 100 · Lesson 44 Even and odd (slide; dạng linh động: hàng chục vẽ bằng counters, ten-frame, tapframe theo cặp).
// Science: Unit 2 Module 2 · Lesson 1 Animal Communication (Vocabulary communicate, sound, vibrate, volume · Science Probe page 77 · Sea Lions).
// Ảnh: web/assets/2026-11-25/ (web/_reference/tao_anh_2026-11-17_27.py).
(()=>{
  const IMG=name=>`assets/2026-11-25/${name}.webp`;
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
  const bonus=(id,links,day="25/11")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const HFW=["around","by","many","place","walk"];
  const ES="Add the ending -es to naming words that end in ss, z, x, sh, and ch to make them mean “more than one.” dish + es = dishes";
  const MODEL="My city has a post office, Mark’s Food Store and a big, beautiful park!";
  // Shared Read “Which Way on the Map?”: chữ truyện chép nguyên văn từ trang sách trong video ng-ujm2Ugxs (RWC Unit 2 Week 5).
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const WW=["Mitch and Steph live in a big town. There is a lot to see. Let’s walk around with them.","This is the town on a map. It shows each place in town.",
    "This place has red bricks. Many children go here. Mitch and Steph go here, too. Which place is this? Can you spot it on the map?",
    "This place is by a lake. People chat on benches. Mitch and Steph will run and play catch. It is such fun! Which place is this? Can you spot it on the map?",
    "This place has a big box. Mitch and Steph stop and get stamps. They drop a letter in the big box. Which place is this? Can you spot it on the map?",
    "Where can Mitch and Steph get lunch? Check the map!"];
  const PLACES=["the school","the park","the post office"];
  const STORY={text:WW.join("\n\n"),
    lines:["Mitch and Steph live in a big town. The map shows each place in town.","Red bricks, many children → the school · By a lake, benches, play catch → the park · A big box, stamps, a letter → the post office"],
    cards:[
      la("Shared Read · Which Way on the Map?","Read the story. Read to find out about where the two children go.",[
        choice("who","Who lives in a big town?",["Mitch and Steph","Phil and Phin","Chad and Mitch"],"Mitch and Steph","👫"),
        choice("map","“This is the town on a map.” What does the map show?",["each place in town","the weather","a story about animals"],"each place in town","🗺️"),
        select("school","“This place has red bricks. Many children go here.” Which place is this?",PLACES,"the school","🏫"),
        select("park","“This place is by a lake. People chat on benches.” Which place is this?",PLACES,"the park","🏞️"),
        select("post","“This place has a big box. Mitch and Steph stop and get stamps.” Which place is this?",PLACES,"the post office","🏤"),
        fixed("last","What do Mitch and Steph look for LAST?",["a place to get lunch","the school","the park"],"a place to get lunch","🍱")
      ],"Mitch and Steph live in a big town. The map shows each place in town. Red bricks, many children go here → the school. By a lake, people chat on benches, they play catch → the park. A big box, stamps, a letter → the post office. Last: Where can Mitch and Steph get lunch? Check the map!",{readingId:"whichway"}),
      la("Shared Read · Find Text Evidence","Which Way on the Map? (Reading and Writing Companion)",[
        choice("wh","Circle and read aloud the word with the wh sound as in when: “Which place is this?”",["Which","place","this"],"Which","🔎"),
        choice("tch","Which word has the same tch sound as catch: “Mitch and Steph go here, too.”",["Mitch","Steph","here"],"Mitch","🧤"),
        choice("hfw","Underline and read aloud the word walk: “Let’s ___ around with them.”",["walk","run","swim"],"walk","🚶"),
        choice("genre","The story uses photos and a map of a real town to give facts about real places. "+GENRE_HINT+" What is the genre?",["Nonfiction","Fantasy","Realistic fiction"],"Nonfiction","📘")
      ],"Which (wh as in when) · Mitch, catch (tch) · walk, around, place, by (high-frequency words). The genre is nonfiction: it gives facts about real places and uses maps.",{readingId:"whichway"})
    ]};
  const LA_Q=[
    {...la("High-Frequency Words · around, by, many, place, walk","Example sentences from class. Choose the missing word.",[
      select("e-around","The top spins ___.",HFW,"around","🌀"),
      select("e-by","I sat ___ Chad at lunch.",HFW,"by","🍱"),
      select("e-many","___ kids like to run.",HFW,"many","🏃"),
      select("e-place","This is a good ___ to sit.",HFW,"place","🪑"),
      select("e-walk","___ with me.",HFW,"walk","🚶")
    ],"The top spins around. · I sat by Chad at lunch. · Many kids like to run. · This is a good place to sit. · Walk with me."),wordBank:HFW},
    {...la("High-Frequency Words · Notebook 25/11","Write the high-frequency word that makes the sentence make sense.",[
      select("n-walk","I can ___ to school.",HFW,"walk","🏫"),
      select("n-place","My bed is a cozy ___ to sleep.",HFW,"place","🛏️"),
      select("n-by","The cat sits ___ the door.",HFW,"by","🐈"),
      select("n-many","We see ___ stars at night.",HFW,"many","⭐"),
      select("n-around","The dog runs ___ the tree.",HFW,"around","🐕")
    ],"I can walk to school. · My bed is a cozy place to sleep. · The cat sits by the door. · We see many stars at night. · The dog runs around the tree.",{readingId:"hfw"}),wordBank:HFW},
    la("Structural Analysis · Plural Nouns with -es",ES,[
      choice("more","Adding -es to a naming word makes it mean ___.",["more than one","only one","the past"],"more than one","➕"),
      multi("ends","Add -es to naming words that end in… Choose 5.",["ss","z","x","sh","ch","t","p"],["ss","z","x","sh","ch"],"🔤"),
      fill("dishes","dish + es = ___","dishes","🍽️"),
      choice("box","One box. Three ___.",["boxes","boxs","box"],"boxes","📦"),
      choice("bus","One bus. Many ___.",["buses","bus","buss"],"buses","🚌"),
      choice("dress","One dress. Many ___.",["dresses","dresss","dress"],"dresses","👗"),
      multi("needs","Which naming words need -es to mean “more than one”? Choose 3.",["dish","box","dress","cat","pen","map"],["dish","box","dress"],"✅")
    ],ES+". box → boxes · bus → buses · dress → dresses. cat, pen, map just add -s."),
    ...STORY.cards,
    la("Writing Practice · Write a Sentence","Reading and Writing Practice Book, pages 160 and 161. Listen to this sentence about a neighborhood: “"+MODEL+"”",[
      choice("walk","Talk about where Mitch and Steph go on their ___.",["walk","bus","boat"],"walk","🚶"),
      choice("proper","Which is the proper noun in the sentence?",["Mark’s Food Store","post office","park"],"Mark’s Food Store","🏪"),
      multi("details","Underline the supporting details. Choose 3.",["a post office","Mark’s Food Store","a big, beautiful park","My city has"],["a post office","Mark’s Food Store","a big, beautiful park"],"✏️"),
      choice("trait","Writing Trait: Supporting details give ___ about the main topic.",["more information","a funny picture","a new title"],"more information","💡"),
      choice("capital","Writing Skill: Remember, proper nouns always begin with ___.",["capital letters","small letters","numbers"],"capital letters","🔠"),
      free("write","Write a sentence about a place in your neighborhood. Use supporting details. Try to use a proper noun.","📝")
    ],"“"+MODEL+"” The supporting details are a post office, Mark’s Food Store and a big, beautiful park. Supporting details give more information about the main topic. Mark’s Food Store is a proper noun. Remember, proper nouns always begin with capital letters.",{readingId:"writing"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-25-language",
    uploadDate:"2026-11-25",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"25/11/2026 · Unit 2 Week 5 · around, by, many, place, walk · Plural nouns with -es · Which Way on the Map? · Supporting details",scoreByField:true,
      groups:groupsOf([["High-Frequency Words","around · by · many · place · walk",2],["Structural Analysis","Plural nouns with -es",1],...(STORY.cards.length?[["Shared Read","Which Way on the Map? · RWC 150",STORY.cards.length]]:[]),["Writing Practice","Supporting details · proper nouns · RWC 160–161",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-2511","Remember — Language Arts",[
          "📅 Class Diary: 25/11/2026",
          "(25/11) Re-introduce the Essential Question: "+EQ,
          "(25/11) High-frequency words: around · by · many · place · walk",
          "(25/11) Example: The top spins around. · I sat by Chad at lunch. · Many kids like to run. · This is a good place to sit. · Walk with me.",
          "(25/11) Plural Nouns with -es: "+ES,
          "(25/11) Read the story “Which Way on the Map?” (Reading and Writing Companion Book, page 150). Genre: Nonfiction.",
          ...STORY.lines.map(l=>"(25/11) "+l),
          "(25/11) Writing Practice: "+MODEL,
          "(25/11) Writing Trait: Supporting details give more information about the main topic.",
          "(25/11) Writing Skill: Remember, proper nouns always begin with capital letters.",
          "(25/11) Homework: Practice Book, pages 147 and 155."
        ],"Unit 2 Week 5"),
        {id:"hfw",title:"High Frequency Words 25/11/2026",byline:"Notebook · Class Diary 25/11",mode:"reference",images:[IMG("la-hfw-notebook")],text:"around · by · many · place · walk\n1) I can ___ to school.\n2) My bed is a cozy ___ to sleep.\n3) The cat sits by the door.\n4) We see ___ stars at night.\n5) The dog runs ___ the tree."},
        {id:"whichway",title:"Which Way on the Map?",byline:"Shared Read · Reading and Writing Companion pages 150–151 · Genre: Nonfiction",mode:"reference",images:[IMG("la-which-way")],
          text:"My Goal: I can read and understand a nonfiction text.\nFind Text Evidence: Read to find out about where the two children go. Circle and read aloud the word with the wh sound as in when."+(STORY.text?"\n\n"+STORY.text:"")},
        {id:"writing",title:"Writing Practice · Write a Sentence",byline:"Reading and Writing Practice Book pages 160–161",mode:"reference",images:[IMG("la-rwc-160"),IMG("la-rwc-161")],
          text:"Talk about where Mitch and Steph go on their walk.\nListen to this sentence about a neighborhood: "+MODEL+"\nUnderline supporting details. Circle the proper noun.\nWriting Trait: Supporting details give more information about the main topic.\nTalk about a place in your neighborhood. Write a sentence about a place in your neighborhood. Use supporting details. Try to use a proper noun.\nWriting Skill: Remember, proper nouns always begin with capital letters."},
        bonus("bonus-la-2511",[
          {label:"Video: Irregular Plural Nouns (Superlexia)",url:"https://youtu.be/uQwlDUAQY6g"},
          {label:"Worksheet: Irregular plurals (Liveworksheets)",url:"https://www.liveworksheets.com/worksheet/en/english-second-language-esl/47664"},
          {label:"Game: Irregular Plural Nouns (Baamboozle)",url:"https://www.baamboozle.com/game/374315"},
          {label:"Video: Which Way on the Map?",url:"https://www.youtube.com/watch?v=ng-ujm2Ugxs"}
        ])
      ]}
  });

  // ───────────────────────── WELLBEING · Unit 1.5 · Lesson 3 Rules rule! ─────────────────────────
  const KEEP=["safe","happy","kind","learning"],SILLY=["Wear socks on your hands!","Only hop like a bunny!","Sing your answers loudly!"];
  const WB_Q=[
    wb("Today’s Big Question · Why do we need rules?","What rules do we normally have in class? Why do we need rules?",[
      choice("lesson","In Lesson 3 we talked about the rules we have in class, why we need rules, and silly rules. So Lesson 3 is called ___.",["Rules rule!","Our community","Falling out"],"Rules rule!","📏"),
      multi("keep","Why rules? Rules keep us… Choose 4.",[...KEEP,"hungry","sleepy"],KEEP,"🛡️"),
      choice("why","Why do we need rules?",["Rules keep us safe, happy, kind and learning.","Rules make the class noisy.","Rules are only for teachers."],"Rules keep us safe, happy, kind and learning.","🤔"),
      pic(choice("chaos","Class Chaos!! What is happening in class chaos?",["The children are jumping, shouting and throwing things. Nobody follows the rules.","The children are reading quietly.","The children are sleeping."],"The children are jumping, shouting and throwing things. Nobody follows the rules.","🌪️"),IMG("wb-class-chaos"))
    ],"Rules keep us safe, happy, kind and learning. In Class Chaos nobody follows the rules.",{readingId:"wbRules"}),
    wb("Silly Rules!","What other silly rules can you think of? Raise your hand and share!",[
      multi("silly","Which are the silly rules on the slide? Choose 3.",[...SILLY,"Raise your hand to speak.","Walk in the classroom."],SILLY,"🧦"),
      choice("hurt","Remember, your rule must be silly but not something that could cause someone to ___.",["get hurt","laugh","smile"],"get hurt","🩹"),
      multi("class","Our class silly rules in the Wellbeing Book: Choose 2.",["Sleep in class.","Dance during class.","Listen carefully.","Tidy up."],["Sleep in class.","Dance during class."],"💃")
    ],"Silly Rules: 1. Wear socks on your hands! 2. Only hop like a bunny! 3. Sing your answers loudly! Class ideas: Sleep in class. Dance during class.",{readingId:"wbSilly"}),
    wb("Wellbeing Book · page 37","Activity 5.3a Silly rules. What silly rules do you think might be fun to try out for a lesson?",[
      free("rule","Write your own silly rule.","✏️"),
      draw("poster","Draw a poster to show your silly rule.","🖍️")
    ],"Activity 5.3a Silly rules. Remember, your rule must be silly but not something that could cause someone to get hurt. Draw a poster to show your silly rule.",{readingId:"wbSilly"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-25-wellbeing",
    uploadDate:"2026-11-25",
    subjectKey:"wellbeing",
    title:"Wellbeing",
    subject:{name:"Wellbeing",icon:"💞",accent:"#e45d9c",soft:"#fff0f6",subtitle:"25/11/2026 · Unit 1.5 · Lesson 3 Rules rule! · Why do we need rules? · Silly Rules",scoreByField:true,
      groups:groupsOf([["Why do we need rules?","Rules keep us safe, happy, kind, learning",1],["Silly Rules!","What other silly rules can you think of?",1],["Wellbeing Book","page 37 · Activity 5.3a",1]]),
      questions:WB_Q,
      readings:[
        notes("notes-wb-2511","Remember — Wellbeing",[
          "📅 Class Diary: 25/11/2026",
          "(25/11) Unit 1.5 · Lesson 3: Rules rule!",
          "(25/11) Today’s Big Question: What rules do we normally have in class? Why do we need rules?",
          "(25/11) Why rules? Rules keep us… safe · happy · kind · learning",
          "(25/11) Silly Rules: Wear socks on your hands! · Only hop like a bunny! · Sing your answers loudly!",
          "(25/11) Activity 5.3a Silly rules: your rule must be silly but not something that could cause someone to get hurt.",
          "(25/11) Homework: Complete the Wellbeing Book, page 37 (if you haven’t finished yet)."
        ],"Unit 1.5"),
        {id:"wbRules",title:"Why do we need rules?",byline:"Wellbeing · Unit 1.5 Lesson 3",mode:"reference",images:[IMG("wb-rules-keep-us"),IMG("wb-class-chaos")],text:"What rules do we normally have in class?\nWhy do we need rules?\nRules keep us… safe · happy · kind · learning\nClass Chaos!! What is happening in class chaos?"},
        {id:"wbSilly",title:"Silly Rules! · Wellbeing Book page 37",byline:"Activity 5.3a Silly rules",mode:"reference",images:[IMG("wb-silly-rules")],text:"1. Wear socks on your hands! 2. Only hop like a bunny! 3. Sing your answers loudly!\nWhat silly rules do you think might be fun to try out for a lesson?\nRemember, your rule must be silly but not something that could cause someone to get hurt.\nDraw a poster to show your silly rule below.\nSleep in class. · Dance during class."}
      ]}
  });

  // ───────────────────────── MATH · Lesson 43 Counting by 10s · Lesson 44 Even and Odd ─────────────────────────
  // Dạng linh động: mỗi hàng 10 chấm = 1 chục (counters), bảng ô “?”, ten-frame chẵn/lẻ, tapframe xếp cặp (2 cột).
  const vis=(field,visual)=>({...field,visual});
  const tens=n=>({kind:"counters",cols:10,rows:Array.from({length:n},()=>["yellow",10])});
  const TEN=(n,color="red")=>({kind:"tenframe",n,color});
  const EO=["even","odd"];
  const SRC43="Source: Lesson 43 slides (Class Diary 25/11/2026)",SRC44="Source: Lesson 44 slides (Class Diary 25/11/2026)";
  const MATH_Q=[
    math("Lesson 43 · Let’s count by 10s",`${SRC43}. 1 ten = 10 (ten) · 2 tens = 20 (twenty) … 10 tens = 100 (one hundred).`,[
      fill("t3","3 tens = ___","30","🔟"),
      fill("t5","5 tens = ___","50","🔟"),
      fill("t8","8 tens = ___","80","🔟"),
      fill("t10","10 tens = ___","100","💯"),
      select("w40","40 is read ___.",["forty","fourteen","four"],"forty","🗣️"),
      select("w70","70 is read ___.",["seventy","seventeen","seven"],"seventy","🗣️"),
      select("w90","90 is read ___.",["ninety","nineteen","nine"],"ninety","🗣️"),
      select("w100","100 is read ___.",["one hundred","ten","one thousand"],"one hundred","🗣️")
    ],"3 tens = 30 (thirty) · 5 tens = 50 (fifty) · 8 tens = 80 (eighty) · 10 tens = 100 (one hundred) · 40 forty · 70 seventy · 90 ninety.",{readingId:"l43"}),
    math("Lesson 43 · Count the tens",`${SRC43} · new question types. Each row has 10 dots = 1 ten.`,[
      vis(fill("c4","How many tens? Then how many dots in all? 4 tens = ___","40"),tens(4)),
      vis(fill("c6","6 tens = ___","60"),tens(6)),
      vis(fill("c2","2 tens = ___","20"),tens(2)),
      vis(fill("next","Count by 10s: 10, 20, 30, 40, ?","50"),{kind:"table",head:["10","20","30","40","?"],rows:[["ten","twenty","thirty","forty","?"]]}),
      vis(fill("next2","Count by 10s: 60, 70, 80, ?, 100","90"),{kind:"table",head:["60","70","80","?","100"],rows:[["6 tens","7 tens","8 tens","?","10 tens"]]})
    ],"4 tens = 40 · 6 tens = 60 · 2 tens = 20. Count by 10s: 10, 20, 30, 40, 50 … 60, 70, 80, 90, 100."),
    math("Lesson 44 · Even and odd",`${SRC44}. Word Bank: even · odd · pair.`,[
      choice("pairs","A number is even when all the counters are in ___.",["pairs","a line","a circle"],"pairs","👯"),
      choice("notpair","A number is odd when one counter is not in a ___.",["pair","box","row"],"pair","🙋"),
      select("four","4 is ___.",EO,"even","4️⃣"),
      select("five","5 is ___.",EO,"odd","5️⃣"),
      choice("endeven","Even numbers end with ___.",["2, 4, 6, 8, or 0","1, 3, 5, 7, or 9"],"2, 4, 6, 8, or 0","🔚"),
      choice("endodd","Odd numbers end with ___.",["1, 3, 5, 7, or 9","2, 4, 6, 8, or 0"],"1, 3, 5, 7, or 9","🔚"),
      select("n12","12 is ___.",EO,"even","🔢"),
      select("n17","17 is ___.",EO,"odd","🔢"),
      select("n20","20 is ___.",EO,"even","🔢"),
      select("n29","29 is ___.",EO,"odd","🔢")
    ],"Numbers can be even or odd. Use a ten-frame to find out. A number is even when all of the counters are in pairs: 4 is even. A number is odd when one counter is not in a pair: 5 is odd. Even numbers end with 2, 4, 6, 8, or 0. Odd numbers end with 1, 3, 5, 7, or 9.",{readingId:"l44"}),
    math("Lesson 44 · Use a ten-frame to find out",`${SRC44} · new question types. Are all the counters in pairs?`,[
      vis(select("tf6","Even or odd?",EO,"even"),TEN(6)),
      vis(select("tf7","Even or odd?",EO,"odd"),TEN(7)),
      vis(select("tf9","Even or odd?",EO,"odd"),TEN(9)),
      vis(select("tf8","Even or odd?",EO,"even"),TEN(8)),
      {id:"pair8",label:"Show 8 counters in pairs (2 in each row).",type:"tapframe",cols:2,cells:10,answer:8,color:"red"},
      {id:"pair5",label:"Show 5 counters in pairs. Is one counter not in a pair?",type:"tapframe",cols:2,cells:10,answer:5,color:"blue"}
    ],"6 and 8 are even: all the counters are in pairs. 7 and 9 are odd: one counter is not in a pair.")
  ];
  registerQuiz({
    id:"math-lesson-43-44-tens-even-odd",
    uploadDate:"2026-11-25",
    subjectKey:"math",
    title:"Math – Lessons 43 & 44 (count by 10s · even and odd)",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"25/11/2026 · Lesson 43: Counting by 10s to 100 · Lesson 44: Even and odd numbers",scoreByField:true,
      groups:groupsOf([["Let’s count by 10s","Lesson 43 · 10 to 100",1],["Count the tens","Lesson 43 · new question types",1],["Even and odd","Lesson 44 · pairs",1],["Use a ten-frame","Lesson 44 · new question types",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-2511","Remember — Math Lessons 43 & 44",[
          "📅 Class Diary: 25/11/2026",
          "(25/11 · L43) Let’s count by 10s: 1 ten 10 ten · 2 tens 20 twenty · 3 tens 30 thirty · 4 tens 40 forty · 5 tens 50 fifty · 6 tens 60 sixty · 7 tens 70 seventy · 8 tens 80 eighty · 9 tens 90 ninety · 10 tens 100 one hundred",
          "(25/11 · L44) Numbers can be even or odd. Use a ten-frame to find out.",
          "(25/11 · L44) Even: A number is even when all the counters are in pairs. 4 is even.",
          "(25/11 · L44) Odd: A number is odd when one counter is not in a pair. 5 is odd.",
          "(25/11 · L44) Even numbers end with 2, 4, 6, 8, or 0. Odd numbers end with 1, 3, 5, 7, or 9.",
          "(25/11) Word Bank: even · odd · pair",
          "(25/11) Homework: Workbook, lesson 44, page 45."
        ],"Lessons 43–44"),
        {id:"l43",title:"Let’s count by 10s",byline:"Math · Lesson 43 slides",mode:"reference",images:[IMG("math-l43-tens-1"),IMG("math-l43-tens-2")],text:"1 ten 10 ten · 2 tens 20 twenty · 3 tens 30 thirty · 4 tens 40 forty · 5 tens 50 fifty · 6 tens 60 sixty · 7 tens 70 seventy · 8 tens 80 eighty · 9 tens 90 ninety · 10 tens 100 one hundred"},
        {id:"l44",title:"Even and odd",byline:"Math · Lesson 44 slides",mode:"reference",images:[IMG("math-l44-even-odd-1"),IMG("math-l44-even-odd-2")],text:"Numbers can be even or odd. Use a ten-frame to find out.\nA number is even when all the counters are in pairs. 4 is even.\nA number is odd when one counter is not in a pair. 5 is odd.\nEven numbers end with 2, 4, 6, 8, or 0. Odd numbers end with 1, 3, 5, 7, or 9.\nWord Bank: even · odd · pair"}
      ]}
  });

  // ───────────────────────── SCIENCE · Unit 2 Module 2 · Lesson 1 Animal Communication ─────────────────────────
  const VOC=["communicate","sound","vibrate","volume"];
  const SCI_Q=[
    {...sci("Vocabulary / Word Wall","communicate · sound · vibrate · volume",[
      select("communicate","to give information about something",VOC,"communicate","💬"),
      select("sound","a form of energy that comes from objects that vibrate",VOC,"sound","🔊"),
      select("vibrate","to move back and forth",VOC,"vibrate","〰️"),
      select("volume","how loud or soft a sound is",VOC,"volume","🎚️")
    ],"communicate: to give information about something · sound: a form of energy that comes from objects that vibrate · vibrate: to move back and forth · volume: how loud or soft a sound is."),wordBank:VOC},
    sci("Science Probe · Animals Send Messages to Communicate","Science Book, page 77. Circle the pictures that show how animals communicate.",[
      pic(choice("wolf","Look at the wolf (top left). How does it send a message?",["by sound","by light","it does not communicate"],"by sound","🐺"),IMG("sci-probe-77")),
      pic(choice("firefly","Look at the firefly (middle left). How does it send a message?",["by light","by sound","it does not communicate"],"by light","✨"),IMG("sci-probe-77")),
      choice("explain","Explain your thinking: The pictures we circled show communication by ___.",["sound, movement or light","eating and sleeping","colors of the sky"],"sound, movement or light","💡")
    ],"Explain your thinking: The pictures we circled show communication by sound, movement or light.",{readingId:"probe"}),
    sci("Lesson 1 · Animal Communication","Discover the phenomenon: What are these sea lions doing? Watch the video: Discover the Phenomenon Video: Sea Lions.",[
      choice("lesson","In Lesson 1 we learned how sea lions, wolves and fireflies send messages with sound, movement or light. So Lesson 1 is called ___.",["Animal Communication","Animal Behaviors","Different Types of Animals"],"Animal Communication","📢"),
      choice("sealions","Why do you think these animals have their mouths open?",["The animals are communicating by opening their mouths and making a loud sound.","The animals are eating fish.","The animals are sleeping."],"The animals are communicating by opening their mouths and making a loud sound.","🦭"),
      free("observe","Look at the photo. Watch the video. What do you observe? Write one thing.","👀")
    ],"Look at the photo. Watch the video. Why do you think these animals have their mouths open? The animals are communicating by opening their mouths and making a loud sound.",{readingId:"sealions"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-25-science",
    uploadDate:"2026-11-25",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"25/11/2026 · Unit 2 Module 2 · Lesson 1 Animal Communication · communicate, sound, vibrate, volume · Sea lions",scoreByField:true,
      groups:groupsOf([["Vocabulary","communicate · sound · vibrate · volume",1],["Science Probe","Animals Send Messages to Communicate",1],["Lesson 1","Animal Communication · Sea Lions",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-2511","Remember — Science",[
          "📅 Class Diary: 25/11/2026",
          "(25/11) Unit 2 Module 2 · Lesson 1: Animal Communication",
          "(25/11) Communicate: to give information about something",
          "(25/11) Sound: a form of energy that comes from objects that vibrate",
          "(25/11) Vibrate: to move back and forth",
          "(25/11) Volume: how loud or soft a sound is",
          "(25/11) Science Probe (Science Book, page 77): Animals Send Messages to Communicate. The picture we circled show communication by sound, movement or light.",
          "(25/11) Discover the phenomenon: What are these sea lions doing? The animals are communicating by opening their mouths and making a loud sound.",
          "(25/11) Homework: Review vocabulary and re-watch the video."
        ],"Unit 2 Module 2 · Lesson 1"),
        {id:"probe",title:"Animals Send Messages to Communicate",byline:"Science Probe · Science Book page 77",mode:"reference",images:[IMG("sci-probe-77")],text:"Circle the pictures that show how animals communicate.\nExplain your thinking."},
        {id:"sealions",title:"What are these sea lions doing?",byline:"Discover the Phenomenon Video: Sea Lions",mode:"reference",images:[IMG("sci-sea-lions-question")],text:"Look at the photo. Watch the video. Why do you think these animals have their mouths open? What do you observe?"}
      ]}
  });
})();
