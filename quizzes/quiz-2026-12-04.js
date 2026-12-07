// Quiz 04/12/2026 — Class Diary 04/12/2026 + nội dung các link.
// Close Reading: Listening Comprehension (nghe truyện, không có tài liệu) · Science: Test → không làm quiz.
// Language Arts: Unit 2 Week 5 · homework check Practice Book 148 + 151 (depink) · Essential Question · Plural Nouns with -es ·
//   Irregular Plural Nouns (bảng trong diary: ghép ảnh số ít → số nhiều, không lộ chữ) · Phonics: The Digraph Game.
//   Link: video lD1OaD4FBqM (Nessy · Plurals -s -es, đọc phụ đề + khung hình) → bonus 112;
//   Baamboozle 577948 (diary xếp vào Irregular Plural Nouns nhưng thật ra là game digraph TH/CH/SH/WH/PH) → bonus 102 (đã có);
//   Baamboozle 63540 "Irregular Plural Nouns" (24 câu nguyên văn, /game/63540 + ?page=2) → bonus 113;
//   TinyTap "The Digraph Game" (28 slide: bìa + 27 tranh; game.json + ảnh slide; bỏ 2 slide chim giới thiệu và slide nhân vật hoạt hình) → bonus 114.
//   Diary ghi "one woman → one women" (lỗi gõ; tranh có 4 người) → viết "one woman → four women".
// Wellbeing: Unit 1.5 · Unit reflection (Big Question: How do we work together? · key words · We learned about… · True or false? · Fill the gap ·
//   Wellbeing Book page 40 "Create your own school"). Link warm-up: video 9S5Ishxz_g8 "Know and Follow Rules" (đọc phụ đề) → bonus 115.
// Ảnh: web/assets/2026-12-04/ (web/_reference/tao_anh_2026-12-04.py).
(()=>{
  const IMG=name=>`assets/2026-12-04/${name}.webp`;
  const L="assets/mascot/academy/language.webp",W="assets/mascot/academy/success.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),wb=card(W);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="04/12")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const SPELL=["whip","whale","catch","match","chin","graph","shop","path","many","around"];
  const IRR=[["person","seven","people",["persones","peoples"],"🧑"],["tooth","three","teeth",["tooths","toothes"],"🦷"],["fish","four","fish",["fishs","fishies"],"🐟"],
    ["foot","two","feet",["foots","feets"],"🦶"],["mouse","eight","mice",["mouses","mices"],"🐭"],["deer","two","deer",["deers","deeres"],"🦌"],
    ["child","two","children",["childs","childes"],"🧒"],["woman","four","women",["womans","womens"],"👩"],["cactus","three","cacti",["cactis","cactuss"],"🌵"]];
  const IRR_TEXT=IRR.map(([s,n,p])=>`one ${s} → ${n} ${p}`).join(" · ");
  // The Digraph Game (TinyTap): [tên ảnh, từ, digraph đầu, có lựa chọn ph?]
  const DG=[["chick","chick","ch"],["thumb","thumb","th"],["whale","whale","wh"],["sheep","sheep","sh"],["cheese","cheese","ch"],["shirt","shirt","sh"],["wheel","wheel","wh"],["phone","phone","ph",1]];
  const blank=(word,dg)=>"__"+word.slice(dg.length);
  const LA_Q=[
    la("Homework check · Practice Book 148","A. Read the sentences out loud. Circle the word with wh, tch, or ph. B. Add letters to make a new word with the ending sound you hear in catch.",[
      choice("when","We like when we go to the park. Which word has wh, tch, or ph?",["when","like","park"],"when","🏞️"),
      choice("which","Which game will we play? Which word has wh, tch, or ph?",["Which","game","play"],"Which","🎲"),
      choice("phil","Phil will pick the game. Which word has wh, tch, or ph?",["Phil","pick","game"],"Phil","👦"),
      choice("catch","I can catch the ball! Which word has wh, tch, or ph?",["catch","can","ball"],"catch","⚾"),
      choice("hutch","hut + the ending sound in catch → ___",["hutch","huts","hush"],"hutch","🐰"),
      choice("patch","pat + the ending sound in catch → ___",["patch","path","pats"],"patch","🩹")
    ],"1. when (wh) 2. Which (wh) 3. Phil (ph) 4. catch (tch). B. hut → hutch · pat → patch.",{readingId:"pb148"}),
    {...la("Homework check · Practice Book 151","A. Read the words in the box. B. Use the clues to write a spelling word on the line.",[
      select("s-catch","starts like can + ends like batch → ___",SPELL,"catch","🧤"),
      select("s-shop","starts like she + ends like mop → ___",SPELL,"shop","🏪"),
      select("s-whip","starts like when + ends like hip → ___",SPELL,"whip","🥄"),
      select("s-path","starts like pup + ends like math → ___",SPELL,"path","🛤️"),
      select("s-chin","starts like chip + ends like win → ___",SPELL,"chin","🙂")
    ],"1. catch 2. shop 3. whip 4. path 5. chin.",{readingId:"pb151"}),wordBank:SPELL},
    la("Build Background · Essential Question","Re-introduce the Essential Question.",[
      choice("eq","This week we read “Which Way on the Map?”, “Fun with Maps” and “North, East, South, or West?”. We learned about maps, routes and directions. So the Essential Question of Week 5 is ___",
        [EQ,"How do people help out in the community?","Where do animals live together?","How do animals communicate?"],EQ,"🧭")
    ],"Essential Question of Week 5: "+EQ),
    la("Structural Analysis · Plural Nouns with -es","Video: Plurals -s -es (Nessy). Look at the picture.",[
      choice("more","The s at the end of a word tells us there is ___.",["more than one","only one","nothing"],"more than one","➕"),
      choice("duck","one duck → lots of ___",["ducks","duckes","duck"],"ducks","🦆"),
      choice("hiss","Use -es after one of these ___ sounds.",["hissing","quiet","long"],"hissing","🐍"),
      pic(choice("box","one box → many ___",["boxes","boxs","box"],"boxes","📦"),IMG("la-nessy-es")),
      choice("glass","one glass → many ___",["glasses","glasss","glass"],"glasses","🥛"),
      choice("dish","one dish → many ___",["dishes","dishs","dish"],"dishes","🍽️"),
      choice("bunch","one bunch → many ___",["bunches","bunchs","bunch"],"bunches","🍌")
    ],"The s tells us there is more than one: duck → ducks. Use -es after one of these hissing sounds: box → boxes · glass → glasses · dish → dishes · bunch → bunches."),
    la("Grammar · Irregular Plural Nouns","Singular Noun → Irregular Plural Noun. Look at the pictures.",[
      ...IRR.map(([s,n,p,wrong,icon])=>pic(choice(`irr-${s}`,`one ${s} → ${n} ___`,[p,...wrong],p,icon),IMG("la-irr-"+s))),
      multi("same","Which nouns do NOT change for more than one? Choose 2.",["fish","deer","tooth","mouse","child"],["fish","deer"],"🟰")
    ],IRR_TEXT+". fish and deer do not change.",{readingId:"irr"}),
    la("Phonics · The Digraph Game","Play the game: Look at the picture. Which digraph does the word begin with?",
      DG.map(([img,word,dg,ph])=>pic(select(`dg-${img}`,`${blank(word,dg)} — which digraph is missing?`,ph?["sh","th","ch","wh","ph"]:["sh","th","ch","wh"],dg,"🔤"),IMG("tt-"+img))),
      DG.map(([,w,dg])=>`${w} (${dg})`).join(" · "))
  ];
  registerQuiz({
    id:"class-diary-2026-12-04-language",
    uploadDate:"2026-12-04",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"04/12/2026 · Unit 2 Week 5 · Practice Book 148 and 151 · Plural -es · Irregular plural nouns · The Digraph Game",scoreByField:true,
      groups:groupsOf([["Homework check","Practice Book 148 and 151",2],["Essential Question","How can you find your way around?",1],["Plural Nouns with -es","Structural Analysis",1],["Irregular Plural Nouns","Grammar",1],["Phonics","The Digraph Game",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-0412","Remember — Language Arts",[
          "📅 Class Diary: 04/12/2026",
          "(04/12) Homework check: Practice Book, pages 148 and 151. when · Which · Phil · catch · hutch · patch · catch · shop · whip · path · chin",
          "(04/12) Re-introduce the Essential Question: "+EQ,
          "(04/12) Structural Analysis: Plural Nouns with -es",
          "(04/12) Grammar: Irregular Plural Nouns: "+IRR_TEXT,
          "(04/12) Phonics: The Digraph Game (sh · th · ch · wh · ph)",
          "(04/12) Homework: Read the story in the Practice Book, pages 159 and 160."
        ],"Unit 2 Week 5"),
        {id:"pb148",title:"Practice Book 148",byline:"Homework check · Class Diary 04/12",mode:"reference",images:[IMG("la-pb148")],text:"A. Read the sentences out loud. Circle the word with wh, tch, or ph. Then write and read the word.\n1. We like when we go to the park. 2. Which game will we play? 3. Phil will pick the game. 4. I can catch the ball!\nB. Add letters to make a new word with the ending sound you hear in catch. Then write the word. 1. hut 2. pat"},
        {id:"pb151",title:"Practice Book 151",byline:"Homework check · Class Diary 04/12",mode:"reference",images:[IMG("la-pb151")],text:"A. Read the words in the box: "+SPELL.join(" · ")+"\nB. Use the clues to write a spelling word on the line.\n1. starts like can + ends like batch 2. starts like she + ends like mop 3. starts like when + ends like hip 4. starts like pup + ends like math 5. starts like chip + ends like win"},
        {id:"irr",title:"Irregular Plural Nouns",byline:"Grammar · Class Diary 04/12",mode:"reference",text:"Singular Noun → Irregular Plural Nouns\n"+IRR.map(([s,n,p])=>`one ${s} → ${n} ${p}`).join("\n")},
        bonus("bonus-la-0412",[
          {label:"Video: Plurals -s -es (Nessy)",url:"https://youtu.be/lD1OaD4FBqM"},
          {label:"Game: TH/CH/SH/WH/PH (Baamboozle)",url:"https://www.baamboozle.com/game/577948"},
          {label:"Game: Irregular Plural Nouns (Baamboozle)",url:"https://www.baamboozle.com/game/63540"},
          {label:"Game: The Digraph Game (TinyTap)",url:"https://www.tinytap.com/activities/gesa/play/the-digraph-game"}
        ])
      ]}
  });

  // ───────────────────────── WELLBEING · Unit 1.5 · Unit reflection ─────────────────────────
  const BQ="How do we work together?";
  const KEY=["sorry","community","help","rule","safe","kind"];
  const LEARNED=["Saying sorry","Our community","Rules"];
  const GAP=["Rules","sorry","community"];
  const WB_Q=[
    wb("Today’s Big Question · Key words","Unit 1.5 · Unit reflection",[
      choice("bq","In Unit 1.5 we learned about saying sorry, our community and rules. So the Big Question of Unit 1.5 is ___",[BQ,EQ,"How do animals communicate?"],BQ,"❓"),
      multi("learned","In this unit we learned about… Choose 3.",[...LEARNED,"Maps","Animal sounds"],LEARNED,"📚"),
      multi("key","Which are the key words of this unit? Choose 6.",[...KEY,"energy","map"],KEY,"🔑")
    ],"Today’s Big Question: "+BQ+" · Key words: sorry · community · help · rule · safe · kind · We learned about: Saying sorry · Our community · Rules.",{readingId:"wbReview"}),
    wb("True or false? · Show me your thumbs!","Read each sentence from the slide. Choose the answer.",[
      choice("tf1","“We say sorry when ___.”",["we hurt someone","we win a game","we eat lunch"],"we hurt someone","🙏"),
      choice("tf2","“A class is a ___.”",["community","rule","toy"],"community","🏫"),
      choice("tf3","“It is OK to snatch toys.” Is this true?",["No, it is not OK to snatch toys.","Yes, it is OK to snatch toys."],"No, it is not OK to snatch toys.","🧸"),
      choice("tf4","“Rules keep us ___.”",["safe","hungry","sleepy"],"safe","🛡️"),
      choice("tf5","“A good rule hurts people.” This is false. A good rule ___ people.",["helps","hurts"],"helps","🤝"),
      choice("tf6","“We can help our ___.”",["community","shoes","pencils"],"community","🏘️")
    ],"True: We say sorry when we hurt someone. A class is a community. Rules keep us safe. We can help our community. False: It is OK to snatch toys. A good rule hurts people.",{readingId:"wbTF"}),
    {...wb("Fill the gap · Which word is missing?","Rules · sorry · community",[
      select("gap1","I am s____.",GAP,"sorry","🙏"),
      select("gap2","My class is a c_________.",GAP,"community","🏫"),
      select("gap3","R____ keep us safe.",GAP,"Rules","📏")
    ],"I am sorry. My class is a community. Rules keep us safe.",{readingId:"wbGap"}),wordBank:GAP},
    wb("Warm-up video · Know and Follow Rules","Watch the story. Choose the answer.",[
      choice("v-do","We have rules to help us know what to ___.",["do","eat","buy"],"do","📋"),
      choice("v-listen","One rule is to listen. I look at the person ___ and think about what is said.",["talking","sleeping","running"],"talking","👂"),
      choice("v-hands","Rules help me show respect. I keep my hands and feet to ___.",["myself","my friends","the toys"],"myself","🙌"),
      choice("v-turn","When I play games, I follow rules. I wait my ___.",["turn","bus","lunch"],"turn","⏳"),
      choice("v-hall","Rules help keep everyone safe. In the hallway I ___.",["walk","run","jump"],"walk","🚶"),
      choice("v-place","Each place I go has its own ___.",["rules","toys","pets"],"rules","🏠")
    ],"Rules help us know what to do. Listen: look at the person talking. Keep your hands and feet to yourself. Wait your turn. Walk in the hallway. Each place has its own rules."),
    wb("Unit reflection · Create your own school (Wellbeing Book page 40)","If you started your own school, what rules would you have?",[
      choice("wb-rules","If you started your own school, what ___ would you have?",["rules","toys","pets"],"rules","🏫"),
      choice("wb-kind","Think about rules that keep us safe, happy and ___.",["kind","loud","late"],"kind","💞"),
      free("rule1","My school rules: 1.","1️⃣"),
      free("rule2","My school rules: 2.","2️⃣"),
      free("rule3","My school rules: 3.","3️⃣")
    ],"Create your own school: If you started your own school, what rules would you have? Think about rules that keep us safe, happy and kind. Write 3 school rules.",{readingId:"wbBook"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-04-wellbeing",
    uploadDate:"2026-12-04",
    subjectKey:"wellbeing",
    title:"Wellbeing",
    subject:{name:"Wellbeing",icon:"💞",accent:"#e45d9c",soft:"#fff0f6",subtitle:"04/12/2026 · Unit 1.5 · Unit reflection · How do we work together? · Create your own school",scoreByField:true,
      groups:groupsOf([["Unit reflection","Big Question · Key words · True or false? · Fill the gap",3],["Warm-up video","Know and Follow Rules",1],["Create your own school","Wellbeing Book page 40",1]]),
      questions:WB_Q,
      readings:[
        notes("notes-wb-0412","Remember — Wellbeing",[
          "📅 Class Diary: 04/12/2026",
          "(04/12) Unit 1.5 · Unit reflection",
          "(04/12) Warm-up video: Know and Follow Rules.",
          "(04/12) Today’s Big Question: "+BQ,
          "(04/12) Key words: sorry · community · help · rule · safe · kind",
          "(04/12) In this unit we learned about: Saying sorry · Our community · Rules",
          "(04/12) Fill the gap: I am sorry. My class is a community. Rules keep us safe.",
          "(04/12) Unit reflection (Wellbeing Book, page 40): Create your own school. If you started your own school, what rules would you have? Think about rules that keep us safe, happy and kind.",
          "(04/12) Homework: Complete the Wellbeing Book, page 40 (if you haven’t finished yet)."
        ],"Unit 1.5"),
        {id:"wbReview",title:"Unit reflection",byline:"Wellbeing · Unit 1.5 · Class Diary 04/12",mode:"reference",images:[IMG("wb-big-question"),IMG("wb-key-words"),IMG("wb-we-learned")],text:"Today’s Big Question: "+BQ+"\nKey words: sorry · community · help · rule · safe · kind\nIn this unit we learned about: Saying sorry · Our community · Rules"},
        {id:"wbTF",title:"True or false?",byline:"Show me your thumbs! · Class Diary 04/12",mode:"reference",images:[IMG("wb-true-false")],text:"1. We say sorry when we hurt someone. 2. A class is a community. 3. It is OK to snatch toys. 4. Rules keep us safe. 5. A good rule hurts people. 6. We can help our community."},
        {id:"wbGap",title:"Fill the gap",byline:"Which word is missing? · Class Diary 04/12",mode:"reference",images:[IMG("wb-fill-gap")],text:"I am s____. · My class is a c_________. · R____ keep us safe.\nRules · sorry · community"},
        {id:"wbBook",title:"Wellbeing Book page 40",byline:"Unit 1.5 Working together · Unit reflection",mode:"reference",images:[IMG("wb-book-40")],text:"Create your own school\nIf you started your own school, what rules would you have? Think about rules that keep us safe, happy and kind.\nMy school rules: 1. 2. 3."},
        bonus("bonus-wb-0412",[{label:"Video: Know and Follow Rules",url:"https://youtu.be/9S5Ishxz_g8"}])
      ]}
  });
})();
