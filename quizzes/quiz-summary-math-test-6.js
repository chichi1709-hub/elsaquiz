// TỔNG HỢP KIẾN THỨC — Math Test 6 (sau Test 5 ngày 11/11): Lessons 40–45 + Close Reading Math Review (Class Diary 12/11–27/11/2026).
// Nhóm "Tổng hợp kiến thức Test 6". Một dạng “Practice Test - Part 1…n” (quy tắc 16/11):
//   Part 1 = Practice Sheet — dạng linh động kiểu phiếu bài tập (feedback-math-flexible-quiz), số liệu lấy y Workbook/slide trong diary;
//   Part 2…n = PICK các thẻ chính của bài Math theo ngày (có ảnh Workbook/slide, ghi Source). Link Bonus (nếu có) chia đều.
// Diary Math mới trước Test 6: thêm id vào SOURCES + dòng PICK, thêm câu vào SHEET nếu có dạng mới. Sau Test 6 → bộ mới (Test 7).
(()=>{
  const M="assets/mascot/academy/math.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const vis=(field,visual)=>({...field,visual});
  const math=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:M,layout:"icon-activity",fields,explain,...extra});
  const TEN=(n,color)=>({kind:"tenframe",n,frames:n>10?2:1,color});
  const tens=(n,left=0,color="yellow")=>({kind:"counters",cols:10,rows:[...Array.from({length:n},()=>[color,10]),...(left?[[color,left]]:[])]});
  const KID="emoji:🧒",line=(n,at,mark)=>({kind:"row",items:Array.from({length:n},(_,i)=>i===at-1?`emoji:${mark}`:KID)});
  const EO=["even","odd"];
  const SOURCES=["math-lesson-40-numbers-11-20","math-lesson-41-using-numbers-11-20","math-lesson-42-ordinals","math-lesson-43-44-tens-even-odd","math-lesson-45-groups-of-ten","math-review-2026-11-27-close-reading"];
  const SRC="Source: Lessons 40–45 slides and Workbook pages 10-1, 10-2, 10-6, 10-7, 10-8 (Class Diary 12/11–27/11/2026) · new question types";
  const SHEET=[
    math("Practice Sheet · Numbers 11 to 20 (Lessons 40–41)",SRC,[
      vis(fill("is13","13 is 10 and ___.","3"),TEN(13,"red")),
      vis(fill("is18","Count. 18 is 10 and ___.","8"),TEN(18,"yellow")),
      vis(fill("more16","1 more than 15 is ___.","16"),TEN(15,"yellow")),
      vis(fill("fewer13","2 fewer than 15 is ___.","13"),TEN(15,"yellow")),
      {id:"show19",label:"Show 19: one group of 10 and 9 more.",type:"tapframe",cols:5,cells:20,frames:2,answer:19,color:"red"}
    ],"13 is 10 and 3 · 18 is 10 and 8 · 1 more than 15 is 16 · 2 fewer than 15 is 13 · 19 = 10 and 9."),
    math("Practice Sheet · Ordinals (Lesson 42)",SRC,[
      vis(choice("pos7","Count from the left. The child with the cap 🧢 is ___ in line.",["7th","6th","8th"],"7th"),line(10,7,"🧢")),
      vis(choice("pos15","The star ⭐ is ___ in line.",["15th","14th","16th"],"15th"),line(16,15,"⭐")),
      select("w12","twelfth = ___",["12th","20th","2nd"],"12th","🔢"),
      choice("next","What comes next? 17th, 18th, 19th, ___",["20th","21st","10th"],"20th","➡️")
    ],"Count from the left: the cap is 7th, the star is 15th. twelfth = 12th. 17th, 18th, 19th, 20th."),
    math("Practice Sheet · Counting by 10s (Lesson 43)",SRC,[
      vis(fill("t3","3 tens = ___","30"),tens(3)),
      vis(fill("t7","7 tens = ___","70"),tens(7)),
      vis(fill("tnext","Count by 10s: 50, 60, ?, 80","70"),{kind:"table",head:["50","60","?","80"],rows:[["fifty","sixty","?","eighty"]]}),
      select("w80","80 is read ___.",["eighty","eighteen","eight"],"eighty","🗣️")
    ],"3 tens = 30 · 7 tens = 70 · 50, 60, 70, 80 · 80 is eighty."),
    math("Practice Sheet · Even and odd (Lesson 44)",SRC,[
      vis(select("e10","Even or odd?",EO,"even"),TEN(10,"red")),
      vis(select("e5","Even or odd?",EO,"odd"),{kind:"counters",cols:5,rows:[["blue",3],["blue",2]]}),
      select("e24","24 ends with 4. 24 is ___.",EO,"even","🔢"),
      select("e31","31 ends with 1. 31 is ___.",EO,"odd","🔢"),
      {id:"pair6",label:"Show 6 counters in pairs.",type:"tapframe",cols:2,cells:10,answer:6,color:"red"}
    ],"10 is even: all the counters are in pairs. 5 is odd: one counter is not in a pair. Even numbers end with 2, 4, 6, 8, or 0 (24). Odd numbers end with 1, 3, 5, 7, or 9 (31)."),
    math("Practice Sheet · Groups of 10 and left over (Lesson 45)",SRC,[
      vis(fill("g27","How many groups of 10?","2"),tens(2,7,"purple")),
      vis(fill("l27","How many left over?","7"),tens(2,7,"purple")),
      vis(fill("g31","How many groups of 10?","3"),tens(3,1,"purple")),
      vis(fill("l31","How many left over?","1"),tens(3,1,"purple")),
      {id:"show24",label:"Show 24: 2 groups of 10 and 4 left over.",type:"tapframe",cols:10,cells:30,answer:24,color:"purple"}
    ],"27 is 2 groups of 10 and 7 left over. 31 is 3 groups of 10 and 1 left over. 24 = 2 groups of 10 and 4 left over.")
  ];
  const T40="Numbers 11 to 20",T42="Ordinals",T43="Count by 10s · even and odd",T45="Groups of 10";
  const PICK=[
    ["math-lesson-40-numbers-11-20",/^Lesson 40 · Numbers 11 through 20 have names/,null,T40],
    ["math-lesson-40-numbers-11-20",/^Lesson 40 · One group of 10/,["c17","is17","left","groups","make"],T40],
    ["math-lesson-41-using-numbers-11-20",/^Homework check · Making Numbers/,["h12","h18","h14","h13","h15"],T40],
    ["math-lesson-41-using-numbers-11-20",/^Lesson 41 · More than and fewer than 15/,null,T40],
    ["math-lesson-42-ordinals",/^Homework check · Using Numbers 11 to 20/,null,T40],
    ["math-lesson-42-ordinals",/^Lesson 42 · Numbers can tell position/,null,T42],
    ["math-lesson-42-ordinals",/^Lesson 42 · Who is in line\?/,["cap6","crown9","girl17","tap11"],T42],
    ["math-review-2026-11-27-close-reading",/^Workbook 10-7/,null,T42],
    ["math-lesson-43-44-tens-even-odd",/^Lesson 43 · Let’s count by 10s/,null,T43],
    ["math-review-2026-11-27-close-reading",/^Workbook 10-6/,null,T43],
    ["math-lesson-43-44-tens-even-odd",/^Lesson 44 · Even and odd/,null,T43],
    ["math-lesson-45-groups-of-ten",/^Homework check · Odd and Even/,null,T43],
    ["math-lesson-45-groups-of-ten",/^Lesson 45 · Groups of 10 and left over/,null,T45],
    ["math-lesson-45-groups-of-ten",/^Lesson 45 · Make groups of 10/,null,T45]
  ];
  window.buildPracticeSummary({
    key:"weekly-math-test-6",label:"Tổng hợp kiến thức Test 6",subjectKey:"math",idPrefix:"math-test-6",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6"},
    sources:SOURCES,pick:PICK,
    sub:"Test 6 · Lessons 40–45 · Workbook pages and lesson slides",
    notesTitle:"Remember — Math Test 6",linkByline:"Links from the Class Diaries (Math)",
    test:{cards:SHEET,subtitle:"Practice Sheet · new question types",groups:[["Numbers 11 to 20","Lessons 40–41 · ten-frames",1],["Ordinals","Lesson 42 · who is in line?",1],["Counting by 10s","Lesson 43 · tens",1],["Even and odd","Lesson 44 · pairs",1],["Groups of 10 and left over","Lesson 45",1]]}
  });
})();
