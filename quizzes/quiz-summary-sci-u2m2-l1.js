// TỔNG HỢP KIẾN THỨC — Science Unit 2 Module 2 · Module Opener + Lesson 1: Animal Communication (Class Diary từ 17/11/2026).
// Nhóm "Tổng hợp kiến thức Lesson 1", tập "Unit 2 Module 2". Một dạng “Practice Test - Part 1…n” (quy tắc 16/11):
//   Part 1 = Key concepts (chắt lọc nguyên văn diary), Part 2…n = PICK ý chính từ các bài Science theo ngày; link Bonus chia đều.
// Diary Science mới của Lesson 1: thêm id vào SOURCES, thêm dòng PICK, thêm ý chính vào KEY (≤ 30). Lesson mới → bộ mới cùng tập "Unit 2 Module 2".
(()=>{
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const SOURCES=["class-diary-2026-11-17-science","class-diary-2026-11-25-science","class-diary-2026-11-26-science","class-diary-2026-11-27-science"];
  const VOC=["communicate","sound","vibrate","volume"],SOUNDS=["barking","chirping","buzzing"];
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
    ],"Energy is the ability to do work. Plants, animals, and people use food for energy. Light and sound are also forms of energy. Sound is a form of energy that comes from objects that vibrate. When an object vibrates, it moves back and forth. We can hear sounds. We can make sounds. We can use sounds to communicate. We hear sound when it travels to our ears.")
  ];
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
    [d(27),/^Read the text · Sound/,["objects","comm","every"],TOPIC2]
  ];
  window.buildPracticeSummary({
    key:"weekly-sci-u2m2-l1",label:"Tổng hợp kiến thức Lesson 1",set:"Unit 2 Module 2",subjectKey:"science",idPrefix:"sci-u2m2-l1",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff"},
    sources:SOURCES,pick:PICK,
    sub:"Unit 2 Module 2 · Lesson 1: Animal Communication · All knowledge of the lesson",
    notesTitle:"Remember — Science Module 2 · Lesson 1",linkByline:"Links from the Class Diaries of Lesson 1",
    test:{cards:KEY,subtitle:"Key concepts",groups:[["Module 2 · Lesson 1","frog · Animal Communication · sea lions",1],["Vocabulary","communicate · sound · vibrate · volume",1],["Inquiry Activity","Animal Sounds",1],["Animals send messages","energy · claim · evidence",1],["Light and Sound Are Energy","energy · vibrate · ears",1]]}
  });
})();
