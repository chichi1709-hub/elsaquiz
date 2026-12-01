// Cambridge Stage 2 · Maths (Cambridge Primary Mathematics 2, bản mẫu SAMPLE) — Units 1–8 (agent A; Units 9–15 ở quiz-cam-s2-maths-b.js).
// Nguồn: Learner's Book 2 (LB) và Workbook 2 (WB). Số trang ghi trong thẻ là SỐ TRANG IN (trang PDF = số trang in + 1).
// Mỗi unit một registerQuiz; Project 1–4 nằm trong quiz của unit đứng trước nó (P1 → U1, P2 → U2, P3 → U5, P4 → U7).
// Ảnh: assets/cambridge/s2-maths/uNN-….webp, tạo bằng _reference/tao_anh_cam-s2-maths-a.py (cắt từ PDF gốc, đã xem lại từng ảnh).
// Thẻ "· new question types": số liệu vẽ lại bằng code (row, table, tenframe, counters, picgraph, tapframe, pick, choiceShapes) đúng y sách.
(()=>{
  const IMG=name=>`assets/cambridge/s2-maths/${name}.webp`;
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
  // Helper Toán (mẫu quiz-summary-math-test-5.js)
  const V={
    ten:n=>({kind:"tenframe",n}),
    counters:(rows,cols=10)=>({kind:"counters",cols,rows}),
    row:items=>({kind:"row",items}),
    table:(head,rows)=>({kind:"table",head,rows}),
    graph:(title,rows)=>({kind:"picgraph",title,rows})
  };
  const rep=(unit,times)=>Array.from({length:times},()=>unit).flat();
  const tap=(id,label,answer,extra={})=>({id,label,type:"tapframe",cols:5,cells:10,answer,...extra});
  const pickUnit=(id,label,items,unit)=>({id,label,type:"pick",items,answer:unit});
  const shapes=(field,map)=>({...field,choiceShapes:map});
  // Riêng file này
  const T=nums=>nums.map(n=>n==="?"?"?":`text:${n}`);          // dãy số → token chữ
  const ref=(id,title,byline,images,text)=>({id,title,byline,mode:"reference",images:images.map(IMG),text});
  const remember=(u,lb,wb,lbItems,wbItems)=>({id:`notes-cam-s2-ma-u${u}`,title:`Remember — Unit ${u}`,byline:`Primary Mathematics 2 · Unit ${u}`,mode:"notes",
    days:[{date:"",heading:`Learner's Book · ${lb}`,items:lbItems},{date:"",heading:`Workbook · ${wb}`,items:wbItems}]});
  const BASE={uploadDate:"cam-s2-maths",uploadLabel:"Maths · Primary Mathematics 2",uploadSet:"Cambridge Stage 2",subjectKey:"math"};
  const SUBJ={name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",scoreByField:true};
  const NEW="new question types";
  // ───── New words (spec mục 7, bổ sung 27/11): bé tự gõ số/chữ/câu. Từ và câu lấy từ Key words, Glossary, câu mẫu của chính unit. Không dùng strict. ─────
  const hint=w=>"("+w.split(" ").map(x=>x[0]+x.slice(1).replace(/[^-]/g," _").replace(/-/g," -")).join("   ")+")";
  const word=(id,label,answers,icon)=>({id,label:`${label} ${hint(answers[0])}`,type:"fill",answer:answers,icon});
  const nfill=(id,label,answers,icon)=>({id,label,type:"fill",answer:answers,icon});
  const order=(id,words,answers)=>({id,label:`Put the words in order: ${words.join(" / ")}`,type:"fill",answer:answers,icon:"🔀"});
  const sentence=(id,label,sample,keys,icon)=>({id,label,type:"fill",answer:[sample,...keys],flexible:true,icon});
  const nwCard=(title,text,fields,explain,extra)=>math(`New words · ${title}`,text,fields,explain,extra);
  // ───── Cambridge practice (spec mục 9, 01/12): Vocabulary Write 1st/2nd try, Listen and write, Look and match, gap-fill có Word Bank. Nội dung 100% từ sách. ─────
  const copy=(id,w,img,answers=[w])=>({id,label:`1st try — look and copy: ${w}`,type:"fill",answer:answers,img,bigImg:true,icon:"✏️"});
  const again=(id,w,answers=[w])=>({id,label:`2nd try — listen and write it again ${hint(w)}`,type:"fill",answer:answers,say:w,icon:"🔊"});
  const listen=(id,text,answers)=>({id,label:"Listen and write.",type:"fill",answer:answers,say:text,icon:"🎧"});
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});
  const gap=(id,label,answer)=>({id,label,type:"fill",answer:[answer],icon:"📝"});
  const cp=(title,text,fields,explain,extra)=>math(`Cambridge practice · ${title}`,text,fields,explain,extra);
  const cpUnit=(vocab,listens,matchField,gapText,bank,gaps,explains)=>[
    cp("Vocabulary Write",vocab.text,vocab.fields,explains[0]),
    cp("Listen and write","Press 🔊, listen and write. You can write the word or the number.",listens,explains[1]),
    cp("Look and match","Tap a picture, then tap the word that goes with it.",[matchField],explains[2]),
    cp("Read and complete",gapText,gaps,explains[3],{wordBank:bank})
  ];

  // ═════════ UNIT 1 · Numbers to 100 (LB pp. 10–28 + Project 1; WB pp. 8–26) ═════════
  const U1=[
    math("Learner's Book · Getting started","Learner's Book page 10 · Getting started.",[
      pic(multi("gs-even","Sort the numbers from 0 to 20. Which numbers go in the even numbers circle? Choose 4.",["4","7","10","13","16","19","20"],["4","10","16","20"],"⭕"),IMG("u01-lb-getting-started")),
      pic(fill("gs-14","Add some facts about number fourteen: 11 + 3 = 14, and 14 = 10 + ___.","4","✏️"),IMG("u01-lb-getting-started"))
    ],"Even numbers to 20: 0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20. Fourteen: 11 + 3 = 14 · 10 + 4 = 14."),
    math("Learner's Book 1.1 · Numbers to 100","Learner's Book page 13 · Exercise 1.1 question 1. Write the missing numbers.",[
      pic(fill("q1a","26 = ___ + 6","20","🔟"),IMG("u01-lb-q1-tens-ones")),
      pic(fill("q1b","___ = 50 + 8","58","🔟"),IMG("u01-lb-q1-tens-ones")),
      pic(fill("q1c","___ = 80 + 4","84","🔟"),IMG("u01-lb-q1-tens-ones"))
    ],"26 = 20 + 6 · 58 = 50 + 8 · 84 = 80 + 4. The tens digit tells how many tens; the ones digit tells how many ones.",{readingId:"u1-square"}),
    math("Learner's Book 1.1 · Numbers to 100","Learner's Book pages 14–15 · questions 2 and 3. These are rows and columns from the 100 square. Write the missing numbers.",[
      pic(fill("r36","Row 31 … 40: which number comes just after 35?","36","➡️"),IMG("u01-lb-q2-rows")),
      pic(fill("r94","Row … 95 … 100: which number comes just before 95?","94","⬅️"),IMG("u01-lb-q2-rows")),
      pic(fill("c35","Column 5: 5, 15, 25, ___","35","⬇️"),IMG("u01-lb-q3-columns")),
      pic(fill("c47","Column 7: which number is just above 57?","47","⬆️"),IMG("u01-lb-q3-columns"))
    ],"In a row the ones change and the tens stay the same: 31 … 35, 36 … 40 · 91, 92, 93, 94, 95. In a column the tens change and the ones stay the same: 5, 15, 25, 35 · 47, 57.",{readingId:"u1-we1"}),
    math("Learner's Book 1.1 · Numbers to 100","Learner's Book page 17 · question 4. Which 2-digit numbers are represented below?",[
      pic(fill("q4a","a  How many counters?","32","🟠"),IMG("u01-lb-q4a")),
      pic(fill("q4b","b  Tens and ones cubes: which number?","47","🧊"),IMG("u01-lb-q4b")),
      pic(fill("q4c","c  Ten and One coins: which number?","71","🪙"),IMG("u01-lb-q4c"))
    ],"a: 3 full ten frames and 2 more = 32 · b: 4 tens and 7 ones = 47 · c: 7 Ten coins and 1 One coin = 71."),
    math("Learner's Book 1.1 · Numbers to 100","Learner's Book page 18 · question 6. Here are some pieces of a 100 square. Write the missing numbers.",[
      pic(fill("p14","Orange piece: which number is just below 4?","14","🧩"),IMG("u01-lb-q6-pieces")),
      pic(fill("p9","Purple piece: 8, ___, 10","9","🧩"),IMG("u01-lb-q6-pieces")),
      pic(fill("p35","Pink piece: which number is just above 45?","35","🧩"),IMG("u01-lb-q6-pieces"))
    ],"Below a number is 10 more (4 → 14). Next to it is 1 more (8, 9, 10). Above a number is 10 less (45 → 35).",{readingId:"u1-we2"}),
    math("Learner's Book 1.2 · Counting up to 100 objects","Learner's Book page 20 · Exercise 1.2 questions 1 and 2.",[
      pic(fill("tens70","Which tens number is missing from the grid?","70","🔢"),IMG("u01-lb-ex12-q1")),
      pic(fill("az45","Arun chooses the tens and Zara chooses the ones. Which number do the tens and cubes make?","45","🧊"),IMG("u01-lb-ex12-q2")),
      pic(fill("az87","Which number do the Ten and One coins make?","87","🪙"),IMG("u01-lb-ex12-q2"))
    ],"The grid has 10, 20, 30, 40, 50, 60, 80, 90, 100: 70 is missing. 4 tens and 5 ones = 45 · 8 tens and 7 ones = 87."),
    math("Learner's Book 1.2 · Counting up to 100 objects","Learner's Book page 22 · question 4. Marcus counts from 0 to 100 in twos. Draw a ring around any numbers he does not say: 68 · 7 · 24 · 42 · 37 · 91 · 15 · 86 · 59 · 63 · 8 · 11 · 73",[
      multi("twos","Which numbers does Marcus NOT say? Choose 4.",["68","7","24","37","91","86","15","42"],["7","37","91","15"],"⭕"),
      choice("why","Why doesn't Marcus say these numbers?",["They are odd numbers.","They are even numbers.","They are tens numbers."],"They are odd numbers.","🤔")
    ],"Counting in twos from 0 gives even numbers: 2, 4, 6 … Marcus does not say odd numbers like 7, 37, 91, 15, 59, 63, 11 and 73."),
    math("Learner's Book 1.3 · Comparing and ordering numbers","Learner's Book page 24 · question 2. Use what you know about ordinal numbers. Start at the bus stop.",[
      pic(choice("m3","Tick the 3rd monster. Which monster is it?",["the blue spotty monster","the grey spiky monster","the pink monster on wheels"],"the blue spotty monster","✔️"),IMG("u01-lb-monsters")),
      pic(choice("m6","Draw a line under the 6th monster. Which monster is it?",["the grey spiky monster","the blue spotty monster","the orange monster with a big mouth"],"the grey spiky monster","➖"),IMG("u01-lb-monsters"))
    ],"Count from the bus stop: 1st, 2nd, 3rd (the blue spotty monster), 4th, 5th, 6th (the grey spiky monster).",{readingId:"u1-we3"}),
    math("Learner's Book 1.3 · Comparing and ordering numbers","Learner's Book pages 24–26 · questions 3 to 7.",[
      fill("s67","A number sequence starts at 37. It counts on in tens and stops at 77: 37, 47, 57, ___, 77","67","🔢"),
      choice("s7ones","What can you say about all the numbers in that sequence?",["They all have 7 ones and they are odd.","They all have 7 tens and they are even.","They all have 3 tens."],"They all have 7 ones and they are odd.","💬"),
      select("sofia","Sofia's number sequence is 74, 64, 54, 44, 34. Start at 74. Count ___ in tens. Stop at 34.",["on","back"],"back","⬅️"),
      choice("c75","Compare 75 and 57. Which is the greater number?",["75","57"],"75","⚖️"),
      choice("ord7","Order these numbers from smallest to greatest: 67 · 42 · 86 · 34 · 21",["21, 34, 42, 67, 86","86, 67, 42, 34, 21","21, 42, 34, 67, 86"],"21, 34, 42, 67, 86","📶")
    ],"37, 47, 57, 67, 77 all have 7 ones and are odd. Sofia counts back in tens. 75 has 7 tens, 57 has 5 tens, so 75 is greater. 21, 34, 42, 67, 86.",{readingId:"u1-we4"}),
    math("Learner's Book · Check your progress","Learner's Book page 27 · Check your progress.",[
      pic(fill("cp32","Piece with 42: which number is just above 42?","32","🧩"),IMG("u01-lb-cyp-pieces")),
      pic(fill("cp45","Piece with 34: 34, 35, 36 — which number is just below 35?","45","🧩"),IMG("u01-lb-cyp-pieces")),
      select("isaac","Isaac's number sequence is 69, 67, 65, 63, 61. Start at 69. Count back in ___. Stop at 61.",["ones","twos","tens"],"twos","🔢"),
      choice("cpord","Order these numbers from smallest to greatest: 16 · 67 · 77 · 61 · 76",["16, 61, 67, 76, 77","16, 67, 61, 77, 76","77, 76, 67, 61, 16"],"16, 61, 67, 76, 77","📶")
    ],"Above 42 is 32; below 35 is 45. Isaac counts back in twos from 69 to 61. 16, 61, 67, 76, 77."),
    math("Project 1 · Possibly odd","Learner's Book page 28 · Project 1. Marcus turns over the top card of the pile. It is a 4. He chooses a face-up card to put with the 4 to make a two-digit number.",[
      choice("p1small","Which card should he choose to make the smallest possible odd number?",["1","0","3","9"],"1","🃏"),
      choice("p1large","Which odd number is the largest he can make with the 4?",["49","94","47"],"49","🃏")
    ],"An odd number must have 1, 3, 5, 7 or 9 ones, so the 4 is the tens digit. 4 tens and 1 one = 41 is the smallest odd number; 4 tens and 9 ones = 49 is the largest.",{readingId:"u1-project"}),
    math("Workbook 1.1 · Numbers to 100","Workbook pages 8–14 · Exercise 1.1 (Focus, Practice and Challenge).",[
      fill("w49","Focus 1: ___ = 40 + 9","49","✏️"),
      pic(fill("w24","Focus 4: which 2-digit number do the ten frames represent?","24","🔵"),IMG("u01-wb-q4a")),
      pic(fill("w64","Practice 7: in the column that starts with 4, which number is just above 74?","64","⬆️"),IMG("u01-wb-q7-rows-columns")),
      pic(fill("w38","Focus 4: which 2-digit number do the tens and cubes represent?","38","🧊"),IMG("u01-wb-q4b")),
      pic(fill("w33","Practice 9: on the piece with 23, which number is just below 23?","33","🧩"),IMG("u01-wb-q9-pieces")),
      multi("w248","Challenge 11: use the digit cards 2, 4 and 8 to make 2-digit numbers. Which numbers can you make? Choose 4.",["24","48","82","84","44","26"],["24","48","82","84"],"🃏")
    ],"49 = 40 + 9 · 2 full ten frames and 4 = 24 · above 74 is 64 · 3 tens and 8 ones = 38 · below 23 is 33 · with 2, 4 and 8 you can make 24, 28, 42, 48, 82, 84.",{readingId:"u1-wbwe1"}),
    math("Workbook 1.2 · Counting up to 100 objects","Workbook pages 16–19 · Exercise 1.2.",[
      fill("w90","Focus 2: which tens number is 1 ten more than 8 tens?","90","🔟"),
      pic(fill("w75","Focus 4a: Sofia chooses the tens. Zara chooses the ones. Which number do they make?","75","🧊"),IMG("u01-wb-12-q4")),
      fill("w40","Focus 4c: Sofia chooses four tens. Zara chooses zero ones. Which number do they make?","40","0️⃣"),
      pic(multi("w10","Practice 10: tick the correct sentences. Choose 2.",["An even number of objects can be sorted into 2 equal groups.","2 more than an odd number is always an odd number.","Numbers with 1, 3, 5, 7 or 9 ones are even numbers.","0 is an odd number."],["An even number of objects can be sorted into 2 equal groups.","2 more than an odd number is always an odd number."],"✔️"),IMG("u01-wb-q10-sentences"))
    ],"9 tens = 90 · 7 tens and 5 ones = 75 · 4 tens and 0 ones = 40. Numbers with 1, 3, 5, 7 or 9 ones are odd numbers, and 0 is even.",{readingId:"u1-wbwe2"}),
    math("Workbook 1.3 · Comparing and ordering numbers","Workbook pages 23–26 · Exercise 1.3.",[
      choice("w32nd","Focus 3: Arun is last in a queue of 32 people. What is Arun's place in the queue?",["32nd","3rd","2nd"],"32nd","🧍"),
      pic(choice("w54","Challenge 14: Arun marks two numbers on the number line. Estimate the first number.",["about 54","about 45","about 64"],"about 54","📍"),IMG("u01-wb-q14-arrows")),
      choice("w52","Challenge 15: Sofia and Zara join a queue. There are 51 people in front of them. What are their positions?",["52nd and 53rd","51st and 52nd","50th and 51st"],"52nd and 53rd","🎟️"),
      choice("w17","Challenge 17: order these numbers from greatest to smallest: 82 · 48 · 84 · 28 · 42",["84, 82, 48, 42, 28","28, 42, 48, 82, 84","84, 82, 42, 48, 28"],"84, 82, 48, 42, 28","📉")
    ],"The last of 32 people is 32nd. The first arrow is just after 50, about 54. With 51 people in front, Sofia is 52nd and Zara 53rd. 84, 82, 48, 42, 28."),
    math("Unit 1 · Practice","Source: Learner's Book pages 13, 14, 17 and 24 · new question types.",[
      vis(fill("n1","This is a row from the 100 square. Write the missing number.","22"),V.row(T(["21","?","23","24","25"]))),
      vis(fill("n2","This is a column from the 100 square. Write the missing number.","32"),V.row(T(["2","12","22","?","42"]))),
      vis(fill("n3","Look at the ten frames. 32 = 3 tens and ___ ones.","2"),V.ten(32)),
      vis(fill("n4","Which number is in the place value grid?","47"),V.table(["tens","ones"],[["4","7"]])),
      vis(fill("n5","A number sequence starts at 58. It counts back in twos and stops at 50. Write the missing number.","54"),V.row(T(["58","56","?","52","50"]))),
      vis(fill("n6","Sofia's sequence counts back in tens. Write the missing number.","44"),V.row(T(["74","64","54","?","34"])))
    ],"21, 22, 23 (count on in ones) · 2, 12, 22, 32, 42 (count on in tens) · 32 = 3 tens and 2 ones · 4 tens 7 ones = 47 · 58, 56, 54, 52, 50 · 74, 64, 54, 44, 34.")
  ];
  U1.push(
    nwCard("Numbers to 100","Learner's Book pages 10–14 · Say, read and write numbers from 0 to 100. Type the words.",[
      nfill("nw-47","You might live at number 47. Write 47 in words.",["forty-seven","forty seven"],"🏠"),
      nfill("nw-71","Arun has collected 71 stickers. Write 71 in words.",["seventy-one","seventy one"],"⭐"),
      nfill("nw-64","The book has 64 pages. Write 64 in words.",["sixty-four","sixty four"],"📖"),
      nfill("nw-14","Write the number: fourteen",["14"],"🔢"),
      nfill("nw-100","Write 100 in words.",["one hundred","a hundred","hundred"],"💯"),
      vis(word("nw-tens","Look at the ten frames. 32 = 3 ___ and 2 ones.",["tens","ten"]),V.ten(32)),
      word("nw-ones","26 = 2 tens and 6 ___.",["ones","one"],"🧊"),
      word("nw-3rd","Ordinal numbers: write 3rd in words.",["third"],"🥉")
    ],"forty-seven · seventy-one · sixty-four · 14 · one hundred · 32 = 3 tens and 2 ones · 26 = 2 tens and 6 ones · 3rd = third."),
    nwCard("Key words","Learner's Book Unit 1 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-digit","___: the numbers 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9 are …",["digit","digits"],"🔢"),
      vis(word("nw-row","___: an arrangement of shapes or numbers, side by side, sometimes in a grid.",["row"]),V.row(T(["21","22","23","24","25"]))),
      word("nw-col","___: arrangement of shapes or numbers, one below another, sometimes in a grid.",["column"],"⬇️"),
      word("nw-seq","___: a set of numbers or objects that follow a rule.",["sequence"],"🔁"),
      word("nw-est","___: a sensible guess, using what you know.",["estimate"],"🤔"),
      order("nw-ord",["count","ones","The","I","change","when"],["The ones change when I count"]),
      sentence("nw-sent","How many tens does 43 have? Write a sentence.","43 has 4 tens.",["4","tens"],"✍️")
    ],"digit · row · column · sequence · estimate. Worked example 1: The ones change when I count. 43 has 4 tens.")
  );
  U1.push(...cpUnit({text:"Learner's Book pages 14–17 · Look at the picture. Copy the word, then listen and write it again.",fields:[
      copy("cv-row","row",IMG("u01-lb-q2-rows")),again("cv-row2","row"),
      copy("cv-col","column",IMG("u01-lb-q3-columns")),again("cv-col2","column"),
      copy("cv-tens","tens",IMG("u01-lb-ex12-q2")),again("cv-tens2","tens")]},
    [listen("cl-47","forty-seven",["forty-seven","forty seven","47"]),listen("cl-64","sixty-four",["sixty-four","sixty four","64"])],
    match("cm-num","Which 2-digit numbers are represented? Match each picture to its number word.",[{img:IMG("u01-lb-q4a")},{img:IMG("u01-lb-q4b")},{img:IMG("u01-lb-q4c")},{img:IMG("u01-wb-q4b")}],
      ["seventy-one","thirty-eight","thirty-two","forty-seven"],["thirty-two","forty-seven","seventy-one","thirty-eight"]),
    "Learner's Book pages 13–25 · Worked examples. Tap a word in the Word Bank to fill the next blank.",["row","ones","tens","order"],[
      gap("cg-row","This is a ___ from the 100 square.","row"),
      gap("cg-ones","Count on in tens. The number of ___ stays the same.","ones"),
      gap("cg-tens","43 has 4 ___. 34 only has 3 tens.","tens")],
    ["row · column · tens.","forty-seven (47) · sixty-four (64).","32 = thirty-two · 47 = forty-seven · 71 = seventy-one · 38 = thirty-eight.","This is a row from the 100 square. The number of ones stays the same. 43 has 4 tens."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u1",title:"Unit 1 · Numbers to 100",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 1 · Learner's Book pp. 10–28 · Workbook pp. 8–26",
      groups:groupsOf([["Getting started","Facts about 14 · even numbers",1],["1.1 Numbers to 100","Tens and ones · 100 square",4],["1.2 Counting up to 100 objects","Tens and ones · counting in twos",2],
        ["1.3 Comparing and ordering numbers","Ordinal numbers · sequences · order",2],["Check your progress","Learner's Book page 27",1],["Project 1","Possibly odd",1],["Workbook","Exercises 1.1–1.3",3],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U1,
      readings:[
        remember(1,"Unit 1 · Numbers to 100","Unit 1",[
          "New words: forty-seven · seventy-one · sixty-four · one hundred · tens · ones · third",
          "Key words: column · digit · place holder · representation · row",
          "Digit: the numbers 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9 are digits. The position of a digit gives its value.",
          "Place holder: 0 is used as a place holder in numbers such as 40. The 4 has a value of 4 tens.",
          "100 square: along a row the ones change and the tens stay the same (21, 22, 23 … 30).",
          "Column: down a column the tens change and the number of ones stays the same (2, 12, 22 … 92).",
          "Tens and ones: 24 = 20 + 4 · 26 = 20 + 6 · 58 = 50 + 8",
          "Counting up to 100 objects: accurate, accurately · collection · order",
          "Estimate: draw a ring around groups of 10 objects, count in tens and then in ones.",
          "Counting in twos from 0: 2, 4, 6, 8 … these are even numbers.",
          "Comparing and ordering: close, closer · end, stop, finish · extend · ordering · ordinal numbers · sequence · start, beginning",
          "Compare: 43 has 4 tens, 34 only has 3 tens, so 43 is the greater number.",
          "Ordinal numbers: a number used to show the position of something, for example: first 1st, second 2nd, third 3rd and so on.",
          "Sequence: a set of numbers or objects that follow a rule.",
          "Sequence: start at 58, count back in twos, stop at 50 → 58, 56, 54, 52, 50."
        ],[
          "Count on in tens: 1, 11, 21, 31 … The number of ones stays the same. The number of tens changes.",
          "Estimate then count: more than 10, but fewer than 50 → estimate 20; count in tens 10, 20, then in ones 21 … 27.",
          "Ordinal numbers: 1st, 2nd, 3rd … Arun is last in a queue of 32 people → 32nd.",
          "Odd and even: numbers with 1, 3, 5, 7 or 9 ones are odd numbers. An even number of objects can be sorted into 2 equal groups."
        ]),
        ref("u1-square","The 100 square","Learner's Book page 12 · 1.1 Numbers to 100",["u01-lb-100-square"],"There are many patterns to discover in the numbers to 100. You will find out how many tens and how many ones there are in each number to help you to understand the order of the numbers. 24 = 20 + 4."),
        ref("u1-we1","Worked example 1 · A row from the 100 square","Learner's Book page 13",["u01-lb-we1"],"This is a row from the 100 square. Write the missing numbers.\nCount on in ones. 21, 22, 23, 24, 25. Count on in ones. 25, 26, 27, 28, 29, 30.\nAnswer: 21 22 23 24 25 26 27 28 29 30\nThe ones change when I count. There are always two tens until I count to 30."),
        ref("u1-we2","Worked example 2 · A column from the 100 square","Learner's Book page 14",["u01-lb-we2"],"This is a column from the 100 square. Write the missing numbers.\nCount on in tens. 2, 12, 22, 32, 42, 52, 62, 72, 82, 92. The tens change when I count. The number of ones stays the same."),
        ref("u1-we3","Worked example 3 · A number sequence","Learner's Book page 24",["u01-lb-we3"],"A number sequence starts at 58. It counts back in twos and stops at 50. What are the numbers in this sequence?\nAll the numbers have 5 tens and they are even.\nAnswer: 58, 56, 54, 52, 50."),
        ref("u1-we4","Worked example 4 · Compare 34 and 43","Learner's Book page 25",["u01-lb-we4"],"Compare 34 and 43. Which is the greater number?\n43 has 4 tens. 34 only has 3 tens. 43 must be greater than 34. I do not need to look at the ones.\n34 is closer to 0 than 43.\nAnswer: 43 is the greater number."),
        ref("u1-project","Project 1 · Possibly odd","Learner's Book page 28",["u01-lb-project1"],"Sofia and Marcus are playing a game. They have two sets of 0–9 digit cards. They spread one set face-up so they can see all the digits. They muddle up the cards in the second set and put them in a pile face down.\nMarcus turns over the top card of the pile. It is a 4. Marcus has to choose a face-up card to put with the 4. This will make a two-digit number.\nWhich card should he choose to make the smallest possible odd number? Why?"),
        ref("u1-wbwe1","Workbook · Worked example 1","Workbook page 9",["u01-wb-we1"],"This is a column from the 100 square. Write the missing numbers.\nCount on in tens. 11, 21, 31, … The number of ones stays the same. The number of tens changes.\nAnswer: 1, 11, 21, 31, 41, 51, 61, 71, 81, 91."),
        ref("u1-wbwe2","Workbook · Worked example 2","Workbook page 17",["u01-wb-we2"],"Arun scoops some stones out of a tray. How many stones does he scoop out? Estimate then count.\nMore than 10, but fewer than 50. I estimate 20.\nCount in tens: 10, 20. Count on in ones: 21, 22, 23, 24, 25, 26, 27.\nAnswer: 27 stones")
      ]}
  });

  // ═════════ UNIT 2 · Geometry (LB pp. 29–51 + Project 2; WB pp. 27–52) ═════════
  const SHAPE3=["cube","cuboid","square-based pyramid","cylinder","sphere"];
  const CARROLL=["5 or more sides and has square corners","5 or more sides and does not have square corners","not more than 5 sides and has square corners","not more than 5 sides and does not have square corners"];
  const FRAC=["½","¼","¾"];
  const U2=[
    math("Learner's Book · Getting started","Learner's Book page 29 · Getting started. Match each 3D shape to the 2D shape it fits. Look at the shapes, not the colours.",[
      pic(choice("gs-tri","Which 3D shape does the triangle fit?",["the pyramid","the cube","the cylinder"],"the pyramid","🔺"),IMG("u02-lb-getting-started")),
      pic(choice("gs-circle","Which 3D shape does the circle fit?",["the cylinder","the cuboid","the pyramid"],"the cylinder","⚪"),IMG("u02-lb-getting-started")),
      pic(choice("gs-square","Which 3D shape does the square fit?",["the cube","the cylinder","the pyramid"],"the cube","🟦"),IMG("u02-lb-getting-started"))
    ],"The triangle fits a face of the pyramid, the circle fits the end of the cylinder, the square fits a face of the cube and the rectangle fits the cuboid.",{readingId:"u2-intro"}),
    math("Learner's Book 2.1 · 3D shapes","Learner's Book page 32 · Exercise 2.1 question 1. Fill in the missing numbers. Tip: remember that curved surfaces do not count as faces.",[
      pic(fill("f-cuboid","This is a cuboid. It has ___ faces.","6","📦"),IMG("u02-lb-q1-faces")),
      pic(fill("f-cyl","This is a cylinder. It has ___ faces.","2","🥫"),IMG("u02-lb-q1-faces")),
      pic(fill("v-pyr","This is a square-based pyramid. It has ___ vertices.","5","🔺"),IMG("u02-lb-q1-faces")),
      pic(fill("f-sphere","This is a sphere. It has ___ faces.","0","⚽"),IMG("u02-lb-q1-faces"))
    ],"Cuboid: 6 faces, 8 vertices · cylinder: 2 faces, 0 vertices · square-based pyramid: 5 faces, 5 vertices · sphere: 0 faces, 0 vertices · cube: 6 faces, 8 vertices.",{readingId:"u2-we1"}),
    math("Learner's Book 2.1 · 3D shapes","Learner's Book pages 32–33 · questions 2 to 4.",[
      pic(fill("hid-cuboid","How many faces are hidden? Cuboid: ___ faces are hidden.","3","👀"),IMG("u02-lb-q2-hidden")),
      pic(fill("hid-cyl","Cylinder: ___ face is hidden.","1","👀"),IMG("u02-lb-q2-hidden")),
      pic(multi("has-v","Sort these shapes according to their properties. Which shapes go in 'Has vertices'? Choose 3.",["Sphere","Cylinder","Cuboid","Pyramid","Cube"],["Cuboid","Pyramid","Cube"],"⭕"),IMG("u02-lb-q3-sort")),
      choice("riddle","I am a 3D shape with 6 square faces. What shape am I?",["a cube","a cuboid","a cylinder"],"a cube","🎲")
    ],"A cuboid has 6 faces and you can see 3, so 3 are hidden. You see the top of the cylinder, so the bottom face is hidden. The cuboid, pyramid and cube have vertices; the sphere and cylinder have no vertices. 6 square faces → a cube."),
    math("Learner's Book 2.2 · 2D shape and symmetry","Learner's Book pages 37 and 44 · questions 1 and 9.",[
      pic(multi("sym","Find the symmetrical shapes. Choose 3.",["the hexagon","the drop shape","the shape with two cut corners","the green shape with a sloping top","the orange shape with one round corner","the blue wavy shape"],["the hexagon","the drop shape","the shape with two cut corners"],"🪞"),IMG("u02-lb-q1-symmetry")),
      pic(choice("mirrorlb","Draw a pattern each side of the line of symmetry. Look at the example. On the right side, which shape is next to the line?",["the triangle","the circles"],"the triangle","🪞"),IMG("u02-lb-q2-pattern")),
      choice("circle","Can you turn a circle so that it looks different?",["No, a circle looks the same when you turn it.","Yes, it looks different every time."],"No, a circle looks the same when you turn it.","🔄")
    ],"A mirror image: the triangles are next to the line and the circles are on the outside. The hexagon, the drop and the shape with two cut corners can be folded so both halves are the same. A circle looks the same however you turn it.",{readingId:"u2-sym"}),
    math("Learner's Book 2.2 · 2D shape and symmetry","Learner's Book pages 42–43 · questions 6 and 7.",[
      pic(fill("octagons","How many octagons (8 sides) are there?","3","🛑"),IMG("u02-lb-q6-shapes")),
      pic(fill("pentagons","How many pentagons (5 sides) are there?","2","⬠"),IMG("u02-lb-q6-shapes")),
      pic(select("c-hex","Sort the shapes into the Carroll diagram. Where does a hexagon go?",CARROLL,"5 or more sides and does not have square corners","📋"),IMG("u02-lb-q6-carroll")),
      pic(select("c-sq","Where does a square go?",CARROLL,"not more than 5 sides and has square corners","📋"),IMG("u02-lb-q6-carroll")),
      pic(fill("rects","Colour the rectangles. How many rectangles can you find?","6","▭"),IMG("u02-lb-q7-rectangles"))
    ],"There are 3 hexagons, 3 octagons, 2 pentagons, 2 triangles and 3 squares. A hexagon has 6 sides and no square corners. A square has 4 sides and square corners. There are 6 rectangles."),
    math("Learner's Book 2.3 · Fractions of shapes","Learner's Book pages 47–48 · questions 2 to 6.",[
      choice("pizza","Four boys share a pizza equally. How much pizza does each boy have?",["a quarter","a half","three-quarters"],"a quarter","🍕"),
      choice("pie","Four girls share a pie equally. How much pie do 2 girls have?",["2 quarters","1 quarter","3 quarters"],"2 quarters","🥧"),
      fill("cookie","Four children share a large cookie equally. 1 child eats their piece now. How many quarters are left?","3","🍪"),
      pic(fill("choc","4 boys share this bar of chocolate equally. How many squares does each boy have?","7","🍫"),IMG("u02-lb-q5-chocolate")),
      choice("notcol","Draw lines to show quarters of a shape. Colour one quarter. How much of the shape is not coloured?",["three-quarters","a quarter","a half"],"three-quarters","🖍️")
    ],"Shared equally by 4, each part is a quarter. 2 girls have 2 quarters. 4 quarters − 1 = 3 quarters left. The bar has 28 squares: 7 for each boy. One quarter coloured → three-quarters not coloured.",{readingId:"u2-we3"}),
    math("Learner's Book · Check your progress","Learner's Book page 50 · Check your progress.",[
      pic(choice("cp-cyl","Label the part of the cylinder marked with an arrow.",["curved surface","vertex","edge"],"curved surface","🏷️"),IMG("u02-lb-cyp-parts")),
      pic(choice("cp-cub","The arrows on the cuboid point to two ___.",["vertices","faces","curved surfaces"],"vertices","🏷️"),IMG("u02-lb-cyp-parts")),
      pic(multi("cp-sym","Which shapes have a vertical line of symmetry? Choose 3.",["the triangle","the shape with a short top side","the U shape","the sloping shape","the star shape"],["the triangle","the shape with a short top side","the U shape"],"📏"),IMG("u02-lb-cyp-symmetry")),
      pic(choice("cp-circ","Name the 2D shapes in the pictures. These shapes are all ___.",["circles","squares","triangles"],"circles","🍪"),IMG("u02-lb-cyp-shapes"))
    ],"A cylinder has a curved surface. The arrows on the cuboid point to corners: vertices. The triangle, the shape with a short top side and the U shape have a vertical line of symmetry. Buttons, a biscuit and a pizza are circles."),
    math("Project 2 · Strange submarines","Learner's Book page 51 · Project 2. Birds can only see the outline of each submarine from above.",[
      pic(multi("p2-circle","The outline is a circle. Which 3D shapes could the submarine be? Choose 2.",["sphere","cylinder","cube","square-based pyramid"],["sphere","cylinder"],"🛥️"),IMG("u02-lb-project2")),
      pic(multi("p2-square","The outline is a square. Which 3D shapes could the submarine be? Choose 2.",["cube","square-based pyramid","sphere","cylinder"],["cube","square-based pyramid"],"🛥️"),IMG("u02-lb-project2"))
    ],"From above, a sphere or a cylinder (standing up) looks like a circle. A cube or a square-based pyramid looks like a square. There may be more than one possibility for each outline.",{readingId:"u2-project"}),
    math("Workbook 2.1 · 3D shapes","Workbook pages 29–34 · Exercise 2.1.",[
      pic(select("wn-1","Draw a ring around the correct word to name the first shape.",["sphere","cube","pyramid","cuboid"],"cuboid","⭕"),IMG("u02-wb-q2-names")),
      pic(select("wn-4","Draw a ring around the correct word to name the fourth shape.",["cube","cuboid","pyramid","sphere"],"cube","⭕"),IMG("u02-wb-q2-names")),
      pic(fill("w4cube","Complete the table: how many faces does a cube have?","6","🎲"),IMG("u02-wb-q4-table")),
      pic(choice("w6b","I have more than 2 faces. None of my faces are circles. I have 1 square face. Some of my faces are triangles. What am I?",["a square-based pyramid","a cube","a cylinder"],"a square-based pyramid","🔺"),IMG("u02-wb-q6-shapes")),
      pic(choice("w6c","I have more than 2 vertices. I have no triangular faces. All my faces are the same size. I have no curved surfaces. What am I?",["a cube","a cuboid","a sphere"],"a cube","🎲"),IMG("u02-wb-q6-shapes")),
      pic(multi("w7","Use the Venn diagram. Which shapes go inside the 'Curved surfaces' circle? Choose 2.",["cube","cuboid","sphere","cylinder","pyramid"],["sphere","cylinder"],"⭕"),IMG("u02-wb-q7-shapes")),
      choice("w9","Susie says that her 3D shape has 12 edges. Max says that it can be a square-based pyramid, a cube or a cuboid. Is Max correct?",["No. A square-based pyramid has only 8 edges.","Yes. All three shapes have 12 edges."],"No. A square-based pyramid has only 8 edges.","🤔"),
      pic(choice("w10","Look at the cylinder and the sphere. What is the same?",["Both have a curved surface.","Both have 6 faces.","Both have 8 vertices."],"Both have a curved surface.","🟰"),IMG("u02-wb-q10-pairs"))
    ],"A cube has 6 faces. Cuboid · cube. 1 square face and triangle faces → square-based pyramid. All faces the same size, no triangles → cube. The sphere and cylinder have curved surfaces. A cube and a cuboid have 12 edges, but a square-based pyramid has 8 edges.",{readingId:"u2-wbwe1"}),
    math("Workbook 2.2 · 2D shapes and symmetry","Workbook pages 40–41 · questions 2 and 3. Name the shapes.",[
      pic(choice("w-rect","Name this shape.",["rectangle","pentagon","hexagon"],"rectangle","✏️"),IMG("u02-wb-rectangle")),
      pic(choice("w-hex","Name this shape.",["hexagon","octagon","pentagon"],"hexagon","✏️"),IMG("u02-wb-hexagon")),
      pic(choice("w-oct","Name this shape.",["octagon","hexagon","pentagon"],"octagon","✏️"),IMG("u02-wb-octagon")),
      pic(choice("w-pent","Name this shape.",["pentagon","hexagon","octagon"],"pentagon","✏️"),IMG("u02-wb-pentagon")),
      pic(multi("w-sym","Tick the symmetrical pictures. Choose 2.",["the ladybird","the star","the cat","the car"],["the ladybird","the star"],"✔️"),IMG("u02-wb-q3-symmetric"))
    ],"Rectangle: 4 sides and 4 square corners · hexagon: 6 sides · octagon: 8 sides · pentagon: 5 sides. The ladybird and the star are the same on both sides of a line of symmetry.",{readingId:"u2-wbwe2"}),
    math("Workbook 2.3 · Fractions of shapes","Workbook pages 44–52 · Exercise 2.3.",[
      pic(fill("w-q4","Is each shape divided into halves or quarters? How many of these shapes show quarters?","2","🔍"),IMG("u02-wb-we3-shapes")),
      pic(fill("w-half6","Half of each shape has ___ squares coloured.","6","🟫"),IMG("u02-wb-q5-halves")),
      pic(fill("w-whole","Each whole shape has ___ squares.","12","🟫"),IMG("u02-wb-q5-halves")),
      pic(fill("w-bisc","These biscuits have been broken in half. How many whole biscuits are there?","5","🍪"),IMG("u02-wb-q8-biscuits")),
      pic(select("w9b","What fraction of shape b has been coloured?",FRAC,"¾","🖍️"),IMG("u02-wb-q9-fractions")),
      pic(select("w9c","What fraction of shape c has been coloured?",FRAC,"½","🖍️"),IMG("u02-wb-q9-fractions")),
      pic(select("w11a","What fraction of square a is shaded?",FRAC,"¼","🖍️"),IMG("u02-wb-q11ab")),
      pic(select("w11d","What fraction of rectangle d has stripes?",FRAC,"½","🖍️"),IMG("u02-wb-q11cd"))
    ],"The square and the hexagon have 4 equal parts: quarters. Each shape has 12 squares; half is 6 squares, ½ + ½ = 1 whole. 10 halves make 5 whole biscuits. b: 3 of 4 parts = ¾ · c: 2 of 4 parts = ½ · a: 1 of 4 parts = ¼ · d: 1 of 2 parts = ½.",{readingId:"u2-wbwe3"}),
    math("Unit 2 · Practice","Source: Workbook page 31 and Learner's Book pages 38 and 48 · new question types.",[
      vis(fill("t-cyl","Complete the table. How many faces does a cylinder have?","2"),V.table(["Shape","Faces","Edges","Curved surfaces","Vertices"],[["sphere","0","0","1","0"],["cylinder","?","2","1","0"],["cube","6","12","0","8"]])),
      vis(fill("t-pyr","Complete the table. How many vertices does a square-based pyramid have?","5"),V.table(["Shape","Faces","Edges","Curved surfaces","Vertices"],[["square-based pyramid","5","8","0","?"],["cuboid","6","12","0","8"]])),
      vis(fill("t-cube","How many edges does a cube have?","12"),V.table(["Shape","Faces","Edges","Vertices"],[["cube","6","?","8"]])),
      vis(shapes(choice("mirror","Draw a pattern each side of the line of symmetry. What goes in the empty place to make a mirror image?",["circle","triangle","square"],"circle"),{circle:"circle:orange",triangle:"triangle:blue",square:"square:blue"}),V.row(["circle:orange","triangle:blue","text:|","triangle:blue","?"])),
      tap("half12","½ + ½ = 1 whole. Tap to colour one half of the 12 squares.",6,{cols:6,cells:12}),
      tap("quarter28","4 boys share a bar of 28 chocolate squares equally. Tap the squares for ONE boy.",7,{cols:7,cells:28,color:"orange"})
    ],"Cylinder: 2 faces, 2 edges, 1 curved surface · square-based pyramid: 5 faces, 8 edges, 5 vertices · cube: 6 faces, 12 edges, 8 vertices. A mirror image: circle, triangle | triangle, circle. Half of 12 is 6. A quarter of 28 is 7.")
  ];
  U2.push(
    nwCard("Shapes","Learner's Book pages 29–45 · What is it? Write the word.",[
      vis(word("nw-tri","What is it? Write the word.",["triangle"]),V.row(["triangle:yellow"])),
      vis(word("nw-sq","What is it? Write the word.",["square"]),V.row(["square:blue"])),
      vis(word("nw-circ","What is it? Write the word.",["circle"]),V.row(["circle:orange"])),
      pic(word("nw-hex","What is it? Write the word.",["hexagon"],"✏️"),IMG("u02-wb-hexagon")),
      pic(word("nw-oct","What is it? Write the word.",["octagon"],"✏️"),IMG("u02-wb-octagon")),
      pic(word("nw-pent","What is it? Write the word.",["pentagon"],"✏️"),IMG("u02-wb-pentagon")),
      word("nw-sph","Workbook page 27: I know a ___ because it's like a ball.",["sphere"],"⚽"),
      word("nw-cyl","A ___ can roll.",["cylinder"],"🥫")
    ],"triangle · square · circle · hexagon · octagon · pentagon · sphere · cylinder."),
    nwCard("Key words","Learner's Book Unit 2 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-face","___: a flat surface on a 3D shape.",["face"],"🟥"),
      word("nw-edge","___: the straight line where two surfaces meet.",["edge"],"📐"),
      word("nw-vert","___: a point where 2 or more sides or edges meet.",["vertex","vertices","corner"],"🔺"),
      word("nw-quar","___: one of four equal parts.",["quarter"],"🍕"),
      word("nw-sym","___: having two halves the same where one is the mirror image of the other.",["symmetrical"],"🪞"),
      order("nw-ord",["shape","flat","A","is","2D"],["A 2D shape is flat"]),
      vis(sentence("nw-sent","What shape is it? Write a sentence.","It is a square.",["square"]),V.row(["square:green"]))
    ],"face · edge · vertex · quarter · symmetrical. Learner's Book page 36: A 2D shape is flat. It is a square.")
  );
  U2.push(...cpUnit({text:"Learner's Book page 30 and Workbook page 40 · Look at the shape. Copy the word, then listen and write it again.",fields:[
      copy("cv-hex","hexagon",IMG("u02-wb-hexagon")),again("cv-hex2","hexagon"),
      copy("cv-oct","octagon",IMG("u02-wb-octagon")),again("cv-oct2","octagon"),
      copy("cv-pent","pentagon",IMG("u02-wb-pentagon")),again("cv-pent2","pentagon")]},
    [listen("cl-sph","sphere",["sphere"]),listen("cl-vert","vertices",["vertices"])],
    match("cm-3d","Workbook page 29 · Match each 3D shape to its name.",[{img:IMG("u02-wb-cp-cuboid")},{img:IMG("u02-wb-cp-sphere")},{img:IMG("u02-wb-cp-cylinder")},{img:IMG("u02-wb-cp-cube")},{img:IMG("u02-wb-cp-pyramid")}],
      ["cube","pyramid","cuboid","cylinder","sphere"],["cuboid","sphere","cylinder","cube","pyramid"]),
    "Learner's Book pages 30 and 36. Tap a word in the Word Bank to fill the next blank.",["flat","symmetrical","sides","curved"],[
      gap("cg-flat","A 2D shape is ___.","flat"),
      gap("cg-sym","Something is ___ when it is the same on both sides.","symmetrical"),
      gap("cg-sides","You will be introduced to a hexagon, which has 6 ___.","sides")],
    ["hexagon · octagon · pentagon.","sphere · vertices.","cuboid · sphere · cylinder · cube · pyramid.","A 2D shape is flat. Something is symmetrical when it is the same on both sides. A hexagon has 6 sides."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u2",title:"Unit 2 · Geometry",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 2 · Learner's Book pp. 29–51 · Workbook pp. 27–52",
      groups:groupsOf([["Getting started","Match 3D shapes and 2D faces",1],["2.1 3D shapes","Faces · vertices · hidden faces",2],["2.2 2D shape and symmetry","Symmetry · polygons · Carroll diagram",2],
        ["2.3 Fractions of shapes","Quarters and three-quarters",1],["Check your progress","Learner's Book page 50",1],["Project 2","Strange submarines",1],["Workbook","Exercises 2.1–2.3",3],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U2,
      readings:[
        remember(2,"Unit 2 · Geometry","Unit 2",[
          "New words: triangle · square · circle · hexagon · octagon · pentagon · sphere · cylinder",
          "3D shapes: curved surface · edge · face · vertex, vertices",
          "Vertex: a vertex is a corner. 'Vertices' is the plural of 'vertex' and means more than one corner.",
          "Face: a flat surface on a 3D shape.",
          "Edge: the straight line where two surfaces meet.",
          "Curved surface: the surface of a 3D shape which is not flat.",
          "Tip: remember that curved surfaces do not count as faces.",
          "Faces and vertices: cube 6 faces, 8 vertices · cuboid 6 faces, 8 vertices · square-based pyramid 5 faces, 5 vertices · cylinder 2 faces · sphere 0 faces",
          "2D shape and symmetry: hexagon · horizontal · line of symmetry · mirror image · octagon · pentagon · polygon · symmetry, symmetrical · vertical",
          "New 2D shapes: a pentagon has 5 sides, a hexagon has 6 sides and an octagon has 8 sides.",
          "Polygon: a 2D shape with straight sides.",
          "Symmetrical: something is symmetrical when it is the same on both sides.",
          "Line of symmetry: a line that you can fold along to make both halves the same.",
          "Fractions of shapes: equal parts · fraction · quarter · three-quarters",
          "Quarter: one of four equal parts.",
          "Three-quarters: three parts of a whole that is divided into four equal parts.",
          "Quarters: 4 equal parts. Each part is the same size as the others. Remember four quarters make a whole."
        ],[
          "Naming 3D shapes: like a ball → sphere · six faces that are the same → cube · can roll → cylinder · a vertex at the top and a square face → square-based pyramid.",
          "Line of symmetry: if we fold a shape along the dotted line, the 2 sides match exactly. Some shapes have more than one.",
          "Halves and quarters: the shapes that have 2 equal parts show halves. The shapes with 4 equal parts show quarters.",
          "½ + ½ = 1 whole"
        ]),
        ref("u2-intro","Unit 2 · Geometry","Learner's Book page 30",["u02-lb-intro"],"This unit will use what you know about 2D and 3D shapes to explore faces, surfaces, edges and vertices.\nYou will be introduced to three new 2D shapes: a pentagon, which has 5 sides; a hexagon, which has 6 sides and an octagon, which has 8 sides.\nShapes can be cut into equal pieces. Each piece is a fraction of the whole shape."),
        ref("u2-we1","Worked example 1 · Printing faces","Learner's Book page 31",["u02-lb-we1"],"Imagine painting one face of these shapes. Print that face onto paper. Match each print to the 3D shape that it comes from.\nI think this comes from the cuboid because the 4 sides are not the same length as each other.\nI think this comes from the cube because it has four straight sides.\nI think this comes from the cylinder because it's the only shape with no straight lines."),
        ref("u2-sym","2.2 · 2D shape and symmetry","Learner's Book pages 36–37",["u02-lb-symmetry-intro","u02-lb-we2"],"A 2D shape is flat.\nSomething is symmetrical when it is the same on both sides. A shape has symmetry if a line drawn down (vertical) or across (horizontal) the middle shows that both sides of the shape are exactly the same.\nWorked example 2: Draw a line of symmetry on this shape. This is the vertical line of symmetry. This is the horizontal line of symmetry. A line of symmetry is a line that you can fold along to make both halves the same."),
        ref("u2-we3","Worked example 3 · Quarters","Learner's Book page 46",["u02-lb-we3"],"How can you split a whole into four equal parts?\nI have split these squares into 4 parts. Are they quarters?\nYes because each part is the same size as the others."),
        ref("u2-project","Project 2 · Strange submarines","Learner's Book page 51",["u02-lb-project2"],"Strange submarines were travelling underwater in the sea. The submarines were all 3D shapes. Some birds flying overhead were looking at the submarines but could only see the outline of each under the water.\nCan you say what shapes the submarines might be by looking at their outlines from above?\nThere may be more than one possibility for each outline."),
        ref("u2-wbwe1","Workbook · Worked example 1","Workbook page 27",["u02-wb-we1"],"Match these shapes to their names: cube, cuboid, square-based pyramid, cylinder, sphere.\nI know a sphere because it's like a ball. I know a cube because it has six faces that are the same. A cylinder can roll. There is a shape with a vertex at the top. It has a square face. That is a square-based pyramid. That means that the last one is a cuboid."),
        ref("u2-wbwe2","Workbook · Worked example 2","Workbook page 39",["u02-wb-we2"],"Where is the line of symmetry in this shape?\nIf we fold this shape along the dotted line, the 2 sides will match exactly. That's called the line of symmetry. Some shapes have more than one.\nLots of shapes have a line of symmetry."),
        ref("u2-wbwe3","Workbook · Worked example 3","Workbook page 44",["u02-wb-we3-shapes"],"Is each shape divided into halves or quarters?\nThe shapes that have 2 equal parts show halves. The shapes with 4 equal parts show quarters. Look at each shape and count the number of equal parts.")
      ]}
  });

  // ═════════ UNIT 3 · Measures (LB pp. 52–67; WB pp. 53–71) ═════════
  // Getting started (vẽ 2 bạn) và Check your progress (đo đoạn thẳng bằng thước thật) không đưa vào vì phải đo/vẽ trên giấy.
  const CM_M=["centimetres","metres"];
  const U3=[
    math("Learner's Book 3.1 · Length","Learner's Book page 54 · Read about rulers.",[
      choice("metre","A metre is made of ___ centimetres.",["100","10","50"],"100","📏"),
      choice("best","Centimetres are best for ___ lengths.",["shorter","longer"],"shorter","📏"),
      choice("longest","The length of an object is the distance from one end of it to the other, along its ___ side.",["longest","shortest"],"longest","↔️"),
      choice("width","Measuring the shortest side gives us the ___ of the object.",["width","height","length"],"width","↔️")
    ],"Centimetres are best for shorter lengths and metres for longer ones. A metre is made of 100 centimetres. Length = along the longest side; width = the shortest side; height = how tall or high.",{readingId:"u3-rulers"}),
    math("Learner's Book 3.1 · Length","Learner's Book page 55 · Worked example 1. How wide is your table? Arun measured 26 hand widths. Sofia measured about 18 of her hand widths. Who is right?",[
      choice("hands","Who is right?",["They are both right. Her hand is wider, so she covers the table using fewer hands.","Only Arun is right.","Only Sofia is right."],"They are both right. Her hand is wider, so she covers the table using fewer hands.","✋")
    ],"We both are. My hand is wider than your hand so I can cover the table using fewer hands. Hands are different sizes, so we use centimetres and metres.",{readingId:"u3-we1"}),
    math("Learner's Book 3.1 · Length","Learner's Book page 56 · question 1. Estimate and then measure the length of these pictures. Use a ruler.",[
      pic(choice("tallest","Which is the tallest?",["the shelves","the drum","the paint tin","the truck"],"the shelves","⬆️"),IMG("u03-lb-q1-pictures")),
      pic(choice("narrowest","Which is the narrowest?",["the paint tin","the shelves","the truck","the drum"],"the paint tin","↔️"),IMG("u03-lb-q1-pictures"))
    ],"The shelves are the tallest picture. The paint tin is the narrowest."),
    math("Learner's Book 3.1 · Length","Learner's Book page 58 · questions 3 and 4. These ladders can be joined together to make different heights: 8 metres, 11 metres, 20 metres, 6 metres, 14 metres.",[
      pic(choice("l26","Which ladders are joined together to make exactly 26 metres?",["20 metres and 6 metres","14 metres and 11 metres","8 metres and 14 metres"],"20 metres and 6 metres","🪜"),IMG("u03-lb-q3-ladders")),
      pic(choice("l25","Which ladders make exactly 25 metres?",["11 metres and 14 metres","20 metres and 6 metres","8 metres and 11 metres"],"11 metres and 14 metres","🪜"),IMG("u03-lb-q3-ladders")),
      pic(choice("l31","Which ladders make exactly 31 metres?",["11 metres and 20 metres","14 metres and 8 metres","6 metres and 20 metres"],"11 metres and 20 metres","🪜"),IMG("u03-lb-q3-ladders")),
      pic(fill("rope","This rope is 24 metres long. If 14 metres of rope is cut off, how much is left? (metres)","10","🪢"),IMG("u03-lb-q4-rope"))
    ],"20 + 6 = 26 · 11 + 14 = 25 · 11 + 20 = 31. The difference between 24 and 14 is 10 metres."),
    math("Learner's Book 3.1 · Length","Learner's Book page 59 · question 5. These rulers are in centimetres. Find out the length of each coloured bar. Tip: the bars do not all start at 0. Start measuring from where the bars start.",[
      pic(fill("bar-a","a  ___ centimetres","12","📏"),IMG("u03-lb-q5a")),
      pic(fill("bar-b","b  ___ centimetres","8","📏"),IMG("u03-lb-q5b")),
      pic(fill("bar-c","c  ___ centimetres","3","📏"),IMG("u03-lb-q5c")),
      pic(fill("bar-d","d  ___ centimetres","6","📏"),IMG("u03-lb-q5d"))
    ],"a: from 3 to 15 = 12 cm · b: from 0 to 8 = 8 cm · c: from 8 to 11 = 3 cm · d: from 9 to 15 = 6 cm."),
    math("Learner's Book 3.2 · Drawing and measuring lines","Learner's Book pages 61–63 · questions 1 to 3.",[
      pic(choice("longer","Which line is longer?",["the green line","the red line"],"the green line","📏"),IMG("u03-lb-32-q1-lines")),
      pic(choice("shorter","Which line is shorter?",["the blue line","the red line"],"the blue line","📏"),IMG("u03-lb-32-q1-lines")),
      select("strips","Make strips of paper. Each new strip is 5 centimetres ___ and 1 centimetre narrower.",["shorter","longer","wider"],"shorter","✂️"),
      choice("zero","Let's make a ruler! Where is 0 on your ruler?",["at the left edge of the paper","at the first line you draw","at the right edge of the paper"],"at the left edge of the paper","0️⃣"),
      choice("meet","Where 2 cubes meet, you ___.",["draw a line on your paper","write 0","cut the paper"],"draw a line on your paper","✏️")
    ],"The green line is longer and the blue line is shorter. Each strip is 5 cm shorter and 1 cm narrower. The left edge of the paper will be 0; where 2 cubes meet, draw a line.",{readingId:"u3-ruler"}),
    math("Workbook 3.1 · Length","Workbook pages 55–62 · Exercise 3.1.",[
      choice("w-rope","A ruler is about 30 centimetres long. Estimate: is a skipping rope shorter or longer than 30 centimetres?",["longer","shorter","about the same"],"longer","🪢"),
      choice("w-fork","Is a fork shorter or longer than 30 centimetres?",["shorter","longer"],"shorter","🍴"),
      pic(select("w-pool","Would you measure the length of a swimming pool using centimetres or metres?",CM_M,"metres","🏊"),IMG("u03-wb-q7-units")),
      pic(select("w-bus","The length of a bus?",CM_M,"metres","🚌"),IMG("u03-wb-q7-units")),
      pic(select("w-worm","The length of a worm?",CM_M,"centimetres","🪱"),IMG("u03-wb-q7-units")),
      pic(fill("w-bar1","Challenge 10: estimate and then measure the length of the first bar. ___ centimetres","9","📏"),IMG("u03-wb-q10-bars1")),
      pic(fill("w-bar2","The second bar: ___ centimetres","5","📏"),IMG("u03-wb-q10-bars1")),
      pic(fill("w-bar3","Next page, the first bar: ___ centimetres","11","📏"),IMG("u03-wb-q10-bars2"))
    ],"A skipping rope is longer than 30 cm; a fork is shorter. Use metres for a swimming pool and a bus, centimetres for a worm. Bars: 4 to 13 = 9 cm · 3 to 8 = 5 cm · 1 to 12 = 11 cm."),
    math("Workbook 3.1 · Length","Workbook page 62 · Challenge 11. Write these lengths in order, starting with the shortest.",[
      choice("o-a","30 centimetres · 70 centimetres · 50 centimetres · 39 centimetres",["30, 39, 50, 70 centimetres","30, 50, 39, 70 centimetres","70, 50, 39, 30 centimetres"],"30, 39, 50, 70 centimetres","📶"),
      choice("o-b","77 centimetres · 88 centimetres · 78 centimetres · 87 centimetres",["77, 78, 87, 88 centimetres","77, 87, 78, 88 centimetres","88, 87, 78, 77 centimetres"],"77, 78, 87, 88 centimetres","📶"),
      choice("o-c","1 metre · 3 metres · 4 metres · ½ metre",["½ metre, 1 metre, 3 metres, 4 metres","1 metre, ½ metre, 3 metres, 4 metres","4 metres, 3 metres, 1 metre, ½ metre"],"½ metre, 1 metre, 3 metres, 4 metres","📶")
    ],"Compare the tens first, then the ones: 30, 39, 50, 70 · 77, 78, 87, 88. Half a metre is shorter than 1 metre: ½, 1, 3, 4 metres."),
    math("Workbook 3.2 · Drawing and measuring lines","Workbook pages 67–71 · Exercise 3.2.",[
      pic(select("w-wall","Would you use metres or centimetres to measure a wall?",CM_M,"metres","🧱"),IMG("u03-wb-q5-table")),
      pic(select("w-book","A book?",CM_M,"centimetres","📘"),IMG("u03-wb-q5-table")),
      pic(fill("w-ra","These rulers are marked in centimetres. How long is the shaded rectangle a? ___ centimetres","7","📏"),IMG("u03-wb-q10-rulers")),
      pic(fill("w-rb","How long is the striped rectangle? ___ centimetres","6","📏"),IMG("u03-wb-q10-rulers")),
      pic(fill("w-rc","How long is the spotty rectangle? ___ centimetres","7","📏"),IMG("u03-wb-q10-rulers")),
      pic(choice("w-apple","The height of an apple is about:",["3 centimetres","60 centimetres","10 centimetres","1 metre"],"10 centimetres","🍎"),IMG("u03-wb-q11-apple")),
      pic(choice("w-straw","The height of a strawberry is about:",["25 centimetres","5 centimetres","1 metre","15 centimetres"],"5 centimetres","🍓"),IMG("u03-wb-q11-apple")),
      pic(choice("w-tree","The height of a tree is about:",["100 centimetres","30 centimetres","5 metres"],"5 metres","🌳"),IMG("u03-wb-q11-tree"))
    ],"Use metres for a wall and centimetres for a book. Shaded: 0 to 7 = 7 cm · striped: 2 to 8 = 6 cm · spotty: 1 to 8 = 7 cm. An apple is about 10 cm high, a strawberry about 5 cm and a tree about 5 metres."),
    math("Unit 3 · Practice","Source: Learner's Book pages 58–59 and Workbook page 62 · new question types. Each box is 1 centimetre.",[
      tap("ruler7","Make a bar 7 centimetres long. Start at 0 and tap 7 boxes.",7,{cols:15,cells:15,color:"orange"}),
      tap("ruler12","Make a bar 12 centimetres long, like bar a.",12,{cols:15,cells:15,color:"red"}),
      vis(fill("rope2","The rope is 24 metres long: each counter is 1 metre. 14 metres is cut off. How many metres are left?","10"),V.counters([["yellow",10],["yellow",10],["yellow",4]],10)),
      vis(choice("ladder","Which two ladders make exactly 14 metres?",["8 metres and 6 metres","11 metres and 6 metres","8 metres and 11 metres"],"8 metres and 6 metres"),V.table(["Ladder","A","B","C","D","E"],[["metres","8","11","20","6","14"]])),
      vis(choice("shortest","Which length is the shortest?",["30 cm","39 cm","50 cm","70 cm"],"30 cm"),V.row(T(["30 cm","70 cm","50 cm","39 cm"])))
    ],"7 boxes = 7 cm · 12 boxes = 12 cm (3 to 15). 24 − 14 = 10 metres. 8 + 6 = 14 metres. 30 cm is the shortest.")
  ];
  U3.push(
    nwCard("Key words","Learner's Book Unit 3 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-cm","___: a unit for measuring length.",["centimetre","centimeter","centimetres","centimeters"],"📏"),
      word("nw-m","___: a metric unit, equal to 100 centimetres, for measuring length.",["metre","meter","metres","meters"],"📏"),
      word("nw-ruler","___: an object used to draw straight lines and measure distances.",["ruler"],"📏"),
      word("nw-width","___: the distance across something or along its shortest side.",["width"],"↔️"),
      word("nw-height","___: the distance from the top to the bottom of something.",["height"],"⬆️"),
      word("nw-length","___: the measurement or distance of something from one end to the other or along its longest side.",["length"],"↔️"),
      word("nw-dist","___: the length of space between two points.",["distance"],"📍"),
      word("nw-over","___: almost but over.",["just over"],"➕")
    ],"centimetre · metre · ruler · width · height · length · distance · just over."),
    nwCard("Numbers and sentences","Learner's Book pages 54–59. Type the numbers and sentences.",[
      nfill("nw-100","A metre is made of 100 centimetres. Write 100 in words.",["one hundred","a hundred","hundred"],"💯"),
      nfill("nw-24","This rope is 24 metres long. Write 24 in words.",["twenty-four","twenty four"],"🪢"),
      nfill("nw-14","14 metres of rope is cut off. Write 14 in words.",["fourteen"],"✂️"),
      order("nw-ord",["longer","A","is","metre","than","a","centimetre"],["A metre is longer than a centimetre"]),
      pic(sentence("nw-sent","How long is bar b? Write a sentence.","Bar b is 8 centimetres long.",["8"],"✍️"),IMG("u03-lb-q5b"))
    ],"one hundred · twenty-four · fourteen. Learner's Book page 54: A metre is longer than a centimetre. Bar b is 8 centimetres long.")
  );
  U3.push(...cpUnit({text:"Learner's Book pages 57–59 · Look at the picture. Copy the word, then listen and write it again.",fields:[
      copy("cv-ruler","ruler",IMG("u03-lb-q5a")),again("cv-ruler2","ruler"),
      copy("cv-height","height",IMG("u03-lb-cp-height")),again("cv-height2","height"),
      copy("cv-metres","metres",IMG("u03-lb-q3-ladders"),["metres","meters"]),again("cv-metres2","metres",["metres","meters"])]},
    [listen("cl-cm","centimetre",["centimetre","centimeter","centimetres","centimeters"]),listen("cl-24","twenty-four",["twenty-four","twenty four","24"])],
    match("cm-bars","Learner's Book page 59 · How long is each coloured bar? Match.",[{img:IMG("u03-lb-q5a")},{img:IMG("u03-lb-q5b")},{img:IMG("u03-lb-q5c")},{img:IMG("u03-lb-q5d")}],
      ["6 centimetres","12 centimetres","3 centimetres","8 centimetres"],["12 centimetres","8 centimetres","3 centimetres","6 centimetres"]),
    "Learner's Book page 54. Tap a word in the Word Bank to fill the next blank.",["shorter","centimetres","width","height"],[
      gap("cg-short","Centimetres are best for ___ lengths and metres for longer ones.","shorter"),
      gap("cg-cm","A metre is made of 100 ___.","centimetres"),
      gap("cg-width","Measuring the shortest side gives us the ___ of the object.","width")],
    ["ruler · height · metres.","centimetre · twenty-four (24).","a: 3 to 15 = 12 cm · b: 0 to 8 = 8 cm · c: 8 to 11 = 3 cm · d: 9 to 15 = 6 cm.","Centimetres are best for shorter lengths. A metre is made of 100 centimetres. The shortest side gives the width."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u3",title:"Unit 3 · Measures",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 3 · Learner's Book pp. 52–67 · Workbook pp. 53–71",
      groups:groupsOf([["3.1 Length","Centimetres and metres · rulers · difference",5],["3.2 Drawing and measuring lines","Longer and shorter · make a ruler",1],["Workbook","Exercises 3.1–3.2",3],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U3,
      readings:[
        remember(3,"Unit 3 · Measures","Unit 3",[
          "New words: centimetre · metre · ruler · width · height · length · distance · just over",
          "Length: centimetre · distance · estimate · height · length · metre · ruler · width",
          "Centimetres and metres: centimetres are best for shorter lengths and metres for longer ones.",
          "Metre: a metre is longer than a centimetre. A metre is made of 100 centimetres.",
          "Distance: the length of space between two points.",
          "Rulers: some rulers begin at the edge; on others the mark for 0 is not at the edge, so we measure from 0.",
          "Length: the distance from one end of an object to the other, along its longest side.",
          "Width: measuring the shortest side gives us the width of the object.",
          "Height: when we measure how tall or high something is, we are finding its height.",
          "Words: just over · just under",
          "Tip: when you measure length it is important to measure from the start of the measuring scale."
        ],[
          "Tip: use your ruler when you measure. Do not use your ruler when you estimate.",
          "Tip: remember to put 0 or the end of your ruler at the beginning of the line.",
          "Tip: the length of an object is usually longer than the width. Use a tape measure or put rulers end to end to measure longer objects.",
          "Tip: a ruler is about 30 centimetres long."
        ]),
        ref("u3-intro","Unit 3 · Measures","Learner's Book page 53",["u03-lb-intro"],"This unit will introduce you to units of measure. You will practise estimating and measuring the length of lines. You will draw lines using a ruler."),
        ref("u3-rulers","3.1 · Length","Learner's Book page 54",["u03-lb-rulers"],"In this section you will learn more about length using centimetres and metres. You will use a ruler and a metre ruler. Centimetres are best for shorter lengths and metres for longer ones.\nIt is important to remember how to use a ruler. Look at these two rulers. This ruler begins at the edge. We measure from the edge. The mark for 0 is not at the edge. We measure from 0.\nEach number on your ruler stands for a centimetre.\nA metre is longer than a centimetre. A metre is made of 100 centimetres.\nThe length of an object is the distance from one end of it to the other, along its longest side. Measuring the shortest side gives us the width of the object. When we measure how tall or high something is, we are finding its height."),
        ref("u3-we1","Worked example 1 · How wide is your table?","Learner's Book page 55",["u03-lb-we1"],"How wide is your table? Estimate first and then measure.\nI estimate that the table is 30 hand widths wide. I measured it and it is 26 hand widths wide.\nI think it will be about 20 hand widths wide. I measured the table width as about 18 of my hand widths.\nWho is right?\nWe both are. My hand is wider than your hand so I can cover the table using fewer hands."),
        ref("u3-ruler","Let's make a ruler!","Learner's Book page 63",["u03-lb-make-ruler"],"Make a rod of 15 or more centimetre cubes. Cut a strip of paper. Lay the cubes on top of your paper. Make sure you put the edge of a cube at the left edge of the paper.\nThis left edge will be 0. (There is no space to write 0 on your ruler.)\nWhere 2 cubes meet, draw a line on your paper. Keep on adding cubes. Keep on drawing lines until you reach the end of your paper.\nWrite numbers on your ruler. Write 'centimetres' on your ruler. Use your ruler to measure lots of different things at home and at school.")
      ]}
  });

  // ═════════ UNIT 4 · Statistics (LB pp. 68–78; WB pp. 72–77) ═════════
  // Số liệu đếm/tally đã đọc từ ảnh trang phóng to: xe LB 71 (8 car, 5 truck, 2 van, 4 bus, 3 bike); tally LB 72–74; WB 74–75.
  const SWIM=["Can swim and can ride a bike","Can swim and cannot ride a bike","Cannot swim and can ride a bike","Cannot swim and cannot ride a bike"];
  const FLY=["can fly and 2 or fewer legs","cannot fly and 2 or fewer legs","can fly and not 2 or fewer legs","cannot fly and not 2 or fewer legs"];
  const SPOT2D=["spots and 2D shape","spots and not a 2D shape","no spots and 2D shape","no spots and not a 2D shape"];
  const VEH=V.graph("Vehicles in the picture",[["Cars","emoji:🚗",8],["Trucks","emoji:🚚",5],["Vans","emoji:🚐",2],["Buses","emoji:🚌",4],["Bikes","emoji:🏍️",3]]);
  const SNACK=V.graph("Snack tally chart",[["fruit","emoji:🍎",14],["cake","emoji:🍰",6],["crisps","emoji:🥔",4],["chocolate","emoji:🍫",8]]);
  const U4=[
    math("Learner's Book · Getting started","Learner's Book pages 68–69 · Getting started.",[
      pic(multi("gs-spots","Draw lines to sort the animals into the Carroll diagram. Which animals go in 'Spots'? Choose 3.",["the dalmatian dog","the cow","the cheetah","the zebra","the tiger","the hippo"],["the dalmatian dog","the cow","the cheetah"],"🐆"),IMG("u04-lb-gs1-animals")),
      pic(multi("gs-wrong","2 animals are in the wrong place in the Carroll diagram (4 legs / Not 4 legs). Which 2? Choose 2.",["the ostrich","the hippo","the lion","the hen","the elephant"],["the ostrich","the hippo"],"⭕"),IMG("u04-lb-gs2-wrong"))
    ],"The dalmatian dog, the cow and the cheetah have spots. The ostrich has 2 legs, so it is not in the 4 legs box; the hippo has 4 legs, so it is not in the Not 4 legs box.",{readingId:"u4-carroll"}),
    math("Learner's Book 4.1 · Carroll diagrams and tally charts","Learner's Book pages 70–71 · Read about Carroll diagrams and tally charts.",[
      pic(choice("c-red","Look at the Triangles / Not triangles and Spotty / Not spotty Carroll diagram. Where is the red square?",["Not triangles and not spotty","Triangles and spotty","Not triangles and spotty"],"Not triangles and not spotty","📋"),IMG("u04-lb-carroll-intro")),
      choice("t-fifth","In a tally chart, when you get to five lines, the fifth line is ___.",["crossed through the first four","drawn next to the first four","left out"],"crossed through the first four","✏️"),
      fill("t-ten","Two groups of five tally marks show the number ___.","10","🔢"),
      choice("q-non","'How old am I?' has a single correct answer. It is a ___.",["non-statistical question","statistical question"],"non-statistical question","❓"),
      choice("q-stat","'How old are the learners in my school?' will have lots of different answers. It is a ___.",["statistical question","non-statistical question"],"statistical question","❓")
    ],"A Carroll diagram sorts objects by whether they have or have not a feature. Tally marks are grouped in fives: the fifth line is crossed through the first four, so you can count in fives. A non-statistical question has a single correct answer; a statistical question has lots of different answers, so you collect data.",{readingId:"u4-tally"}),
    math("Learner's Book 4.1 · Carroll diagrams and tally charts","Learner's Book page 71 · Exercise 4.1 question 1. Use tally marks to record how many vehicles there are in this picture.",[
      pic(fill("cars","How many cars?","8","🚗"),IMG("u04-lb-q1-vehicles")),
      pic(fill("trucks","How many trucks?","5","🚚"),IMG("u04-lb-q1-vehicles")),
      pic(fill("buses","How many buses?","4","🚌"),IMG("u04-lb-q1-vehicles")),
      pic(fill("allveh","How many vehicles are there altogether?","22","➕"),IMG("u04-lb-q1-vehicles"))
    ],"Cars 8 · trucks 5 · vans 2 · buses 4 · bikes 3. 8 + 5 + 2 + 4 + 3 = 22 vehicles."),
    math("Learner's Book 4.1 · Carroll diagrams and tally charts","Learner's Book page 72 · question 2. A class made a tally chart of the vehicles and people they saw passing the school in the morning.",[
      pic(fill("people","How many people passed the school?","16","🚶"),IMG("u04-lb-q2-tally")),
      pic(fill("cars2","How many cars passed the school?","34","🚗"),IMG("u04-lb-q2-tally")),
      pic(fill("vehicles","How many vehicles passed the school? (cars, buses, motorbikes and trucks)","50","🚌"),IMG("u04-lb-q2-tally"))
    ],"People: 3 groups of 5 and 1 = 16. Cars: 6 groups of 5 and 4 = 34. Buses 8, motorbikes 2, trucks 6. Vehicles: 34 + 8 + 2 + 6 = 50."),
    math("Learner's Book 4.1 · Carroll diagrams and tally charts","Learner's Book page 73 · question 3. The teacher made a tally chart of the snacks her learners brought to school.",[
      pic(fill("fruit","How many had fruit?","14","🍎"),IMG("u04-lb-q3-snacks")),
      pic(fill("choc","How many had chocolate?","8","🍫"),IMG("u04-lb-q3-snacks")),
      pic(choice("most","Which snack is most common?",["fruit","cake","crisps","chocolate"],"fruit","🏆"),IMG("u04-lb-q3-snacks")),
      pic(choice("least","Which snack is the least common?",["crisps","cake","fruit","chocolate"],"crisps","🔻"),IMG("u04-lb-q3-snacks")),
      pic(fill("fewer","How many fewer learners have crisps than fruit?","10","➖"),IMG("u04-lb-q3-snacks")),
      pic(fill("more","How many more learners have chocolate than cake?","2","➕"),IMG("u04-lb-q3-snacks"))
    ],"Fruit 14 · cake 6 · crisps 4 · chocolate 8. Fruit is most common, crisps least common. 14 − 4 = 10 fewer. 8 − 6 = 2 more."),
    math("Learner's Book 4.1 · Carroll diagrams and tally charts","Learner's Book pages 73–74 · questions 4 and 6.",[
      pic(multi("five","Write the numbers in their correct places on the Carroll diagram. Which numbers go in 'In the 5 times table'? Choose 4.",["19","35","5","16","30","14","45","97"],["35","5","30","45"],"5️⃣"),IMG("u04-lb-q4-numbers")),
      pic(fill("swim","Arun's survey: how many children can swim?","11","🏊"),IMG("u04-lb-q6-swim")),
      pic(fill("noride","How many children cannot ride a bike?","9","🚲"),IMG("u04-lb-q6-swim")),
      pic(fill("neither","How many children cannot swim and cannot ride a bike?","5","🙅"),IMG("u04-lb-q6-swim")),
      pic(fill("both","How many children can swim and can ride a bike?","7","🙋"),IMG("u04-lb-q6-swim"))
    ],"Numbers in the 5 times table end in 5 or 0: 5, 35, 30, 45 (also 10, 25, 60, 100). Can swim: 7 + 4 = 11. Cannot ride: 4 + 5 = 9. Neither: 5. Both: 7."),
    math("Learner's Book · Check your progress","Learner's Book pages 77–78 · Check your progress. Use the Carroll diagram to complete the tally chart about girls and boys that own or do not own a cat.",[
      pic(fill("cats","How many children have cats?","13","🐱"),IMG("u04-lb-cyp1")),
      pic(fill("nocats","How many children have no cats?","10","🚫"),IMG("u04-lb-cyp1")),
      pic(fill("allkids","How many children are there altogether?","23","👧"),IMG("u04-lb-cyp1")),
      pic(choice("labels","Write the labels for this Carroll diagram. What label goes above 1 3 5 7 9?",["odd numbers","even numbers","more than 10"],"odd numbers","🏷️"),IMG("u04-lb-cyp2"))
    ],"Own a cat: 8 girls + 5 boys = 13. No cat: 3 + 7 = 10. Altogether 13 + 10 = 23. 1, 3, 5, 7, 9 are odd numbers; 2, 4, 6, 8 are even. The rows are less than 10 and 10 or more."),
    math("Workbook 4.1 · Carroll diagrams and tally charts","Workbook pages 73–77 · Exercise 4.1.",[
      pic(fill("w-str","Draw the shapes to complete the Carroll diagram. How many shapes go in 'Striped' and 'Triangle'?","3","🔺"),IMG("u04-wb-q2-shapes")),
      pic(fill("w-sf2","Count the starfish. How many starfish are in the second group?","12","⭐"),IMG("u04-wb-q3-starfish")),
      pic(fill("w-sf7","How many starfish are in the last group?","17","⭐"),IMG("u04-wb-q3-starfish")),
      pic(fill("w-wk4","How many bikes were sold in the 4th week?","29","🚲"),IMG("u04-wb-q4-bikes")),
      pic(fill("w-wk1","How many bikes were sold in the 1st week?","16","🚲"),IMG("u04-wb-q4-bikes")),
      pic(fill("w-wk23","How many bikes were sold altogether in the 2nd and 3rd weeks?","42","🚲"),IMG("u04-wb-q4-bikes")),
      pic(select("w-cyl","Sort the shapes in the Carroll diagram. Where does the spotty cylinder go?",SPOT2D,"spots and not a 2D shape","➡️"),IMG("u04-wb-q5-carroll")),
      pic(select("w-pent","Where does the pentagon go?",SPOT2D,"no spots and 2D shape","➡️"),IMG("u04-wb-q5-carroll")),
      pic(select("w-eagle","Group the animals. Where does the eagle go?",FLY,"can fly and 2 or fewer legs","🦅"),IMG("u04-wb-q7-animals")),
      pic(select("w-bee","Where does the bee go?",FLY,"can fly and not 2 or fewer legs","🐝"),IMG("u04-wb-q7-animals")),
      pic(select("w-snake","Where does the snake go?",FLY,"cannot fly and 2 or fewer legs","🐍"),IMG("u04-wb-q7-animals"))
    ],"3 striped triangles. Starfish: 12 and 17. Bikes: week 1 = 16, week 2 = 20, week 3 = 22, week 4 = 29; 20 + 22 = 42. The cylinder has spots and is 3D. The pentagon is 2D with no spots. An eagle flies on 2 legs; a bee flies on 6 legs; a snake has no legs and cannot fly."),
    math("Unit 4 · Practice","Source: Learner's Book pages 71, 73 and 74 · new question types.",[
      vis(choice("p-most","The vehicles in the picture: which vehicle is there most of?",["Cars","Trucks","Buses","Bikes"],"Cars"),VEH),
      vis(choice("p-fewest","Which vehicle is there fewest of?",["Vans","Bikes","Buses","Trucks"],"Vans"),VEH),
      vis(fill("p-carbus","How many more cars than buses?","4"),VEH),
      vis(fill("p-cakecrisp","Snack tally chart: how many learners had cake or crisps altogether?","10"),SNACK),
      vis(fill("p-survey","Arun's survey: how many friends are in the survey altogether?","22"),V.table(["","Can ride a bike","Cannot ride a bike"],[["Can swim","7","4"],["Cannot swim","6","5"]])),
      tap("p-tally","Show the number on 2 ten frames: the tally ‘HHT |’ for trucks passing the school.",6,{cells:20,frames:2})
    ],"Cars 8 is the most, vans 2 the fewest; 8 − 4 = 4 more cars than buses. Cake 6 + crisps 4 = 10. 7 + 4 + 6 + 5 = 22 friends. 5 + 1 = 6 trucks.")
  ];
  U4.push(
    nwCard("Key words","Learner's Book Unit 4 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-tally","___: a record of amounts using straight lines instead of digits.",["tally"],"✏️"),
      word("nw-chart","___: a uniform way of showing data using tally marks in the form of a table.",["tally chart"],"📋"),
      word("nw-carroll","___: a sorting diagram using two categories.",["Carroll diagram"],"📋"),
      word("nw-most","___: liked or enjoyed by most people in a group.",["most popular"],"🏆"),
      word("nw-least","___: liked or enjoyed by the fewest people in a group.",["least popular"],"🔻"),
      pic(word("nw-car","What is it? Write the word.",["car"],"🚗"),IMG("u04-lb-nw-car")),
      pic(word("nw-truck","What is it? Write the word.",["truck","lorry"],"🚚"),IMG("u04-lb-nw-truck"))
    ],"tally · tally chart · Carroll diagram · most popular · least popular · car · truck."),
    nwCard("Numbers and sentences","Learner's Book pages 71–73. Type the numbers and sentences.",[
      nfill("nw-16","16 people passed the school. Write 16 in words.",["sixteen"],"🚶"),
      nfill("nw-34","34 cars passed the school. Write 34 in words.",["thirty-four","thirty four"],"🚗"),
      nfill("nw-22","There are 22 vehicles in the picture. Write 22 in words.",["twenty-two","twenty two"],"🚌"),
      nfill("nw-14","Write the number: fourteen (learners who had fruit)",["14"],"🍎"),
      order("nw-ord",["shows","One","object","mark","one"],["One mark shows one object"]),
      sentence("nw-sent","Snack tally chart: which snack is most common? Write a sentence.","Fruit is the most common snack.",["fruit"],"✍️")
    ],"sixteen · thirty-four · twenty-two · 14. Learner's Book page 71: One mark shows one object. Fruit is the most common snack.")
  );
  U4.push(...cpUnit({text:"Learner's Book pages 71–72 · Look at the picture. Copy the word, then listen and write it again.",fields:[
      copy("cv-car","car",IMG("u04-lb-nw-car")),again("cv-car2","car"),
      copy("cv-bike","bike",IMG("u04-lb-cp-bike")),again("cv-bike2","bike"),
      copy("cv-tally","tally",IMG("u04-lb-tally-intro")),again("cv-tally2","tally")]},
    [listen("cl-chart","tally chart",["tally chart"]),listen("cl-34","thirty-four",["thirty-four","thirty four","34"])],
    match("cm-things","Learner's Book page 72 · Things that pass the school. Match each picture to its word.",[{img:IMG("u04-lb-cp-person")},{img:IMG("u04-lb-nw-car")},{img:IMG("u04-lb-cp-bike")},{img:IMG("u04-lb-nw-truck")}],
      ["truck","people","bike","car"],["people","car","bike","truck"]),
    "Learner's Book pages 70–71. Tap a word in the Word Bank to fill the next blank.",["fives","object","sort","tally"],[
      gap("cg-fives","A tally chart uses marks known as a tally. The marks are grouped in ___.","fives"),
      gap("cg-obj","One mark shows one ___.","object"),
      gap("cg-sort","A Carroll diagram is used to ___ objects according to whether they have or have not a given feature.","sort")],
    ["car · bike · tally.","tally chart · thirty-four (34).","people · car · bike · truck.","The marks are grouped in fives. One mark shows one object. A Carroll diagram is used to sort objects."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u4",title:"Unit 4 · Statistics",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 4 · Learner's Book pp. 68–78 · Workbook pp. 72–77",
      groups:groupsOf([["Getting started","Carroll diagram of animals",1],["4.1 Carroll diagrams and tally charts","Tally charts · Carroll diagrams · questions",5],["Check your progress","Learner's Book pages 77–78",1],["Workbook","Exercise 4.1",1],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U4,
      readings:[
        remember(4,"Unit 4 · Statistics","Unit 4",[
          "New words: tally · tally chart · Carroll diagram · most popular · least popular · car · truck",
          "Key words: Carroll diagram · least popular · most popular · non-statistical question · statistical question · tally · tally chart",
          "Carroll diagram: used to sort objects according to whether they have or have not a given feature. You can sort for two different things at the same time.",
          "Tally chart: a tally chart uses marks known as a tally. The marks are grouped in fives.",
          "Tally: a record of amounts using straight lines instead of digits.",
          "Tip: one mark shows one object. When you get to five lines, the fifth line is crossed through the first four, so you can count in fives.",
          "Statistical question: a query that will have lots of different answers so collecting data is necessary for it to be answered. For example, how old are the learners in my school?",
          "Non-statistical question: has a single correct answer. For example, 'how old am I?'",
          "Most popular: liked or enjoyed by most people in a group.",
          "Least popular: liked or enjoyed by the fewest people in a group."
        ],[
          "Spinner: hold a paper clip at the centre of the spinner with a pencil, spin it and make a tally mark for where it lands.",
          "Tally: write the number next to the tally marks, for example ‘HHT |’ = 6.",
          "Carroll diagram: sort shapes or animals by two things, for example striped / not striped and triangle / not triangle."
        ]),
        ref("u4-carroll","4.1 · Carroll diagrams","Learner's Book page 70",["u04-lb-carroll-intro"],"A Carroll diagram is used to sort objects according to whether they have or have not a given feature, for example, if a set of animals have legs or not legs.\nYou can sort for two different things at the same time on this Carroll diagram."),
        ref("u4-tally","4.1 · Tally charts","Learner's Book page 71",["u04-lb-tally-intro"],"A tally chart uses marks known as a tally. The marks are grouped in fives.\nTally charts are used to collect data quickly. One mark shows one object. When you get to five lines, the fifth line is crossed through the first four. This makes counting at the end easier, as you can count in fives.")
      ]}
  });

  // ═════════ UNIT 5 · Working with numbers to 100 (LB pp. 79–101 + Project 3; WB pp. 78–108) ═════════
  const OP=["add","subtract"],MD=["multiply","divide"];
  const U5=[
    math("Learner's Book · Getting started","Learner's Book page 79 · Getting started.",[
      choice("bond10","Write all the number bonds for 10. Which one is a number bond for 10?",["3 + 7","4 + 5","6 + 3"],"3 + 7","🔟"),
      fill("gs87","Add 8 and 7. Write your number sentence: 8 + 7 = ___","15","➕"),
      fill("gs145","Subtract 5 from 14: 14 − 5 = ___","9","➖")
    ],"Number bonds for 10: 0 + 10, 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5. 8 + 7 = 15. 14 − 5 = 9.",{readingId:"u5-intro"}),
    math("Learner's Book 5.1 · Addition","Learner's Book pages 82–84 · Exercise 5.1 questions 2 to 8.",[
      fill("a41","41 + 6 = ___","47","➕"),
      fill("a57","57 + 10 = ___","67","➕"),
      fill("a48","48 + 20 = ___","68","➕"),
      fill("a26","26 + 30 = ___","56","➕"),
      choice("c100","6 + 4 = 10. Which number sentence shows a complement of 100 using tens numbers?",["60 + 40 = 100","16 + 4 = 20","6 + 14 = 20"],"60 + 40 = 100","💯"),
      fill("t961","Find the total: 9 + 6 + 1 = ___","16","➕"),
      fill("t575","Find the total: 5 + 7 + 5 = ___","17","➕")
    ],"Add the ones and the tens stay the same: 41 + 6 = 47. Add tens and the ones stay the same: 57 + 10 = 67, 48 + 20 = 68, 26 + 30 = 56. 6 + 4 = 10 → 16 + 4 = 20, 6 + 14 = 20, 60 + 40 = 100. Look for 10 first: 9 + 1 + 6 = 16; 5 + 5 + 7 = 17.",{readingId:"u5-we1"}),
    math("Learner's Book 5.1 · Addition","Learner's Book page 84 · Worked example 2 and Let's investigate. Keep adding three single-digit numbers in the same pattern: 1 + 2 + 3 = 6.",[
      fill("inv234","2 + 3 + 4 = ___","9","🔢"),
      fill("inv345","3 + 4 + 5 = ___","12","🔢"),
      choice("notice","What do you notice?",["Each total is 3 more than the one before.","Each total is 1 more than the one before.","The totals are all the same."],"Each total is 3 more than the one before.","💡")
    ],"6, 9, 12 … Each number in the sum is 1 more, so the total is 3 more each time.",{readingId:"u5-we2"}),
    math("Learner's Book 5.2 · Subtraction","Learner's Book pages 85–89 · Exercise 5.2.",[
      fill("s37","37 − 5 = ___","32","➖"),
      fill("s79","79 − 6 = ___","73","➖"),
      fill("s47","47 − 10 = ___","37","➖"),
      fill("s64","64 − 30 = ___","34","➖"),
      pic(multi("tick","Tick the correct calculations. Choose 2.",["83 − 30 = 53","58 − 5 = 8","34 + 20 = 14","42 + 7 = 49"],["83 − 30 = 53","42 + 7 = 49"],"✔️"),IMG("u05-lb-q6-mistakes")),
      choice("diff","Draw a ring around the calculation that does not have the same answer as the others.",["43 − 20","39 − 6","23 + 10","37 − 4"],"43 − 20","⭕")
    ],"Subtract ones: the tens stay the same (37 − 5 = 32, 79 − 6 = 73). Subtract tens: the ones stay the same (47 − 10 = 37, 64 − 30 = 34). 58 − 5 = 53 and 34 + 20 = 54 had mistakes. 39 − 6, 23 + 10 and 37 − 4 all equal 33; 43 − 20 = 23.",{readingId:"u5-we3"}),
    math("Learner's Book 5.2 · Subtraction","Learner's Book page 88 · question 5. Choose the correct operation (add or subtract) to solve each word problem.",[
      fill("apples","Dad bought a bag of 24 red apples and a bag of 10 green apples. How many apples did Dad buy?","34","🍎"),
      select("busop","There are 64 seats on the bus. 30 people get on. How many empty seats are there? Do you add or subtract?",OP,"subtract","🚌"),
      fill("bus","How many empty seats are there?","34","🚌"),
      fill("pages","There are 28 pages in Arun's book. He read 6 pages. How many pages does he have left to read?","22","📖"),
      fill("cookies","A baker made 32 chocolate cookies and 20 raspberry cookies. How many cookies did he make altogether?","52","🍪")
    ],"24 + 10 = 34 apples · 64 − 30 = 34 empty seats · 28 − 6 = 22 pages · 32 + 20 = 52 cookies."),
    math("Learner's Book 5.3 · Multiplication","Learner's Book pages 90–93 · Exercise 5.3.",[
      choice("rep","Which multiplication matches 5 + 5 + 5 + 5 + 5 = 25?",["5 × 5 = 25","2 × 5 = 10","10 × 5 = 50"],"5 × 5 = 25","✖️"),
      choice("rep2","Which repeated addition matches 2 × 4 = 8?",["2 + 2 + 2 + 2 = 8","4 + 4 = 8","2 + 4 = 6"],"2 + 2 + 2 + 2 = 8","➕"),
      pic(fill("beans","Write a multiplication sentence for the beans: 4 × 5 = ___","20","🫘"),IMG("u05-lb-q4-arrays")),
      pic(fill("chocbar","Write a multiplication sentence for the chocolate: 2 × 6 = ___","12","🍫"),IMG("u05-lb-q4-arrays")),
      pic(fill("stick5","Count in twos from zero. What is the 5th number you say?","10","📏"),IMG("u05-lb-q8-stick")),
      pic(fill("stick7","Count in fives from zero. What is the 7th number you say?","35","📏"),IMG("u05-lb-q8-stick")),
      multi("say20","Marcus likes to count in twos, fives and tens from zero. When he says '20', what could he be counting in? Choose 3.",["twos","fives","tens","threes"],["twos","fives","tens"],"🗣️")
    ],"5 × 5 = 25 · 2 × 4 = 8 is 2 + 2 + 2 + 2. 4 groups of 5 beans = 20. 2 × 6 = 12 squares. Twos: 2, 4, 6, 8, 10. Fives: 5, 10 … 35. 2 × 10 = 20, 5 × 4 = 20, 10 × 2 = 20."),
    math("Learner's Book 5.4 · Division","Learner's Book pages 94–98 · Exercise 5.4.",[
      choice("group","Put 6 buns into groups of 2: 6 ÷ 2 = 3. This is division as ___.",["grouping","sharing"],"grouping","🧁"),
      fill("d45","Use repeated subtraction: 45 ÷ 5 = ___","9","➗"),
      pic(fill("d35","Use the arrays: 35 ÷ 5 = ___","7","🍬"),IMG("u05-lb-q2-arrays")),
      fill("d20","Share the flowers between two vases: 20 ÷ 2 = ___","10","🌸"),
      fill("d30","Share the strawberries between 5 children: 30 ÷ 5 = ___","6","🍓"),
      pic(fill("frogs","Write a division number sentence for the frogs: 16 ÷ 2 = ___","8","🐸"),IMG("u05-lb-q5-arrays")),
      pic(fill("wheels","Write a division number sentence for the wheels: 40 ÷ 10 = ___","4","🛞"),IMG("u05-lb-q5-arrays")),
      fill("teams","30 children are playing some games. The first game needs teams of 2. How many teams play?","15","⚽"),
      select("bench","5 children can sit on a bench. How many benches are needed for 30 children? Do you multiply or divide?",MD,"divide","🪑")
    ],"Putting into groups is grouping; giving 1 to each until none are left is sharing. 45 ÷ 5 = 9 · 35 ÷ 5 = 7 · 20 ÷ 2 = 10 · 30 ÷ 5 = 6 · 16 frogs ÷ 2 = 8 · 40 wheels ÷ 10 = 4 · 30 ÷ 2 = 15 teams · 30 ÷ 5 = 6 benches.",{readingId:"u5-div"}),
    math("Learner's Book · Check your progress","Learner's Book page 100 · Check your progress.",[
      fill("cp1","42 + 5 = ___","47","➕"),
      fill("cp2","77 − 6 = ___","71","➖"),
      fill("cp3","3 × 5 = ___","15","✖️"),
      fill("cp4","40 ÷ 10 = ___","4","➗"),
      fill("cp5","There are 37 children in Class 2 when everyone is here, but 5 children are away. How many children are in Class 2 today?","32","🏫"),
      fill("cp6","5 horses share 20 carrots. How many carrots does each horse get?","4","🥕")
    ],"42 + 5 = 47 · 77 − 6 = 71 · 3 × 5 = 15 · 40 ÷ 10 = 4 · 37 − 5 = 32 · 20 ÷ 5 = 4."),
    math("Project 3 · Borrowing pencils","Learner's Book page 101 · Project 3. There is a tray of 68 colouring pencils. Zara takes 10, Arun takes 20, Sofia takes 7 and Marcus takes 10 pencils.",[
      fill("left","How many pencils are left in the tray?","21","✏️"),
      fill("back","At the end of the lesson, all of the children put back the pencils. How many pencils are in the tray now?","68","✏️"),
      fill("pens","On Tuesday there is a pot of 39 marker pens. When the four children go back to their tables, there are 10 pens left. How many pens did they take altogether?","29","🖊️")
    ],"10 + 20 + 7 + 10 = 47 pencils taken; 68 − 47 = 21 left. When they put them back there are 68 again. 39 − 10 = 29 pens were taken; there is more than one way to share 29 between 4 children.",{readingId:"u5-project"}),
    math("Workbook 5.1 · Addition","Workbook pages 78–84 · Exercise 5.1.",[
      pic(fill("w-c1","How many counters are there in the first ten frame?","7","🔵"),IMG("u05-wb-q1-counters")),
      pic(fill("w-c2","How many counters are there in the second ten frame?","6","🔵"),IMG("u05-wb-q1-counters")),
      pic(fill("w-pv","Complete the calculation: 35 + 20 = ___","55","🧮"),IMG("u05-wb-q5-pv")),
      choice("w-sofia","Sofia writes 4 + 6 = 10 and 40 + 60 = 100. Which number sentence showing complements of 20 does she use to help her?",["14 + 6 = 20","4 + 5 = 9","10 + 10 = 20"],"14 + 6 = 20","🤔"),
      fill("w-15","Find the total. Look for complements of 10: 1 + 4 + 5 + 8 + 9 = ___","27","🔟")
    ],"7 and 6 counters. 3 tens and 5 ones + 2 tens = 55. 4 + 6 = 10 → 14 + 6 = 20 (or 4 + 16 = 20) → 40 + 60 = 100. For 1 + 4 + 5 + 8 + 9: 1 + 9 = 10, 4 + 5 = 9, then 10 + 9 + 8 = 27.",{readingId:"u5-wbwe2"}),
    math("Workbook 5.2 · Subtraction","Workbook pages 87–93 · Exercise 5.2.",[
      fill("w-ducks","A farmer has 6 ducks and 22 ducklings. How many ducks and ducklings does she have altogether?","28","🦆"),
      fill("w-eleph","There are 37 elephants in a herd. 5 of them are calves. How many adult elephants are there?","32","🐘"),
      choice("w-odd","Which calculation does not have the same answer as the others?",["29 − 4","27 − 3","14 + 10","34 − 10"],"29 − 4","⭕"),
      pic(choice("w-right","Tick any correct calculations. Which calculation is worked out correctly?",["32 + 5","45 − 20","52 + 40","99 − 8"],"32 + 5","✔️"),IMG("u05-wb-q8-mistakes")),
      fill("w-sofnum","Sofia is thinking of a number. When she adds 7 to her number, she gets 59. What is Sofia's number?","52","🤔"),
      fill("w-think","I am thinking of a number. When I add 6 and subtract 30, I get 17. What is my number?","41","🤔")
    ],"6 + 22 = 28 · 37 − 5 = 32 · 27 − 3, 14 + 10 and 34 − 10 all make 24; 29 − 4 = 25. Only 32 + 5 = 37 is correct (45 − 20 = 25, 52 + 40 = 92, 99 − 8 = 91). 59 − 7 = 52. Work backwards: 17 + 30 = 47, 47 − 6 = 41."),
    math("Workbook 5.3 · Multiplication","Workbook pages 94–101 · Exercise 5.3.",[
      fill("w-toes","How many toes on 4 feet? 5 + 5 + 5 + 5 = ___","20","🦶"),
      pic(fill("w-stars","Write a multiplication sentence for the stars: 3 × 10 = ___","30","⭐"),IMG("u05-wb-q4-arrays")),
      fill("w-9th","Use the counting stick. What is the 9th number you say when counting in fives from 0?","45","📏"),
      pic(fill("w-pyr","Multiply numbers next to each other to find the number above. What is at the top of the pyramid 5, 1, 2?","10","🔺"),IMG("u05-wb-q14-pyramids"))
    ],"4 feet × 5 toes = 20. 3 columns of 10 stars = 30. Fives: 5, 10, 15 … 45 is the 9th. 5 × 1 = 5, 1 × 2 = 2, 5 × 2 = 10.",{readingId:"u5-wbwe4"}),
    math("Workbook 5.4 · Division","Workbook pages 102–108 · Exercise 5.4.",[
      pic(fill("w-sp","Use the array to help you solve: 20 ÷ 2 = ___","10","🕷️"),IMG("u05-wb-q2-spiders")),
      pic(fill("w-cook","Write a division number sentence for the cookies: 15 ÷ 5 = ___","3","🍪"),IMG("u05-wb-q3-cookies")),
      pic(choice("w-cars","Draw a ring around the correct number sentence for this array.",["45 ÷ 5 = 9","45 ÷ 9 = 9","45 ÷ 5 = 5"],"45 ÷ 5 = 9","🚗"),IMG("u05-wb-q6-cars")),
      pic(multi("w-apples","Draw a ring around the two correct number sentences for this array. Choose 2.",["30 ÷ 6 = 6","30 ÷ 5 = 6","30 ÷ 5 = 5","30 ÷ 6 = 5"],["30 ÷ 5 = 6","30 ÷ 6 = 5"],"🍎"),IMG("u05-wb-q9-apples")),
      fill("w-eggs","Egg cartons hold 10 eggs. There are 100 eggs in a basket. How many cartons do I need?","10","🥚"),
      fill("w-bikes","How many wheels on 9 bicycles?","18","🚲")
    ],"20 spiders in 2 rows of 10: 20 ÷ 2 = 10. 15 cookies in rows of 5: 15 ÷ 5 = 3. 45 cars in groups of 5 make 9 groups. 30 apples: 6 columns of 5 and 5 rows of 6. 100 ÷ 10 = 10 cartons. 9 × 2 = 18 wheels.",{readingId:"u5-wbwe5"}),
    math("Unit 5 · Practice","Source: Learner's Book pages 81, 91 and 96 and Workbook page 97 · new question types.",[
      tap("t7","Draw an arrangement for 7 on the ten frame. Tap 7 boxes.",7),
      vis(fill("arr","Each row has 5 counters. Write a multiplication sentence: 4 × 5 = ___","20"),V.counters([["red",5],["red",5],["red",5],["red",5]],5)),
      vis(fill("share","Share 10 biscuits between 2 plates. How many on each plate?","5"),V.counters([["orange",5],["blue",5]],5)),
      vis(fill("jump5","Count on in fives. Write the missing number: 5 + 5 + 5 + 5 + 5 = ___","25"),V.row(T(["0","5","10","15","20","?"]))),
      vis(fill("tbl","Complete the table: double 5 is 10, 5 + 5 = 10, 2 × 5 = ___","10"),V.table(["Double","Addition","Multiplication"],[["double 5 is 10","5 + 5 = 10","2 × 5 = ?"]]))
    ],"7 = 5 and 2 more. 4 rows of 5 = 20. 10 ÷ 2 = 5 on each plate. 0, 5, 10, 15, 20, 25: 5 × 5 = 25. Double 5 = 5 + 5 = 2 × 5 = 10.")
  ];
  U5.push(
    nwCard("Key words","Learner's Book Unit 5 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-total","___: how many altogether; the answer after addition.",["total"],"➕"),
      word("nw-eq","___: groups of objects or numbers that are all the same size.",["equal groups"],"🟰"),
      word("nw-mult","___: the mathematical operation shown using ×.",["multiply","multiplication","times"],"✖️"),
      word("nw-div","___: the mathematical operation shown using ÷.",["divide","division"],"➗"),
      word("nw-comp","___: pairs of numbers which add to the given value. One number in the pair is the … of the other.",["complement","complements"],"🔟"),
      word("nw-op","___: when we do something to a number. The four … are addition, subtraction, multiplication and division.",["operation","operations"],"⚙️"),
      vis(word("nw-array","Equal groups in rows and columns, like on a muffin tray. What is it called?",["array"]),V.counters([["red",5],["red",5],["red",5],["red",5]],5))
    ],"total · equal groups · multiply · divide · complement · operation · array."),
    nwCard("Words and sentences","Learner's Book pages 79–101. Type the words and sentences.",[
      word("nw-add","Getting started: '___ 8 and 7.' Which word goes with the sign + ?",["add","plus"],"➕"),
      word("nw-sub","'___ 5 from 14.' Which word goes with the sign − ?",["subtract","minus","take away"],"➖"),
      nfill("nw-68","There is a tray of 68 colouring pencils. Write 68 in words.",["sixty-eight","sixty eight"],"✏️"),
      order("nw-ord",["have","The","changed","not","ones"],["The ones have not changed"]),
      sentence("nw-sent","Share 6 buns equally between 2 plates. How many buns are on each plate? Write a sentence.","There are 3 buns on each plate.",["3"],"✍️")
    ],"add (+) · subtract (−) · sixty-eight. Worked example 1: The ones have not changed. 6 ÷ 2 = 3 buns on each plate.")
  );
  U5.push(...cpUnit({text:"Learner's Book pages 89–94 · Look at the picture. Copy the words, then listen and write them again.",fields:[
      copy("cv-array","array",IMG("u05-lb-cp-chocolate")),again("cv-array2","array"),
      copy("cv-eq","equal groups",IMG("u05-lb-cp-beans")),again("cv-eq2","equal groups"),
      copy("cv-share","sharing",IMG("u05-lb-division-intro")),again("cv-share2","sharing")]},
    [listen("cl-mult","multiply",["multiply"]),listen("cl-68","sixty-eight",["sixty-eight","sixty eight","68"])],
    match("cm-arrays","Learner's Book pages 91 and 97 · Match each array to its number sentence.",[{img:IMG("u05-lb-cp-beans")},{img:IMG("u05-lb-cp-chocolate")},{img:IMG("u05-lb-cp-frogs")},{img:IMG("u05-lb-cp-wheels")}],
      ["16 ÷ 2 = 8","40 ÷ 10 = 4","4 × 5 = 20","2 × 6 = 12"],["4 × 5 = 20","2 × 6 = 12","16 ÷ 2 = 8","40 ÷ 10 = 4"]),
    "Learner's Book page 80. Tap a word in the Word Bank to fill the next blank.",["add","subtract","divide","multiply"],[
      gap("cg-add","We calculate every day. We might ___ to find out how many of something …","add"),
      gap("cg-sub","… and ___ to find out how many are left.","subtract"),
      gap("cg-div","We can ___ to find how many groups we can make.","divide")],
    ["array · equal groups · sharing.","multiply · sixty-eight (68).","4 groups of 5 beans = 20 · 2 × 6 = 12 squares · 16 frogs ÷ 2 = 8 · 40 wheels ÷ 10 = 4.","We might add to find how many and subtract to find how many are left. We can divide to find how many groups we can make."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u5",title:"Unit 5 · Working with numbers to 100",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 5 · Learner's Book pp. 79–101 · Workbook pp. 78–108",
      groups:groupsOf([["Getting started","Number bonds for 10",1],["5.1 Addition","Add ones and tens · complements · 3 numbers",2],["5.2 Subtraction","Subtract ones and tens · word problems",2],
        ["5.3 Multiplication","Repeated addition · arrays · counting stick",1],["5.4 Division","Grouping · sharing · repeated subtraction",1],["Check your progress","Learner's Book page 100",1],["Project 3","Borrowing pencils",1],["Workbook","Exercises 5.1–5.4",4],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U5,
      readings:[
        remember(5,"Unit 5 · Working with numbers to 100","Unit 5",[
          "New words: total · equal groups · multiply · divide · complement · operation · array · add · subtract",
          "Addition: column addition · complement (of 10, 20 and tens numbers to 100) · digit · place holder · place value grid",
          "Add tens: 42 + 10 → 4 tens + 1 ten is 5 tens. The ones have not changed. 42 + 10 = 52.",
          "Three numbers: 4 + 5 + 6 → 4 and 6 equal 10. And 5 more is 15.",
          "Complement: pairs of numbers which add to the given value. One number in the pair is the complement of the other.",
          "Subtraction: column subtraction · operation",
          "Subtract tens: 53 − 10 → 5 tens − 1 ten is 4 tens. The ones have not changed. 53 − 10 = 43.",
          "Multiplication: array · equal groups · multiply, times · multiplication table, times table · repeated addition",
          "Array: a regular arrangement of equal groups in an evenly spaced grid.",
          "Division: division, divide · division as grouping · division as sharing · repeated subtraction",
          "Division as grouping: splitting the whole into equal groups. 10 ÷ 2 = 5",
          "Division as sharing: splitting the whole by giving 1 to each person or object repeatedly until all objects or numbers are allocated. 10 ÷ 2 = 5"
        ],[
          "Complements of 20: 3 + 7 = 10 → 13 + 7 = 20 and 3 + 17 = 20. As 20 is 10 more than 10, we can just add 10 to one of the numbers and the total.",
          "Complements of 100: 30 + 70 = 100. Change the ones to tens to make complements of 100.",
          "Repeated addition: 5 pairs of shoes → 2 + 2 + 2 + 2 + 2 = 10, 2 × 5 = 10.",
          "Repeated subtraction: start at 30 and keep taking away groups of 5 until you reach 0. There are 6 groups of 5. 30 ÷ 5 = 6."
        ]),
        ref("u5-intro","Unit 5 · Working with numbers to 100","Learner's Book page 80",["u05-lb-intro"],"We calculate every day. We might add to find out how many of something and subtract to find out how many are left.\nWe can multiply to find out how many there are when we have more than one group the same size.\nWe can divide to find how many groups we can make."),
        ref("u5-we1","Worked example 1 · 42 + 10","Learner's Book page 82",["u05-lb-we1"],"42 + 10 =\n4 tens + 1 ten is 5 tens. The ones have not changed. 42 + 10 = 52.\nJump on 10 on the number line. 42 + 10 = 52.\nAnswer: 42 + 10 = 52"),
        ref("u5-we2","Worked example 2 · Three numbers","Learner's Book page 84",["u05-lb-we2"],"Find the total of these three numbers. 4 + 5 + 6\n4 + 6 = 10, 10 + 5 = 15. 4 and 6 equal 10. And 5 more is 15.\nAnswer: 4 + 5 + 6 = 15"),
        ref("u5-we3","Worked example 3 · 53 − 10","Learner's Book page 86",["u05-lb-we3"],"53 − 10 =\n5 tens − 1 ten is 4 tens. The ones have not changed. 53 − 10 = 43.\nJump back 10 on the number line. 53 − 10 = 43.\nAnswer: 53 − 10 = 43"),
        ref("u5-div","5.4 · Division and Worked example 4","Learner's Book pages 94 and 96",["u05-lb-division-intro","u05-lb-we4"],"When we know the whole, we use division to find out how many equal groups we can make or how to share equally.\nPut 6 buns into groups of 2: 6 ÷ 2 = 3, grouping. Share 6 buns equally between 2 plates: 6 ÷ 2 = 3, sharing.\nWorked example 4: 10 ÷ 2. There are 2 plates. Keep putting 1 on each plate until there are none left. 5 on each plate, 10 ÷ 2 = 5."),
        ref("u5-project","Project 3 · Borrowing pencils","Learner's Book page 101",["u05-lb-project3"],"On Monday, a class of children are drawing some pictures. There is a tray of 68 colouring pencils at the front of the classroom. One child from each table goes up to the tray to borrow some pencils.\nZara takes 10 pencils for her table. Arun takes 20 pencils for his table. Sofia takes 7 pencils for her table. Marcus takes 10 pencils for his table.\nHow many pencils are left in the tray? How do you know?\nAt the end of the lesson, all of the children put back the pencils that they had borrowed. How many pencils are in the tray now?\nOn Tuesday, the class are making some posters. There is a pot of 39 marker pens at the front of the classroom. Zara, Arun, Sofia and Marcus all go up to the pot to borrow some pens. When they go back to their tables, there are 10 pens left in the pot.\nHow many pens could each person have taken? Is there more than one answer?"),
        ref("u5-wbwe2","Workbook · Worked example 2","Workbook page 82",["u05-wb-we2"],"3 + 7 = 10. Use this number sentence to help you write two number sentences to show complements of 20 and one number sentence to show complements of 100 using tens numbers.\n13 + 7 = 20, 3 + 17 = 20. As 20 is 10 more than 10, we can just add 10 to one of the numbers and the total.\n30 + 70 = 100. Change the ones to tens to make complements of 100."),
        ref("u5-wbwe4","Workbook · Worked example 4","Workbook page 94",["u05-wb-we4"],"How many shoes? 2 + 2 + 2 + 2 + 2 = 10. 2 × 5 = 10.\nAnswer: 10 shoes."),
        ref("u5-wbwe5","Workbook · Worked example 5","Workbook page 102",["u05-wb-we5"],"30 ÷ 5 =\nStart at 30 and keep taking away groups of 5 until you reach 0. There are 6 groups of 5. 30 ÷ 5 = 6.\nAnswer: 30 ÷ 5 = 6.")
      ]}
  });

  // ═════════ UNIT 6 · Money (LB pp. 102–108; WB pp. 109–115) ═════════
  // LB 105 Q2 (Carroll "Odd value / Not odd value" của Erin): bản mẫu đặt đồng dime (10c) vào cột Odd value → sách lỗi, KHÔNG ra câu này.
  // Bảng tiền LB 107 Q6 và CYP 108 Q3: đã phóng to để nhận ra từng đồng xu (quarter, dime, nickel, half dollar, penny).
  const U6=[
    math("Learner's Book · Getting started","Learner's Book pages 102–103 · Getting started.",[
      pic(choice("gs-next","Here is the pattern Zara made with some coins: Five, Ten, Five, Ten … Which coin comes next?",["Five","Ten","Two"],"Five","🔁"),IMG("u06-lb-gs-pattern")),
      pic(choice("gs-two","Which single coin has the same value as these five Two coins?",["Ten","Five","Twenty"],"Ten","🪙"),IMG("u06-lb-gs3"))
    ],"Five, Ten repeats, so Five comes next. 2 + 2 + 2 + 2 + 2 = 10, so one Ten coin has the same value.",{readingId:"u6-intro"}),
    math("Learner's Book 6.1 · Money","Learner's Book page 104 · Exercise 6.1 question 1. How many cents is each of these coins worth?",[
      pic(fill("nickel","Nickel: ___ cents","5","🪙"),IMG("u06-lb-q1-table")),
      pic(fill("dime","Dime: ___ cents","10","🪙"),IMG("u06-lb-q1-table")),
      pic(fill("quarter","Quarter dollar: ___ cents","25","🪙"),IMG("u06-lb-q1-table")),
      pic(fill("half","Half dollar: ___ cents","50","🪙"),IMG("u06-lb-q1-table"))
    ],"Penny 1c · nickel 5c · dime 10c · quarter dollar 25c · half dollar 50c."),
    math("Learner's Book 6.1 · Money","Learner's Book pages 105–106 · questions 3 to 5 and Let's investigate.",[
      choice("m50","Marcus spent 50c on some candy. He did not have a half dollar coin. Which other coins could he pay with?",["2 quarter dollars","2 dimes","5 nickels"],"2 quarter dollars","🍬"),
      choice("z25","Zara spent US$25 on a T-shirt. Which banknotes could she pay with?",["a US$20 and a US$5 banknote","a US$20 and a US$2 banknote","two US$10 banknotes"],"a US$20 and a US$5 banknote","👕"),
      choice("a860","Arun spent US$8 and 60c in the supermarket. Which banknotes and coins could he pay with?",["US$5, US$2, US$1, a half dollar and a dime","US$5, US$2, a half dollar and a dime","US$5, US$2, US$1 and a half dollar"],"US$5, US$2, US$1, a half dollar and a dime","🛒"),
      multi("c20","Zara says there must be at least 10 different ways to make 20c. Which of these make 20c? Choose 2.",["2 dimes","4 nickels","a quarter dollar","2 nickels"],["2 dimes","4 nickels"],"🪙")
    ],"2 × 25c = 50c. US$20 + US$5 = US$25. US$5 + US$2 + US$1 = US$8 and 50c + 10c = 60c. 10c + 10c = 20c; 5c + 5c + 5c + 5c = 20c."),
    math("Learner's Book 6.1 · Money","Learner's Book page 107 · question 6. Find the total amount of money in each row and each column. Two answers have been done for you.",[
      pic(choice("r2","Row 2: a quarter dollar, a US$5 banknote and a dime. What is the total?",["US$5 and 35c","US$5 and 25c","US$15 and 35c"],"US$5 and 35c","➡️"),IMG("u06-lb-q6-grid")),
      pic(choice("r3","Row 3: a US$20 banknote, a nickel and a US$50 banknote.",["US$70 and 5c","US$70 and 50c","US$25 and 50c"],"US$70 and 5c","➡️"),IMG("u06-lb-q6-grid")),
      pic(choice("c1","Column 1: a US$2 banknote, a quarter dollar and a US$20 banknote.",["US$22 and 25c","US$22 and 50c","US$47"],"US$22 and 25c","⬇️"),IMG("u06-lb-q6-grid")),
      pic(choice("c3","Column 3: a US$10 banknote, a dime and a US$50 banknote.",["US$60 and 10c","US$60 and 1c","US$70"],"US$60 and 10c","⬇️"),IMG("u06-lb-q6-grid"))
    ],"Add the dollars and add the cents: US$5 + 25c + 10c = US$5 and 35c · US$20 + US$50 + 5c = US$70 and 5c · US$2 + US$20 + 25c = US$22 and 25c · US$10 + US$50 + 10c = US$60 and 10c."),
    math("Learner's Book · Check your progress","Learner's Book page 108 · Check your progress.",[
      choice("cp2445","I spent US$24 and 45c in the supermarket. Which banknotes and coins could I pay with?",["US$20, US$2, US$2, a quarter dollar and 2 dimes","US$20, US$2, a quarter dollar and 2 dimes","US$20, US$5 and 4 dimes"],"US$20, US$2, US$2, a quarter dollar and 2 dimes","🛒"),
      pic(choice("cpr2","Row 2: a nickel, a US$50 banknote and a half dollar. What is the total?",["US$50 and 55c","US$55 and 50c","US$50 and 5c"],"US$50 and 55c","➡️"),IMG("u06-lb-cyp3")),
      pic(choice("cpr3","Row 3: a half dollar, a US$5 banknote and a dime.",["US$5 and 60c","US$5 and 51c","US$15 and 50c"],"US$5 and 60c","➡️"),IMG("u06-lb-cyp3")),
      pic(choice("cpc3","Column 3: a US$1 banknote, a half dollar and a dime.",["US$1 and 60c","US$1 and 51c","US$11 and 50c"],"US$1 and 60c","⬇️"),IMG("u06-lb-cyp3"))
    ],"US$20 + US$2 + US$2 = US$24 and 25c + 10c + 10c = 45c. 5c + 50c = 55c → US$50 and 55c. 50c + 10c = 60c → US$5 and 60c; US$1 and 60c."),
    math("Workbook 6.1 · Money","Workbook pages 109–115 · Exercise 6.1.",[
      pic(fill("w-tens","Count in tens. What is the total value of these Ten coins? (cents)","100","🪙"),IMG("u06-wb-q1-tens")),
      multi("w-25","Sofia spends 25c on some candy. Which ways could she pay using coins? Choose 2.",["a quarter dollar","2 dimes and a nickel","2 dimes","a half dollar"],["a quarter dollar","2 dimes and a nickel"],"🍬"),
      multi("w-30","Zara spends US$30 on some books. Which ways could she pay using banknotes? Choose 2.",["a US$20 and a US$10 banknote","3 US$10 banknotes","a US$20 and a US$5 banknote"],["a US$20 and a US$10 banknote","3 US$10 banknotes"],"📚"),
      pic(fill("w-nick","Count in fives. What is the total value of these nickels? (cents)","35","🪙"),IMG("u06-wb-q6-nickels")),
      pic(choice("w-label","Sofia sorts US currency. How should she label her circle?",["Has 'one' on it","Coins","Worth more than US$1"],"Has 'one' on it","🏷️"),IMG("u06-wb-q7-circle")),
      pic(select("w-usa","Complete the table of currency symbols. USA: lower value unit c and higher value unit ___",["$","£","€","¥"],"$","💵"),IMG("u06-wb-q11-table")),
      pic(select("w-jp","Japan: lower value unit none and higher value unit ___",["¥","$","£","€"],"¥","💴"),IMG("u06-wb-q11-table")),
      pic(select("w-uk","Lower value unit p and higher value unit £. Which country?",["UK","USA","Japan"],"UK","💷"),IMG("u06-wb-q11-table"))
    ],"10 Ten coins = 100c. 25c = a quarter dollar or 10c + 10c + 5c. US$30 = US$20 + US$10 or 3 × US$10. 7 nickels: 5, 10 … 35c. The circle has a penny, a US$1 banknote, a dime (one dime) and a US$1 coin: they all have 'one' on them. USA: c and $ · Japan: ¥ · UK: p and £ · euro: c and €.",{readingId:"u6-wbwe"}),
    math("Unit 6 · Practice","Source: Learner's Book pages 102 and 104 and Workbook page 112 · new question types.",[
      pickUnit("pat","Zara's coin pattern: tap the coins of ONE pattern unit.",rep(["text:Five","text:Ten"],4),2),
      vis(fill("qd","Complete the table: a quarter dollar is worth ___ cents.","25"),V.table(["Coin","Value in cents"],[["penny","1"],["nickel","5"],["dime","10"],["quarter dollar","?"],["half dollar","50"]])),
      vis(fill("fives","Count in fives. What is the total value of these nickels? (cents)","35"),V.row(T(["5c","5c","5c","5c","5c","5c","5c"]))),
      vis(fill("twos","How many cents are these five Two coins worth?","10"),V.row(T(["2c","2c","2c","2c","2c"])))
    ],"Five, Ten is the pattern unit. A quarter dollar is 25c. 5, 10, 15, 20, 25, 30, 35c. 2 + 2 + 2 + 2 + 2 = 10.")
  ];
  U6.push(
    nwCard("Coins","Learner's Book page 104 · US coins. Type the name of the coin.",[
      word("nw-penny","The coin worth 1 cent is a ___.",["penny"],"🪙"),
      word("nw-nickel","The coin worth 5 cents is a ___.",["nickel"],"🪙"),
      word("nw-dime","The coin worth 10 cents is a ___.",["dime"],"🪙"),
      word("nw-quarter","The coin worth 25 cents is a ___ dollar.",["quarter"],"🪙"),
      word("nw-half","The coin worth 50 cents is a ___ dollar.",["half"],"🪙"),
      nfill("nw-25","Zara spent US$25 on a T-shirt. Write 25 in words.",["twenty-five","twenty five"],"👕")
    ],"penny 1c · nickel 5c · dime 10c · quarter dollar 25c · half dollar 50c · twenty-five."),
    nwCard("Key words","Learner's Book Unit 6 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-curr","___: the units of money used in a country or region.",["currency"],"💱"),
      word("nw-value","___: the amount marked on a coin or banknote is its …",["value"],"🏷️"),
      word("nw-worth","___: another word for value or price.",["worth"],"💲"),
      word("nw-price","___: how much you need to pay to buy an item.",["price"],"🛒"),
      word("nw-dollar","___: the units of money used in the United States of America and some other countries, $",["dollar","dollars"],"💵"),
      word("nw-yen","___: the money unit used in Japan, ¥",["yen"],"💴"),
      order("nw-ord",["written","Coins","their","and","on","banknotes","value","have","them"],["Coins and banknotes have their value written on them"]),
      sentence("nw-sent","How many cents is a dime worth? Write a sentence.","A dime is worth 10 cents.",["dime","10"],"✍️")
    ],"currency · value · worth · price · dollar · yen. Learner's Book page 104: Coins and banknotes have their value written on them. A dime is worth 10 cents.")
  );
  U6.push(...cpUnit({text:"Learner's Book pages 104–108 · Look at the coin. Copy the word, then listen and write it again.",fields:[
      copy("cv-penny","penny",IMG("u06-lb-cp-penny")),again("cv-penny2","penny"),
      copy("cv-nickel","nickel",IMG("u06-lb-cp-nickel")),again("cv-nickel2","nickel"),
      copy("cv-dime","dime",IMG("u06-lb-cp-dime")),again("cv-dime2","dime")]},
    [listen("cl-qd","quarter dollar",["quarter dollar"]),listen("cl-25","twenty-five",["twenty-five","twenty five","25"])],
    match("cm-coins","Learner's Book page 104 · How many cents is each coin worth? Match.",[{img:IMG("u06-lb-cp-penny")},{img:IMG("u06-lb-cp-nickel")},{img:IMG("u06-lb-cp-dime")},{img:IMG("u06-lb-cp-quarter")},{img:IMG("u06-lb-cp-half")}],
      ["25c","1c","50c","10c","5c"],["1c","5c","10c","25c","50c"]),
    "Learner's Book pages 103–104. Tap a word in the Word Bank to fill the next blank.",["money","value","currency","price"],[
      gap("cg-money","We use ___ to buy the things we need or want.","money"),
      gap("cg-value","Coins and banknotes have their ___ written on them.","value"),
      gap("cg-curr","Many countries have their own ___.","currency")],
    ["penny · nickel · dime.","quarter dollar · twenty-five (25).","penny 1c · nickel 5c · dime 10c · quarter dollar 25c · half dollar 50c.","We use money to buy things. Coins and banknotes have their value written on them. Many countries have their own currency."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u6",title:"Unit 6 · Money",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 6 · Learner's Book pp. 102–108 · Workbook pp. 109–115",
      groups:groupsOf([["Getting started","Coin patterns",1],["6.1 Money","US dollars and cents",3],["Check your progress","Learner's Book page 108",1],["Workbook","Exercise 6.1",1],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U6,
      readings:[
        remember(6,"Unit 6 · Money","Unit 6",[
          "New words: penny · nickel · dime · quarter dollar · half dollar · currency · value · worth · price · yen",
          "Key words: currency · dollar, cents · euro, euro cents · pound sterling, pence · price · unit of money · value · worth · yen",
          "Currency: the units of money used in a country or region.",
          "Value: the amount marked on a coin or banknote is its value.",
          "Worth: another word for value or price.",
          "Price: how much you need to pay to buy an item. The symbol tells you which currency the price is in.",
          "Dollar, cent: the units of money used in the United States of America and some other countries, $, c",
          "US coins: penny 1c · nickel 5c · dime 10c · quarter dollar 25c · half dollar 50c",
          "Pound, pence: the units of money used in the United Kingdom and in some other countries, £, p",
          "Yen: the money unit used in Japan, ¥"
        ],[
          "Tip: you can make the same value in lots of different ways!",
          "Example 1: 30c → a quarter dollar and a nickel (2 coins) or three dimes (3 coins).",
          "Example 2: US$15 → 1 US$10 and 1 US$5 banknotes, or 3 US$5 banknotes.",
          "Example 3: US$6 and 70c → US$5, US$1, a half dollar and 2 dimes, or 3 US$2 and 7 dimes."
        ]),
        ref("u6-intro","Unit 6 · Money","Learner's Book page 103",["u06-lb-intro"],"We use money to buy the things we need or want. Coins and banknotes have their value written on them.\nMany countries have their own currency. In this unit, you will explore US currency. You will also explore your own currency, if it is different."),
        ref("u6-wbwe","Workbook · Worked examples 1–4","Workbook pages 110–113",["u06-wb-we1","u06-wb-we2","u06-wb-we3","u06-wb-we4"],"Worked example 1: Arun spends 30c on some candy. I could use two coins or three coins.\nWorked example 2: Sofia spends US$15 on a T-shirt. 1 US$10 and 1 US$5 banknotes, or 3 US$5 banknotes.\nWorked example 3: Arun spends US$6 and 70c. US$5, US$1, a half dollar and 2 dimes, or 3 US$2 and 7 dimes.\nWorked example 4: Zara's mum spends US$57 and 90c. US$50, US$5, US$2, 3 quarter dollars, a dime and a nickel, or 5 US$10, US$5, US$2, a half dollar, a quarter dollar and 3 nickels.\nYou can make the same value in lots of different ways!")
      ]}
  });

  // ═════════ UNIT 7 · Time (LB pp. 109–115 + Project 4; WB pp. 116–123) ═════════
  // LB 113 Q7 ("this year's calendar") phụ thuộc năm hiện tại → không ra câu; dùng WB 122 Q13 (lịch 2022 in sẵn) thay thế.
  const UNITS=["60 minutes","7 days","12 months","about 4 weeks"];
  const JUNE=V.table(["M","T","W","T","F","S","S"],[["","","1","2","3","4","5"],["6","7","8","9","10","11","12"],["13","14","15","16","17","18","19"],["20","21","22","23","24","25","26"],["27","28","29","30","","",""]]);
  const OCT22=V.table(["M","T","W","T","F","S","S"],[["","","","","","1","2"],["3","4","5","6","7","8","9"],["10","11","12","13","14","15","16"],["17","18","19","20","21","22","23"],["24","25","26","27","28","29","30"],["31","","","","","",""]]);
  const U7=[
    math("Learner's Book · Getting started","Learner's Book page 109 · Getting started. The days of the week and months of the year are mixed up together. Write them in the correct order.",[
      pic(choice("gs-day","Which day comes after Wednesday?",["Thursday","Tuesday","Friday"],"Thursday","📅"),IMG("u07-lb-gs")),
      pic(choice("gs-month","Which month comes before March?",["February","April","January"],"February","📅"),IMG("u07-lb-gs"))
    ],"Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. January, February, March, April, May, June, July, August, September, October, November, December.",{readingId:"u7-intro"}),
    math("Learner's Book 7.1 · Units of time and the calendar","Learner's Book pages 111–113 · Exercise 7.1.",[
      choice("order","Put these units of time in order from the shortest to the longest: month · minute · day · hour · week",["minute, hour, day, week, month","minute, day, hour, week, month","hour, minute, day, month, week"],"minute, hour, day, week, month","📶"),
      pic(select("m-year","Match the units of time that are the same. 1 year = ___",UNITS,"12 months","🔗"),IMG("u07-lb-q4-match")),
      pic(select("m-month","1 month = ___",UNITS,"about 4 weeks","🔗"),IMG("u07-lb-q4-match")),
      pic(select("m-week","1 week = ___",UNITS,"7 days","🔗"),IMG("u07-lb-q4-match")),
      pic(select("m-hour","1 hour = ___",UNITS,"60 minutes","🔗"),IMG("u07-lb-q4-match")),
      choice("after","Write these dates in numbers only. The day after Tuesday 4th January 2022:",["05/01/22","03/01/22","04/01/22"],"05/01/22","🔢"),
      choice("before","The day before Saturday 2nd February 2019:",["01/02/19","03/02/19","02/01/19"],"01/02/19","🔢"),
      pic(choice("feb25","Write the circled date in February 2021 in words.",["Thursday 25th February 2021","Wednesday 25th February 2021","Friday 25th February 2021"],"Thursday 25th February 2021","✏️"),IMG("u07-lb-q6-calendars")),
      pic(choice("mar16","Write the circled date in March 2021 in words.",["Tuesday 16th March 2021","Monday 16th March 2021","Wednesday 16th March 2021"],"Tuesday 16th March 2021","✏️"),IMG("u07-lb-q6-calendars")),
      fill("leap","February is the only month with 28 days. How many days does February have in a leap year?","29","📆")
    ],"minute, hour, day, week, month. 1 year = 12 months · 1 month = about 4 weeks · 1 week = 7 days · 1 hour = 60 minutes. 05/01/22 and 01/02/19. Remember to write the day: Thursday 25th February 2021, Tuesday 16th March 2021. February has 29 days in a leap year."),
    math("Learner's Book · Check your progress","Learner's Book page 114 · Check your progress.",[
      choice("short","Here are some units of time: day · week · hour · month. The shortest unit is ___.",["hour","day","week"],"hour","⏱️"),
      choice("long","The longest unit is ___.",["month","week","day"],"month","🗓️"),
      pic(choice("oct3","Here is the calendar for October 2022. Write the first ringed date in words.",["Monday 3rd October 2022","Tuesday 3rd October 2022","Sunday 3rd October 2022"],"Monday 3rd October 2022","✏️"),IMG("u07-lb-cyp2")),
      pic(choice("oct21","Write the date 21st October 2022 in numbers.",["21/10/22","21/11/22","10/21/22"],"21/10/22","🔢"),IMG("u07-lb-cyp2")),
      pic(choice("nov1","What day of the week is 01/11/22?",["Tuesday","Monday","Wednesday"],"Tuesday","🤔"),IMG("u07-lb-cyp2")),
      pic(choice("sep30","What day of the week is 30/09/22?",["Friday","Saturday","Thursday"],"Friday","🤔"),IMG("u07-lb-cyp2"))
    ],"hour < day < week < month. 3rd October 2022 is a Monday; 21/10/22 is day/month/year. 31st October is a Monday, so 1st November is a Tuesday. 1st October is a Saturday, so 30th September is a Friday."),
    math("Project 4 · Time a task","Learner's Book page 115 · Project 4. Work in pairs with a timer that shows seconds.",[
      choice("p4zero","The person who has the timer will set the stopwatch to ___.",["zero","ten","sixty"],"zero","⏱️"),
      choice("p4go","What do you say as you start the timer?",["GO!","STOP!","READY!"],"GO!","🏁")
    ],"Set the stopwatch to zero, say 'GO!' as you start the timer and stop it as soon as your partner finishes the task. Then estimate how long other tasks take before you time yourselves.",{readingId:"u7-project"}),
    math("Workbook 7.1 · Units of time and the calendar","Workbook pages 116–121 · Exercise 7.1 Focus and Practice.",[
      choice("w-ord","Put these units of time in order from the shortest to the longest: year · month · minute · second · hour",["second, minute, hour, month, year","minute, second, hour, month, year","second, minute, month, hour, year"],"second, minute, hour, month, year","📶"),
      fill("w-days","How many days in a week?","7","📅"),
      fill("w-months","How many months in a year?","12","📅"),
      pic(choice("w-thu","Write the ordinal number. The first Thursday in June is the ___.",["2nd","1st","9th"],"2nd","🗓️"),IMG("u07-wb-q4-june")),
      pic(choice("w-wed","The last Wednesday in June is the ___.",["29th","22nd","30th"],"29th","🗓️"),IMG("u07-wb-q4-june")),
      pic(choice("w-1211","Write 12/11/21 in words.",["Friday 12th November 2021","Thursday 12th November 2021","Friday 11th December 2021"],"Friday 12th November 2021","✏️"),IMG("u07-wb-q5-calendars")),
      choice("w-num","Write Monday 13th July 2020 in numbers only.",["13/07/20","07/13/20","13/07/02"],"13/07/20","🔢"),
      pic(choice("w-jan","The last Monday in January is the ___.",["31st","24th","30th"],"31st","🗓️"),IMG("u07-wb-q9-january")),
      pic(choice("w-may17","Write the ringed date 17 May 2022 in words.",["Tuesday 17th May 2022","Monday 17th May 2022","Wednesday 17th May 2022"],"Tuesday 17th May 2022","✏️"),IMG("u07-wb-q10-may-june")),
      choice("w-miss","Write the missing month. Two months before April is ___.",["February","March","June"],"February","📆")
    ],"second, minute, hour, month, year. 7 days in a week, 12 months in a year. June starts on a Wednesday: the first Thursday is the 2nd, the last Wednesday the 29th. 12/11/21 is Friday 12th November 2021. 13/07/20. The last Monday in January is the 31st. 17th May 2022 is a Tuesday. April − 2 months = February.",{readingId:"u7-wbwe"}),
    math("Workbook 7.1 · Units of time and the calendar","Workbook pages 122–123 · Challenge.",[
      choice("w-long","Put these units of time in order from longest to shortest: second · weekend · minute · week · year · month · hour · day",["year, month, week, weekend, day, hour, minute, second","year, month, weekend, week, day, hour, minute, second","year, week, month, weekend, day, hour, second, minute"],"year, month, week, weekend, day, hour, minute, second","📶"),
      pic(multi("w-thu8","In which months of 2022 will you find Thursday 8th? Choose 2.",["September","December","May","August"],["September","December"],"📅"),IMG("u07-wb-cal2022")),
      pic(choice("w-fri12","In which month of 2022 will you find Friday 12th?",["August","May","September"],"August","📅"),IMG("u07-wb-cal2022")),
      pic(choice("w-after","Write the date in words for the day after 31/12/22.",["Sunday 1st January 2023","Saturday 1st January 2023","Sunday 1st January 2022"],"Sunday 1st January 2023","🎉"),IMG("u07-wb-cal2022")),
      choice("w-party","Today is Friday 15th May. Zara is going to a party in 2 weeks' time. What is the date of the party?",["Friday 29th May","Friday 22nd May","Saturday 29th May"],"Friday 29th May","🎈"),
      choice("w-visit","Marcus visits his grandfather on Saturday 24th July. He visits again 3 weeks later. What is the date of this visit?",["Saturday 14th August","Saturday 7th August","Saturday 31st July"],"Saturday 14th August","👴")
    ],"A weekend (2 days) is shorter than a week. Thursday 8th: September and December 2022. Friday 12th: August 2022. 31st December 2022 is a Saturday, so the next day is Sunday 1st January 2023. 15 + 14 = 29 → Friday 29th May. 24 + 21 days: 24th July → 31st July → 7th August → 14th August."),
    math("Unit 7 · Practice","Source: Workbook page 117 and Learner's Book pages 112 and 114 · new question types.",[
      vis(fill("p-sun","June: what is the date of the first Sunday?","5"),JUNE),
      vis(fill("p-tue","June: what is the date of the third Tuesday?","21"),JUNE),
      vis(choice("p-oct26","October 2022: what day of the week is 26th October?",["Wednesday","Tuesday","Thursday"],"Wednesday"),OCT22),
      vis(fill("p-week","Complete the table: 1 week = ___ days.","7"),V.table(["Unit","Same as"],[["1 year","12 months"],["1 month","about 4 weeks"],["1 week","? days"],["1 hour","60 minutes"]])),
      vis(choice("p-mon","Which month is missing?",["March","May","February"],"March"),V.row(T(["January","February","?","April"])))
    ],"June: Sundays are 5, 12, 19, 26; Tuesdays are 7, 14, 21, 28. 26th October 2022 is a Wednesday. 1 week = 7 days. January, February, March, April.")
  ];
  U7.push(
    nwCard("Days and months","Learner's Book page 109 · The days of the week and months of the year. Type the word.",[
      word("nw-tue","Which day comes after Monday?",["Tuesday"],"📅"),
      word("nw-fri","Which day comes after Thursday?",["Friday"],"📅"),
      word("nw-sat","Which day comes before Sunday?",["Saturday"],"📅"),
      word("nw-feb","Which month comes after January?",["February"],"🗓️"),
      word("nw-aug","Which month comes after July?",["August"],"🗓️"),
      word("nw-nov","Workbook page 118: the 11th month is ___.",["November"],"🗓️"),
      word("nw-dec","The 12th month is ___.",["December"],"🗓️")
    ],"Tuesday · Friday · Saturday · February · August · November · December."),
    nwCard("Key words","Learner's Book Unit 7 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-cal","___: an organised arrangement of the days, weeks and months, usually for 1 month or 1 year.",["calendar"],"📆"),
      word("nw-wkend","___: in many countries, this is Saturday and Sunday.",["weekend"],"🛌"),
      word("nw-year","___: the 12 months from 1st January to 31st December.",["year"],"🎆"),
      word("nw-sec","___: a very short period of time, much shorter than a minute.",["second"],"⏱️"),
      word("nw-date","___: a numbered day in a month and sometimes also in a year, for example, Tuesday 8th March 2021.",["date"],"📅"),
      order("nw-ord",["longer","A","a","week","is","lot","than","hour","an"],["A week is a lot longer than an hour"]),
      sentence("nw-sent","How many days are in a week? Write a sentence.","There are 7 days in a week.",["7","days"],"✍️")
    ],"calendar · weekend · year · second · date. Workbook page 116: A week is a lot longer than an hour. There are 7 days in a week.")
  );
  U7.push(...cpUnit({text:"Learner's Book pages 109–114 · Look at the picture. Copy the word, then listen and write it again.",fields:[
      copy("cv-cal","calendar",IMG("u07-lb-q6-calendars")),again("cv-cal2","calendar"),
      copy("cv-oct","October",IMG("u07-lb-cyp2")),again("cv-oct2","October"),
      copy("cv-wed","Wednesday",IMG("u07-lb-gs")),again("cv-wed2","Wednesday")]},
    [listen("cl-thu","Thursday",["Thursday"]),listen("cl-sep","September",["September"])],
    match("cm-units","Learner's Book page 112 · Match the units of time that are the same.",[{img:IMG("u07-lb-cp-year")},{img:IMG("u07-lb-cp-month")},{img:IMG("u07-lb-cp-week")},{img:IMG("u07-lb-cp-hour")}],
      ["7 days","60 minutes","12 months","about 4 weeks"],["12 months","about 4 weeks","7 days","60 minutes"]),
    "Learner's Book page 110. Tap a word in the Word Bank to fill the next blank.",["second","year","calendar","minute"],[
      gap("cg-sec","In everyday life, a ___ is the shortest unit of time …","second"),
      gap("cg-year","… and a ___ is the longest.","year"),
      gap("cg-cal","A ___ shows us an arrangement of days and months usually for 1 year.","calendar")],
    ["calendar · October · Wednesday.","Thursday · September.","1 year = 12 months · 1 month = about 4 weeks · 1 week = 7 days · 1 hour = 60 minutes.","A second is the shortest unit of time and a year is the longest. A calendar shows days and months."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u7",title:"Unit 7 · Time",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 7 · Learner's Book pp. 109–115 · Workbook pp. 116–123",
      groups:groupsOf([["Getting started","Days and months",1],["7.1 Units of time and the calendar","Units of time · dates",1],["Check your progress","Learner's Book page 114",1],["Project 4","Time a task",1],["Workbook","Exercise 7.1",2],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U7,
      readings:[
        remember(7,"Unit 7 · Time","Unit 7",[
          "Days: Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday",
          "Months: January · February · March · April · May · June · July · August · September · October · November · December",
          "Key words: calendar · date · second · units of time · weekend · year",
          "Units of time: in everyday life, a second is the shortest unit of time and a year is the longest.",
          "Calendar: an organised arrangement of the days, weeks and months, usually for 1 month or 1 year.",
          "Date: a numbered day in a month and sometimes also in a year, for example, Tuesday 8th March 2021 or 8/3/2021.",
          "Second: a very short period of time, much shorter than a minute.",
          "Weekend: in many countries, this is Saturday and Sunday.",
          "Year: the 12 months from 1st January to 31st December.",
          "Same time: 1 year = 12 months · 1 month = about 4 weeks · 1 week = 7 days · 1 hour = 60 minutes",
          "February: the only month with 28 days, 29 in a leap year. All the other months have 30 or 31 days.",
          "Tip: remember to write the day when you write the date in words."
        ],[
          "Order: a minute is a lot shorter than an hour. A month is about 4 weeks, so a month is longer than a week → minute, hour, week, month.",
          "Dates in numbers: 22/11/21 → the 11th month is November. 22 is in the column with M for Monday at the top → Monday 22nd November 2021."
        ]),
        ref("u7-intro","Unit 7 · Time","Learner's Book page 110",["u07-lb-intro"],"We use different units to measure time. In everyday life, a second is the shortest unit of time and a year is the longest.\nA calendar shows us an arrangement of days and months usually for 1 year."),
        ref("u7-project","Project 4 · Time a task","Learner's Book page 115",["u07-lb-project4"],"For this activity you will need to work in pairs. One of you will use a timer that shows seconds, and the other will choose one of the following tasks: counting to 20; drawing a simple stick man; standing on one foot for as long as possible; saying a nursery rhyme; walking slowly round the room.\nThe person who has the timer will set the stopwatch to zero and then time how long it takes for the other to do the chosen task. Remember to say 'GO!' as you start the timer and to stop it as soon as your partner finishes the task.\nMake a note of how long that task took, then swap over and repeat the same task.\nNow you're going to estimate how long you think the following tasks will take before you time yourselves: saying the alphabet; counting to 100; writing the numbers 1 to 10 clearly. Write down the estimate and then see how close you are when you are timed. How are you making your estimates each time?"),
        ref("u7-wbwe","Workbook · Worked examples 1 and 2","Workbook pages 116 and 118",["u07-wb-we1","u07-wb-we2"],"Worked example 1: Put these units of time in order from shortest to longest: hour, month, minute, week. A minute is a lot shorter than an hour. A month is about 4 weeks, so a month is longer than a week. A week is a lot longer than an hour. Answer: minute, hour, week, month.\nWorked example 2: Write this date in words: 22/11/21. The 11th month is November. 22 is in the column with M for Monday at the top. The 22nd November is a Monday. 22/11/21 is Monday 22nd November, 2021.")
      ]}
  });

  // ═════════ UNIT 8 · Numbers to 100 (2) (LB pp. 116–127; WB pp. 124–134) ═════════
  // Getting started câu 3 (hình nào chia phần tư): chỉ hỏi A–D; E, F nét vẽ khó phân định nên không dùng làm lựa chọn.
  const U8=[
    math("Learner's Book · Getting started","Learner's Book page 116 · Getting started.",[
      fill("gs84","Split 84 into tens and ones: 84 = 80 + ___","4","✂️"),
      fill("gs20","Share 20 strawberries between 5 bowls: 20 ÷ 5 = ___","4","🍓"),
      pic(multi("gs-q","Tick the shapes that show quarters. Which of A, B, C and D show quarters? Choose 2.",["A","B","C","D"],["A","B"],"✔️"),IMG("u08-lb-gs-quarters"))
    ],"84 = 80 + 4. 20 ÷ 5 = 4 in each bowl. Quarters are 4 equal parts: A and B. C and D are split into 4 parts that are not equal.",{readingId:"u8-intro"}),
    math("Learner's Book 8.1 · Numbers in words, rounding and regrouping","Learner's Book pages 118–119 · Exercise 8.1 questions 1 and 2.",[
      pic(choice("w84","a  Write the number represented in words.",["eighty-four","forty-eight","eighty"],"eighty-four","✏️"),IMG("u08-lb-q1-blocks")),
      pic(choice("w57","b  Write the number represented in words.",["fifty-seven","seventy-five","fifty-three"],"fifty-seven","✏️"),IMG("u08-lb-q1-blocks")),
      choice("w93","c  Write 93 in words.",["ninety-three","thirty-nine","nine-three"],"ninety-three","✏️"),
      fill("r42","Read the number word and write the number: forty-two","42","🔢"),
      fill("r76","seventy-six","76","🔢")
    ],"8 tens and 4 ones = eighty-four · 5 tens and 7 ones = fifty-seven · 93 = ninety-three. Use a hyphen between the tens and the ones words. forty-two = 42, seventy-six = 76."),
    math("Learner's Book 8.1 · Numbers in words, rounding and regrouping","Learner's Book pages 120–121 · questions 4 to 6. Round each number to the nearest 10.",[
      fill("n64","64 rounds to ___","60","🎯"),
      fill("n56","56 rounds to ___","60","🎯"),
      fill("n35","35 rounds to ___","40","🎯"),
      fill("n49","49 rounds to ___","50","🎯"),
      multi("to60","A number rounded to the nearest 10 is 60. What could the number be? Choose 3.",["55","58","64","65","54"],["55","58","64"],"🤔"),
      pic(multi("re31","Find different ways to regroup 31. Choose 3.",["3 tens and 1 one","2 tens and 11 ones","1 ten and 21 ones","2 tens and 1 one"],["3 tens and 1 one","2 tens and 11 ones","1 ten and 21 ones"],"🧊"),IMG("u08-lb-q6-31"))
    ],"64 → 60 · 56 → 60 · 35 → 40 (5 ones round up) · 49 → 50. Numbers from 55 to 64 round to 60. 31 = 3 tens 1 one = 2 tens 11 ones = 1 ten 21 ones = 31 ones.",{readingId:"u8-we1"}),
    math("Learner's Book 8.2 · Fractions of numbers","Learner's Book pages 122–124 · Exercise 8.2 questions 1 to 7.",[
      pic(fill("h10","½ of 10 = ___","5","➗"),IMG("u08-lb-q1-half")),
      pic(fill("h14","14 ÷ 2 = ___","7","➗"),IMG("u08-lb-q1-half")),
      fill("teams","12 children made two equal teams. How many children are in each team?","6","👫"),
      fill("half7","Half of a number is 7. What is the number?","14","🤔"),
      pic(fill("q12","¼ of 12 = ___","3","➗"),IMG("u08-lb-q5-quarter")),
      fill("apples","Marcus and his 3 brothers shared a bag of 8 apples equally. How many apples did they each get?","2","🍎"),
      select("applefr","What fraction of the whole did they each get?",["½","¼","¾"],"¼","🍎"),
      fill("quart3","A quarter of a number is 3. What is the number?","12","🤔")
    ],"Finding a fraction of a number is the same as dividing the whole by the denominator: ½ of 10 = 10 ÷ 2 = 5 · 14 ÷ 2 = 7 · 12 ÷ 2 = 6 · 7 + 7 = 14 · ¼ of 12 = 12 ÷ 4 = 3 · 8 ÷ 4 = 2 apples each = ¼ · 3 × 4 = 12.",{readingId:"u8-we2"}),
    math("Learner's Book 8.2 · Fractions of numbers","Learner's Book pages 125–126 · questions 9 and 10 and Let's investigate.",[
      pic(multi("tick","Tick the correct sentences. Choose 2.",["¼ of the children are boys.","Three quarters of the children are girls.","½ of the children are girls."],["¼ of the children are boys.","Three quarters of the children are girls."],"✔️"),IMG("u08-lb-q9-children")),
      pic(select("f1","¼ + ¼ = ___",["½","¾","1"],"½","➕"),IMG("u08-lb-q10-add")),
      pic(select("f2","½ + ¼ + ___ = 1",["¼","½","¾"],"¼","➕"),IMG("u08-lb-q10-add")),
      pic(choice("flag","A quarter of the Colombia flag is red. Is this true?",["No. The red is not one of four equal pieces.","Yes. The red is a quarter."],"No. The red is not one of four equal pieces.","🇨🇴"),IMG("u08-lb-flag"))
    ],"There are 3 girls and 1 boy: ¼ are boys and ¾ are girls. ¼ + ¼ = ½ · ½ + ¼ + ¼ = 1. A quarter must be one of four equal parts."),
    math("Learner's Book · Check your progress","Learner's Book page 127 · Check your progress.",[
      choice("cp61","Round to the nearest 10. Write your answer in words. sixty-one:",["sixty","seventy","sixty-one"],"sixty","🎯"),
      choice("cp45","forty-five:",["fifty","forty","forty-five"],"fifty","🎯"),
      choice("cp58","Sofia regrouped 58 in different ways: 50 + 8, 40 + 18, … What comes next?",["30 + 28","30 + 18","20 + 28"],"30 + 28","🔁"),
      pic(select("cp16","Match each calculation to the correct value. ¼ of 16 = ___",["2","4","6","8"],"4","🔗"),IMG("u08-lb-cyp3")),
      pic(select("cp12","2/4 of 12 = ___",["2","4","6","8"],"6","🔗"),IMG("u08-lb-cyp3"))
    ],"61 → sixty · 45 → fifty (5 ones round up). 50 + 8, 40 + 18, 30 + 28, 20 + 38 … ¼ of 16 = 4 · 2/4 of 12 = ½ of 12 = 6."),
    math("Workbook 8.1 · Numbers in words, rounding and regrouping","Workbook pages 124–129 · Exercise 8.1.",[
      pic(choice("w53","Write the number represented in words (a).",["fifty-three","thirty-five","fifty"],"fifty-three","✏️"),IMG("u08-wb-q1-blocks")),
      fill("w45","Round 45 to the nearest 10.","50","🎯"),
      fill("w54","A number rounds to 50 when rounded to the nearest 10. When 1 is added to the number, it now rounds to 60. What is the number?","54","🤔"),
      choice("w-zara","Zara rounds 50 to 60 because '5 always rounds up'. How can you help Zara?",["50 is already a tens number, so it stays 50. The rule is for numbers with 5 ones.","50 rounds down to 40.","Zara is correct."],"50 is already a tens number, so it stays 50. The rule is for numbers with 5 ones.","💬"),
      choice("w-words","Seventy-six subtract five equals:",["seventy-one","eighty-one","seventy"],"seventy-one","✏️"),
      pic(fill("w58","Round 58 centimetres to the nearest 10 centimetres.","60","📏"),IMG("u08-wb-q12-lengths")),
      pic(fill("w45m","Round 45 metres to the nearest 10 metres.","50","⚽"),IMG("u08-wb-q13-metres"))
    ],"5 tens and 3 ones = fifty-three. 45 → 50. 54 rounds to 50 and 55 rounds to 60. A number with 5 ones rounds up; 50 is already a tens number. 76 − 5 = 71, seventy-one. 58 cm → 60 cm · 45 m → 50 m."),
    math("Workbook 8.2 · Fractions of numbers","Workbook pages 130–134 · Exercise 8.2.",[
      pic(fill("w-half16","Colour half of the shape. Count the squares: 16 ÷ 2 = ___","8","🟫"),IMG("u08-wb-q2-half")),
      pic(fill("w-q16","Colour a quarter of the shape: 16 ÷ 4 = ___","4","🟫"),IMG("u08-wb-q4-quarter")),
      choice("w-den","What is the number below the line in a fraction called?",["denominator","numerator","quarter"],"denominator","🔤"),
      fill("w-q5","A quarter of a number is 5. What is the number?","20","🤔"),
      select("w-apple","Sofia eats 2 quarters of green apple and a quarter of red apple. What fraction of an apple does she eat altogether?",["¾","½","¼"],"¾","🍏"),
      pic(select("w-beads","Marcus uses the square beads. What fraction of the beads does Marcus use?",["½","¼","¾"],"½","🔲"),IMG("u08-wb-q14-beads")),
      pic(select("w-sand","Arun eats 1 banana sandwich strip and 1 cheese sandwich triangle. What fraction of a whole sandwich does he eat?",["½","¼","¾"],"½","🥪"),IMG("u08-wb-q15-sandwich"))
    ],"16 squares: half is 8, a quarter is 4. The denominator tells you how many equal parts are in the whole. 4 × 5 = 20. 2 quarters + 1 quarter = ¾. 6 of the 12 beads are square: ½. One quarter + one quarter = ½ of a sandwich."),
    math("Unit 8 · Practice","Source: Learner's Book pages 118, 120, 123 and 124 · new question types.",[
      vis(fill("p-half","Complete the halves table. Half of 18 = ___","9"),V.table(["Number","2","4","6","8","10","12","14","16","18","20"],[["Half","1","2","3","4","5","6","7","8","?","10"]])),
      vis(fill("p-quarter","Complete the quarters table. A quarter of 16 = ___","4"),V.table(["Number","4","8","12","16","20"],[["Quarter","1","2","3","?","5"]])),
      tap("p-tap","Colour a quarter of the 16 squares.",4,{cols:4,cells:16}),
      vis(choice("p-words","Which number is in the place value grid? Write it in words.",["ninety-three","thirty-nine","ninety"],"ninety-three"),V.table(["tens","ones"],[["9","3"]])),
      vis(fill("p-round","Round 74 to the nearest 10.","70"),V.row(T(["70","71","72","73","74","75","76","77","78","79","80"])))
    ],"Half of 18 is 9. A quarter of 16 is 4. 9 tens and 3 ones = ninety-three. 74 is closer to 70 than 80, so 74 rounds to 70.")
  ];
  U8.push(
    nwCard("Numbers in words","Learner's Book pages 118–127 and Workbook pages 124–125 · Write 2-digit numbers in words. Use a hyphen.",[
      nfill("nw-84","Write 84 in words.",["eighty-four","eighty four"],"✏️"),
      nfill("nw-57","Write 57 in words.",["fifty-seven","fifty seven"],"✏️"),
      nfill("nw-93","Write 93 in words.",["ninety-three","ninety three"],"✏️"),
      nfill("nw-86","Write 86 in words.",["eighty-six","eighty six"],"✏️"),
      nfill("nw-68","Read the number word and write the number: sixty-eight",["68"],"🔢"),
      nfill("nw-25","Read the number word and write the number: twenty-five",["25"],"🔢"),
      nfill("nw-79","Round seventy-nine to the nearest 10. Write your answer in words.",["eighty"],"🎯")
    ],"eighty-four · fifty-seven · ninety-three · eighty-six · 68 · 25 · seventy-nine rounds to eighty."),
    nwCard("Key words","Learner's Book Unit 8 Key words and Glossary. Read the meaning and type the word.",[
      word("nw-hyph","___: a mark used to join two words together, for example thirty-seven.",["hyphen"],"➖"),
      word("nw-den","___: the number below the line in a fraction, which tells you how many equal parts are in the whole.",["denominator"],"½"),
      word("nw-num","___: the number above the line in a fraction, which tells you how many of the equal parts you have.",["numerator"],"½"),
      word("nw-regr","___: split a number in different ways, for example 34 could be 3 tens and 4 ones or 2 tens and 14 ones.",["regroup"],"🧊"),
      word("nw-half","½ is one ___.",["half"],"🌓"),
      order("nw-ord",["closer","74","than","to","is","80","70"],["74 is closer to 70 than 80"]),
      sentence("nw-sent","What is half of 10? Write a sentence.","Half of 10 is 5.",["half","5"],"✍️")
    ],"hyphen · denominator · numerator · regroup · half. Worked example 1: 74 is closer to 70 than 80. Half of 10 is 5.")
  );
  U8.push(...cpUnit({text:"Learner's Book pages 121–124 · Look at the picture. Copy the word, then listen and write it again.",fields:[
      copy("cv-half","half",IMG("u08-lb-q1-half")),again("cv-half2","half"),
      copy("cv-quar","quarter",IMG("u08-lb-q5-quarter")),again("cv-quar2","quarter"),
      copy("cv-regr","regroup",IMG("u08-lb-q6-31")),again("cv-regr2","regroup")]},
    [listen("cl-92","ninety-two",["ninety-two","ninety two","92"]),listen("cl-36","thirty-six",["thirty-six","thirty six","36"])],
    match("cm-words","Learner's Book page 118 and Workbook page 124 · Match each number to its number word.",[{img:IMG("u08-lb-cp-84")},{img:IMG("u08-lb-cp-57")},{img:IMG("u08-wb-cp-53")},{img:IMG("u08-wb-cp-71")}],
      ["fifty-three","seventy-one","eighty-four","fifty-seven"],["eighty-four","fifty-seven","fifty-three","seventy-one"]),
    "Learner's Book pages 118–122. Tap a word in the Word Bank to fill the next blank.",["words","denominator","closer","numerator"],[
      gap("cg-words","Sometimes numbers are written in ___.","words"),
      gap("cg-den","Finding a fraction of a number is the same as dividing the whole by the ___.","denominator"),
      gap("cg-closer","74 is ___ to 70 than 80.","closer")],
    ["half · quarter · regroup.","ninety-two (92) · thirty-six (36).","84 = eighty-four · 57 = fifty-seven · 53 = fifty-three · 71 = seventy-one.","Sometimes numbers are written in words. Divide the whole by the denominator. 74 is closer to 70 than 80."]));
  registerQuiz({...BASE,id:"cam-s2-ma-u8",title:"Unit 8 · Numbers to 100 2",
    subject:{...SUBJ,subtitle:"Primary Mathematics 2 · Unit 8 · Learner's Book pp. 116–127 · Workbook pp. 124–134",
      groups:groupsOf([["Getting started","Tens and ones · quarters",1],["8.1 Numbers in words, rounding and regrouping","Number words · nearest 10 · regroup",2],["8.2 Fractions of numbers","Halves · quarters · adding fractions",2],["Check your progress","Learner's Book page 127",1],["Workbook","Exercises 8.1–8.2",2],["Practice","New question types",1],["New words","Numbers, key words and sentences to type",2],["Cambridge practice","Look, listen, write and match",4]]),
      questions:U8,
      readings:[
        remember(8,"Unit 8 · Numbers to 100 (2)","Unit 8",[
          "New words: hyphen · denominator · numerator · regroup · half · quarter",
          "Key words: closest 10 · hyphen · nearest 10 · regroup · round, rounding",
          "Hyphen: a mark used to join two words together, for example thirty-seven.",
          "Nearest 10: the tens number which a number is closest to. 5 is in the middle of two tens and the rule is to round numbers with 5 ones up to the next ten.",
          "Round, rounding: making a number simpler by changing it to the nearest 10. For example, 34 rounds to 30 because 34 is closer to 30 than 40.",
          "Regroup: split a number in different ways. For example, 34 could be 3 tens and 4 ones or 2 tens and 14 ones or something else.",
          "Fractions of numbers: denominator · numerator · visualise",
          "Tip: finding a fraction of a number is the same as dividing the whole by the denominator.",
          "Denominator: the number below the line in a fraction, which tells you how many equal parts are in the whole.",
          "Numerator: the number above the line in a fraction, which tells you how many of the equal parts you have.",
          "Visualise: imagine the situation by creating a picture in your head."
        ],[
          "Example: round 74 to the nearest 10 → 74 is closer to 70 than 80, so 74 rounds to 70.",
          "Example: half of a number is 4 → put 4 counters on one half and visualise 4 on the other half → 8.",
          "Adding fractions: ¼ + ¼ = ½ · ½ + ½ = 1 · ¼ + ¼ + ¼ + ¼ = 1"
        ]),
        ref("u8-intro","Unit 8 · Numbers to 100 (2)","Learner's Book page 117",["u08-lb-intro"],"In this unit you will use place value in new ways. You will split numbers in different ways. You will also use what you know about fractions of shapes to find fractions of numbers.\nSharing things fairly, using fractions or division, is something you will need to do often.\nWe need 24 party hats. That's 20 and 4. Or 10, 10 and 4."),
        ref("u8-we1","Worked example 1 · Round 74","Learner's Book page 120",["u08-lb-we1"],"Round 74 to the nearest 10.\n74 is closer to 70 than 80. 70 is the nearest 10, so 74 rounds to 70.\nAnswer: 74 rounds to 70"),
        ref("u8-we2","Worked example 2 · Half of a number is 4","Learner's Book page 123",["u08-lb-we2"],"Half of a number is 4. What is the number?\nFold a square in half. Open it up and put 4 counters on one half. Visualise 4 counters on the other half to make the whole. 8 counters altogether.\nAnswer: The number is 8.")
      ]}
  });
})();
