// Quiz 17/11/2026 — Class Diary 17/11/2026.
// Hôm nay bé làm bài kiểm tra: Science Module 1 Test và Language Arts Weeks 3 and 4 Test → không tạo quiz LA (checklist: ngày Test).
// Science: Unit 2 Module 2 · Module Opener (Student Book page 73): Discover the phenomenon “What do you think this frog is doing?”,
//   video “Discover the Phenomenon Video: Frogs” (tài khoản digital của lớp, không mở được) + thẻ Talk About It.
// Ảnh: web/assets/2026-11-17/ (web/_reference/tao_anh_2026-11-17_27.py).
(()=>{
  const IMG=name=>`assets/2026-11-17/${name}.webp`;
  const S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const sci=(section,text,fields,explain,extra={})=>({section,text,type:"compound",img:S,layout:"icon-activity",fields,explain,...extra});
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  const TALK=["Look at the photo.","Watch the video.","What do you observe?","What questions do you have?"];

  const SCI_Q=[
    sci("Unit 2 Module 2 · Module Opener","Student Book, page 73. Discover the phenomenon.",[
      choice("test","Today we finished Module 1. What did we do in Science first?",["the Module 1 Test","a STEM project","a field trip"],"the Module 1 Test","📝"),
      choice("frog","Discover the phenomenon: What do you think this ___ is doing?",["frog","fish","bird"],"frog","🐸"),
      choice("video","We logged in to the digital account and watched a video. What is the video called?",["Discover the Phenomenon Video: Frogs","Discover the Phenomenon Video: Ducks","Read Aloud: The Hungry Groundhog"],"Discover the Phenomenon Video: Frogs","🎬")
    ],"17/11: Module 1 Test. Then Module 2: Module Opener (Student Book, page 73). Discover the phenomenon: What do you think this frog is doing? Video: Discover the Phenomenon Video: Frogs."),
    sci("Talk About It","Look at the card. What do we do?",[
      fixed("first","What do we do FIRST?",[TALK[2],TALK[0],TALK[3]],TALK[0],"📷"),
      fixed("next","We look at the photo. What do we do NEXT?",[TALK[1],TALK[3],TALK[2]],TALK[1],"▶️"),
      fixed("last","What is the LAST question on the card?",[TALK[0],TALK[3],TALK[1]],TALK[3],"❓"),
      free("observe","Watch the frog video again. What do you observe? Write one thing.","👀")
    ],"Talk About It: Look at the photo. Watch the video. What do you observe? What questions do you have?",{readingId:"talk"})
  ];
  registerQuiz({
    id:"class-diary-2026-11-17-science",
    uploadDate:"2026-11-17",
    subjectKey:"science",
    title:"Science",
    subject:{name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",subtitle:"17/11/2026 · Module 1 Test · Unit 2 Module 2: Module Opener · What do you think this frog is doing?",scoreByField:true,
      groups:groupsOf([["Module Opener","Unit 2 Module 2 · Student Book page 73",1],["Talk About It","Look · Watch · Observe · Ask",1]]),
      questions:SCI_Q,
      readings:[
        notes("notes-sci-1711","Remember — Science",[
          "📅 Class Diary: 17/11/2026",
          "(17/11) Unit 2 Module 1 Test",
          "(17/11) Module 2: Module Opener (Student Book, page 73)",
          "(17/11) Discover the phenomenon: What do you think this frog is doing?",
          "(17/11) Log in the digital account and watch the video: Discover the Phenomenon Video: Frogs.",
          "(17/11) Talk About It: Look at the photo. Watch the video. What do you observe? What questions do you have?",
          "(17/11) Homework: Re-watch the video."
        ],"Unit 2 Module 2"),
        {id:"talk",title:"Talk About It",byline:"Module 2 Opener · Class Diary 17/11",mode:"reference",images:[IMG("sci-talk-about-it")],text:TALK.join("\n")}
      ]}
  });
})();
