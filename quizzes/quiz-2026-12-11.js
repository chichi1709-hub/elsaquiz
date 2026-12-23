// Quiz 11/12/2026 — Class Diary 11/12/2026: Science U2M2 Lesson 2 (Close Reading “Pitch and Volume” p.102–103 · Inquiry Activity “Instruments” p.104–105).
// (LA Unit 3 Week 1 / Wellbeing Project / Close Reading Review: chưa làm quiz — lần này user chỉ yêu cầu tổng hợp Science Lesson 2.)
// Đáp án lấy từ chữ hồng / Sample answer trong diary. Ảnh: web/assets/sci-u2m2-l2/ (web/_reference/tao_anh_2026-12-11_17.py).
(()=>{
  const IMG=name=>`assets/sci-u2m2-l2/${name}.webp`;
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  const DEF=["how high or low a sound is","how loud or soft a sound is","to move back and forth"];
  const STEPS=["Pick one instrument.","Press play to listen to the sound. Change the volume and observe the vibrations.","Listen to the other instruments."];
  const PARTS=["the pan","the strings","the bars"];
  const SCI_Q=[
    sci("Close Reading · Pitch and Volume","Science Book, page 102. Read the text. Find the text evidence that describes different vibrations.",[
      select("pitch","Pitch is ___.",DEF,"how high or low a sound is","🎵"),
      select("volume","Volume is ___.",DEF,"how loud or soft a sound is","🔊"),
      choice("fast","Fast vibrations cause ___ pitched sounds.",["high","low","soft"],"high","⚡"),
      choice("slow","The slower the vibrations, the ___ the sound.",["lower","higher","louder"],"lower","🐢"),
      choice("large","Large vibrations cause ___ sounds.",["loud","soft","high"],"loud","🥁"),
      choice("small","Small vibrations cause ___ sounds.",["soft","loud","fast"],"soft","🤫")
    ],"Pitch is how high or low a sound is. Fast vibrations cause high pitched sounds. The slower the vibrations, the lower the sound. Volume is how loud or soft a sound is. Large vibrations cause loud sounds. Small vibrations cause soft sounds.",{readingId:"cr102"}),
    sci("Close Reading · Sound Waves","Science Book, page 103. Reread. Find the text that describes how waves travel.",[
      choice("waves","Waves are movements ___.",["up and down or back and forth","only in a circle","only up"],"up and down or back and forth","〰️"),
      choice("travel","Sound waves are vibrations that ___.",["travel through things","stay in one place","make light"],"travel through things","➡️"),
      choice("see","You can’t ___ sound waves.",["see","hear","make"],"see","👀"),
      choice("move","Sounds can make things ___.",["move","grow","melt"],"move","🎨"),
      choice("paint","How do you know that sound waves cause things to move?",["The paint on the speaker moved because of the sound coming out of the speakers.","The paint moved because of the wind.","The speaker was turned off, so the paint moved."],"The paint on the speaker moved because of the sound coming out of the speakers.","🔈")
    ],"Waves are movements up and down or back and forth. Sound waves are vibrations that travel through things. You can’t see sound waves. Sounds can make things move. Sample answer: The paint on the speaker moved because of the sound coming out of the speakers.",{readingId:"cr103"}),
    sci("Inquiry Activity · Instruments","Science Book, pages 104 and 105 · Simulation: Instruments (digital platform).",[
      choice("predict","Make a Prediction: What type of vibration do you think causes a soft sound?",["I think a small vibration causes a soft sound.","I think a big vibration causes a soft sound.","I think no vibration causes a soft sound."],"I think a small vibration causes a soft sound.","🔮"),
      fixed("first","Investigation: What do you do FIRST?",STEPS,STEPS[0],"1️⃣"),
      fixed("next","You picked one instrument. What do you do NEXT?",STEPS,STEPS[1],"▶️"),
      fixed("last","What do you do LAST?",STEPS,STEPS[2],"🎻"),
      select("cymbal","Record Data · Cymbal: ___ vibrated.",PARTS,"the pan","🥁"),
      select("violin","Record Data · Violin: ___ vibrated.",PARTS,"the strings","🎻"),
      select("xylo","Record Data · Xylophone: ___ vibrated.",PARTS,"the bars","🎼"),
      choice("softer","As the sound became softer, the vibrations were ___.",["smaller","bigger","faster"],"smaller","📉"),
      choice("match","Communicate 4: Did your observations match your prediction? Explain.",["Yes. I observed that a small vibration causes a soft sound.","No. I observed that a big vibration causes a soft sound."],"Yes. I observed that a small vibration causes a soft sound.","✅")
    ],"Prediction: I think a small vibration causes a soft sound. Pick one instrument. Press play to listen to the sound. Change the volume and observe the vibrations. Listen to the other instruments. Cymbal: the pan vibrated. Violin: the strings vibrated. Xylophone: the bars vibrated. As the sound became softer, the vibrations were smaller. Yes, I observed that a small vibration causes a soft sound.",{readingId:"inst"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-11-science",
    uploadDate:"2026-12-11",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"11/12/2026 · Unit 2 Module 2 · Lesson 2 · Close Reading: Pitch and Volume · Inquiry Activity: Instruments",scoreByField:true,
      groups:groupsOf([["Close Reading","Pitch and Volume · pages 102–103",2],["Inquiry Activity","Instruments · pages 104–105",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-1112","Remember — Science",[
          "📅 Class Diary: 11/12/2026",
          "(11/12) Close Reading: Pitch and Volume (Science Book, pages 102 and 103).",
          "Pitch: how high or low a sound is. Fast vibrations cause high pitched sounds. The slower the vibrations, the lower the sound.",
          "Volume: how loud or soft a sound is. Large vibrations cause loud sounds. Small vibrations cause soft sounds.",
          "Waves: movements up and down or back and forth. Sound waves are vibrations that travel through things. You can’t see sound waves. Sounds can make things move.",
          "(11/12) Inquiry Activity: Instruments (Science Book, pages 104 and 105) · Simulation on the digital platform.",
          "(11/12) Prediction: I think a small vibration causes a soft sound.",
          "(11/12) Record Data: Cymbal — the pan vibrated. Violin — the strings vibrated. Xylophone — the bars vibrated. As the sound became softer, the vibrations were smaller.",
          "(11/12) Homework: Complete the unfinished tasks today."
        ],"Unit 2 Module 2 · Lesson 2"),
        {id:"cr102",title:"Pitch and Volume",byline:"Close Reading · Science Book page 102",mode:"reference",images:[IMG("p102")],text:"Have you ever heard a high pitched note on a musical instrument? Pitch is how high or low a sound is. Fast vibrations cause high pitched sounds. The slower the vibrations, the lower the sound.\nWhat about a loud, booming drum? Volume is how loud or soft a sound is. Large vibrations cause loud sounds. Small vibrations cause soft sounds."},
        {id:"cr103",title:"Sound Waves",byline:"Close Reading · Science Book page 103",mode:"reference",images:[IMG("p103")],text:"Sound waves are invisible. This picture shows what they would look like.\nWaves are movements up and down or back and forth. Sound waves are vibrations that travel through things. You can’t see sound waves. Sounds can make things move.\nHow do you know that sound waves cause things to move? Draw or write your answer."},
        {id:"inst",title:"Inquiry Activity · Instruments",byline:"Science Book pages 104–105 · Simulation: Instruments",mode:"reference",images:[IMG("sim-instruments"),IMG("inst-predict"),IMG("inst-record"),IMG("inst-communicate")],text:"Make a Prediction: What type of vibration do you think causes a soft sound?\nInvestigation: Pick one instrument. Press play to listen to the sound. Change the volume and observe the vibrations. Listen to the other instruments.\nRecord Data: Write or draw what you observe. Instrument: Cymbal · Violin · Xylophone.\nCommunicate 4: Did your observations match your prediction? Explain."}
      ]}
  });
})();
