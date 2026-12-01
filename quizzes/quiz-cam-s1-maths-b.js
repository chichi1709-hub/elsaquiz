// Cambridge Stage 1 · Maths (Cambridge Primary Mathematics 1, 2nd ed.) · Units 9–16 (+ Projects 3–6).
// Nguồn: Learner's Book 1 (Math 1 LB.pdf) + Workbook 1 (Cam Math workbook.pdf, bản scan đen trắng). Trang PDF = trang in + 2.
// Units 1–8 nằm ở file quiz-cam-s1-maths-a.js (agent khác). Ảnh: assets/cambridge/s1-maths/uNN-*.webp
// (tạo bằng _reference/tao_anh_cam-s1-maths-b.py). Mọi số liệu đọc từ hình trang sách; thẻ "· new question types"
// vẽ lại đúng số liệu đó bằng code (ten-frame, ten-frame đôi 11–20, counters, row, table, picgraph, tapframe, pick).
(()=>{
  const IMG=name=>`assets/cambridge/s1-maths/${name}.webp`;
  const M="assets/mascot/academy/math.webp";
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
  const math=card(M);
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  // Helper Toán (mẫu quiz-summary-math-test-5.js + ten-frame đôi quiz-2026-11-12.js)
  const V={
    ten:(n,color)=>({kind:"tenframe",n,color}),
    ten2:(n,color)=>({kind:"tenframe",n,frames:2,color}),
    counters:(rows,cols=10)=>({kind:"counters",cols,rows}),
    row:items=>({kind:"row",items}),
    table:(head,rows)=>({kind:"table",head,rows}),
    graph:(title,rows,cols)=>({kind:"picgraph",title,rows,...(cols?{cols}:{})})
  };
  const rep=(unit,times)=>Array.from({length:times},()=>unit).flat();
  const tap=(id,label,answer,extra={})=>({id,label,type:"tapframe",cols:5,cells:10,answer,...extra});
  const tap2=(id,label,answer,color)=>({id,label,type:"tapframe",cols:5,cells:20,frames:2,answer,color});
  const pickUnit=(id,label,items,unit)=>({id,label,type:"pick",items,answer:unit});
  const shapes=(field,map)=>({...field,choiceShapes:map});
  const SUBJECT={name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",scoreByField:true};
  const BASE={uploadDate:"cam-s1-maths",uploadLabel:"Maths · Primary Mathematics 1",uploadSet:"Cambridge Stage 1",subjectKey:"math"};
  const LB=p=>`Learner's Book page ${p}`,WB=p=>`Workbook page ${p}`;
  const NEW=p=>`Source: Learner's Book page ${p} · new question types`,NEWWB=p=>`Source: Workbook page ${p} · new question types`;
  const notes=(id,unit,lbHeading,lbItems,wbItems)=>({id,title:`Remember — Unit ${unit}`,byline:`Primary Mathematics 1 · Unit ${unit}`,mode:"notes",
    days:[{date:"",heading:`Learner's Book · Unit ${unit} · ${lbHeading}`,items:lbItems},{date:"",heading:`Workbook · Unit ${unit}`,items:wbItems}]});
  const ref=(id,title,byline,images,text)=>({id,title,byline,mode:"reference",images,text,say:true});   // say:true: nút 🔊 đọc to bài đọc
  // ── "Cambridge practice" (spec mục 9, 01/12): Vocabulary Write 1st/2nd try, Listen and write, match, gap-fill có Word Bank.
  const v1=(id,w)=>fill(id,`1st try — look and copy: ${w}`,w,"✏️");
  const v2=(id,w)=>({...fill(id,`2nd try — listen and write it again. ${"("+w.split(" ").map(x=>[...x].map((c,i)=>i===0||!/[a-z]/i.test(c)?c:"_").join(" ")).join("   ")+")"}`,w,"🔊"),say:w});
  const lw=(id,w,alts=[])=>({...fill(id,"Listen and write what you hear.",w,"🎧"),answer:[w,...alts],say:w});
  const match=(id,label,left,right,answer)=>({id,label,type:"match",left,right,answer});
  const cp=(title,text,fields,explain,extra={})=>math(`Cambridge practice · ${title}`,text,fields,explain,extra);
  // ── "New words" (spec mục 7, 27/11): bé tự gõ chữ. Gợi ý chữ cái đầu + số ô, vd "(f _ _ _ _ _ _)". Không dùng strict.
  const H=w=>"("+w.split(" ").map(x=>[...x].map((c,i)=>i===0||!/[a-z]/i.test(c)?c:"_").join(" ")).join("   ")+")";
  const word=(id,label,w,icon,alts=[])=>({...fill(id,`${label} ${H(w)}`,w,icon),answer:[w,...alts]});
  const order=(id,words,sentence,alts=[])=>({...fill(id,`Put the words in order: ${words}`,sentence,"🧩"),answer:[sentence,...alts]});
  const sentence=(id,label,text,keys,icon="✍️")=>({...fill(id,label,text,icon),flexible:true,answer:[text,...keys]});
  const nw=(title,text,fields,explain)=>math(`New words · ${title}`,text,fields,explain);
  const GLOSS="Learner's Book Key words and Glossary (pages 242–261)";

  // ═════════ UNIT 9 · Numbers to 20 ═════════ (LB tr. 118–137 · WB tr. 105–124)
  // Ghi chú: bi trong đĩa (LB 128 Q4) chồng lên nhau, không đếm chắc được → chỉ hỏi số sticker. Bướm/chuồn chuồn (LB 131, WB 115), thỏ/cà rốt (WB 114), vợt (WB 117) quá dày → bỏ.
  const U9=[
    math("Getting started","Learner's Book page 118 · Getting started.",[
      pic(fill("spiders","How many spiders? Count them.","7","🕷️"),IMG("u09-spiders")),
      pic(fill("shells","How many shells are in the ten frame?","9","🐚"),IMG("u09-domino-shells")),
      fixed("greater71","Which is greater, 7 or 1?",["7","1"],"7")
    ],"There are 7 spiders. The domino shows 6. There are 9 shells (5 and 4). 0 is fewer than 6. 7 is greater than 1."),
    math("Learner's Book 9.1 · Counting to 20",`${LB("120–121")}. 20 is the name for two tens. Teen numbers are made up of a ten and some ones.`,[
      pic(multi("track","Write the missing numbers. Which numbers are missing from the number track? Choose 5.",["12","13","15","18","19","14","17"],["12","13","15","18","19"],"🔢"),IMG("u09-track-missing")),
      pic(fill("pv17","Which number do these place value cards make? 10 + 7 = ___","17","🃏"),IMG("u09-pv-cards-make")),
    ],"Missing numbers: 12, 13, 15, 18, 19. 10 + 7 = 17 and 10 + 1 = 11. 12 = 10 + 2 and 15 = 10 + 5.",{readingId:"u9-we1"}),
    math("Learner's Book 9.1 · Number words",`${LB("122")}. Say each number. Write the word.`,[
      choice("fif","Say 15. It sounds like fif and teen. Which word is it?",["fifteen","fiveteen","fifty"],"fifteen","🗣️"),
      fill("fourteen","___, fourteen","thirteen","✏️")
    ],"12 twelve · 19 nineteen · 20 twenty. eleven, twelve · fifteen, sixteen · thirteen, fourteen."),
    math("Learner's Book 9.1 · Part-whole and number puzzle",`${LB("122–123")}. Complete these part-whole diagrams.`,[
      pic(fill("pw14","14 is 10 and ___.","4","⚪"),IMG("u09-part-whole")),
      choice("puzzle19","Complete this number puzzle for 19: nineteen is ___",["1 ten and 9 ones","9 tens and 1 one","1 ten and 1 one"],"1 ten and 9 ones","🧩")
    ],"14 = 10 and 4. 10 and 1 make 11. 19 (nineteen) is 1 ten and 9 ones."),
    math("Learner's Book 9.2 · Counting to 20 objects",`${LB("125–126")}. How many objects are there? Use place value cards to help you.`,[
      pic(fill("balls","How many balls?","18","⚽"),IMG("u09-balls")),
      pic(fill("pens","10 coloured pens and some more. How many pens?","15","🖊️"),IMG("u09-pens")),
      pic(fill("beadb","How many beads can you see on this bead string?","13","📿"),IMG("u09-bead-b")),
    ],"10 + 8 = 18 balls. 10 + 5 = 15 pens. 10 red + 10 white = 20 beads. 10 red + 3 white = 13. 10 red + 6 white = 16.",{readingId:"u9-we3"}),
    math("Learner's Book 9.2 · Comparing",`${LB("128–129")}. Count and compare.`,[
      pic(choice("fewerlol","There are fewer ___",["lollipops than children","children than lollipops"],"lollipops than children"),IMG("u09-lollipops-children")),
      pic(fixed("everylol","Can every child have a lollipop?",["yes","no"],"no"),IMG("u09-lollipops-children")),
      pic(fixed("sweets","Count the children and the sweets. Can every child have a sweet?",["yes","no"],"yes","🍬"),IMG("u09-children-sweets"))
    ],"14 stickers. 10 lollipops and 12 children: there are fewer lollipops than children, so not every child can have a lollipop. 8 children and 8 sweets: every child can have a sweet.",{readingId:"u9-we4"}),
    math("Learner's Book 9.2 · Less or greater",`${LB("129")}. Write less or greater to complete the sentences. Use the number line 0 to 20.`,[
      select("g19","19 is ___ than 16.",["less","greater"],"greater"),
      select("l11","11 is ___ than 15.",["less","greater"],"less"),
    ],"19 is greater than 16 · 16 is less than 19 · 11 is less than 15 · 15 is greater than 11. The number further along the number line is greater."),
    math("Learner's Book 9.3 · Odd and even numbers",`${LB("132–133")}. 2, 4, 6, 8, 10, 12! I counted in twos. 12 is an even number.`,[
      multi("odd","Sort each number: 12, 8, 3, 6, 18, 15. Which numbers are odd? Choose 2.",["12","8","3","6","18","15"],["3","15"],"🔵"),
      choice("mreven","Mr Even always puts an even number of socks on his washing line. He washes 17 socks. Will he put them all on the washing line?",["No, because 17 is an odd number.","Yes, because 17 is an even number."],"No, because 17 is an odd number.","🧦"),
      pic(fill("pencils","Count in twos to find out how many pencils.","12","✏️"),IMG("u09-pencils")),
    ],"Odd: 3 and 15. Even: 12, 8, 6, 18. 17 is odd, so Mr Even cannot put them all on the line. 2, 4, 6, 8, 10, 12 pencils. 14 wheels make 7 bicycles."),
    math("Learner's Book 9.3 · Two more, two fewer, ten more, ten fewer",`${LB("134–135")}. Write the missing numbers.`,[
      fill("tf10","two fewer than 10 is ___","8","⬅️"),
      fixed("twos","When I count in twos from zero I say ___ numbers.",["odd","even"],"even"),
      fill("lily","Lily wanted to find out how many wheels are on 9 bicycles. She drew 9 jumps of 2. How many wheels are there?","18","🚲"),
      fill("tf12","ten fewer than 12 is ___","2","⬅️"),
    ],"8 ← 10 → 12 · 14 ← 16 → 18 · 4 ← 6 → 8. Counting in twos from zero gives even numbers. 9 jumps of 2 = 18 wheels. 10 fewer than 12 is 2; 10 more than 10 is 20; 10 more than 7 is 17.",{readingId:"u9-we5"}),
    math("Check your progress · Unit 9",`${LB("136")} · Check your progress.`,[
      choice("mrsodd","Mrs Odd always pegs an odd number of socks on her washing line. She washes 14 socks. Will she peg them all on the line?",["No, because 14 is an even number.","Yes, because 14 is an odd number."],"No, because 14 is an even number.","🧦"),
      fill("shoes","There are 6 pairs of shoes on the shelf in the shoe shop. How many shoes is that?","12","👟"),
    ],"Odd: 13, 5, 15, 1. 14 is even, so Mrs Odd cannot peg them all. 6 pairs = 2, 4, 6, 8, 10, 12 shoes. 12 ← 14 → 16. 10 fewer than 13 is 3."),
    math("Project 3 · Counting fish",`${LB("137")} · Project 3: Counting fish.`,[
      pic(fill("fish1","How many fish are there in this picture?","15","🐠"),IMG("u09-fish-1")),
      pic(fill("fish2","Now look at the picture below. How many fish are there now?","17","🐟"),IMG("u09-fish-2")),
    ],"The first picture has 15 fish. The second picture has 17 fish. You can count by colour, mark each fish, or make groups of 10."),
    math("Workbook 9.1 · Counting to 20",`${WB("105–107")} · Exercise 9.1.`,[
      multi("wbodd","All the odd numbers are missing from a set of place value cards. Which numbers between 10 and 20 can you make? Choose 4.",["12","14","16","18","13","15","17"],["12","14","16","18"],"🃏"),
    ],"Missing: 14, 17, 19. Cards 10 and 3, 4, 5 make 13, 14, 15. 17 = 10 and 7. 16 = sixteen. Only even ones cards: 12, 14, 16, 18. Counting back: 19, 18, 17, 16 → 16. 14 = 1 ten and 4 ones. 2 tens and 0 ones = 20."),
    math("Workbook 9.2 · Counting and comparing",`${WB("108–110, 116–117")} · Exercise 9.2.`,[
      pic(fill("caps","How many caps? Use your ten and some ones strips.","13","🧢"),IMG("u09-wb-caps-scooters")),
      pic(choice("dolls","Are there fewer teddy bears or dolls? There are fewer ___",["dolls than teddy bears","teddy bears than dolls"],"dolls than teddy bears","🧸"),IMG("u09-wb-dolls-bears")),
      pic(fill("carpark","There are 8 cars parked in the car park. 7 more cars park. 10 + 5 = ___ cars in all.","15","🚗"),IMG("u09-wb-cars-15"))
    ],"13 caps (10 and 3), 16 scooters (10 and 6). 10 beads + 4 more = 14. 12 dolls and 15 teddy bears: fewer dolls. 12 eggs and 13 egg cups: yes. 4 + 4 + 4 + 3 = 15 balls. 8 + 7 = 15 cars.",{readingId:"u9-wbwe1"}),
    math("Workbook 9.2 · Ordering numbers",`${WB("113, 117–118")}.`,[
      choice("order1","Put 19, 15 and 17 in order, from smallest to greatest.",["15, 17, 19","19, 17, 15","17, 15, 19"],"15, 17, 19","📏"),
      choice("frogs","There are fewer frogs than lily pads. There are more than 10 frogs but fewer than 20 lily pads. There are 4 more lily pads than frogs. Which could be right?",["12 frogs and 16 lily pads","16 frogs and 12 lily pads","9 frogs and 13 lily pads"],"12 frogs and 16 lily pads","🐸")
    ],"19 > 15, 15 < 17. Smallest to greatest: 15, 17, 19. Greatest to smallest: 20, 15, 10. 12 frogs and 16 lily pads works (more than 10 frogs, fewer than 20 pads, 4 more pads)."),
    math("Workbook 9.3 · Number patterns",`${WB("118–123")} · Exercise 9.3.`,[
      pic(fill("cherries","Count the cherries in twos.","18","🍒"),IMG("u09-wb-cherries")),
      select("evenrule","Two more than an even number is an ___ number.",["odd","even"],"even"),
      fill("puncture","The Chen family have 10 bicycles. 8 wheels do not have a puncture. How many wheels do have a puncture?","12","🚲"),
      pic(fill("arunfirst","Arun counted back in twos on a number line. What was the first number Arun said?","18","🔙"),IMG("u09-wb-arun")),
    ],"Even: 2, 12, 20. 9 jumps of 2 = 18 cherries. 8 boats × 2 = 16 people. Two more than an even number is even; ten fewer than an odd number is odd. 16 children → 8 groups. 10 bicycles = 20 wheels, 20 − 8 = 12. Arun said 18, 16, 14, 12, 10, 8, 6.",{readingId:"u9-wbwe2"}),
    // Dạng linh động: ten-frame đôi vẽ lại đúng số liệu sách (WE4 13 xe đỏ/15 xe vàng; Q2 12 counters; WB Q7 14 và 11 counters; 10 kẹo/12 trẻ).
    math("Ten-frames to 20",`${NEW(127)}. Worked example 4: red cars and yellow cars.`,[
      vis(fill("red13","How many red cars? One full ten frame and some more.","13"),V.ten2(13,"red")),
      vis(fill("yel15","How many yellow cars?","15"),V.ten2(15,"yellow")),
      vis(fill("more2","How many more yellow cars than red cars?","2"),V.ten2(15,"yellow")),
    ],"13 red cars and 15 yellow cars. 15 is greater than 13, so there are 2 more yellow cars. 13 = 10 + 3."),
    math("Show the number",`${NEW("125, 128")} and Workbook page 112 (14 and 11 counters).`,[
      tap2("show12","Draw the correct number of counters: show 12. Fill the top ten frame first.",12,"red"),
      vis(choice("tick","Tick the set that has the greater number of counters.",["14","11"],"14","✔️"),V.counters([["blue",14],["green",11]],14)),
      vis(fill("lolcount","10 lollipops (red) and 12 children (blue). How many children do not get a lollipop?","2","🍭"),V.counters([["red",10],["blue",12]],12))
    ],"12 = 10 and 2. 14 = 10 and 4. 14 is greater than 11. 12 children − 10 lollipops = 2 children without a lollipop.")
  ];
  // New words Unit 9: số ↔ chữ 11–20 (LB 119–122) + định nghĩa Glossary (teen numbers, digit, even, odd, counting on)
  const NW9=[
    nw("Numbers 11 to 20","Learner's Book pages 119–122 · Say each number. Write the word.",[
      word("w11","Write 11 in words.","eleven","🔢"),
      word("w13","Write 13 in words.","thirteen","🔢"),
      word("w15","Write 15 in words. 15 sounds like fif and teen.","fifteen","🔢"),
      word("w20","Write 20 in words.","twenty","🔢"),
      vis(word("w14","How many counters? Write the number in words.","fourteen"),V.ten2(14,"red")),
      vis(word("w18","How many counters? Write the number in words.","eighteen"),V.ten2(18,"blue")),
      fill("n17","Write the number: seventeen","17","🔢"),
      fill("n19","Write the number: nineteen","19","🔢")
    ],"eleven (11) · thirteen (13) · fifteen (15) · twenty (20) · fourteen (14) · eighteen (18) · seventeen = 17 · nineteen = 19."),
    nw("Key words",`${GLOSS} and Learner's Book pages 120, 127.`,[
      word("teen","___: the numbers 11, 12, 13, 14, 15, 16, 17, 18, 19","teen numbers","📖"),
      word("digit","0, 1, 2, 3, 4, 5, 6, 7, 8, 9 are all ___s.","digit","📖",["digits"]),
      word("even","When a number of objects can be grouped in twos, that number is an ___ number.","even","📖"),
      word("odd","One more or one fewer than an even number — 1, 3, 5, 7 and 9 are ___ numbers.","odd","📖"),
      word("con","___: counting forwards from any number — 12, 13, 14, 15","counting on","📖"),
      order("ord","than / 15 / greater / 13 / is","15 is greater than 13"),
      sentence("sen","Write a sentence about 20. Use the words two tens.","20 is the name for two tens.",["20 two tens","twenty two tens"])
    ],"teen numbers · digit · even · odd · counting on. “15 is greater than 13.” “20 is the name for two tens.”")
  ];
  // Cambridge practice Unit 9: số 11–20 (ten-frame đôi), nghe-viết số, nối tranh sách ↔ chữ số, điền từ câu sách (LB 118, 127)
  const CP9=[
    cp("Vocabulary Write","Learner's Book pages 119–122 · Look, copy, then listen and write it again.",[
      vis(v1("c15a","fifteen"),V.ten2(15,"red")),v2("c15b","fifteen"),
      vis(v1("c12a","twelve"),V.ten2(12,"blue")),v2("c12b","twelve"),
      vis(v1("c20a","twenty"),V.ten2(20,"green")),v2("c20b","twenty")
    ],"fifteen (15) · twelve (12) · twenty (20)."),
    cp("Listen, look and match","Learner's Book pages 125–126 and 133.",[
      lw("l17","seventeen",["17"]),
      lw("l19","nineteen",["19"]),
      match("m9","Count the objects. Match each picture to its number word.",[{img:IMG("u09-balls")},{img:IMG("u09-bead-b")},{img:IMG("u09-pencils")}],["twelve","eighteen","thirteen"],["eighteen","thirteen","twelve"])
    ],"You hear seventeen (17) and nineteen (19). Balls: 10 + 8 = eighteen. Beads: 10 + 3 = thirteen. Pencils: 2, 4, 6, 8, 10, 12 = twelve."),
    cp("Listen and fill in the blanks","Learner's Book pages 118 and 127 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","There are ___ yellow cars than red cars.","more"),
      fill("g2","15 is ___ than 13.","greater"),
      fill("g3","20 is the name for two ___.","tens")
    ],"There are more yellow cars than red cars. 15 is greater than 13. 20 is the name for two tens.",{wordBank:["more","greater","tens","fewer"],say:"There are more yellow cars than red cars. 15 is greater than 13. 20 is the name for two tens."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u9",title:"Unit 9 · Numbers to 20",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 9 · Learner's Book pp. 118–137 · Workbook pp. 105–124",
      groups:groupsOf([["Getting started","Unit 9",1],["9.1 Counting to 20","Teen numbers, place value cards, number words",3],["9.2 Counting, comparing, ordering and estimating","Learner's Book",3],["9.3 Number patterns","Odd and even, count in twos and tens",2],["Check your progress and Project 3","Counting fish",2],["Workbook","Exercises 9.1–9.3",4],["New question types","Ten-frames to 20",2],["New words","Type the words",NW9.length],["Cambridge practice","Write, listen, match and fill",CP9.length]]),
      questions:[...U9,...NW9,...CP9],
      readings:[
        notes("notes-cam-s1-ma-u9",9,"Numbers to 20",[
          "New words: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty; teen numbers, digit, even, odd, counting on.",
          "teen numbers: 11 to 19 are made up of a ten and some ones. 17 = 10 + 7.",
          "20: 20 is the name for two tens.",
          "place value cards: the 10 card and the 7 card together make 17. There is no card for 0.",
          "Words: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.",
          "Counting: a full ten frame is 10, so count on: 10, 11, 12, 13, 14. 10 + 4 = 14.",
          "bead string: the first 10 beads are red, the next 10 beads are white.",
          "number line: 15 is further along the number line, so 15 is greater than 13.",
          "Tip: use greater and less when comparing numbers; more and fewer when comparing sets.",
          "even numbers: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20. When I count in twos from zero I say even numbers.",
          "counting on / counting back: 2 fewer than 12 is 10. 2 more than 12 is 14. 10 more than 7 is 17."
        ],[
          "Exercise 9.1: 14 = 1 ten and 4 ones. 2 tens and 0 ones = 20.",
          "Exercise 9.2: 11 is nearer to 0 than 13, so 11 is fewer.",
          "Exercise 9.3: 7 jumps of 2 takes me to 14.",
          "Rule: two more, two fewer, ten more or ten fewer than an even number is even; for an odd number it is odd."
        ]),
        ref("u9-we1","Worked example 1 · Count to find the missing numbers","Learner's Book page 120",[IMG("u09-we1")],"Count to find the missing numbers. 10, 11, 12, 13, 14, 15, 16, 17. 13 and 17 are missing."),
        ref("u9-we3","Worked example 3 · How many?","Learner's Book page 124",[IMG("u09-we3-apples")],"How many? I don't need to count from 1. There are 10 apples in the full ten frame. 10, 11, 12, 13, 14. There are 14 apples. 10 + 4 = 14."),
        ref("u9-we4","Worked example 4 · More red cars or more yellow cars?","Learner's Book page 127",[IMG("u09-we4-answer")],"Are there more red cars or more yellow cars? There are more yellow cars than red cars. 15 is greater than 13. 15 is further along the number line. We use greater when comparing numbers."),
        ref("u9-we5","Worked example 5 · Two fewer and two more","Learner's Book page 134",[IMG("u09-we5")],"Write the missing numbers. Count back 2 to find 2 fewer. 2 fewer than 12 is 10. Count on 2 from 12 to find 2 more. 2 more than 12 is 14."),
        ref("u9-wbwe1","Workbook worked example 1 · Fewer pencils or books?","Workbook page 109",[IMG("u09-wb-we1")],"Are there fewer pencils or books? Estimate then count to check. I think there are more pencils than books. I can count the books. There are 11. I can count the pencils. There are 13. 11 is nearer to 0 than 13, so 11 is fewer. There are fewer books than pencils."),
        ref("u9-wbwe2","Workbook worked example 2 · Count on in twos","Workbook page 119",[IMG("u09-wb-we2")],"Count on in twos to find out how many cherries. 7 jumps of 2 takes me to 14. There are 14 cherries. 2, 4, 6, 8, 10, 12, 14. There are 14 cherries.")
      ]}
  });
  // ═════════ UNIT 10 · Geometry (2) ═════════ (LB tr. 138–155 · WB tr. 125–143) + Project 4
  // Ghi chú: hình khối 3D luôn dùng ẢNH sách; dạng linh động chỉ vẽ bảng số mặt/cạnh (WB 129, 143) và pattern tam giác/hàng hình (WB 133–134).
  const FACE_OPTS=["circle","square","triangle","rectangle"],SHAPE3D=["cube","cuboid","sphere","pyramid","cylinder"];
  const U10=[
    math("Getting started","Learner's Book page 138 · Getting started. Match the shapes to their name.",[
      pic(select("gscube","What is the name of this shape?",["cylinder","cube","sphere"],"cube"),IMG("u10-gs-cube")),
      pic(select("gscyl","What is the name of this shape?",["cylinder","cube","sphere"],"cylinder"),IMG("u10-gs-cylinder")),
      fill("cylfaces","A cylinder has ___ faces and 1 curved surface.","2","🥫"),
      multi("roll","Which shapes will roll? Choose 2.",["cylinder","sphere","cube"],["cylinder","sphere"],"🛞")
    ],"Pink shape: cube. Orange shape: cylinder. A cylinder has 2 faces and 1 curved surface. The cylinder and the sphere roll; the cube slides."),
    math("Learner's Book 10.1 · 3D shapes",`${LB("142–143")} · Exercise 10.1.`,[
      pic(choice("mishanext","Misha has made a pattern with some shapes. Which shape comes next?",["cylinder","cube","sphere"],"cylinder","🔁"),IMG("u10-misha")),
      pic(select("facecyl","Name the shape of the face that is coloured.",FACE_OPTS,"circle"),IMG("u10-face-cylinder")),
      pic(select("facecube","Name the shape of the face that is coloured.",FACE_OPTS,"square"),IMG("u10-face-cube")),
      pic(select("facepyr","Name the shape of the face that is coloured.",FACE_OPTS,"triangle"),IMG("u10-face-pyramid")),
      pic(fill("cubeedges","How many edges does the cube have?","12"),IMG("u10-cube-cuboid")),
      pic(fill("cuboidfaces","How many faces does the cuboid have?","6"),IMG("u10-cube-cuboid"))
    ],"Misha's pattern is cylinder, cube, cylinder, cube… so a cylinder comes next. The coloured faces are a circle, a square and a triangle. A cube has 6 faces and 12 edges; a cuboid has 6 faces and 12 edges.",{readingId:"u10-3d"}),
    math("Learner's Book 10.1 · What shape am I?",`${LB("144–145")}.`,[
      pic(choice("fall","Draw a ring round the model that would fall over if you built it on a table.",["the cylinder on top of the sphere","the sphere on top of the cylinder"],"the cylinder on top of the sphere","🏗️"),IMG("u10-fall-over")),
      pic(select("am6","What shape am I? I have 6 flat faces. All my faces are square.",SHAPE3D,"cube"),IMG("u10-what-shape")),
      pic(select("am5","What shape am I? I have 5 flat faces. 1 face is a square and 4 faces are triangles.",SHAPE3D,"pyramid"),IMG("u10-what-shape")),
      pic(select("am2","What shape am I? I have 2 flat faces and 1 curved surface. My flat faces are circles.",SHAPE3D,"cylinder"),IMG("u10-what-shape"))
    ],"A sphere rolls, so a cylinder built on a sphere falls over. 6 square faces: cube. 1 square face and 4 triangle faces: (square-based) pyramid. 2 circle faces and 1 curved surface: cylinder.",{readingId:"u10-we1"}),
    math("Learner's Book 10.2 · 2D shapes",`${LB("147–150")}.`,[
      pic(choice("fit","Some 2D shapes fit together with no spaces. Which shapes fit together with no spaces?",["the squares","the circles"],"the squares","🧩"),IMG("u10-fit-together")),
      pic(fill("tri","Draw a ring around the triangles. How many triangles are there?","6","🔺"),IMG("u10-triangles")),
      pic(fill("bigtri","Big triangles can be made by using lots of small triangles. How many small triangles make this big triangle?","9","🔺"),IMG("u10-big-triangle")),
      pic(fill("pent","Making shapes with sticks: how many sticks make the pentagon?","5"),IMG("u10-sticks")),
      pic(fill("hex","How many sticks make the hexagon?","6"),IMG("u10-sticks"))
    ],"Squares fit together with no spaces; circles always leave spaces. There are 6 triangles. 9 small triangles make the big triangle. A pentagon has 5 sides and a hexagon has 6 sides.",{readingId:"u10-we2"}),
    math("Learner's Book 10.2 · Faces of 3D shapes, 2D or 3D",`${LB("150, 152")}.`,[
      pic(select("rowcube","Draw around a face of the 3D shape (the cube). Then ring the shape of the face.",FACE_OPTS,"square"),IMG("u10-face-row-cube")),
      pic(select("rowcyl","Draw around a face of the 3D shape (the cylinder). Then ring the shape of the face.",FACE_OPTS,"circle"),IMG("u10-face-row-cylinder")),
      pic(multi("is3d","For each shape, tick if it is a 2D shape or a 3D shape. Which shapes are 3D? Choose 4.",["sphere","cube","circle","rectangle","pyramid","cuboid","triangle","square"],["sphere","cube","pyramid","cuboid"],"✔️"),IMG("u10-2d3d-table"))
    ],"A face of a cube is a square. A face of a cylinder is a circle. 3D: sphere, cube, pyramid, cuboid. 2D: circle, rectangle, triangle, square. A 2D shape is flat. A 3D shape has depth."),
    math("Check your progress · Unit 10",`${LB("153–154")} · Check your progress.`,[
      pic(select("cypend","Name the shape of the coloured face.",FACE_OPTS,"square"),IMG("u10-cyp-cuboid-end")),
      pic(select("cypfront","Name the shape of the coloured face.",FACE_OPTS,"rectangle"),IMG("u10-cyp-cuboid-front")),
      pic(choice("curved","Sort these shapes into two groups. Which shape goes in the curved surfaces group?",["the sphere","the cube","the pyramid"],"the sphere"),IMG("u10-cyp-sort")),
      pic(select("fe1","Name the coloured part of this shape. Use face or edge.",["face","edge"],"edge"),IMG("u10-fe-cube-line")),
      pic(select("fe2","Name the coloured part of this shape. Use face or edge.",["face","edge"],"face"),IMG("u10-fe-cuboid-top"))
    ],"The coloured end of the cuboid is a square; the long coloured face is a rectangle. Only the sphere has a curved surface. A coloured line is an edge; a coloured flat part is a face."),
    math("Project 4 · Which one doesn't belong?",`${LB("155")} · Project 4.`,[
      pic(free("p4","Look at the group of shapes. Which one doesn't belong? Why?","💬"),IMG("u10-project4"))
    ],"There is more than one good answer. The pyramid is the only shape with no curved surface. The sphere is the only shape with no flat face. The cylinder is the only shape with flat faces and a curved surface."),
    math("Workbook 10.1 · 3D shapes",`${WB("125–131")} · Exercise 10.1.`,[
      pic(select("dotcuboid","Join the dots to make the shape. Which shape is it?",SHAPE3D,"cuboid"),IMG("u10-wb-dot-cuboid")),
      pic(select("dotpyr","Join the dots to make the shape. Which shape is it?",SHAPE3D,"pyramid"),IMG("u10-wb-dot-pyramid")),
      pic(fill("cyls","Colour the cylinders blue. How many cylinders are there?","2","🔵"),IMG("u10-wb-sort")),
      pic(fill("pyrs","Colour the pyramids red. How many pyramids are there?","3","🔴"),IMG("u10-wb-sort")),
      pic(fill("wbfaces","How many faces does the last shape (the cuboid) have?","6"),IMG("u10-wb-faces")),
      pic(choice("mostedges","Draw a ring around the shape with the most edges.",["the cuboid","the pyramid"],"the cuboid"),IMG("u10-wb-most-edges"))
    ],"The dotted shapes are a cuboid and a pyramid. There are 2 cylinders and 3 pyramids. A cuboid has 6 faces and 12 edges, more edges than a pyramid.",{readingId:"u10-wbwe1"}),
    math("Workbook 10.2 · 2D shapes",`${WB("135–141")} · Exercise 10.2.`,[
      select("desc3","This 2D shape has 3 straight sides. It is a ___",FACE_OPTS,"triangle"),
      select("desc22","This 2D shape has 4 straight sides. 2 of them are long and 2 are shorter. It is a ___",FACE_OPTS,"rectangle"),
      multi("wb3d","Sort the shapes into 2D or 3D: cube, cylinder, circle, rectangle, triangle, square, cuboid. Which are 3D shapes? Choose 3.",["cube","cylinder","circle","rectangle","triangle","square","cuboid"],["cube","cylinder","cuboid"]),
      pic(fill("squares","1 square, then 4 squares. Draw the next biggest square using just squares. How many squares do you use?","9","🟦"),IMG("u10-wb-squares"))
    ],"3 straight sides: triangle. 2 long and 2 shorter sides: rectangle. 3D: cube, cylinder, cuboid. The next biggest square is 3 by 3 = 9 squares."),
    math("Shape tables",`${NEWWB("129, 143")}. Sort the shapes into the table.`,[
      vis(select("t5","Which shape has 5 faces, 8 edges and flat faces?",SHAPE3D,"pyramid"),V.table(["Shape","Number of faces","Number of edges","Flat or curved?"],[["?","5","8","flat"],["?","2","2","both"],["?","0","0","curved"]])),
      vis(select("t2","Which shape has 2 faces, 2 edges and is both flat and curved?",SHAPE3D,"cylinder"),V.table(["Shape","Number of faces","Number of edges","Flat or curved?"],[["?","5","8","flat"],["?","2","2","both"],["?","0","0","curved"]])),
      vis(fill("sqsides","How many straight sides does a square have?","4"),V.table(["Name of 2D shape","Number of straight sides","Number of curved sides"],[["square","?","0"],["triangle","?","0"]])),
      vis(fill("trisides","How many straight sides does a triangle have?","3"),V.table(["Name of 2D shape","Number of straight sides","Number of curved sides"],[["square","?","0"],["triangle","?","0"]]))
    ],"Pyramid: 5 faces, 8 edges, flat. Cylinder: 2 faces, 2 edges, flat and curved. Sphere: 0 faces, 0 edges, curved. A square has 4 straight sides; a triangle has 3."),
    math("Shape patterns",`${NEWWB("133–134")}. Here is a pattern made using triangles.`,[
      pickUnit("triunit","Tap the triangles of ONE pattern unit.",["text:▽","text:△","text:△","text:▽","text:△","text:△"],3),
      vis(choice("trinext","Draw the next triangle. What comes next?",["△","▽"],"△","➡️"),V.row(["text:▽","text:△","text:△","text:▽","text:△","?"])),
      vis(fill("rowsq","Colour the squares blue. How many squares are in this row?","5","🟦"),V.row(["square","circle","square","triangle","square","square","square"]))
    ],"The pattern unit is ▽ △ △, so after ▽ △ comes △. The row has 5 squares, 1 circle and 1 triangle.")
  ];
  // New words Unit 10: tên hình theo ảnh sách (ảnh không in chữ) + hình vẽ code; định nghĩa Glossary
  const NW10=[
    nw("Shapes","Learner's Book page 138 and Workbook page 125 · What is it? Write the word.",[
      pic(word("cube","What is it? Write the word.","cube","🧊"),IMG("u10-gs-cube")),
      pic(word("cyl","What is it? Write the word.","cylinder","🥫"),IMG("u10-gs-cylinder")),
      pic(word("sph","What is it? Write the word.","sphere","⚪"),IMG("u10-wb-dot-sphere")),
      pic(word("pyr","What is it? Write the word.","pyramid","🔺"),IMG("u10-wb-dot-pyramid")),
      pic(word("cub","What is it? Write the word.","cuboid","📦"),IMG("u10-wb-dot-cuboid")),
      vis(word("tri","What is it? Write the word.","triangle"),V.row(["triangle:blue"])),
      vis(word("cir","What is it? Write the word.","circle"),V.row(["circle:yellow"]))
    ],"cube · cylinder · sphere · pyramid · cuboid · triangle · circle."),
    nw("Key words",`${GLOSS} and Learner's Book pages 140, 141.`,[
      word("hex","___: a 6-sided shape","hexagon","📖"),
      word("pent","___: a shape with 5 sides","pentagon","📖"),
      word("face","___: a flat surface on a 3D shape","face","📖"),
      word("edge","___: where two surfaces meet","edge","📖"),
      word("rot","___: to turn around a fixed point","rotate","📖"),
      word("rect","___: a 2D shape with 4 sides, the opposite sides are equal in length","rectangle","📖"),
      order("ord","a 3D shape / with 6 faces / A cube / is","A cube is a 3D shape with 6 faces"),
      pic(sentence("sen","Look at the sphere. Write a sentence about it. Use the word curved.","The sphere has a curved surface.",["sphere curved"]),IMG("u10-wb-dot-sphere"))
    ],"hexagon · pentagon · face · edge · rotate · rectangle. “A cube is a 3D shape with 6 faces.” “The sphere has a curved surface.”")
  ];
  // Cambridge practice Unit 10: tên khối 3D theo ảnh sách, nghe-viết, nối hình ↔ tên, điền từ LB 140
  const CP10=[
    cp("Vocabulary Write","Learner's Book page 138 and Workbook page 125 · Look, copy, then listen and write it again.",[
      pic(v1("cba","cube"),IMG("u10-gs-cube")),v2("cbb","cube"),
      pic(v1("cya","cylinder"),IMG("u10-gs-cylinder")),v2("cyb","cylinder"),
      pic(v1("pya","pyramid"),IMG("u10-wb-dot-pyramid")),v2("pyb","pyramid")
    ],"cube · cylinder · pyramid."),
    cp("Listen, look and match","Learner's Book pages 140–152 and Workbook page 125.",[
      lw("lsph","sphere"),
      lw("lhex","hexagon"),
      match("m10","Look and match each shape to its name.",[{img:IMG("u10-wb-dot-sphere")},{img:IMG("u10-wb-dot-cuboid")},{img:IMG("u10-gs-cylinder")},{img:IMG("u10-face-pyramid")}],["pyramid","cylinder","sphere","cuboid"],["sphere","cuboid","cylinder","pyramid"])
    ],"You hear sphere and hexagon. The shapes are a sphere, a cuboid, a cylinder and a pyramid."),
    cp("Listen and fill in the blanks","Learner's Book page 140 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","A cube is a 3D shape with 6 ___.","faces"),
      fill("g2","Each face is a ___.","square"),
      fill("g3","Cylinders have two flat ends that are both the same size and are ___.","circles")
    ],"A cube is a 3D shape with 6 faces. Each face is a square. Cylinders have two flat ends that are both the same size and are circles.",{wordBank:["faces","square","circles","edges"],say:"A cube is a 3D shape with 6 faces. Each face is a square. Cylinders have two flat ends that are both the same size and are circles."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u10",title:"Unit 10 · Geometry 2",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 10 · Learner's Book pp. 138–155 · Workbook pp. 125–143",
      groups:groupsOf([["Getting started","Unit 10",1],["10.1 3D shapes","Faces, edges, What shape am I?",2],["10.2 2D shapes","Triangles, pentagon, hexagon, 2D or 3D",2],["Check your progress and Project 4","Which one doesn't belong?",2],["Workbook","Exercises 10.1–10.2",2],["New question types","Tables and patterns",2],["New words","Type the words",NW10.length],["Cambridge practice","Write, listen, match and fill",CP10.length]]),
      questions:[...U10,...NW10,...CP10],
      readings:[
        notes("notes-cam-s1-ma-u10",10,"Geometry (2)",[
          "New words: cube, cylinder, sphere, pyramid, cuboid, triangle, circle, hexagon, pentagon, rectangle, face, edge, rotate.",
          "2D shapes: 2D shapes have straight or curved lines. A 2D shape is flat.",
          "3D shapes: 3D shapes are solid objects. We can see length, height and width. A 3D shape has depth.",
          "cube: a 3D shape with 6 faces. Each face is a square. All the edges of a cube are the same length.",
          "pyramid: the base can be any straight-sided shape, such as a square or a triangle. The other faces are triangles that meet at the top.",
          "cylinder: two flat ends that are both the same size and are circles, joined by a curved surface.",
          "cuboid: a 3D shape with 6 flat faces. All of its faces are rectangles.",
          "sphere: a sphere doesn't have any edges. It has a curved surface.",
          "pentagon: 5 sides. hexagon: 6 sides.",
          "rotate: we can rotate (turn) a shape. Some shapes look different when they are turned around, but they are still the same shape.",
          "Tip: some 2D shapes fit together with no spaces (squares); some always have spaces between them (circles)."
        ],[
          "Exercise 10.1: look for straight edges: a cube, a cuboid or a pyramid. Look for curved surfaces: a cylinder or a sphere.",
          "Table: pyramid 5 faces, 8 edges · cylinder 2 faces, 2 edges · cube and cuboid 6 faces, 12 edges · sphere 0 faces, 0 edges.",
          "Exercise 10.2: rotating a shape means moving it round a fixed point. The shape stays the same, but its position will change."
        ]),
        ref("u10-3d","3D shapes","Learner's Book page 140",[IMG("u10-3d-shapes")],"A 3D shape takes up space. A cube is a 3D shape with 6 faces. Each face is a square. All the edges of a cube are the same length. The base of a pyramid can be any straight-sided shape, such as a square or a triangle. The other faces are triangles that meet at the top. The number of faces depends on the shape of the base. Cylinders have two flat ends that are both the same size and are circles. The flat ends are joined by a surface that is curved, not flat. A cuboid is a 3D shape with 6 flat faces. All of its faces are rectangles. There are lots of other 3D shapes for you to explore."),
        ref("u10-we1","Worked example 1 · Straight edges or curved surfaces","Learner's Book page 141",[IMG("u10-we1")],"Sort these shapes into 2 groups: shapes with straight edges, shapes with curved surfaces. The cylinder has a curved surface so it goes into the curved surfaces group. The sphere doesn't have any edges. It does have a curved surface. A pyramid and a cube have straight edges. So does the cuboid."),
        ref("u10-we2","Worked example 2 · 2D or 3D?","Learner's Book page 148",[IMG("u10-we2")],"Draw lines from the shapes to the correct circles. Count how many 2D and 3D shapes there are. A 2D shape is flat. A 3D shape has depth. I have counted 4 3D shapes and 4 2D shapes."),
        ref("u10-wbwe1","Workbook worked example 1 · Join the dots","Workbook pages 125–126",[IMG("u10-wb-dot-cuboid"),IMG("u10-wb-dot-sphere"),IMG("u10-wb-dot-pyramid")],"Join the dots to make the shapes. Choose from the list of words and write the name of each shape under your drawing: cylinder, cuboid, sphere, cube, pyramid. I'm going to look for straight edges, so that will be a cube, a cuboid or a pyramid. I'm going to look for curved surfaces, so that will be a cylinder or a sphere.")
      ]}
  });
  // ═════════ UNIT 11 · Fractions (2) ═════════ (LB tr. 156–165 · WB tr. 144–155) + Project 5
  // Ghi chú: LB 160 Q3 (nối "half" với hình) có đường chia lệch khó nhìn → bỏ. WB 154–155 Q13 (đã ăn bao nhiêu – đáp án là "2 và nửa") → bỏ cho bé lớp 1.
  const U11=[
    math("Getting started","Learner's Book page 156 · Getting started. Draw lines to show a half.",[
      pic(fill("cherry","There are 2 cherries. How many cherries are in one half?","1","🍒"),IMG("u11-gs-objects")),
      pic(fill("shoe","There are 2 shoes. How many shoes are in one half?","1","👟"),IMG("u11-gs-objects"))
    ],"Half of 2 cherries is 1 cherry. Half of a pair of shoes is 1 shoe.",{readingId:"u11-intro"}),
    math("Learner's Book 11.1 · Halves of objects and sets",`${LB("159, 161")} · Exercise 11.1.`,[
      pic(choice("cakes","Here is ½ of a cake. Here is ½ of another cake. Do the two halves make a whole cake?",["No, they are halves of two different cakes.","Yes, they make one whole cake."],"No, they are halves of two different cakes.","🎂"),IMG("u11-cakes")),
      pic(fill("cars","Draw a line through each set to show ½. How many green cars are in half the set?","2","🚗"),IMG("u11-sets")),
      pic(fill("cupcakes","How many cupcakes are in half the set?","3","🧁"),IMG("u11-sets")),
      pic(fill("snailsall","How many snails in the whole set?","8","🐌"),IMG("u11-sets")),
      pic(fill("snailshalf","How many snails in half the set?","4","🐌"),IMG("u11-sets"))
    ],"The two halves come from different cakes, so they do not make one whole cake. Half of 4 cars is 2. Half of 6 cupcakes is 3. There are 8 snails; half the set is 4.",{readingId:"u11-we1"}),
    math("Learner's Book 11.1 · Equal shares and wholes",`${LB("161–162")}.`,[
      pic(fill("eggscakes","Jamil needs ½ of these eggs for his cakes. How many eggs are needed for the cakes?","6","🥚"),IMG("u11-eggs")),
      pic(fill("eggscookies","Sairah needs ½ of these eggs for her cookies. How many eggs are needed for the cookies?","6","🍪"),IMG("u11-eggs")),
      pic(fill("hm1","How many? (red apples) ___ apples","3","🍎"),IMG("u11-how-many")),
      pic(fill("hm2","How many? (4 halves and 1 whole green apple) ___ apples","3","🍏"),IMG("u11-how-many")),
      pic(fill("hm3","How many? (2 halves and 3 whole cakes) ___ cakes","4","🍰"),IMG("u11-how-many"))
    ],"12 eggs: half is 6 for the cakes and 6 for the cookies. 3 red apples. 4 halves make 2 apples, and 1 more is 3 apples. 2 halves make 1 cake, and 3 more is 4 cakes.",{readingId:"u11-halves"}),
    math("Learner's Book 11.1 · Halve numbers",`${LB("158, 162")}. You can also halve numbers. Half of 10 is 5. Use counters to find half of these numbers.`,[
      fill("h4","Half of 4 is ___","2","½"),
      fill("h8","Half of 8 is ___","4","½"),
      fill("h18","Half of 18 is ___","9","½")
    ],"Half of 4 is 2. Half of 8 is 4. Half of 18 is 9."),
    math("Check your progress · Unit 11",`${LB("163–164")} · Check your progress.`,[
      pic(fill("sheep","A farmer has 10 sheep. He has 2 fields. He puts ½ of the sheep in each field. How many sheep are in each field?","5","🐑"),IMG("u11-sheep")),
      pic(fill("water","Lomi and her friend share everything equally. How many bottles of water does Lomi have?","1","💧"),IMG("u11-picnic")),
      pic(fill("apples","How many apples does Lomi have?","2","🍎"),IMG("u11-picnic")),
      pic(fill("sandwiches","How many sandwiches does Lomi have?","3","🥪"),IMG("u11-picnic")),
      pic(fill("cookies","How many cookies does her friend have?","2","🍪"),IMG("u11-picnic"))
    ],"Half of 10 sheep is 5. Each child gets 1 bottle of water, 2 apples, 3 sandwiches and 2 cookies."),
    math("Project 5 · Fair fruit",`${LB("165")} · Project 5.`,[
      pic(free("p5","Meera and Sachin are going to share this fruit equally. What will each of them have? Can you explain how you know?","💬"),IMG("u11-project5"))
    ],"Each child gets half of the banana, half of the melon, half of the apple piece, half of the kiwi, and half of the grapes (count the grapes, then share them equally)."),
    math("Workbook 11.1 · Halves of sets",`${WB("144–147")} · Exercise 11.1 Focus.`,[
      pic(fill("sweets","Draw a ring around one half of each set. How many sweets are in one half?","8","🍬"),IMG("u11-wb-sets")),
      pic(fill("balls","How many balls are in one half?","9","⚽"),IMG("u11-wb-sets")),
      pic(fill("lights","How many lighthouses are in one half?","4"),IMG("u11-wb-sets")),
      pic(fill("twohalves","Draw a ring around each shape that shows 2 halves. How many shapes show 2 halves?","4","✂️"),IMG("u11-wb-two-halves")),
      pic(fill("sandw","A half and a half make a whole. How many whole sandwiches are there?","4","🥪"),IMG("u11-wb-wholes"))
    ],"16 sweets → 8. 18 balls → 9. 8 lighthouses → 4. The circle, the triangle, the square with one line and the rectangle with one line show 2 halves (4 shapes). 8 halves make 4 whole sandwiches.",{readingId:"u11-wbwe1"}),
    math("Workbook 11.1 · Practice",`${WB("147–150")} · Exercise 11.1 Practice.`,[
      pic(fill("wbapples","How many whole apples can the halves make?","5","🍎"),IMG("u11-wb-wholes")),
      pic(fill("wbcakes","How many whole cakes can the halves make?","3","🍰"),IMG("u11-wb-wholes")),
      pic(fill("bats","Draw half the number of objects. How many bats do you draw?","3","🏏"),IMG("u11-wb-half-objects")),
      pic(fill("bears","Find half of each set. Half of the teddy bears is ___","6","🧸"),IMG("u11-wb-find-half")),
      pic(fill("clowns","Half of the clowns is ___","5","🤡"),IMG("u11-wb-find-half"))
    ],"10 apple halves make 5 apples. 6 cake halves make 3 cakes. Half of 6 bats is 3. Half of 12 teddy bears is 6. Half of 10 clowns is 5."),
    math("Workbook 11.1 · Challenge",`${WB("150–153")} · Exercise 11.1 Challenge.`,[
      pic(fill("wholesand","How many whole sandwiches are there in this set of halves?","6","🥪"),IMG("u11-wb-whole-sets")),
      pic(fill("choc","The bar of chocolate has 8 squares. Share the whole bar equally between 2 people. How many squares does each person get?","4","🍫"),IMG("u11-wb-choc")),
      fill("eggs14","The farmer found 14 eggs. He put half of the eggs in the box and half of the eggs in the bucket. How many eggs are in the box?","7","🥚"),
      fill("h20","Half of 20 = ___","10","½")
    ],"12 sandwich halves make 6 whole sandwiches. Half of 8 squares is 4. Half of 14 eggs is 7 in the box and 7 in the bucket. Half of 20 = 10."),
    math("Halves on ten-frames",`${NEWWB("145–146, 151")}. Draw the balls, then halve them into two equal groups.`,[
      vis(fill("ten18","Half of 18 = ___","9"),V.ten2(18,"blue")),
      vis(fill("ten14","Half of 14 = ___","7"),V.ten2(14,"red")),
      tap("half10","Half of 10 = 5. Show half of 10 on the ten frame.",5,{color:"green"}),
      tap2("half16","Half of 16 = 8. Show half of 16.",8,"yellow"),
      tap2("half12","Jamil needs ½ of 12 eggs. Show the eggs he needs.",6,"orange"),
      vis(fill("cnt12","12 balls are halved into two equal groups. How many balls are in each group?","6"),V.counters([["blue",6],["blue",6]],6))
    ],"Half of 18 is 9. Half of 14 is 7. Half of 10 is 5. Half of 16 is 8. Half of 12 is 6: 6 + 6 = 12.")
  ];
  // New words Unit 11: Key words 11.1 (equal, half, halve, the same) + Glossary; half of → chữ số
  const NW11=[
    nw("Key words",`${GLOSS} · Key words: equal, half, halve, the same.`,[
      word("half","___: one of two equal parts","half","📖"),
      word("halve","___: to cut a whole into two equal parts","halve","📖"),
      word("whole","___: all the parts of something","whole","📖"),
      word("equal","The same as — these glasses contain an ___ amount of juice.","equal","📖"),
      word("frac","___: a part of a whole","fraction","📖"),
      word("part","___: a piece of a whole","part","📖")
    ],"half · halve · whole · equal · fraction · part."),
    nw("Halves and numbers","Learner's Book page 158 and Workbook pages 145–146 · Write the numbers in words.",[
      vis(word("h10","Half of 10 is ___. Write the number in words.","five"),V.ten(10,"green")),
      vis(word("h16","Half of 16 is ___. Write the number in words.","eight"),V.ten2(16,"yellow")),
      word("h20","Half of 20 is ___. Write the number in words.","ten","½"),
      word("w18","Write 18 in words.","eighteen","🔢"),
      word("w14","Write 14 in words.","fourteen","🔢"),
      order("ord","10 / of / is / Half / 5","Half of 10 is 5"),
      pic(sentence("sen","Here is ½ of a cake. Here is ½ of another cake. Do the two halves make a whole cake? Write a sentence.","No, they are halves of two different cakes.",["no different cakes","not whole cake"]),IMG("u11-cakes"))
    ],"five · eight · ten · eighteen · fourteen. “Half of 10 is 5.” “No, they are halves of two different cakes.”")
  ];
  // Cambridge practice Unit 11: half, whole, equal; nghe-viết; nối "Half of …" (LB 158, 162) ↔ chữ số; điền từ LB 158–159
  const CP11=[
    cp("Vocabulary Write","Learner's Book pages 159, 161 and Workbook page 147 · Look, copy, then listen and write it again.",[
      pic(v1("hfa","half"),IMG("u11-cakes")),v2("hfb","half"),
      pic(v1("wha","whole"),IMG("u11-wb-wholes")),v2("whb","whole"),
      pic(v1("eqa","equal"),IMG("u11-eggs")),v2("eqb","equal")
    ],"half · whole · equal."),
    cp("Listen and match","Learner's Book pages 158 and 162.",[
      lw("l14","fourteen",["14"]),
      lw("lhalve","halve"),
      match("m11","Use counters to find half of these numbers. Match each one to its answer.",[{label:"Half of 10"},{label:"Half of 8"},{label:"Half of 18"},{label:"Half of 4"}],["nine","two","five","four"],["five","four","nine","two"])
    ],"You hear fourteen (14) and halve. Half of 10 is five. Half of 8 is four. Half of 18 is nine. Half of 4 is two."),
    cp("Listen and fill in the blanks","Learner's Book pages 158–159 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","When you cut something into two parts and both are the same ___, each one is a half.","size"),
      fill("g2","You can also ___ numbers.","halve"),
      fill("g3","Half of 10 is ___.","5")
    ],"When you cut something into two parts and both are the same size, each one is a half. You can also halve numbers. Half of 10 is 5.",{wordBank:["size","halve","5","whole"],say:"When you cut something into two parts and both are the same size, each one is a half. You can also halve numbers. Half of 10 is 5."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u11",title:"Unit 11 · Fractions 2",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 11 · Learner's Book pp. 156–165 · Workbook pp. 144–155",
      groups:groupsOf([["Getting started","Unit 11",1],["11.1 Halves","Objects, sets, numbers",3],["Check your progress and Project 5","Fair fruit",2],["Workbook","Exercise 11.1",3],["New question types","Halves on ten-frames",1],["New words","Type the words",NW11.length],["Cambridge practice","Write, listen, match and fill",CP11.length]]),
      questions:[...U11,...NW11,...CP11],
      readings:[
        notes("notes-cam-s1-ma-u11",11,"Fractions (2)",[
          "New words: half, halve, whole, equal, fraction, part.",
          "fraction: a fraction is a part of a whole. This can be numbers or objects or sets of objects.",
          "half: when you cut something into two parts and both are the same size, each one is a half. We can write it as ½.",
          "whole: two halves of the same thing make a whole.",
          "equal: when you share equally between two, both sets have the same amount.",
          "halve: you can also halve numbers. Half of 10 is 5.",
          "Examples: half of a sandwich, half a jug of water, at half past 4 I go swimming.",
          "Tip: a full jug can be halved into 2 equal glasses of juice and then poured back into the jug to make the whole again."
        ],[
          "Worked example 1: a half is when there is the same in both parts of the whole. There are 4. There are 2 in each half. Half of 4 is 2.",
          "Exercise 11.1: half of 10 = 5 · half of 12 = 6 · half of 14 = 7 · half of 16 = 8 · half of 18 = 9 · half of 20 = 10.",
          "Exercise 11.1: a half and a half make a whole. Draw a ring around the halves that make a whole and count the rings."
        ]),
        ref("u11-intro","Fractions (2)","Learner's Book page 157",[IMG("u11-intro")],"A fraction is a part of a whole. This can be numbers or objects or sets of objects. You need to know about halves when sharing your sweets, your toys and even your pizza. A full jug can be halved into 2 equal glasses of juice and then poured back into the jug to make the whole again. You need to know about a half when telling the time."),
        ref("u11-halves","11.1 Halves","Learner's Book page 158",[IMG("u11-halves-intro")],"We need to know about wholes and halves for all sorts of different reasons. Half of a sandwich. Half a jug of water. At half past 4 I go swimming. You can also halve numbers. Half of 10 is 5."),
        ref("u11-we1","Worked example 1 · Colour one half of each shape","Learner's Book page 159",[IMG("u11-we1")],"Colour one half of each shape. Each shape is cut into two parts that are the same size, and one part is coloured."),
        ref("u11-wbwe1","Workbook worked example 1 · Half of 4","Workbook page 144",[IMG("u11-wb-we1")],"A half is when there is the same in both parts of the whole. Draw a ring around one half of these objects. There are 4. There are 2 in each half. Half of 4 is 2.")
      ]}
  });
  // ═════════ UNIT 12 · Measures (2) ═════════ (LB tr. 166–177 · WB tr. 156–169)
  // Ghi chú: cân, thước, nhiệt kế, bình đo luôn dùng ẢNH sách. Dạng linh động chỉ vẽ lại số khối lập phương (LB 169–170, WB 160).
  // Câu đố bình nước của nhà vua (LB 172): mũi tên C→kangaroo và B→cô bé là ví dụ in sẵn của sách (không phải chữ viết tay).
  const HLS=["heavier than","lighter than","the same as"],INSTR=["ruler","balance scales","measuring jug","thermometer"];
  const U12=[
    math("Getting started","Learner's Book page 166 · Getting started.",[
      pic(choice("heaviest","Draw a ring around the heaviest animal.",["the elephant","the spider"],"the elephant","🐘"),IMG("u12-gs-animals")),
      pic(fixed("shortest","Draw a ring around the shortest pencil.",["the 1st pencil","the 2nd pencil","the 3rd pencil","the 4th pencil"],"the 2nd pencil","✏️"),IMG("u12-gs-pencils")),
      pic(fixed("tallest","Draw a ring around the tallest tree.",["the 1st tree","the 2nd tree","the 3rd tree","the 4th tree"],"the 3rd tree","🌴"),IMG("u12-gs-trees"))
    ],"The elephant is the heaviest. The 2nd pencil is the shortest. The 3rd tree is the tallest.",{readingId:"u12-intro"}),
    math("Learner's Book 12.1 · Heavier and lighter",`${LB("169–170")} · Exercise 12.1.`,[
      pic(choice("shoe","Which is heavier, the shoe or the feather?",["the shoe","the feather"],"the shoe","👟"),IMG("u12-heavier-pairs")),
      pic(choice("brick","Which is heavier, the beach ball or the brick?",["the brick","the beach ball"],"the brick","🧱"),IMG("u12-heavier-pairs")),
      pic(select("cubes7","These 7 cubes are ___ these 5 cubes.",["heavier than","lighter than"],"heavier than","🧊"),IMG("u12-cubes-1")),
      pic(select("cubes3","These 3 cubes are ___ these 5 cubes.",["heavier than","lighter than"],"lighter than","🧊"),IMG("u12-cubes-2")),
      pic(select("cow","Look at the balance scales. The cow is ___ the horse.",HLS,"the same as","🐄"),IMG("u12-cow-horse")),
      pic(select("horse","The horse is ___ the rat.",HLS,"heavier than","🐎"),IMG("u12-horse-rat"))
    ],"The shoe is heavier than the feather; the brick is heavier than the ball. 7 cubes are heavier than 5 cubes; 3 cubes are lighter than 5 cubes. The scales balance, so the cow is the same as the horse. The horse's side goes down, so the horse is heavier than the rat.",{readingId:"u12-mass"}),
    math("Learner's Book 12.1 · Balance and capacity",`${LB("170, 172")}.`,[
      pic(fill("balance","To balance the scales you need the same mass on both sides. The car has the same mass as 4 cubes. The mug has the same mass as 7 cubes. How many cubes will balance the car and the mug?","11","⚖️"),IMG("u12-balance-cubes")),
      pic(choice("most1","Draw a ring around the object that holds the most in the first box.",["the big water bottle","the small bottle"],"the big water bottle","💧"),IMG("u12-hold-most")),
      pic(choice("most3","Which object holds the most in the last box?",["the saucepan","the ladle"],"the saucepan","🍲"),IMG("u12-hold-most")),
      pic(fixed("king","The kangaroo drinks the jugs that are full. The mouse has 3 empty jugs. The rabbit has 2 empty jugs. The king drinks more than the mouse but less than the girl. The girl drinks less than the kangaroo (join the girl to B). Does the king drink A, B, C, D or E?",["A","B","C","D","E"],"A","👑"),IMG("u12-king"))
    ],"4 cubes + 7 cubes = 11 cubes. The big water bottle and the saucepan hold the most. Kangaroo: C (all full). Mouse: D. Rabbit: E. Girl: B. So the king drinks A.",{readingId:"u12-mass"}),
    math("Learner's Book 12.2 · How do we measure?",`${LB("174–175")} · Exercise 12.2.`,[
      pic(fixed("ruler","Which ruler would be most helpful for measuring the length of a pencil?",["the 1st ruler (with numbers)","the 2nd ruler (lines, no numbers)","the 3rd ruler (no lines)"],"the 1st ruler (with numbers)","📏"),IMG("u12-rulers")),
      pic(select("th1","Look at the 1st thermometer. Is it hot, cold or warm?",["hot","cold","warm"],"hot","🌡️"),IMG("u12-thermometers")),
      pic(select("th2","Look at the 2nd thermometer. Is it hot, cold or warm?",["hot","cold","warm"],"cold","🌡️"),IMG("u12-thermometers")),
      pic(select("th3","Look at the 3rd thermometer. Is it hot, cold or warm?",["hot","cold","warm"],"warm","🌡️"),IMG("u12-thermometers")),
      pic(select("bottle","Which instrument would you use to measure the capacity of a bottle?",INSTR,"measuring jug","🍼"),IMG("u12-instruments")),
      pic(fixed("juice","Draw a ring around the jug containing the most juice.",["the 1st jug","the 2nd jug","the 3rd jug"],"the 1st jug","🧃"),IMG("u12-juice"))
    ],"The ruler with numbers is the most helpful. A high red line is hot, a low one is cold, a middle one is warm. Use a measuring jug for capacity. The 1st jug has the most juice.",{readingId:"u12-measure"}),
    math("Check your progress · Unit 12",`${LB("176–177")} · Check your progress.`,[
      select("eleph","The elephant is ___ the snake.",["heavier than","lighter than"],"heavier than","🐘"),
      select("flower","The flower is ___ the tree.",["heavier than","lighter than"],"lighter than","🌹"),
      pic(select("bucket","Join the object to the correct measuring instrument: the capacity of a bucket.",["ruler","balance scales","measuring jug"],"measuring jug","🪣"),IMG("u12-cyp-match")),
      pic(select("snake","The length of a snake.",["ruler","balance scales","measuring jug"],"ruler","🐍"),IMG("u12-cyp-match")),
      pic(select("flour","The mass of a bag of flour.",["ruler","balance scales","measuring jug"],"balance scales","⚖️"),IMG("u12-cyp-match"))
    ],"The elephant is heavier than the snake. The flower is lighter than the tree. Capacity: measuring jug. Length: ruler. Mass: balance scales."),
    math("Workbook 12.1 · Mass and capacity",`${WB("157–161")} · Exercise 12.1.`,[
      pic(choice("wbshoe","Draw a ring around the heavier object on the balance scale.",["the shoe","the small object"],"the shoe"),IMG("u12-wb-scale1")),
      pic(choice("wbbanana","Draw a ring around the heavier object.",["the banana","the feather"],"the banana","🍌"),IMG("u12-wb-scale2")),
      pic(choice("wbbook","Draw a ring around the heavier object.",["the book","the brush"],"the book","📘"),IMG("u12-wb-scale3")),
      pic(select("apple","Use heavier, lighter, balance. The apple is ___ than the pear.",["heavier","lighter"],"lighter","🍎"),IMG("u12-wb-apple-pear")),
      pic(select("pearlemon","The pear and the lemon ___.",["balance","are heavier","are lighter"],"balance","🍋"),IMG("u12-wb-pear-lemon")),
      pic(select("grapes","The grapes are ___ than the strawberry.",["heavier","lighter"],"heavier","🍇"),IMG("u12-wb-grapes")),
      pic(choice("glass","Use the clues to put the glasses in order. There is one glass which is left over. Is it full, half full or empty?",["full","half full","empty"],"full","🥛"),IMG("u12-wb-glasses"))
    ],"The heavier side goes down: the shoe, the banana and the book are heavier. The apple is lighter than the pear. The pear and the lemon balance. The grapes are heavier than the strawberry. The glass left over is the tall glass full of water.",{readingId:"u12-wbwe1"}),
    math("Workbook 12.2 · How do we measure?",`${WB("162–169")} · Exercise 12.2.`,[
      select("wblength","Which instrument would you use to measure length?",INSTR,"ruler","📏"),
      select("wbtemp","Which instrument would you use to measure temperature?",INSTR,"thermometer","🌡️"),
      pic(fixed("highest","Draw a ring around the thermometer that shows the highest temperature.",["the 1st","the 2nd","the 3rd","the 4th"],"the 1st","🌡️"),IMG("u12-wb-thermo-high")),
      pic(fixed("sun","Draw a ring around the thermometer that goes with the sun.",["the 1st","the 2nd","the 3rd"],"the 1st","☀️"),IMG("u12-wb-sun-row")),
      pic(fixed("snow","Draw a ring around the thermometer that goes with the snowman.",["the 1st","the 2nd","the 3rd"],"the 3rd","⛄"),IMG("u12-wb-snow-row")),
      select("bed","Which would you use to measure the length of a bed?",["ruler","metre stick"],"metre stick","🛏️"),
      select("pebble","Which would you use to measure the length of a pebble?",["ruler","metre stick"],"ruler","🪨"),
      select("giraffe","Which would you use to measure the height of a giraffe?",["ruler","metre stick"],"metre stick","🦒")
    ],"Length: ruler. Temperature: thermometer. The 1st thermometer is the highest; sun goes with the highest, the snowman with the lowest. A bed and a giraffe: metre stick. A pebble: ruler."),
    math("Cubes on the balance",`${NEW("169–170")} and Workbook page 160. Each cube has the same mass.`,[
      vis(choice("heavyrow","Which row of cubes is heavier?",["the 7 blue cubes","the 5 purple cubes"],"the 7 blue cubes","⚖️"),V.counters([["blue",7],["purple",5]],7)),
      vis(fill("carmug","The car = 4 cubes (red). The mug = 7 cubes (blue). How many cubes balance the car and the mug?","11"),V.counters([["red",4],["blue",7]],7)),
      vis(fill("halfapple","The apple has the same mass as 10 cubes. How many cubes will balance half an apple?","5"),V.ten(10,"gray")),
      vis(fill("twoapples","How many apples will balance 20 cubes?","2"),V.ten2(20,"gray"))
    ],"7 cubes are heavier than 5 cubes. 4 + 7 = 11 cubes. Half of 10 cubes is 5. 20 cubes = 10 + 10, so 2 apples.")
  ];
  // New words Unit 12: Glossary (heavy, light, capacity, mass, full, empty, thermometer, temperature, balance scales) + tranh
  const NW12=[
    nw("Key words",`${GLOSS} · Key words: capacity, empty, full, heavy, light, mass, temperature, thermometer.`,[
      word("heavy","Weighs a lot — an elephant is ___.","heavy","📖"),
      word("light","Weighs very little — a feather is ___.","light","📖"),
      word("cap","___: the amount that something can hold","capacity","📖"),
      word("mass","___: the quantity of matter in an object","mass","📖"),
      word("full","When an object cannot hold any more — this jug is ___ of juice.","full","📖"),
      word("empty","___: an object with nothing inside","empty","📖"),
      word("therm","___: an instrument used to measure temperature","thermometer","📖"),
      word("temp","___: a measured amount of heat","temperature","📖"),
      word("bal","___: an instrument used to measure mass","balance scales","📖")
    ],"heavy · light · capacity · mass · full · empty · thermometer · temperature · balance scales."),
    nw("Pictures and sentences","Learner's Book pages 166, 168, 174, 176.",[
      pic(word("eleph","Draw a ring around the heaviest animal. Write its name.","elephant","🐘"),IMG("u12-gs-animals")),
      pic(word("ruler","What is it? We use it to measure length. Write the word.","ruler","📏"),IMG("u12-rulers")),
      order("ord","the cube / heavier than / is / The shoe","The shoe is heavier than the cube"),
      sentence("sen","Write a sentence about the elephant and the snake. Use the word heavier.","The elephant is heavier than the snake.",["elephant heavier snake"])
    ],"elephant · ruler. “The shoe is heavier than the cube.” “The elephant is heavier than the snake.”")
  ];
  // Cambridge practice Unit 12: heavy, ruler, thermometer; nghe-viết; nối dụng cụ đo ↔ tên; điền từ LB 167
  const CP12=[
    cp("Vocabulary Write","Learner's Book pages 166 and 174 · Look, copy, then listen and write it again.",[
      pic(v1("hva","heavy"),IMG("u12-gs-animals")),v2("hvb","heavy"),
      pic(v1("rua","ruler"),IMG("u12-rulers")),v2("rub","ruler"),
      pic(v1("tha","thermometer"),IMG("u12-thermometers")),v2("thb","thermometer")
    ],"heavy (an elephant is heavy) · ruler · thermometer."),
    cp("Listen, look and match","Learner's Book pages 167–177.",[
      lw("lcap","capacity"),
      lw("llight","light"),
      match("m12","Look and match each picture to the instrument we use to measure.",[{img:IMG("u12-rulers")},{img:IMG("u12-thermometers")},{img:IMG("u12-balance-cubes")}],["balance scales","ruler","thermometer"],["ruler","thermometer","balance scales"])
    ],"You hear capacity and light. Length: ruler. Temperature: thermometer. Mass: balance scales."),
    cp("Listen and fill in the blanks","Learner's Book page 167 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","Mass looks at how ___ something is.","heavy"),
      fill("g2","Capacity looks at how much something can ___.","hold"),
      fill("g3","Temperature looks at how hot or ___ something is.","cold")
    ],"Mass looks at how heavy something is. Capacity looks at how much something can hold. Temperature looks at how hot or cold something is.",{wordBank:["heavy","hold","cold","long"],say:"Mass looks at how heavy something is. Capacity looks at how much something can hold. Temperature looks at how hot or cold something is."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u12",title:"Unit 12 · Measures 2",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 12 · Learner's Book pp. 166–177 · Workbook pp. 156–169",
      groups:groupsOf([["Getting started","Unit 12",1],["12.1 Mass and capacity","Heavier, lighter, balance",2],["12.2 How do we measure?","Ruler, thermometer, measuring jug",1],["Check your progress","Unit 12",1],["Workbook","Exercises 12.1–12.2",2],["New question types","Cubes on the balance",1],["New words","Type the words",NW12.length],["Cambridge practice","Write, listen, match and fill",CP12.length]]),
      questions:[...U12,...NW12,...CP12],
      readings:[
        notes("notes-cam-s1-ma-u12",12,"Measures (2)",[
          "New words: heavy, light, capacity, mass, full, empty, thermometer, temperature, balance scales, ruler.",
          "length: length looks at how long, short or high something is. It can also be used to measure distance.",
          "mass: mass looks at how heavy something is. The mass of an object never changes. The more mass an object has, the heavier it is.",
          "capacity: capacity looks at how much something can hold. It looks at the space inside a container.",
          "temperature: temperature looks at how hot or cold something is.",
          "Example: this jug can hold more water than the cup. It has a bigger capacity.",
          "balance: to balance the scales you need the same mass on both sides.",
          "Words: empty, nearly empty, nearly full, full. A nearly empty jug and a nearly full jug will make a full jug.",
          "thermometer: we use a thermometer to measure temperature: hot, warm, cold."
        ],[
          "Worked example 1: the saucepan holds more than the cup because it is bigger. The jug holds more than the glass. The flask holds more than the baby bottle.",
          "Exercise 12.1: the apple has the same mass as 10 cubes.",
          "Exercise 12.2: use a ruler for short things and a metre stick for long or tall things."
        ]),
        ref("u12-intro","Measures","Learner's Book page 167",[IMG("u12-intro")],"This unit is about measuring length, mass, capacity and temperature. We measure different things in different ways. Length looks at how long, short or high something is. It can also be used to measure distance. Mass looks at how heavy something is. The mass of an object never changes. Capacity looks at how much something can hold. It looks at the space inside a container. Temperature looks at how hot or cold something is."),
        ref("u12-mass","12.1 Mass and capacity","Learner's Book page 168",[IMG("u12-mass-capacity")],"The more mass an object has, the heavier it is. Capacity is how much an object can hold. This jug can hold more water than the cup. It has a bigger capacity. Worked example 1: Which is heavier? The shoe is heavier than the cube. The cube is lighter than the shoe."),
        ref("u12-measure","12.2 How do we measure?","Learner's Book page 173",[IMG("u12-measure-intro")],"You use mass and capacity when cooking, and temperature when baking. You use height and length when you buy new clothes or shoes. When you keep yourself warm or cool, you are using what you know about temperature. You need to know about weight when lifting heavy or light objects. This section explores how you measure each of these things."),
        ref("u12-wbwe1","Workbook worked example 1 · Which holds more?","Workbook page 156",[IMG("u12-wb-we1")],"Draw a ring around the container that holds more in each pair. The saucepan holds more than the cup because it is bigger. The jug holds more than the glass because it is bigger. The flask holds more than the baby bottle. It is much bigger.")
      ]}
  });
  // ═════════ UNIT 13 · Working with numbers to 20 ═════════ (LB tr. 178–202 · WB tr. 170–188)
  // Ghi chú: các câu mở ("chọn số từ mỗi vòng", "tự ghi cách đến 15/0", "tự đặt giá cho quả bóng", cửa hàng lớp) không chấm được → bỏ.
  const U13=[
    math("Getting started","Learner's Book page 178 · Getting started.",[
      pic(fill("pw16","Complete the part-whole diagram: 10 + 6 = ___","16","⚪"),IMG("u13-gs-pw")),
      pic(fill("pw3","10 − 7 = ___","3","⚪"),IMG("u13-gs-pw")),
      pic(fill("wall","Add and subtract to complete the wall. 10 = ___ + 4","6","🧱"),IMG("u13-gs-wall")),
      select("fewer912","Use the number line. 9 is ___ than 12.",["fewer","greater"],"fewer")
    ],"10 + 6 = 16 and 10 − 7 = 3. In the wall, 6 + 4 = 10. 9 is fewer than 12.",{readingId:"u13-intro"}),
    math("Learner's Book 13.1 · Addition by counting on",`${LB("180–185")} · Exercise 13.1.`,[
      fill("c134","Count on in ones. 13 + 4 = ___","17","➕"),
      fill("c97","9 + 7 = ___","16","➕"),
      pic(choice("erin","Here is Erin's number line. What calculation is she solving?",["14 + 5 = 19","14 + 6 = 20","15 + 5 = 20"],"14 + 5 = 19","📏"),IMG("u13-erin-add")),
      pic(choice("tomas","Here is Tomas' number line. What calculation is he solving?",["8 + 9 = 17","8 + 8 = 16","9 + 9 = 18"],"8 + 9 = 17","📏"),IMG("u13-tomas")),
      fill("j611","Draw and label one jump: 11 + 8 = ___","19","↪️"),
      fill("comp87","Use complements to 10 to help you add. 8 + 7 = ___","15","🔟"),
      fill("aliya","Aliya drew a jump of 3 and a jump of 2. She started from number 7. 7 + 3 + 2 = ___","12","🦘"),
      fill("equiv","Number facts on each side of the equals sign have the same value. 6 + 9 = 7 + ___","8","⚖️")
    ],"13 + 4 = 17. 9 + 7 = 16. Erin: 14 + 5 = 19. Tomas: 8 + 9 = 17. 11 + 8 = 19. 8 + 2 + 5 = 15. Aliya: 7 + 5 = 12. 6 + 9 = 7 + 8 = 15.",{readingId:"u13-we13"}),
    math("Learner's Book 13.2 · Subtraction by counting back",`${LB("188–193")} · Exercise 13.2.`,[
      choice("biscuits","There are 14 biscuits and 9 are eaten. Are there enough left for 6 people to have 1 each?",["No, there are only 5 left.","Yes, there are 6 left."],"No, there are only 5 left.","🍪"),
      fill("s134","Count back. 13 − 4 = ___","9","➖"),
      pic(choice("sammy","This is Sammy's number line. What calculation is he solving?",["17 − 6 = 11","17 − 5 = 12","16 − 6 = 10"],"17 − 6 = 11","📏"),IMG("u13-sammy")),
      pic(choice("erinsub","This is Erin's number line. What calculation is she solving?",["15 − 4 = 11","15 − 5 = 10","14 − 4 = 10"],"15 − 4 = 11","📏"),IMG("u13-erin-sub")),
      fill("s1914","Draw your jumps. 19 − 14 = ___","5"),
      fill("s137","13 − 7 = ___","6"),
      fill("diff","Find the difference. The difference between 8 and 11 is ___","3","↔️")
    ],"14 − 9 = 5, so there are not enough for 6 people. 13 − 4 = 9. Sammy: 17 − 6 = 11. Erin: 15 − 4 = 11. 19 − 14 = 5. 13 − 7 = 6. The difference between 8 and 11 is 3.",{readingId:"u13-we57"}),
    math("Learner's Book 13.3 · Word problems",`${LB("195–196")} · Exercise 13.3.`,[
      fill("z140","14 + 0 = ___","14","0️⃣"),
      fill("tin","There were 3 biscuits in the tin. Mum emptied a packet of 10 biscuits into the tin. How many biscuits are in the tin now?","13","🍪"),
      pic(fill("socks","There were 14 socks on the washing line. 5 socks blew away. How many socks are left on the washing line?","9","🧦"),IMG("u13-socks"))
    ],"Adding or subtracting 0 does not change the number: 14 + 0 = 14. 3 + 10 = 13 biscuits. 14 − 5 = 9 socks."),
    math("Learner's Book 13.4 · Money",`${LB("198–199")} · Exercise 13.4.`,[
      pic(select("coin20","Here are some made-up coins. Match each coin to its value. What is the value of the coin “Twenty”?",["1","2","5","10","20"],"20","🪙"),IMG("u13-coins")),
      pic(multi("silver","Sort these coins. Which coins are silver? Choose 3.",["Five","Ten","Twenty","One","Two"],["Five","Ten","Twenty"],"🪙"),IMG("u13-sort-coins"))
    ],"The coin “Twenty” has a value of 20. Silver coins: Five, Ten, Twenty. Not silver: One, Two.",{readingId:"u13-money"}),
    math("Check your progress · Unit 13",`${LB("201–202")} · Check your progress.`,[
      fill("cyp69","Add 6 and 9.","15","➕"),
      fill("cyp127","Subtract 7 from 12.","5","➖"),
      fill("cyp1713","Decompose the number you are subtracting. 17 − 13 = ___","4","➖"),
      fill("cookies","There were 16 cookies on a plate. 9 were eaten. How many cookies were left on the plate?","7","🍪")
    ],"6 + 9 = 15. 12 − 7 = 5. 17 − 13: subtract 10, then 3 → 4. 16 − 9 = 7 cookies."),
    math("Workbook 13.1 · Addition by counting on",`${WB("171–175")} · Exercise 13.1.`,[
      choice("zara","Zara regrouped 7 into 4 and 3. Which is another way to regroup 7?",["5 and 2","5 and 3","4 and 4"],"5 and 2","🔀"),
      fill("wb74","Show how to use complements to 10. 7 + 4 = 7 + 3 + ___","1"),
      fill("wb115","Draw and label one jump. 11 + 5 = ___","16"),
      fill("tomas20","Tomas drew a jump of 7 on the number line. His total was 20. ___ + 7 = 20","13","🦘")
    ],"7 = 5 + 2 = 6 + 1. 7 + 4 = 7 + 3 + 1 = 11. 11 + 5 = 16. 13 + 7 = 20.",{readingId:"u13-wbwe1"}),
    math("Workbook 13.2–13.4",`${WB("176–188")} · Exercises 13.2–13.4.`,[
      fill("wb176","Count back. 17 − 6 = ___","11","➖"),
      pic(choice("arun","Here is Arun's number line. What calculation was he solving?",["19 − 7 = 12","19 − 6 = 13","18 − 7 = 11"],"19 − 7 = 12","📏"),IMG("u13-wb-arun")),
      fill("sheep","There were 15 sheep in the field. 9 of them went into the barn. How many sheep were left in the field?","6","🐑"),
      fill("marcus","Marcus had 0 sweets. He ate 0. How many sweets did Marcus have left?","0","🍬"),
      multi("fewer10","Draw a line to show where each coin belongs. Which coins go in “Fewer than 10”? Choose 3.",["One","Two","Five","Ten","Twenty"],["One","Two","Five"],"🪙")
    ],"17 − 6 = 11. Arun: 19 − 7 = 12. 15 − 9 = 6 sheep. 0 − 0 = 0. One, Two and Five are fewer than 10; Ten and Twenty are 10 or greater.",{readingId:"u13-wbwe2"}),
    math("Doubles and ten-frames",`${NEW(196)} and Workbook pages 172, 183–185 · Complete the doubles table.`,[
      vis(fill("d4","Double 4 = ___","8"),V.table(["Number","0","1","2","3","4","5"],[["Double","0","2","4","6","?","10"]])),
      vis(fill("d7","Double ___ = 14","7"),V.table(["Number","6","7","8","9","10"],[["Double","12","14","16","?","20"]])),
      vis(fill("d9","Double 9 = ___","18"),V.table(["Number","6","7","8","9","10"],[["Double","12","14","16","?","20"]])),
      vis(fill("b85","8 + 5: I know that 8 + 2 = 10. I need to add ___ more.","3"),V.counters([["red",8],["blue",5]],10)),
      vis(fill("t85","8 + 5 = ___","13"),V.ten2(13,"red"))
    ],"Double 4 = 8. Double 7 = 14. Double 9 = 18. 8 + 5 = 8 + 2 + 3 = 13: one full ten frame and 3 more."),
    math("Coin patterns",`${NEWWB("187–188")}. Tomas made a pattern with some coins.`,[
      pickUnit("coinunit","Tap the coins of ONE pattern unit.",["text:1","text:10","text:1","text:10","text:1","text:10"],2),
      vis(choice("coinnext","What comes next in Tomas' pattern?",["1","10"],"1","➡️"),V.row(["text:1","text:10","text:1","text:10","text:1","text:10","?"])),
      vis(fill("coinrow","Design a coin worth the same as all of these 2 coins together. What is it worth?","20","🪙"),V.row(rep(["text:2"],10)))
    ],"The pattern unit is 1, 10. After 10 comes 1. Ten coins of 2: 2, 4, 6, … 20, so the new coin is worth 20.")
  ];
  // New words Unit 13: số ↔ chữ + Key words 13.1–13.4 / Glossary (add, subtract, double, total, coin, banknote, price, value, method)
  const NW13=[
    nw("Numbers and calculation words",`${GLOSS} and Learner's Book pages 180–196.`,[
      word("w17","Write 17 in words.","seventeen","🔢"),
      fill("n12","Write the number: twelve","12","🔢"),
      vis(word("w19","How many counters? Write the number in words.","nineteen"),V.ten2(19,"red")),
      word("add","___: put amounts together to find how many altogether","add","📖"),
      word("sub","___: take a number or amount from another number or amount","subtract","📖"),
      word("dbl","___: two lots of the same amount","double","📖"),
      word("tot","___: how many altogether","total","📖")
    ],"seventeen · 12 · nineteen · add · subtract · double · total."),
    nw("Money and method words",`${GLOSS} · Key words: banknote, coin, money, price, value, method.`,[
      word("coin","___: thin metal disc used as money","coin","📖"),
      word("note","___: paper or plastic notes used as money","banknote","📖"),
      word("price","___: how much you need to pay to buy an item","price","📖"),
      word("value","The amount marked on a coin or banknote is its ___.","value","📖"),
      word("meth","___: how you do something, for example counting on using a number line","method","📖"),
      order("ord","3 / complements to 10 / are / 7 and","7 and 3 are complements to 10"),
      sentence("sen","There were 16 cookies on a plate. 9 were eaten. Write a sentence: how many cookies were left?","There were 7 cookies left.",["7 cookies left","seven cookies left"])
    ],"coin · banknote · price · value · method. “7 and 3 are complements to 10.” 16 − 9 = 7: “There were 7 cookies left.”")
  ];
  // Cambridge practice Unit 13: seventeen, coin, number line; nghe-viết; nối number line của sách ↔ đáp số; điền từ LB 182–186
  const CP13=[
    cp("Vocabulary Write","Learner's Book pages 181–198 · Look, copy, then listen and write it again.",[
      vis(v1("s17a","seventeen"),V.ten2(17,"red")),v2("s17b","seventeen"),
      pic(v1("coa","coin"),IMG("u13-coins")),v2("cob","coin"),
      pic(v1("nla","number line"),IMG("u13-tomas")),v2("nlb","number line")
    ],"seventeen (17) · coin · number line."),
    cp("Listen, look and match","Learner's Book pages 181–192 and 201.",[
      lw("l11","eleven",["11"]),
      lw("lsub","subtract"),
      match("m13","Look at each number line. Match it to the answer.",[{img:IMG("u13-erin-add")},{img:IMG("u13-tomas")},{img:IMG("u13-sammy")},{label:"6 + 9"}],["seventeen","fifteen","nineteen","eleven"],["nineteen","seventeen","eleven","fifteen"])
    ],"You hear eleven (11) and subtract. Erin: 14 + 5 = nineteen. Tomas: 8 + 9 = seventeen. Sammy: 17 − 6 = eleven. 6 + 9 = fifteen."),
    cp("Listen and fill in the blanks","Learner's Book pages 182–186 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","7 and 3 are ___ to 10.","complements"),
      fill("g2","Drawing one ___ is quicker than drawing 7 jumps!","jump"),
      fill("g3","Number facts on each side of the equals sign have the same ___.","value")
    ],"7 and 3 are complements to 10. Drawing one jump is quicker than drawing 7 jumps! Number facts on each side of the equals sign have the same value.",{wordBank:["complements","jump","value","price"],say:"7 and 3 are complements to 10. Drawing one jump is quicker than drawing 7 jumps! Number facts on each side of the equals sign have the same value."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u13",title:"Unit 13 · Working with numbers to 20",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 13 · Learner's Book pp. 178–202 · Workbook pp. 170–188",
      groups:groupsOf([["Getting started","Unit 13",1],["13.1 Addition by counting on","Number line, complements to 10",1],["13.2 Subtraction by counting back","Decompose, difference",1],["13.3 Using the number line","Word problems",1],["13.4 Money","Coins and value",1],["Check your progress","Unit 13",1],["Workbook","Exercises 13.1–13.4",2],["New question types","Doubles, ten-frames, coin patterns",2],["New words","Type the words",NW13.length],["Cambridge practice","Write, listen, match and fill",CP13.length]]),
      questions:[...U13,...NW13,...CP13],
      readings:[
        notes("notes-cam-s1-ma-u13",13,"Working with numbers to 20",[
          "New words: add, subtract, double, total, coin, banknote, price, value, method.",
          "counting on: if you have 9 marbles and win 4, count on 4 from 9 to see that you have 13.",
          "Method 1: draw a ring around 11. Count on 6: 12, 13, 14, 15, 16, 17. 11 + 6 = 17.",
          "Method 2: draw 1 jump. Drawing one jump is quicker than drawing 7 jumps! 12 + 7 = 19.",
          "complement: 7 and 3 are complements to 10. Regroup 6 into 3 and 3. 7 + 6 = 13.",
          "Equals: number facts on each side of the equals sign have the same value. 6 + 9 = 7 + 8.",
          "counting back: count back 1, 2, 3, 4, 5, 6. 11 − 6 = 5.",
          "decompose: 18 is 10 + 8, so it is easy to jump back 10 to 8. Then subtract 3. 18 − 13 = 5.",
          "Example: 14 − 8: 8 is 4 and 4. First count back 4 to 10. Then use complements to 10. 14 − 8 = 6.",
          "word problem: problems are often in words. You can write a number sentence to help solve word problems.",
          "double: double 5 = 10. A double is two lots of something.",
          "money: we use money to buy things. Coins and banknotes have a value."
        ],[
          "Worked example 1: draw a ring around 8. I know that 8 + 2 = 10. I need to add 3 more. 8 + 5 = 13.",
          "Exercise 13.2: remember to split (decompose) the number you are subtracting into a ten and some ones.",
          "Worked example 2: I know 9 + 1 = 10, so 9 + 4 is a bit more than that. 9 + 4 = 13.",
          "Exercise 13.3: a double two domino has 2 + 2 spots, so 4 spots altogether."
        ]),
        ref("u13-intro","Working with numbers to 20","Learner's Book page 179",[IMG("u13-intro")],"There are different methods to add and subtract. You will use a number line to help you count on or back from any number. You will begin to explore money. You need to recognise what you have so that you can spend it on the things you want to buy."),
        ref("u13-we13","Worked examples 1–4 · Three ways to add","Learner's Book pages 180–186",[IMG("u13-we1"),IMG("u13-we2"),IMG("u13-we3"),IMG("u13-we4")],"11 + 6: draw a ring around 11. Count on 6. 12, 13, 14, 15, 16, 17. 11 + 6 = 17. 12 + 7: draw a ring around 12. Count on 1, 2, 3, 4, 5, 6, 7. Draw 1 jump. Drawing one jump is quicker than drawing 7 jumps! 12 + 7 = 19. 7 + 6: draw a ring around 7. 7 and 3 are complements to 10. Regroup 6 into 3 and 3. I have added 3. I need to add 3 more. That's another jump of 3. 7 + 6 = 13. 6 + 9 = 7 + 8: number facts on each side of the equals sign have the same value."),
        ref("u13-we57","Worked examples 5–7 · Subtraction","Learner's Book pages 189–192",[IMG("u13-we5"),IMG("u13-we6"),IMG("u13-we7")],"11 − 6: count back 1, 2, 3, 4, 5, 6. I drew a jump each time I counted. 11 − 6 = 5. I drew one jump of 6. 11 − 6 = 5. Both methods work. 18 − 13: 13 is 10 and 3. I counted back 3 first. 18 is 10 + 8, so it is easy to jump back 10 to 8. Then I subtracted 3. 18 − 13 = 5. Both methods work. 14 − 8: 8 is 4 and 4. First I counted back 4 to 10. Then I used complements to 10. 14 − 8 = 6."),
        ref("u13-money","13.4 Money","Learner's Book page 197",[IMG("u13-coins")],"We use money to buy things. You need to recognise which coins or banknotes you have so that you can spend them on the things you want to buy. Key words: banknote, coin, money, price, value. Silver coins in this circle. Not silver coins in the other circle."),
        ref("u13-wbwe1","Workbook worked example 1 · 8 + 5","Workbook page 172",[IMG("u13-wb-we1")],"8 + 5: draw a ring around 8. I know that 8 + 2 = 10. I can draw a jump of 2 from 8 to 10. I have added 2. I need to add 3 more. That's another jump of 3 from 10 to 13. 8 + 5 = 13."),
        ref("u13-wbwe2","Workbook worked example 2 · A word problem","Workbook page 182",[IMG("u13-wb-we2")],"There are 9 books on the shelf. Sofia put 4 more books on the shelf. How many books are on the shelf now? First there were 9, then 4 more. I need to add. I know 9 + 1 = 10, so 9 + 4 is a bit more than that. 9 + 4 = 13. I used the number line.")
      ]}
  });
  // ═════════ UNIT 14 · Statistics (2) ═════════ (LB tr. 203–220 · WB tr. 189–207)
  // Ghi chú: WB 192 Q5 (côn trùng biết bay – châu chấu gây tranh cãi), WB 198 Q1 (đếm đồ vật trong tranh phố – hình nhỏ, chồng nhau) → bỏ.
  // Dạng linh động: picgraph vẽ lại đúng số liệu sách (Sunshine hours LB 205; sao của Gulmira WB 191; hoa của Izabelle LB 215;
  // dữ liệu bữa ăn WB 195 đã đếm trên hình: breakfast 9 · lunch 5 · dinner 7; block graph màu WB 202: 2/5/6/3).
  const SUN=V.graph("Sunshine hours (☀️ = 1 hour of sunshine)",[["Friday","☀️",4],["Saturday","☀️",5],["Sunday","☀️",8]]);
  const STARS=V.graph("Stars Gulmira got this week",[["Monday","star:yellow",3],["Tuesday","star:yellow",1],["Wednesday","star:yellow",4],["Thursday","star:yellow",0],["Friday","star:yellow",2]],4);
  const FLOWERS=V.graph("Flowers Izabelle sold on Wednesday",[["rose","flower:red",5],["daisy","flower:white",6],["iris","flower:purple",4],["marigold","flower:orange",6],["daffodil","flower:yellow",9]]);
  const MEALS=V.graph("Class A: favourite mealtime",[["breakfast","🥚",9],["lunch","🥪",5],["dinner","🍝",7]]);
  const COLOURS=V.graph("Favourite colours (1 block = 1 child)",[["yellow","square:yellow",2],["red","square:red",5],["blue","square:blue",6],["green","square:green",3]]);
  const U14=[
    math("Getting started","Learner's Book page 203 · Getting started.",[
      pic(fill("frogs","How many frogs belong in the “Green frogs” circle?","3","🐸"),IMG("u14-gs-frogs"))
    ],"Only the green frogs belong in the circle. There are 3 green frogs.",{readingId:"u14-intro"}),
    math("Learner's Book 14.1 · Venn and Carroll diagrams",`${LB("207–208")} · Exercise 14.1.`,[
      pic(multi("water","Where would you put these animals in the Venn diagram? Which letters go inside “lives in water”? Choose 4.",["A","B","C","D","E","F","G","H"],["A","C","E","G"],"🌊"),IMG("u14-water")),
      pic(select("mostshoes","Sort the pairs of shoes into brown, black and red. Which colour has the most shoes?",["brown","black","red"],"black","👟"),IMG("u14-shoes")),
      pic(multi("wheels","Sort the toys using the Carroll diagram. Which toys go in “wheels”? Choose 4.",["the go-kart","the truck","the train","the car","the teddy bear","the ball","the bucket","the doll"],["the go-kart","the truck","the train","the car"],"🛞"),IMG("u14-toys")),
      select("odd15","Sort the numbers into odd and not odd. 15 goes in ___",["odd","not odd"],"odd"),
      select("odd20","20 goes in ___",["odd","not odd"],"not odd")
    ],"Lives in water: A starfish, C jellyfish, E shark, G fish. There are 2 pairs of black shoes (the most). Wheels: go-kart, truck, train, car. 15 is odd; 20 is not odd.",{readingId:"u14-we1"}),
    math("Learner's Book 14.1 · Pictograms",`${LB("209–210")}.`,[
      pic(fill("swim","This pictogram shows favourite sports. How many children chose swimming?","8","🏊"),IMG("u14-sports")),
      pic(select("fewestsport","Which sport did the fewest children choose?",["swimming","riding a horse","archery","running"],"running","🏃"),IMG("u14-sports")),
      pic(fill("fewer4","This Venn diagram shows how shapes have been sorted. How many shapes have fewer than 4 sides?","3","🔺"),IMG("u14-venn-shapes")),
      pic(fill("outside","How many shapes are outside the circle?","6","⬛"),IMG("u14-venn-shapes"))
    ],"Swimming 8, riding a horse 5, archery 6, running 4: running is the least popular. 3 triangles have fewer than 4 sides; 6 shapes are outside the circle, so more shapes have 4 sides.",{readingId:"u14-picto"}),
    math("Learner's Book 14.2 · Tables and block graphs",`${LB("214–216")} · Exercise 14.2.`,[
      vis(fill("chocmon","How many chocolate ice creams did Sandeep sell on Monday?","8","🍫"),V.table(["Flavour","Monday","Tuesday"],[["chocolate","8","4"],["vanilla","5","8"],["strawberry","12","6"]])),
      vis(fill("vanall","How many vanilla ice creams did he sell all together?","13","🍦"),V.table(["Flavour","Monday","Tuesday"],[["chocolate","8","4"],["vanilla","5","8"],["strawberry","12","6"]])),
      pic(fill("daisies","Count the flowers in each row. How many daisies (white flowers) did Izabelle sell?","6","🌼"),IMG("u14-flowers")),
      pic(select("mostflower","Draw a ring around the flower that sold the most.",["rose","daisy","iris","marigold","daffodil"],"daffodil","🌻"),IMG("u14-flowers")),
      pic(fill("monkeys","This block diagram shows people's favourite animals in the zoo. How many people chose the monkey?","6","🐒"),IMG("u14-zoo-block")),
      pic(fill("elephants","How many people chose the elephant?","3","🐘"),IMG("u14-zoo-block"))
    ],"Chocolate on Monday: 8. Vanilla: 5 + 8 = 13. Izabelle sold 6 daisies; the daffodil sold the most (9). Zoo: zebra 4, tiger 5, monkey 6, elephant 3.",{readingId:"u14-lists"}),
    math("Learner's Book 14.2 · Block graphs and spinners",`${LB("217–218")}.`,[
      pic(fill("fish","The pet shop has some animals for sale. How many fish are there?","6","🐟"),IMG("u14-pets")),
      pic(fill("rabbits","How many rabbits are there?","4","🐇"),IMG("u14-pets")),
      pic(choice("spin1","Spin the spinner twice and add the 2 numbers together. Why did number 1 not have any blocks filled in?",["The smallest total of two spins is 1 + 1 = 2.","Nobody spun the number 1."],"The smallest total of two spins is 1 + 1 = 2.","🎯"),IMG("u14-spinner"))
    ],"Pets: rabbit 4, fish 6, chick 3, bird 5. The smallest number on the spinner is 1, so the smallest total is 1 + 1 = 2. A total of 1 is impossible."),
    math("Check your progress · Unit 14",`${LB("219–220")} · Check your progress.`,[
      pic(fill("white","Each sock = 1 learner. ___ children wore white socks.","8","🧦"),IMG("u14-cyp-socks")),
      pic(fill("blue","___ children wore blue socks.","4","🧦"),IMG("u14-cyp-socks")),
      pic(fill("morewhite","___ more children wore white socks than blue socks.","4","🧦"),IMG("u14-cyp-socks")),
      pic(select("popular","___ was the most popular colour of socks.",["white","blue","red"],"white","🧦"),IMG("u14-cyp-socks")),
      pic(select("mostcolour","This block graph shows the favourite colours of 14 children. Most children like:",["red","green","blue","yellow"],"blue","🎨"),IMG("u14-cyp-colours")),
      pic(fill("likered","How many children like red?","4","🟥"),IMG("u14-cyp-colours"))
    ],"White 8, blue 4, red 5: 4 more white than blue; white was the most popular. Colours: red 4, green 3, blue 5, yellow 2 (14 children): most like blue."),
    math("Workbook 14.1 · Pictograms, Venn and Carroll diagrams",`${WB("190–193")} · Exercise 14.1.`,[
      pic(fill("sofiamonkeys","Sofia went to visit the zoo. Sofia saw ___ monkeys.","6","🐒"),IMG("u14-wb-zoo")),
      pic(fill("sofiaall","How many animals did Sofia see altogether?","18","🦁"),IMG("u14-wb-zoo")),
      multi("less10","Put the numbers 5, 11, 4, 15, 12, 14, 2, 7, 16 into the Carroll diagram. Which numbers go in “less than 10”? Choose 4.",["5","11","4","15","12","14","2","7","16"],["5","4","2","7"],"🎈"),
      pic(multi("cannotfly","Sort the animals into the Venn diagram. Which animals go in “cannot fly”? Choose 3.",["ostrich","crab","penguin","duck","ladybird","eagle"],["ostrich","crab","penguin"],"🐧"),IMG("u14-wb-venn-fly")),
      pic(fill("beverly","How many more birds did Beverly see than Chan?","4","🐦"),IMG("u14-wb-birds")),
      pic(fill("oddtotal","Add the birds from 2 children to make an odd total. What is the highest odd total of birds?","13","🐦"),IMG("u14-wb-birds"))
    ],"Tigers 3, penguins 5, elephants 4, monkeys 6: 18 animals. Less than 10: 5, 4, 2, 7. Cannot fly: ostrich, crab, penguin. Lola 7, Chan 2, Beverly 6, Jim 4: Beverly saw 4 more than Chan; Lola + Beverly = 13 is the highest odd total.",{readingId:"u14-wbwe1"}),
    math("Workbook 14.2 · Lists, tables and block graphs",`${WB("199–205")} · Exercise 14.2.`,[
      pic(fill("mint","How many people like mint ice cream?","5","🍦"),IMG("u14-wb-icecream")),
      pic(fill("strawb","How many people like strawberry ice cream?","2","🍓"),IMG("u14-wb-icecream")),
      pic(fill("lunch","Favourite mealtime: how many people like lunch?","6","🥪"),IMG("u14-wb-mealtime")),
      choice("fewestfruit","Use the clues: 2 more children like bananas than apples. 1 fewer child likes apples than pineapples. 5 children like bananas. The same number of children like kiwis and mangoes. 8 children like kiwis. Which fruit do the fewest children like?",["apples","bananas","pineapples","kiwis","mangoes"],"apples","🍎"),
      pic(fixed("whichblock","Which block diagram matches the pictogram “Animals at the zoo”?",["a","b","c"],"c","📊"),IMG("u14-wb-which-block"))
    ],"Ice cream: chocolate 5, vanilla 4, strawberry 2, mint 5. Mealtime: breakfast 4, lunch 6, dinner 2. Bananas 5, apples 3, pineapples 4, kiwis 8, mangoes 8: apples is the fewest. Zoo: giraffe 3, lion 4, rhino 2, elephant 3, monkey 6 → block diagram c.",{readingId:"u14-wbwe2"}),
    math("Pictograms",`${NEW("205, 215")} and Workbook page 191.`,[
      vis(fill("sunmore","How many more hours of sunshine were there on Sunday than on Friday?","4","☀️"),SUN),
      vis(select("stmost","On which day did Gulmira get the most stars?",["Monday","Tuesday","Wednesday","Thursday","Friday"],"Wednesday","⭐"),STARS),
      vis(choice("stsame","On Monday Gulmira got 3 stars. Which other 2 days make the same total of stars as Monday?",["Tuesday and Friday","Wednesday and Thursday","Tuesday and Wednesday"],"Tuesday and Friday","⭐"),STARS),
      vis(fill("flall","How many flowers did Izabelle sell on Wednesday altogether?","30","💐"),FLOWERS)
    ],"Sunshine: Friday 4, Saturday 5, Sunday 8 → 4 more on Sunday. Gulmira: Mon 3, Tue 1, Wed 4, Thu 0, Fri 2 → Wednesday is the most; 1 + 2 = 3. Flowers: 5 + 6 + 4 + 6 + 9 = 30."),
    math("Show the data",`${NEWWB("195, 202")}. A teacher asks Class A to pick their favourite mealtime; children say their favourite colour.`,[
      vis(fill("brk","How many children picked breakfast?","9","🥚"),MEALS),
      vis(fill("brklunch","How many more children picked breakfast than lunch?","4","🍽️"),MEALS),
      vis(fill("colall","2 children like yellow, 5 like red, 6 like blue and 3 like green. How many children are there altogether?","16","🎨"),COLOURS)
    ],"Breakfast 9, lunch 5, dinner 7: 4 more chose breakfast than lunch. 2 + 5 + 6 + 3 = 16 children.")
  ];
  // New words Unit 14: Key words 14.1–14.2 / Glossary + đọc biểu đồ màu (COLOURS)
  const NW14=[
    nw("Key words",`${GLOSS} · Key words: Carroll diagram, data, label, pictogram, title, block graph, list, table.`,[
      word("picto","___: a graph that is made using pictures, each picture represents the same amount of something","pictogram","📖"),
      word("block","___: a graph that is made using blocks, each block represents the same amount of something","block graph","📖"),
      word("title","___: the name of a graph, chart, diagram or book","title","📖"),
      word("table","___: an arrangement of facts and numbers in rows or blocks","table","📖"),
      word("list","___: more than one object written in an order","list","📖"),
      word("carroll","___: a diagram that sorts objects into two groups","Carroll diagram","📖"),
      word("label","___: writing showing what something is","label","📖"),
      word("sort","___: to arrange a group in a special way","sort","📖")
    ],"pictogram · block graph · title · table · list · Carroll diagram · label · sort."),
    nw("Read the graph","Workbook pages 189, 202 and Learner's Book page 219.",[
      vis(word("most","Which colour do most children like? Write the colour.","blue"),COLOURS),
      vis(word("fewest","Which colour do the fewest children like? Write the colour.","yellow"),COLOURS),
      vis(word("six","How many children like blue? Write the number in words.","six"),COLOURS),
      order("ord","than ducks / more / There are / chickens","There are more chickens than ducks"),
      pic(sentence("sen","Look at the sock pictogram. Write a sentence about the white socks. Use the word most.","White was the most popular colour of socks.",["white most"]),IMG("u14-cyp-socks"))
    ],"blue · yellow · six. “There are more chickens than ducks.” “White was the most popular colour of socks.”")
  ];
  // Cambridge practice Unit 14: pictogram, block graph, Venn diagram; nghe-viết; nối biểu đồ ↔ tên; điền từ LB 205, 213
  const CP14=[
    cp("Vocabulary Write","Learner's Book pages 209–216 · Look, copy, then listen and write it again.",[
      pic(v1("pga","pictogram"),IMG("u14-sports")),v2("pgb","pictogram"),
      pic(v1("bga","block graph"),IMG("u14-zoo-block")),v2("bgb","block graph"),
      pic(v1("vda","Venn diagram"),IMG("u14-venn-shapes")),v2("vdb","Venn diagram")
    ],"pictogram · block graph · Venn diagram."),
    cp("Listen, look and match","Learner's Book pages 205–216.",[
      lw("ltitle","title"),
      lw("ldata","data"),
      match("m14","Look and match each picture to its name.",[{img:IMG("u14-zoo-block")},{img:IMG("u14-venn-shapes")},{img:IMG("u14-sports")}],["pictogram","block graph","Venn diagram"],["block graph","Venn diagram","pictogram"])
    ],"You hear title and data. Blocks: block graph. Circle for sorting: Venn diagram. Pictures in rows: pictogram."),
    cp("Listen and fill in the blanks","Learner's Book pages 205 and 213 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","A pictogram is a chart that uses ___ to show data.","pictures"),
      fill("g2","A pictogram must have a ___ to show what each picture means.","title"),
      fill("g3","A block graph uses 1 ___ for each object or answer.","block")
    ],"A pictogram is a chart that uses pictures to show data. A pictogram must have a title to show what each picture means. A block graph uses 1 block for each object or answer.",{wordBank:["pictures","title","block","list"],say:"A pictogram is a chart that uses pictures to show data. A pictogram must have a title to show what each picture means. A block graph uses 1 block for each object or answer."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u14",title:"Unit 14 · Statistics 2",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 14 · Learner's Book pp. 203–220 · Workbook pp. 189–207",
      groups:groupsOf([["Getting started","Unit 14",1],["14.1 Venn diagrams, Carroll diagrams and pictograms","Learner's Book",2],["14.2 Lists, tables and block graphs","Learner's Book",2],["Check your progress","Unit 14",1],["Workbook","Exercises 14.1–14.2",2],["New question types","Pictograms",2],["New words","Type the words",NW14.length],["Cambridge practice","Write, listen, match and fill",CP14.length]]),
      questions:[...U14,...NW14,...CP14],
      readings:[
        notes("notes-cam-s1-ma-u14",14,"Statistics (2)",[
          "New words: pictogram, block graph, title, table, list, Carroll diagram, label, sort.",
          "pictogram: a pictogram is a chart that uses pictures to show data. Pictograms use columns or rows of pictures to show the numbers involved.",
          "title: a pictogram must have a title to show what each picture means.",
          "Carroll diagram: a Carroll diagram is used to organise data using a set of rules. Example: has legs and arms / does not have legs and arms.",
          "Venn diagram: I will put all of the red things in the circle. The rest belong around the outside of the circle.",
          "list: we often use lists to remind ourselves about things we need to buy at the shops. A list has a heading to tell you what the list is about.",
          "table: a table is a way of showing data using rows and columns.",
          "block graph: a block graph uses 1 block for each object or answer. It is an easy way to find the most, the least, less, more or the same.",
          "Words: more, less/fewer, most and least/fewest."
        ],[
          "Worked example 1: there are 5 chickens and 3 ducks. 5 is more than 3. To find out how many animals there are altogether, count all the animals in the pictogram: 13.",
          "Worked example 2: look in all the shapes for mice that are the same and count them, or look for one type of mouse in each field, then add the numbers together.",
          "Tip: 1 picture = 1 animal."
        ]),
        ref("u14-intro","Statistics (2)","Learner's Book page 204",[IMG("u14-intro")],"How do we know how many of each sweet is sold? What would be the best way to record the sales? How do we know the favourite thing to buy? How could we find out? This unit will show you different ways to sort and show data so that you can choose the best way when you have collected information. You will revisit Venn diagrams and will learn about pictograms, Carroll diagrams, lists, tables and block graphs."),
        ref("u14-picto","Pictograms and Carroll diagrams","Learner's Book page 205",[IMG("u14-pictogram-intro")],"A pictogram is a chart that uses pictures to show data. Pictograms use columns or rows of pictures to show the numbers involved. A pictogram must have a title to show what each picture means. A Carroll diagram is used to organise data using a set of rules. For example, you can sort a set of shapes into shapes with curved sides and shapes with straight sides."),
        ref("u14-we1","Worked example 1 · Red things in a Venn diagram","Learner's Book page 206",[IMG("u14-we1")],"Where would you put the fruit and vegetables in this Venn diagram? Write the letters in the correct place on the diagram. I will put all of the red things in the circle. The rest belong around the outside of the circle."),
        ref("u14-lists","Lists, tables and block graphs","Learner's Book page 213",[IMG("u14-lists-intro")],"We use lists and tables to show images rather than use lots of words. We often use lists to remind ourselves about things we need to buy at the shops. A list has a heading to tell you what the list is about. A table is a way of showing data using rows and columns. A block graph uses 1 block for each object or answer. It is an easy way to find the most, the least, less, more or the same when using data."),
        ref("u14-wbwe1","Workbook worked example 1 · Farmer Jon's animals","Workbook page 189",[IMG("u14-wb-we1")],"Farmer Jon has some animals. There are 4 goats. There are 5 chickens. Are there more chickens or ducks? How many animals are there altogether? There are 5 chickens and 3 ducks. 5 is more than 3. There are more chickens than ducks. There are 13 animals altogether. To find out how many animals there are altogether, I counted all the animals in the pictogram."),
        ref("u14-wbwe2","Workbook worked example 2 · Counting mice","Workbook pages 196–197",[IMG("u14-wb-we2")],"In the pictures, some mice are looking to the right. Some mice are looking to the left. Some mice are smiling. Some mice are holding their arms out. How can we find out how many there are of each type of mouse? We can look in all the shapes for mice that are the same and count them. Or we can look for one type of mouse and see how many are in each field. Then we can add the numbers together.")
      ]}
  });
  // ═════════ UNIT 15 · Time (2) ═════════ (LB tr. 221–229 · WB tr. 208–215)
  // Ghi chú: mọi đồng hồ dùng ẢNH sách (cắt riêng từng đồng hồ); giờ đã đọc kỹ bằng lưới vạch giờ/nửa giờ.
  // CYP LB 228 (nối đồng hồ): 1 rưỡi ↔ 1 rưỡi, 7 giờ ↔ 7 giờ, 7 rưỡi ↔ 7 rưỡi, 12 rưỡi ↔ 12 rưỡi → hỏi từng đồng hồ một kim.
  // WB 215 Q14 (đồng hồ "hỏng") có nhiều cách giải thích → bỏ.
  const DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const clock=(id,label,img,answer,others)=>pic(choice(id,label,[answer,...others],answer,"🕒"),IMG(img));
  const U15=[
    math("Getting started","Learner's Book page 221 · Getting started.",[
      pic(multi("gsdays","All the days of the week have ‘day’ at the end of their name. Which of these words are days of the week? Choose 3.",["Tuesday","Holiday","Friday","Bedtime","Monday","Afternoon","Minute"],["Tuesday","Friday","Monday"],"📅"),IMG("u15-gs-days")),
      clock("gsa","What time is it?","u15-gs-clock-a","half past 10",["10 o'clock","half past 11"]),
      clock("gsb","What time is it?","u15-gs-clock-b","9 o'clock",["12 o'clock","half past 9"])
    ],"Days of the week end with ‘day’: Tuesday, Friday, Monday (Holiday is not a day of the week). The clocks show half past 10 and 9 o'clock.",{readingId:"u15-intro"}),
    math("Learner's Book 15.1 · What time is it?",`${LB(224)} · Exercise 15.1 questions 1–2.`,[
      clock("c1a","What time is it? Write the time in words.","u15-clock-a","12 o'clock",["half past 12","6 o'clock"]),
      clock("c1b","What time is it?","u15-clock-b","half past 10",["half past 11","10 o'clock"]),
      clock("c1c","What time is it?","u15-clock-c","half past 5",["half past 6","6 o'clock"]),
      clock("c2a","This clock only has one hand. What time is it?","u15-onehand-a","half past 4",["4 o'clock","5 o'clock"]),
      clock("c2b","This clock only has one hand. What time is it?","u15-onehand-b","8 o'clock",["half past 8","half past 7"]),
      clock("c2c","This clock only has one hand. What time is it?","u15-onehand-c","half past 7",["7 o'clock","8 o'clock"])
    ],"12 o'clock · half past 10 · half past 5. One hand is an hour hand: halfway between 4 and 5 is half past 4; pointing at 8 is 8 o'clock; halfway between 7 and 8 is half past 7."),
    math("Learner's Book 15.1 · Days of the week",`${LB(225)} · Exercise 15.1 questions 3–4. Use the days of the week wheel.`,[
      pic(select("tomorrow","Today is Monday. What day will it be tomorrow?",DAYS,"Tuesday"),IMG("u15-days-wheel")),
      pic(select("yestfri","Today is Friday. What day was it yesterday?",DAYS,"Thursday"),IMG("u15-days-wheel")),
      pic(select("thu2","Today is Thursday. What day will it be in 2 days' time?",DAYS,"Saturday"),IMG("u15-days-wheel")),
      fill("week7","There are ___ days in a week.","7","📅"),
      multi("sdays","Two days of the week begin with S. They are … Choose 2.",["Saturday","Sunday","Tuesday","Thursday"],["Saturday","Sunday"],"🔤")
    ],"Monday → tomorrow is Tuesday. Friday → yesterday was Thursday. Thursday → in 2 days it is Saturday. There are 7 days in a week. Saturday and Sunday begin with S."),
    math("Learner's Book 15.1 · Months of the year",`${LB("225–226")} · Exercise 15.1 questions 5–6.`,[
      pic(select("april","It is April. Which month will it be next?",MONTHS,"May","🗓️"),IMG("u15-months-wheel")),
      select("feb","It is February. What is the next month?",MONTHS,"March","🗓️"),
      select("aug","It is August. Which month was it last month?",MONTHS,"July","🗓️"),
      fill("months12","There are ___ months in a year.","12","🗓️"),
      multi("amonths","Two months begin with the letter A. They are … Choose 2.",["April","August","March","May"],["April","August"],"🔤")
    ],"After April comes May. After February comes March. The month before August is July. There are 12 months in a year. April and August begin with A.",{readingId:"u15-we1"}),
    math("Check your progress · Unit 15",`${LB("228–229")} · Check your progress.`,[
      clock("cyp3","Match the times that are the same. What time does this one-hand clock show?","u15-cyp-clock-3","7 o'clock",["half past 7","half past 6"]),
      clock("cyp4","What time does this one-hand clock show?","u15-cyp-clock-4","half past 1",["1 o'clock","2 o'clock"]),
      clock("cyp7","What time does this one-hand clock show?","u15-cyp-clock-7","half past 12",["12 o'clock","1 o'clock"]),
      select("tueyest","Today is Tuesday. Yesterday was ___",DAYS,"Monday"),
      select("tuetom","Today is Tuesday. Tomorrow will be ___",DAYS,"Wednesday"),
      pic(multi("find12","Here are the days of the week and the months of the year. Which of these are months? Choose 3.",["July","November","March","Sunday","Thursday","Friday"],["July","November","March"],"🗓️"),IMG("u15-cyp-words"))
    ],"The one-hand clocks show 7 o'clock, half past 1 and half past 12 (they match the two-hand clocks). Tuesday: yesterday was Monday, tomorrow will be Wednesday. July, November and March are months."),
    math("Workbook 15.1 · Clocks",`${WB("208–212, 215")} · Exercise 15.1.`,[
      clock("wba","What time is it?","u15-wb-clock-a","10 o'clock",["12 o'clock","half past 10"]),
      clock("wbb","What time is it?","u15-wb-clock-b","half past 4",["4 o'clock","half past 5"]),
      clock("wbc","What time is it?","u15-wb-clock-c","half past 7",["7 o'clock","half past 6"]),
      clock("wb1","These clocks only have one hand. What time is it?","u15-wb-onehand-1","half past 8",["9 o'clock","8 o'clock"]),
      clock("wb5","What time is it?","u15-wb-onehand-5","half past 12",["12 o'clock","1 o'clock"]),
      pic(choice("six","When there is only one hand on the clock, it is an hour hand. Tick the speech bubble that is correct.",["The hand is pointing to the 6, so it must be 6 o'clock.","The hand is pointing to the 6, so it must be half past 6."],"The hand is pointing to the 6, so it must be 6 o'clock.","💬"),IMG("u15-wb-six"))
    ],"10 o'clock · half past 4 · half past 7. The one hand is halfway between 8 and 9: half past 8; halfway between 12 and 1: half past 12. A one hand pointing to the 6 is 6 o'clock.",{readingId:"u15-wbwe1"}),
    math("Workbook 15.1 · Days and months",`${WB("211–214")} · Exercise 15.1.`,[
      select("afterwed","The day after Wednesday is ___",DAYS,"Thursday"),
      select("fday","Only one day begins with F. It is ___",DAYS,"Friday"),
      pic(select("ago2","Today is Thursday. What day was it 2 days ago?",DAYS,"Tuesday"),IMG("u15-wb-thursday")),
      fill("again","Today is Thursday. How many days until it is Thursday again?","7","🔁"),
      select("milo","Today is Thursday. Milo goes on holiday in 9 days' time. What day of the week does Milo go on holiday?",DAYS,"Saturday","🧳"),
      select("june13","It is June. What month will it be in 13 months' time?",MONTHS,"July","🗓️"),
      select("ohday","Only one day of the week has an o in its name. It is ___",DAYS,"Monday","🔤")
    ],"Wednesday → Thursday. Friday begins with F. 2 days before Thursday is Tuesday. 7 days later it is Thursday again; 9 days = 7 + 2, so Saturday. 12 months later it is June again, 13 months is July. Monday has an o.",{readingId:"u15-wbwe2"}),
    math("Days and months in order",`${NEW("223, 225")} · The days of the week and the months of the year always come in the same order.`,[
      vis(select("rowday","What day is missing?",DAYS,"Thursday","📅"),V.row(["text:Monday","text:Tuesday","text:Wednesday","?","text:Friday"])),
      vis(select("rowmonth","What month comes next?",MONTHS,"October","🗓️"),V.row(["text:July","text:August","text:September","?"])),
      vis(select("tabyest","Complete the table.",DAYS,"Thursday","📅"),V.table(["yesterday","today","tomorrow"],[["?","Friday","Saturday"]])),
      vis(select("tabmonth","Complete the table.",MONTHS,"May","🗓️"),V.table(["last month","this month","next month"],[["?","June","July"]]))
    ],"Monday, Tuesday, Wednesday, Thursday, Friday. July, August, September, October. Today Friday: yesterday Thursday. This month June: last month May.")
  ];
  // New words Unit 15: o'clock / half past theo đồng hồ sách + Key words (month, tomorrow, year, yesterday) + Glossary
  const NW15=[
    nw("Clocks",`${GLOSS} and Learner's Book page 224.`,[
      pic(word("oc","What time is it? It is 12 ___.","o'clock","🕛",["oclock","o clock"]),IMG("u15-clock-a")),
      pic(word("hp","This clock has one hand. It is ___ 4.","half past","🕓"),IMG("u15-onehand-a")),
      word("hour","___: 60 minutes","hour","📖"),
      word("min","___: a short amount of time","minute","📖"),
      word("clock","___: an object that shows the time","clock","📖"),
      word("hands","A clock has two ___ which show the time, an hour hand and a minute hand.","hands","📖")
    ],"o'clock · half past · hour · minute · clock · hands."),
    nw("Days and months",`${GLOSS} · Key words: month, tomorrow, year, yesterday.`,[
      word("month","___: one of the 12 parts of the year","month","📖"),
      word("week","___: seven days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday","week","📖"),
      word("year","___: 12 months","year","📖"),
      word("yest","___: the day before today","yesterday","📖"),
      word("tom","___: the day following today","tomorrow","📖"),
      word("tue","Today is Monday. Tomorrow is ___.","Tuesday","📅"),
      word("may","It is April. The next month is ___.","May","🗓️"),
      order("ord","May / will be / The next month","The next month will be May"),
      sentence("sen","Today is Friday. Write a sentence about tomorrow.","Tomorrow will be Saturday.",["tomorrow Saturday"])
    ],"month · week · year · yesterday · tomorrow · Tuesday · May. “The next month will be May.” “Tomorrow will be Saturday.”")
  ];
  // Cambridge practice Unit 15: o'clock, half past, month; nghe-viết ngày/tháng; nối đồng hồ sách ↔ giờ; điền từ LB 223, WB 209
  const CP15=[
    cp("Vocabulary Write","Learner's Book pages 223–225 · Look, copy, then listen and write it again.",[
      pic(v1("oca","o'clock"),IMG("u15-clock-a")),{...v2("ocb","o'clock"),answer:["o'clock","oclock","o clock"]},
      pic(v1("hpa","half past"),IMG("u15-onehand-a")),v2("hpb","half past"),
      pic(v1("moa","month"),IMG("u15-months-wheel")),v2("mob","month")
    ],"o'clock · half past · month."),
    cp("Listen, look and match","Learner's Book pages 223–224.",[
      lw("lwed","Wednesday"),
      lw("lfeb","February"),
      match("m15","Look at each clock. Match it to the time.",[{img:IMG("u15-clock-a")},{img:IMG("u15-clock-b")},{img:IMG("u15-onehand-b")},{img:IMG("u15-onehand-c")}],["half past 7","8 o'clock","12 o'clock","half past 10"],["12 o'clock","half past 10","8 o'clock","half past 7"])
    ],"You hear Wednesday and February. The clocks show 12 o'clock, half past 10, 8 o'clock (one hand on 8) and half past 7 (one hand between 7 and 8)."),
    cp("Listen and fill in the blanks","Learner's Book page 223 and Workbook page 209 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","Many years ago, clocks only had one ___.","hand"),
      fill("g2","The days of the week and the months of the year always come in the same ___, just like numbers.","order"),
      fill("g3","When there is only one hand, it is an ___ hand.","hour")
    ],"Many years ago, clocks only had one hand. The days of the week and the months of the year always come in the same order, just like numbers. When there is only one hand, it is an hour hand.",{wordBank:["hand","order","hour","minute"],say:"Many years ago, clocks only had one hand. The days of the week and the months of the year always come in the same order, just like numbers. When there is only one hand, it is an hour hand."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u15",title:"Unit 15 · Time 2",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 15 · Learner's Book pp. 221–229 · Workbook pp. 208–215",
      groups:groupsOf([["Getting started","Unit 15",1],["15.1 Time","Clocks, days of the week, months of the year",3],["Check your progress","Unit 15",1],["Workbook","Exercise 15.1",2],["New question types","Days and months in order",1],["New words","Type the words",NW15.length],["Cambridge practice","Write, listen, match and fill",CP15.length]]),
      questions:[...U15,...NW15,...CP15],
      readings:[
        notes("notes-cam-s1-ma-u15",15,"Time (2)",[
          "New words: o'clock, half past, hour, minute, clock, hands, week, month, year, yesterday, tomorrow.",
          "Clocks: look more closely at the position of the hands on a clock. Many years ago, clocks only had one hand.",
          "o'clock: the long hand points to 12. half past: the long hand points to 6.",
          "one hand: when there is only one hand, it is an hour hand. The hand is halfway between the 7 and the 8: half past 7.",
          "Days of the week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. There are 7 days in a week.",
          "Months of the year: January, February, March, April, May, June, July, August, September, October, November, December. There are 12 months in a year.",
          "yesterday / tomorrow: today is Monday, yesterday was Sunday, tomorrow will be Tuesday.",
          "Tip: the days of the week and the months of the year always come in the same order, just like numbers."
        ],[
          "Worked example 1: when there is only one hand, it is an hour hand. The hand is halfway between the 7 and the 8: half past 7.",
          "Worked example 2: it is June now. Move the pointer one space clockwise to find the next month. A month later is July."
        ]),
        ref("u15-intro","Time (2)","Learner's Book pages 222–223",[IMG("u15-intro")],"It is very important to be able to tell the time. You need to be at school, the doctor's, the dentist and many other places at the correct time. You need to know the order of the days of the week and the months of the year. You don't want to go to the dentist on the wrong day! Look more closely at the position of the hands on a clock. Many years ago, clocks only had one hand. The days of the week and the months of the year always come in the same order, just like numbers."),
        ref("u15-we1","Worked example 1 · The next month","Learner's Book pages 225–226",[IMG("u15-we1")],"It is April. Which month will it be next? It is April now. The next month will be May."),
        ref("u15-wbwe1","Workbook worked example 1 · A clock with one hand","Workbook pages 208–209",[IMG("u15-wb-we1")],"What time is it? When there is only one hand, it is an hour hand. The hand is halfway between the 7 and the 8. Half past 7."),
        ref("u15-wbwe2","Workbook worked example 2 · Months of the year wheel","Workbook page 211",[IMG("u15-wb-we2")],"It is June. What month will it be next? It is June now. Move the pointer one space clockwise to find the next month. A month later is July.")
      ]}
  });
  // ═════════ UNIT 16 · Position, direction and patterns ═════════ (LB tr. 230–241 · WB tr. 216–227) + Project 6
  // Ghi chú: hàng thú (LB 230) theo thứ tự từ Start: vẹt, tê giác, cá sấu, hươu, ngựa vằn, voi, khỉ, sư tử.
  // Các bài chỉ đường (LB 240, WB 222–225) đã đi thử từng bước; "forward" ở WB 224 hiểu là đi lên (hướng mũi tên/đầu lưới) như WB 222.
  // Bỏ: tô màu tay trái/phải (LB 238), con ốc/chim quay trái-phải (WB 221, 226 – hình nhỏ), bài tự làm pattern.
  const ORD=["1st","2nd","3rd","4th","5th","6th","7th","8th"];
  const POS=["above","below","next to","between"];
  const U16=[
    math("Getting started","Learner's Book page 230 · Getting started. The animals are in a queue. Start counting from “Start”.",[
      pic(select("eleph","Where is the elephant in the queue?",ORD,"6th","🐘"),IMG("u16-queue")),
      pic(select("zc","Who is between the zebra and the crocodile?",["the giraffe","the rhino","the lion","the parrot"],"the giraffe","🦒"),IMG("u16-queue")),
      pic(select("croc","Where is the crocodile in the queue?",ORD,"3rd","🐊"),IMG("u16-queue")),
      pic(select("le","Who is between the lion and the elephant?",["the monkey","the zebra","the giraffe","the rhino"],"the monkey","🐒"),IMG("u16-queue")),
      pic(select("parrot","Where is the parrot in the queue?",ORD,"1st","🦜"),IMG("u16-queue"))
    ],"From Start: parrot 1st, rhino 2nd, crocodile 3rd, giraffe 4th, zebra 5th, elephant 6th, monkey 7th, lion 8th. The giraffe is between the zebra and the crocodile; the monkey is between the lion and the elephant.",{readingId:"u16-intro"}),
    math("Learner's Book 16.1 · Patterns",`${LB("232–233")} · Exercise 16.1.`,[
      pic(choice("patnext","Describe the pattern that you can see. What comes next?",["a red square","a blue triangle","a yellow triangle"],"a red square","🔁"),IMG("u16-pattern")),
      pic(choice("arms","Look at the row of learners. Keep the pattern of their arms the same. What will the next 2 learners do?",["arms down, then arms up","arms up, then hands on hips","hands on hips, then arms down"],"arms down, then arms up","🙋"),IMG("u16-learners"))
    ],"The pattern is red square, blue triangle, yellow triangle, again and again, so a red square comes next. The arms go up, on hips, down, up, on hips… so next is arms down, then arms up.",{readingId:"u16-seq"}),
    math("Learner's Book 16.1 · Position words",`${LB(236)} · questions 4–5. Use next to, above, below, between.`,[
      pic(select("q4above","Solve the clues: Orange is below green. Yellow is between green and purple. Yellow is above blue. Red is next to blue. What colour is above blue?",["yellow","green","purple","orange","red"],"yellow","🟨"),IMG("u16-clue-squares")),
      pic(select("q4red","Which colour is in the bottom right square?",["red","blue","orange","purple"],"red","🟥"),IMG("u16-clue-squares")),
      pic(select("q5green","The green square is ___ the red square.",POS,"below"),IMG("u16-q5-squares")),
      pic(select("q5blue","The blue square is ___ the yellow square.",POS,"above"),IMG("u16-q5-squares"))
    ],"Top row: green, yellow, purple. Bottom row: orange, blue, red. In question 5 the green square is below the red square, and the blue square is above the yellow square.",{readingId:"u16-we1"}),
    math("Learner's Book 16.1 · Arrangement of shapes",`${LB(237)} · question 7. Look at this arrangement of shapes.`,[
      pic(select("grey","Draw the shape that is above the grey square.",["green star","blue triangle","pink triangle","yellow rectangle","red rectangle"],"green star"),IMG("u16-shapes-grid")),
      pic(select("greensq","Draw the shape that is below the green square.",["green star","blue triangle","pink triangle","yellow rectangle","red rectangle"],"pink triangle"),IMG("u16-shapes-grid")),
      pic(select("betw","Draw the shape that is between the blue triangle and the green square.",["green star","blue triangle","pink triangle","yellow rectangle","red rectangle"],"yellow rectangle"),IMG("u16-shapes-grid")),
      pic(select("star","Draw the shape that is above the green star.",["green star","blue triangle","pink triangle","yellow rectangle","red rectangle"],"blue triangle"),IMG("u16-shapes-grid"))
    ],"Top: blue triangle, yellow rectangle, green square. Middle: green star, purple square, pink triangle. Bottom: grey square, red rectangle, yellow circle."),
    math("Learner's Book 16.1 · Directions",`${LB("239–240")} · question 10 and Check your progress.`,[
      pic(select("aisha","Aisha's path has been started for you. She walks forward 2 squares and then turns ___",["left","right"],"left","🚶"),IMG("u16-aisha")),
      pic(choice("jack","Where is Jack? Forward 2. Turn left. Forward 1. Turn left. Forward 2. Turn left. Forward 2. Turn left. Forward 2. Turn left. Forward 1. Turn left. Forward 2.",["Jack is back at the start.","Jack is in the top left square.","Jack is in the bottom right square."],"Jack is back at the start.","🧭"),IMG("u16-jack"))
    ],"Aisha goes up 2 squares, then turns left. Jack walks round in a loop and ends back at the start square."),
    math("Project 6 · Finding drawers",`${LB(241)} · Project 6.`,[
      pic(choice("paper","Which drawer is the coloured paper in?",["the bottom row, on the left","the top row, on the left","the middle row, on the right"],"the bottom row, on the left","📄"),IMG("u16-drawers")),
      pic(choice("cars","Where are the toy cars kept? Where is this drawer compared to the drawer of paintbrushes?",["above the paintbrushes","below the paintbrushes","next to the paintbrushes"],"above the paintbrushes","🚗"),IMG("u16-drawers"))
    ],"The coloured paper is in the bottom row on the left. The toy cars are in the middle row on the right, above the paintbrushes."),
    math("Workbook 16.1 · Position",`${WB("216–221")} · Exercise 16.1 Focus.`,[
      pic(select("bird","The bird is ___ the flower and the house.",POS,"between","🐦"),IMG("u16-wb-house")),
      pic(select("clouds","The clouds are ___ the house.",POS,"above","☁️"),IMG("u16-wb-house")),
      pic(select("chick2","Move the chicken 2 squares to the right. Now the chicken is next to the ___",["farmer","horse","sheep"],"farmer","🐔"),IMG("u16-wb-farm-grid")),
      pic(choice("patsq","Fill the rest of the squares to keep the same pattern. What goes in the first empty square?",["the dotted square","the striped square","the zigzag square"],"the dotted square","🔁"),IMG("u16-wb-pattern")),
      pic(select("between","Colour the shape between the triangle and the circle green. Which shape is it?",["star","cross","square","pentagon"],"star","⭐"),IMG("u16-wb-shapes")),
      pic(select("belowc","Colour the shape below the circle grey. Which shape is it?",["star","cross","square","pentagon"],"pentagon"),IMG("u16-wb-shapes"))
    ],"The bird is between the flower and the house; the clouds are above the house. The chicken moves next to the farmer. The pattern dotted, striped, zigzag repeats, so a dotted square comes next. The star is between the triangle and the circle; the pentagon is below the circle."),
    math("Workbook 16.1 · Directions and houses",`${WB("220–225")} · Exercise 16.1 Practice and Challenge.`,[
      pic(select("chickup","Move the chicken 1 square up. Now the chicken is next to the ___",["sheep","duck","farmer","goat"],"sheep","🐔"),IMG("u16-wb-grid7")),
      pic(select("dir10","Walk forward 2 squares. Turn left. Walk forward 3 squares. Turn right. Walk forward 1 square. Turn right. Walk forward 2 squares. What is in your square?",["a tree","a star","a cloud"],"a tree","🧭"),IMG("u16-wb-directions")),
      pic(select("dir13b","Start at Start. Walk forward 3 squares. What object is there?",["a cloud","a rocket","a tree","a star"],"a cloud","🧭"),IMG("u16-wb-grid13")),
      pic(select("house2","Who lives at the 2nd house on the left?",["Thomas","Jol","Lucy","Bill"],"Thomas","🏠"),IMG("u16-wb-houses")),
      pic(select("house1r","Who lives at the 1st house on the right?",["Jack","Adaku","Aisha","Henry"],"Jack","🏠"),IMG("u16-wb-houses")),
      pic(select("bill","Where does Bill live?",["the 4th house on the left","the 1st house on the left","the 4th house on the right"],"the 4th house on the left","🏠"),IMG("u16-wb-houses"))
    ],"The chicken moves up next to the sheep. The walk ends on the tree. Walking forward 3 squares from Start reaches the cloud. Counting from the bottom: left side Lucy, Thomas, Jol, Bill; right side Jack, Adaku, Aisha, Henry."),
    math("Patterns and rules",`${NEW(233)} and Workbook page 226.`,[
      pickUnit("unit16","Tap the shapes of ONE pattern unit.",rep(["square:red","triangle:blue","triangle:yellow"],3),3),
      shapes(vis(choice("next16","What comes next?",["red square","blue triangle","yellow triangle"],"red square","➡️"),V.row([...rep(["square:red","triangle:blue","triangle:yellow"],3),"?"])),{"red square":"square:red","blue triangle":"triangle:blue","yellow triangle":"triangle:yellow"}),
      vis(select("rule16","Follow the rules: Below black is green. Left of green is red. Above red is yellow. What colour is the square marked “?”",["yellow","red","green","grey"],"yellow"),V.table(["left","middle","right"],[["","",""],["?","black",""],["red","green",""]])),
      vis(select("rule16b","Above black is white. Right of white is red. Above yellow is grey. What colour is the square marked “?”",["grey","white","red","yellow"],"grey"),V.table(["left","middle","right"],[["?","white","red"],["yellow","black",""],["red","green",""]]))
    ],"The pattern unit is red square, blue triangle, yellow triangle; a red square comes next. Above red is yellow; above yellow is grey.")
  ];
  // New words Unit 16: Key words 16.1 (above, below, between, left, next to, pattern, position, right, sequence) + Glossary
  const NW16=[
    nw("Position words",`${GLOSS} and Learner's Book page 236.`,[
      word("above","Over the top of something else — the chicken is ___ the box.","above","📖"),
      pic(word("below","The green square is ___ the red square.","below","⬇️"),IMG("u16-q5-squares")),
      word("betw","In the middle — the chicken is ___ the boxes.","between","📖"),
      word("next","Beside — the chicken is ___ the box.","next to","📖"),
      word("left","The shoe is to the ___ of the duck.","left","📖"),
      word("right","The duck is to the ___ of the shoe.","right","📖")
    ],"above · below · between · next to · left · right."),
    nw("Pattern and order words",`${GLOSS} and Learner's Book pages 230–232.`,[
      word("seq","___: a list of objects or numbers in a special order","sequence","📖"),
      word("pat","___: a regular arrangement, often repeated","pattern","📖"),
      word("pos","___: where something is","position","📖"),
      word("ordn","___: numbers that tell the position of things: 1st, 2nd, 3rd, 4th, 5th, 6th, 7th, 8th, 9th, 10th","ordinal","📖"),
      pic(word("sixth","Where is the elephant in the queue? Write the word.","sixth","🐘",["6th"]),IMG("u16-queue")),
      order("ord","a sequence / is / of numbers / 1, 2, 3, 4, 5","1, 2, 3, 4, 5 is a sequence of numbers"),
      pic(sentence("sen","Where is the bird? Write a sentence.","The bird is between the flower and the house.",["bird between flower house"]),IMG("u16-wb-house"))
    ],"sequence · pattern · position · ordinal · sixth. “1, 2, 3, 4, 5 is a sequence of numbers.” “The bird is between the flower and the house.”")
  ];
  // Cambridge practice Unit 16: above, between, pattern; nghe-viết; nối tranh + câu sách ↔ từ vị trí; điền từ LB 232
  const CP16=[
    cp("Vocabulary Write","Learner's Book pages 233, 236 and Workbook page 216 · Look, copy, then listen and write it again.",[
      pic(v1("aba","above"),IMG("u16-q5-squares")),v2("abb","above"),
      pic(v1("bea","between"),IMG("u16-wb-house")),v2("beb","between"),
      pic(v1("paa","pattern"),IMG("u16-pattern")),v2("pab","pattern")
    ],"above · between · pattern."),
    cp("Listen, look and match","Learner's Book pages 232–237 and Workbook page 216.",[
      lw("lseq","sequence"),
      lw("lright","right"),
      match("m16","Look at the picture and read. Match each sentence to the missing word.",[{img:IMG("u16-wb-house"),label:"The bird is ___ the flower and the house."},{img:IMG("u16-q5-squares"),label:"The green square is ___ the red square."},{img:IMG("u16-q5-squares"),label:"The blue square is ___ the yellow square."},{img:IMG("u16-shapes-grid"),label:"The red rectangle is ___ the yellow circle."}],["above","next to","between","below"],["between","below","above","next to"])
    ],"You hear sequence and right. The bird is between the flower and the house. The green square is below the red square. The blue square is above the yellow square. The red rectangle is next to the yellow circle."),
    cp("Listen and fill in the blanks","Learner's Book page 232 · Listen. Tap a word in the box to fill the next blank.",[
      fill("g1","A sequence is a list of objects or numbers that are in a special ___.","order"),
      fill("g2","A sequence has a ___.","rule"),
      fill("g3","Patterns are ___.","everywhere")
    ],"A sequence is a list of objects or numbers that are in a special order. A sequence has a rule. Patterns are everywhere.",{wordBank:["order","rule","everywhere","left"],say:"A sequence is a list of objects or numbers that are in a special order. A sequence has a rule. Patterns are everywhere."})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u16",title:"Unit 16 · Position, direction and patterns",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 16 · Learner's Book pp. 230–241 · Workbook pp. 216–227",
      groups:groupsOf([["Getting started","Unit 16",1],["16.1 Position, direction and patterns","Learner's Book",4],["Project 6","Finding drawers",1],["Workbook","Exercise 16.1",2],["New question types","Patterns and rules",1],["New words","Type the words",NW16.length],["Cambridge practice","Write, listen, match and fill",CP16.length]]),
      questions:[...U16,...NW16,...CP16],
      readings:[
        notes("notes-cam-s1-ma-u16",16,"Position, direction and patterns",[
          "New words: above, below, between, next to, left, right, sequence, pattern, position, ordinal.",
          "sequence: a sequence is a list of objects or numbers that are in a special order. This order could be going forwards or backwards.",
          "Example: 1, 2, 3, 4, 5 is a sequence of numbers. So is 5, 4, 3, 2, 1.",
          "rule: a sequence has a rule. Sometimes it can have two rules.",
          "pattern: patterns are everywhere: on our clothes, on our walls, on our buildings and on flowers and trees.",
          "position: above, below, between, next to, left, right.",
          "direction: walk forward, turn left, turn right.",
          "Tip: we've used the same colours and we've followed the same rules, but our pictures look different."
        ],[
          "Exercise 16.1: always face the way you are going. Do not walk backwards.",
          "Tip: if you don't want to try drawing the animals, write the first letter of the animal in the square instead."
        ]),
        ref("u16-intro","Position, direction and patterns","Learner's Book page 231",[IMG("u16-intro")],"You are learning about position, pattern and direction so that you can use them during your everyday life. You need to be able to find your school, the shops or the park. If you don't know when to turn left or right you will walk a straight line forever!"),
        ref("u16-seq","Sequences and patterns","Learner's Book page 232",[IMG("u16-sequence")],"A sequence is a list of objects or numbers that are in a special order. This order could be going forwards or backwards. A sequence has a rule. Sometimes it can have two rules. Sequences and patterns have rules that we need to understand so we know what comes next. Patterns are everywhere. We see them on our clothes, on our walls, on our buildings and on flowers and trees. We see lots of patterns in maths too. 1, 2, 3, 4, 5 is a sequence of numbers. So is 5, 4, 3, 2, 1."),
        ref("u16-we1","Worked example 1 · Use the clues to colour each shape","Learner's Book pages 234–235",[IMG("u16-we1a"),IMG("u16-we1b")],"Use the clues to colour each shape. 1. Red is next to green. 2. Green is above yellow. 3. Blue is between yellow and purple. 4. Purple is below orange. Red is next to green. It could be this one or this one. We've used the same colours and we've followed the same rules, but our pictures look different.")
      ]}
  });
})();
