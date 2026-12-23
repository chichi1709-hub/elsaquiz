// Quiz 17/12/2026 — Class Diary 17/12/2026: Science U2M2 Lesson 2 (Elaborate “Megaphones” p.106 · STEM Connection “What Does a Sound Engineer Do?” p.107 ·
//   Lesson 2 Review p.110–111: Explain the phenomenon, Summarize It, Three-Dimensional Thinking). Đáp án = chữ đỏ / dấu ✔ hồng trong diary (ảnh dùng bản đã xoá đáp án).
// Go Further / Video Deven / Vocabulary Check ở digital platform (không có link).
// (Math L50.2 / LA Unit 3 Week 1: chưa làm quiz — lần này user chỉ yêu cầu tổng hợp Science Lesson 2.)
(()=>{
  const IMG=name=>`assets/sci-u2m2-l2/${name}.webp`;
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  const STEPS=["Gather materials.","Put the rubber band on the cup.","Strum the rubber band on the cup.","Record data."];
  const SUMM="We can hear sound and we can see sound when sound waves make materials vibrate.";
  const SCI_Q=[
    sci("Elaborate · Megaphones","Science Book, page 106. Read and comprehend the text.",[
      choice("far","Megaphones are used to communicate over long ___.",["distances","walls","nights"],"distances","📣"),
      choice("year","This photo shows a soldier using a bugle megaphone in ___.",["1917","2017","1817"],"1917","🪖"),
      choice("louder","Megaphones make voices ___.",["louder","softer","higher"],"louder","🔊"),
      choice("one","They also send sound in ___ direction.",["one","every","no"],"one","➡️"),
      choice("homes","Go Further (digital platform): Use Sound to Communicate — how sound is used in ___ to communicate.",["homes","forests","oceans"],"homes","🏠")
    ],"Megaphones are used to communicate over long distances. This photo shows a soldier using a bugle megaphone in 1917. Megaphones make voices louder. They also send sound in one direction.",{readingId:"mega"}),
    sci("STEM Connection · What Does a Sound Engineer Do?","Science Book, page 107. Read and comprehend the text.",[
      choice("work","Sound engineers work with ___.",["sound","plants","animals"],"sound","🎧"),
      choice("games","They can work on music, games, or ___.",["movies","gardens","cars"],"movies","🎬"),
      choice("change","They can change the ___ of sounds to make them more interesting.",["pitch and volume","color and size","smell and taste"],"pitch and volume","🎚️"),
      choice("tools","Sound engineers work with computers and ___.",["soundboards","paintbrushes","shovels"],"soundboards","🎛️"),
      choice("life","How would your life be different without electronic sounds?",["We would not have anything to listen to when watching TV.","We would hear more music on TV.","Nothing would change."],"We would not have anything to listen to when watching TV.","📺")
    ],"Sound engineers work with sound. They can work on music, games, or movies. They can change the pitch and volume of sounds to make them more interesting. Sound engineers work with computers and soundboards. Without electronic sounds, we would not have anything to listen to when watching TV.",{readingId:"eng"}),
    sci("Lesson 2 Review","Science Book, pages 110 and 111.",[
      choice("paint","Explain the phenomenon: What is making the paint move?",["the vibration from the speaker","the wind","a paintbrush"],"the vibration from the speaker","🎨"),
      choice("summ","Summarize It: We can’t see sound. How do we know it is there?",[SUMM,"We can only see sound in the dark.","We know it is there because sound is a color."],SUMM,"📝"),
      multi("true","Three-Dimensional Thinking 1: Put a ✔ if the statement is true. Choose 2.",["Vibrating materials can make sound.","Sound can make materials vibrate.","You can see sound waves."],["Vibrating materials can make sound.","Sound can make materials vibrate."],"✔️"),
      fixed("struct","2. The structure of an object affects the sound it can make. True or false?",["true","false"],"true","🎸"),
      fixed("first","3. Put the steps of the investigation in order. What is FIRST?",STEPS,STEPS[0],"1️⃣"),
      fixed("next","You gathered the materials. What do you do NEXT?",STEPS,STEPS[1],"2️⃣"),
      fixed("then","The rubber band is on the cup. What do you do NEXT?",STEPS,STEPS[2],"3️⃣"),
      fixed("last","What do you do LAST?",STEPS,STEPS[3],"4️⃣")
    ],"The vibration from the speaker is making the paint move. Summarize It: "+SUMM+" True: Vibrating materials can make sound. Sound can make materials vibrate. The structure of an object affects the sound it can make: true. Steps: 1 Gather materials. 2 Put the rubber band on the cup. 3 Strum the rubber band on the cup. 4 Record data.",{readingId:"review"})
  ];
  registerQuiz({
    id:"class-diary-2026-12-17-science",
    uploadDate:"2026-12-17",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"17/12/2026 · Unit 2 Module 2 · Lesson 2 · Megaphones · Sound Engineer · Lesson 2 Review",scoreByField:true,
      groups:groupsOf([["Elaborate","Megaphones · page 106",1],["STEM Connection","What Does a Sound Engineer Do? · page 107",1],["Lesson 2 Review","pages 110–111",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-1712","Remember — Science",[
          "📅 Class Diary: 17/12/2026",
          "(17/12) Elaborate: Megaphones (Science Book, page 106). Megaphones are used to communicate over long distances. Megaphones make voices louder. They also send sound in one direction.",
          "(17/12) STEM Connection: What Does a Sound Engineer Do? (page 107). Sound engineers work with sound. They can change the pitch and volume of sounds to make them more interesting. Sound engineers work with computers and soundboards.",
          "(17/12) Lesson 2 Review (pages 110 and 111). Explain the phenomenon: What is making the paint move?",
          "(17/12) Summarize It: "+SUMM,
          "(17/12) Three-Dimensional Thinking: Vibrating materials can make sound. Sound can make materials vibrate. The structure of an object affects the sound it can make.",
          "(17/12) Homework: Vocabulary Check: Sound (digital platform)."
        ],"Unit 2 Module 2 · Lesson 2"),
        {id:"mega",title:"Megaphones",byline:"Elaborate · Science Book page 106",mode:"reference",images:[IMG("megaphones"),IMG("go-further")],text:"Megaphones are used to communicate over long distances. This photo shows a soldier using a bugle megaphone in 1917. Megaphones make voices louder. They also send sound in one direction.\nGo Further: Use Sound to Communicate — investigate and collect evidence by exploring how sound is used in homes to communicate."},
        {id:"eng",title:"What Does a Sound Engineer Do?",byline:"STEM Connection · Science Book page 107",mode:"reference",images:[IMG("engineer"),IMG("video-deven"),IMG("electronic")],text:"Sound engineers work with sound. They can work on music, games, or movies. They can change the pitch and volume of sounds to make them more interesting. Sound engineers work with computers and soundboards.\nVideo: Deven the Sound Engineer (digital platform).\nHow would your life be different without electronic sounds?"},
        {id:"review",title:"Lesson 2 Review",byline:"Science Book pages 110–111",mode:"reference",images:[IMG("summarize"),IMG("three-d"),IMG("vocab-check")],text:"Explain the phenomenon: What is making the paint move?\nSummarize It: We can’t see sound. How do we know it is there?\nThree-Dimensional Thinking: 1. Put a ✔ if the statement is true. Vibrating materials can make sound. · Sound can make materials vibrate.\n2. The structure of an object affects the sound it can make. True or false.\n3. Put the steps of the investigation in order: Strum the rubber band on the cup. · Gather materials. · Put the rubber band on the cup. · Record data."}
      ]}
  });
})();
