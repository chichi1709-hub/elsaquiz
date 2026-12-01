// Cambridge Stage 1 · English — Cambridge Global English 1 (Learner's Book + Workbook, second edition 2021).
// Mỗi unit một quiz: Starter unit (chỉ có Learner's Book) + Unit 1–9.
// Nguồn: bản scan PDF "English learner book.pdf" + "Cam Eng workbook.pdf"; ghi chú "1. English Stage 1 - Global English 1.md".
// Bản scan Learner's Book THIẾU tr.72–73 (4.3 Colourful quilts) và tr.96–97 (cuối truyện The Little Red Hen) → dùng Workbook 4.3 / 5.6 thay.
// Bỏ qua các bài nghe cần audio (Listen and tick, Listen for information…).
// Workbook là bản đã viết tay: chỉ cắt phần đề, không lấy phần có chữ viết tay/tô màu.
// Ảnh: web/assets/cambridge/s1-english/ (tạo bằng web/_reference/tao_anh_cam-s1-english.py).
(()=>{
  const IMG=name=>`assets/cambridge/s1-english/${name}.webp`;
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
  // ─── New words (bổ sung 27/11): gợi ý chữ cái đầu + số ô; nhiều đáp án (Anh/Mỹ); câu viết tự do chấm theo từ khoá (flexible) ───
  const hint=w=>"("+w.split(" ").map((p,i)=>p.split("").map((c,j)=>i===0&&j===0?c:"_").join(" ")).join("   ")+")";
  const word=(id,label,answers,icon)=>({id,label:`${label} ${hint(answers[0])}`,type:"fill",answer:answers,icon});
  const order=(id,words,answers,icon)=>({id,label:`Put the words in order: ${words.join(" / ")}`,type:"fill",answer:answers,icon});
  const sentence=(id,label,model,keys,icon)=>({id,label,type:"fill",answer:[model,...keys],flexible:true,icon});
  // ─── Cambridge practice (bổ sung 01/12): Vocabulary Write 1st/2nd try, nghe-viết (say), nối cặp (match), xáo chữ ───
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});
  const copy2=(id,w,img,answers=[w])=>[pic({id:id+"-a",label:`1st try — look and copy: ${w}`,type:"fill",answer:answers},img),{id:id+"-b",label:`2nd try — write it again ${hint(w)}`,type:"fill",answer:answers,say:w}];
  const listen=(id,w,answers=[w])=>({id,label:`Listen and write. ${hint(w)}`,type:"fill",answer:answers,say:w});
  const letters=(id,scr,w)=>({id,label:`Look at the letters and write the word: ${scr}`,type:"fill",answer:[w]});

  // Thông tin chung của bộ
  const SUBJ={name:"English",icon:"📚",accent:"#9b69e8",soft:"#f5efff",scoreByField:true};
  const reg=(id,title,subtitle,groups,questions,readings)=>registerQuiz({id,uploadDate:"cam-s1-english",uploadLabel:"English · Global English 1",uploadSet:"Cambridge Stage 1",subjectKey:"language",title,
    subject:{...SUBJ,subtitle,groups:groupsOf(groups),questions,readings}});
  const remember=(id,title,byline,days)=>({id,title,byline,mode:"notes",days:days.map(([heading,items])=>({date:"",heading,items}))});
  const ref=(id,title,byline,images,text="")=>({id,title,byline,mode:"reference",images:images.map(IMG),text,...(text?{say:true}:{})});   // bài đọc có chữ (truyện/bài đọc) → nút nghe; thơ/bài hát để text "" nên không đọc

  // ═════════ STARTER UNIT (Learner's Book pp. 10–17; Workbook không có Starter) ═════════
  const ST_Q=[
    la("Learner's Book Starter 1 · Hello!","Learner's Book page 10. Learn a 'hello' poem.",[
      choice("st-fine","Your friend says: “How are you today?” What can you say?",["I'm fine, thank you.","Yes! Let's play!","It's a dinosaur."],"I'm fine, thank you.","🙂"),
      choice("st-play","Your friend says: “Do you want to play?” What can you say?",["Yes! Let's play!","I'm fine, thank you.","It's a car."],"Yes! Let's play!","⚽")
    ],"How are you? – I'm fine, thank you. · Do you want to play? – Yes! Let's play!",{readingId:"st-hello"}),
    la("Learner's Book Starter 1 · Listen, point and say","Learner's Book page 10. Look at the pictures. What is it?",[
      pic(choice("st-dino","The boy asks: “What's that?” What can you say?",["It's a dinosaur.","It's a balloon.","It's a computer."],"It's a dinosaur."),IMG("starter-whats-that")),
      pic(choice("st-puppet","What is it?",["a puppet","a car","a balloon","a computer"],"a puppet"),IMG("starter-puppet")),
      pic(choice("st-computer","What is it?",["a computer","a puppet","a car","a balloon"],"a computer"),IMG("starter-computer")),
      pic(choice("st-balloon","What is it?",["a balloon","a car","a puppet","a computer"],"a balloon"),IMG("starter-balloon"))
    ],"What's that? – It's a dinosaur. Toys and things: car, puppet, computer, balloon."),
    la("Learner's Book Starter 1 · Head, shoulders, knees and toes","Learner's Book page 11. Look at the song pictures. Which part of the body is it?",[
      pic(choice("st-head","Which word is it?",["head","shoulders","knees","toes"],"head"),IMG("starter-head")),
      pic(choice("st-shoulders","Which word is it?",["shoulders","head","knees","toes"],"shoulders"),IMG("starter-shoulders")),
      pic(choice("st-knees","Which word is it?",["knees","toes","head","shoulders"],"knees"),IMG("starter-knees")),
      pic(choice("st-toes","Which word is it?",["toes","knees","shoulders","head"],"toes"),IMG("starter-toes"))
    ],"Head, shoulders, knees and toes: the girl touches her head, the boy touches his shoulders, then knees, then toes."),
    la("Learner's Book Starter 1 · Play 'Simon Says!'","Learner's Book page 11. Listen carefully! If you hear 'Simon says, “Hop!”', do what Simon says.",[
      choice("st-simon1","You hear: “Simon says, Hop!” What do you do?",["Hop!","Don't do it. Wait."],"Hop!","🐰"),
      choice("st-simon2","You hear: “Hop!” (no 'Simon says'). What do you do?",["Don't do it. Wait to hear 'Simon says, Hop!'","Hop!"],"Don't do it. Wait to hear 'Simon says, Hop!'","✋")
    ],"Only do it when you hear 'Simon says'. If you hear 'Hop!', don't do it!"),
    la("Learner's Book Starter 2 · Colours","Learner's Book page 12. Make a paper hat.",[
      pic(choice("st-hat","Look at the paper hat. What colour is it?",["blue","red","green","yellow"],"blue","🎩"),IMG("starter-paper-hat")),
      multi("st-need","To make a paper hat, what do you need? Choose 3.",["red, blue or green paper","scissors","paper clips or tape","modelling dough"],["red, blue or green paper","scissors","paper clips or tape"],"✂️")
    ],"You need red, blue or green paper, scissors, and paper clips or tape. The hat in the photo is blue."),
    la("Learner's Book Starter 2 · Science · Mix colours","Learner's Book page 13. Mix two colours. What colour do you see?",[
      choice("st-mix1","Mix blue and yellow (make handprints with paint). What colour do you see?",["green","orange","purple","red"],"green","🖐️"),
      pic(choice("st-mix2","Mix red and yellow modelling dough together. What colour do you see?",["orange","green","purple","blue"],"orange"),IMG("starter-dough")),
      pic(choice("st-mix3","Pour some red water and some blue water into a cup. What colour do you see?",["purple","green","orange","yellow"],"purple"),IMG("starter-water"))
    ],"blue + yellow = green · red + yellow = orange · red + blue = purple."),
    la("Learner's Book Starter 3 · Ten fish","Learner's Book page 14. Count the fish: 1 one, 2 two … 10 ten.",[
      select("st-n3","3 is …",["two","three","eight","five"],"three","3️⃣"),
      select("st-n6","6 is …",["nine","seven","six","one"],"six","6️⃣"),
      select("st-n9","9 is …",["six","nine","four","ten"],"nine","9️⃣"),
      fill("st-n10","Write the word for 10.","ten","🔟")
    ],"3 three · 6 six · 9 nine · 10 ten."),
    la("Learner's Book Starter 3 · Sing a counting song","Learner's Book page 14. “One, two, three, four, five, Once I caught a fish alive…”",[
      choice("st-why","Why did you let the fish go?",["Because it bit my finger.","Because it was green.","Because it was too big."],"Because it bit my finger.","🐟"),
      choice("st-finger","Which finger did it bite?",["This little finger on my right.","My big thumb on my left.","My finger on my nose."],"This little finger on my right.","👉")
    ],"Why did you let it go? Because it bit my finger so. Which finger did it bite? This little finger on my right.",{readingId:"st-song"}),
    la("Learner's Book Starter 3 · How tall is the pencil?","Learner's Book page 15. We can use paper clips to measure.",[
      pic(fill("st-clips","How tall is this pencil? Count the paper clips. ___ paper clips.","6"),IMG("starter-pencil-clips")),
      choice("st-measure","We can use ___ to measure a pencil.",["paper clips","crayons","balloons"],"paper clips","📎")
    ],"The pencil is 6 paper clips tall. We can use paper clips to measure."),
    la("Learner's Book Starter 3 · Picture dictionary","Learner's Book page 15. Stickers for the Picture dictionary: book, pencil, ruler, scissors. What is it?",[
      pic(choice("st-scissors","What is it?",["scissors","ruler","pencil","book"],"scissors"),IMG("starter-scissors")),
      pic(choice("st-ruler","What is it?",["ruler","scissors","book","pencil"],"ruler"),IMG("starter-ruler"))
    ],"Picture dictionary words: book, pencil, ruler, scissors."),
    la("Learner's Book Starter 4 · The alphabet","Learner's Book pages 16–17. Look at the picture. Which letter does the word start with?",[
      pic(select("st-g","It starts with the letter …",["G","J","K","Q"],"G"),IMG("starter-guitar")),
      pic(select("st-j","It starts with the letter …",["G","J","K","Q"],"J"),IMG("starter-jacket")),
      pic(select("st-k","It starts with the letter …",["G","J","K","Q"],"K"),IMG("starter-kite")),
      pic(select("st-q","It starts with the letter …",["G","J","K","Q"],"Q"),IMG("starter-quilt")),
      pic(select("st-o","It starts with the letter …",["O","U","V","W"],"O"),IMG("starter-octopus")),
      pic(select("st-u","It starts with the letter …",["O","U","V","W"],"U"),IMG("starter-umbrella")),
      pic(select("st-v","It starts with the letter …",["O","U","V","W"],"V"),IMG("starter-violin")),
      pic(select("st-w","It starts with the letter …",["O","U","V","W"],"W"),IMG("starter-window"))
    ],"guitar – G · jacket – J · kite – K · quilt – Q · octopus – O · umbrella – U · violin – V · window – W."),
    la("Learner's Book Starter 4 · The alphabet song","Learner's Book pages 16–17. Say the alphabet. Which letter comes next?",[
      choice("st-next1","A, B, C, D, E, F, ___",["G","H","E"],"G","🔤"),
      choice("st-next2","W, X, Y, ___",["Z","V","A"],"Z","🔤")
    ],"A B C D E F G … W X Y Z."),
    la("New words · Starter unit · Pictures","Learner's Book pages 10–17. Look at the picture. Write the word.",[
      pic(word("nw-st-puppet","What is it? Write the word.",["puppet"]),IMG("starter-puppet")),
      pic(word("nw-st-balloon","What is it? Write the word.",["balloon"]),IMG("starter-balloon")),
      pic(word("nw-st-head","Which part of the body? Write the word.",["head"]),IMG("starter-head")),
      pic(word("nw-st-toes","Which part of the body? Write the word.",["toes"]),IMG("starter-toes")),
      pic(word("nw-st-scissors","What are they? Write the word.",["scissors"]),IMG("starter-scissors")),
      pic(word("nw-st-ruler","What is it? Write the word.",["ruler"]),IMG("starter-ruler")),
      pic(word("nw-st-umbrella","What is it? Write the word.",["umbrella"]),IMG("starter-umbrella"))
    ],"puppet · balloon · head · toes · scissors · ruler · umbrella."),
    la("New words · Starter unit · Colours and numbers","Learner's Book pages 13–14. Write the word.",[
      word("nw-st-green","Mix blue and yellow. What colour do you see?",["green"],"🎨"),
      word("nw-st-purple","Mix red and blue. What colour do you see?",["purple"],"🎨"),
      word("nw-st-seven","Ten fish: write the number word for 7.",["seven"],"7️⃣")
    ],"blue + yellow = green · red + blue = purple · 7 = seven."),
    la("New words · Starter unit · Sentences","Learner's Book pages 10 and 12. Write the sentence.",[
      order("nw-st-fine",["fine","I'm","you","thank"],["I'm fine thank you","Im fine thank you","I am fine thank you"],"🙂"),
      order("nw-st-sami",["has","Sami","hat","a","blue"],["Sami has a blue hat"],"🎩"),
      pic(sentence("nw-st-hat","Look at the paper hat. Write a sentence about its colour.","It is blue.",["blue"]),IMG("starter-paper-hat"))
    ],"I'm fine, thank you. · Sami has a blue hat. · It is blue. / I have a blue hat."),
    la("Use it · Starter unit · Hello and colours","Learner's Book pages 10–15. Use the words in a new way.",[
      choice("d-st-too","Your friend asks: “Can I play, too?” What can you say?",["Yes! Let's play.","It's a dinosaur.","How are you?"],"Yes! Let's play.","🤝"),
      choice("d-st-simon","“Simon says, touch your head!” What do you touch?",["your head","your toes","your knees"],"your head","🙆"),
      choice("d-st-mixgreen","You want green paint. Which two colours do you mix?",["blue and yellow","red and blue","red and yellow"],"blue and yellow","🖌️"),
      choice("d-st-after","Count: 1, 2, 3, 4, 5, 6 … Which number comes after six?",["seven","five","eight"],"seven","🔢"),
      choice("d-st-s","Which word starts with the same letter as sun?",["scissors","ruler","book"],"scissors","🔤")
    ],"Can I play, too? – Yes! Let's play. Blue + yellow = green. After six comes seven. sun and scissors both start with s."),
    la("Cambridge practice · Starter unit · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-st-puppet","puppet",IMG("starter-puppet")),
      ...copy2("cp-st-balloon","balloon",IMG("starter-balloon")),
      ...copy2("cp-st-scissors","scissors",IMG("starter-scissors")),
      ...copy2("cp-st-umbrella","umbrella",IMG("starter-umbrella"))
    ],"puppet · balloon · scissors · umbrella."),
    la("Cambridge practice · Starter unit · Listen and write","Learner's Book pages 11–14. Listen and write the word.",[
      listen("cp-st-l1","head"),listen("cp-st-l2","green"),listen("cp-st-l3","ten")
    ],"head · green · ten."),
    la("Cambridge practice · Starter unit · Listen and fill in the blanks","Learner's Book page 10. Listen to the 'hello' poem. Choose a word from the box.",[
      fill("cp-st-g1","Hi! Hello! ___ are you?","How"),
      fill("cp-st-g2","How are you ___?","today"),
      fill("cp-st-g3","I'm fine, ___ you. How are you?","thank"),
      fill("cp-st-g4","Do you want to ___? Yes! Let's play!","play")
    ],"Hi! Hello! How are you? How are you today? I'm fine, thank you. How are you? Do you want to play? Yes! Let's play!",{wordBank:["How","today","thank","play","fish","blue"],say:"Hi! Hello! How are you? How are you today? I'm fine, thank you. How are you? Do you want to play? Yes! Let's play!"}),
    la("Cambridge practice · Starter unit · Look and match","Learner's Book page 11. Head, shoulders, knees and toes.",[
      match("cp-st-m","Look and match the picture to the word.",[{img:IMG("starter-head")},{img:IMG("starter-shoulders")},{img:IMG("starter-knees")},{img:IMG("starter-toes")}],["knees","toes","head","shoulders"],["head","shoulders","knees","toes"])
    ],"head · shoulders · knees · toes."),
    la("Cambridge practice · Starter unit · Write","Learner's Book pages 12–17.",[
      pic(sentence("cp-st-hat","What colour is your hat? Answer with a full sentence.","I have a blue hat.",["blue hat"]),IMG("starter-paper-hat")),
      letters("cp-st-oct","o-c-t-u-p-o-s","octopus"),
      fill("cp-st-tall","Grammar: How ___ is this pencil? – 6 paper clips.","tall")
    ],"I have a blue hat. · octopus · How tall is this pencil?")
  ];
  reg("cam-s1-en-starter","Starter unit · Hello!","Global English 1 · Starter unit · Learner's Book pp. 10–17",
    [["Hello!","Learner's Book Starter 1 · pp. 10–11",4],["Colours","Learner's Book Starter 2 · pp. 12–13",2],["Numbers 1–10","Learner's Book Starter 3 · pp. 14–15",4],["The alphabet","Learner's Book Starter 4 · pp. 16–17",2],["New words","Type the words · Starter unit",3],["Use it","Use the words in a new way",1],["Cambridge practice","Starters-style practice · Starter unit",5]],
    ST_Q,[
      remember("notes-cam-s1-en-starter","Remember — Starter unit","Global English 1 · Starter unit",[
        ["Learner's Book · Starter unit",[
          "Hello: Hi! Hello! How are you? – I'm fine, thank you. How are you?",
          "Play: Do you want to play? – Yes! Let's play! · Can I play, too?",
          "What's that?: It's a dinosaur. · car, puppet, computer, balloon",
          "Body: head, shoulders, knees and toes",
          "Simon Says: only do it when you hear 'Simon says'.",
          "Colours: red, yellow, blue, orange, green, purple",
          "Mix colours: blue + yellow = green · red + yellow = orange · red + blue = purple",
          "Numbers: 1 one, 2 two, 3 three, 4 four, 5 five, 6 six, 7 seven, 8 eight, 9 nine, 10 ten",
          "Measure: We can use paper clips to measure. How tall is this pencil? – 6 paper clips.",
          "Picture dictionary: book, pencil, ruler, scissors",
          "Alphabet: apple, book, cat, duck, egg, fish, guitar, hand, insect, jacket, kite, leaf, mouth, nine, octopus, pencil, quilt, rain, sun, table, umbrella, violin, window, box, yellow, zoo"
        ]],
        ["New words · Starter unit",["New words: puppet, balloon, head, toes, scissors, ruler, umbrella, green, purple, seven"]]
      ]),
      ref("st-hello","A 'hello' poem","Learner's Book page 10 · Starter 1",["starter-hello-poem"]),
      ref("st-song","A counting song","Learner's Book page 14 · Starter 3",["starter-counting-song"])
    ]);

  // ═════════ UNIT 1 · Welcome to school (LB pp. 18–33 · WB pp. 8–21) ═════════
  // WB 1.7 Check your progress = nghe GV + tự viết → bỏ. Treasure hunt 1.2 cần audio → bỏ.
  const U1_Q=[
    la("Learner's Book 1.1 · What do we do at school?","Learner's Book page 18. Look at the CLASSROOM RULES in the picture.",[
      multi("u1-rules","Which are the classroom rules? Choose 3.",["Listen to your teacher.","Raise your hand to ask a question.","Be kind.","Run in the classroom."],["Listen to your teacher.","Raise your hand to ask a question.","Be kind."],"📋")
    ],"CLASSROOM RULES: Listen to your teacher. Raise your hand to ask a question. Be kind."),
    la("Learner's Book 1.1 · Listen, point and say","Learner's Book page 19. Things in the classroom: a table, a computer, a whiteboard, chairs, crayons, books.",[
      pic(choice("u1-whiteboard","What is it?",["a whiteboard","a table","a computer","books"],"a whiteboard"),IMG("u01-whiteboard")),
      pic(choice("u1-books","What are they?",["books","chairs","crayons","a table"],"books"),IMG("u01-books"))
    ],"a whiteboard · books (more than one book → books)."),
    la("Learner's Book 1.1 · Hello, school! poem","Learner's Book page 19. Read and say the poem “Hello, school!” with the stickers: table, chairs, book, crayons.",[
      choice("u1-poem1","“A table and ___,”",["chairs","rules","school"],"chairs","🪑"),
      choice("u1-poem2","“A list of ___,”",["rules","chairs","crayons"],"rules","📋")
    ],"A table and chairs, A list of rules, A book and crayons, Hello, school!"),
    la("Workbook 1.1 · Count and write","Workbook page 9. Write the numbers. Add an -s at the end of the words to show more than one: a ruler → 2 rulers.",[
      pic(fill("u1-boys","a boy → 2 ___","boys"),IMG("u01-wb-boys")),
      pic(fill("u1-girls","a girl → 4 ___","girls"),IMG("u01-wb-girls"))
    ],"More than one: add -s → 2 boys, 4 girls."),
    la("Learner's Book 1.2 · In the classroom","Learner's Book page 20. Read the colour words: red, blue, green, yellow, brown, orange, black, purple, pink, white.",[
      pic(choice("u1-ruler","What is it?",["a red ruler","a blue ruler","a red book"],"a red ruler"),IMG("u01-red-ruler")),
      pic(choice("u1-book","What is it?",["a blue book","a green book","a blue ruler"],"a blue book"),IMG("u01-blue-book"))
    ],"a red ruler · a blue book."),
    la("Learner's Book 1.2 · Key words: same, different","Learner's Book page 20. Draw your favourite colour. Look at the two colours. Are they the same or different?",[
      fixed("u1-same","Your colour is red. Your friend's colour is red. They are …",["the same","different"],"the same","🔴"),
      fixed("u1-diff","Your colour is blue. Your friend's colour is red. They are …",["the same","different"],"different","🔵")
    ],"red and red = the same · blue and red = different."),
    la("Learner's Book 1.3 · Children around the world","Learner's Book page 22. Read about Amira, Marat and Zak.",[
      choice("u1-amira","How old is Amira?",["6","7","8"],"6","🎂"),
      choice("u1-marat","What does Marat do at school?",["He reads.","He does maths.","He uses computers."],"He reads.","📖"),
      choice("u1-zak","What does Zak do at school?",["He does maths.","He reads.","He sings."],"He does maths.","➕"),
      choice("u1-where","Where is Marat from?",["Kazakhstan","Oman","New Zealand"],"Kazakhstan","🌍")
    ],"Amira (Oman) is 6 and uses computers. Marat (Kazakhstan) is 7 and reads. Zak (New Zealand) is 6 and does maths.",{readingId:"u1-world"}),
    la("Learner's Book 1.3 · Writing tip","Learner's Book page 22. Amira, Marat, Zak.",[
      choice("u1-capital","A name begins with a ___ letter.",["capital","small","red"],"capital","🔠")
    ],"Writing tip: A name begins with a capital letter: Amira, Marat, Zak."),
    la("Learner's Book 1.3 · What do you do at school?","Learner's Book page 22. read · use computers · write · do maths · sing · draw. What is the child doing?",[
      pic(choice("u1-sing","I ___ at school.",["sing","draw","read","write"],"sing"),IMG("u01-sing")),
      pic(choice("u1-draw","I ___ at school.",["draw","sing","do maths","read"],"draw"),IMG("u01-draw"))
    ],"The girl sings. The boy draws."),
    la("Learner's Book 1.3 · How do children go to school?","Learner's Book page 23. Look at the photos.",[
      pic(choice("u1-bike","How does she go to school?",["I go by bicycle.","I go by car.","We go by bus."],"I go by bicycle."),IMG("u01-bicycle")),
      pic(choice("u1-boat","How do they go to school?",["We go by boat.","We walk.","We go by bus."],"We go by boat."),IMG("u01-boat"))
    ],"I go by bicycle. We go by boat. (Also: I go by car. We go by bus. We walk.)"),
    la("Learner's Book 1.3 · Make a class chart","Learner's Book page 23 (also Workbook page 13). Look at the chart “How do you go to school?”. Count the names.",[
      pic(fill("u1-bus","How many children go by bus?","5"),IMG("u01-chart")),
      pic(fill("u1-car","How many children go by car?","3"),IMG("u01-chart")),
      pic(fill("u1-walk","How many children walk?","2"),IMG("u01-chart"))
    ],"Bus: Lara, Aron, Tanya, Ali, Paco = 5. Car: Kuldip, Marta, Sara = 3. Bicycle: Lucas = 1. Walk: Pablo, Dina = 2."),
    la("Learner's Book 1.4 · Language detective","Learner's Book page 24. When do we say he and his? When do we say she and her?",[
      choice("u1-his","This is my friend. He is a boy. ___ name is Tomas.",["His","Her"],"His","👦"),
      choice("u1-her","This is my friend. She is a girl. ___ name is Anna.",["Her","His"],"Her","👧")
    ],"A boy: he, his. A girl: she, her."),
    la("Learner's Book 1.4 · Choose a name card","Learner's Book page 25. Read the name cards. Who is it?",[
      pic(choice("u1-rosa","This is a girl. Her name begins with R. Her favourite colour is red. Who is it?",["Rosa","Anna","Lan","Tomas"],"Rosa"),IMG("u01-name-cards")),
      pic(choice("u1-lan","This is a boy. He is 8. His favourite colour is orange. Who is it?",["Lan","Tomas","Rosa","Anna"],"Lan"),IMG("u01-name-cards")),
      pic(choice("u1-anna","What is Anna's favourite colour?",["yellow","green","red","orange"],"yellow"),IMG("u01-name-cards"))
    ],"Anna: 6, yellow. Tomas: 7, green. Rosa: 7, red. Lan: 8, orange."),
    la("Learner's Book 1.4 · The more we sing together","Learner's Book page 25. Sing, move and point.",[
      choice("u1-song","“First ___ sings and she sings, then I sing; we all sing!” (a boy)",["he","she","we"],"he","🎵")
    ],"First he sings and she sings, then I sing; we all sing!"),
    la("Learner's Book 1.5 · Sing a spelling song","Learner's Book page 27. Bingo: B-I-N-G-O! Make a new song with letter cards.",[
      choice("u1-read","R-E-A-D spells …",["read","ride","red"],"read","📚"),
      choice("u1-singw","S-I-N-G spells …",["sing","song","sign"],"sing","🎤")
    ],"Every day we read at school: R-E-A-D. Every day we sing at school: S-I-N-G."),
    la("Workbook 1.5 · Capital letters","Workbook page 16. Write the missing capital letters. Say the rhyme.",[
      select("u1-abc","A B ___ D E",["C","F","G"],"C","🔤"),
      select("u1-hij","H ___ J K L",["I","M","N"],"I","🔤")
    ],"A B C D E F G · H I J K L M N."),
    la("Workbook 1.5 · Word wall","Workbook page 17. What letter do the words begin with? Write the words under Bb or Cc.",[
      select("u1-ww-bus","bus",["Bb","Cc"],"Bb"),
      select("u1-ww-clock","clock",["Bb","Cc"],"Cc")
    ],"Bb: boy, bus, book. Cc: computer, clock, car."),
    la("Workbook 1.5 · Mystery words","Workbook page 17. Look at the first letter of the missing word. Which picture begins with that letter?",[
      pic(choice("u1-myst-p","b  I see a p___.",["pencil","car","table"],"pencil"),IMG("u01-wb-mystery")),
      pic(choice("u1-myst-c","c  I see a c___.",["car","pencil","table"],"car"),IMG("u01-wb-mystery"))
    ],"I see a table. I see a pencil. I see a car."),
    la("Learner's Book 1.6 · What do you see?","Learner's Book pages 28–30. Read the poem “What do you see?”.",[
      choice("u1-flowers","On the way to school, a surprise for you: tiny flowers, …",["white and blue","red and yellow","green and brown"],"white and blue","🌼"),
      choice("u1-birds","“Birds we can hear, but cannot …”",["see","eat","sing"],"see","🐦"),
      choice("u1-leaves","“Look for some leaves that are NOT …”",["green","red","big"],"green","🍃"),
      choice("u1-lizard","What is up on the wall, looking back at the girl?",["a little lizard","a bird","a flower"],"a little lizard","🦎")
    ],"Tiny flowers, white and blue. Birds we can hear, but cannot see. Look for some leaves that are NOT green. A little lizard looking back at me!",{readingId:"u1-poem"}),
    la("Learner's Book 1.6 · Values: It's a wonderful world","Learner's Book page 31. How does the girl feel? Look at the face.",[
      pic(choice("u1-happy","Which word is it?",["happy","curious","surprised"],"happy"),IMG("u01-happy")),
      pic(choice("u1-curious","Which word is it?",["curious","happy","surprised"],"curious"),IMG("u01-curious")),
      pic(choice("u1-surprised","Which word is it?",["surprised","happy","curious"],"surprised"),IMG("u01-surprised"))
    ],"Feelings: happy (smile), curious (thinking), surprised (big eyes, open mouth)."),
    la("Workbook 1.6 · In the classroom or outside?","Workbook page 18. Would you see it in the classroom or outside?",[
      select("u1-clock","a clock",["in the classroom","outside"],"in the classroom","🕒"),
      select("u1-birdsout","birds",["in the classroom","outside"],"outside","🐦")
    ],"In the classroom: clock, whiteboard. Outside: car, flowers, birds."),
    la("New words · Unit 1 · Pictures","Learner's Book pages 19–31. Look at the picture. Write the word.",[
      pic(word("nw-u1-whiteboard","What is it? Write the word.",["whiteboard"]),IMG("u01-whiteboard")),
      pic(word("nw-u1-books","What are they? Write the word.",["books"]),IMG("u01-books")),
      pic(word("nw-u1-sing","What does she do at school? I ___ at school.",["sing"]),IMG("u01-sing")),
      pic(word("nw-u1-draw","What does he do at school? I ___ at school.",["draw"]),IMG("u01-draw")),
      pic(word("nw-u1-boat","How do they go to school? We go by …",["boat"]),IMG("u01-boat")),
      pic(word("nw-u1-happy","How does she feel? Write the word.",["happy"]),IMG("u01-happy")),
      pic(word("nw-u1-surprised","How does she feel? Write the word.",["surprised"]),IMG("u01-surprised"))
    ],"whiteboard · books · sing · draw · boat · happy · surprised."),
    la("New words · Unit 1 · Clues","Learner's Book pages 20–24. Write the missing word.",[
      word("nw-u1-different","Key words: blue and red are not the same. They are …",["different"],"🔵"),
      word("nw-u1-capital","Writing tip: A name begins with a ___ letter.",["capital"],"🔠"),
      word("nw-u1-favourite","Interview: “What's your ___ colour?”",["favourite","favorite"],"🎤")
    ],"different · capital · favourite (American English: favorite)."),
    la("New words · Unit 1 · Sentences","Learner's Book pages 22–25. Write the sentence.",[
      order("nw-u1-friend",["my","This","friend","is"],["This is my friend"],"👫"),
      order("nw-u1-anna",["name","Her","Anna","is"],["Her name is Anna"],"👧"),
      order("nw-u1-read",["at","I","school","read"],["I read at school"],"📖"),
      sentence("nw-u1-school","What do you do at school? Write a sentence: I … at school.","I read at school.",["school"],"🏫")
    ],"This is my friend. Her name is Anna. I read at school."),
    la("Use it · Unit 1 · Interview and introduce a friend","Learner's Book page 24 and Workbook pages 14–15.",[
      choice("d-u1-old","Your friend asks: “How old are you?” What can you say?",["I am 6.","My name is Zak.","I go by bus."],"I am 6.","🎂"),
      choice("d-u1-fav","“What's your favourite colour?”",["My favourite colour is red.","I am 7.","This is my friend."],"My favourite colour is red.","🔴"),
      choice("d-u1-marat","This is Marat. He's 8. ___ favourite colour is green.",["His","Her"],"His","👦"),
      choice("d-u1-lara","Her name is Lara. ___ is 7.",["She","He"],"She","👧")
    ],"How old are you? – I am 6. What's your favourite colour? – My favourite colour is red. A boy: he, his. A girl: she, her."),
    la("Think deeper · Unit 1 · What do you see?","Learner's Book pages 28–31.",[
      choice("d-u1-look","What does the girl do on her way to school?",["She looks left, right, up and down.","She reads a book.","She rides a bicycle."],"She looks left, right, up and down.","👀"),
      choice("d-u1-value","What is the value of the poem?",["It's a wonderful world.","Be a good sport!","Stay safe!"],"It's a wonderful world.","🌍")
    ],"Look left. Look right. Look up and down. She sees flowers, birds, leaves and a lizard. Values: It's a wonderful world.",{readingId:"u1-poem"}),
    la("Cambridge practice · Unit 1 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u1-whiteboard","whiteboard",IMG("u01-whiteboard")),
      ...copy2("cp-u1-books","books",IMG("u01-books")),
      ...copy2("cp-u1-bicycle","bicycle",IMG("u01-bicycle")),
      ...copy2("cp-u1-boat","boat",IMG("u01-boat"))
    ],"whiteboard · books · bicycle · boat."),
    la("Cambridge practice · Unit 1 · Listen and write","Learner's Book pages 19–22. Listen and write the word.",[
      listen("cp-u1-l1","crayons"),listen("cp-u1-l2","purple"),listen("cp-u1-l3","computer")
    ],"crayons · purple · computer."),
    la("Cambridge practice · Unit 1 · Listen and fill in the blanks","Learner's Book page 22. Children around the world. Listen. Choose a word from the box.",[
      fill("cp-u1-g1","My name is Amira. I am ___.","6"),
      fill("cp-u1-g2","I use ___ at school.","computers"),
      fill("cp-u1-g3","My name is Marat. I am 7. I ___ at school.","read"),
      {...fill("cp-u1-g4","My name is Zak. I am 6. I do ___ at school.","maths"),answer:["maths","math"]}
    ],"Amira is 6 and uses computers. Marat reads. Zak does maths.",{wordBank:["6","computers","read","maths","sing","bus"],say:"My name is Amira. I am 6. I use computers at school. My name is Marat. I am 7. I read at school. My name is Zak. I am 6. I do maths at school."}),
    la("Cambridge practice · Unit 1 · Look and match","Learner's Book pages 19–20.",[
      match("cp-u1-m","Look and match the picture to the words.",[{img:IMG("u01-whiteboard")},{img:IMG("u01-books")},{img:IMG("u01-red-ruler")},{img:IMG("u01-blue-book")}],["a blue book","a whiteboard","a red ruler","books"],["a whiteboard","books","a red ruler","a blue book"])
    ],"a whiteboard · books · a red ruler · a blue book."),
    la("Cambridge practice · Unit 1 · Write","Learner's Book pages 23–25.",[
      pic(sentence("cp-u1-go","How do you go to school? Look and answer with a full sentence.","I go by bicycle.",["go by"]),IMG("u01-bicycle")),
      letters("cp-u1-clock","k-c-o-l-c","clock"),
      fill("cp-u1-he","Grammar: This is my friend. ___ is a boy. His name is Tomas.","He")
    ],"I go by bicycle. · clock · He is a boy.")
  ];
  reg("cam-s1-en-u1","Unit 1 · Welcome to school","Global English 1 · Unit 1 · Learner's Book pp. 18–33 · Workbook pp. 8–21",
    [["What do we do at school?","1.1 · Learner's Book pp. 18–19 · Workbook p. 9",4],["In the classroom","1.2 · Learner's Book pp. 20–21",2],["Children around the world","1.3 · Learner's Book pp. 22–23 · Workbook pp. 12–13",5],
     ["This is my friend","1.4 · Learner's Book pp. 24–25",3],["The alphabet","1.5 · Learner's Book pp. 26–27 · Workbook pp. 16–17",4],["What do you see?","1.6 · Learner's Book pp. 28–31 · Workbook p. 18",3],["New words","Type the words · Unit 1",3],["Use it & think deeper","Use the words · understand the poem",2],["Cambridge practice","Starters-style practice · Unit 1",5]],
    U1_Q,[
      remember("notes-cam-s1-en-u1","Remember — Unit 1","Global English 1 · Unit 1",[
        ["Learner's Book · Unit 1 · Welcome to school",[
          "Classroom rules: Listen to your teacher. Raise your hand to ask a question. Be kind.",
          "Classroom: a table, chairs, a computer, crayons, a whiteboard, books, a clock, the teacher",
          "Colours: red, blue, green, yellow, brown, orange, black, purple, pink, white · a red ruler, a blue book",
          "Key words: same · different",
          "At school: read, use computers, write, do maths, sing, draw",
          "Writing tip: A name begins with a capital letter: Amira, Marat, Zak.",
          "Going to school: I go by bicycle / by car. We go by bus / by boat. We walk.",
          "Grammar: He is a boy. His name is … · She is a girl. Her name is …",
          "Key word: interview · How old are you? What's your favourite colour?",
          "Spelling song: B-I-N-G-O · R-E-A-D · S-I-N-G",
          "Poem: What do you see? · Look left. Look right. Look up and down.",
          "Feelings: happy, curious, surprised · Values: It's a wonderful world."
        ]],
        ["Workbook · Unit 1",[
          "More than one: add -s · 2 rulers, 2 boys, 4 girls",
          "Word wall: Bb – boy, bus, book · Cc – computer, clock, car",
          "Classroom or outside: clock, whiteboard (classroom) · car, flowers, birds (outside)"
        ]],
        ["New words · Unit 1",["New words: whiteboard, books, sing, draw, boat, happy, surprised, different, capital, favourite (favorite)"]]
      ]),
      ref("u1-world","Children around the world","Learner's Book page 22 · 1.3",["u01-children-world"],
        "My name is Amira. I am 6. I use computers at school. (Amira from Oman)\nMy name is Marat. I am 7. I read at school. (Marat from Kazakhstan)\nMy name is Zak. I am 6. I do maths at school. (Zak from New Zealand)"),
      ref("u1-poem","What do you see?","Learner's Book pages 28–30 · 1.6 · Poem",["u01-poem-1","u01-poem-2","u01-poem-3"])
    ]);

  // ═════════ UNIT 2 · Family time (LB pp. 34–49 · WB pp. 22–35) ═════════
  // Bỏ: bài nghe Sam and his family, WB 2.7 (nghe), WB 2.4 market maze (vẽ đường tự do).
  const U2_Q=[
    la("Learner's Book 2.1 · Listen, point and say","Learner's Book page 35. Family words: mother / mum, father / dad, brother, sister, grandpa, grandma, baby, family. Who is it?",[
      pic(choice("u2-grandpa","Who is it?",["grandpa","father","brother","baby"],"grandpa"),IMG("u02-grandpa")),
      pic(choice("u2-grandma","Who is it?",["grandma","mother","sister","baby"],"grandma"),IMG("u02-grandma")),
      pic(choice("u2-baby","Who is it?",["baby","grandpa","father","grandma"],"baby"),IMG("u02-baby"))
    ],"grandpa · grandma · baby."),
    la("Learner's Book 2.1 · The sound of th","Learner's Book page 35. Say the words mother, father and brother.",[
      choice("u2-th","What letters make the sound in the middle of mother, father and brother?",["th","sh","ch"],"th","👄"),
      multi("u2-rhyme","Which words in the family poem rhyme with mother? Choose 2.",["brother","other","father","baby"],["brother","other"],"🎵")
    ],"mo-th-er, fa-th-er, bro-th-er: the letters th. Rhyme with mother: brother, other."),
    la("Workbook 2.1 · Girls and boys","Workbook page 23. Who is a man or a boy? Who is a woman or a girl?",[
      select("u2-gp","grandpa",["man or boy","woman or girl"],"man or boy","👴"),
      select("u2-sis","sister",["man or boy","woman or girl"],"woman or girl","👧"),
      pic(fill("u2-sam","Look and count. How many people are in Sam's family? There are ___ people in Sam's family.","7"),IMG("u02-wb-sam-family"))
    ],"Man or boy: father, grandpa, brother. Woman or girl: mother, grandma, sister. There are 7 people in Sam's family."),
    la("Learner's Book 2.2 · At home or at school?","Learner's Book page 36. Where do you do it? At home or at school?",[
      select("u2-teacher","I talk with my teacher.",["at home","at school"],"at school","👩‍🏫"),
      select("u2-grandma-pc","I use a computer with my grandma.",["at home","at school"],"at home","💻"),
      select("u2-bed","I sleep in my bed.",["at home","at school"],"at home","🛏️")
    ],"At school: I talk with my teacher. I do maths with my class. At home: I use a computer with my grandma. I sleep in my bed."),
    la("Learner's Book 2.2 · What do families do together?","Learner's Book page 36. Look at the pictures: eat dinner, dance, read books, play games, watch TV.",[
      pic(choice("u2-dance","What is the family doing?",["dance","eat dinner","watch TV","play games"],"dance"),IMG("u02-dance")),
      pic(choice("u2-tv","What are they doing?",["watch TV","read books","dance","eat dinner"],"watch TV"),IMG("u02-watch-tv"))
    ],"The family dances. The children watch TV."),
    la("Learner's Book 2.2 · Gifts","Learner's Book page 37. “This is for you.” – “For me? Thank you!”",[
      choice("u2-welcome","Your friend says “Thank you!”. What do you say?",["You're welcome.","For me?","This is for you."],"You're welcome.","🎁"),
      choice("u2-ask","Do you read books with your family? (No)",["No, I don't.","No, I am.","No, it isn't."],"No, I don't.","📖")
    ],"This is for you. – For me? Thank you! – You're welcome. · Do you read books with your family? – Yes, I do. / No, I don't."),
    la("Learner's Book 2.3 · How many?","Learner's Book page 38. How many houses are there? How many windows are there?",[
      choice("u2-is","There ___ 1 house.",["is","are"],"is","🏠"),
      choice("u2-are","There ___ 4 windows.",["are","is"],"are","🪟")
    ],"One thing: There is 1 house. More than one: There are 4 windows."),
    la("Learner's Book 2.3 · Ten in the bed","Learner's Book page 39. Sing a counting song: “Roll over. Roll over.” So they all roll over and one falls out.",[
      choice("u2-ten","There are 10 in the bed. One falls out. How many are in the bed now?",["9","11","8"],"9","🛏️"),
      choice("u2-zero","Key word: zero = 0. So 0 birds = …",["no birds","one bird","ten birds"],"no birds","🐦")
    ],"10 – 1 = 9. Key word: zero = 0 · 0 birds = no birds."),
    la("Workbook 2.3 · Add and take away","Workbook pages 26–27. Write the missing numbers. Say the number sentences.",[
      pic(fill("u2-add1","3 + 1 = ___","4"),IMG("u02-wb-add-chairs")),
      pic(fill("u2-add2","6 + 3 = ___","9"),IMG("u02-wb-add-books")),
      fill("u2-take","Ten in the bed: There are 10 in the bed. 2 fall out. 10 – 2 = ___","8")
    ],"3 + 1 = 4 (one add one equals two!) · 6 + 3 = 9 · 10 – 2 = 8."),
    la("Learner's Book 2.4 · What do you eat for breakfast?","Learner's Book page 40. Food: rice, beans, eggs, bread, fruit, soup, noodles, yogurt.",[
      pic(choice("u2-beans","What is it?",["beans","rice","eggs","fruit"],"beans"),IMG("u02-beans")),
      pic(choice("u2-soup","What is it?",["soup","noodles","yogurt","bread"],"soup"),IMG("u02-soup"))
    ],"beans · soup."),
    la("Learner's Book 2.4 · Language detective","Learner's Book page 40. I eat bread. Sami eats fruit. Look at the two words in red. How are they different?",[
      choice("u2-eats","My brother ___ eggs.",["eats","eat"],"eats","🥚"),
      choice("u2-eat","I ___ noodles for breakfast.",["eat","eats"],"eat","🍜")
    ],"I eat … · My brother / Sami eats … (add -s for one other person)."),
    la("Learner's Book 2.4 · Do you like apples?","Learner's Book page 41. Fruit: apples, bananas, grapes, mangos, strawberries, pears.",[
      choice("u2-sara","“Sara likes apples and grapes. She doesn't like pears.” What does Sara NOT like?",["pears","apples","grapes"],"pears","🍐"),
      choice("u2-yes","Do you like apples? (Yes)",["Yes, I do.","Yes, I like.","Yes, it is."],"Yes, I do.","🍎")
    ],"Sara likes apples and grapes. She doesn't like pears. · Do you like …? – Yes, I do. / No, I don't."),
    la("Learner's Book 2.4 · Do you like eggs?","Learner's Book page 41. Look at the chart.",[
      pic(fill("u2-like","How many children like eggs?","7"),IMG("u02-eggs-chart")),
      pic(fill("u2-dont","How many children don't like eggs?","3"),IMG("u02-eggs-chart"))
    ],"Yes, I do: 7 children. No, I don't: 3 children."),
    la("Learner's Book 2.5 · Short a","Learner's Book page 42. Grandma's glasses: map, lap, nap.",[
      multi("u2-map","Which words rhyme with map? Choose 2.",["lap","nap","hat","cat"],["lap","nap"],"🗺️"),
      pic(fill("u2-cap","Two other words that rhyme with map. Spell the first word: c _ _","cap"),IMG("u02-cap-clap")),
      pic(fill("u2-clap","Spell the second word: c l _ _","clap"),IMG("u02-cap-clap"))
    ],"map, lap, nap, cap, clap all end with -ap and have the short a sound."),
    la("Learner's Book 2.5 · The cat","Learner's Book page 43. Read “The cat”.",[
      choice("u2-first","What happens FIRST?",["The cat has a hat.","The cat is back.","The cat claps."],"The cat has a hat.","1️⃣"),
      choice("u2-last","What happens LAST?",["The cat has a nap in Dad's lap.","The cat has a map.","The cat has a hat."],"The cat has a nap in Dad's lap.","🔚"),
      choice("u2-nap","Where does the cat have a nap?",["in Dad's lap","in a hat","on a map"],"in Dad's lap","😴")
    ],"The cat has a hat. The cat has a map. The cat claps. The cat is back. The cat has a nap in Dad's lap.",{readingId:"u2-cat"}),
    la("Workbook 2.5 · Short a sound","Workbook page 31. Circle the words that have the short a sound.",[
      multi("u2-short-a","Which words have the short a sound? Choose 3.",["hand","cat","clap","foot","dog","sit"],["hand","cat","clap"],"🅰️"),
      pic(fill("u2-hand","Write the word for this picture.","hand"),IMG("u02-wb-hand"))
    ],"Short a: hand, stand, cat, clap, dad, apple. Not short a: foot, sit, dog, write, mum, egg."),
    la("Learner's Book 2.6 · Three families","Learner's Book pages 44–46. Read “Three families”.",[
      choice("u2-ayesha","Ayesha and her brother go shopping with …",["Grandma","Dad","Kadar"],"Grandma","🛒"),
      multi("u2-list","What is on Ayesha's shopping list? Choose 3.",["rice","carrots","milk","bread","bananas"],["rice","carrots","milk"],"📝"),
      choice("u2-day","Kadar looks at his family's calendar. What day is it today?",["Saturday","Monday","Sunday"],"Saturday","📅"),
      choice("u2-music","What do Mum and Asha do?",["They play music together.","They play with their boat.","They make a cake."],"They play music together.","🎻"),
      choice("u2-party","The Martinez family plans a party. Who is the party for?",["Grandpa","Paco","Ana"],"Grandpa","🎂")
    ],"Ayesha goes shopping with Grandma (rice, chicken, carrots, oranges, milk). Today is Saturday: Dad and Amira play with their boat, Mum and Asha play music. The party is for Grandpa: HAPPY BIRTHDAY, GRANDPA!",{readingId:"u2-families"}),
    la("Learner's Book 2.6 · Writing tip","Learner's Book page 47. We like to sing.",[
      choice("u2-capital","A sentence begins with a …",["capital letter","full stop","number"],"capital letter","🔠"),
      choice("u2-stop","Most sentences end with a …",["full stop","capital letter","name"],"full stop","⏺️")
    ],"Writing tip: A sentence begins with a capital letter. Most sentences end with a full stop."),
    la("Workbook 2.6 · Whose shopping list?","Workbook page 32. Each family has a shopping list. Which shop?",[
      select("u2-toy","ball, car, kite",["Food Shop","Toy Shop","For The Home"],"Toy Shop","🪁"),
      select("u2-food","mangoes, bananas, eggs",["Food Shop","Toy Shop","For The Home"],"Food Shop","🍌"),
      select("u2-home","bed, chair, table",["Food Shop","Toy Shop","For The Home"],"For The Home","🛏️")
    ],"Toy Shop: ball, car, kite. Food Shop: mangoes, bananas, eggs. For The Home: bed, chair, table."),
    la("New words · Unit 2 · Pictures","Learner's Book pages 35–40. Look at the picture. Write the word.",[
      pic(word("nw-u2-grandpa","Who is it? Write the word.",["grandpa"]),IMG("u02-grandpa")),
      pic(word("nw-u2-grandma","Who is it? Write the word.",["grandma"]),IMG("u02-grandma")),
      pic(word("nw-u2-baby","Who is it? Write the word.",["baby"]),IMG("u02-baby")),
      pic(word("nw-u2-beans","What food is it? Write the word.",["beans"]),IMG("u02-beans")),
      pic(word("nw-u2-soup","What food is it? Write the word.",["soup"]),IMG("u02-soup")),
      pic(word("nw-u2-dance","What is the family doing? Write the word.",["dance","dancing"]),IMG("u02-dance")),
      pic(word("nw-u2-hand","Short a: write the word for this picture.",["hand"]),IMG("u02-wb-hand"))
    ],"grandpa · grandma · baby · beans · soup · dance · hand."),
    la("New words · Unit 2 · Clues","Learner's Book pages 39–45. Write the word.",[
      word("nw-u2-zero","Key word: 0 = …",["zero"],"0️⃣"),
      word("nw-u2-calendar","Kadar looks at his family's ___ (Monday, Tuesday … Sunday).",["calendar"],"📅"),
      word("nw-u2-shopping","Ayesha reads the ___ list.",["shopping"],"🛒")
    ],"zero · calendar · shopping list."),
    la("New words · Unit 2 · Sentences","Learner's Book pages 37–41. Write the sentence.",[
      order("nw-u2-bread",["bread","I","eat"],["I eat bread"],"🍞"),
      order("nw-u2-sara",["apples","Sara","likes"],["Sara likes apples"],"🍎"),
      order("nw-u2-foryou",["for","This","you","is"],["This is for you"],"🎁"),
      sentence("nw-u2-breakfast","What do you eat for breakfast? Write a sentence: I eat …","I eat bread.",["eat"],"🥣")
    ],"I eat bread. Sara likes apples. This is for you. I eat … for breakfast."),
    la("Use it · Unit 2 · Grammar in new sentences","Learner's Book pages 38–41.",[
      choice("d-u2-sami","Sami ___ fruit.",["eats","eat"],"eats","🍌"),
      choice("d-u2-doesnt","Sara likes apples. She ___ like pears.",["doesn't","don't"],"doesn't","🍐"),
      choice("d-u2-beds","There ___ 2 beds.",["are","is"],"are","🛏️"),
      choice("d-u2-rhyme","Which word rhymes with hat?",["cat","cap","hand"],"cat","🐱")
    ],"Sami eats fruit (one person: add -s). She doesn't like pears. There are 2 beds. hat – cat rhyme (-at)."),
    la("Think deeper · Unit 2 · Three families","Learner's Book pages 44–47.",[
      choice("d-u2-why","Why does the Martinez family make a cake, hats and a poster?",["It is Grandpa's birthday.","It is Saturday.","They go shopping."],"It is Grandpa's birthday.","🎂"),
      choice("d-u2-value","What is the value of “Three families”?",["We love our families.","Be a good sport!","Stay safe!"],"We love our families.","❤️")
    ],"Everyone helps to plan a party for Grandpa: HAPPY BIRTHDAY, GRANDPA! Values: We love our families. Family time is fun!",{readingId:"u2-families"}),
    la("Cambridge practice · Unit 2 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u2-grandma","grandma",IMG("u02-grandma")),
      ...copy2("cp-u2-grandpa","grandpa",IMG("u02-grandpa")),
      ...copy2("cp-u2-beans","beans",IMG("u02-beans")),
      ...copy2("cp-u2-soup","soup",IMG("u02-soup"))
    ],"grandma · grandpa · beans · soup."),
    la("Cambridge practice · Unit 2 · Listen and write","Learner's Book page 35. The sound of th. Listen and write the word.",[
      listen("cp-u2-l1","mother"),listen("cp-u2-l2","father"),listen("cp-u2-l3","brother")
    ],"mother · father · brother: all have th in the middle."),
    la("Cambridge practice · Unit 2 · Listen and fill in the blanks","Learner's Book page 43. The cat. Listen. Choose a word from the box.",[
      fill("cp-u2-g1","The cat has a ___.","hat"),
      fill("cp-u2-g2","The cat has a ___.","map"),
      fill("cp-u2-g3","The cat ___.","claps"),
      fill("cp-u2-g4","The cat has a nap in Dad's ___.","lap")
    ],"The cat has a hat. The cat has a map. The cat claps. The cat is back. The cat has a nap in Dad's lap.",{wordBank:["hat","map","claps","lap","cap","bed"],say:"The cat has a hat. The cat has a map. The cat claps. The cat is back. The cat has a nap in Dad's lap."}),
    la("Cambridge practice · Unit 2 · Look and match","Learner's Book pages 35 and 40.",[
      match("cp-u2-m","Look and match the picture to the word.",[{img:IMG("u02-grandpa")},{img:IMG("u02-grandma")},{img:IMG("u02-baby")},{img:IMG("u02-soup")},{img:IMG("u02-beans")}],["soup","baby","grandpa","beans","grandma"],["grandpa","grandma","baby","soup","beans"])
    ],"grandpa · grandma · baby · soup · beans."),
    la("Cambridge practice · Unit 2 · Write","Learner's Book pages 35–40.",[
      pic(sentence("cp-u2-win","How many windows are there? Answer with a full sentence.","There are 4 windows.",["4 windows","four windows"]),IMG("u02-house")),
      letters("cp-u2-baby","y-a-b-b","baby"),
      fill("cp-u2-do","Grammar: What ___ you eat for breakfast? – I eat bread.","do")
    ],"There are 4 windows. · baby · What do you eat for breakfast?")
  ];
  reg("cam-s1-en-u2","Unit 2 · Family time","Global English 1 · Unit 2 · Learner's Book pp. 34–49 · Workbook pp. 22–35",
    [["What do families do together?","2.1 · Learner's Book pp. 34–35 · Workbook p. 23",3],["At home","2.2 · Learner's Book pp. 36–37",3],["Let's count!","2.3 · Learner's Book pp. 38–39 · Workbook pp. 26–27",3],
     ["What do you eat for breakfast?","2.4 · Learner's Book pp. 40–41",4],["Short a","2.5 · Learner's Book pp. 42–43 · Workbook p. 31",3],["Three families","2.6 · Learner's Book pp. 44–47 · Workbook p. 32",3],["New words","Type the words · Unit 2",3],["Use it & think deeper","Grammar · Three families",2],["Cambridge practice","Starters-style practice · Unit 2",5]],
    U2_Q,[
      remember("notes-cam-s1-en-u2","Remember — Unit 2","Global English 1 · Unit 2",[
        ["Learner's Book · Unit 2 · Family time",[
          "Family: mother / mum, father / dad, sister, brother, grandma, grandpa, baby, family",
          "The sound of th: mother, father, brother",
          "Family activities: eat dinner, dance, read books, play games, watch TV",
          "Questions: Do you read books with your family? – Yes, I do. / No, I don't.",
          "Gifts: This is for you. – For me? Thank you! – You're welcome.",
          "Counting: There is 1 house. There are 4 windows. · Key word: zero = 0 (0 birds = no birds)",
          "Breakfast: rice, beans, eggs, bread, fruit, soup, noodles, yogurt",
          "Grammar: I eat bread. Sami eats fruit. · Sara likes apples. She doesn't like pears.",
          "Fruit: apples, bananas, grapes, mangos, strawberries, pears",
          "Short a: apple, cat, hat, map, lap, nap, cap, clap, back",
          "Three families: shopping list, calendar, birthday party · Values: We love our families",
          "Writing tip: A sentence begins with a capital letter. Most sentences end with a full stop."
        ]],
        ["Workbook · Unit 2",[
          "Man or boy: father, grandpa, brother · Woman or girl: mother, grandma, sister",
          "Add and take away: 3 + 1 = 4 · 6 + 3 = 9 · 10 – 2 = 8",
          "Short a: hand, stand, cat, clap, dad, apple",
          "Shops: Food Shop, Toy Shop, For The Home"
        ]],
        ["New words · Unit 2",["New words: grandpa, grandma, baby, beans, soup, dance, hand, zero, calendar, shopping list"]]
      ]),
      ref("u2-cat","The cat","Learner's Book page 43 · 2.5 · Phonics story",["u02-the-cat"],
        "1 The cat has a hat.\n2 The cat has a map.\n3 The cat claps.\n4 The cat is back.\n5 The cat has a nap in Dad's lap."),
      ref("u2-families","Three families","Learner's Book pages 44–46 · 2.6",["u02-families-1","u02-families-2","u02-families-3"],
        "All over the world, families work and have fun together.\nAyesha and her brother go shopping with Grandma. Ayesha reads the shopping list. What is in the shopping cart? What's next on the list?\nKadar looks at his family's calendar. Today is Saturday. Dad and Amira play with their boat. Mum and Asha play music together. Kadar goes out to meet his friends. What do Kadar and his friends do?\nThe Martinez family plans a party. Everyone helps. Dad helps Paco make a birthday poster. What does Mum do? What does Ana do? Here's Grandpa! Everybody sings 'Happy birthday'.")
    ]);

  // ═════════ UNIT 3 · Fun and games (LB pp. 50–65 · WB pp. 36–49) ═════════
  // Bỏ: bài nghe 3.1, Spelling (nghe), WB 3.7 (nghe), board game Check your progress (tr.66–67).
  // Language detective 3.4 (vị trí bút chì của bạn gái/bạn trai) không chắc đáp án theo tranh → không hỏi.
  const U3_Q=[
    la("Learner's Book 3.1 · Let's have fun!","Learner's Book page 51. Actions with a ball: throw, catch, roll, hit, kick, bounce. What is it?",[
      pic(choice("u3-catch","Which action is it?",["catch","throw","kick","hit"],"catch"),IMG("u03-catch")),
      pic(choice("u3-roll","Which action is it?",["roll","bounce","catch","kick"],"roll"),IMG("u03-roll")),
      pic(choice("u3-kick","Which action is it?",["kick","hit","roll","throw"],"kick"),IMG("u03-kick")),
      pic(choice("u3-bounce","Which action is it?",["bounce","catch","throw","roll"],"bounce"),IMG("u03-bounce"))
    ],"catch · roll · kick · bounce (also throw and hit). Poem: Ball, ball, bounce the ball! Roll it, throw it, catch the ball!"),
    la("Learner's Book 3.2 · Can you do it?","Learner's Book page 52. Try these things: Bounce a ball 4 times. Throw a ball into a box. Catch a ball with a box. Roll a ball and hit a box.",[
      choice("u3-cant","“Can you bounce a ball 4 times?” (No)",["No, I can't.","No, I don't.","No, it isn't."],"No, I can't.","🏀"),
      choice("u3-can","“Can you throw a ball into a box?” (Yes)",["Yes, I can.","Yes, I do.","Yes, it is."],"Yes, I can.","📦")
    ],"Can you …? – Yes, I can. / No, I can't."),
    la("Learner's Book 3.2 · Share the biscuits!","Learner's Book page 53. Use 12 pieces of paper to solve the problems.",[
      fill("u3-biscuits","There are 12 biscuits and 2 children. How many biscuits can each child have?","6","🍪"),
      fill("u3-straw","There are 12 strawberries and 3 children. How many strawberries can each child have?","4","🍓"),
      fill("u3-grapes","There are 12 grapes and 4 children. How many grapes can each child have?","3","🍇")
    ],"12 shared by 2 = 6 each · 12 shared by 3 = 4 each · 12 shared by 4 = 3 each."),
    la("Workbook 3.2 · Count to 12","Workbook page 39. Write the missing numbers. Count and write.",[
      fill("u3-miss1","1  2  ___  4  5  6","3","🔢"),
      fill("u3-miss2","7  8  9  10  ___  12","11","🔢"),
      pic(fill("u3-kids","How many children?","12"),IMG("u03-wb-children-books")),
      pic(fill("u3-books","How many books?","10"),IMG("u03-wb-children-books")),
      pic(choice("u3-more","Draw a line from each child to a book. Are there more children or more books?",["more children","more books"],"more children"),IMG("u03-wb-children-books"))
    ],"1 2 3 4 5 6 7 8 9 10 11 12. There are 12 children and 10 books, so there are more children."),
    la("Learner's Book 3.3 · Rock, paper, scissors","Learner's Book page 54. Look at your partner's hand and your hand. Who wins the game?",[
      choice("u3-paper","Paper can cover a rock, so ___ wins.",["paper","rock","scissors"],"paper","✋"),
      choice("u3-rock","A rock can break scissors, so ___ wins.",["rock","scissors","paper"],"rock","✊"),
      choice("u3-scissors","Scissors can cut paper, so ___ win.",["scissors","paper","rock"],"scissors","✌️")
    ],"Paper covers rock: paper wins. Rock breaks scissors: rock wins. Scissors cut paper: scissors win."),
    la("Learner's Book 3.3 · Bird, water, rock","Learner's Book page 55. Read and play 'Bird, water, rock'.",[
      choice("u3-from","Where is the game 'Bird, water, rock' from?",["Malaysia","China","Oman"],"Malaysia","🌏"),
      choice("u3-water","Water can cover a rock, so ___ wins.",["water","rock","bird"],"water","💧"),
      choice("u3-hit","A rock can hit a bird, so ___ wins.",["rock","bird","water"],"rock","🪨")
    ],"'Bird, water, rock' is from Malaysia. A bird can drink water: bird wins. Water can cover a rock: water wins. A rock can hit a bird: rock wins."),
    la("Learner's Book 3.3 · Values: Be a good sport!","Learner's Book page 54 and Workbook page 40.",[
      choice("u3-sport","Your partner wins the game. What can you say?",["You win. Well played!","Silly rabbit!","Run, run, run!"],"You win. Well played!","🤝"),
      select("u3-both","rock: in which game is it?",["Only in Rock, paper, scissors","Only in Bird, water, rock","In both games"],"In both games"),
      select("u3-onlyb","bird: in which game is it?",["Only in Rock, paper, scissors","Only in Bird, water, rock","In both games"],"Only in Bird, water, rock")
    ],"Be a good sport: You win. Well played! Let's play again. Compare: rock is in both games; paper and scissors only in Rock, paper, scissors; bird and water only in Bird, water, rock."),
    la("Learner's Book 3.4 · Where is the duck?","Learner's Book page 56. Where is the duck?",[
      pic(choice("u3-on","The duck is ___ the table.",["on","under","next to"],"on"),IMG("u03-duck-on")),
      pic(choice("u3-under","The duck is ___ the table.",["under","on","next to"],"under"),IMG("u03-duck-under")),
      pic(choice("u3-next","The duck is ___ the table.",["next to","on","under"],"next to"),IMG("u03-duck-next-to"))
    ],"on · under · next to the table."),
    la("Learner's Book 3.4 · Play an instructions game","Learner's Book page 57. Put your pencil / finger / hand on / next to / under your …",[
      pic(choice("u3-ear","Put your finger on your …",["ear","nose","knee","foot"],"ear"),IMG("u03-ear")),
      pic(choice("u3-knee","Put your hand on your …",["knee","toes","arm","ear"],"knee"),IMG("u03-knee"))
    ],"Body words: foot, toes, knee, ear, nose, arm."),
    la("Workbook 3.4 · Complete the sentences","Workbook page 42. Look at the picture. Words: on · next to · under · above.",[
      pic(choice("u3-ball","The green ball (the big ball) is ___ the duck.",["next to","under","on"],"next to"),IMG("u03-wb-duck-scene")),
      pic(choice("u3-cat","The cat is ___ the table.",["under","on","above"],"under"),IMG("u03-wb-duck-scene"))
    ],"The black hat is on the duck. The green ball is next to the duck. The cat is under the table."),
    la("Learner's Book 3.5 · Short u","Learner's Book page 58. Listen to the poem. Act it out! Tic-tac-toe: a or u?",[
      choice("u3-bee","“I can buzz like a …!”",["bee","bug","puppy"],"bee","🐝"),
      multi("u3-u","Which words have the short u sound? Choose 3.",["run","nut","cup","clap","dad","cap"],["run","nut","cup"],"🅤")
    ],"I can run like a puppy! I can jump like a bug! I can buzz like a bee! I can sit on the rug. Short u: run, nut, cup, fun, cut, bug, mud. Short a: clap, dad, cap, bag, fan, mad."),
    la("Learner's Book 3.5 · Run, duck, run!","Learner's Book page 59. Read the phonics story.",[
      choice("u3-stuck","Where is the duck stuck?",["in the mud","in the sun","in the truck"],"in the mud","🦆"),
      choice("u3-help","“I can help. I have a …”",["truck","rug","cup"],"truck","🚚"),
      choice("u3-last","What happens at the END?",["The muddy duck runs again.","The duck is in the mud.","This duck runs."],"The muddy duck runs again.","🔚")
    ],"This duck runs. The duck is in the mud. She's stuck! A man with a truck helps: Up, up, up! Thank you very much! Good luck! The muddy duck runs again.",{readingId:"u3-duck"}),
    la("Workbook 3.5 · Short u and short a","Workbook page 44. Sort the words. Write the words.",[
      select("u3-bug","bug",["short u sound","short a sound"],"short u sound","🐛"),
      select("u3-hand","hand",["short u sound","short a sound"],"short a sound","✋"),
      pic(fill("u3-cut","The scissors ___ the paper.","cut"),IMG("u03-wb-cut")),
      pic(fill("u3-run","I ___ in the park.","run"),IMG("u03-wb-run"))
    ],"Short u: duck, bug, rug, cup, cut, run. Short a: hat, man, bag, hand."),
    la("Learner's Book 3.6 · The Ker-PLUNK","Learner's Book pages 60–62. Read the play “The Ker-PLUNK”, a story from China.",[
      choice("u3-nap","Where is the rabbit having a nap?",["next to a pond","under a table","in a bed"],"next to a pond","🐰"),
      choice("u3-ducks","What do the ducks say when they run?",["Flap, flap, flap!","Jump, jump, jump!","Up, up, up!"],"Flap, flap, flap!","🦆"),
      choice("u3-stop","Who says “STOP! What's wrong?”",["the lion","the rabbit","the frogs"],"the lion","🦁"),
      choice("u3-what","What makes the sound Ker-PLUNK?",["A big nut falls from a tree into the pond.","A big scary animal.","A frog jumps."],"A big nut falls from a tree into the pond.","🌰"),
      choice("u3-wise","Who is wise?",["the lion","the rabbit","the ducks"],"the lion","🦉")
    ],"The rabbit naps next to a pond and hears Ker-PLUNK. The ducks (Flap, flap, flap!) and frogs (Jump, jump, jump!) run too. The lion says STOP! A big nut fell in the pond. Goodbye, wise lion! The rabbit, ducks and frogs are silly.",{readingId:"u3-kerplunk"}),
    la("Learner's Book 3.6 · Values: Feelings","Learner's Book page 63. Oh, no! Rabbit is scared! What can you say to Rabbit so he feels better?",[
      choice("u3-feel","What can you say to Rabbit?",["Don't be scared, Rabbit. I'm here with you.","Silly rabbit! Run, run, run!","It's the scary Ker-PLUNK! Hurry!"],"Don't be scared, Rabbit. I'm here with you.","💛")
    ],"Don't be scared, Rabbit. A … is not scary. I'm here with you. Let's go look at it."),
    la("New words · Unit 3 · Pictures","Learner's Book pages 51–57 and Workbook page 44. Look at the picture. Write the word.",[
      pic(word("nw-u3-catch","What action is it? Write the word.",["catch"]),IMG("u03-catch")),
      pic(word("nw-u3-kick","What action is it? Write the word.",["kick"]),IMG("u03-kick")),
      pic(word("nw-u3-bounce","What action is it? Write the word.",["bounce"]),IMG("u03-bounce")),
      pic(word("nw-u3-ear","Which part of the body? Write the word.",["ear"]),IMG("u03-ear")),
      pic(word("nw-u3-knee","Which part of the body? Write the word.",["knee"]),IMG("u03-knee")),
      pic(word("nw-u3-cut","The scissors ___ the paper.",["cut"]),IMG("u03-wb-cut")),
      pic(word("nw-u3-run","I ___ in the park.",["run"]),IMG("u03-wb-run"))
    ],"catch · kick · bounce · ear · knee · cut · run."),
    la("New words · Unit 3 · Clues","Learner's Book pages 54–62. Write the missing word.",[
      word("nw-u3-cover","Paper can ___ a rock, so paper wins.",["cover"],"✋"),
      word("nw-u3-break","A rock can ___ scissors, so rock wins.",["break"],"✊"),
      word("nw-u3-silly","The lion says: “___ rabbit! A big nut fell in the pond.”",["silly"],"🐰")
    ],"Paper can cover a rock. A rock can break scissors. Silly rabbit!"),
    la("New words · Unit 3 · Sentences","Learner's Book pages 52–63. Write the sentence.",[
      order("nw-u3-kickball",["kick","I","ball","can","a"],["I can kick a ball"],"⚽"),
      order("nw-u3-duck",["on","The","table","duck","is","the"],["The duck is on the table"],"🦆"),
      order("nw-u3-scared",["scared","be","Rabbit","Don't"],["Don't be scared Rabbit","Dont be scared Rabbit"],"💛"),
      sentence("nw-u3-can","What can you do with a ball? Write a sentence: I can …","I can kick a ball.",["can ball"],"🏀")
    ],"I can kick a ball. The duck is on the table. Don't be scared, Rabbit."),
    la("Use it · Unit 3 · can and where","Workbook pages 38 and 43.",[
      choice("d-u3-roll","Can you roll a ball and hit a box? (No)",["No, I can't.","No, I don't.","No, it isn't."],"No, I can't.","📦"),
      choice("d-u3-robot","The robot is ___ an umbrella. (The umbrella is over the robot.)",["under","on","next to"],"under","☂️"),
      choice("d-u3-truck","Short u: which word rhymes with duck?",["truck","cup","mud"],"truck","🚚")
    ],"Can you …? – No, I can't. The robot is under an umbrella. duck – truck – stuck – luck rhyme."),
    la("Think deeper · Unit 3 · The Ker-PLUNK","Learner's Book pages 60–63.",[
      choice("d-u3-why","Why does Rabbit run?",["He hears a strange and scary sound.","He wants to play.","The lion is hungry."],"He hears a strange and scary sound.","🏃"),
      choice("d-u3-feel","How does Rabbit feel when he hears Ker-PLUNK?",["scared","happy","sleepy"],"scared","😨"),
      choice("d-u3-next","Rabbit thinks something is scary. What can he say next time?",["Let's go look at it.","Run, run, run!","Hurry!"],"Let's go look at it.","🔍")
    ],"Rabbit hears a strange and scary sound and runs. He is scared. But the Ker-PLUNK is only a nut in the pond. Don't be scared. Let's go look at it.",{readingId:"u3-kerplunk"}),
    la("Cambridge practice · Unit 3 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u3-catch","catch",IMG("u03-catch")),
      ...copy2("cp-u3-kick","kick",IMG("u03-kick")),
      ...copy2("cp-u3-bounce","bounce",IMG("u03-bounce")),
      ...copy2("cp-u3-knee","knee",IMG("u03-knee"))
    ],"catch · kick · bounce · knee."),
    la("Cambridge practice · Unit 3 · Listen and write","Learner's Book pages 51–60. Listen and write the word.",[
      listen("cp-u3-l1","throw"),listen("cp-u3-l2","rabbit"),listen("cp-u3-l3","truck")
    ],"throw · rabbit · truck."),
    la("Cambridge practice · Unit 3 · Listen and fill in the blanks","Learner's Book page 59. Run, duck, run! Listen. Choose a word from the box.",[
      fill("cp-u3-g1","I run in the ___. It's lots of fun!","sun"),
      fill("cp-u3-g2","Help! I'm stuck in the ___!","mud"),
      fill("cp-u3-g3","I can help. I have a ___.","truck"),
      fill("cp-u3-g4","Thank you very ___!","much"),
      fill("cp-u3-g5","Good ___!","luck")
    ],"I run in the sun. Help! I'm stuck in the mud! I can help. I have a truck. Thank you very much! Good luck!",{wordBank:["sun","mud","truck","much","luck","bug","cup"],say:"I run in the sun. It's lots of fun! This duck runs. Run, duck, run! Help! I'm stuck in the mud! I can help. I have a truck. The duck is in the mud. She's stuck! Up, up, up! Thank you very much! The duck goes up. Good luck! Goodbye. The muddy duck runs again."}),
    la("Cambridge practice · Unit 3 · Look and match","Learner's Book page 51.",[
      match("cp-u3-m","Look and match the picture to the action.",[{img:IMG("u03-catch")},{img:IMG("u03-roll")},{img:IMG("u03-kick")},{img:IMG("u03-bounce")}],["bounce","catch","roll","kick"],["catch","roll","kick","bounce"])
    ],"catch · roll · kick · bounce."),
    la("Cambridge practice · Unit 3 · Write","Learner's Book pages 52–62.",[
      pic(sentence("cp-u3-where","Where is the duck? Answer with a full sentence.","The duck is under the table.",["under table"]),IMG("u03-duck-under")),
      letters("cp-u3-lion","n-o-i-l","lion"),
      fill("cp-u3-can","Grammar: ___ you bounce a ball 4 times? – Yes, I can.","Can")
    ],"The duck is under the table. · lion · Can you bounce a ball 4 times?")
  ];
  reg("cam-s1-en-u3","Unit 3 · Fun and games","Global English 1 · Unit 3 · Learner's Book pp. 50–65 · Workbook pp. 36–49",
    [["Let's have fun!","3.1 · Learner's Book p. 51",1],["Can you do it?","3.2 · Learner's Book pp. 52–53 · Workbook p. 39",3],["Games from around the world","3.3 · Learner's Book pp. 54–55 · Workbook p. 40",3],
     ["Where is the duck?","3.4 · Learner's Book pp. 56–57 · Workbook p. 42",3],["Short u","3.5 · Learner's Book pp. 58–59 · Workbook p. 44",3],["The Ker-PLUNK","3.6 · Learner's Book pp. 60–63",2],["New words","Type the words · Unit 3",3],["Use it & think deeper","can · where · The Ker-PLUNK",2],["Cambridge practice","Starters-style practice · Unit 3",5]],
    U3_Q,[
      remember("notes-cam-s1-en-u3","Remember — Unit 3","Global English 1 · Unit 3",[
        ["Learner's Book · Unit 3 · Fun and games",[
          "Actions: throw, catch, roll, hit, kick, bounce",
          "Grammar: Can you bounce a ball 4 times? – Yes, I can. / No, I can't. · I can kick a ball.",
          "Sharing 12: 12 biscuits, 2 children → 6 each · 3 children → 4 each · 4 children → 3 each",
          "Rock, paper, scissors: Paper can cover a rock. A rock can break scissors. Scissors can cut paper.",
          "Bird, water, rock (Malaysia): A bird can drink water. Water can cover a rock. A rock can hit a bird.",
          "Key word: compare · Values: Be a good sport! – You win. Well played! Let's play again.",
          "Where?: on, under, next to · Where is the duck? – The duck is on the table.",
          "Body: foot, toes, knee, ear, nose, arm · Song: Wind the bobbin up",
          "Short u: run, jump, bug, buzz, rug, cup, cut, nut, mud, fun, sun, duck, truck, stuck, luck",
          "Play: The Ker-PLUNK (a story from China) · rabbit, ducks, frogs, lion",
          "Values: Feelings · Don't be scared, Rabbit. I'm here with you."
        ]],
        ["Workbook · Unit 3",[
          "Numbers 1 to 12 · 12 children and 10 books → more children",
          "Words: on, next to, under, above · The cat is under the table.",
          "Short u: duck, bug, rug, cup · Short a: hat, man, bag, hand"
        ]],
        ["New words · Unit 3",["New words: catch, kick, bounce, ear, knee, cut, run, cover, break, silly"]]
      ]),
      ref("u3-duck","Run, duck, run!","Learner's Book page 59 · 3.5 · Phonics story",["u03-run-duck-run"],
        "1 I run in the sun. It's lots of fun! – This duck runs. Run, duck, run!\n2 Help! I'm stuck in the mud! – I can help. I have a truck. – The duck is in the mud. She's stuck!\n3 Up, up, up! – Thank you very much! – The duck goes up.\n4 Good luck! – Goodbye. – The muddy duck runs again."),
      ref("u3-kerplunk","The Ker-PLUNK","Learner's Book pages 60–62 · 3.6 · A story from China",["u03-kerplunk-1","u03-kerplunk-2","u03-kerplunk-3"],
        "A rabbit is having a nap next to a pond. The rabbit hears a strange and scary sound. Ker-PLUNK!\nRabbit: Help! A scary Ker-PLUNK! Run, run, run!\nDucks: What's wrong, Rabbit?\nRabbit: It's the scary Ker-PLUNK! Hurry!\nDucks: Oh, no! A scary Ker-PLUNK! Flap, flap, flap!\nRabbit: Run, run, run!\nFrogs: What's wrong? What's wrong?\nRabbit and Ducks: It's the scary Ker-PLUNK! Hurry!\nFrogs: Oh, no! A scary Ker-PLUNK! Jump, jump, jump!\nDucks: Flap, flap, flap!\nRabbit: Run, run, run!\nLion: STOP! What's wrong?\nRabbit: It's the scary Ker-PLUNK!\nDucks: It's very scary!\nFrogs: Very scary!\nLion: What's a Ker-PLUNK?\nRabbit: I don't know.\nJust then, a big nut falls from a tree into the pond. Ker-PLUNK!\nRabbit: Help! A scary Ker-PLUNK! Run, run, run!\nLion: Silly rabbit! A big nut fell in the pond. It made the sound Ker-PLUNK.\nDucks: What? Is the Ker-PLUNK a nut?\nLion: Yes.\nFrogs: That's not scary.\nLion: No.\nRabbit: Oh, well. Let's go home.\nDucks and Frogs: Goodbye, wise lion!\nLion: Goodbye, silly animals. Good luck!")
    ]);

  // ═════════ UNIT 4 · Making things (LB pp. 68–83 · WB pp. 50–63) ═════════
  // LB tr.72–73 (4.3 Colourful quilts with shapes) THIẾU trong bản scan → câu 4.3 lấy từ Workbook 4.3 (tr.54–55).
  // Bỏ: bài nghe 4.1/4.2 (Lucy, đếm thìa), câu f 4.4 (cần audio), WB 4.7 (nghe).
  const U4_Q=[
    la("Learner's Book 4.1 · What are they wearing?","Learner's Book page 69. Clothes: a dress, a shirt, trousers, a jacket, a skirt, shoes, glasses, a hat.",[
      pic(choice("u4-shirt","What is it?",["a shirt","a jacket","a dress","a skirt"],"a shirt"),IMG("u04-shirt")),
      pic(choice("u4-trousers","What are they?",["trousers","shoes","glasses","a skirt"],"trousers"),IMG("u04-trousers")),
      pic(choice("u4-jacket","What is it?",["a jacket","a shirt","a hat","a dress"],"a jacket"),IMG("u04-jacket"))
    ],"a shirt · trousers · a jacket."),
    la("Learner's Book 4.1 · Who are you?","Learner's Book page 69. Fun day: clown, princess, king, superhero, pilot, cook. Who am I?",[
      pic(choice("u4-king","Who is it?",["king","clown","cook","pilot"],"king"),IMG("u04-king")),
      pic(choice("u4-cook","Who is it?",["cook","king","superhero","princess"],"cook"),IMG("u04-cook"))
    ],"The king has a crown. The cook has a big white hat."),
    la("Learner's Book 4.1 · Poem","Learner's Book page 69. Read and say the poem. Put the stickers on: glasses, skirt, shirt.",[
      choice("u4-poem","“I'm wearing yellow …”",["glasses","shoes","trousers"],"glasses","👓"),
      pic(choice("u4-glasses","What are they?",["glasses","shoes","a hat"],"glasses"),IMG("u04-glasses"))
    ],"I'm wearing yellow glasses and a bright blue skirt. There's a diamond on my shirt."),
    la("Workbook 4.1 · Unscramble the words","Workbook page 51. The words in the box will help you: dress, shirt, trousers, jacket, skirt, shoes, glasses, hat.",[
      fill("u4-ressd","ressd","dress","👗"),
      fill("u4-kcajet","kcajet","jacket","🧥")
    ],"ressd → dress · kcajet → jacket (also trish → shirt, sesho → shoes, tha → hat)."),
    la("Learner's Book 4.2 · Making puppets","Learner's Book page 71. Find the 2 pictures that go with each sentence.",[
      pic(multi("u4-crown","“I'm making a crown for my puppet.” Choose 2.",["a","b","c","d","e","f"],["d","e"]),IMG("u04-puppet-pictures")),
      pic(multi("u4-skirtp","“I'm making a skirt for my puppet.” Choose 2.",["a","b","c","d","e","f"],["b","c"]),IMG("u04-puppet-pictures"))
    ],"Crown: e (the crown) and d (the puppet with a crown). Skirt: c (the skirt) and b (the spoon puppet in a skirt). Glasses: a and f."),
    la("Learner's Book 4.2 · Writing tip","Learner's Book page 71. When we say two words, the words can join together.",[
      choice("u4-im","I am making a crown. → ___ making a crown.",["I'm","He's","She's"],"I'm","✍️"),
      choice("u4-hes","He is making glasses. → ___ making glasses.",["He's","I'm","They're"],"He's","✍️"),
      choice("u4-theyre","Workbook page 53: The puppets (more than one) → ___ wearing shirts.",["They're","She's","He's"],"They're","🧦")
    ],"I am → I'm · He is → He's · She is → She's · They are → They're."),
    la("Workbook 4.3 · Colourful quilts with shapes","Workbook pages 54–55 (Maths). Shapes: a triangle, a diamond, a rectangle, a square, a circle.",[
      pic(choice("u4-hat","What shape is the clown's hat?",["a triangle","a square","a circle"],"a triangle"),IMG("u04-wb-clown")),
      pic(fill("u4-squares","How many squares are there on the clown's body?","2"),IMG("u04-wb-clown"))
    ],"The clown's hat is a triangle. The body is 2 squares. The arms and legs are rectangles."),
    la("Workbook 4.3 · What are they wearing?","Workbook page 55. What should these people be wearing? Words: warm coat, shorts, T-shirt, raincoat.",[
      pic(choice("u4-seaside","He's at the seaside. He's wearing …",["shorts and a T-shirt","a raincoat","a warm coat"],"shorts and a T-shirt"),IMG("u04-wb-seaside")),
      pic(choice("u4-rain","She's in the rain. She's wearing …",["a raincoat","shorts","a T-shirt"],"a raincoat"),IMG("u04-wb-rain")),
      pic(choice("u4-cold","She's in the snow. She's wearing …",["a warm coat","shorts","a T-shirt"],"a warm coat"),IMG("u04-wb-cold"))
    ],"Seaside: shorts and a T-shirt. Rain: a raincoat. Cold snow: a warm coat."),
    la("Learner's Book 4.4 · Painting a mural","Learner's Book page 74. Liz and her friends are making a mural. Look at the picture. Say the missing words.",[
      pic(choice("u4-children","The children ___ painting a picture.",["are","is"],"are"),IMG("u04-mural")),
      pic(choice("u4-liz","Liz ___ a red jet.",["is painting","are painting"],"is painting"),IMG("u04-mural")),
      pic(choice("u4-tina","Tina ___ cutting silver stars.",["is","are"],"is"),IMG("u04-mural")),
      pic(choice("u4-teacher","The teacher ___ painting.",["is not","is"],"is not"),IMG("u04-mural"))
    ],"The children are painting a picture. Liz is painting a red jet. Emily and Ava are painting a gold bridge. Tina is cutting silver stars. The teacher is not painting."),
    la("Learner's Book 4.4 · Language detective","Learner's Book page 75. We use is to talk about one person. We use are to talk about more than one person.",[
      choice("u4-marcos","Marcos and Rob ___ wearing red.",["are","is"],"are","👕"),
      choice("u4-purple","Tina ___ wearing purple.",["is","are"],"is","💜"),
      choice("u4-gold","Song: “Build it up with silver and …”",["gold","red","blue"],"gold","🌉")
    ],"Marcos and Rob are wearing red. Tina is wearing purple. London Bridge: Build it up with silver and gold."),
    la("Workbook 4.4 · What are they doing?","Workbook page 56. Look at the pictures. Words: playing, painting, making, holding.",[
      pic(choice("u4-frog","She's ___ a frog.",["holding","painting","playing"],"holding"),IMG("u04-wb-doing")),
      pic(choice("u4-picture","He's ___ a picture.",["painting","holding","making"],"painting"),IMG("u04-wb-doing"))
    ],"He's playing football. She's holding a frog. She's not making a quilt. He's painting a picture."),
    la("Learner's Book 4.5 · Short e","Learner's Book page 76. Short e: egg, pen. The hen has a pen. Meg has an egg.",[
      choice("u4-hen","Higgledy Piggledy, my black …",["hen","pen","bed"],"hen","🐔"),
      choice("u4-ten","“Sometimes nine and sometimes …”",["ten","pen","hen"],"ten","🔟")
    ],"Higgledy Piggledy, my black hen, she lays eggs for gentlemen. Sometimes nine and sometimes ten."),
    la("Learner's Book 4.5 · The tent","Learner's Book page 77. Read the phonics story.",[
      choice("u4-first","What do they put in the tent FIRST?",["the teddy","the jet","the ten pens"],"the teddy","🧸"),
      choice("u4-bed","“Look! A red tent next to the …”",["bed","hen","egg"],"bed","🛏️"),
      choice("u4-best","What do they say at the end?",["This tent is the best!","Let's make a tent.","Good luck!"],"This tent is the best!","⛺")
    ],"Let's make a tent. Look! A red tent next to the bed. Let's put the teddy in the tent. Let's put the jet in the tent. Let's put the ten pens in the tent. This tent is the best! I like this tent!",{readingId:"u4-tent"}),
    la("Workbook 4.5 · Short e, short a or short u","Workbook page 58. Write the words in the chart. Find the words that rhyme.",[
      select("u4-dress","dress",["short e","short a","short u"],"short e","👗"),
      select("u4-pan","pan",["short e","short a","short u"],"short a","🍳"),
      multi("u4-rhyme","Find two words that rhyme with hen. Choose 2.",["pen","ten","pan","bug"],["pen","ten"],"🐔")
    ],"Short e: pen, ten, hen, dress, tent, bed. Short a: man, cat, hand, pan. Short u: duck, sun, bug, rug, cup. hen – pen – ten."),
    la("Learner's Book 4.6 · The Elves and the Shoemaker","Learner's Book pages 78–80. Read the story from Germany.",[
      choice("u4-tired","At the start, the shoemaker says …",["I'm very tired.","I like making shoes!","How can I thank the elves?"],"I'm very tired.","😴"),
      choice("u4-elves-help","How do the elves help the shoemaker?",["They make shoes for him.","They sell shoes.","They make a cake."],"They make shoes for him.","👞"),
      choice("u4-thank","How does the shoemaker help the elves?",["He makes clothes for them.","He makes shoes for them.","He sleeps."],"He makes clothes for them.","🎁"),
      choice("u4-many","How many elves are in the story?",["two","one","three"],"two","🧝"),
      multi("u4-beautiful","Language detective: find 2 words on page 80 that mean the same as beautiful.",["pretty","lovely","tired","new"],["pretty","lovely"],"✨")
    ],"The shoemaker is very tired. Two elves make the shoes at night. The shoemaker sells more shoes and makes a present for the elves: new boots, new jackets, new hats. pretty and lovely mean the same as beautiful.",{readingId:"u4-elves"}),
    la("Workbook 4.6 · New clothes","Workbook page 60. Write the words on the labels: jacket, trousers, hat, boots.",[
      pic(choice("u4-top","The top label (on the elf's head) is …",["hat","boots","jacket","trousers"],"hat"),IMG("u04-wb-elf")),
      pic(choice("u4-feet","The bottom label (on the elf's feet) is …",["boots","hat","jacket","trousers"],"boots"),IMG("u04-wb-elf"))
    ],"The elf's new clothes: a hat, a jacket, trousers and boots."),
    la("New words · Unit 4 · Pictures","Learner's Book page 69 and Workbook page 55. Look at the picture. Write the word.",[
      pic(word("nw-u4-shirt","What is it? Write the word.",["shirt"]),IMG("u04-shirt")),
      pic(word("nw-u4-trousers","What are they? Write the word.",["trousers","pants"]),IMG("u04-trousers")),
      pic(word("nw-u4-jacket","What is it? Write the word.",["jacket"]),IMG("u04-jacket")),
      pic(word("nw-u4-glasses","What are they? Write the word.",["glasses"]),IMG("u04-glasses")),
      pic(word("nw-u4-king","Who is it? Write the word.",["king"]),IMG("u04-king")),
      pic(word("nw-u4-cook","Who is it? Write the word.",["cook"]),IMG("u04-cook")),
      pic(word("nw-u4-clown","Who is it? Write the word.",["clown"]),IMG("u04-wb-clown"))
    ],"shirt · trousers (American English: pants) · jacket · glasses · king · cook · clown."),
    la("New words · Unit 4 · Shapes and clues","Workbook page 54 and Learner's Book page 80. Write the word.",[
      vis(word("nw-u4-triangle","What shape is it? Write the word.",["triangle"]),{kind:"row",items:["triangle:red"]}),
      word("nw-u4-pretty","Page 80: a word that means the same as beautiful.",["pretty"],"✨"),
      word("nw-u4-lovely","Page 80: another word that means the same as beautiful.",["lovely"],"✨")
    ],"triangle · pretty and lovely mean the same as beautiful."),
    la("New words · Unit 4 · Sentences","Learner's Book pages 71–76. Write the sentence.",[
      order("nw-u4-crown",["making","I'm","crown","a"],["I'm making a crown","Im making a crown","I am making a crown"],"👑"),
      order("nw-u4-tina",["is","Tina","purple","wearing"],["Tina is wearing purple"],"💜"),
      order("nw-u4-hen",["has","hen","The","pen","a"],["The hen has a pen"],"🐔"),
      sentence("nw-u4-wear","What are you wearing today? Write a sentence: I'm wearing …","I'm wearing a shirt.",["wearing"],"👕")
    ],"I'm making a crown. Tina is wearing purple. The hen has a pen. I'm wearing …"),
    la("Use it · Unit 4 · is, are and short e","Learner's Book pages 70–77 and Workbook page 53.",[
      choice("d-u4-are","Emily and Ava ___ painting a gold bridge.",["are","is"],"are","🌉"),
      choice("d-u4-shes","She is wearing a hat. → ___ wearing a hat.",["She's","They're","I'm"],"She's","👒"),
      choice("d-u4-bed","Which word rhymes with bed?",["red","bag","bug"],"red","🛏️"),
      choice("d-u4-15","Count the number cards on page 70: … 12, 13, 14, ___",["15","16","20"],"15","🔢")
    ],"Two people: are. She is → She's. bed – red rhyme (short e). 12, 13, 14, 15."),
    la("Think deeper · Unit 4 · The Elves and the Shoemaker","Learner's Book pages 78–81.",[
      choice("d-u4-why","Why does the shoemaker make clothes for the elves?",["He wants to thank the elves.","He wants to sell them.","The elves are cold."],"He wants to thank the elves.","🎁"),
      choice("d-u4-watch","The shoemaker is not sleeping. He is watching. What does he see?",["The elves are working.","The elves are sleeping.","A customer is buying shoes."],"The elves are working.","👀"),
      choice("d-u4-happy","How do the elves feel at the end?",["happy","tired","scared"],"happy","😊"),
      choice("d-u4-value","What is the value of the story?",["Saying thank you","Be a good sport!","Stay safe!"],"Saying thank you","🙏")
    ],"The elves help the shoemaker. He watches and sees the elves working. He wants to thank them, so he makes new clothes. The elves are happy and the shoemaker is happy too. Values: Saying thank you.",{readingId:"u4-elves"}),
    la("Cambridge practice · Unit 4 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u4-shirt","shirt",IMG("u04-shirt")),
      ...copy2("cp-u4-trousers","trousers",IMG("u04-trousers"),["trousers","pants"]),
      ...copy2("cp-u4-jacket","jacket",IMG("u04-jacket")),
      ...copy2("cp-u4-glasses","glasses",IMG("u04-glasses"))
    ],"shirt · trousers (pants) · jacket · glasses."),
    la("Cambridge practice · Unit 4 · Listen and write","Learner's Book page 69. Listen and write the word.",[
      listen("cp-u4-l1","skirt"),listen("cp-u4-l2","dress"),listen("cp-u4-l3","shoes")
    ],"skirt · dress · shoes."),
    la("Cambridge practice · Unit 4 · Listen and fill in the blanks","Learner's Book pages 78–80. The Elves and the Shoemaker. Listen. Choose a word from the box.",[
      fill("cp-u4-g1","The shoemaker is making ___.","shoes"),
      fill("cp-u4-g2","The shoemaker is ___. The elves are making the shoes.","sleeping"),
      fill("cp-u4-g3","It's morning. The shoemaker wakes ___.","up"),
      fill("cp-u4-g4","The shoemaker is selling more shoes. He wants to ___ the elves.","thank"),
      fill("cp-u4-g5","The elves are ___. The shoemaker is happy too.","happy")
    ],"The shoemaker is making shoes. The shoemaker is sleeping. The shoemaker wakes up. He wants to thank the elves. The elves are happy.",{wordBank:["shoes","sleeping","up","thank","happy","tired","hats"],say:"The shoemaker is making shoes. The shoemaker is sleeping. The elves are making the shoes. It's morning. The shoemaker wakes up. The shoemaker is selling more shoes. He wants to thank the elves. The elves are happy. The shoemaker is happy too."}),
    la("Cambridge practice · Unit 4 · Look and match","Learner's Book page 69 and Workbook page 55.",[
      match("cp-u4-m","Look and match the picture to the word.",[{img:IMG("u04-king")},{img:IMG("u04-cook")},{img:IMG("u04-wb-clown")},{img:IMG("u04-jacket")}],["clown","jacket","king","cook"],["king","cook","clown","jacket"])
    ],"king · cook · clown · jacket."),
    la("Cambridge practice · Unit 4 · Write","Learner's Book pages 69–74.",[
      pic(sentence("cp-u4-liz","What is Liz doing? Liz is the girl on the ladder. Answer with a full sentence.","Liz is painting a red jet.",["painting jet"]),IMG("u04-mural")),
      letters("cp-u4-hat","t-a-h","hat"),
      fill("cp-u4-am","Grammar: I'm making glasses for my puppet. I'm = I ___","am")
    ],"Liz is painting a red jet. · hat · I'm = I am.")
  ];
  reg("cam-s1-en-u4","Unit 4 · Making things","Global English 1 · Unit 4 · Learner's Book pp. 68–83 · Workbook pp. 50–63",
    [["What are they wearing?","4.1 · Learner's Book pp. 68–69 · Workbook p. 51",4],["Making puppets","4.2 · Learner's Book pp. 70–71 · Workbook p. 53",2],["Colourful quilts with shapes","4.3 · Workbook pp. 54–55",2],
     ["Painting a mural","4.4 · Learner's Book pp. 74–75 · Workbook p. 56",3],["Short e","4.5 · Learner's Book pp. 76–77 · Workbook p. 58",3],["The Elves and the Shoemaker","4.6 · Learner's Book pp. 78–81 · Workbook p. 60",2],["New words","Type the words · Unit 4",3],["Use it & think deeper","is / are · The Elves and the Shoemaker",2],["Cambridge practice","Starters-style practice · Unit 4",5]],
    U4_Q,[
      remember("notes-cam-s1-en-u4","Remember — Unit 4","Global English 1 · Unit 4",[
        ["Learner's Book · Unit 4 · Making things",[
          "Clothes: a dress, a skirt, a shirt, shoes, trousers, glasses, a jacket, a hat",
          "Fun day: clown, princess, king, superhero, pilot, cook",
          "Puppets: I'm making a crown / glasses / a skirt for my puppet.",
          "Writing tip: I am → I'm · He is → He's",
          "Grammar: We use is for one person and are for more than one person. · Tina is wearing purple. Marcos and Rob are wearing red.",
          "Mural: Liz is painting a red jet. Emily and Ava are painting a gold bridge. Tina is cutting silver stars.",
          "Short e: egg, hen, pen, Meg, ten, tent, bed, red, jet, teddy, best",
          "Story: The Elves and the Shoemaker (a story from Germany) · Values: Saying thank you",
          "Language detective: pretty, lovely = beautiful",
          "Picture dictionary: shoes, boots, jacket, hat"
        ]],
        ["Workbook · Unit 4",[
          "4.3 Shapes (Maths): triangle, diamond, rectangle, square, circle · count to 20",
          "Weather clothes: seaside – shorts and a T-shirt · rain – raincoat · cold – warm coat",
          "Contractions: He's, She's, They're + wearing / playing / holding / painting / making",
          "Elves: two elves make shoes for him; he makes clothes for them."
        ]],
        ["New words · Unit 4",["New words: shirt, trousers, jacket, glasses, king, cook, clown, triangle, pretty, lovely"]]
      ]),
      ref("u4-tent","The tent","Learner's Book page 77 · 4.5 · Phonics story",["u04-the-tent"],
        "1 Let's make a tent.\n2 Look! A red tent next to the bed.\n3 Let's put the teddy in the tent.\n4 Let's put the jet in the tent.\n5 Let's put the ten pens in the tent.\n6 This tent is the best! – I like this tent!"),
      ref("u4-elves","The Elves and the Shoemaker","Learner's Book pages 78–80 · 4.6 · A story from Germany",["u04-elves-1","u04-elves-2","u04-elves-3"],
        "1 I'm very tired. – The shoemaker is making shoes.\n2 Let's help the shoemaker. – The shoemaker is sleeping. The elves are making the shoes.\n3 Who made these beautiful shoes? – It's morning. The shoemaker wakes up.\n4 What lovely red shoes! – The shoemaker is selling the shoes.\n5 I like helping the shoemaker! I like making shoes! – The shoemaker is very tired. The elves are working. The shoemaker is not sleeping. He is watching.\n6 How can I thank the elves? Look at these pretty shoes! – The shoemaker is selling more shoes. He wants to thank the elves.\n7 The shoemaker is making a present for the elves.\n8 New boots! New jackets! New hats! Look at our lovely clothes! – The elves are happy. The shoemaker is happy too.")
    ]);

  // ═════════ UNIT 5 · On the farm (LB pp. 84–99 · WB pp. 64–77) ═════════
  // LB tr.96–97 (cuối truyện The Little Red Hen + hoạt động 5.6) THIẾU trong bản scan → chỉ hỏi phần tr.94–95 có trong sách.
  // Bỏ: bài nghe 5.1 (Mum and Dina, Here or there?), WB 5.6 câu về kết truyện (không có trang LB để đối chiếu), WB 5.7 (nghe).
  // 5.2 câu d: tranh các bạn ôm cừu con → chọn "are carrying lambs" (5 động từ cho 4 câu).
  const U5_Q=[
    la("Learner's Book 5.1 · What can you find on a farm?","Learner's Book page 85. Farm words: tractor, cow, sheep, hen, horse, goat.",[
      pic(choice("u5-tractor","What is it?",["a tractor","a cow","a horse","a goat"],"a tractor"),IMG("u05-tractor")),
      pic(choice("u5-sheep","What is it?",["a sheep","a goat","a hen","a cow"],"a sheep"),IMG("u05-sheep")),
      pic(choice("u5-goat","What is it?",["a goat","a sheep","a horse","a hen"],"a goat"),IMG("u05-goat")),
      choice("u5-stall","Poem: “Hello to the cow in her …”",["stall","tractor","tree"],"stall","🐄")
    ],"tractor · sheep · goat. Poem: Hello to the farmer on his tractor, Hello to the cow in her stall, Hello to the sheep, hello to the hens, Hello, hello to you all!"),
    la("Workbook 5.1 · It's time to feed the animals!","Workbook page 65. Writing tip: He is feeding the animals. She is feeding the animals. They are feeding the animals.",[
      pic(choice("u5-he","Write a sentence for the picture.",["He is feeding the hen.","They are feeding the hen.","She is feeding the lamb."],"He is feeding the hen."),IMG("u05-wb-feed-hen")),
      pic(choice("u5-they","Write a sentence for the picture.",["They are feeding the horse.","He is feeding the horse.","She is feeding the hen."],"They are feeding the horse."),IMG("u05-wb-feed-horse"))
    ],"One boy: He is feeding the hen. Two children: They are feeding the horse."),
    la("Learner's Book 5.2 · What are they doing?","Learner's Book page 86. Words: feeding, carrying, picking, driving, planting.",[
      pic(choice("u5-plant","They are ___ seeds.",["planting","picking","driving"],"planting"),IMG("u05-planting")),
      pic(choice("u5-pick","She is ___ strawberries.",["picking","planting","carrying"],"picking"),IMG("u05-picking")),
      pic(choice("u5-drive","He ___ a tractor.",["is driving","are driving","is picking"],"is driving"),IMG("u05-driving")),
      pic(choice("u5-carry","They ___ lambs.",["are carrying","is carrying","are planting"],"are carrying"),IMG("u05-lambs"))
    ],"They are planting seeds. She is picking strawberries. He is driving a tractor. They are carrying lambs."),
    la("Learner's Book 5.2 · Act it out","Learner's Book page 87. Can your partner guess what you are doing?",[
      choice("u5-not","“Are you picking strawberries?” (No)",["No, I'm not.","No, I can't.","No, I don't."],"No, I'm not.","🍓")
    ],"Are you picking strawberries? – No, I'm not. Are you planting beans? – Yes, I am!"),
    la("Learner's Book 5.2 · Living things","Learner's Book page 87. Read “Living things”.",[
      choice("u5-need","Living things need food and ___ to grow.",["water","toys","clothes"],"water","💧"),
      pic(multi("u5-living","Living or non-living? Which three are living things? Choose 3.",["a","b","c","d","e","f"],["a","d","f"]),IMG("u05-living-or-not"))
    ],"Animals and plants are living things. Living things need food and water to grow. Living: a horse, a fish, a plant. Non-living: a rock, a jacket, a computer.",{readingId:"u5-living"}),
    la("Learner's Book 5.3 · The life cycle of a bean","Learner's Book page 88. Key word: diagram. Follow the arrows.",[
      choice("u5-bean1","What happens FIRST?",["A seed is planted in the ground.","A bean grows on the plant.","The bean has seeds."],"A seed is planted in the ground.","🌱"),
      choice("u5-bean2","The seed starts to grow. What happens NEXT?",["The seed grows into a plant.","The bean has seeds.","A seed is planted in the ground."],"The seed grows into a plant.","➡️"),
      pic(multi("u5-seeds","Which three things grow from seeds? Choose 3.",["a","b","c","d","e"],["a","b","d"]),IMG("u05-seeds"))
    ],"A seed is planted in the ground → the seed starts to grow → the seed grows into a plant → a bean grows on the plant → the bean has seeds. Plants (corn, tree, flower) grow from seeds; an ant and a rock do not.",{readingId:"u5-bean"}),
    la("Learner's Book 5.3 · The life cycle of a hen","Learner's Book page 89. Listen and read.",[
      choice("u5-hen1","A tiny chick grows inside …",["an egg","a seed","a nest"],"an egg","🥚"),
      choice("u5-hen2","The yellow chick eats and grows. What happens NEXT?",["The chick becomes a hen.","The chick comes out of the egg.","A tiny chick grows inside an egg."],"The chick becomes a hen.","🐔")
    ],"A tiny chick grows inside an egg → the chick comes out of the egg → the yellow chick eats and grows → the chick becomes a hen → the hen lays an egg.",{readingId:"u5-hen"}),
    la("Workbook 5.3 · Life cycles","Workbook page 68. Animals that lay eggs. Baby animals.",[
      pic(multi("u5-eggs","Which three animals lay eggs? Choose 3.",["turtle","hen","cow","fish","lion"],["turtle","hen","fish"]),IMG("u05-wb-eggs")),
      select("u5-lamb","A ___ is a baby sheep.",["lamb","chick","puppy","tadpole","duckling"],"lamb","🐑"),
      select("u5-tadpole","A ___ is a baby frog.",["lamb","chick","puppy","tadpole","duckling"],"tadpole","🐸")
    ],"A turtle, a hen and a fish lay eggs. A lamb is a baby sheep. A chick is a baby hen. A puppy is a baby dog. A tadpole is a baby frog. A duckling is a baby duck."),
    la("Learner's Book 5.4 · What is happening on the farm?","Learner's Book page 90. Where are the vegetables growing? Above the ground or in the ground?",[
      select("u5-carrots","carrots",["above the ground","in the ground"],"in the ground","🥕"),
      select("u5-tomatoes","tomatoes",["above the ground","in the ground"],"above the ground","🍅"),
      choice("u5-arecarrots","Are the carrots growing above the ground?",["No, they're not.","Yes, they are.","No, she's not."],"No, they're not.","❓"),
      choice("u5-theyre","Language detective: they + are = …",["they're","she's","they's"],"they're","🔤")
    ],"Above the ground: tomatoes, peppers, beans. In the ground: carrots, onions, potatoes. Are the carrots growing above the ground? – No, they're not. they + are = they're · she + is = she's."),
    la("Learner's Book 5.4 · Listen to the animals","Learner's Book page 91. Animal sounds: quack, moo, cluck, neigh, meow, baa, woof.",[
      choice("u5-baa","What is the sheep saying?",["baa","moo","quack","woof"],"baa","🐑"),
      choice("u5-moo","Old MacDonald had a cow. With a ___ here and a ___ there.",["moo moo","quack quack","cluck cluck"],"moo moo","🐄")
    ],"sheep – baa · cow – moo · duck – quack · hen – cluck · horse – neigh · cat – meow · dog – woof."),
    la("Workbook 5.4 · What are the animals doing?","Workbook page 70. Words: driving, carrying, picking, eating. The hen is carrying eggs.",[
      pic(choice("u5-cow","The cow ___ the tractor.",["is driving","is eating","are picking"],"is driving"),IMG("u05-wb-farm")),
      pic(choice("u5-goats","The goats ___ strawberries.",["are picking","is driving","is carrying"],"are picking"),IMG("u05-wb-farm"))
    ],"The hen is carrying eggs. The chicks are eating the seeds. The cow is driving the tractor. The goats are picking strawberries."),
    la("Learner's Book 5.5 · Short i","Learner's Book page 92. Short i: big, pick. Listen to the sound of ch in chick.",[
      choice("u5-chick","Add the short i sound to make the name of this animal: ch _ ck",["chick","check","chuck"],"chick","🐤"),
      choice("u5-kick","Tongue twister: “How many sticks can a big chick …?”",["kick","pick","sing"],"kick","🦶"),
      choice("u5-sick","Tongue twister: “Six sisters sing to six sick …”",["sheep","fish","chicks"],"sheep","🐑")
    ],"ch_ck → chick. How many sticks can a big chick kick? Six sisters sing to six sick sheep. Little lambs like leaping over logs."),
    la("Learner's Book 5.5 · Fix-It Fish","Learner's Book page 93. Listen to the sound of sh in fish and ship.",[
      choice("u5-ship","What is Fix-It Fish fixing FIRST?",["a ship","a swing","a wing"],"a ship","🚢"),
      choice("u5-swing","He is fixing a swing for …",["the little fish","the bird","the duck"],"the little fish","🐟"),
      choice("u5-welcome","“Thank you, Fix-it Fish!” – “…”",["You're welcome!","Me too.","Sorry, I'm busy."],"You're welcome!","🙂")
    ],"This fish can fix things. He is fixing a ship. He is fixing a swing for the little fish. He can fix fins and wings. Thank you, Fix-it Fish! – You're welcome! Goodbye!",{readingId:"u5-fish"}),
    la("Workbook 5.5 · Rhyming words","Workbook page 73. Rhyming words end with the same sound, like sheep and sleep.",[
      select("u5-stick","stick rhymes with …",["duck","swing","chick"],"chick","🐤"),
      select("u5-truck","truck rhymes with …",["duck","swing","chick"],"duck","🦆"),
      select("u5-ring","ring rhymes with …",["duck","swing","chick"],"swing","💍")
    ],"stick – chick · truck – duck · ring – swing."),
    la("Learner's Book 5.6 · The Little Red Hen","Learner's Book pages 94–95. This folktale is told in many countries. It was probably first told in Russia.",[
      choice("u5-bread","What is Little Red Hen making?",["bread","soup","a cake"],"bread","🍞"),
      choice("u5-busy","Duck says “Sorry, I'm busy.” What does Chick say?",["Me too.","Yes, I can.","You're welcome!"],"Me too.","🐥"),
      choice("u5-pickwheat","What does Little Red Hen do with the wheat FIRST?",["She picks the wheat.","She grinds the wheat.","She makes the bread."],"She picks the wheat.","🌾"),
      choice("u5-myself","Who makes the bread?",["Little Red Hen makes it herself.","Duck makes it.","Chick makes it."],"Little Red Hen makes it herself.","👩‍🍳"),
      choice("u5-russia","Where was the story probably first told?",["Russia","China","Germany"],"Russia","🌍")
    ],"I am making bread today. Can you please help me pick / grind the wheat / make the bread? – Sorry, I'm busy. – Me too. I am picking the wheat myself. I am grinding the wheat myself. I am making the bread myself.",{readingId:"u5-hen-story"}),
    la("New words · Unit 5 · Pictures","Learner's Book pages 85–86 and Workbook page 65. Look at the picture. Write the word.",[
      pic(word("nw-u5-tractor","What is it? Write the word.",["tractor"]),IMG("u05-tractor")),
      pic(word("nw-u5-sheep","What is it? Write the word.",["sheep"]),IMG("u05-sheep")),
      pic(word("nw-u5-goat","What is it? Write the word.",["goat"]),IMG("u05-goat")),
      pic(word("nw-u5-hen","He is feeding the …",["hen"]),IMG("u05-wb-feed-hen")),
      pic(word("nw-u5-picking","She is ___ strawberries.",["picking"]),IMG("u05-picking")),
      pic(word("nw-u5-planting","They are ___ seeds.",["planting"]),IMG("u05-planting"))
    ],"tractor · sheep · goat · hen · picking · planting."),
    la("New words · Unit 5 · Clues","Workbook page 68 and Learner's Book page 88. Write the word.",[
      word("nw-u5-lamb","A ___ is a baby sheep.",["lamb"],"🐑"),
      word("nw-u5-frog","A tadpole is a baby …",["frog"],"🐸"),
      word("nw-u5-duckling","A ___ is a baby duck.",["duckling"],"🦆"),
      word("nw-u5-diagram","Key word: a ___ helps to show information clearly. Follow the arrows.",["diagram"],"🔄")
    ],"lamb · frog · duckling · diagram."),
    la("New words · Unit 5 · Sentences","Learner's Book pages 86–90. Write the sentence.",[
      order("nw-u5-seeds",["are","They","seeds","planting"],["They are planting seeds"],"🌱"),
      order("nw-u5-girl",["the","girl","Is","picking","peppers"],["Is the girl picking peppers"],"🫑"),
      pic(sentence("nw-u5-drive","Look at the picture. Write what he is doing.","He is driving a tractor.",["driving"]),IMG("u05-driving"))
    ],"They are planting seeds. Is the girl picking peppers? He is driving a tractor."),
    la("Use it · Unit 5 · Short answers and life cycles","Learner's Book pages 89–90.",[
      choice("d-u5-dry","Look at the bean in the jar. Is the seed dry? (No)",["No, it's not.","No, they're not.","No, I'm not."],"No, it's not.","🫘"),
      choice("d-u5-roots","Are the roots green? (No)",["No, they're not.","No, it's not.","No, she's not."],"No, they're not.","🌱"),
      choice("d-u5-duck1","The life cycle of a duck: what comes FIRST?",["egg","duckling","duck"],"egg","🥚"),
      choice("d-u5-duck2","egg → duckling → …",["duck","chick","hen"],"duck","🦆")
    ],"One thing: it's not. More than one: they're not. A baby duckling grows into a duck: egg → duckling → duck."),
    la("Think deeper · Unit 5 · The Little Red Hen","Learner's Book pages 94–95.",[
      choice("d-u5-why","Why does Little Red Hen pick, grind and make the bread herself?",["Duck and Chick don't help. They are busy.","She is busy.","Duck is sick."],"Duck and Chick don't help. They are busy.","🐔"),
      choice("d-u5-value","What is the value of the story?",["Helping others","Water is precious.","Stay safe!"],"Helping others","🤝")
    ],"Duck and Chick say “Sorry, I'm busy. – Me too.”, so Little Red Hen does everything herself. Values: Helping others.",{readingId:"u5-hen-story"}),
    la("Think deeper · Unit 5 · Plant parts","Learner's Book page 90. Grow a bean plant. Put a bean seed in a jar or plastic bag. Plant parts: leaf, stem, seed, roots.",[
      pic(word("d-u5-roots","Look at the bean plant. The arrow at the bottom points to the …",["roots"]),IMG("u05-bean-plant")),
      pic(word("d-u5-leaf","The arrow at the top points to a …",["leaf","leaves"]),IMG("u05-bean-plant")),
      pic(choice("d-u5-where","Where do the roots grow?",["down in the soil in the jar","above the ground","in the water bottle"],"down in the soil in the jar"),IMG("u05-bean-plant")),
      choice("d-u5-water","Why do we give the bean plant water?",["Living things need food and water to grow.","Water makes the seed dry.","Plants are not living things."],"Living things need food and water to grow.","💧")
    ],"Plant parts: leaf, stem, seed, roots. The roots grow down in the soil. Plants are living things, and living things need food and water to grow."),
    la("Cambridge practice · Unit 5 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u5-tractor","tractor",IMG("u05-tractor")),
      ...copy2("cp-u5-sheep","sheep",IMG("u05-sheep")),
      ...copy2("cp-u5-goat","goat",IMG("u05-goat")),
      ...copy2("cp-u5-lambs","lambs",IMG("u05-lambs"))
    ],"tractor · sheep · goat · lambs."),
    la("Cambridge practice · Unit 5 · Listen and write","Learner's Book pages 85–92. Listen and write the word.",[
      listen("cp-u5-l1","horse"),listen("cp-u5-l2","chick"),listen("cp-u5-l3","seed")
    ],"horse · chick · seed."),
    la("Cambridge practice · Unit 5 · Listen and fill in the blanks","Learner's Book page 87. Living things. Listen. Choose a word from the box.",[
      fill("cp-u5-g1","On a farm, there are animals and ___.","plants"),
      fill("cp-u5-g2","Animals are ___ things. Plants are living things too.","living"),
      fill("cp-u5-g3","Living things need food and ___ to grow.","water"),
      fill("cp-u5-g4","Little animals grow. They become ___ animals.","big")
    ],"On a farm, there are animals and plants. Animals are living things. Living things need food and water to grow. Little animals grow. They become big animals.",{wordBank:["plants","living","water","big","small","rock"],say:"On a farm, there are animals and plants. Animals are living things. Plants are living things too. Living things need food and water to grow. Little animals grow. They become big animals. Little plants grow. They become big plants."}),
    la("Cambridge practice · Unit 5 · Look and match","Learner's Book page 86.",[
      match("cp-u5-m","Look and match the picture to the words.",[{img:IMG("u05-planting")},{img:IMG("u05-picking")},{img:IMG("u05-driving")},{img:IMG("u05-lambs")}],["driving a tractor","carrying lambs","planting seeds","picking strawberries"],["planting seeds","picking strawberries","driving a tractor","carrying lambs"])
    ],"planting seeds · picking strawberries · driving a tractor · carrying lambs."),
    la("Cambridge practice · Unit 5 · Write","Learner's Book pages 86–90.",[
      pic(sentence("cp-u5-pick","What is she doing? Answer with a full sentence.","She is picking strawberries.",["picking strawberries"]),IMG("u05-picking")),
      letters("cp-u5-hen","e-n-h","hen"),
      fill("cp-u5-are","Grammar: ___ the carrots growing above the ground? – No, they're not.","Are")
    ],"She is picking strawberries. · hen · Are the carrots growing above the ground?")
  ];
  reg("cam-s1-en-u5","Unit 5 · On the farm","Global English 1 · Unit 5 · Learner's Book pp. 84–95 · Workbook pp. 64–77",
    [["What can you find on a farm?","5.1 · Learner's Book p. 85 · Workbook p. 65",2],["Living on the farm","5.2 · Learner's Book pp. 86–87",3],["Life cycles","5.3 · Learner's Book pp. 88–89 · Workbook p. 68",3],
     ["What is happening on the farm?","5.4 · Learner's Book pp. 90–91 · Workbook p. 70",3],["Short i","5.5 · Learner's Book pp. 92–93 · Workbook p. 73",3],["The Little Red Hen","5.6 · Learner's Book pp. 94–95",1],["New words","Type the words · Unit 5",3],["Use it & think deeper","Short answers · life cycles · The Little Red Hen",2],["Plant parts","Grow a bean plant · Learner's Book p. 90",1],["Cambridge practice","Starters-style practice · Unit 5",5]],
    U5_Q,[
      remember("notes-cam-s1-en-u5","Remember — Unit 5","Global English 1 · Unit 5",[
        ["Learner's Book · Unit 5 · On the farm",[
          "Farm: tractor, cow, sheep, hen(s), horse, goat, lambs",
          "Farm work: feeding, carrying, picking, driving, planting · They are planting seeds. She is picking strawberries.",
          "Questions: Are you picking …? – Yes, I am! / No, I'm not.",
          "Living things: Animals and plants are living things. Living things need food and water to grow.",
          "Key word: diagram",
          "Life cycle of a bean: seed planted → starts to grow → plant → bean grows on the plant → the bean has seeds",
          "Life cycle of a hen: chick grows inside an egg → comes out → eats and grows → becomes a hen → lays an egg",
          "Vegetables: above the ground – tomatoes, peppers, beans · in the ground – carrots, onions, potatoes",
          "Language detective: they + are = they're · she + is = she's",
          "Plant parts: leaf, stem, roots, seed",
          "Animal sounds: quack, moo, cluck, neigh, meow, baa, woof",
          "Short i: big, pig, chick, stick, kick, six, sister, sick, fish, ship, fix, swing, wing · ch: chick · sh: fish, ship",
          "Story: The Little Red Hen (folktale, probably first told in Russia) · Values: Helping others"
        ]],
        ["Workbook · Unit 5",[
          "He is / She is / They are feeding the animals.",
          "Animals that lay eggs: turtle, hen, fish",
          "Baby animals: lamb – sheep, chick – hen, puppy – dog, tadpole – frog, duckling – duck",
          "Rhymes: stick – chick, truck – duck, ring – swing"
        ]],
        ["New words · Unit 5",["New words: tractor, sheep, goat, hen, picking, planting, lamb, frog, duckling, diagram"]]
      ]),
      ref("u5-living","Living things","Learner's Book page 87 · 5.2",["u05-living-things"],
        "On a farm, there are animals and plants.\nAnimals are living things. Plants are living things too.\nLiving things need food and water to grow.\nLittle animals grow. They become big animals.\nLittle plants grow. They become big plants."),
      ref("u5-bean","The life cycle of a bean","Learner's Book page 88 · 5.3 · Diagram",["u05-bean-cycle"],
        "A seed is planted in the ground. → The seed starts to grow. → The seed grows into a plant. → A bean grows on the plant. → The bean has seeds."),
      ref("u5-hen","The life cycle of a hen","Learner's Book page 89 · 5.3 · Diagram",["u05-hen-cycle"],
        "A tiny chick grows inside an egg. → The chick comes out of the egg. → The yellow chick eats and grows. → The chick becomes a hen. The hen lays an egg."),
      ref("u5-fish","Fix-It Fish","Learner's Book page 93 · 5.5 · Phonics story",["u05-fix-it-fish"],
        "1 This fish can fix things.\n2 I can fix this ship. – He is fixing a ship.\n3 Can you fix it? – Yes, I can. – He is fixing a swing for the little fish.\n4 Can you fix my wing, please? – Yes, I can. Just a minute. – He can fix fins and wings.\n5 Thank you, Fix-it Fish! – You're welcome! – Goodbye!"),
      ref("u5-hen-story","The Little Red Hen","Learner's Book pages 94–95 · 5.6 · Folktale (pages 96–97 are missing from the scan)",["u05-red-hen-1","u05-red-hen-2"],
        "1 I am making bread today.\n2 Hello, Duck, Hello, Chick. Can you please help me pick the wheat? – Sorry, I'm busy. – Me too.\n3 I am picking the wheat myself.\n4 Hello, Duck, Hello, Chick. Can you please help me grind the wheat? – Sorry, I'm busy. – Me too.\n5 I am grinding the wheat myself.\n6 Hello, Duck, Hello, Chick. Can you please help me make the bread? – Sorry, I'm busy. – Me too.\n7 I am making the bread myself.")
    ]);

  // ═════════ UNIT 6 · My five senses (LB pp. 100–115 · WB pp. 78–91) ═════════
  // Bỏ: bài nghe 6.1/6.2 (âm thanh nhạc cụ), guitar 6.4 (nghe), WB 6.7 (nghe), board game Check your progress 2.
  const U6_Q=[
    la("Learner's Book 6.1 · How do we use our five senses?","Learner's Book page 101. The five senses: see, hear, smell, taste, touch. Which sense is it?",[
      pic(choice("u6-smell","Which sense is it?",["smell","taste","see","hear"],"smell"),IMG("u06-smell")),
      pic(choice("u6-taste","Which sense is it?",["taste","smell","touch","see"],"taste"),IMG("u06-taste")),
      pic(choice("u6-touch","Which sense is it?",["touch","hear","taste","smell"],"touch"),IMG("u06-touch")),
      choice("u6-poem","Poem: “One little nose to ___ what's sweet.”",["smell","see","hear"],"smell","👃")
    ],"smell · taste · touch. Two little eyes to see all around, two little ears to hear each sound, one little nose to smell what's sweet, one little mouth to taste and eat."),
    la("Workbook 6.1 · Read and write","Workbook page 79. Words: hear, taste, see, touch, smell.",[
      select("u6-ears","I ___ with my ears.",["hear","taste","see","touch","smell"],"hear","👂"),
      select("u6-hand","I ___ with my hand.",["hear","taste","see","touch","smell"],"touch","✋")
    ],"I see with my eyes. I hear with my ears. I smell with my nose. I taste with my mouth. I touch with my hand."),
    la("Learner's Book 6.2 · What do you hear?","Learner's Book page 102. Instruments: piano, violin, drum, saxophone, triangle.",[
      pic(choice("u6-violin","What is it?",["violin","piano","drum","triangle"],"violin"),IMG("u06-violin")),
      pic(choice("u6-sax","What is it?",["saxophone","violin","triangle","piano"],"saxophone"),IMG("u06-saxophone")),
      pic(choice("u6-triangle","What is it?",["triangle","drum","saxophone","violin"],"triangle"),IMG("u06-triangle")),
      choice("u6-playing","“Are you playing the bass drum?” (Yes)",["Yes, I am.","Yes, I can.","Yes, I do."],"Yes, I am.","🥁")
    ],"violin · saxophone · triangle. Are you playing the piano? – No, I'm not. Are you playing the bass drum? – Yes, I am."),
    la("Learner's Book 6.2 · Experiment with drums","Learner's Book page 103. You will need 3 drums.",[
      select("u6-first","The first drum is a pot made of …",["metal","cardboard","plastic"],"metal","🥘"),
      select("u6-second","The second drum is a box made of …",["metal","cardboard","plastic"],"cardboard","📦")
    ],"The first drum is a pot made of metal. The second drum is a box made of cardboard. The third drum is made of plastic."),
    la("Learner's Book 6.3 · What is different?","Learner's Book page 104. Find 5 things that are different in Picture A and B.",[
      pic(choice("u6-a-girls","Picture A: There is 1 boy and 2 …",["girls","teachers","drums"],"girls"),IMG("u06-picture-a")),
      pic(fill("u6-b-drums","Picture B: There are ___ drums.","3"),IMG("u06-picture-b")),
      pic(choice("u6-b-teacher","Picture B: There is a ___ playing the saxophone.",["teacher","boy","girl"],"teacher"),IMG("u06-picture-b"))
    ],"Picture A: 1 boy and 2 girls, no teachers, 2 drums. Picture B: 1 boy and 1 girl, a teacher playing the saxophone, 3 drums, the boy is playing the triangle."),
    la("Learner's Book 6.3 · What does it feel like?","Learner's Book page 105. Key word: imagine. We can tell if it is soft or hard, round or flat, short or long.",[
      choice("u6-socks","How do socks feel?",["soft","hard","round"],"soft","🧦"),
      choice("u6-ruler","“It feels hard and round.” – “Is it a ruler?”",["No, it isn't.","Yes, it is.","No, I don't."],"No, it isn't.","📏")
    ],"Socks feel soft. Touch and tell: It feels hard and round. – Is it a ruler? – No, it isn't. – Is it a pencil? – Yes, it is!"),
    la("Learner's Book 6.4 · Describe the colours","Learner's Book page 106. Read the clues and find the matching fruits: apple, watermelon, banana, kiwi, orange.",[
      select("u6-red","It's red outside and white inside.",["apple","watermelon","banana","kiwi","orange"],"apple","🍎"),
      select("u6-green","It's green outside and pink inside.",["apple","watermelon","banana","kiwi","orange"],"watermelon","🍉"),
      select("u6-brown","It's brown outside and green inside.",["apple","watermelon","banana","kiwi","orange"],"kiwi","🥝")
    ],"apple: red outside, white inside · banana: yellow, white · watermelon: green, pink · kiwi: brown, green · orange: orange, orange."),
    la("Learner's Book 6.4 · Sweet and loud","Learner's Book pages 106–107. Describe the tastes and the sounds.",[
      choice("u6-lemon","“A lemon is …”",["not sweet!","sweet!","loud!"],"not sweet!","🍋"),
      choice("u6-guitar","A guitar can make loud sounds and ___ sounds.",["quiet","sweet","round"],"quiet","🎸"),
      pic(choice("u6-loud","Workbook page 84: “This drum is loud.” Which drum is it?",["the drum with lines around it","the small drum"],"the drum with lines around it"),IMG("u06-wb-instruments"))
    ],"A lemon is not sweet! A guitar can make loud and quiet sounds, high and low sounds. The loud drum has lines around it."),
    la("Learner's Book 6.5 · Short o","Learner's Book page 108. Short o: on, box, frog. Match the picture to the sentence.",[
      pic(select("u6-log","The frog is on a log.",["picture 1","picture 2","picture 3"],"picture 3"),IMG("u06-short-o-match")),
      pic(select("u6-rock","The fox is on a rock.",["picture 1","picture 2","picture 3"],"picture 2"),IMG("u06-short-o-match")),
      pic(select("u6-hot","The fox is hot.",["picture 1","picture 2","picture 3"],"picture 1"),IMG("u06-short-o-match"))
    ],"Picture 1: The fox is hot (the sun). Picture 2: The fox is on a rock. Picture 3: The frog is on a log."),
    la("Workbook 6.5 · Tick, tock, hop!","Workbook page 87. Read the story again in the Learner's Book (page 109). Answer the questions.",[
      choice("u6-clock","What makes the sound Tick, tock?",["a clock","the pond","a rock"],"a clock","⏰"),
      choice("u6-fred","Who hits a rock with two sticks?",["Fred the fox","Bob the frog","the rabbits"],"Fred the fox","🦊"),
      choice("u6-flip","What makes the sound Flip, flop?",["the fish in the pond","a clock on a rock","the rabbits"],"the fish in the pond","🐟"),
      choice("u6-hop","Which animals can hop?",["the rabbits and the frog","the fish and the fox"],"the rabbits and the frog","🐸")
    ],"Bob the frog hops to the pond. Bob hears an odd sound: Tick, tock (a clock). Fred the fox hits a rock with two sticks. The fish say Flip, flop. Two rabbits hop. Everyone dances to the sound of the clock!",{readingId:"u6-tick"}),
    la("Learner's Book 6.6 · Five Friends and the Elephant","Learner's Book pages 110–112. Read the story from India.",[
      choice("u6-blind","The five friends are blind. How do they learn about the elephant?",["They use their other senses.","They look at it.","They read a book."],"They use their other senses.","🐘"),
      select("u6-tail","The elephant's tail feels like a …",["rope","wall","big strong tree","giant fan","long wiggly snake"],"rope"),
      select("u6-side","The elephant's side feels like a …",["rope","wall","big strong tree","giant fan","long wiggly snake"],"wall"),
      select("u6-ear","The elephant's ear feels like a …",["rope","wall","big strong tree","giant fan","long wiggly snake"],"giant fan"),
      select("u6-trunk","The elephant's trunk feels like a …",["rope","wall","big strong tree","giant fan","long wiggly snake"],"long wiggly snake"),
      choice("u6-apples","The elephant likes the taste of …",["apples","bananas","fish"],"apples","🍎"),
      choice("u6-help","What do the five friends do at the end?",["They help the man take care of the elephant.","They go home.","They ride the elephant."],"They help the man take care of the elephant.","🤝")
    ],"tail – rope · side – wall · leg – big strong tree · ear – giant fan · trunk – long wiggly snake. The elephant smells like a horse, has a loud voice and likes the taste of apples. All of you are right! The friends help the man take care of the elephant.",{readingId:"u6-elephant"}),
    la("New words · Unit 6 · Pictures","Learner's Book pages 101–102. Look at the picture. Write the word.",[
      pic(word("nw-u6-violin","What instrument is it? Write the word.",["violin"]),IMG("u06-violin")),
      pic(word("nw-u6-saxophone","What instrument is it? Write the word.",["saxophone"]),IMG("u06-saxophone")),
      pic(word("nw-u6-triangle","What instrument is it? Write the word.",["triangle"]),IMG("u06-triangle")),
      pic(word("nw-u6-smell","Which sense is it? Write the word.",["smell"]),IMG("u06-smell")),
      pic(word("nw-u6-taste","Which sense is it? Write the word.",["taste"]),IMG("u06-taste")),
      pic(word("nw-u6-touch","Which sense is it? Write the word.",["touch"]),IMG("u06-touch"))
    ],"violin · saxophone · triangle · smell · taste · touch."),
    la("New words · Unit 6 · Clues","Workbook page 79 and Learner's Book pages 105–107. Write the word.",[
      word("nw-u6-eyes","I see with my …",["eyes"],"👀"),
      word("nw-u6-ears","I hear with my …",["ears"],"👂"),
      word("nw-u6-hard","soft or …",["hard"],"🪨"),
      word("nw-u6-long","short or …",["long"],"📏"),
      word("nw-u6-quiet","A guitar can make loud sounds and ___ sounds.",["quiet"],"🎸")
    ],"eyes · ears · soft or hard · short or long · loud or quiet."),
    la("New words · Unit 6 · Sentences","Learner's Book pages 101–106. Write the sentence.",[
      order("nw-u6-lemon",["lemon","A","sweet","not","is"],["A lemon is not sweet"],"🍋"),
      order("nw-u6-piano",["playing","you","Are","piano","the"],["Are you playing the piano"],"🎹"),
      sentence("nw-u6-sound","Write about your favourite sound: My favourite sound is …","My favourite sound is rain.",["sound"],"🎵")
    ],"A lemon is not sweet! Are you playing the piano? My favourite sound is …"),
    la("Use it · Unit 6 · Describe and sort sounds","Learner's Book pages 105–108.",[
      choice("d-u6-sweet","Song: “Strawberries are lovely and …”",["sweet","loud","hard"],"sweet","🍓"),
      choice("d-u6-o","Which word has the short o sound?",["fox","fish","bus"],"fox","🦊"),
      choice("d-u6-log","Which word rhymes with log?",["frog","fish","leg"],"frog","🐸")
    ],"Strawberries are lovely and sweet. Short o: fox, frog, log, rock, pond. frog – log rhyme."),
    la("Think deeper · Unit 6 · Five Friends and the Elephant","Learner's Book pages 110–113.",[
      choice("d-u6-why","Why do the five friends touch the elephant?",["They can't see.","They are scared.","It is very small."],"They can't see.","✋"),
      choice("d-u6-right","Why are all the friends right?",["Each part of the elephant feels different.","The elephant is a rope.","They are all wrong."],"Each part of the elephant feels different.","🐘"),
      choice("d-u6-value","What is the value of the story?",["Everyone is included.","Saying thank you","Water is precious."],"Everyone is included.","🤝")
    ],"The friends are blind, so they use their other senses. Each part of the elephant feels different, so all of them are right. Values: Everyone is included.",{readingId:"u6-elephant"}),
    la("Use it · Unit 6 · Talk about smells","Learner's Book page 104. Smells: onion, fish, soap, mango, flowers, smoke.",[
      pic(word("d-u6-onion","What is it? Write the word.",["onion"]),IMG("u06-onion")),
      pic(word("d-u6-smoke","What is it? Write the word.",["smoke"]),IMG("u06-smoke")),
      choice("d-u6-nose","Which part of the body do you use to smell?",["my nose","my ears","my hand"],"my nose","👃"),
      choice("d-u6-likesmell","“Do you like the smell of onion?” (No)",["No, I don't.","No, I can't.","No, it isn't."],"No, I don't.","🧅")
    ],"onion · smoke. I smell with my nose (one little nose to smell what's sweet). Do you like the smell of onion? – Yes, I do. / No, I don't."),
    la("Cambridge practice · Unit 6 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u6-violin","violin",IMG("u06-violin")),
      ...copy2("cp-u6-saxophone","saxophone",IMG("u06-saxophone")),
      ...copy2("cp-u6-triangle","triangle",IMG("u06-triangle")),
      ...copy2("cp-u6-onion","onion",IMG("u06-onion"))
    ],"violin · saxophone · triangle · onion."),
    la("Cambridge practice · Unit 6 · Listen and write","Learner's Book pages 102–106. Listen and write the word.",[
      listen("cp-u6-l1","drum"),listen("cp-u6-l2","piano"),listen("cp-u6-l3","sweet")
    ],"drum · piano · sweet."),
    la("Cambridge practice · Unit 6 · Listen and fill in the blanks","Learner's Book pages 110–112. Five Friends and the Elephant. Listen. Choose a word from the box.",[
      fill("cp-u6-g1","The first friend feels the tail: “The elephant feels like a ___!”","rope"),
      fill("cp-u6-g2","The second friend feels the side: “This elephant feels like a ___!”","wall"),
      fill("cp-u6-g3","The fourth friend feels the ear: “This elephant feels like a giant ___!”","fan"),
      fill("cp-u6-g4","The fifth friend feels the trunk: “This elephant feels like a long wiggly ___!”","snake"),
      fill("cp-u6-g5","The elephant likes the taste of ___.","apples")
    ],"tail – rope · side – wall · ear – giant fan · trunk – long wiggly snake · the elephant likes the taste of apples.",{wordBank:["rope","wall","fan","snake","apples","tree","horse"],say:"The first friend feels the elephant's long, thin tail. The elephant feels like a rope! The second friend feels the elephant's side. This elephant feels like a wall! The third friend feels the elephant's leg. This elephant feels like a big strong tree! The fourth friend feels the elephant's ear. This elephant feels like a giant fan! The fifth friend feels the elephant's trunk. This elephant feels like a long wiggly snake! The elephant smells like a horse. The elephant likes the taste of apples."}),
    la("Cambridge practice · Unit 6 · Look and match","Learner's Book page 101. The five senses.",[
      match("cp-u6-m","Look and match the picture to the sense.",[{img:IMG("u06-see")},{img:IMG("u06-hear")},{img:IMG("u06-smell")},{img:IMG("u06-taste")},{img:IMG("u06-touch")}],["taste","see","touch","hear","smell"],["see","hear","smell","taste","touch"])
    ],"see · hear · smell · taste · touch."),
    la("Cambridge practice · Unit 6 · Write","Learner's Book pages 105–111.",[
      sentence("cp-u6-socks","How do socks feel? Answer with a full sentence.","It feels soft.",["soft"],"🧦"),
      letters("cp-u6-fox","x-o-f","fox"),
      fill("cp-u6-feels","Grammar: This elephant ___ like a wall!","feels")
    ],"It feels soft. · fox · This elephant feels like a wall!")
  ];
  reg("cam-s1-en-u6","Unit 6 · My five senses","Global English 1 · Unit 6 · Learner's Book pp. 100–115 · Workbook pp. 78–91",
    [["How do we use our five senses?","6.1 · Learner's Book p. 101 · Workbook p. 79",2],["What do you hear?","6.2 · Learner's Book pp. 102–103",2],["Using your five senses","6.3 · Learner's Book pp. 104–105",2],
     ["Sweet and loud","6.4 · Learner's Book pp. 106–107 · Workbook p. 84",2],["Short o","6.5 · Learner's Book pp. 108–109 · Workbook p. 87",2],["Five Friends and the Elephant","6.6 · Learner's Book pp. 110–113",1],["New words","Type the words · Unit 6",3],["Use it & think deeper","Describe · sounds · the elephant story",2],["Talk about smells","Learner's Book p. 104",1],["Cambridge practice","Starters-style practice · Unit 6",5]],
    U6_Q,[
      remember("notes-cam-s1-en-u6","Remember — Unit 6","Global English 1 · Unit 6",[
        ["Learner's Book · Unit 6 · My five senses",[
          "Five senses: see, hear, smell, taste, touch",
          "Instruments: piano, violin, drum, saxophone, triangle · Are you playing the piano? – Yes, I am. / No, I'm not.",
          "Drums: metal pot, cardboard box, plastic · Which is louder?",
          "Smells: onion, fish, soap, mango, flowers, smoke · Do you like the smell of onion? – Yes, I do. / No, I don't.",
          "Touch: soft or hard · round or flat · short or long · Key word: imagine",
          "Colours: It's red outside and white inside (apple).",
          "Tastes: sweet / not sweet · juicy / not juicy · A lemon is not sweet!",
          "Sounds: loud / quiet · high / low",
          "Short o: on, box, frog, fox, hot, log, rock, pot, pop, Bob, hop, stop, clock, tock, pond, odd",
          "Story: Five Friends and the Elephant (India) · Values: Everyone is included."
        ]],
        ["Workbook · Unit 6",[
          "I see with my eyes. I hear with my ears. I smell with my nose. I taste with my mouth. I touch with my hand.",
          "This drum is loud. This piano is big. This saxophone is long.",
          "Elephant parts: leg, trunk, side, tail, ear"
        ]],
        ["New words · Unit 6",["New words: violin, saxophone, triangle, smell, taste, touch, eyes, ears, hard, long, quiet"]]
      ]),
      ref("u6-tick","Tick, tock, hop!","Learner's Book page 109 · 6.5 · Phonics story",["u06-tick-tock-hop"],
        "1 Hi. My name is Bob. – Bob the frog hops to the pond. Hop, hop, stop. Hop, hop, stop.\n2 Hi, Fred. What's that? – It's a clock. – Bob hears an odd sound. Tick, tock. Tick, tock. He sees his friend Fred, the fox.\n3 I like that sound! – Fred hits a rock with two sticks. Tap-tap, bop! Tap-tap, bop!\n4 We like that sound! – The fish in the pond hear the sound. Flip, flop. Flip, flop.\n5 Come on, Bob! You can hop too. – Two rabbits hear the sound. Hop, hop, hop! Hop, hop, hop!\n6 Tick, tock. Hop, hop, hop! We can dance to the sound of the clock!"),
      ref("u6-elephant","Five Friends and the Elephant","Learner's Book pages 110–112 · 6.6 · A story from India",["u06-elephant-1","u06-elephant-2","u06-elephant-3"],
        "1 A man arrives with an elephant. It's the first elephant to visit this land! Five blind friends want to meet it. They can't see, but they can use their other senses to learn about the world.\n2 The five friends go to meet the elephant. – Can we meet your elephant, please? – Of course. My elephant is tame and gentle.\n3 The first friend feels the elephant's long, thin tail. – The elephant feels like a rope!\n4 The second friend feels the elephant's side. – This elephant feels like a wall!\n5 The third friend feels the elephant's leg. – This elephant feels like a big strong tree!\n6 The fourth friend feels the elephant's ear. – This elephant feels like a giant fan!\n7 The fifth friend feels the elephant's trunk. – This elephant feels like a long wiggly snake!\n8 All of you are right, my friends. My elephant has many different parts and each part feels different. Why don't you help me take care of my elephant? You can get to know the whole elephant better.\n9 The elephant smells like a horse. The elephant has a loud voice. The elephant likes the taste of apples. We like this elephant!\nSo the five friends help the man take care of the elephant. They learn many interesting things!")
    ]);

  // ═════════ UNIT 7 · Let's go! (LB pp. 118–133 · WB pp. 92–105) ═════════
  // Bỏ: bài nghe 7.1 (A school trip), Spelling (nghe), WB 7.7 (nghe). Bảng WB 7.4 tr.99 có chữ điền sẵn kiểu viết tay → không dùng.
  const U7_Q=[
    la("Learner's Book 7.1 · How do we travel around?","Learner's Book page 119. Ways to move: climb, slide, float, drive, fly.",[
      pic(choice("u7-slide","What are they doing?",["slide","climb","fly","drive"],"slide"),IMG("u07-slide")),
      pic(choice("u7-float","What are they doing?",["float","drive","fly","slide"],"float"),IMG("u07-float")),
      pic(choice("u7-fly","What is she doing?",["fly","float","climb","slide"],"fly"),IMG("u07-fly")),
      choice("u7-poem","Poem: “We can ___ in a boat.”",["float","climb","drive"],"float","🚣")
    ],"slide · float · fly. Poem: We can climb up the tower, or slide down the slide. We can float in a boat, or find a little car to drive."),
    la("Workbook 7.1 · Rides at Fun Land","Workbook page 93. Complete the sign for each ride. Words: fly, climb, float, drive, slide.",[
      select("u7-river","___ down the river!",["Fly","Climb","Float","Drive","Slide"],"Float","🌊"),
      select("u7-tower","___ up the tower!",["Fly","Climb","Float","Drive","Slide"],"Climb","🗼")
    ],"Slide down the slide! Float down the river! Drive a car! Climb up the tower! Fly in a plane!"),
    la("Learner's Book 7.2 · Take a ride in a snowmobile","Learner's Book page 120. Read about Alaska.",[
      choice("u7-skis","Snowmobiles have ___ instead of wheels.",["skis","sails","wings"],"skis","🎿"),
      choice("u7-noisy","Snowmobiles have motors, which are very …",["noisy","quiet","slow"],"noisy","🔊"),
      multi("u7-summer","In spring, summer and autumn, how do Alaskan children travel? Choose 3.",["a taxi","a seaplane","a boat","a snowmobile"],["a taxi","a seaplane","a boat"],"🛥️")
    ],"In Alaska there is lots of snow in winter. Snowmobiles have skis instead of wheels and very noisy motors. In winter, children ride a snowmobile to school. In spring, summer and autumn, they ride in a taxi, a seaplane or a boat.",{readingId:"u7-snow"}),
    la("Learner's Book 7.2 · Sort the vehicles","Learner's Book page 121. It has wheels or it doesn't have wheels?",[
      select("u7-bus","bus",["It has wheels.","It doesn't have wheels."],"It has wheels.","🚌"),
      select("u7-boat","boat",["It has wheels.","It doesn't have wheels."],"It doesn't have wheels.","⛵"),
      select("u7-snowm","snowmobile",["It has wheels.","It doesn't have wheels."],"It doesn't have wheels.","❄️"),
      choice("u7-wipers","Song “The wheels on the bus”: the wipers on the bus go …",["swish","clink","DING"],"swish","🚌")
    ],"Has wheels: bus, train, plane, motorcycle. Doesn't have wheels: boat, snowmobile. Wipers – swish! Money – clink! Bell – DING!"),
    la("Learner's Book 7.3 · Make a helicopter and a plane","Learner's Book pages 122–123. Follow the instructions.",[
      choice("u7-heli1","Make a helicopter. What do you do FIRST?",["Take some paper.","Fly your helicopter.","Attach the paper clip."],"Take some paper.","🚁"),
      choice("u7-heli2","Fold it. What do you do NEXT?",["Attach the paper clip.","Cut out a helicopter shape.","Take some paper."],"Attach the paper clip.","📎"),
      choice("u7-fold","Make a plane: ___ the piece of paper down the middle.",["Fold","Cut","Throw"],"Fold","✈️"),
      choice("u7-ting","“Marco's helicopter stayed up longer. Ting's plane flew further.” Whose plane flew further?",["Ting's","Marco's"],"Ting's","🏆")
    ],"Helicopter: Take some paper. Cut out a helicopter shape. Fold it. Attach the paper clip. Fly your helicopter. Key word: fold."),
    la("Learner's Book 7.4 · Describing things","Learner's Book page 124. Sing “My big blue boat”.",[
      choice("u7-first","Language detective: “big blue boat”. Which word comes first?",["the size word","the colour word"],"the size word","📏"),
      choice("u7-sails","“My big blue boat has two red …”",["sails","wheels","boats"],"sails","⛵"),
      choice("u7-order","Workbook page 97 · Which order? I see …",["three big red snowmobiles.","red three big snowmobiles.","big red three snowmobiles."],"three big red snowmobiles.","🔢")
    ],"Number, then size, then colour: two red sails · a big blue boat · three big red snowmobiles."),
    la("Learner's Book 7.4 · Make a mural","Learner's Book page 125. Look at the car park. Count them.",[
      pic(fill("u7-buses","How many green buses are there?","3"),IMG("u07-car-park")),
      pic(fill("u7-cars","How many red cars are there?","2"),IMG("u07-car-park"))
    ],"There are 3 green buses. There are 2 red cars."),
    la("Learner's Book 7.5 · Long e spelling ee","Learner's Book page 126. tree, teeth, knee.",[
      choice("u7-ee","Which two letters make the long e sound in tree, teeth and knee?",["ee","ea","ie"],"ee","🌳"),
      multi("u7-rhyme","Which two words rhyme? Choose 2.",["tree","knee","teeth"],["tree","knee"],"🦵"),
      choice("u7-wheel","Add ee to make the name of part of a bicycle: wh _ _ l",["wheel","whale","while"],"wheel","🚲")
    ],"ee says long e: tree, teeth, knee, wheel. tree and knee rhyme. wheel begins with wh, like When? Why? What? Where? Who?"),
    la("Learner's Book 7.5 · Questions and answers","Learner's Book page 127. Match the questions and answers.",[
      select("u7-bees","What do bees make?",["Bees make honey.","Sheep sleep in a field.","A Jeep goes BEEP BEEP."],"Bees make honey.","🐝"),
      select("u7-sheep","Where do sheep sleep?",["Bees make honey.","Sheep sleep in a field.","A Jeep goes BEEP BEEP."],"Sheep sleep in a field.","🐑"),
      select("u7-jeep","What sound does a Jeep make?",["Bees make honey.","Sheep sleep in a field.","A Jeep goes BEEP BEEP."],"A Jeep goes BEEP BEEP.","🚙"),
      choice("u7-keep","Poem “Please keep out!”: Why must Sheep, Deer, Bee and Jeep keep out?",["I am trying to sleep!","I am trying to eat!","I am trying to drive!"],"I am trying to sleep!","😴")
    ],"Bees make honey. Sheep sleep in a field. A Jeep goes BEEP BEEP. Keep out! Sheep, Deer, Bee and Jeep: I am trying to sleep!",{readingId:"u7-keepout"}),
    la("Learner's Book 7.6 · Travelling around","Learner's Book pages 128–130. Read the text. It has 3 sections with headings in blue.",[
      choice("u7-tractor","A tractor moves …",["slowly","fast","under the ground"],"slowly","🚜"),
      choice("u7-hydrofoil","You can travel on the water in a hydrofoil. The ride is …",["fast and bumpy","slow","under the city"],"fast and bumpy","🚤"),
      select("u7-tricycle","Tricycles have … wheels.",["one","two","three"],"three"),
      select("u7-unicycle","Unicycles have … wheel.",["one","two","three"],"one"),
      choice("u7-race","Special wheelchairs for races have …",["three wheels","two wheels","one wheel"],"three wheels","♿"),
      choice("u7-zorb","What is a zorb?",["a very big ball","a snowy mountain","a skateboard"],"a very big ball","⚪")
    ],"A tractor moves slowly. A hydrofoil ride is fast and bumpy. An underground train is a good way to get around in a city. Bicycles have two wheels, tricycles three, unicycles one. Race wheelchairs have three wheels. A zorb is a very big ball.",{readingId:"u7-travel"}),
    la("Learner's Book 7.6 · Values: Stay safe!","Learner's Book page 131. Match each picture to the safety rule. Make a chart.",[
      select("u7-bike","Stay safe on your bike.",["Wear a helmet!","Wear a seat belt!","Stay behind the yellow line."],"Wear a helmet!","🚲"),
      select("u7-car","Stay safe in your car.",["Wear a helmet!","Wear a seat belt!","Stay behind the yellow line."],"Wear a seat belt!","🚗"),
      select("u7-skate","skateboard",["People-powered vehicle","Motor-powered vehicle"],"People-powered vehicle","🛹"),
      select("u7-train","underground train",["People-powered vehicle","Motor-powered vehicle"],"Motor-powered vehicle","🚇")
    ],"Bike: wear a helmet! Car: wear a seat belt! Underground: stay behind the yellow line. People-powered: skateboard, bicycle. Motor-powered: underground train, tractor."),
    la("New words · Unit 7 · Pictures","Learner's Book pages 119 and 126. Look at the picture. Write the word.",[
      pic(word("nw-u7-slide","What is she doing? Write the word.",["slide"]),IMG("u07-slide")),
      pic(word("nw-u7-float","What are they doing? Write the word.",["float"]),IMG("u07-float")),
      pic(word("nw-u7-fly","What is she doing? Write the word.",["fly"]),IMG("u07-fly")),
      pic(word("nw-u7-tree","Long e (ee): what is it?",["tree"]),IMG("u07-tree")),
      pic(word("nw-u7-teeth","Long e (ee): what are they?",["teeth"]),IMG("u07-teeth")),
      pic(word("nw-u7-knee","Long e (ee): what is it?",["knee"]),IMG("u07-knee"))
    ],"slide · float · fly · tree · teeth · knee."),
    la("New words · Unit 7 · Clues","Learner's Book pages 120–130. Write the word.",[
      word("nw-u7-skis","Snowmobiles have ___ instead of wheels.",["skis"],"🎿"),
      word("nw-u7-fold","Key word: ___ the piece of paper down the middle.",["fold"],"✈️"),
      word("nw-u7-two","Bicycles have ___ wheels.",["two"],"🚲"),
      word("nw-u7-ball","A zorb is a very big …",["ball"],"⚪")
    ],"skis · fold · two · ball."),
    la("New words · Unit 7 · Sentences","Learner's Book pages 124 and 131. Write the sentence.",[
      order("nw-u7-boat",["big","My","boat","blue"],["My big blue boat"],"⛵"),
      order("nw-u7-helmet",["helmet","a","Wear"],["Wear a helmet"],"⛑️"),
      sentence("nw-u7-travel","My favourite way to travel: write a sentence. I like travelling in a …","I like travelling in a train.",["like"],"🚆")
    ],"My big blue boat. Wear a helmet! I like travelling in a train."),
    la("Use it · Unit 7 · Describing and asking","Learner's Book pages 120–127 and Workbook page 98.",[
      choice("d-u7-order","Which is in the right order?",["There is one small black car.","There is one black small car.","There is black one small car."],"There is one small black car.","🚗"),
      choice("d-u7-motor","Does a bus have a motor? (Yes)",["Yes, it does.","Yes, it is.","Yes, I can."],"Yes, it does.","🚌"),
      choice("d-u7-sleep","Long e: which word rhymes with sheep?",["sleep","ship","shop"],"sleep","🐑")
    ],"Number – size – colour: one small black car. Does a bus have a motor? – Yes, it does. sheep – sleep rhyme (ee)."),
    la("Think deeper · Unit 7 · Vehicles and safety","Learner's Book pages 120 and 131.",[
      choice("d-u7-snow","Why do Alaskan children ride a snowmobile to school in winter?",["There is lots of snow.","It is very hot.","There are no roads in summer."],"There is lots of snow.","❄️"),
      choice("d-u7-safe","Why do we wear a seat belt in the car?",["To stay safe.","To go fast.","To sleep."],"To stay safe.","🚗")
    ],"In Alaska there is lots of snow in winter, so children ride a snowmobile. When we travel, we must remember to stay safe: wear a seat belt."),
    la("Use it · Unit 7 · Words that start with wh","Learner's Book pages 126–127. The word wheel begins with wh. Many question words also begin with wh: When? Why? …",[
      word("d-u7-where","“___ do sheep sleep?” – “Sheep sleep in a field.”",["Where"],"🐑"),
      word("d-u7-what","“___ do bees make?” – “Bees make honey.”",["What"],"🐝"),
      choice("d-u7-wh","Which word begins with wh?",["wheel","sheep","teeth"],"wheel","🛞")
    ],"wh: wheel, When? Why? What? Where? Who? · Where do sheep sleep? – In a field. What do bees make? – Honey."),
    la("Cambridge practice · Unit 7 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u7-tree","tree",IMG("u07-tree")),
      ...copy2("cp-u7-teeth","teeth",IMG("u07-teeth")),
      ...copy2("cp-u7-knee","knee",IMG("u07-knee")),
      ...copy2("cp-u7-float","float",IMG("u07-float"))
    ],"tree · teeth · knee · float."),
    la("Cambridge practice · Unit 7 · Listen and write","Learner's Book pages 122–127. Listen and write the word.",[
      listen("cp-u7-l1","wheel"),listen("cp-u7-l2","sheep"),listen("cp-u7-l3","helicopter")
    ],"wheel · sheep · helicopter."),
    la("Cambridge practice · Unit 7 · Listen and fill in the blanks","Learner's Book pages 128–129. Travelling around. Listen. Choose a word from the box.",[
      fill("cp-u7-g1","You can travel on land in a ___.","tractor"),
      fill("cp-u7-g2","A tractor moves ___.","slowly"),
      fill("cp-u7-g3","You can travel on the water in a hydrofoil. The ride is fast and ___!","bumpy"),
      fill("cp-u7-g4","Bicycles have ___ wheels.","two"),
      fill("cp-u7-g5","Unicycles have ___ wheel.","one")
    ],"You can travel on land in a tractor. A tractor moves slowly. The hydrofoil ride is fast and bumpy! Bicycles have two wheels. Unicycles have one wheel.",{wordBank:["tractor","slowly","bumpy","two","one","three","boat"],say:"You can travel on land in a tractor. A tractor moves slowly. You can travel on the water in a hydrofoil. The ride is fast and bumpy! Bicycles have two wheels. Tricycles have three wheels. Unicycles have one wheel."}),
    la("Cambridge practice · Unit 7 · Look and match","Learner's Book page 119.",[
      match("cp-u7-m","Look and match the picture to the action.",[{img:IMG("u07-climb")},{img:IMG("u07-slide")},{img:IMG("u07-float")},{img:IMG("u07-drive")},{img:IMG("u07-fly")}],["fly","drive","climb","float","slide"],["climb","slide","float","drive","fly"])
    ],"climb · slide · float · drive · fly."),
    la("Cambridge practice · Unit 7 · Write","Learner's Book pages 120–127.",[
      sentence("cp-u7-bees","What do bees make? Answer with a full sentence.","Bees make honey.",["honey"],"🐝"),
      letters("cp-u7-train","n-i-r-t-a","train"),
      fill("cp-u7-in","Grammar: Where do sheep sleep? – Sheep sleep ___ a field.","in")
    ],"Bees make honey. · train · Sheep sleep in a field.")
  ];
  reg("cam-s1-en-u7","Unit 7 · Let's go!","Global English 1 · Unit 7 · Learner's Book pp. 118–133 · Workbook pp. 92–105",
    [["How do we travel around?","7.1 · Learner's Book p. 119 · Workbook p. 93",2],["Vehicles","7.2 · Learner's Book pp. 120–121",2],["Make a helicopter and a plane","7.3 · Learner's Book pp. 122–123",1],
     ["Describing things","7.4 · Learner's Book pp. 124–125 · Workbook p. 97",2],["Long e spelling ee","7.5 · Learner's Book pp. 126–127",2],["Travelling around","7.6 · Learner's Book pp. 128–131",2],["New words","Type the words · Unit 7",3],["Use it & think deeper","Describing · vehicles and safety",2],["Words with wh","Learner's Book pp. 126–127",1],["Cambridge practice","Starters-style practice · Unit 7",5]],
    U7_Q,[
      remember("notes-cam-s1-en-u7","Remember — Unit 7","Global English 1 · Unit 7",[
        ["Learner's Book · Unit 7 · Let's go!",[
          "Ways to move: climb, slide, float, drive, fly",
          "Snowmobile: skis instead of wheels, a very noisy motor (Alaska)",
          "Wheels: It has wheels (bus, train, plane, motorcycle). It doesn't have wheels (boat, snowmobile).",
          "Instructions: Take some paper. Cut out a helicopter shape. Fold it. Attach the paper clip. Fly your helicopter.",
          "Key word: fold",
          "Language detective: size word before colour word – my big blue boat · number first – two red sails",
          "Long e spelling ee: tree, teeth, knee, wheel, sheep, deer, bee, Jeep, sleep, keep, beep, three",
          "wh: wheel · When? Why? What? Where? Who?",
          "Travelling around: tractor (slow), hydrofoil (fast and bumpy), underground train · unicycle 1, bicycle 2, tricycle 3",
          "Values: Stay safe! Wear a helmet! Wear a seat belt! Stay behind the yellow line."
        ]],
        ["Workbook · Unit 7",[
          "Fun Land: Slide down the slide! Float down the river! Drive a car! Climb up the tower! Fly in a plane!",
          "Which order?: number – size – colour – vehicle · I see three big red snowmobiles."
        ]],
        ["New words · Unit 7",["New words: slide, float, fly, tree, teeth, knee, skis, fold, two, ball"]]
      ]),
      ref("u7-snow","Take a ride in a snowmobile","Learner's Book page 120 · 7.2",["u07-snowmobile"],
        "In Alaska there is lots of snow in winter. You can ride a snowmobile.\nSnowmobiles have skis instead of wheels, and the driver sits in the front.\nThey also have motors, which are very noisy.\nMany Alaskan children ride a snowmobile to get to school in winter.\nIn spring, summer and autumn, children ride in a taxi, a seaplane or in a boat."),
      ref("u7-keepout","Please keep out!","Learner's Book page 127 · 7.5 · Poem",["u07-keep-out"]),
      ref("u7-travel","Travelling around","Learner's Book pages 128–130 · 7.6",["u07-travelling-1","u07-travelling-2","u07-travelling-3"],
        "On land, on water, under the ground\nThere are many kinds of vehicles. Some travel on land. Some travel on water. Some travel under the ground.\nYou can travel on land in a tractor. A tractor moves slowly.\nYou can travel on the water in a hydrofoil. The ride is fast and bumpy!\nYou can travel under the city in an underground train. It's a good way to get around in a city.\nHow many wheels?\nVehicles have different numbers of wheels. Bicycles have two wheels. Tricycles have three wheels. Unicycles have one wheel.\nSome trucks have four wheels. Other trucks have many wheels. How many wheels are on the big white truck?\nMost wheelchairs have two big wheels and two little wheels. Special wheelchairs for races have three wheels. They go very fast.\nJust for fun\nIt's fun to move around in different ways. You can ride a skateboard in a park. You can jump over things. You can put on skis and ski down a snowy mountain. Do you like rolling down a hill? Climb inside a zorb! A zorb is a very big ball. You roll down the hill very fast.")
    ]);

  // ═════════ UNIT 8 · City places (LB pp. 134–149 · WB pp. 106–119) ═════════
  // Bỏ: bài nghe 8.1 (Paco's route), 8.4 hội thoại hai thị trấn (nghe điền từ), WB 8.7 (nghe).
  // Bài thơ "Sing a Song of People" (Lois Lenski): không chép lời, chỉ dùng ảnh trang.
  const U8_Q=[
    la("Learner's Book 8.1 · What can you see, hear and do?","Learner's Book page 135. City words: road, pavement, shops, traffic, traffic light, bus stop.",[
      pic(choice("u8-pavement","The red arrow points to the …",["pavement","road","bus stop","shops"],"pavement"),IMG("u08-pavement")),
      pic(choice("u8-light","What is it?",["a traffic light","a bus stop","a shop","a road"],"a traffic light"),IMG("u08-traffic-light")),
      pic(choice("u8-busstop","What is it?",["a bus stop","a traffic light","traffic","a pavement"],"a bus stop"),IMG("u08-bus-stop"))
    ],"pavement · traffic light · bus stop (also road, shops, traffic)."),
    la("Learner's Book 8.1 · Answer the questions","Learner's Book page 135. Clap the syllables. Read the poem.",[
      choice("u8-red","When the traffic light is red, what should the cars do?",["Stop.","Go.","Go fast."],"Stop.","🚦"),
      choice("u8-noisy","Poem: “Noisy ___ that never stops. I love the city!”",["traffic","shops","roads"],"traffic","🚗"),
      choice("u8-syll","Clap the syllables: traf-fic. How many syllables?",["2","1","3"],"2","👏")
    ],"Red: the cars stop. Roads and pavements, lots of shops, noisy traffic that never stops. traf-fic has 2 syllables."),
    la("Learner's Book 8.2 · The Traffic Light","Learner's Book page 136. Say the poem and point to the lights.",[
      choice("u8-green","Green means …",["GO.","STOP.","WAIT."],"GO.","🟢"),
      choice("u8-yellow","Yellow means …",["WAIT.","GO.","STOP."],"WAIT.","🟡")
    ],"Red means STOP. Green means GO. Yellow means WAIT, even if you're late."),
    la("Learner's Book 8.2 · What colour is the next door?","Learner's Book page 137. The first house has a red door. The second house has a yellow door. The third house has a red door. Follow the colour pattern.",[
      pic(choice("u8-eighth","What colour is the door on the eighth house?",["yellow","red","white"],"yellow"),IMG("u08-doors")),
      pic(choice("u8-seventh","What colour is the door on the seventh house?",["red","yellow","white"],"red"),IMG("u08-doors")),
      pic(choice("u8-ninth","City flowers: what colour is the ninth flower?",["purple","red","yellow"],"purple"),IMG("u08-flowers"))
    ],"Doors: red, yellow, red, yellow … so the 7th is red and the 8th is yellow. Flowers: red, yellow, purple, red, yellow, purple … so the 9th is purple."),
    la("Workbook 8.2 · Patterns","Workbook page 109. Look at the tall and short trees along a city street. What is next?",[
      pic(choice("u8-tree8","Is the eighth tree tall or short?",["short","tall"],"short"),IMG("u08-wb-trees")),
      pic(choice("u8-tree10","Is the tenth tree tall or short?",["tall","short"],"tall"),IMG("u08-wb-trees"))
    ],"Pattern: tall, short, short, tall, short, short, tall → 8th short, 9th short, 10th tall."),
    la("Learner's Book 8.3 · City living","Learner's Book page 138. Read “I like living in a city”.",[
      choice("u8-gardens","Some buildings have ___ on top!",["gardens","ponds","buses"],"gardens","🏢"),
      choice("u8-seller","The park has flowers, a pond, and an …",["ice-cream seller","elephant","underground train"],"ice-cream seller","🍦"),
      choice("u8-bin","Don't forget to put your litter in a …",["bin","pond","park"],"bin","🗑️")
    ],"There are tall buildings and short buildings. Some buildings have gardens on top! The park has flowers, a pond and an ice-cream seller. We all need to keep our city clean: put your litter in a bin!",{readingId:"u8-city"}),
    la("Learner's Book 8.3 · Where can I …?","Learner's Book page 139. Places: a park, a bakery, a library, a zoo.",[
      select("u8-bread","Where can I buy bread?",["Go to the bakery.","Go to the library.","Go to the zoo.","Go to the park."],"Go to the bakery.","🍞"),
      select("u8-elephant","Where can I see an elephant?",["Go to the bakery.","Go to the library.","Go to the zoo.","Go to the park."],"Go to the zoo.","🐘"),
      select("u8-slide","Where can I play on a slide?",["Go to the bakery.","Go to the library.","Go to the zoo.","Go to the park."],"Go to the park.","🛝"),
      choice("u8-here","“Here you are.” What do you say?",["Thank you!","Big!","What flavour?"],"Thank you!","🍨")
    ],"Read a book: library. Buy bread: bakery. See an elephant: zoo. Play on a slide: park. Can I have an ice-cream, please? – Sure! What flavour? … Big or small? – Big! – Here you are. – Thank you!"),
    la("Workbook 8.3 · City places","Workbook page 110. Write the letters in the correct order.",[
      fill("u8-prak","p r a k","park","🌳"),
      fill("u8-droa","d r o a","road","🛣️")
    ],"prak → park · droa → road · ozo → zoo."),
    la("Learner's Book 8.4 · This or these?","Learner's Book pages 140–141. This town has a library. That town has a bakery.",[
      choice("u8-where","“That town has a bakery.” – “Where is it?”",["Next to the school.","It's a bakery.","Yes, it is."],"Next to the school.","🥐"),
      choice("u8-this","Language detective: we say this for …",["one thing","more than one thing"],"one thing","☝️"),
      pic(choice("u8-bike","Workbook page 112: What is this?",["This is a bike.","These are bikes."],"This is a bike."),IMG("u08-wb-bike")),
      choice("u8-zebras","Workbook page 113: ___ zebras.",["These are","This is"],"These are","🦓")
    ],"This is a bike (one). These are zebras (more than one). This town / that town: That town has a bakery. Where is it? – Next to the school."),
    la("Learner's Book 8.5 · -y endings","Learner's Book page 142. 1 syllable: the -y sounds like long i (my, try). 2 syllables or more: the -y sounds like long e (city, pretty).",[
      select("u8-cry","cry",["long i","long e"],"long i","😢"),
      select("u8-baby","baby",["long i","long e"],"long e","👶"),
      choice("u8-sky","The ___ is blue today.",["sky","baby","city"],"sky","☁️"),
      choice("u8-happy","I'm not sad. I'm …!",["happy","carry","cry"],"happy","😀")
    ],"Long i (1 syllable): my, try, cry, fly, sky. Long e (2 syllables): city, pretty, baby, carry, happy."),
    la("Learner's Book 8.5 · Opposites","Learner's Book page 143. These words are opposites: dirty – clean, noisy – quiet.",[
      choice("u8-big","What is the opposite of big?",["small","tall","clean"],"small","🐘"),
      choice("u8-stop","The opposite of stop is …",["go","no","sad"],"go","🛑"),
      choice("u8-new","The opposite of new is …",["old","cold","dry"],"old","🆕")
    ],"Opposites: yes – no, stop – go, good – bad, happy – sad, hot – cold, new – old, wet – dry, hello – goodbye, big – small."),
    la("Learner's Book 8.6 · Sing a Song of People","Learner's Book pages 144–146. This poem was written by an American writer, Lois Lenski. Reading tip: British English and American English.",[
      select("u8-sidewalk","sidewalk (American English) = … (British English)",["pavement","underground train","shops","lifts"],"pavement"),
      select("u8-subway","subway =",["pavement","underground train","shops","lifts"],"underground train"),
      select("u8-elevators","elevators =",["pavement","underground train","shops","lifts"],"lifts"),
      choice("u8-us","Workbook page 116: “People on the sidewalk, People on the bus; People passing, passing, In back and front of …”",["us","you","go"],"us","🎶")
    ],"sidewalk = pavement · subway = underground train · stores = shops · elevators = lifts. The last words rhyme: bus – us.",{readingId:"u8-people"}),
    la("Workbook 8.6 · Where is the goose?","Workbook page 117. Look at each picture. Words: in, next to, on.",[
      pic(choice("u8-goose-bus","The goose is ___ the bus.",["in","on","next to"],"in"),IMG("u08-wb-goose-bus")),
      pic(choice("u8-goose-table","The goose is ___ the table.",["on","in","next to"],"on"),IMG("u08-wb-goose-table"))
    ],"The goose is in the bus. The goose is on the table."),
    la("New words · Unit 8 · Pictures","Learner's Book pages 135 and 139. Look at the picture. Write the word.",[
      pic(word("nw-u8-pavement","The red arrow points to the …",["pavement","sidewalk"]),IMG("u08-pavement")),
      pic(word("nw-u8-light","What is it? Write the words.",["traffic light","traffic lights"]),IMG("u08-traffic-light")),
      pic(word("nw-u8-busstop","What is it? Write the words.",["bus stop"]),IMG("u08-bus-stop")),
      pic(word("nw-u8-park","What place is it? Write the word.",["park"]),IMG("u08-park")),
      pic(word("nw-u8-library","What place is it? Write the word.",["library"]),IMG("u08-library")),
      pic(word("nw-u8-zoo","What place is it? Write the word.",["zoo"]),IMG("u08-zoo"))
    ],"pavement (American English: sidewalk) · traffic light · bus stop · park · library · zoo."),
    la("New words · Unit 8 · Clues","Workbook page 111 (mystery words) and Learner's Book page 143 (opposites). Write the word.",[
      word("nw-u8-bin","Put your litter in this.",["bin"],"🗑️"),
      word("nw-u8-pond","You can find this in a park. Fish live in it.",["pond"],"🐟"),
      word("nw-u8-buildings","These can be tall or short. They have windows and doors.",["buildings"],"🏢"),
      word("nw-u8-dirty","The opposite of clean is …",["dirty"],"🧹"),
      word("nw-u8-quiet","The opposite of noisy is …",["quiet"],"🤫")
    ],"bin · pond · buildings · dirty – clean · noisy – quiet."),
    la("New words · Unit 8 · Sentences","Learner's Book pages 139–141. Write the sentence.",[
      order("nw-u8-city",["is","This","city","my"],["This is my city"],"🏙️"),
      order("nw-u8-icecream",["an","Can","have","I","ice-cream","please"],["Can I have an ice-cream please","Can I have an ice cream please"],"🍦"),
      sentence("nw-u8-see","What can you see in a city? Write a sentence: I can see …","I can see shops.",["see"],"👀")
    ],"This is my city. Can I have an ice-cream, please? I can see …"),
    la("Use it · Unit 8 · this / these and -y","Workbook page 113 and Learner's Book page 142.",[
      choice("d-u8-buses","___ buses.",["These are","This is"],"These are","🚌"),
      choice("d-u8-car","___ a car.",["This is","These are"],"This is","🚗"),
      choice("d-u8-fly","fly has 1 syllable. The -y sounds like long …",["i","e"],"i","🦸")
    ],"More than one: These are buses. One: This is a car. 1 syllable (fly, my, sky): -y sounds like long i."),
    la("Think deeper · Unit 8 · City life","Learner's Book pages 136–147.",[
      choice("d-u8-litter","Why do we put our litter in a bin?",["We all need to keep our city clean.","The bin is pretty.","To feed the fish."],"We all need to keep our city clean.","🗑️"),
      choice("d-u8-light","When is it important to watch the traffic light?",["when you cross the road","when you eat ice-cream","when you read a book"],"when you cross the road","🚦"),
      choice("d-u8-umbrella","Poem: when do people have umbrellas?",["When it rains and pours.","When it is sunny.","When they ride taxis."],"When it rains and pours.","☂️"),
      choice("d-u8-value","Some people like living in a big city. Some like living on a farm. What does the book say?",["We like different things – and that's great!","Everyone must live in a city.","Farms are bad."],"We like different things – and that's great!","🏡")
    ],"Keep our city clean: put litter in a bin. Watch the traffic light when you cross the road. People with umbrellas when it rains and pours. Values: We like different things – and that's great!",{readingId:"u8-city"}),
    la("Cambridge practice · Unit 8 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u8-park","park",IMG("u08-park")),
      ...copy2("cp-u8-library","library",IMG("u08-library")),
      ...copy2("cp-u8-zoo","zoo",IMG("u08-zoo")),
      ...copy2("cp-u8-busstop","bus stop",IMG("u08-bus-stop"))
    ],"park · library · zoo · bus stop."),
    la("Cambridge practice · Unit 8 · Listen and write","Learner's Book page 135. Listen and write the word.",[
      listen("cp-u8-l1","traffic"),listen("cp-u8-l2","shops"),listen("cp-u8-l3","road")
    ],"traffic · shops · road."),
    la("Cambridge practice · Unit 8 · Listen and fill in the blanks","Learner's Book page 138. I like living in a city. Listen. Choose a word from the box.",[
      fill("cp-u8-g1","There are ___ buildings and short buildings.","tall"),
      fill("cp-u8-g2","Some buildings have ___ on top!","gardens"),
      fill("cp-u8-g3","It has flowers, a ___, and an ice-cream seller!","pond"),
      fill("cp-u8-g4","We all need to keep our city ___.","clean"),
      fill("cp-u8-g5","Don't forget to put your litter in a ___!","bin")
    ],"There are tall buildings and short buildings. Some buildings have gardens on top! It has flowers, a pond, and an ice-cream seller! We all need to keep our city clean. Don't forget to put your litter in a bin!",{wordBank:["tall","gardens","pond","clean","bin","dirty","park"],say:"I live in a city. It's a great place to live. There are tall buildings and short buildings. Some buildings have gardens on top! There's a park in my city. It's very pretty. It has flowers, a pond, and an ice-cream seller! I like eating ice-cream in the park. Sometimes parks and cities get dirty. We all need to keep our city clean. Don't forget to put your litter in a bin!"}),
    la("Cambridge practice · Unit 8 · Look and match","Learner's Book pages 135 and 139.",[
      match("cp-u8-m","Look and match the picture to the words.",[{img:IMG("u08-park")},{img:IMG("u08-library")},{img:IMG("u08-zoo")},{img:IMG("u08-traffic-light")},{img:IMG("u08-bus-stop")}],["a zoo","a bus stop","a park","a traffic light","a library"],["a park","a library","a zoo","a traffic light","a bus stop"])
    ],"a park · a library · a zoo · a traffic light · a bus stop."),
    la("Cambridge practice · Unit 8 · Write","Learner's Book pages 139–140.",[
      sentence("cp-u8-book","Where can I read a book? Answer with a full sentence.","Go to the library.",["library"],"📚"),
      letters("cp-u8-bakery","y-k-a-r-e-b","bakery"),
      fill("cp-u8-has","Grammar: This town has a library. That town ___ a bakery.","has")
    ],"Go to the library. · bakery · That town has a bakery.")
  ];
  reg("cam-s1-en-u8","Unit 8 · City places","Global English 1 · Unit 8 · Learner's Book pp. 134–149 · Workbook pp. 106–119",
    [["What can you see, hear and do?","8.1 · Learner's Book p. 135",2],["Around the city","8.2 · Learner's Book pp. 136–137 · Workbook p. 109",3],["City living","8.3 · Learner's Book pp. 138–139 · Workbook p. 110",3],
     ["This or these?","8.4 · Learner's Book pp. 140–141 · Workbook pp. 112–113",1],["-y endings","8.5 · Learner's Book pp. 142–143",2],["Sing a Song of People","8.6 · Learner's Book pp. 144–147 · Workbook pp. 116–117",2],["New words","Type the words · Unit 8",3],["Use it & think deeper","this / these · -y · city life",2],["Cambridge practice","Starters-style practice · Unit 8",5]],
    U8_Q,[
      remember("notes-cam-s1-en-u8","Remember — Unit 8","Global English 1 · Unit 8",[
        ["Learner's Book · Unit 8 · City places",[
          "City words: road, pavement, shops, traffic, traffic light, bus stop",
          "Traffic light: Red means STOP. Green means GO. Yellow means WAIT.",
          "Ordinals: 1st first, 2nd second, 3rd third … 8th eighth, 9th ninth, 10th tenth · colour patterns",
          "Places: a park, a bakery, a library, a zoo · Where can I read a book? – Go to the library.",
          "Polite requests: Can I have an ice-cream, please? – Here you are. – Thank you! · Key word: choose",
          "Grammar: this (one thing) · these (more than one) · this town / that town",
          "-y endings: 1 syllable → long i (my, try, cry, fly, sky) · 2 syllables → long e (city, pretty, baby, carry, happy)",
          "Opposites: dirty – clean, noisy – quiet, big – small, stop – go, happy – sad, new – old, hello – goodbye",
          "British / American English: pavement – sidewalk, underground train – subway, shops – stores, lifts – elevators",
          "Values: We like different things – and that's great!"
        ]],
        ["Workbook · Unit 8",[
          "Patterns: tall, short, short, tall … · red and blue cars",
          "This is a bike. These are bikes. This is a ball. These are zebras.",
          "Where is the goose?: in, next to, on"
        ]],
        ["New words · Unit 8",["New words: pavement (sidewalk), traffic light, bus stop, park, library, zoo, bin, pond, buildings, dirty, quiet"]]
      ]),
      ref("u8-city","I like living in a city","Learner's Book page 138 · 8.3",["u08-city-living"],
        "I live in a city. It's a great place to live.\nThere are tall buildings and short buildings. Some buildings have gardens on top!\nThere's a park in my city. It's very pretty. It has flowers, a pond, and an ice-cream seller! I like eating ice-cream in the park.\nSometimes parks and cities get dirty. We all need to keep our city clean. Don't forget to put your litter in a bin!"),
      ref("u8-people","Sing a Song of People","Learner's Book pages 144–146 · 8.6 · Poem by Lois Lenski",["u08-song-people-1","u08-song-people-2","u08-song-people-3"])
    ]);

  // ═════════ UNIT 9 · Wonderful water (LB pp. 150–165 · WB pp. 120–133) ═════════
  // Bỏ: bài nghe 9.1 (ngày mưa), Spelling (nghe), WB 9.7 (nghe), board game Check your progress 3.
  const U9_Q=[
    la("Learner's Book 9.1 · Why is water important?","Learner's Book page 151. Weather words: cloudy, windy, rainy, sunny, hot, cold.",[
      pic(choice("u9-windy","What's the weather like?",["windy","cloudy","sunny","rainy"],"windy"),IMG("u09-windy")),
      pic(choice("u9-sunny","What's the weather like?",["sunny","rainy","cold","windy"],"sunny"),IMG("u09-sunny")),
      pic(choice("u9-cold","What's the weather like?",["cold","hot","sunny","cloudy"],"cold"),IMG("u09-cold"))
    ],"windy · sunny · cold."),
    la("Learner's Book 9.1 · What's the weather like?","Learner's Book page 151. Look at the picture and sentence. What word is missing?",[
      pic(choice("u9-hot","It is hot and …",["sunny","snowy","cold"],"sunny"),IMG("u09-hot-photo")),
      pic(choice("u9-snowy","It is snowy and …",["cold","hot","sunny"],"cold"),IMG("u09-snowy-photo")),
      choice("u9-sun","Poem: “Today it is rainy, we can't see the …”",["sun","rain","snow"],"sun","☀️"),
      fill("u9-ydniw","Workbook page 121: write the letters in the correct order: y d n i w","windy","🌬️")
    ],"It is hot and sunny. It is snowy and cold. Today it is rainy, we can't see the sun. It's cloudy and windy, let's go have some fun! ydniw → windy."),
    la("Learner's Book 9.2 · Day by day","Learner's Book page 152. A girl and her mother are talking. Things for rain: boots, raincoat, umbrella.",[
      choice("u9-boots","“Don't forget your boots!” – “…”",["Yes, Mum!","No, I'm not.","Hooray!"],"Yes, Mum!","👢"),
      choice("u9-me","“Rain on the green grass, rain on the tree, rain on the houses, but not on …!”",["me","you","the tree"],"me","☔"),
      choice("u9-sunhat","Workbook page 122: It is sunny. The girl needs a …",["sun hat","umbrella","scarf and gloves"],"sun hat","👒")
    ],"Don't forget your boots! – Yes, Mum! When it is raining, you need an umbrella; when it is sunny, a sun hat; when it is cold, a scarf and gloves."),
    la("Learner's Book 9.2 · Days of the week","Learner's Book page 153. Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",[
      choice("u9-after","Which day comes after Friday?",["Saturday","Thursday","Sunday"],"Saturday","📅"),
      select("u9-wake","I wake up and get dressed …",["in the morning","in the afternoon","at night"],"in the morning","🌅"),
      select("u9-play","I do maths at school and play with my friends …",["in the morning","in the afternoon","at night"],"in the afternoon","🌤️"),
      select("u9-sleep","I eat dinner and go to sleep …",["in the morning","in the afternoon","at night"],"at night","🌙")
    ],"Friday, Saturday, Sunday. In the morning, I wake up and get dressed. In the afternoon, I do maths at school and play with my friends. At night, I eat dinner and go to sleep."),
    la("Learner's Book 9.3 · Facts about water","Learner's Book page 154. Read “We all need water”.",[
      choice("u9-plants","Plants need water to …",["grow","drink","swim"],"grow","🌱"),
      choice("u9-comes","Water comes from …",["rain and snow","the sun","the land"],"rain and snow","🌧️"),
      choice("u9-norain","When there is no rain, the land becomes …",["dry and brown","green","wet"],"dry and brown","🏜️")
    ],"All living things need water. Plants need water to grow. Animals and people need water to drink. Water comes from rain and snow. No rain: the land becomes dry and brown. Rain: the land becomes green again.",{readingId:"u9-water"}),
    la("Learner's Book 9.3 · Animals that live in water","Learner's Book page 155. frog, crocodile, hen, turtle, fish, elephant, whale. Key word: look up.",[
      multi("u9-live","Which animals live in water? Choose 3.",["crocodile","fish","whale","hen","elephant"],["crocodile","fish","whale"],"🐊"),
      choice("u9-lookup","You can ___ the English words for the animals in a dictionary.",["look up","look at","look for"],"look up","📖"),
      multi("u9-living","Workbook page 124: Which are the living things? Choose 3.",["turtle","apple tree","rabbit","rock","boots"],["turtle","apple tree","rabbit"],"🐢")
    ],"Animals that live in water: frog, crocodile, turtle, fish, whale (not hen, elephant). Key word: look up (in a dictionary). Living things: turtle, apple tree, rabbit."),
    la("Learner's Book 9.4 · Things that float","Learner's Book page 156. Some things float. Some things don't. Look at the picture.",[
      pic(choice("u9-boat","Does the paper boat float?",["Yes, it does.","No, it doesn't."],"Yes, it does."),IMG("u09-float-bowl")),
      pic(choice("u9-pear","Does the pear float?",["No, it doesn't.","Yes, it does."],"No, it doesn't."),IMG("u09-float-bowl")),
      choice("u9-doesnt","Language detective: does + ___ = doesn't",["not","no","it"],"not","🔤"),
      choice("u9-scream","Song: “If you see a crocodile, don't forget to …!”",["scream","shiver","laugh"],"scream","🐊")
    ],"The apple floats. The paper boat floats. The pear doesn't float. does + not = doesn't. Crocodile – scream! Polar bear – shiver! Spider – laugh!"),
    la("Learner's Book 9.5 · Long a spellings ai and ay","Learner's Book page 158. Write ai in the middle of a word. Write ay at the end of a word.",[
      choice("u9-ai","Which word has ai in the middle?",["rain","day","play"],"rain","🌧️"),
      pic(fill("u9-paint","b  Let's p _ _ nt a sn _ _ l. Write the first word.","paint"),IMG("u09-mystery")),
      pic(fill("u9-train","c  Let's pl _ _ with the tr _ _ n. Write the last word.","train"),IMG("u09-mystery"))
    ],"ai in the middle: rain, paint, snail, train, wait. ay at the end: day, play, say, stay, away. It's a rainy day. Let's paint a snail. Let's play with the train."),
    la("Learner's Book 9.5 · Please stay and play","Learner's Book page 159. Read the story.",[
      choice("u9-with","At the start, Little Snail is playing with …",["the frogs and the ducks","the big snails","the toad"],"the frogs and the ducks","🐌"),
      choice("u9-stay","Who stays and plays all day?",["the big snails","the little frogs","the white ducks"],"the big snails","🐌"),
      choice("u9-hooray","What does Little Snail say at the end?",["Hooray!","Goodbye!","Sorry!"],"Hooray!","🎉")
    ],"The frogs and the ducks say: Sorry, Little Snail. We need to go away. The big snails say: Sure, Little Snail. We can play all day. Hooray!",{readingId:"u9-snail"}),
    la("Learner's Book 9.6 · The Song of the Toad","Learner's Book pages 160–162. Reading tip: a folktale is a story that has been told for many years.",[
      choice("u9-vietnam","This folktale is from …",["Vietnam","India","China"],"Vietnam","🌏"),
      choice("u9-why","Why does Toad go to the Emperor?",["to ask for rain","to sing a song","to eat food"],"to ask for rain","🐸"),
      choice("u9-buzz","Who says “Buzz, buzz.”?",["the Bees","the Rooster","the Tiger"],"the Bees","🐝"),
      choice("u9-lap","Where does Toad sit?",["on the Emperor's lap","on a rock","in the river"],"on the Emperor's lap","👑"),
      choice("u9-roar","Who says “ROAR!” and makes the Guards go away?",["the Tiger","the Rooster","Toad"],"the Tiger","🐯"),
      choice("u9-sing","The Emperor says: “Toad, you can ___ when you need rain.”",["sing","come back","jump"],"sing","🎵"),
      choice("u9-farmers","When farmers hear the song of the toad, they know that …",["rain will come soon.","the river is dry.","the Emperor is coming."],"rain will come soon.","👨‍🌾")
    ],"The mud, the river and the flowers are dry. Toad goes to the Emperor in the castle to ask for rain. The Bees, the Rooster and the Tiger make the Guards go away. Toad sits on the Emperor's lap. The Emperor sends rain and says: Toad, you can sing when you need rain. Now farmers are happy when they hear the toad: rain will come soon.",{readingId:"u9-toad"}),
    la("Learner's Book 9.6 · Real or make-believe?","Learner's Book page 163 and Workbook page 130. In a folktale, some things are real. Many things are make-believe.",[
      select("u9-talk","Toads can talk to emperors.",["real","make-believe"],"make-believe","🐸"),
      select("u9-need","Animals need water to live.",["real","make-believe"],"real","💧"),
      pic(choice("u9-first","Workbook page 130: What happens FIRST in the story?",["It is very dry. The plants and the animals need water.","Toad asks the Emperor to send rain.","The Emperor sends rain to the earth."],"It is very dry. The plants and the animals need water."),IMG("u09-wb-toad-order")),
      pic(choice("u9-next","Toad and his friends go to the Emperor in the castle. What happens NEXT?",["Toad asks the Emperor to send rain.","Now Toad sings when the earth is dry.","It is very dry."],"Toad asks the Emperor to send rain."),IMG("u09-wb-toad-order"))
    ],"Real: toads sometimes croak before it rains; animals need water to live; without rain, the earth is dry. Make-believe: toads can talk to emperors; an emperor can make it rain. Order: very dry → go to the castle → ask for rain → the Emperor sends rain → Toad sings when the earth is dry."),
    la("New words · Unit 9 · Pictures","Learner's Book pages 151–152. Look at the picture. Write the word.",[
      pic(word("nw-u9-windy","What's the weather like? Write the word.",["windy"]),IMG("u09-windy")),
      pic(word("nw-u9-sunny","What's the weather like? Write the word.",["sunny"]),IMG("u09-sunny")),
      pic(word("nw-u9-cold","What's the weather like? Write the word.",["cold"]),IMG("u09-cold")),
      pic(word("nw-u9-boots","Don't forget your …",["boots"]),IMG("u09-boots")),
      pic(word("nw-u9-raincoat","What is it? Write the word.",["raincoat"]),IMG("u09-raincoat")),
      pic(word("nw-u9-umbrella","What is it? Write the word.",["umbrella"]),IMG("u09-umbrella"))
    ],"windy · sunny · cold · boots · raincoat · umbrella."),
    la("New words · Unit 9 · Clues","Learner's Book pages 153–158. Write the word.",[
      word("nw-u9-tuesday","Days of the week: Monday, ___, Wednesday",["Tuesday"],"📅"),
      word("nw-u9-saturday","Days of the week: Friday, ___, Sunday",["Saturday"],"📅"),
      word("nw-u9-lookup","Key word: ___ the English words for the animals in a dictionary.",["look up"],"📖"),
      word("nw-u9-rain","Long a (ai): “___, ___, go away. Come again some other day.”",["rain"],"🌧️")
    ],"Tuesday · Saturday · look up · rain."),
    la("New words · Unit 9 · Sentences","Learner's Book pages 152–156. Write the sentence.",[
      order("nw-u9-pear",["float","pear","The","doesn't"],["The pear doesn't float","The pear doesnt float","The pear does not float"],"🍐"),
      order("nw-u9-boots2",["Don't","boots","forget","your"],["Don't forget your boots","Dont forget your boots","Do not forget your boots"],"👢"),
      sentence("nw-u9-plants","Why do plants need water? Write a sentence.","Plants need water to grow.",["grow"],"🌱")
    ],"The pear doesn't float. Don't forget your boots! Plants need water to grow."),
    la("Use it · Unit 9 · does / doesn't and ai / ay","Learner's Book pages 156–158.",[
      choice("d-u9-clip","Does the paper clip float? (No)",["No, it doesn't.","No, it isn't.","No, I don't."],"No, it doesn't.","📎"),
      choice("d-u9-apple","The apple ___.",["floats","float"],"floats","🍎"),
      select("d-u9-snail","snail: ai or ay?",["ai","ay"],"ai","🐌"),
      select("d-u9-play","play: ai or ay?",["ai","ay"],"ay","🎈")
    ],"Does the paper clip float? – No, it doesn't. The apple floats. ai in the middle (snail), ay at the end (play)."),
    la("Think deeper · Unit 9 · The Song of the Toad","Learner's Book pages 160–163.",[
      choice("d-u9-farmers","How do the farmers feel when they hear the song of the toad?",["happy","angry","scared"],"happy","👨‍🌾"),
      choice("d-u9-croak","The folktale answers a question: why do toads croak before it rains?",["When the Emperor hears Toad's song, he sends rain.","Toads like to sing at night.","Toads are scared of rain."],"When the Emperor hears Toad's song, he sends rain.","🐸"),
      choice("d-u9-value","What is the value of this unit?",["Water is precious.","Saying thank you","Be a good sport!"],"Water is precious.","💧")
    ],"The farmers are happy: they know rain will come soon. The Emperor says: When I hear your song, I will send the rain. Values: Water is precious. Don't waste water.",{readingId:"u9-toad"}),
    la("Cambridge practice · Unit 9 · Vocabulary Write","Vocabulary Write. 1st try: look and copy. 2nd try: listen and write it again.",[
      ...copy2("cp-u9-umbrella","umbrella",IMG("u09-umbrella")),
      ...copy2("cp-u9-raincoat","raincoat",IMG("u09-raincoat")),
      ...copy2("cp-u9-windy","windy",IMG("u09-windy")),
      ...copy2("cp-u9-sunny","sunny",IMG("u09-sunny"))
    ],"umbrella · raincoat · windy · sunny."),
    la("Cambridge practice · Unit 9 · Listen and write","Learner's Book pages 151–153. Listen and write the word.",[
      listen("cp-u9-l1","Thursday"),listen("cp-u9-l2","rainy"),listen("cp-u9-l3","cloudy")
    ],"Thursday · rainy · cloudy."),
    la("Cambridge practice · Unit 9 · Listen and fill in the blanks","Learner's Book pages 160–162. The Song of the Toad. Listen. Choose a word from the box.",[
      fill("cp-u9-g1","The mud is ___. There is no food to eat. We need water.","dry"),
      fill("cp-u9-g2","The ___ is dry. There is no water to drink. We need water.","river"),
      fill("cp-u9-g3","The ___ are dry. We need flowers to live. We need water.","flowers"),
      fill("cp-u9-g4","Let's go to the Emperor in the ___. Let's ask the Emperor for rain.","castle"),
      fill("cp-u9-g5","Toad, you can ___ when you need rain. When I hear your song, I will send the rain.","sing"),
      fill("cp-u9-g6","So now, when farmers hear the song of the toad, they are ___. They know that rain will come soon.","happy")
    ],"The mud is dry. The river is dry. The flowers are dry. Let's go to the Emperor in the castle. Toad, you can sing when you need rain. When farmers hear the song of the toad, they are happy.",{wordBank:["dry","river","flowers","castle","sing","happy","tiger","snow"],say:"The mud is dry. There is no food to eat. We need water. The river is dry. There is no water to drink. We need water. The flowers are dry. We need flowers to live. We need water. Let's go to the Emperor in the castle. Let's ask the Emperor for rain. Toad, you can sing when you need rain. When I hear your song, I will send the rain. So now, when farmers hear the song of the toad, they are happy. They know that rain will come soon."}),
    la("Cambridge practice · Unit 9 · Read and choose a word from the box","Learner's Book page 154. We all need water. Look at the pictures in the box. Write the right word in each gap. Example: All living things need water.",[
      fill("cp-u9-p1","___ need water to grow.","Plants"),
      fill("cp-u9-p2","___ need water to drink.","Animals"),
      fill("cp-u9-p3","___ need water to drink too.","People"),
      fill("cp-u9-p4","Water comes from ___ and snow.","rain"),
      fill("cp-u9-p5","When there is no rain, the land becomes ___ and brown.","dry")
    ],"All living things need water. Plants need water to grow. Animals need water to drink. People need water to drink too. Water comes from rain and snow. When there is no rain, the land becomes dry and brown.",{wordBank:["Plants","Animals","People","rain","dry","sun"],wordBankImages:{Plants:IMG("u09-plants"),Animals:IMG("u09-animals"),People:IMG("u09-people"),rain:IMG("u09-rainy"),dry:IMG("u09-dry"),sun:IMG("u09-sunny")}}),
    la("Cambridge practice · Unit 9 · Listen and match","Learner's Book page 153. Listen. Match each picture to the words.",[
      match("cp-u9-m","Listen and match.",[{img:IMG("u09-wake-up")},{img:IMG("u09-get-dressed")},{img:IMG("u09-do-maths")},{img:IMG("u09-play-friends")},{img:IMG("u09-eat-dinner")},{img:IMG("u09-go-to-sleep")}],["eat dinner","play with my friends","wake up","go to sleep","do maths at school","get dressed"],["wake up","get dressed","do maths at school","play with my friends","eat dinner","go to sleep"])
    ],"In the morning: wake up, get dressed. In the afternoon: do maths at school, play with my friends. At night: eat dinner, go to sleep.",{say:"In the morning, I wake up and get dressed. In the afternoon, I do maths at school and play with my friends. At night, I eat dinner and go to sleep."}),
    la("Cambridge practice · Unit 9 · Look and write","Workbook page 122 and Learner's Book pages 153 and 158.",[
      pic(fill("cp-u9-umb","Look and write: It is raining. The girl needs an ___.","umbrella"),IMG("u09-wb-raining")),
      fill("cp-u9-sun","Write the missing day: Thursday, Friday, Saturday, ___","Sunday","📅"),
      pic(sentence("cp-u9-mon","What do you do on Monday? Answer with a full sentence.","On Monday, I read a book.",["monday read book"]),IMG("u09-monday")),
      letters("cp-u9-snail","l-i-a-n-s","snail"),
      fill("cp-u9-do","Grammar: What ___ you do on Tuesday? – On Tuesday, I sing a song.","do")
    ],"It is raining. The girl needs an umbrella. · Sunday · On Monday, I read a book. · snail · What do you do on Tuesday?")
  ];
  reg("cam-s1-en-u9","Unit 9 · Wonderful water","Global English 1 · Unit 9 · Learner's Book pp. 150–165 · Workbook pp. 120–133",
    [["Why is water important?","9.1 · Learner's Book p. 151 · Workbook p. 121",2],["Day by day","9.2 · Learner's Book pp. 152–153 · Workbook p. 122",2],["Facts about water","9.3 · Learner's Book pp. 154–155 · Workbook p. 124",2],
     ["Things that float","9.4 · Learner's Book pp. 156–157",1],["Long a spellings ai and ay","9.5 · Learner's Book pp. 158–159",2],["The Song of the Toad","9.6 · Learner's Book pp. 160–163 · Workbook p. 130",2],["New words","Type the words · Unit 9",3],["Use it & think deeper","does / doesn't · ai / ay · The Song of the Toad",2],["Cambridge practice","Starters-style practice · Unit 9",6]],
    U9_Q,[
      remember("notes-cam-s1-en-u9","Remember — Unit 9","Global English 1 · Unit 9",[
        ["Learner's Book · Unit 9 · Wonderful water",[
          "Weather: cloudy, windy, rainy, sunny, hot, cold, snowy · What's the weather like? – It is hot and sunny.",
          "Rain things: boots, raincoat, umbrella · Don't forget your boots! – Yes, Mum!",
          "Days of the week: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",
          "Time of day: in the morning, in the afternoon, at night · In the morning, I wake up and get dressed.",
          "Water: All living things need water. Plants need water to grow. Animals and people need water to drink.",
          "Animals in water: frog, crocodile, turtle, fish, whale · Key word: look up",
          "Float: Does it float? – Yes, it does. / No, it doesn't. · does + not = doesn't",
          "Long a: ai in the middle (rain, paint, snail, train, wait) · ay at the end (day, play, say, stay, away)",
          "Folktale: The Song of the Toad (Vietnam) · real or make-believe?",
          "Values: Water is precious. Don't waste water."
        ]],
        ["Workbook · Unit 9",[
          "Raining → umbrella · sunny → sun hat · cold → scarf and gloves",
          "Living things: turtle, apple tree, rabbit (not rock, boots)",
          "Floats / doesn't float: pencil, paper, elastic band, ruler, paper clip, leaf"
        ]],
        ["New words · Unit 9",["New words: windy, sunny, cold, boots, raincoat, umbrella, Tuesday, Saturday, look up, rain"]]
      ]),
      ref("u9-water","We all need water","Learner's Book page 154 · 9.3",["u09-need-water"],
        "All living things need water.\nPlants need water to grow.\nAnimals need water to drink.\nPeople need water to drink too.\nWater comes from rain and snow.\nWhen there is no rain, the land becomes dry and brown.\nWhen rain comes, the land becomes green again.\nPlants can grow again.\nAnimals and people have water to drink again.\nAll living things need water."),
      ref("u9-snail","Please stay and play","Learner's Book page 159 · 9.5 · Phonics story",["u09-stay-play"],
        "It's a rainy day. Little Snail is playing with the frogs and the ducks.\n'Goodbye, Little Snail,' the little frogs say.\n'Wait, wait! Don't go. Please stay and play.'\n'Sorry, Little Snail. We need to go away.'\n'Goodbye, Little Snail,' the white ducks say.\n'Wait, wait! Don't go. Please stay and play.'\n'Sorry, Little Snail. We need to go away.'\n'Hello, Little Snail,' the big snails say.\n'Hello, big snails! Please stay and play.'\n'Sure, Little Snail. We can play all day.'\n'Hooray!'"),
      ref("u9-toad","The Song of the Toad","Learner's Book pages 160–162 · 9.6 · A folktale from Vietnam",["u09-toad-1","u09-toad-2","u09-toad-3"],
        "Toad: The mud is dry. There is no food to eat. We need water.\nTiger: The river is dry. There is no water to drink. We need water.\nBees: The flowers are dry. We need flowers to live. We need water.\nToad: Let's go to the Emperor in the castle. Let's ask the Emperor for rain.\nToad: Hello. I need to see the Emperor.\nPurple Guards: No! You're a toad. A toad can't see the Emperor. Go away.\nToad: Come, Bees! Come, Rooster! Make the Guards go away.\nBees: Buzz, buzz.\nRooster: Cock-a-doodle-doo.\nPurple Guards: Help! Help!\nToad: Hello, Emperor. I need to talk to you.\nEmperor: What? Green Guards, come. There's a toad on my lap!\nToad: Come, Tiger! Make the Guards go away.\nTiger: ROAR!\nGreen Guards: Help! Help!\nToad: Emperor, the earth is dry. The plants and animals need water. Please send us rain.\nEmperor: OK, I can do that. I can send you rain.\nRooster: It's raining!\nTiger and Bees: Hooray for the rain!\nToad: Thank you, Emperor. The next time we need rain, I will come again.\nPurple Guards: No, no! Don't come back.\nGreen Guards: Please don't come back!\nEmperor: Toad, you can sing when you need rain. When I hear your song, I will send the rain.\nToad: Thank you, Emperor.\nSo now, when farmers hear the song of the toad, they are happy. They know that rain will come soon.")
    ]);

})();
