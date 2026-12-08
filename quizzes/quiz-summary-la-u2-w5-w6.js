// TỔNG HỢP KIẾN THỨC — Language Arts Unit 2 Week 5 (+ Week 6 khi có diary) · Class Diary từ 18/11/2026. Nhóm "Tổng hợp kiến thức Tuần 5&6", hệ thống "Progress Test" (LA chia 3 hệ thống kiểm tra, user 08/12).
// Một dạng duy nhất “Practice Test - Part 1…n” (quy tắc user 16/11): Part 1 = đề thử đúng format bài kiểm tra thật
//   (Reading 1–6 · HFW 7–10 · Phonemic 11–13 · Phonics 14–17 · Grammar 18–20; bài đọc “A Walk to the Park” tự viết bằng từ của Week 5);
//   Part 2…n = PICK ý chính từ các bài LA theo ngày; link Bonus chia đều. Dùng window.buildPracticeSummary (summary-builder.js).
// Diary LA mới của Week 5/6: thêm id vào SOURCES và thêm dòng PICK (ý chính của bài mới); sửa đề Part 1 nếu có kiến thức thi mới.
(()=>{
  const L="assets/mascot/academy/language.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const bank=(id,label,words,answer,icon)=>({id,label,type:"select",choices:words,answer,icon,fromWordBank:true});
  const la=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:L,layout:"icon-activity",fields,explain,...extra});
  const SOURCES=["class-diary-2026-11-18-language","class-diary-2026-11-25-language","class-diary-2026-11-26-language","class-diary-2026-11-27-language","class-diary-2026-12-02-language","class-diary-2026-12-03-language","class-diary-2026-12-04-language","class-diary-2026-12-07-language"];
  const HFW=["around","by","many","place","walk"];
  const GENRE_HINT="Hint: Fantasy = made-up, could not happen in real life (animals talk). Realistic fiction = made-up, but could happen in real life. Nonfiction = real people and real things (photos).";
  const TEST_TEXT="Phil and his mom walk to town. They have a map.\n\n“Which way is the park?” asks Phil. Mom checks the map. The park is by the lake.\n\nMany kids play catch at the park. Phil and Mom sit on a bench and eat lunch.\n\nThen they walk around the lake. “This is a fun place!” says Phil.\n\nAt the end of the day, Phil draws a map of the park for his dad.";
  const TEST=[
    la("Reading Comprehension · A Walk to the Park","Read the story. Then answer the questions.",[
      choice("who","Who walks to town with Phil?",["his mom","his dad","his teacher"],"his mom","👩"),
      choice("map","What do they use to find the park?",["a map","a phone","a clock"],"a map","🗺️"),
      choice("where","Where is the park?",["by the lake","by the school","in a big box"],"by the lake","🏞️"),
      choice("bench","What do Phil and Mom do on the bench?",["They eat lunch.","They play catch.","They draw a map."],"They eat lunch.","🍱"),
      fixed("last","What happens LAST?",["Phil draws a map of the park for his dad.","Mom checks the map.","They walk around the lake."],"Phil draws a map of the park for his dad.","🔚"),
      choice("genre","Phil and his mom are made-up, but this could happen in real life. "+GENRE_HINT+" What is the genre?",["Realistic fiction","Fantasy","Nonfiction"],"Realistic fiction","📖")
    ],"Phil and his mom walk to town with a map. The park is by the lake. They eat lunch on a bench. Last, Phil draws a map of the park for his dad. It could happen in real life, but the people are made-up → realistic fiction.",{readingId:"testText"}),
    {section:"High-Frequency Words · around, by, many, place, walk",img:L,layout:"icon-activity",type:"compound",wordBank:HFW,text:"Choose the word that makes the sentence make sense.",fields:[
      bank("walk","Phil and his mom ___ to town.",HFW,"walk","🚶"),
      bank("by","The park is ___ the lake.",HFW,"by","🏞️"),
      bank("many","___ kids play catch at the park.",HFW,"many","🥎"),
      bank("place","“This is a fun ___!” says Phil.",HFW,"place","🎡")
    ],explain:"Phil and his mom walk to town. · The park is by the lake. · Many kids play catch at the park. · “This is a fun place!” says Phil."},
    la("Phonemic Awareness · Phoneme Addition","Say the word. Add the sound to the beginning. What is the new word?",[
      choice("chat","at, add /ch/ → ___",["chat","cat","hat"],"chat","💬"),
      choice("chin","in, add /ch/ → ___",["chin","pin","win"],"chin","🙂"),
      choice("wheat","eat, add /hw/ → ___",["wheat","heat","seat"],"wheat","🌾")
    ],"at → chat · in → chin · eat → wheat."),
    la("Phonics · Consonant digraphs ch, -tch, wh, ph","Choose the word.",[
      choice("ph","Which word has ph?",["graph","grab","grass"],"graph","📊"),
      choice("tch","Which word ends with tch?",["catch","cat","cash"],"catch","🧤"),
      choice("wh","Which word starts with wh?",["whale","wall","hale"],"whale","🐋"),
      choice("ch","Which word has ch?",["bench","bend","bell"],"bench","🪑")
    ],"graph (ph) · catch (tch) · whale (wh) · bench (ch)."),
    la("Grammar and Structural Analysis","Choose the correct answer.",[
      choice("es","One box. Three ___.",["boxes","boxs","box"],"boxes","📦"),
      choice("irr","One child. Two ___.",["children","childs","childes"],"children","🧒"),
      choice("proper","Which is a proper noun?",["Chatham","town","map"],"Chatham","🏙️")
    ],"Add -es to naming words that end in ss, z, x, sh, and ch: box → boxes. Irregular plural nouns use new words: child → children. Chatham is a proper noun: it begins with a capital letter.")
  ];
  const STORY="Stories and Texts",SKILL="Grammar, Phonics and Structural Analysis",WORD="Vocabulary and High-Frequency Words",WRITE="Writing";
  const d=day=>`class-diary-2026-11-${day}-language`;
  const PICK=[
    [d(18),/^Build Knowledge · Essential Question/,["eq","map","help"],STORY],
    [d(18),/^Build Vocabulary · How We Find/,["ways"],WORD],
    [d(18),/^Oral Vocabulary · locate, route/,["locate","route","ex-locate","ex-route"],WORD],
    [d(18),/^Phonics · Consonant Digraphs/,["chip","when","graph","catch","steph"],SKILL],
    [d(18),/^Phonemic Awareness · Phoneme Addition/,["chill","wheat","chant"],SKILL],
    [d(25),/^High-Frequency Words · Notebook/,null,WORD],
    [d(25),/^Structural Analysis · Plural Nouns with -es/,["more","ends","dishes","bus","needs"],SKILL],
    [d(25),/^Shared Read · Which Way on the Map\?$/,null,STORY],
    [d(25),/^Shared Read · Find Text Evidence/,["wh","tch","genre"],STORY],
    [d(25),/^Writing Practice · Write a Sentence/,["proper","details","trait","capital"],WRITE],
    [d(26),/^Homework check · Practice Book 147/,["whisk","phil","pitch","lunch"],SKILL],
    [d(26),/^Shared Read · Which Way on the Map\? \(reread\)/,["m153","m155","m157","topic","details"],STORY],
    [d(26),/^Writing and Grammar · Write About the Shared Read/,["chatham","irr","irrdef","noticed"],WRITE],
    [d(26),/^Phonics · Lesson 3 Phonics Practice/,["x-whip","x-fetch","x-graph","noDG","hatch"],SKILL],
    [d(27),/^Structural Analysis · Plural Nouns with -es/,["p-watch","p-sandwich","p-match","p-class","b-fox"],SKILL],
    [d(27),/^Spelling · Practice Book 149/,null,SKILL],
    [d(27),/^Anchor Text · Fun with Maps/,["drawing","shows","small","genre","symbol"],STORY],
    [d(27),/^Topic and Relevant Details/,["topic","details","streets","keys"],STORY],
    ["class-diary-2026-12-02-language",/^Homework check · Practice Book 156/,["child","mouse","foot","draft1","draft2"],SKILL],
    ["class-diary-2026-12-02-language",/^Grammar · Irregular Plural Nouns/,["new","end","which"],SKILL],
    ["class-diary-2026-12-02-language",/^Oral Vocabulary · Notebook/,null,WORD],
    ["class-diary-2026-12-02-language",/^Anchor Text · Fun with Maps \(reread\)/,["help","remember"],WRITE],
    ["class-diary-2026-12-02-language",/^Paired Selection · North, East, South, or West\?/,["dir","way","lion","chimps","eastAnimal","key","genre"],STORY],
    ["class-diary-2026-12-03-language",/^Homework check · Practice Book 154/,["dish","box","dress","bench","buzz"],SKILL],
    ["class-diary-2026-12-03-language",/^Oral Vocabulary Review/,["d-locate","d-route","d-model","d-separate","d-height"],WORD],
    ["class-diary-2026-12-03-language",/^Phonics · Consonant Digraphs ch, -tch, wh, ph/,["whale","what","bench","chWords","whWords"],SKILL],
    ["class-diary-2026-12-03-language",/^Research and Inquiry · Make a School Map/,["step1","step2","things"],WRITE],
    ["class-diary-2026-12-04-language",/^Homework check · Practice Book 148/,["when","phil","hutch","patch"],SKILL],
    ["class-diary-2026-12-04-language",/^Homework check · Practice Book 151/,["s-catch","s-whip","s-path"],SKILL],
    ["class-diary-2026-12-04-language",/^Structural Analysis · Plural Nouns with -es/,["more","hiss","glass","bunch"],SKILL],
    ["class-diary-2026-12-04-language",/^Grammar · Irregular Plural Nouns/,["irr-person","irr-tooth","irr-mouse","irr-cactus","same"],SKILL],
    ["class-diary-2026-12-04-language",/^Phonics · The Digraph Game/,["dg-thumb","dg-whale","dg-sheep","dg-phone"],SKILL],
    ["class-diary-2026-12-07-language",/^Phonics · Short e and short u/,["e1","ea","u1","uWords"],SKILL],
    ["class-diary-2026-12-07-language",/^Phonics · Read together/,["ken","thinks","bring"],SKILL],
    ["class-diary-2026-12-07-language",/^Phoneme Awareness · Blend Words/,["endBlend","vest","lamp","pond","pink"],SKILL],
    ["class-diary-2026-12-07-language",/^Grammar · Noun$/,null,SKILL],
    ["class-diary-2026-12-07-language",/^Grammar · Identify the nouns/,["liam","girl","alex","nelly"],SKILL],
    ["class-diary-2026-12-07-language",/^Grammar · Regular and irregular plural nouns/,["shelf","butterfly","sheep"],SKILL],
    ["class-diary-2026-12-07-language",/^Closed Syllable/,["short","rabbit","picnic","cactus"],SKILL],
    ["class-diary-2026-12-07-language",/^Words rhyme/,["rhymeDef","truck","tree"],SKILL],
    ["class-diary-2026-12-07-language",/^Inflection ending -ing/,["kick","run","sit"],SKILL]
  ];
  window.buildPracticeSummary({
    key:"weekly-la-u2-w5-w6",label:"Tổng hợp kiến thức Unit 2 · Tuần 5&6",set:"Progress Test",subjectKey:"language",idPrefix:"la-u2-w5-w6",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff"},
    sources:SOURCES,pick:PICK,
    sub:"Week 5 · Essential Question: How can you find your way around? · All knowledge of the lessons",
    notesTitle:"Remember — Unit 2 Week 5",linkByline:"Links from the Class Diaries of Week 5",
    test:{cards:TEST,subtitle:"Test format: Reading 1–6 · High-frequency words 7–10 · Phonemic awareness 11–13 · Phonics 14–17 · Grammar 18–20",
      groups:[["Reading Comprehension","Test questions 1–6 · read the story, then answer",1],["High-Frequency Words","Test questions 7–10 · around, by, many, place, walk",1],["Phonemic Awareness","Test questions 11–13 · phoneme addition",1],["Phonics","Test questions 14–17 · ch, -tch, wh, ph",1],["Grammar and Structural Analysis","Test questions 18–20 · plural -es · irregular plurals · proper nouns",1]],
      readings:[{id:"testText",title:"A Walk to the Park",byline:"Test-style reading · a new story with words from Week 5",mode:"reference",text:TEST_TEXT}]}
  });
})();
