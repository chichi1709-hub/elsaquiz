// TỔNG HỢP KIẾN THỨC — Language Arts Unit 2 · hệ thống "Unit Test" · bộ "Practice Test - Plus".
// User 08/12/2026: "dựa theo folder NKL/Tháng 12/đề tham khảo/ để tạo thêm bài Practice Test - Plus".
// Nguồn: 9 phiếu ảnh (Image*.jpg) + PDF "LA_Grade1_20_Questions_Each" (11 trang × 20 câu).
// Thứ tự (user 08/12): Plus 1–9 = KHỚP đầu mục diary 07/12 (theo thứ tự diary) · Plus 10–13 = kiến thức Unit 2 cũ.
//   Plus 1 Maps + Spelling digraphs · 2 Short e* · 3 Short u* · 4 Digraphs · 5 Plurals -s/-es · 6 Irregular · 7 Revise + Proper nouns
//   8 Closed syllable* · 9 -ing* · 10 Phonemic + Alliteration · 11 Reading + Captions · 12 HFW + Punctuation · 13 Contractions + Commas
//   (* = không có phiếu tham khảo → dựng từ từ/câu/hình trong Class Diary)
//   (bỏ 5 câu trùng lặp để mỗi bài 30–35 câu: 2 câu contraction trong câu, 3 câu viết hoa/dấu câu lặp lại)
// Hai truyện "Rainy Days" / "Sharing with a Friend": phiếu chỉ có câu hỏi, không có bài đọc, và diary cũng không có
//   → viết truyện ngắn khớp đúng các câu hỏi của phiếu. Câu phiếu bị lỗi/mơ hồ thì bỏ (vd. "hop + th", "lazy lion / little dog").
// Ảnh: cắt từ phiếu bằng web/_reference/tao_anh_la_u2_plus.py → assets/la-u2-plus/. REMEMBER chép nguyên văn Class Diary.
(()=>{
  const L="assets/mascot/academy/language.webp",IMG="assets/la-u2-plus/";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const bank=(id,label,words,answer,icon)=>({id,label,type:"select",choices:words,answer,icon,fromWordBank:true});
  const pic=(field,img)=>img?{...field,img:IMG+img+".webp",bigImg:true}:field;
  const SRC=" Source: practice worksheets (LA · Unit 2 Review).";
  const la=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:L,layout:"icon-activity",fields,explain:explain+SRC,...extra});
  const YN=["Yes","No"];
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const GENRES=["Realistic fiction","Fantasy","Nonfiction"];

  // ───────── Plus 1 · Reading Comprehension (2 truyện) + Captions ─────────
  const RAINY="It is Saturday. Russ looks out the window. It is raining!\n\nRuss wants to go to the park. “Can I go out and play?” he asks.\n\n“Not now,” says Mum. “It is raining too hard.”\n\nSo Russ stays inside. Mum gets a big box. Russ and Mum make a boat out of the box.\n\nThen the rain stops. Russ puts on his red boots. He jumps in the puddles. Splash! Splash!\n\n“Rainy days are fun!” says Russ.";
  const SHARE="It is winter. It is cold and snowy.\n\nJill wants to make a snowman with her friends, Ben and Kate. But Jill can not find her warm coat. She looks in her closet. No coat!\n\n“You can wear my scarf,” says Ben. But Jill is still cold.\n\nKate has a warm coat and an extra coat in her bag. She shares the extra coat with Jill.\n\n“Thank you, Kate!” says Jill. “You are a good friend.”\n\nNow the three friends make a big snowman together.";
  const P1=[
    la("Reading · Rainy Days","Read the story. Then answer the questions.",[
      choice("r1","What is the weather on Saturday?",["rainy","sunny","snowy"],"rainy","🌧️"),
      choice("r2","Where does Russ want to go?",["to the park","to the zoo","to school"],"to the park","🏞️"),
      choice("r3","Why does Russ stay inside?",["It is raining too hard.","He is sick.","The park is closed."],"It is raining too hard.","🏠"),
      choice("r4","What do Russ and Mum make?",["a boat out of a box","a cake","a kite"],"a boat out of a box","📦"),
      choice("r5","What does Russ wear to jump in the puddles?",["his red boots","his blue hat","his warm coat"],"his red boots","👢"),
      fixed("r6","What happens LAST?",["Russ jumps in the puddles.","Russ asks, “Can I go out and play?”","Russ and Mum make a boat."],"Russ jumps in the puddles.","🔚"),
      choice("r7","How does Russ feel at the end?",["He has fun.","He is sad.","He is angry."],"He has fun.","😄"),
      choice("r8","Russ is made-up, but this could happen in real life. "+GENRE_HINT+" What is the genre?",GENRES,"Realistic fiction","📖")
    ],"It is raining too hard, so Russ can not go to the park. He stays inside and makes a boat out of a box with Mum. When the rain stops, he puts on his red boots and jumps in the puddles. “Rainy days are fun!” Made-up, but it could happen → realistic fiction.",{readingId:"plus-rainy"}),
    la("Reading · Sharing with a Friend","Read the story. Then answer the questions.",[
      choice("s1","Who is the main character?",["Jill","Ben","Russ"],"Jill","👧"),
      choice("s2","What season is it?",["winter","summer","spring"],"winter","❄️"),
      choice("s3","What does Jill look for in her closet?",["her warm coat","her red boots","her scarf"],"her warm coat","🧥"),
      choice("s4","What does Ben say Jill can wear?",["his scarf","his coat","his hat"],"his scarf","🧣"),
      choice("s5","Who shares a warm coat with Jill?",["Kate","Ben","Mum"],"Kate","🤝"),
      choice("s6","What does Jill say to Kate?",["“Thank you, Kate!”","“Not now.”","“Can I go out and play?”"],"“Thank you, Kate!”","💬"),
      fixed("s7","What happens FIRST?",["Jill can not find her warm coat.","Kate shares the extra coat with Jill.","The three friends make a big snowman."],"Jill can not find her warm coat.","1️⃣"),
      choice("s8","Jill is made-up, but this could happen in real life. "+GENRE_HINT+" What is the genre?",GENRES,"Realistic fiction","📖")
    ],"Jill is the main character. It is winter. She can not find her warm coat in her closet. Ben says she can wear his scarf. Kate shares her extra coat. Jill says, “Thank you, Kate!” Made-up, but it could happen → realistic fiction.",{readingId:"plus-share"}),
    la("Compare the two stories","Think about Rainy Days and Sharing with a Friend.",[
      fixed("c1","Which story is about rain?",["Rainy Days","Sharing with a Friend"],"Rainy Days","🌧️"),
      fixed("c2","Which story is about helping a friend?",["Rainy Days","Sharing with a Friend"],"Sharing with a Friend","🤝"),
      choice("c3","Who wants to go to the park?",["Russ","Jill","Kate"],"Russ","🏞️"),
      choice("c4","What is the problem in Rainy Days?",["It is raining, so Russ can not go to the park.","Jill can not find her coat.","Russ loses his boots."],"It is raining, so Russ can not go to the park.","❓"),
      choice("c5","What is the problem in Sharing with a Friend?",["Jill can not find her warm coat.","It is raining too hard.","Ben is sick."],"Jill can not find her warm coat.","❓"),
      choice("c6","Which is a way to be a good friend?",["share with your friends","take your friend’s toys","say mean words"],"share with your friends","💜")
    ],"Rainy Days is about rain: Russ wants to go to the park but it is raining. Sharing with a Friend is about helping: Jill can not find her coat, and Kate shares one. Good friends share."),
    la("Captions","Captions can tell us more information about a picture.",[
      choice("cp1","What is a caption?",["words that tell about a picture","the title of a book","a map key"],"words that tell about a picture","🖼️"),
      choice("cp2","Where do we find a caption?",["under or next to a picture","at the end of every sentence","on the back cover"],"under or next to a picture","📍"),
      fixed("cp3","Do captions give us information?",YN,"Yes","ℹ️"),
      choice("cp4","We find captions in ___ texts.",["non-fiction","fantasy","rhyming"],"non-fiction","📘"),
      pic(choice("cp5","Choose the best caption for the picture.",["Birds fly in the sky.","Fish swim in the water.","Cats sit on a mat."],"Birds fly in the sky.","🐦"),"hfw-6"),
      pic(choice("cp6","Choose the best caption for the picture.",["Fish swim in the water.","Birds fly in the sky.","Dogs run in the park."],"Fish swim in the water.","🐟"),"irr-15"),
      pic(choice("cp7","Choose the best caption for the picture.",["This is a big lake.","This is a red bus.","This is my bed."],"This is a big lake.","🏞️"),"hfw-18"),
      pic(choice("cp8","Choose the best caption for the picture.",["This is our school.","This is a big lake.","This is a fox."],"This is our school.","🏫"),"hfw-12"),
      fixed("cp9","🌧️ Which caption fits a picture of rain?",["It is raining.","It is sunny."],"It is raining.","🌧️"),
      fixed("cp10","☀️ Which caption fits a picture of the sun?",["It is raining.","It is sunny."],"It is sunny.","☀️"),
      choice("cp11","Why do captions help us?",["They tell us more about the picture.","They make the book longer.","They tell us how the story ends."],"They tell us more about the picture.","💡")
    ],"A caption is a few words under or next to a picture. Captions tell us more information about the picture. We find them in non-fiction texts.")
  ];

  // ───────── Plus 2 · High-Frequency Words (20 câu có tranh) + Maps ─────────
  const HW=["walk","many","by","place","around"];
  const hfwOpts=(answer,skip)=>[answer,...HW.filter(w=>w!==answer&&w!==skip)].slice(0,3);
  const HFW=[
    ["This is a good ___ to read.","place"],["Ed will ___ fast.","walk"],["Ned sits ___ the tree.","by","around"],["She has ___ socks.","many"],
    ["We go ___ the rock.","around","by"],["Let’s ___ to the park.","walk"],["I see ___ birds in the sky.","many"],["We play ___ the house.","by","around"],
    ["This is a nice ___ to rest.","place"],["The cat walks ___ the box.","around","by"],["There are ___ apples.","many"],["He can ___ around the yard.","walk"],
    ["Let’s meet ___ the school.","by","around"],["I have ___ books.","many"],["We ___ around the garden.","walk"],["This is my favorite ___.","place"],
    ["Can you ___ with me?","walk"],["There are ___ cars.","many"],["We walk ___ the lake.","around","by"],["It is a fun ___.","place"]];
  const P2=[
    la("High-Frequency Words","Words: walk · many · by · place · around. Look at the picture. Choose the word.",
      HFW.slice(0,10).map(([s,a,skip],i)=>pic(choice(`hf${i+1}`,s,hfwOpts(a,skip),a,"🔤"),`hfw-${i}`)),
      HFW.slice(0,10).map(([s,a])=>s.replace("___",a)).join(" · ")),
    la("High-Frequency Words","Words: walk · many · by · place · around. Look at the picture. Choose the word.",
      HFW.slice(10).map(([s,a,skip],i)=>pic(choice(`hf${i+11}`,s,hfwOpts(a,skip),a,"🔤"),`hfw-${i+10}`)),
      HFW.slice(10).map(([s,a])=>s.replace("___",a)).join(" · ")),
    la("Build Background · Maps","Essential question: How can you find your way around? A map shows where places are.",[
      choice("m1","What does a map show?",["where places are","what time it is","how old you are"],"where places are","🗺️"),
      choice("m2","What is a symbol?",["a thing that stands for something else","the name of a street","a big building"],"a thing that stands for something else","⭐"),
      choice("m3","What tells what the symbols on a map stand for?",["the map key","the title","the compass"],"the map key","🔑"),
      choice("m4","A compass helps us find ___.",["directions","colors","numbers"],"directions","🧭"),
      select("m5","N stands for ___.",["North","South","East","West"],"North","⬆️"),
      select("m6","S stands for ___.",["North","South","East","West"],"South","⬇️"),
      select("m7","E stands for ___.",["North","South","East","West"],"East","➡️"),
      select("m8","W stands for ___.",["North","South","East","West"],"West","⬅️"),
      fixed("m9","Can a map help you find the library?",YN,"Yes","📚"),
      choice("m10","Which symbol could stand for a park?",["a tree 🌳","a pizza 🍕","a spoon 🥄"],"a tree 🌳","🏞️"),
      choice("m11","Which symbol could stand for a school?",["a school building 🏫","a fish 🐟","a cloud ☁️"],"a school building 🏫","🏫"),
      choice("m12","Which symbol could stand for a river?",["a blue wavy line","a red star","a black box"],"a blue wavy line","🌊"),
      choice("m13","Why do maps use symbols?",["Small pictures show places in a quick, simple way.","Symbols tell the time.","Symbols make the map wet."],"Small pictures show places in a quick, simple way.","💡"),
      fixed("m14","Are there maps for all kinds of places?",YN,"Yes","🌍"),
      multi("m15","Which can help you find your way around? Choose 2.",["a map","a compass","a spoon","a pillow"],["a map","a compass"],"🧭")
    ],"A map shows where places are. A symbol is a thing that stands for something else. The map key tells what the symbols stand for. A compass helps us find directions: N North, S South, E East, W West.")
  ];

  // ───────── Plus 3 · Phonemic Awareness + Alliteration ─────────
  const snd=(id,label,opts,answer,icon)=>choice(id,label,opts,answer,icon);
  const P3=[
    la("Phonemic Awareness · Beginning sound","Say the word. What is the FIRST sound?",[
      snd("b1","cat 🐱",["/k/","/t/","/a/"],"/k/"),snd("b2","zebra 🦓",["/z/","/b/","/s/"],"/z/"),snd("b3","mop 🧹",["/m/","/p/","/n/"],"/m/"),
      snd("b4","can 🥫",["/k/","/n/","/s/"],"/k/"),snd("b5","fish 🐟",["/f/","/sh/","/v/"],"/f/")
    ],"cat /k/ · zebra /z/ · mop /m/ · can /k/ · fish /f/"),
    la("Phonemic Awareness · Middle sound","Say the word. What is the MIDDLE sound?",[
      snd("v1","pig 🐷",["/i/","/e/","/a/"],"/i/"),snd("v2","hat 👒",["/a/","/e/","/u/"],"/a/"),snd("v3","bed 🛏️",["/e/","/i/","/a/"],"/e/"),
      snd("v4","sun ☀️",["/u/","/o/","/a/"],"/u/"),snd("v5","dog 🐶",["/o/","/u/","/a/"],"/o/")
    ],"pig /i/ · hat /a/ · bed /e/ · sun /u/ · dog /o/"),
    la("Phonemic Awareness · Final sound","Say the word. What is the LAST sound?",[
      snd("f1","wet 💧",["/t/","/w/","/d/"],"/t/"),snd("f2","tap 🚰",["/p/","/t/","/b/"],"/p/"),snd("f3","car 🚗",["/r/","/k/","/s/"],"/r/"),
      snd("f4","pen 🖊️",["/n/","/m/","/p/"],"/n/"),snd("f5","bus 🚌",["/s/","/z/","/b/"],"/s/")
    ],"wet /t/ · tap /p/ · car /r/ · pen /n/ · bus /s/"),
    la("Phonemic Awareness · Choose the word","Listen to the sounds. Choose the word.",[
      choice("w1","Which word starts with /m/?",["mop","top"],"mop","🧹"),
      choice("w2","Which word has /a/ in the middle?",["cat","cot"],"cat","🐱"),
      choice("w3","Which word ends with /t/?",["hat","map"],"hat","👒"),
      choice("w4","Which word has the same first sound as sun?",["sock","mop"],"sock","🧦"),
      choice("w5","Which word has the same final sound as pig?",["bag","pin"],"bag","👜")
    ],"mop starts with /m/ · cat has /a/ in the middle · hat ends with /t/ · sun – sock start with /s/ · pig – bag end with /g/."),
    la("Alliteration","Poems also use alliteration, or words that start with the same sound.",[
      choice("a1","Poems also use alliteration, or words that start with the same ___.",["sound","color","number"],"sound","🔊"),
      fixed("a2","Which pair has the same beginning sound?",["big ball","big cat"],"big ball","⚽"),
      fixed("a3","Which pair has the same beginning sound?",["funny dog","funny fish"],"funny fish","🐟"),
      fixed("a4","Which pair has the same beginning sound?",["silly snake","silly mouse"],"silly snake","🐍"),
      fixed("a5","Which pair has the same beginning sound?",["red grapes","green grapes"],"green grapes","🍇"),
      choice("a6","Peter picked purple ___.",["plums","grapes","apples"],"plums","🟣"),
      choice("a7","Sammy saw seven ___.",["snakes","cats","dogs"],"snakes","🐍"),
      choice("a8","Lucy likes ___.",["lemons","apples","grapes"],"lemons","🍋"),
      choice("a9","Billy bakes ___.",["brownies","cakes","pies"],"brownies","🧁"),
      choice("a10","Danny digs deep ___.",["ditches","holes","pits"],"ditches","⛏️"),
      choice("a11","Which word starts with the same sound as moon?",["milk","sun","cat"],"milk","🌙"),
      choice("a12","Which word starts with the same sound as fish?",["fox","dog","hat"],"fox","🐟"),
      choice("a13","Which word starts with the same sound as ball?",["bat","cat","sun"],"bat","⚽"),
      choice("a14","“Tiny turtles take turns.” Which sound repeats?",["/t/","/s/","/k/"],"/t/","🐢")
    ],"Alliteration = words that start with the same sound: big ball · funny fish · silly snake · green grapes · Peter picked purple plums · Sammy saw seven snakes · Lucy likes lemons · Billy bakes brownies · Danny digs deep ditches · Tiny turtles take turns (/t/).")
  ];

  // ───────── Plus 4 · Consonant digraphs ─────────
  const DG3=["sh","ch","th","wh","ph","ng"];
  const dgOpt=(a,extra)=>[a,...extra];
  const P4=[
    la("Consonant digraphs · Beginning","Which letters complete the word?",[
      choice("db1","🚢 ___ip",dgOpt("sh",["ch","th"]),"sh"),choice("db2","🪑 ___air",dgOpt("ch",["sh","wh"]),"ch"),
      choice("db3","👍 ___umb",dgOpt("th",["sh","ch"]),"th"),choice("db4","🐋 ___ale",dgOpt("wh",["sh","ph"]),"wh"),
      choice("db5","📷 ___oto",dgOpt("ph",["th","ch"]),"ph")
    ],"ship · chair · thumb · whale · photo"),
    la("Consonant digraphs · Ending","Which letters complete the word?",[
      choice("de1","💍 ri___",dgOpt("ng",["sh","th"]),"ng"),choice("de2","🐟 fi___",dgOpt("sh",["ch","ng"]),"sh"),
      choice("de3","🍱 lun___",dgOpt("ch",["sh","th"]),"ch"),choice("de4","🛁 ba___",dgOpt("th",["sh","ng"]),"th"),
      choice("de5","👑 ki___",dgOpt("ng",["sh","th"]),"ng")
    ],"ring · fish · lunch · bath · king"),
    la("Consonant digraphs · Which word?","Choose the word.",[
      fixed("dw1","Which word begins with sh?",["shop","chop"],"shop","🛒"),fixed("dw2","Which word begins with ch?",["thin","chin"],"chin","🙂"),
      fixed("dw3","Which word begins with th?",["three","free"],"three","3️⃣"),fixed("dw4","Which word begins with wh?",["then","when"],"when","❓"),
      fixed("dw5","Which word begins with ph?",["phone","cone"],"phone","📱")
    ],"shop (sh) · chin (ch) · three (th) · when (wh) · phone (ph)"),
    la("Consonant digraphs · Complete the sentence","Choose the word with a digraph.",[
      choice("ds1","I have ___ cats.",["three","free","tree"],"three","🐱"),choice("ds2","___ is your birthday?",["When","Then","Hen"],"When","🎂"),
      choice("ds3","I ___ I could fly.",["wish","wash","with"],"wish","🌠"),choice("ds4","We eat ___ at noon.",["lunch","bunch","lung"],"lunch","🍱"),
      choice("ds5","Let’s sing a ___.",["song","sock","sun"],"song","🎵")
    ],"three · When · wish · lunch · song"),
    la("ch, -tch, wh, ph · Read the sentence","Read the sentence. Find the word with the digraph.",[
      ["I can see a big whale.","wh",["whale","big","see"],"whale"],["We watch a movie together.","tch",["watch","movie","we"],"watch"],
      ["She will catch the ball.","tch",["catch","will","ball"],"catch"],["I like to eat cheese.","ch",["cheese","like","eat"],"cheese"],
      ["We have lunch at home.","ch",["lunch","have","home"],"lunch"],["What time is it now?","wh",["what","time","now"],"what"],
      ["The phone is on the table.","ph",["phone","table","on"],"phone"],["I can hear a chant.","ch",["chant","hear","can"],"chant"],
      ["We walk on the path.","th",["path","walk","on"],"path"],["The chick is small.","ch",["chick","small","is"],"chick"]
    ].map(([s,dg,opts,a],i)=>pic(choice(`dr${i+1}`,`“${s}” Which word has ${dg}?`,opts,a,"🔎"),`dg-${i}`)),
      "whale (wh) · watch, catch (tch) · cheese, lunch, chant, chick (ch) · what (wh) · phone (ph) · path (th)"),
    la("The ending sound in catch","Add letters to make a word with the ending sound you hear in catch.",[
      ["ma___",["match","mash","mat"],"match",0],["lun___",["lunch","lung","luck"],"lunch",1],["ben___",["bench","bend","bent"],"bench",2],
      ["bea___",["beach","bean","beak"],"beach",6],["pea___",["peach","peak","peas"],"peach",7]
    ].map(([s,opts,a,img],i)=>pic(choice(`dc${i+1}`,s,opts,a,"🧩"),`dgb-${img}`)),
      "match · lunch · bench · beach · peach — they all end with the /ch/ sound you hear in catch.")
  ];

  // ───────── Plus 5 · Spelling: consonant digraphs + Contractions ─────────
  const SP=["whip","whale","catch","match","chin","graph","shop","path","many","around"];
  const CLUES=[["can","batch","catch"],["she","mop","shop"],["when","hip","whip"],["pup","math","path"],["chip","win","chin"],["witch","ale","whale"],
    ["shop","hop","shop"],["whiz","ale","whale"],["cat","ch","catch"],["mat","ch","match"],["pair","th","path"],["may","ny","many"],["wh","ip","whip"],["g","raph","graph"],["ar","ound","around"]];
  const CON=[["I am","I’m",["Im","I’am"]],["you are","you’re",["your","you’ar"]],["he is","he’s",["hes","he’is"]],["she is","she’s",["shes","she’is"]],
    ["it is","it’s",["its","it’is"]],["we are","we’re",["were","we’ar"]],["they are","they’re",["theyre","they’ar"]],["do not","don’t",["dont","do’nt"]],
    ["does not","doesn’t",["does’nt","doesnt"]],["is not","isn’t",["is’nt","isnt"]],["are not","aren’t",["are’nt","arent"]],["cannot","can’t",["cann’t","cant"]],
    ["did not","didn’t",["did’nt","didnt"]],["will not","won’t",["willn’t","wont"]],["I will","I’ll",["Ill","I’wil"]],["that is","that’s",["thats","that’is"]],
    ["what is","what’s",["whats","what’is"]],["where is","where’s",["wheres","where’is"]]];
  const P5=[
    {...la("Spelling: Consonant Digraphs","Use the words in the box and the clues to choose a spelling word.",
      CLUES.map(([a,b,w],i)=>bank(`sp${i+1}`,`starts like ${a} + ends like ${b} → ___`,SP,w,"✏️")),
      CLUES.map(([a,b,w])=>`${a} + ${b} → ${w}`).join(" · ")),wordBank:SP},
    la("Contractions","A contraction is 2 words joined together. We take away some letters and replace them with an apostrophe (’).",
      CON.map(([two,c,wrong],i)=>choice(`ct${i+1}`,`${two} → ___`,[c,...wrong],c,"✂️")),
      CON.map(([two,c])=>`${two} → ${c}`).join(" · "))
  ];

  // ───────── Plus 6 · Plural nouns -s / -es ─────────
  const ES=[["Mom bakes many ___.","cookie","cookies"],["We have two ___.","box","boxes"],["The store has many ___.","bus","buses"],["She sees some ___.","brush","brushes"],
    ["The farmer feeds the ___.","chick","chicks"],["There are many ___ in the sink.","dish","dishes"],["He puts the books in ___.","shelf","shelves"],["The cars have four ___.","wheel","wheels"],
    ["We see many ___ in the forest.","fox","foxes"],["Dad buys some ___.","rope","ropes"],["The garden has many ___.","plant","plants"],["I have two ___.","watch","watches"],
    ["The boy finds some ___ on the beach.","shell","shells"],["We need more ___ in the park.","bench","benches"],["She hangs her ___ in the closet.","dress","dresses"],["The zoo has many ___.","monkey","monkeys"],
    ["He has three ___ of grapes.","bunch","bunches"],["There are many ___ for you.","wish","wishes"],["The teacher gives ___ to the class.","quiz","quizzes"],["I see some ___ by the road.","bush","bushes"]];
  const SES=[["cat","-s"],["tree","-s"],["boat","-s"],["cow","-s"],["ball","-s"],["lamp","-s"],["class","-es"],["glass","-es"],["buzz","-es"],["branch","-es"],["wish","-es"],["peach","-es"]];
  const P6=[
    la("Plural nouns · Circle the word","Look at the picture. Choose the word that completes the sentence.",
      ES.slice(0,10).map(([s,a,b],i)=>pic(fixed(`pl${i+1}`,s,[a,b],b,"🔢"),`es-${i}`)),
      ES.slice(0,10).map(([s,,b])=>s.replace("___",b)).join(" · ")),
    la("Plural nouns · Circle the word","Look at the picture. Choose the word that completes the sentence.",
      ES.slice(10).map(([s,a,b],i)=>pic(fixed(`pl${i+11}`,s,[a,b],b,"🔢"),`es-${i+10}`)),
      ES.slice(10).map(([s,,b])=>s.replace("___",b)).join(" · ")),
    la("Plural nouns with -es","Add the ending -es to naming words that end in ss, z, x, sh, and ch to make them mean “more than one.”",[
      multi("pr1","We add -es to naming words that end in ___. Choose all.",["ss","z","x","sh","ch","t","p"],["ss","z","x","sh","ch"],"📏")
    ],"ss, z, x, sh, ch → add -es: dresses · buzzes · boxes · dishes · benches."),
    la("Add -s or -es","Choose the ending that makes the plural.",
      SES.map(([w,a])=>select(`se-${w}`,w,["-s","-es"],a)),
      "-s: cats · trees · boats · cows · balls · lamps · -es: classes · glasses · buzzes · branches · wishes · peaches")
  ];

  // ───────── Plus 7 · Irregular plural nouns ─────────
  const IRW={children:["childs","childrens"],men:["mans","mens"],mice:["mouses","mices"],teeth:["tooths","teeths"],sheep:["sheeps"],fish:["fishs"],women:["womans","womens"],geese:["gooses","geeses"],feet:["foots","feets"]};
  const IRR=[["The ___ are at the park.","children"],["Two ___ are walking.","men"],["The ___ can run fast.","mice"],["My ___ are clean.","teeth"],["Three ___ are on the farm.","sheep"],
    ["The ___ swim in the water.","fish"],["The ___ are reading books.","women"],["I see two ___ by the lake.","geese"],["The ___ are playing a game.","children"],["My ___ are tired after the hike.","feet"],
    ["The ___ are at school.","children"],["Two ___ are in the office.","men"],["The ___ are in the box.","mice"],["I see three ___ by the pond.","geese"],["The ___ are very soft.","sheep"],
    ["The ___ are swimming together.","fish"],["The ___ are at the meeting.","women"],["The ___ are dancing on stage.","children"],["I brush my ___ every day.","teeth"],["My ___ are cold.","feet"]];
  const ONE=[["child","three","children"],["person","two","people"],["mouse","four","mice"],["tooth","many","teeth"],["foot","two","feet"],["goose","five","geese"],["woman","two","women"],["man","two","men"]];
  const ONEW={people:["persones","peoples"]};
  const P7=[
    la("Irregular plural nouns","Irregular plural nouns use new words to name more than one. They do not end in -s or -es.",
      IRR.slice(0,10).map(([s,a],i)=>pic(choice(`ir${i+1}`,s,[a,...IRW[a]],a,"🧒"),`irr-${i}`)),
      IRR.slice(0,10).map(([s,a])=>s.replace("___",a)).join(" · ")),
    la("Irregular plural nouns","Look at the picture. Choose the irregular plural noun.",
      IRR.slice(10).map(([s,a],i)=>pic(choice(`ir${i+11}`,s,[a,...IRW[a]],a,"🧒"),`irr-${i+10}`)),
      IRR.slice(10).map(([s,a])=>s.replace("___",a)).join(" · ")),
    la("One and more than one","Irregular plural nouns use new words to name more than one.",[
      choice("io0","Irregular plural nouns ___.",["use new words to name more than one","always end in -s","always end in -es"],"use new words to name more than one","📏"),
      choice("io00","Which word is an irregular plural noun?",["children","cats","boxes"],"children","🧒"),
      multi("io000","Which plural nouns are the SAME as the word for one? Choose 2.",["sheep","fish","men","geese"],["sheep","fish"],"🐑"),
      ...ONE.map(([one,n,a],i)=>choice(`io${i+1}`,`one ${one} → ${n} ___`,[a,...(IRW[a]||ONEW[a])],a,"🔢")),
      fixed("io9","Which sentence is correct?",["The children are at the park.","The childs are at the park."],"The children are at the park.","✅"),
      fixed("io10","Which sentence is correct?",["I have two foots.","I have two feet."],"I have two feet.","✅")
    ],"child → children · person → people · mouse → mice · tooth → teeth · foot → feet · goose → geese · woman → women · man → men · sheep → sheep · fish → fish")
  ];

  // ───────── Plus 8 · Revise the draft + Proper nouns ─────────
  const DRAFT=[["Two child play in the garden.","Two children play in the garden.",["Two childs play in the garden."]],
    ["The woman read books. (There are two women.)","The women read books.",["The womans read books."]],
    ["Three mouse run fast.","Three mice run fast.",["Three mouses run fast."]],["Two goose swim in the lake.","Two geese swim in the lake.",["Two gooses swim in the lake."]],
    ["Four tooth are clean.","Four teeth are clean.",["Four tooths are clean."]],["The child are at school. (There are three children.)","The children are at school.",["The childs are at school."]],
    ["Three sheep are on the farm.","Three sheep are on the farm.",["Three sheeps are on the farm."]],["The fish swim in the pond.","The fish swim in the pond.",["The fishs swim in the pond."]],
    ["Two woman are teachers.","Two women are teachers.",["Two womans are teachers."]],["A man and a child watch a movie.","A man and a child watch a movie.",["A men and a children watch a movie."]],
    ["The foot are on the mat. (There are two feet.)","The feet are on the mat.",["The foots are on the mat."]],["Five mouse are in the box.","Five mice are in the box.",["Five mouses are in the box."]],
    ["The man and woman are happy.","The man and woman are happy.",["The mans and womans are happy."]],["Three tooth are in my mouth.","Three teeth are in my mouth.",["Three tooths are in my mouth."]],
    ["The sheep eat the hay.","The sheep eat the hay.",["The sheeps eat the hay."]],["Four child play games.","Four children play games.",["Four childs play games."]],
    ["The fish are in the tank.","The fish are in the tank.",["The fishs are in the tank."]]];
  const original=d=>d.replace(/\s*\(.*\)$/,"");
  const PN=[["I have a pet dog named max.",["max","dog","pet"],"max"],["We live in hanoi.",["hanoi","live","in"],"hanoi"],
    ["my friend is lucy.",["my","friend","is","lucy"],["my","lucy"]],["I go to elm park school.",["elm","park","school","go"],["elm","park","school"]],
    ["We read a book about dinosaurs.",null,"No"],["My brother is ben.",["ben","brother","is"],"ben"],["We visited halong bay.",["halong","bay","visited"],["halong","bay"]],
    ["I play with my cat mimi.",["mimi","cat","play"],"mimi"],["We had a picnic at west lake.",["west","lake","picnic"],["west","lake"]],
    ["My mom works at vincom mall.",["vincom","mall","works"],["vincom","mall"]],["We took a trip to da nang.",["da","nang","trip"],["da","nang"]],
    ["I see the sun in the sky.",null,"No"],["We will go to the zoo on sunday.",["sunday","zoo","go"],"sunday"],
    ["My teacher is ms. lan.",["ms.","lan","teacher"],["ms.","lan"]],["I live on apple street.",["apple","street","live"],["apple","street"]]];
  const P8=[
    la("Irregular Plural Nouns · Revise the Draft","Read each draft. Find the mistake. Some drafts are already correct!",
      DRAFT.map(([d,ok,wrong],i)=>{const opts=[ok,...wrong];const orig=original(d);if(orig!==ok&&!opts.includes(orig)) opts.push(orig);return choice(`rd${i+1}`,`Draft: “${d}” Which sentence is correct?`,opts,ok,"📝")}),
      "Fixed: Two children · The women · Three mice · Two geese · Four teeth · The children · Two women · The feet · Five mice · Three teeth · Four children. Already correct: Three sheep · The fish swim · A man and a child · The man and woman · The sheep eat · The fish are."),
    la("Proper Nouns: Capital Letters","A proper noun begins with a capital letter. Which words need a capital letter?",
      PN.map(([s,opts,a],i)=>opts===null?fixed(`pn${i+1}`,`“${s}” Is there a proper noun in this sentence?`,YN,a,"🔠")
        :Array.isArray(a)?multi(`pn${i+1}`,`“${s}” Which words need a capital letter? Choose ${a.length}.`,opts,a,"🔠")
        :choice(`pn${i+1}`,`“${s}” Which word needs a capital letter?`,opts,a,"🔠")),
      "Max · Hanoi · My friend is Lucy. · Elm Park School · (no proper noun: dinosaurs) · Ben · Halong Bay · Mimi · West Lake · Vincom Mall · Da Nang · (no proper noun: the sun, the sky) · Sunday · Ms. Lan · Apple Street")
  ];

  // ───────── Plus 9 · Punctuation + Commas in a series ─────────
  const END=[".","?","!"];
  const SER=[["We saw","cats","dogs","birds"],["I have","a pen","a book","a bag"],["She likes","red","blue","green"],["Tom has","blocks","cars","trains"],
    ["Mum bought","milk","bread","eggs"],["I can","jump","run","hop"],["I see","a lion","a tiger","a bear"],["We play with","dolls","blocks","kites"]];
  const P9=[
    la("Punctuation · Fix the sentence","A sentence begins with a capital letter and ends with a punctuation mark.",[
      select("pu1","where is my hat ___",END,"?","❓"),choice("pu1c","where is my hat — Which word needs a capital letter?",["where","my","hat"],"where","🔠"),
      select("pu2","i like my dog ___",END,".","🐶"),choice("pu2c","i like my dog — Which word needs a capital letter?",["i","like","dog"],"i","🔠"),
      select("pu3","stop running ___",END,"!","✋"),choice("pu3c","stop running — Which word needs a capital letter?",["stop","running"],"stop","🔠"),
      select("pu4","can you help me ___",END,"?","🙋"),choice("pu4c","can you help me — Which word needs a capital letter?",["can","you","help"],"can","🔠"),
      select("pu5","it is sunny today ___",END,".","☀️"),choice("pu5c","it is sunny today — Which word needs a capital letter?",["it","sunny","today"],"it","🔠")
    ],"Where is my hat? · I like my dog. · Stop running! · Can you help me? · It is sunny today."),
    la("Punctuation · End marks","Choose the end mark: . (telling) ? (asking) ! (strong feeling)",[
      select("em1","What is your name ___",END,"?","❓"),select("em2","I have a red bag ___",END,".","👜"),select("em3","Watch out ___",END,"!","⚠️"),
      select("em4","We play in the park ___",END,".","🏞️"),select("em5","Where is Lucy ___",END,"?","👧")
    ],"What is your name? · I have a red bag. · Watch out! · We play in the park. · Where is Lucy?"),
    la("Punctuation · Apostrophe","The apostrophe (’) stands for the missing letter i in is.",[
      choice("ap1","It s my book. → ___",["It’s my book.","Its my book.","It s my book."],"It’s my book.","📘"),
      choice("ap2","She s happy. → ___",["She’s happy.","Shes happy.","She s happy."],"She’s happy.","😊"),
      choice("ap3","He s at school. → ___",["He’s at school.","Hes at school.","He s at school."],"He’s at school.","🏫")
    ],"It’s · She’s · He’s — the apostrophe takes the place of the i in is."),
    la("Punctuation · Fix the mistakes","Choose the sentence that is written correctly.",[
      choice("fx1","my brother s pen is pink? → ___",["My brother’s pen is pink.","My brothers pen is pink?","My brother’s pen is pink?"],"My brother’s pen is pink.","🖊️"),
      choice("fx2","its raining today → ___",["It’s raining today.","Its raining today.","It’s raining today?"],"It’s raining today.","🌧️"),
      choice("fx3","do you like apples. → ___",["Do you like apples?","Do you like apples.","Do you like apples!"],"Do you like apples?","🍎"),
      select("em6","Hooray ___",END,"!","🎉")
    ],"My brother’s pen is pink. · It’s raining today. · Do you like apples? · Hooray!"),
    la("Commas in a series","In a list with three or more nouns, a comma is used after all but the last noun.",[
      choice("k1","In a list with three or more nouns, a comma is used after all but the last ___.",["noun","word","sentence"],"noun","📏"),
      choice("k2","“I like apples, bananas, and grapes.” How many commas?",["2","3","1"],"2","🔢"),
      ...SER.map(([pre,a,b,c],i)=>choice(`k${i+3}`,`${pre} ${a} ${b} and ${c}. → Which sentence uses commas correctly?`,
        [`${pre} ${a}, ${b}, and ${c}.`,`${pre}, ${a} ${b} and ${c}.`,`${pre} ${a} ${b}, and, ${c}.`],`${pre} ${a}, ${b}, and ${c}.`,"✍️"))
    ],"Count how many nouns. There will always be 1 less comma: "+SER.map(([pre,a,b,c])=>`${pre} ${a}, ${b}, and ${c}.`).join(" · "))
  ];

  // ───────── Bài thêm theo Class Diary (user 08/12: "tạo thêm bài Plus cho short e, short u, closed syllable, -ing") ─────────
  // Không có phiếu tham khảo cho 4 mục này → câu hỏi dựng từ từ/câu/hình trong các Class Diary (không trùng câu với Part 2, 3, 10–12).
  const laD=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:L,layout:"icon-activity",fields,explain:explain+" Source: Class Diary (LA · Unit 2).",...extra});
  const picA=(field,path)=>({...field,img:path,bigImg:true});
  const V=["a","e","i","o","u"];

  // Short e — từ diary 07/12 (leg, tent, pen, bell, desk, web, met, red, pet, men, test, hen, eggs, ten, bread, peck, bed, nest) + 01/10 (e or ea)
  const PSE=[
    laD("Short e · Words to read","Short /e/ sound: leg · head. Which vowel is missing?",
      [["l _ g","🦵"],["t _ nt","⛺"],["b _ ll","🔔"],["d _ sk","🪑"],["n _ st","🪺"],["h _ n","🐔"],["t _ n","🔟"],["_ ggs","🥚"]]
        .map(([w,e],i)=>select(`sev${i+1}`,`${w} ${e}`,V,"e",e)),
      "leg · tent · bell · desk · nest · hen · ten · eggs — all have the short e sound."),
    laD("Short e · Match the picture","Look at the picture. Choose the short e word.",[
      choice("sem1","🛏️ ___",["bed","bad","bud"],"bed"),choice("sem2","🔴 ___",["red","rod","rid"],"red"),
      choice("sem3","🐶 my ___",["pet","pat","pot"],"pet"),choice("sem4","👨‍👨‍👦 two ___",["men","man","mine"],"men"),
      choice("sem5","📝 a spelling ___",["test","toast","taste"],"test"),choice("sem6","🍞 ___",["bread","braid","bead"],"bread")
    ],"bed · red · pet · men · test · bread"),
    laD("Short e · e or ea?","The letters e or ea can make the short e sound: leg, bread.",
      [["bread","ea"],["head","ea"],["leg","e"],["tent","e"],["desk","e"],["bed","e"]].map(([w,a])=>select(`sea-${w}`,`How is short e spelled in ${w}?`,["e","ea"],a,"🔤")),
      "ea: bread, head · e: leg, tent, desk, bed"),
    laD("Short e · Rhyming words","Which word rhymes?",[
      choice("ser1","Which word rhymes with ten?",["hen","tan","tin"],"hen","🔟"),choice("ser2","Which word rhymes with pet?",["met","pat","pit"],"met","🐶"),
      choice("ser3","Which word rhymes with bed?",["red","bad","bid"],"red","🛏️"),choice("ser4","Which word rhymes with test?",["nest","toast","list"],"nest","📝"),
      choice("ser5","Which word rhymes with bell?",["tell","tall","till"],"tell","🔔")
    ],"ten – hen · pet – met · bed – red · test – nest · bell – tell"),
    laD("Short e · Complete the sentence","Choose the short e word that makes sense.",[
      choice("ses1","Ten eggs are in the ___.",["nest","desk","tent"],"nest","🪺"),choice("ses2","The hen likes to ___ the seeds.",["peck","pet","pen"],"peck","🐔"),
      choice("ses3","I sleep in my ___.",["bed","bell","web"],"bed","🛏️"),choice("ses4","We sleep in a ___ when we camp.",["tent","test","ten"],"tent","⛺"),
      choice("ses5","My dog is my ___.",["pet","peck","pen"],"pet","🐶"),choice("ses6","Ring the ___!",["bell","bed","beg"],"bell","🔔")
    ],"Ten eggs are in the nest. · The hen likes to peck the seeds. · I sleep in my bed. · We sleep in a tent. · My dog is my pet. · Ring the bell!")
  ];

  // Short u — 12/10, 15/10 (spelling), 16/10 + 21/10 (Read Together), 07/12 + game 709861 (ảnh su-N)
  const SUP=[[4,"duck",["dock","deck"]],[7,"cup",["cap","cop"]],[6,"bus",["boss","bass"]],[10,"cub",["cab","cob"]],[11,"tub",["tab","tip"]],[12,"mud",["mad","mid"]],
    [14,"nuts",["nets","nits"]],[17,"rug",["rag","rig"]],[18,"bug",["bag","big"]],[19,"bun",["ban","bin"]],[1,"hug",["hog","hag"]],[13,"cut",["cat","cot"]]];
  const FAM=["-ug","-un","-ut","-ub"];
  const PSU=[
    laD("Short u · Spelling words","The letter u can make the short u sound you hear in rug. Which vowel is missing?",
      [["r _ n (go fast)","🏃"],["f _ n (a happy time)","🎉"],["n _ t (a squirrel eats it)","🥜"],["c _ t (use scissors)","✂️"],["b _ g (a little insect)","🐛"],["r _ g (on the floor)","🟫"]]
        .map(([w,e],i)=>select(`suv${i+1}`,w,V,"u",e)),
      "run · fun · nut · cut · bug · rug"),
    laD("Short u · Read Together","Read the sentence. Choose the words with the short u sound.",[
      picA(multi("sur1","“The pup dug in the mud.” Choose 3.",["pup","dug","mud","the","in"],["pup","dug","mud"],"🐶"),"assets/2026-10-16/read-together-short-u.webp"),
      multi("sur2","“Gus put the bug in a cup.” Choose 3.",["Gus","bug","cup","the","in"],["Gus","bug","cup"],"🐛"),
      multi("sur3","“The sun is up and hot.” Choose 2.",["sun","up","hot","and","is"],["sun","up"],"☀️"),
      picA(multi("sur4","“The bus is coming up.” Choose 2.",["bus","up","is","the"],["bus","up"],"🚌"),"assets/2026-10-21/read-together-short-u.webp"),
      multi("sur5","“The tub is so much fun.” Choose 3.",["tub","much","fun","so","is"],["tub","much","fun"],"🛁"),
      multi("sur6","“The cup has gum and bugs.” Choose 3.",["cup","gum","bugs","has","and"],["cup","gum","bugs"],"🥤")
    ],"pup, dug, mud · Gus, bug, cup · sun, up (hot has short o) · bus, up · tub, much, fun · cup, gum, bugs (has, and have short a)"),
    laD("Short u · Look at the picture","Look at the picture. Which word matches?",
      SUP.map(([i,a,x])=>picA(choice(`sup${i}`,"This is a picture of ___.",[a,...x],a,"🔤"),`assets/la-u2/su-${i}.webp`)),
      SUP.map(([,a])=>a).join(" · ")+" — all short u words."),
    laD("Short u · Word families","Which word family does each word belong to?",
      [["hug","-ug"],["rug","-ug"],["jug","-ug"],["run","-un"],["sun","-un"],["bun","-un"],["nut","-ut"],["cut","-ut"],["cub","-ub"],["tub","-ub"]].map(([w,a])=>select(`suf-${w}`,w,FAM,a,"🏠")),
      "-ug: hug, rug, jug · -un: run, sun, bun · -ut: nut, cut · -ub: cub, tub")
  ];

  // Closed syllable — 09/11, 10/11 (rocket), 13/11 (word list), 16/11 (Let’s Review)
  const CL2=["closed syllable","not closed"];
  const PCS=[
    laD("Closed syllables · Key ideas","A closed syllable has a short vowel sound. It ends with a consonant.",[
      choice("ck1","A closed syllable has a ___ vowel sound.",["short","long","silent"],"short","🔤"),
      choice("ck2","A closed syllable ends with a ___.",["consonant","vowel"],"consonant","🔒"),
      multi("ck3","Which words are closed syllables? Choose 4.",["cat","dog","pen","mom","go","me"],["cat","dog","pen","mom"],"✅"),
      choice("ck4","In rab/bit, bas/ket and cab/in, each syllable ends in a consonant and has ___ vowel letter.",["one","two","three"],"one","✂️")
    ],"A closed syllable has a short vowel sound and ends with a consonant: cat, dog, pen, mom. go and me end with a vowel."),
    laD("Closed syllables · Circle the words","Is it a closed syllable word?",
      [["cat","closed syllable"],["sun","closed syllable"],["pig","closed syllable"],["cup","closed syllable"],["bed","closed syllable"],["hat","closed syllable"],["tree","not closed"]]
        .map(([w,a],i)=>{const f=select(`cc-${w}`,w,CL2,a,"⭕");return i===0?picA(f,"assets/2026-11-16/la-closed-syllables.webp"):f}),
      "cat, sun, pig, cup, bed, hat end with a consonant and have a short vowel. tree ends with a vowel sound."),
    laD("Closed syllables · Fill in the missing letter","Add a consonant at the end to make a closed syllable word.",[
      choice("cm1","pe_ 🖊️",["n","t","g"],"n"),choice("cm2","do_ 🐶",["g","t","n"],"g"),choice("cm3","bu_ 🚌",["s","g","n"],"s"),
      choice("cm4","fo_ 🦊",["x","g","t"],"x"),choice("cm5","ba_ 👜",["g","t","d"],"g")
    ],"pen · dog · bus · fox · bag"),
    laD("Closed or open?","Which one is a closed syllable? (It ends with a consonant.)",
      [["no","not"],["he","help"],["be","beg"],["me","melt"],["she","shell"],["so","soft"],["go","gob"],["hi","hick"]]
        .map(([o,c],i)=>choice(`cp${i+1}`,`${o} or ${c}?`,[o,c],c,"🔒")),
      "Closed: not, help, beg, melt, shell, soft, gob, hick (Class Diary 13/11). Open: no, he, be, me, she, so, go, hi."),
    laD("Closed syllables · rocket","Split rocket into closed syllables.",[
      picA(choice("cr1","rocket = ___",["rock/et","ro/cket","rocke/t"],"rock/et","🚀"),"assets/2026-11-10/pic-rocket.webp"),
      choice("cr2","rock ends in the consonant ___.",["k","o","r"],"k","🔤"),
      choice("cr3","et ends in the consonant ___.",["t","e"],"t","🔤"),
      choice("cr4","So both vowel sounds are ___.",["short","long"],"short","✅")
    ],"rock / et: rock ends in k and has one vowel letter (o); et ends in t and has one vowel letter (e). So both vowel sounds are short."),
    laD("Closed syllables · Read the words aloud","red · big · pen · fox · bag",[
      choice("ca1","red, big, pen, fox, bag are ___ syllables.",["closed","open"],"closed","📖"),
      choice("ca2","Which vowel sound do you hear in big?",["short i","long i"],"short i","🐘"),
      choice("ca3","Which word is NOT a closed syllable?",["me","red","fox"],"me","❓")
    ],"red, big, pen, fox, bag are closed syllables with short vowels. me ends with a vowel → open.")
  ];

  // -ing — 26/10, 28/10, 04/11 (ảnh), 07/12 (fix the sentence)
  const ADDS=[["run","double"],["cut","double"],["hop","double"],["sit","double"],["swim","double"],["jump","just add -ing"],["climb","just add -ing"],["clean","just add -ing"],["play","just add -ing"],["kick","just add -ing"]];
  const PING=[
    laD("Inflection ending -ing","Add the ending -ing to an action word to tell what is happening now.",[
      choice("ig1","The verbs with -ing show an action that is happening ___.",["now","yesterday","tomorrow"],"now","⏰"),
      choice("ig2","Which word shows an action that is happening now?",["climbing","climbed"],"climbing","🧗"),
      choice("ig3","jumping → the action word is ___.",["jump","jumpi","jumpin"],"jump","🦘"),
      choice("ig4","running → the action word is ___.",["run","runn","runni"],"run","🏃")
    ],"-ing = happening now: climbing, eating, punching, cleaning, writing. jump → jumping · run → running"),
    laD("What is happening now?","Look at the picture. Choose the answer.",[
      picA(choice("ih1","What is the boy doing? He is ___ chicken.",["eating","eat","eats"],"eating","🍗"),"assets/2026-10-28/ing-eat-chicken.webp"),
      picA(choice("ih2","What is the cat doing? It is ___ the bag.",["punching","punch","punches"],"punching","🥊"),"assets/2026-10-28/ing-punch.webp"),
      picA(choice("ih3","What is the cat doing? It is ___ a car.",["driving","driveing","drive"],"driving","🚗"),"assets/2026-11-04/ing-drive.webp"),
      picA(choice("ih4","What are the children doing? They are ___.",["dancing","danceing","dance"],"dancing","💃"),"assets/2026-11-04/ing-dance.webp"),
      picA(choice("ih5","Which sentence matches the picture?",["The monkey is climbing the tree.","The monkey is climb the tree.","The monkey climbing the tree."],"The monkey is climbing the tree.","🐒"),"assets/2026-10-28/ing-climb.webp"),
      picA(choice("ih6","Which sentence matches the picture?",["Tom is cleaning the house.","Tom is clean the house.","Tom cleaning the house."],"Tom is cleaning the house.","🧹"),"assets/2026-10-28/ing-clean.webp"),
      picA(choice("ih7","Which sentence matches the picture?",["The girl is writing a letter.","The girl is writting a letter.","The girl is write a letter."],"The girl is writing a letter.","✉️"),"assets/2026-10-28/ing-write.webp"),
      picA(choice("ih8","Which sentence matches the picture?",["Spongebob is washing the dishes.","Spongebob is wash the dishes.","Spongebob washing the dishes."],"Spongebob is washing the dishes.","🍽️"),"assets/2026-11-04/ing-wash.webp")
    ],"eating · punching · driving (drop the e) · dancing (drop the e) · The monkey is climbing the tree. · Tom is cleaning the house. · The girl is writing a letter. · Spongebob is washing the dishes."),
    laD("Inflection ending -ing · Fix the sentence","He is kick the ball ✗ → He is kicking the ball ✔. Which sentence is correct?",[
      ["The boy is jump up and down.","The boy is jumping up and down.",["The boy is jumpping up and down.","The boy jumping up and down."]],
      ["The dog is run in the park.","The dog is running in the park.",["The dog is runing in the park.","The dog running in the park."]],
      ["The kangaroo is hop.","The kangaroo is hopping.",["The kangaroo is hoping.","The kangaroo hopping."]],
      ["The cat is sit on the mat.","The cat is sitting on the mat.",["The cat is siting on the mat.","The cat sitting on the mat."]],
      ["The girl is swim in the pond.","The girl is swimming in the pond.",["The girl is swiming in the pond.","The girl swimming in the pond."]],
      ["The bird is fly in the sky.","The bird is flying in the sky.",["The bird is flyying in the sky.","The bird flying in the sky."]]
    ].map(([d,ok,x],i)=>choice(`ifx${i+1}`,`“${d}” ✗ Which sentence is correct?`,[ok,...x],ok,"✏️")),
      "jumping · running · hopping · sitting · swimming · flying — and keep “is” before the -ing word."),
    laD("Add -ing · Double the last letter?","Some short words double the last letter before -ing: run → running.",
      ADDS.map(([w,a])=>select(`idb-${w}`,w,["double","just add -ing"],a,"✍️")),
      "Double: running, cutting, hopping, sitting, swimming · Just add -ing: jumping, climbing, cleaning, playing, kicking"),
    laD("Find the -ing word","Read the sentence. Which word has the -ing ending?",[
      choice("ifw1","The boy is eating chicken.",["eating","boy","chicken"],"eating","🍗"),
      choice("ifw2","The cat is punching the bag.",["punching","cat","bag"],"punching","🥊"),
      choice("ifw3","Tom is cleaning the house.",["cleaning","Tom","house"],"cleaning","🧹"),
      choice("ifw4","The girl is writing a letter.",["writing","girl","letter"],"writing","✉️")
    ],"eating · punching · cleaning · writing")
  ];

  // ───────── Remember (nguyên văn Class Diary) — gắn nhãn chủ đề, mỗi bài chỉ hiện các ghi nhớ liên quan ─────────
  const NOTES=[
    ["se","(07/12) Short /e/ sound: leg · head"],
    ["su","(07/12) Short /u/ sound: umbrella · bug · hug · up"],
    ["cs","(07/12) Closed syllable: rab/bit · bas/ket · cab/in"],
    ["ing","(07/12) Inflection ending -ing: He is kick the ball ✗ → He is kicking the ball ✔"],
    ["irr","(02/12) Irregular plural nouns: Irregular plural nouns use new words to name more than one. They do not end in -s or -es."],
    ["maps","(27/11) Symbol: a thing that stands for something else"],
    ["maps","(27/11) Topic: Maps. Details: Maps show us where we are and how to get around. · There are maps for all kinds of places. · Maps have symbols and a key that tells what the symbols stand for."],
    ["pl","(25/11) Plural nouns with -es: Add the ending -es to naming words that end in ss, z, x, sh, and ch to make them mean “more than one.” dish + es = dishes"],
    ["maps","(18/11) This is a map. A map shows where places are. The family is using the map. The map could help them find a place they want to go."],
    ["maps","(18/11) How We Find Our Way Around: phones · compass · street signs · ask for help · buildings and landmarks"],
    ["dg","(18/11) Consonant digraphs: The letters ch and tch stand for the sound you hear at the beginning of chip and the end of ditch. The letters wh stand for the sound at the beginning of when. The letters ph stand for the sound at the end of graph."],
    ["cs","(16/11) Closed syllable: A closed syllable has a short vowel sound. It ends with a consonant. Examples: cat, dog, pen, mom."],
    ["cs","(13/11) Closed Syllable: gob · soft · not · shell · help · beg · welt · hick · ill · melt"],
    ["pn","(13/11) Proper nouns name specific people, places, or things and begin with a capital letter."],
    ["cs","(10/11) Syllables: dog (1) · ap/ple (2) · la/dy/bug (3) · sal/a/man/der (4)"],
    ["cs","(09/11) Closed syllable: When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually short. This is called a closed syllable."],
    ["pn","(06/11) Proper nouns: name specific people, places, or things. A proper noun begins with a capital letter. Example: Elm Park School"],
    ["dg","(05/11) Consonant digraphs sh, th, -ng: Two letters make one sound. fish · thin · ring"],
    ["ing","(04/11) Inflectional Ending -ing: Add the ending -ing to an action word to tell what is happening now. run → running · jump → jumping"],
    ["allit","(03/11) Poems also use alliteration, or words that start with the same sound (sand, stones, seaweed)."],
    ["ing","(28/10) The verbs with -ing show an action that is happening now: climbing · eating · punching · cleaning · writing"],
    ["ing","(26/10) Add the ending -ing to an action word to tell what is happening now: jump → jumping."],
    ["sent","(21/10) A sentence begins with a capital letter and ends with a punctuation mark: Oh no!"],
    ["com","(21/10) Commas in a series: I need bread, milk, oranges, and eggs."],
    ["su","(21/10) Short u: The bus is coming up. The tub is so much fun. The cup has gum and bugs."],
    ["cap","(20/10) Captions can tell us more information about a picture. We find them in non-fiction texts."],
    ["con","(20/10) Contractions: I’m · let’s · we’re · don’t · didn’t · isn’t · doesn’t"],
    ["con","(16/10) A contraction is 2 words joined together. We take away some letters and replace them with an apostrophe (’)."],
    ["su","(16/10) Short u: The pup dug in the mud. Gus put the bug in a cup. The sun is up and hot."],
    ["su","(15/10) Short u spelling words: run · fun · nut · cut · bug · rug"],
    ["con","(14/10) The apostrophe (’) stands for the missing letter i in is."],
    ["su","(12/10) The letter u can make the short u sound you hear in rug."],
    ["su","(12/10) The middle sound in mud, cub, and fun is /u/."],
    ["pa","(07/10) Phonemic Awareness: beginning, middle and final sounds — bat /b/, bed /e/, wig /g/."],
    ["com","(05/10) In a list with three or more nouns, a comma is used after all but the last noun."],
    ["com","(05/10) Count how many nouns. There will always be 1 less comma."],
    ["se","(01/10) The letters e or ea can make the short e sound: leg, bread."]];
  const notes=(key,tags)=>({id:`notes-la-u2-plus-${key}`,title:"Remember — Language Arts Unit 2",byline:"Class Diary · Unit 2",mode:"notes",text:NOTES.filter(([t])=>tags.includes(t)).map(([,l])=>l).join("\n")});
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
  const links=(key,keys)=>keys.length?[{id:`bonus-la-u2-plus-${key}`,title:"Bonus · Video & game",byline:"Links from the Class Diaries 07/12 and 08/12",mode:"bonus",links:keys.map(k=>LINK[k]),text:""}]:[];
  // Thứ tự (user 08/12): Plus đầu = KHỚP đầu mục diary 07/12 theo đúng thứ tự diary (2.1 EQ → 2.2 Phonics → 2.4 Grammar → 2.5 Closed Syllable → 2.7 -ing);
  //   Plus sau = kiến thức Unit 2 cũ. id theo chủ đề (không theo số) để đổi thứ tự sau này không lệch bài đã làm.
  const D="Class Diary 07/12 · ",OLD="Earlier Unit 2 lessons · ";
  const PARTS=[
    {key:"maps",cards:[P2[2],P5[0]],sub:D+"Build Background: Maps · Spelling: Consonant Digraphs",groups:[["Build Background · Maps","How can you find your way around?",1],["Spelling: Consonant Digraphs","use the clues",1]],notes:["maps","dg"]},
    {key:"short-e",cards:PSE,sub:D+"Phonics: Short e",groups:[["Short e · Words to read","Class Diary 07/12",2],["e or ea?","leg · bread",1],["Short e · Rhyme and read","rhyming words · sentences",2]],notes:["se"]},
    {key:"short-u",cards:PSU,sub:D+"Phonics: Short u",groups:[["Short u · Spelling words","run · fun · nut · cut · bug · rug",1],["Short u · Read Together","Class Diary 16/10 and 21/10",1],["Short u · Pictures","Baamboozle pictures",1],["Short u · Word families","-ug · -un · -ut · -ub",1]],notes:["su"],links:["su"]},
    {key:"digraphs",cards:P4,sub:D+"Phonics: Consonant digraphs ch, -tch, wh, ph · sh, th, -ng",groups:[["Consonant digraphs","beginning · ending · which word",4],["ch, -tch, wh, ph","read the sentence · pictures",1],["Ending sound in catch","pictures",1]],notes:["dg"]},
    {key:"plurals",cards:P6,sub:D+"Grammar: Plural nouns -s / -es",groups:[["Plural nouns with -es","pictures",2],["-s or -es?","ss · z · x · sh · ch",2]],notes:["pl"],links:["pl"]},
    {key:"irregular",cards:P7,sub:D+"Grammar: Irregular plural nouns",groups:[["Irregular plural nouns","pictures",2],["One and more than one","new words",1]],notes:["irr"],links:["pl"]},
    {key:"revise",cards:P8,sub:D+"Grammar: Irregular plurals · Revise the Draft · Proper nouns",groups:[["Revise the Draft","irregular plural nouns",1],["Proper Nouns","capital letters",1]],notes:["irr","pn"],links:["pl","noun"]},
    {key:"closed",cards:PCS,sub:D+"Closed Syllable",groups:[["Closed syllables · Key ideas","short vowel · ends with a consonant",1],["Circle and fill in","Class Diary 16/11",2],["Closed or open?","Class Diary 13/11",1],["Split and read","rocket · read aloud",2]],notes:["cs"],links:["oc"]},
    {key:"ing",cards:PING,sub:D+"Inflection ending -ing",groups:[["Inflection ending -ing","happening now",1],["What is happening now?","pictures",1],["Fix the sentence","He is kicking the ball",1],["Add -ing","double the last letter?",1],["Find the -ing word","read the sentence",1]],notes:["ing"],links:["ing","ed"]},
    {key:"sounds",cards:P3,sub:OLD+"Phonemic Awareness · Alliteration",groups:[["Phonemic Awareness","beginning · middle · final sounds",4],["Alliteration","same beginning sound",1]],notes:["pa","allit"]},
    {key:"reading",cards:P1,sub:OLD+"Reading Comprehension · Captions",groups:[["Reading · Rainy Days","practice story",1],["Reading · Sharing with a Friend","practice story",1],["Compare the stories","problem · characters",1],["Captions","words that tell about a picture",1]],notes:["cap"],
      readings:[{id:"plus-rainy",title:"Rainy Days",byline:"Practice story",mode:"reference",text:RAINY},{id:"plus-share",title:"Sharing with a Friend",byline:"Practice story",mode:"reference",text:SHARE}]},
    {key:"hfw",cards:[P2[0],P2[1],P9[0],P9[1]],sub:OLD+"High-Frequency Words · Punctuation",groups:[["High-Frequency Words","walk · many · by · place · around",2],["Punctuation","capital letter · end marks",2]],notes:["sent"]},
    {key:"contractions",cards:[P5[1],P9[2],P9[3],P9[4]],sub:OLD+"Contractions · Apostrophe · Commas in a series",groups:[["Contractions","apostrophe (’)",1],["Punctuation","apostrophe · fix the mistakes",2],["Commas in a series","three or more nouns",1]],notes:["con","com"]}
  ];
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  // 08/12 (diary ôn tập cuối trước bài thi 09/12): bài trùng đầu mục diary 08/12 lên ĐẦU theo thứ tự diary
  //   (2.1 digraph → 2.2/2.3 contraction + commas → 2.5 reading → 2.6 plurals → 2.7 beginning/middle/final sounds), kèm link game 08/12.
  const FIRST8={digraphs:["dg8"],contractions:["conv","cong","com"],reading:[],plurals:["plg"],sounds:[]};
  const ORDERED=[...Object.keys(FIRST8).map(k=>PARTS.find(p=>p.key===k)).filter(Boolean)
      .map(p=>({...p,sub:"Class Diary 08/12 · "+p.sub.replace(D,"").replace(OLD,""),links:[...FIRST8[p.key],...(p.links||[])]})),
    ...PARTS.filter(p=>!(p.key in FIRST8))];
  try{const ls=window.localStorage,H="grade1-review-history-v1",hist=JSON.parse(ls.getItem(H)||"[]");let changed=false;
    const cur=Object.fromEntries(ORDERED.map((p,i)=>[`la-u2-plus-${p.key}`,`Practice Test - Plus ${i+1}`]));
    if(Array.isArray(hist)) hist.forEach(e=>{if(e&&cur[e.quizId]&&e.quizTitle!==cur[e.quizId]){e.quizTitle=cur[e.quizId];delete e.lesson;delete e.lessonDate;delete e.part;changed=true}});
    if(changed) ls.setItem(H,JSON.stringify(hist));}catch(e){}
  const QUEUE=window.LA_U2_QUEUE=window.LA_U2_QUEUE||[];
  ORDERED.forEach((p,i)=>{
    const n=i+1;
    QUEUE.push({rank:(p.key in FIRST8?200:p.sub.startsWith(D)?400:600)+i,entry:{id:`la-u2-plus-${p.key}`,uploadDate:"weekly-la-u2",uploadLabel:"Tổng hợp kiến thức Unit 2",uploadSet:"Unit Test",subjectKey:"language",partLimit:35,
      title:`Practice Test - Plus ${n}`,
      subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:`Unit 2 · Practice worksheets · Plus ${n}/${PARTS.length} · ${p.sub}`,scoreByField:true,
        groups:groupsOf(p.groups),questions:p.cards,readings:[...(p.readings||[]),notes(p.key,p.notes),...links(p.key,p.links||[])]}}});
  });
  // Đăng ký chung bộ Unit Test theo hạng: bài diary 08/12 → 07/12 (cả Practice lẫn Plus) lên đầu, kiến thức cũ cuối.
  QUEUE.sort((a,b)=>a.rank-b.rank).forEach(item=>registerQuiz(item.entry));
  QUEUE.length=0;
})();
