// TỔNG HỢP KIẾN THỨC — Language Arts Unit 2 · hệ thống "Unit Test" · nhóm "Tổng hợp kiến thức Unit 2".
// User 08/12/2026: Unit Test dựa theo diary ôn tập 07/12/2026 (nội dung bài + link online) → xác định các đầu mục cần ôn,
//   tìm kiến thức chi tiết hơn ở các Class Diary trước, rồi cập nhật bài; mỗi bài vẫn kèm link như cũ; mỗi bài 30–35 câu (partLimit 35).
// 7 đầu mục diary 07/12 → nguồn chi tiết ở các diary trước:
//   2.1 Build background: EQ “How can you find your way around?” (18/11–07/12)
//   2.2 Phonics: short e (05/10, 07/10, 12/10) · short u + game 709861 (12/10–21/10) · digraphs ch, -tch, wh, ph (18/11–04/12) + sh, th, -ng (05/11–16/11)
//   2.3 Phoneme Awareness · Blend Words: phoneme blending (23/10, 28/10) · end blends (23/10–04/11) · phoneme addition (18/11, 27/11)
//   2.4 Grammar · Noun: nouns (01/10–12/10) · common/proper (06/11–16/11) · singular/plural, -es (14/10–21/10, 25/11–04/12) · irregular (02/12, 04/12) + Wordwall 4945505
//   2.5 Closed Syllable: 09/11–16/11 + Baamboozle 465723
//   2.6 Rhyming words: 13/10, 14/10, 19/10, 20/10
//   2.7 Inflection ending -ing: 26/10, 28/10, 04/11 + video Dl8g2pZ82ME · game -ed/-ing (Wordwall 15261175) → ôn cả -ed (05/10–12/10)
// Câu hỏi ĐẶT LẠI bằng câu mới dùng từ/ví dụ của diary; định nghĩa trong REMEMBER chép nguyên văn diary. Ảnh dùng lại từ các bài ngày (assets/…).
// 08/12/2026 (diary ôn tập cuối cùng trước bài thi 09/12, user: “bài LA ngày 7/12 và hôm nay là nội dung chính của quiz Unit 2”):
//   thêm P14–P20 theo 7 đầu mục diary 08/12 (2.1 digraph game · 2.2 contraction · 2.3 commas in series · 2.4 notebook · 2.5 reading ·
//   2.6 singular/plural · 2.7 beginning/middle/final sound), ĐỦ nội dung 5 game/video (window.LA_GAMES_0812 trong quiz-2026-12-08.js);
//   Optional worksheet giữ nguyên, là mục riêng (mode "worksheet") trong Part reading. Thứ tự: 08/12 → 07/12 → cũ → đề thử.
// P1 (mảng) = Practice Test theo format đề thật (Reading · HFW · Phonemic · Phonics · Grammar), 34 câu — hiển thị là Part 13 (xem ORDER).
(()=>{
  const L="assets/mascot/academy/language.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const bank=(id,label,words,answer,icon)=>({id,label,type:"select",choices:words,answer,icon,fromWordBank:true});
  const pic=(field,img)=>img?{...field,img,bigImg:true}:field;
  const la=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:L,layout:"icon-activity",fields,explain,...extra});
  const chunk=(list,size)=>Array.from({length:Math.ceil(list.length/size)},(_,i)=>list.slice(i*size,i*size+size));
  const G=window.LA_GAMES_0712||{};
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const GENRES=["Realistic fiction","Fantasy","Nonfiction"];
  const EQ5="How can you find your way around?";
  const A="assets/";

  // ───────── Part 1 · Practice Test (format đề thật, mở rộng) ─────────
  const STORY="Max and his dad walk around town. Max has a new map.\n\n“Where is the bakery?” asks Max. Dad looks at the map. The bakery is by the park.\n\nA baker sells hot buns and bread. Max helps Dad carry the bag.\n\nThen they stop at the fire station. Three firefighters wash the red truck.\n\nNext, they see a duck and her ducklings. The ducklings are swimming in the pond.\n\nAt the end of the day, Max draws the shops on his map. “Our community is a fun place!” he says.";
  const TB=["walk","by","help","three","many","place","could","there"];
  const P1=[
    la("Reading Comprehension · Max and the Map","Read the story. Then answer the questions.",[
      choice("t1","Who walks around town with Max?",["his dad","his mom","his teacher"],"his dad","👨"),
      choice("t2","What does Max have?",["a new map","a new hat","a red bus"],"a new map","🗺️"),
      choice("t3","Where is the bakery?",["by the park","by the lake","under the bridge"],"by the park","🥖"),
      choice("t4","What does the baker sell?",["hot buns and bread","maps and books","hats and bags"],"hot buns and bread","🍞"),
      choice("t5","What do the three firefighters do?",["They wash the red truck.","They sell bread.","They draw a map."],"They wash the red truck.","🚒"),
      choice("t6","What are the ducklings doing?",["swimming in the pond","sleeping in a nest","eating buns"],"swimming in the pond","🦆"),
      fixed("t7","What happens LAST?",["Max draws the shops on his map.","Dad looks at the map.","Three firefighters wash the red truck."],"Max draws the shops on his map.","🔚"),
      choice("t8","Max and his dad are made-up, but this could happen in real life. "+GENRE_HINT+" What is the genre?",GENRES,"Realistic fiction","📖")
    ],"Max walks around town with his dad and a new map. The bakery is by the park; the baker sells hot buns and bread. The firefighters wash the red truck, and the ducklings swim in the pond. Last, Max draws the shops on his map. Made-up, but it could happen → realistic fiction.",{readingId:"u2story"}),
    {...la("High-Frequency Words","Choose the word that makes the sentence make sense.",[
      bank("t9","Max and his dad ___ around town.",TB,"walk","🚶"),
      bank("t10","The bakery is ___ the park.",TB,"by","🏞️"),
      bank("t11","Max can ___ Dad carry the bag.",TB,"help","🛍️"),
      bank("t12","___ firefighters wash the red truck.",TB,"three","🚒"),
      bank("t13","There are ___ ducklings in the pond.",TB,"many","🐥"),
      bank("t14","“Our community is a fun ___!”",TB,"place","🏘️")
    ],"Max and his dad walk around town. · The bakery is by the park. · Max can help Dad carry the bag. · Three firefighters wash the red truck. · There are many ducklings in the pond. · Our community is a fun place!"),wordBank:TB},
    la("Phonemic Awareness","Listen to the sounds. Choose the answer.",[
      choice("t15","Blend the sounds: /t/ /e/ /n/ /t/ → ___",["tent","ten","test"],"tent","⛺"),
      choice("t16","Blend the sounds: /p/ /o/ /n/ /d/ → ___",["pond","pod","pot"],"pond","🦆"),
      choice("t17","Which word has the same middle sound as bug?",["cup","cap","cop"],"cup","🐛"),
      choice("t18","Change the first sound in fun to /r/. The new word is ___.",["run","sun","bun"],"run","🏃"),
      choice("t19","Say in. Add /ch/ to the beginning. The new word is ___.",["chin","pin","win"],"chin","🙂"),
      choice("t20","Which word rhymes with map?",["cap","mop","man"],"cap","🧢")
    ],"/t/ /e/ /n/ /t/ = tent · /p/ /o/ /n/ /d/ = pond · bug and cup have the short u sound · fun → run · /ch/ + in = chin · map – cap rhyme."),
    la("Phonics","Choose the word.",[
      choice("t21","Which word ends with a blend?",["desk","dish","bed"],"desk","🪑"),
      choice("t22","Which word has th?",["math","mash","mat"],"math","➗"),
      choice("t23","Which word ends with -tch?",["catch","cash","cat"],"catch","🧤"),
      choice("t24","Which word has the short e sound spelled ea?",["bread","bead","bed"],"bread","🍞"),
      choice("t25","Which word has ph (the /f/ sound)?",["phone","hen","pond"],"phone","📱"),
      choice("t26","Which word begins with wh?",["whale","wall","hall"],"whale","🐋"),
      choice("t27","Which word has the short u sound?",["bun","ban","bin"],"bun","🍔"),
      choice("t28","Which word ends with ng?",["sing","sink","sit"],"sing","🎤")
    ],"desk (sk) · math (th) · catch (tch) · bread (short e spelled ea) · phone (ph) · whale (wh) · bun (short u) · sing (ng)."),
    la("Grammar and Structural Analysis","Choose the correct answer.",[
      choice("t29","Which word is a proper noun?",["Max","town","map"],"Max","🔠"),
      multi("t30","“The baker sells bread.” Which words are nouns? Choose 2.",["baker","bread","sells","the"],["baker","bread"],"🥖"),
      choice("t31","one bun → two ___",["buns","bunes","bun"],"buns","🍔"),
      choice("t32","one box → three ___",["boxes","boxs","box"],"boxes","📦"),
      choice("t33","one child → two ___",["children","childs","childes"],"children","🧒"),
      choice("t34","The ducklings are ___ in the pond.",["swimming","swiming","swim"],"swimming","🦆"),
      choice("t35","“Our community is a fun place!” Max says. It is fun! → ___ fun!",["It’s","He’s","We’re"],"It’s","💬")
    ],"It is → It’s (contraction). Max is a name → proper noun, capital letter. baker, bread are nouns. one bun → two buns · one box → three boxes (-es) · one child → two children (irregular) · swim → swimming.")
  ];

  // ───────── Part 2 · Build background + Phonics: short e ─────────
  const P2=[
    la("Build Background · Essential Question","Re-introduce the essential question.",[
      choice("eq","This week we read “Which Way on the Map?”, “Fun with Maps” and “North, East, South, or West?”: maps, routes and directions. So the Essential Question is ___",[EQ5,"Where do animals live together?","What jobs need to be done in a community?"],EQ5,"🧭")
    ],"Essential Question: "+EQ5),
    la("Phonics · Short e","Short /e/ sound: leg · head.",[
      pic(choice("e1","Short /e/ is the sound in the middle of leg. Which word has the same sound?",["hen","hut","hip"],"hen","🦵"),A+"2026-12-07/la-short-e.webp"),
      select("e2","In head and bread, the short /e/ sound is spelled ___.",["ea","u","a"],"ea","🍞"),
      multi("e3","Which words have short e spelled ea? Choose 3.",["head","bread","deaf","hen","bud","rag"],["head","bread","deaf"],"🔤")
    ],"leg · hen: short e. head, bread, deaf: short e spelled ea."),
    la("Short e · Word families","Which word family does each word belong to: -ead, -en or -eg?",[
      select("f1","head",["-ead","-en","-eg"],"-ead"),
      select("f2","men",["-ead","-en","-eg"],"-en"),
      select("f3","leg",["-ead","-en","-eg"],"-eg"),
      select("f4","bread",["-ead","-en","-eg"],"-ead"),
      select("f5","hen",["-ead","-en","-eg"],"-en"),
      select("f6","beg",["-ead","-en","-eg"],"-eg")
    ],"-ead: head, bread · -en: men, hen · -eg: leg, beg"),
    la("Short e · Missing vowel","Which vowel is missing? All the words have the short e sound.",[
      select("v1","p _ n (you write with it)",["a","e","i","u"],"e","🖊️"),
      select("v2","n _ t (you catch fish with it)",["a","e","i","u"],"e","🥅"),
      select("v3","w _ b (a spider makes it)",["a","e","i","u"],"e","🕸️"),
      select("v4","j _ t (it flies in the sky)",["a","e","i","u"],"e","✈️")
    ],"pen · net · web · jet — all short e words."),
    la("Short e · Change one letter","Change one letter to make a word with the short e sound.",[
      choice("c1","man → ___",["men","mud","mop"],"men","👨‍👨‍👦"),
      choice("c2","pat → ___",["pet","pit","pot"],"pet","🐶"),
      choice("c3","bud → ___",["bed","bad","bid"],"bed","🛏️")
    ],"man → men · pat → pet · bud → bed"),
    la("Short e · Odd one out","Say the 3 words. Which word does NOT have the short e sound?",[
      choice("o1","tent · nest · fox",["fox","tent","nest"],"fox"),
      choice("o2","web · bell · cup",["cup","web","bell"],"cup"),
      choice("o3","ten · net · bag",["bag","ten","net"],"bag")
    ],"fox (short o) · cup (short u) · bag (short a). The other words have short e."),
    la("Short e or not?","Say the word. Does it have the short e sound?",[
      select("s1","pen",["short e","not short e"],"short e","🖊️"),
      select("s2","pin",["short e","not short e"],"not short e","📌"),
      select("s3","net",["short e","not short e"],"short e","🥅"),
      select("s4","nut",["short e","not short e"],"not short e","🥜"),
      select("s5","bell",["short e","not short e"],"short e","🔔"),
      select("s6","ball",["short e","not short e"],"not short e","⚽")
    ],"Short e: pen, net, bell. Not short e: pin (i), nut (u), ball."),
    la("Short e · Read the sentences","Read each sentence. Find the words with the short e sound.",[
      multi("r1","“The vet fed the hen in the shed.” Choose 4.",["vet","fed","hen","shed","the","in"],["vet","fed","hen","shed"],"🐔"),
      multi("r2","“Jen and Ted sit on the bed.” Choose 3.",["Jen","Ted","bed","sit","on"],["Jen","Ted","bed"],"🛏️"),
      choice("r3","“Ben has a red tent.” Which word does NOT have short e?",["has","Ben","red"],"has","⛺")
    ],"vet, fed, hen, shed · Jen, Ted, bed (sit has short i) · Ben, red, tent have short e; has has short a."),
    la("Short e · Use the clues","Use the clues to make a short e word.",[
      choice("u1","starts like hat + ends like bread → ___",["head","hen","had"],"head","🙂"),
      choice("u2","starts like pig + ends like hen → ___",["pen","pan","pin"],"pen","🖊️"),
      choice("u3","starts like bat + ends like red → ___",["bed","bad","bud"],"bed","🛏️")
    ],"h + ead = head · p + en = pen · b + ed = bed")
  ];

  // ───────── Part 3 · Phonics: short u + game Short vowel u (Baamboozle 709861) ─────────
  const SU=[["_un (a happy time)","fun",["fun","run","sun"]],["_ug","hug",["hug","rug","bug"]],["_un","run",["run","fun","bun"]],["_un","sun",["sun","run","fun"]],["_uck","duck",["duck","truck","luck"]],
    ["_ump","jump",["jump","bump","pump"]],["__us","bus",["bus","plus","us"]],["__up","cup",["cup","pup","up"]],["__ug (holds water or milk)","jug",["jug","hug","rug"]],["__rum","drum",["drum","gum","plum"]],
    ["__ub (a baby bear)","cub",["cub","tub","rub"]],["__ub (you take a bath in it)","tub",["tub","cub","rub"]],["__ud (wet dirt)","mud",["mud","bud","dud"]],["__ut","cut",["cut","nut","hut"]],["__uts","nuts",["nuts","huts","cuts"]],
    ["__um (you chew it)","gum",["gum","drum","hum"]],["__ruck","truck",["truck","duck","luck"]],["__ug (on the floor)","rug",["rug","bug","mug"]],["__ug","bug",["bug","rug","hug"]],["__un (bread for a burger)","bun",["bun","sun","fun"]]];
  const P3=[
    la("Phonics · Short u","Short /u/ sound: umbrella · bug · hug · up.",[
      pic(choice("u1","The letter u can make the short u sound you hear in rug. Which word has the same sound?",["cub","cab","cob"],"cub","🐻"),A+"2026-12-07/la-short-u-1.webp")
    ],"rug and cub have the short u sound."),
    ...chunk(SU.map((r,i)=>[...r,i]),10).map((rows,k)=>la("Game · Short vowel u (Baamboozle)",`Look at the picture. Choose the word with the short u sound. (${k*10+1}–${k*10+rows.length})`,
      rows.map(([q,a,c,i])=>pic(choice(`su${i}`,q,c,a,"🔤"),`assets/la-u2/su-${i}.webp`)),rows.map(([,a])=>a).join(" · "))),
    la("Short u or short a?","Listen to the middle sound.",[
      select("ua1","mud",["short u","short a"],"short u"),
      select("ua2","mad",["short u","short a"],"short a"),
      select("ua3","bun",["short u","short a"],"short u"),
      select("ua4","ban",["short u","short a"],"short a"),
      select("ua5","cut",["short u","short a"],"short u"),
      select("ua6","cat",["short u","short a"],"short a")
    ],"Short u: mud, bun, cut · Short a: mad, ban, cat. Change the middle sound and you get a new word."),
    la("Short u · Read together","Read each sentence. Find the short u words.",[
      multi("ur1","“Gus runs up the hill with his pup.” Choose 4.",["Gus","runs","up","pup","hill","his"],["Gus","runs","up","pup"],"🐶"),
      multi("ur2","“A bug is on the rug in the sun.” Choose 3.",["bug","rug","sun","on","is"],["bug","rug","sun"],"🐛")
    ],"Gus, runs, up, pup (hill and his have short i) · bug, rug, sun"),
    la("Short u · Change one letter","Change one letter to make a new word with the short u sound.",[
      choice("uc1","not → ___",["nut","net","nap"],"nut","🥜"),
      choice("uc2","bag → ___",["bug","big","beg"],"bug","🐞"),
      choice("uc3","fan → ___",["fun","fin","fen"],"fun","🎉")
    ],"not → nut · bag → bug · fan → fun")
  ];

  // ───────── Part 4 · Phonics: consonant digraphs ch, -tch, wh, ph (+ sh, th, -ng) ─────────
  const DG=["sh","th","ch","wh"];
  const TT=[["chair","ch"],["cherry","ch"],["chips","ch"],["shark","sh"],["shoes","sh"],["thief","th"],["thirty","th"],["thimble","th"],["whiskers","wh"],["whistle","wh"]];
  const P4=[
    la("Consonant Digraphs: ch, -tch, wh, ph","Two or three letters stand for one sound.",[
      choice("d1","ph stands for the sound ___ (graph, phone).",["/f/","/p/","/h/"],"/f/","📱"),
      choice("d2","-tch comes at the ___ of a word: catch, pitch, ditch.",["end","beginning"],"end","🧤"),
      choice("d3","Which word begins with the same sound as when?",["whale","hen","ten"],"whale","🐋")
    ],"ph = /f/ (graph, phone) · -tch at the end (catch, pitch, ditch) · wh: when, whale."),
    la("Game · Which digraph?","Look at the picture. Say the word. Which digraph does it begin with?",
      TT.map(([w,d],i)=>pic(select(`tt${i}`,`__${w.slice(2)} — which digraph?`,DG,d),`${A}2026-12-04/tt-${w}.webp`)),
      TT.map(([w,d])=>`${w} (${d})`).join(" · ")),
    la("Sort the words: ch · -tch · wh · ph","Which letters make the sound?",[
      select("w1","bench",["ch","tch","wh","ph"],"ch"),
      select("w2","patch",["ch","tch","wh","ph"],"tch"),
      select("w3","which",["ch","tch","wh","ph"],"wh"),
      select("w4","dolphin",["ch","tch","wh","ph"],"ph"),
      select("w5","match",["ch","tch","wh","ph"],"tch"),
      select("w6","elephant",["ch","tch","wh","ph"],"ph"),
      select("w7","lunch",["ch","tch","wh","ph"],"ch"),
      select("w8","where",["ch","tch","wh","ph"],"wh")
    ],"ch: bench, lunch · tch: patch, match · wh: which, where · ph: dolphin, elephant"),
    la("Add the ending sound in catch","Add -tch to make a new word.",[
      choice("t1","hut + the ending sound in catch → ___",["hutch","hush","huts"],"hutch","🐇"),
      choice("t2","pat + the ending sound in catch → ___",["patch","path","pats"],"patch","🩹"),
      choice("t3","mat + the ending sound in catch → ___",["match","math","mats"],"match","🔥")
    ],"hutch · patch · match"),
    la("Consonant Digraphs: sh, th, -ng","Two letters make one sound. What is the digraph?",[
      select("g1","shell",["sh","th","ng"],"sh"),
      select("g2","thin",["sh","th","ng"],"th"),
      select("g3","ring",["sh","th","ng"],"ng"),
      select("g4","bath",["sh","th","ng"],"th"),
      select("g5","brush",["sh","th","ng"],"sh"),
      select("g6","long",["sh","th","ng"],"ng")
    ],"sh: shell, brush · th: thin, bath · ng: ring, long"),
    la("Digraphs · Read the sentences","Read each sentence. Find the words.",[
      multi("s1","“Phil can catch the ball when it is lunch time.” Which words have ph, tch, wh or ch? Choose 4.",["Phil","catch","when","lunch","ball","time"],["Phil","catch","when","lunch"],"⚾"),
      multi("s2","“Seth and his mom shop for fresh fish.” Which words have sh? Choose 3.",["shop","fresh","fish","Seth","mom"],["shop","fresh","fish"],"🐟"),
      choice("s3","“Seth and his mom shop for fresh fish.” Which word has th?",["Seth","shop","fish"],"Seth","👦")
    ],"Phil (ph), catch (tch), when (wh), lunch (ch) · sh: shop, fresh, fish · th: Seth")
  ];

  // ───────── Part 5 · Phoneme Awareness: Blend Words + end blends + phoneme addition ─────────
  const EB=["st","mp","nd","nt","nk","sk"];
  const BL=[["/h/ /a/ /n/ /d/","hand",["had","hat"]],["/l/ /a/ /s/ /t/","last",["lap","lamp"]],["/j/ /u/ /m/ /p/","jump",["jug","just"]],["/b/ /e/ /s/ /t/","best",["bed","bet"]],
    ["/s/ /k/ /u/ /n/ /k/","skunk",["sun","stuck"]],["/k/ /ō/ /l/ /d/","cold",["colt","gold"]],["/s/ /t/ /a/ /m/ /p/","stamp",["camp","step"]],["/t/ /r/ /u/ /s/ /t/","trust",["truck","rust"]],
    ["/a/ /s/ /k/","ask",["as","mask"]],["/s/ /a/ /n/ /d/","sand",["send","sad"]],["/a/ /n/ /t/","ant",["an","at"]],["/b/ /r/ /a/ /n/ /d/","brand",["band","bran"]]];
  const P5=[
    la("Phoneme Awareness · Blend Words","Some words have a blend at the end of the word.",[
      choice("b0","Some words have a blend at the end of the word. We call these ___.",["end blends","short vowels","nouns"],"end blends","🧩"),
      ...["vest","pest","lamp","pond","mint","pink","desk"].map(w=>pic(select(`bp-${w}`,"Look at the picture. Say the word. Which blend do you hear at the end?",EB,w.slice(-2)),`${A}2026-12-07/la-bl-${w}.webp`))
    ],"vest, pest (st) · lamp (mp) · pond (nd) · mint (nt) · pink (nk) · desk (sk)"),
    la("Phoneme Blending","Say the sounds. Then blend them together and say the word.",
      BL.map(([s,w,x],i)=>choice(`bl${i}`,`${s} → ___`,[w,...x],w,"🔊")),
      BL.map(([s,w])=>`${s} = ${w}`).join(" · ")),
    la("Phoneme Addition","Say a word. Add a sound to the beginning to make a new word.",[
      choice("a1","at, add /ch/ → ___",["chat","cat","hat"],"chat","💬"),
      choice("a2","ill, add /ch/ → ___",["chill","hill","will"],"chill","🥶"),
      choice("a3","eat, add /hw/ → ___",["wheat","seat","heat"],"wheat","🌾"),
      choice("a4","ox, add /f/ → ___",["fox","box","socks"],"fox","🦊")
    ],"/ch/ + at = chat · /ch/ + ill = chill · /hw/ + eat = wheat · /f/ + ox = fox"),
    la("End blends · Read and find","Find the words with end blends.",[
      multi("eb1","“Send the pink lamp to Dad.” Choose 3.",["send","pink","lamp","the","Dad"],["send","pink","lamp"],"💡"),
      choice("eb2","Which word does NOT have an end blend?",["net","west","stand"],"net","🥅"),
      choice("eb3","Which word does NOT have an end blend?",["hop","jump","tent"],"hop","🐰"),
      choice("eb4","had + one letter = a new word with an n-blend → ___",["hand","head","hard"],"hand","✋"),
      choice("eb5","bed + one letter = a new word with an n-blend → ___",["bend","bead","bled"],"bend","↪️")
    ],"send (nd), pink (nk), lamp (mp) · net and hop have no end blend · had → hand · bed → bend"),
    la("Same middle sound","Say the three words. What is the same middle sound?",[
      select("m1","mud · cub · fun",["/a/","/e/","/o/","/u/"],"/u/"),
      select("m2","yes · fell · bed",["/a/","/e/","/o/","/u/"],"/e/")
    ],"mud, cub, fun → /u/ · yes, fell, bed → /e/")
  ];

  // ───────── Part 6 · Words rhyme / Rhyming words ─────────
  const RH=[["sock","clock",["sun","bed"],"🧦"],["soap","rope",["cat","pig"],"🧼"],["boat","goat",["fish","cup"],"⛵"],["mouse","house",["pen","bus"],"🐭"],["car","star",["jug","frog"],"🚗"],
    ["rake","snake",["run","house"],"🍂"],["crown","frown",["pan","mouse"],"👑"],["door","floor",["bat","bug"],"🚪"],["cry","fly",["ring","bus"],"😢"],["school","pool",["car","mug"],"🏫"],["three","tree",["throw","then"],"3️⃣"],["man","can",["men","map"],"👨"]];
  const P6=[
    la("Words rhyme · Rhyming words","Rhyming words end with the same sounds.",[
      choice("r0","Bug and rug rhyme because they both end with the same sounds: ___",["/ug/","/un/","/up/"],"/ug/","🐛"),
      multi("r00","Which words rhyme with bug and rug? Choose 4.",["tug","mug","slug","hug","bed","cat"],["tug","mug","slug","hug"],"☕")
    ],"Bug and rug rhyme: /ug/. tug, mug, slug, hug rhyme with them."),
    la("Which words rhyme?","Choose the 2 words that rhyme.",[
      multi("p1","cat · hat · cup",["cat","hat","cup"],["cat","hat"]),
      multi("p2","sun · bun · bed",["sun","bun","bed"],["sun","bun"]),
      multi("p3","nut · cut · pen",["nut","cut","pen"],["nut","cut"]),
      multi("p4","bell · well · big",["bell","well","big"],["bell","well"])
    ],"cat – hat · sun – bun · nut – cut · bell – well"),
    la("Odd one out","Which word does NOT rhyme?",[
      choice("o1","hen · ten · hot",["hot","hen","ten"],"hot"),
      choice("o2","plum · drum · plate",["plate","plum","drum"],"plate"),
      choice("o3","rust · dust · rug",["rug","rust","dust"],"rug"),
      choice("o4","cake · rake · kite",["kite","cake","rake"],"kite"),
      choice("o5","fan · man · fin",["fin","fan","man"],"fin")
    ],"hot · plate · rug · kite · fin do not rhyme with the other words."),
    la("Which word rhymes?","Words that rhyme end in the same sounds.",
      RH.map(([w,a,x,e],i)=>choice(`w${i}`,`Which word rhymes with ${w}?`,[a,...x],a,e)),
      RH.map(([w,a])=>`${w} – ${a}`).join(" · ")),
    la("Do they rhyme?","Say the two words. Do they rhyme?",[
      select("y1","hat – cat",["rhyme","do not rhyme"],"rhyme"),
      select("y2","sun – sit",["rhyme","do not rhyme"],"do not rhyme"),
      select("y3","moon – spoon",["rhyme","do not rhyme"],"rhyme"),
      select("y4","well – spell",["rhyme","do not rhyme"],"rhyme"),
      select("y5","bug – bus",["rhyme","do not rhyme"],"do not rhyme"),
      select("y6","pot – hot",["rhyme","do not rhyme"],"rhyme"),
      select("y7","fin – fan",["rhyme","do not rhyme"],"do not rhyme"),
      select("y8","hi – bye",["rhyme","do not rhyme"],"rhyme")
    ],"Rhyme: hat – cat, moon – spoon, well – spell, pot – hot, hi – bye. Do not rhyme: sun – sit, bug – bus, fin – fan.")
  ];

  // ───────── Part 7 · Grammar: Noun (video What is a Noun? + common/proper) ─────────
  const PPT=["person","place","thing"],PN=["proper noun","common noun"];
  const JH=[["teacher","person"],["scientist","person"],["mother","person"],["firefighter","person"],["sister","person"],["library","place"],["schoolyard","place"],["classroom","place"],["mall","place"],["bicycle","thing"],["pencil","thing"],["pumpkin","thing"],["computer","thing"],["star","thing"]];
  const P7=[
    la("Grammar · Noun","A noun is a word that names a place, person or thing.",[
      choice("n1","A noun is a word that names a ___, person or thing.",["place","color","action"],"place","📛"),
      choice("n2","Doraemon has a capital letter because nouns that are ___ need a capital letter all the time!",["names","actions","colors"],"names","🤖"),
      select("n3","phone, elephant, sea — we don’t need a capital letter for these ones! They are ___ nouns.",["common","proper"],"common","🐘")
    ],"A noun is a word that names a place, person or thing. Nouns that are names - like Doraemon - need a capital letter all the time! phone, elephant, sea: no capital letter."),
    la("Video · What is a Noun?","Is it a person, a place or a thing?",JH.map(([w,a])=>select(`jh-${w}`,w,PPT,a)),
      "Person: teacher, scientist, mother, firefighter, sister · Place: library, schoolyard, classroom, mall · Thing: bicycle, pencil, pumpkin, computer, star"),
    la("Noun or action verb?","Is it a noun or an action verb?",[
      select("nv1","kite",["noun","action verb"],"noun"),
      select("nv2","jump",["noun","action verb"],"action verb"),
      select("nv3","garden",["noun","action verb"],"noun"),
      select("nv4","sing",["noun","action verb"],"action verb")
    ],"Nouns: kite, garden · Action verbs: jump, sing"),
    la("Identify the nouns","Find the nouns in each sentence.",[
      multi("in1","“Mia has a red ball.” Choose 2.",["Mia","ball","has","red"],["Mia","ball"],"⚽"),
      multi("in2","“The dog eats a cookie.” Choose 2.",["dog","cookie","eats","the"],["dog","cookie"],"🍪"),
      multi("in3","“Dad drives the van to school.” Choose 3.",["Dad","van","school","drives","to"],["Dad","van","school"],"🚐"),
      multi("in4","“Lucas feeds his capybara.” Choose 2.",["Lucas","capybara","feeds","his"],["Lucas","capybara"],"🦫")
    ],"Mia, ball · dog, cookie · Dad, van, school · Lucas, capybara"),
    la("Common or proper?","A common noun is a general name. A proper noun is the special name and begins with a capital letter.",[
      select("cp1","Anna",PN,"proper noun"),
      select("cp2","dog",PN,"common noun"),
      select("cp3","New York",PN,"proper noun"),
      select("cp4","house",PN,"common noun"),
      select("cp5","Monday",PN,"proper noun")
    ],"Proper nouns: Anna, New York, Monday · Common nouns: dog, house"),
    la("Which words need a capital letter?","Nouns that are names need a capital letter all the time!",[
      multi("cl1","“alex lives in vietnam.” Choose 2.",["alex","vietnam","lives","in"],["alex","vietnam"],"🇻🇳"),
      multi("cl2","“my friend sally is good at maths.” Choose 2.",["my","sally","friend","maths"],["my","sally"],"➗"),
      multi("cl3","“ben and liam play with nelly the elephant.” Choose 3.",["ben","liam","nelly","elephant","play"],["ben","liam","nelly"],"🐘")
    ],"Alex lives in Vietnam. · My friend Sally is good at maths. (My: the first word of a sentence.) · Ben and Liam play with Nelly the elephant.")
  ];

  // ───────── Part 8 · Grammar: regular and irregular plural nouns (Wordwall 4945505) ─────────
  const PL=(G.plurals&&G.plurals.rows)||[];
  const P8=[
    la("Singular and plural nouns","A singular noun names one person, place, or thing. A plural noun names more than one person, place, or thing.",[
      choice("sp1","Which is a plural noun?",["cubs","cub","roof"],"cubs","🐻"),
      multi("sp2","Add -es to naming words that end in… Choose 5.",["ss","z","x","sh","ch","t"],["ss","z","x","sh","ch"],"➕"),
      choice("sp3","Irregular plural nouns use new words to name more than one. They do not end in ___.",["-s or -es","-ing","-ed"],"-s or -es","🔤")
    ],"cubs = more than one cub. Add -es after ss, z, x, sh, ch. Irregular plural nouns use new words: child → children."),
    la("Add -s or -es?","Which ending makes the plural?",[
      select("se1","cup → cup___",["s","es"],"s","☕"),
      select("se2","fox → fox___",["s","es"],"es","🦊"),
      select("se3","glass → glass___",["s","es"],"es","🥛"),
      select("se4","brush → brush___",["s","es"],"es","🪥"),
      select("se5","hen → hen___",["s","es"],"s","🐔")
    ],"cups · foxes · glasses · brushes · hens"),
    ...chunk(PL,9).map((rows,k)=>la("Game · Regular and irregular plural nouns (Wordwall)",`What is the plural form? (${k*9+1}–${k*9+rows.length})`,
      rows.map((r,i)=>pic(choice(`wp${k}-${i}`,`What is the plural form of ${r.word}?`,[r.answer,...r.wrong],r.answer,r.icon),r.img)),
      rows.map(r=>`${r.word} → ${r.answer}`).join(" · ")))
  ];

  // ───────── Part 9 · Grammar: plural nouns -es, irregular plurals, fix the sentence ─────────
  const IRR=[["person","seven","people",["persones","peoples"]],["tooth","three","teeth",["tooths","toothes"]],["fish","four","fish",["fishs","fishies"]],["foot","two","feet",["foots","feets"]],
    ["mouse","eight","mice",["mouses","mices"]],["deer","two","deer",["deers","deeres"]],["child","two","children",["childs","childes"]],["woman","four","women",["womans","womens"]],["cactus","three","cacti",["cactuss","cactis"]]];
  const P9=[
    la("Irregular plural nouns","Look at the picture. Singular noun → irregular plural noun.",
      IRR.map(([s,n,p,x])=>pic(choice(`ir-${s}`,`one ${s} → ${n} ___`,[p,...x],p,"🔁"),`${A}2026-12-04/la-irr-${s}.webp`)),
      IRR.map(([s,,p])=>`${s} → ${p}`).join(" · ")),
    la("Plural nouns with -es","We add -es to some nouns that end in -s, -x, -z, -ch, or -sh.",[
      choice("es1","one watch → two ___",["watches","watchs","watch"],"watches","⌚"),
      choice("es2","one sandwich → three ___",["sandwiches","sandwichs","sandwich"],"sandwiches","🥪"),
      choice("es3","one class → two ___",["classes","classs","class"],"classes","🏫"),
      choice("es4","one bunch → many ___",["bunches","bunchs","bunch"],"bunches","🍌"),
      choice("es5","I have two ___. (dress)",["dresses","dresss","dress"],"dresses","👗")
    ],"watches · sandwiches · classes · bunches · dresses"),
    la("Singular or plural?","Is the noun singular or plural?",[
      select("sg1","“The boys play with a ball.” → boys",["singular noun","plural noun"],"plural noun"),
      select("sg2","“The boys play with a ball.” → ball",["singular noun","plural noun"],"singular noun"),
      select("sg3","“Two foxes run to the den.” → foxes",["singular noun","plural noun"],"plural noun"),
      select("sg4","“Two foxes run to the den.” → den",["singular noun","plural noun"],"singular noun")
    ],"boys, foxes: plural · ball, den: singular"),
    la("Fix the sentence · Plural nouns","Choose the right word to fix the sentence.",[
      choice("f1","“Two child play in the park.” → Two ___ play in the park.",["children","childs","childrens"],"children","🧒"),
      choice("f2","“I brush my tooths.” → I brush my ___.",["teeth","tooths","toothes"],"teeth","🪥"),
      choice("f3","“Mom has three box.” → Mom has three ___.",["boxes","boxs","box"],"boxes","📦"),
      choice("f4","“The truck are stuck in the mud.” → The ___ are stuck in the mud.",["trucks","truckes","truck"],"trucks","🚚"),
      choice("f5","“Three mouse run and run.” → Three ___ run and run.",["mice","mouses","mousees"],"mice","🐭"),
      choice("f6","“I see five sheeps.” → I see five ___.",["sheep","sheeps","sheepes"],"sheep","🐑")
    ],"Two children play in the park. · I brush my teeth. · Mom has three boxes. · The trucks are stuck in the mud. · Three mice run and run. · I see five sheep."),
    la("Plural nouns · Choose the word","Choose the word that completes the sentence.",[
      choice("pw1","There are many ___ in the classroom.",["boys","boy"],"boys","👦"),
      choice("pw2","There is one ___ at the bus stop.",["bus","buses"],"bus","🚌"),
      multi("pw3","Which nouns do NOT change for more than one? Choose 3.",["fish","deer","sheep","mouse","child"],["fish","deer","sheep"],"🦌"),
      multi("pw4","Which are irregular plural nouns? Choose 3.",["children","feet","mice","boxes","dogs"],["children","feet","mice"],"🔁"),
      choice("pw5","one goose → many ___",["geese","gooses","goosees"],"geese","🪿"),
      choice("pw6","one man → two ___",["men","mans","manes"],"men","👨"),
      choice("pw7","“They have little foot.” ✗ → They have little ___.",["feet","foots","footes"],"feet","🦶")
    ],"many boys · one bus · fish, deer and sheep stay the same. Irregular plural nouns: children, feet, mice, geese, men (boxes and dogs end in -es / -s).")
  ];

  // ───────── Part 10 · Closed Syllable · game Open and Closed Syllables (Baamboozle 465723) ─────────
  const SY=G.syllables||{order:[],closed:[]},OC=["open","closed"];
  const P10=[
    la("Closed Syllable","When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually short.",[
      choice("cs1","When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually ___.",["short","long","silent"],"short","🔤"),
      choice("cs2","This is called a ___ syllable.",["closed","open","silent"],"closed","🚪"),
      choice("cs3","go, she, hi end with a vowel. They are ___ syllables.",["open","closed"],"open","🔓"),
      choice("cs4","Which syllable is closed?",["met","we","so"],"met","🔒")
    ],"A closed syllable ends in a consonant and has a short vowel: met. An open syllable ends with a vowel: go, she, hi, we, so."),
    ...chunk(SY.order,10).map((rows,k)=>la("Game · Open and Closed Syllables (Baamboozle)",`Read the syllable. Closed = it ends in a consonant (short vowel). Open = it ends with a vowel. (${k*10+1}–${k*10+rows.length})`,
      rows.map((w,i)=>select(`oc${k}-${i}`,w,OC,SY.closed.includes(w)?"closed":"open","🔤")),
      rows.map(w=>`${w} (${SY.closed.includes(w)?"closed":"open"})`).join(" · ")))
  ];

  // ───────── Part 11 · Closed syllables: split the word, count the syllables ─────────
  const SPL=[["basket","bas/ket",["ba/sket","bask/et"]],["cabin","cab/in",["ca/bin","cabi/n"]],["napkin","nap/kin",["na/pkin","napk/in"]],["kitten","kit/ten",["ki/tten","kitt/en"]],
    ["insect","in/sect",["i/nsect","ins/ect"]],["pumpkin","pump/kin",["pum/pkin","pumpk/in"]],["magnet","mag/net",["ma/gnet","magn/et"]],["finish","fin/ish",["fi/nish","fini/sh"]]];
  const P11=[
    la("Closed syllables · Look at the picture","How do we split the word into closed syllables?",
      [["rabbit","rab/bit",["ra/bbit","rabb/it"]],["mittens","mit/tens",["mi/ttens","mitt/ens"]],["picnic","pic/nic",["pi/cnic","picn/ic"]],["cactus","cac/tus",["ca/ctus","cact/us"]]]
        .map(([w,a,x])=>pic(choice(`pc-${w}`,`${w} = ___`,[a,...x],a,"✂️"),`${A}2026-12-07/la-cs-${w}.webp`)),
      "rab/bit · mit/tens · pic/nic · cac/tus"),
    la("Closed syllables · Split the word","Split the word between the two consonants.",
      SPL.map(([w,a,x])=>choice(`sp-${w}`,`${w} = ___`,[a,...x],a,"✂️")),SPL.map(([,a])=>a).join(" · ")),
    la("Syllables · Count the beats","Every word has a beat. Each beat is called a syllable.",[
      choice("bt0","Put a hand under your chin and say a word loud and clear. What do you count?",["the times your mouth opens","the letters in the word","the words in the song"],"the times your mouth opens","✋"),
      choice("bt1","a, e, i, o, u are the ___.",["vowels","digraphs","end blends"],"vowels","🔡"),
      select("bt2","dog",["1","2","3","4"],"1","🐶"),
      select("bt3","apple",["1","2","3","4"],"2","🍎"),
      select("bt4","ladybug",["1","2","3","4"],"3","🐞"),
      select("bt5","salamander",["1","2","3","4"],"4","🦎"),
      select("bt6","cactus",["1","2","3","4"],"2","🌵"),
      select("bt7","important",["1","2","3","4"],"3","⭐")
    ],"Count the times your mouth opens. dog (1) · ap/ple (2) · la/dy/bug (3) · sal/a/man/der (4) · cac/tus (2) · im/por/tant (3). Vowels: a, e, i, o, u."),
    la("Closed or open?","A closed syllable ends with a consonant. An open syllable ends with a vowel.",
      [["cat","closed"],["sun","closed"],["cup","closed"],["go","open"],["she","open"],["hi","open"],["soft","closed"],["shell","closed"],["help","closed"],["me","open"]]
        .map(([w,a])=>select(`co-${w}`,w,OC,a,"🔤")),
      "Closed: cat, sun, cup, soft, shell, help · Open: go, she, hi, me")
  ];

  // ───────── Part 12 · Inflection ending -ing (video Dl8g2pZ82ME + pictures from the Class Diary) ─────────
  const ING=[["2026-10-26/ing-drink","the cat","It is ___ the water.","drinking",["drinks","drink"]],["2026-10-26/ing-fly","the dog","It is ___ on the rug.","flying",["flies","fly"]],
    ["2026-10-26/ing-jump","Pikachu","He is ___ up and down.","jumping",["jumps","jump"]],["2026-10-28/ing-climb","the monkey","It is ___ the tree.","climbing",["climbs","climb"]],
    ["2026-10-28/ing-clean","Tom","He is ___ the house.","cleaning",["cleans","clean"]],["2026-10-28/ing-write","the girl","She is ___ a letter.","writing",["writes","writting"]],
    ["2026-11-04/ing-cut","the hamster","It is ___ the cucumber.","cutting",["cuting","cuts"]],["2026-11-04/ing-play","the cat","It is ___ the piano.","playing",["plays","play"]],
    ["2026-11-04/ing-laugh","Jerry","He is ___.","laughing",["laughs","laugh"]],["2026-11-04/ing-wash","Spongebob","He is ___ the dishes.","washing",["washes","wash"]],
    ["2026-11-04/ing-paint","the dog","It is ___ a picture.","painting",["paints","paint"]],["2026-11-04/ing-hop","the kangaroo","It is ___.","hopping",["hoping","hops"]]];
  const ELF=[["sit","sitting","I’m ___ in a chair.","🪑",["siting","sits"]],["push","pushing","I’m ___ a cart.","🛒",["push","pushs"]],["pull","pulling","I’m ___ a wagon.","🛻",["pull","puling"]],
    ["sing","singing","I’m ___ a song.","🎤",["sing","singging"]],["read","reading","I’m ___ a book.","📖",["read","readding"]],["wash","washing","I’m ___ my hands.","🧼",["wash","washs"]],
    ["brush","brushing","I’m ___ my hair.","🪮",["brush","brushs"]],["dry","drying","I’m ___ my hair.","💨",["dry","driing"]]];
  const P12=[
    la("Inflection ending -ing","Add the ending -ing to an action word to tell what is happening now.",[
      choice("i0","We add -ing to an action word to tell what is happening ___.",["now","yesterday","tomorrow"],"now","⏰"),
      pic(choice("i1","“He is kick the ball.” ✗ → He is ___ the ball.",["kicking","kick","kicks"],"kicking","⚽"),A+"2026-10-26/ing-kick.webp"),
      pic(choice("i2","“The dinosaur is throw the ball.” ✗ → The dinosaur is ___ the ball.",["throwing","throw","throwwing"],"throwing","🦖"),A+"2026-10-26/ing-throw.webp"),
      pic(choice("i3","“Luffy is eat the feast.” ✗ → Luffy is ___ the feast.",["eating","eatting","eat"],"eating","🍖"),A+"2026-10-26/ing-eat.webp"),
      choice("i4","“The penguin is run in the snow.” ✗ → The penguin is ___ in the snow.",["running","runing","run"],"running","🐧"),
      choice("i5","“The cat is sit on the chair.” ✗ → The cat is ___ on the chair.",["sitting","siting","sit"],"sitting","🐈")
    ],"He is kicking the ball. · The dinosaur is throwing the ball. · Luffy is eating the feast. · The penguin is running in the snow. · The cat is sitting on the chair."),
    la("What is happening now?","Look at the picture. Choose the action word with -ing.",
      ING.map(([img,who,s,a,x],i)=>pic(choice(`ip${i}`,`What is ${who} doing? ${s}`,[a,...x],a,"🎬"),`${A}${img}.webp`)),
      ING.map(([,,s,a])=>s.replace("___",a)).join(" · ")),
    la("Video · What Are You Doing? (-ing)","Watch the video. Choose the word with -ing.",
      ELF.map(([b,w,q,e,x])=>choice(`elf-${b}`,`${b} → What are you doing? ${q}`,[w,...x],w,e)),
      "What are you doing? "+ELF.map(([,w,q])=>q.replace("___",w)).join(" · ")),
    la("Add -ing","Add -ing to the action word.",[
      choice("ad1","pack + ing = ___",["packing","packking","packs"],"packing","🎒"),
      choice("ad2","help + ing = ___",["helping","helpping","helps"],"helping","🤝"),
      choice("ad3","swim + ing = ___",["swimming","swiming","swims"],"swimming","🏊"),
      choice("ad4","run + ing = ___",["running","runing","runed"],"running","🏃"),
      choice("ad5","ask + ing = ___",["asking","askking","asks"],"asking","🙋"),
      choice("ad6","jump + ing = ___",["jumping","jumpping","jumped"],"jumping","🦘")
    ],"packing · helping · asking · jumping · swim → swimming, run → running (double the last letter)")
  ];

  // ───────── Part 13 · -ed and -ing endings (Wordwall 15261175) + -ed ─────────
  const ED=(G.eding&&G.eding.rows)||[],SND=["/t/","/d/","/id/"];
  const P13=[
    la("Game · -ed and -ing endings (Wordwall)","Add the ending. Choose the right word.",
      ED.map((r,i)=>pic(choice(`ei${i}`,`${r.base} + ${r.end} → ___`,[r.answer,...r.wrong],r.answer,"✍️"),r.img)),
      ED.map(r=>`${r.base} + ${r.end} → ${r.answer}`).join(" · ")+". Double the last letter: swim → swimming, hop → hopped. Drop the e: make → making, like → liked."),
    la("-ed ending","Add the ending -ed to an action word to tell about something that already happened.",[
      choice("ed0","We add -ed to an action word to tell about something that ___.",["already happened","is happening now","will happen tomorrow"],"already happened","⏪"),
      choice("ed1","Yesterday I ___ the bus.",["missed","miss","missing"],"missed","🚌"),
      choice("ed2","Dan ___ me fix the clock yesterday.",["helped","help","helping"],"helped","⏰"),
      choice("ed3","“Yesterday Dad paint the shed.” ✗ → Yesterday Dad ___ the shed.",["painted","paints","painting"],"painted","🎨")
    ],"-ed = already happened: missed · helped · painted."),
    la("Add -ed","Add -ed to each action word.",[
      choice("ae1","dress + ed = ___",["dressed","dressd","dresseed"],"dressed","👗"),
      choice("ae2","mix + ed = ___",["mixed","mixxed","mixd"],"mixed","🥣"),
      choice("ae3","spill + ed = ___",["spilled","spild","spilld"],"spilled","🥛")
    ],"dressed · mixed · spilled"),
    la("-ed endings · What sound?","Say the word. What sound does -ed make?",
      [["jumped","/t/"],["played","/d/"],["rested","/id/"],["kissed","/t/"],["loved","/d/"],["waited","/id/"],["chewed","/d/"],["wanted","/id/"]].map(([w,a])=>select(`es-${w}`,w,SND,a)),
      "/t/: jumped, kissed · /d/: played, loved, chewed · /id/: rested, waited, wanted (after t or d, -ed sounds like /id/)."),
    la("Now or already happened?","-ing tells what is happening now. -ed tells about something that already happened.",
      [["jumping","happening now"],["jumped","already happened"],["helped","already happened"],["helping","happening now"],["playing","happening now"],["played","already happened"]]
        .map(([w,a])=>select(`na-${w}`,w,["happening now","already happened"],a)),
      "happening now: jumping, helping, playing · already happened: jumped, helped, played")
  ];

  // ═════════ Class Diary 08/12 (Unit 2 Review, thi 09/12) ═════════
  const G8=window.LA_GAMES_0812||{digraph:{rows:[],voiced:{}},video:{pairs:[]},contractions:{rows:[],words:[],not:[]},commas:{rows:[]},plurals:{rows:[]},worksheet:[],fix:[],story:[],sounds:[]};
  const OK=["It’s correct!","It’s NOT correct!"];
  const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
  // ───────── Part 14 · 2.1 Consonant digraph · Game (Wordwall 20384141, 14 tranh) ─────────
  const P14=[
    ...chunk(G8.digraph.rows,7).map((rows,k)=>la("Consonant digraph · Game",`Game (Wordwall): Look at the picture. Which digraph is missing? (${k*7+1}–${k*7+rows.length})`,
      rows.map(r=>pic(select("dg"+r.word,`${r.blank} — which digraph is missing?`,r.choices,r.answer,"🔤"),r.img)),rows.map(r=>`${r.word} (${r.answer})`).join(" · "))),
    la("Consonant digraph · th sound","Look at the picture. Say the word.",[pic(fixed("voiced","father — which th sound do you hear?",G8.digraph.voiced.choices||[],G8.digraph.voiced.answer,"🗣️"),G8.digraph.voiced.img)],
      "father has the voiced th sound, like the, that, this. thumb has the unvoiced th sound."),
    la("Consonant digraph · Find the word","Use the words from the game.",[
      choice("bsh","Which word begins with sh?",["shark","chest","thumb"],"shark","🦈"),
      choice("bch","Which word begins with ch?",["cheese","sheep","phone"],"cheese","🧀"),
      choice("bth","Which word begins with th?",["thirty","shower","whale"],"thirty","3️⃣"),
      choice("eth","Which word ends with th?",["tooth","ship","chicken"],"tooth","🦷"),
      choice("bph","Which word begins with ph (the /f/ sound)?",["phone","thumb","shoes"],"phone","📱"),
      choice("bwh","Which word begins with wh?",["whale","sheep","cheese"],"whale","🐋"),
      choice("odd","Which word does NOT begin with sh?",["chicken","ship","shoes"],"chicken","🐔")
    ],"sh: shark, ship, shoes · ch: cheese, chicken · th: thirty, tooth (th at the end) · ph: phone · wh: whale.")
  ];
  // ───────── Part 15 · 2.2 Contraction · slide + video 0_NVE-yttBE ─────────
  const VP=G8.video.pairs,VONE=VP.map(p=>p[1]),VTWO=VP.map(p=>p[0]);
  const P15=[
    la("Contraction","Think about the slide: He + is = He’s.",[
      choice("c1","How many words join together to make a contraction?",["2","1","3"],"2","🔗"),
      choice("c2","Which mark takes the place of the missing letters?",["an apostrophe (’)","a comma (,)","a question mark (?)"],"an apostrophe (’)","✏️"),
      choice("c3","He is → He’s. Which letter is taken away?",["i","h","s"],"i","✂️"),
      choice("c4","Which sentence uses a contraction?",["He’s going to school.","He is going to school.","He goes to school."],"He’s going to school.","🏫")
    ],"A contraction is 2 words joined together. We take away some letters and replace them with an apostrophe (’). He + is = He’s: the letter i is taken away."),
    la("Contraction · Video","Video: two words become one. Choose the contraction.",VP.map(([two,one])=>select("a"+one,`${two} → ___`,VONE,one,"🎵")),VP.map(([a,b])=>`${a} → ${b}`).join(" · ")),
    la("Contraction · Video","Which two words make the contraction?",VP.map(([two,one])=>select("b"+one,`${one} = ___`,VTWO,two,"🔍")),VP.map(([a,b])=>`${b} = ${a}`).join(" · ")),
    la("Contraction · Video sentences","Say the sentence with a contraction.",VP.map(([two,one,sent],i)=>{
      const others=VP.filter((_,j)=>j!==i).map(p=>cap(p[1]));const opts=[cap(one),others[i%others.length],others[(i+3)%others.length]];
      return choice("s"+one,`${sent.replace(cap(one),cap(two))} → ${sent.replace(cap(one),"___")}`,opts,cap(one),"💬")}),VP.map(p=>p[2]).join(" "))
  ];
  // ───────── Part 16 · 2.2 Contraction · Game (Baamboozle 1116709, 21 thẻ + 2 thẻ isn’t/aren’t) ─────────
  const P16=[
    ...chunk(G8.contractions.rows,7).map((rows,k)=>la("Contraction · Game",`Game (Baamboozle): Say it with a contraction. (${k*7+1}–${k*7+rows.length})`,
      rows.map(([q,a],i)=>select(`g${k}${i}`,q,G8.contractions.words,a,"💬")),rows.map(([q,a])=>`${q} → ${a}`).join(" · "))),
    la("Contraction · not","Two ways to say “not”.",[
      ...G8.contractions.not.map(([q,blank,a,c],i)=>choice("n"+i,`${q} → ${blank}`,c,a,"❌")),
      choice("dont","I do not like rain. → I ___ like rain.",["don’t","can’t","isn’t"],"don’t","🌧️"),
      choice("cant","She can not swim. → She ___ swim.",["can’t","don’t","aren’t"],"can’t","🏊")
    ],"No, it isn’t. · No, they aren’t. · do not → don’t · can not → can’t.")
  ];
  // ───────── Part 17 · 2.3 Commas in series · slide + Game (Baamboozle 114894, 24 thẻ) ─────────
  const P17=[
    la("Commas in series","Think about the slide: I play with dolls, blocks, and kites.",[
      choice("k1","We use commas when a list has ___ or more nouns.",["3","2","1"],"3","📝"),
      choice("k2","Commas ___ the nouns in a list.",["separate","join","hide"],"separate","✂️"),
      multi("k3","“I play with dolls, blocks, and kites.” Which words come right before a comma? Choose 2.",["dolls","blocks","kites","play"],["dolls","blocks"],"🧸")
    ],"When a writer makes a list of 3 or more nouns, they have to use a comma ( , ) to separate them. I play with dolls, blocks, and kites."),
    ...chunk(G8.commas.rows,8).map((rows,k)=>la("Commas in series · Game",`Game (Baamboozle): Is the comma use correct? (${k*8+1}–${k*8+rows.length})`,
      rows.map(([t,c],i)=>fixed(`m${k}${i}`,t,OK,c?OK[0]:OK[1],c?"✅":"🔍")),rows.map(([t,c])=>`${c?"✓":"✗"} ${t}`).join(" · ")+" — every noun in the list has a comma after it, also before “and” / “or”.")),
    la("Commas in series · Your turn","Where do the commas go?",[
      choice("k4","“We see cats dogs and birds.” Where do the commas go?",["after cats and after dogs","after We and after see","after birds"],"after cats and after dogs","🐈"),
      choice("k5","Which one needs commas?",["red blue and green","a red ball","the big dog"],"red blue and green","🎨")
    ],"We see cats, dogs, and birds. · red, blue, and green.")
  ];
  // ───────── Part 18 · 2.4 Notebook (fix each sentence) + 2.5 Reading Comprehension (Curly) + Optional worksheet ─────────
  const P18=[
    la("Notebook · Fix each sentence","What does each sentence need?",[
      choice("f1","“can you hop like a frog” — What does it need?",["a capital letter and a question mark","commas","an apostrophe"],"a capital letter and a question mark","🐸"),
      choice("f2","“Its not my ball.” — What does it need?",["an apostrophe: it is → it’s","a question mark","commas"],"an apostrophe: it is → it’s","⚽"),
      choice("f3","“The dogs bone is big.” — What does it need?",["an apostrophe to show the bone belongs to the dog","a question mark","commas in a list"],"an apostrophe to show the bone belongs to the dog","🦴"),
      choice("f4","“I like apples bananas and grapes.” — What does it need?",["commas to separate the list","a question mark","an apostrophe"],"commas to separate the list","🍎")
    ],"Can you hop like a frog? · It’s not my ball. · The dog’s bone is big. · I like apples, bananas, and grapes."),
    la("Fix the sentence · Your turn","Use the same rules.",[
      choice("f5","“where is my hat” — Which end mark does it need?",["a question mark (?)","a period (.)","a comma (,)"],"a question mark (?)","👒"),
      choice("f6","“The cats toy is red.” — Whose toy is it?",["the cat’s","the dog’s","the boy’s"],"the cat’s","🐱"),
      choice("f7","“Hes my friend.” — Hes should be the contraction of ___.",["he is","he has","his"],"he is","🧒"),
      choice("f8","“I see a pig a cow and a hen.” — How many commas does it need?",["2","1","3"],"2","🐷")
    ],"Where is my hat? · The cat’s toy is red. · He’s my friend. · I see a pig, a cow, and a hen."),
    la("Reading Comprehension · Curly","Read the story. Answer the questions.",[
      fixed("r1","What was the doll called?",["Carly","Crissy","Cathy","Curly"],"Curly","🎎"),
      fixed("r2","Which shop did they go to?",["paper shop","carpet shop","toy shop"],"carpet shop","🏬"),
      fixed("r3","Where was Curly left?",["in the car","in the street","in the shop"],"in the shop","📍"),
      fixed("r4","What did the girl do when she lost the doll?",["shouted","cried","went to sleep"],"cried","😢"),
      choice("what","What is Curly?",["a doll","a girl","a dog"],"a doll","🧸"),
      choice("why","Why did the girl cry?",["She could not find Curly.","She was hungry.","She fell down."],"She could not find Curly.","❓"),
      choice("who","Who gave Curly back?",["the man","Mum","her friend"],"the man","🤝"),
      fixed("first","What happens FIRST?",["Mum took me to the carpet shop.","I cried when I could not find Curly.","We went back and the man gave her to me."],"Mum took me to the carpet shop.","1️⃣"),
      fixed("last","What happens LAST?",["We went back and the man gave her to me.","I left Curly in the shop.","Mum took me to the carpet shop."],"We went back and the man gave her to me.","🔚")
    ],G8.story.join(" "),{readingId:"u2curly"})
  ];
  // ───────── Part 19 · 2.6 Singular and Plural Nouns · slide + worksheet + Game (Baamboozle 549403, 21 tranh) ─────────
  const P19=[
    la("Singular and Plural","Think about the slide and the worksheet.",[
      choice("p1","A singular noun means you have ___.",["1 noun","2 nouns","no nouns"],"1 noun","☝️"),
      choice("p2","A plural noun means you have ___.",["2 or more nouns","1 noun","no nouns"],"2 or more nouns","✌️"),
      choice("p3","To make most nouns plural, we add ___.",["s or es","ing","ed"],"s or es","➕"),
      choice("p4","one box → many ___",["boxes","boxs","boxies"],"boxes","📦"),
      choice("p5","Which noun is plural?",["dogs","dog","a dog"],"dogs","🐕"),
      choice("p6","one bus → two ___",["buses","buss","bus"],"buses","🚌"),
      choice("p7","Which word needs -es to make it plural?",["waitress","door","towel"],"waitress","🍽️")
    ],"Singular means when you have 1 noun. Plural means when you have 2 or more nouns. Add s or es. If the noun ends in -s, -ss, -sh, -ch, -x, or -z, add -es: bus → buses, waitress → waitresses."),
    la("Singular and Plural · Worksheet","Write the plural form of each noun.",G8.worksheet.map(([w,pl])=>({id:"w"+w,label:`${w} = ___`,type:"fill",answer:[pl],icon:"✍️"})),G8.worksheet.map(([w,pl])=>`${w} → ${pl}`).join(" · ")),
    ...chunk(G8.plurals.rows,7).map((rows,k)=>la("Singular and Plural · Game",`Game (Baamboozle): What is the correct plural noun? (${k*7+1}–${k*7+rows.length})`,
      rows.map(r=>pic(choice("g"+r.word,`What is the correct plural noun of ${r.word}?`,[r.answer,r.wrong],r.answer,"🔢"),r.img)),rows.map(r=>`${r.word} → ${r.answer}`).join(" · ")))
  ];
  // ───────── Part 20 · 2.7 Beginning, middle, and final sound ─────────
  const SN2=[["bug","middle","/u/",["/b/","/u/","/g/"],"🐛"],["desk","final","/k/",["/d/","/e/","/k/"],"🗄️"],["ship","beginning","/sh/",["/sh/","/i/","/p/"],"🚢"],["bed","middle","/e/",["/b/","/e/","/d/"],"🛏️"],
    ["phone","beginning","/f/",["/f/","/p/","/h/"],"📱"],["fish","final","/sh/",["/f/","/i/","/sh/"],"🐟"],["sun","beginning","/s/",["/s/","/u/","/n/"],"☀️"],["ten","final","/n/",["/t/","/e/","/n/"],"🔟"],
    ["map","middle","/a/",["/m/","/a/","/p/"],"🗺️"],["rug","middle","/u/",["/r/","/u/","/g/"],"🟫"],["leg","final","/g/",["/l/","/e/","/g/"],"🦵"],["hen","beginning","/h/",["/h/","/e/","/n/"],"🐔"],
    ["cup","final","/p/",["/k/","/u/","/p/"],"☕"],["chin","beginning","/ch/",["/ch/","/i/","/n/"],"🙂"]];
  const P20=[
    la("Beginning, middle, and final sound","Class Diary words: cat · zebra · pig · hat · car · pen.",G8.sounds.map(([w,pos,a,c,icon])=>select("d"+w,`What is the ${pos} sound in ${w}?`,c,a,icon)),
      "Beginning sounds: cat /c/ · zebra /z/. Middle sounds: pig /i/ · hat /a/. Final sounds: car /r/ · pen /n/."),
    la("Beginning, middle, and final sound · Unit 2 words","Say the word. Listen for the sound.",SN2.map(([w,pos,a,c,icon])=>select("u"+w,`What is the ${pos} sound in ${w}?`,c,a,icon)),
      SN2.map(([w,pos,a])=>`${w}: ${pos} ${a}`).join(" · ")),
    la("Same sound","Which word has the same sound?",[
      choice("same1","Which word has the same beginning sound as cat?",["cup","hat","pig"],"cup","🐱"),
      choice("same2","Which word has the same middle sound as pig?",["fish","hat","car"],"fish","🐷"),
      choice("same3","Which word has the same final sound as pen?",["sun","pig","cat"],"sun","🖊️"),
      choice("same4","Which word has the same middle sound as hat?",["map","pen","bug"],"map","👒")
    ],"cat – cup (/c/ at the beginning) · pig – fish (/i/ in the middle) · pen – sun (/n/ at the end) · hat – map (/a/ in the middle).")
  ];

  // ───────── Remember (định nghĩa nguyên văn diary, gom theo Class Diary) + links ─────────
  const NOTES=[
    "(08/12) Consonant digraph: ch: chest · chicken · cheese · sh: shower · sheep · ship · shark · shoes · th: thirty · thumb · tooth · ph: phone · wh: whale",
    "(08/12) Contraction: A contraction is 2 words joined together. To do this - we have to take away some letters and replace them with an apostrophe → ’",
    "(08/12) He + is = He’s. He is going to school. → He’s going to school.",
    "(08/12) [table:Two words|Contraction] Video: two words become one ¦ "+G8.video.pairs.map(([a,b])=>`${a} = ${b}`).join(" ¦ "),
    "(08/12) Commas in series: When a writer makes a list of 3 or more nouns, they have to use a comma ( , ) to separate them. I play with dolls, blocks, and kites.",
    "(08/12) [table:Fix each sentence|Write it correctly] Notebook ¦ "+G8.fix.map(([a,b])=>`${a} = ${b}`).join(" ¦ "),
    "(08/12) Singular and Plural: Singular means when you have 1 noun. Plural means when you have 2 or more nouns.",
    "(08/12) What do we have to do to a noun if we want to make it plural? ADD S OR ES. A box → many boxes · a dog → 50 dogs",
    "(08/12) Plural rules: To make regular nouns plural, add -s to the end: cat → cats. If the singular noun ends in -s, -ss, -sh, -ch, -x, or -z, add -es at the end to make it plural: bus → buses.",
    "(08/12) [table:Sound|Examples] Beginning, middle, and final sound ¦ Beginning sounds = cat · zebra ¦ Middle sounds = pig · hat ¦ Final sounds = car · pen",
    "(07/12) Essential question: "+EQ5,
    "(07/12) Short /e/ sound: leg · head",
    "(07/12) Short /u/ sound: umbrella · bug · hug · up",
    "(07/12) Some words have a blend at the end of the word. We call these end blends: vest · pest · lamp · pond · mint · pink · desk",
    "(07/12) Noun: A noun is a word that names a place, person or thing.",
    "(07/12) Proper nouns: Nouns that are names - like Doraemon - need a capital letter all the time!",
    "(07/12) Common nouns: phone · elephant · sea - We don’t need a capital letter for these ones!",
    "(07/12) Closed syllable: rab/bit · bas/ket · cab/in",
    "(07/12) Inflection ending -ing: He is kick the ball ✗ → He is kicking the ball ✔",
    "(02/12) Irregular plural nouns: Irregular plural nouns use new words to name more than one. They do not end in -s or -es.",
    "(25/11) Plural nouns with -es: Add the ending -es to naming words that end in ss, z, x, sh, and ch to make them mean “more than one.” dish + es = dishes",
    "(18/11) Consonant digraphs: The letters ch and tch stand for the sound you hear at the beginning of chip and the end of ditch. The letters wh stand for the sound at the beginning of when. The letters ph stand for the sound at the end of graph.",
    "(09/11) Closed syllables: When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually short.",
    "(05/11) Consonant digraphs sh, th, -ng: Two letters make one sound. fish · thin · ring",
    "(28/10) Phoneme blending: Say the sounds in a word. Blend the sounds together and say the word: /kōōōld/, cold.",
    "(26/10) Inflectional ending -ing: Add the ending -ing to an action word to tell what is happening now.",
    "(15/10) Singular and plural: A singular noun names one person, one place, or one thing. A plural noun names more than one person, place, or thing.",
    "(13/10) Rhyme: Bug and rug rhyme because they both end with the same sounds.",
    "(12/10) Short u: The letter u can make the short u sound you hear in rug.",
    "(07/10) -ed ending: Add the ending -ed to an action word to tell about something that already happened."];
  const notes=n=>({id:`notes-la-u2-p${n}`,title:"Remember — Language Arts Unit 2",byline:"Unit 2 Weeks 1–5 · Class Diary 01/10–08/12/2026",mode:"notes",text:NOTES.join("\n")});
  const LINK={
    su:{label:"Game: Short vowel u (Baamboozle)",url:"https://www.baamboozle.com/index.php/game/709861"},
    noun:{label:"Video: What is a Noun?",url:"https://youtu.be/9cu7C07pNbA"},
    pl:{label:"Game: Regular and irregular plural nouns (Wordwall)",url:"https://wordwall.net/resource/4945505/regular-and-irregular-plural-nouns"},
    oc:{label:"Game: Open and Closed Syllables (Baamboozle)",url:"https://www.baamboozle.com/game/465723"},
    ing:{label:"Video: What Are You Doing? (-ing)",url:"https://youtu.be/Dl8g2pZ82ME"},
    ed:{label:"Game: -ed and -ing endings (Wordwall)",url:"http://wordwall.net/resource/15261175/english/ed-and-ing-endings"},
    dg8:{label:"Game: Consonant digraph game (Wordwall)",url:"https://wordwall.net/resource/20384141/consonant-digraph-game"},
    conv:{label:"Video: Contractions",url:"https://youtu.be/0_NVE-yttBE"},
    cong:{label:"Game: Basic Grammar Contractions (Baamboozle)",url:"https://www.baamboozle.com/game/1116709"},
    com:{label:"Game: Commas in a Series (Baamboozle)",url:"https://www.baamboozle.com/game/114894"},
    plg:{label:"Game: Singular and Plural Nouns (Baamboozle)",url:"https://www.baamboozle.com/game/549403"}
  };
  const links=(n,keys,day="07/12")=>keys.length?[{id:`bonus-la-u2-p${n}`,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links:keys.map(k=>LINK[k]),text:""}]:[];
  // groups: [tiêu đề, phụ đề, số thẻ]
  const PARTS=[
    {cards:P1,sub:"Practice Test · test format (Reading · HFW · Phonemic · Phonics · Grammar)",groups:[["Reading Comprehension","Max and the Map",1],["High-Frequency Words","Unit 2",1],["Phonemic Awareness","blend · middle sound · rhyme",1],["Phonics","short e, u · blends · digraphs",1],["Grammar","nouns · plurals · -ing",1]],
      readings:[{id:"u2story",title:"Max and the Map",byline:"Practice story · words from Unit 2",mode:"reference",text:STORY}],links:["su","pl","ing"]},
    {cards:P2,sub:"Build background · Phonics: Short e",groups:[["Build Background","Essential Question",1],["Phonics · Short e","e and ea",8]],links:["su"]},
    {cards:P3,sub:"Phonics: Short u · Game Short vowel u (Baamboozle)",groups:[["Phonics · Short u","rug · cub",1],["Game · Short vowel u","Baamboozle · 20 pictures",2],["Short u practice","short u or short a · read together",3]],links:["su"]},
    {cards:P4,sub:"Phonics: Consonant digraphs ch, -tch, wh, ph · sh, th, -ng",groups:[["ch, -tch, wh, ph","two or three letters, one sound",4],["sh, th, -ng","two letters, one sound",2]],links:["su"]},
    {cards:P5,sub:"Phoneme Awareness: Blend Words · End blends",groups:[["Blend Words","end blends with pictures",1],["Phoneme Blending","say the sounds, say the word",1],["Phoneme Addition","add a sound",1],["End blends","read and find",1],["Same middle sound","short u · short e",1]],links:["su"]},
    {cards:P6,sub:"Words rhyme / Rhyming words",groups:[["Rhyming words","end with the same sounds",5]],links:["su"]},
    {cards:P7,sub:"Grammar: Noun · Video What is a Noun? · Common and proper nouns",groups:[["Noun","person · place · thing",1],["Video · What is a Noun?","person · place · thing",1],["Nouns in sentences","noun or action verb · identify the nouns",2],["Common and proper nouns","capital letters",2]],links:["noun"]},
    {cards:P8,sub:"Grammar: Regular and irregular plural nouns · Game (Wordwall · 25 questions)",groups:[["Singular and plural","-s · -es · irregular",2],["Game · Plural nouns","Wordwall · 25 pictures",3]],links:["pl"]},
    {cards:P9,sub:"Grammar: Irregular plural nouns · Plural nouns with -es · Fix the sentence",groups:[["Irregular plural nouns","pictures",1],["Plural nouns with -es","s · x · z · ch · sh",1],["Singular or plural?","in a sentence",1],["Fix the sentence","plural nouns",2]],links:["pl"]},
    {cards:P10,sub:"Closed Syllable · Game Open and Closed Syllables (Baamboozle · 29 syllables)",groups:[["Closed Syllable","short vowel",1],["Game · Open and Closed Syllables","Baamboozle · 29 syllables",3]],links:["oc"]},
    {cards:P11,sub:"Closed Syllable · Split the word · Count the syllables",groups:[["Split the word","closed syllables",2],["Syllables","count the beats",1],["Closed or open?","consonant or vowel at the end",1]],links:["oc"]},
    {cards:P12,sub:"Inflection ending -ing · Video What Are You Doing?",groups:[["Inflection ending -ing","fix the sentence",1],["What is happening now?","pictures",1],["Video · What Are You Doing?","-ing",1],["Add -ing","spelling",1]],links:["ing"]},
    {cards:P13,sub:"-ed and -ing endings · Game (Wordwall) · -ed sounds",groups:[["Game · -ed and -ing endings","Wordwall · 10 pictures",1],["-ed ending","already happened · add -ed · -ed sounds",3],["Now or already happened?","-ing · -ed",1]],links:["ed","ing"]},
    {cards:P14,sub:"Consonant digraph · Game (Wordwall · 14 pictures)",groups:[["Consonant digraph · Game","Wordwall · pictures",2],["th sound","voiced th",1],["Find the word","sh · ch · th · ph · wh",1]],links:["dg8"],day:"08/12"},
    {cards:P15,sub:"Contraction · slide · Video (two words become one)",groups:[["Contraction","He + is = He’s",1],["Video · Contractions","two words → one word",2],["Video · Sentences","You’re clever!",1]],links:["conv"],day:"08/12"},
    {cards:P16,sub:"Contraction · Game Basic Grammar Contractions (Baamboozle · 23 cards)",groups:[["Game · Basic Grammar Contractions","Baamboozle",3],["Contractions with not","isn’t · aren’t · don’t · can’t",1]],links:["cong","conv"],day:"08/12"},
    {cards:P17,sub:"Commas in series · Game Commas in a Series (Baamboozle · 24 cards)",groups:[["Commas in series","3 or more nouns",1],["Game · Commas in a Series","correct or not?",3],["Your turn","where do the commas go?",1]],links:["com"],day:"08/12"},
    {cards:P18,sub:"Notebook: Fix each sentence · Reading Comprehension: Curly · Optional worksheet",groups:[["Notebook · Fix each sentence","capital letter · ? · ’ · commas",1],["Fix the sentence · Your turn","same rules",1],["Reading Comprehension","Curly",1]],
      readings:[{id:"u2curly",title:"Curly",byline:"Reading Comprehension · Class Diary 08/12",mode:"reference",images:["assets/2026-12-08/la-story.webp","assets/2026-12-08/la-story-q.webp"],text:G8.story.join("\n")},...(G8.worksheetLA?[G8.worksheetLA]:[])],links:[],day:"08/12"},
    {cards:P19,sub:"Singular and Plural Nouns · Worksheet · Game (Baamboozle · 21 pictures)",groups:[["Singular and Plural","add s or es",1],["Worksheet","write the plural form",1],["Game · Singular and Plural Nouns","Baamboozle · pictures",3]],links:["plg"],day:"08/12"},
    {cards:P20,sub:"Beginning, middle, and final sound",groups:[["Class Diary words","cat · pig · car",1],["Unit 2 words","beginning · middle · final",1],["Same sound","which word matches?",1]],links:[],day:"08/12"}
  ];
  const groupsOf=(cards,parts)=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  // Thứ tự hiển thị (user 08/12/2026): Part khớp đầu mục diary 07/12 lên trước (theo thứ tự diary: EQ/short e → short u → blend words
  //   → nouns → plurals → closed syllable → rhyming → -ing); kiến thức cũ hơn ở sau (digraphs, -ed, đề thử toàn Unit 2).
  // id theo chủ đề (la-u2-practice-<key>, không dùng đuôi -pN vì web hiểu -pN là số Part và tự xếp theo số).
  // Kết quả đã làm ở id cũ la-u2-practice-p<số cũ> được chép sang id mới (bài làm + History) một lần trên máy bé.
  // 08/12: các Part của diary 08/12 lên ĐẦU (đúng thứ tự diary 2.1 → 2.7); Part digraphs cũ cũng thuộc đầu mục 2.1 nên đi cùng.
  const ORDER=[[14,"e","digraph-game"],[4,"e","digraphs"],[15,"e","contractions"],[16,"e","contractions-game"],[17,"e","commas"],[18,"e","fix-reading"],[19,"e","plurals-game"],[20,"e","sounds"],
    [2,"d","short-e"],[3,"d","short-u"],[5,"d","blend"],[7,"d","nouns"],[8,"d","plurals"],[9,"d","irregular"],[10,"d","closed-game"],
    [11,"d","closed-split"],[6,"d","rhyme"],[12,"d","ing"],[13,"o","ed-ing"],[1,"u","test-format"]];
  const TAG={e:"Class Diary 08/12",d:"Class Diary 07/12",o:"Earlier Unit 2 lessons",u:"Whole Unit 2"};
  try{
    const ls=window.localStorage,S="grade1-review-list-v4-",H="grade1-review-history-v1";
    const map=Object.fromEntries(ORDER.map(([old,,key],i)=>[`la-u2-practice-p${old}`,{id:`la-u2-practice-${key}`,title:`Practice Test - Part ${i+1}`}]));
    for(const [from,to] of Object.entries(map)){const v=ls.getItem(S+from);if(v&&!ls.getItem(S+to.id)) ls.setItem(S+to.id,v)}
    const hist=JSON.parse(ls.getItem(H)||"[]");let changed=false;
    const cur=Object.fromEntries(ORDER.map(([,,key],i)=>[`la-u2-practice-${key}`,`Practice Test - Part ${i+1}`]));
    if(Array.isArray(hist)) hist.forEach(e=>{const to=map[e&&e.quizId];if(to){e.quizId=to.id;e.quizTitle=to.title;delete e.lesson;delete e.lessonDate;delete e.part;changed=true}
      else if(e&&cur[e.quizId]&&e.quizTitle!==cur[e.quizId]){e.quizTitle=cur[e.quizId];delete e.lesson;delete e.lessonDate;delete e.part;changed=true}});
    if(changed) ls.setItem(H,JSON.stringify(hist));
  }catch(e){}
  // User 08/12/2026: “đẩy toàn bộ quiz liên quan đến class diary hôm nay và hôm qua lên thành các parts đầu” → bộ Unit Test xếp CHUNG
  //   Practice Test + Plus theo hạng: 08/12 (Practice 100+, Plus 200+) → 07/12 (Practice 300+, Plus 400+) → kiến thức cũ (500+, 600+).
  //   Hai file đẩy bài vào window.LA_U2_QUEUE; quiz-summary-la-u2-plus.js (nạp sau) sắp theo hạng rồi registerQuiz (thứ tự hiện trên web).
  const QUEUE=window.LA_U2_QUEUE=window.LA_U2_QUEUE||[];
  ORDER.forEach(([old,tag,key],i)=>{
    const n=i+1,p=PARTS[old-1];
    QUEUE.push({rank:(tag==="e"?100:tag==="d"?300:500)+i,entry:{id:`la-u2-practice-${key}`,uploadDate:"weekly-la-u2",uploadLabel:"Tổng hợp kiến thức Unit 2",uploadSet:"Unit Test",subjectKey:"language",partLimit:35,
      title:`Practice Test - Part ${n}`,
      subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:`Unit 2 · ${TAG[tag]} · Part ${n}/${PARTS.length} · ${p.sub}`,scoreByField:true,
        groups:groupsOf(p.cards,p.groups),questions:p.cards,readings:[...(p.readings||[]),notes(key),...links(key,p.links,p.day)]}}});
  });
})();
