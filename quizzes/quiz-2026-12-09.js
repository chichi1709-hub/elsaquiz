// Quiz 09/12/2026 — Class Diary 09/12/2026 (Language Arts = Unit 2 Test Day 1 → không làm quiz; diary không có link).
// Wellbeing: Unit 1.5 Project “My Super School Rule Book” (Big Question, Success Criteria, booklet mẫu của Mia).
// Math: Review Lessons 40–44 (slide key concept từng lesson) + Homework check Workbook 12-7 Ordering Three Numbers (bài về nhà L49; depink).
//   Thẻ lesson xuất window.MATH_REVIEW_L40_49.d09 để bộ “Tổng hợp kiến thức Test 6” dùng lại (Part 1 = buổi ôn của cô 09/12–10/12).
// Ảnh: web/assets/2026-12-09/ (web/_reference/tao_anh_2026-12-09_10.py).
(()=>{
  const IMG=name=>`assets/2026-12-09/${name}.webp`;
  const W="assets/mascot/academy/success.webp",M="assets/mascot/academy/math.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const vis=(field,visual)=>({...field,visual});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const wb=card(W),math=card(M);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── WELLBEING · Unit 1.5 Project ─────────────────────────
  const BQ="What rules make a super school?";
  const KIND=["a rule to keep us safe","a rule to keep us happy","a rule to be kind","silly but safe"];
  const WB_Q=[
    wb("Today’s Big Question · Success Criteria","Unit 1.5 · Project. Look at the slides.",[
      choice("bq","Today we made a rule book with a safe rule, a happy rule, a kind rule and silly rules for our own school. So today’s Big Question is ___",[BQ,"How do we work together?","What is a community?"],BQ,"❓"),
      choice("sc1","Success Criteria: “I can name my own ___.”",["school","friend","teacher"],"school","🏫"),
      fill("sc2","Success Criteria: “I can draw and write ___ rules.”","3","✏️"),
      choice("sc3","Success Criteria: “I can add 1 ___ rule.”",["silly","sad","long"],"silly","🤪")
    ],`Today’s Big Question: ${BQ} By the end of today: I can name my own school. I can draw and write 3 rules. I can add 1 silly rule.`,{readingId:"wbSlides"}),
    wb("Our Project · My Super School Rule Book","Our project: My Super School Rule Book.",[
      choice("p-title","Our project is called “My Super School ___ Book”.",["Rule","Story","Picture"],"Rule","📘"),
      multi("p-rules","Which rules go in the rule book? Choose 3.",["A safe rule","A happy rule","A kind rule","A loud rule","A messy rule"],["A safe rule","A happy rule","A kind rule"],"📏"),
      fill("p-silly","The rule book also has ___ silly rules.","2","🤪"),
      choice("p-end","The End page says: safe, happy and ___.",["kind","loud","late"],"kind","💛")
    ],"My Super School Rule Book: a safe rule, a happy rule, a kind rule and 2 silly rules. The End: safe, happy and kind.",{readingId:"wbSlides"}),
    wb("Mia’s rule book · Which kind of rule is it?","Look at Mia’s rule book. Read each rule. Which kind of rule is it?",[
      select("m1","“We walk inside school so nobody gets hurt.” (Rule 1)",KIND,"a rule to keep us safe","🚶"),
      select("m2","“Everybody gets a turn to play.” (Rule 2)",KIND,"a rule to keep us happy","⚽"),
      select("m3","“We say kind words to our friends.” (Rule 3)",KIND,"a rule to be kind","❤️"),
      select("m4","“Wear pajamas on Fridays!” (Silly rule 1)",KIND,"silly but safe","🌙"),
      choice("m5","Mia’s Silly rule 2: “Dance when the ___ rings!”",["bell","phone","clock"],"bell","🔔"),
      choice("m6","Best thing about my super school: “playing with my friends at ___.”",["lunch","night","home"],"lunch","🍎"),
      choice("m7","Mia’s school is called ___.",["Sunny Rainbow School","Super Star School","Happy Tree School"],"Sunny Rainbow School","🌈")
    ],"Rule 1 (safe): We walk inside school so nobody gets hurt. Rule 2 (happy): Everybody gets a turn to play. Rule 3 (kind): We say kind words to our friends. Silly rule 1: Wear pajamas on Fridays! Silly rule 2: Dance when the bell rings! The best thing is playing with my friends at lunch. My school is called Sunny Rainbow School.",{readingId:"wbMia"}),
    wb("My Super School Rule Book · Your turn","Make your own rule book. Any answer is OK.",[
      free("my-name","My school is called ___.","🏫"),
      free("my-safe","My safe rule:","🛡️"),
      free("my-silly","My silly rule (silly but safe!):","🤪")
    ],"Name your own school. Write a safe rule, a happy rule, a kind rule and 2 silly rules.")
  ];
  registerQuiz({
    id:"class-diary-2026-12-09-wellbeing",
    uploadDate:"2026-12-09",
    subjectKey:"wellbeing",
    title:"Wellbeing",
    subject:{name:"Wellbeing",icon:"💞",accent:"#e45d9c",soft:"#fff0f6",subtitle:"09/12/2026 · Unit 1.5 · Project · My Super School Rule Book",scoreByField:true,
      groups:groupsOf([["Big Question","Success Criteria",1],["Our Project","My Super School Rule Book",1],["Mia’s rule book","safe · happy · kind · silly",1],["Your turn","my own rules",1]]),
      questions:WB_Q,
      readings:[
        notes("notes-wb-0912","Remember — Wellbeing",[
          "📅 Class Diary: 09/12/2026",
          "(09/12) Unit 1.5 · Project",
          "(09/12) Today’s Big Question: "+BQ,
          "(09/12) Success Criteria: I can name my own school. I can draw and write 3 rules. I can add 1 silly rule.",
          "(09/12) Our Project: My Super School Rule Book — a safe rule, a happy rule, a kind rule, 2 silly rules.",
          "(09/12) Example (Mia): We walk inside school so nobody gets hurt. Everybody gets a turn to play. We say kind words to our friends.",
          "(09/12) The End: safe, happy and kind."
        ],"Unit 1.5"),
        {id:"wbSlides",title:"My Super School Rule Book",byline:"Wellbeing · Unit 1.5 · Project · Class Diary 09/12",mode:"reference",images:[IMG("wb-big-question"),IMG("wb-success"),IMG("wb-project")],text:"Today’s Big Question: "+BQ+"\nSuccess Criteria — By the end of today… I can name my own school. I can draw and write 3 rules. I can add 1 silly rule.\nOur Project: My Super School Rule Book · A safe rule · A happy rule · A kind rule · 2 silly rules"},
        {id:"wbMia",title:"Example rule book (Mia)",byline:"Wellbeing · Unit 1.5 · Project · Class Diary 09/12",mode:"reference",images:[IMG("wb-example")],text:"Rule 1 — a rule to keep us safe: We walk inside school so nobody gets hurt.\nRule 2 — a rule to keep us happy: Everybody gets a turn to play.\nRule 3 — a rule to be kind: We say kind words to our friends.\nSilly rule 1 — silly but safe!: Wear pajamas on Fridays!\nSilly rule 2 — silly but safe!: Dance when the bell rings!\nBest thing! The best thing is: playing with my friends at lunch.\nMy Super School: My school is called Sunny Rainbow School.\nThe End: safe, happy and kind. Made by: Mia"}
      ]}
  });

  // ───────────────────────── MATH · Review Lessons 40–44 ─────────────────────────
  const SRC="Source: Lesson slides · teacher review (Class Diary 09/12/2026)";
  const TEN=(n,color)=>({kind:"tenframe",n,frames:n>10?2:1,color});
  const tens=(n,left=0,color="red")=>({kind:"counters",cols:10,rows:[...Array.from({length:n},()=>[color,10]),...(left?[[color,left]]:[])]});
  const KID="emoji:🧒",line=(n,at,mark)=>({kind:"row",items:Array.from({length:n},(_,i)=>i===at-1?`emoji:${mark}`:KID)});
  const EO=["even","odd"];
  const WB127="Source: Workbook 12-7 · Ordering Three Numbers (homework check, Class Diary 09/12/2026)";
  const G2L=(a,b,c)=>[[a,b,c],[c,b,a],[b,a,c]].map(x=>x.join(", "));
  const LESSONS=[
    math("Lesson 40 · Making Numbers 11 to 20",`${SRC}. Write each number as 10 and some left over.`,[
      vis(fill("l40a","14 is ___ and 4. (This shows 10.)","10"),TEN(14,"black")),
      vis(fill("l40b","14 is 10 and ___. (This shows 4 left over.)","4"),TEN(14,"black"))
    ],"Write each number as 10 and some left over: 14 is 10 and 4.",{readingId:"m40"}),
    math("Lesson 41 · Using Numbers 11 to 20",`${SRC}. This shows 12. Count 10, 11, 12.`,[
      vis(fill("l41a","This shows ___. Count 10, 11, …","12"),TEN(12,"black")),
      vis(fill("l41b","This shows 2 more than 12. Count 10, 11, 12, 13, 14. 2 more than 12 is ___.","14"),TEN(12,"black")),
      vis(fill("l41c","This shows 13. Count 10, 11. 2 fewer than 13 is ___.","11"),TEN(13,"black"))
    ],"Count 10, 11, 12. 2 more than 12 is 14. 2 fewer than 13 is 11.",{readingId:"m41"}),
    math("Lesson 42 · Ordinals Through Twentieth",`${SRC}. Ordinal numbers tell position.`,[
      choice("l42a","Ordinal numbers tell ___.",["position","how many","colors"],"position","🔢"),
      vis(choice("l42b","Count from the left. This girl 👧 is ___ in line.",["1st","6th","10th"],"1st"),line(10,1,"👧")),
      vis(choice("l42c","Count from the left. This boy 👦 is ___ in line.",["6th","5th","7th"],"6th"),line(10,6,"👦"))
    ],"Ordinal numbers tell position: 1st, 2nd, 3rd, 4th, 5th, 6th, 7th, 8th, 9th, 10th. This girl is 1st in line. This boy is 6th in line.",{readingId:"m42"}),
    math("Lesson 43 · Counting by 10s to 100",`${SRC}. A ten-frame stands for one group of ten.`,[
      vis(fill("l43a","One full ten-frame stands for one group of ___.","10"),TEN(10,"black")),
      vis(fill("l43b","Count by 10s: 10, 20, 30, ___","40"),{kind:"table",head:["10","20","30","?"],rows:[["ten","twenty","thirty","?"]]}),
      vis(fill("l43c","___ groups of ten = 40","4"),tens(4,0,"black")),
      select("l43d","40 is read ___.",["forty","fourteen","four"],"forty","🗣️"),
      select("l43e","100 is read ___.",["one hundred","ten","ten hundred"],"one hundred","💯")
    ],"10 ten, 20 twenty, 30 thirty, 40 forty, 50 fifty, 60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 one hundred. 4 groups of ten = 40 (forty).",{readingId:"m43"}),
    math("Lesson 44 · Odd and Even Numbers",`${SRC}. Even numbers make two equal rows. Odd numbers have 1 extra.`,[
      vis(select("l44a","6 makes two equal rows. There are no extras. 6 is ___.",EO,"even"),{kind:"counters",cols:3,rows:[["blue",3],["blue",3]]}),
      vis(select("l44b","7 does not make two equal rows. 7 is ___.",EO,"odd"),{kind:"counters",cols:4,rows:[["blue",3],["blue",4]]}),
      vis(fill("l44c","7 is an odd number. There is ___ extra.","1"),{kind:"counters",cols:4,rows:[["blue",3],["blue",4]]})
    ],"6 is an even number. It makes two equal rows. There are no extras (these cubes match). 7 is an odd number. It does not make two equal rows. There is 1 extra (these cubes don’t match).",{readingId:"m44"})
  ];
  const HW=math("Homework check · Workbook 12-7 · Ordering Three Numbers",`${WB127}. Write the numbers in order from greatest to least.`,[
    fixed("o1","1. 21, 25, 12 → greatest to least",G2L(25,21,12),"25, 21, 12","🔽"),
    fixed("o2","2. 32, 23, 40 → greatest to least",G2L(40,32,23),"40, 32, 23","🔽"),
    fixed("o3","3. 60, 56, 65 → greatest to least",G2L(65,60,56),"65, 60, 56","🔽"),
    fixed("o4","4. 16, 6, 26 → greatest to least",G2L(26,16,6),"26, 16, 6","🔽"),
    fixed("o5","5. 62, 36, 46 → greatest to least",G2L(62,46,36),"62, 46, 36","🔽"),
    fixed("o6","6. 7, 71, 17 → greatest to least",G2L(71,17,7),"71, 17, 7","🔽"),
    fixed("o7","Number Sense 7. Alfonzo’s box has 24 cans. Maria’s box has 33 cans. Lacey’s box has the most cans. How many cans can Lacey’s box have?",["42","33","32","25"],"42","📦")
  ],"Greatest to least: 25, 21, 12 · 40, 32, 23 · 65, 60, 56 · 26, 16, 6 · 62, 46, 36 · 71, 17, 7. Lacey has the most cans, so her box has more than 33: 42.",{readingId:"wb127"});
  const READ=[
    {id:"m40",title:"Lesson 40 · Making Numbers 11 to 20",byline:"Key concept · teacher review 09/12",mode:"reference",images:[IMG("math-l40")],text:"Write each number as 10 and some left over. This shows 10. This shows 4 left over. 14 is 10 and 4."},
    {id:"m41",title:"Lesson 41 · Using Numbers 11 to 20",byline:"Key concept · teacher review 09/12",mode:"reference",images:[IMG("math-l41")],text:"This shows 12. Count 10, 11, 12. This shows 2 more than 12. Count 10, 11, 12, 13, 14. 2 more than 12 is 14.\nThis shows 13. Count 10, 11, 12, 13. This shows 2 fewer than 13. Count 10, 11. 2 fewer than 13 is 11."},
    {id:"m42",title:"Lesson 42 · Ordinals Through Twentieth",byline:"Key concept · teacher review 09/12",mode:"reference",images:[IMG("math-l42")],text:"Ordinal numbers tell position. 1st 2nd 3rd 4th 5th 6th 7th 8th 9th 10th. This girl is 1st in line. This boy is 6th in line."},
    {id:"m43",title:"Lesson 43 · Counting by 10s to 100",byline:"Key concept · teacher review 09/12",mode:"reference",images:[IMG("math-l43")],text:"A ten-frame stands for one group of ten. 10 ten · 20 twenty · 30 thirty · 40 forty · 50 fifty · 60 sixty · 70 seventy · 80 eighty · 90 ninety · 100 one hundred. 10, 20, 30, 40 · 4 groups of ten · 40 forty."},
    {id:"m44",title:"Lesson 44 · Odd and Even Numbers",byline:"Key concept · teacher review 09/12",mode:"reference",images:[IMG("math-l44")],text:"6 is an even number. It makes two equal rows. There are no extras. These cubes match.\n7 is an odd number. It does not make two equal rows. There is 1 extra. These cubes don’t match."}
  ];
  const NOTES=[
    "📅 Class Diary: 09/12/2026",
    "(09/12) Homework check: Workbook 12-7 Ordering Three Numbers — write the numbers in order from greatest to least: 25, 21, 12.",
    "(09/12 · L40) Making Numbers 11 to 20: write each number as 10 and some left over. 14 is 10 and 4.",
    "(09/12 · L41) Using Numbers 11 to 20: 2 more than 12 is 14. 2 fewer than 13 is 11.",
    "(09/12 · L42) Ordinals Through Twentieth: Ordinal numbers tell position. This girl is 1st in line. This boy is 6th in line.",
    "(09/12 · L43) Counting by 10s to 100: a ten-frame stands for one group of ten. 4 groups of ten = 40 (forty).",
    "(09/12 · L44) Odd and Even Numbers: 6 is an even number — it makes two equal rows, no extras. 7 is an odd number — it does not make two equal rows, there is 1 extra.",
    "(09/12) Homework: Review lesson 40 to 44."
  ];
  window.MATH_REVIEW_L40_49=window.MATH_REVIEW_L40_49||{};
  window.MATH_REVIEW_L40_49.d09={cards:LESSONS,readings:READ};
  registerQuiz({
    id:"math-review-lessons-40-44",
    uploadDate:"2026-12-09",
    subjectKey:"math",
    title:"Math – Review Lessons 40–44",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"09/12/2026 · Review · Lessons 40–44 key concepts · Homework check Workbook 12-7",scoreByField:true,
      groups:groupsOf([["Homework check","Workbook 12-7 · Ordering Three Numbers",1],["Numbers 11 to 20","Lessons 40–41",2],["Ordinals","Lesson 42",1],["Counting by 10s","Lesson 43",1],["Odd and even","Lesson 44",1]]),
      questions:[HW,...LESSONS],
      readings:[
        notes("notes-math-0912","Remember — Math",NOTES,"Review Lessons 40–44"),
        {id:"wb127",title:"Ordering Three Numbers",byline:"Workbook 12-7 · Homework check",mode:"reference",images:[IMG("math-wb-12-7")],text:"Write the numbers in order from greatest to least.\n1. 21 · 25 · 12 (example: 25, 21, 12)  2. 32 · 23 · 40  3. 60 · 56 · 65  4. 16 · 6 · 26  5. 62 · 36 · 46  6. 7 · 71 · 17\nNumber Sense — Order the numbers to solve. 7. Alfonzo’s box has 24 cans. Maria’s box has 33 cans. Lacey’s box has the most cans. How many cans can Lacey’s box have? 42 · 33 · 32 · 25"},
        ...READ
      ]}
  });
})();
