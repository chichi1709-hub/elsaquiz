// Quiz 08/12/2026 — Class Diary 08/12/2026 (Science U2M2 Lesson 2 · Language Arts Unit 2 Review, thi Unit 2 ngày 09/12).
// Science: Science Probe p.93 (Materials and Vibrations) · Discover the phenomenon (Paint) · Inquiry Activity: Feel Sound (p.96–97) ·
//   homework game Wordwall 121855980 “Sound vibrations” (7 cặp, ảnh của game) → bonus 121.
// Language Arts (Unit 2 Review): 2.1 Consonant digraph (Wordwall 20384141, 15 tranh → bonus 119; bỏ tranh checkers vì game ghi đáp án sh) ·
//   2.2 Contraction (slide + video 0_NVE-yttBE → bonus 25 + Baamboozle 1116709 → bonus 30) · 2.3 Commas in series (Baamboozle 114894 → bonus 10) ·
//   2.4 Notebook (fix each sentence) · 2.5 Reading Comprehension (Curly) · 2.6 Singular and Plural Nouns (slide + phiếu + Baamboozle 549403 → bonus 120) ·
//   2.7 Beginning, middle, and final sound.
//   Homework “Optional worksheet” (The Night Sky · The Best Strawberries): user 08/12 dặn GIỮ NGUYÊN phiếu, làm thành mục riêng giống mục Bonus
//   (reading mode "worksheet" + bài làm ẩn worksheet-la-0812, câu hỏi chép nguyên văn phiếu).
// Ảnh: web/assets/2026-12-08/ (web/_reference/tao_anh_2026-12-08.py). Ảnh diary gốc sạch (chữ đỏ đáp án là ảnh riêng → không lấy).
(()=>{
  const IMG=name=>`assets/2026-12-08/${name}.webp`;
  const L="assets/mascot/academy/language.webp",S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),sci=card(S);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="08/12")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ── Dữ liệu game của diary 08/12 (nguyên văn; dùng ở bonus-links.js 119–121 và bộ tổng hợp LA Unit 2 / Science) ──
  window.LA_GAMES_0812={
    // Wordwall 20384141 “Consonant digraph game”: câu hỏi chỉ là tranh; [từ, từ khuyết, đáp án, lựa chọn của game, số ảnh]
    digraph:{url:"https://wordwall.net/resource/20384141/consonant-digraph-game",rows:[
      ["chest","__est","ch",["ch","sh","th"],0],["chicken","__icken","ch",["th","sh","ch"],1],["shower","__ower","sh",["th","sh","ch"],2],
      ["thirty","__irty","th",["th","sh","ch"],3],["sheep","__eep","sh",["th","sh","ch"],4],["ship","__ip","sh",["ch","th","sh"],5],
      ["shark","__ark","sh",["sh","th","ch"],6],["shoes","__oes","sh",["sh","ch","th"],7],["thumb","__umb","th",["sh","ch","th"],8],
      ["cheese","__eese","ch",["sh","ch","th","ck"],9],["tooth","too__","th",["th","sh","ch","ph"],11],["phone","__one","ph",["sh","ck","ph","th"],12],
      ["whale","__ale","wh",["ck","wh","sh","th"],14]
    ].map(([word,blank,answer,choices,n])=>({word,blank,answer,choices,img:IMG("dg-"+n)})),
      voiced:{word:"father",img:IMG("dg-13"),answer:"th voiced (the, that, this)",choices:["th voiced (the, that, this)","th unvoiced (thumb)"]}},
    // Video 0_NVE-yttBE “Contractions – Phonics Mix” (English4abc, không phụ đề → đọc storyboard)
    video:{url:"https://youtu.be/0_NVE-yttBE",pairs:[["you are","you’re","You’re clever!"],["he is","he’s","He’s short."],["she is","she’s","She’s tall."],["it is","it’s","It’s hot!"],
      ["we are","we’re","We’re friends!"],["they are","they’re","They’re monkeys."],["that is","that’s","That’s my teacher!"],["who is","who’s","Who’s hungry?"]]},
    // Baamboozle 1116709 “Basic Grammar Contractions” (24 thẻ; bỏ thẻ “God be with ye → Goodbye” vì không phải contraction của bài)
    contractions:{url:"https://www.baamboozle.com/game/1116709",rows:[["I am Doraemon.","I’m"],["It is a dog.","It’s"],["What is your name?","What’s"],["No, I do not.","don’t"],["No, I can not.","can’t"],
      ["There is 1 fish.","There’s"],["They are fish.","They’re"],["I am from America.","I’m"],["How is the weather?","How’s"],["I am happy.","I’m"],["It is 3 o’clock.","It’s"],
      ["It is blue.","It’s"],["They are dogs.","They’re"],["I am Urashimatarou.","I’m"],["It is a cat.","It’s"],["I am sad.","I’m"],["It is snowy.","It’s"],["It is sunny.","It’s"],
      ["They are cats.","They’re"],["What is the time?","What’s"],["It is a triangle.","It’s"]],
      words:["I’m","It’s","What’s","There’s","How’s","They’re","don’t","can’t"],
      not:[["No, it is not.","No, it ___.","isn’t",["isn’t","aren’t","don’t"]],["No, they are not.","No, they ___.","aren’t",["aren’t","isn’t","can’t"]]]},
    // Baamboozle 114894 “Commas in a Series” (24 thẻ: đúng/sai)
    commas:{url:"https://www.baamboozle.com/game/114894",rows:[["a dog, cat, and monkey",1],["blueberries bananas, strawberries, and oranges.",0],["Would you like to go to the park, mall, or pool?",1],["trees, flowers weeds, and bushes.",0],
      ["I bought soap, napkins, crayons, erasers, and rulers at the store today.",1],["trucks, vans, cars, and motorcycles.",1],["I will wear shorts, socks pants, and a shirt.",0],["I need to buy flour, salt, sugar rice, and oil.",0],
      ["A rainbow has the colors red, orange, yellow, green, blue, and purple.",1],["feet, eyes nose, mouth and arms.",0],["Kaleb, Zayden Kaleo Zaiden, and Brennen.",0],["Did you see Frozen, Aladdin, or Cinderella?",1],
      ["Should I start at the bank, store, or post office?",1],["Mrs. Yoshida, Mrs. Mizutani, and Ms. Carin.",1],["Do you want to play Legos, Connect 4, or Battleship?",1],["movies, tv shows music, and plays.",0],
      ["I want to see the planets, stars, and the moon.",1],["Don’t forget your phone, wallet, mask, and keys!",1],["Do you enjoy Language Arts, Math Science PE or Art the most?",0],["fish, sharks turtles jellyfish, or eels?",0],
      ["questions, sentences, commands, and exclamations.",1],["I just planted tomatoes, cabbages, corn, and eggplant in my garden.",1],["Being healthy means I will get enough sleep eat good foods, exercise and drink lots of water.",0],["Would you like a sticker, stamp or star?",0]]},
    // Baamboozle 549403 “Singular and Plural Nouns” (23 thẻ, flower và banana lặp 2 lần → 21); [từ, đáp án, lựa chọn sai của game]
    plurals:{url:"https://www.baamboozle.com/game/549403",rows:[["dog","dogs","doges"],["flower","flowers","flowerse"],["umbrella","umbrellas","umbrellass"],["lion","lions","lionns"],["book","books","booksa"],
      ["zebra","zebras","zebraass"],["elephant","elephants","elephantts"],["banana","bananas","banananas"],["friend","friends","friendses"],["doll","dolls","dols"],["park","parks","parkss"],
      ["school","schools","schoollss"],["forest","forests","forestst"],["doctor","doctors","doctosr"],["boy","boys","boysos"],["pencil","pencils","pencilss"],["rabbit","rabbits","rabbitz"],
      ["lizard","lizards","lizardds"],["bear","bears","beaars"],["kitten","kittens","kitten"],["frog","frogs","foggs"]].map(([word,answer,wrong])=>({word,answer,wrong,img:IMG("bz-pl-"+word)}))},
    // Phiếu Write the plural form (diary 2.6, phần thấy được trong ảnh)
    worksheet:[["door","doors"],["crab","crabs"],["paper","papers"],["street","streets"],["waitress","waitresses"],["towel","towels"]],
    // Notebook: Fix each sentence (diary 2.4)
    fix:[["can you hop like a frog","Can you hop like a frog?","Add a capital letter and a question mark ?"],["Its not my ball.","It’s not my ball.","Fix the contraction ’"],
      ["The dogs bone is big.","The dog’s bone is big.","Add a possessive apostrophe ’"],["I like apples bananas and grapes.","I like apples, bananas, and grapes.","Add commas , to the list"]],
    story:["Curly is my best doll.","She comes with me all the time.","Mum took me to the carpet shop.","I left Curly in the shop.","I cried when I could not find Curly.","We went back and the man gave her to me."],
    sounds:[["cat","beginning","/c/",["/c/","/a/","/t/"],"🐱"],["zebra","beginning","/z/",["/z/","/b/","/r/"],"🦓"],["pig","middle","/i/",["/p/","/i/","/g/"],"🐷"],
      ["hat","middle","/a/",["/h/","/a/","/t/"],"👒"],["car","final","/r/",["/c/","/a/","/r/"],"🚗"],["pen","final","/n/",["/p/","/e/","/n/"],"🖊️"]],
    worksheetLA:{id:"ws-la-0812",title:"Optional worksheet",byline:"Homework · Class Diary 08/12 · The Night Sky · The Best Strawberries",mode:"worksheet",
      images:[IMG("ws-nightsky"),IMG("ws-nightsky-q"),IMG("ws-strawberry"),IMG("ws-strawberry-q")],quiz:"worksheet-la-0812",quizLabel:"The Night Sky · The Best Strawberries",text:""}
  };
  window.SCI_GAMES_0812={
    // Wordwall 121855980 “Sound vibrations” (Balloon pop, 7 cặp)
    vibrations:{url:"https://wordwall.net/resource/121855980/sound-vibrations",rows:[["piano",1],["apple",0],["guitar",1],["chair",0],["dog barking",1],["ball",0],["firetruck",1]]
      .map(([thing,yes],i)=>({thing,answer:yes?"make a sound when vibrating":"not vibrating",img:IMG("sv-"+i)})),choices:["make a sound when vibrating","not vibrating"]}
  };
  const G=window.LA_GAMES_0812,SG=window.SCI_GAMES_0812;

  // ── Optional worksheet (Homework LA 08/12): bài làm ẩn, câu hỏi NGUYÊN VĂN phiếu ──
  registerQuiz({id:"worksheet-la-0812",hidden:true,uploadDate:"2026-12-08",subjectKey:"language",title:"Optional worksheet – The Night Sky · The Best Strawberries",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"Optional worksheet · Homework · Class Diary 08/12/2026",scoreByField:true,
      groups:[{title:"1. Optional worksheet",subtitle:"The Night Sky · The Best Strawberries",start:0,end:1}],
      questions:[
        la("The Night Sky","Read “The Night Sky” in the worksheet. Then answer.",[
          fixed("n1","1. What kind of night is good for sky-watching?",["cloudy","clear and dark","bright and clear"],"clear and dark"),
          fixed("n2","2. Piper and Sam know ___ are very old.",["the stars and moon","the clouds","the trees"],"the stars and moon"),
          free("n3","3. Have you ever looked at the night sky? What did you see?")
        ],"It is best to sky-watch on clear, dark nights. Piper and Sam know that the stars and moon are very old.",{img:IMG("ws-nightsky")}),
        la("The Best Strawberries","Read “The Best Strawberries” in the worksheet. Then answer.",[
          fixed("b1","1. What season does Tom like best?",["summer","spring","winter"],"summer"),
          fixed("b2","2. Who does Tom like to go with to pick strawberries?",["his friends","his family","his dog"],"his family"),
          fixed("b3","3. What does Tom do with the strawberries he picks?",["eats them after dinner","eats them for breakfast","gives them away"],"eats them after dinner")
        ],"Tom loves summer. He likes to go strawberry picking with his family. Tom and his family enjoy strawberries after dinner that night.",{img:IMG("ws-strawberry")})
      ],readings:[]}});

  // ───────────────────────── LANGUAGE ARTS · Unit 2 Review ─────────────────────────
  const CONTRACTION="A contraction is 2 words joined together. To do this - we have to take away some letters and replace them with an apostrophe → ’";
  const COMMAS="When a writer makes a list of 3 or more nouns, they have to use a comma ( , ) to separate them.";
  const OK=["It’s correct!","It’s NOT correct!"];
  const SND=[["bug","middle","/u/",["/b/","/u/","/g/"],"🐛"],["desk","final","/k/",["/d/","/e/","/k/"],"🗄️"],["ship","beginning","/sh/",["/sh/","/i/","/p/"],"🚢"],["bed","middle","/e/",["/b/","/e/","/d/"],"🛏️"],
    ["phone","beginning","/f/",["/f/","/p/","/h/"],"📱"],["fish","final","/sh/",["/f/","/i/","/sh/"],"🐟"]];
  const pickC=["I am happy.","It is a dog.","What is your name?","No, I do not.","No, I can not.","There is 1 fish.","They are dogs.","How is the weather?"];
  const pickM=[0,1,2,3,8,6,12,23];
  const pickP=["dog","umbrella","lion","book","kitten","frog"];
  const LA_Q=[
    ...[G.digraph.rows.slice(0,7),G.digraph.rows.slice(7)].map((rows,k)=>la("Consonant digraph","Game (Wordwall): Look at the picture. Which digraph is missing?",
      [...rows.map(r=>pic(select("dg"+r.word,`${r.blank} — which digraph is missing?`,r.choices,r.answer,"🔤"),r.img)),
       ...(k?[pic(fixed("voiced","Look at the picture: father. Which th sound do you hear in father?",G.digraph.voiced.choices,G.digraph.voiced.answer,"🗣️"),G.digraph.voiced.img)]:[])],
      rows.map(r=>`${r.word} (${r.answer})`).join(" · ")+(k?" · father (th voiced, like the, that, this)":""),{readingId:k?undefined:"dg"})),
    la("Contraction","Look at the slide. Answer the questions.",[
      choice("what","A contraction is ___ joined together.",["2 words","2 letters","2 sentences"],"2 words","🔗"),
      choice("mark","To make a contraction, we take away some letters and replace them with ___.",["an apostrophe","a comma","a period"],"an apostrophe","✏️"),
      select("heis","He + is = ___",["He’s","She’s","It’s"],"He’s","➕"),
      choice("school","He is going to school. → ___ going to school.",["He’s","She’s","We’re"],"He’s","🏫")
    ],CONTRACTION+" He + is = He’s. He is going to school. → He’s going to school.",{readingId:"contraction"}),
    la("Contraction · Video","Video: Contractions – two words become one. Choose the contraction.",[
      ...G.video.pairs.map(([two,one])=>select("v"+one,`${two} → ___`,G.video.pairs.map(p=>p[1]),one,"🎵")),
      choice("clever","You are clever! → ___ clever!",["You’re","They’re","We’re"],"You’re","🧪"),
      choice("hot","It is hot! → ___ hot!",["It’s","He’s","That’s"],"It’s","☀️"),
      choice("monkeys","They are monkeys. → ___ monkeys.",["They’re","We’re","You’re"],"They’re","🐒"),
      choice("hungry","Who is hungry? → ___ hungry?",["Who’s","What’s","That’s"],"Who’s","🌭")
    ],G.video.pairs.map(([a,b])=>`${a} → ${b}`).join(" · ")+". You’re clever! It’s hot! They’re monkeys. Who’s hungry?"),
    la("Contraction · Game","Game (Baamboozle): Say it with a contraction.",[
      ...pickC.map((q,i)=>select("c"+i,q,G.contractions.words,G.contractions.rows.find(r=>r[0]===q)[1],"💬")),
      choice("isnt","No, it is not. → No, it ___.",["isn’t","aren’t","don’t"],"isn’t","❌")
    ],pickC.map(q=>`${q} → ${G.contractions.rows.find(r=>r[0]===q)[1]}`).join(" · ")+" · No, it is not. → No, it isn’t."),
    la("Commas in series","Look at the slide. Answer the questions.",[
      choice("rule","A writer uses commas when the list has ___ or more nouns.",["3","1","2"],"3","📝"),
      choice("list","I play with dolls, blocks, and kites. What are the nouns in the list?",["dolls, blocks, kites","I, play, with","play, and, with"],"dolls, blocks, kites","🧸"),
      choice("count","How many commas are in “I play with dolls, blocks, and kites.”?",["2","1","3"],"2","🔢")
    ],COMMAS+" I play with dolls, blocks, and kites.",{readingId:"commas"}),
    la("Commas in series · Game","Game (Baamboozle): Is the comma use correct?",
      pickM.map(i=>{const [s,c]=G.commas.rows[i];return fixed("m"+i,s,OK,c?OK[0]:OK[1],c?"✅":"🔍")}),
      pickM.map(i=>{const [s,c]=G.commas.rows[i];return `${c?"✓":"✗"} ${s}`}).join(" · ")+" — every noun in the list needs a comma after it (before “and”/“or” too)."),
    la("Notebook · Fix each sentence","Fix each sentence. Write it correctly in your notebook.",[
      multi("hop1","1. “can you hop like a frog” — what do we add? Choose 2.",["a capital letter","a question mark","a comma","an apostrophe"],["a capital letter","a question mark"],"🐸"),
      choice("hop2","1. Which word needs a capital letter?",["can","you","frog"],"can","🔠"),
      choice("its1","2. “Its not my ball.” — Its should be the contraction of ___.",["it is","it has","is it"],"it is","⚽"),
      choice("its2","2. In It’s, the apostrophe takes the place of the letter ___.",["i","t","s"],"i","✏️"),
      choice("dog1","3. “The dogs bone is big.” — Whose bone is it?",["the dog’s","the cat’s","the boy’s"],"the dog’s","🦴"),
      choice("dog2","3. To show the bone belongs to the dog, we add ___.",["an apostrophe and s","a comma","es"],"an apostrophe and s","🐶"),
      choice("list","4. “I like apples bananas and grapes.” — Where do the commas go?",["after apples and after bananas","after I and after like","after grapes"],"after apples and after bananas","🍇")
    ],G.fix.map(([a,b])=>`${a} → ${b}`).join(" · "),{readingId:"notebook"}),
    la("Reading Comprehension","Read the story. Answer the questions.",[
      fixed("r1","1. What was the doll called?",["Carly","Crissy","Cathy","Curly"],"Curly","🎎"),
      fixed("r2","2. Which shop did they go to?",["paper shop","carpet shop","toy shop"],"carpet shop","🏬"),
      fixed("r3","3. Where was Curly left?",["in the car","in the street","in the shop"],"in the shop","📍"),
      fixed("r4","4. What did the girl do when she lost the doll?",["shouted","cried","went to sleep"],"cried","😢"),
      choice("who","Who gave Curly back to the girl?",["the man","Mum","her friend"],"the man","🤝"),
      fixed("first","What happens FIRST?",["Mum took me to the carpet shop.","I cried when I could not find Curly.","The man gave her to me."],"Mum took me to the carpet shop.","1️⃣"),
      fixed("last","What happens LAST?",["We went back and the man gave her to me.","I left Curly in the shop.","Mum took me to the carpet shop."],"We went back and the man gave her to me.","🔚")
    ],G.story.join(" "),{readingId:"story"}),
    la("Singular and Plural Nouns","Look at the slide. Answer the questions.",[
      choice("sing","Singular means when you have ___ noun.",["1","2","3"],"1","☝️"),
      choice("plur","Plural means when you have ___ or more nouns.",["2","1","0"],"2","✌️"),
      choice("make","What do we have to do to a noun if we want to make it plural?",["add s or es","add ing","add ed"],"add s or es","➕"),
      choice("box","A box → many ___",["boxes","boxs","box"],"boxes","📦"),
      choice("dog","A dog → 50 ___",["dogs","doges","dog"],"dogs","🐕"),
      choice("noun","A noun names a person, place, thing, animal or ___.",["idea","color","number"],"idea","💡"),
      choice("es","If the singular noun ends in -s, -ss, -sh, -ch, -x, or -z, add ___ to make it plural.",["-es","-s","-ing"],"-es","🚌")
    ],"Singular means when you have 1 noun. Plural means when you have 2 or more nouns. Add s or es: a box → many boxes · a dog → 50 dogs · cat → cats · bus → buses.",{readingId:"plural"}),
    la("Singular and Plural Nouns · Worksheet","Write the plural form of each noun.",G.worksheet.map(([w,p])=>fill("w"+w,`${w} = ___`,p,"✍️")),
      G.worksheet.map(([w,p])=>`${w} → ${p}`).join(" · ")+" (waitress ends in -ss → add -es)."),
    la("Singular and Plural Nouns · Game","Game (Baamboozle): What is the correct plural noun?",
      pickP.map(w=>{const r=G.plurals.rows.find(x=>x.word===w);return pic(choice("g"+w,`What is the correct plural noun of ${w}?`,[r.answer,r.wrong],r.answer,"🔢"),r.img)}),
      pickP.map(w=>`${w} → ${G.plurals.rows.find(x=>x.word===w).answer}`).join(" · ")),
    la("Beginning, middle, and final sound","Say the word. Listen for the sound.",[...G.sounds,...SND].map(([w,pos,a,c,icon])=>select("s"+w,`What is the ${pos} sound in ${w}?`,c,a,icon)),
      "Beginning sounds: cat /c/ · zebra /z/ · ship /sh/ · phone /f/. Middle sounds: pig /i/ · hat /a/ · bug /u/ · bed /e/. Final sounds: car /r/ · pen /n/ · desk /k/ · fish /sh/.",{readingId:"sounds"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-08-language",
    uploadDate:"2026-12-08",
    subjectKey:"language",
    title:"Language Arts",
    subject:{name:"Language Arts",icon:"📚",accent:"#9b69e8",soft:"#f5efff",subtitle:"08/12/2026 · Unit 2 Review · Digraphs · Contractions · Commas in series · Fix the sentence · Reading · Singular and plural · Beginning, middle, final sounds",scoreByField:true,
      groups:groupsOf([["Consonant digraph","Game · pictures",2],["Contraction","slide · video · game",3],["Commas in series","slide · game",2],["Notebook","fix each sentence",1],["Reading Comprehension","Curly",1],["Singular and Plural Nouns","slide · worksheet · game",3],["Beginning, middle, and final sound","cat · pig · car",1]]),
      questions:LA_Q,
      readings:[
        notes("notes-la-0812","Remember — Language Arts",[
          "📅 Class Diary: 08/12/2026",
          "(08/12) Consonant digraph: ch: chest · chicken · cheese · sh: shower · sheep · ship · shark · shoes · th: thirty · thumb · tooth · ph: phone · wh: whale",
          "(08/12) Contraction: "+CONTRACTION,
          "(08/12) He + is = He’s. He is going to school. → He’s going to school.",
          "(08/12) [table:Two words|Contraction] Video: two words become one ¦ you are = you’re ¦ he is = he’s ¦ she is = she’s ¦ it is = it’s ¦ we are = we’re ¦ they are = they’re ¦ that is = that’s ¦ who is = who’s",
          "(08/12) Commas in series: "+COMMAS+" I play with dolls, blocks, and kites.",
          "(08/12) [table:Fix each sentence|Write it correctly] Notebook ¦ "+G.fix.map(([a,b])=>`${a} = ${b}`).join(" ¦ "),
          "(08/12) Reading Comprehension: "+G.story.join(" "),
          "(08/12) Singular and Plural: Singular means when you have 1 noun. Plural means when you have 2 or more nouns.",
          "(08/12) What do we have to do to a noun if we want to make it plural? ADD S OR ES. A box → many boxes · a dog → 50 dogs",
          "(08/12) Noun: A noun names a person, place, thing, animal or idea.",
          "(08/12) Plural rules: To make regular nouns plural, add -s to the end: cat → cats. If the singular noun ends in -s, -ss, -sh, -ch, -x, or -z, add -es at the end to make it plural: bus → buses.",
          "(08/12) [table:Sound|Examples] Beginning, middle, and final sound ¦ Beginning sounds = cat · zebra ¦ Middle sounds = pig · hat ¦ Final sounds = car · pen",
          "(08/12) Homework: Review Unit 2 for the test TOMORROW. Optional worksheet: The Night Sky · The Best Strawberries."
        ],"Unit 2 Review"),
        {id:"dg",title:"Consonant digraph game",byline:"Game · Wordwall · Class Diary 08/12",mode:"reference",text:"Look at the picture. Say the word. Which digraph is missing: ch, sh, th, wh or ph?\nPlay the whole game in the Bonus: “Do the quiz here”."},
        {id:"contraction",title:"Contractions",byline:"Class Diary 08/12",mode:"reference",images:[IMG("la-contraction")],text:CONTRACTION+"\nHe + is = He’s\nHe is going to school. → He’s going to school."},
        {id:"commas",title:"Commas: Series",byline:"Class Diary 08/12",mode:"reference",images:[IMG("la-commas")],text:COMMAS+"\nI play with dolls, blocks, and kites."},
        {id:"notebook",title:"Notebook · Fix each sentence",byline:"Write it correctly in your notebook · Class Diary 08/12",mode:"reference",images:[IMG("la-notebook")],text:G.fix.map(([a,,how],i)=>`${i+1}. ${a} — ${how}`).join("\n")},
        {id:"story",title:"Curly",byline:"Reading Comprehension · Class Diary 08/12",mode:"reference",images:[IMG("la-story"),IMG("la-story-q")],text:G.story.join("\n")},
        {id:"plural",title:"Singular and Plural",byline:"Class Diary 08/12 · slide and worksheet",mode:"reference",images:[IMG("la-plural"),IMG("la-plural-ws")],text:"Singular means when you have 1 noun. Plural means when you have 2 or more nouns.\nWhat do we have to do to a noun if we want to make it plural? ADD S OR ES. A box → many boxes · a dog → 50 dogs\nA noun names a person, place, thing, animal or idea.\nTo make regular nouns plural, add -s to the end: cat → cats.\nIf the singular noun ends in -s, -ss, -sh, -ch, -x, or -z, add -es at the end to make it plural: bus → buses.\nWrite the plural form of each noun: door · crab · paper · street · waitress · towel"},
        {id:"sounds",title:"Beginning, middle, and final sound",byline:"Class Diary 08/12",mode:"reference",images:[IMG("la-sound-begin"),IMG("la-sound-mid"),IMG("la-sound-final")],text:"Beginning sounds: cat · zebra\nMiddle sounds: pig · hat\nFinal sounds: car · pen"},
        bonus("bonus-la-0812",[
          {label:"Game: Consonant digraph game (Wordwall)",url:"https://wordwall.net/resource/20384141/consonant-digraph-game"},
          {label:"Video: Contractions",url:"https://youtu.be/0_NVE-yttBE"},
          {label:"Game: Basic Grammar Contractions (Baamboozle)",url:"https://www.baamboozle.com/game/1116709"},
          {label:"Game: Commas in a Series (Baamboozle)",url:"https://www.baamboozle.com/game/114894"},
          {label:"Game: Singular and Plural Nouns (Baamboozle)",url:"https://www.baamboozle.com/game/549403"}
        ]),
        G.worksheetLA
      ]}
  });

  // ───────────────────────── SCIENCE · Unit 2 Module 2 · Lesson 2 ─────────────────────────
  const HECTOR="I think sound can make materials vibrate and vibrating materials can make sounds.";
  const SCI_Q=[
    sci("Science Probe · Materials and Vibrations","Which friend has the best idea about sound? (Science Book, page 93)",[
      fixed("lona","Lona: “I think sound can make materials vibrate.” Jeffrey: “I think materials can make sound when they vibrate.” Hector: “"+HECTOR+"” Which friend has the best idea?",["Lona","Jeffrey","Hector"],"Hector","🤔"),
      choice("hector","Hector thinks sound can make materials ___, and vibrating materials can make sounds.",["vibrate","melt","grow"],"vibrate","〰️"),
      choice("explain","Explain your thinking: Sound can make things move, and when things move, they can make ___.",["sound","light","water"],"sound","🔊")
    ],"Hector has the best idea: sound can make materials vibrate and vibrating materials can make sounds. Sound can make things move, and when things move, they can make sound.",{readingId:"probe"}),
    sci("Discover the phenomenon · Paint","Look at the photo. Watch the video. What do you observe?",[
      choice("move","What is making the paint move?",["the vibration from the speaker","the wind","a paintbrush"],"the vibration from the speaker","🎨"),
      choice("off","What will happen when the speaker is turned off?",["The paint will stop moving.","The paint will move faster.","The paint will change color."],"The paint will stop moving.","🔇")
    ],"The paint is moving because of the vibration from the speaker. When the speaker is turned off, the paint will stop moving.",{readingId:"paint"}),
    sci("Inquiry Activity · Feel Sound","How will your throat feel different when you whisper, talk, and yell? (Science Book, pages 96 and 97)",[
      choice("predict","Make a prediction: When will it be easiest to feel the vibration?",["when we yell","when we whisper","when we talk"],"when we yell","📣"),
      fixed("first","Investigate: What do you do FIRST?",["Put two fingers on your throat.","Speak in a whisper.","Try it again when you talk and when you yell."],"Put two fingers on your throat.","1️⃣"),
      fixed("next","You put two fingers on your throat. What do you do NEXT?",["Speak in a whisper.","Yell very loudly.","Stop and go home."],"Speak in a whisper.","🤫"),
      select("whisper","Record Data: Whisper — the vibrations feel ___.",["small","medium","strong"],"small","🤫"),
      select("talk","Record Data: Talk — the vibrations feel ___.",["small","medium","strong"],"medium","🗣️"),
      select("yell","Record Data: Yell — the vibrations feel ___.",["small","medium","strong"],"strong","📢")
    ],"It will be easier to feel the vibration when we yell. Put two fingers on your throat, speak in a whisper, feel how your throat vibrates, then try it again when you talk and when you yell. Whisper: small · Talk: medium · Yell: strong.",{readingId:"feel"}),
    sci("Homework · Game: Sound vibrations","Game (Wordwall): Does it make a sound when vibrating?",
      SG.vibrations.rows.map(r=>pic(select("v"+r.thing.replace(/ /g,""),r.thing,SG.vibrations.choices,r.answer,"🎈"),r.img)),
      SG.vibrations.rows.map(r=>`${r.thing}: ${r.answer}`).join(" · "))
  ];
  registerQuiz({
    id:"class-diary-2026-12-08-science",
    uploadDate:"2026-12-08",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"08/12/2026 · Unit 2 Module 2 · Lesson 2 · Materials and Vibrations · Feel Sound",scoreByField:true,
      groups:groupsOf([["Science Probe","Materials and Vibrations · page 93",1],["Discover the phenomenon","Paint",1],["Inquiry Activity","Feel Sound · pages 96–97",1],["Homework","Game · Sound vibrations",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-0812","Remember — Science",[
          "📅 Class Diary: 08/12/2026",
          "(08/12) Science Probe: Materials and Vibrations. Which friend has the best idea about sound? Hector: "+HECTOR,
          "(08/12) Explain your thinking: Sound can make things move, and when things move, they can make sound.",
          "(08/12) Discover the phenomenon: What is making the paint move? The paint is moving because of the vibration from the speaker. When the speaker is turned off, the paint will stop moving.",
          "(08/12) Make a prediction: It will be easier to feel the vibration when we yell.",
          "(08/12) Investigate: Put two fingers on your throat. Speak in a whisper. Feel how your throat vibrates. Try it again when you talk and when you yell.",
          "(08/12) [table:Sound|Feel] Record Data ¦ Whisper = The vibrations feel small. ¦ Talk = The vibrations feel medium. ¦ Yell = The vibrations feel strong.",
          "(08/12) Homework: Play the game to practice (Sound vibrations). Review the lesson today."
        ],"Unit 2 Module 2 · Lesson 2"),
        {id:"probe",title:"Materials and Vibrations",byline:"Science Probe · Science Book, page 93",mode:"reference",images:[IMG("sci-probe")],text:"Which friend has the best idea about sound?\nLona: I think sound can make materials vibrate.\nJeffrey: I think materials can make sound when they vibrate.\nHector: "+HECTOR},
        {id:"paint",title:"Discover the Phenomenon: Paint",byline:"Video in the digital account · Class Diary 08/12",mode:"reference",images:[IMG("sci-paint"),IMG("sci-observe")],text:"Look at the photo. Watch the video. What do you observe? What will happen when the speaker is turned off?"},
        {id:"feel",title:"Inquiry Activity: Feel Sound",byline:"Science Book, pages 96 and 97",mode:"reference",images:[IMG("sci-predict"),IMG("sci-record")],text:"Make a Prediction: How will your throat feel different when you whisper, talk, and yell?\nInvestigate: Put two fingers on your throat. Speak in a whisper. Feel how your throat vibrates. Try it again when you talk and when you yell.\nRecord Data: Whisper · Talk · Yell"},
        bonus("bonus-sci-0812",[{label:"Game: Sound vibrations (Wordwall)",url:"https://wordwall.net/resource/121855980/sound-vibrations"}])
      ]}
  });
})();
