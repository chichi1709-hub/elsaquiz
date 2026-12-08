// TỔNG HỢP KIẾN THỨC — Language Arts Unit 2 · hệ thống "Unit Test" · bộ "Practice Test - Plus".
// User 08/12/2026: "dựa theo folder NKL/Tháng 12/đề tham khảo/ để tạo thêm bài Practice Test - Plus".
// Nguồn: 9 phiếu ảnh (Image*.jpg) + PDF "LA_Grade1_20_Questions_Each" (11 trang × 20 câu).
// Thứ tự (user 08/12): Plus 1–5 = KHỚP đầu mục diary 07/12 · Plus 6–9 = kiến thức Unit 2 cũ.
//   Plus 1 Maps (EQ, PDF tr.9) + Spelling digraphs (Image)   Plus 2 Digraphs (PDF tr.2 + Image 5)
//   Plus 3 Plurals -s/-es (Image 1, 7, 8)                     Plus 4 Irregular plurals (Image 3 + PDF tr.3)
//   Plus 5 Revise the draft (Image 4) + Proper nouns (Image 6)
//   Plus 6 Phonemic (PDF tr.5) + Alliteration (PDF tr.11)     Plus 7 Reading (PDF tr.8) + Captions (PDF tr.10)
//   Plus 8 HFW (Image 2) + Punctuation (PDF tr.7)              Plus 9 Contractions (PDF tr.1) + Apostrophe + Commas (PDF tr.6)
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

  // ───────── Remember (nguyên văn Class Diary) ─────────
  const NOTES=[
    "(02/12) Irregular plural nouns: Irregular plural nouns use new words to name more than one. They do not end in -s or -es.",
    "(27/11) Symbol: a thing that stands for something else",
    "(27/11) Topic: Maps. Details: Maps show us where we are and how to get around. · There are maps for all kinds of places. · Maps have symbols and a key that tells what the symbols stand for.",
    "(25/11) Plural nouns with -es: Add the ending -es to naming words that end in ss, z, x, sh, and ch to make them mean “more than one.” dish + es = dishes",
    "(18/11) This is a map. A map shows where places are. The family is using the map. The map could help them find a place they want to go.",
    "(18/11) How We Find Our Way Around: phones · compass · street signs · ask for help · buildings and landmarks",
    "(18/11) Consonant digraphs: The letters ch and tch stand for the sound you hear at the beginning of chip and the end of ditch. The letters wh stand for the sound at the beginning of when. The letters ph stand for the sound at the end of graph.",
    "(13/11) Proper nouns name specific people, places, or things and begin with a capital letter.",
    "(06/11) Proper nouns: name specific people, places, or things. A proper noun begins with a capital letter. Example: Elm Park School",
    "(05/11) Consonant digraphs sh, th, -ng: Two letters make one sound. fish · thin · ring",
    "(03/11) Poems also use alliteration, or words that start with the same sound (sand, stones, seaweed).",
    "(21/10) A sentence begins with a capital letter and ends with a punctuation mark: Oh no!",
    "(21/10) Commas in a series: I need bread, milk, oranges, and eggs.",
    "(20/10) Captions can tell us more information about a picture. We find them in non-fiction texts.",
    "(20/10) Contractions: I’m · let’s · we’re · don’t · didn’t · isn’t · doesn’t",
    "(16/10) A contraction is 2 words joined together. We take away some letters and replace them with an apostrophe (’).",
    "(14/10) The apostrophe (’) stands for the missing letter i in is.",
    "(07/10) Phonemic Awareness: beginning, middle and final sounds — bat /b/, bed /e/, wig /g/.",
    "(05/10) In a list with three or more nouns, a comma is used after all but the last noun.",
    "(05/10) Count how many nouns. There will always be 1 less comma."];
  const notes=n=>({id:`notes-la-u2-plus-p${n}`,title:"Remember — Language Arts Unit 2",byline:"Practice worksheets · Class Diary 05/10–02/12/2026",mode:"notes",text:NOTES.join("\n")});
  const LINK={
    noun:{label:"Video: What is a Noun?",url:"https://youtu.be/9cu7C07pNbA"},
    pl:{label:"Game: Regular and irregular plural nouns (Wordwall)",url:"https://wordwall.net/resource/4945505/regular-and-irregular-plural-nouns"}
  };
  const links=(n,keys)=>keys.length?[{id:`bonus-la-u2-plus-p${n}`,title:"Bonus · Video & game",byline:"Links from the Class Diary 07/12",mode:"bonus",links:keys.map(k=>LINK[k]),text:""}]:[];
  // User 08/12: dồn các bài KHỚP diary 07/12 lên Plus 1–5 (theo thứ tự đầu mục diary), kiến thức Unit 2 cũ để Plus 6–9.
  const D="Class Diary 07/12 · ",OLD="Earlier Unit 2 lessons · ";
  const PARTS=[
    {cards:[P2[2],P5[0]],sub:D+"Build Background: Maps · Spelling: Consonant Digraphs",groups:[["Build Background · Maps","How can you find your way around?",1],["Spelling: Consonant Digraphs","use the clues",1]]},
    {cards:P4,sub:D+"Phonics: Consonant digraphs ch, -tch, wh, ph · sh, th, -ng",groups:[["Consonant digraphs","beginning · ending · which word",4],["ch, -tch, wh, ph","read the sentence · pictures",1],["Ending sound in catch","pictures",1]]},
    {cards:P6,sub:D+"Grammar: Plural nouns -s / -es",groups:[["Plural nouns with -es","pictures",2],["-s or -es?","ss · z · x · sh · ch",2]],links:["pl"]},
    {cards:P7,sub:D+"Grammar: Irregular plural nouns",groups:[["Irregular plural nouns","pictures",2],["One and more than one","new words",1]],links:["pl"]},
    {cards:P8,sub:D+"Grammar: Irregular plurals · Revise the Draft · Proper nouns",groups:[["Revise the Draft","irregular plural nouns",1],["Proper Nouns","capital letters",1]],links:["pl","noun"]},
    {cards:P3,sub:OLD+"Phonemic Awareness · Alliteration",groups:[["Phonemic Awareness","beginning · middle · final sounds",4],["Alliteration","same beginning sound",1]]},
    {cards:P1,sub:OLD+"Reading Comprehension · Captions",groups:[["Reading · Rainy Days","practice story",1],["Reading · Sharing with a Friend","practice story",1],["Compare the stories","problem · characters",1],["Captions","words that tell about a picture",1]],
      readings:[{id:"plus-rainy",title:"Rainy Days",byline:"Practice story",mode:"reference",text:RAINY},{id:"plus-share",title:"Sharing with a Friend",byline:"Practice story",mode:"reference",text:SHARE}]},
    {cards:[P2[0],P2[1],P9[0],P9[1]],sub:OLD+"High-Frequency Words · Punctuation",groups:[["High-Frequency Words","walk · many · by · place · around",2],["Punctuation","capital letter · end marks",2]]},
    {cards:[P5[1],P9[2],P9[3],P9[4]],sub:OLD+"Contractions · Apostrophe · Commas in a series",groups:[["Contractions","apostrophe (’)",1],["Punctuation","apostrophe · fix the mistakes",2],["Commas in a series","three or more nouns",1]]}
  ];
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  PARTS.forEach((p,i)=>{
    const n=i+1;
    registerQuiz({id:`la-u2-plus-p${n}`,uploadDate:"weekly-la-u2",uploadLabel:"Tổng hợp kiến thức Unit 2",uploadSet:"Unit Test",subjectKey:"language",partLimit:35,
      title:`Practice Test - Plus ${n}`,
      subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:`Unit 2 · Practice worksheets · Plus ${n}/${PARTS.length} · ${p.sub}`,scoreByField:true,
        groups:groupsOf(p.groups),questions:p.cards,readings:[...(p.readings||[]),notes(n),...links(n,p.links||[])]}});
  });
})();
