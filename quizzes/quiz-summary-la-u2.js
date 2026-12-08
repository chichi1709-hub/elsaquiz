// TỔNG HỢP KIẾN THỨC — Language Arts Unit 2 (Week 1 → Week 5) · Class Diary 01/10 → 07/12/2026. Nhóm "Tổng hợp kiến thức Unit 2", hệ thống "Unit Test".
// User 07/12: "tạo bài quiz tổng hợp cho LA unit 2. Đặc biệt chú ý đến đường link game trong diary ngày 7/12/2026. Chú ý cả ví dụ và đặt lại câu trong diary".
// Nguồn: tờ overview unittwoweekone…four2023.pdf (Big Idea, EQ, genre, HFW, spelling, grammar, structural analysis) + Week 5 theo diary 18/11–07/12;
//   định nghĩa oral vocabulary chép nguyên văn từ diary (đã có trong các đề ngày); câu hỏi ĐẶT LẠI bằng câu mới dùng ví dụ của diary
//   (không chép y câu đề ngày); Part “Fix the sentence” = sửa lại câu theo ví dụ diary (He is kick the ball ✗ → kicking …).
// Part 1 = Practice Test đúng format bài kiểm tra thật (Reading 1–6 · HFW 7–10 · Phonemic 11–13 · Phonics 14–17 · Grammar 18–20; truyện tự viết bằng từ của Unit 2).
// Part 7–10 = ĐỦ nội dung 6 link game/video trong diary 07/12, mỗi câu game có hình của chính game:
//   Baamboozle 709861 Short vowel u (20 ảnh động, assets/la-u2/su-*.webp — _reference/tao_anh_la_u2.py) · video Dl8g2pZ82ME (-ing) ·
//   Wordwall 4945505 plural nouns (25 ảnh) · Baamboozle 465723 open/closed syllables (29 âm tiết) · Wordwall 15261175 -ed/-ing (10 ảnh) · video 9cu7C07pNbA (nouns).
//   Dữ liệu 3 game mới: window.LA_GAMES_0712 (quiz-2026-12-07.js).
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
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  const G=window.LA_GAMES_0712||{};
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const GENRES=["Realistic fiction","Fantasy","Nonfiction"];
  const BIG="What makes a community?";
  const EQS=["What jobs need to be done in a community?","What buildings do you know? What are they made of?","Where do animals live together?","How do people help out in the community?","How can you find your way around?"];
  const HFW=[["again","help","new","there","use"],["could","live","one","then","three"],["eat","no","of","under","who"],["all","call","day","her","want"],["around","by","many","place","walk"]];
  // Oral vocabulary — định nghĩa nguyên văn diary.
  const VOC=[
    [["community","The place where we live and all the people that live there."],["occupation","The job that somebody does."],["equipment","The things that you need to do something. Like play sports or go to school."],["fortunately","This word means luckily!"],["astonishing","SURPRISING!! Or AMAZING!!!"]],
    [["shelter","A building that keeps you safe."],["materials","The things we use to build and make."],["collapsed","If something has fallen down, it has collapsed."],["furious","When someone is really angry."],["refused","When you say no to something."]],
    [["depend","When you depend on something, you rely on it for the things you need."],["habitat","A habitat is the place where an animal lives in nature."],["hibernate","To hibernate is to spend the winter sleeping in a shelter."],["tranquil","Tranquil means “calm and peaceful.”"],["tolerate","Tolerate means “put up with something unpleasant.”"]],
    [["admire","When you admire someone, you approve of and like that person."],["leadership","Leadership is the ability to guide a group of people or the action of leading others."],["enjoy","If you enjoy something, you like it."],["rely","When you know you can trust someone to help, you rely on that person."],["connections","Connections are links between two or more things."]],
    [["locate","to find something"],["route","a way or path"],["model","a copy or example"],["separate","to keep apart"],["height","how tall something is"]]
  ];
  const hide=(def,w)=>def.replace(new RegExp(`\\b${w}\\b`,"gi"),"___");

  // ───────── Part 1 · Practice Test (format bài kiểm tra thật) ─────────
  const STORY="Max and his dad walk around town. Max has a new map.\n\n“Where is the bakery?” asks Max. Dad looks at the map. The bakery is by the park.\n\nA baker sells hot buns and bread. Max helps Dad carry the bag.\n\nThen they stop at the fire station. Three firefighters wash the red truck.\n\nAt the end of the day, Max draws the shops on his map. “Our community is a fun place!” he says.";
  const TB=["walk","by","help","three","could"];
  const TEST=[
    la("Reading Comprehension · Max and the Map","Read the story. Then answer the questions.",[
      choice("t1","Who walks around town with Max?",["his dad","his mom","his teacher"],"his dad","👨"),
      choice("t2","What does Max have?",["a new map","a new hat","a red bus"],"a new map","🗺️"),
      choice("t3","Where is the bakery?",["by the park","by the lake","under the bridge"],"by the park","🥖"),
      choice("t4","What does the baker sell?",["hot buns and bread","maps and books","hats and bags"],"hot buns and bread","🍞"),
      fixed("t5","What happens LAST?",["Max draws the shops on his map.","Dad looks at the map.","Three firefighters wash the red truck."],"Max draws the shops on his map.","🔚"),
      choice("t6","Max and his dad are made-up, but this could happen in real life. "+GENRE_HINT+" What is the genre?",GENRES,"Realistic fiction","📖")
    ],"Max walks around town with his dad and a new map. The bakery is by the park; the baker sells hot buns and bread. Last, Max draws the shops on his map. Made-up, but it could happen → realistic fiction.",{readingId:"u2story"}),
    {...la("High-Frequency Words","Choose the word that makes the sentence make sense.",[
      bank("t7","Max and his dad ___ around town.",TB,"walk","🚶"),
      bank("t8","The bakery is ___ the park.",TB,"by","🏞️"),
      bank("t9","Can you ___ me carry the bag?",TB,"help","🛍️"),
      bank("t10","___ firefighters wash the red truck.",TB,"three","🚒")
    ],"Max and his dad walk around town. · The bakery is by the park. · Can you help me carry the bag? · Three firefighters wash the red truck."),wordBank:TB},
    la("Phonemic Awareness","Listen to the sounds. Choose the answer.",[
      choice("t11","Blend the sounds: /t/ /e/ /n/ /t/ → ___",["tent","ten","test"],"tent","⛺"),
      choice("t12","Which word has the same middle sound as bug?",["cup","cap","cop"],"cup","🐛"),
      choice("t13","Change the first sound in fun to /r/. The new word is ___.",["run","sun","bun"],"run","🏃")
    ],"/t/ /e/ /n/ /t/ = tent · bug and cup have the short u sound · fun → run."),
    la("Phonics","Choose the word.",[
      choice("t14","Which word ends with a blend?",["desk","dish","bed"],"desk","🪑"),
      choice("t15","Which word has th?",["math","mash","mat"],"math","➗"),
      choice("t16","Which word ends with -tch?",["catch","cash","cat"],"catch","🧤"),
      choice("t17","Which word has the short e sound spelled ea?",["bread","bead","bed"],"bread","🍞")
    ],"desk (sk) · math (th) · catch (tch) · bread (short e spelled ea)."),
    la("Grammar and Structural Analysis","Choose the correct answer.",[
      choice("t18","“Max’s map” means ___.",["the map belongs to Max","there are many maps","Max is a map"],"the map belongs to Max","🗺️"),
      choice("t19","Which word is a proper noun?",["Max","town","map"],"Max","🔠"),
      choice("t20","one bun → two ___",["buns","bunes","bun"],"buns","🍔")
    ],"Max’s map: ’s shows who has something (possessive noun). Max is a name → proper noun, capital letter. one bun → two buns.")
  ];

  // ───────── Part 2 · Big Idea · Essential Questions · Genres · Oral vocabulary W1–W2 ─────────
  const VB=k=>VOC[k].map(([w])=>w);
  const vocabCard=k=>({...la(`Oral Vocabulary · Week ${k+1}`,VB(k).join(" · ")+". Choose the word for each meaning.",
    VOC[k].map(([w,d])=>bank(`v${k}-${w}`,hide(d,w).includes("___")?hide(d,w):`${d} → ___`,VB(k),w,"📖")),
    VOC[k].map(([w,d])=>`${w}: ${d}`).join(" · ")),wordBank:VB(k)});
  const PART2=[
    la("Big Idea and Essential Questions","Unit 2 · What did we learn each week?",[
      choice("big","In Unit 2 we learned about jobs around town, buildings, animals that live together, helping out, and finding our way with maps. So the Big Idea of Unit 2 is ___",[BIG,"How do plants grow?","What is the weather like?"],BIG,"🏘️"),
      choice("eq1","In Week 1 we read “Good Job, Ben!” and “The Red Hat”: a bus driver, a baker, a vet and firefighters at work. So the Essential Question of Week 1 is ___",[EQS[0],EQS[2],EQS[4]],EQS[0],"👷"),
      choice("eq2","In Week 2 we read “Cubs in a Hut”, “The Pigs, the Wolf, and the Mud” and “Homes Around the World”: huts, igloos, homes on stilts. So the Essential Question of Week 2 is ___",[EQS[1],EQS[3],EQS[0]],EQS[1],"🏠"),
      choice("eq3","In Week 3 we read “The Best Spot”, “At a Pond” and “Way Down Deep”: frogs, ducks, fish and their habitats. So the Essential Question of Week 3 is ___",[EQS[2],EQS[1],EQS[4]],EQS[2],"🐸"),
      choice("eq4","In Week 4 we read “Thump Thump Helps Out”, “Nell’s Books” and “Kids Can Help”. So the Essential Question of Week 4 is ___",[EQS[3],EQS[0],EQS[2]],EQS[3],"🤝"),
      choice("eq5","In Week 5 we read “Which Way on the Map?”, “Fun with Maps” and “North, East, South, or West?”: maps, routes and directions. So the Essential Question of Week 5 is ___",[EQS[4],EQS[3],EQS[1]],EQS[4],"🧭")
    ],"Big Idea: "+BIG+" · W1: "+EQS[0]+" · W2: "+EQS[1]+" · W3: "+EQS[2]+" · W4: "+EQS[3]+" · W5: "+EQS[4]),
    la("Genre","Read the hint. What is the genre? "+GENRE_HINT,[
      select("g1","“Good Job, Ben!” — Ben is made-up, but people do these jobs in real life.",GENRES,"Realistic fiction","🚌"),
      select("g2","“Cubs in a Hut” — the bear cubs talk and build a hut.",GENRES,"Fantasy","🐻"),
      select("g3","“The Best Spot” — real animals in a pond habitat, with photos.",GENRES,"Nonfiction","📷"),
      select("g4","“Thump Thump Helps Out” — a rabbit talks and helps his friends.",GENRES,"Fantasy","🐰"),
      select("g5","“Which Way on the Map?” — facts about real places, with maps.",GENRES,"Nonfiction","🗺️")
    ],"Good Job, Ben! → realistic fiction · Cubs in a Hut → fantasy · The Best Spot → nonfiction (informational text) · Thump Thump Helps Out → fantasy · Which Way on the Map? → nonfiction."),
    vocabCard(0),vocabCard(1)
  ];

  // ───────── Part 3 · Oral vocabulary W3–W5 · HFW W1–W3 (câu mới) ─────────
  const hfwCard=(k,rows)=>({...la(`High-Frequency Words · Week ${k+1}`,HFW[k].join(" · ")+". Complete the new sentences.",
    rows.map(([w,s,icon])=>bank(`h${k}-${w}`,s,HFW[k],w,icon)),rows.map(([w,s])=>s.replace("___",w)).join(" · ")),wordBank:HFW[k]});
  const PART3=[
    vocabCard(2),vocabCard(3),vocabCard(4),
    hfwCard(0,[["again","Can we play this game ___?","🔁"],["help","The vet will ___ the sick dog.","🐶"],["new","Ben has a ___ red hat.","🎩"],["there","Look! ___ is the fire truck!","🚒"],["use","The baker can ___ a big pan.","🍳"]]),
    hfwCard(1,[["could","The pigs ___ not fix the hut.","🐷"],["live","Bear cubs ___ in a hut.","🐻"],["one","I see ___ big igloo.","🧊"],["then","First mix the mud, ___ make a wall.","🧱"],["three","___ pigs run from the wolf.","🐺"]]),
    hfwCard(2,[["eat","Ducks ___ plants in the pond.","🦆"],["no","There is ___ fish in my cup.","🥤"],["of","A lot ___ frogs live in the pond.","🐸"],["under","The fish swims ___ the log.","🐟"],["who","___ lives in this pond?","❓"]])
  ];

  // ───────── Part 4 · HFW W4–W5 · Phonics (ví dụ diary, câu mới) ─────────
  const PART4=[
    hfwCard(3,[["all","We ___ help clean the park.","🧹"],["call","Can you ___ Nell for lunch?","📞"],["day","It is a fun ___ at school.","☀️"],["her","Nell reads ___ books.","📚"],["want","I ___ to help my friends.","🤝"]]),
    hfwCard(4,[["around","We walk ___ the lake.","🏞️"],["by","The shop is ___ the school.","🏫"],["many","___ kids play in the park.","🧒"],["place","A map shows a ___.","🗺️"],["walk","Let’s ___ to the bus stop.","🚶"]]),
    la("Phonics · Short e and short u","Short e: leg, head, bread, tent, pen, bell. Short u: umbrella, bug, hug, up, run, fun.",[
      choice("pe1","Which word has the short e sound, like leg?",["hen","hut","hip"],"hen","🐔"),
      choice("pe2","Which word has the short e sound spelled ea, like head?",["bread","bead","bud"],"bread","🍞"),
      choice("pu1","Which word has the short u sound, like bug?",["rug","rag","red"],"rug","🟫"),
      multi("pu2","Which words have the short u sound? Choose 3.",["nut","cut","fun","net","pen"],["nut","cut","fun"],"🥜")
    ],"Short e: hen, bread (ea). Short u: rug, nut, cut, fun."),
    la("Phonics · End blends and digraphs","Some words have a blend at the end of the word. Digraphs: sh, th, -ng, ch, -tch, wh, ph.",[
      select("pb1","fast — the blend at the end is ___",["st","nd","nk"],"st","💨"),
      select("pb2","send — the blend at the end is ___",["nd","st","mp"],"nd","✉️"),
      select("pb3","wink — the blend at the end is ___",["nk","nt","sk"],"nk","😉"),
      select("pd1","ship begins with ___",["sh","ch","th"],"sh","🚢"),
      select("pd2","thing begins with ___",["th","sh","wh"],"th","🧸"),
      select("pd3","sang ends with ___",["ng","nk","nd"],"ng","🎶"),
      select("pd4","whale begins with ___",["wh","ph","ch"],"wh","🐋"),
      select("pd5","phone begins with ___",["ph","wh","th"],"ph","📱"),
      select("pd6","catch ends with ___",["tch","ch","sh"],"tch","🧤"),
      choice("pd7","Beth thinks she spots a fish. Which word ends with sh?",["fish","Beth","spots"],"fish","🐟")
    ],"fast (st) · send (nd) · wink (nk) · ship (sh) · thing (th) · sang (ng) · whale (wh) · phone (ph) · catch (tch) · fish (sh)."),
    la("Rhyming words","Rhyming words are words that sound the same at the end.",[
      choice("rh1","Which word rhymes with hat?",["cat","cup","hen"],"cat","🎩"),
      choice("rh2","Which word rhymes with bun?",["sun","bed","bus"],"sun","☀️"),
      choice("rh3","Which word rhymes with duck?",["truck","dog","deck"],"truck","🦆"),
      choice("rh4","Which word rhymes with three?",["tree","throw","then"],"tree","🌳")
    ],"Rhyming words sound the same at the end: hat – cat · bun – sun · duck – truck · three – tree.")
  ];

  // ───────── Part 5 · Grammar and Structural Analysis (W1–W5) ─────────
  const SND=["/t/","/d/","/id/"],PN=["proper","common"];
  const PART5=[
    la("Grammar · Nouns","A noun is a word that names a place, person or thing.",[
      select("n1","baker — person, place or thing?",["person","place","thing"],"person","👩‍🍳"),
      select("n2","park — person, place or thing?",["person","place","thing"],"place","🏞️"),
      select("n3","map — person, place or thing?",["person","place","thing"],"thing","🗺️"),
      multi("n4","“The vet has a new bag.” Which words are nouns? Choose 2.",["vet","bag","has","new"],["vet","bag"],"🩺"),
      select("n5","Nell is a ___ noun.",PN,"proper","📚"),
      select("n6","school is a ___ noun.",PN,"common","🏫")
    ],"baker (person) · park (place) · map (thing). vet, bag are nouns. Names like Nell are proper nouns and need a capital letter; school is a common noun."),
    la("Grammar · Singular, plural and possessive nouns","A singular noun names one person, place, or thing. A plural noun names more than one person, place, or thing.",[
      choice("s1","one hen → three ___",["hens","henes","hen"],"hens","🐔"),
      choice("s2","one dish → two ___",["dishes","dishs","dish"],"dishes","🍽️"),
      choice("s3","one fox → two ___",["foxes","foxs","fox"],"foxes","🦊"),
      choice("s4","one mouse → many ___",["mice","mouses","mouse"],"mice","🐭"),
      choice("s5","one deer → two ___",["deer","deers","deeres"],"deer","🦌"),
      choice("s6","The hat belongs to Ben. It is ___ hat.",["Ben’s","Bens","Bens’"],"Ben’s","🎩"),
      choice("s7","The hut belongs to the two cubs. It is the ___ hut.",["cubs’","cub’s","cubs"],"cubs’","🐻")
    ],"hens · dishes · foxes (-es after x, sh, ch, s, z) · mouse → mice · deer → deer. A possessive noun that tells about one person ends with ’s (Ben’s); about more than one ends with s’ (cubs’)."),
    la("Structural Analysis · -ed, contractions, -ing, closed syllables","Week 1 -ed · Week 2 contractions with ’s · Week 3 -ing · Week 4 closed syllables.",[
      select("ed1","jumped — the -ed sounds like ___",SND,"/t/","🦘"),
      select("ed2","played — the -ed sounds like ___",SND,"/d/","⚽"),
      select("ed3","rested — the -ed sounds like ___",SND,"/id/","😴"),
      choice("c1","he is → ___",["he’s","his","hes’"],"he’s","👦"),
      choice("c2","that is → ___",["that’s","thats’","this"],"that’s","👉"),
      choice("i1","The duck is ___ in the pond.",["swimming","swiming","swim"],"swimming","🦆"),
      choice("i2","The frog is ___ on the log.",["jumping","jumpping","jump"],"jumping","🐸"),
      choice("cs1","basket = ___",["bas/ket","ba/sket","bask/et"],"bas/ket","🧺"),
      choice("cs2","napkin = ___",["nap/kin","na/pkin","napk/in"],"nap/kin","🧻")
    ],"-ed: jumped /t/ · played /d/ · rested /id/. A contraction is when you put two words together to make one word: he’s, that’s. swim → swimming (double the m) · jump → jumping. Closed syllables: bas/ket · nap/kin.")
  ];

  // ───────── Part 6 · Fix the sentence (đặt lại câu theo ví dụ diary) ─────────
  const PART6=[
    la("Fix the sentence · -ing","“He is kick the ball.” ✗ → “He is kicking the ball.” ✔ Choose the right sentence.",[
      choice("f1","“The penguin is run in the snow.” ✗ Fix it:",["The penguin is running in the snow.","The penguin is runing in the snow.","The penguin running in the snow."],"The penguin is running in the snow.","🐧"),
      choice("f2","“The cat is sit on the chair.” ✗ Fix it:",["The cat is sitting on the chair.","The cat is siting on the chair.","The cat sitting on the chair."],"The cat is sitting on the chair.","🐈"),
      choice("f3","“Luffy is eat the feast.” ✗ Fix it:",["Luffy is eating the feast.","Luffy is eatting the feast.","Luffy eating the feast."],"Luffy is eating the feast.","🍖"),
      choice("f4","“The dinosaur is throw the ball.” ✗ Fix it:",["The dinosaur is throwing the ball.","The dinosaur is throwwing the ball.","The dinosaur throwing the ball."],"The dinosaur is throwing the ball.","🦖")
    ],"The penguin is running in the snow. The cat is sitting on the chair. Luffy is eating the feast. The dinosaur is throwing the ball."),
    la("Fix the sentence · Capital letters for proper nouns","Nouns that are names need a capital letter all the time! Which words need a capital letter?",[
      multi("f5","“alex lives in vietnam.” Choose 2.",["alex","vietnam","lives","in"],["alex","vietnam"],"🇻🇳"),
      multi("f6","“my friend sally is good at maths.” Choose 2.",["my","sally","friend","maths"],["my","sally"],"➗"),
      multi("f7","“ben and liam play with nelly the elephant.” Choose 3.",["ben","liam","nelly","elephant","play"],["ben","liam","nelly"],"🐘")
    ],"Alex lives in Vietnam. · My friend Sally is good at maths. (My: the first word of a sentence.) · Ben and Liam play with Nelly the elephant."),
    la("Fix the sentence · Plural nouns","Choose the right word to fix the sentence.",[
      choice("f8","“Two child play in the park.” → Two ___ play in the park.",["children","childs","childrens"],"children","🧒"),
      choice("f9","“I brush my tooths.” → I brush my ___.",["teeth","tooths","toothes"],"teeth","🪥"),
      choice("f10","“Mom has three box.” → Mom has three ___.",["boxes","boxs","box"],"boxes","📦"),
      choice("f11","“Ken and Ben have two red tent.” → two red ___",["tents","tentes","tent"],"tents","⛺"),
      choice("f12","“The two woman sit on the benchs.” → The two ___ sit on the benches.",["women","womans","woman"],"women","👩"),
      choice("f13","“I see five sheeps.” → I see five ___.",["sheep","sheeps","sheepes"],"sheep","🐑")
    ],"Two children play in the park. · I brush my teeth. · Mom has three boxes. · two red tents · The two women sit on the benches. · I see five sheep."),
    la("Fix the sentence · Nouns, contractions and commas","Make the sentence better.",[
      choice("f14","“the bag of Sam” → ___",["Sam’s bag","Sams bag","Sam bag’s"],"Sam’s bag","🎒"),
      choice("f15","“It is a fun place!” → ___ a fun place!",["It’s","Its’","It"],"It’s","🎡"),
      choice("f16","“I see a cat a dog and a fish.” Three nouns → how many commas?",["2","3","1"],"2","🐟"),
      choice("f17","“Yesterday Dad paint the shed.” → Yesterday Dad ___ the shed.",["painted","paints","painting"],"painted","🎨"),
      choice("f18","“My book is in my backpack.” Change book to more than one: My ___ are in my backpack.",["books","bookes","book"],"books","📚")
    ],"Sam’s bag · It’s a fun place! · I see a cat, a dog, and a fish. (3 nouns → 2 commas) · Yesterday Dad painted the shed. · My books are in my backpack.")
  ];

  // ───────── Part 7–10 · Games and videos from the Class Diary 07/12 ─────────
  const SU=[["_un (a happy time)","fun",["fun","run","sun"]],["_ug","hug",["hug","rug","bug"]],["_un","run",["run","fun","bun"]],["_un","sun",["sun","run","fun"]],["_uck","duck",["duck","truck","luck"]],
    ["_ump","jump",["jump","bump","pump"]],["__us","bus",["bus","plus","us"]],["__up","cup",["cup","pup","up"]],["__ug (holds water or milk)","jug",["jug","hug","rug"]],["__rum","drum",["drum","gum","plum"]],
    ["__ub (a baby bear)","cub",["cub","tub","rub"]],["__ub (you take a bath in it)","tub",["tub","cub","rub"]],["__ud (wet dirt)","mud",["mud","bud","dud"]],["__ut","cut",["cut","nut","hut"]],["__uts","nuts",["nuts","huts","cuts"]],
    ["__um (you chew it)","gum",["gum","drum","hum"]],["__ruck","truck",["truck","duck","luck"]],["__ug (on the floor)","rug",["rug","bug","mug"]],["__ug","bug",["bug","rug","hug"]],["__un (bread for a burger)","bun",["bun","sun","fun"]]];
  const ELF=[["sit","sitting","I’m ___ in a chair.","🪑",["siting","sits"]],["push","pushing","I’m ___ a cart.","🛒",["push","pushs"]],["pull","pulling","I’m ___ a wagon.","🛻",["pull","puling"]],
    ["sing","singing","I’m ___ a song.","🎤",["sing","singging"]],["read","reading","I’m ___ a book.","📖",["read","readding"]],["wash","washing","I’m ___ my hands.","🧼",["wash","washs"]],
    ["brush","brushing","I’m ___ my hair.","🪮",["brush","brushs"]],["dry","drying","I’m ___ my hair.","💨",["dry","driing"]]];
  const PPT=["person","place","thing"];
  const JH=[["teacher","person"],["scientist","person"],["mother","person"],["firefighter","person"],["sister","person"],["library","place"],["schoolyard","place"],["classroom","place"],["mall","place"],["bicycle","thing"],["pencil","thing"],["pumpkin","thing"],["computer","thing"],["star","thing"]];
  const PL=(G.plurals&&G.plurals.rows)||[],SY=G.syllables||{order:[],closed:[]},ED=(G.eding&&G.eding.rows)||[];
  const PART7=[
    ...chunk(SU.map((r,i)=>[...r,i]),10).map((rows,k)=>la("Game · Short vowel u (Baamboozle)",`Look at the picture. Choose the word with the short u sound. (${k*10+1}–${k*10+rows.length})`,
      rows.map(([q,a,c,i])=>pic(choice(`su${i}`,q,c,a,"🔤"),`assets/la-u2/su-${i}.webp`)),rows.map(([,a])=>a).join(" · "))),
    la("Video · What Are You Doing? (-ing)","Watch the video. Choose the word with -ing.",
      ELF.map(([b,w,q,e,x])=>choice(`elf-${b}`,`${b} → What are you doing? ${q}`,[w,...x],w,e)),
      "What are you doing? "+ELF.map(([,w,q])=>q.replace("___",w)).join(" · "))
  ];
  const PART8=chunk(PL,9).map((rows,k)=>la("Game · Regular and irregular plural nouns (Wordwall)",`What is the plural form? (${k*9+1}–${k*9+rows.length})`,
    rows.map((r,i)=>pic(choice(`wp${k}-${i}`,`What is the plural form of ${r.word}?`,[r.answer,...r.wrong],r.answer,r.icon),r.img)),
    rows.map(r=>`${r.word} → ${r.answer}`).join(" · ")));
  const OC=["open","closed"];
  const PART9=chunk(SY.order,10).map((rows,k)=>la("Game · Open and Closed Syllables (Baamboozle)",`Read the syllable. Closed = it ends in a consonant (short vowel). Open = it ends with a vowel. (${k*10+1}–${k*10+rows.length})`,
    rows.map((w,i)=>select(`oc${k}-${i}`,w,OC,SY.closed.includes(w)?"closed":"open","🔤")),
    rows.map(w=>`${w} (${SY.closed.includes(w)?"closed":"open"})`).join(" · ")));
  const PART10=[
    la("Game · -ed and -ing endings (Wordwall)","Add the ending. Choose the right word.",
      ED.map((r,i)=>pic(choice(`ei${i}`,`${r.base} + ${r.end} → ___`,[r.answer,...r.wrong],r.answer,"✍️"),r.img)),
      ED.map(r=>`${r.base} + ${r.end} → ${r.answer}`).join(" · ")+". Double the last letter: swim → swimming, hop → hopped. Drop the e: make → making, like → liked."),
    la("Video · What is a Noun?","A noun is a person, place or thing. Is it a person, a place or a thing?",[
      choice("jh-def","A noun is a…",["person, place or thing","color","action word"],"person, place or thing","📛"),
      ...JH.map(([w,a])=>select(`jh-${w}`,w,PPT,a))
    ],"Person: teacher, scientist, mother, firefighter, sister · Place: library, schoolyard, classroom, mall · Thing: bicycle, pencil, pumpkin, computer, star")
  ];

  // ───────── Remember + links ─────────
  const NOTES=["📅 Unit 2 · Big Idea: "+BIG,
    ...EQS.map((q,k)=>`Week ${k+1} · Essential Question: ${q}`),
    ...HFW.map((h,k)=>`Week ${k+1} · High-frequency words: ${h.join(" · ")}`),
    "Week 1 · Short e: leg · beg · men · hen · head · bread",
    "Week 2 · Short u: run · fun · nut · cut · bug · rug",
    "Week 3 · Ending consonant blends: lend · send · fast · past · sink · wink",
    "Week 4 · Consonant digraphs th, sh, -ng: fish · shop · ship · with · thing · sang",
    "Week 5 · Consonant digraphs ch, -tch, wh, ph: chin · catch · whale · phone",
    "Noun: A noun is a word that names a place, person or thing.",
    "Singular noun: A singular noun names one person, place, or thing.",
    "Plural noun: A plural noun names more than one person, place, or thing.",
    "Possessive noun: A possessive noun tells who or what has something. One → ’s (Ben’s) · more than one → s’ (cubs’)",
    "Proper nouns: Nouns that are names - like Doraemon - need a capital letter all the time!",
    "Irregular plural nouns: use new words to name more than one. They do not end in -s or -es. child → children · mouse → mice · foot → feet",
    "Contraction: A contraction is when you put two words together to make one word: he is → he’s.",
    "Closed syllable: When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually short. rab/bit · bas/ket · cab/in",
    "Rhyming words: Rhyming words are words that sound the same at the end. cat – hat · sun – bun",
    "Inflection ending -ing: He is kick the ball ✗ → He is kicking the ball ✔"];
  const notes=n=>({id:`notes-la-u2-p${n}`,title:"Remember — Language Arts Unit 2",byline:"Unit 2 Weeks 1–5 · Class Diary 01/10–07/12/2026",mode:"notes",text:NOTES.join("\n")});
  const LINK={
    su:{label:"Game: Short vowel u (Baamboozle)",url:"https://www.baamboozle.com/index.php/game/709861"},
    noun:{label:"Video: What is a Noun?",url:"https://youtu.be/9cu7C07pNbA"},
    pl:{label:"Game: Regular and irregular plural nouns (Wordwall)",url:"https://wordwall.net/resource/4945505/regular-and-irregular-plural-nouns"},
    oc:{label:"Game: Open and Closed Syllables (Baamboozle)",url:"https://www.baamboozle.com/game/465723"},
    ing:{label:"Video: What Are You Doing? (-ing)",url:"https://youtu.be/Dl8g2pZ82ME"},
    ed:{label:"Game: -ed and -ing endings (Wordwall)",url:"http://wordwall.net/resource/15261175/english/ed-and-ing-endings"}
  };
  const links=(n,keys)=>keys.length?[{id:`bonus-la-u2-p${n}`,title:"Bonus · Video & game",byline:"Links from the Class Diary 07/12",mode:"bonus",links:keys.map(k=>LINK[k]),text:""}]:[];
  const PARTS=[
    {cards:TEST,sub:"Practice Test · test format (Reading · HFW · Phonemic · Phonics · Grammar)",groups:[["Reading Comprehension","Max and the Map · 1–6",1],["High-Frequency Words","7–10",1],["Phonemic Awareness","11–13",1],["Phonics","14–17",1],["Grammar","18–20",1]],
      readings:[{id:"u2story",title:"Max and the Map",byline:"Practice story · words from Unit 2",mode:"reference",text:STORY}],links:[]},
    {cards:PART2,sub:"Big Idea · Essential Questions · Genre · Oral Vocabulary Weeks 1–2",groups:[["Big Idea and Essential Questions","Weeks 1–5",1],["Genre","fantasy · realistic fiction · nonfiction",1],["Oral Vocabulary","Weeks 1–2",2]],links:[]},
    {cards:PART3,sub:"Oral Vocabulary Weeks 3–5 · High-Frequency Words Weeks 1–3",groups:[["Oral Vocabulary","Weeks 3–5",3],["High-Frequency Words","Weeks 1–3 · new sentences",3]],links:[]},
    {cards:PART4,sub:"High-Frequency Words Weeks 4–5 · Phonics · Rhyming",groups:[["High-Frequency Words","Weeks 4–5 · new sentences",2],["Phonics","short e · short u · blends · digraphs",2],["Rhyming words","sound the same at the end",1]],links:["su"]},
    {cards:PART5,sub:"Grammar and Structural Analysis · Weeks 1–5",groups:[["Nouns","person · place · thing · common · proper",1],["Singular, plural, possessive","-s · -es · irregular · ’s · s’",1],["Structural Analysis","-ed · contractions · -ing · closed syllables",1]],links:["noun"]},
    {cards:PART6,sub:"Fix the sentence · examples from the Class Diary",groups:[["Fix the sentence","-ing",1],["Fix the sentence","capital letters",1],["Fix the sentence","plural nouns",1],["Fix the sentence","possessive · contraction · commas · -ed",1]],links:["ing"]},
    {cards:PART7,sub:"Games 07/12 · Short vowel u (Baamboozle) · Video -ing",groups:[["Game · Short vowel u","Baamboozle · 20 pictures",2],["Video · What Are You Doing?","-ing",1]],links:["su","ing"]},
    {cards:PART8,sub:"Games 07/12 · Regular and irregular plural nouns (Wordwall · 25 questions)",groups:[["Game · Plural nouns","Wordwall · 25 pictures",PART8.length]],links:["pl"]},
    {cards:PART9,sub:"Games 07/12 · Open and Closed Syllables (Baamboozle · 29 syllables)",groups:[["Game · Open and Closed Syllables","Baamboozle · 29 syllables",PART9.length]],links:["oc"]},
    {cards:PART10,sub:"Games 07/12 · -ed and -ing endings (Wordwall) · Video What is a Noun?",groups:[["Game · -ed and -ing endings","Wordwall · 10 pictures",1],["Video · What is a Noun?","person · place · thing",1]],links:["ed","noun"]}
  ];
  PARTS.forEach((p,i)=>{
    const n=i+1;
    registerQuiz({id:`la-u2-practice-p${n}`,uploadDate:"weekly-la-u2",uploadLabel:"Tổng hợp kiến thức Unit 2",uploadSet:"Unit Test",subjectKey:"language",
      title:`Practice Test - Part ${n}`,
      subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:`Unit 2 · Weeks 1–5 · Part ${n}/${PARTS.length} · ${p.sub}`,scoreByField:true,
        groups:groupsOf(p.groups),questions:p.cards,readings:[...(p.readings||[]),notes(n),...links(n,p.links)]}});
  });
})();
