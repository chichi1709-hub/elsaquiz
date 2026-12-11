// Quiz 10/12/2026 — Class Diary 10/12/2026 (Language Arts = Unit 2 Test Day 2 → không làm quiz; diary không có link — Read Aloud / Video ở digital platform).
// Science: Unit 2 Module 2 Lesson 2 · Feel Sound (cont.) Communicate p.98 · Read Aloud “The Low-Energy Band” · p.99 · Vocabulary (pitch, vibrate, volume) ·
//   Explain “Sound and Vibration” (Sounds All Around, p.100) · Draw a picture · Make Your Claim p.101. Đáp án lấy từ chữ đỏ trong diary.
// Math: Review Lessons 45–49 (slide key concept từng lesson). Thẻ lesson xuất window.MATH_REVIEW_L40_49.d10 cho bộ “Tổng hợp kiến thức Test 6”.
// Ảnh: web/assets/2026-12-10/ (web/_reference/tao_anh_2026-12-09_10.py).
(()=>{
  const IMG=name=>`assets/2026-12-10/${name}.webp`;
  const S="assets/mascot/academy/science.webp",M="assets/mascot/academy/math.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const vis=(field,visual)=>({...field,visual});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const sci=card(S),math=card(M);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ───────────────────────── SCIENCE · U2M2 Lesson 2 ─────────────────────────
  const VOC=["pitch","vibrate","volume"];
  const SCI_Q=[
    sci("Inquiry Activity · Feel Sound (cont.) · Communicate","Science Book, page 98. Choose the best answer.",[
      choice("c6","6. Did your observations match your prediction? Explain.",["Yes, the yell make a big vibration in our throat and it was easy to feel.","No, the yell made no vibration in our throat.","Yes, the whisper made the biggest vibration."],"Yes, the yell make a big vibration in our throat and it was easy to feel.","🗣️"),
      choice("c7","7. What do you think happens in your throat when you speak to make sound?",["Your throat starts to vibrate.","Your throat stops moving.","Your throat gets cold."],"Your throat starts to vibrate.","🫢"),
      choice("c8","8. How does your voice level affect the vibrations you can feel?",["The louder I talk, the bigger the vibrations and easier it is to feel.","The softer I talk, the bigger the vibrations.","My voice level does not change the vibrations."],"The louder I talk, the bigger the vibrations and easier it is to feel.","🔊")
    ],"6. Yes, the yell make a big vibration in our throat and it was easy to feel. 7. Your throat starts to vibrate. 8. The louder I talk, the bigger the vibrations and easier it is to feel.",{readingId:"p98"}),
    sci("Listen · The Low-Energy Band","Read Aloud: The Low-Energy Band. Read the page. Then answer.",[
      choice("b1","Sarah Richards and her friends were in her ___ practicing.",["garage","classroom","park"],"garage","🏠"),
      choice("b2","They were practicing for their school ___.",["talent show","sports day","picnic"],"talent show","🎤"),
      choice("b3","Luk Sun strummed his ___.",["bass guitar","drum set","keyboard"],"bass guitar","🎸"),
      choice("b4","Sarah kept time on her ___.",["drum set","keyboard","bass guitar"],"drum set","🥁"),
      choice("b5","“I think that we need to be louder,” Keisha said, as she turned up the ___ on the speakers.",["volume","pitch","lights"],"volume","🔊"),
      choice("b6","Keisha was plucking the strings on her guitar when suddenly the ___ went out.",["electricity","water","sun"],"electricity","⚡"),
      choice("b7","Who said, “Oh no, my keyboard doesn’t work without electricity!”?",["Mateo","Keisha","Luk Sun"],"Mateo","🎹")
    ],"Sarah Richards and her friends were in her garage practicing for their school talent show. Luk Sun strummed his bass guitar while Sarah kept time on her drum set. Keisha turned up the volume on the speakers. The electricity went out. Mateo: “My keyboard doesn’t work without electricity!”",{readingId:"band"}),
    sci("The Low-Energy Band · Science Book page 99","Complete the questions on page 99.",[
      select("q9","9. Sound comes from ___.",["vibrations","electricity","speakers"],"vibrations","〰️"),
      choice("q10","10. How are the kids able to make music without electricity? Explain.",["They used objects found inside the house to make sounds.","They waited for the electricity to come back.","They turned up the volume on the speakers."],"They used objects found inside the house to make sounds.","🧹")
    ],"9. Sound comes from vibrations. 10. They used objects found inside the house to make sounds.",{readingId:"p99"}),
    sci("Vocabulary","Which word matches the meaning?",[
      select("v1","how high or low a sound is",VOC,"pitch","🎵"),
      select("v2","to move back and forth",VOC,"vibrate","〰️"),
      select("v3","how loud or soft a sound is",VOC,"volume","🔊")
    ],"pitch: how high or low a sound is · vibrate: to move back and forth · volume: how loud or soft a sound is.",{readingId:"vocab"}),
    sci("Explain · Sound and Vibration · Sounds All Around","Student Book, page 100. Read the text. Then fill in the missing word.",[
      choice("s1","When you are quiet, put your fingertips on the front of your throat. You will feel ___.",["stillness","a big vibration","cold"],"stillness","🤫"),
      choice("s2","Then say your name aloud. You will feel a slight ___ on your fingertips when you speak.",["movement","stillness","sound wave"],"movement","☝️"),
      choice("s3","Your vocal chords ___ when you speak.",["vibrate","stop","sleep"],"vibrate","🗣️"),
      choice("s4","Vibrate means to move back and forth in quick ___.",["motions","colors","words"],"motions","↔️"),
      choice("s5","Sound is a form of ___ that comes from objects that vibrate.",["energy","matter","light"],"energy","⚡"),
      choice("s6","All objects are made of ___. Sound can travel through all kinds of it.",["matter","energy","paint"],"matter","🧱"),
      choice("s7","“The sound of your voice starts in your ___.”",["throat","ears","hands"],"throat","🫢"),
      choice("s8","A vibration is when something moves ___.",["back and forth","up a hill","very slowly"],"back and forth","〰️")
    ],"When you are quiet you feel stillness; when you say your name you feel a slight movement. Your vocal chords vibrate when you speak. Vibrate means to move back and forth in quick motions. Sound is a form of energy that comes from objects that vibrate. All objects are made of matter. The sound of your voice starts in your throat. A vibration is when something moves back and forth.",{readingId:"around"}),
    sci("Draw a picture","Draw a picture of something that vibrates to make sound. Circle the part of the object that makes sound. Answers will vary.",[
      free("draw","Something that vibrates to make sound — and the part that makes sound:","✏️")
    ],"Answers will vary. Example from this lesson: guitar strings vibrate to make sound.",{readingId:"draw"}),
    sci("Make Your Claim · Science Book page 101","What causes sound and vibration?",[
      multi("claim","Circle the claim or claims you agree with. We circled both claims. Choose 2.",["Sound makes materials vibrate.","Vibrating materials make sound.","Sound needs electricity."],["Sound makes materials vibrate.","Vibrating materials make sound."],"⭕"),
      choice("ev1","Evidence: When the speaker made a sound, it caused the ___ to vibrate.",["paint","guitar","throat"],"paint","🎨"),
      choice("ev2","Evidence: Guitar ___ vibrate to make sound.",["strings","stickers","cases"],"strings","🎸")
    ],"Claims: Sound makes materials vibrate. Vibrating materials make sound. Evidence: When the speaker made a sound, it caused the paint to vibrate. Guitar strings vibrate to make sound.",{readingId:"claim"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-10-science",
    uploadDate:"2026-12-10",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"10/12/2026 · Unit 2 Module 2 · Lesson 2 · Feel Sound (cont.) · The Low-Energy Band · Sound and Vibration · Make Your Claim",scoreByField:true,
      groups:groupsOf([["Inquiry Activity","Feel Sound · Communicate · page 98",1],["Read Aloud","The Low-Energy Band · page 99",2],["Vocabulary","pitch · vibrate · volume",1],["Explain","Sound and Vibration · page 100",2],["Make Your Claim","page 101",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-1012","Remember — Science",[
          "📅 Class Diary: 10/12/2026",
          "(10/12) Inquiry Activity: Feel Sound (cont.) — Communicate (Science Book, page 98): Your throat starts to vibrate. The louder I talk, the bigger the vibrations and easier it is to feel.",
          "(10/12) Read Aloud: The Low-Energy Band. Sound comes from vibrations. The kids used objects found inside the house to make sounds.",
          "pitch: how high or low a sound is",
          "vibrate: to move back and forth",
          "volume: how loud or soft a sound is",
          "(10/12) Explain: Sound and Vibration (Student Book, page 100). A vibration is when something moves back and forth. When you talk, you can feel vibrations in your throat. You feel your vocal cords vibrate.",
          "(10/12) Make Your Claim: What causes sound and vibration? Sound makes materials vibrate. Vibrating materials make sound.",
          "(10/12) Evidence: When the speaker made a sound, it caused the paint to vibrate. Guitar strings vibrate to make sound.",
          "(10/12) Homework: Review Vocabulary. Reread the story “Sound All Around” on the digital platform."
        ],"Unit 2 Module 2 · Lesson 2"),
        {id:"p98",title:"Feel Sound · Communicate",byline:"Science Book · page 98",mode:"reference",images:[IMG("sci-p98")],text:"6. Did your observations match your prediction? Explain.\n7. What do you think happens in your throat when you speak to make sound?\n8. How does your voice level affect the vibrations you can feel?"},
        {id:"band",title:"The Low-Energy Band",byline:"Read Aloud · digital platform · Class Diary 10/12",mode:"reference",images:[IMG("sci-band")],text:"Sarah Richards and her friends were in her garage practicing for their school talent show. Luk Sun strummed his bass guitar while Sarah kept time on her drum set.\n“I think that we need to be louder,” Keisha said, as she turned up the volume on the speakers. She was plucking the strings on her guitar when suddenly the electricity went out.\n“Oh no,” groaned Mateo, “my keyboard doesn’t work without electricity!”"},
        {id:"p99",title:"The Low-Energy Band · questions",byline:"Science Book · page 99",mode:"reference",images:[IMG("sci-p99")],text:"9. Sound comes from ___.\n10. How are the kids able to make music without electricity? Explain."},
        {id:"vocab",title:"Vocabulary",byline:"Lesson 2 · Class Diary 10/12",mode:"reference",images:[IMG("sci-pitch"),IMG("sci-vibrate-volume")],text:"pitch: how high or low a sound is\nvibrate: to move back and forth\nvolume: how loud or soft a sound is"},
        {id:"around",title:"Sounds All Around · Sounds Are Vibrations",byline:"Explain: Sound and Vibration · Student Book page 100",mode:"reference",images:[IMG("sci-sounds-around"),IMG("sci-vibration-text")],text:"When you are quiet, put your fingertips on the front of your throat. You will feel stillness. Then say your name aloud. You will feel a slight movement on your fingertips when you speak. Your vocal chords vibrate when you speak. Vibrate means to move back and forth in quick motions. Sound is a form of energy that comes from objects that vibrate. All objects are made of matter. Sound can travel through all kinds of matter.\n“The sound of your voice starts in your throat.”\nA vibration is when something moves back and forth. When you talk, you can feel vibrations in your throat. You feel your vocal cords vibrate.\nVideo on the digital platform: Sound Waves."},
        {id:"draw",title:"Draw a picture",byline:"Lesson 2 · Class Diary 10/12",mode:"reference",images:[IMG("sci-draw")],text:"1. Draw a picture of something that vibrates to make sound. Circle the part of the object that makes sound."},
        {id:"claim",title:"Make Your Claim",byline:"Science Book · page 101",mode:"reference",images:[IMG("sci-claim")],text:"What causes sound and vibration? Circle the claim or claims you agree with.\nClaim: Sound makes materials vibrate. · Claim: Vibrating materials make sound.\nAdd evidence from this lesson to support your claim. Evidence: I chose this claim because…\nDiscuss your reasoning as a class. Talk About It: How does your evidence support your claim?"}
      ]}
  });

  // ───────────────────────── MATH · Review Lessons 45–49 ─────────────────────────
  const SRC="Source: Lesson slides · teacher review (Class Diary 10/12/2026)";
  const tens=(n,left=0,color="black")=>({kind:"counters",cols:10,rows:[...Array.from({length:n},()=>[color,10]),...(left?[[color,left]]:[])]});
  const TO=(t,o)=>({kind:"table",head:["Tens","Ones"],rows:[[String(t),String(o)]]});
  const chart=(from,ask,hi)=>({kind:"row",items:Array.from({length:10},(_,i)=>from+i===ask?"?":`text:${from+i}`)});
  const LESSONS=[
    math("Lesson 45 · Counting with Groups of 10 and Leftovers",`${SRC}. Count by 10s, then count on: 10, 20, 30, 31, 32, 33.`,[
      vis(fill("l45a","___ groups of 10","3"),tens(3,3)),
      vis(fill("l45b","___ left over","3"),tens(3,3)),
      vis(fill("l45c","___ in all","33"),tens(3,3))
    ],"10, 20, 30, 31, 32, 33: 3 groups of 10 and 3 left over. 33 in all.",{readingId:"m45"}),
    math("Lesson 46 · Tens and Ones",`${SRC}. The chart shows 3 tens and 4 ones.`,[
      vis(fill("l46a","3 tens is ___","30"),TO(3,4)),
      vis(fill("l46b","4 ones is ___","4"),TO(3,4)),
      fill("l46c","30 + 4 = ___","34","➕"),
      fill("l46d","34 is the same as ___ tens and 4 ones.","3","🧱")
    ],"3 tens is 30. 4 ones is 4. 30 + 4 = 34. 34 is the same as 3 tens and 4 ones.",{readingId:"m46"}),
    math("Lesson 47 · Expanded Form",`${SRC}. Two-digit numbers are made up of tens and ones. 27 is a two-digit number.`,[
      choice("l47a","Two-digit numbers are made up of ___.",["tens and ones","ones only","hundreds"],"tens and ones","🔢"),
      vis(fill("l47b","27: ___ is in the tens column.","2"),TO(2,7)),
      vis(fill("l47c","2 tens + 7 ones = ___","27"),TO(2,7))
    ],"27 is a two-digit number. 2 is in the tens column. 7 is in the ones column. 2 tens + 7 ones = 27.",{readingId:"m47"}),
    math("Lesson 48 · Before, After, and Between",`${SRC}. First find 34 on the chart.`,[
      vis(fill("l48a","Look to the left of 34 to find the number that comes before it. ___ comes before 34.","33"),chart(31,33)),
      vis(fill("l48b","Look to the right of 34. ___ comes after 34.","35"),chart(31,35)),
      vis(fill("l48c","___ comes between 33 and 35.","34"),chart(31,34))
    ],"33 comes before 34 (look to the left). 35 comes after 34 (look to the right). 34 comes between 33 and 35.",{readingId:"m48"}),
    math("Lesson 49 · Ordering Three Numbers",`${SRC}. The number line can help you put numbers in order.`,[
      fixed("l49a","Show 27, 14, 38 from least to greatest.",["14, 27, 38","38, 27, 14","27, 14, 38"],"14, 27, 38","📏"),
      vis(choice("l49b","On the number line, which number is the greatest?",["38","27","14"],"38"),{kind:"row",items:["text:27","text:14","text:38"]})
    ],"The number line can help you put numbers in order: 14 (least), 27, 38 (greatest).",{readingId:"m49"})
  ];
  const READ=[
    {id:"m45",title:"Lesson 45 · Counting with Groups of 10 and Leftovers",byline:"Key concept · teacher review 10/12",mode:"reference",images:[IMG("math-l45")],text:"10, 20, 31, 32, 33 … 3 groups of 10 · 3 left over · 33 in all."},
    {id:"m46",title:"Lesson 46 · Tens and Ones",byline:"Key concept · teacher review 10/12",mode:"reference",images:[IMG("math-l46")],text:"The chart shows 3 tens 4 ones. 3 tens is 30. 4 ones is 4. 30 + 4 = 34. 34 is the same as 3 tens and 4 ones."},
    {id:"m47",title:"Lesson 47 · Expanded Form",byline:"Key concept · teacher review 10/12",mode:"reference",images:[IMG("math-l47")],text:"Two-digit numbers are made up of tens and ones. 27 is a two-digit number. 2 is in the tens column. 7 is in the ones column. 2 tens + 7 ones = 27."},
    {id:"m48",title:"Lesson 48 · Before, After, and Between",byline:"Key concept · teacher review 10/12",mode:"reference",images:[IMG("math-l48")],text:"First find 34 on the chart. Look to the left of 34 to find the number that comes before it: 33 comes before 34. Look to the right of 34: 35 comes after 34. 34 comes between 33 and 35."},
    {id:"m49",title:"Lesson 49 · Ordering Three Numbers",byline:"Key concept · teacher review 10/12",mode:"reference",images:[IMG("math-l49")],text:"The number line can help you put numbers in order. Show 27, 14, 38 from least to greatest: 14, 27, 38."}
  ];
  window.MATH_REVIEW_L40_49=window.MATH_REVIEW_L40_49||{};
  window.MATH_REVIEW_L40_49.d10={cards:LESSONS,readings:READ};
  registerQuiz({
    id:"math-review-lessons-45-49",
    uploadDate:"2026-12-10",
    subjectKey:"math",
    title:"Math – Review Lessons 45–49",
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle:"10/12/2026 · Review · Lessons 45–49 key concepts · Test in the next lesson",scoreByField:true,
      groups:groupsOf([["Groups of 10 and leftovers","Lesson 45",1],["Tens and ones","Lessons 46–47",2],["Before, after, between","Lesson 48",1],["Ordering three numbers","Lesson 49",1]]),
      questions:LESSONS,
      readings:[
        notes("notes-math-1012","Remember — Math",[
          "📅 Class Diary: 10/12/2026",
          "(10/12 · L45) Counting with Groups of 10 and Leftovers: 3 groups of 10 and 3 left over — 33 in all.",
          "(10/12 · L46) Tens and Ones: 3 tens is 30, 4 ones is 4, 30 + 4 = 34. 34 is the same as 3 tens and 4 ones.",
          "(10/12 · L47) Expanded Form: Two-digit numbers are made up of tens and ones. 27: 2 is in the tens column, 7 is in the ones column. 2 tens + 7 ones = 27.",
          "(10/12 · L48) Before, After, and Between: first find 34 on the chart. 33 comes before 34 (look to the left). 35 comes after 34 (look to the right). 34 comes between 33 and 35.",
          "(10/12 · L49) Ordering Three Numbers: the number line can help you put numbers in order. 14, 27, 38 from least to greatest.",
          "(10/12) Homework: Review lesson 40 to 49 for the test in the next lesson."
        ],"Review Lessons 45–49"),
        ...READ
      ]}
  });
})();
