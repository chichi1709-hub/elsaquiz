// TỔNG HỢP KIẾN THỨC — Science Unit 2 Module 2 · Lesson 2: Sound (Class Diary 08/12–17/12/2026).
// User 23/12: "Đọc toàn bộ file tôi upload hôm nay, check kĩ và tạo 1 bài quiz tổng hợp cho science Unit 2 module 2 lesson 2".
// Nguồn: 08/12 (Science Probe, Paint, Feel Sound, game Sound vibrations) · 10/12 (Communicate, The Low-Energy Band, vocab, Sounds All Around, Make Your Claim) ·
//   11/12 (Close Reading Pitch and Volume p.102–103, Instruments p.104–105) · 15/12 (Instruments record data, Make Vibrations p.108–109, game Sound, pitch, volume) ·
//   17/12 (Megaphones p.106, Sound Engineer p.107, Lesson 2 Review p.110–111).
//   18/12, 22/12 “STEM Module Project” = Design a Seed That Travels (Module: Plant Parents and Their Offspring) — không thuộc kiến thức Sound → không đưa vào.
// Nhóm "Tổng hợp kiến thức Lesson 2", tập "Unit 2 Module 2". Một dạng “Practice Test - Part 1…n”:
//   Part 1 = Key concepts cả lesson · Part 2…n = PICK các thẻ chính của bài ngày · Part cuối (extra) = 2 game homework (08/12, 15/12) đủ câu + đủ link.
(()=>{
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const d=day=>`class-diary-2026-12-${day}-science`;
  const SOURCES=[d("08"),d("10"),d("11"),d(15),d(17)];
  const VOC=["pitch","vibrate","volume","waves"];
  const CLAIMS=["Sound makes materials vibrate.","Vibrating materials make sound."];
  const SUMM="We can hear sound and we can see sound when sound waves make materials vibrate.";
  const A=name=>`assets/sci-u2m2-l2/${name}.webp`;
  const KEY=[
    sci("Lesson 2 · Sound","Choose the answer.",[
      choice("title","In Lesson 2 we felt our throat vibrate, watched paint move on a speaker, listened to a cymbal, a violin and a xylophone, and strummed rubber bands. So Lesson 2 is called ___.",["Sound","Animal Communication","Light"],"Sound","🔊"),
      choice("paint","Discover the phenomenon: What is making the paint move?",["the vibration from the speaker","the wind","a paintbrush"],"the vibration from the speaker","🎨"),
      choice("hector","Science Probe: Hector has the best idea. “I think sound can make materials vibrate and vibrating materials can make ___.”",["sounds","light","colors"],"sounds","🤔")
    ],"Lesson 2: Sound. The vibration from the speaker is making the paint move. Hector: I think sound can make materials vibrate and vibrating materials can make sounds."),
    {...sci("Vocabulary","pitch · vibrate · volume · waves",[
      select("v1","how high or low a sound is",VOC,"pitch","🎵"),
      select("v2","to move back and forth",VOC,"vibrate","〰️"),
      select("v3","how loud or soft a sound is",VOC,"volume","🔊"),
      select("v4","movements up and down or back and forth",VOC,"waves","🌊")
    ],"pitch: how high or low a sound is · vibrate: to move back and forth · volume: how loud or soft a sound is · waves: movements up and down or back and forth."),wordBank:VOC},
    sci("Pitch and Volume","Close Reading · Science Book pages 102 and 103.",[
      pic(choice("fast","Fast vibrations cause ___ pitched sounds.",["high","low","soft"],"high","⚡"),A("p102")),
      choice("slow","The slower the vibrations, the ___ the sound.",["lower","higher","louder"],"lower","🐢"),
      choice("large","Large vibrations cause ___ sounds.",["loud","soft","high"],"loud","🥁"),
      choice("small","Small vibrations cause ___ sounds.",["soft","loud","fast"],"soft","🤫"),
      pic(choice("travel","Sound waves are vibrations that ___.",["travel through things","stay in one place","make light"],"travel through things","➡️"),A("p103")),
      choice("see","Can you see sound waves?",["No. You can’t see sound waves.","Yes. Sound waves are blue lines."],"No. You can’t see sound waves.","👀")
    ],"Fast vibrations cause high pitched sounds. The slower the vibrations, the lower the sound. Large vibrations cause loud sounds. Small vibrations cause soft sounds. Sound waves are vibrations that travel through things. You can’t see sound waves."),
    sci("Feel Sound","Inquiry Activity · Science Book pages 96–98.",[
      choice("yell","When is it easiest to feel the vibration in your throat?",["when we yell","when we whisper","when we talk"],"when we yell","📢"),
      choice("louder","How does your voice level affect the vibrations you can feel?",["The louder I talk, the bigger the vibrations and easier it is to feel.","The softer I talk, the bigger the vibrations."],"The louder I talk, the bigger the vibrations and easier it is to feel.","🔊"),
      choice("throat","“The sound of your voice starts in your ___.”",["throat","ears","hands"],"throat","🫢")
    ],"It is easiest to feel the vibration when we yell. The louder I talk, the bigger the vibrations and easier it is to feel. The sound of your voice starts in your throat — your vocal cords vibrate."),
    sci("Instruments and rubber bands","Inquiry Activities: Instruments (pages 104–105) · Make Vibrations (pages 108–109).",[
      choice("softsound","Instruments: What type of vibration causes a soft sound?",["a small vibration","a big vibration","no vibration"],"a small vibration","🎻"),
      multi("parts","What vibrated? Choose 3.",["the pan of the cymbal","the strings of the violin","the bars of the xylophone","the case of the violin"],["the pan of the cymbal","the strings of the violin","the bars of the xylophone"],"🎼"),
      choice("short","Make Vibrations: The short rubber band had a ___ pitch and a faster vibration.",["high","low"],"high","🎵"),
      choice("long","The long rubber band had a ___ pitch and a slower vibration.",["low","high"],"low","🎵")
    ],"A small vibration causes a soft sound. The pan of the cymbal, the strings of the violin and the bars of the xylophone vibrated. Short rubber band: high pitch, faster vibration. Long rubber band: low pitch, slower vibration. The shorter and tighter rubber band has a higher pitch."),
    sci("Make Your Claim · Lesson 2 Review","Science Book pages 101, 110 and 111.",[
      multi("claims","What causes sound and vibration? We circled both claims. Choose 2.",[...CLAIMS,"Sound needs electricity."],CLAIMS,"⭕"),
      choice("guitar","Evidence: Guitar ___ vibrate to make sound.",["strings","stickers","cases"],"strings","🎸"),
      choice("summ","Summarize It: We can’t see sound. How do we know it is there?",[SUMM,"We know it is there because sound is a color."],SUMM,"📝"),
      fixed("struct","The structure of an object affects the sound it can make. True or false?",["true","false"],"true","✔️")
    ],"Claims: Sound makes materials vibrate. Vibrating materials make sound. Guitar strings vibrate to make sound. Summarize It: "+SUMM+" The structure of an object affects the sound it can make: true."),
    sci("Using sound","The Low-Energy Band · Megaphones · Sound Engineer.",[
      choice("band","The Low-Energy Band: How are the kids able to make music without electricity?",["They used objects found inside the house to make sounds.","They waited for the electricity to come back."],"They used objects found inside the house to make sounds.","🧹"),
      choice("mega","Megaphones make voices ___ and send sound in one direction.",["louder","softer","higher"],"louder","📣"),
      choice("eng","Sound engineers can change the ___ of sounds to make them more interesting.",["pitch and volume","color and size"],"pitch and volume","🎧")
    ],"The kids used objects found inside the house to make sounds. Megaphones make voices louder. They also send sound in one direction. Sound engineers can change the pitch and volume of sounds.")
  ];
  // Part cuối (extra): 2 game homework, đủ câu + đủ link.
  const V=(window.SCI_GAMES_0812||{}).vibrations,P=(window.SCI_GAMES_1512||{}).pitch;
  const HW_CARDS=[
    ...(V?[sci("Homework game 08/12 · Sound vibrations","Game (Wordwall): Does it make a sound when vibrating? Look at the picture from the game.",
      V.rows.map((r,i)=>pic(select(`sv${i}`,r.thing,V.choices,r.answer,"🎈"),r.img)),V.rows.map(r=>`${r.thing}: ${r.answer}`).join(" · "))]:[]),
    ...(P?[sci("Homework game 15/12 · Sound, pitch, volume","Game (Wordwall): Is the sound high pitch or low pitch? Loud or soft?",
      P.rows.map((r,i)=>select(`sp${i}`,r.q,r.choices,r.answer,r.icon)),P.rows.map(r=>`${r.q.replace("…","")} ${r.answer.toLowerCase()}`).join(" · "))]:[])
  ];
  const HW={subtitle:"Homework games 08/12 · 15/12",links:[V&&V.url,P&&P.url].filter(Boolean),cards:HW_CARDS,
    groups:[...(V?[["Homework game 08/12","Sound vibrations · 7 pictures",1]]:[]),...(P?[["Homework game 15/12","Sound, pitch, volume · 10 questions",1]]:[])]};
  const T1="Sound and vibrations",T2="Pitch and volume",T3="Using sound";
  const PICK=[
    [d("08"),/^Science Probe/,null,T1],
    [d("08"),/^Discover the phenomenon/,null,T1],
    [d("08"),/^Inquiry Activity · Feel Sound/,null,T1],
    [d(10),/^Inquiry Activity · Feel Sound \(cont\.\)/,null,T1],
    [d(10),/^Listen · The Low-Energy Band/,null,T3],
    [d(10),/^The Low-Energy Band · Science Book page 99/,null,T3],
    [d(10),/^Vocabulary/,null,T2],
    [d(10),/^Explain · Sound and Vibration/,null,T1],
    [d(10),/^Make Your Claim/,null,T1],
    [d(11),/^Close Reading · Pitch and Volume/,null,T2],
    [d(11),/^Close Reading · Sound Waves/,null,T2],
    [d(11),/^Inquiry Activity · Instruments/,null,T2],
    [d(15),/^Inquiry Activity · Instruments · Record data/,null,T2],
    [d(15),/^Inquiry Activity · Make Vibrations/,null,T2],
    [d(17),/^Elaborate · Megaphones/,null,T3],
    [d(17),/^STEM Connection/,null,T3],
    [d(17),/^Lesson 2 Review/,null,T1]
  ];
  window.buildPracticeSummary({
    key:"weekly-sci-u2m2-l2",label:"Tổng hợp kiến thức Lesson 2",set:"Unit 2 Module 2",subjectKey:"science",idPrefix:"sci-u2m2-l2",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff"},
    sources:SOURCES,pick:PICK,extra:HW_CARDS.length?[HW]:[],
    sub:"Unit 2 Module 2 · Lesson 2: Sound · All knowledge of the lesson",
    notesTitle:"Remember — Science Module 2 · Lesson 2",linkByline:"Links from the Class Diaries of Lesson 2",
    test:{cards:KEY,subtitle:"Key concepts",groups:[["Lesson 2 · Sound","phenomenon · Science Probe",1],["Vocabulary","pitch · vibrate · volume · waves",1],["Pitch and Volume","vibrations · sound waves",1],["Feel Sound","throat · voice level",1],["Instruments and rubber bands","Instruments · Make Vibrations",1],["Make Your Claim · Review","claims · Summarize It",1],["Using sound","band · megaphones · sound engineer",1]]}
  });
})();
