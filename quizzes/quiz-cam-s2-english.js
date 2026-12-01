// Quiz Cambridge Stage 2 · English (Cambridge Global English 2, bản SAMPLE) — mỗi unit một quiz.
// Nguồn: Learner's Book 2 (LB, số trang in 10–163) + Workbook 2 (WB, số trang in 10–135). Trang PDF = số in + 1.
// Ảnh: web/assets/cambridge/s2-english/ (tạo bằng web/_reference/tao_anh_cam-s2-english.py).
// Bỏ qua: bài nghe cần audio (Check your progress của WB, các track nghe-chọn), ô "FPO" (chưa có tranh).
(()=>{
  const IMG=name=>`assets/cambridge/s2-english/${name}.webp`;
  const L="assets/mascot/academy/language.webp",M="assets/mascot/academy/math.webp",S="assets/mascot/academy/science.webp";
  const rotate=(items,key)=>{let hash=0;for(const char of key)hash=(hash*31+char.charCodeAt(0))>>>0;const shift=hash%items.length;return [...items.slice(shift),...items.slice(0,shift)]};
  const choice=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices:rotate(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon)=>({id,label,type:"choice",choices,answer,icon});
  const multi=(id,label,choices,answer,icon)=>({id,label,type:"multi",choices:rotate(choices,id+label),answer,icon});
  const select=(id,label,choices,answer,icon)=>({id,label,type:"select",choices,answer,icon});
  const fill=(id,label,answer,icon)=>({id,label,type:"fill",answer:[answer],icon});
  const free=(id,label,icon)=>({id,label,type:"text-any",icon});
  const pic=(field,img)=>({...field,img,bigImg:true});
  const vis=(field,visual)=>({...field,visual});
  const card=img=>(section,text,fields,explain,extra={})=>({section,text,type:"compound",img,layout:"icon-activity",fields,explain,...extra});
  const la=card(L),math=card(M),sci=card(S);
  const notes=(id,title,lines,byline)=>({id,title,byline,mode:"notes",text:lines.join("\n")});
  const bonus=(id,links,day="17/11")=>({id,title:"Bonus · Video & game",byline:`Links from the Class Diary ${day}`,mode:"bonus",links,text:""});
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};

  // ── Bổ sung 27/11 (CAM-QUIZ-SPEC mục 7–8): helper cho "New words" (bé tự gõ) và "Use it / Think deeper" ──
  const fillA=(id,label,answers,icon)=>({id,label,type:"fill",answer:answers,icon});
  const H=w=>"("+w.split(" ").map(x=>x[0]+" _".repeat(x.length-1)).join("   ")+")";   // gợi ý chữ đầu + số ô
  const word=(id,label,w,alts=[],icon)=>fillA(id,`${label} ${H(w)}`,[w,...alts],icon);
  const pw=(id,img,w,alts=[],label="What is it? Write the word.")=>pic(word(id,label,w,alts),img);
  const order=(id,words,answers,icon="🧩")=>fillA(id,`Put the words in order: ${words}`,answers,icon);
  const flex=(id,label,model,keys,icon="✏️")=>({id,label,type:"fill",answer:[model,...keys],flexible:true,icon});
  const xg=arr=>{const w=arr.filter(c=>c.section.startsWith("New words")).length,d=arr.length-w;return [...(d?[["Use it · Think deeper","Grammar, words and stories in new sentences",d]]:[]),["New words","Type the words",w]]};

  // ── Bổ sung 01/12 (mục 9): dạng đề Cambridge — viết 1st/2nd try, nghe-viết, nối, điền từ có Word Bank ──
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});
  const vw=(id,w,img,alts=[])=>{const a=[w,...alts],f1=fillA(id+"-1",`1st try — look and copy: ${w}`,a,"✏️"),f2={...fillA(id+"-2",`2nd try — write it again ${H(w)}`,a,"🔊"),say:w};return img?[pic(f1,img),pic(f2,img)]:[f1,f2]};
  const lw=(id,w,alts=[])=>({...fillA(id,`Listen and write. ${H(w)}`,[w,...alts],"🔊"),say:w});
  const scr=(id,letters,w,alts=[])=>fillA(id,`Look at the letters and write the word: ${letters}`,[w,...alts],"🔤");
  const gap=(id,sentence,answers)=>fillA(id,sentence,answers,"📝");
  const full=(id,q,model,keys,img)=>{const f=flex(id,`Answer with a full sentence. ${q}`,model,keys,"💬");return img?pic(f,img):f};
  const CPG=arr=>["Cambridge practice","Write · listen · match · fill in",arr.length];

  // Thẻ REMEMBER theo mẫu CAM-QUIZ-SPEC (days, không dùng text)
  const remember=(unit,label,lbHeading,lbItems,wbItems)=>({id:`notes-cam-s2-en-${unit}`,title:`Remember — ${label}`,byline:`Global English 2 · ${label}`,mode:"notes",
    days:[{date:"",heading:lbHeading,items:lbItems},...(wbItems?[{date:"",heading:`Workbook · ${label}`,items:wbItems}]:[])]});
  const ref=(id,title,byline,images,text="")=>({id,title,byline,mode:"reference",images,text,...(text&&id!=="u7-fruit"?{say:true}:{})});   // say:true = đọc to bài đọc (không áp dụng cho bài hát/thơ để trống chữ)
  const SUBJ={name:"English",icon:"📚",accent:"#9b69e8",soft:"#f5efff"};
  const reg=(id,title,subtitle,groups,questions,readings)=>registerQuiz({id,uploadDate:"cam-s2-english",uploadLabel:"English · Global English 2",uploadSet:"Cambridge Stage 2",subjectKey:"language",title,
    subject:{...SUBJ,subtitle,scoreByField:true,groups:groupsOf(groups),questions,readings}});

  // ═════════ STARTER UNIT · Welcome! / The calendar (LB tr. 10–13; Workbook không có Starter) ═════════
  const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const ST_Q=[
    la("Learner's Book Starter 1 · Welcome!","Learner's Book page 10: Look at the big picture. Amara introduces her partner, Rani.",[
      choice("spell","You want to write your partner's name. What do you ask?",["How do you spell your name?","How old are you?","What colour is it?","What day is it today?"],"How do you spell your name?","🔤"),
      choice("likes","Amara says: “This is my partner. Her name is Rani. She likes ___.”",["trees","cars","cats","snow"],"trees","🌳"),
      choice("she","Rani is a girl. Does Amara say She or He?",["She","He"],"She","👧")
    ],"How do you spell your name? · This is my partner. Her name is Rani. She likes trees. Rani is a girl, so Amara says She.",{readingId:"st-welcome"}),
    la("Learner's Book Starter 1 · Language tip","Learner's Book page 10: Look at the chart on the wall in the big picture.",[
      pic(select("his","He is a boy. ___ name is …",["His","Her"],"His","👦"),IMG("starter-hehis-chart")),
      pic(select("her","She is a girl. ___ name is …",["His","Her"],"Her","👧"),IMG("starter-hehis-chart"))
    ],"He is a boy. His name is … · She is a girl. Her name is …"),
    la("Learner's Book Starter 1 · Things we like","Learner's Book page 11: Things we like. What is it?",[
      pic(choice("ice","What is it?",["ice cream","football","flowers","trees"],"ice cream"),IMG("starter-icecream")),
      pic(choice("ball","What is it?",["ice cream","football","flowers","trees"],"football"),IMG("starter-football")),
      pic(choice("flow","What is it?",["ice cream","football","flowers","trees"],"flowers"),IMG("starter-flowers")),
      choice("ilike","Choose the correct sentence.",["I like flowers.","I likes flowers.","I liking flowers."],"I like flowers.","✏️"),
      choice("shelikes","Rani ___ trees.",["likes","like","liking"],"likes","🌳")
    ],"ice cream · football · flowers. I like flowers. She likes trees (he/she + likes)."),
    la("Learner's Book Starter 1 · Introduce your partner","Learner's Book page 11: Introduce your partner.",[
      free("intro","Write about your partner: This is my partner. His/Her name is … He/She likes …","✏️")
    ],"Example: This is my partner. Her name is Rani. She likes trees."),
    la("Learner's Book Starter 1 · A hello and goodbye chant","Learner's Book page 11: Learn a hello and goodbye chant.",[
      choice("hello","How do you say hello in the chant?",["quickly","softly","slowly"],"quickly","👋"),
      choice("bye","How do you say goodbye in the chant?",["softly","quickly","loudly"],"softly","🤫")
    ],"Say hello as quickly as you can. Say goodbye as softly as you can.",{readingId:"st-chant"}),
    la("Learner's Book Starter 2 · The calendar","Learner's Book page 12: Look at the calendar for the month of September.",[
      pic(choice("days","How many days are there in September?",["30","31","12","28"],"30","📅"),IMG("starter-september")),
      pic(choice("last","Which date is the LAST day of September?",["30th September","31st September","1st September"],"30th September","📅"),IMG("starter-september")),
      choice("next","1st September, 2nd September, ___ September",["3rd","4th","5th"],"3rd","🔢")
    ],"There are 30 days in September: 1st, 2nd, 3rd … 30th September."),
    la("Learner's Book Starter 2 · Twelve months in a year","Learner's Book page 12: Twelve months in a year.",[
      choice("twelve","How many months are there in a year?",["12","10","30"],"12","🗓️"),
      choice("after","Which month comes after June?",["July","May","August"],"July","➡️"),
      choice("before","Which month comes before February?",["January","March","December"],"January","⬅️")
    ],"There are twelve months: January, February, March, April, May, June, July, August, September, October, November, December."),
    la("Learner's Book Starter 2 · The birthday chart","Learner's Book pages 12–13: Look at the birthday chart.",[
      pic(choice("april","How many children have birthdays in April?",["2","1","3","0"],"2","🎂"),IMG("starter-birthday-chart")),
      pic(choice("kira","When is Kira's birthday?",["21st April","3rd April","22nd February","21st August"],"21st April","🎂"),IMG("starter-birthday-chart")),
      pic(choice("sami","Look at October. When is Sami's birthday?",["11th October","11th December","1st October","17th May"],"11th October","🎂"),IMG("starter-birthday-chart")),
      pic(choice("most","Which month has the most birthdays?",["July","April","May","December"],"July","🏆"),IMG("starter-birthday-chart")),
      pic(choice("ajay","Whose birthday is on 5th January?",["Ajay","Ava","Efren","Demi"],"Ajay","🎈"),IMG("starter-birthday-chart")),
      pic(multi("none","Which months have no birthdays? Choose 3.",["March","September","November","June","October"],["March","September","November"],"📭"),IMG("starter-birthday-chart"))
    ],"April: Jonah (3rd) and Kira (21st) = 2. Sami: 11th October. July has 3 birthdays (Lily, Danilo, Ernesto). Ajay: 5th January. No birthdays in March, September and November."),
    la("Learner's Book Starter 2 · How do you say it in English?","Learner's Book page 13: What can you say when you don't understand a word in English?",[
      choice("mean","You don't understand the word “dictionary”. What can you say?",["What does dictionary mean?","How old is dictionary?","Where is dictionary going?"],"What does dictionary mean?","❓"),
      pic(choice("volcano","How do you say this in English?",["Volcano.","Mountain.","Rock."],"Volcano.","🌋"),IMG("starter-volcano")),
      multi("look","How can you look up a new word? Choose 3.",["a computer","a mobile phone","a dictionary","a football","an ice cream"],["a computer","a mobile phone","a dictionary"],"🔎")
    ],"What does dictionary mean? · What's a mobile phone? · How do you say … in English? — Volcano. Look it up with a computer, a mobile phone or a dictionary.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const ST_X=[
    la("Use it · he/his, she/her · likes","Learner's Book pages 10–11: Use the words in new sentences.",[
      choice("kira","Kira is a girl. ___ name is Kira.",["Her","His"],"Her","👧"),
      choice("partner","This is my partner. He ___ football.",["likes","like","liking"],"likes","⚽")
    ],"She is a girl → Her name is … · He/She + likes: He likes football."),
    la("Think deeper · The birthday chart","Learner's Book pages 12–13: Look at the birthday chart again.",[
      pic(choice("same","Whose birthday is in the same month as Kira's?",["Jonah","Ajay","Sami","Diego"],"Jonah","🎂"),IMG("starter-birthday-chart")),
      pic(choice("dec","How many children have birthdays in December?",["2","1","3","0"],"2","🎄"),IMG("starter-birthday-chart")),
      choice("between","Which month comes between April and June?",["May","March","July"],"May","📅")
    ],"Kira (21st April) and Jonah (3rd April) both have April birthdays. December: Demi and Diego = 2. April, May, June."),
    la("Think deeper · How do you say it in English?","Learner's Book page 13: What can you say or do when you don't understand a word?",[
      choice("do","You want to say a new word in English. What can you do?",["Look it up in a dictionary.","Say goodbye softly.","Count the days."],"Look it up in a dictionary.","📖")
    ],"Look it up! Use a computer, a mobile phone or a dictionary. Then practise saying it."),
    la("New words · Months and dates","Starter unit: Write the word.",[
      word("apr","The month after March:","April",[],"📅"),
      word("sep","The calendar on page 12 shows this month. It has 30 days:","September",[],"📅"),
      word("dec","The last month of the year:","December",[],"📅"),
      word("first","Write 1st in words:","first",[],"🥇"),
      word("second","Write 2nd in words:","second",[],"🥈"),
      word("third","Write 3rd in words:","third",[],"🥉")
    ],"April · September · December · first · second · third."),
    la("New words · Things we like","Learner's Book page 11: Things we like.",[
      pw("ice",IMG("starter-icecream"),"ice cream",["icecream"]),
      pw("ball",IMG("starter-football"),"football"),
      pw("flow",IMG("starter-flowers"),"flowers",["flower"])
    ],"ice cream · football · flowers."),
    la("New words · Sentences","Learner's Book pages 10–11: Put the words in order. Then write about you.",[
      order("o1","partner / This / my / is",["This is my partner"]),
      order("o2","name / Her / Rani / is",["Her name is Rani"]),
      order("o3","likes / She / trees",["She likes trees"]),
      order("o4","spell / How / you / do / your name",["How do you spell your name"]),
      flex("f1","Write about something you like: I like …","I like flowers.",["like"]),
      flex("f2","When is your birthday? Write: My birthday is …","My birthday is on 5th January.",["birthday"])
    ],"This is my partner. Her name is Rani. She likes trees. How do you spell your name? I like … My birthday is …")
  ];
  // Bổ sung 01/12: Cambridge practice
  const ST_C=[
    la("Cambridge practice · Vocabulary Write","Starter unit: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-ice","ice cream",IMG("starter-icecream"),["icecream"]),
      ...vw("v-ball","football",IMG("starter-football")),
      ...vw("v-flow","flowers",IMG("starter-flowers")),
      ...vw("v-cal","calendar",IMG("starter-september")),
      ...vw("v-vol","volcano",IMG("starter-volcano"))
    ],"ice cream · football · flowers · calendar · volcano."),
    la("Cambridge practice · Listen and write","Starter unit: Listen. Write the word.",[
      lw("l1","partner"),lw("l2","birthday"),lw("l3","dictionary")
    ],"partner · birthday · dictionary."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book pages 10 and 12: Listen. Choose a word from the box.",[
      gap("g1","This is my ___.",["partner"]),
      gap("g2","Her name is Rani. She ___ trees.",["likes"]),
      gap("g3","Look at the ___ for the month of September.",["calendar"]),
      gap("g4","Look at the calendar for the ___ of September.",["month"]),
      gap("g5","There are 30 ___ in September.",["days"])
    ],"This is my partner. Her name is Rani. She likes trees. Look at the calendar for the month of September. There are 30 days in September.",
    {say:"This is my partner. Her name is Rani. She likes trees. Look at the calendar for the month of September. There are 30 days in September.",wordBank:["partner","likes","calendar","month","days","football","birthday"]}),
    la("Cambridge practice · Look and match","Learner's Book pages 11 and 13: Match each picture to the word.",[
      match("m1","Look and match.",[{img:IMG("starter-icecream")},{img:IMG("starter-football")},{img:IMG("starter-flowers")},{img:IMG("starter-volcano")}],["volcano","flowers","ice cream","football"],["ice cream","football","flowers","volcano"])
    ],"ice cream · football · flowers · volcano."),
    la("Cambridge practice · Answer, letters and grammar","Starter unit: Write.",[
      full("a1","When is your birthday?","My birthday is on 5th January.",["birthday"]),
      full("a2","Introduce your partner. Who is this?","This is my partner. Her name is Rani.",["partner","name"]),
      scr("s1","r-e-p-a-n-t-r","partner"),
      scr("s2","t-o-f-o-l-b-a-l","football"),
      gap("f1","How ___ you spell your name?",["do"]),
      gap("f2","There ___ 30 days in September.",["are"])
    ],"My birthday is on … · This is my partner. Her name is … · partner · football · How do you spell your name? · There are 30 days in September.")
  ];
  reg("cam-s2-en-starter","Starter unit · Welcome! · The calendar","Global English 2 · Starter unit · Learner's Book pp. 10–13",
    [["Welcome!","Spell and introduce · he/his, she/her · I like …",5],["The calendar","Dates · months · birthday chart · classroom language",4],...xg(ST_X),CPG(ST_C)],[...ST_Q,...ST_X,...ST_C],[
      remember("starter","Starter unit","Learner's Book · Starter unit · Welcome! · The calendar",[
        "New words: April, September, December, first, second, third, ice cream, football, flowers",
        "Spell your name: How do you spell your name?",
        "Introduce a friend: This is my partner. Her name is Rani. She likes trees.",
        "he / his: He is a boy. His name is …",
        "she / her: She is a girl. Her name is …",
        "Grammar: I like … / He likes … / She likes …",
        "Chant: Say hello as quickly as you can. Say goodbye as softly as you can.",
        "Months: "+MONTHS.join(", "),
        "Dates: 1st, 2nd, 3rd, 5th, 9th, 16th, 23rd, 30th September. There are 30 days in September.",
        "Classroom language: What does dictionary mean? · What's a mobile phone? · How do you say … in English?",
        "Look it up: Use a computer, a mobile phone or a dictionary."
      ]),
      ref("st-welcome","Welcome!","Learner's Book Starter unit · pages 10–11",[IMG("starter-welcome")],"How do you spell your name?\nThis is my partner. Her name is Rani. She likes trees."),
      ref("st-chant","A hello and goodbye chant","Learner's Book Starter unit · page 11 · chant",[IMG("starter-chant")],"")
    ]);

  // ═════════ UNIT 1 · A day at school (LB tr. 14–29 · WB tr. 10–23) ═════════
  const KW1=["book","map","calendar","clock","tablet"];
  const CH1=["School uniforms","First day of school","Art class","Lunchtime"];
  const U1_Q=[
    la("Learner's Book 1.1 · Words around us · Key words","Learner's Book page 15: Listen, point and say. What is it?",[
      pic(select("book","What is it?",KW1,"book"),IMG("u01-kw-book")),
      pic(select("map","What is it?",KW1,"map"),IMG("u01-kw-map")),
      pic(select("cal","What is it?",KW1,"calendar"),IMG("u01-kw-calendar")),
      pic(select("clock","What is it?",KW1,"clock"),IMG("u01-kw-clock")),
      pic(select("tab","What is it?",KW1,"tablet"),IMG("u01-kw-tablet"))
    ],"Key words: book · map · calendar · clock · tablet."),
    la("Learner's Book 1.1 · Days of the week · There is / There are","Learner's Book pages 14–15: Sing a calendar song. Colours and numbers.",[
      pic(choice("today","Look at the sign in the classroom. What day is it today?",["Tuesday","Monday","Wednesday","Sunday"],"Tuesday","📅"),IMG("u01-tuesday-sign")),
      pic(choice("there","Language tip: There ___ three jackets.",["are","is","am"],"are","🧥"),IMG("u01-jackets"))
    ],"Good morning! Today is Tuesday. There is one ruler. There are three jackets."),
    la("Learner's Book 1.1 · Poem: When I open up a book","Learner's Book page 15: Read the poem. Then write a new version: write new words instead of the red words.",[
      multi("red","Which words in the poem are red? Choose 4.",["sports","monkeys","trains","kings","book","page"],["sports","monkeys","trains","kings"],"🔴")
    ],"The red words are: sports, monkeys, trains, kings. You can change them to things you like to read about.",{readingId:"u1-poem"}),
    la("Learner's Book 1.2 · Our busy classroom","Learner's Book page 16: What time is it? · Language detective.",[
      pic(choice("time","What time is it?",["It's three o'clock.","It's twelve o'clock.","It's nine o'clock."],"It's three o'clock.","🕒"),IMG("u01-clock")),
      choice("sings","The children sing. Marco ___.",["sings","sing","singing"],"sings","🎵")
    ],"It's three o'clock. The children sing → Marco sings. The children read → Marco reads."),
    la("Learner's Book 1.2 · Real or make-believe?","Learner's Book page 17: Some books tell stories. Some books give real information.",[
      pic(choice("snowy","Does this book tell a story or give real information?",["It tells a story.","It gives real information."],"It tells a story.","📕"),IMG("u01-snowy-day")),
      pic(choice("winter","Does this book tell a story or give real information?",["It tells a story.","It gives real information."],"It gives real information.","📗"),IMG("u01-animals-winter")),
      choice("char","The people or animals in a story are called ___.",["characters","authors","chapters","titles"],"characters","🐰")
    ],"The Snowy Day tells a story (make-believe). Animals in Winter gives real information. The people or animals in a story are called characters."),
    la("Learner's Book 1.3 · Inside a book · Key words","Learner's Book page 18: Key words.",[
      choice("title","title: ___",["name of a book or story","the writer","the pages of a book"],"name of a book or story","📘"),
      choice("author","author: ___",["the writer","name of a book or story","a picture in a book"],"the writer","✍️"),
      pic(choice("snakes","Workbook page 14: Look at the book cover. Who is the author?",["Henry Wong","Snakes","Henry Chen"],"Henry Wong","🐍"),IMG("u01-wb-snakes"))
    ],"title: name of a book or story · author: the writer. Snakes is the title; Henry Wong is the author."),
    la("Learner's Book 1.3 · The contents page","Learner's Book page 18: A contents page is at the beginning of a book. It tells you what is in the book.",[
      pic(choice("howmany","How many chapters are in this book?",["4","2","10","14"],"4","🔢"),IMG("u01-contents")),
      pic(choice("art","On which page does the chapter “Art class” begin?",["10","3","6","14"],"10","📄"),IMG("u01-contents")),
      pic(select("pa","Look at the picture. In which chapter can you find it?",CH1,"Art class"),IMG("u01-photo-a")),
      pic(select("pb","Look at the picture. In which chapter can you find it?",CH1,"Lunchtime"),IMG("u01-photo-b")),
      pic(select("pc","Look at the picture. In which chapter can you find it?",CH1,"School uniforms"),IMG("u01-photo-c")),
      pic(select("pd","Look at the picture. In which chapter can you find it?",CH1,"First day of school"),IMG("u01-photo-d"))
    ],"Schools Around the World has 4 chapters. Art class begins on page 10. Children painting → Art class. Boys eating lunch in their classroom in Oman → Lunchtime. Sizani and Nandi in their green uniform jackets → School uniforms. Ivan brings flowers for his teacher → First day of school."),
    la("Learner's Book 1.4 · Talking about possessions · Language detective","Learner's Book page 20: Look at different ways of talking about possessions.",[
      choice("yours","Is this your backpack? = Is it ___?",["yours","mine","one"],"yours","🎒"),
      choice("mine","Yes, it's my backpack. = Yes, it's ___.",["mine","yours","one"],"mine","🎒")
    ],"Is this your backpack? = Is it yours? Yes, it's my backpack. = Yes, it's mine. Which backpack? = Which one? The red backpack. = The red one."),
    la("Learner's Book 1.4 · What do they have in their backpacks?","Learner's Book page 21: What is it?",[
      pic(choice("rope","What is it?",["skipping rope","sunglasses","key","lunchbox"],"skipping rope"),IMG("u01-skipping-rope")),
      pic(choice("sung","What is it?",["skipping rope","sunglasses","key","lunchbox"],"sunglasses"),IMG("u01-sunglasses")),
      pic(choice("key","What is it?",["skipping rope","sunglasses","key","lunchbox"],"key"),IMG("u01-key")),
      choice("has","Choose the correct sentence.",["She has a yellow jumper.","She have a yellow jumper.","She having a yellow jumper."],"She has a yellow jumper.","🧶")
    ],"skipping rope · sunglasses · key. He has two keys. She has a yellow jumper."),
    la("Workbook 1.4 · Practice","Workbook page 17: What is missing? Look at the picture.",[
      pic(select("lunch","___ lunchbox",["Elsie's","Oscar's","Jack's","Ivy's"],"Elsie's","🍱"),IMG("u01-wb-missing"))
    ],"Oscar's skipping rope · Elsie's lunchbox · Ivy's notebook and pencil · Jack's jumper."),
    la("Learner's Book 1.5 · Review of short vowels","Learner's Book page 22: Some letters are called consonants and some are called vowels.",[
      multi("vowels","Which letters are vowels? Choose 5.",["A","E","I","O","U","B","T","S"],["A","E","I","O","U"],"🔤"),
      pic(select("umb","Sticker activity: This word begins with a vowel. Which one?",["a","e","i","o","u"],"u"),IMG("u01-umbrella")),
      pic(select("oct","Sticker activity: This word begins with a vowel. Which one?",["a","e","i","o","u"],"o"),IMG("u01-octopus")),
      pic(select("hen","Say the word. Which vowel sound do you hear in the middle?",["a","e","i","o","u"],"e"),IMG("u01-hen")),
      pic(select("fish","Say the word. Which vowel sound do you hear in the middle?",["a","e","i","o","u"],"i"),IMG("u01-fish")),
      pic(select("duck","Say the word. Which vowel sound do you hear in the middle?",["a","e","i","o","u"],"u"),IMG("u01-ducks"))
    ],"A, E, I, O and U are vowels. apple, egg, insect, octopus, umbrella begin with vowels. hen (e) · fish (i) · duck (u)."),
    la("Learner's Book 1.5 · sh, ch, th, tch","Learner's Book page 23: Look and say the sounds of sh, ch, th and tch.",[
      pic(select("catch","Which letters make the special sound in this word?",["sh","ch","th","tch"],"tch"),IMG("u01-catch")),
      pic(select("chips","Which letters make the special sound in this word?",["sh","ch","th","tch"],"ch"),IMG("u01-chips")),
      pic(select("ship","Which letters make the special sound in this word?",["sh","ch","th","tch"],"sh"),IMG("u01-ship")),
      pic(select("thirty","Workbook page 18: Write the missing letters.",["sh","ch","th"],"th"),IMG("u01-wb-thirty"))
    ],"catch (tch) · chips (ch) · ship (sh) · thirty (th)."),
    la("Workbook 1.5 · a or an","Workbook page 19: What is it? Use a or an. We use an before a word that begins with a vowel.",[
      pic(choice("octo","What is it?",["It's an octopus.","It's a octopus."],"It's an octopus.","🐙"),IMG("u01-wb-octopus"))
    ],"We use an before a vowel: It's an octopus. It's an ant. We use a before a consonant: It's a fish."),
    la("Learner's Book 1.6 · Read and respond · My school","Learner's Book pages 24–25: Read “My school”.",[
      choice("live","Where does Fernando live?",["Cebu, the Philippines","Oman","South Africa","Russia"],"Cebu, the Philippines","🏝️"),
      choice("teacher","What is his teacher's name?",["Ms Cruz","Ms Botha","Ms Chen"],"Ms Cruz","👩‍🏫"),
      choice("bulb","Science class: What do they use to make a light bulb turn on?",["batteries and wires","paint and paper","water and soil"],"batteries and wires","💡"),
      choice("snack","Break time: What snack does Fernando eat?",["dried mango","chips","an apple"],"dried mango","🥭"),
      choice("bell","How does Fernando know break time is over?",["When the bell rings.","When it is 2:00.","When his teacher sings."],"When the bell rings.","🔔"),
      choice("first","End of the day: “It's almost 2:00.” What does Fernando do FIRST?",["He tidies up his desk.","He puts on his jacket.","He lines up at the door."],"He tidies up his desk.","🧹"),
      choice("last","What does Fernando do LAST before it is time to go home?",["He puts on his jacket and lines up at the door.","He tidies up his desk.","He puts his homework in his backpack."],"He puts on his jacket and lines up at the door.","🚪")
    ],"Fernando lives in Cebu, the Philippines. His teacher is Ms Cruz. They use batteries and wires to make a light bulb turn on. He eats dried mango. When the bell rings, break time is over. First he tidies up his desk, then he puts his homework in his backpack, then he puts on his jacket and lines up at the door.",{readingId:"u1-myschool"}),
    la("Learner's Book 1.6 · Values: Being responsible","Learner's Book pages 26–27: What does being responsible mean? Writing tip.",[
      multi("resp","Choose 4.",["You take good care of your books and papers.","You use science materials carefully and safely.","You tidy up after yourself.","You remember to do your homework.","You leave your toys on the floor."],["You take good care of your books and papers.","You use science materials carefully and safely.","You tidy up after yourself.","You remember to do your homework."],"✅"),
      choice("we","Writing tip: You write a chapter with other children. “___ are in the second grade.”",["We","I"],"We","✍️")
    ],"Being responsible: take good care of your books and papers, use science materials carefully and safely, tidy up after yourself, remember to do your homework. Write by yourself: I, my. Write with other children: we, our."),
    la("Workbook 1.6 · Look at the pictures and write the words","Workbook page 21: Use the box to help you: maths · pool · paint · marker · science · read · play.",[
      pic(select("read","Which word?",["maths","pool","paint","science","read","play"],"read"),IMG("u01-wb-read")),
      pic(select("paint","Which word?",["maths","pool","paint","science","read","play"],"paint"),IMG("u01-wb-paint")),
      pic(select("pool","Which word?",["maths","pool","paint","science","read","play"],"pool"),IMG("u01-wb-pool"))
    ],"read · paint · pool."),
    la("Learner's Book 1.7 · Project challenge","Learner's Book pages 28–29: Make a survey · Introduce your partner.",[
      choice("age","Introduce your partner: Which question do you ask to find out how old your partner is?",["How old are you?","How do you spell your name?","What colours do you like?"],"How old are you?","🎂"),
      free("subject","What's your favourite school subject? (Science, Maths, English, Music, Art …)","⭐")
    ],"How old are you? — Your partner's favourite subject can be Science, Maths, English, Music or Art.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U1_X=[
    la("Use it · There is / There are · Marco sings","Learner's Book pages 15–16: Choose the correct word for the new sentence.",[
      choice("is","There ___ one ruler.",["is","are"],"is","📏"),
      choice("chairs","How many chairs ___ there?",["are","is"],"are","🪑"),
      choice("tue","What does Marco do on Tuesday? He ___.",["sings","sing","singing"],"sings","🎵")
    ],"There is + one thing; there are + two or more. He/She + sings."),
    la("Use it · Possessions · a or an","Learner's Book page 20 · Workbook pages 16 and 19.",[
      choice("one","Which backpack is Lucy's? The red ___.",["one","mine","yours"],"one","🎒"),
      choice("yours","Point to your partner's box: “That box is ___.”",["yours","mine"],"yours","📦"),
      choice("an","It's ___ umbrella.",["an","a"],"an","☂️"),
      choice("vowel","Which word has the same middle sound as cat?",["catch","cut","pen"],"catch","🐱")
    ],"The red backpack = the red one. This box is mine. That box is yours. an + vowel: an umbrella. cat and catch have the same short a sound."),
    la("Think deeper · Books","Learner's Book pages 17–18: Real or make-believe? Parts of a book.",[
      choice("rasha","Rasha likes learning new things with her dad. Which book is better for her?",["Animals in Winter","The Snowy Day"],"Animals in Winter","📗"),
      choice("contents","Where do you look to find the chapters of a book?",["the contents page","the cover","the author"],"the contents page","📑")
    ],"Animals in Winter gives real information, so it is good for Rasha. The contents page tells you what is in the book."),
    la("Think deeper · My school · Being responsible","Learner's Book pages 24–26: Think about Fernando's school.",[
      choice("safe","Why does Fernando's class follow safety rules in science class?",["To use science materials carefully and safely.","To finish break time.","To go home at 2:00."],"To use science materials carefully and safely.","🔋"),
      choice("resp","What does Fernando do that shows he is responsible?",["He tidies up his desk and puts his homework in his backpack.","He eats dried mango.","He goes outside for break time."],"He tidies up his desk and puts his homework in his backpack.","✅")
    ],"Being responsible: use science materials carefully and safely, tidy up after yourself, remember to do your homework."),
    la("New words · Classroom things","Learner's Book pages 15 and 21: What is it? Write the word.",[
      pw("book",IMG("u01-kw-book"),"book"),
      pw("map",IMG("u01-kw-map"),"map"),
      pw("cal",IMG("u01-kw-calendar"),"calendar"),
      pw("clock",IMG("u01-kw-clock"),"clock"),
      pw("tab",IMG("u01-kw-tablet"),"tablet"),
      pw("sung",IMG("u01-sunglasses"),"sunglasses"),
      pw("key",IMG("u01-key"),"keys",["key"]),
      pw("oct",IMG("u01-octopus"),"octopus")
    ],"book · map · calendar · clock · tablet · sunglasses · keys · octopus."),
    la("New words · Key words and sentences","Learner's Book pages 15, 18 and 20.",[
      word("title","___: name of a book or story","title",[],"📘"),
      word("author","___: the writer","author",[],"✍️"),
      order("o1","backpack / Is / your / this",["Is this your backpack"]),
      order("o2","three / There / jackets / are",["There are three jackets"]),
      flex("f1","Write about your classroom. Use There is or There are.","There is a map on the wall.",["there"])
    ],"title · author · Is this your backpack? · There are three jackets. · There is a map on the wall.")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U1_C=[
    la("Cambridge practice · Vocabulary Write","Unit 1: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-book","book",IMG("u01-kw-book")),
      ...vw("v-map","map",IMG("u01-kw-map")),
      ...vw("v-clock","clock",IMG("u01-kw-clock")),
      ...vw("v-tab","tablet",IMG("u01-kw-tablet")),
      ...vw("v-umb","umbrella",IMG("u01-umbrella"))
    ],"book · map · clock · tablet · umbrella."),
    la("Cambridge practice · Listen and write","Unit 1: Listen. Write the word.",[
      lw("l1","Monday"),lw("l2","Wednesday"),lw("l3","backpack")
    ],"Monday · Wednesday · backpack."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book pages 24–25 · My school: Listen. Choose a word from the box.",[
      gap("g1","In my classroom there are tables and ___.",["chairs"]),
      gap("g2","There are windows with ___.",["curtains"]),
      gap("g3","There is a world ___ and a calendar on the wall.",["map"]),
      gap("g4","I go outside for break time. I have a ___.",["snack"]),
      gap("g5","I eat dried ___.",["mango"])
    ],"In my classroom there are tables and chairs. There are windows with curtains. There is a world map and a calendar on the wall. … I have a snack. I eat dried mango.",
    {readingId:"u1-myschool",say:"In my classroom there are tables and chairs. There are windows with curtains. There is a world map and a calendar on the wall. I have 15 minutes for break time. I go outside for break time. I have a snack. I eat dried mango.",wordBank:["chairs","curtains","map","snack","mango","tablet","clock"]}),
    la("Cambridge practice · Look and match","Learner's Book pages 21–22: What do they have? Match each picture to the word.",[
      match("m1","Look and match.",[{img:IMG("u01-skipping-rope")},{img:IMG("u01-sunglasses")},{img:IMG("u01-key")},{img:IMG("u01-octopus")},{img:IMG("u01-hen")}],["key","hen","skipping rope","octopus","sunglasses"],["skipping rope","sunglasses","key","octopus","hen"])
    ],"skipping rope · sunglasses · key · octopus · hen."),
    la("Cambridge practice · Answer, letters and grammar","Unit 1: Write.",[
      full("a1","What time is it?","It is three o'clock.",["three"],IMG("u01-clock")),
      full("a2","What is the name of your school?","The name of my school is Oceanside Primary School.",["school"]),
      scr("s1","c-l-o-k-c","clock"),
      scr("s2","a-b-k-p-a-c-c-k","backpack"),
      gap("f1","Is this your backpack? Yes, it's ___.",["mine"]),
      gap("f2","There ___ three jackets.",["are"])
    ],"It's three o'clock. · The name of my school is … · clock · backpack · Yes, it's mine. · There are three jackets.")
  ];
  reg("cam-s2-en-u1","Unit 1 · A day at school","Global English 2 · Unit 1 · Learner's Book pp. 14–29 · Workbook pp. 10–23",
    [["Words around us","Key words · days · There is/are · poem",3],["Our busy classroom","Time · Marco sings · real or make-believe",2],["Inside a book","title · author · contents page",2],["Talking about possessions","mine · yours · 's",3],["Short vowels","vowels · sh, ch, th, tch · a/an",3],["My school","Read and respond · being responsible",3],["Project challenge","Survey · introduce your partner",1],...xg(U1_X),CPG(U1_C)],[...U1_Q,...U1_X,...U1_C],[
      remember("u1","Unit 1","Learner's Book · Unit 1 · A day at school",[
        "New words: book, map, calendar, clock, tablet, sunglasses, keys, octopus, title, author",
        "Key words: book, map, calendar, clock, tablet",
        "Days of the week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",
        "Grammar: There is one ruler. There are three jackets.",
        "Time: What time is it? It's three o'clock.",
        "Grammar: The children sing. → Marco sings. The children read. → Marco reads.",
        "Real or make-believe: Stories are not real; they are make-believe. Some books give real information.",
        "characters: The people or animals in a story are called characters.",
        "title: name of a book or story",
        "author: the writer",
        "contents page: A contents page is at the beginning of a book. It tells you what is in the book.",
        "Possessions: Is this your backpack? = Is it yours? Yes, it's my backpack. = Yes, it's mine.",
        "Which one?: Which backpack? = Which one? The red backpack. = The red one.",
        "Vowels: A, E, I, O and U are vowels. The other letters are consonants.",
        "Special sounds: sh (ship, shop) · ch (chips) · th (maths, fifth) · tch (catch)",
        "Being responsible: take good care of your books and papers; tidy up after yourself; remember to do your homework."
      ],[
        "Check your writing: The first word of a sentence begins with a capital letter. A name begins with a capital letter. Most sentences end with a full stop.",
        "a or an: We use an before a word that begins with a vowel (It's an apple). We use a before a word that begins with a consonant (It's a banana).",
        "Possessions: This box is mine. That box is yours. Oscar's skipping rope · Elsie's lunchbox."
      ]),
      ref("u1-poem","When I open up a book","Learner's Book 1.1 · page 15 · poem",[IMG("u01-poem")],""),
      ref("u1-myschool","My school","Learner's Book 1.6 · pages 24–25 · informational text",[IMG("u01-myschool-1"),IMG("u01-myschool-2")],
        "Chapter 1: This is my school\nMy name is Fernando. I live in Cebu, the Philippines. I go to Oceanside Primary School. I am in the second grade. My teacher's name is Ms Cruz.\n\nChapter 2: My classroom\nIn my classroom there are tables and chairs. There are windows with curtains. There is a world map and a calendar on the wall. My teacher puts our artwork on the board. The room looks cheerful and bright!\n\nChapter 3: Science class\nI like science class. We study electricity. We do experiments. Our teacher tells us safety rules. We listen and follow the rules. We use batteries and wires to make a light bulb turn on.\n\nChapter 4: Break time\nI have 15 minutes for break time. I go outside for break time. I have a snack. I eat dried mango. When the bell rings I know break time is over.\n\nChapter 5: End of the day\nIt's almost 2:00. I tidy up my desk. I put my homework in my backpack. I put on my jacket and line up at the door. It's time to go home!")
    ]);

  // ═════════ UNIT 2 · Good neighbours (LB tr. 30–45 · WB tr. 24–37) ═════════
  // WB 2.3 (địa chỉ, thư cho Silvia) là bài viết cá nhân → không ra câu. Báo cáo Miss Dilov (LB 2.2) cần audio → bỏ.
  const KW2=["window cleaner","police officer","reporter","nurse","bus driver"];
  const PREP=["behind","in front of","in","on","under"];
  const LINES=["the rivers and the mountains","the seas and the oceans","the towns and the cities","the whole world"];
  const U2_Q=[
    la("Learner's Book 2.1 · People in your neighbourhood · Key words","Learner's Book page 31: Listen, point and say. Who is it?",[
      pic(select("wc","Who is it?",KW2,"window cleaner"),IMG("u02-kw-window-cleaner")),
      pic(select("po","Who is it?",KW2,"police officer"),IMG("u02-kw-police-officer")),
      pic(select("rep","Who is it?",KW2,"reporter"),IMG("u02-kw-reporter")),
      pic(select("nurse","Who is it?",KW2,"nurse"),IMG("u02-kw-nurse")),
      pic(select("bus","Who is it?",KW2,"bus driver"),IMG("u02-kw-bus-driver"))
    ],"Key words: window cleaner · police officer · reporter · nurse · bus driver."),
    la("Workbook 2.1 · Write the missing words","Workbook page 25: Look at the picture. Write the missing words.",[
      pic(select("drive","The ___ is driving the bus.",KW2,"bus driver"),IMG("u02-wb-street")),
      pic(select("cross","The ___ is helping the lady cross the road.",KW2,"police officer"),IMG("u02-wb-street"))
    ],"The bus driver is driving the bus. The nurse is helping the boy. The reporter is talking to the footballer. The police officer is helping the lady cross the road. The window cleaner is cleaning the window."),
    la("Learner's Book 2.1 · Poem: My neighbourhood","Learner's Book page 31: Read and say the poem.",[
      choice("help","There are neighbours ___ neighbours in my neighbourhood.",["helping","hiding from","running after"],"helping","🤝")
    ],"In the poem, there are neighbours helping neighbours: grandmas, grandpas, cousins, mums and dads, girls and boys.",{readingId:"u2-poem"}),
    la("Learner's Book 2.2 · Jobs · Firefighters","Learner's Book page 32: Read about firefighters.",[
      choice("boots","What do firefighters wear on their feet?",["heavy boots","heavy gloves","a helmet"],"heavy boots","🥾"),
      choice("jacket","Firefighters wear heavy jackets made from materials that ___.",["do not burn","are very light","keep them cold"],"do not burn","🧥"),
      choice("mask","The mask lets the firefighter ___.",["breathe fresh air","see in the dark","hear the bell"],"breathe fresh air","😷")
    ],"Firefighters put out fires and rescue people. They wear heavy boots, heavy jackets made from materials that do not burn, helmets, a mask and an air pack, and heavy gloves. The mask lets the firefighter breathe fresh air.",{readingId:"u2-fire"}),
    la("Workbook 2.2 · Which item belongs to which person?","Workbook page 26: Draw lines to match. Who uses it?",[
      pic(select("ladder","Who uses it?",["window cleaner","firefighter","reporter","nurse"],"window cleaner"),IMG("u02-wb-ladder")),
      pic(select("helmet","Who uses it?",["window cleaner","firefighter","reporter","nurse"],"firefighter"),IMG("u02-wb-helmet")),
      pic(select("mic","Who uses it?",["window cleaner","firefighter","reporter","nurse"],"reporter"),IMG("u02-wb-microphone"))
    ],"Ladder and bucket → window cleaner. Helmet and boots → firefighter. Microphone → reporter."),
    la("Learner's Book 2.3 · Where do you live? · A letter from Silvia","Learner's Book page 34: Read the letter.",[
      choice("age","How old is Silvia?",["eight","seven","ten"],"eight","🎂"),
      choice("floor","Silvia's family lives in an apartment building. Which floor?",["the second floor","the first floor","the tenth floor"],"the second floor","🏢"),
      pic(choice("merida","Look at the map. In which square is Merida?",["D-2","C-1","A-3","B-2"],"D-2","🗺️"),IMG("u02-mexico-map"))
    ],"Silvia Lopez is eight years old. Her family lives on the second floor. She lives in Merida, Mexico (square D-2). Her grandparents live in Mexico City, the capital (square C-1).",{readingId:"u2-letter"}),
    la("Learner's Book 2.3 · Continents","Learner's Book page 35: Key word — continent: Africa is a continent.",[
      pic(choice("na","Silvia lives in Mexico. Which continent is Mexico in?",["North America","South America","Europe","Africa"],"North America","🌎"),IMG("u02-world-map"))
    ],"Mexico is in North America. North America is a continent. Africa is a continent."),
    la("Learner's Book 2.3 · In the lift: Going up!","Learner's Book page 35: Which button does Silvia press to get to each floor?",[
      pic(choice("twelfth","twelfth floor",["12","2","10","11"],"12","🛗"),IMG("u02-lift")),
      pic(choice("fourteenth","fourteenth floor",["14","4","40","13"],"14","🛗"),IMG("u02-lift"))
    ],"third floor → 3 · twelfth floor → 12 · tenth floor → 10 · second floor → 2 · fourteenth floor → 14 · first floor → 1."),
    la("Learner's Book 2.4 · Saying where things are","Learner's Book page 37: Look at the pictures. Where is the ball?",[
      pic(select("behind","The ball is ___ the box.",PREP,"behind"),IMG("u02-prep-behind")),
      pic(select("front","The ball is ___ the box.",PREP,"in front of"),IMG("u02-prep-in-front")),
      pic(select("on","The ball is ___ the box.",PREP,"on"),IMG("u02-prep-on")),
      pic(select("under","The ball is ___ the box.",PREP,"under"),IMG("u02-prep-under"))
    ],"behind · in front of · in · on · under."),
    la("Workbook 2.4 · Focus: next to, behind, between, opposite, on, under","Workbook page 30: All these people work in the community. Read and look.",[
      pic(choice("between","Who is between the police officer and the nurse?",["the reporter","the bus driver","the window cleaner"],"the reporter","🎤"),IMG("u02-wb-workers")),
      pic(choice("cat","Where is the cat?",["on the farmer's shoulder","under the farmer's chair","behind the painter"],"on the farmer's shoulder","🐱"),IMG("u02-wb-farmer"))
    ],"The reporter is between the police officer and the nurse. The bus driver is next to the nurse. The cat is on the farmer's shoulder. The paint pot is under the painter's chair."),
    la("Learner's Book 2.5 · Jobs that end in -er and -or","Learner's Book page 38: sing + er = singer · teach + er = teacher · act + or = actor.",[
      choice("actor","I act. I'm an ___.",["actor","acter","acting"],"actor","🎭"),
      choice("write","I am a writer. I ___ books.",["write","paint","bake"],"write","📚"),
      choice("dancer","Workbook page 32: When a verb ends in -e, we add only -r. I dance. I am a ___.",["dancer","danceer","dancor"],"dancer","💃")
    ],"actor (act + or) · A writer writes books. dance + r = dancer."),
    la("Workbook 2.5 · Crossword clues","Workbook page 33: Complete the crossword puzzle. Use the box: farmer · baker · nurse · painter · sailor.",[
      choice("sailor","I work on boats. I am a …",["sailor","baker","farmer"],"sailor","⛵"),
      choice("farmer","I grow and sell vegetables. I am a …",["farmer","nurse","painter"],"farmer","🥕")
    ],"Across: 2 baker · 3 painter · 5 sailor. Down: 1 farmer · 4 nurse."),
    la("Learner's Book 2.5 · Vowels followed by r","Learner's Book page 39: The spellings -er, -ir, -or and -ur can all stand for the same sound! Which spelling is in the word?",[
      select("sailor","I am a sailor.",["er","ir","or","ur"],"or"),
      select("bird","I am a birdwatcher.",["er","ir","or","ur"],"ir"),
      select("nurse","I am a nurse.",["er","ir","or","ur"],"ur")
    ],"sailor (or) · birdwatcher (ir) · nurse (ur) · writer (er)."),
    la("Learner's Book 2.6 · Read and respond · A lot of kids","Learner's Book pages 40–41: Read the poem by Jeff Moss.",[
      choice("live","Where does the girl in this poem live?",["in an apartment building","in a tree house","on a boat"],"in an apartment building","🏢"),
      choice("wonder","What does the girl wonder?",["if there's a kid she's never met who might be her best friend","if her building is very tall","if it will rain"],"if there's a kid she's never met who might be her best friend","💭")
    ],"The girl lives in an apartment building. She wonders if somewhere there's a kid she's never met, and if they might be best friends.",{readingId:"u2-akids"}),
    la("Learner's Book 2.6 · Language detective: un-","Learner's Book page 42: What is the meaning of un- at the beginning of a word? helpful → unhelpful.",[
      choice("unhappy","Another word for sad that begins with un-:",["unhappy","unhelpful","unfriendly"],"unhappy","😢")
    ],"un- means not: helpful → unhelpful (not helpful). Another word for sad: unhappy."),
    la("Learner's Book 2.6 · Write a letter to an unknown friend","Learner's Book page 42: Look at Diego's letter.",[
      choice("diego","Where does Diego live?",["San Jose, Costa Rica","Merida, Mexico","Cebu, the Philippines"],"San Jose, Costa Rica","🌴")
    ],"Dear unknown friend, My name is Diego. I live in San Jose. San Jose is in Costa Rica. … Your friend, Diego",{readingId:"u2-diego"}),
    la("Learner's Book 2.6 · Values: Taking care of Planet Earth","Learner's Book page 43: Listen and join in the song “We've got the whole world in our hands”.",[
      choice("neigh","People who live in other countries are also our ___.",["neighbours","teachers","firefighters"],"neighbours","🌍"),
      pic(select("seas","Workbook page 35: Which line of the song matches the picture? We've got … in our hands.",LINES,"the seas and the oceans"),IMG("u02-wb-seas")),
      pic(select("towns","Workbook page 35: Which line of the song matches the picture? We've got … in our hands.",LINES,"the towns and the cities"),IMG("u02-wb-towns")),
      pic(select("rivers","Workbook page 35: Which line of the song matches the picture? We've got … in our hands.",LINES,"the rivers and the mountains"),IMG("u02-wb-rivers"))
    ],"The people who live on our street are our neighbours. People who live in other countries are also our neighbours. We all need to work together to take care of Planet Earth.",{readingId:"u2-song"}),
    la("Learner's Book 2.7 · Project challenge · A survey","Learner's Book page 44: What do you want to be? Look at the sample chart.",[
      pic(choice("popular","Which job is the most popular?",["painter","pilot","clothes designer","doctor"],"painter","🎨"),IMG("u02-survey")),
      pic(choice("pilot","How many children want to be a pilot?",["3","4","1","2"],"3","✈️"),IMG("u02-survey"))
    ],"painter: Sam, Vijay, Maya, Franco (4) · pilot: Elsa, Seth, Basil (3) · clothes designer: Lisa, Amir, Layla (3) · doctor: Leon (1). Painter is the most popular."),
    la("Learner's Book 2.7 · Special clothes for special jobs","Learner's Book page 44: What special clothes do a beekeeper, a hockey player and a sea diver wear? Who is it?",[
      pic(select("bee","Who is it?",["beekeeper","hockey player","sea diver"],"beekeeper"),IMG("u02-beekeeper")),
      pic(select("hockey","Who is it?",["beekeeper","hockey player","sea diver"],"hockey player"),IMG("u02-hockey")),
      pic(select("diver","Who is it?",["beekeeper","hockey player","sea diver"],"sea diver"),IMG("u02-diver"))
    ],"beekeeper · hockey player · sea diver. Special clothes keep them safe.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U2_X=[
    la("Use it · Jobs that end in -er and -or · un-","Learner's Book pages 38 and 42: Use the rules with words from the unit.",[
      choice("baker","I bake bread. I am a ___.",["baker","bakeor","bakker"],"baker","🍞"),
      choice("sailor","I sail boats. I am a ___.",["sailor","sailer","sailar"],"sailor","⛵"),
      choice("unfr","not friendly = ___",["unfriendly","refriendly","friendlyun"],"unfriendly","🙁")
    ],"bake → baker, sail → sailor (book spellings). un- means not: friendly → unfriendly."),
    la("Use it · Saying where things are · Floors","Workbook page 30 · Learner's Book page 35.",[
      pic(choice("next","The bus driver is ___ the nurse.",["next to","under","on"],"next to","🚌"),IMG("u02-wb-workers")),
      pic(choice("tenth","Silvia presses button 10. Which floor is it?",["the tenth floor","the first floor","the twelfth floor"],"the tenth floor","🛗"),IMG("u02-lift"))
    ],"The bus driver is next to the nurse. Button 10 → the tenth floor."),
    la("Think deeper · Firefighters · Letters · Neighbours","Learner's Book pages 32, 34 and 43.",[
      choice("helmet","Why do firefighters wear helmets?",["If something falls on a firefighter's head, the helmet keeps the firefighter safe.","To see in the dark.","To keep their hands warm."],"If something falls on a firefighter's head, the helmet keeps the firefighter safe.","⛑️"),
      choice("gloves","Why can firefighters touch hot things?",["They wear heavy gloves.","They wear a mask.","They ride on the fire engine."],"They wear heavy gloves.","🧤"),
      choice("end","How does Silvia end her letter?",["Your friend, Silvia","Dear unknown friend,","My name is Silvia Lopez."],"Your friend, Silvia","✉️"),
      choice("neigh","Why are people in other countries also our neighbours?",["We all need to work together to take care of Planet Earth.","They live on our street.","They are all firefighters."],"We all need to work together to take care of Planet Earth.","🌍")
    ],"The helmet keeps the firefighter safe; heavy gloves let them touch hot things. A letter begins Dear … and ends Your friend, … We all need to work together to take care of Planet Earth."),
    la("New words · People in the neighbourhood","Learner's Book pages 31 and 44: Who is it? Write the job.",[
      pw("wc",IMG("u02-kw-window-cleaner"),"window cleaner",[],"Who is it? Write the job."),
      pw("po",IMG("u02-kw-police-officer"),"police officer",[],"Who is it? Write the job."),
      pw("rep",IMG("u02-kw-reporter"),"reporter",[],"Who is it? Write the job."),
      pw("nur",IMG("u02-kw-nurse"),"nurse",[],"Who is it? Write the job."),
      pw("bus",IMG("u02-kw-bus-driver"),"bus driver",[],"Who is it? Write the job."),
      pw("bee",IMG("u02-beekeeper"),"beekeeper",["bee keeper"],"Who is it? Write the job.")
    ],"window cleaner · police officer · reporter · nurse · bus driver · beekeeper."),
    la("New words · Words and sentences","Learner's Book pages 35 and 38.",[
      word("cont","Key word: Africa is a ___.","continent",[],"🌍"),
      word("singer","sing + er =","singer",[],"🎤"),
      word("teacher","teach + er =","teacher",[],"👩‍🏫"),
      word("actor","act + or =","actor",[],"🎭"),
      word("twelfth","Write the floor in words: 12th =","twelfth",[],"🛗"),
      order("o1","the gift shop / Excuse me / where / is",["Excuse me where is the gift shop"]),
      flex("f1","Write a sentence: When I grow up, I would like to be a …","When I grow up, I would like to be a doctor.",["grow up"])
    ],"continent · singer · teacher · actor · twelfth · Excuse me, where is the gift shop?")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U2_C=[
    la("Cambridge practice · Vocabulary Write","Unit 2: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-nur","nurse",IMG("u02-kw-nurse")),
      ...vw("v-rep","reporter",IMG("u02-kw-reporter")),
      ...vw("v-po","police officer",IMG("u02-kw-police-officer")),
      ...vw("v-bus","bus driver",IMG("u02-kw-bus-driver")),
      ...vw("v-wc","window cleaner",IMG("u02-kw-window-cleaner"))
    ],"nurse · reporter · police officer · bus driver · window cleaner."),
    la("Cambridge practice · Listen and write","Unit 2: Listen. Write the word.",[
      lw("l1","firefighter",["fire fighter"]),lw("l2","neighbour",["neighbor"]),lw("l3","helmet")
    ],"firefighter · neighbour (US: neighbor) · helmet."),
    la("Cambridge practice · Read and choose a word from the box","Workbook page 25: Look at the street picture. Read. Choose a word from the box. Example: The bus driver is driving the bus.",[
      pic(gap("p1","The ___ is helping the boy.",["nurse"]),IMG("u02-wb-street")),
      pic(gap("p2","The ___ is talking to the footballer.",["reporter"]),IMG("u02-wb-street")),
      pic(gap("p3","The ___ is helping the lady cross the road.",["police officer"]),IMG("u02-wb-street")),
      pic(gap("p4","The ___ is cleaning the window.",["window cleaner"]),IMG("u02-wb-street"))
    ],"The nurse is helping the boy. The reporter is talking to the footballer. The police officer is helping the lady cross the road. The window cleaner is cleaning the window.",
    {wordBank:["nurse","reporter","police officer","window cleaner","beekeeper"],wordBankImages:{"nurse":IMG("u02-kw-nurse"),"reporter":IMG("u02-kw-reporter"),"police officer":IMG("u02-kw-police-officer"),"window cleaner":IMG("u02-kw-window-cleaner"),"beekeeper":IMG("u02-beekeeper")}}),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 34 · A letter from Silvia: Listen. Choose a word from the box.",[
      gap("g1","My name is Silvia Lopez. I am ___ years old.",["eight","8"]),
      gap("g2","I live in an ___ building.",["apartment"]),
      gap("g3","My family lives on the ___ floor.",["second"]),
      gap("g4","I live in ___, in a city called Merida.",["Mexico"]),
      gap("g5","I live in Mexico, in a ___ called Merida.",["city"])
    ],"My name is Silvia Lopez. I am eight years old. I live in an apartment building. My family lives on the second floor. … I live in Mexico, in a city called Merida.",
    {readingId:"u2-letter",say:"My name is Silvia Lopez. I am eight years old. I live in an apartment building. My family lives on the second floor. Look at the picture I drew of my building. Can you see me? I live in Mexico, in a city called Merida.",wordBank:["eight","apartment","second","Mexico","city","tenth","Africa"]}),
    la("Cambridge practice · Look and match","Learner's Book page 37: Where is the ball? Match each picture to the words.",[
      match("m1","Look and match.",[{img:IMG("u02-prep-behind")},{img:IMG("u02-prep-in-front")},{img:IMG("u02-prep-on")},{img:IMG("u02-prep-under")}],["on","under","behind","in front of"],["behind","in front of","on","under"])
    ],"behind · in front of · on · under."),
    la("Cambridge practice · Answer, letters and grammar","Unit 2: Write.",[
      full("a1","Where do you live?","I live in an apartment building.",["live"]),
      scr("s1","r-u-s-e-n","nurse"),
      scr("s2","l-a-r-o-s-i","sailor"),
      gap("f1","___ is the nurse helping?",["Who"]),
      gap("f2","Excuse me, ___ is the gift shop?",["where"])
    ],"I live in … · nurse · sailor · Who is the nurse helping? · Excuse me, where is the gift shop?")
  ];
  reg("cam-s2-en-u2","Unit 2 · Good neighbours","Global English 2 · Unit 2 · Learner's Book pp. 30–45 · Workbook pp. 24–37",
    [["People in your neighbourhood","Key words · poem",3],["Jobs","Firefighters · who uses it?",2],["Where do you live?","Letter · map · continents · floors",3],["Saying where things are","behind · in front of · on · under · between",2],["Vowels followed by r","-er, -or · er, ir, or, ur",3],["A lot of kids","Poem · un- · letter · song",4],["Project challenge","Survey · special clothes",2],...xg(U2_X),CPG(U2_C)],[...U2_Q,...U2_X,...U2_C],[
      remember("u2","Unit 2","Learner's Book · Unit 2 · Good neighbours",[
        "New words: window cleaner, police officer, reporter, nurse, bus driver, beekeeper, continent, singer, teacher, actor, twelfth",
        "Key words: window cleaner, police officer, reporter, nurse, bus driver",
        "Questions: What is the police officer doing? Who is the nurse helping?",
        "Firefighters: They wear heavy boots, heavy jackets, helmets, a mask and an air pack, and heavy gloves.",
        "Writing tip: If your teacher is a man, use the word he. If your teacher is a woman, use the word she.",
        "continent: Africa is a continent. Mexico is in North America.",
        "Floors: first, second, third, tenth, twelfth, fourteenth floor",
        "Prepositions: next to, between, opposite, behind, in front of, in, on, under",
        "Ask for directions: Excuse me, where is the gift shop?",
        "Jobs: sing + er = singer · teach + er = teacher · act + or = actor",
        "Language tip: The spellings -er, -ir, -or and -ur can all stand for the same sound.",
        "un-: helpful → unhelpful · happy → unhappy",
        "A letter: Dear unknown friend, … Your friend, Diego",
        "Values: People who live in other countries are also our neighbours."
      ],[
        "Jobs: The names of jobs often end in -er. I teach. I am a teacher.",
        "When a verb ends in -e, we add only -r: I dance. I am a dancer.",
        "Crossword: baker · painter · sailor · farmer · nurse"
      ]),
      ref("u2-poem","My neighbourhood","Learner's Book 2.1 · page 31 · poem",[IMG("u02-poem")],""),
      ref("u2-fire","Jobs · Firefighters","Learner's Book 2.2 · page 32 · informational text",[IMG("u02-firefighters")],
        "Firefighters have important jobs. They put out fires. They rescue people who are inside burning buildings. Firefighters wear special clothes that keep them safe. They wear heavy boots on their feet. They wear heavy jackets made from materials that do not burn. Firefighters wear helmets. If something falls on a firefighter's head, the helmet keeps the firefighter safe. A firefighter wears a mask on their face and an air pack on their back. The mask lets the firefighter breathe fresh air. Firefighters wear heavy gloves on their hands. They can touch hot things with their gloves."),
      ref("u2-letter","A letter from Silvia","Learner's Book 2.3 · page 34 · letter",[IMG("u02-letter")],
        "Dear unknown friend,\nMy name is Silvia Lopez. I am eight years old. I live in an apartment building. My family lives on the second floor. Look at the picture I drew of my building. Can you see me?\nI live in Mexico, in a city called Merida. On the map, Merida is in square D-2. Can you see it?\nMy grandparents live in the largest city in Mexico. It is the capital of Mexico. It is in square C-1 of the map. Can you find the name of the city?\nWhat is the capital of your country? Do you live in the capital?\nI like to travel and meet new friends. Maybe someday you and I will meet!\nYour friend,\nSilvia"),
      ref("u2-akids","A lot of kids","Learner's Book 2.6 · pages 40–41 · poem by Jeff Moss",[IMG("u02-akids-1"),IMG("u02-akids-2")],""),
      ref("u2-diego","Diego's letter","Learner's Book 2.6 · page 42 · letter",[IMG("u02-diego-letter")],
        "Dear unknown friend,\nMy name is Diego.\nI live in San Jose.\nSan Jose is in Costa Rica.\nI like to run and play with my friends.\nMaybe we can meet someday.\nYour friend,\nDiego"),
      ref("u2-song","We've got the whole world in our hands","Learner's Book 2.6 · page 43 · song",[IMG("u02-song")],"")
    ]);

  // ═════════ UNIT 3 · Ready, steady, go! (LB tr. 46–61 · WB tr. 38–51) ═════════
  // WB 3.2 là bài viết cá nhân (người thân thích gì) → không ra câu. WB 3.6 tranh "a" (con vật đang bơi) khó nhận ra → chỉ hỏi tranh "b" (deer) … đã bỏ.
  const ACT3=["wave","stand","hop","fall","flap","wiggle","nod"];
  const BODY=["nose","foot","head","hand","tummy","fingers","toes","leg","arm"];
  const FEEL=["scared","tired","unhappy","angry","confused","excited"];
  const U3_Q=[
    la("Learner's Book 3.1 · Different ways to move","Learner's Book page 47: Listen, say and do. What is the child doing?",[
      pic(select("wave","Which action?",ACT3,"wave"),IMG("u03-wave")),
      pic(select("hop","Which action?",ACT3,"hop"),IMG("u03-hop")),
      pic(select("flap","Which action?",ACT3,"flap"),IMG("u03-flap")),
      pic(select("nod","Which action?",ACT3,"nod"),IMG("u03-nod"))
    ],"Action words: wave · stand · hop · fall · flap · wiggle · nod."),
    la("Workbook 3.1 · Parts of the body","Workbook page 39: Write the words on the lines: nose · foot · head · hand · tummy · fingers · toes · leg · arm.",[
      pic(select("b","What is part b?",BODY,"arm"),IMG("u03-wb-body")),
      pic(select("f","What is part f?",BODY,"nose"),IMG("u03-wb-body"))
    ],"a head · b arm · c hand · d leg · e foot · f nose · g tummy · h fingers · i toes."),
    la("Learner's Book 3.1 · Poem: Reach for the sky!","Learner's Book page 47: Do the actions as you say the poem.",[
      choice("nose","Turn around. Put your finger on your ___.",["nose","toes","head"],"nose","👃")
    ],"Clap your hands, touch your toes. Turn around. Put your finger on your nose …",{readingId:"u3-poem"}),
    la("Learner's Book 3.2 · Write it, read it, do it","Learner's Book page 48: Use one word or phrase from each box: Clap / Wave / Shake … your hands · Tap / Hop on / Stand on … one foot · Nod / Shake / Roll … your head.",[
      choice("hopon","Hop on ___.",["one foot","your hands","your head"],"one foot","🦶"),
      choice("noda","Nod ___.",["your head","one foot","your hands"],"your head","🙂")
    ],"Wave your hands. Hop on one foot. Shake your head."),
    la("Learner's Book 3.2 · Healthy and strong","Learner's Book page 49: Walking, running and cycling are all great ways to keep your body strong. Eating healthy foods is also important. What is it?",[
      pic(select("cyc","Which activity?",["walking","running","dancing","cycling","playing football","skipping rope"],"cycling"),IMG("u03-cycling")),
      pic(select("skip","Which activity?",["walking","running","dancing","cycling","playing football","skipping rope"],"skipping rope"),IMG("u03-skipping")),
      pic(select("carrot","Which food?",["apples","oranges","carrots","soup","yogurt","milk"],"carrots"),IMG("u03-carrots")),
      pic(select("soup","Which food?",["apples","oranges","carrots","soup","yogurt","milk"],"soup"),IMG("u03-soup"))
    ],"cycling · skipping rope · carrots · soup."),
    la("Learner's Book 3.2 · Language tip","Learner's Book page 49: We can count apples. We can't count milk.",[
      choice("milk","Which is correct?",["some milk","some milks","3 milks"],"some milk","🥛")
    ],"We can count apples, so we say: apples or 3 apples or some apples. We can't count milk, so we say: milk or some milk (NOT some milks)."),
    la("Learner's Book 3.3 · What can birds do? · Amazing birds","Learner's Book page 50: Read “Amazing birds”. Use the headings to find the answers.",[
      choice("eggs","All birds have feathers and all birds ___.",["lay eggs","build nests","can fly"],"lay eggs","🥚"),
      choice("small","Which bird has the smallest egg?",["a hummingbird","an ostrich","a penguin"],"a hummingbird","🐦"),
      choice("penguin","Emperor penguins don't build nests. Who balances the egg on his feet?",["the father penguin","the mother penguin","the baby penguin"],"the father penguin","🐧"),
      choice("ostrich","An ostrich can't fly, but it can ___.",["run very fast","swim very fast","build a nest in a tree"],"run very fast","🏃")
    ],"All birds have feathers and lay eggs. A hummingbird has the smallest egg. The father emperor penguin balances the egg on his feet. An ostrich can't fly, but it can run very fast. A penguin can't fly, but it can swim very fast. Ducks and swans can swim and fly.",{readingId:"u3-birds"}),
    la("Learner's Book 3.3 · Key words: all, most, some","Learner's Book page 51: Find the words all, most and some.",[
      choice("most","___ birds can fly, but some birds can't.",["Most","All","No"],"Most","🕊️")
    ],"All birds have feathers. Most birds can fly, but some birds can't. Most birds build nests, but some birds don't."),
    la("Learner's Book 3.3 · What can birds do? · can and can't","Learner's Book page 51: Look at the chart. Say what the birds can and can't do.",[
      pic(choice("goose","Which bird can fly, swim and walk?",["goose","kiwi","hummingbird","falcon"],"goose","🪿"),IMG("u03-can-chart")),
      pic(choice("kiwi","Which sentence is true?",["A kiwi can't fly or swim, but it can walk.","A kiwi can fly and swim.","A kiwi can swim, but it can't walk."],"A kiwi can't fly or swim, but it can walk.","🥝"),IMG("u03-can-chart"))
    ],"A goose can fly, swim and walk. A kiwi can't fly or swim, but it can walk. Use and, but, or: I can run and jump. I can walk, but I can't fly."),
    la("Workbook 3.3 · Which bird?","Workbook page 42: Look at the chart. Read the sentence and find the bird.",[
      pic(choice("parrot","This bird can walk, fly and climb trees, but it can't swim.",["parrot","penguin","crane"],"parrot","🦜"),IMG("u03-wb-bird-chart"))
    ],"The parrot can walk, fly and climb trees, but it can't swim. The crane can walk and fly, but it can't swim or climb trees."),
    la("Learner's Book 3.4 · Describing ongoing actions · Language detective","Learner's Book page 53: When we add -ing …",[
      choice("write","write → ___",["writing","writeing","writting"],"writing","✍️"),
      choice("rip","rip → ___",["ripping","riping","ripeing"],"ripping","📄")
    ],"Verbs that end in silent e: the e disappears (wave → waving, write → writing). One vowel + one consonant: repeat the consonant (rip → ripping, cut → cutting)."),
    la("Learner's Book 3.4 · School field day","Learner's Book page 53: Write the -ing form of these verbs: kick · climb · win · run · balance · hop.",[
      pic(choice("win","win → ___",["winning","wining","wineing"],"winning","🏆"),IMG("u03-field-day")),
      pic(choice("hopping","hop → ___",["hopping","hoping","hopeing"],"hopping","🐰"),IMG("u03-field-day"))
    ],"kicking · climbing · winning · running · balancing · hopping."),
    la("Workbook 3.4 · Focus and Practice","Workbook page 44: What are they doing? Complete the sentences.",[
      pic(choice("clap","(clap) He is ___.",["clapping","claping","clap"],"clapping","👏"),IMG("u03-wb-football")),
      pic(choice("eat","(eat) We ___ ice cream.",["are eating","is eating","are eat"],"are eating","🍦"),IMG("u03-wb-eat")),
      pic(choice("buy","(buy) He ___ fruit.",["is buying","are buying","is buy"],"is buying","🍎"),IMG("u03-wb-buy"))
    ],"He is clapping. We are eating ice cream. They are riding bikes. He is buying fruit."),
    la("Learner's Book 3.5 · Long vowel sounds","Learner's Book page 54: A long vowel sound says the name of the vowel. Listen to the word pairs: Tim — time, Sam — same.",[
      choice("silent","How does the silent e change the sound of the vowel?",["The vowel says its name (long vowel sound).","The vowel has no sound.","The word gets a new first letter."],"The vowel says its name (long vowel sound).","🔤"),
      pic(select("kite","Which vowel sound do you hear in the middle?",["a","i","o"],"i"),IMG("u03-kite")),
      pic(select("cake","Which vowel sound do you hear in the middle?",["a","i","o"],"a"),IMG("u03-cake")),
      pic(select("rope","Which vowel sound do you hear in the middle?",["a","i","o"],"o"),IMG("u03-rope"))
    ],"Silent e makes the vowel say its name: Tim → time, Sam → same. kite (i) · cake (a) · rope (o)."),
    la("Learner's Book 3.5 · The long a sound: a_e, ai, ay","Learner's Book page 54: On a rainy day the snails come out to play. We can sail away to a place on the bay. Which spelling makes the long a sound?",[
      select("rainy","rainy",["a_e","ai","ay"],"ai"),
      select("play","play",["a_e","ai","ay"],"ay"),
      select("place","place",["a_e","ai","ay"],"a_e")
    ],"rainy, snails, sail (ai) · play, away, bay (ay) · place (a_e)."),
    la("Learner's Book 3.5 · Feelings","Learner's Book page 55: Look at the photos. How is each child feeling?",[
      pic(select("tired","How is the child feeling?",FEEL,"tired"),IMG("u03-tired")),
      pic(select("angry","How is the child feeling?",FEEL,"angry"),IMG("u03-angry")),
      pic(select("excited","How is the child feeling?",FEEL,"excited"),IMG("u03-excited"))
    ],"Feelings: scared · tired · unhappy · angry · confused · excited."),
    la("Learner's Book 3.6 · Read and respond · Bear and Turtle have a race","Learner's Book pages 56–58: Read the play.",[
      choice("boast","Turtle 1 says: “Bear is always ___.”",["boasting","sleeping","helping"],"boasting","🐻"),
      choice("pond","Where is the race?",["at the pond","in Bear's cave","in the forest school"],"at the pond","💧"),
      choice("crow","Who says “Ready, steady, go!”?",["Crow","Rabbit","Deer"],"Crow","🐦‍⬛"),
      choice("cave","What does Bear do after he loses the race?",["He goes to his cave.","He swims in the pond.","He sings a song."],"He goes to his cave.","🕳️"),
      pic(choice("howmany","How many turtles were really in the race?",["4","1","2","3"],"4","🐢"),IMG("u03-four-turtles")),
      choice("clever","Turtle 4: “Yes, turtles are not fast, but we are ___!”",["clever","strong","big"],"clever","💡")
    ],"Bear is always boasting. The race is at the pond: Turtle swims, Bear runs. Crow says “Ready, steady, go!”. Bear goes to his cave. There were 4 turtles in the race. Turtles are not fast, but they are clever!",{readingId:"u3-play"}),
    la("Learner's Book 3.6 · Values: Understanding feelings","Learner's Book page 59: A friend has lost a race and is feeling sad and upset.",[
      choice("help","What can you say to help your friend feel better?",["I'm sorry you're sad. It's just a silly race.","You are slow. I won!","Go away."],"I'm sorry you're sad. It's just a silly race.","🤗")
    ],"Deer and Fox say: I'm sorry, Bear. Don't feel sad. It's just a silly race, Bear."),
    la("Learner's Book 3.7 · Project challenge","Learner's Book pages 60–61: Write an animal riddle · Make a counting book: Frog maths.",[
      pic(choice("riddle","Read this riddle. Who am I?",["a turtle","a bear","a bird"],"a turtle","🐢"),IMG("u03-riddle")),
      pic(choice("legs","1 frog has 2 eyes and 4 legs. How many legs do 2 frogs have?",["8","4","6","2"],"8","🐸"),IMG("u03-frogs"))
    ],"The answer to the riddle is a turtle. 2 frogs have 4 eyes and 8 legs.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U3_X=[
    la("Use it · can / can't · and, but, or","Learner's Book page 51 · Workbook page 43.",[
      choice("but","A penguin can swim, ___ it can't fly.",["but","and","or"],"but","🐧"),
      choice("or","A bird can't read ___ ride a bike.",["or","and","but"],"or","🚲"),
      choice("all","___ birds lay eggs.",["All","Some"],"All","🥚")
    ],"but joins two different ideas (can / can't). or after can't. All birds have feathers and all birds lay eggs."),
    la("Use it · Describing ongoing actions · like + -ing","Learner's Book page 52 · Workbook pages 44–45.",[
      choice("are","They ___ playing a game.",["are","is","am"],"are","🎲"),
      choice("cut","She is ___ the paper.",["cutting","cuting","cut"],"cutting","✂️"),
      choice("dance","I like ___.",["dancing","danceing","dance"],"dancing","💃")
    ],"They are playing. cut → cutting (repeat the consonant). dance → dancing (the e disappears)."),
    la("Use it · Long a sound","Workbook page 47: On rainy days, the snails come out to play. Take a train or a plane today.",[
      choice("train","Which word has the long a sound?",["train","cat","hat"],"train","🚆")
    ],"train has the long a sound (ai)."),
    la("Think deeper · Bear and Turtle have a race","Learner's Book pages 56–59: Think about the play.",[
      choice("why","Why do the turtles want to teach Bear a lesson?",["Bear is always boasting.","Bear can't swim.","Bear is very slow."],"Bear is always boasting.","🐻"),
      choice("fair","Was the race fair?",["No. There were four turtles in the race, not one.","Yes. Bear ran very fast."],"No. There were four turtles in the race, not one.","⚖️"),
      choice("feel","How does Bear feel at the end of the race?",["sad","excited","happy"],"sad","😢")
    ],"Bear is always boasting. Four turtles took turns coming up, so the race was not fair. Bear felt sad; Deer and Fox said: Don't feel sad. It's just a silly race."),
    la("New words · Actions and food","Learner's Book pages 47 and 49: What is it? Write the word.",[
      pw("wave",IMG("u03-wave"),"wave",["waving"],"What is the child doing? Write the action word."),
      pw("hop",IMG("u03-hop"),"hop",["hopping"],"What is the child doing? Write the action word."),
      pw("nod",IMG("u03-nod"),"nod",["nodding"],"What is the child doing? Write the action word."),
      pw("carrot",IMG("u03-carrots"),"carrots",["carrot"]),
      pw("soup",IMG("u03-soup"),"soup")
    ],"wave · hop · nod · carrots · soup."),
    la("New words · Long vowels and feelings","Learner's Book pages 54–55: Write the word.",[
      pw("kite",IMG("u03-kite"),"kite"),
      pw("cake",IMG("u03-cake"),"cake"),
      pw("rope",IMG("u03-rope"),"rope"),
      pw("tired",IMG("u03-tired"),"tired",[],"How is the child feeling? Write the word."),
      pw("angry",IMG("u03-angry"),"angry",[],"How is the child feeling? Write the word."),
      pw("excited",IMG("u03-excited"),"excited",[],"How is the child feeling? Write the word.")
    ],"kite · cake · rope (silent e) · tired · angry · excited."),
    la("New words · Sentences","Learner's Book pages 50 and 52: Put the words in order. Then write about you.",[
      order("o1","waving / I'm / it",["I'm waving it","I am waving it","I’m waving it"]),
      order("o2","An ostrich / very fast / can / run",["An ostrich can run very fast"]),
      flex("f1","What do you like doing? Write: I like …","I like dancing.",["like"])
    ],"I'm waving it. An ostrich can run very fast. I like …ing.")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U3_C=[
    la("Cambridge practice · Vocabulary Write","Unit 3: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-car","carrots",IMG("u03-carrots")),
      ...vw("v-soup","soup",IMG("u03-soup")),
      ...vw("v-cyc","cycling",IMG("u03-cycling")),
      ...vw("v-tired","tired",IMG("u03-tired")),
      ...vw("v-exc","excited",IMG("u03-excited"))
    ],"carrots · soup · cycling · tired · excited."),
    la("Cambridge practice · Listen and write","Unit 3 · parts of the body: Listen. Write the word.",[
      lw("l1","head"),lw("l2","fingers"),lw("l3","toes")
    ],"head · fingers · toes."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 50 · Amazing birds: Listen. Choose a word from the box.",[
      gap("g1","All birds have ___ and all birds lay eggs.",["feathers"]),
      gap("g2","A hummingbird has the ___ egg.",["smallest"]),
      gap("g3","An ostrich has the ___ egg.",["biggest"]),
      gap("g4","An ostrich can't fly, but it can ___ very fast.",["run"]),
      gap("g5","A penguin can't fly, but it can ___ very fast.",["swim"])
    ],"All birds have feathers and all birds lay eggs. A hummingbird has the smallest egg. … An ostrich has the biggest egg. … An ostrich can't fly, but it can run very fast. A penguin can't fly, but it can swim very fast.",
    {readingId:"u3-birds",say:"All birds have feathers and all birds lay eggs. A hummingbird has the smallest egg. It is as small as your fingernail. An ostrich has the biggest egg. It is as big as 24 hen's eggs. Most birds can fly, but some birds can't. An ostrich can't fly, but it can run very fast. A penguin can't fly, but it can swim very fast.",wordBank:["feathers","smallest","biggest","run","swim","walk","climb"]}),
    la("Cambridge practice · Look and match","Learner's Book page 47: Match each picture to the action word.",[
      match("m1","Look and match.",[{img:IMG("u03-wave")},{img:IMG("u03-hop")},{img:IMG("u03-flap")},{img:IMG("u03-nod")}],["nod","wave","flap","hop"],["wave","hop","flap","nod"])
    ],"wave · hop · flap · nod."),
    la("Cambridge practice · Answer, letters and grammar","Unit 3: Write.",[
      full("a1","What are they doing?","They are playing football.",["playing","football"],IMG("u03-wb-football")),
      full("a2","Can you wave your hands, hop on one foot and nod your head?","Yes, I can.",["can"]),
      scr("s1","e-p-n-g-u-i-n","penguin"),
      scr("s2","h-c-u-y-m-t","tummy"),
      gap("f1","I can walk, ___ I can't fly.",["but"]),
      gap("f2","I'm ___ it. (wave)",["waving"])
    ],"They are playing football. · Yes, I can. · penguin · tummy · I can walk, but I can't fly. · I'm waving it.")
  ];
  reg("cam-s2-en-u3","Unit 3 · Ready, steady, go!","Global English 2 · Unit 3 · Learner's Book pp. 46–61 · Workbook pp. 38–51",
    [["Different ways to move","Actions · body · poem",3],["Healthy and strong","Commands · activities and food · some milk",3],["What can birds do?","Amazing birds · all, most, some · can/can't",4],["Describing ongoing actions","-ing words",3],["Long vowel sounds","silent e · long a · feelings",3],["Bear and Turtle have a race","Play · feelings",2],["Project challenge","Riddle · frog maths",1],...xg(U3_X),CPG(U3_C)],[...U3_Q,...U3_X,...U3_C],[
      remember("u3","Unit 3","Learner's Book · Unit 3 · Ready, steady, go!",[
        "New words: wave, hop, nod, carrots, soup, kite, cake, rope, tired, angry, excited",
        "Action words: wave, stand, hop, fall, flap, wiggle, nod",
        "Body: head, nose, arm, hand, fingers, tummy, leg, foot, toes",
        "Commands: Wave your hands. Hop on one foot. Shake your head.",
        "Language tip: We can count apples (3 apples, some apples). We can't count milk (some milk, NOT some milks).",
        "all, most, some: All birds have feathers. Most birds can fly, but some birds can't.",
        "and, but, or: I can run and jump. I can walk, but I can't fly. A bird can't read or ride a bike.",
        "Grammar: I'm waving it. You're ripping it. He's cutting it. She's folding it. They're playing a game.",
        "-ing: wave → waving, write → writing (the e disappears) · rip → ripping, cut → cutting (repeat the consonant)",
        "Long vowels: A long vowel sound says the name of the vowel. Tim → time, Sam → same.",
        "Long a: a_e (place), ai (rainy, snails, sail), ay (play, bay)",
        "Feelings: scared, tired, unhappy, angry, confused, excited",
        "Reading tip: Bear and Turtle have a race is a folktale from the Seneca Indians in the United States.",
        "Values: I'm sorry, Bear. Don't feel sad. It's just a silly race."
      ],[
        "Language Focus: all, most, some — All animals can move. All animals need water. Most birds build nests. Some birds can't fly.",
        "Language detective: When a verb ends in a silent -e, remove the -e and add -ing. When a verb ends in 1 vowel and 1 consonant, repeat the consonant and then add -ing.",
        "Silent e words: wave, five, rice, write, rope, plane, home, nine, kite, cake, fire"
      ]),
      ref("u3-poem","Reach for the sky!","Learner's Book 3.1 · page 47 · poem",[IMG("u03-poem")],""),
      ref("u3-birds","Amazing birds","Learner's Book 3.3 · page 50 · informational text",[IMG("u03-birds")],
        "Laying eggs\nAll birds have feathers and all birds lay eggs. A hummingbird has the smallest egg. It is as small as your fingernail. An ostrich has the biggest egg. It is as big as 24 hen's eggs.\n\nBuilding nests\nMost birds build nests for their eggs, but some birds don't. Emperor penguins don't build nests. The father penguin balances the egg on his feet. His tummy keeps the egg warm. Some birds lay their eggs on the ground.\n\nFlying\nMost birds can fly, but some birds can't. An ostrich can't fly, but it can run very fast. A penguin can't fly, but it can swim very fast.\n\nSwimming\nDucks and swans can swim. They can fly too!"),
      ref("u3-play","Bear and Turtle have a race","Learner's Book 3.6 · pages 56–58 · play (a folktale from the Seneca Indians)",[IMG("u03-play-1"),IMG("u03-play-2"),IMG("u03-play-3")],
        "Narrator: One cold winter day, Bear is walking and singing.\nBear: I'm the best in the forest. I'm the fastest runner of all. I'm big and fast and strong and brave! I'm better than you all.\nTurtle 1: Bear is always boasting.\nTurtle 2: Bear makes me angry!\nTurtle 3: I think we need to teach him a lesson.\nNarrator: The turtles whisper together. They have a plan.\nTurtle 2: Good idea!\nTurtle 3: Very clever.\nTurtle 4: Let's do it!\nNarrator: The next day, Bear sees Turtle sitting on a rock.\nBear: What are you doing, Turtle?\nTurtle 1: I'm writing a song: 'I'm the best in the forest. I'm the fastest swimmer of all …'\nBear: That is a silly song! Bears are fast. Turtles are slow.\nTurtle 1: Not when we are swimming. I can swim faster than you can run.\nBear: That is ridiculous. Let's have a race.\nTurtle 1: OK! Let's meet at the pond tomorrow. I can swim, you can run.\nNarrator: The animals come to watch the race.\nRabbit & Frog: We're cheering for Turtle.\nDeer & Fox: We're cheering for Bear.\nCrow: Ready, steady, go!\nTurtle 1: Hurry up, Bear! I'm going faster than you.\nBear: Wow! That turtle is swimming fast!\nTurtle 2: Hurry up, Bear!\nBear: I'm running as fast as I can.\nTurtle 3: Look at me, Bear. I'm winning!\nBear: Oh no, I'm losing the race.\nCrow: Turtle is the winner!\nDeer & Fox: Turtle's won the race!\nRabbit & Frog: Hooray for Turtle!\nBear: I'm going to my cave. I don't want to see anyone.\nDeer: I'm sorry, Bear. Don't feel sad.\nFox: It's just a silly race, Bear.\nNarrator: When everyone is gone, Turtle taps on the ice three times.\nTurtle 4: You can come out now.\nTurtles 1, 2 & 3: We did it! We won!\nTurtle 4: Yes, turtles are not fast, but we are clever!")
    ]);

  // ═════════ UNIT 4 · The big sky (LB tr. 64–79 · WB tr. 52–65) ═════════
  const KW4=["sky","low","high","shadow","long","short"];
  const U4_Q=[
    la("Learner's Book 4.1 · What do you know about shadows?","Learner's Book page 64: Look at the pictures of Sally.",[
      pic(choice("mshadow","In the morning, is Sally's shadow long or short?",["long","short"],"long","🌅"),IMG("u04-morning")),
      pic(choice("dshadow","At midday, is Sally's shadow long or short?",["short","long"],"short","☀️"),IMG("u04-midday")),
      choice("msun","In the morning, is the Sun high or low in the sky?",["low","high"],"low","🌄"),
      choice("dsun","At midday, is the Sun high or low in the sky?",["high","low"],"high","🌞")
    ],"In the morning the Sun is low and the shadow is long. At midday the Sun is high and the shadow is short."),
    la("Learner's Book 4.1 · Key words","Learner's Book page 65: Listen, point and say. Which word?",[
      pic(select("shadow","Which word?",KW4,"shadow"),IMG("u04-kw-shadow")),
      pic(select("high","Which word?",KW4,"high"),IMG("u04-kw-high")),
      pic(select("low","Which word?",KW4,"low"),IMG("u04-kw-low"))
    ],"Key words: sky · low · high · shadow · long · short."),
    la("Learner's Book 4.1 · Poem: My shadow","Learner's Book page 65: Read, listen and act out the poem.",[
      choice("poet","Who wrote the poem “My shadow”?",["Robert Louis Stevenson","Jeff Moss","Professor Clark"],"Robert Louis Stevenson","✍️")
    ],"“My shadow” is a poem by Robert Louis Stevenson.",{readingId:"u4-poem"}),
    la("Learner's Book 4.2 · Light and shadow · A sundial","Learner's Book page 66: Telling time with a shadow. Make a sundial.",[
      choice("sundial","A clock uses hands to point at the numbers. A sundial uses a ___.",["shadow","torch","pencil"],"shadow","🕰️"),
      choice("step1","What do you do FIRST?",["Put a ball of clay on a paper plate.","Push a pencil into the clay.","Mark the shadow in the morning and in the afternoon."],"Put a ball of clay on a paper plate.","1️⃣"),
      choice("step2","What do you do NEXT?",["Push a pencil into the clay.","Look how the shadow moves.","Leave your sundial in a sunny place."],"Push a pencil into the clay.","2️⃣")
    ],"A sundial is like a clock. It uses a shadow. Step 1: Put a ball of clay on a paper plate. Step 2: Push a pencil into the clay. Step 3: Leave your sundial in a sunny place. Step 4: Mark the shadow in the morning and in the afternoon. Step 5: Look how the shadow moves.",{readingId:"u4-sundial"}),
    la("Learner's Book 4.2 · Experiment with shadows","Learner's Book page 67: Outside, the Sun is the source of light that makes shadows.",[
      choice("torch","Inside the classroom, a ___ can be the source of light.",["torch","sundial","shadow"],"torch","🔦"),
      pic(choice("wbmid","Workbook page 55: The torch is above the toy, like the Sun at midday. Is the shadow long or short?",["short","long"],"short","☀️"),IMG("u04-wb-midday")),
      pic(choice("wbeve","Workbook page 55: Now the torch shows the Sun in the evening. Is the shadow long or short?",["long","short"],"long","🌇"),IMG("u04-wb-evening"))
    ],"Inside the classroom, a torch can be the source of light. Sun high (midday) → short shadow. Sun low (evening) → long shadow."),
    la("Learner's Book 4.3 · The Sun, Earth, Moon and stars","Learner's Book page 68: What can we see in the sky?",[
      choice("star","The Sun is a ___ that is at the centre of our solar system.",["star","planet","moon"],"star","⭐"),
      choice("third","Earth is the ___ planet away from the Sun.",["third","first","fourth"],"third","🌍"),
      choice("planets","Key word — planet: How many planets circle around our Sun?",["8","7","3"],"8","🪐"),
      choice("seemoon","Why can we see the Moon?",["because the Sun shines light on it","because it is a star","because it is very close to the Sun"],"because the Sun shines light on it","🌕")
    ],"The Sun is a star at the centre of our solar system. Earth and seven other planets circle around the Sun (8 planets). Earth is the third planet away from the Sun. We can see the Moon because the Sun shines light on it.",{readingId:"u4-sky"}),
    la("Learner's Book 4.3 · Why do we have day and night?","Learner's Book page 69: Try it out!",[
      choice("faces","When the sticker faces the Sun, it is ___.",["day","night"],"day","🌞"),
      choice("night","When it is daytime where you live, it is ___ somewhere else on Earth.",["night","day","midday"],"night","🌙")
    ],"Earth turns slowly round and round. When the sticker faces the Sun, it is day. When it does not face the Sun, it is night. When it is daytime where you live, it is night somewhere else on Earth.",{readingId:"u4-sky"}),
    la("Workbook 4.3 · Find the mistakes","Workbook page 56: Circle the mistake in each sentence. Then choose the correct sentence.",[
      choice("fourth","“Earth is the fourth planet away from the Sun.”",["Earth is the third planet away from the Sun.","Earth is the first planet away from the Sun.","Earth is the fifth planet away from the Sun."],"Earth is the third planet away from the Sun.","✏️"),
      choice("centre","“The Moon is at the centre of the solar system.”",["The Sun is at the centre of the solar system.","The Earth is at the centre of the solar system.","The stars are at the centre of the solar system."],"The Sun is at the centre of the solar system.","✏️")
    ],"Eight planets circle around the Sun. Earth is the third planet away from the Sun. The Sun is at the centre of the solar system. We can see the Sun in the day."),
    la("Learner's Book 4.4 · Using the past simple · A trip to outer space","Learner's Book page 70: Read the poem. Language detective: verbs ending in -ed.",[
      choice("waved","We ___ at the Earth.",["waved","wave","waving"],"waved","👋")
    ],"The words in red end in -ed: travelled, waved, watched. They are verbs. They tell us what the children did.",{readingId:"u4-space"}),
    la("Learner's Book 4.4 · What did you do yesterday?","Learner's Book page 71: Yesterday, Peng walked to the park and he played with his sister.",[
      choice("peng","Who did Peng play with yesterday?",["his sister","his brother","his teacher"],"his sister","👧"),
      select("was","Now: She is … In the past: She ___ …",["was","were"],"was"),
      select("were","Now: They are … In the past: They ___ …",["was","were"],"were")
    ],"Yesterday, Peng walked to the park and he played with his sister. I am → I was · She is → She was · They are → They were."),
    la("Workbook 4.4 · Focus","Workbook page 58: Look at the picture and complete the sentences. Use the words in the box: played · climbed · waved.",[
      pic(select("climb","I ___ the highest mountain in the world.",["played","climbed","waved"],"climbed"),IMG("u04-wb-mountain")),
      pic(select("play","I ___ football in Brazil.",["played","climbed","waved"],"played"),IMG("u04-wb-mountain"))
    ],"I climbed the highest mountain in the world. I played football in Brazil. I waved to the astronauts in the spaceship."),
    la("Learner's Book 4.5 · Long i","Learner's Book page 72: Find the words that end in these spellings: -ite, -ine, -ight.",[
      pic(select("kite","Which spelling is at the end of the word?",["-ite","-ine","-ight"],"-ite"),IMG("u04-kite")),
      pic(select("night","Which spelling is at the end of the word?",["-ite","-ine","-ight"],"-ight"),IMG("u04-night")),
      pic(select("line","Which spelling is at the end of the word?",["-ite","-ine","-ight"],"-ine"),IMG("u04-line"))
    ],"kite (-ite) · night (-ight) · line (-ine). Words that rhyme with bite: kite, night, right."),
    la("Workbook 4.5 · How many long i words?","Workbook page 60: Circle the words with long i sounds.",[
      pic(choice("tigers","“Five white tigers are driving in a line at night.” How many long i words can you find?",["6","4","5","3"],"6","🐯"),IMG("u04-wb-tigers"))
    ],"Five · white · tigers · driving · line · night = 6 long i words."),
    la("Learner's Book 4.5 · Compound words","Learner's Book page 73: A compound word is a big word made of two little words. sunshine = sun + shine.",[
      choice("sunrise","sunrise",["when the sun rises in the morning","a boat with a sail","a coat to wear in the rain"],"when the sun rises in the morning","🌅"),
      choice("raincoat","raincoat",["a coat to wear in the rain","dark glasses to wear in the sunlight","when the sun rises in the morning"],"a coat to wear in the rain","🧥"),
      choice("moonlight","Workbook page 61: moon + ___ = moonlight",["light","shine","time"],"light","🌙")
    ],"sunrise: when the sun rises in the morning · sailboat: a boat with a sail · raincoat: a coat to wear in the rain · sunglasses: dark glasses to wear in the sunlight · moon + light = moonlight."),
    la("Learner's Book 4.5 · Red sky at night","Learner's Book page 73: The words to this song are a type of weather forecast.",[
      choice("delight","Which word rhymes with night in the song?",["delight","morning","warning"],"delight","🌇")
    ],"Red sky at night, sailors' delight (night — delight). Red sky in the morning, sailors take warning (morning — warning)."),
    la("Learner's Book 4.6 · Read and respond · Our trip to the Moon","Learner's Book pages 74–76: Read “Our trip to the Moon”.",[
      choice("prof","Who took the class to the Moon?",["Professor Clark","Ms Cruz","Miss Dilov"],"Professor Clark","👩‍🔬"),
      choice("days","How long did it take to travel to the Moon?",["two days","two weeks","one hour"],"two days","🚀"),
      choice("nap","When they wanted to nap, they strapped themselves into ___.",["sleeping bags","their seats","spacesuits"],"sleeping bags","😴"),
      choice("air","Why do we need spacesuits on the Moon?",["There is no air on the Moon.","The Moon is very cold and wet.","There are a lot of people on the Moon."],"There is no air on the Moon.","👨‍🚀"),
      choice("weigh","On Earth I weigh 30 kilos. Here I only weigh ___!",["5 kilos","30 kilos","60 kilos"],"5 kilos","⚖️"),
      choice("soil","The soil on the Moon was ___.",["dry and dusty","wet and muddy","green and soft"],"dry and dusty","🌑"),
      choice("school","What did they do LAST, back at school?",["They wrote reports and drew pictures.","They floated around in the spaceship.","They jumped over craters."],"They wrote reports and drew pictures.","📝")
    ],"Professor Clark took the class to the Moon. It took two days. They napped in sleeping bags. There is no air on the Moon; the backpack on the spacesuit gives us air to breathe. There is less gravity, so a child weighed 5 kilos instead of 30. The soil was dry and dusty. Back at school, they wrote reports and drew pictures.",{readingId:"u4-moon"}),
    la("Learner's Book 4.6 · Compound words and questions","Learner's Book page 77: Find the compound words. Writing tip.",[
      pic(choice("suit","Workbook page 63: What did you wear on the trip? Unscramble the word: e p a c s  t u i s",["spacesuit","spaceship","backpack"],"spacesuit","🧑‍🚀"),IMG("u04-wb-spacesuit")),
      choice("qmark","A sentence that is a question ends with a ___.",["question mark","full stop","capital letter"],"question mark","❓")
    ],"spacesuit = space + suit. A sentence that is a question ends with a question mark: How big is the Moon?"),
    la("Learner's Book 4.7 · Project challenge · What did you do yesterday?","Learner's Book page 78: Write the past tense of these verbs: play · talk · learn · use · touch · walk · watch · listen.",[
      choice("touch","touch → ___",["touched","touch","touching"],"touched","✋"),
      choice("lastnight","What did you do last night?",["Last night I played with my brother.","Last night I play with my brother.","Last night I playing with my brother."],"Last night I played with my brother.","🌙")
    ],"Past tense: played, talked, learned, used, touched, walked, watched, listened. Last night I played with my brother.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U4_X=[
    la("Use it · Past simple · was / were","Learner's Book page 71: Choose the correct word.",[
      choice("walked","Yesterday, Peng ___ to the park.",["walked","walks","walk"],"walked","🚶"),
      choice("was","Where ___ Paco this afternoon?",["was","were"],"was","🏠"),
      choice("were","Where ___ you last night?",["were","was"],"were","🌙"),
      choice("fly","Which word has the long i sound at the end?",["fly","rainy","sunny"],"fly","🪰")
    ],"Yesterday, Peng walked to the park. He was … / You were … -y says long i in one-syllable words (fly, cry, dry, sky)."),
    la("Think deeper · Shadows","Learner's Book pages 64–65: Why?",[
      choice("long","Why is your shadow long in the evening?",["Because the Sun is low in the sky.","Because the Sun is high in the sky.","Because it is raining."],"Because the Sun is low in the sky.","🌇"),
      choice("light","To make a shadow, you need ___.",["light","water","a sundial"],"light","💡")
    ],"Sun low (morning, evening) → long shadow. Sun high (midday) → short shadow. To make a shadow, you need light."),
    la("Think deeper · Our trip to the Moon","Learner's Book pages 74–77: Think about the story.",[
      choice("jump","Why could the children jump very high on the Moon?",["There is less gravity on the Moon.","The soil was dry and dusty.","They had spacesuits."],"There is less gravity on the Moon.","🦘"),
      choice("bright","Why does Earth look so bright from the Moon?",["It is lit by the light of the Sun.","It is a star.","It is very small."],"It is lit by the light of the Sun.","🌍"),
      choice("sci","Values: What do good scientists do?",["They look carefully, ask questions, and search for the answers.","They count all the stars.","They never ask questions."],"They look carefully, ask questions, and search for the answers.","🔭")
    ],"Less gravity → you weigh less and jump high. Earth is lit by the light of the Sun. Good scientists look carefully, ask questions, and search for the answers."),
    la("New words · Sky words","Learner's Book pages 65 and 72: What is it? Write the word.",[
      pw("shadow",IMG("u04-kw-shadow"),"shadow"),
      pw("kite",IMG("u04-kite"),"kite"),
      pw("night",IMG("u04-night"),"night"),
      pw("line",IMG("u04-line"),"line"),
      word("planet","Key word: 8 ___s circle around our Sun.","planet",["planets"],"🪐")
    ],"shadow · kite · night · line · planet."),
    la("New words · Compound words","Learner's Book page 73: Read the meaning. Write the compound word.",[
      word("sunrise","when the sun rises in the morning:","sunrise",["sun rise"],"🌅"),
      word("sailboat","a boat with a sail:","sailboat",["sail boat"],"⛵"),
      word("raincoat","a coat to wear in the rain:","raincoat",["rain coat"],"🧥"),
      word("sunglasses","dark glasses to wear in the sunlight:","sunglasses",["sun glasses"],"🕶️")
    ],"sunrise · sailboat · raincoat · sunglasses."),
    la("New words · Past simple","Learner's Book pages 70–71: Write the past simple. Then write about you.",[
      word("travel","travel →","travelled",["traveled"],"🚀"),
      word("watch","watch →","watched",[],"👀"),
      word("climb","climb →","climbed",[],"🧗"),
      order("o1","you / did / What / yesterday / do",["What did you do yesterday"]),
      flex("f1","What did you do yesterday? Write: Yesterday, I …","Yesterday, I played with my sister.",["yesterday"])
    ],"travelled (US: traveled) · watched · climbed · What did you do yesterday?")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U4_C=[
    la("Cambridge practice · Vocabulary Write","Unit 4: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-sha","shadow",IMG("u04-kw-shadow")),
      ...vw("v-nig","night",IMG("u04-night")),
      ...vw("v-kite","kite",IMG("u04-kite")),
      ...vw("v-rain","raincoat",IMG("u04-cw-raincoat"),["rain coat"])
    ],"shadow · night · kite · raincoat."),
    la("Cambridge practice · Listen and write","Unit 4: Listen. Write the word.",[
      lw("l1","planet"),lw("l2","Moon"),lw("l3","torch"),lw("l4","sunshine")
    ],"planet · Moon · torch · sunshine."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 68 · The Sun: Listen. Choose a word from the box.",[
      gap("g1","The Sun is a ___ that is at the centre of our solar system.",["star"]),
      gap("g2","The Sun is a star that is at the ___ of our solar system.",["centre","center"]),
      gap("g3","Earth and seven other ___ circle around the Sun.",["planets"]),
      gap("g4","Earth is the ___ planet away from the Sun.",["third"]),
      gap("g5","The Sun gives us heat and ___.",["light"])
    ],"The Sun is a star that is at the centre of our solar system. Earth and seven other planets circle around the Sun. Earth is the third planet away from the Sun. … The Sun gives us heat and light.",
    {readingId:"u4-sky",say:"The Sun is a star that is at the centre of our solar system. Earth and seven other planets circle around the Sun. Earth is the third planet away from the Sun. The Sun is the only star that we can see in the day. The Sun gives us heat and light.",wordBank:["star","centre","planets","third","light","Moon","cold"]}),
    la("Cambridge practice · Look and match","Learner's Book page 73 · Compound words: Match each picture to the word.",[
      match("m1","Look and match.",[{img:IMG("u04-cw-sunrise")},{img:IMG("u04-cw-sailboat")},{img:IMG("u04-cw-sunglasses")},{img:IMG("u04-cw-raincoat")}],["sunglasses","raincoat","sunrise","sailboat"],["sunrise","sailboat","sunglasses","raincoat"])
    ],"sunrise · sailboat · sunglasses · raincoat."),
    la("Cambridge practice · Answer, letters and grammar","Unit 4: Write.",[
      full("a1","In the morning, is the Sun high or low in the sky?","In the morning, the Sun is low in the sky.",["low"],IMG("u04-morning")),
      full("a2","Where were you last night?","Last night I was at home.",["was"]),
      scr("s1","w-a-o-s-h-d","shadow"),
      scr("s2","t-l-e-p-n-a","planet"),
      gap("f1","We ___ very brave. (was / were)",["were"]),
      gap("f2","Where ___ Paco now? (is / was)",["is"])
    ],"The Sun is low in the morning. · Last night I was … · shadow · planet · We were very brave. · Where is Paco now?")
  ];
  reg("cam-s2-en-u4","Unit 4 · The big sky","Global English 2 · Unit 4 · Learner's Book pp. 64–79 · Workbook pp. 52–65",
    [["Shadows","Sally's shadow · key words · poem",3],["Light and shadow","Sundial · torch experiment",2],["The Sun, Earth, Moon and stars","Facts · day and night",3],["Using the past simple","-ed · was/were",3],["Long i","-ite, -ine, -ight · compound words",4],["Our trip to the Moon","Read and respond",2],["Project challenge","What did you do yesterday?",1],...xg(U4_X),CPG(U4_C)],[...U4_Q,...U4_X,...U4_C],[
      remember("u4","Unit 4","Learner's Book · Unit 4 · The big sky",[
        "New words: shadow, kite, night, line, planet, sunrise, sailboat, raincoat, sunglasses, travelled, watched, climbed",
        "Key words: sky, low, high, shadow, long, short",
        "Shadows: In the morning the Sun is low and the shadow is long. At midday the Sun is high and the shadow is short.",
        "Sundial: A sundial is like a clock. A clock uses hands to point at the numbers. A sundial uses a shadow.",
        "Light: Outside, the Sun is the source of light that makes shadows. Inside the classroom, a torch can be the source of light.",
        "planet: 8 planets circle around our Sun",
        "The Sun: The Sun is a star at the centre of our solar system. Earth is the third planet away from the Sun.",
        "Day and night: Earth turns slowly round and round. When it is light, we have day. When it is dark, we have night.",
        "Past simple: travelled, waved, watched, jumped, walked, climbed — verbs ending in -ed tell us what people did.",
        "was / were: I am → I was · She is → She was · They are → They were",
        "Long i: kite (-ite), line (-ine), night (-ight), fly, cry, dry, sky (-y)",
        "compound word: A compound word is a big word made of two little words. sunshine = sun + shine",
        "Writing tip: A sentence that is a question ends with a question mark. How big is the Moon?"
      ],[
        "Mistakes fixed: Eight planets circle around the Sun. Earth is the third planet away from the Sun.",
        "Focus: I climbed the highest mountain in the world. I played football in Brazil. I waved to the astronauts.",
        "Compound words: sunshine, sunlight, moonlight, daytime, nighttime"
      ]),
      ref("u4-poem","My shadow","Learner's Book 4.1 · page 65 · poem by Robert Louis Stevenson",[IMG("u04-poem")],""),
      ref("u4-sundial","Telling time with a shadow","Learner's Book 4.2 · page 66",[IMG("u04-sundial")],
        "A sundial is like a clock. A clock uses hands to point at the numbers. A sundial uses a shadow.\nMake a sundial.\nStep 1: Put a ball of clay on a paper plate.\nStep 2: Push a pencil into the clay.\nStep 3: Leave your sundial in a sunny place.\nStep 4: Mark the shadow in the morning and in the afternoon.\nStep 5: Look how the shadow moves."),
      ref("u4-sky","The Sun, Earth, Moon and stars","Learner's Book 4.3 · pages 68–69 · informational text",[IMG("u04-sky-1"),IMG("u04-sky-2")],
        "The Sun\nThe Sun is a star that is at the centre of our solar system. Earth and seven other planets circle around the Sun. Earth is the third planet away from the Sun. The Sun is the only star that we can see in the day. The Sun gives us heat and light. Without the Sun, there would be no life on Earth.\n\nThe stars\nNobody can count all the stars in the sky. There are too many. Our sun is the closest star to Earth. All the other stars are much farther away. Some of the stars are bigger than our Sun and some of the stars are smaller. Because they are so far away, all the stars look very tiny.\n\nThe Moon\nThe Moon circles around Earth. We can see the Moon because the Sun shines light on it. Sometimes we see a whole round Moon. Sometimes we see only part of the Moon. When people look at a full Moon, sometimes they see a picture. In some places, people say they see a man in the Moon. In other places, people see a Moon rabbit or a Moon frog.\n\nWhy do we have day and night?\nThe Sun shines on our planet, Earth. Earth turns slowly round and round. Part of the Earth faces the Sun. Part of the Earth faces away from the Sun. When it is light, we have day. When it is dark, we have night."),
      ref("u4-space","A trip to outer space","Learner's Book 4.4 · page 70 · action poem",[IMG("u04-space-poem")],""),
      ref("u4-moon","Our trip to the Moon","Learner's Book 4.6 · pages 74–76 · make-believe story with facts",[IMG("u04-moon-1"),IMG("u04-moon-2"),IMG("u04-moon-3")],
        "Last week, we went on a field trip. Professor Clark took us to the Moon!\nIt took two days to travel to the Moon. It was fun to float around in the spaceship!\nWhen we wanted to nap, we strapped ourselves into sleeping bags.\nWhen we arrived at the Moon, Professor Clark gave us our spacesuits.\n(Why do we need spacesuits on the Moon? The Moon is very hot during the day. The spacesuit keeps us cool. There is no air on the Moon. The backpack on the spacesuit gives us air to breathe.)\nOn the Moon there is less gravity than on Earth. That means we weighed much less on the Moon. We jumped over craters. We could jump very high. We looked at the Earth shining big and bright in the sky.\n(Why does Earth look so bright? The Earth looks big and bright in the black sky of the Moon. It is bright because it is lit by the light of the Sun. Earth is 4 times as big as the Moon, so it looks bigger and brighter than the Moon.)\nProfessor Clark said we could take one Moon rock home with us. The soil on the Moon was dry and dusty.\nBack at school, we looked for answers to our questions. We wrote reports and drew pictures. We learned a lot of things about the Moon!")
    ]);

  // ═════════ UNIT 5 · Let's measure (LB tr. 80–95 · WB tr. 66–79) ═════════
  // Bảng hình LB tr.82 có ô trống để dán sticker; đáp án suy ra từ quy luật (mỗi hàng một loại hình) và danh sách mô tả của sách.
  const SHAPES=["circle","square","triangle","rectangle","heart"];
  const DESC=["A big red triangle","A little purple circle","A little orange heart","A little yellow square","A big green rectangle"];
  const U5_Q=[
    la("Learner's Book 5.1 · Using numbers · Count in tens","Learner's Book page 81: Listen, point and say. Count in tens.",[
      choice("forty","ten, twenty, thirty, ___",["forty","fourteen","fifty"],"forty","🔟"),
      choice("hundred","seventy, eighty, ninety, ___",["one hundred","ten","ninety-one"],"one hundred","💯")
    ],"Count in tens: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred."),
    la("Learner's Book 5.2 · Shapes, patterns and numbers","Learner's Book page 82: Name the shapes.",[
      pic(select("tri","Which shape?",SHAPES,"triangle"),IMG("u05-triangle")),
      pic(select("rect","Which shape?",SHAPES,"rectangle"),IMG("u05-rectangle")),
      pic(select("heart","Which shape?",SHAPES,"heart"),IMG("u05-heart"))
    ],"Shapes: circle · square · triangle · rectangle · heart."),
    la("Learner's Book 5.2 · Describe the shapes","Learner's Book page 83: Look at the chart. Each row has one kind of shape. Find the matching description.",[
      pic(select("n3","What is shape number 3?",DESC,"A little yellow square"),IMG("u05-chart")),
      pic(select("n19","What is shape number 19?",DESC,"A little purple circle"),IMG("u05-chart")),
      pic(select("n45","What is shape number 45?",DESC,"A little orange heart"),IMG("u05-chart")),
      choice("order","Language detective: Which do we say first in English, the colour word or the size word?",["big red shapes","red big shapes"],"big red shapes","📏")
    ],"3: a little yellow square · 19: a little purple circle · 21: a big red triangle · 37: a big green rectangle · 45: a little orange heart. We say the size word first: big red shapes, little yellow shapes."),
    la("Learner's Book 5.3 · How did people measure long ago?","Learner's Book pages 84–85: Measuring in ancient Egypt, in ancient Rome and today.",[
      choice("measure","Key word — measure: ___",["find the exact size or amount","count in tens","draw a line"],"find the exact size or amount","📏"),
      choice("rome","Long ago in Rome, people measured in ___.",["footsteps","centimetres","fingers"],"footsteps","👣"),
      choice("metre","There are ___ centimetres in a metre.",["100","10","1000"],"100","📐"),
      choice("hall","What would you use to measure your school hall?",["metres","centimetres"],"metres","🏫")
    ],"measure: find the exact size or amount. Long ago in Egypt, people measured with their fingers, hands and arms. In Rome, people measured in footsteps. Today we use centimetres and metres. There are 100 centimetres in a metre. We use centimetres to measure small things and metres to measure big things."),
    la("Learner's Book 5.4 · Using the past simple (irregular verbs)","Learner's Book page 86: Some verbs add -ed to make the past but other verbs are different!",[
      select("see","see → ___",["saw","seed","seen"],"saw"),
      select("go","Where did you go yesterday? We ___ to the zoo.",["went","goed","go"],"went"),
      select("think","Workbook page 72: think → ___",["thought","thinked","thank"],"thought")
    ],"see → saw (He saw a bear.) · eat → ate (He ate an apple.) · go → went · think → thought · draw → drew · make → made · say → said · feel → felt."),
    la("Learner's Book 5.4 · Clever Birbal","Learner's Book page 87: Read a maths story from India.",[
      choice("drew","What did King Akbar draw on the floor?",["a line","a circle","a picture of a lion"],"a line","〰️"),
      choice("solve","How did Birbal make the king's line shorter?",["He drew a long line under King Akbar's line.","He rubbed out the ends of the line.","He drew a short line next to the king's line."],"He drew a long line under King Akbar's line.","💡"),
      choice("laughed","What did the king do at the end?",["He laughed.","He cried.","He went to sleep."],"He laughed.","😄")
    ],"King Akbar drew a line and asked Birbal to make it shorter without rubbing out the ends. Birbal drew a longer line under it, so the king's line was shorter. King Akbar laughed: “What a clever answer!”",{readingId:"u5-birbal"}),
    la("Workbook 5.4 · Practice","Workbook page 72: Look at the picture and complete the questions and answers.",[
      pic(choice("panda","What did the panda eat this morning?",["It ate bamboo.","It eat bamboo.","It eats a fish."],"It ate bamboo.","🐼"),IMG("u05-wb-panda"))
    ],"What did the panda eat this morning? It ate bamboo."),
    la("Learner's Book 5.5 · Words that sound the same","Learner's Book page 88: I won two prizes. I won one prize too!",[
      choice("eight","Which word sounds the same as eight?",["ate","eat","a"],"ate","8️⃣"),
      choice("for","Workbook page 74: These ___ frogs are for Annisa's friend.",["four","for"],"four","🐸"),
      choice("too","Workbook page 74: Yusuf has two turtles, and Hamza has two turtles ___.",["too","two"],"too","🐢")
    ],"Words that sound the same: one — won · two — too · four — for · eight — ate. These four frogs are for Annisa's friend. Hamza has two turtles too."),
    la("Learner's Book 5.5 · Describing animals: clever, fast, heavy","Learner's Book page 89: Read about each animal. Choose a word to describe the animal.",[
      choice("eleph","An African elephant weighs the same as 100 men. An elephant is ___!",["heavy","fast","clever"],"heavy","🐘"),
      choice("cheetah","A very good runner can run 12 metres in a second. A cheetah can run 30 metres in a second. A cheetah is ___!",["fast","heavy","clever"],"fast","🐆")
    ],"An elephant is heavy! A parrot is clever! A cheetah is fast!"),
    la("Learner's Book 5.5 · Count in twos","Learner's Book page 89: Use the number line to count in twos to 12. 2, 4, 6, 8. Mary's at the cottage gate.",[
      choice("ten","Workbook page 77: two, four, six, eight, ___, twelve",["ten","nine","eleven"],"ten","2️⃣"),
      choice("thirty","Workbook page 77: Counting in tens: ten, twenty, ___, forty",["thirty","thirteen","twenty-one"],"thirty","🔟")
    ],"Count in twos: 2, 4, 6, 8, 10, 12. Count in tens: 10, 20, 30, 40, 50."),
    la("Workbook 5.5 · Finn's maths poem","Workbook page 75: Read Finn's maths poem. Then write how old each person is.",[
      pic(choice("billy","How old is Billy?",["9","3","5","6"],"9","👦"),IMG("u05-wb-finn")),
      pic(choice("finn","Finn says, ‘In four more years, I'll be eleven.’ How old is Finn now?",["7","11","4","15"],"7","🧒"),IMG("u05-wb-finn"))
    ],"Mary is 5, Bea is 3, Billy is 9 (three times Bea), Grandpa is 60. Finn will be 11 in four more years, so he is 7 now."),
    la("Learner's Book 5.6 · Read and respond · Many ways to count to ten","Learner's Book pages 90–92: Read the folktale from Africa.",[
      choice("why","Why did King Leopard want to choose a new king?",["He was getting old and tired.","He wanted to go on a trip.","The animals were angry with him."],"He was getting old and tired.","🐆"),
      choice("rule","What must the animals do in the contest?",["Throw the spear high and say “ten” before it hits the ground.","Run to the river and back.","Count to one hundred."],"Throw the spear high and say “ten” before it hits the ground.","🎯"),
      choice("first","Which animal was the FIRST to try?",["the elephant","the water ox","the chimpanzee","the little antelope"],"the elephant","🐘"),
      choice("ox","How far did the water ox count?",["to 6","to 5","to 8","to 10"],"to 6","🐃"),
      choice("quick","Which animal counted very quickly?",["the chimpanzee","the elephant","the water ox"],"the chimpanzee","🐒"),
      choice("twos","How did Little Antelope count to ten?",["in twos: 2, 4, 6, 8, 10","in tens","very loudly: 1, 2, 3, 4, 5"],"in twos: 2, 4, 6, 8, 10","🦌"),
      multi("words","Which words describe Little Antelope? Choose 3.",["tiny","clever","quiet","big","loud"],["tiny","clever","quiet"],"✨")
    ],"King Leopard was getting old and tired. The animals must throw the spear and say “ten” before it hits the ground. The elephant (to 5), the water ox (to 6) and the chimpanzee (to 8) didn't do it. The tiny, quiet, clever little antelope counted in twos: 2, 4, 6, 8, 10! He became the new king.",{readingId:"u5-count"}),
    la("Workbook 5.6 · Which character? · Write the missing words","Workbook pages 76–77: Read the clues. Use the words: came · very · said · must · first · was · new.",[
      choice("horns","This animal has two horns. It was the second animal to throw the spear.",["Water Ox","Elephant","Chimpanzee","Little Antelope"],"Water Ox","🐃"),
      choice("came","All the animals ___ to the contest.",["came","said","must"],"came","🦁")
    ],"The water ox has two horns and was second. All the animals came to the contest."),
    la("Learner's Book 5.7 · Project challenge","Learner's Book page 94: Make a picture with 100 shapes. Cut out 10 sets of shapes (10 in each set).",[
      choice("hundred","10 sets of 10 shapes. How many shapes is that?",["100","20","10"],"100","🔷")
    ],"10 sets of 10 shapes = 100 shapes (count in tens: 10, 20, 30 … 100).")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U5_X=[
    la("Use it · Size before colour · Measuring","Learner's Book pages 83–85.",[
      choice("order","Which is correct?",["a big green rectangle","a green big rectangle"],"a big green rectangle","🟩"),
      choice("leaf","What would you use to measure a leaf?",["centimetres","metres"],"centimetres","🍃"),
      choice("feet","You and your teacher measure the classroom in footsteps. Why are the answers different?",["Our feet are different sizes.","The classroom changes size.","We count in tens."],"Our feet are different sizes.","👣")
    ],"Size first, then colour: a big green rectangle. Centimetres for small things like a leaf. Footsteps are not all the same size, so today we use the metric system."),
    la("Use it · Irregular past · Words that sound the same","Learner's Book pages 86–88.",[
      choice("ate","He ___ an apple.",["ate","eated","eight"],"ate","🍎"),
      choice("drew","King Akbar ___ a line on the floor.",["drew","drawed","draws"],"drew","✏️"),
      choice("for","These four are ___ you.",["for","four"],"for","🎁")
    ],"eat → ate, draw → drew. four (4) and for sound the same: These four are for you."),
    la("Think deeper · Clever Birbal · Many ways to count to ten","Learner's Book pages 87 and 90–92.",[
      choice("laugh","Why did King Akbar laugh?",["Birbal's answer was clever.","Birbal rubbed out the line.","Birbal drew a circle."],"Birbal's answer was clever.","😄"),
      choice("eleph","Why didn't the elephant win the contest?",["The spear hit the ground before he said “ten”.","He didn't throw the spear.","He counted in twos."],"The spear hit the ground before he said “ten”.","🐘"),
      choice("king","Why is Little Antelope a good king?",["He is very clever.","He is the biggest animal.","He is very loud."],"He is very clever.","👑")
    ],"Birbal made the king's line shorter by drawing a longer line: a clever answer. The elephant only counted to 5 before the spear hit the ground. Little Antelope counted in twos: a new and very clever king."),
    la("New words · Shapes","Learner's Book page 82: What shape is it? Write the word.",[
      vis(word("circle","What shape is it? Write the word.","circle"),{kind:"row",items:["circle:orange"]}),
      vis(word("square","What shape is it? Write the word.","square"),{kind:"row",items:["square:green"]}),
      pw("tri",IMG("u05-triangle"),"triangle",[],"What shape is it? Write the word."),
      pw("rect",IMG("u05-rectangle"),"rectangle",[],"What shape is it? Write the word."),
      pw("heart",IMG("u05-heart"),"heart",[],"What shape is it? Write the word.")
    ],"circle · square · triangle · rectangle · heart."),
    la("New words · Numbers and words that sound the same","Learner's Book pages 81 and 88.",[
      word("forty","Write 40 in words:","forty",[],"🔢"),
      word("ninety","Write 90 in words:","ninety",[],"🔢"),
      word("hundred","Write 100 in words:","one hundred",["a hundred"],"💯"),
      word("one","Write the number word that sounds the same as won:","one",[],"🔤"),
      word("eight","Write the number word that sounds the same as ate:","eight",[],"🔤"),
      word("two","Write the number word that sounds the same as too:","two",[],"🔤"),
      word("measure","Key word: ___: find the exact size or amount","measure",[],"📏"),
      order("o1","a bear / He / saw",["He saw a bear"]),
      flex("f1","Describe the qualities you like in friends: I like friends who are …","I like friends who are kind and funny.",["friends"])
    ],"forty · ninety · one hundred · one/won · eight/ate · two/too · measure · He saw a bear.")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U5_C=[
    la("Cambridge practice · Vocabulary Write","Unit 5: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-tri","triangle",IMG("u05-triangle")),
      ...vw("v-rect","rectangle",IMG("u05-rectangle")),
      ...vw("v-shell","shell",IMG("u05-shell")),
      ...vw("v-brush","paintbrush",IMG("u05-paintbrush"),["paint brush"]),
      ...vw("v-clip","paper clip",IMG("u05-paperclip"),["paperclip"])
    ],"triangle · rectangle · shell · paintbrush · paper clip."),
    la("Cambridge practice · Listen and write","Unit 5: Listen. Write the word.",[
      lw("l1","centimetres",["centimeters","centimetre","centimeter"]),lw("l2","ruler"),lw("l3","twenty")
    ],"centimetres (US: centimeters) · ruler · twenty."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 87 · Clever Birbal: Listen. Choose a word from the box.",[
      gap("g1","One day, King Akbar picked up a piece of ___ and drew a line on the floor.",["chalk"]),
      gap("g2","Then he ___ a long line under King Akbar's line.",["drew"]),
      gap("g3","‘My line is ___ than your line.’",["longer"]),
      gap("g4","‘So your line is ___!’",["shorter"]),
      gap("g5","King Akbar ___.",["laughed"])
    ],"One day, King Akbar picked up a piece of chalk and drew a line on the floor. … Then he drew a long line under King Akbar's line. ‘Look,’ said Birbal. ‘My line is longer than your line. So your line is shorter!’ King Akbar laughed.",
    {readingId:"u5-birbal",say:"One day, King Akbar picked up a piece of chalk and drew a line on the floor. Birbal looked at the line and thought. Then he drew a long line under King Akbar's line. Look, said Birbal. My line is longer than your line. So your line is shorter! King Akbar laughed.",wordBank:["chalk","drew","longer","shorter","laughed","ate","saw"]}),
    la("Cambridge practice · Listen and match","Learner's Book page 86: We went to the zoo. What did you see? Listen and match.",[
      match("m1","Listen and match.",[{img:IMG("u05-lion"),say:"a lion"},{img:IMG("u05-elephant"),say:"an elephant"},{img:IMG("u05-giraffe"),say:"a giraffe"},{img:IMG("u05-cheetah"),say:"a cheetah"},{img:IMG("u05-chimpanzee"),say:"a chimpanzee"}],["a giraffe","a chimpanzee","a lion","a cheetah","an elephant"],["a lion","an elephant","a giraffe","a cheetah","a chimpanzee"])
    ],"a lion · an elephant · a giraffe · a cheetah · a chimpanzee.",{say:"We went to the zoo. I saw a lion, an elephant, a giraffe, a cheetah and a chimpanzee."}),
    la("Cambridge practice · Answer, letters and grammar","Unit 5: Write.",[
      full("a1","Where did you go yesterday?","We went to the zoo.",["went"]),
      full("a2","What did you see?","I saw a lion.",["saw"],IMG("u05-lion")),
      scr("s1","g-e-r-a-f-f-i","giraffe"),
      scr("s2","e-r-c-q-a-s-u","square"),
      gap("f1","What ___ you see?",["did"]),
      gap("f2","Did you see an antelope? No, I ___.",["didn't","didn’t","did not"])
    ],"We went to the zoo. · I saw a lion. · giraffe · square · What did you see? · No, I didn't.")
  ];
  reg("cam-s2-en-u5","Unit 5 · Let's measure","Global English 2 · Unit 5 · Learner's Book pp. 80–95 · Workbook pp. 66–79",
    [["Using numbers","Count in tens",1],["Shapes, patterns and numbers","Shapes · describe · size before colour",2],["How did people measure long ago?","measure · centimetres and metres",1],["Past simple (irregular verbs)","saw, went, thought · Clever Birbal",3],["Words that sound the same","Homophones · clever, fast, heavy · count in twos",4],["Many ways to count to ten","Read and respond",2],["Project challenge","100 shapes",1],...xg(U5_X),CPG(U5_C)],[...U5_Q,...U5_X,...U5_C],[
      remember("u5","Unit 5","Learner's Book · Unit 5 · Let's measure",[
        "New words: circle, square, triangle, rectangle, heart, forty, ninety, one hundred, measure",
        "Count in tens: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred",
        "Shapes: circle, square, triangle, rectangle, heart",
        "Language detective: We say the size word first, then the colour word: big red shapes, little yellow shapes.",
        "measure: find the exact size or amount",
        "Long ago: In Egypt, people measured with their fingers, hands and arms. In Rome, people measured in footsteps.",
        "Today: We use centimetres and metres. There are 100 centimetres in a metre. Centimetres for small things, metres for big things.",
        "Irregular past: see → saw, eat → ate, go → went, think → thought, draw → drew, make → made, say → said",
        "Homophones: one — won, two — too, four — for, eight — ate",
        "Describing animals: An elephant is heavy! A parrot is clever! A cheetah is fast!",
        "Count in twos: 2, 4, 6, 8, 10, 12",
        "Reading tip: Many ways to count to ten is a folktale from Africa.",
        "Good qualities: kind, friendly, happy, funny, clever, quick, strong, fair, honest, brave, patient"
      ],[
        "Language focus: In English, the number word comes before the size and colour word. I won one little blue apple.",
        "Past simple: think – thought, eat – ate, draw – drew, look – looked, laugh – laughed, make – made, see – saw, say – said, feel – felt",
        "Estimate means look and say what you think. cm means centimetre."
      ]),
      ref("u5-birbal","Clever Birbal","Learner's Book 5.4 · page 87 · a maths story from India",[IMG("u05-birbal")],
        "One day, King Akbar picked up a piece of chalk and drew a line on the floor. ‘Birbal,’ he said to his friend, ‘I want you to make this line shorter. But you cannot rub out the ends of the line.’\nBirbal looked at the line and thought. Then he drew a long line under King Akbar's line. ‘Look,’ said Birbal. ‘My line is longer than your line. So your line is shorter!’\nKing Akbar laughed. ‘You are right, Birbal,’ he said. ‘You made my line shorter. What a clever answer!’"),
      ref("u5-count","Many ways to count to ten","Learner's Book 5.6 · pages 90–92 · a folktale from Africa",[IMG("u05-count-1"),IMG("u05-count-2"),IMG("u05-count-3")],
        "A long time ago, Leopard was the king of the forest. One day, he said, ‘I'm getting old and tired. It's time to choose a new king.’ He put up signs in the forest.\nAll the animals came to the contest. King Leopard said, ‘Thank you for coming. Let me explain the contest. You must throw this spear high into the air and quickly count to ten. You must say “ten” before the spear hits the ground. The winner of the contest will be the new king of the forest.’\nThe elephant was the first to try. ‘I'm very big,’ he said. ‘I think I can do it.’ The elephant threw the spear high into the air. ‘1, 2, 3, 4, 5, …,’ he counted loudly. Boom! The spear hit the ground. ‘I'm sorry, Elephant,’ said the king. ‘You didn't do it. You didn't count to ten.’\nThe water ox was second. ‘I'm very strong,’ he said. ‘I think I can do it.’ The water ox threw the spear high into the air, ‘1, 2, 3, 4, 5, 6,’ he counted loudly. Boom! The spear hit the ground. ‘I'm sorry, Water Ox,’ said the king. ‘You didn't do it. You didn't count to ten.’\nThe chimpanzee was third. ‘I can count very quickly,’ he said. ‘I think I can do it.’ The chimpanzee threw the spear high into the air, ‘1, 2, 3, 4, 5, 6, 7, 8,’ he counted quickly. Boom! The spear hit the ground. ‘I'm sorry, Chimpanzee,’ said the king. ‘You didn't do it. You didn't count to ten.’\nThe little antelope was next. ‘Hello, King Leopard,’ he said, quietly. ‘Can I try?’ ‘Of course, little friend,’ said the king. ‘Here is the spear.’\nThe tiny antelope jumped high into the air as he threw the spear. ‘2, 4, 6, 8, 10!’ counted the antelope. Boom! The spear hit the ground.\n‘You did it!’ said the king. ‘Well done, Little Antelope! You counted to ten in twos. What a clever idea! The forest has a new and very clever king!’\n‘Three cheers for King Antelope,’ cried the animals. ‘Hip, hip, hurray! Hip, hip, hurray! Hip, hip, hurray!’")
    ]);

  // ═════════ UNIT 6 · All about bugs (LB tr. 96–111 · WB tr. 80–93) ═════════
  // Câu đố bọ LB 6.7 A: tranh có sẵn đường nối đáp án → không dùng. Bài phỏng vấn Maylin (LB 6.2) cần audio → bỏ.
  const BUGS=["butterfly","bee","cricket","ant","worm","spider"];
  const PREP6=["above","between","in front of","on"];
  const U6_Q=[
    la("Learner's Book 6.1 · Bugs and other garden animals","Learner's Book page 97: Listen, point and say. What is it?",[
      pic(select("bee","What is it?",BUGS,"bee"),IMG("u06-bee")),
      pic(select("cricket","What is it?",BUGS,"cricket"),IMG("u06-cricket")),
      pic(select("worm","What is it?",BUGS,"worm"),IMG("u06-worm")),
      pic(select("spider","What is it?",BUGS,"spider"),IMG("u06-spider"))
    ],"Key words: web · butterfly · bee · cricket · ant · worm · spider."),
    la("Learner's Book 6.1 · Where are they?","Learner's Book page 97: Look at the big picture. Use the words in the box: above · between · in front of · on.",[
      pic(select("frog","The frog is ___ a rock.",PREP6,"on"),IMG("u06-garden")),
      pic(select("web","The web is ___ two branches.",PREP6,"between"),IMG("u06-garden")),
      pic(select("fly","The butterflies are flying ___ the flowers.",PREP6,"above"),IMG("u06-garden"))
    ],"The frog is on a rock. The cricket is in front of the tree. The web is between two branches. The spider is on the web. The butterflies are flying above the flowers."),
    la("Workbook 6.1 · Match the animal to its description","Workbook page 81: Draw a line to match the animal to its description.",[
      select("wings4","It has 4 colourful wings.",BUGS,"butterfly"),
      select("web","It makes a web.",BUGS,"spider"),
      select("nowings","It is an insect that doesn't have wings.",BUGS,"ant")
    ],"butterfly: 4 colourful wings · bee: yellow and black · spider: makes a web · worm: lives in the ground · cricket: has wings but can't fly · ant: an insect that doesn't have wings."),
    la("Learner's Book 6.2 · Crickets and other insects","Learner's Book page 98: What is an insect? A cricket is an insect.",[
      choice("legs","How many legs does an insect have?",["6","8","4"],"6","🦗"),
      multi("insects","Count the legs. Which animals are insects? Choose 4.",["ant","bee","butterfly","cricket","worm","spider"],["ant","bee","butterfly","cricket"],"🐜")
    ],"An insect has 6 legs. Ants, bees, butterflies and crickets are insects. A worm and a spider are not insects (a spider has 8 legs)."),
    la("Workbook 6.2 · Learn about crickets","Workbook page 82: There is a sentence missing under each heading. Find the missing sentence.",[
      pic(select("move","How do crickets move?",["Crickets jump. Their back legs are very strong.","Other crickets understand their songs.","Crickets are different colours and sizes."],"Crickets jump. Their back legs are very strong."),IMG("u06-wb-crickets")),
      pic(select("comm","How do crickets communicate?",["Crickets jump. Their back legs are very strong.","Other crickets understand their songs.","Crickets are different colours and sizes."],"Other crickets understand their songs."),IMG("u06-wb-crickets"))
    ],"What does a cricket look like? Crickets are different colours and sizes. How do crickets move? Crickets jump. Their back legs are very strong. How do crickets communicate? Other crickets understand their songs."),
    la("Learner's Book 6.3 · Ants","Learner's Book page 100: Read “Ants”. Use the headings.",[
      choice("antennae","Ants use their antennae to ___.",["feel, smell and taste","fly","make webs"],"feel, smell and taste","🐜"),
      choice("live","Where do some ants build homes?",["with many rooms under the ground","in webs in the trees","in ponds"],"with many rooms under the ground","🏠"),
      choice("trail","When ants go to find food, they leave a ___.",["smell trail","web","nest"],"smell trail","👃")
    ],"An ant is an insect. It has six legs and two antennae. Ants use their antennae to feel, smell and taste. Some ants build homes with many rooms under the ground. Ants leave a smell trail and carry their food home.",{readingId:"u6-ants"}),
    la("Learner's Book 6.3 · Spiders","Learner's Book page 101: Read “Spiders”.",[
      choice("eight","Spiders are not insects. All spiders have ___ legs.",["eight","six","four"],"eight","🕷️"),
      choice("silk","A spider makes a web from ___ in its body.",["silk","leaves","mud"],"silk","🕸️"),
      choice("fact","Key word — fact: ___",["a true piece of information","a make-believe story","a question"],"a true piece of information","✅")
    ],"Spiders are not insects. All spiders have eight legs. They don't have antennae or wings. A spider makes a web from silk in its body. fact: a true piece of information.",{readingId:"u6-spiders"}),
    la("Workbook 6.3 · How are spiders and ants the same?","Workbook page 84: Circle the sentences that are true for both spiders and insects.",[
      multi("both","Which sentences are true for both ants and spiders? Choose 2.",["They have more than four legs.","They can climb.","They have antennae.","They make webs."],["They have more than four legs.","They can climb."],"🔍")
    ],"Both: more than four legs, they can climb. Only ants: antennae, carry their food home. Only spiders: make webs, more than four eyes."),
    la("Learner's Book 6.4 · Writing questions","Learner's Book page 102: Read the information. Then complete the questions.",[
      choice("bees","Bees are helpful insects. They make honey. Question: ___ do bees help people?",["How","Where","How many"],"How","🐝"),
      choice("hear","Crickets don't have ears. How do crickets hear?",["through special spots on their legs","with their antennae","with their wings"],"through special spots on their legs","🦗"),
      choice("taste","Butterflies don't have mouths. They taste food with their ___.",["feet","wings","antennae"],"feet","🦋")
    ],"How do bees help people? They make honey. Crickets hear sounds through special spots on their legs. Butterflies taste food with their feet."),
    la("Learner's Book 6.4 · Language detective: What? Where? How?","Learner's Book page 103: Fill in the missing question word.",[
      select("what","___ do you eat for breakfast? — I eat yogurt.",["What","Where","How"],"What"),
      select("how","___ do you eat yogurt? — I eat it with a spoon.",["What","Where","How"],"How"),
      choice("order","Workbook page 86: Put the words in the correct order: have / does / many / How / a spider / legs?",["How many legs does a spider have?","How does a spider have many legs?","Does a spider have how many legs?"],"How many legs does a spider have?","🕷️")
    ],"Where do you eat breakfast? I eat breakfast at home. What do you eat for breakfast? I eat yogurt. How do you eat yogurt? I eat it with a spoon. How many legs does a spider have?"),
    la("Learner's Book 6.5 · Find the rhyming word","Learner's Book page 104: Where is the cricket? Each missing word rhymes with the word in red.",[
      pic(select("no","Oh no, oh no! There's a cricket on my ___.",["toe","knee","chest","head"],"toe"),IMG("u06-boy")),
      pic(select("me","Oh poor, poor me. There's a cricket on my ___.",["toe","knee","chest","head"],"knee"),IMG("u06-boy")),
      pic(select("said","Did you hear what I said? There's a cricket on my ___.",["toe","knee","chest","head"],"head"),IMG("u06-boy"))
    ],"no — toe · me — knee · pest — chest · said — head."),
    la("Learner's Book 6.5 · Long e spellings: ee, ea, e","Learner's Book page 105: Which letters stand for the long e sound?",[
      select("bee","bee",["ee","ea","e"],"ee"),
      select("leaf","leaf",["ee","ea","e"],"ea"),
      choice("short","Sometimes ea makes the short e sound, like in head. Which word has the short e sound?",["bread","tea","meat","eat"],"bread","🍞"),
      pic(choice("bump","Listen to the poem: “The bee bumped his head.” Does head have the long e or the short e sound?",["short e","long e"],"short e","🐝"),IMG("u06-beeflea"))
    ],"Long e: knee, bee, feet (ee) · flea, leaf, eat, tea, meat (ea) · me, she (e). Short e with ea: head, bread."),
    la("Learner's Book 6.6 · Read and respond · Little Ant","Learner's Book pages 106–108: Read the folktale from Mexico.",[
      choice("autumn","It was a chilly ___ day.",["autumn","summer","spring"],"autumn","🍂"),
      choice("met","Who did Little Ant meet and play with?",["a beetle and a worm","a cat and a dog","a bee and a flea"],"a beetle and a worm","🪲"),
      choice("leaf","What fell on Little Ant?",["a big leaf","a big rock","a branch"],"a big leaf","🍁"),
      choice("first","Who did Little Ant ask for help FIRST?",["a mouse","a cat","a dog","a flea"],"a mouse","🐭"),
      choice("help","Who helped Little Ant?",["the flea","the dog","the cat"],"the flea","✨"),
      choice("bit","What did the flea do?",["It bit the dog.","It lifted up the leaf.","It chased the mouse."],"It bit the dog.","🐕"),
      choice("lifted","LAST, the mouse ran to Little Ant and ___ the leaf.",["lifted up","fell on","ate"],"lifted up","🍃")
    ],"Little Ant played with a beetle and a worm. A big leaf fell on her. The mouse, the cat and the dog were very busy. Cousin Flea bit the dog. The dog scared the cat. The cat chased the mouse. The mouse lifted up the leaf. Little Ant ran back to her warm home under the ground.",{readingId:"u6-ant"}),
    la("Workbook 6.6 · The solution","Workbook page 90: Write the past tense of the verb in brackets.",[
      select("scare","The dog ___ the cat. (scare)",["scared","scare","scaring"],"scared"),
      select("run","Little Ant ___ home to her mother. (run)",["ran","runned","run"],"ran")
    ],"Cousin Flea bit the dog. The dog scared the cat. The cat chased the mouse. The mouse lifted the leaf. Little Ant ran home to her mother."),
    la("Learner's Book 6.7 · Project challenge · A life cycle poem","Learner's Book page 110: Learn about the life cycle of a caterpillar.",[
      pic(choice("becomes","Fuzzy little caterpillar … Now she's a ___!",["butterfly","chrysalis","cricket"],"butterfly","🦋"),IMG("u06-lifecycle"))
    ],"Life cycle: caterpillar → chrysalis → butterfly.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U6_X=[
    la("Use it · Question words","Workbook page 86 · Learner's Book page 102.",[
      choice("where","Bee: ___ do butterflies sleep? Butterfly: In trees or shrubs.",["Where","What","How many"],"Where","🦋"),
      choice("howmany","Bee: ___ wings do butterflies have? Butterfly: 4.",["How many","Where","What"],"How many","🔢"),
      choice("ears","Do crickets have ears?",["No, they don't.","Yes, they do."],"No, they don't.","🦗")
    ],"Where → a place. How many → a number. Crickets don't have ears; they hear through special spots on their legs."),
    la("Think deeper · Insects and spiders","Learner's Book pages 98–101.",[
      choice("spider","A spider is not an insect. Why?",["It has eight legs.","It has six legs.","It can climb."],"It has eight legs.","🕷️"),
      choice("trail","Why do ants leave a smell trail?",["So they can carry their food home, following the trail.","So spiders can find them.","To make a web."],"So they can carry their food home, following the trail.","🐜")
    ],"Insects have 6 legs; spiders have 8 legs, so a spider is not an insect. Ants follow their smell trail to carry food home."),
    la("Use it · Long e and rhymes","Learner's Book pages 104–105.",[
      choice("notlong","Which word does NOT have the long e sound?",["bread","feet","leaf","she"],"bread","🍞"),
      choice("rhyme","Which word rhymes with bee?",["tea","bed","head"],"tea","🐝")
    ],"bread has the short e sound. bee, tea, flea, me rhyme."),
    la("Think deeper · Little Ant","Learner's Book pages 106–109: Think about the story.",[
      choice("busy","Why did the mouse, the cat and the dog not help Little Ant?",["They said they were very busy.","They were scared of the leaf.","They were asleep."],"They said they were very busy.","⏰"),
      choice("scare","Why did the dog scare the cat?",["The flea bit the dog.","The cat chased the mouse.","The wind blew."],"The flea bit the dog.","🐕"),
      choice("value","Values: Who was helpful in the story?",["Cousin Flea","the mouse at the start","the dog at the start"],"Cousin Flea","🤝")
    ],"The mouse, cat and dog said they were very busy. The flea bit the dog → the dog scared the cat → the cat chased the mouse → the mouse lifted the leaf. Everyone needs a little help sometimes."),
    la("New words · Garden animals","Learner's Book page 97: What is it? Write the word.",[
      pw("bee",IMG("u06-bee"),"bee"),
      pw("cricket",IMG("u06-cricket"),"cricket"),
      pw("worm",IMG("u06-worm"),"worm"),
      pw("spider",IMG("u06-spider"),"spider")
    ],"bee · cricket · worm · spider."),
    la("New words · Facts and past simple","Learner's Book pages 100–108.",[
      word("fact","Key word: ___: a true piece of information","fact",[],"✅"),
      word("honey","Bees make it. People like eating it:","honey",[],"🍯"),
      word("silk","A spider makes a web from ___ in its body.","silk",[],"🕸️"),
      word("bit","bite →","bit",[],"🦟"),
      word("blew","blow →","blew",[],"🌬️"),
      word("ran","run →","ran",[],"🏃"),
      order("o1","legs / How many / does / a spider / have",["How many legs does a spider have"]),
      order("o2","crickets / What / eat / do",["What do crickets eat"]),
      flex("f1","Write a fact about an insect: An ant has …","An ant has six legs.",["legs"])
    ],"fact · honey · silk · bit · blew · ran · How many legs does a spider have? · What do crickets eat?")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U6_C=[
    la("Cambridge practice · Vocabulary Write","Unit 6: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-bee","bee",IMG("u06-bee")),
      ...vw("v-cri","cricket",IMG("u06-cricket")),
      ...vw("v-worm","worm",IMG("u06-worm")),
      ...vw("v-spi","spider",IMG("u06-spider")),
      ...vw("v-but","butterfly",IMG("u06-butterfly"))
    ],"bee · cricket · worm · spider · butterfly."),
    la("Cambridge practice · Listen and write","Unit 6: Listen. Write the word.",[
      lw("l1","insect"),lw("l2","wings"),lw("l3","antennae",["antennas"])
    ],"insect · wings · antennae."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 101 · Spiders: Listen. Choose a word from the box.",[
      gap("g1","Spiders are not insects. All spiders have ___ legs.",["eight","8"]),
      gap("g2","They don't have antennae or ___.",["wings"]),
      gap("g3","A spider makes a ___ from silk in its body.",["web"]),
      gap("g4","The silk is very light and very ___.",["strong"]),
      gap("g5","Most spiders eat ___.",["insects"])
    ],"Spiders are not insects. All spiders have eight legs. They don't have antennae or wings. … A spider makes a web from silk in its body. The silk is very light and very strong. Most spiders eat insects.",
    {readingId:"u6-spiders",say:"Spiders are not insects. All spiders have eight legs. They don't have antennae or wings. Some spiders live under the ground. Others make webs. A spider makes a web from silk in its body. The silk is very light and very strong. Most spiders eat insects.",wordBank:["eight","wings","web","strong","insects","six","honey"]}),
    la("Cambridge practice · Look and match","Learner's Book page 97: Match each picture to the word.",[
      match("m1","Look and match.",[{img:IMG("u06-ant")},{img:IMG("u06-butterfly")},{img:IMG("u06-spider")},{img:IMG("u06-worm")},{img:IMG("u06-cricket")}],["worm","cricket","ant","spider","butterfly"],["ant","butterfly","spider","worm","cricket"])
    ],"ant · butterfly · spider · worm · cricket."),
    la("Cambridge practice · Answer, letters and grammar","Unit 6: Write.",[
      full("a1","How many legs does an insect have?","An insect has six legs.",["six"]),
      full("a2","What do spiders eat?","Most spiders eat insects.",["insects"]),
      scr("s1","t-u-b-l-f-e-t-y-r","butterfly"),
      scr("s2","d-r-s-p-i-e","spider"),
      gap("f1","___ do you eat breakfast? I eat breakfast at home.",["Where"]),
      gap("f2","How ___ legs does a spider have?",["many"])
    ],"An insect has six legs. · Most spiders eat insects. · butterfly · spider · Where do you eat breakfast? · How many legs does a spider have?")
  ];
  reg("cam-s2-en-u6","Unit 6 · All about bugs","Global English 2 · Unit 6 · Learner's Book pp. 96–111 · Workbook pp. 80–93",
    [["Bugs and other garden animals","Key words · where are they?",3],["Crickets and other insects","What is an insect?",2],["Ants and spiders","Facts · same and different",3],["Writing questions","How? What? Where?",2],["Rhyming words, long e","Rhymes · ee, ea, e",2],["Little Ant","Read and respond · past tense",2],["Project challenge","Life cycle",1],...xg(U6_X),CPG(U6_C)],[...U6_Q,...U6_X,...U6_C],[
      remember("u6","Unit 6","Learner's Book · Unit 6 · All about bugs",[
        "New words: bee, cricket, worm, spider, fact, honey, silk, bit, blew, ran",
        "Key words: web, butterfly, bee, cricket, ant, worm, spider",
        "Prepositions: above, between, in front of, on",
        "Insects: An insect has 6 legs. A cricket is an insect. It has antennae and wings.",
        "Ants: An ant is an insect. It has six legs and two antennae. Ants use their antennae to feel, smell and taste.",
        "Spiders: Spiders are not insects. All spiders have eight legs. They don't have antennae or wings.",
        "fact: a true piece of information",
        "Question words: Where do you eat breakfast? What do you eat for breakfast? How do you eat yogurt? I eat it with a spoon.",
        "Bug facts: Bees make honey. Silkworms make silk. Crickets hear through special spots on their legs. Butterflies taste food with their feet.",
        "Rhymes: no — toe · me — knee · pest — chest · said — head",
        "Long e: ee (bee, knee, feet), ea (leaf, eat, tea, meat), e (me, she). Short e with ea: head, bread.",
        "Reading tip: Little Ant is a folktale from Mexico.",
        "Past tense: blow → blew, shiver → shivered, bite → bit, scare → scared, chase → chased, lift → lifted, run → ran",
        "Story map: A story often begins with a problem and ends with a solution."
      ],[
        "Crickets: Crickets are different colours and sizes. Crickets jump; their back legs are very strong. Other crickets understand their songs.",
        "Same and different: Ants and spiders both have more than four legs and can climb. Ants have antennae; spiders make webs.",
        "Questions: How many legs does a spider have? How do insects smell? What do crickets eat?"
      ]),
      ref("u6-ants","Ants","Learner's Book 6.3 · page 100 · informational text",[IMG("u06-ants")],
        "What does an ant look like?\nAn ant is an insect. It has six legs and two antennae. Ants use their antennae to feel, smell and taste. These ants are using their antennae to communicate.\n\nWhere do ants live?\nAnts live in big groups. Some ants build homes with many rooms under the ground.\n\nWhat do ants eat?\nAnts eat leaves, seeds, bugs and other things. When ants go to find food, they leave a smell trail. They carry their food home, following their smell trail."),
      ref("u6-spiders","Spiders","Learner's Book 6.3 · page 101 · informational text",[IMG("u06-spiders")],
        "What does a spider look like?\nSpiders are not insects. All spiders have eight legs. They don't have antennae or wings. Some spiders have eight eyes and some have six. But most spiders can't see very well!\n\nWhere do spiders live?\nSome spiders live under the ground. Others make webs. A spider makes a web from silk in its body. The silk is very light and very strong.\n\nWhat do spiders eat?\nMost spiders eat insects. Some very big spiders eat mice and small fish too."),
      ref("u6-ant","Little Ant","Learner's Book 6.6 · pages 106–108 · a folktale from Mexico",[IMG("u06-ant-1"),IMG("u06-ant-2"),IMG("u06-ant-3")],
        "It was a chilly autumn day. Little Ant said, ‘I'm going out to play.’ ‘Come home soon,’ said her mother. ‘It's getting cold outside. But our home under the ground is nice and warm.’\nLittle Ant met a beetle and a worm. ‘Hello,’ said Little Ant. ‘Let's play!’ ‘OK,’ said the beetle and the worm. They played and played together.\nThe wind began to blow. Little Ant began to shiver. ‘It's cold,’ she said. ‘I have to go home.’\nLittle Ant started to walk home. The wind blew harder and Little Ant shivered. A big leaf fell on her. ‘Help!’ said Little Ant. ‘I can't move!’ ‘Leaf, please get off me,’ said Little Ant. ‘I have to go home.’ But the leaf didn't move.\nLittle Ant called to a mouse. ‘Mouse, mouse, can you help me? Please lift up the leaf. It's cold and I have to go home.’ But the mouse said, ‘Sorry, Little Ant. I can't help you now. I am very busy.’\nSo Little Ant called to a cat. ‘Cat, cat, can you help me? Please chase the mouse. Mouse, please lift up the leaf. It's cold and I have to go home.’ But the cat said, ‘Sorry, Little Ant. I can't help you now. I am very busy.’\nSo Little Ant called to a dog. ‘Dog, dog, can you help me? Please scare the cat. Cat, please chase the mouse. Mouse, please lift up the leaf. It's cold and I have to go home.’ But the dog said, ‘Sorry, Little Ant. I can't help you now. I am very busy.’\nA flea who lived on the dog heard Little Ant calling for help. The flea is a cousin of the ant. ‘Don't worry, Cousin Ant,’ called the flea. ‘I can help you. I'll bite this dog.’ So the flea bit the dog.\nThe dog yelped and scared the cat. The cat turned and chased the mouse. The mouse ran to Little Ant and lifted up the leaf. ‘Thank you, Cousin Flea!’ called Little Ant.\nLittle Ant ran back to her nice, warm home under the ground. ‘I'm back, Mum!’ Little Ant called. ‘Hello, Little Ant,’ said her mother. ‘I am glad you're home!’")
    ]);

  // ═════════ UNIT 7 · The world around us (LB tr. 114–129 · WB tr. 94–107) ═════════
  // LB 7.1 "Dad is planting trees with ___" cần audio → hỏi bằng tranh WB 7.1. LB 7.5 tranh c (tên lửa) không rõ từ → không dùng.
  const KW7=["planting","watering","picking up","bin","recycle"];
  const PARK=["Dad","Uncle","Mum","Marni","Grandma"];
  const U7_Q=[
    la("Learner's Book 7.1 · Caring for planet Earth · Key words","Learner's Book page 115: Listen, point and say. Which word?",[
      pic(select("plant","Which word?",KW7,"planting"),IMG("u07-planting")),
      pic(select("water","Which word?",KW7,"watering"),IMG("u07-watering")),
      pic(select("pick","Which word?",KW7,"picking up"),IMG("u07-picking-up")),
      pic(select("recycle","Which word?",KW7,"recycle"),IMG("u07-recycle"))
    ],"Key words: planting · watering · picking up · bin · recycle."),
    la("Workbook 7.1 · Describe what the people are doing","Workbook page 95: Look at the picture. Who is it?",[
      pic(select("birds","“I'm drawing the birds.”",PARK,"Dad"),IMG("u07-wb-park")),
      pic(select("rubbish","“I'm picking up the rubbish.”",PARK,"Uncle"),IMG("u07-wb-park")),
      pic(select("waterw","“I'm watering the trees.”",PARK,"Marni"),IMG("u07-wb-park"))
    ],"Dad: I'm drawing the birds. Uncle: I'm picking up the rubbish. Mum: I'm recycling. Grandma and Aunt: We're planting trees. Marni: I'm watering the trees."),
    la("Learner's Book 7.1 · Poem","Learner's Book page 115: Listen, read and act out the poem.",[
      choice("green","In the poem, the sky is painted blue and Earth is painted ___.",["green","red","yellow"],"green","🌍")
    ],"I'm glad the sky is painted blue and Earth is painted green, with a lot of nice fresh air sandwiched in between.",{readingId:"u7-poem"}),
    la("Learner's Book 7.2 · Plants and flowers","Learner's Book page 116: Outside, the green leaves of trees clean the dirty air. Green plants can help clean the air inside too.",[
      fixed("dirty","Workbook page 96: Do plants make the air dirty?",["yes","no"],"no","🌱"),
      fixed("need","Workbook page 96: Do plants need water?",["yes","no"],"yes","💧"),
      pic(select("roots","Sticker activity: What is the part of the plant under the soil?",["roots","stem","leaf","flower"],"roots"),IMG("u07-plant")),
      pic(select("flower","What is the yellow part at the top of the plant?",["roots","stem","leaf","flower"],"flower"),IMG("u07-plant"))
    ],"Green leaves clean the air. Plants don't make the air dirty. Plants need water. Parts of a plant: roots, stem, leaf, flower."),
    la("Learner's Book 7.2 · A poem for Mother Earth","Learner's Book page 117: Listen to this poem. Then write your own poem.",[
      choice("care","The poem ends: “I will take care of ___.”",["Earth","my toys","the birds"],"Earth","🌏")
    ],"Earth is my home. … I will take care of Earth.",{readingId:"u7-mother"}),
    la("Learner's Book 7.3 · The importance of trees · Gifts from trees","Learner's Book pages 118–119: Read “Gifts from trees”.",[
      multi("fruit","Which fruits grow on trees? Choose 3.",["apples","mangoes","cherries","potatoes","carrots"],["apples","mangoes","cherries"],"🍎"),
      choice("why","Why do people cut down trees?",["to make room for new buildings and to get more wood","to make the air clean","to give animals homes"],"to make room for new buildings and to get more wood","🪓"),
      choice("factory","A recycling factory uses old paper instead of ___ to make new paper.",["wood","water","leaves"],"wood","♻️")
    ],"Apples, mangoes, cherries and nuts grow on trees. People cut down trees to make room for new buildings and to get more wood. When trees are cut down, animals lose their homes. A recycling factory uses old paper instead of wood to make new paper.",{readingId:"u7-trees"}),
    la("Learner's Book 7.3 · What can you make from recycled paper?","Learner's Book page 119: Find the matching pictures.",[
      pic(select("boxes","Which word?",["cards","boxes","magazines","paper towels","nappies"],"boxes"),IMG("u07-boxes")),
      pic(select("towels","Which word?",["cards","boxes","magazines","paper towels","nappies"],"paper towels"),IMG("u07-paper-towels")),
      pic(select("cards","Which word?",["cards","boxes","magazines","paper towels","nappies"],"cards"),IMG("u07-cards"))
    ],"From recycled paper we can make cards, boxes, magazines, paper towels and nappies."),
    la("Workbook 7.3 · Food from trees · How can we save trees?","Workbook page 99: Circle the answers.",[
      multi("foods","Which four foods come from trees? Choose 4.",["apple","pear","orange juice","nuts","bread","potatoes"],["apple","pear","orange juice","nuts"],"🍐"),
      multi("save","Which three ideas can help save trees? Choose 3.",["Recycle paper.","Write on both sides of the paper.","Plant new trees.","Make fires.","Cut down more trees."],["Recycle paper.","Write on both sides of the paper.","Plant new trees."],"🌳")
    ],"Foods from trees: apple, pear, orange juice, nuts. Save trees: recycle paper, write on both sides of the paper, plant new trees."),
    la("Learner's Book 7.4 · Using this and these, that and those","Learner's Book page 120: We use this for one thing and these for two or more things. We use that for one thing and those for two or more things.",[
      select("these","What are these plants? ___ are onion plants.",["This","These","That","Those"],"These"),
      pic(select("that","Workbook page 100: What's that? That's a ___.",["stem","tomatoes","leaf","flowers"],"leaf"),IMG("u07-wb-this-that")),
      pic(select("those","Workbook page 100: What are those? Those are ___.",["stem","tomatoes","leaf","flowers"],"flowers"),IMG("u07-wb-this-that"))
    ],"This is a potato plant. These are onion plants. What's this? This is a stem. What are these? These are tomatoes. What's that? That's a leaf. What are those? Those are flowers."),
    la("Learner's Book 7.4 · What do you do first?","Learner's Book page 120: Tell the little boy how to take care of his plant.",[
      choice("first","What do you do FIRST?",["dig a hole","water the plant","fill the hole with soil"],"dig a hole","🕳️"),
      choice("then","What do you do LAST?",["water the plant","dig a hole","put the plant in the hole"],"water the plant","💦")
    ],"First, dig a hole. Next, put the plant in the hole. Next, fill the hole with soil. Then, water the plant."),
    la("Learner's Book 7.4 · At the fruit stand","Learner's Book page 121: Read and fill in the missing words: mangoes · please · one · that · these · this.",[
      select("mangoes","Hello! Can I have two ___, please?",["mangoes","please","these","that"],"mangoes"),
      select("areThese","Of course! Are ___ OK?",["mangoes","please","these","that"],"these")
    ],"Hello! Can I have two mangoes, please? Of course! Are these OK? Yes, thank you. … A pineapple, please. How about that one? Yes, that one looks nice.",{readingId:"u7-fruit"}),
    la("Learner's Book 7.5 · Long o","Learner's Book page 122: Listen and write the words. Which letters make the long o sound?",[
      pic(select("soap","Which spelling makes the long o sound?",["o_e","oa","oe","ow"],"oa"),IMG("u07-soap")),
      pic(select("snow","Which spelling makes the long o sound?",["o_e","oa","oe","ow"],"ow"),IMG("u07-snow")),
      pic(select("stone","Which spelling makes the long o sound?",["o_e","oa","oe","ow"],"o_e"),IMG("u07-stone"))
    ],"soap (oa) · snow (ow) · stone (o_e). Long o spellings: o_e, oa, oe, ow, o."),
    la("Learner's Book 7.5 · Sounds of ow","Learner's Book page 123: Sometimes ow makes the long o sound (snow). Sometimes ow makes a different sound (owl, cow).",[
      choice("crow","Which word has the long o sound?",["crow","owl","cow"],"crow","🐦‍⬛"),
      pic(select("down","Five little seeds: “Down comes a shower.” The ow in down sounds like …",["snow","cow"],"cow"),IMG("u07-seeds-poem"))
    ],"Long o: snow, crow, grow, slow. The other sound: owl, cow, down, shower."),
    la("Workbook 7.5 · The clever crow","Workbook page 103: Read the story.",[
      pic(choice("stones","What does the crow throw in the hole?",["little stones","leaves","seeds"],"little stones","🪨"),IMG("u07-wb-crow"))
    ],"The crow throws lots of little stones in the hole. The hole fills with stones, the water gets higher, and finally the crow can reach the water."),
    la("Learner's Book 7.6 · Read and respond · Wangari Maathai","Learner's Book pages 124–126: Read the biography.",[
      choice("born","Where was Wangari Maathai born?",["in a small village in Kenya","in the United States","in Germany"],"in a small village in Kenya","🇰🇪"),
      choice("study","Where did she study?",["in the United States and in Germany","in Mexico and Malaysia","in Oman"],"in the United States and in Germany","🎓"),
      choice("back","When Wangari came back to Kenya, what was different?",["The trees were gone.","There were more rivers.","There were lots of new trees."],"The trees were gone.","🏜️"),
      choice("first","What did Wangari do FIRST?",["She took seeds from trees and planted them in her garden.","She gave little trees to the women and children.","She planted millions of trees."],"She took seeds from trees and planted them in her garden.","🌰"),
      choice("next","After the seeds grew into little trees, what did Wangari do NEXT?",["She gave the little trees to the women and children in her village.","She cut down the trees.","She went to Germany."],"She gave the little trees to the women and children in her village.","🌱"),
      choice("mama","What did people call her?",["Mama Trees","Mother Earth","King of the Forest"],"Mama Trees","🌳"),
      choice("bio","Reading tip: A biography is ___.",["the true story of a person's life","a make-believe story","a poem about trees"],"the true story of a person's life","📖")
    ],"Wangari was born in 1940 in a small village in Kenya. She studied in the United States and Germany. When she came back, the trees were gone. She took seeds, planted them and watered them. She gave the little trees to the women and children. People called her ‘Mama Trees’. A biography is the true story of a person's life.",{readingId:"u7-wangari"}),
    la("Workbook 7.6 · Unscramble the words","Workbook page 104: Put the letters in the correct order.",[
      pic(choice("soil","b o i l s → s _ _ _",["soil","sail","boil"],"soil","🟫"),IMG("u07-wb-unscramble")),
      pic(choice("water","d r e t a w → w _ _ _ _",["water","wader","tower"],"water","💧"),IMG("u07-wb-unscramble"))
    ],"tree · soil · hole · water."),
    la("Learner's Book 7.7 · Project challenge · Our national tree, flower and bird","Learner's Book page 129: Malaysia.",[
      choice("bird","Malaysia: Our national bird is the ___.",["rhinoceros hornbill","merbau","bunga raya"],"rhinoceros hornbill","🐦")
    ],"Malaysia: national tree — merbau tree (it is very tall); national flower — bunga raya; national bird — rhinoceros hornbill.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U7_X=[
    la("Use it · this, these, that, those · one · with","Learner's Book pages 114–121 · Workbook page 100.",[
      choice("those","What are ___? Those are flowers.",["those","that"],"those","🌸"),
      choice("this","___ is a potato plant.",["This","These"],"This","🥔"),
      choice("one","How about that ___? (a pineapple)",["one","ones"],"one","🍍"),
      choice("with","My brother is picking up litter ___ his friends.",["with","for"],"with","🧹"),
      choice("is","Dad ___ planting trees.",["is","are"],"is","🌳")
    ],"this/that = one thing; these/those = two or more. that one = that pineapple. with = together with someone. Dad is planting trees."),
    la("Use it · Sounds of ow","Learner's Book page 123.",[
      choice("owl","Which word has the ow sound you hear in cow?",["owl","snow","grow"],"owl","🦉")
    ],"owl and cow have the same ow sound; snow and grow have the long o sound."),
    la("Think deeper · Trees","Learner's Book pages 118–119.",[
      choice("cut","What happens when trees are cut down?",["Animals lose their homes.","There are more trees to clean the air.","We get more fruit."],"Animals lose their homes.","🪓"),
      choice("recycle","How does recycling paper help trees?",["A recycling factory uses old paper instead of wood, so fewer trees are cut down.","It makes the trees grow taller.","It makes new fruit."],"A recycling factory uses old paper instead of wood, so fewer trees are cut down.","♻️")
    ],"When trees are cut down, animals lose their homes and there are fewer trees to clean the air. When we recycle paper, fewer trees are cut down."),
    la("Think deeper · Wangari Maathai","Learner's Book pages 124–127.",[
      choice("sad","Why did Wangari feel very sad?",["The trees were gone and the little river was dry.","She had to go to school.","She lost her seeds."],"The trees were gone and the little river was dry.","😢"),
      choice("little","‘Little things make a big difference.’ What was Wangari's little thing?",["planting trees","picking figs","going to Germany"],"planting trees","🌱")
    ],"When she came back, the trees were gone and the river was dry. Her little thing was planting trees, and people all over Africa planted millions of trees."),
    la("New words · Caring for planet Earth","Learner's Book pages 115, 119 and 122: What is it? Write the word.",[
      pw("plant",IMG("u07-planting"),"planting",[],"What are they doing? Write the word."),
      pw("water",IMG("u07-watering"),"watering",[],"What is she doing? Write the word."),
      pw("rec",IMG("u07-recycle"),"recycle",["recycling"],"What can we do with bottles and paper here? Write the word."),
      pw("boxes",IMG("u07-boxes"),"boxes",["box"]),
      pw("cards",IMG("u07-cards"),"cards",["card"]),
      pw("soap",IMG("u07-soap"),"soap"),
      pw("snow",IMG("u07-snow"),"snow"),
      pw("stone",IMG("u07-stone"),"stone")
    ],"planting · watering · recycle · boxes · cards · soap · snow · stone."),
    la("New words · Plants and sentences","Learner's Book pages 116–124.",[
      pic(word("roots","Write the name of the part of the plant under the soil.","roots",["root"]),IMG("u07-plant")),
      word("bio","Reading tip: A ___ is the true story of a person's life.","biography",[],"📖"),
      order("o1","these / Are / OK",["Are these OK"]),
      order("o2","two mangoes / Can I / please / have",["Can I have two mangoes please"]),
      flex("f1","How do you plant a tree? Write the first step: First, …","First, dig a hole.",["hole"])
    ],"roots · biography · Are these OK? · Can I have two mangoes, please? · First, dig a hole.")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U7_C=[
    la("Cambridge practice · Vocabulary Write","Unit 7: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-rec","recycle",IMG("u07-recycle")),
      ...vw("v-box","boxes",IMG("u07-boxes")),
      ...vw("v-tow","paper towels",IMG("u07-paper-towels")),
      ...vw("v-snow","snow",IMG("u07-snow")),
      ...vw("v-soap","soap",IMG("u07-soap"))
    ],"recycle · boxes · paper towels · snow · soap."),
    la("Cambridge practice · Listen and write","Unit 7: Listen. Write the word.",[
      lw("l1","wood"),lw("l2","seeds"),lw("l3","leaf")
    ],"wood · seeds · leaf."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book pages 125–126 · Wangari Maathai: Listen. Choose a word from the box.",[
      gap("g1","Wangari took ___ from trees.",["seeds"]),
      gap("g2","She planted the seeds in her ___.",["garden"]),
      gap("g3","She ___ them every day.",["watered"]),
      gap("g4","The seeds grew into little ___.",["trees"]),
      gap("g5","Wangari gave the little trees to the ___ and children in her village.",["women"])
    ],"Wangari took seeds from trees. She planted the seeds in her garden. She watered them every day. The seeds grew into little trees. Wangari gave the little trees to the women and children in her village.",
    {readingId:"u7-wangari",say:"Wangari took seeds from trees. She planted the seeds in her garden. She watered them every day. The seeds grew into little trees. Wangari gave the little trees to the women and children in her village.",wordBank:["seeds","garden","watered","trees","women","river","figs"]}),
    la("Cambridge practice · Look and match","Learner's Book page 115: Match each picture to the key word.",[
      match("m1","Look and match.",[{img:IMG("u07-planting")},{img:IMG("u07-watering")},{img:IMG("u07-picking-up")},{img:IMG("u07-recycle")}],["recycle","picking up","planting","watering"],["planting","watering","picking up","recycle"])
    ],"planting · watering · picking up · recycle."),
    la("Cambridge practice · Answer, letters and grammar","Unit 7: Write.",[
      full("a1","What is this plant?","This is a potato plant.",["potato"]),
      full("a2","Can you think of a fruit that grows on a tree?","Apples grow on trees.",["tree"]),
      scr("s1","p-a-l-n-e-p-i-p-e","pineapple"),
      scr("s2","a-g-m-n-o","mango"),
      gap("f1","What are ___? These are tomatoes.",["these"]),
      gap("f2","What's ___? That's a leaf.",["that"])
    ],"This is a potato plant. · Apples grow on trees. · pineapple · mango · What are these? · What's that?")
  ];
  reg("cam-s2-en-u7","Unit 7 · The world around us","Global English 2 · Unit 7 · Learner's Book pp. 114–129 · Workbook pp. 94–107",
    [["Caring for planet Earth","Key words · who is doing what?",3],["Plants and flowers","Parts of a plant · poem",2],["The importance of trees","Gifts from trees · recycling",3],["this, these, that, those","At the market · planting steps",3],["Long o","oa, ow, o_e · sounds of ow",3],["Wangari Maathai","Biography",2],["Project challenge","National tree, flower and bird",1],...xg(U7_X),CPG(U7_C)],[...U7_Q,...U7_X,...U7_C],[
      remember("u7","Unit 7","Learner's Book · Unit 7 · The world around us",[
        "New words: planting, watering, recycle, boxes, cards, soap, snow, stone, roots, biography",
        "Key words: planting, bin, watering, picking up, recycle",
        "with: Dad is planting trees with … · My brother is picking up litter with his friends.",
        "Plants: Outside, the green leaves of trees clean the dirty air. Green plants can help clean the air inside too.",
        "Parts of a plant: roots, stem, leaf, flower",
        "wood: People use wood to make fires, houses, boats, furniture and paper.",
        "Help save the trees: plant trees, use less paper, write on both sides of the paper, put used paper in a recycling box.",
        "Recycled paper: cards, boxes, magazines, paper towels, nappies",
        "Language tip: this (one thing) / these (two or more things) — near; that / those — less near.",
        "Planting steps: First, dig a hole. Next, put the plant in the hole. Next, fill the hole with soil. Then, water the plant.",
        "Long o: o_e (stone), oa (soap, boat), oe (toe), ow (snow), o (go)",
        "ow: snow, crow (long o) · owl, cow (a different sound)",
        "biography: A biography is the true story of a person's life.",
        "autobiography: An autobiography is the story of your own life.",
        "Values: Little things can make a big difference."
      ],[
        "Who is doing what?: Dad is drawing the birds. Uncle is picking up the rubbish. Mum is recycling. Marni is watering the trees.",
        "Food from trees: apple, pear, orange juice, nuts",
        "this / that: What's this? This is a stem. What are these? These are tomatoes. What's that? That's a leaf. What are those? Those are flowers."
      ]),
      ref("u7-poem","Poem: I'm glad the sky is painted blue","Learner's Book 7.1 · page 115 · poem",[IMG("u07-poem")],""),
      ref("u7-mother","A poem for Mother Earth","Learner's Book 7.2 · page 117 · poem",[IMG("u07-mother-earth")],""),
      ref("u7-trees","Gifts from trees","Learner's Book 7.3 · pages 118–119 · informational text",[IMG("u07-trees-1"),IMG("u07-trees-2")],
        "Gifts from trees\nCan you think of a fruit that grows on a tree? Apples, mangoes, cherries and many other fruits do. Nuts grow on trees too. People and animals eat the fruit and nuts of trees. Trees are also homes for many animals, including birds, monkeys, frogs, lizards and snakes.\n\nDisappearing trees\nAll over the world, people are cutting down trees. People cut down trees to make room for new buildings. They cut down trees to get more wood. People use wood to make fires for cooking and warmth. They use wood to build houses and boats and furniture. They use wood to make paper. When trees are cut down, animals lose their homes. There are fewer trees to clean the air.\n\nHelp save the trees!\nHuge numbers of trees are cut down every day. Forests are disappearing. How can children help? In some schools, children plant trees. In many schools, children try to use less paper. They write on both sides of each piece of paper. They put used paper in a recycling box. A recycling factory uses old paper instead of wood to make new paper. When we recycle paper, fewer trees are cut down."),
      ref("u7-fruit","At the fruit stand","Learner's Book 7.4 · page 121 · conversation",[IMG("u07-fruit-stand")],"Read the conversation in the picture. Fill in the missing words: mangoes · please · one · that · these · this."),
      ref("u7-wangari","Wangari Maathai: ‘Mama Trees’","Learner's Book 7.6 · pages 124–126 · biography",[IMG("u07-wangari-1"),IMG("u07-wangari-2"),IMG("u07-wangari-3")],
        "Wangari Maathai was born in 1940 in a small village in Kenya. Green trees covered the land. Families grew food in small gardens. A little river brought clean water to the village. Women and children picked figs and other fruit from the trees. The families used wood to make fires for cooking. Wangari loved her green and beautiful home.\nWhen Wangari grew older, she went away to school. She studied in the United States and in Germany.\nWhen Wangari came back to Kenya, the land looked very different. The trees were gone. Without the trees, the sun had dried the earth. The family garden was gone. The little river was dry. The people in Wangari's village now had to walk a long way to get clean water and firewood.\nWangari felt very sad. What could she do to help? An idea came to her. She would plant trees. Kenya could become green and beautiful again.\nWangari took seeds from trees. She planted the seeds in her garden. She watered them every day. The seeds grew into little trees.\nWangari gave the little trees to the women and children in her village. Together they planted rows and rows of little trees. Every day, the women and children watered the trees. The trees grew.\nSoon there were figs and other fruits to eat. There was clean water in the little rivers. There was wood for homes and fires. ‘When we plant trees, we plant the seeds of peace and hope,’ said Wangari.\nPeople all over Africa learned from Wangari. They planted millions of trees. Wangari became very famous. People called her ‘Mama Trees.’ ‘Little things make a big difference,’ said Wangari. ‘My little thing is planting trees.’")
    ]);

  // ═════════ UNIT 8 · Home, sweet home (LB tr. 130–145 · WB tr. 108–121) ═════════
  // LB 8.2: trang PDF 134 là "OVERMATTER" (bảng kitchen/bathroom/bedroom) → từ PDF 135 số trang in = PDF − 2. Bài nghe Kevin, Mia, Loni cần audio → chỉ hỏi bằng tranh.
  const KW8=["roof","wall","stairs","ladder","railing","basket"];
  const CHORES=["wash my hands","brush my teeth","set the table","put dishes in the sink","tidy my room","make my bed","sweep the floor","put my clean clothes away"];
  const U8_Q=[
    la("Learner's Book 8.1 · Different kinds of homes · Key words","Learner's Book page 131: Listen, point and say. Which word?",[
      pic(select("roof","Which word?",KW8,"roof"),IMG("u08-roof")),
      pic(select("stairs","Which word?",KW8,"stairs"),IMG("u08-stairs")),
      pic(select("ladder","Which word?",KW8,"ladder"),IMG("u08-ladder")),
      pic(select("basket","Which word?",KW8,"basket"),IMG("u08-basket"))
    ],"Key words: roof · wall · stairs · ladder · railing · basket."),
    la("Learner's Book 8.1 · Poem: Homes","Learner's Book page 131: Read and listen to the poem.",[
      choice("hive","A hive is a home for a ___.",["bee","bird","rabbit"],"bee","🐝"),
      choice("hole","A hole is a home for a ___.",["rabbit","bird","bee"],"rabbit","🐇")
    ],"A nest is a home for a bird. A hive is a home for a bee. A hole is a home for a rabbit. And a house is a home for me.",{readingId:"u8-poem"}),
    la("Learner's Book 8.2 · Inside a home · Sticker activity","Learner's Book page 132: In which room does each thing belong?",[
      pic(select("shower","Which room?",["kitchen","bathroom","bedroom"],"bathroom"),IMG("u08-shower")),
      pic(select("bed","Which room?",["kitchen","bathroom","bedroom"],"bedroom"),IMG("u08-bed")),
      pic(select("table","Which room?",["kitchen","bathroom","bedroom"],"kitchen"),IMG("u08-table"))
    ],"shower, toilet → bathroom · bed → bedroom · table → kitchen."),
    la("Learner's Book 8.2 · What does Loni do at home?","Learner's Book page 133: Look at the pictures and say the words.",[
      pic(select("brush","What is she doing?",CHORES,"brush my teeth"),IMG("u08-brush-teeth")),
      pic(select("sweep","What is she doing?",CHORES,"sweep the floor"),IMG("u08-sweep")),
      choice("there","What's in your room? “There ___ 2 windows in my bedroom.”",["are","is","am"],"are","🪟")
    ],"Things we do at home: wash my hands, brush my teeth, set the table, put dishes in the sink, tidy my room, make my bed, sweep the floor, put my clean clothes away. There are 2 windows in my bedroom. There is a bed, a rug and a toy box."),
    la("Workbook 8.2 · Riddles","Workbook page 111: Answer using words from the box: table · lamp · chair · shower · refrigerator · sink.",[
      choice("chair","You sit on me. What am I?",["chair","lamp","refrigerator","table"],"chair","🪑"),
      choice("fridge","I keep food cold. What am I?",["refrigerator","lamp","sink","chair"],"refrigerator","🧊")
    ],"You sit on me — chair. I light up the room — lamp. I keep food cold — refrigerator. You sit around me and put your food on me — table."),
    la("Learner's Book 8.3 · Homes around the world","Learner's Book page 134: Read “Different kinds of homes”. Key words: cold · cool · warm · hot.",[
      choice("adobe","Adobe houses are made from ___.",["mud and dry grass","tree trunks","metal, concrete and glass"],"mud and dry grass","🧱"),
      choice("stilts","Stilt houses: the ‘stilts’ are ___.",["tree trunks","rocks","boats"],"tree trunks","🪵"),
      choice("cave","Cave homes stay cool during the summer. They stay ___ during the winter.",["warm","cold","wet"],"warm","🪨"),
      choice("sky","Skyscrapers are made of ___.",["metal, concrete and glass","mud and dry grass","branches and mud"],"metal, concrete and glass","🏙️")
    ],"Adobe houses (Ghana): mud and dry grass; thick mud walls keep them cool. Stilt houses (Borneo): high above water or land; the stilts are tree trunks. Cave houses (Turkey): cool in summer, warm in winter. Skyscrapers: metal, concrete and glass; the Burj Khalifa has more than 160 floors and 57 lifts.",{readingId:"u8-homes"}),
    la("Learner's Book 8.3 · Where do they live?","Learner's Book page 135: Read the clues. Where does each child live?",[
      pic(select("lift","“To get to my home, I go up in a lift.”",["skyscraper","stilt house","adobe house","cave house"],"skyscraper"),IMG("u08-where-live")),
      pic(select("boat","“To get to my home, I ride in a boat.”",["skyscraper","stilt house","adobe house","cave house"],"stilt house"),IMG("u08-where-live")),
      pic(select("mountain","“My bedroom is inside a mountain!”",["skyscraper","stilt house","adobe house","cave house"],"cave house"),IMG("u08-where-live"))
    ],"Lift → skyscraper. Boat → stilt house. Hot place but cool inside → adobe house. Bedroom inside a mountain → cave house."),
    la("Learner's Book 8.4 · Using future form will · A new playground","Learner's Book page 136: How do you plan a playground? What is it?",[
      pic(select("rope","Which one?",["straight slide","curvy slide","rope ladder","metal ladder","swings","hoops","towers","bridge"],"rope ladder"),IMG("u08-rope-ladder")),
      pic(select("swings","Which one?",["straight slide","curvy slide","rope ladder","metal ladder","swings","hoops","towers","bridge"],"swings"),IMG("u08-swings")),
      pic(select("bridge","Which one?",["straight slide","curvy slide","rope ladder","metal ladder","swings","hoops","towers","bridge"],"bridge"),IMG("u08-bridge"))
    ],"Playground words: straight slide, curvy slide, rope ladder, metal ladder, swings, hoops, towers, bridge. Will we have a tunnel or a bridge?"),
    la("Learner's Book 8.4 · Experiment: Will it slide?","Learner's Book page 137: Make a prediction, then try it out!",[
      choice("wont","Language detective: will not = ___",["won't","willn't","wasn't"],"won't","🔤"),
      pic(choice("didit","Look at the chart. Did the paper clip slide with 2 books?",["No, it didn't.","Yes, it did."],"No, it didn't.","📎"),IMG("u08-slide-chart"))
    ],"will not = won't. Will the paper clip slide with 2 books? Prediction: Yes, it will. Result: No, it didn't."),
    la("Workbook 8.4 · Practice","Workbook page 115: What will the playground have? Circle the correct one.",[
      choice("willhave","The playground ___ two slides.",["will have","has"],"will have","🛝"),
      choice("willbe","One will be very curvy, the other one ___ very high.",["will be","is"],"will be","📏")
    ],"It will have two slides. One will be very curvy, the other one will be very high. The playground will have a rope ladder and a bridge."),
    la("Learner's Book 8.5 · Long u","Learner's Book page 138: Let's build a cool house! You can build a cool house with boxes. You will need sticky tape, glue and scissors. Use some tubes too.",[
      choice("glue","Which word rhymes with zoo?",["glue","tape","box"],"glue","🔤"),
      select("book","The letters oo in book sound like the oo in …",["look","moon"],"look"),
      select("food","The letters oo in food sound like the oo in …",["look","moon"],"moon")
    ],"Long u: zoo, glue, blue, new, goose, moon, roof, food. A different oo sound: wood, foot, book, look."),
    la("Learner's Book 8.5 · Sticker activity · Long u spellings","Learner's Book page 139: Sometimes oo makes the long u sound: zoo. Sometimes oo makes a different sound: book.",[
      multi("two","Which two words have the long u sound? Choose 2.",["roof","bedroom","cooker"],["roof","bedroom"],"🏠"),
      select("flew","Workbook page 117: “The huge blue goose flew to the moon.” Which letters make the long u sound in flew?",["ew","oo","ue","u_e"],"ew")
    ],"roof and bedroom have the long u sound (cooker has the oo sound in book). huge (u_e) · blue (ue) · goose, moon (oo) · flew (ew)."),
    la("Learner's Book 8.6 · Read and respond · Where do animals build homes?","Learner's Book pages 140–142: Read Rabbit homes, Termite homes and Beaver homes.",[
      choice("stamp","When a rabbit sees a fox or other enemy, what does it do?",["It stamps on the ground with its back foot.","It climbs a tree.","It swims away."],"It stamps on the ground with its back foot.","🐇"),
      choice("termite","Termites build tall towers from ___.",["mud","branches","glass"],"mud","🐜"),
      choice("queen","In the middle of the termites' home, there is a room for the ___.",["queen","king","baby rabbits"],"queen","👑"),
      choice("beaver","Beavers build their homes in the middle of a ___.",["pond","tree","mountain"],"pond","🦫"),
      choice("tunnels","How do beavers enter their home?",["through underwater tunnels","down a rabbit hole","up a ladder"],"through underwater tunnels","🌊")
    ],"Rabbits build homes under the ground; a rabbit stamps its back foot when it sees a fox. Termites build tall mud towers with a room for the queen. Beavers build homes from branches, rocks and mud in the middle of a pond and enter through underwater tunnels.",{readingId:"u8-animals"}),
    la("Learner's Book 8.6 · Which animal home?","Learner's Book page 143: Answer these questions with your team.",[
      select("garden","Which animal home has a garden inside?",["rabbit","termite","beaver"],"termite"),
      select("above","Which animal home has a room built above water?",["rabbit","termite","beaver"],"beaver"),
      choice("enemy","Workbook page 118: ‘When a rabbit sees a fox or other enemy …’ What does enemy mean?",["an animal that eats rabbits","an animal with a long tail","an animal that lives above ground"],"an animal that eats rabbits","🦊")
    ],"Termites grow a special mushroom in garden rooms. Beavers have a room above the water. Rabbits stamp their foot when they see a fox. enemy: an animal that eats rabbits."),
    la("Workbook 8.6 · A rabbit poem","Workbook page 119: A bunny is another word for a rabbit. Use the words: ground · bunny · hole · jumps · sound.",[
      pic(select("bunny","Here is a ___ with ears so funny.",["ground","bunny","hole","jumps","sound"],"bunny"),IMG("u08-wb-bunny"))
    ],"Here is a bunny with ears so funny. And here is its hole in the ground. When a sound it hears, it pricks up its ears. And jumps in its hole in the ground."),
    la("Learner's Book 8.7 · Project challenge","Learner's Book page 144: Design a playroom for children. What will you put in the playroom?",[
      free("playroom","Write a sentence: In the playroom, there will be …","✏️")
    ],"Example: You could put a huge TV, a ping-pong table, ropes and slides.")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U8_X=[
    la("Use it · will / won't","Learner's Book page 137 · Workbook page 115.",[
      pic(choice("three","Look at the chart. Will the paper clip slide with 3 books? Prediction: No, it ___.",["won't","will"],"won't","📎"),IMG("u08-slide-chart")),
      choice("seeds","Now I have three seeds. In a few weeks, I ___ three plants.",["will have","have"],"will have","🌱")
    ],"The chart says: 3 books — No, it won't. In the future we use will: I will have three plants."),
    la("Use it · Rooms and homes","Workbook pages 110 and 113.",[
      choice("teeth","Where do you brush your teeth?",["in the bathroom","in the kitchen","in the garden"],"in the bathroom","🪥"),
      choice("dry","I live somewhere very hot and dry. Which house is best?",["an adobe house","a stilt house","a skyscraper"],"an adobe house","🏜️"),
      choice("oo","Which word has the same oo sound as book?",["foot","moon","food"],"foot","👣")
    ],"Brush your teeth in the bathroom. Adobe houses are built in hot, dry places; the thick mud walls keep them cool. book and foot have the same oo sound."),
    la("Think deeper · Homes around the world · Animal homes","Learner's Book pages 134 and 140–143.",[
      choice("stilt","Why are stilt houses cool?",["The air blows under the houses.","They have thick mud walls.","They are inside a mountain."],"The air blows under the houses.","🌬️"),
      choice("beaver","Why do beavers enter their home through underwater tunnels?",["To keep their home safe from wolves and other enemies.","To find mushrooms.","To keep the water warm."],"To keep their home safe from wolves and other enemies.","🦫"),
      choice("air","Why do termites build air holes?",["To keep their home cool when the weather is hot.","To let the queen out.","To catch rabbits."],"To keep their home cool when the weather is hot.","🐜"),
      choice("team","Values: Each person read about a different animal home. What did they do next?",["They shared the information they learned.","They read the same page again.","They went home."],"They shared the information they learned.","🤝")
    ],"Air blows under stilt houses. Underwater tunnels keep beavers safe from wolves. Air holes keep termite homes cool. Working together: each person shared what they learned."),
    la("New words · Home words","Learner's Book pages 131–136: What is it? Write the word.",[
      pw("roof",IMG("u08-roof"),"roof"),
      pw("stairs",IMG("u08-stairs"),"stairs"),
      pw("ladder",IMG("u08-ladder"),"ladder"),
      pw("basket",IMG("u08-basket"),"basket"),
      pw("shower",IMG("u08-shower"),"shower"),
      pw("bed",IMG("u08-bed"),"bed"),
      pw("table",IMG("u08-table"),"table"),
      pw("swings",IMG("u08-swings"),"swings",["swing"]),
      pw("bridge",IMG("u08-bridge"),"bridge")
    ],"roof · stairs · ladder · basket · shower · bed · table · swings · bridge."),
    la("New words · Riddles and sentences","Workbook page 111 · Learner's Book pages 136–137.",[
      word("lamp","Riddle: I light up the room. What am I?","lamp",[],"💡"),
      word("fridge","Riddle: I keep food cold. What am I?","refrigerator",["fridge"],"🧊"),
      word("wont","Language detective: will not =","won't",["won’t","wont","will not"],"🔤"),
      order("o1","a tunnel / Will / we / have",["Will we have a tunnel"]),
      flex("f1","Write about your dream home: My dream home will have …","My dream home will have a slide.",["will"])
    ],"lamp · refrigerator · won't · Will we have a tunnel? · My dream home will have …")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U8_C=[
    la("Cambridge practice · Vocabulary Write","Unit 8: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-roof","roof",IMG("u08-roof")),
      ...vw("v-lad","ladder",IMG("u08-ladder")),
      ...vw("v-sta","stairs",IMG("u08-stairs")),
      ...vw("v-bas","basket",IMG("u08-basket")),
      ...vw("v-bed","bed",IMG("u08-bed"))
    ],"roof · ladder · stairs · basket · bed."),
    la("Cambridge practice · Listen and write","Unit 8: Listen. Write the word.",[
      lw("l1","kitchen"),lw("l2","bathroom"),lw("l3","bedroom")
    ],"kitchen · bathroom · bedroom."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 140 · Rabbit homes: Listen. Choose a word from the box.",[
      gap("g1","Most rabbits build their homes under the ___.",["ground"]),
      gap("g2","A rabbit home has lots of ___.",["tunnels"]),
      gap("g3","Some tunnels lead to rooms where the rabbits ___.",["sleep"]),
      gap("g4","When a rabbit sees a ___ or other enemy, it stamps on the ground.",["fox"]),
      gap("g5","It stamps on the ground with its back ___.",["foot"])
    ],"Most rabbits build their homes under the ground. A rabbit home has lots of tunnels. Some tunnels lead to rooms where the rabbits sleep. … When a rabbit sees a fox or other enemy, it stamps on the ground with its back foot.",
    {readingId:"u8-animals",say:"Most rabbits build their homes under the ground. A rabbit home has lots of tunnels. Some tunnels lead to rooms where the rabbits sleep. There are special rooms for baby rabbits and their mother. When a rabbit sees a fox or other enemy, it stamps on the ground with its back foot.",wordBank:["ground","tunnels","sleep","fox","foot","pond","mud"]}),
    la("Cambridge practice · Look and match","Learner's Book pages 132 and 136: Match each picture to the word.",[
      match("m1","Look and match.",[{img:IMG("u08-shower")},{img:IMG("u08-table")},{img:IMG("u08-swings")},{img:IMG("u08-bridge")}],["bridge","shower","swings","table"],["shower","table","swings","bridge"])
    ],"shower · table · swings · bridge."),
    la("Cambridge practice · Answer, letters and grammar","Unit 8: Write.",[
      full("a1","What's in your room?","There is a bed in my bedroom.",["bed"]),
      full("a2","Will we have a tunnel or a bridge?","We will have a bridge.",["will"]),
      scr("s1","f-o-r-o","roof"),
      scr("s2","e-v-a-r-e-b","beaver"),
      gap("f1","Will the paper clip slide with 2 books? Yes, it ___.",["will"]),
      gap("f2","Did it slide? No, it ___.",["didn't","didn’t","did not"])
    ],"There is a bed in my bedroom. · We will have a bridge. · roof · beaver · Yes, it will. · No, it didn't.")
  ];
  reg("cam-s2-en-u8","Unit 8 · Home, sweet home","Global English 2 · Unit 8 · Learner's Book pp. 130–145 · Workbook pp. 108–121",
    [["Different kinds of homes","Key words · poem",2],["Inside a home","Rooms · chores · riddles",3],["Homes around the world","Adobe, stilt, cave houses, skyscrapers",2],["Using future form will","Playground · Will it slide?",3],["Long u","oo, ue, ew, u_e",2],["Where do animals build homes?","Rabbits, termites, beavers",3],["Project challenge","Playroom",1],...xg(U8_X),CPG(U8_C)],[...U8_Q,...U8_X,...U8_C],[
      remember("u8","Unit 8","Learner's Book · Unit 8 · Home, sweet home",[
        "New words: roof, stairs, ladder, basket, shower, bed, table, swings, bridge, lamp, refrigerator, won't",
        "Key words: roof, wall, stairs, ladder, railing, basket",
        "Homes poem: A nest is a home for a bird. A hive is a home for a bee. A hole is a home for a rabbit.",
        "Rooms: kitchen (table), bathroom (shower, toilet), bedroom (bed)",
        "At home: wash my hands, brush my teeth, set the table, put dishes in the sink, tidy my room, make my bed, sweep the floor",
        "Key words: cold, cool, warm, hot",
        "Homes: adobe houses (mud and dry grass), stilt houses (on tree trunks), cave houses (in rocky cliffs), skyscrapers (metal, concrete and glass)",
        "Future: Will we have a tunnel or a bridge? Yes, it will. / No, it won't.",
        "Language detective: will not = won't",
        "Long u: zoo, glue, blue, new, goose, moon, roof, food",
        "oo: zoo, moon (long u) · book, look, wood, foot (a different sound)",
        "Rabbit homes: under the ground, lots of tunnels and rabbit holes; warm, dry and safe from enemies.",
        "Termite homes: tall towers from mud, a room for the queen, mushroom gardens, air holes.",
        "Beaver homes: branches, rocks and mud in the middle of a pond; underwater tunnels."
      ],[
        "Riddles: You sit on me — chair. I light up the room — lamp. I keep food cold — refrigerator.",
        "will: It will have two slides. One will be very curvy.",
        "enemy: an animal that eats rabbits (a fox)",
        "bunny: A bunny is another word for a rabbit."
      ]),
      ref("u8-poem","Homes","Learner's Book 8.1 · page 131 · poem",[IMG("u08-homes-poem")],""),
      ref("u8-homes","Different kinds of homes","Learner's Book 8.3 · pages 134–135 · informational text",[IMG("u08-homes-1"),IMG("u08-homes-2")],
        "Adobe houses\nIn some hot, dry places, people build houses made from mud and dry grass. These are called adobe houses. The thick mud walls keep the houses cool.\n\nStilt houses\nIn some hot, wet places, people build houses on stilts. Stilt houses are built high above the water or land. The ‘stilts’ are tree trunks. The air blows under the houses and keeps them cool.\n\nCave houses\nCave homes are built in rocky cliffs. Cave homes stay cool during the summer. They stay warm during the winter.\n\nSkyscrapers\nIn cities all over the world, people live in tall buildings called skyscrapers. Skyscrapers are made of metal, concrete and glass. This skyscraper has more than 160 floors and 57 lifts!"),
      ref("u8-animals","Where do animals build homes?","Learner's Book 8.6 · pages 140–142 · informational text",[IMG("u08-rabbit"),IMG("u08-termite"),IMG("u08-beaver")],
        "Rabbit homes\nMost rabbits build their homes under the ground. A rabbit home has lots of tunnels. Some tunnels lead to rooms where the rabbits sleep. There are special rooms for baby rabbits and their mother. Every rabbit home has lots of rabbit holes. The rabbits use these holes to go in and out. When a rabbit sees a fox or other enemy, it stamps on the ground with its back foot. The other rabbits hear the sound. They run down a rabbit hole. A rabbit home keeps rabbits warm, dry and safe from enemies.\n\nTermite homes\nTiny insects called termites build tall towers from mud. The towers can be over 2 metres tall! You can find these tall termite towers in Australia, Africa and South America. The termites live in the towers and in the ground below. The termites' home has lots of tunnels and rooms. In the middle of the home, there is a room for the queen. The queen lays eggs. Some termites build rooms that are gardens. They grow a special mushroom in these gardens. The termites eat these mushrooms. The termites build air holes to keep their home cool when the weather is hot.\n\nBeaver homes\nBeavers build homes from branches, rocks and mud. They build their homes in the middle of a pond. The beavers cut down trees with their sharp teeth. They make a huge pile of branches. The beavers build one big room in the middle of their home. The floor of the room is above the water. The beavers and their babies live in this room. It is warm and dry. The beavers enter their home through underwater tunnels. This keeps their home safe from wolves and other enemies. The beavers' home keeps beavers safe, dry and warm all year long.")
    ]);

  // ═════════ UNIT 9 · Let's explore the city! (LB tr. 146–161 · WB tr. 122–135) ═════════
  // LB Unit 9: số trang in = PDF − 2 đến tr. 153; PDF 156 là trang OVERMATTER nên từ PDF 157 (tr. 154) số in = PDF − 3. Ô "FPO <9.1.10> Beehive" (visiting the library) chưa có tranh → không dùng.
  // Chữ "Café" của sách viết thành "Cafe" (bộ kiểm tra coi chữ é là tiếng Việt).
  const KW9=["traffic","helicopter","ferry","musicians","underground train"];
  const OPP=["night","white","right","no","low","down","strong","wrong","found","frown"];
  const U9_Q=[
    la("Learner's Book 9.1 · Things in a city · Key words","Learner's Book page 147: Listen to the sounds of the city. What is making each sound?",[
      pic(select("traffic","Which word?",KW9,"traffic"),IMG("u09-traffic")),
      pic(select("heli","Which word?",KW9,"helicopter"),IMG("u09-helicopter")),
      pic(select("ferry","Which word?",KW9,"ferry"),IMG("u09-ferry")),
      pic(select("music","Which word?",KW9,"musicians"),IMG("u09-musicians")),
      pic(select("under","Which word?",KW9,"underground train"),IMG("u09-underground"))
    ],"Key words: traffic · helicopter · ferry · musicians · underground train."),
    la("Learner's Book 9.1 · I do too!","Learner's Book page 147: Sometimes Dad and Malik like the same things and sometimes they do not!",[
      choice("same","Dad: “I like looking at sharks.” Malik likes it too. What does Malik say?",["I do too!","I don't!"],"I do too!","🦈"),
      choice("really","Workbook page 123: “I really like chocolate.” This means you like chocolate ___.",["a lot","a little","not at all"],"a lot","🍫")
    ],"I like looking at sharks. — I do too! I like shopping. — I don't! I really like chocolate = I like chocolate a lot."),
    la("Learner's Book 9.1 · Poem: At the zebra crossing","Learner's Book page 147: Read and listen to the poem.",[
      choice("laces","What does the child do at the zebra crossing?",["bends down to tie the laces","rides a bike","sings a song"],"bends down to tie the laces","👟")
    ],"Look around at city places. Look around at city faces. I bend down to tie my laces … Oops! WALK! Hurry up! Let's cross!",{readingId:"u9-zebra"}),
    la("Learner's Book 9.2 · At the aquarium · Describing words","Learner's Book page 148: Meet our amazing animals.",[
      choice("huge","Which describing word means very, very big?",["huge","little","clumsy"],"huge","🐋"),
      pic(choice("tenoclock","Look at the poster. At 10:00 the animals are ___.",["clever","beautiful","hungry","huge"],"clever","🕙"),IMG("u09-poster"))
    ],"Describing words: amazing, beautiful, clever, clumsy, cute, dangerous, fast, gentle, graceful, huge, little, scary, strange. 10:00 They're clever! 11:00 They're beautiful! 12:00 They're hungry! 1:00 They're huge!"),
    la("Learner's Book 9.2 · In the aquarium shop","Learner's Book page 149: Fill in the missing words: Here · or · penguins · please · with.",[
      pic(select("please","Boy: Hello. Can I have that hat, ___?",["Here","or","penguins","please","with"],"please"),IMG("u09-shop-talk")),
      pic(select("with","Boy: No, the one ___ the shark.",["Here","or","penguins","please","with"],"with"),IMG("u09-shop-talk")),
      pic(select("or","Seller: Do you want the red gloves ___ the grey gloves?",["Here","or","penguins","please","with"],"or"),IMG("u09-shop-talk"))
    ],"Can I have that hat, please? The one with the turtle? No, the one with the shark. Can I have those gloves, please? The ones with the penguins? Do you want the red gloves or the grey gloves? The red ones, please. Here you are."),
    la("Learner's Book 9.3 · Going places · Directions","Learner's Book page 150: Key word — map. Look at the city map.",[
      pic(choice("skate","“Excuse me. Where is the skate park?”",["Walk straight ahead. The skate park is on the right.","Turn left at the river.","Go up the Ferris wheel."],"Walk straight ahead. The skate park is on the right.","🛹"),IMG("u09-city-map")),
      multi("phrases","Which phrases can you use to give directions? Choose 3.",["Walk straight ahead.","Take the first left.","Turn right.","Can I take your order?","I do too!"],["Walk straight ahead.","Take the first left.","Turn right."],"🧭")
    ],"Excuse me. Where is the skate park? Walk straight ahead. The skate park is on the right. Directions: Walk straight ahead. Take the first left. Go up to the traffic light. Walk one more block. Turn right. It's on your left."),
    la("Learner's Book 9.3 · At the Riverside Cafe","Learner's Book page 151: Look at the menu. Role-play with a partner.",[
      choice("waiter","What does the waiter say?",["Can I take your order, please?","Where is the skate park?","I do too!"],"Can I take your order, please?","🧑‍🍳"),
      pic(select("drink","Look at the menu. Which one is a thing to drink?",["apple juice","pizza","noodle soup","salad"],"apple juice"),IMG("u09-menu")),
      choice("banana","Strawberry smoothie: How many frozen bananas do you need?",["1","8","100"],"1","🍌")
    ],"Waiter: Can I take your order, please? — Yes, can I have …, please? — Of course. And something to drink? Strawberry smoothie: 1 frozen banana, 8 strawberries, 100 ml orange juice, 100 ml yogurt."),
    la("Learner's Book 9.4 · The past, present and future","Learner's Book page 152: Read the brochure, which describes 6 great things kids can do in the city.",[
      pic(multi("brochure","Which things can kids do in the city? Choose 3.",["Watch a puppet show.","Ride the Ferris wheel.","Visit the zoo.","Climb a mountain.","Go to the Moon."],["Watch a puppet show.","Ride the Ferris wheel.","Visit the zoo."],"🎡"),IMG("u09-brochure")),
      choice("past","Language detective: Which sentence tells about something that happened in the past?",["We ate at the Rooftop Cafe.","Tomorrow, we will ride a Ferris wheel!","We are eating at the Rooftop Cafe."],"We ate at the Rooftop Cafe.","⏪"),
      choice("future","Which sentence tells about something that will happen in the future?",["Tomorrow, we will ride a Ferris wheel!","We ate at the Rooftop Cafe.","We rode a Ferris wheel."],"Tomorrow, we will ride a Ferris wheel!","⏩")
    ],"Discover the fun: Watch a puppet show. Go skateboarding. Ride the Ferris wheel. Eat at the Rooftop Cafe. Visit the zoo. Watch a dolphin show. Past: We ate at the Rooftop Cafe. Future: Tomorrow, we will ride a Ferris wheel!"),
    la("Workbook 9.4 · Practice and Challenge","Workbook pages 128–129: What will you do?",[
      choice("zoo","What will you do at the zoo?",["I will wave to the animals.","I will jump in the water.","I will buy some bananas."],"I will wave to the animals.","🦁"),
      choice("pool","What will you do at the swimming pool?",["I will jump in the water.","I will see my favourite dinosaur.","I will wave to the animals."],"I will jump in the water.","🏊"),
      choice("wont","A: I will go to the Moon. B: I ___ go to the Moon. I will go to Mars.",["won't","will","didn't"],"won't","🚀")
    ],"zoo — I will wave to the animals. swimming pool — I will jump in the water. museum — I will see my favourite dinosaur. market — I will buy some bananas. I won't go to the Moon. I will go to Mars."),
    la("Learner's Book 9.5 · Opposites","Learner's Book page 154: Listen, sing and act it out: “Opposites” by Curt Bright.",[
      select("day","When I say day, I say ___.",OPP,"night"),
      select("high","When I sing high, I sing ___.",OPP,"low"),
      select("lost","When I'm lost, I am ___.",OPP,"found"),
      select("weak","When I'm weak, I am ___.",OPP,"strong")
    ],"Opposites: day — night · black — white · left — right · yes — no · stop — go · high — low · sit — stand · lost — found · up — down · smile — frown · weak — strong · right — wrong · PING — PONG.",{readingId:"u9-opp"}),
    la("Learner's Book 9.5 · Words that end in -ly","Learner's Book page 155: Listen, point and say these opposite words with feeling!",[
      pic(select("slowly","The opposite of quickly is …",["slowly","loudly","happily"],"slowly"),IMG("u09-ly-words")),
      pic(select("quietly","The opposite of loudly is …",["quietly","angrily","quickly"],"quietly"),IMG("u09-ly-words")),
      pic(choice("bus","Workbook page 131: She's running for the bus. She's running ___.",["quickly","slowly","quietly"],"quickly","🚌"),IMG("u09-wb-ly"))
    ],"slowly — quickly · quietly — loudly · happily — sadly / angrily. She's running quickly for the bus."),
    la("Learner's Book 9.6 · Read and respond · City Mouse and Country Mouse","Learner's Book pages 156–159: Read the story.",[
      choice("show","Where did Cindy and Callie meet?",["on the TV show Changing Places","at the bus stop","at a party"],"on the TV show Changing Places","📺"),
      choice("party","Where was the party in the city?",["at the top of a high building","in a mouse hole","at the bus stop"],"at the top of a high building","🏙️"),
      choice("cat","What scared Callie in the city?",["a cat","an owl","a dog"],"a cat","🐈"),
      choice("taxi","How did Callie leave the city party?",["She jumped into a taxi.","She took a bus.","She flew in a helicopter."],"She jumped into a taxi.","🚕"),
      choice("picnic","What did Carlos and Cindy eat at the picnic?",["fresh berries and nuts","cheese and bread","pizza"],"fresh berries and nuts","🫐"),
      choice("owl","What scared Cindy in the country?",["an owl","a cat","a bee"],"an owl","🦉"),
      choice("end","What did both mice say at the END?",["I'm so happy to be home!","I love the city!","Let's change places again!"],"I'm so happy to be home!","🏡")
    ],"Cindy (city mouse) and Callie (country mouse) met on the TV show Changing Places. Callie went to a party at the top of a high building, but a cat scared her, so she jumped into a taxi and went home. Cindy had a picnic of berries and nuts with Carlos, but an owl scared her, so she went back to the city. Both said, ‘I'm so happy to be home!’",{readingId:"u9-mouse"}),
    la("Workbook 9.6 · Cindy or Callie? · Write the words","Workbook pages 132–133.",[
      select("catscared","A cat scared her.",["Cindy","Callie"],"Callie"),
      select("owlscared","An owl scared her.",["Cindy","Callie"],"Cindy"),
      pic(choice("taxiw","Put the letters in order: a x i t",["taxi","axit","tixa"],"taxi","🚕"),IMG("u09-wb-unscramble")),
      choice("fable","Challenge: The story is a fable. What do we learn from this story?",["We like the places that we know best.","Mice are very silly.","The city is more scary than the countryside."],"We like the places that we know best.","💡")
    ],"A cat scared Callie. An owl scared Cindy. shop, cafe, building, owl, bees, taxi. A fable teaches us something: We like the places that we know best."),
    la("Learner's Book 9.6 · Values: East, west, home is best","Learner's Book page 159: Which do you like better, the city or the country?",[
      free("better","Write a sentence: I like the city / the country better because …","✏️")
    ],"Example: I will go to the country. I will see sheep and lambs. I will ride a horse."),
    la("Learner's Book 9.7 · Project challenge · Make your own cafe","Learner's Book page 160: Act out a conversation at your cafe.",[
      choice("order","One person is the waiter. What can the waiter say?",["Can I take your order, please?","Walk one more block.","I'm so happy to be home!"],"Can I take your order, please?","📝")
    ],"The waiter says: Can I take your order, please?")
  ];
  // Bổ sung 27/11: Use it / Think deeper + New words
  const U9_X=[
    la("Use it · The past, present and future","Learner's Book pages 152–153.",[
      choice("will","Tomorrow, we ___ ride a Ferris wheel!",["will","did"],"will","🎡"),
      choice("ate","Yesterday, we ___ at the Rooftop Cafe.",["ate","will eat"],"ate","🍽️"),
      choice("are","Now the brother and sister ___ going to the Rooftop Cafe.",["are","were"],"are","🚶")
    ],"Tomorrow → will. Yesterday → past (ate). Now → present continuous (are going)."),
    la("Use it · that, those, one, ones · describing words · -ly","Learner's Book pages 148–149 · Workbook page 131.",[
      choice("those","Can I have ___ gloves, please?",["those","that"],"those","🧤"),
      choice("ones","The red ___, please.",["ones","one"],"ones","🔴"),
      choice("danger","It has big teeth. It is scary and ___.",["dangerous","cute"],"dangerous","🦈"),
      choice("slowly","He doesn't want to go to school today. He's walking ___.",["slowly","quickly"],"slowly","🐢")
    ],"those gloves → the red ones. A shark is scary and dangerous. Not wanting to go → walking slowly."),
    la("Think deeper · City Mouse and Country Mouse","Learner's Book pages 156–159: Think about the story.",[
      choice("callie","Why did Callie go back to the country?",["A cat scared her. The city was too scary for her.","She didn't like the party food.","The bus was late."],"A cat scared her. The city was too scary for her.","🐈"),
      choice("cindy","What did Cindy like about the country?",["The picnic, the birds and the stars.","The cat and the taxi.","The tall buildings."],"The picnic, the birds and the stars.","⭐"),
      choice("home","Values: Why are both mice happy at the end?",["They are home. East, west, home is best.","They won a prize.","They are on TV."],"They are home. East, west, home is best.","🏡")
    ],"A cat scared Callie, so she went home to the country. Cindy loved the picnic, the birds and the stars, but an owl scared her. East, west, home is best: we like the places that we know best."),
    la("New words · City words","Learner's Book page 147: What is making the sound? Write the word.",[
      pw("traffic",IMG("u09-traffic"),"traffic"),
      pw("heli",IMG("u09-helicopter"),"helicopter"),
      pw("ferry",IMG("u09-ferry"),"ferry"),
      pw("music",IMG("u09-musicians"),"musicians",["musician"])
    ],"traffic · helicopter · ferry · musicians."),
    la("New words · Opposites and -ly words","Learner's Book pages 154–155: Write the opposite.",[
      word("night","the opposite of day:","night",[],"🌙"),
      word("down","the opposite of up:","down",[],"⬇️"),
      word("found","the opposite of lost:","found",[],"🔍"),
      word("strong","the opposite of weak:","strong",[],"💪"),
      word("frown","the opposite of smile:","frown",[],"😠"),
      word("quickly","the opposite of slowly:","quickly",[],"🐇"),
      word("quietly","the opposite of loudly:","quietly",[],"🤫")
    ],"day — night · up — down · lost — found · weak — strong · smile — frown · slowly — quickly · loudly — quietly."),
    la("New words · Sentences","Learner's Book page 151 · Workbook page 129.",[
      order("o1","your order / Can I / please / take",["Can I take your order please"]),
      order("o2","the Moon / won't / I / go to",["I won't go to the Moon","I won’t go to the Moon","I will not go to the Moon"]),
      flex("f1","Which do you like better, the city or the country? Write: I like …","I like the country better.",["like"])
    ],"Can I take your order, please? · I won't go to the Moon. · I like the city/the country better.")
  ];
  // Bổ sung 01/12: Cambridge practice
  const U9_C=[
    la("Cambridge practice · Vocabulary Write","Unit 9: Look and copy (1st try). Then listen and write it again (2nd try).",[
      ...vw("v-hel","helicopter",IMG("u09-helicopter")),
      ...vw("v-fer","ferry",IMG("u09-ferry")),
      ...vw("v-tra","traffic",IMG("u09-traffic")),
      ...vw("v-mus","musicians",IMG("u09-musicians")),
      ...vw("v-und","underground train",IMG("u09-underground"))
    ],"helicopter · ferry · traffic · musicians · underground train."),
    la("Cambridge practice · Listen and write","Unit 9: Listen. Write the word.",[
      lw("l1","museum"),lw("l2","library"),lw("l3","river")
    ],"museum · library · river."),
    la("Cambridge practice · Listen and fill in the blanks","Learner's Book page 157 · City Mouse and Country Mouse: Listen. Choose a word from the box.",[
      gap("g1","That evening, Callie arrived in the ___.",["city"]),
      gap("g2","There were ___ and cafes, bright lights and music.",["shops"]),
      gap("g3","There were shops and cafes, bright ___ and music.",["lights"]),
      gap("g4","There were shops and cafes, bright lights and ___.",["music"]),
      gap("g5","The party was at the top of a high ___.",["building"])
    ],"That evening, Callie arrived in the city. The city streets were full of life. There were shops and cafes, bright lights and music. … The party was at the top of a high building.",
    {readingId:"u9-mouse",say:"That evening, Callie arrived in the city. The city streets were full of life. There were shops and cafes, bright lights and music. Some mice waved to Callie. The party was at the top of a high building.",wordBank:["city","shops","lights","music","building","owl","picnic"]}),
    la("Cambridge practice · Listen and match","Learner's Book page 148 · Workbook page 124: At the aquarium. Listen and match.",[
      match("m1","Listen and match.",[{img:IMG("u09-wb-jellyfish"),say:"jellyfish"},{img:IMG("u09-wb-penguin"),say:"penguin"},{img:IMG("u09-wb-turtle"),say:"turtle"},{img:IMG("u09-wb-shark"),say:"shark"},{img:IMG("u09-wb-octopus"),say:"octopus"}],["shark","octopus","jellyfish","turtle","penguin"],["jellyfish","penguin","turtle","shark","octopus"])
    ],"jellyfish · penguin · turtle · shark · octopus.",{say:"Meet our amazing animals: the jellyfish, the penguin, the turtle, the shark and the octopus."}),
    la("Cambridge practice · Answer, letters and grammar","Unit 9: Write.",[
      full("a1","Excuse me. Where is the skate park?","Walk straight ahead. The skate park is on the right.",["right"],IMG("u09-city-map")),
      full("a2","What will you do tomorrow?","I will visit the zoo.",["will"]),
      scr("s1","h-a-r-s-k","shark"),
      scr("s2","u-m-s-u-e-m","museum"),
      gap("f1","Can I have ___ hat, please? (that / those)",["that"]),
      gap("f2","Can I take your ___, please?",["order"])
    ],"The skate park is on the right. · I will visit the zoo. · shark · museum · Can I have that hat, please? · Can I take your order, please?")
  ];
  reg("cam-s2-en-u9","Unit 9 · Let's explore the city!","Global English 2 · Unit 9 · Learner's Book pp. 146–161 · Workbook pp. 122–135",
    [["Things in a city","Key words · I do too! · poem",3],["At the aquarium","Describing words · the aquarium shop",2],["Going places","Directions · cafe menu",2],["The past, present and future","Brochure · will · won't",2],["Opposites","Song · -ly words",2],["City Mouse and Country Mouse","Read and respond · fable",3],["Project challenge","Your own cafe",1],...xg(U9_X),CPG(U9_C)],[...U9_Q,...U9_X,...U9_C],[
      remember("u9","Unit 9","Learner's Book · Unit 9 · Let's explore the city!",[
        "New words: traffic, helicopter, ferry, musicians, night, down, found, strong, frown, quickly, quietly",
        "Key words: traffic, helicopter, ferry, musicians, underground train",
        "Likes: I like looking at sharks. — I do too! / I like shopping. — I don't!",
        "Describing words: amazing, beautiful, clever, clumsy, cute, dangerous, fast, gentle, graceful, huge, little, scary, strange",
        "Shopping: Can I have that hat, please? The one with the turtle? No, the one with the shark. The red ones, please. Here you are.",
        "map: river, Ferris wheel, traffic light, skate park",
        "Directions: Walk straight ahead. Take the first left. Go up to the traffic light. Walk one more block. Turn right. It's on your left.",
        "Cafe: Can I take your order, please? — Yes, can I have …, please? — Of course. And something to drink?",
        "Past and future: We ate at the Rooftop Cafe. (past) · Tomorrow, we will ride a Ferris wheel! (future)",
        "Opposites: day — night, black — white, left — right, high — low, lost — found, up — down, weak — strong, right — wrong",
        "-ly words: slowly — quickly, quietly — loudly, happily — sadly, angrily",
        "Values: East, west, home is best."
      ],[
        "Language detective: I like ice cream (you enjoy ice cream). I really like chocolate (you like chocolate a lot). — So do I! / I don't!",
        "will / won't: I will wave to the animals. I won't go to the Moon. I will go to Mars.",
        "fable: A fable is a special kind of story where we learn something. We like the places that we know best."
      ]),
      ref("u9-zebra","At the zebra crossing","Learner's Book 9.1 · page 147 · poem",[IMG("u09-zebra-poem")],""),
      ref("u9-opp","Opposites","Learner's Book 9.5 · page 154 · song by Curt Bright",[IMG("u09-opposites-song")],""),
      ref("u9-mouse","City Mouse and Country Mouse","Learner's Book 9.6 · pages 156–159 · story",[IMG("u09-mouse-1"),IMG("u09-mouse-2"),IMG("u09-mouse-3"),IMG("u09-mouse-4")],
        "Cindy, the city mouse, and Callie, the country mouse, met on the TV show, Changing Places.\n‘Welcome to Changing Places!’ said the announcer. ‘On this show, you change places for a week.’\nCallie had never been to the city. Cindy had never been to the country.\n‘You'll love the city,’ said Cindy. ‘There is so much to see and do. There is always something happening.’\n‘Wow,’ said Callie. ‘That sounds great. The country is wonderful too. The bees buzz and the birds sing. At night, you can count the stars.’\n‘That sounds wonderful,’ said Cindy.\nThat evening, Callie arrived in the city. The city streets were full of life. There were shops and cafes, bright lights and music. Some mice waved to Callie. ‘Hi Callie, welcome to the city,’ they said. ‘We're Cindy's friends. Come to our party.’\nThe party was at the top of a high building. There were food and dancing. ‘This is amazing,’ said Callie. ‘I love the city.’ ‘We do, too!’ said Cindy's friends.\nJust then there was a strange noise. ‘What's that?’ asked Callie. ‘It's a cat,’ shouted the other mice. ‘Run for your life!’\nCallie ran out of the door, down the stairs and into the street. She jumped into a taxi. ‘Take me home,’ she said. ‘The city is too scary for me. I want to go back to the country.’\nThat same evening, Cindy arrived in the country. Callie's friend Carlos met Cindy at the bus stop. ‘Welcome to the country, Cindy,’ he said. ‘My name is Carlos. Would you like to have a picnic?’\nCarlos and Cindy ate fresh berries and nuts. They listened to the birds sing. The sky grew dark and the stars came out. ‘This is beautiful,’ said Cindy. ‘I love the country.’ ‘I do, too!’ said Carlos.\nJust then Carlos shouted, ‘Quickly! Run and hide. Here comes an owl!’ Cindy and Carlos jumped down a mouse hole just in time. The owl flew away.\nCindy hurried to the bus stop. ‘Thank you for the picnic, Carlos,’ she said. ‘But the country is too scary for me. I'm going back to the city.’\nThat night in the country, Callie said, ‘I'm so happy to be home!’\nThat night in the city, Cindy said, ‘I'm so happy to be home!’")
    ]);
})();
