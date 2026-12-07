// Quiz 07/12/2026 — Class Diary 07/12/2026 (Close Reading = Assembly → không làm quiz) + nội dung các link.
// Language Arts: Unit 2 Week 5 · EQ · Phonics short e / short u · words to read (sh, th, ng) · Read together · End blends ·
//   Grammar: Noun (common/proper, identify the nouns) · Wordwall 4945505 plural nouns · Closed Syllable · Rhyming words · -ing.
//   Link: Baamboozle 709861 → bonus 15 (đã có) · video 9cu7C07pNbA → bonus 5 (đã có) · video Dl8g2pZ82ME → bonus 53 (đã có) ·
//   Wordwall 4945505 → bonus 116 · Baamboozle 465723 (open/closed syllables) → bonus 117 · Wordwall 15261175 (-ed/-ing) → bonus 118.
//   Câu “Identify the nouns” / “-ing”: ảnh diary có gạch chân / chữ đỏ đáp án → chỉ chép chữ, không dùng ảnh.
// Math: Lesson 49 (order numbers from least to greatest: 76, 37, 73) · homework check Workbook lesson 48 page 49 (Before, After, and Between; depink).
// Ảnh: web/assets/2026-12-07/ (web/_reference/tao_anh_2026-12-07.py).
(()=>{
  const IMG=name=>`assets/2026-12-07/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const vis=(field,visual)=>({...field,visual});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),math=card(M);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="07/12")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ── Dữ liệu 3 game mới của diary 07/12 (nguyên văn; dùng ở bonus-links.js 116–118 và bộ tổng hợp LA Unit 2) ──
  // Wordwall 4945505: 25 câu “What is the plural form of …?” (content-model JSON, đáp án isCorrect). Bỏ lựa chọn sai mà thật ra cũng đúng (fishes, cactuses, persons).
  // Baamboozle 465723 “Open and Closed Syllables”: 30 thẻ (fant lặp 2 lần → 29); game ẩn đáp án → xếp theo quy tắc: tận cùng phụ âm = closed, tận cùng nguyên âm = open.
  // Wordwall 15261175 “-ed and -ing endings”: 10 cặp (swim + ing → swimming …), ảnh ở vế đáp án.
  window.LA_GAMES_0712={
    plurals:{url:"https://wordwall.net/resource/4945505/regular-and-irregular-plural-nouns",rows:[
      ["foot","feet",["foots","foot"],0,"🦶"],["goose","geese",["gooses","goose"],1,"🪿"],["fish","fish",["fishs"],2,"🐟"],["box","boxes",["boxs","boxz"],3,"📦"],
      ["shelf","shelves",["shelfs","shelf"],4,"📚"],["butterfly","butterflies",["butterflys","butterfliez"],5,"🦋"],["bench","benches",["benchs","bench"],6,"🪑"],["deer","deer",["deers","deerz"],7,"🦌"],
      ["mouse","mice",["mouses","mousey"],8,"🐭"],["person","people",["person"],9,"🧑"],["tooth","teeth",["tooths","toothes"],10,"🦷"],["half","halves",["halfs","halfes"],11,"🌗"],
      ["ox","oxen",["oxs","oxes"],12,"🐂"],["octopus","octopi",["octpuses","octopusess"],13,"🐙"],["sheep","sheep",["sheeps","sheepes"],14,"🐑"],["giant","giants",["giantes","giant"],15,"🧌"],
      ["knife","knives",["knifes","knifez"],16,"🔪"],["woman","women",["womans","woman"],17,"👩"],["cactus","cacti",["cactuss"],18,"🌵"],["child","children",["childs","child"],19,"🧒"],
      ["princess","princesses",["princesss","princess"],20,"👸"],["leaf","leaves",["leafs","leave"],21,"🍃"],["queen","queens",["queen","queenses"],null,"👑"],["witch","witches",["witchs","witch"],23,"🧙"],
      ["fairy","fairies",["fairys","fairy"],24,"🧚"]
    ].map(([word,answer,wrong,img,icon])=>({word,answer,wrong,img:img===null?null:IMG("ww-pl-"+img),icon}))},
    syllables:{url:"https://www.baamboozle.com/game/465723",
      open:["spo","twi","ye","hi","she","go","bro","we","so","fu","li","pre","mu","stro"],
      closed:["ep","shug","fant","jog","met","yet","fin","bist","ag","spect","quent","sic","men","chat","jox"],
      order:["ep","spo","twi","shug","fant","ye","hi","she","go","bro","jog","we","met","yet","fin","so","fu","bist","ag","spect","quent","li","pre","mu","sic","men","stro","chat","jox"]},
    eding:{url:"https://wordwall.net/resource/15261175/english/ed-and-ing-endings",rows:[
      ["swim","ing","swimming",["swiming","swimeing"]],["rake","ed","raked",["rakeed","rakked"]],["use","ing","using",["useing","ussing"]],["hop","ed","hopped",["hopd","hopeed"]],
      ["like","ed","liked",["likeed","likked"]],["sit","ing","sitting",["siting","sitteing"]],["take","ing","taking",["takeing","takking"]],["smile","ed","smiled",["smileed","smilled"]],
      ["run","ing","running",["runing","runeing"]],["make","ing","making",["makeing","makking"]]
    ].map(([base,end,answer,wrong],i)=>({base,end,answer,wrong,img:IMG("ww-ing-"+i)}))}
  };

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Week 5 ─────────────────────────
  const EQ="How can you find your way around?";
  const BL=["st","mp","nd","nt","nk","sk"];
  const PN=["proper","common"];
  const CLOSED="When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually short. This is called a closed syllable.";
  const NOUN="A noun is a word that names a place, person or thing.";
  const PROPER="Nouns that are names - like Doraemon - need a capital letter all the time!";
  const COMMON="That means the rest of these words are common nouns - we don’t need a capital letter for these ones!";
  const RHYME="Rhyming words are words that sound the same at the end.";
  const READ=["Ken met Ben at the red tent.","The sun is up.","Put Beth’s cup at the end.","Thank you for handing that shell to me.","Beth thinks she spots a fish in the pond.","He rushed to the ship to bring his bag."];
  const WORDS="shop · sing · hip · clang · then · long · lump · wish · sang · bang · desk · hot · hush · math · hop · grand · lump · bring";
  const IDN=["Liam wants a new puppy.","My book is in my backpack.","My brother ate my cookie!","I’m from Vietnam.","She is the tallest girl at the school.","Sally is very good at maths."];
  const CPN=["Ben has a skateboard.","Alex lives in Vietnam.","Nelly the elephant eats apples."];
  const WWI=n=>IMG("ww-pl-"+n);
  const LA_Q=[
    la("Build Background · Essential Question","Re-introduce the essential question.",[
      choice("eq","This week we read “Which Way on the Map?”, “Fun with Maps” and “North, East, South, or West?”. We learned about maps, routes and directions. So the Essential Question of Week 5 is ___",
        [EQ,"How do people help out in the community?","Where do animals live together?","How do animals communicate?"],EQ,"🧭")
    ],"Essential Question of Week 5: "+EQ),
    la("Phonics · Short e and short u","Short /e/ sound: leg · head. Short /u/ sound: umbrella · bug · hug · up.",[
      pic(choice("e1","Short /e/ sound: leg, head. Which word also has the short /e/ sound?",["bed","bug","up"],"bed","🦵"),IMG("la-short-e")),
      select("ea","head and bread have the short /e/ sound. It is spelled ___.",["ea","u","a"],"ea","🍞"),
      multi("eWords","Which words have the short /e/ sound? Choose 4.",["tent","pen","bell","desk","sun","up"],["tent","pen","bell","desk"],"🔤"),
      pic(choice("u1","Short /u/ sound: umbrella, bug. Which word also has the short /u/ sound?",["hug","hen","pen"],"hug","☂️"),IMG("la-short-u-1")),
      select("tent","t_nt ⛺ — which vowel is missing?",["e","u"],"e"),
      select("hug","h_g 🤗 — which vowel is missing?",["u","e"],"u"),
      multi("uWords","Which words have the short /u/ sound? Choose 3.",["bug","hug","up","red","ten"],["bug","hug","up"],"🔤")
    ],"Short /e/: leg, head, bread, tent, pen, bell, desk, bed (head and bread spell short e with ea). Short /u/: umbrella, bug, hug, up.",{readingId:"shortEU"}),
    la("Phonics · Words to read","Consonant digraphs and word endings: "+WORDS+".",[
      select("shop","shop begins with ___",["sh","ch","th"],"sh","🛍️"),
      select("then","then begins with ___",["th","sh","wh"],"th","➡️"),
      select("math","math ends with ___",["th","sh","ch"],"th","➗"),
      select("wish","wish ends with ___",["sh","ch","th"],"sh","🌠"),
      select("sing","sing ends with ___",["ng","nk","nd"],"ng","🎤"),
      multi("ng","Which words end with ng? Choose 6.",["sing","clang","long","sang","bang","bring","lump","hush","hop"],["sing","clang","long","sang","bang","bring"],"🔔")
    ],"shop (sh) · then (th) · math (th) · wish (sh) · hush (sh). Words with ng: sing, clang, long, sang, bang, bring.",{readingId:"words"}),
    la("Phonics · Read together","Read the sentences together.",[
      multi("ken","“Ken met Ben at the red tent.” Which words have the short /e/ sound? Choose 5.",["Ken","met","Ben","red","tent","at","the"],["Ken","met","Ben","red","tent"],"⛺"),
      choice("sun","“The sun is up.” Which two words have the short /u/ sound?",["sun, up","The, is","is, up"],"sun, up","☀️"),
      choice("end","“Put Beth’s cup at the end.” Which word begins with the short /e/ sound?",["end","cup","at"],"end","☕"),
      choice("shell","“Thank you for handing that shell to me.” Which word begins with sh?",["shell","that","Thank"],"shell","🐚"),
      choice("thinks","“Beth thinks she spots a fish in the pond.” Which word begins with th?",["thinks","she","spots"],"thinks","🐟"),
      choice("bring","“He rushed to the ship to bring his bag.” Which word ends with ng?",["bring","ship","bag"],"bring","🚢")
    ],READ.join(" "),{readingId:"read"}),
    la("Phoneme Awareness · Blend Words","Some words have a blend at the end of the word. We call these end blends. What is the blend at the end of this word?",[
      choice("endBlend","Some words have a blend at the end of the word. We call these ___.",["end blends","short vowels","nouns"],"end blends","🧩"),
      pic(select("vest","vest — What is the blend at the end of this word?",BL,"st"),IMG("la-bl-vest")),
      pic(select("pest","pest — What is the blend at the end of this word?",BL,"st"),IMG("la-bl-pest")),
      pic(select("lamp","lamp — What is the blend at the end of this word?",BL,"mp"),IMG("la-bl-lamp")),
      pic(select("pond","pond — What is the blend at the end of this word?",BL,"nd"),IMG("la-bl-pond")),
      pic(select("mint","mint — What is the blend at the end of this word?",BL,"nt"),IMG("la-bl-mint")),
      pic(select("pink","pink — What is the blend at the end of this word?",BL,"nk"),IMG("la-bl-pink")),
      pic(select("desk","desk — What is the blend at the end of this word?",BL,"sk"),IMG("la-bl-desk"))
    ],"vest /v/ /e/ /s/ /t/ → st · pest → st · lamp /l/ /a/ /m/ /p/ → mp · pond /p/ /o/ /n/ /d/ → nd · mint → nt · pink → nk · desk /d/ /e/ /s/ /k/ → sk.",{readingId:"blend"}),
    la("Grammar · Noun","What is a noun? Proper nouns and common nouns.",[
      choice("noun","A noun is a word that names a ___, person or thing.",["place","color","action"],"place","📛"),
      choice("proper","Why does Doraemon have a capital letter? Nouns that are ___ – like Doraemon – need a capital letter all the time!",["names","actions","colors"],"names","🔠"),
      select("doraemon","Doraemon is a ___ noun.",PN,"proper"),
      select("sea","phone, elephant, sea are ___ nouns. We don’t need a capital letter for these ones!",PN,"common")
    ],NOUN+" "+PROPER+" "+COMMON,{readingId:"noun"}),
    la("Grammar · Identify the nouns","Find the nouns in each sentence. Find the common and proper nouns.",[
      multi("liam","“Liam wants a new puppy.” Which words are nouns? Choose 2.",["Liam","puppy","wants","new"],["Liam","puppy"],"🐶"),
      multi("book","“My book is in my backpack.” Which words are nouns? Choose 2.",["book","backpack","is","in"],["book","backpack"],"🎒"),
      multi("brother","“My brother ate my cookie!” Which words are nouns? Choose 2.",["brother","cookie","ate","my"],["brother","cookie"],"🍪"),
      choice("vietnam","“I’m from Vietnam.” Which word is a noun?",["Vietnam","from","I’m"],"Vietnam","🇻🇳"),
      multi("girl","“She is the tallest girl at the school.” Which words are nouns? Choose 2.",["girl","school","tallest","is"],["girl","school"],"🏫"),
      multi("sally","“Sally is very good at maths.” Which words are nouns? Choose 2.",["Sally","maths","very","good"],["Sally","maths"],"➗"),
      select("ben","“Ben has a skateboard.” Ben is a ___ noun.",PN,"proper","🛹"),
      select("skateboard","“Ben has a skateboard.” skateboard is a ___ noun.",PN,"common","🛹"),
      multi("alex","“Alex lives in Vietnam.” Which words are proper nouns? Choose 2.",["Alex","Vietnam","lives","in"],["Alex","Vietnam"],"🗺️"),
      multi("nelly","“Nelly the elephant eats apples.” Which words are common nouns? Choose 2.",["elephant","apples","Nelly","eats"],["elephant","apples"],"🐘")
    ],"Liam, puppy · book, backpack · brother, cookie · Vietnam · girl, school · Sally, maths. Proper nouns (names, capital letter): Ben, Alex, Vietnam, Nelly. Common nouns: skateboard, elephant, apples.",{readingId:"identify"}),
    la("Grammar · Regular and irregular plural nouns","Game: Wordwall “Regular and irregular plural nouns”. What is the plural form?",[
      pic(choice("foot","What is the plural form of foot?",["feet","foots","foot"],"feet","🦶"),WWI(0)),
      pic(choice("box","What is the plural form of box?",["boxes","boxs","boxz"],"boxes","📦"),WWI(3)),
      pic(choice("shelf","What is the plural form of shelf?",["shelves","shelfs","shelf"],"shelves","📚"),WWI(4)),
      pic(choice("butterfly","What is the plural form of butterfly?",["butterflies","butterflys","butterfliez"],"butterflies","🦋"),WWI(5)),
      pic(choice("sheep","What is the plural form of sheep?",["sheep","sheeps","sheepes"],"sheep","🐑"),WWI(14)),
      pic(choice("child","What is the plural form of child?",["children","childs","child"],"children","🧒"),WWI(19))
    ],"foot → feet · box → boxes · shelf → shelves · butterfly → butterflies · sheep → sheep · child → children.",{readingId:"plural"}),
    la("Closed Syllable","rab/bit · bas/ket · cab/in. Look at the picture. How do we split the word?",[
      choice("short",CLOSED.replace("usually short","usually ___"),["short","long","silent"],"short","📏"),
      choice("basket","basket = ___",["bas/ket","ba/sket","bask/et"],"bas/ket","🧺"),
      choice("cabin","cabin = ___",["cab/in","ca/bin","cabi/n"],"cab/in","🛖"),
      pic(choice("rabbit","rabbit = ___",["rab/bit","ra/bbit","rabbi/t"],"rab/bit"),IMG("la-cs-rabbit")),
      pic(choice("mittens","mittens = ___",["mit/tens","mi/ttens","mitte/ns"],"mit/tens"),IMG("la-cs-mittens")),
      pic(choice("picnic","picnic = ___",["pic/nic","pi/cnic","picn/ic"],"pic/nic"),IMG("la-cs-picnic")),
      pic(choice("rocket","rocket = ___",["roc/ket","ro/cket","rocke/t"],"roc/ket"),IMG("la-cs-rocket")),
      pic(choice("cactus","cactus = ___",["cac/tus","ca/ctus","cactu/s"],"cac/tus"),IMG("la-cs-cactus"))
    ],CLOSED+" rab/bit · bas/ket · cab/in · mit/tens · pic/nic · roc/ket · cac/tus.",{readingId:"closed"}),
    la("Words rhyme · Rhyming words","Rhyming words are words that sound the same at the end. Examples: cat – hat · sun – bun · truck – duck · tree – three.",[
      choice("rhymeDef","Rhyming words are words that sound the same at the ___.",["end","start","middle"],"end","🎵"),
      choice("cat","Which word rhymes with cat?",["hat","cup","sun"],"hat","🐱"),
      choice("sun","sun rhymes with ___",["bun","bed","tree"],"bun","☀️"),
      choice("truck","truck rhymes with ___",["duck","dog","cake"],"duck","🚚"),
      choice("tree","tree rhymes with ___",["three","truck","sun"],"three","🌳"),
      free("blue","You try! Find the rhyming word! blue → ___","💙")
    ],RHYME+" cat – hat · sun – bun · truck – duck · tree – three.",{readingId:"rhyme"}),
    la("Inflection ending -ing","What is it doing? Add -ing.",[
      choice("kick","What is the boy doing? “He is kick the ball.” ✗ → He is ___ the ball.",["kicking","kick","kicks"],"kicking","⚽"),
      choice("throw","What is the dinosaur doing? He is ___ the ball.",["throwing","throw","throwwing"],"throwing","🦖"),
      choice("eat","What is Luffy doing? He is ___ the feast.",["eating","eat","eatting"],"eating","🍖"),
      choice("run","What is the penguin doing? The penguin is ___ in the snow.",["running","runing","run"],"running","🐧"),
      choice("sit","What is the cat doing? The cat is ___ on the chair.",["sitting","siting","sit"],"sitting","🐈")
    ],"He is kicking the ball. He is throwing the ball. He is eating the feast. The penguin is running in the snow. The cat is sitting on the chair. (run → running, sit → sitting: double the last letter.)",{readingId:"ing"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-07-language",
    uploadDate:"2026-12-07",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"07/12/2026 · Unit 2 Week 5 · Short e, short u · End blends · Nouns · Plurals · Closed syllables · Rhyming · -ing",scoreByField:true,
      groups:groupsOf([["Build Background","Essential Question",1],["Phonics","Short e · short u · words to read · read together",3],["Phoneme Awareness","Blend words",1],["Grammar","Nouns · plural nouns",3],["Closed Syllable","rab/bit · bas/ket · cab/in",1],["Rhyming words","cat – hat",1],["Inflection ending -ing","What is it doing?",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-0712","Remember — Language Arts",[
          "📅 Class Diary: 07/12/2026",
          "(07/12) Re-introduce the Essential Question: "+EQ,
          "(07/12) Short e: leg · head · tent · pen · bell · desk · bread · bed. Short u: umbrella · bug · hug · up",
          "(07/12) Consonants Digraphs: ch, -tch, wh, ph. Read: "+WORDS,
          "(07/12) Read together: "+READ.join(" "),
          "(07/12) End blends: Some words have a blend at the end of the word. vest · pest (st) · lamp (mp) · pond (nd) · mint (nt) · pink (nk) · desk (sk)",
          "(07/12) Noun: "+NOUN,
          "(07/12) Proper nouns: "+PROPER,
          "(07/12) Common nouns: "+COMMON,
          "(07/12) Closed syllable: "+CLOSED+" rab/bit · bas/ket · cab/in",
          "(07/12) Rhyming words: "+RHYME+" cat – hat · sun – bun · truck – duck · tree – three",
          "(07/12) Inflection ending -ing: He is kicking the ball. The penguin is running in the snow. The cat is sitting on the chair.",
          "(07/12) Homework: Review carefully the class diary today."
        ],"Unit 2 Week 5"),
        {id:"shortEU",title:"Short e and short u",byline:"Phonics · Class Diary 07/12",mode:"reference",images:[IMG("la-short-e"),IMG("la-short-e-words"),IMG("la-short-u-1"),IMG("la-short-u-2")],text:"Short /e/ sound: leg · head\nleg · tent · pen · bell · desk · web · met · red · pet · men · test · hen · eggs · ten · bread · peck · bed · nest\nShort /u/ sound: umbrella · bug · hug · up"},
        {id:"words",title:"Words to read",byline:"Consonants Digraphs: ch, -tch, wh, ph · Class Diary 07/12",mode:"reference",images:[IMG("la-words")],text:WORDS},
        {id:"read",title:"Read together",byline:"Phonics · Class Diary 07/12",mode:"reference",images:[IMG("la-read-1"),IMG("la-read-2")],text:READ.join("\n")},
        {id:"blend",title:"Blend Words",byline:"Phoneme Awareness · Class Diary 07/12",mode:"reference",images:[IMG("la-blend-1"),IMG("la-blend-2")],text:"Some words have a blend at the end of the word. We call these end blends.\nWhat is the blend at the end of this word?\nExample: vest · pest · lamp · pond · mint · pink · desk"},
        {id:"noun",title:"Noun",byline:"Grammar · Class Diary 07/12",mode:"reference",images:[IMG("la-noun-what"),IMG("la-noun-proper"),IMG("la-noun-common")],text:"What is a noun? "+NOUN+" Let’s say these nouns together: phone · elephant · sea · Doraemon\nProper Nouns: Why does Doraemon have a capital letter? "+PROPER+"\nCommon Nouns: "+COMMON},
        {id:"identify",title:"Identify the nouns",byline:"Grammar · Class Diary 07/12",mode:"reference",text:"Identify the nouns:\n"+IDN.join("\n")+"\n\nFind the common and proper nouns:\n"+CPN.join("\n")},
        {id:"plural",title:"Regular and irregular plural nouns",byline:"Game · Wordwall",mode:"reference",text:"What is the plural form of foot? · box? · shelf? · butterfly? · sheep? · child?\nPlay the whole game in the Bonus: “Do the quiz here”."},
        {id:"closed",title:"Closed Syllable",byline:"Class Diary 07/12",mode:"reference",images:[IMG("la-closed")],text:CLOSED+"\nrab/bit · bas/ket · cab/in\nrabbit · mittens · picnic · rocket · cactus"},
        {id:"rhyme",title:"Rhyming Words",byline:"Words rhyme · Class Diary 07/12",mode:"reference",images:[IMG("la-rhyme")],text:RHYME+"\nExamples: cat – hat · sun – bun · truck – duck · tree – three\nYou try! Find the rhyming word! cat → ? · blue → ?"},
        {id:"ing",title:"Inflection ending -ing",byline:"Class Diary 07/12",mode:"reference",text:"What is the boy doing? He is kick the ball. ✗ → He is ___ the ball.\nWhat is the dinosaur doing? He is ___ the ball.\nWhat is Luffy doing? He is ___ the feast.\nWhat is the penguin doing? The penguin is ___ in the snow.\nWhat is the cat doing? The cat is ___ on the chair."},
        bonus("bonus-la-0712",[
          {label:"Game: Short vowel u (Baamboozle)",url:"https://www.baamboozle.com/index.php/game/709861"},
          {label:"Video: What is a Noun?",url:"https://youtu.be/9cu7C07pNbA"},
          {label:"Game: Regular and irregular plural nouns (Wordwall)",url:"https://wordwall.net/resource/4945505/regular-and-irregular-plural-nouns"},
          {label:"Game: Open and Closed Syllables (Baamboozle)",url:"https://www.baamboozle.com/game/465723"},
          {label:"Video: What Are You Doing? (-ing)",url:"https://youtu.be/Dl8g2pZ82ME"},
          {label:"Game: -ed and -ing endings (Wordwall)",url:"http://wordwall.net/resource/15261175/english/ed-and-ing-endings"}
        ])
      ]}
  });

  // ───────────────────────── MATH · Lesson 49 ─────────────────────────
  const chart=(from,ask)=>({kind:"row",items:Array.from({length:10},(_,i)=>from+i===ask?"?":`text:${from+i}`)});
  const tens=(n,left=0,color="red")=>({kind:"counters",cols:10,rows:[...Array.from({length:n},()=>[color,10]),...(left?[[color,left]]:[])]});
  const TO={kind:"table",head:["Number","Tens","Ones"],rows:[["76","7","6"],["37","3","7"],["73","7","3"]]};
  const WB48="Source: Workbook lesson 48, page 49 · Before, After, and Between (homework check, Class Diary 07/12/2026)";
  const L49="Source: Lesson 49 slides · 76, 37, 73 (Class Diary 07/12/2026) · new question types";
  const ORD=["37, 73, 76","73, 37, 76","76, 73, 37"];
  const MATH_Q=[
    math("Homework check · Workbook lesson 48 · Before, After, and Between",`${WB48}. Write the number that is one before, one after, or between.`,[
      vis(fill("b27","Write the number that is one before. ___, 27","26"),chart(21,26)),
      fill("b51","Write the number that is one before. ___, 51","50","⬅️"),
      fill("b62","Write the number that is one before. ___, 62","61","⬅️"),
      fill("b34","Write the number that is one before. ___, 34","33","⬅️"),
      vis(fill("a41","Write the number that is one after. 41, ___","42"),chart(41,42)),
      fill("a59","Write the number that is one after. 59, ___","60","➡️"),
      fill("a85","Write the number that is one after. 85, ___","86","➡️"),
      vis(fill("w21","Write the number that is between. 21, ___, 23","22"),chart(21,22)),
      fill("w87","Write the number that is between. 87, ___, 89","88","↔️"),
      fill("w74","Write the number that is between. 74, ___, 76","75","↔️"),
      choice("fido","Number Sense: The number on Fido’s dog tag is 1 after 49. What is the number on Fido’s dog tag?",["40","48","49","50"],"50","🐶")
    ],"One before 27 is 26 · 51 → 50 · 62 → 61 · 34 → 33. One after 41 is 42 · 59 → 60 · 85 → 86. Between 21 and 23 is 22 · 87 and 89 → 88 · 74 and 76 → 75. 1 after 49 is 50.",{readingId:"wb48"}),
    math("Lesson 49 · Order numbers from least to greatest",`${L49}. You can order these numbers from least to greatest: 76, 37, 73.`,[
      vis(fill("c37","Count the tens and ones. What is the number?","37"),tens(3,7)),
      vis(fill("t76","Look at the tens digit. 76 has ___ tens.","7"),TO),
      vis(choice("least","The number with the fewest tens is the least. Which number is the least?",["37","73","76"],"37"),TO),
      choice("same","When the tens are the same, look at the ones. 76 and 73 both have 7 tens. Which number is greater?",["76","73"],"76","🎈"),
      fixed("order","Put the numbers in order from least to greatest: 76, 37, 73",ORD,"37, 73, 76","📶"),
      fill("gt","Check your work. 73 is greater than ___.","37","✔️"),
      fill("lt","Check your work. 73 is less than ___.","76","✔️"),
      fixed("great","Now order them from greatest to least: 76, 37, 73",ORD,"76, 73, 37","🔽"),
      vis(choice("pickLeast","Which number is the least?",["45","46","47"],"45"),{kind:"row",items:["text:47","text:45","text:46"]}),
      fixed("order2","Put 47, 45, 46 in order from least to greatest.",["45, 46, 47","47, 46, 45","46, 45, 47"],"45, 46, 47","📶")
    ],"Look at the tens digit: 37 has the fewest tens, so 37 is the least. When the tens are the same (76 and 73), look at the ones: the number with the most ones is greater, so 76 is the greatest. From least to greatest: 37, 73, 76. Check your work: 73 is greater than 37 and less than 76. 45, 46, 47.",{readingId:"l49"})
  ];
  registerQuiz({
    id:"math-lesson-49-order-numbers",
    uploadDate:"2026-12-07",
    subjectKey:"math",
    title:"Math – Lesson 49: Order Numbers",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"07/12/2026 · Lesson 49 · Order numbers from least to greatest · Homework check lesson 48",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook lesson 48 · page 49",1],["Order numbers","Lesson 49 · least to greatest",1]]),
      questions:MATH_Q,
      readings:[
        notes("notes-math-0712","Remember — Math",[
          "📅 Class Diary: 07/12/2026",
          "(07/12 · L48) Homework check (Workbook, page 49): Before, After, and Between. One before 27 is 26. One after 41 is 42. Between 21 and 23 is 22. 1 after 49 is 50.",
          "(07/12 · L49) You can order these numbers from least to greatest: 76, 37, 73. Look at the tens digit. The number with the fewest tens is the least.",
          "(07/12 · L49) When the tens are the same, look at the ones. The number with the most ones is greater.",
          "(07/12 · L49) Put the numbers in order from least to greatest: 37, 73, 76. Check your work. 73 is greater than 37 and less than 76.",
          "(07/12) Homework: Workbook, lesson 49, page 50."
        ],"Lessons 48–49"),
        {id:"wb48",title:"Before, After, and Between",byline:"Workbook lesson 48 · page 49 · Homework check",mode:"reference",images:[IMG("math-wb-l48")],text:"Write the number that is one before. ___, 27 · ___, 51 · ___, 62 · ___, 76 · ___, 45 · ___, 34\nWrite the number that is one after. 41, ___ · 30, ___ · 59, ___ · 85, ___ · 28, ___ · 63, ___\nWrite the number that is between. 21, ___, 23 · 59, ___, 61 · 87, ___, 89 · 45, ___, 47 · 74, ___, 76 · 93, ___, 95\nNumber Sense 7. The number on Fido’s dog tag is 1 after 49. What is the number on Fido’s dog tag? 40 · 48 · 49 · 50"},
        {id:"l49",title:"Lesson 49 · Order numbers",byline:"Lesson slides · Class Diary 07/12",mode:"reference",images:[IMG("math-l49-1"),IMG("math-l49-2")],text:"You can order these numbers from least to greatest. 76 · 37 · 73\nLook at the tens digit. The number with the fewest tens is the least.\nWhen the tens are the same, look at the ones. The number with the most ones is greater.\nPut the numbers in order from least to greatest. Check your work. 73 is greater than 37 and less than 76."}
      ]}
  });
})();
