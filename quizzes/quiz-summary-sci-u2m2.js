// TỔNG HỢP KIẾN THỨC — Science Unit 2 Module 2: Communication (CẢ MODULE, Class Diary 17/11 → 24/12/2026).
// 25/12/2026 (user: "tổng hợp class diary ngày 24 theo file 261224 và tạo bài quiz tổng hợp cho môn Science unit 2 module 2"):
//   nhóm "Tổng hợp kiến thức Module 2" (KEY weekly-sci-u2m2-test, theo tiền lệ Module 1 = weekly-sci-u2m1-test), tập "Unit 2 Module 2"
//   (cùng tập với bộ Lesson 1 và Lesson 2). Một dạng "Practice Test - Part n":
//   Part 1 = Key concepts cả Module (Module Opener/Wrap-Up con ếch, Lesson 1 Animal Communication, Energy, Lesson 2 Sound, Vocabulary, Pitch and Volume,
//            STEM Module Project “Design a Seed That Travels” — làm 18/12, 22/12, thuyết trình 24/12);
//   Part 2…n = PICK thẻ chính của các bài Science theo ngày (Lesson 1 + Lesson 2 + 24/12), xáo trộn, ≤ 30 ý/Part;
//   2 Part cuối (extra) = đủ game homework của Module: Lesson 1 (Wordwall How Animals Communicate + Animal Talk!) · Lesson 2 (Sound vibrations + Sound, pitch, volume).
// Script phải nằm SAU summary-builder.js, các file ngày (11/17 → 12/24) và đặt CUỐI nhóm summary trong index.html (Science hiện đầu tab Tổng hợp).
(()=>{
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const n=day=>`class-diary-2026-11-${day}-science`,d=day=>`class-diary-2026-12-${day}-science`;
  const SOURCES=[n(17),n(25),n(26),n(27),d("03"),d("08"),d(10),d(11),d(15),d(17),d(24)];
  const FROG="A frog is making a sound. It is using its throat to croak.";
  const AC_EQ="How do animals communicate?",SUMM1="Animals can communicate what they need, or for help and protection.";
  const CLAIMS=["Sound makes materials vibrate.","Vibrating materials make sound."];
  const VOC=["communicate","sound","vibrate","volume","pitch","waves"],WAYS=["air","water","animals"];
  const A=name=>`assets/sci-u2m2-l2/${name}.webp`,P3=name=>`assets/2026-12-03/${name}.webp`,P24=name=>`assets/2026-12-24/${name}.webp`;

  // ───── Part 1 · Key concepts cả Module (≤ 30 ý) ─────
  const KEY=[
    sci("Module Opener and Module Wrap-Up · the frog","Science Book, page 115. What do you think this frog is doing?",[
      pic(choice("frog","Rediscover the Phenomenon: What do you think this frog is doing?",[FROG,"A frog is eating a fly. It is using its tongue.","A frog is sleeping on a lily pad."],FROG,"🐸"),P24("sci-frog")),
      choice("throat","The frog is using its ___ to croak.",["throat","legs","eyes"],"throat","🗣️"),
      choice("module","Module 2 is called ___.",["Communication","Animal Parents and Their Offspring","Plant Parents"],"Communication","📢"),
      choice("sealions","What are these sea lions doing? Why do they have their mouths open?",["The animals are communicating by opening their mouths and making a loud sound.","The animals are eating fish.","The animals are sleeping."],"The animals are communicating by opening their mouths and making a loud sound.","🦭")
    ],"Module Wrap-Up: "+FROG+" Module 2: Communication. The sea lions are communicating by opening their mouths and making a loud sound.",{readingId:"ref-u2m2-wrap"}),
    sci("Lesson 1 · Animal Communication","How do animals communicate?",[
      choice("eq","In Lesson 1 we learned how sea lions, peacocks, chameleons, cicadas and baby birds send messages. So the Essential Question of Lesson 1 is ___.",[AC_EQ,"How do animals grow?","Where do animals live?"],AC_EQ,"❓"),
      choice("probe","Science Probe: Animals communicate by ___.",["sound, movement or light","eating and sleeping","colors of the sky"],"sound, movement or light","💡"),
      choice("peacock","Male peacocks use their ___ to attract a mate.",["feathers","teeth","tails of fur"],"feathers","🦚"),
      choice("chameleon","Chameleons change their skin ___ to show their mood.",["color","size","sound"],"color","🦎"),
      choice("babybirds","Baby birds chirp when they are ready to ___.",["eat","sleep","fly away"],"eat","🐣"),
      choice("summ","Summarize It: How does communication help an animal survive?",[SUMM1,"Animals communicate to grow bigger.","Animals communicate to change their homes."],SUMM1,"📝")
    ],"Essential Question: "+AC_EQ+" Animals communicate by sound, movement or light. Male peacocks use their feathers to attract a mate. Chameleons change their skin color to show their mood. Baby birds chirp when they are ready to eat. "+SUMM1),
    sci("Energy and sound","Light and Sound Are Energy · Energy and Communication.",[
      choice("work","Energy is the ability to do ___.",["work","sleep","nothing"],"work","💪"),
      choice("form","Sound is a form of energy that comes from objects that ___.",["vibrate","sleep","shine"],"vibrate","⚡"),
      choice("ears","We hear sound when it travels to our ___.",["ears","eyes","hands"],"ears","👂")
    ],"Energy is the ability to do work. Light and sound are forms of energy. Sound is a form of energy that comes from objects that vibrate. We hear sound when it travels to our ears."),
    sci("Lesson 2 · Sound","What causes sound and vibration?",[
      choice("paint","Discover the phenomenon: What is making the paint move?",["the vibration from the speaker","the wind","a paintbrush"],"the vibration from the speaker","🎨"),
      multi("claims","What causes sound and vibration? We circled both claims. Choose 2.",[...CLAIMS,"Sound needs electricity."],CLAIMS,"⭕"),
      choice("louder","How does your voice level affect the vibrations you can feel?",["The louder I talk, the bigger the vibrations and easier it is to feel.","The softer I talk, the bigger the vibrations."],"The louder I talk, the bigger the vibrations and easier it is to feel.","📢")
    ],"The vibration from the speaker is making the paint move. Claims: Sound makes materials vibrate. Vibrating materials make sound. The louder I talk, the bigger the vibrations and easier it is to feel."),
    {...sci("Vocabulary · Module 2","communicate · sound · vibrate · volume · pitch · waves",[
      select("v1","to give information about something",VOC,"communicate","💬"),
      select("v2","a form of energy that comes from objects that vibrate",VOC,"sound","🔊"),
      select("v3","to move back and forth",VOC,"vibrate","〰️"),
      select("v4","how loud or soft a sound is",VOC,"volume","🎚️"),
      select("v5","how high or low a sound is",VOC,"pitch","🎵"),
      select("v6","movements up and down or back and forth",VOC,"waves","🌊")
    ],"communicate: to give information about something · sound: a form of energy that comes from objects that vibrate · vibrate: to move back and forth · volume: how loud or soft a sound is · pitch: how high or low a sound is · waves: movements up and down or back and forth."),wordBank:VOC},
    sci("Pitch and Volume","Close Reading · Science Book pages 102 and 103.",[
      pic(choice("fast","Fast vibrations cause ___ pitched sounds.",["high","low","soft"],"high","⚡"),A("p102")),
      choice("slow","The slower the vibrations, the ___ the sound.",["lower","higher","louder"],"lower","🐢"),
      choice("large","Large vibrations cause ___ sounds.",["loud","soft","high"],"loud","🥁"),
      choice("small","Small vibrations cause ___ sounds.",["soft","loud","fast"],"soft","🤫")
    ],"Fast vibrations cause high pitched sounds. The slower the vibrations, the lower the sound. Large vibrations cause loud sounds. Small vibrations cause soft sounds."),
    sci("STEM Module Project · Design a Seed That Travels","Engineering Challenge · Science Book page 87 · Presentation 24/12.",[
      multi("ways","List three ways seeds travel. Choose 3.",[...WAYS,"cars"],WAYS,"🌬️"),
      choice("circle","Circle how your seed will travel. Our class circled ___.",WAYS,"air","⭕")
    ],"A farmer wants to design a way to spread seeds across a farm. Seeds travel by air, water and animals. Our class circled air. Build and test your design, then measure how far your seed travels.",{readingId:"ref-u2m2-seed"})
  ];
  const KEY_READ=[
    {id:"ref-u2m2-wrap",title:"Module Wrap-Up · Rediscover the Phenomenon",byline:"Science Book page 115 · Module: Communication · Class Diary 24/12",mode:"reference",images:[P24("sci-wrapup")],text:"What do you think this frog is doing? Draw or write your answer.\nLook at your project to help you answer the question."},
    {id:"ref-u2m2-seed",title:"Design a Seed That Travels",byline:"STEM Module Project · Science Book page 87 · Class Diary 18/12–24/12",mode:"reference",images:[P24("sci-seed-project")],text:"A farmer wants to design a way to spread seeds across a farm. Use what you have learned. Design a model seed to help the farmer."}
  ];

  // ───── Part 2…n · PICK thẻ chính từng bài ngày ─────
  const T1="Lesson 1 · Animal Communication",T2="Lesson 1 · Sound and Energy",T3="Lesson 2 · Sound and vibrations",T4="Lesson 2 · Pitch and volume",T5="Lesson 2 · Using sound",T6="STEM Module Project and Module Wrap-Up";
  const PICK=[
    [n(17),/^Talk About It/,["first","next","last"],T1],
    [n(25),/^Science Probe/,["wolf","firefly"],T1],
    [n(26),/^Inquiry Activity · Animal Sounds/,["predict","match"],T1],
    [n(26),/^Animals Use Energy/,["ella","friends","sign","tasks","light"],T2],
    [n(26),/^Make Your Claim/,["sealion","rattle"],T1],
    [n(27),/^Read Aloud · Light and Sound/,["grow","deliver","use"],T2],
    [n(27),/^Read the text · Sound/,["objects","comm","every"],T2],
    [d("03"),/^Inquiry Activity · Animal Messages/,["hungry","feed","needs","first","next","last","cham","mood","protect"],T1],
    [d("03"),/^Read and comprehend · Animal Communication/,["means","body","move","vibrate","survive"],T1],
    [d("08"),/^Science Probe/,null,T3],
    [d("08"),/^Inquiry Activity · Feel Sound/,null,T3],
    [d(10),/^Inquiry Activity · Feel Sound \(cont\.\)/,null,T3],
    [d(10),/^The Low-Energy Band · Science Book page 99/,null,T5],
    [d(10),/^Explain · Sound and Vibration/,null,T3],
    [d(11),/^Close Reading · Pitch and Volume/,null,T4],
    [d(11),/^Close Reading · Sound Waves/,null,T4],
    [d(11),/^Inquiry Activity · Instruments/,null,T4],
    [d(15),/^Inquiry Activity · Make Vibrations/,null,T4],
    [d(17),/^Elaborate · Megaphones/,null,T5],
    [d(17),/^STEM Connection/,null,T5],
    [d(17),/^Lesson 2 Review/,null,T3],
    [d(24),/^STEM Module Project/,null,T6],
    [d(24),/^Module Wrap-Up/,null,T6]
  ];

  // ───── 2 Part cuối (extra) · đủ game homework của Module ─────
  const HW1=window.SCI_HW_GAMES_0312,V=(window.SCI_GAMES_0812||{}).vibrations,PV=(window.SCI_GAMES_1512||{}).pitch;
  const L1_CARDS=HW1?[
    sci("Homework game 03/12 · How Animals Communicate (Wordwall)","Play the game to review. "+HW1.wordwall.question,
      HW1.wordwall.rows.map((r,i)=>pic(fixed(`hw${i+1}`,`Picture ${i+1}: ${HW1.wordwall.question}`,HW1.wordwall.choices,r.answer,r.icon),r.img)),HW1.wordwall.rows.map(r=>`${r.animal} → ${r.answer}`).join(" · ")),
    ...["Word Power","Sound or Move?","Animal Talk"].map((tag,k)=>{const rows=HW1.animalTalk.rows.filter(r=>r[0]===tag);
      return sci(`Homework game 03/12 · Animal Talk! · ${tag}`,"Play the game. Look at the picture from the game.",
        rows.map(([,q,a,wrong,icon,img],i)=>({...choice(`at${k}${i}`,q,[a,...wrong],a,icon),...(img?{img,bigImg:true}:{})})),rows.map(([,q,a])=>`${q} → ${a}`).join(" · "))})
  ]:[];
  const L2_CARDS=[
    ...(V?[sci("Homework game 08/12 · Sound vibrations","Game (Wordwall): Does it make a sound when vibrating? Look at the picture from the game.",
      V.rows.map((r,i)=>pic(select(`sv${i}`,r.thing,V.choices,r.answer,"🎈"),r.img)),V.rows.map(r=>`${r.thing}: ${r.answer}`).join(" · "))]:[]),
    ...(PV?[sci("Homework game 15/12 · Sound, pitch, volume","Game (Wordwall): Is the sound high pitch or low pitch? Loud or soft?",
      PV.rows.map((r,i)=>select(`sp${i}`,r.q,r.choices,r.answer,r.icon)),PV.rows.map(r=>`${r.q.replace("…","")} ${r.answer.toLowerCase()}`).join(" · "))]:[])
  ];
  const count=cards=>cards.length;
  const EXTRA=[
    ...(L1_CARDS.length?[{subtitle:"Homework games · Lesson 1",links:[HW1.wordwall.url,HW1.animalTalk.url],cards:L1_CARDS,
      groups:[["Homework game 03/12","How Animals Communicate · 6 pictures",1],["Homework game 03/12","Animal Talk! · Word Power · Sound or Move? · Animal Talk",count(L1_CARDS)-1]]}]:[]),
    ...(L2_CARDS.length?[{subtitle:"Homework games · Lesson 2",links:[V&&V.url,PV&&PV.url].filter(Boolean),cards:L2_CARDS,
      groups:[...(V?[["Homework game 08/12","Sound vibrations · 7 pictures",1]]:[]),...(PV?[["Homework game 15/12","Sound, pitch, volume · 10 questions",1]]:[])]}]:[])
  ];

  window.buildPracticeSummary({
    key:"weekly-sci-u2m2-test",label:"Tổng hợp kiến thức Module 2",set:"Unit 2 Module 2",subjectKey:"science",idPrefix:"sci-u2m2-module",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff"},
    sources:SOURCES,pick:PICK,extra:EXTRA,
    sub:"Unit 2 Module 2: Communication · Lesson 1 + Lesson 2 + STEM Module Project + Module Wrap-Up",
    notesTitle:"Remember — Science Unit 2 Module 2",linkByline:"Links from the Class Diaries of Module 2",
    test:{cards:KEY,readings:KEY_READ,subtitle:"Key concepts of the whole Module",groups:[["Module Opener and Wrap-Up","the frog · sea lions",1],["Lesson 1 · Animal Communication","Essential Question · Summarize It",1],["Energy and sound","energy · vibrate · ears",1],["Lesson 2 · Sound","paint · claims · voice level",1],["Vocabulary","communicate · sound · vibrate · volume · pitch · waves",1],["Pitch and Volume","fast · slow · large · small",1],["STEM Module Project","Design a Seed That Travels",1]]}
  });
})();
