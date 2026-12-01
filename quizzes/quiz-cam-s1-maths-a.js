// Cambridge Stage 1 · Maths (Cambridge Primary Mathematics 1, 2nd ed.) · Unit 1–8 (phần a; Unit 9–16 ở quiz-cam-s1-maths-b.js).
// Nguồn: Learner's Book 1 (Math 1 LB.pdf, scan màu) + Workbook 1 (Cam Math workbook.pdf, scan đen trắng). Số trang ghi trong câu = trang IN của sách (PDF = trang in + 2).
// Mỗi unit một registerQuiz; Project 1 (Snakes) nằm trong Unit 4, Project 2 (Compare the rows) nằm trong Unit 5.
// Ảnh: web/assets/cambridge/s1-maths/uNN-*.webp, cắt bằng web/_reference/tao_anh_cam-s1-maths-a.py (đã xem lại từng ảnh, không có chữ viết tay/đáp án).
// Số liệu (đếm đồ vật, domino, ten frame, đồng hồ…) đọc trực tiếp từ ảnh trang sách. Thẻ "· new question types" vẽ lại đúng số liệu sách bằng code.
(()=>{
  const IMG=name=>`assets/cambridge/s1-maths/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp",S="assets/mascot/academy/science.webp";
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
  const la=card(L),math=card(M),sci=card(S);
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  // Math helpers (mẫu quiz-summary-math-test-5.js + ten-frame đôi quiz-2026-11-12.js)
  const V={
    ten:(n,color)=>({kind:"tenframe",n,color}),
    counters:(rows,cols=10)=>({kind:"counters",cols,rows}),
    row:items=>({kind:"row",items}),
    table:(head,rows)=>({kind:"table",head,rows}),
    graph:(title,rows)=>({kind:"picgraph",title,rows})
  };
  const rep=(unit,times)=>Array.from({length:times},()=>unit).flat();
  const tap=(id,label,answer,extra={})=>({id,label,type:"tapframe",cols:5,cells:10,answer,...extra});
  const pickUnit=(id,label,items,unit)=>({id,label,type:"pick",items,answer:unit});
  const shapes=(field,map)=>({...field,choiceShapes:map});
  // ô số có nhiều đáp án đúng (vd. "Write a number that is greater than 4")
  const fillAny=(id,label,answers,icon)=>({id,label,type:"fill",answer:answers,icon});
  const T=n=>`text:${n}`;   // ô số trong dãy số (number track)
  const SUBJECT={name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",scoreByField:true};
  const BASE={uploadDate:"cam-s1-maths",uploadLabel:"Maths · Primary Mathematics 1",uploadSet:"Cambridge Stage 1",subjectKey:"math"};
  const LBp=n=>`Learner's Book page ${n}`,WBp=n=>`Workbook page ${n}`;
  const NEW=(...pages)=>`Source: ${pages.join(" and ")} · new question types`;
  const notes=(id,title,byline,days)=>({id,title,byline,mode:"notes",days});
  const ref=(id,title,byline,images,text)=>({id,title,byline,mode:"reference",images,text});
  // ───── New words (spec mục 7): bé tự gõ chữ. H() tạo gợi ý chữ cái đầu + số ô, ví dụ "(s _ _ _ _ _)". Không dùng strict.
  const H=w=>"("+w.split(" ").map(x=>x[0]+[...x.slice(1)].map(ch=>/[a-z0-9]/i.test(ch)?" _":" "+ch).join("")).join("   ")+")";
  const nw=(id,label,answers,icon)=>({id,label:`${label} ${H(answers[0])}`,type:"fill",answer:answers,icon});
  const order=(id,words,answers,icon="🔀")=>({id,label:`Put the words in order: ${words.join(" / ")}`,type:"fill",answer:answers,icon});
  const sent=(id,label,sentence,keys,icon="✍️")=>({id,label,type:"fill",answer:[sentence,keys],flexible:true,icon});
  const GL="Learner's Book Glossary pages 242–261";
  // ───── Cambridge practice (spec mục 9): Vocabulary Write 1st/2nd try, Listen and write (say), Look and match (match), gap-fill có wordBank.
  // say chỉ đọc chính từ cần viết ở ô 2nd try / Listen and write (dạng nghe-viết); các ô khác không có say.
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});
  const try1=(id,word,icon)=>({id,label:`1st try — look and copy: ${word}`,type:"fill",answer:[word],icon});
  const try2=(id,word,icon)=>({...nw(id,"2nd try — listen and write it again.",[word],icon),say:word});
  const listen=(id,text,answers,icon="🎧")=>({id,label:"Listen and write.",type:"fill",answer:answers,say:text,icon});

  // ═════════ UNIT 1 · Numbers to 10 ═════════ LB tr. 10–35 · WB tr. 8–29
  // Số liệu đã đếm trên ảnh: hà mã 2; robot 4; domino câu 4 = 3/4/5 chấm; kẹo 9, khối 7; công viên: thỏ 7, bướm 5, ếch 7;
  // tháp khối 2 và 4; hoa hướng dương 9 và 7; câu 4 tr.24: ten frame 6, hoa 8, que khối 8, chuối 9; chuối 7 – cam 9; nhện 9 – ốc 7;
  // quả tr.29: cam 5, táo 3, dưa 2, dứa 1, lê 8, kiwi 6, chanh 10, dâu 7, nho 9 (không có tập cho zero, four); CYP: dê 7, cá 8.
  // WB: đồ chơi 7; chim 10, ếch 8; domino 5/6/7; tranh tr.16: bò 7, ngựa 3, vịt 4; domino tr.21: 6/8/7; tr.22: sao 7, chấm 6, chấm 7; tròn 7 sao 4; gấu 9; tất 7.
  const U1=[
    math("Learner's Book · Getting started",`${LBp(10)}. Count the animals and the toys.`,[
      pic(fixed("hippos","How many hippos are there? Choose the number that matches the set.",["1","2","3"],"2","🦛"),IMG("u01-lb-hippos")),
      pic(fill("robots","Count the robots. How many robots are there?","4","🤖"),IMG("u01-lb-toys"))
    ],"There are 2 hippos. There are 4 robots (and 3 toy elephants)."),
    math("Learner's Book 1.1 · Counting sets of objects","Learner's Book pages 12–16. Count sets of objects.",[
      choice("last","To count objects, start with 1 and say a number for each object. The last number you say tells you ___",["how many objects there are","which object is the biggest","where to start counting"],"how many objects there are","🔢"),
      pic(fixed("dom5","Which domino has 5 spots?",["the first domino","the middle domino","the last domino"],"the last domino","🎲"),IMG("u01-lb-domino-5")),
      pic(select("sweets","Match the picture to the correct number: the sweets.",["8","0","4","9","7","5"],"9","🍬"),IMG("u01-lb-match")),
      pic(select("cubes","Match the picture to the correct number: the row of cubes.",["8","0","4","9","7","5"],"7","🧊"),IMG("u01-lb-match"))
    ],"The last number you say tells you how many. The last domino has 5 spots. There are 9 sweets and 7 cubes (8 beans, 4 cars)."),
    math("Learner's Book 1.1 · Estimate then count",`${LBp(17)}–18. Look at the picture of the park. Estimate, then count.`,[
      choice("estimate","An estimate is a ___",["good guess","exact count","number track"],"good guess","🤔"),
      pic(fill("rabbits","Count the rabbits. How many rabbits are there?","7","🐰"),IMG("u01-lb-park")),
      pic(fill("butterflies","Count the butterflies. How many butterflies are there?","5","🦋"),IMG("u01-lb-park"))
    ],"An estimate is a good guess. In the park there are 7 rabbits and 5 butterflies (and 4 sunflowers)."),
    math("Learner's Book 1.2 · Say, read and write numbers to 10",`${LBp(20)}. Count to 10. Look at the number tracks.`,[
      pic(fill("track1","Look at the first number track. The missing numbers are 3 and ___.","8","🔎"),IMG("u01-lb-track-missing")),
      pic(choice("swap","Which numbers have been swapped in this number track?",["5 and 8","4 and 8","5 and 9","3 and 6"],"5 and 8","🔀"),IMG("u01-lb-track-swapped"))
    ],"First track: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 → 3 and 8 are missing. In the swapped track, 8 and 5 are in each other's places."),
    math("Learner's Book 1.3 · Comparing numbers",`${LBp(23)}–26. Compare the sets. Fewer means the same as less. More means the same as greater.`,[
      pic(fixed("towers","Tick the set that has fewer objects.",["the tower of 2 cubes","the tower of 4 cubes"],"the tower of 2 cubes","🧊"),IMG("u01-lb-cube-towers")),
      pic(fixed("sunfl","Tick the set that has more objects.",["the sunflowers on the left","the sunflowers on the right"],"the sunflowers on the left","🌻"),IMG("u01-lb-sunflowers")),
      pic(multi("same","Tick the sets that have the same number of objects. Choose 2.",["the counters in the ten frame","the sunflowers","the tower of cubes","the bananas"],["the sunflowers","the tower of cubes"],"⚖️"),IMG("u01-lb-same")),
      pic(choice("oranges","There are 7 bananas and 9 oranges. There are more oranges than bananas, so there are fewer ___",["bananas than oranges","oranges than bananas"],"bananas than oranges","🍊"),IMG("u01-lb-bananas-oranges")),
      pic(fill("spiders","There are 9 spiders and 7 snails. How many more spiders than snails?","2","🕷️"),IMG("u01-lb-spiders-snails")),
      fixed("track10","To find a number that is more than a given number, look along the number track towards the ___.",["1","10"],"10","➡️")
    ],"2 cubes is fewer than 4 cubes. 9 sunflowers on the left is more than 7. 8 sunflowers and a tower of 8 cubes are the same. 7 bananas < 9 oranges. 9 spiders is 2 more than 7 snails. More → towards 10; fewer → towards 1."),
    math("Learner's Book 1.4 · Number words",`${LBp(27)}–30. zero: 0 · one: 1 · two: 2 · three: 3 · four: 4 · five: 5 · six: 6 · seven: 7 · eight: 8 · nine: 9 · ten: 10`,[
      pic(select("w2","Write the missing word on the ten frame for 2.",["one","two","three","four"],"two","✏️"),IMG("u01-lb-word-frame")),
      pic(multi("nofruit","Match the sets to the number words. Which words do not have a matching set of fruit? Choose 2.",["zero","two","four","six","eight","ten"],["zero","four"],"🍎"),IMG("u01-lb-fruit-sets")),
      choice("before8","Write the number word before: ___ eight",["seven","nine","six"],"seven","⬅️")
    ],"2 → two. The fruit sets show 1, 2, 3, 5, 6, 7, 8, 9 and 10, so zero and four have no set. The number word before eight is seven."),
    math("Learner's Book 1.5 · Odd and even numbers",`${LBp(31)}–34. An even number of objects can be put into pairs with none left over. An odd number of objects always has 1 left over when the objects are put into pairs.`,[
      fill("leftover","An odd number of objects always has ___ left over when the objects are put into pairs.","1","🧦"),
      pic(fixed("tf4","Is the number in the ten frame odd or even?",["odd","even"],"even","🔴"),IMG("u01-lb-odd-even")),
      choice("q8","8 is the answer. What could the question be?",["Which number is 2 more than 6?","Which number is 4 fewer than 10?","What is the next even number after 4?"],"Which number is 2 more than 6?","❓")
    ],"Odd numbers always have 1 left over. 4 counters make 2 pairs, so 4 is even. 2 more than 6 is 8 (4 fewer than 10 is 6; the next even number after 4 is 6).",{readingId:"u1-we6"}),
    math("Learner's Book · Check your progress",`${LBp(35)}. Estimate then count.`,[
      pic(fill("goats","Count the goats on the hill. How many goats are there?","7","🐐"),IMG("u01-lb-cyp-goats")),
      pic(fill("fish","Count the fish in the pond. How many fish are there?","8","🐟"),IMG("u01-lb-cyp-fish")),
      pic(multi("odds","Draw a ring around the odd numbers. Choose 3.",["7","2","6","9","1","8"],["7","9","1"],"⭕"),IMG("u01-lb-cyp-odd"))
    ],"7 goats, 8 fish. The odd numbers are 7, 9 and 1 (2, 6 and 8 are even)."),
    math("Workbook 1.1 · Counting sets of objects",`${WBp(9)}–16. Count each set.`,[
      pic(select("toys","Match each set to the correct number: the toys in the big box.",["2","3","5","7"],"7","🚂"),IMG("u01-wb-match")),
      pic(fill("birds","Estimate then count. How many birds are there?","10","🐦"),IMG("u01-wb-birds-frogs")),
      pic(fill("frogs","Estimate then count. How many frogs are there?","8","🐸"),IMG("u01-wb-birds-frogs")),
      pic(fixed("dom7","Which domino has 7 spots?",["the first domino","the middle domino","the last domino"],"the last domino","🎲"),IMG("u01-wb-domino-7")),
      pic(fill("cows","Estimate then count. How many cows are there?","7","🐄"),IMG("u01-wb-scene"))
    ],"There are 7 toys, 10 birds and 8 frogs. The dominoes show 5, 6 and 7 spots, so the last one has 7. There are 7 cows (3 horses, 4 ducks)."),
    math("Workbook 1.2 · Say, read and write numbers to 10",`${WBp(18)}. Where is the mistake in this number track?`,[
      pic(fill("mistake","Which number is missing from this number track?","7","🔎"),IMG("u01-wb-track-mistake"))
    ],"The track goes 5, 6, 8 — 7 is missing between 6 and 8."),
    math("Workbook 1.3 · Comparing numbers",`${WBp(21)}–22. Compare the sets.`,[
      pic(fixed("most","Draw a ring around the domino that has the most spots.",["the first domino","the middle domino","the last domino"],"the middle domino","🎲"),IMG("u01-wb-domino-most")),
      pic(multi("equal","Tick the sets that have an equal number of objects. Choose 2.",["the stars","the 6 dots","the dots with one in the middle"],["the stars","the dots with one in the middle"],"⭐"),IMG("u01-wb-equal")),
      pic(fill("circles","How many more circles than stars?","3","⚪"),IMG("u01-wb-circles-stars"))
    ],"The dominoes have 6, 8 and 7 spots: the middle one has the most. 7 stars = 7 dots. 7 circles and 4 stars: 3 more circles than stars."),
    math("Workbook 1.4 · Number words",`${WBp(24)}. Draw a ring around the number word that matches the set.`,[
      pic(select("bears","The teddy bears: which number word matches the set?",["eight","nine","ten"],"nine","🧸"),IMG("u01-wb-word-sets"))
    ],"There are 3 rows of 3 teddy bears: nine."),
    math("Workbook 1.5 · Odd and even numbers",`${WBp(28)}–29. Look at the socks.`,[
      pic(fill("socks","How many socks are there?","7","🧦"),IMG("u01-wb-socks")),
      pic(fixed("socksodd","Is that an odd or even number?",["odd","even"],"odd","🧦"),IMG("u01-wb-socks")),
      free("zero","Zero is an even number but you cannot put 0 cubes into twos. Why is 0 an even number?","💭")
    ],"There are 7 socks: 3 pairs and 1 left over, so 7 is odd. Zero has none left over, so it is even."),
    math("Ten frames and number tracks",NEW(LBp(14),LBp(35),WBp(17)),[
      tap("show3","Draw 3 counters in the ten frame. Start at the top left box.",3),
      tap("show6","Draw 6 buttons in the ten frame.",6,{color:"purple"}),
      vis(fill("snails","How many objects are there?","6","🐌"),V.ten(6)),
      vis(fill("trackq","Write the missing number.","10","🔢"),V.row([T(1),T(2),T(3),T(4),T(5),T(6),T(7),T(8),T(9),"?"]))
    ],"Fill the top row first. 6 = a full row of 5 and 1 more. The track ends with 10."),
    math("Compare and odd or even",NEW(LBp(25),WBp(27)),[
      vis(fixed("fewer","Gray counters are spiders, blue counters are snails. Which set has fewer?",["spiders","snails"],"snails","⚖️"),V.counters([["gray",9],["blue",7]])),
      vis(fill("fewer2","How many fewer snails than spiders?","2","➖"),V.counters([["gray",9],["blue",7]])),
      vis(fixed("gloves","There are 5 gloves. Is 5 odd or even?",["odd","even"],"odd","🧤"),V.ten(5,"red"))
    ],"9 spiders and 7 snails: 2 spiders have no partner, so there are 2 fewer snails. 5 = 2 pairs and 1 left over: odd.")
  ];
  // New words Unit 1: số 0–10 ↔ chữ; định nghĩa trích nguyên văn Glossary; câu "7 is less than 9." (LB tr. 25).
  const NW1=[
    math("New words · Numbers and number words",`${LBp(27)}. zero, one, two, three, four, five, six, seven, eight, nine, ten. Type the word.`,[
      nw("w7","Write 7 in words.",["seven"],"7️⃣"),
      nw("w3","Write 3 in words.",["three"],"3️⃣"),
      nw("w10","Write 10 in words.",["ten"],"🔟"),
      nw("w0","Write 0 in words.",["zero"],"0️⃣"),
      fill("n8","Write the number: eight","8","🔢"),
      fill("n5","Write the number: five","5","🔢"),
      pic(nw("hippo","How many hippos are there? Write the number in words.",["two"],"🦛"),IMG("u01-lb-hippos")),
      vis(nw("tf9","How many counters? Write the number in words.",["nine"],"🔴"),V.ten(9,"red"))
    ],"seven · three · ten · zero · 8 · 5 · two hippos · nine counters"),
    math("New words · Maths words",`${GL} and ${LBp(25)}. Read the meaning. Type the word.`,[
      nw("estimate","___: a sensible guess, using what you know",["estimate"],"🤔"),
      nw("odd","___: one more or one fewer than an even number — 1, 3, 5, 7 and 9 are ___ numbers",["odd"],"1️⃣"),
      nw("even","___: when a number of objects can be grouped in twos, that number is an ___ number",["even"],"2️⃣"),
      nw("pair","___: two things that are the same or go together",["pair"],"🧦"),
      order("less",["less","7","than","is","9"],["7 is less than 9"]),
      vis(sent("s6","There are 6 counters. Is 6 odd or even? Write a sentence.","6 is even.","even"),V.ten(6,"blue"))
    ],"estimate · odd · even · pair · “7 is less than 9.” · “6 is even.” (6 counters make 3 pairs)")
  ];
  // Cambridge practice Unit 1: số đếm trên ảnh WB tr. 24 (nhện 3, hoa 5, ô tô 6, gấu 9); câu gap-fill LB tr. 12 và 22.
  const CP1=[
    math("Cambridge practice · Vocabulary write",`${LBp(27)}–34. Look and copy the word. Then listen and write it again.`,[
      vis(try1("c7","seven","7️⃣"),V.ten(7,"red")),try2("c7b","seven","🔊"),
      vis(try1("c4","four","4️⃣"),V.ten(4,"blue")),try2("c4b","four","🔊"),
      vis(try1("cEven","even","2️⃣"),V.ten(6,"green")),try2("cEvenb","even","🔊")
    ],"seven · four · even (6 counters make 3 pairs)"),
    math("Cambridge practice · Listen and write",`${LBp(27)}. Listen. Write the number or the number word.`,[
      listen("l9","nine",["nine","9"]),
      listen("l10","ten",["ten","10"])
    ],"nine (9) · ten (10)"),
    math("Cambridge practice · Look and match",`${WBp(24)}. Count each set. Match the set to the number word.`,[
      match("mSets","Look and match. Draw a line from each set to its number word.",
        [{img:IMG("u01-wb-set-spiders")},{img:IMG("u01-wb-set-sunflowers")},{img:IMG("u01-wb-set-cars")},{img:IMG("u01-wb-set-bears")}],
        ["six","nine","three","five"],["three","five","six","nine"])
    ],"3 spiders → three · 5 sunflowers → five · 6 cars → six · 9 teddy bears → nine"),
    math("Cambridge practice · Fill in the blanks",`${LBp(12)} and ${LBp(22)}. Choose a word from the box.`,[
      fill("gLast","The ___ number you say tells you how many objects there are.","last","✏️"),
      fill("gLess","Fewer means the same as ___.","less","✏️"),
      fill("gGreater","More means the same as ___.","greater","✏️")
    ],"The last number you say tells you how many objects there are. Fewer means the same as less. More means the same as greater.",{wordBank:["last","less","greater","first"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u1",title:"Unit 1 · Numbers to 10",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 1 · Learner's Book pp. 10–35 · Workbook pp. 8–29",
      groups:groupsOf([["Getting started","Learner's Book page 10",1],["1.1 Counting sets of objects","Learner's Book",2],["1.2 Numbers to 10","Learner's Book",1],
        ["1.3 Comparing numbers","Learner's Book",1],["1.4 Number words","Learner's Book",1],["1.5 Odd and even numbers","Learner's Book",1],["Check your progress","Learner's Book page 35",1],
        ["Workbook 1.1–1.5","Workbook pages 9–29",5],["New question types","Ten frames · counters · number track",2],["New words","Type the words",NW1.length],["Cambridge practice","Write · listen · match",CP1.length]]),
      questions:[...U1,...NW1,...CP1],
      readings:[
        notes("notes-cam-s1-ma-u1","Remember — Unit 1","Primary Mathematics 1 · Unit 1",[
          {date:"",heading:"Learner's Book · Unit 1 · Numbers to 10",items:[
            "Key words 1.1: count, estimate, how many, line, set, total",
            "Counting: start with 1 and say a number for each object. The last number you say tells you how many objects there are.",
            "Estimate: an estimate is a good guess. Then count to check.",
            "Key words 1.2: after, before, between, next, numbers, order, point, track",
            "Key words 1.3: compare, equal, less, fewer, more, same",
            "Compare: fewer means the same as less. More means the same as greater. Match one to one; the set with objects left over has more.",
            "Number track: a bigger number is towards 10; a smaller number is towards 1.",
            "Number words: zero 0, one 1, two 2, three 3, four 4, five 5, six 6, seven 7, eight 8, nine 9, ten 10",
            "Key words 1.5: even, odd, pair, pattern",
            "Even: an even number of objects can be put into pairs with none left over (0, 2, 4, 6, 8, 10).",
            "Odd: an odd number of objects always has 1 left over when put into pairs (1, 3, 5, 7, 9)."]},
          {date:"",heading:"Workbook · Unit 1",items:[
            "Tip: put objects in different places and count again — you get the same number.",
            "Tip: you can see smaller sets inside a set: 7 stars can be 3 and 4, or 3 and 2 and 2.",
            "Tip: zero is an even number — there is nothing left over."]},
          {date:"",heading:"New words · Unit 1",items:["New words: zero, one, two, three, four, five, six, seven, eight, nine, ten · estimate, odd, even, pair"]}
        ]),
        ref("u1-we6","Worked example 6 · 6 is the answer","Learner's Book page 34 · 1.5 Odd and even numbers",[IMG("u01-lb-we6")],"6 is the answer. What could the question be? Which number is 2 more than 4? Which number is 4 fewer than 10? What is the next even number after 4?")
      ]}
  });

  // ═════════ UNIT 2 · Geometry ═════════ LB tr. 36–47 · WB tr. 30–42
  // Đếm trên ảnh: GS 6 hình vuông xanh lá, 4 tròn xanh dương, 5 tam giác đỏ; lưới 3D tr.39: 4 cube, 5 sphere, 4 cylinder;
  // lưới 2D tr.43: 5 circle, 3 triangle, 3 square, 1 rectangle; mây tr.44: 4 tròn (curved), 3 tam giác + 3 vuông = 6 (straight);
  // WE1 tr.43: 4 tròn, 3 vuông, 5 tam giác. WB tr.37: 7 hình, cong: tim, nửa tròn, tròn = 3; chỉ cạnh thẳng: 4; nhà: 5 ô vuông, 1 tròn; tr.40 tô màu: 6 tròn, 6 tam giác, 6 vuông.
  // CYP tr.47 câu 2 (lỗ tròn): sphere và cylinder lọt qua (đáp án suy ra từ hình, sách không in đáp án).
  const WE1_ROW=V.row(["circle:yellow","square:blue","triangle:green","triangle:green","circle:yellow","triangle:green","circle:yellow","triangle:green","square:blue","square:blue","triangle:green","circle:yellow"]);
  const U2=[
    math("Learner's Book · Getting started",`${LBp(36)}. How many?`,[
      pic(fill("green","There are ___ green shapes.","6","🟩"),IMG("u02-lb-gs-count")),
      pic(fill("blue","There are ___ blue shapes.","4","🔵"),IMG("u02-lb-gs-count")),
      pic(fill("red","There are ___ red shapes.","5","🔺"),IMG("u02-lb-gs-count"))
    ],"6 green squares, 4 blue circles and 5 red triangles."),
    math("Learner's Book 2.1 · 3D shapes",`${LBp(38)}–39. You can hold a 3D shape in your hand. 3D shapes have faces. Many also have edges. 3D shapes can have flat faces or curved surfaces.`,[
      pic(fill("cubes","Draw a ring around the cubes. How many cubes are there?","4","🧊"),IMG("u02-lb-3d-grid")),
      pic(fill("spheres","Colour the spheres blue. How many spheres are there?","5","🔵"),IMG("u02-lb-3d-grid"))
    ],"In the picture there are 4 cubes, 5 spheres and 4 cylinders."),
    math("Learner's Book 2.1 · Roll, stack and fit",`${LBp(40)}. Look at the shapes.`,[
      pic(multi("roll","Draw a ring around the shapes that will roll. Choose 2.",["sphere","cube","cylinder"],["sphere","cylinder"],"🛒"),IMG("u02-lb-roll-stack")),
      pic(multi("stack","Draw a ring around the shapes that you can stack. Choose 2.",["sphere","cube","cylinder"],["cube","cylinder"],"📚"),IMG("u02-lb-roll-stack")),
      choice("fitsq","Which 3D shape fits onto a 2D square?",["cube","sphere","cylinder"],"cube","⬜"),
      choice("missing","The cube fits onto the square and the cylinder fits onto the circle. Which 3D shape is missing?",["sphere","cube","cylinder"],"sphere","❓")
    ],"A sphere and a cylinder roll (curved surface). A cube and a cylinder stack (flat faces). A cube fits onto a square, a cylinder onto a circle. A sphere has no flat face, so it is missing."),
    math("Learner's Book 2.1 · Names, edges and faces",`${LBp(40)}–41. Join the name of the shape to the shape itself.`,[
      pic(select("green","The green shape is a ___.",["cube","sphere","cylinder"],"sphere","🟢"),IMG("u02-lb-names")),
      pic(select("bluecyl","The blue shape is a ___.",["cube","sphere","cylinder"],"cylinder","🔷"),IMG("u02-lb-names")),
      pic(fill("edges","How many edges does the cube have?","12","📦"),IMG("u02-lb-edges-faces"))
    ],"Green ball shape = sphere; blue can shape = cylinder; a cube has 12 edges and 6 faces."),
    math("Learner's Book 2.2 · 2D shapes",`${LBp(42)}–43. 2D shapes are flat. Squares have 4 sides. Triangles have 3 sides. A circle has one curved side.`,[
      fixed("hold","“I can hold a 3D shape in my hand. I can't hold a ___ shape.”",["2D","3D"],"2D","✋"),
      pic(fill("circles","How many circles are there?","5","⚪"),IMG("u02-lb-2d-grid")),
      pic(fill("triangles","How many triangles are there?","3","🔺"),IMG("u02-lb-2d-grid"))
    ],"2D shapes are flat — you can't hold them. The grid has 5 circles, 3 triangles, 3 squares and 1 rectangle.",{readingId:"u2-we1"}),
    math("Learner's Book 2.2 · Straight or curved?",`${LBp(44)}. A circle has curved sides. A square has straight sides.`,[
      pic(fixed("rect","A rectangle has 4 ___ sides.",["curved","straight"],"straight","▭"),IMG("u02-lb-sides")),
      pic(fixed("tri","A triangle has ___ straight sides.",["1","2","3","4"],"3","🔺"),IMG("u02-lb-sides")),
      pic(fill("straight","Match each shape to the correct cloud. How many shapes have straight sides?","6","☁️"),IMG("u02-lb-clouds"))
    ],"A rectangle has 4 straight sides; a triangle has 3. Straight: 3 triangles + 3 squares = 6. Curved: 4 circles."),
    math("Learner's Book · Check your progress",`${LBp(47)}.`,[
      choice("six","Which shape has 6 faces or surfaces?",["sphere","cylinder","cube"],"cube","🎲"),
      pic(multi("hole","Which shapes will go through this round hole? Choose 2.",["cube","sphere","cylinder"],["sphere","cylinder"],"🕳️"),IMG("u02-lb-cyp-hole")),
      pic(select("allflat","Which shape has all flat faces?",["cube","sphere","cylinder"],"cube","🟧"),IMG("u02-lb-cyp-flat")),
      pic(select("noflat","Which shape has no flat faces?",["cube","sphere","cylinder"],"sphere","🟢"),IMG("u02-lb-cyp-flat")),
      pic(choice("four","Draw a ring round the shape that has 4 sides.",["circle","square","triangle"],"square","⬛"),IMG("u02-lb-cyp-4sides"))
    ],"A cube has 6 faces. A sphere and a cylinder go through a round hole. Cube: all flat faces; cylinder: some flat faces; sphere: no flat faces. A square has 4 sides."),
    math("Workbook 2.1 · 3D shapes",`${WBp(30)}–35. Draw a ring around the correct label.`,[
      pic(fixed("top","The top arrow points to a ___.",["face","edge"],"face","⬆️"),IMG("u02-wb-labels")),
      pic(fixed("bottom","The bottom arrow points to an ___.",["face","edge"],"edge","⬇️"),IMG("u02-wb-labels")),
      pic(fixed("cylsurf","The arrow on the cylinder points to a ___ surface.",["curved","flat"],"curved","🥫"),IMG("u02-wb-labels")),
      pic(multi("onlyflat","Draw a ring around the shapes that have only flat faces. Choose 2.",["the box","the biscuit tin","the basketball","the football","the pencil","the puzzle cube"],["the box","the puzzle cube"],"📦"),IMG("u02-wb-roll-objects")),
      select("spsurf","A sphere has a ___ surface. (edges · curved · faces · flat)",["edges","curved","faces","flat"],"curved","🔵"),
      pic(select("paint","Write the name of the shape that the paint tin looks like.",["cube","sphere","cylinder"],"cylinder","🎨"),IMG("u02-wb-objects")),
      pic(select("block","Write the name of the shape that the ABC block looks like.",["cube","sphere","cylinder"],"cube","🔤"),IMG("u02-wb-objects"))
    ],"Face on top, edge at the side; a cylinder has a curved surface. The box and the puzzle cube have only flat faces. A sphere has a curved surface. Paint tin = cylinder, ABC block = cube, globe = sphere."),
    math("Workbook 2.2 · 2D shapes",`${WBp(37)}–40. Look at the shapes.`,[
      pic(fill("curves","How many shapes have curves?","3","〰️"),IMG("u02-wb-curves")),
      pic(fill("onlystr","How many shapes have only straight sides?","4","📐"),IMG("u02-wb-curves")),
      pic(fill("house","Look at the house. How many squares?","5","🏠"),IMG("u02-wb-house")),
      pic(fill("wbcirc","How many circles?","6","🔴"),IMG("u02-wb-colour")),
      pic(fill("threeD","Draw a ring around all the 3D shapes. How many 3D shapes are there?","5","🧊"),IMG("u02-wb-3d"))
    ],"Curves: heart, half circle, circle = 3. Only straight sides: trapezium, star, cross shape, rectangle = 4. The house has 5 square windows. There are 6 circles (and 6 triangles, 6 squares). The 3D shapes are the sphere, cube, pyramid, cylinder and cuboid = 5."),
    math("Workbook 2.2 · What shape am I?",`${WBp(41)}. Challenge.`,[
      select("sq","I have 4 straight sides. The sides are all the same length. I am a ___.",["square","rectangle","circle","triangle"],"square","🟦"),
      select("rc","I have 4 straight sides. Two of the sides are longer than the other two sides. I am a ___.",["square","rectangle","circle","triangle"],"rectangle","▭")
    ],"All 4 sides the same length → square. 2 long and 2 short sides → rectangle. One curved side → circle. Three straight sides → triangle."),
    math("2D shapes: count and sides",NEW(LBp(43),WBp(40)),[
      vis(fill("weTri","How many triangles are there?","5","🔺"),WE1_ROW),
      vis(fill("weCirc","How many circles are there?","4","🟡"),WE1_ROW),
      shapes(choice("three","Which shape has 3 straight sides?",["triangle","square","circle"],"triangle","📐"),{triangle:"triangle:green",square:"square:blue",circle:"circle:yellow"}),
      vis(fill("tblTri","Write the number of sides for the triangle.","3","🔢"),V.table(["Shape","sphere","triangle","square","rectangle"],[["Sides","0","?","4","4"]])),
      vis(fill("tblSq","Write the number of sides for the square.","4","🔢"),V.table(["Shape","sphere","triangle","square","rectangle"],[["Sides","0","3","?","4"]]))
    ],"Worked example 1: 4 circles, 3 squares, 5 triangles. A triangle has 3 sides; a square and a rectangle have 4 sides.")
  ];
  // New words Unit 2: tên hình (vẽ bằng code / ảnh không in tên), định nghĩa Glossary, câu "I can't hold a 2D shape." (LB tr. 42).
  const NW2=[
    math("New words · Shape names",`${LBp(38)}–44. What is it? Type the word.`,[
      vis(nw("circle","What is it? Write the word.",["circle"],"⚪"),V.row(["circle:yellow"])),
      vis(nw("square","What is it? Write the word.",["square"],"🟦"),V.row(["square:blue"])),
      vis(nw("triangle","What is it? Write the word.",["triangle"],"🔺"),V.row(["triangle:green"])),
      pic(nw("cube","What is the pink shape? Write the word.",["cube"],"🧊"),IMG("u02-lb-edges-faces")),
      pic(nw("sphere","What is the blue shape? Write the word.",["sphere"],"🔵"),IMG("u02-lb-edges-faces")),
      pic(nw("cylinder","What is the orange shape? Write the word.",["cylinder"],"🥫"),IMG("u02-lb-edges-faces")),
      vis(sent("sCircle","Write a sentence about this shape.","It is a circle.","circle"),V.row(["circle:red"]))
    ],"circle · square · triangle · cube · sphere · cylinder · “It is a circle.”"),
    math("New words · Geometry words",`${GL} and ${LBp(42)}. Read the meaning. Type the word.`,[
      nw("rect","___: a 2D shape with 4 sides, the opposite sides are equal in length",["rectangle"],"▭"),
      nw("face","___: a flat surface on a 3D shape",["face"],"⬛"),
      nw("edge","___: where two surfaces meet",["edge"],"📐"),
      nw("curved","___: not straight — a circle has ___ sides",["curved"],"〰️"),
      nw("straight","___: not curved or bending",["straight"],"📏"),
      order("hold",["can't","I","a","hold","2D","shape"],["I can't hold a 2D shape","I cannot hold a 2D shape"])
    ],"rectangle · face · edge · curved · straight · “I can't hold a 2D shape.”")
  ];
  // Cambridge practice Unit 2: hình cắt riêng từ LB tr. 36 (cube, sphere, cylinder) và tr. 47 (circle, square, triangle); câu LB tr. 42–43.
  const CP2=[
    math("Cambridge practice · Vocabulary write",`${LBp(36)}–43. Look and copy the word. Then listen and write it again.`,[
      pic(try1("cSphere","sphere","🔵"),IMG("u02-lb-m-sphere")),try2("cSphereb","sphere","🔊"),
      pic(try1("cTri","triangle","🔺"),IMG("u02-lb-m-triangle")),try2("cTrib","triangle","🔊"),
      try1("cFace","face","⬛"),try2("cFaceb","face","🔊")
    ],"sphere · triangle · face (a flat surface on a 3D shape)"),
    math("Cambridge practice · Listen and write",`${LBp(38)} and ${LBp(42)}. Listen. Write the shape word.`,[
      listen("lRect","rectangle",["rectangle"]),
      listen("lEdge","edge",["edge"])
    ],"rectangle · edge"),
    math("Cambridge practice · Look and match",`${LBp(36)} and ${LBp(47)}. Match each shape to its name.`,[
      match("mShapes","Look and match. Draw a line from each shape to its name.",
        [{img:IMG("u02-lb-m-circle")},{img:IMG("u02-lb-m-square")},{img:IMG("u02-lb-m-cube")},{img:IMG("u02-lb-m-cylinder")}],
        ["cylinder","circle","cube","square"],["circle","square","cube","cylinder"])
    ],"yellow round shape → circle · blue shape → square · pink 3D shape → cube · orange 3D shape → cylinder"),
    math("Cambridge practice · Fill in the blanks",`${LBp(42)}–43. Choose a word or number from the box.`,[
      fill("gSq","Squares have ___ sides.","4","✏️"),
      fill("gTri","Triangles have ___ sides.","3","✏️"),
      fill("gCirc","A circle has one ___ side.","curved","✏️")
    ],"Squares have 4 sides. Triangles have 3 sides. A circle has one curved side.",{wordBank:["4","3","curved","straight"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u2",title:"Unit 2 · Geometry",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 2 · Learner's Book pp. 36–47 · Workbook pp. 30–42",
      groups:groupsOf([["Getting started","Learner's Book page 36",1],["2.1 3D shapes","Learner's Book pages 38–41",3],["2.2 2D shapes","Learner's Book pages 42–44",2],
        ["Check your progress","Learner's Book page 47",1],["Workbook 2.1–2.2","Workbook pages 30–41",3],["New question types","Shapes · table",1],["New words","Type the words",NW2.length],["Cambridge practice","Write · listen · match",CP2.length]]),
      questions:[...U2,...NW2,...CP2],
      readings:[
        notes("notes-cam-s1-ma-u2","Remember — Unit 2","Primary Mathematics 1 · Unit 2",[
          {date:"",heading:"Learner's Book · Unit 2 · Geometry",items:[
            "Key words 2.1: 3D, cube, cylinder, edge, face, sphere",
            "3D shapes: you can hold a 3D shape in your hand. 3D shapes have faces. Many also have edges.",
            "Faces: 3D shapes can have flat faces or curved surfaces.",
            "Roll or stack: shapes with a curved surface roll (sphere, cylinder); shapes with flat faces stack (cube, cylinder).",
            "Cube: 6 faces and 12 edges. Cylinder: 2 flat faces and a curved surface. Sphere: one curved surface.",
            "Key words 2.2: 2D, circle, curved, rectangle, square, straight, triangle",
            "2D shapes are flat. I can hold a 3D shape in my hand. I can't hold a 2D shape.",
            "Sides: squares have 4 sides. Triangles have 3 sides. A circle has one curved side. A rectangle has 4 straight sides."]},
          {date:"",heading:"Workbook · Unit 2",items:[
            "Tip: a flat face won't roll but it will slide.",
            "Tip: square — 4 straight sides all the same length; rectangle — two sides longer than the other two sides.",
            "Tip: some shapes fit together with no spaces, like squares."]},
          {date:"",heading:"New words · Unit 2",items:["New words: circle, square, triangle, rectangle, cube, sphere, cylinder, face, edge, curved, straight"]}
        ]),
        ref("u2-we1","Worked example 1 · How many shapes?","Learner's Book page 43 · 2.2 2D shapes",[IMG("u02-lb-we1")],"How many circles are there? How many squares are there? How many triangles are there? Answer: There are 4 circles. There are 3 squares. There are 5 triangles. Squares have 4 sides. Triangles have 3 sides. A circle has one curved side.")
      ]}
  });

  // ═════════ UNIT 3 · Fractions ═════════ LB tr. 48–55 · WB tr. 43–48
  // Đọc trên ảnh: GS bánh quy 2 phần bằng nhau, thanh sô-cô-la 2 phần bằng nhau; tr.51 câu 3: mũi tên/ngũ giác gấp đúng nửa, hình chữ thập/hình xanh nhạt không;
  // CYP tr.54 câu 1: chữ nhật cam (2 phần) và tròn đỏ là half; tr.55 câu 3: chữ nhật cam ✗, vuông hồng ✓, diều ✓, ngũ giác ✗.
  // WB tr.45: Marcus lấy miếng to nhất → more than half; câu 6: hàng 1 hình cuối, hàng 2 hình đầu, hàng 3 hình giữa; tr.46 câu 8: kẹo yes, chữ nhật (đường chéo) yes, mũi tên no; tr.48 câu 14: 8 ô → tô 4.
  const U3=[
    math("Learner's Book · Getting started",`${LBp(48)}. This cookie is a whole. This bar of chocolate is a whole.`,[
      pic(fill("cookie","How many parts is the cookie cut into?","2","🍪"),IMG("u03-lb-gs")),
      pic(fixed("same","Are the two parts of the cookie the same as each other?",["yes","no"],"yes","🟰"),IMG("u03-lb-gs")),
      pic(fill("choc","How many parts is the chocolate cut into?","2","🍫"),IMG("u03-lb-gs"))
    ],"The cookie is cut into 2 parts and the chocolate bar into 2 parts. The parts are the same size."),
    math("Learner's Book 3.1 · Fractions",`${LBp(48)}–49. A fraction is part of a whole. We use fractions to help us share fairly. We both get the same, half each.`,[
      choice("whole","A fraction is part of a ___.",["whole","pair","shoe"],"whole","🧩"),
      choice("shoe","This is a pair of shoes. Two shoes make a pair. One shoe is ___ of that pair.",["half","a whole","two"],"half","👟")
    ],"A fraction is part of a whole. Two shoes make a pair, so one shoe is half of that pair."),
    math("Learner's Book 3.1 · Worked examples",`${LBp(50)}. Find half of a square. Is this shape cut in half?`,[
      choice("equal","“Each part is a half. Both parts are the same size. They are ___.”",["equal","different","wholes"],"equal","🟪"),
      fixed("arrow","Worked example 2: the line goes through the arrow, but both parts are different. Is the arrow cut in half?",["yes","no"],"no","⬆️")
    ],"Halves are 2 equal parts (the same size). The arrow's two parts are different, so it isn't a half.",{readingId:"u3-we"}),
    math("Learner's Book 3.1 · Folded in half?",`${LBp(51)}. Draw a ring around the shapes that have been folded in half. Look at the red dashed fold lines.`,[
      pic(fixed("f-arrow","The blue arrow: has it been folded in half?",["yes","no"],"yes","➡️"),IMG("u03-lb-folded")),
      pic(fixed("f-cross","The orange cross: has it been folded in half?",["yes","no"],"no","➕"),IMG("u03-lb-folded")),
      pic(fixed("f-pent","The yellow pentagon: has it been folded in half?",["yes","no"],"yes","⬟"),IMG("u03-lb-folded")),
      pic(fixed("f-blue","The light blue shape: has it been folded in half?",["yes","no"],"no","🟦"),IMG("u03-lb-folded"))
    ],"The fold lines through the middle of the arrow and the pentagon make 2 equal parts. The lines near the bottom of the cross and the light blue shape make parts that are not equal."),
    math("Learner's Book 3.1 · Let's investigate",`${LBp(53)}. Fold and cut 2 paper squares.`,[
      pic(choice("tri","Fold one square in half, corner to corner. Cut along the fold line. You have 2 ___.",["triangles","squares","circles"],"triangles","🔷"),IMG("u03-lb-investigate")),
      pic(choice("small","Fold the other square side to side and cut. Fold the halves in half and cut along the fold. You have 4 small ___.",["squares","triangles","circles"],"squares","🟨"),IMG("u03-lb-investigate"))
    ],"Corner to corner → 2 triangles (then 2 small triangles). Side to side → 2 halves → 4 small squares."),
    math("Learner's Book · Check your progress",`${LBp(54)}–55.`,[
      pic(multi("showhalf","Draw a ring around the shapes that show a half. Choose 2.",["the orange rectangle","the blue rectangle with a cross","the red circle","the pink square","the green circle"],["the orange rectangle","the red circle"],"⭕"),IMG("u03-lb-cyp-half")),
      pic(fixed("c-orange","Is half of the orange and white rectangle coloured?",["✓ yes","✗ no"],"✗ no","🟧"),IMG("u03-lb-cyp-coloured")),
      pic(fixed("c-pink","Is half of the pink and white square coloured?",["✓ yes","✗ no"],"✓ yes","🩷"),IMG("u03-lb-cyp-coloured")),
      pic(fixed("c-kite","Is half of the yellow and white kite coloured?",["✓ yes","✗ no"],"✓ yes","🪁"),IMG("u03-lb-cyp-coloured")),
      pic(fixed("c-pent","Is half of the red and white shape coloured?",["✓ yes","✗ no"],"✗ no","🔺"),IMG("u03-lb-cyp-coloured")),
      pic(fixed("eq-rect","Look at the rectangle with a line near the top (second row, last shape). Does it have equal parts?",["yes","no"],"no","▭"),IMG("u03-lb-cyp-equal"))
    ],"The orange rectangle (2 equal parts) and the red circle (a line through the middle) show halves. Pink square and kite: half coloured ✓. Orange rectangle and red shape: not half ✗. A line near the top does not make equal parts."),
    math("Workbook 3.1 · Fractions",`${WBp(45)}–46.`,[
      pic(choice("pizza","Sofia cut each pizza into 2 pieces. Marcus took the biggest piece. Marcus took:",["half a pizza","more than half a pizza","less than half a pizza"],"more than half a pizza","🍕"),IMG("u03-wb-pizza")),
      pic(fixed("row1","Top row: which picture shows two equal parts?",["the first picture","the middle picture","the last picture"],"the last picture","1️⃣"),IMG("u03-wb-equal-rows")),
      pic(fixed("row2","Middle row: which picture shows two equal parts?",["the first picture","the middle picture","the last picture"],"the first picture","2️⃣"),IMG("u03-wb-equal-rows")),
      pic(fixed("row3","Bottom row: which picture shows two equal parts?",["the first picture","the middle picture","the last picture"],"the middle picture","3️⃣"),IMG("u03-wb-equal-rows")),
      pic(fixed("sweet","Has the sweet (first shape) been cut in half?",["yes","no"],"yes","🍬"),IMG("u03-wb-cut-half")),
      pic(fixed("arrowup","Has the arrow shape (last shape) been cut in half?",["yes","no"],"no","⬆️"),IMG("u03-wb-cut-half"))
    ],"The biggest piece is more than half a pizza. Two equal parts: the triangle cut down the middle, the circle cut down the middle, the square cut down the middle. The sweet is cut in half; the arrow is not (the parts are different)."),
    math("Workbook 3.1 · Challenge",`${WBp(48)}.`,[
      pic(fill("colourhalf","Colour half of this shape. How many small squares do you colour?","4","🖍️"),IMG("u03-wb-colour-half")),
      free("ways","How many different ways can you halve a square? Draw or tell some ways.","✂️")
    ],"The shape has 8 small squares, so half is 4 small squares. A square can be halved side to side, top to bottom, or corner to corner."),
    math("Halves",NEW(LBp(49),WBp(48)),[
      vis(fill("pair","Two shoes make a pair. How many shoes make a pair?","2","👟"),V.row(["emoji:👟","emoji:👟"])),
      tap("tapHalf","Colour half of this shape: tap the boxes to colour 4 of the 8 squares.",4,{cols:4,cells:8,color:"blue"})
    ],"Two shoes make a pair, so one shoe is half. Half of 8 squares is 4 squares.")
  ];
  // New words Unit 3: equal, fraction, half, pair, part, whole (Key words + Glossary); câu mẫu LB tr. 49–50.
  const NW3=[
    math("New words · Fraction words",`${GL}. Key words: equal, fraction, half, pair, part. Read the meaning. Type the word.`,[
      nw("fraction","___: a part of a whole",["fraction"],"🧩"),
      nw("half","___: one of two equal parts",["half"],"🌗"),
      nw("whole","___: all the parts of something",["whole"],"🟠"),
      nw("part","___: a piece of a whole",["part"],"🍕"),
      nw("equal","___: the same as — these glasses contain an ___ amount of juice",["equal"],"🟰"),
      nw("pair","Two shoes make a ___.",["pair"],"👟"),
      pic(nw("cookie","The cookie is cut into 2 equal parts. Each part is a ___.",["half"],"🍪"),IMG("u03-lb-gs")),
      nw("two","How many halves make a whole? Write the number in words.",["two"],"2️⃣")
    ],"fraction · half · whole · part · equal · pair · half · two halves make a whole"),
    math("New words · Sentences",`${LBp(49)}–50. Put the words in order or write a sentence.`,[
      order("shoes",["a","Two","make","shoes","pair"],["Two shoes make a pair"]),
      order("oneShoe",["is","a","One","of","shoe","half","pair","that"],["One shoe is half of that pair"]),
      order("size",["same","Both","the","size","are","parts"],["Both parts are the same size"]),
      pic(sent("sPizza","Look at the first pizza. Write a sentence about how it is cut.","It is cut in half.","half"),IMG("u03-wb-pizza")),
      sent("sFraction","What is a fraction? Write a sentence.","A fraction is part of a whole.","part whole")
    ],"“Two shoes make a pair.” · “One shoe is half of that pair.” · “Both parts are the same size.” · “It is cut in half.” · “A fraction is part of a whole.”")
  ];
  // Cambridge practice Unit 3: bánh quy nguyên / cắt đôi (LB tr. 48), đôi giày (LB tr. 49); câu LB tr. 48–50.
  const CP3=[
    math("Cambridge practice · Vocabulary write",`${LBp(48)}–50. Look and copy the word. Then listen and write it again.`,[
      pic(try1("cHalf","half","🌗"),IMG("u03-lb-m-cookie-cut")),try2("cHalfb","half","🔊"),
      pic(try1("cWhole","whole","🍪"),IMG("u03-lb-m-cookie")),try2("cWholeb","whole","🔊"),
      try1("cPart","part","🧩"),try2("cPartb","part","🔊")
    ],"half · whole · part"),
    math("Cambridge practice · Listen and write",`${LBp(48)}–49. Listen. Write the word.`,[
      listen("lFraction","fraction",["fraction"]),
      listen("lEqual","equal",["equal"])
    ],"fraction · equal"),
    math("Cambridge practice · Look and match",`${LBp(48)}–49. Match each picture to the words.`,[
      match("mHalf","Look and match. Draw a line from each picture to the words.",
        [{img:IMG("u03-lb-m-cookie")},{img:IMG("u03-lb-m-cookie-cut")},{img:IMG("u03-lb-m-shoes")}],
        ["a pair","a whole","two halves"],["a whole","two halves","a pair"])
    ],"the cookie → a whole · the cut cookie → two halves · two shoes → a pair"),
    math("Cambridge practice · Fill in the blanks",`${LBp(48)}–50. Choose a word from the box.`,[
      fill("gWhole","A fraction is part of a ___.","whole","✏️"),
      fill("gPair","Two shoes make a ___.","pair","✏️"),
      fill("gSame","Each part is a half. Both parts are the ___ size.","same","✏️")
    ],"A fraction is part of a whole. Two shoes make a pair. Both parts are the same size.",{wordBank:["whole","pair","same","different"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u3",title:"Unit 3 · Fractions",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 3 · Learner's Book pp. 48–55 · Workbook pp. 43–48",
      groups:groupsOf([["Getting started","Learner's Book page 48",1],["3.1 Fractions","Learner's Book pages 49–53",4],["Check your progress","Learner's Book pages 54–55",1],
        ["Workbook 3.1","Workbook pages 45–48",2],["New question types","Shoes · tap to colour half",1],["New words","Type the words",NW3.length],["Cambridge practice","Write · listen · match",CP3.length]]),
      questions:[...U3,...NW3,...CP3],
      readings:[
        notes("notes-cam-s1-ma-u3","Remember — Unit 3","Primary Mathematics 1 · Unit 3",[
          {date:"",heading:"Learner's Book · Unit 3 · Fractions",items:[
            "Key words: equal, fraction, half, pair, part",
            "Fraction: a fraction is part of a whole.",
            "Share fairly: we use fractions to help us share fairly. We both get the same, half each.",
            "Pair: two shoes make a pair. One shoe is half of that pair.",
            "Half: each part is a half. Both parts are the same size. They are equal.",
            "Not a half: if both parts are different, it isn't a half.",
            "Whole: 2 halves of the same shape fit together to make a whole."]},
          {date:"",heading:"Workbook · Unit 3",items:[
            "Key words: fraction, half, part",
            "Tip: a shape can be cut in half in different ways — side to side, top to bottom, corner to corner.",
            "Tip: a piece bigger than the other piece is more than half."]},
          {date:"",heading:"New words · Unit 3",items:["New words: fraction, half, whole, part, equal, pair"]}
        ]),
        ref("u3-we","Worked examples 1 and 2 · Half or not?","Learner's Book page 50 · 3.1 Fractions",[IMG("u03-lb-we")],"Worked example 1: Find half of a square. Answer: Each part is a half. Both parts are the same size. They are equal. Worked example 2: Is this shape cut in half? Answer: I can see a line through this shape. Both parts are different, so this isn't a half.")
      ]}
  });

  // ═════════ UNIT 4 · Measures (+ Project 1 · Snakes) ═════════ LB tr. 56–66 · WB tr. 49–55
  // Đọc trên ảnh: GS hươu cao hơn = con bên trái; nhà thấp hơn: a bên trái, b bên phải; WE1 tháp A 6, B 8, C 3 khối;
  // tr.59 câu 2: cậu bé áo xanh 13 khối, chuột 4, thỏ 7, cậu bé áo xanh lá 15 (sách không ghi tên dưới hình nên không hỏi Arun/Marcus);
  // tr.62: cá sấu dài hơn mèo, rắn dài hơn giun; sông bên trái rộng hơn; kẹo mút cam mảnh hơn; CYP: ếch giữa ngắn nhất, đà điểu phải cao nhất, cá sấu dưới-phải dài nhất.
  // WB: cây mảnh nhất = cây đầu; bút chì phải dài hơn; khăn phải dài hơn; thang phải ngắn hơn; tàu dưới ngắn hơn; xe dài nhất ở dưới cùng; sâu 4 và 6 vòng tròn.
  const TOWERS=V.counters([["gray",6],["red",8],["blue",3]],8);
  const CUBES_TALL=V.table(["Character","Boy in blue","Mouse","Rabbit","Boy in green"],[["Cubes tall","13","4","7","15"]]);
  const U4=[
    math("Learner's Book · Getting started",`${LBp(56)}.`,[
      pic(fixed("giraffe","Draw a ring around the taller giraffe.",["the giraffe on the left","the giraffe on the right"],"the giraffe on the left","🦒"),IMG("u04-lb-giraffes")),
      pic(fixed("houseA","Pair a: draw a ring around the shorter house.",["the house on the left","the house on the right"],"the house on the left","🏠"),IMG("u04-lb-houses")),
      pic(fixed("houseB","Pair b: draw a ring around the shorter house.",["the house on the left","the house on the right"],"the house on the right","🏡"),IMG("u04-lb-houses"))
    ],"The giraffe on the left is taller. In pair a the left house is shorter; in pair b the right house is shorter."),
    math("Learner's Book 4.1 · Length",`${LBp(57)}. Length is the measurement of something from one end to the other.`,[
      choice("length","Length is the measurement of something from one end to the ___.",["other","top","middle"],"other","📏"),
      select("tallest","tall, taller, ___",["tallest","tall","shortest"],"tallest","📐"),
      select("thinnest","thin, thinner, ___",["thinnest","thick","widest"],"thinnest","➖")
    ],"Length is from one end to the other. long, longer, longest · short, shorter, shortest · tall, taller, tallest · thin, thinner, thinnest · wide, wider, widest."),
    math("Learner's Book 4.1 · Towers and cubes",`${LBp(58)}–59. Colour the tallest tower of blocks red. Colour the shortest tower of blocks blue.`,[
      choice("weB","“Tower B is higher than the others, so it is the ___.”",["tallest","shortest","widest"],"tallest","🗼"),
      pic(fixed("lion","Draw a ring around the taller animal: the lions.",["the lion on the left","the lion on the right"],"the lion on the left","🦁"),IMG("u04-lb-taller-animals")),
      pic(fixed("monkey","Draw a ring around the taller animal: the monkeys.",["the monkey on the left","the monkey on the right"],"the monkey on the left","🐒"),IMG("u04-lb-taller-animals")),
      pic(fill("rabbit","How many cubes tall is the rabbit?","7","🐰"),IMG("u04-lb-cubes-tall")),
      pic(fill("mouse","How many cubes tall is the mouse?","4","🐭"),IMG("u04-lb-cubes-tall")),
      pic(fill("boyblue","How many cubes tall is the boy in blue?","13","🧒"),IMG("u04-lb-cubes-tall"))
    ],"Tower B is the tallest and tower C is the shortest. The left lion and the left monkey are taller. Rabbit 7 cubes, mouse 4 cubes, boy in blue 13 cubes, boy in green 15 cubes.",{readingId:"u4-we1"}),
    math("Learner's Book 4.1 · Longer, shorter, wider, thinner",`${LBp(60)}–63. The length of something is how far it is from one end to the other. The height of something is how far it is from the bottom to the top.`,[
      pic(fixed("pencilL","Worked example 2: which pencil is the longest?",["the first pencil","the middle pencil","the last pencil"],"the last pencil","✏️"),IMG("u04-lb-pencils")),
      pic(fixed("pencilS","Which pencil is the shortest?",["the first pencil","the middle pencil","the last pencil"],"the middle pencil","✏️"),IMG("u04-lb-pencils")),
      pic(fixed("croc","Write longer or shorter: the crocodile is ___ than the cat.",["longer","shorter"],"longer","🐊"),IMG("u04-lb-longer-shorter")),
      pic(fixed("worm","Write longer or shorter: the worm is ___ than the snake.",["longer","shorter"],"shorter","🪱"),IMG("u04-lb-longer-shorter")),
      pic(fixed("river","Which river is wider?",["the river on the left","the river on the right"],"the river on the left","🌊"),IMG("u04-lb-rivers")),
      pic(fixed("lolly","Which lollipop is the thinnest?",["the round lollipop","the orange lollipop"],"the orange lollipop","🍭"),IMG("u04-lb-lollipops"))
    ],"The last pencil is the longest; the middle pencil is the shortest. The crocodile is longer than the cat; the worm is shorter than the snake. The left river is wider. The orange lollipop is the thinnest."),
    math("Learner's Book · Check your progress",`${LBp(65)}.`,[
      pic(fixed("frog","Draw a ring around the shortest frog.",["the first frog","the middle frog","the last frog"],"the middle frog","🐸"),IMG("u04-lb-cyp-frogs")),
      pic(fixed("ostrich","Draw a ring around the tallest ostrich.",["the first ostrich","the middle ostrich","the last ostrich"],"the last ostrich","🦤"),IMG("u04-lb-cyp-ostriches")),
      pic(choice("crocL","Draw a ring around the longest crocodile.",["the top left crocodile","the top right crocodile","the small crocodile at the bottom","the bottom right crocodile"],"the bottom right crocodile","🐊"),IMG("u04-lb-cyp-crocodiles"))
    ],"Shortest frog: the middle one. Tallest ostrich: the last one. Longest crocodile: the bottom right one."),
    math("Learner's Book · Project 1 · Snakes",`${LBp(66)}. Your first challenge is to make a snake! Put your snake near other people's snakes.`,[
      choice("snakeHow","Who has made the longest snake? How do you know?",["Put the snakes side by side and compare the two ends","Look at the colours of the snakes","Count the eyes of the snakes"],"Put the snakes side by side and compare the two ends","🐍"),
      free("snakeSay","What else could you say about your snakes? Use the words longer, shorter, wider or thinner.","💬")
    ],"Put the snakes next to each other with the ends lined up: the snake whose other end is further away is the longest.",{readingId:"u4-project1"}),
    math("Workbook 4.1 · Length",`${WBp(49)}–53.`,[
      pic(fixed("thintree","Colour the thinnest tree.",["the first tree","the middle tree","the last tree"],"the first tree","🌳"),IMG("u04-wb-trees")),
      pic(fixed("wbpencil","Colour the longer pencil.",["the pencil on the left","the pencil on the right"],"the pencil on the right","✏️"),IMG("u04-wb-pencils")),
      pic(fixed("scarf","Colour the longer scarf.",["the scarf on the left","the scarf on the right"],"the scarf on the right","🧣"),IMG("u04-wb-scarves-kites")),
      pic(fixed("ladder","Colour the shorter ladder.",["the ladder on the left","the ladder on the right"],"the ladder on the right","🪜"),IMG("u04-wb-ladders-trains")),
      pic(fixed("bottle","Colour the shorter bottle blue.",["the bottle on the left","the bottle on the right"],"the bottle on the left","🍶"),IMG("u04-wb-bottles-trees")),
      pic(fixed("longcar","The longest car is ___.",["the car at the top left","the car at the top right","the car in the middle","the car at the bottom"],"the car at the bottom","🚗"),IMG("u04-wb-cars")),
      pic(fixed("ribbon2","Colour the longest ribbon in the middle row.",["the first ribbon","the middle ribbon","the last ribbon"],"the middle ribbon","🎀"),IMG("u04-wb-ribbons"))
    ],"Thinnest tree: the first. Longer pencil and scarf: on the right. Shorter ladder: on the right. Shorter bottle: on the left. Longest car: at the bottom. Middle row: the middle ribbon is the longest."),
    math("Workbook 4.1 · Challenge",`${WBp(53)}. These caterpillars are made of circles.`,[
      pic(fill("catLong","How many circles does the longer caterpillar have (not counting the head)?","6","🐛"),IMG("u04-wb-caterpillars")),
      pic(fill("catShort","How many circles does the shorter caterpillar have (not counting the head)?","4","🐛"),IMG("u04-wb-caterpillars"))
    ],"The longer caterpillar has 6 circles and the shorter one has 4 circles. The longer caterpillar has more circles."),
    math("Compare lengths and heights",NEW(LBp(58),LBp(59),WBp(53)),[
      vis(fixed("towerT","Gray = tower A, red = tower B, blue = tower C. Which tower is the tallest?",["tower A","tower B","tower C"],"tower B","🗼"),TOWERS),
      vis(fill("towerC","How many blocks are in the shortest tower?","3","🧱"),TOWERS),
      vis(choice("tallest","Who is the tallest?",["Boy in blue","Mouse","Rabbit","Boy in green"],"Boy in green","📏"),CUBES_TALL),
      vis(fill("rabbitMouse","How many cubes taller is the rabbit than the mouse?","3","🐰"),CUBES_TALL),
      vis(fixed("catRow","This caterpillar has 4 circles. The other caterpillar has 6 circles. Is this caterpillar longer or shorter?",["longer","shorter"],"shorter","🐛"),V.row(rep(["circle:green"],4)))
    ],"Tower B (8 blocks) is the tallest; tower C (3 blocks) is the shortest. Boy in green: 15 cubes — the tallest. Rabbit 7 − mouse 4 = 3 cubes taller. 4 circles is shorter than 6 circles.")
  ];
  // New words Unit 4: long/short/tall/thin/wide và 3 cấp so sánh (bảng từ LB tr. 57), Glossary; câu "The bus is longer than the car." (LB tr. 62).
  const NW4=[
    math("New words · Length words",`${GL} and ${LBp(57)}. Read the meaning. Type the word.`,[
      nw("length","___: how long something is",["length"],"📏"),
      nw("tall","___: a ___ object has a large height",["tall"],"🦒"),
      nw("thin","___: a ___ object has a small width",["thin"],"🍭"),
      nw("wide","___: a ___ object has a large length from side to side",["wide"],"🚪"),
      nw("short","___: a ___ object has a small length or height",["short"],"🐸"),
      nw("longest","long, longer, ___",["longest"],"🐊"),
      nw("shorter","short, ___, shortest",["shorter"],"✏️"),
      nw("widest","wide, wider, ___",["widest"],"🌊")
    ],"length · tall · thin · wide · short · longest · shorter · widest"),
    math("New words · Compare",`${LBp(56)}–65. Look at the picture. Type the word or write a sentence.`,[
      pic(nw("giraffe","The giraffe on the left is ___ than the giraffe on the right.",["taller"],"🦒"),IMG("u04-lb-giraffes")),
      pic(nw("croc","The crocodile is ___ than the cat.",["longer"],"🐊"),IMG("u04-lb-longer-shorter")),
      pic(nw("river","The river on the left is ___ than the river on the right.",["wider"],"🌊"),IMG("u04-lb-rivers")),
      vis(nw("towerB","Gray = tower A, red = tower B, blue = tower C. Tower B is the ___.",["tallest"],"🗼"),TOWERS),
      order("bus",["bus","The","longer","is","than","car","the"],["The bus is longer than the car"]),
      pic(sent("sOstrich","Look at the last ostrich. Write a sentence.","It is the tallest.","tallest"),IMG("u04-lb-cyp-ostriches"))
    ],"taller · longer · wider · tallest · “The bus is longer than the car.” · “It is the tallest.”")
  ];
  // Cambridge practice Unit 4: tháp khối WE1 (vẽ bằng code), cá sấu/ếch CYP tr. 65; match: xe buýt, hươu, kẹo mút, cửa (LB tr. 61–63).
  const CP4=[
    math("Cambridge practice · Vocabulary write",`${LBp(57)}–65. Look and copy the word. Then listen and write it again.`,[
      vis(try1("cTallest","tallest","🗼"),TOWERS),try2("cTallestb","tallest","🔊"),
      pic(try1("cLongest","longest","🐊"),IMG("u04-lb-cyp-crocodiles")),try2("cLongestb","longest","🔊"),
      pic(try1("cShortest","shortest","🐸"),IMG("u04-lb-cyp-frogs")),try2("cShortestb","shortest","🔊")
    ],"tallest · longest · shortest"),
    math("Cambridge practice · Listen and write",`${LBp(57)}. Listen. Write the word.`,[
      listen("lWide","wide",["wide"]),
      listen("lShort","short",["short"])
    ],"wide · short"),
    math("Cambridge practice · Look and match",`${LBp(61)}–63. Match each picture to a length word.`,[
      match("mLength","Look and match. Draw a line from each picture to the word.",
        [{img:IMG("u04-lb-m-bus")},{img:IMG("u04-lb-m-giraffe")},{img:IMG("u04-lb-m-lollipop")},{img:IMG("u04-lb-m-door")}],
        ["thin","wide","long","tall"],["long","tall","thin","wide"])
    ],"bus → long · giraffe → tall · lollipop → thin · door → wide (“This is a wide door.”)"),
    math("Cambridge practice · Fill in the blanks",`${LBp(57)} and ${LBp(62)}. Choose a word from the box.`,[
      fill("gOther","Length is the measurement of something from one end to the ___.","other","✏️"),
      fill("gLonger","The bus is ___ than the car.","longer","✏️"),
      fill("gShorter","The car is ___ than the bus.","shorter","✏️")
    ],"Length is the measurement of something from one end to the other. The bus is longer than the car. The car is shorter than the bus.",{wordBank:["other","longer","shorter","taller"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u4",title:"Unit 4 · Measures",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 4 · Learner's Book pp. 56–66 (Project 1) · Workbook pp. 49–55",
      groups:groupsOf([["Getting started","Learner's Book page 56",1],["4.1 Length","Learner's Book pages 57–63",3],["Check your progress","Learner's Book page 65",1],
        ["Project 1 · Snakes","Learner's Book page 66",1],["Workbook 4.1","Workbook pages 50–53",2],["New question types","Towers · table · caterpillar",1],["New words","Type the words",NW4.length],["Cambridge practice","Write · listen · match",CP4.length]]),
      questions:[...U4,...NW4,...CP4],
      readings:[
        notes("notes-cam-s1-ma-u4","Remember — Unit 4","Primary Mathematics 1 · Unit 4",[
          {date:"",heading:"Learner's Book · Unit 4 · Measures",items:[
            "Length: length is the measurement of something from one end to the other.",
            "We can measure how long things are, how tall things are, or how far apart they are.",
            "Height: the height of something is how far it is from the bottom to the top.",
            "Words: long, longer, longest · short, shorter, shortest · tall, taller, tallest · thin, thinner, thinnest · wide, wider, widest",
            "Tallest: tower B is higher than the others, so it is the tallest. Tower C is lower than the others, so it is the shortest.",
            "Cubes: we can measure how tall something is in cubes.",
            "Project 1: make a snake and compare it with other snakes — longest, shortest, widest, thinnest."]},
          {date:"",heading:"Workbook · Unit 4",items:[
            "Key words: length, long, short, tall, thin, wide",
            "Tip: the shoe is longer than the pencil because the two ends of the shoe are further away from each other.",
            "Tip: the longer caterpillar has more circles than the shorter caterpillar."]},
          {date:"",heading:"New words · Unit 4",items:["New words: length · long, longer, longest · short, shorter, shortest · tall, taller, tallest · thin · wide, wider, widest"]}
        ]),
        ref("u4-we1","Worked example 1 · Towers of blocks","Learner's Book page 58 · 4.1 Length",[IMG("u04-lb-we1")],"Colour the tallest tower of blocks red. Colour the shortest tower of blocks blue. Answer: Tower B is higher than the others, so it is the tallest. Tower C is lower than the others, so it is the shortest."),
        ref("u4-project1","Project 1 · Snakes","Learner's Book page 66",[IMG("u04-lb-project1")],"Your first challenge is to make a snake! You could use card, paper, dough, pipe cleaners, ribbon, glue, tape, cubes, blocks... anything that you can find. Put your snake near other people's snakes. 1 What is the same about your snakes? What is different? 2 Who has made the longest snake? Who has made the shortest snake? How do you know? 3 Whose snake is widest? Whose snake is thinnest? How do you know? 4 What else could you say about your snakes?")
      ]}
  });

  // ═════════ UNIT 5 · Working with numbers to 10 (+ Project 2 · Compare the rows) ═════════ LB tr. 67–86 · WB tr. 56–69
  // Đọc trên ảnh: GS 8 ô tô, 6 bông hoa; tr.69 3 khối + 1; tr.70 ten frame 4 + 1; tr.72 câu 4: First 4 bạn, Then 5 bạn chạy tới, Now 9;
  // tr.75 domino 2 + 4 và 9 + 1; tường cộng 5|4, 2|3|2; tr.78 hạt 7, ten frame 5; tr.80 câu 2: 6 bạn, 2 bạn chạy đi; tr.81 chim 5, bay 3, còn 2;
  // CYP: tường 2|?|? với 4, 6; tường 0|2|3. Project 2: 4 khối cam, 10 khối xanh, thêm 6 khối trắng.
  // Bài 5.1 câu 3 (tr.72) in hình "FPO" (chưa có tranh) nên bỏ qua. WB: ten frame 6 + 2, 7 + 2; chim trên dây 2 + 4.
  const U5=[
    math("Learner's Book · Getting started",`${LBp(67)}–68. How many? Write the number in the box.`,[
      pic(fill("cars","How many cars are there?","8","🚗"),IMG("u05-lb-gs")),
      pic(fill("flowers","How many flowers are in the ten frame?","6","🌸"),IMG("u05-lb-gs")),
      fixed("six","Draw the domino pattern for 6. Is 6 an odd or even number?",["odd","even"],"even","🎲")
    ],"There are 8 cars and 6 flowers. 6 is even: it makes 3 pairs with none left over."),
    math("Learner's Book 5.1 · Addition as combining",`${LBp(69)}–70. Add two groups together to find out how many you have. Draw 1 more and complete the number sentence.`,[
      pic(fill("c3","There are 3 cubes. Draw 1 more. 3 add 1 equals ___.","4","🧊"),IMG("u05-lb-cubes3")),
      pic(fill("tf4","Draw 1 more counter. 4 add 1 equals ___.","5","🔵"),IMG("u05-lb-tf4")),
      fill("we1","Worked example 1: put 5 counters on a ten frame. Add 1 more. 5 add 1 equals ___.","6","➕")
    ],"3 add 1 equals 4. 4 add 1 equals 5. 5 add 1 equals 6 (a full top row and 1 more)."),
    math("Learner's Book 5.1 · Number stories",`${LBp(71)}–72. First – Then – Now. Write a number sentence for the story.`,[
      fill("we2","Worked example 2: There are 3 children playing football. 2 more children join them. 3 + 2 = ___","5","⚽"),
      pic(fill("first","Look at the story. How many children are in the park FIRST?","4","🌳"),IMG("u05-lb-park-add")),
      pic(fill("then","THEN some more children run into the park. How many children join them?","5","🏃"),IMG("u05-lb-park-add")),
      pic(fill("now","NOW: write the number sentence. 4 + 5 = ___","9","🧒"),IMG("u05-lb-park-add"))
    ],"Worked example 2: 3 + 2 = 5. Park story: first 4 children, then 5 more join them, now there are 9 children: 4 + 5 = 9.",{readingId:"u5-we2"}),
    math("Learner's Book 5.1 · Part-whole diagrams and dominoes",`${LBp(73)}–75. Combine the parts to find the whole.`,[
      pic(fill("pw42","4 add 2 equals ___.","6","🟢"),IMG("u05-lb-pw-4-2")),
      pic(fill("dom1","Write a number sentence for the first domino: 2 + 4 = ___","6","🎲"),IMG("u05-lb-dominoes")),
      pic(fill("dom2","Write a number sentence for the second domino: 9 + 1 = ___","10","🎲"),IMG("u05-lb-dominoes")),
      pic(fill("miss","10 is the whole and 4 is a part. What is the other part? 4 + ___ = 10","6","❓"),IMG("u05-lb-pw-q8")),
      pic(fill("zero","7 add 0 equals ___.","7","0️⃣"),IMG("u05-lb-pw-q8"))
    ],"4 + 2 = 6. Dominoes: 2 + 4 = 6 and 9 + 1 = 10. 4 + 6 = 10. 7 + 0 = 7."),
    math("Learner's Book 5.1 · Addition walls and number bonds",`${LBp(75)}–77. In an addition wall, the two numbers next to each other add up to the number above them.`,[
      pic(fill("w54","First wall: 5 and 4. What number goes at the top?","9","🧱"),IMG("u05-lb-walls")),
      pic(fill("w232","Third wall: 2, 3, 2 at the bottom. What number goes at the top?","10","🧱"),IMG("u05-lb-walls")),
      choice("bond","“A number bond is two numbers that add together to make a total.” Which is a number bond for 6?",["5 + 1 = 6","5 + 6 = 11","6 − 1 = 5"],"5 + 1 = 6","🔗"),
      pic(fill("bonds10","If 10 is the whole, what could the two parts be? How many different number sentences make 10 (from 0 + 10 to 10 + 0)?","11","🔟"),IMG("u05-lb-bonds10"))
    ],"5 + 4 = 9. 2 + 3 = 5 and 3 + 2 = 5, then 5 + 5 = 10. A number bond is two numbers that add together to make a total: 5 + 1 = 6. Number bonds for 10: 0+10, 1+9, 2+8, 3+7, 4+6, 5+5, 6+4, 7+3, 8+2, 9+1, 10+0 = 11 number sentences."),
    math("Learner's Book 5.2 · Subtraction as take away",`${LBp(78)}–81. If there are too many, you might need to take some away. Subtract is another way of saying take away.`,[
      choice("subtract","“Subtract is another way of saying ___.”",["take away","add","equals"],"take away","➖"),
      pic(fill("beads","Cross out 1 bead. 7 take away 1 equals ___.","6","📿"),IMG("u05-lb-beads")),
      pic(fill("ctr","Cross out 1 counter in the ten frame. 5 take away 1 = ___","4","🔵"),IMG("u05-lb-beads")),
      fill("ducks","Worked example 4: There were 5 ducks in the pond. 2 ducks left the pond. 5 − 2 = ___","3","🦆"),
      pic(fill("park","Write the sentences for this story: 6 take away 2 equals ___.","4","🏃"),IMG("u05-lb-park-sub")),
      pic(fill("birds","Write the number sentence for this story: 5 − 3 = ___","2","🐦"),IMG("u05-lb-birds"))
    ],"Subtract means take away. 7 − 1 = 6. 5 − 1 = 4. 5 ducks, 2 left: 5 − 2 = 3. 6 children, 2 run away: 6 − 2 = 4. 5 birds, 3 fly away: 5 − 3 = 2.",{readingId:"u5-we4"}),
    math("Learner's Book 5.2 · Take a part away from the whole",`${LBp(81)}–83. Use the part-whole diagram to help you. Estimate your answer first.`,[
      fill("we5","Worked example 5: 4 is the whole. 3 is the part to take away. 4 take away 3 equals ___.","1","🟢"),
      pic(fill("sw96","Complete the first subtraction wall: 9 at the top, 6 at the bottom. What is the missing number?","3","🧱"),IMG("u05-lb-subwalls"))
    ],"4 − 3 = 1. In the wall, 6 + 3 = 9, so 9 − 6 = 3.",{readingId:"u5-we5"}),
    math("Learner's Book · Check your progress",`${LBp(85)}.`,[
      fill("c53","5 add 3 equals ___.","8","➕"),
      fill("c1010","10 is the whole and 10 is a part. 10 take away 10 equals ___.","0","➖"),
      fill("bonds7","Find all the number bonds for 7 (0 + 7, 1 + 6, …, 7 + 0). How many number bonds are there?","8","🔗"),
      pic(fill("wall023","Complete the second wall: 0, 2 and 3 at the bottom. What number goes at the top?","7","🧱"),IMG("u05-lb-cyp-walls"))
    ],"5 + 3 = 8. 10 − 10 = 0. Number bonds for 7: 0+7, 1+6, 2+5, 3+4, 4+3, 5+2, 6+1, 7+0 = 8. Wall: 0 + 2 = 2, 2 + 3 = 5, 2 + 5 = 7."),
    math("Learner's Book · Project 2 · Compare the rows",`${LBp(86)}. Look at the rows of cubes in the picture.`,[
      pic(fill("green","How many green cubes are in the long row?","10","🟩"),IMG("u05-lb-rows")),
      pic(fill("orange","How many orange cubes are in the short row?","4","🟧"),IMG("u05-lb-rows")),
      pic(fill("more","“I'll put some more cubes on. Now it's the same as the green one.” How many more cubes must go on the orange row?","6","⬜"),IMG("u05-lb-rows"))
    ],"10 green cubes and 4 orange cubes. 4 + 6 = 10, so 6 more cubes make the rows the same. You could also take 6 green cubes off: 10 − 6 = 4.",{readingId:"u5-project2"}),
    math("Workbook 5.1–5.2 · Add and take away",`${WBp(57)}–67.`,[
      pic(fill("wb62","Draw 2 more counters. 6 add 2 equals ___.","8","🔵"),IMG("u05-wb-tf-add2")),
      pic(fill("wbbirds","Write the number sentence for this story. 2 add 4 equals ___.","6","🐦"),IMG("u05-wb-birds")),
      pic(fill("wbpw","Complete the part-whole diagram: 3 + ___ = 10","7","🔟"),IMG("u05-wb-pw9")),
      fill("wb8","List the number sentences for 8 take away: 8 − 3 = ___","5","➖"),
      pic(fill("wbwall","Subtraction wall: 8 at the top and 5 at the bottom. What is the missing number?","3","🧱"),IMG("u05-wb-subwalls")),
      choice("oddodd","Choose two of these numbers: 3, 5, 7, 9. Subtract the smaller number from the larger number. The answer is always ___.",["an even number","an odd number","10"],"an even number","🤔")
    ],"6 + 2 = 8. 2 + 4 = 6. 3 + 7 = 10. 8 − 3 = 5. 8 − 5 = 3. Odd − odd is always even (9 − 3 = 6, 7 − 5 = 2…)."),
    math("Ten frames, parts and walls",NEW(LBp(70),LBp(73),LBp(78),WBp(57)),[
      vis(fill("tf51","5 counters fill the top row. Add 1 more. 5 + 1 = ___","6","➕"),V.ten(6,"blue")),
      vis(fill("pw32","Blue counters are one part, red counters are the other part. 3 + 2 = ___","5","🔴"),V.counters([["blue",3],["red",2]],5)),
      tap("tap8","Show 6 add 2 on the ten frame.",8,{color:"gray"}),
      vis(fill("bond64","4 counters are on the ten frame. How many more make 10? 4 + ___ = 10","6","🔟"),V.ten(4,"red")),
      vis(fill("beads7","7 beads. Cross out 1 bead. How many are left?","6","📿"),V.row(rep(["circle:red"],7)))
    ],"5 + 1 = 6. 3 + 2 = 5. 6 + 2 = 8. 4 + 6 = 10. 7 − 1 = 6.")
  ];
  // New words Unit 5: số 0–10 ↔ chữ; add, take away, total, altogether (Glossary); câu mẫu "3 add 2 equals 5", "5 take away 2 equals 3".
  const NW5=[
    math("New words · Numbers to 10",`${LBp(67)}–85. Type the number word or the number.`,[
      nw("w6","Write 6 in words.",["six"],"6️⃣"),
      nw("w9","Write 9 in words.",["nine"],"9️⃣"),
      nw("w4","Write 4 in words.",["four"],"4️⃣"),
      fill("n10","Write the number: ten","10","🔢"),
      fill("n7","Write the number: seven","7","🔢"),
      vis(nw("tf8","How many counters? Write the number in words.",["eight"],"🔴"),V.ten(8,"red"))
    ],"six · nine · four · 10 · 7 · eight"),
    math("New words · Add and take away",`${GL} and ${LBp(71)}–79. Read the meaning. Type the word.`,[
      nw("add","___: put amounts together to find how many altogether",["add"],"➕"),
      nw("takeaway","___: remove one or more things from a set",["take away"],"➖"),
      nw("total","___: how many altogether",["total"],"🧮"),
      nw("altogether","___: the total",["altogether"],"🟰"),
      order("add325",["add","3","equals","2","5"],["3 add 2 equals 5"]),
      order("take523",["take","5","away","equals","2","3"],["5 take away 2 equals 3"]),
      vis(sent("s42","Blue counters and red counters. Write the number sentence in words, like “3 add 2 equals 5”.","4 add 2 equals 6.","4 add 2 equals 6"),V.counters([["blue",4],["red",2]],6))
    ],"add · take away · total · altogether · “3 add 2 equals 5.” · “5 take away 2 equals 3.” · “4 add 2 equals 6.”")
  ];
  // Cambridge practice Unit 5: match số lượng: hoa 6 (LB tr. 67), khối 3 (tr. 69), hạt 7 (tr. 78), ten frame 4 (tr. 70); câu LB tr. 73, 79, 84.
  const CP5=[
    math("Cambridge practice · Vocabulary write",`${LBp(69)}–84. Look and copy the word. Then listen and write it again.`,[
      vis(try1("cAdd","add","➕"),V.counters([["blue",3],["red",2]],5)),try2("cAddb","add","🔊"),
      pic(try1("cTake","take away","➖"),IMG("u05-lb-m-beads")),try2("cTakeb","take away","🔊"),
      try1("cBond","number bond","🔗"),try2("cBondb","number bond","🔊")
    ],"add · take away · number bond (5 + 1 = 6 is a number bond for 6)"),
    math("Cambridge practice · Listen and write",`${LBp(67)}–85. Listen. Write the number or the number word.`,[
      listen("l8","eight",["eight","8"]),
      listen("l6","six",["six","6"])
    ],"eight (8) · six (6)"),
    math("Cambridge practice · Look and match",`${LBp(67)}–78. Count. Match each picture to its number word.`,[
      match("mCount","Look and match. Draw a line from each picture to its number word.",
        [{img:IMG("u05-lb-m-flowers")},{img:IMG("u05-lb-cubes3")},{img:IMG("u05-lb-m-beads")},{img:IMG("u05-lb-tf4")}],
        ["seven","four","six","three"],["six","three","seven","four"])
    ],"6 flowers → six · 3 cubes → three · 7 beads → seven · 4 counters → four"),
    math("Cambridge practice · Fill in the blanks",`${LBp(73)}, ${LBp(79)} and ${LBp(84)}. Choose a word from the box.`,[
      fill("gAdd","3 ___ 2 equals 5.","add","✏️"),
      fill("gTake","5 ___ 2 equals 3.","take away","✏️"),
      fill("gSub","___ is another way of saying take away.","subtract","✏️")
    ],"3 add 2 equals 5. 5 take away 2 equals 3. Subtract is another way of saying take away.",{wordBank:["add","take away","subtract","equals"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u5",title:"Unit 5 · Working with numbers to 10",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 5 · Learner's Book pp. 67–86 (Project 2) · Workbook pp. 56–69",
      groups:groupsOf([["Getting started","Learner's Book pages 67–68",1],["5.1 Addition as combining","Learner's Book pages 69–77",4],["5.2 Subtraction as take away","Learner's Book pages 78–83",2],
        ["Check your progress","Learner's Book page 85",1],["Project 2 · Compare the rows","Learner's Book page 86",1],["Workbook 5.1–5.2","Workbook pages 57–69",1],["New question types","Ten frames · counters · table",1],["New words","Type the words",NW5.length],["Cambridge practice","Write · listen · match",CP5.length]]),
      questions:[...U5,...NW5,...CP5],
      readings:[
        notes("notes-cam-s1-ma-u5","Remember — Unit 5","Primary Mathematics 1 · Unit 5",[
          {date:"",heading:"Learner's Book · Unit 5 · Working with numbers to 10",items:[
            "Key words 5.1: add, number bond, part, total, whole",
            "Addition: add two groups together to find out how many you have altogether.",
            "Number sentence: 3 add 2 equals 5 → 3 + 2 = 5",
            "First – Then – Now: First 3 children, then 2 more join them, now there are 5 → 3 + 2 = 5.",
            "Part-whole diagram: combine the parts to find the whole.",
            "Number bond: a number bond is two numbers that add together to make a total. 5 + 1 = 6 is a number bond for 6.",
            "Number bonds for 10: 0+10, 1+9, 2+8, 3+7, 4+6, 5+5, 6+4, 7+3, 8+2, 9+1, 10+0",
            "Key words 5.2: subtract, take away",
            "Subtract is another way of saying take away. 5 take away 2 equals 3 → 5 − 2 = 3.",
            "Project 2: 10 green cubes and 4 orange cubes — add 6 cubes or take 6 cubes off to make the rows the same."]},
          {date:"",heading:"Workbook · Unit 5",items:[
            "Key words: add, altogether, number bond, whole, subtract, take away",
            "Tip: in an addition wall, two numbers next to each other add up to the number above them.",
            "Tip: odd number − odd number = even number."]},
          {date:"",heading:"New words · Unit 5",items:["New words: add, take away, total, altogether, equals"]}
        ]),
        ref("u5-we2","Worked example 2 · A number story","Learner's Book page 71 · 5.1 Addition as combining",[IMG("u05-lb-we2")],"Write a number sentence for the story. First: There are 3 children playing football. Then: 2 more children join them. Now: There are 5 children playing football. 3 add 2 equals 5. The number sentence is 3 + 2 = 5."),
        ref("u5-we4","Worked example 4 · Ducks in the pond","Learner's Book page 79 · 5.2 Subtraction as take away",[IMG("u05-lb-we4")],"Write a sentence for the story. First: There were 5 ducks in the pond. Then: 2 ducks left the pond. Now: There are 3 ducks left in the pond. 5 take away 2 equals 3. The number sentence is 5 − 2 = 3."),
        ref("u5-we5","Worked example 5 · 4 take away 3","Learner's Book pages 81–82 · 5.2 Subtraction as take away",[IMG("u05-lb-we5a"),IMG("u05-lb-we5b")],"4 take away 3 equals ? 4 is the whole, so I can put 4 counters in the whole circle. 3 is the part I need to take away, so I can put 3 of the counters in the first part circle. I need to move what is left into the other part circle. Those counters are a part now, not the whole. 4 take away 3 equals 1. 4 − 3 = 1."),
        ref("u5-project2","Project 2 · Compare the rows","Learner's Book page 86",[IMG("u05-lb-project2")],"Look at the rows of cubes in the picture. Tell your partner about them. Once you've had the chance to talk about your ideas, have a look at what some other learners said: “If I take these green cubes off, they're both the same.” “I'll put some more cubes on. Now it's the same as the green one.” Do you agree with them? Would you like to add anything or ask any questions?")
      ]}
  });

  // ═════════ UNIT 6 · Position ═════════ LB tr. 87–96 · WB tr. 70–78
  // Đọc trên ảnh: GS dải số thiếu 3, 6, 9; xe cạnh xe xanh lá: xanh dương và vàng; WE1 bóng bay xanh lá 1st, vàng 7th;
  // tr.90 xe: hồng 1st, đỏ 2nd, xanh lá 3rd, vàng 4th, xanh dương 5th, cam 6th, tím 7th, trắng 8th; tr.91 màu: xanh nhạt, vàng, xanh lá, đỏ, xanh đậm, tím, nâu đỏ, đen, trắng, cam;
  // cáo: hình 1 in, 2 behind, 3 in front of, 4 on, 5 next to; bóng: hình 1 above, giữa bàn 2–3 between, bàn 4 below; bánh: hàng 2 = 1st, hàng 3 = 4th, hàng 4 = 2nd, hàng 5 = 5th;
  // tr.93 phòng: mèo on ghế, bóng under bàn, hoa in bình; CYP: bánh quy trên bàn, chuột dưới bàn, cậu bé sau ghế.
  // WB: hình tô đậm 5th, 8th, 6th, 2nd; khăn không tô: 4th và 8th; lưới côn trùng bee/ladybird – butterfly/beetle – grasshopper/caterpillar;
  // lưới hình tr.76; câu đố màu tr.77: hàng trên red, green, orange · hàng dưới yellow, purple, blue; Bertie: lên 1, phải 3, lên 2 → nhà số 4 (fourth).
  const APPLES=V.row(rep(["emoji:🍎"],10));
  const U6=[
    math("Learner's Book · Getting started",`${LBp(87)}.`,[
      pic(fill("gs3","Write in the missing numbers. 1, 2, ___, 4, 5","3","🔢"),IMG("u06-lb-gs-track")),
      fill("before6","Draw a ring around the number before 6.","5","⬅️"),
      pic(multi("nextgreen","Draw a ring around the cars that are next to the green car. Choose 2.",["the red car","the blue car","the yellow car","the orange car","the black car"],["the blue car","the yellow car"],"🚗"),IMG("u06-lb-gs-cars"))
    ],"The missing numbers are 3, 6 and 9. The number before 6 is 5 (after 6 is 7). The blue car and the yellow car are next to the green car."),
    math("Learner's Book 6.1 · Ordinal numbers",`${LBp(89)}–90. Ordinal numbers tell us the position of numbers or objects. They don't tell us how much there is or how many things there are.`,[
      choice("ordinal","Ordinal numbers tell us the ___ of numbers or objects.",["position","total","colour"],"position","🥇"),
      pic(select("balloon1","The balloon that flies the highest gets first prize. Which balloon was 1st?",["green","red","blue","yellow"],"green","🎈"),IMG("u06-lb-balloons")),
      pic(select("balloon7","Which balloon was 7th?",["green","purple","orange","yellow"],"yellow","🎈"),IMG("u06-lb-balloons")),
      pic(select("front5","What colour is the car in front of the 5th car?",["yellow","orange","green","blue"],"yellow","🚙"),IMG("u06-lb-cars-ordinal")),
      pic(select("orange","What position is the orange car?",["4th fourth","5th fifth","6th sixth","7th seventh"],"6th sixth","🚗"),IMG("u06-lb-cars-ordinal")),
      pic(select("white","What position is the white car?",["1st first","6th sixth","7th seventh","8th eighth"],"8th eighth","🚘"),IMG("u06-lb-cars-ordinal"))
    ],"The green balloon flew the highest: 1st. The yellow balloon was 7th — lower than all the others. Cars: pink 1st, red 2nd, green 3rd, yellow 4th, blue 5th, orange 6th, purple 7th, white 8th. The yellow car (4th) is in front of the 5th car.",{readingId:"u6-we1"}),
    math("Learner's Book 6.1 · Colours in a line",`${LBp(91)}. These colours have been lined up. The light blue one is 1st.`,[
      pic(choice("col4","Which colour is 4th?",["red","green","dark blue"],"red","🔴"),IMG("u06-lb-colours")),
      pic(choice("colAfter5","Which colour is after the 5th colour?",["purple","red","black"],"purple","🟣"),IMG("u06-lb-colours")),
      pic(choice("colBefore3","Which colour is before the 3rd colour?",["yellow","red","light blue"],"yellow","🟡"),IMG("u06-lb-colours"))
    ],"1st light blue, 2nd yellow, 3rd green, 4th red, 5th dark blue, 6th purple, 7th dark red, 8th black, 9th white, 10th orange."),
    math("Learner's Book 6.1 · Position words",`${LBp(91)}–93. above · behind · below · beside · between · in front of · next to · on · under`,[
      pic(select("fox4","Join the words to match the position of the fox: the 4th picture (the fox is on top of the box).",["on","next to","in","behind","in front of"],"on","🦊"),IMG("u06-lb-fox")),
      pic(select("fox2","The 2nd picture: the box is in front and the fox is ___ the box.",["on","next to","in","behind","in front of"],"behind","🦊"),IMG("u06-lb-fox")),
      pic(select("ball2","Join the words to match the position of the ball: the ball between the 2nd and 3rd tables.",["above","below","between"],"between","⚽"),IMG("u06-lb-ball")),
      pic(select("cat","The cat is ___ the chair.",["on","under","in","next to"],"on","🐱"),IMG("u06-lb-room")),
      pic(select("ballT","The ball is ___ the table.",["on","under","in","next to"],"under","⚽"),IMG("u06-lb-room")),
      pic(select("flowers","The flowers are ___ the vase.",["on","under","in","next to"],"in","💐"),IMG("u06-lb-room"))
    ],"Fox: on the box (4th picture), behind the box (2nd picture). The ball between two tables. The cat is on the chair, the ball is under the table and the flowers are in the vase."),
    math("Learner's Book 6.1 · Cakes and apples",`${LBp(92)}–93.`,[
      pic(select("cake2","Write the ordinal number of the coloured cake in the 2nd row.",["1st","2nd","3rd","4th","5th"],"1st","🧁"),IMG("u06-lb-cakes")),
      pic(select("cake4","Write the ordinal number of the coloured cake in the 4th row.",["1st","2nd","3rd","4th","5th"],"2nd","🧁"),IMG("u06-lb-cakes")),
      pic(fill("before3","How many apples are there before the 3rd apple?","2","🍎"),IMG("u06-lb-apples")),
      pic(fill("after7","How many apples are there after the 7th apple?","3","🍎"),IMG("u06-lb-apples")),
      choice("redFirst","Let's investigate: 3 cubes — red, blue, yellow. Red is 1st. How many different patterns can you make with red 1st?",["2","3","1"],"2","🧊")
    ],"Row 2: 1st, row 3: 4th, row 4: 2nd, row 5: 5th. 10 apples: 2 before the 3rd apple, 3 after the 7th apple. With red 1st: red, blue, yellow or red, yellow, blue = 2 patterns."),
    math("Learner's Book · Check your progress",`${LBp(95)}–96.`,[
      fill("between","Write the number between: 7, ___, 9","8","🔢"),
      pic(choice("onTable","What is on the table?",["biscuits","a mouse","a cat"],"biscuits","🍪"),IMG("u06-lb-cyp-room")),
      pic(choice("underTable","What is under the table?",["a mouse","biscuits","books"],"a mouse","🐭"),IMG("u06-lb-cyp-room")),
      pic(choice("behindChair","Who is behind the chair?",["the boy in red","the man in green","the cat"],"the boy in red","🪑"),IMG("u06-lb-cyp-room")),
      pic(select("balloon2","Write in the missing ordinal numbers on the balloons: 1st, ___, 3rd …",["2nd","3rd","9th","10th"],"2nd","🎈"),IMG("u06-lb-cyp-balloons")),
      pic(select("balloon10","The last balloon comes after the 9th. It is the ___.",["8th","10th","11th","1st"],"10th","🎈"),IMG("u06-lb-cyp-balloons"))
    ],"The numbers between: 4, 8, 6, 9. Biscuits are on the table, a mouse is under the table, the boy is behind the chair (the cat is under the chair). Balloons: 1st, 2nd, 3rd, 4th, 5th, 6th, 7th, 8th, 9th, 10th."),
    math("Workbook 6.1 · Position",`${WBp(70)}–76.`,[
      select("bears","Worked example 1: 10 bears. Ring the 1st and 5th, cross out the 3rd and 8th, shade the 6th and 10th. The 2nd, 4th, 7th and ___ bears are left.",["6th","8th","9th","10th"],"9th","🧸"),
      pic(select("shaded2","Write the ordinal number of the shaded tulip (2nd row).",["4th","5th","6th","7th"],"5th","🌷"),IMG("u06-wb-shaded")),
      pic(select("shaded3","Write the ordinal number of the shaded tree (3rd row).",["6th","7th","8th","9th"],"8th","🌲"),IMG("u06-wb-shaded")),
      pic(multi("scarves","Colour the 2nd and 7th scarves yellow, the 9th and 1st blue, the 3rd and 10th red, the 5th and 6th green. Which scarves are not coloured? Choose 2.",["4th","8th","5th","2nd"],["4th","8th"],"🧣"),IMG("u06-wb-scarves")),
      select("tenth","Match the ordinal number with the ordinal number word: 10th",["tenth","third","first","fifth"],"tenth","🔟"),
      pic(select("aboveBfly","Which insect is above the butterfly?",["bee","ladybird","beetle","grasshopper","caterpillar"],"bee","🐝"),IMG("u06-wb-insects")),
      pic(select("belowBeetle","Which insect is below the beetle?",["bee","ladybird","butterfly","grasshopper","caterpillar"],"caterpillar","🐛"),IMG("u06-wb-insects"))
    ],"The 2nd, 4th, 7th and 9th bears are left. Shaded: tulip 5th, tree 8th. Scarves 4th and 8th are not coloured. 10th = tenth. Bee is above the butterfly; caterpillar is below the beetle."),
    math("Workbook 6.1 · Challenge",`${WBp(76)}–78.`,[
      pic(select("betweenSq","Colour the shape between the squares yellow. Which shape is it?",["circle","triangle","square"],"circle","🟡"),IMG("u06-wb-shapes-grid")),
      pic(select("belowCirc","Colour the shape below the circle red. Which shape is it?",["circle","triangle","square"],"triangle","🔺"),IMG("u06-wb-shapes-grid")),
      pic(select("bertie","Bertie the tortoise goes up 1 square, right 3 squares, up 2 squares. Which house is he visiting? Write the ordinal number word.",["second","third","fourth","fifth"],"fourth","🐢"),IMG("u06-wb-bertie"))
    ],"Between the squares is the circle; below the circle is the triangle. Bertie: up 1, right 3, up 2 → house 4 → fourth."),
    math("Ordinal numbers",NEW(LBp(92),LBp(93),WBp(77)),[
      vis(fill("rowBefore","How many apples are there before the 5th apple?","4","🍎"),APPLES),
      vis(fill("rowAfter","How many apples are there after the 8th apple?","2","🍎"),APPLES),
      vis(select("cakeRow","The coloured cake in this row is in which position?",["2nd","3rd","4th","5th"],"4th","🍰"),V.row(["emoji:🧁","emoji:🧁","emoji:🧁","emoji:🍰","emoji:🧁"])),
      vis(select("clues","Use the clues: Red is above yellow. Green is between red and orange. Purple is below green. Blue is below orange. Which colour is the missing square?",["purple","blue","yellow","green"],"purple","🟪"),V.table(["","Left","Middle","Right"],[["Top","red","green","orange"],["Bottom","yellow","?","blue"]]))
    ],"10 apples: 4 before the 5th apple, 2 after the 8th apple. The different cake is 4th. Purple is below green, so purple goes in the middle of the bottom row.")
  ];
  // New words Unit 6: ordinal words (LB tr. 90), position words (Glossary), câu "I put my ball under the chair." (LB tr. 89).
  const NW6=[
    math("New words · Ordinal numbers",`${LBp(90)}. 1st first, 2nd second, 3rd third, 4th fourth, 5th fifth … Type the word.`,[
      nw("third","Write 3rd in words.",["third"],"🥉"),
      nw("fifth","Write 5th in words.",["fifth"],"5️⃣"),
      nw("eighth","Write 8th in words.",["eighth"],"8️⃣"),
      nw("first","Write 1st in words.",["first"],"🥇"),
      nw("ordinal","___ numbers: numbers that tell the position of things: 1st, 2nd, 3rd …",["ordinal"],"🔢"),
      nw("position","___: where something is",["position"],"📍")
    ],"third · fifth · eighth · first · ordinal · position"),
    math("New words · Position words",`${GL} and ${LBp(93)}. Type the position word.`,[
      nw("above","___: over the top of something else — the chicken is ___ the box",["above"],"⬆️"),
      nw("between","___: in the middle — the chicken is ___ the boxes",["between"],"↔️"),
      nw("nextto","___: beside — the chicken is ___ the box",["next to"],"➡️"),
      pic(nw("under","The ball is ___ the table.",["under"],"⚽"),IMG("u06-lb-room")),
      pic(nw("in","The flowers are ___ the vase.",["in"],"💐"),IMG("u06-lb-room")),
      order("ball",["my","I","put","under","ball","the","chair"],["I put my ball under the chair"]),
      pic(sent("sMouse","Where is the mouse? Write a sentence.","The mouse is under the table.","mouse under table"),IMG("u06-lb-cyp-room"))
    ],"above · between · next to · under · in · “I put my ball under the chair.” · “The mouse is under the table.”")
  ];
  // Cambridge practice Unit 6: con cáo cắt riêng (LB tr. 91: in, behind, on, next to); câu LB tr. 89–90.
  const CP6=[
    math("Cambridge practice · Vocabulary write",`${LBp(89)}–93. Look and copy the word. Then listen and write it again.`,[
      pic(try1("cUnder","under","⚽"),IMG("u06-lb-room")),try2("cUnderb","under","🔊"),
      pic(try1("cAbove","above","⬆️"),IMG("u06-lb-ball")),try2("cAboveb","above","🔊"),
      try1("cThird","third","🥉"),try2("cThirdb","third","🔊")
    ],"under · above · third (3rd)"),
    math("Cambridge practice · Listen and write",`${LBp(89)}–90. Listen. Write the word.`,[
      listen("lFifth","fifth",["fifth","5th"]),
      listen("lBetween","between",["between"])
    ],"fifth (5th) · between"),
    math("Cambridge practice · Look and match",`${LBp(91)}. Where is the fox? Match each picture to the position word.`,[
      match("mFox","Look and match. Draw a line from each picture to the position word.",
        [{img:IMG("u06-lb-m-fox-in")},{img:IMG("u06-lb-m-fox-behind")},{img:IMG("u06-lb-m-fox-on")},{img:IMG("u06-lb-m-fox-next")}],
        ["on","next to","in","behind"],["in","behind","on","next to"])
    ],"fox in the box → in · fox behind the box → behind · fox on the box → on · fox beside the box → next to"),
    math("Cambridge practice · Fill in the blanks",`${LBp(89)}–90. Choose a word from the box.`,[
      fill("gPos","Ordinal numbers tell us the ___ of numbers or objects.","position","✏️"),
      fill("gBall","I put my ball ___ the chair.","under","✏️"),
      fill("gHigh","The green balloon flew the ___.","highest","✏️")
    ],"Ordinal numbers tell us the position of numbers or objects. I put my ball under the chair. The green balloon flew the highest.",{wordBank:["position","under","highest","lowest"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u6",title:"Unit 6 · Position",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 6 · Learner's Book pp. 87–96 · Workbook pp. 70–78",
      groups:groupsOf([["Getting started","Learner's Book page 87",1],["6.1 Position","Learner's Book pages 89–94",4],["Check your progress","Learner's Book pages 95–96",1],
        ["Workbook 6.1","Workbook pages 70–78",2],["New question types","Rows · clue table",1],["New words","Type the words",NW6.length],["Cambridge practice","Write · listen · match",CP6.length]]),
      questions:[...U6,...NW6,...CP6],
      readings:[
        notes("notes-cam-s1-ma-u6","Remember — Unit 6","Primary Mathematics 1 · Unit 6",[
          {date:"",heading:"Learner's Book · Unit 6 · Position",items:[
            "Key words: above, behind, below, beside, between, in front of, next to, on, ordinal, position, under",
            "Position: we need to know about position so that we can understand instructions and tell other people where we have put objects.",
            "Ordinal numbers tell us the position of numbers or objects. They don't tell us how much there is or how many things there are.",
            "Ordinal numbers: 1st first, 2nd second, 3rd third, 4th fourth, 5th fifth, 6th sixth, 7th seventh, 8th eighth, 9th ninth, 10th tenth",
            "Example: 1st you wake up, 2nd you get out of bed.",
            "Balloons: the green balloon flew the highest, so it was 1st. The yellow balloon was 7th — lower than all the others."]},
          {date:"",heading:"Workbook · Unit 6",items:[
            "Tip: count from the 1st object to find the position.",
            "Tip: up, down, left and right help us follow a route on a grid."]},
          {date:"",heading:"New words · Unit 6",items:["New words: first, second, third, fourth, fifth, sixth, seventh, eighth · above, below, between, next to, in, on, under · ordinal, position"]}
        ]),
        ref("u6-we1","Worked example 1 · Hot air balloons","Learner's Book pages 89–90 · 6.1 Position",[IMG("u06-lb-balloons")],"There is a hot air balloon competition. The balloon that flies the highest gets first prize. Which balloon was 1st? Which balloon was 7th? Answer: The green balloon flew the highest. It's above the others. The yellow balloon was 7th. It was lower than all the others.")
      ]}
  });

  // ═════════ UNIT 7 · Statistics ═════════ LB tr. 97–109 · WB tr. 79–96
  // Đếm trên ảnh: GS 6 gấu cam, 4 gấu khác; WE1 5 bạn gái, 4 bạn trai; rau: đỏ B, C, E = 3, không đỏ 4;
  // WE sao 5 cánh: B, C, F, H, I; tr.104: khối toàn mặt phẳng B, F, G, H, I = 5; bóng không cam B, E, F, G = 4; tr.105: vuông D, E, F = 3, sọc A, C, E, F = 4, vuông sọc E, F = 2;
  // tr.106 cannot fly: hổ, sư tử, đà điểu, voi (gà C và đà điểu emu G không đưa vào lựa chọn); tr.107 lỗi: 2 áo xanh trong vòng + 2 áo chấm ngoài vòng = 4;
  // CYP: gấu đỏ B, D, G, I = 4, không đỏ 6; kem que sô-cô-la L, O, T = 3; kem ốc quế sô-cô-la B, F, H, J = 4; không phải kem U, V, W = 3.
  // WB: cúc 2 lỗ 6, không 2 lỗ 4; mèo ngồi 2, không ngồi 4; xe có bánh 3 ô tô + 4 xe đạp + 3 xe buýt = 10, đi bộ 5; Zara: ngựa vằn 3, mèo 2, sư tử 1;
  // hoa chỉ 3 lá 3, hơn 3 lá 5; vòng số 6–10 (more than 5); vòng đồ ăn = nửa (half); xe: 2 bánh 4, không 2 bánh 4.
  const SCHOOL=V.graph("How do you get to school?",[["Car","🚗",3],["Bike","🚲",4],["Bus","🚌",3],["On foot","🚶",5]]);
  const ZARA=V.graph("Favourite animals of Zara's family",[["Zebra","🦓",3],["Cat","🐱",2],["Lion","🦁",1]]);
  const U7=[
    math("Learner's Book · Getting started",`${LBp(97)}. Look at the bears.`,[
      pic(fill("orange","How many orange bears are there?","6","🧸"),IMG("u07-lb-gs-bears")),
      pic(fill("other","How many other bears are there?","4","🐻"),IMG("u07-lb-gs-bears")),
      pic(fixed("morefewer","There are ___ orange bears than other bears.",["more","fewer"],"more","⚖️"),IMG("u07-lb-gs-bears"))
    ],"6 orange bears and 4 other bears: there are more orange bears than other bears."),
    math("Learner's Book 7.1 · Sets",`${LBp(98)}–99. We need to know about organising into sets so that we can sort objects into which things belong together and which don't.`,[
      choice("same","When we sort we look for something that is the ___.",["same","biggest","first"],"same","🔎"),
      pic(choice("notgreen","“I've sorted this group of shapes into two sets. One set contains green shapes. The other set contains shapes that are ___.”",["not green","blue","round"],"not green","🟩"),IMG("u07-lb-sort-green")),
      fill("girls","Worked example 1: the children are sorted into two sets, girls and boys. How many children are in the girls circle?","5","👧"),
      fill("boys","How many children are in the boys circle?","4","👦")
    ],"When we sort we look for something that is the same: green and not green. 5 girls and 4 boys.",{readingId:"u7-we1"}),
    math("Learner's Book 7.1 · Red or not red?",`${LBp(100)}. Sort these vegetables into the 2 sets.`,[
      pic(fill("red","How many are red?","3","🍅"),IMG("u07-lb-veg")),
      pic(fill("notred","How many are not red?","4","🥦"),IMG("u07-lb-veg")),
      pic(fixed("less","Tick the set that has less.",["red","not red"],"red","✔️"),IMG("u07-lb-veg"))
    ],"Red: radish, tomato, pepper = 3. Not red: lettuce, cucumber, broccoli, corn = 4. The red set has less."),
    math("Learner's Book 7.2 · Venn diagrams",`${LBp(102)}–104. A Venn diagram helps you to organise data. It can help you to compare different groups of things.`,[
      choice("organise","A Venn diagram helps you to organise ___.",["data","shapes only","numbers only"],"data","⭕"),
      fixed("stars5","Worked example 1: “The stars that don't have 5 points go ___ the circle.”",["inside","outside"],"outside","⭐"),
      pic(fill("flat","Sort the shapes. How many shapes go inside the “all faces flat” circle?","5","🧊"),IMG("u07-lb-shapes-faces")),
      pic(fill("notorange","Sort the balloons. How many balloons go inside the “not orange” circle?","4","🎈"),IMG("u07-lb-balloons"))
    ],"The stars that don't have 5 points go outside the circle; B, C, F, H and I have 5 points. Cubes B, F, G, H, I have all faces flat (5). Balloons B, E, F, G are not orange (4).",{readingId:"u7-we-stars"}),
    math("Learner's Book 7.2 · More Venn diagrams",`${LBp(105)}–107.`,[
      pic(fill("squares","How many shapes are squares?","3","⬛"),IMG("u07-lb-stripy")),
      pic(fill("stripy","How many shapes are stripy?","4","🔷"),IMG("u07-lb-stripy")),
      pic(fill("stripysq","How many stripy squares do you have?","2","▧"),IMG("u07-lb-stripy")),
      pic(fixed("morestripy","There are more ___ shapes.",["stripy","square"],"stripy","➕"),IMG("u07-lb-stripy")),
      pic(multi("cannotfly","Which animals go inside the “cannot fly” circle? Choose 4.",["A tiger","B lion","D ostrich","E elephant","F eagle","H parrot"],["A tiger","B lion","D ostrich","E elephant"],"🦅"),IMG("u07-lb-fly")),
      pic(fill("mistakeIn","Find the mistakes. How many clothes without spots are inside the “clothes with spots” circle?","2","👕"),IMG("u07-lb-mistakes")),
      pic(fill("mistakeOut","How many clothes with spots are outside the circle?","2","👚"),IMG("u07-lb-mistakes"))
    ],"Squares D, E, F (3); stripy A, C, E, F (4); stripy squares E, F (2). More stripy shapes. Tiger, lion, ostrich and elephant cannot fly. 4 mistakes: 2 zigzag shirts inside and 2 spotty shirts outside."),
    math("Learner's Book · Check your progress",`${LBp(108)}–109.`,[
      pic(fill("redbears","How many bears are red?","4","🐻"),IMG("u07-lb-cyp-bears")),
      pic(fill("notredbears","How many bears are not red?","6","🧸"),IMG("u07-lb-cyp-bears")),
      pic(fill("choclolly","How many chocolate lollies are there?","3","🍫"),IMG("u07-lb-cyp-ice")),
      pic(fill("chocice","How many chocolate ice creams are there?","4","🍦"),IMG("u07-lb-cyp-ice")),
      pic(fill("notice","How many items are not ice cream or lollies?","3","🍐"),IMG("u07-lb-cyp-ice"))
    ],"Red bears B, D, G, I = 4; not red 6. Chocolate lollies L, O, T = 3; chocolate ice creams B, F, H, J = 4; juice, water and pear are not ice cream or lollies = 3."),
    math("Workbook 7.1 · Sets",`${WBp(81)}–85.`,[
      pic(fill("holes2","Draw the buttons in the correct set. How many buttons have 2 holes?","6","🔘"),IMG("u07-wb-buttons")),
      pic(fill("notholes2","How many buttons do not have 2 holes?","4","⚫"),IMG("u07-wb-buttons")),
      pic(fill("cats","How many cats are there altogether?","6","🐈"),IMG("u07-wb-cats")),
      pic(fill("wheels","How many children come to school using wheels? Count the cars, bikes and buses.","10","🚌"),IMG("u07-wb-transport")),
      pic(fill("nowheels","How many children come to school not using wheels?","5","🚶"),IMG("u07-wb-transport")),
      pic(choice("most","Zara asks her family for their favourite animals. Which animal is liked by the most people?",["zebra","cat","lion"],"zebra","🦓"),IMG("u07-wb-zara")),
      pic(choice("fewest","Which animal is liked by the fewest people?",["zebra","cat","lion"],"lion","🦁"),IMG("u07-wb-zara"))
    ],"6 buttons have 2 holes, 4 do not. 2 cats sitting + 4 not sitting = 6. Wheels: 3 cars + 4 bikes + 3 buses = 10; 5 children walk. Zebra 3, cat 2, lion 1: zebra is liked most, lion fewest."),
    math("Workbook 7.2 · Venn diagrams",`${WBp(89)}–92. Look at the Venn diagram in Worked example 2.`,[
      pic(fill("only3","How many flowers with only 3 leaves?","3","🌸"),IMG("u07-wb-flowers")),
      pic(fill("more3","How many flowers with more than 3 leaves?","5","🌼"),IMG("u07-wb-flowers")),
      pic(fixed("fewer","There are ___ flowers with 3 leaves than flowers with 4 leaves.",["more","fewer"],"fewer","⚖️"),IMG("u07-wb-flowers")),
      pic(choice("labelnum","Label the circle: 6, 7, 8, 9 and 10 are inside; 0, 1, 2, 3, 4 and 5 are outside.",["more than 5","less than 5","odd numbers"],"more than 5","🏷️"),IMG("u07-wb-label-numbers")),
      pic(choice("labelfood","Label the circle: what is the same about the food inside?",["half","red","round"],"half","🍍"),IMG("u07-wb-label-food")),
      pic(fill("twowheels","Sort the vehicles. How many vehicles have 2 wheels?","4","🚲"),IMG("u07-wb-vehicles"))
    ],"3 flowers have only 3 leaves; 5 have more. There are fewer flowers with 3 leaves. Numbers inside are more than 5. The food inside the circle is half of each thing. Bikes and motorbikes have 2 wheels (4); tricycles and unicycles do not (4)."),
    math("Graphs and counters",NEW(WBp(84),WBp(85),LBp(97)),[
      vis(choice("mostWay","Which way do the most children get to school?",["Car","Bike","Bus","On foot"],"On foot","🚶"),SCHOOL),
      vis(fill("bikes","How many children come to school by bike?","4","🚲"),SCHOOL),
      vis(fill("zebras","How many people like zebras?","3","🦓"),ZARA),
      vis(fill("zebraLion","How many more people like zebras than lions?","2","➖"),ZARA),
      vis(fill("bearsMore","Orange counters are the orange bears, gray counters are the other bears. How many more orange bears than other bears?","2","🧸"),V.counters([["orange",6],["gray",4]],6))
    ],"On foot 5 is the most; 4 children come by bike. 3 people like zebras, 1 likes lions: 2 more. 6 orange bears and 4 other bears: 2 more orange bears.")
  ];
  // New words Unit 7: data, group, set, sort, Venn diagram, fewer, more, label (Glossary); câu mẫu LB tr. 98–99.
  const NW7=[
    math("New words · Sorting words",`${GL}. Key words: data, group, set, sort, fewer, more, Venn diagram. Type the word.`,[
      nw("group","___: a collection of objects",["group"],"🧺"),
      nw("sort","___: to arrange a group in a special way",["sort"],"🗂️"),
      nw("set","___: a collection of objects that have something that is the same",["set"],"⭕"),
      nw("venn","___: a diagram used for sorting",["Venn diagram"],"🔵"),
      nw("fewer","___: a smaller amount",["fewer"],"➖"),
      nw("more","___: a bigger amount",["more"],"➕"),
      nw("label","___: writing showing what something is",["label"],"🏷️")
    ],"group · sort · set · Venn diagram · fewer · more · label"),
    math("New words · Count and compare",`${LBp(97)}–100. Type the number word or write a sentence.`,[
      pic(nw("orange","How many orange bears? Write the number in words.",["six"],"🧸"),IMG("u07-lb-gs-bears")),
      pic(nw("other","How many other bears? Write the number in words.",["four"],"🐻"),IMG("u07-lb-gs-bears")),
      pic(nw("red","How many vegetables are red? Write the number in words.",["three"],"🍅"),IMG("u07-lb-veg")),
      order("sortSame",["is","When","we","sort","look","for","something","that","the","same","we"],["When we sort we look for something that is the same"]),
      order("girls",["the","label","girls","We","circle"],["We label the circle girls"]),
      pic(sent("sMore","Compare the bears. Write a sentence with the word more.","There are more orange bears than other bears.","more orange"),IMG("u07-lb-gs-bears"))
    ],"six · four · three · “When we sort we look for something that is the same.” · “We label the circle girls.” · “There are more orange bears than other bears.”")
  ];
  // Cambridge practice Unit 7: gấu cắt riêng từ Getting started LB tr. 97 (phân loại theo màu); câu LB tr. 98–99, 102.
  const CP7=[
    math("Cambridge practice · Vocabulary write",`${LBp(98)}–102. Look and copy the word. Then listen and write it again.`,[
      pic(try1("cSort","sort","🗂️"),IMG("u07-lb-sort-green")),try2("cSortb","sort","🔊"),
      try1("cSet","set","⭕"),try2("cSetb","set","🔊"),
      try1("cGroup","group","🧺"),try2("cGroupb","group","🔊")
    ],"sort · set · group"),
    math("Cambridge practice · Listen and write",`${LBp(98)} and ${LBp(102)}. Listen. Write the word.`,[
      listen("lData","data",["data"]),
      listen("lVenn","Venn diagram",["Venn diagram"])
    ],"data · Venn diagram"),
    math("Cambridge practice · Look and match",`${LBp(97)}. We can sort the bears by colour. Match each bear to its colour.`,[
      match("mBears","Look and match. Draw a line from each bear to its colour.",
        [{img:IMG("u07-lb-m-bear-orange")},{img:IMG("u07-lb-m-bear-green")},{img:IMG("u07-lb-m-bear-pink")},{img:IMG("u07-lb-m-bear-blue")}],
        ["blue","pink","orange","green"],["orange","green","pink","blue"])
    ],"orange · green · pink · blue"),
    math("Cambridge practice · Fill in the blanks",`${LBp(98)}, ${LBp(99)} and ${LBp(102)}. Choose a word from the box.`,[
      fill("gSame","When we sort we look for something that is the ___.","same","✏️"),
      fill("gData","A Venn diagram helps you to organise ___.","data","✏️"),
      fill("gSets","We need to know about organising into ___ so that we can sort objects into which things belong together and which don't.","sets","✏️")
    ],"When we sort we look for something that is the same. A Venn diagram helps you to organise data. We need to know about organising into sets.",{wordBank:["same","data","sets","labels"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u7",title:"Unit 7 · Statistics",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 7 · Learner's Book pp. 97–109 · Workbook pp. 79–96",
      groups:groupsOf([["Getting started","Learner's Book page 97",1],["7.1 Sets","Learner's Book pages 98–100",2],["7.2 Venn diagrams","Learner's Book pages 102–107",2],
        ["Check your progress","Learner's Book pages 108–109",1],["Workbook 7.1–7.2","Workbook pages 81–94",2],["New question types","Pictograms · counters",1],["New words","Type the words",NW7.length],["Cambridge practice","Write · listen · match",CP7.length]]),
      questions:[...U7,...NW7,...CP7],
      readings:[
        notes("notes-cam-s1-ma-u7","Remember — Unit 7","Primary Mathematics 1 · Unit 7",[
          {date:"",heading:"Learner's Book · Unit 7 · Statistics",items:[
            "Key words 7.1: data, group, set, sort",
            "Sets: we need to know about organising into sets so that we can sort objects into which things belong together and which don't.",
            "Sort: when we sort we look for something that is the same.",
            "Example: a group of shapes sorted into two sets — green and not green.",
            "Label: we label each circle, for example girls and boys.",
            "Key words 7.2: fewer, more, Venn diagram",
            "Venn diagram: a Venn diagram helps you to organise data. It can help you to compare different groups of things.",
            "Inside or outside: the stars that don't have 5 points go outside the circle. All the stars in the circle have 5 points."]},
          {date:"",heading:"Workbook · Unit 7",items:[
            "Tip: count the objects in each set and compare — more, fewer, most, least.",
            "Tip: don't forget to write your labels."]},
          {date:"",heading:"New words · Unit 7",items:["New words: data, group, set, sort, label, Venn diagram, fewer, more"]}
        ]),
        ref("u7-we1","Worked example 1 · Girls and boys","Learner's Book page 99 · 7.1 Sets",[IMG("u07-lb-we1")],"Here is a group of children. Sort them into two sets. Some of the children are girls. We label the circle girls. All the girls belong in this circle. Some of the children are boys. We label the circle boys. All the boys belong in this circle."),
        ref("u7-we-stars","Worked example 1 · Stars with 5 points","Learner's Book page 103 · 7.2 Venn diagrams",[IMG("u07-lb-we-stars")],"Look at the stars. Some have 5 points. Some do not. Sort the stars by writing the letters in the correct part of the Venn diagram. What do you notice? Answer: The stars that don't have 5 points go outside the circle. All the stars in the circle have 5 points.")
      ]}
  });

  // ═════════ UNIT 8 · Time ═════════ LB tr. 110–117 · WB tr. 97–104
  // Đọc giờ trên ảnh: LB tr.113 câu 3: 6, 2, 10 o'clock; câu 4: 5, 1, 9, 7 o'clock; tr.114 câu 5: 12 o'clock; câu 6: 5, 9, 2 o'clock; câu 7: half past 2; tr.115 câu 8: half past 8;
  // CYP tr.117: 4 o'clock, half past 4, half past 8; quán café mở Thứ Ba–Năm → đóng Monday, Friday, Saturday, Sunday.
  // WB tr.98: 4 và 10 o'clock; half past 7 và half past 2; tr.99: half past 5, half past 8, half past 4; tr.102: half past 6, half past 5, half past 1;
  // Hickory Dickory Dock (tr.101): struck 1/4/2/6 → đồng hồ giờ đúng (struck 1, 6: bên trái; struck 4, 2: bên phải). Bài vè chỉ dùng ảnh, không chép lời.
  // Let's investigate tr.115 (đồng hồ thiếu một kim) có nhiều cách hiểu nên không ra câu.
  const DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const U8=[
    math("Learner's Book 8.1 · Clocks",`${LBp(111)}. A clock has numbers and hands. The long hand is the minute hand. The short hand is the hour hand.`,[
      pic(choice("long","The long hand is the ___ hand.",["minute","hour","second"],"minute","🕐"),IMG("u08-lb-clock-hands")),
      pic(choice("short","The short hand is the ___ hand.",["hour","minute","long"],"hour","🕐"),IMG("u08-lb-clock-hands")),
      choice("calendar","On a clock we measure time in minutes and hours. On a calendar we measure time in ___.",["days","minutes","hands"],"days","📅"),
      fill("seven","There are ___ days in a week.","7","7️⃣")
    ],"The long hand is the minute hand; the short hand is the hour hand. Clocks measure minutes and hours; a calendar measures days. There are 7 days in a week."),
    math("Learner's Book 8.1 · Days of the week",`${LBp(112)}–113.`,[
      select("morning","In the ___ I get out of bed.",["morning","afternoon","evening"],"morning","🌅"),
      select("evening","In the ___ I get into bed.",["morning","afternoon","evening"],"evening","🌙"),
      pic(select("wheel1","Write the missing day: Saturday, ___, Monday, Tuesday",DAYS,"Sunday","🗓️"),IMG("u08-lb-days-wheel"))
    ],"In the morning I get out of bed; in the evening I get into bed. Days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday."),
    math("Learner's Book 8.1 · O'clock",`${LBp(112)}–114. Worked example 1: what is the same about all of these clocks?`,[
      choice("same","“All of the clocks have the long hand pointing to the ___.”",["top","bottom","6"],"top","⬆️"),
      pic(fixed("t1","Write the time under the first clock (red).",["6 o'clock","12 o'clock","half past 12"],"6 o'clock","🕕"),IMG("u08-lb-times3")),
      pic(fixed("t2","Write the time under the middle clock (orange).",["1 o'clock","2 o'clock","3 o'clock"],"2 o'clock","🕑"),IMG("u08-lb-times3")),
      pic(fixed("t3","Write the time under the last clock (blue).",["9 o'clock","10 o'clock","11 o'clock"],"10 o'clock","🕙"),IMG("u08-lb-times3")),
      pic(fill("o1","Write the o'clock time under the first clock (blue): ___ o'clock","5","🕔"),IMG("u08-lb-oclock4")),
      pic(fill("o3","Write the o'clock time under the third clock (red): ___ o'clock","9","🕘"),IMG("u08-lb-oclock4")),
      pic(fill("o4","Write the o'clock time under the last clock (purple): ___ o'clock","7","🕖"),IMG("u08-lb-oclock4"))
    ],"At o'clock times the long minute hand points to the top (12). The short hand shows the hour: 6, 2 and 10 o'clock; 5, 1, 9 and 7 o'clock.",{readingId:"u8-we1"}),
    math("Learner's Book 8.1 · Draw a ring around the correct time",`${LBp(114)}.`,[
      fixed("both12","Both hands are pointing to 12. What o'clock time does the clock show?",["6 o'clock","12 o'clock","1 o'clock"],"12 o'clock","🕛"),
      pic(fixed("ringA","The top clock (pink): draw a ring around the correct time.",["4 o'clock","5 o'clock","6 o'clock"],"5 o'clock","🕔"),IMG("u08-lb-ring5")),
      pic(fixed("ringB","The clock on the left (dark red):",["7 o'clock","8 o'clock","9 o'clock"],"9 o'clock","🕘"),IMG("u08-lb-ring5")),
      pic(fixed("ringC","The clock on the right (blue):",["1 o'clock","2 o'clock","3 o'clock"],"2 o'clock","🕑"),IMG("u08-lb-ring5"))
    ],"Both hands on 12: 12 o'clock. The short hand points to 5, 9 and 2: 5 o'clock, 9 o'clock, 2 o'clock."),
    math("Learner's Book 8.1 · Half past",`${LBp(114)}–115. The long hand is pointing to 6. What half past time does the clock show?`,[
      pic(fixed("h7","The short hand is between 2 and 3. What half past time does the clock show?",["half past 2","half past 3","2 o'clock"],"half past 2","🕝"),IMG("u08-lb-half7")),
      pic(fixed("h8","What half past time does this clock show?",["half past 7","half past 8","half past 9"],"half past 8","🕣"),IMG("u08-lb-half8"))
    ],"When the long hand points to 6 it is half past. The short hand is just past 2 → half past 2; just past 8 → half past 8."),
    math("Learner's Book · Check your progress",`${LBp(116)}–117.`,[
      pic(select("order3","The days are in the wrong order. Write them in the correct order: Monday, Tuesday, ___ …",DAYS,"Wednesday","🗓️"),IMG("u08-lb-cyp-days")),
      pic(multi("closed","The cafe only opens on Tuesday, Wednesday and Thursday. Colour the days when the cafe is closed. Choose 4.",DAYS,["Monday","Friday","Saturday","Sunday"],"☕"),IMG("u08-lb-cyp-cafe")),
      pic(fixed("c1","Write the time shown on the first clock.",["4 o'clock","half past 4","12 o'clock"],"4 o'clock","🕓"),IMG("u08-lb-cyp-clocks")),
      pic(fixed("c2","Write the time shown on the middle clock.",["4 o'clock","half past 4","half past 6"],"half past 4","🕟"),IMG("u08-lb-cyp-clocks")),
      pic(fixed("c3","Write the time shown on the last clock.",["half past 8","half past 9","8 o'clock"],"half past 8","🕣"),IMG("u08-lb-cyp-clocks"))
    ],"Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. The cafe is closed on Monday, Friday, Saturday and Sunday. Clocks: 4 o'clock, half past 4, half past 8."),
    math("Workbook 8.1 · Morning, afternoon, evening and o'clock",`${WBp(97)}–98.`,[
      pic(select("school","Travel to school: write morning, afternoon or evening.",["morning","afternoon","evening"],"morning","🏫"),IMG("u08-wb-day-parts")),
      pic(select("bed","Go to bed:",["morning","afternoon","evening"],"evening","🛏️"),IMG("u08-wb-day-parts")),
      pic(fill("wbo1","What is the time on the first clock? ___ o'clock","4","🕓"),IMG("u08-wb-oclock2")),
      pic(fill("wbo2","What is the time on the second clock? ___ o'clock","10","🕙"),IMG("u08-wb-oclock2")),
      pic(fill("wbh1","The minute hand has moved to 6. Half past ___ (first clock)","7","🕢"),IMG("u08-wb-half2")),
      pic(fill("wbh2","Half past ___ (second clock)","2","🕝"),IMG("u08-wb-half2"))
    ],"We travel to school in the morning and go to bed in the evening. Clocks: 4 o'clock, 10 o'clock, half past 7, half past 2."),
    math("Workbook 8.1 · Practice",`${WBp(99)}–103.`,[
      pic(fixed("wt1","Write the time the first clock shows.",["half past 5","half past 6","5 o'clock"],"half past 5","🕠"),IMG("u08-wb-times3")),
      pic(fixed("wt2","Write the time the middle clock shows.",["half past 8","half past 9","9 o'clock"],"half past 8","🕣"),IMG("u08-wb-times3")),
      pic(fixed("hd1","The clock struck 1. Draw a ring around the clock that matches the words.",["the clock on the left","the clock on the right"],"the clock on the left","🐭"),IMG("u08-wb-hickory-1")),
      pic(fixed("hd4","The clock struck 4. Which clock matches the words?",["the clock on the left","the clock on the right"],"the clock on the right","🐭"),IMG("u08-wb-hickory-4")),
      pic(fixed("hd2","The clock struck 2. Which clock matches the words?",["the clock on the left","the clock on the right"],"the clock on the right","🐭"),IMG("u08-wb-hickory-2")),
      pic(fixed("hd6","The clock struck 6. Which clock matches the words?",["the clock on the left","the clock on the right"],"the clock on the left","🐭"),IMG("u08-wb-hickory-6")),
      pic(fixed("wt14","Write the time the last clock shows.",["half past 1","half past 2","1 o'clock"],"half past 1","🕜"),IMG("u08-wb-times14")),
      pic(select("d1","Write the correct day in the empty space: Sunday, Monday, ___",DAYS,"Tuesday","🗓️"),IMG("u08-wb-days15")),
      pic(select("d4","___, Friday, Saturday",DAYS,"Thursday","🗓️"),IMG("u08-wb-days15"))
    ],"Half past 5 and half past 8. The clock struck 1, 4, 2 and 6 → the long hand points to 12 and the short hand to 1, 4, 2, 6. The last clock shows half past 1. Sunday, Monday, Tuesday · Thursday, Friday, Saturday."),
    math("Workbook 8.1 · Challenge",`${WBp(104)}.`,[
      fixed("hour1","What time will it be in 1 hour? The clock shows 6 o'clock.",["6 o'clock","7 o'clock","half past 6"],"7 o'clock","⏰"),
      fixed("marcus","Marcus: “It is eight o'clock in the evening. In three hours, it will be tomorrow.” Is Marcus correct?",["yes","no"],"no","🤔")
    ],"1 hour after 6 o'clock is 7 o'clock. 3 hours after 8 o'clock in the evening is 11 o'clock — still the same day, so Marcus is not correct."),
    math("Days and hours",NEW(LBp(113),LBp(116),WBp(103)),[
      vis(select("tblDay","Write the missing day.",DAYS,"Thursday","🗓️"),V.table(["1st","2nd","3rd","4th","5th","6th","7th"],[["Monday","Tuesday","Wednesday","?","Friday","Saturday","Sunday"]])),
      vis(fill("open","The cafe is open on these days. How many days is it open?","3","☕"),V.row(["text:Tuesday","text:Wednesday","text:Thursday"])),
      vis(fill("closedN","How many days in a week is the cafe closed?","4","🚪"),V.row(["text:Tuesday","text:Wednesday","text:Thursday"]))
    ],"Monday, Tuesday, Wednesday, Thursday… The cafe opens 3 days, so it is closed 7 − 3 = 4 days.")
  ];
  // New words Unit 8: clock, hour, minute, week, today/tomorrow/yesterday, half past (Glossary); câu mẫu LB tr. 111.
  const NW8=[
    math("New words · Time words",`${GL}. Key words: clock, hour, minute, half past, o'clock, week, tomorrow, yesterday. Type the word.`,[
      nw("clock","___: an object that shows the time",["clock"],"🕰️"),
      nw("hour","___: 60 minutes",["hour"],"⏳"),
      nw("minute","___: a short amount of time",["minute"],"⏱️"),
      nw("tomorrow","___: the day following today",["tomorrow"],"➡️"),
      nw("yesterday","___: the day before today",["yesterday"],"⬅️"),
      nw("week","___: seven days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",["week"],"🗓️"),
      nw("halfpast","___: 30 minutes past the hour",["half past"],"🕧")
    ],"clock · hour · minute · tomorrow · yesterday · week · half past"),
    math("New words · Days and times",`${LBp(111)}–115. Type the word or write a sentence.`,[
      pic(nw("two","Look at the middle clock. Write the time in words.",["two o'clock","two oclock","two o clock"],"🕑"),IMG("u08-lb-times3")),
      nw("tue","Which day comes after Monday?",["Tuesday"],"📅"),
      nw("sat","Which day comes before Sunday?",["Saturday"],"📅"),
      order("minuteHand",["hand","The","long","is","minute","the","hand"],["The long hand is the minute hand"]),
      order("sevenDays",["7","There","days","are","in","a","week"],["There are 7 days in a week","There are seven days in a week"]),
      pic(sent("sHalf8","Write the time on this clock in a sentence.","It is half past 8.","half past 8"),IMG("u08-lb-half8"))
    ],"two o'clock · Tuesday · Saturday · “The long hand is the minute hand.” · “There are 7 days in a week.” · “It is half past 8.”")
  ];
  // Cambridge practice Unit 8: đồng hồ cắt riêng LB tr. 113 câu 4 (5, 1, 9, 7 o'clock); câu LB tr. 111.
  const CP8=[
    math("Cambridge practice · Vocabulary write",`${LBp(111)}–113. Look and copy the word. Then listen and write it again.`,[
      pic(try1("cClock","clock","🕰️"),IMG("u08-lb-m-clock5")),try2("cClockb","clock","🔊"),
      try1("cHour","hour","⏳"),try2("cHourb","hour","🔊"),
      try1("cTomorrow","tomorrow","➡️"),try2("cTomorrowb","tomorrow","🔊")
    ],"clock · hour · tomorrow"),
    math("Cambridge practice · Listen and write",`${LBp(111)}–113. Listen. Write the word.`,[
      listen("lWed","Wednesday",["Wednesday"]),
      listen("lHalf","half past",["half past"])
    ],"Wednesday · half past"),
    math("Cambridge practice · Look and match",`${LBp(113)}. Match each clock to its o'clock time.`,[
      match("mClocks","Look and match. Draw a line from each clock to the time.",
        [{img:IMG("u08-lb-m-clock5")},{img:IMG("u08-lb-m-clock1")},{img:IMG("u08-lb-m-clock9")},{img:IMG("u08-lb-m-clock7")}],
        ["9 o'clock","7 o'clock","1 o'clock","5 o'clock"],["5 o'clock","1 o'clock","9 o'clock","7 o'clock"])
    ],"blue clock → 5 o'clock · orange clock → 1 o'clock · red clock → 9 o'clock · purple clock → 7 o'clock"),
    math("Cambridge practice · Fill in the blanks",`${LBp(111)}. Choose a word from the box.`,[
      fill("gMin","The long hand is the ___ hand.","minute","✏️"),
      fill("gHour","The short hand is the ___ hand.","hour","✏️"),
      fill("gWeek","There are 7 days in a ___.","week","✏️")
    ],"The long hand is the minute hand. The short hand is the hour hand. There are 7 days in a week.",{wordBank:["minute","hour","week","day"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-ma-u8",title:"Unit 8 · Time",
    subject:{...SUBJECT,subtitle:"Primary Mathematics 1 · Unit 8 · Learner's Book pp. 110–117 · Workbook pp. 97–104",
      groups:groupsOf([["8.1 Clocks and days","Learner's Book pages 111–113",2],["8.1 O'clock and half past","Learner's Book pages 112–115",3],["Check your progress","Learner's Book pages 116–117",1],
        ["Workbook 8.1","Workbook pages 97–104",3],["New question types","Days of the week",1],["New words","Type the words",NW8.length],["Cambridge practice","Write · listen · match",CP8.length]]),
      questions:[...U8,...NW8,...CP8],
      readings:[
        notes("notes-cam-s1-ma-u8","Remember — Unit 8","Primary Mathematics 1 · Unit 8",[
          {date:"",heading:"Learner's Book · Unit 8 · Time",items:[
            "Key words: afternoon, clock, evening, half past, hands, hour, minute, morning, o'clock, today, tomorrow, week, yesterday",
            "Clock: a clock has numbers and hands. The long hand is the minute hand. The short hand is the hour hand.",
            "Measure time: on a clock we measure time in minutes and hours. On a calendar we measure time in days.",
            "Week: there are 7 days in a week — Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
            "O'clock: all of the clocks have the long hand pointing to the top (12).",
            "Half past: the long hand is pointing to 6.",
            "Clocks help you wake up in time for school and tell you when it is time for lunch."]},
          {date:"",heading:"Workbook · Unit 8",items:[
            "Tip: the long minute hand pointing to 12 and the short hour hand pointing to 2 → 2 o'clock.",
            "Tip: when the minute hand has moved to 6, the clock says half past.",
            "Tip: 8 o'clock in the evening + 3 hours = 11 o'clock — it is still today."]},
          {date:"",heading:"New words · Unit 8",items:["New words: clock, hour, minute, o'clock, half past, week, today, tomorrow, yesterday · Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday"]}
        ]),
        ref("u8-we1","Worked example 1 · O'clock","Learner's Book page 112 · 8.1 Time",[IMG("u08-lb-we1")],"What is the same about all of these clocks? Answer: All of the clocks have the long hand pointing to the top.")
      ]}
  });
})();
