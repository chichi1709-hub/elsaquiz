// TỔNG HỢP KIẾN THỨC — Science Unit 2 Module 2 · Module Opener + Lesson 1: Animal Communication (Class Diary từ 17/11/2026).
// Nhóm "Tổng hợp kiến thức Lesson 1", tập "Unit 2 Module 2". Một dạng “Practice Test - Part 1…n” (quy tắc 16/11):
//   Part 1 = Key concepts (chắt lọc nguyên văn diary), Part 2…n = PICK ý chính từ các bài Science theo ngày; link Bonus chia đều.
// Diary Science mới của Lesson 1: thêm id vào SOURCES, thêm dòng PICK, thêm ý chính vào KEY (≤ 30). Lesson mới → bộ mới cùng tập "Unit 2 Module 2".
// 03/12/2026 (user: "tạo quiz tổng hợp Science Unit 2 Module 2 Lesson 1, check kĩ link homework"): thêm diary 03/12 (Animal Messages, Lesson 1 Review,
//   file "Animal Communication.pdf") + OVERVIEW = đủ 2 game homework (Wordwall “How Animals Communicate” 6 câu, “Animal Talk!” 16 câu) từ window.SCI_HW_GAMES_0312.
(()=>{
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const SOURCES=["class-diary-2026-11-17-science","class-diary-2026-11-25-science","class-diary-2026-11-26-science","class-diary-2026-11-27-science","class-diary-2026-12-03-science"];
  const VOC=["communicate","sound","vibrate","volume"],SOUNDS=["barking","chirping","buzzing"];
  const P=name=>`assets/2026-12-03/${name}.webp`;
  const AC_EQ="How do animals communicate?",SUMM="Animals can communicate what they need, or for help and protection.",TRUE2="Animals can use different parts of their bodies to communicate.";
  const CLAIM2="Animals can use their mouths or other body parts to send messages.";
  const KEY=[
    sci("Module 2 · Lesson 1","Choose the answer.",[
      choice("frog","Module 2 Opener: Discover the phenomenon. What do you think this ___ is doing?",["frog","duck","groundhog"],"frog","🐸"),
      choice("lesson","In Lesson 1 we learned how sea lions, wolves and fireflies send messages with sound, movement or light. So Lesson 1 is called ___.",["Animal Communication","Animal Behaviors","Different Types of Animals"],"Animal Communication","📢"),
      choice("sealions","What are these sea lions doing? Why do they have their mouths open?",["The animals are communicating by opening their mouths and making a loud sound.","The animals are eating fish.","The animals are sleeping."],"The animals are communicating by opening their mouths and making a loud sound.","🦭"),
      choice("probe","Science Probe: The pictures we circled show communication by ___.",["sound, movement or light","eating and sleeping","colors of the sky"],"sound, movement or light","💡")
    ],"Module 2 Opener: What do you think this frog is doing? Lesson 1: Animal Communication. The sea lions are communicating by opening their mouths and making a loud sound. Animals communicate by sound, movement or light."),
    {...sci("Vocabulary","communicate · sound · vibrate · volume",[
      select("communicate","to give information about something",VOC,"communicate","💬"),
      select("sound","a form of energy that comes from objects that vibrate",VOC,"sound","🔊"),
      select("vibrate","to move back and forth",VOC,"vibrate","〰️"),
      select("volume","how loud or soft a sound is",VOC,"volume","🎚️")
    ],"communicate: to give information about something · sound: a form of energy that comes from objects that vibrate · vibrate: to move back and forth · volume: how loud or soft a sound is."),wordBank:VOC},
    sci("Inquiry Activity · Animal Sounds","Science Book, pages 80 and 81. Record data.",[
      select("dog","dog → ___",SOUNDS,"barking","🐶"),
      select("bird","bird → ___",SOUNDS,"chirping","🐦"),
      select("bee","bee → ___",SOUNDS,"buzzing","🐝")
    ],"I will hear a dog barking, a bird chirping, and a bee buzzing. Yes, when we went outside we heard some of the animal sounds."),
    sci("Animals send messages","The Energy Challenge · Make Your Claim · Energy and Communication.",[
      choice("energy","The Energy Challenge: The animals use ___ to complete each task.",["energy","paper","water"],"energy","⚡"),
      choice("claim","How do animals send messages? Which claim is right?",[CLAIM2,"Animals can only send messages with their mouths."],CLAIM2,"✔️"),
      choice("evidence","Evidence: Sea lions use their mouth to make a loud sound. Rattle snakes use their ___.",["tail","ears","wings"],"tail","🐍"),
      choice("ways","Animals can communicate in many ___.",["ways","colors","houses"],"ways","🗨️")
    ],"The animals use energy to complete each task. Claim: "+CLAIM2+" Sea lions use their mouth to make a loud sound. Rattle snakes use their tail. Animals can communicate in many ways."),
    sci("Light and Sound Are Energy","Everyday Energy · Read the text.",[
      choice("work","Energy is the ability to do ___.",["work","sleep","nothing"],"work","💪"),
      choice("food","Plants, animals, and people use ___ for energy.",["food","toys","paper"],"food","🥪"),
      choice("forms","Light and sound are also forms of ___.",["energy","food","water"],"energy","⚡"),
      choice("moves","When an object vibrates, it moves ___.",["back and forth","up to the sky","very far away"],"back and forth","↔️"),
      choice("ears","We hear sound when it travels to our ___.",["ears","eyes","hands"],"ears","👂"),
      multi("can","We can… Choose 3.",["hear sounds","make sounds","use sounds to communicate","see sounds"],["hear sounds","make sounds","use sounds to communicate"],"🔊")
    ],"Energy is the ability to do work. Plants, animals, and people use food for energy. Light and sound are also forms of energy. Sound is a form of energy that comes from objects that vibrate. When an object vibrates, it moves back and forth. We can hear sounds. We can make sounds. We can use sounds to communicate. We hear sound when it travels to our ears."),
    sci("Lesson 1 Review · Animals Communicate","Lesson 1 Review (Student Book 90–91) · Animal Communication slides.",[
      choice("eq","In Lesson 1 we learned how sea lions, peacocks, chameleons, cicadas and baby birds send messages with sounds, colors and movements. So the Essential Question of Lesson 1 is ___.",[AC_EQ,"How do animals grow?","Where do animals live?"],AC_EQ,"❓"),
      choice("summ","Summarize It: How does communication help an animal survive?",[SUMM,"Animals communicate to grow bigger.","Animals communicate to change their homes."],SUMM,"📝"),
      choice("true","Which is true?",[TRUE2,"Animals can only communicate using their mouths."],TRUE2,"✔️"),
      multi("ways2","List two ways animals communicate. Choose 2.",["sounds","movements/actions","letters","phones"],["sounds","movements/actions"],"✌️"),
      pic(choice("peacock","Male peacocks use their ___ to attract a mate.",["feathers","teeth","tails of fur"],"feathers","🦚"),P("sci-photo-peacock")),
      pic(choice("chameleon","Chameleons change their skin ___ to show their mood.",["color","size","sound"],"color","🦎"),P("sci-photo-chameleon")),
      pic(choice("cicada","Male cicadas use a ___ on their bodies to make sounds.",["muscle","wing","leaf"],"muscle","🦗"),P("sci-photo-cicada")),
      pic(choice("babybirds","Baby birds chirp when they are ready to ___.",["eat","sleep","fly away"],"eat","🐣"),P("sci-photo-baby-birds"))
    ],"Essential Question: "+AC_EQ+" Summarize It: "+SUMM+" "+TRUE2+" Two ways: sounds, movements/actions. Male peacocks use their feathers to attract a mate. Chameleons change their skin color to show their mood. Male cicadas use a muscle on their bodies to make sounds. Baby birds chirp when they are ready to eat.")
  ];
  // OVERVIEW: đủ 2 game homework 03/12 (nguyên văn) — để bộ tổng hợp có TOÀN BỘ kiến thức của link homework.
  const HW=window.SCI_HW_GAMES_0312,TOPIC3="Homework games";
  const OVERVIEW=HW?[
    {...sci("Homework game · How Animals Communicate (Wordwall)","Play the game to review. "+HW.wordwall.question,HW.wordwall.rows.map((r,i)=>({...fixed(`hw${i+1}`,`Picture ${i+1}: ${HW.wordwall.question}`,HW.wordwall.choices,r.answer,r.icon),img:r.img,bigImg:true})),HW.wordwall.rows.map(r=>`${r.animal} → ${r.answer}`).join(" · ")),topic:TOPIC3},
    ...[0,8].map((from,k)=>({...sci(`Homework game · Animal Talk! (${k+1})`,"Play the game to review.",HW.animalTalk.rows.slice(from,from+8).map(([tag,q,a,wrong,icon],i)=>choice(`at${k}${i}`,`${tag}: ${q}`,[a,...wrong],a,icon)),HW.animalTalk.rows.slice(from,from+8).map(([,q,a])=>`${q} → ${a}`).join(" · ")),topic:TOPIC3}))
  ]:[];
  const TOPIC1="Module Opener and Lesson 1",TOPIC2="Sound and Energy";
  const d=day=>`class-diary-2026-11-${day}-science`;
  const PICK=[
    [d(17),/^Talk About It/,["first","next","last"],TOPIC1],
    [d(25),/^Science Probe/,["wolf","firefly"],TOPIC1],
    [d(26),/^Inquiry Activity · Animal Sounds/,["predict","match"],TOPIC1],
    [d(26),/^Animals Use Energy/,["ella","friends","sign","tasks","light"],TOPIC2],
    [d(26),/^Make Your Claim/,["sealion","rattle"],TOPIC1],
    [d(26),/^Energy and Communication/,["means"],TOPIC1],
    [d(27),/^Read Aloud · Light and Sound/,["grow","deliver","use"],TOPIC2],
    [d(27),/^Read the text · Sound/,["objects","comm","every"],TOPIC2],
    ["class-diary-2026-12-03-science",/^Inquiry Activity · Animal Messages/,["hungry","feed","needs","first","next","last","cham","mood","protect"],TOPIC1],
    ["class-diary-2026-12-03-science",/^Lesson 1 Review/,["draw"],TOPIC1],
    ["class-diary-2026-12-03-science",/^Read and comprehend · Animal Communication/,["means","body","move","vibrate","survive"],TOPIC1]
  ];
  window.buildPracticeSummary({
    key:"weekly-sci-u2m2-l1",label:"Tổng hợp kiến thức Lesson 1",set:"Unit 2 Module 2",subjectKey:"science",idPrefix:"sci-u2m2-l1",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff"},
    sources:SOURCES,pick:PICK,overview:OVERVIEW,
    sub:"Unit 2 Module 2 · Lesson 1: Animal Communication · All knowledge of the lesson",
    notesTitle:"Remember — Science Module 2 · Lesson 1",linkByline:"Links from the Class Diaries of Lesson 1",
    test:{cards:KEY,subtitle:"Key concepts",groups:[["Module 2 · Lesson 1","frog · Animal Communication · sea lions",1],["Vocabulary","communicate · sound · vibrate · volume",1],["Inquiry Activity","Animal Sounds",1],["Animals send messages","energy · claim · evidence",1],["Light and Sound Are Energy","energy · vibrate · ears",1],["Lesson 1 Review","Animals Communicate · peacock · chameleon · cicada · baby birds",1]]}
  });
})();
