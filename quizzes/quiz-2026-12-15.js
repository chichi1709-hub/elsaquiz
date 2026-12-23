// Quiz 15/12/2026 — Class Diary 15/12/2026: Science U2M2 Lesson 2 (Inquiry Activity “Instruments” làm lại + Record data ·
//   Inquiry Activity “Make Vibrations” p.108–109 · Homework game Wordwall 96472660 “Sound, pitch, volume_Grade 1”, 10 câu — content-model JSON, đáp án isCorrect; game không có hình → biểu tượng).
// (LA Unit 3 Week 1: chưa làm quiz — lần này user chỉ yêu cầu tổng hợp Science Lesson 2.)
// Dữ liệu game xuất window.SCI_GAMES_1512 (dùng ở bonus-links.js 122 và bộ tổng hợp Science Lesson 2).
(()=>{
  const IMG=name=>`assets/sci-u2m2-l2/${name}.webp`;
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // Wordwall 96472660 (Quiz, 10 câu, nguyên văn)
  window.SCI_GAMES_1512={
    pitch:{url:"https://wordwall.net/resource/96472660/sound-pitch-volumegrade-1",title:"Sound, pitch, volume_Grade 1",rows:[
      ["A whistle makes a sound that is…","High pitch","pitch","📯"],["A drum makes a sound that is…","Low pitch","pitch","🥁"],
      ["A lion’s roar is usually…","Loud","volume","🦁"],["A whisper is…","Soft","volume","🤫"],
      ["A bird chirping makes a sound that is…","High pitch","pitch","🐦"],["Fireworks make a sound that is…","Loud","volume","🎆"],
      ["A cat purring is…","Soft","volume","🐱"],["A car horn is usually…","Loud","volume","🚗"],
      ["A flute makes a sound that is usually…","High pitch","pitch","🪈"],["A tuba (big brass instrument) makes a sound that is usually…","Low pitch","pitch","🎺"]
    ].map(([q,answer,kind,icon])=>({q,answer,choices:kind==="pitch"?["High pitch","Low pitch"]:["Loud","Soft"],icon}))}
  };
  const G=window.SCI_GAMES_1512;
  const SCI_Q=[
    sci("Inquiry Activity · Instruments · Record data","Redo the simulation activity on the digital platform (Science Book, pages 104 and 105). Record data and communicate.",[
      choice("cymbal","Cymbal: When the sound became softer, the vibrations were ___.",["smaller","bigger","faster"],"smaller","🥁"),
      choice("violin","Violin: Small vibrations made ___ sounds.",["soft","loud","high"],"soft","🎻"),
      choice("xylo","Xylophone: Big vibrations made a ___ sound.",["loud","soft","low"],"loud","🎼")
    ],"Cymbal: When the sound became softer, the vibrations were smaller. Violin: Small vibrations made soft sounds. Xylophone: Big vibrations made a loud sound.",{readingId:"inst2"}),
    sci("Inquiry Activity · Make Vibrations","Science Book, pages 108 and 109.",[
      multi("mat","Materials: Choose 4.",["bowl","short rubber band","long rubber band","safety goggles","drum","guitar"],["bowl","short rubber band","long rubber band","safety goggles"],"🧰"),
      choice("predict","Make a Prediction: Which rubber band will make a sound with a high pitch?",["The shorter and tighter rubber band will have a higher pitch.","The longer rubber band will have a higher pitch.","Both rubber bands will have the same pitch."],"The shorter and tighter rubber band will have a higher pitch.","🔮"),
      select("sp","Record data · Short rubber band: ___",["High pitch","Low pitch"],"High pitch","🎵"),
      select("sv","Record data · Short rubber band: ___",["Faster vibration","Slower vibration"],"Faster vibration","⚡"),
      select("lp","Record data · Long rubber band: ___",["High pitch","Low pitch"],"Low pitch","🎵"),
      select("lv","Record data · Long rubber band: ___",["Faster vibration","Slower vibration"],"Slower vibration","🐢"),
      choice("match","Communicate 5: Did your observations match your prediction? Explain.",["Yes, the short and tighter rubber had a higher pitch.","No, the long rubber band had a higher pitch."],"Yes, the short and tighter rubber had a higher pitch.","✅")
    ],"Materials: bowl, short rubber band, long rubber band, safety goggles. Prediction: The shorter and tighter rubber band will have a higher pitch. Short: high pitch, faster vibration. Long: low pitch, slower vibration. Yes, the short and tighter rubber had a higher pitch.",{readingId:"mv"}),
    sci("Homework · Game: Sound, pitch, volume","Play the game to review (Wordwall). Is the sound high pitch or low pitch? Loud or soft?",
      G.pitch.rows.map((r,i)=>select(`hw${i+1}`,r.q,r.choices,r.answer,r.icon)),
      G.pitch.rows.map(r=>`${r.q.replace("…","")} ${r.answer.toLowerCase()}`).join(" · "))
  ];
  registerQuiz({
    id:"class-diary-2026-12-15-science",
    uploadDate:"2026-12-15",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"15/12/2026 · Unit 2 Module 2 · Lesson 2 · Instruments · Make Vibrations · Game: Sound, pitch, volume",scoreByField:true,
      groups:groupsOf([["Inquiry Activity","Instruments · record data",1],["Inquiry Activity","Make Vibrations · pages 108–109",1],["Homework","Game · Sound, pitch, volume",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-1512","Remember — Science",[
          "📅 Class Diary: 15/12/2026",
          "(15/12) Inquiry Activity: Instruments (redo the simulation). Cymbal: When the sound became softer, the vibrations were smaller. Violin: Small vibrations made soft sounds. Xylophone: Big vibrations made a loud sound.",
          "(15/12) Inquiry Activity: Make Vibrations (Science Book, pages 108 and 109). Materials: bowl, short rubber band, long rubber band, safety goggles.",
          "(15/12) Prediction: The shorter and tighter rubber band will have a higher pitch.",
          "(15/12) Short rubber band: high pitch, faster vibration. Long rubber band: low pitch, slower vibration.",
          "(15/12) Homework: Play the game to review (Wordwall: Sound, pitch, volume)."
        ],"Unit 2 Module 2 · Lesson 2"),
        {id:"inst2",title:"Inquiry Activity · Instruments",byline:"Science Book pages 104–105 · Record Data",mode:"reference",images:[IMG("inst-record")],text:"3. Record Data: Write or draw what you observe. Instrument: Cymbal · Violin · Xylophone · What I Observed"},
        {id:"mv",title:"Inquiry Activity · Make Vibrations",byline:"Science Book pages 108–109",mode:"reference",images:[IMG("mv-bowl"),IMG("mv-bands"),IMG("mv-predict"),IMG("mv-table"),IMG("mv-communicate")],text:"Materials: bowl · short rubber band · long rubber band · safety goggles\nMake a Prediction: Which rubber band will make a sound with a high pitch?\nInvestigate and record data: Rubber Band — Short · Long — Observations\nCommunicate 5: Did your observations match your prediction? Explain."},
        {id:"bonus-sci-1512",title:"Bonus · Video & game",byline:"Links from the Class Diary 15/12",mode:"bonus",links:[{label:"Game: Sound, pitch, volume (Wordwall)",url:G.pitch.url}],text:""}
      ]}
  });
})();
