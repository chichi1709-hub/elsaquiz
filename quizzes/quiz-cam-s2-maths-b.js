// Cambridge Stage 2 · Maths (Cambridge Primary Mathematics 2, Learner's Book 2 + Workbook 2) — Units 9–15 (file -b).
// Units 1–8 nằm ở quiz-cam-s2-maths-a.js (agent khác). Project 5 (100 square) gộp vào Unit 10, Project 6 (orange juice) gộp vào Unit 13.
// Nguồn: PDF bản mẫu (SAMPLE) có lớp chữ; số trang PDF = số trang in + 1. Mọi số liệu đọc từ ảnh trang đã xem.
// Ảnh: web/assets/cambridge/s2-maths/uNN-*.webp (tạo bằng web/_reference/tao_anh_cam-s2-maths-b.py).
// Dạng linh động (vẽ bằng code: picgraph, table, row, counters, tapframe, pick) ghi "· new question types", số liệu vẽ lại y sách.
(()=>{
  const IMG=name=>`assets/cambridge/s2-maths/${name}.webp`;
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
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  // Helper Toán (mẫu quiz-summary-math-test-5.js)
  const V={
    ten:n=>({kind:"tenframe",n}),
    counters:rows=>({kind:"counters",cols:8,rows}),
    row:items=>({kind:"row",items}),
    table:(head,rows)=>({kind:"table",head,rows}),
    graph:(title,rows)=>({kind:"picgraph",title,rows})
  };
  const rep=(unit,times)=>Array.from({length:times},()=>unit).flat();
  const tap=(id,label,answer,extra={})=>({id,label,type:"tapframe",cols:5,cells:10,answer,...extra});
  const pickUnit=(id,label,items,unit)=>({id,label,type:"pick",items,answer:unit});
  const shapes=(field,map)=>({...field,choiceShapes:map});
  // "New words" (spec mục 7): bé tự gõ chữ. hint(w) → "(c _ _ _ _ _ _ _ _)"; dấu / ngăn các từ.
  const hint=w=>"("+w.split(" ").map(part=>[...part].map((ch,i)=>i===0?ch:(/[a-z]/i.test(ch)?"_":ch)).join(" ")).join(" / ")+")";
  const word=(id,label,answers,icon)=>({id,label:`${label} ${hint(answers[0])}`,type:"fill",answer:answers,icon});
  const fillA=(id,label,answers,icon)=>({id,label,type:"fill",answer:answers,icon});
  const flex=(id,label,answers,icon)=>({id,label,type:"fill",answer:answers,flexible:true,icon});
  const order=(id,parts,answers,icon)=>({id,label:`Put the words in order: ${parts.join(" / ")}`,type:"fill",answer:answers,icon});
  // "Cambridge practice" (spec mục 9): Vocabulary Write 1st/2nd try, nghe-viết (say), nối hình ↔ chữ, điền từ có Word Bank.
  const copy1=(id,w,img,answers=[w])=>pic({id,label:`1st try — look and copy: ${w}`,type:"fill",answer:answers,icon:"✏️"},img);
  const try2=(id,answers)=>({id,label:`2nd try — write it again ${hint(answers[0])}`,type:"fill",answer:answers,say:answers[0],icon:"🔊"});
  const listen=(id,answers)=>({id,label:`Listen and write. ${hint(answers[0])}`,type:"fill",answer:answers,say:answers[0],icon:"🎧"});
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});

  // Chung cho cả 7 unit
  const LB=p=>`Learner's Book page ${p}`,WB=p=>`Workbook page ${p}`;
  const NEW=src=>`Source: ${src} · new question types`;
  const remember=(n,title,lb,wb)=>({id:`notes-cam-s2-ma-u${n}`,title:`Remember — Unit ${n}`,byline:`Primary Mathematics 2 · Unit ${n}`,mode:"notes",
    days:[{date:"",heading:`Learner's Book · Unit ${n} · ${title}`,items:lb},{date:"",heading:`Workbook · Unit ${n}`,items:wb}]});
  const reg=(n,title,subtitle,groups,questions,readings)=>registerQuiz({
    id:`cam-s2-ma-u${n}`,uploadDate:"cam-s2-maths",uploadLabel:"Maths · Primary Mathematics 2",uploadSet:"Cambridge Stage 2",subjectKey:"math",
    title:`Unit ${n} · ${title}`,
    subject:{name:"Math",icon:"🧮",accent:"#ff8a3d",soft:"#fff1e6",subtitle,scoreByField:true,groups:groupsOf(groups),questions,readings}
  });

  // ═════════ UNIT 9 · Statistics (2) — LB pp. 128–145 · WB pp. 135–151 ═════════
  // Số liệu đọc từ ảnh: ô tô LB137: xanh dương 4, xanh lá 3, vàng 5, đỏ 6, cam 1, tím 2, đen 8 (=29).
  // Đi học LB136: walk 6, bike 1, car 8, taxi 2, bus 10. Nắng: Fri 4, Sat 5, Sun 8. CYP LB144: Tea 5, Milk 6, Water 2, Apple 4, Orange 1.
  // WB: kem 5/6/4/1 (=16); bàn thắng A4 B6 C3 D5 E2; đồ uống water 2, OJ 5, milk 4, cola 3, tea 2 (=16);
  // họ tên Ara 6, Kai 4, Ohan 7, Akila 8; bát trái cây 7/4/5/3/4/6 (=29). LB140 Q3: chỉ hỏi phần chắc chắn (câu "5 one more than 2 and 6" mơ hồ).
  const U9=[
    math("Learner's Book · Getting started","Learner's Book page 128. You have 4 squares and 6 circles (question 1) and 5 squares and 7 triangles (question 2). Tip: Count the shapes in all 4 circles.",[
      pic(fill("all","How many shapes are there altogether in questions 1 and 2?","22","🔢"),IMG("u09-getting-started")),
      pic(fill("diff","What is the difference between the number of most shapes and the number of fewest shapes?","3","➖"),IMG("u09-getting-started"))
    ],"4 + 6 + 5 + 7 = 22 shapes. Squares: 4 + 5 = 9 (most). Circles: 6 (fewest). Triangles: 7. 9 − 6 = 3."),
    math("Learner's Book 9.1 · Venn diagrams, lists and tables","Learner's Book page 130 · Worked example 1. Sort the shapes A–F into the 2 circles: 'Has only 1 line of symmetry' and 'Has 4 or less sides'.",[
      pic(choice("both","Sofia: “I can see a shape that fits into both circles.” We put part of one circle over the other. Which shape goes in the middle?",["A","B","E","F"],"B","🔵"),IMG("u09-we1-shapes")),
      pic(multi("four","Which shapes go only in 'Has 4 or less sides'? Choose 4.",["A","B","C","D","E","F"],["A","C","D","F"],"📐"),IMG("u09-we1-shapes"))
    ],"Answer from the book: B goes in the middle (it fits both rules). E: only 1 line of symmetry. A, C, D and F: 4 or less sides.",{readingId:"u9-venn"}),
    math("Learner's Book 9.1 · Exercise 9.1","Learner's Book page 132. Look at the Venn diagram 'Odd' and 'Less than 40'. Numbers: 15, 18, 25, 57, 19, 53, 4, 16, 35, 43, 51, 79, 93.",[
      pic(multi("mid","Which numbers go in the middle (odd AND less than 40)? Choose 4.",["15","18","25","57","19","4","35","43"],["15","25","19","35"],"🎯"),IMG("u09-venn-odd-40")),
      pic(multi("less","Which numbers go only in 'Less than 40' (they are not odd)? Choose 3.",["18","4","16","15","53","35"],["18","4","16"],"⬅️"),IMG("u09-venn-odd-40"))
    ],"Middle: 15, 19, 25, 35. Only 'less than 40': 4, 16, 18. Only 'odd': 43, 51, 53, 57, 79, 93."),
    math("Learner's Book 9.1 · Exercise 9.1","Learner's Book page 134 · question 3. Look at the children's faces.",[
      pic(multi("glasses","Which children go in the 'Wears glasses' circle? Choose 3.",["Anika","Bakari","Jayleen","Tyler","Chyna","Ananya","Joshua"],["Anika","Bakari","Tyler"],"👓"),IMG("u09-children-faces")),
      free("why","Learner's Book page 135 · question 4: You can make a list, a table or a Venn diagram. Which one would you use to show your group's answers? Explain why.","💬")
    ],"Anika, Bakari and Tyler wear glasses. Anika and Bakari have blond hair. Lists and tables let you read or count data easily; a Venn diagram uses rules to sort data into groups."),
    math("Learner's Book 9.2 · Pictograms and block graphs","Learner's Book page 136. A pictogram is a simple drawing which represents data. A block graph uses blocks or coloured squares to show information.",[
      pic(fill("sun","Sunshine hours: 1 sun = 1 hour of sunshine. How many hours of sunshine were there on Sunday?","8","☀️"),IMG("u09-sunshine")),
      pic(choice("bus","How we travel to school: how do most children travel to school?",["walk","bike","car","taxi","bus"],"bus","🚌"),IMG("u09-travel")),
      pic(fill("cartaxi","How many more children come by car than by taxi?","6","🚕"),IMG("u09-travel"))
    ],"Sunday: 8 suns = 8 hours. Bus has the tallest column (10 children). Car 8 − taxi 2 = 6."),
    math("Learner's Book 9.2 · Exercise 9.2","Learner's Book page 137 · question 1. This pictogram shows the cars parked in the car park. 1 picture = 1 car.",[
      pic(fill("redblue","How many more red cars than blue cars are there?","2","🔴"),IMG("u09-cars")),
      pic(fill("orpur","How many fewer orange cars than purple cars are there?","1","🟠"),IMG("u09-cars")),
      pic(fill("cars","How many cars are there altogether?","29","🚗"),IMG("u09-cars"))
    ],"Blue 4, green 3, yellow 5, red 6, orange 1, purple 2, black 8. Red 6 − blue 4 = 2. Purple 2 − orange 1 = 1. Altogether 29 cars."),
    math("Learner's Book 9.2 · Worked example 2","Learner's Book page 139. This block graph shows the favourite colours of children in a class.",[
      pic(fill("total","Count all the shaded blocks. How many children are there altogether?","20","🧒"),IMG("u09-we2-colours")),
      pic(choice("least","Which is the least favourite colour?",["red","yellow","blue","green"],"green","🎨"),IMG("u09-we2-colours"))
    ],"Answer from the book: 5 red + 5 yellow = 10, 4 green + 6 blue = 10, so 20 children. Blue is the favourite colour. Green is the least favourite: only 4 children like green."),
    math("Learner's Book 9.2 · Exercise 9.2","Learner's Book page 140 · question 3. A dice is thrown a number of times. Tip: Complete the graph for the numbers you know for certain first.",[
      pic(multi("certain","For which numbers on the dice do you know for certain how many times they were thrown, straight from the statements? Choose 3.",["1","2","3","4","5","6"],["1","3","6"],"🎲"),IMG("u09-dice")),
      pic(fill("3vs1","How many more times was 3 thrown than 1?","5","➕"),IMG("u09-dice"))
    ],"1 was thrown twice, 3 was thrown 7 times, 6 was thrown 3 times: fill these first. 7 − 2 = 5."),
    math("Learner's Book · Check your progress","Learner's Book page 144. A block graph to show the favourite drinks of Class 2.",[
      pic(choice("popular","What is the most popular drink?",["Tea","Milk","Water","Apple","Orange"],"Milk","🥛"),IMG("u09-cyp-drinks")),
      pic(fill("teaapple","How many more people like tea than apple?","1","🍵"),IMG("u09-cyp-drinks"))
    ],"Tea 5, milk 6, water 2, apple 4, orange 1. Milk is the most popular drink. Tea 5 − apple 4 = 1."),
    math("Learner's Book · Check your progress","Learner's Book page 145. Complete the Venn diagram 'Odd' and 'In the 5 times table' using 5, 10, 37, 21, 65, 30, 20, 19, 57.",[
      pic(multi("mid5","Which numbers go in the middle (odd AND in the 5 times table)? Choose 2.",["5","10","37","21","65","30"],["5","65"],"🎯"),IMG("u09-cyp-venn")),
      pic(multi("only5","Which numbers go only in 'In the 5 times table'? Choose 3.",["10","30","20","5","19","57"],["10","30","20"],"5️⃣"),IMG("u09-cyp-venn"))
    ],"Middle: 5 and 65. Only the 5 times table: 10, 20, 30. Only odd: 19, 21, 37, 57."),
    // ── Workbook ──
    math("Workbook 9.1 · Worked example 1","Workbook page 135. Here is a picture of seven toys. Sort them into the circles 'Can roll' and 'Does not have wheels'.",[
      pic(choice("ball","Which toy can roll but does not have wheels, so it goes in the middle?",["the ball","the train","the doll","the cow"],"the ball","⚽"),IMG("u09-wb-toys")),
      pic(multi("wheels","Which 3 toys can roll using wheels? Choose 3.",["the racing car","the tractor","the train","the cow","the doll","the building blocks"],["the racing car","the tractor","the train"],"🚂"),IMG("u09-wb-toys"))
    ],"The racing car, tractor and train roll using wheels. The cow, doll and blocks cannot roll. The ball can roll but has no wheels, so the circles overlap and the ball goes in the middle."),
    math("Workbook 9.1 · Focus","Workbook page 137 · question 1. Write 25, 9, 13, 62, 78, 21 in the correct place in the Venn diagram 'Odd' and 'More than 20'.",[
      pic(select("n25","Where does 25 go?",["only Odd","only More than 20","in the middle"],"in the middle","2️⃣"),IMG("u09-wb-odd-20")),
      pic(select("n62","Where does 62 go?",["only Odd","only More than 20","in the middle"],"only More than 20","6️⃣"),IMG("u09-wb-odd-20"))
    ],"Middle (odd and more than 20): 21, 25. Only odd: 9, 13. Only more than 20: 62, 78."),
    math("Workbook 9.1 · Focus","Workbook page 137 · question 2. Write the labels for the Venn diagram.",[
      pic(choice("left","The left circle has a helicopter, a hot air balloon, an aeroplane, a fly, a parrot and a butterfly. Which label fits?",["Can fly","Is an animal","Has wings and 6 legs"],"Can fly","🚁"),IMG("u09-wb-label-venn")),
      pic(choice("right","The right circle has a fly, a parrot, a butterfly, an ant, a snail and a beetle. Which label fits?",["Is an animal","Can fly","Is a machine"],"Is an animal","🐌"),IMG("u09-wb-label-venn"))
    ],"Left circle: things that can fly. Right circle: animals. The fly, parrot and butterfly are animals that can fly, so they are in the middle."),
    math("Workbook 9.1 · Practice","Workbook page 139 · question 4. Use the table to complete the Venn diagram 'Red' and 'Green'. Tip: Place outside the diagram any objects that don't fit the diagram categories.",[
      pic(choice("out","Where do the yellow banana and the orange go?",["outside the diagram","in the middle","in 'Red'"],"outside the diagram","🍌"),IMG("u09-wb-fruit-table")),
      pic(fill("red","How many fruits and vegetables go only in 'Red'?","5","🍓"),IMG("u09-wb-fruit-table"))
    ],"Only red: red apple, strawberry, cherries, pepper, tomato (5). Middle: the red and green apple and the red and green mango (2). Outside: banana (yellow) and orange (orange)."),
    math("Workbook 9.1 · Practice","Workbook page 140 · question 5. Zara asks boys what they like doing when they are not at school.",[
      pic(fill("notdance","How many boys do not like dancing?","12","🏊"),IMG("u09-wb-swim-dance")),
      pic(fill("boys","How many boys are there altogether?","23","👦"),IMG("u09-wb-swim-dance"))
    ],"Only swimming 12, both 6, only dancing 5. Do not like dancing: 12. Altogether: 12 + 6 + 5 = 23."),
    math("Workbook 9.1 · Challenge","Workbook page 143 · question 9. Marcus asked 100 parents whether they like milk or sugar in their coffee.",[
      pic(fill("milk","How many like milk?","41","🥛"),IMG("u09-wb-coffee"))
    ],"Milk: 16 + 25 = 41. Sugar: 25 + 59 = 84. 25 like milk and sugar."),
    math("Workbook 9.2 · Focus","Workbook pages 145–146 · questions 1 and 2.",[
      pic(choice("ice","Ice creams eaten on Thursday: which flavour was the most popular?",["Vanilla","Chocolate","Strawberry","Coffee"],"Chocolate","🍦"),IMG("u09-wb-icecream")),
      pic(fill("bd","Goals scored: how many more goals have been scored by Team B than by Team D?","1","⚽"),IMG("u09-wb-goals")),
      pic(fill("ea","How many fewer goals have been scored by Team E than by Team A?","2","🥅"),IMG("u09-wb-goals"))
    ],"Vanilla 5, chocolate 6, strawberry 4, coffee 1 = 16. Goals: A 4, B 6, C 3, D 5, E 2. 6 − 5 = 1; 4 − 2 = 2."),
    math("Workbook 9.2 · Practice","Workbook pages 147–148 · questions 3 and 4.",[
      pic(choice("three","Drinks that children like: which drink was liked by 3 children?",["Water","Orange juice","Milk","Cola","Tea"],"Cola","🥤"),IMG("u09-wb-drinks")),
      pic(fill("ohan","Family names: how many more letters are in Ohan's family name than in Kai's family name?","3","🔤"),IMG("u09-wb-names"))
    ],"Water 2, orange juice 5, milk 4, cola 3, tea 2 = 16. Letters: Ara 6, Kai 4, Ohan 7, Akila 8. 7 − 4 = 3."),
    math("Workbook 9.2 · Challenge","Workbook page 150 · question 5. The pictogram shows fruit in a fruit bowl.",[
      pic(fill("fruit","How many pieces of fruit are in the bowl?","29","🍎"),IMG("u09-wb-fruit-bowl")),
      pic(choice("leastf","Which are there least of in the bowl?",["Apples","Pears","Kiwis","Mangoes","Bananas"],"Mangoes","🥭"),IMG("u09-wb-fruit-bowl"))
    ],"Apples 7, pears 4, kiwis 5, mangoes 3, oranges 4, bananas 6 = 29. Least: mangoes (3)."),
    // ── Dạng linh động ──
    math("Pictogram · cars","Source: Learner's Book page 137 · new question types. 1 picture = 1 car.",[
      vis(choice("mostc","Which colour has the MOST cars?",["Red","Black","Yellow","Blue"],"Black","🏆"),V.graph("Cars in the car park",[["Blue","emoji:🚙",4],["Green","emoji:🚙",3],["Yellow","emoji:🚙",5],["Red","emoji:🚙",6],["Orange","emoji:🚙",1],["Purple","emoji:🚙",2],["Black","emoji:🚙",8]])),
      vis(fill("bg","How many blue and green cars are there in all?","7","➕"),V.graph("Cars in the car park",[["Blue","emoji:🚙",4],["Green","emoji:🚙",3],["Yellow","emoji:🚙",5],["Red","emoji:🚙",6],["Orange","emoji:🚙",1],["Purple","emoji:🚙",2],["Black","emoji:🚙",8]]))
    ],"Black has the most cars (8). Blue 4 + green 3 = 7."),
    math("Block graph · favourite drinks of Class 2","Source: Learner's Book page 144 · new question types. Each block = 1 child.",[
      vis(fill("cls","How many children are in the block graph altogether?","18","🔢"),V.graph("Favourite drinks of Class 2",[["Tea","square:green",5],["Milk","square:green",6],["Water","square:green",2],["Apple","square:green",4],["Orange","square:green",1]])),
      vis(choice("ord","Which list goes from the MOST to the FEWEST?",["Milk, Tea, Apple, Water, Orange","Orange, Water, Apple, Tea, Milk","Tea, Milk, Water, Apple, Orange"],"Milk, Tea, Apple, Water, Orange","📊"),V.graph("Favourite drinks of Class 2",[["Tea","square:green",5],["Milk","square:green",6],["Water","square:green",2],["Apple","square:green",4],["Orange","square:green",1]]))
    ],"5 + 6 + 2 + 4 + 1 = 18 children. Milk 6, tea 5, apple 4, water 2, orange 1."),
    math("Table to Venn diagram · cats","Source: Workbook page 141 · question 7 · new question types. Venn diagram: 'Grey' and 'Large'.",[
      vis(select("magic","Where does Magic go?",["only Grey","only Large","in the middle"],"in the middle","🐈"),V.table(["Cat","Hair colour","Size"],[["Magic","grey","large"],["Jack","brown","large"],["Poppy","grey","small"],["Tilly","grey","small"],["Scrumpy","grey","large"],["Monty","white","large"]])),
      vis(select("monty","Where does Monty go?",["only Grey","only Large","in the middle"],"only Large","🐈"),V.table(["Cat","Hair colour","Size"],[["Magic","grey","large"],["Jack","brown","large"],["Poppy","grey","small"],["Tilly","grey","small"],["Scrumpy","grey","large"],["Monty","white","large"]]))
    ],"Grey and large (middle): Magic, Scrumpy. Only grey: Poppy, Tilly. Only large: Jack, Monty."),
    math("Pictogram · fruit bowl","Source: Workbook page 150 · new question types. 1 picture = 1 piece of fruit.",[
      vis(fill("kiwi","How many more kiwis are there than mangoes?","2","🥝"),V.graph("Fruit in a fruit bowl",[["Apples","emoji:🍎",7],["Pears","emoji:🍐",4],["Kiwis","emoji:🥝",5],["Mangoes","emoji:🥭",3],["Oranges","emoji:🍊",4],["Bananas","emoji:🍌",6]])),
      vis(choice("same","Which two fruits have the same number?",["Pears and Oranges","Apples and Bananas","Kiwis and Mangoes"],"Pears and Oranges","🟰"),V.graph("Fruit in a fruit bowl",[["Apples","emoji:🍎",7],["Pears","emoji:🍐",4],["Kiwis","emoji:🥝",5],["Mangoes","emoji:🥭",3],["Oranges","emoji:🍊",4],["Bananas","emoji:🍌",6]]))
    ],"Kiwis 5 − mangoes 3 = 2. Pears and oranges both have 4."),
    // ── New words (spec mục 7) ──
    math("New words · Statistics words","Learner's Book pages 130–144 and the Glossary. Write the word.",[
      pic(word("nw-venn","What is this diagram called? Write the words.",["Venn diagram"],"⭕"),IMG("u09-venn-odd-40")),
      pic(word("nw-picto","A simple drawing which represents data is a ___. Write the word.",["pictogram"],"☀️"),IMG("u09-sunshine")),
      pic(word("nw-block","This graph uses blocks or coloured squares to show information. It is a ___.",["block graph"],"📊"),IMG("u09-travel")),
      word("nw-most","Glossary: liked or enjoyed by most people in a group.",["most popular"],"👍"),
      word("nw-least","Glossary: liked or enjoyed by the fewest people in a group.",["least popular"],"👎"),
      word("nw-tally","Glossary: a record of amounts using straight lines instead of digits.",["tally"],"✏️"),
      word("nw-data","A pictogram is a simple drawing which represents ___.",["data"],"🗂️")
    ],"Venn diagram · pictogram · block graph · most popular · least popular · tally · data."),
    math("New words · Numbers and sentences","Learner's Book pages 137–144 and Workbook page 144.",[
      pic(fillA("nw-29","There are 29 cars altogether. Write 29 in words.",["twenty-nine","twenty nine"],"🚗"),IMG("u09-cars")),
      fillA("nw-14","The class ate 14 slices of pizza. Write 14 in words.",["fourteen"],"🍕"),
      fillA("nw-20","Write the number: twenty children.",["20"],"🔢"),
      order("nw-ord",["favourite","the","is","Blue","colour"],["Blue is the favourite colour","Blue is the favorite colour","Blue is the favourite color","Blue is the favorite color"],"🔵"),
      pic(flex("nw-s1","Look at the pictogram. Write a sentence about the black cars.",["There are 8 black cars.","8 black","eight black"],"✍️"),IMG("u09-cars")),
      pic(flex("nw-s2","What is the most popular drink in Class 2? Write a sentence.",["Milk is the most popular drink.","milk popular","milk most"],"✍️"),IMG("u09-cyp-drinks"))
    ],"twenty-nine · fourteen · 20 · Blue is the favourite colour. · There are 8 black cars. · Milk is the most popular drink."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 130–144. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","pictogram",IMG("u09-sunshine"),["pictogram"]),
      try2("cp-t1",["pictogram"]),
      copy1("cp-c2","block graph",IMG("u09-travel"),["block graph"]),
      try2("cp-t2",["block graph"]),
      copy1("cp-c3","Venn diagram",IMG("u09-cyp-venn"),["Venn diagram"]),
      try2("cp-t3",["Venn diagram"])
    ],"Words: pictogram · block graph · Venn diagram."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["data"]),
      listen("cp-l2",["tally"])
    ],"You heard: data · tally."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u09-sunshine")},{img:IMG("u09-travel")},{img:IMG("u09-venn-odd-40")},{img:IMG("u09-wb-fruit-table")}],["table", "Venn diagram", "pictogram", "block graph"],["pictogram", "block graph", "Venn diagram", "table"])
    ],"picture 1: pictogram · picture 2: block graph · picture 3: Venn diagram · picture 4: table."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 130–144. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","Lists and tables let you read or count ___ easily.",["data"],"📝"),
      fillA("cp-g2","A Venn diagram uses ___ to sort data into groups.",["rules"],"📝"),
      fillA("cp-g3","A block graph uses blocks or coloured ___ to show information.",["squares"],"📝")
    ],"Lists and tables let you read or count data easily. A Venn diagram uses rules to sort data into groups. A block graph uses blocks or coloured squares to show information.",{say:"Lists and tables let you read or count data easily. A Venn diagram uses rules to sort data into groups. A block graph uses blocks or coloured squares to show information.",wordBank:["data", "rules", "squares", "circles"]})
  ];
  reg(9,"Statistics 2","Primary Mathematics 2 · Unit 9 · Learner's Book pp. 128–145 · Workbook pp. 135–151",
    [["Getting started","Sorting shapes",1],["9.1 Venn diagrams","Learner's Book",3],["9.2 Pictograms and block graphs","Learner's Book",4],["Check your progress","Learner's Book pages 144–145",2],
     ["9.1 Venn diagrams","Workbook",6],["9.2 Pictograms and block graphs","Workbook",3],["New question types","Pictograms, block graphs, tables",4],["New words","Venn diagram, pictogram, block graph, tally",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U9,[
      remember(9,"Statistics 2",[
        "Venn diagram: A Venn diagram uses rules to sort data into groups.",
        "Tip: Lists and tables let you read or count data easily.",
        "Tip: If something fits both rules, put part of one circle over the other and put it in the middle.",
        "Pictogram: A pictogram is a simple drawing which represents data. The key tells you what 1 picture stands for (1 sun = 1 hour of sunshine).",
        "Block graph: A block graph uses blocks or coloured squares to show information.",
        "Tip: Count the shaded blocks to find how many altogether. Count each colour separately to find the favourite.",
        "most popular: liked or enjoyed by most people in a group. least popular: liked or enjoyed by the fewest people in a group."
      ,
        "Tip: New words: Venn diagram, pictogram, block graph, tally, data, most popular, least popular.",
        "tally: a record of amounts using straight lines instead of digits."
      ],[
        "Tip: Place outside the diagram any objects that don't fit the diagram categories.",
        "Example: Can roll / Does not have wheels: the ball can roll but has no wheels, so it goes in the middle.",
        "Tip: How many more? Find the difference: 7 − 4 = 3."
      ]),
      {id:"u9-venn",title:"Unit 9 · Statistics 2",byline:"Learner's Book pages 129–130",mode:"reference",say:true,images:[IMG("u09-bakery"),IMG("u09-we1-shapes")],
       text:"This unit will show you different ways to sort and show data so that you can choose the best way when you have collected information.\nYou will look again at Venn diagrams, lists and tables, pictograms and block graphs.\nHow many cakes did I sell today? What do I need to bake tomorrow? What is the most popular cake?\n\n9.1 Venn diagrams, lists and tables\nLists and tables let you read or count data easily. A Venn diagram uses rules to sort data into groups.\nWorked example 1: Sort these shapes into the 2 circles. Use the rule on the label. Use the letters next to each shape."}
    ]);

  // ═════════ UNIT 10 · Calculating — LB pp. 146–169 (Project 5: pp. 168–169) · WB pp. 152–174 ═════════
  // LB150 Q2 (đọc ảnh lưới giá trị chữ số): 58 (5 chục, 8 đơn vị), 76, 67. LB152 Q5 mây: 79 56 68 87 | 25 11 43 32.
  // LB162 que đếm: mũi tên ở cuối đoạn thứ 7; khối lập phương: 8 khối đỏ / 4 cặp 2 khối. WB170 que đếm: mũi tên ở cuối đoạn thứ 5.
  // Project 5: đường chéo xuống trái +9: 29, 38, 47, 56, 65 ; 50, 59, 68, 77, 86.
  const U10=[
    math("Learner's Book · Getting started","Learner's Book page 146. Find the missing answers and numbers.",[
      fill("a","32 + 6 = ___","38","➕"),
      fill("d","45 ÷ 5 = ___","9","➗")
    ],"32 + 6 = 38 · 92 − 40 = 52 · 45 ÷ 5 = 9 (9 towers of 5 chairs: 45 ÷ 5 = 9).",{readingId:"u10-intro"}),
    math("Learner's Book 10.1 · Adding and subtracting two 2-digit numbers","Learner's Book pages 148–150 · Exercise 10.1. Add or subtract the tens, then the ones.",[
      fill("b","35 + 62 = ___","97","➕"),
      pic(fill("q2a","Solve 58 − 35. Use the place value grid.","23","🟠"),IMG("u10-place-value")),
      pic(fill("q2c","Solve 67 − 26. Use the place value grid.","41","🌰"),IMG("u10-place-value"))
    ],"35 + 62 = 97 · 71 + 16 = 87 · 89 − 52 = 37 · 58 − 35 = 23 · 67 − 26 = 41.",{readingId:"u10-we1"}),
    math("Learner's Book 10.1 · Exercise 10.1","Learner's Book page 152 · question 5. Subtract a number in the second cloud from a number in the first cloud.",[
      pic(choice("great","Which calculation will give you the greatest answer?",["87 − 11","79 − 43","87 − 43","56 − 11"],"87 − 11","⬆️"),IMG("u10-clouds")),
      pic(choice("small","Which calculation will give you the smallest answer?",["56 − 43","56 − 11","87 − 11","68 − 25"],"56 − 43","⬇️"),IMG("u10-clouds"))
    ],"Greatest: biggest number minus smallest number: 87 − 11 = 76. Smallest: 56 − 43 = 13."),
    math("Learner's Book 10.1 · Exercise 10.1","Learner's Book page 153 · questions 6 and 7.",[
      multi("sofia","Sofia made some mistakes. Which number facts are correct (equivalent in value)? Choose 2.",["24 + 35 = 22 + 36","67 − 23 = 68 − 25","45 + 54 = 44 + 55","56 − 35 = 58 − 37"],["45 + 54 = 44 + 55","56 − 35 = 58 − 37"],"✅"),
      multi("q8","Learner's Book page 154 · question 8: The difference between two numbers is 14. One of the numbers is 45. What could the other number be? Choose 2.",["31","59","41","49"],["31","59"],"🔎")
    ],"45 + 54 = 99 = 44 + 55 and 56 − 35 = 21 = 58 − 37 are correct. 24 + 35 = 59 but 22 + 36 = 58; 67 − 23 = 44 but 68 − 25 = 43. 49 − 32 = 17. 45 − 14 = 31 and 45 + 14 = 59."),
    math("Learner's Book 10.1 · Let's investigate","Learner's Book page 152. Choose a number from the grid. Swap the digits in the number to make a new number. Add the two numbers together. For example: 35 + 53 = 88.",[
      pic(fill("swap24","Swap the digits in 24 and add: 24 + 42 = ___","66","🔁"),IMG("u10-swap-digits")),
      pic(choice("notice","35 + 53 = 88 and 24 + 42 = 66. What do you notice?",["Both digits in the total are the same.","The total is always an odd number.","The total is always 100."],"Both digits in the total are the same.","💡"),IMG("u10-swap-digits"))
    ],"24 + 42 = 66 and 35 + 53 = 88: the two digits of the total are the same (66, 88)."),
    math("Learner's Book 10.2 · Connecting addition and subtraction","Learner's Book pages 155–156. Inverse: subtraction is the inverse of addition and addition is the inverse of subtraction.",[
      choice("inv","Find the inverse calculation for 21 + 26 = 47.",["47 − 26 = 21","26 − 21 = 5","47 + 26 = 73"],"47 − 26 = 21","🔄"),
      pic(fill("md-a","Find the missing digit: 7☐ − 35 = 41","6","🔢"),IMG("u10-missing-digits"))
    ],"47 − 26 = 21 undoes 21 + 26 = 47. Use the inverse: 41 + 35 = 76, so the digit is 6. 99 − 52 = 47, so the digit is 4.",{readingId:"u10-ff"}),
    math("Learner's Book 10.2 · Fact families","Learner's Book page 157 · questions 5 and 6. A fact family uses the same three numbers.",[
      pic(choice("pw","Look at the part whole cubes: the whole is 8, the parts are 5 and 3. Which calculation is in this fact family?",["8 − 3 = 5","8 + 3 = 11","5 − 3 = 2"],"8 − 3 = 5","🧱"),IMG("u10-part-whole")),
      pic(choice("house","Fact family house 17, 8 and 9. Which calculation is NOT in this fact family?",["17 + 8 = 25","17 = 8 + 9","17 − 9 = 8","9 + 8 = 17"],"17 + 8 = 25","🏠"),IMG("u10-fact-houses"))
    ],"Whole 8, parts 5 and 3: 5 + 3 = 8, 8 − 3 = 5 … 17 = 8 + 9, 17 − 9 = 8, 9 + 8 = 17 are in the family; 17 + 8 = 25 is not. A fact family has 8 calculations: 2 + 3 = 5, 5 = 2 + 3, 3 + 2 = 5, 5 = 3 + 2, 5 − 3 = 2, 2 = 5 − 3, 5 − 2 = 3, 3 = 5 − 2."),
    math("Learner's Book 10.2 · Estimate and check","Learner's Book page 158 · question 8. Tip: Round each number to the nearest 10 to estimate your answer.",[
      choice("est","Estimate 42 + 37.",["40 + 40 = 80","40 + 30 = 70","50 + 40 = 90"],"40 + 40 = 80","🎯")
    ],"42 rounds to 40 and 37 rounds to 40: about 80 (42 + 37 = 79). 77 − 34 = 43; check with the inverse: 43 + 34 = 77."),
    math("Learner's Book 10.3 · Multiplication","Learner's Book pages 160–161 · Exercise 10.3. You can double any fact about 5× to find a 10× fact.",[
      pic(choice("marcus","Marcus used 8 hands to make a multiplication fact from the table for 5. Which fact?",["8 × 5 = 40","8 × 2 = 16","5 × 5 = 25"],"8 × 5 = 40","🖐️"),IMG("u10-hands-marcus")),
      pic(choice("sofia","Sofia used the same 8 hands as 4 pairs to make a fact for the table for 10. Which fact?",["4 × 10 = 40","8 × 10 = 80","4 × 5 = 20"],"4 × 10 = 40","👐"),IMG("u10-hands-sofia")),
      pic(choice("machine","The equal product machine: which calculation is equivalent to 5 × 4 = 20?",["10 × 2 = 20","5 × 2 = 10","2 × 4 = 8"],"10 × 2 = 20","⚙️"),IMG("u10-machine"))
    ],"Half of 10 × 4 = 40 is 5 × 4 = 20. 8 hands × 5 fingers = 40; 4 pairs of hands × 10 = 40. 5 × 4 = 20 = 10 × 2."),
    math("Learner's Book 10.3 · Exercise 10.3","Learner's Book page 162 · questions 5 and 6.",[
      pic(choice("stickfact","Which multiplication fact could this place represent?",["7 × 5 = 35","8 × 5 = 40","6 × 5 = 30"],"7 × 5 = 35","📏"),IMG("u10-counting-stick")),
      pic(choice("cubes","Which pair of equivalent multiplication facts do these cubes represent?",["1 × 8 = 4 × 2","2 × 8 = 4 × 4","1 × 8 = 2 × 2"],"1 × 8 = 4 × 2","🧊"),IMG("u10-cubes"))
    ],"The arrow is after 7 sections: 7 × 1, 7 × 2, 7 × 5 = 35 or 7 × 10. Top row: 1 group of 8 cubes; bottom row: 4 groups of 2 cubes: 1 × 8 = 4 × 2 = 8."),
    math("Learner's Book 10.4 · Division","Learner's Book pages 163–164. Division is all about equal groups, just like multiplication.",[
      choice("inv2","Write the inverse division fact for 2 × 6 = 12.",["12 ÷ 2 = 6","12 ÷ 3 = 4","6 ÷ 2 = 3"],"12 ÷ 2 = 6","🔄"),
      select("q12","12 ÷ 4 = 3 is equivalent to finding ___ of 12.",["½","¼"],"¼","🍕")
    ],"5 × 3 = 15 → 15 ÷ 5 = 3. 2 × 6 = 12 → 12 ÷ 2 = 6. Dividing by 4 finds a quarter; dividing by 2 finds a half."),
    math("Learner's Book 10.4 · Let's investigate","Learner's Book page 165. Grandma is buying Zara and her 3 brothers some chocolate (4 children).",[
      pic(fill("share","If the 4 children share the larger bar equally, how many pieces does each child get?","5","🍫"),IMG("u10-chocolate")),
      pic(choice("bar","Which bar should they choose to get more chocolate each?",["the larger bar to share","a small bar each"],"the larger bar to share","🍫"),IMG("u10-chocolate"))
    ],"The larger bar has 20 pieces: ¼ of 20 = 20 ÷ 4 = 5 pieces each. A small bar has only 4 pieces."),
    math("Learner's Book · Check your progress","Learner's Book page 167.",[
      fill("c1","43 + 35 = ___","78","➕"),
      fill("c3","½ of 12 = ___","6","½")
    ],"43 + 35 = 78 · 89 − 46 = 43 · ½ of 12 = 12 ÷ 2 = 6 · ¼ of 12 = 12 ÷ 4 = 3."),
    math("Project 5 · 100 square","Learner's Book page 169. Diagonal lines of numbers taken from a 100 square.",[
      pic(fill("d1","29, ___, 47, ___, ? What does the question mark represent in the first diagonal line?","65","↙️"),IMG("u10-project-diagonals")),
      pic(fill("d2","50, ___, 68, ___, ? What does the question mark represent in the second diagonal line?","86","↙️"),IMG("u10-project-diagonals")),
      pic(choice("special","Look at the number in the top right-hand corner (15) and the number in the bottom left-hand corner (51). What do you notice?",["The digits are swapped.","They are both even.","They add up to 100."],"The digits are swapped.","🔁"),IMG("u10-project-special"))
    ],"Going down to the left on a 100 square adds 9 each time: 29, 38, 47, 56, 65 and 50, 59, 68, 77, 86. 15 and 51 have the same digits swapped.",{readingId:"u10-p5"}),
    // ── Workbook ──
    math("Workbook 10.1 · Focus","Workbook pages 152–155.",[
      pic(fill("w2","Solve 38 − 25. Show your steps.","13","🫘"),IMG("u10-wb-beans")),
      fill("w4","Find the difference between 21 and 34.","13","↔️")
    ],"41 + 35 = 76 · 38 − 25 = 13 · 34 − 21 = 13 (count on from 21 to 34).",{readingId:"u10-wbwe1"}),
    math("Workbook 10.1 · Practice and Challenge","Workbook pages 157–158.",[
      multi("marcus","Marcus makes some mistakes. Which number facts are correct? Choose 2.",["53 + 24 = 54 + 25","63 + 25 = 53 + 35","85 − 33 = 95 − 23","37 − 12 = 39 − 14"],["63 + 25 = 53 + 35","37 − 12 = 39 − 14"],"✅"),
      fill("w9","Using the digits 1, 2, 3, 4 and 5 only once, make two 2-digit numbers. What is the smallest total you can make?","37","🧮"),
      pic(fill("x1","Number puzzle: 1 Across is 42 + 33. Which number goes in 1 Across?","75","🧩"),IMG("u10-wb-crossnumber"))
    ],"63 + 25 = 88 = 53 + 35 and 37 − 12 = 25 = 39 − 14 are correct. 74 − 23 = 51, 74 + 23 = 97. Smallest total: 13 + 24 = 37 (small digits in the tens). 42 + 33 = 75."),
    math("Workbook 10.2 · Connecting addition and subtraction","Workbook pages 163–164.",[
      pic(fill("wa","Find the missing digit: ☐3 + 24 = 57","3","🔢"),IMG("u10-wb-missing")),
      pic(choice("wh","Fact family house 13, 7 and 20. Which calculation is in this fact family?",["20 − 7 = 13","13 − 7 = 6","20 + 7 = 27"],"20 − 7 = 13","🏠"),IMG("u10-wb-houses")),
      multi("w7","50 + 40 = 90 shows two complements of 90. Which are related subtraction calculations? Choose 2.",["90 − 50 = 40","90 − 40 = 50","50 − 40 = 10","90 − 10 = 80"],["90 − 50 = 40","90 − 40 = 50"],"➖")
    ],"57 − 24 = 33, so the digit is 3. 34 + 42 = 76, so the digit is 7. 13 + 7 = 20, 20 − 7 = 13 … 90 − 50 = 40 and 90 − 40 = 50."),
    math("Workbook 10.3 · Multiplication","Workbook pages 168–171.",[
      pic(choice("wcubes","Which pair of equivalent multiplication facts do these cubes represent?",["1 × 4 = 2 × 2","1 × 4 = 4 × 4","2 × 4 = 2 × 2"],"1 × 4 = 2 × 2","🧊"),IMG("u10-wb-cubes")),
      pic(choice("arun","Arun writes 10 × 4 = 40 to find the cost of 4 biscuits at 5c each. Is he correct?",["No, it should be 5 × 4 = 20c.","Yes, 10 × 4 = 40c.","No, it should be 4 + 5 = 9c."],"No, it should be 5 × 4 = 20c.","🍪"),IMG("u10-wb-biscuits")),
      choice("order","Which calculation has the smallest value: 10 × 5, 5 × 3, 2 × 6, 1 × 7, 5 × 4, 10 × 3?",["1 × 7","2 × 6","5 × 3","10 × 3"],"1 × 7","📉")
    ],"Top: 1 row of 4 cubes; bottom: 2 groups of 2: 1 × 4 = 2 × 2 = 4. Each biscuit costs 5c: 5 × 4 = 20c, so Arun is wrong. Order: 1 × 7 = 7, 2 × 6 = 12, 5 × 3 = 15, 5 × 4 = 20, 10 × 3 = 30, 10 × 5 = 50."),
    math("Workbook 10.4 · Division","Workbook pages 171–174.",[
      select("frac","Matching fact: 16 ÷ 4 = 4 is the same as ___",["¼ of 16 = 4","½ of 16 = 8","¼ of 4 = 1"],"¼ of 16 = 4","🍰"),
      pic(fill("zara","Marcus makes a cube snake using 16 cubes. Zara's snake uses half as many cubes. How many cubes are in Zara's snake?","8","🐍"),IMG("u10-wb-snake")),
      pic(fill("arunsnake","Arun's snake uses only a quarter of the cubes that Marcus' snake uses. How many cubes are in Arun's snake?","4","🐍"),IMG("u10-wb-snake"))
    ],"10 × 3 = 30 → 30 ÷ 10 = 3. 16 ÷ 4 = 4 = ¼ of 16. ½ of 16 = 16 ÷ 2 = 8. ¼ of 16 = 16 ÷ 4 = 4."),
    // ── Dạng linh động ──
    math("Subtract 26 · grid","Source: Workbook page 156 · question 6 · new question types. Subtract 26 from each number in the grid.",[
      vis(fill("g47","47 − 26 = ?","21","➖"),V.table(["Number","68","47","79"],[["− 26","42","?","53"]])),
      vis(fill("g89","89 − 26 = ?","63","➖"),V.table(["Number","57","89","97"],[["− 26","31","?","71"]]))
    ],"Take away 2 tens and 6 ones: 47 − 26 = 21, 79 − 26 = 53, 57 − 26 = 31, 89 − 26 = 63, 97 − 26 = 71."),
    math("Number bonds for 10","Source: Learner's Book page 156 · question 3 · new question types. Write the number bonds for 10 and the inverse calculations.",[
      vis(fill("b7","7 + ___ = 10","3","🔟"),V.ten(7)),
      tap("tap6","Show 6 on the ten-frame. 6 + 4 = 10.",6)
    ],"7 + 3 = 10 and the inverse is 10 − 3 = 7. 6 + 4 = 10."),
    math("Multiplying by 2 and doubling","Source: Learner's Book pages 160–161 and Workbook page 167 · new question types. Use the connection between doubling and multiplying by 2.",[
      vis(fill("dbl5","5 × 2 = 10 → doubling: 5 + 5 = ?","10","✖️"),V.table(["Multiplying by 2","Doubling"],[["1 × 2 = 2","1 + 1 = 2"],["2 × 2 = 4","2 + 2 = 4"],["5 × 2 = 10","?"],["10 × 2 = 20","10 + 10 = 20"]])),
      vis(fill("hands","Marcus used 8 hands. Each hand has 5 fingers. How many fingers in all?","40","🖐️"),{kind:"counters",cols:5,rows:[["orange",5],["orange",5],["orange",5],["orange",5],["orange",5],["orange",5],["orange",5],["orange",5]]})
    ],"5 × 2 = 10 = 5 + 5. 8 × 5 = 40 fingers."),
    math("Project 5 · parts of a 100 square","Source: Learner's Book page 168 · new question types. Fill in the empty squares with the correct numbers.",[
      vis(fill("p17","Which number is in the top middle square?","17","🔢"),V.table(["","",""],[["","?","18"],["","27",""],["36","",""]])),
      vis(fill("p44","Which number is in the bottom middle square?","44","🔢"),V.table(["","",""],[["23","",""],["","34",""],["","?","45"]]))
    ],"In a 100 square each row goes up in ones and each column goes up in tens: 16, 17, 18 / 26, 27, 28 / 36, 37, 38 and 23, 24, 25 / 33, 34, 35 / 43, 44, 45."),
    // ── New words (spec mục 7) ──
    math("New words · Calculating words","Learner's Book pages 148–163 and the Glossary. Write the word.",[
      word("nw-swap","Glossary: exchange one thing for another. For example, when you ___ the digits in 37, it becomes 73.",["swap"],"🔁"),
      word("nw-total","Glossary: how many altogether; the answer after addition.",["total"],"➕"),
      word("nw-product","Glossary: the result of multiplication, for example, 5 × 3 = 15.",["product"],"✖️"),
      word("nw-quotient","Glossary: the result of division, for example, 20 ÷ 5 = 4.",["quotient"],"➗"),
      word("nw-inverse","Glossary: when one action reverses or undoes another action, they are the ___ of each other.",["inverse"],"🔄"),
      pic(word("nw-ff","The calculations in this house all use the same three numbers. They are a ___.",["fact family"],"🏠"),IMG("u10-fact-houses")),
      word("nw-est","Glossary: a sensible guess, using what you know.",["estimate"],"🎯"),
      pic(word("nw-pvg","This chart shows numbers in tens and ones. It is a ___.",["place value grid"],"🧮"),IMG("u10-place-value"))
    ],"swap · total · product · quotient · inverse · fact family · estimate · place value grid."),
    math("New words · Numbers and sentences","Learner's Book pages 147–158.",[
      fillA("nw-45","45 chairs: write 45 in words.",["forty-five","forty five"],"🪑"),
      fillA("nw-67","Write 67 in words.",["sixty-seven","sixty seven"],"🔢"),
      fillA("nw-99","Write the number: ninety-nine.",["99"],"🔢"),
      order("nw-ord",["are","Addition and subtraction","connected","closely"],["Addition and subtraction are closely connected"],"🔗"),
      flex("nw-s1","Write a sentence: what is the inverse of addition?",["Subtraction is the inverse of addition.","subtraction inverse","subtract inverse"],"✍️")
    ],"forty-five · sixty-seven · 99 · Addition and subtraction are closely connected. · Subtraction is the inverse of addition."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 148–168. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","fact family",IMG("u10-fact-houses"),["fact family"]),
      try2("cp-t1",["fact family"]),
      copy1("cp-c2","place value grid",IMG("u10-place-value"),["place value grid"]),
      try2("cp-t2",["place value grid"]),
      copy1("cp-c3","counting stick",IMG("u10-counting-stick"),["counting stick"]),
      try2("cp-t3",["counting stick"])
    ],"Words: fact family · place value grid · counting stick."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["product"]),
      listen("cp-l2",["quotient"])
    ],"You heard: product · quotient."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u10-place-value")},{img:IMG("u10-fact-houses")},{img:IMG("u10-counting-stick")},{img:IMG("u10-project-grids1")}],["counting stick", "100 square", "place value grid", "fact family"],["place value grid", "fact family", "counting stick", "100 square"])
    ],"picture 1: place value grid · picture 2: fact family · picture 3: counting stick · picture 4: 100 square."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 148–168. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","Multiplication tables are lists of ___ about one number.",["facts"],"📝"),
      fillA("cp-g2","Division is all about equal ___, just like multiplication.",["groups"],"📝"),
      fillA("cp-g3","Addition and subtraction are closely ___.",["connected"],"📝")
    ],"Multiplication tables are lists of facts about one number. Division is all about equal groups, just like multiplication. Addition and subtraction are closely connected.",{say:"Multiplication tables are lists of facts about one number. Division is all about equal groups, just like multiplication. Addition and subtraction are closely connected.",wordBank:["facts", "groups", "connected", "product"]})
  ];
  reg(10,"Calculating","Primary Mathematics 2 · Unit 10 · Learner's Book pp. 146–169 (Project 5) · Workbook pp. 152–174",
    [["Getting started","Calculating",1],["10.1 Adding and subtracting","Learner's Book",4],["10.2 Addition and subtraction","Learner's Book",3],["10.3 Multiplication","Learner's Book",2],
     ["10.4 Division","Learner's Book",2],["Check your progress","Learner's Book page 167",1],["Project 5","100 square",1],
     ["Workbook 10.1–10.4","Focus · Practice · Challenge",5],["New question types","Tables, ten-frames, counters",4],["New words","Glossary words, number words, sentences",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U10,[
      remember(10,"Calculating",[
        "swap: exchange one thing for another. For example, when you swap the digits in 37, it becomes 73.",
        "total: how many altogether; the answer after addition (42 + 35 = 77).",
        "Example: 67 − 32: split each number into tens and ones: 60 − 30 = 30 and 7 − 2 = 5, 30 + 5 = 35.",
        "inverse: when one action reverses or undoes another action, they are the inverse of each other. Subtraction is the inverse of addition and addition is the inverse of subtraction.",
        "fact family: the family of calculations which all use the same three numbers, for example, 2 + 3 = 5, 5 = 2 + 3, 3 + 2 = 5, 5 = 3 + 2, 5 − 3 = 2, 2 = 5 − 3, 5 − 2 = 3, 3 = 5 − 2.",
        "Tip: Round each number to the nearest 10 to estimate your answer.",
        "product: the result of multiplication, for example, 5 × 3 = 15.",
        "Tip: You can use one multiplication fact to find another, doubling any fact about 5× to find a 10× fact.",
        "quotient: the result of division, for example, 20 ÷ 5 = 4.",
        "Tip: Finding a half or a quarter is the same as dividing by 2 and 4."
      ,
        "estimate: a sensible guess, using what you know.",
        "place value grid: chart used to represent numbers in tens and ones."
      ],[
        "Example: Find the difference between 26 and 38: count on ten to 36, then ones to 37, 38. That's 12. 38 − 26 = 12.",
        "Example: Fact family for 7 = 4 + 3: 4 + 3 = 7, 7 = 4 + 3, 3 + 4 = 7, 7 = 3 + 4, 7 − 4 = 3, 3 = 7 − 4, 7 − 3 = 4, 4 = 7 − 3.",
        "Tip: When a product and a quotient have the same value, the facts are equivalent in value (6 × 1 = 12 ÷ 2)."
      ]),
      {id:"u10-intro",title:"Unit 10 · Calculating",byline:"Learner's Book page 147",mode:"reference",say:true,images:[IMG("u10-intro")],
       text:"We add, subtract, multiply and divide to solve all sorts of everyday problems.\nWhen there is an event in the school hall, you can help by getting the correct number of chairs and arranging them in groups or rows for the event.\n21 + 24 = 45. That's 9 towers of 5: 45 ÷ 5 = 9. Should we have some spare chairs? Another tower of 5? Do we put them in rows of 5 or 10? We could put two tables together and have 10 chairs around each table."},
      {id:"u10-we1",title:"Worked example 1 · 67 − 32",byline:"Learner's Book page 149",mode:"reference",say:true,images:[IMG("u10-we1")],
       text:"67 − 32\nCross out 1, 2, 3 of the tens beans. Cross out 1, 2 of the ones beans. I have crossed out 32. I can count what I have not crossed out to find the answer.\n67 − 32 = 60 − 30 + 7 − 2 = 30 + 5 = 35. I split each number into tens and ones.\nI like to write the calculation out like the place value grid. I subtracted the ones then the tens."},
      {id:"u10-ff",title:"10.2 Connecting addition and subtraction",byline:"Learner's Book pages 154–157",mode:"reference",say:true,images:[IMG("u10-part-whole"),IMG("u10-fact-houses")],
       text:"Addition and subtraction are closely connected. You can use the inverse calculation to help you estimate the solution, check the calculation, find a missing digit or number and much more."},
      {id:"u10-p5",title:"Project 5 · 100 square",byline:"Learner's Book pages 168–169",mode:"reference",say:true,images:[IMG("u10-project-grids1"),IMG("u10-project-grids2")],
       text:"Here are pictures of parts of a 100 square. Fill in the empty squares in each of these with the correct numbers.\nNow we are looking at some diagonal lines of numbers taken from a 100 square. What does the question mark represent in each of these diagonal lines?\nThis next grid has something special! Look at the number in the top right-hand corner and compare it to the number in the bottom left-hand corner. What do you notice?"},
      {id:"u10-wbwe1",title:"Worked example 1 · Find the difference",byline:"Workbook page 154",mode:"reference",say:true,images:[IMG("u10-wb-we1")],
       text:"Find the difference between 26 and 38. Show both numbers on a 100 square or number line.\nCount on from 26 to 38. I counted on ten to 36. Then I counted on in ones to 37 then 38. That's 12. The difference between 26 and 38 is 12.\nAnswer: 38 − 26 = 12"}
    ]);

  // ═════════ UNIT 11 · Geometry (2) — LB pp. 170–181 · WB pp. 175–186 ═════════
  // Rùa LB173: đi lên, rẽ phải (cùng chiều), rẽ trái (ngược chiều), rẽ phải, rẽ trái → 2 cùng chiều, 2 ngược chiều, 4 góc vuông.
  // Đường xám WB177: cùng chiều 3, ngược chiều 2, tổng 5 (2 dấu × đầu đã in sẵn trong sách).
  // Hình giống nhau khi quay đủ vòng (WB179): mũi tên 1, nửa tròn 1, hình vuông 4, hình chữ nhật 2. Con quay CYP LB181: 2, 3, 5, 6.
  const ARROW_SHAPES={"up":"emoji:⬆️","right":"emoji:➡️","down":"emoji:⬇️","left":"emoji:⬅️"};
  const U11=[
    math("Learner's Book · Getting started","Learner's Book page 170. When the girl gets to the end of the path, what turn will she make?",[
      pic(fixed("p1","Path 1: left or right?",["left","right"],"right","🛤️"),IMG("u11-gs-path1")),
      pic(fixed("p2","Path 2: left or right?",["left","right"],"left","🛤️"),IMG("u11-gs-path2"))
    ],"Path 1 bends to the right: a right turn. Path 2 bends to the left: a left turn.",{readingId:"u11-gs"}),
    math("Learner's Book 11.1 · Angles and turns","Learner's Book pages 171–172. There are angles everywhere! Look at this clock.",[
      pic(choice("cw","Clock hands turn. What is the direction that they move called?",["clockwise","anticlockwise","whole turn"],"clockwise","🕒"),IMG("u11-clock")),
      choice("ra","A right angle is a ___.",["quarter turn","half turn","whole turn"],"quarter turn","📐"),
      choice("half","Which turn makes something face the opposite direction?",["a half turn","a quarter turn","a whole turn"],"a half turn","↩️")
    ],"Clock hands move clockwise; anticlockwise is the opposite direction. A right angle is a quarter turn. A half turn makes something face the opposite direction. A whole turn makes it face the same direction again.",{readingId:"u11-intro"}),
    math("Learner's Book 11.1 · Exercise 11.1","Learner's Book page 173 · question 1. The tortoise always looks in the direction he is walking. He travels along the green path.",[
      pic(fill("tcw","How many times did he turn a quarter turn clockwise?","2","🐢"),IMG("u11-tortoise")),
      pic(fill("tacw","How many times did he turn a quarter turn anticlockwise?","2","🐢"),IMG("u11-tortoise")),
      pic(fill("tall","How many right angle turns did he make altogether?","4","🐢"),IMG("u11-tortoise"))
    ],"Up, then clockwise (right) along, then anticlockwise (left) up, then clockwise (right) along, then anticlockwise (left) up to home: 2 clockwise + 2 anticlockwise = 4 right angle turns."),
    math("Learner's Book 11.1 · Exercise 11.1","Learner's Book page 175 · questions 3 and 4.",[
      pic(choice("down","Turn the arrow a half turn clockwise. Which way does it point now?",["down","up","left"],"down","⬇️"),IMG("u11-half-turn-shapes")),
      pic(fill("two","How many half turns are needed to make the arrow look identical again?","2","🔁"),IMG("u11-half-turn-shapes")),
      pic(choice("spotB","Turn shape B a quarter turn anticlockwise. Where will the red spot be?",["on the left","on the right","at the bottom"],"on the left","🔴"),IMG("u11-quarter-shapes"))
    ],"After a half turn the arrow points down; 2 half turns make a whole turn and it looks the same again. A quarter turn anticlockwise moves the top spot to the left."),
    math("Learner's Book 11.1 · Let's investigate","Learner's Book page 176. You have 2 sticks: 1 red and 1 blue.",[
      choice("four","How can you make four right angles with 2 sticks?",["Put one stick across the middle of the other, like a +","Put the sticks end to end in a line","Put the sticks side by side"],"Put one stick across the middle of the other, like a +","➕")
    ],"Crossing the sticks over each other at the middle, like a +, makes 4 right angles."),
    math("Learner's Book 11.2 · Circles","Learner's Book pages 177–178. A circle is a round 2D shape.",[
      pic(choice("dist","All points on the edge of the circle are the same ___ to the centre.",["distance","colour","angle"],"distance","⭕"),IMG("u11-circles")),
      pic(choice("folds","Fold a paper circle in half, open it, turn it a little and fold again. Where is the centre?",["where the two folds meet","on the edge","at the end of one fold"],"where the two folds meet","📄"),IMG("u11-circles")),
      pic(fill("rt","Draw lines for a quarter turn clockwise, a quarter turn anticlockwise, a half turn clockwise, a half turn anticlockwise and a full turn. How many of these make a right angle at the centre?","2","📐"),IMG("u11-turn-circles"))
    ],"All points on the edge are the same distance to the centre. The centre is where the two folds meet. Only the 2 quarter turns make a right angle; a half turn makes a straight line.",{readingId:"u11-circ"}),
    math("Learner's Book 11.2 · Let's investigate","Learner's Book page 179. As bike wheels turn, the shape of the wheels stays the same.",[
      pic(free("wheels","Look at these 2 wheels. Write 1 thing that is the same and 1 thing that is different."),IMG("u11-wheels"))
    ],"Same: both are circles with a centre and spokes. Different: the number and shape of the spokes."),
    math("Learner's Book · Check your progress","Learner's Book pages 180–181.",[
      pic(choice("centre","Which of these dots shows the centre of the circle?",["the 1st circle","the 2nd circle","the 3rd circle","the 4th circle"],"the 3rd circle","🎯"),IMG("u11-cyp-dots")),
      pic(choice("acw","The red spot is in the top right corner. Where will it be after a quarter turn anticlockwise?",["top left corner","bottom right corner","bottom left corner"],"top left corner","↺"),IMG("u11-cyp-spot")),
      pic(choice("cw2","Where will it be after a quarter turn clockwise?",["bottom right corner","top left corner","bottom left corner"],"bottom right corner","↻"),IMG("u11-cyp-spot")),
      pic(fill("sp3","How many times does the orange spinning toy (3 arms) look the same during a full turn?","3","🌀"),IMG("u11-cyp-spinners")),
      pic(fill("sp6","How many times does the blue spinning toy (6 arms) look the same during a full turn?","6","🌀"),IMG("u11-cyp-spinners"))
    ],"The 3rd dot is in the middle. Top right → quarter turn anticlockwise → top left; quarter turn clockwise → bottom right. The spinners look the same 2, 3, 5 and 6 times."),
    // ── Workbook ──
    math("Workbook 11.1 · Worked example 1","Workbook pages 175–176. How can Sofia get home? Colour a route that she takes.",[
      pic(choice("tree","“She can turn clockwise and then anticlockwise at the end.” Why can't she do that?",["There will be a tree in the way.","There will be a pond in the way.","The house is behind her."],"There will be a tree in the way.","🌴"),IMG("u11-wb-we1")),
      pic(choice("pond","“She can walk forward and then turn clockwise at the top.” Why can't she do that?",["There will be a pond in the way.","There will be a tree in the way.","She will walk off the grid."],"There will be a pond in the way.","💧"),IMG("u11-wb-we1"))
    ],"The tree blocks the first route and the pond blocks the second, so Sofia walks up, turns clockwise, then anticlockwise, then clockwise to get home."),
    math("Workbook 11.1 · Focus","Workbook page 177 · question 1. Follow the grey path and make a cross at every right angle quarter turn you make. The first two have been done for you.",[
      pic(fill("g5","How many right angle turns did you make?","5","✖️"),IMG("u11-wb-grey-path")),
      pic(fill("gacw","How many anticlockwise turns?","2","↺"),IMG("u11-wb-grey-path")),
      pic(fill("gcw","How many clockwise turns?","3","↻"),IMG("u11-wb-grey-path"))
    ],"Up, clockwise, anticlockwise, clockwise, clockwise (down), anticlockwise: 5 right angle turns, 3 clockwise and 2 anticlockwise."),
    math("Workbook 11.1 · Focus","Workbook page 179 · question 3. Predict and check how many times these shapes look identical as they complete a whole turn.",[
      pic(fill("sq","The square","4","⬜"),IMG("u11-wb-shapes")),
      pic(fill("rect","The rectangle","2","▭"),IMG("u11-wb-shapes")),
      pic(fill("arr","The arrow","1","⬆️"),IMG("u11-wb-shapes"))
    ],"Square: 4 times (after every quarter turn). Rectangle: 2 times (after every half turn). Arrow and half circle: only 1 time (at the end of the whole turn)."),
    math("Workbook 11.1 · Practice","Workbook pages 180–181 · questions 5 and 6. Shape A is a double arrow pointing left and right.",[
      pic(choice("aq","Which shape shows Shape A after a quarter turn?",["the double arrow pointing up and down","the double arrow pointing left and right"],"the double arrow pointing up and down","↕️"),IMG("u11-wb-shapeA-whole-quarter")),
      pic(choice("ah","Which shape shows Shape A after a half turn?",["the double arrow pointing left and right","the double arrow pointing up and down"],"the double arrow pointing left and right","↔️"),IMG("u11-wb-shapeA-half")),
      pic(choice("h3","The arrow points right. Which way will it point at the end of 3 half turns clockwise?",["left","right","up"],"left","⬅️"),IMG("u11-wb-half3"))
    ],"A quarter turn makes the double arrow point up and down; a half turn makes it point left and right again. 3 half turns = 1 whole turn + 1 half turn, so the arrow points left."),
    math("Workbook 11.1 · Challenge","Workbook page 183 · question 8. Lyra the ladybird is facing the butterfly. She wants to see the spider. She says, 'I can make a half turn clockwise or I can make two quarter turns anticlockwise.'",[
      pic(multi("lyra","How else can Lyra turn to see the spider? Choose 2.",["a half turn anticlockwise","two quarter turns clockwise","a quarter turn clockwise","a whole turn"],["a half turn anticlockwise","two quarter turns clockwise"],"🐞"),IMG("u11-wb-lyra")),
      pic(choice("worm","Now Lyra is facing the spider. Which turn makes her see the worm?",["a quarter turn anticlockwise","a quarter turn clockwise","a half turn"],"a quarter turn anticlockwise","🪱"),IMG("u11-wb-lyra"))
    ],"Half turn clockwise = half turn anticlockwise = two quarter turns either way. Facing the spider (down), a quarter turn anticlockwise turns her to the worm on the right (or three quarter turns clockwise)."),
    math("Workbook 11.2 · Circles","Workbook pages 185–186.",[
      pic(choice("wc","Which circle shows the centre dot?",["the 1st circle","the 2nd circle","the 3rd circle","the 4th circle"],"the 4th circle","🎯"),IMG("u11-wb-centre")),
      pic(fill("c8","The distance from one edge to the other through the centre is 8 centimetres. How long is one line from the centre to an edge? (cm)","4","📏"),IMG("u11-wb-distances")),
      pic(fill("c12","The distance through the centre is 12 centimetres. How long is one line from the centre to an edge? (cm)","6","📏"),IMG("u11-wb-distances")),
      pic(fill("lines","Join 4 sets of opposite numbers on the clock (12 and 6, 1 and 7 …). How many lines come from the centre to the edge?","8","🕛"),IMG("u11-wb-clock"))
    ],"The 4th dot is in the middle. From the centre to the edge is half of the distance through the centre: 8 → 4 cm, 10 → 5 cm, 12 → 6 cm. 4 lines through the centre make 8 lines from the centre to the edge, all the same length."),
    // ── Dạng linh động ──
    math("Turning an arrow","Source: Learner's Book page 171 and Workbook page 179 · new question types. The arrow points up.",[
      vis(shapes(choice("q1","A quarter turn clockwise. Which way does it point?",["up","right","down","left"],"right","↻"),ARROW_SHAPES),V.row(["emoji:⬆️"])),
      vis(shapes(choice("q2","A quarter turn anticlockwise. Which way does it point?",["up","right","down","left"],"left","↺"),ARROW_SHAPES),V.row(["emoji:⬆️"])),
      vis(shapes(choice("q3","A half turn. Which way does it point?",["up","right","down","left"],"down","↩️"),ARROW_SHAPES),V.row(["emoji:⬆️"])),
      vis(shapes(choice("q4","A whole turn. Which way does it point?",["up","right","down","left"],"up","🔄"),ARROW_SHAPES),V.row(["emoji:⬆️"]))
    ],"Quarter turn clockwise: up → right. Quarter turn anticlockwise: up → left. Half turn: up → down. Whole turn: back to up."),
    math("Looks the same in a whole turn","Source: Workbook page 179 and Learner's Book page 181 · new question types.",[
      vis(fill("t1","How many times does the square look the same in a whole turn?","4","⬜"),V.table(["Shape","Looks the same"],[["arrow","1"],["rectangle","2"],["square","?"]])),
      vis(fill("t2","A spinning toy has 5 arms. How many times does it look the same during a full turn?","5","🌀"),V.table(["Spinning toy","Looks the same"],[["2 ends","2"],["3 arms","3"],["5 arms","?"],["6 arms","6"]]))
    ],"Square 4 times; a toy with 5 equal arms looks the same 5 times."),
    // ── New words (spec mục 7) ──
    math("New words · Turns and angles","Learner's Book pages 171–178 and the Glossary. Write the word.",[
      word("nw-angle","Glossary: a measurement of turn.",["angle"],"📐"),
      word("nw-cw","Glossary: in the direction in which the hands of a clock move.",["clockwise"],"↻"),
      word("nw-acw","Glossary: in the opposite direction to the movement of the hands of a clock.",["anticlockwise","counterclockwise","counter-clockwise"],"↺"),
      word("nw-ra","Glossary: a quarter turn.",["right angle"],"📐"),
      word("nw-qt","Glossary: a quarter of a whole turn, it can be clockwise or anticlockwise.",["quarter turn"],"↪️"),
      word("nw-ht","Glossary: to move something around a fixed point so that it faces the opposite direction.",["half turn"],"↩️"),
      word("nw-wt","Glossary: to move something around a fixed point until it faces the same direction again.",["whole turn"],"🔄"),
      word("nw-dist","Glossary: the length of space between two points.",["distance"],"📏")
    ],"angle · clockwise · anticlockwise · right angle · quarter turn · half turn · whole turn · distance."),
    math("New words · Circles and sentences","Learner's Book pages 171–180.",[
      vis(word("nw-circle","What is this 2D shape? Write the word.",["circle"],"⚪"),V.row(["circle:white"])),
      pic(word("nw-centre","The dot in the middle of the 3rd circle shows the middle point of the shape. It is the ___.",["centre","center"],"🎯"),IMG("u11-cyp-dots")),
      order("nw-ord",["have","circles","a centre","All"],["All circles have a centre","All circles have a center"],"⭕"),
      flex("nw-s1","Write a sentence: what is a right angle?",["A right angle is a quarter turn.","right angle quarter","right angle quarter turn"],"✍️")
    ],"circle · centre (center) · All circles have a centre. · A right angle is a quarter turn."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 171–181. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","clockwise",IMG("u11-clock"),["clockwise"]),
      try2("cp-t1",["clockwise"]),
      copy1("cp-c2","circle",IMG("u11-wb-centre"),["circle"]),
      try2("cp-t2",["circle"]),
      copy1("cp-c3","centre",IMG("u11-cyp-dots"),["centre", "center"]),
      try2("cp-t3",["centre", "center"])
    ],"Words: clockwise · circle · centre."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["anticlockwise", "counterclockwise", "counter-clockwise"]),
      listen("cp-l2",["right angle"])
    ],"You heard: anticlockwise · right angle."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u11-tortoise")},{img:IMG("u11-wheels")},{img:IMG("u11-wb-clock")},{img:IMG("u11-wb-lyra")}],["clock", "ladybird", "tortoise", "wheels"],["tortoise", "wheels", "clock", "ladybird"])
    ],"picture 1: tortoise · picture 2: wheels · picture 3: clock · picture 4: ladybird."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 171–181. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","An angle is the space between two ___.",["lines"],"📝"),
      fillA("cp-g2","All circles have a ___.",["centre", "center"],"📝"),
      fillA("cp-g3","A circle is a round ___ shape.",["2D", "2 D", "two D"],"📝")
    ],"An angle is the space between two lines. All circles have a centre. A circle is a round 2D shape.",{say:"An angle is the space between two lines. All circles have a centre. A circle is a round 2D shape.",wordBank:["lines", "centre", "2D", "square"]})
  ];
  reg(11,"Geometry 2","Primary Mathematics 2 · Unit 11 · Learner's Book pp. 170–181 · Workbook pp. 175–186",
    [["Getting started","Left and right turns",1],["11.1 Angles and turns","Learner's Book",4],["11.2 Circles","Learner's Book",2],["Check your progress","Learner's Book pages 180–181",1],
     ["11.1 Angles and turns","Workbook",5],["11.2 Circles","Workbook",1],["New question types","Turns and shapes",2],["New words","Turns, angles and circles",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U11,[
      remember(11,"Geometry 2",[
        "angle: a measurement of turn. An angle is the space between two lines.",
        "clockwise: in the direction in which the hands of a clock move.",
        "anticlockwise: in the opposite direction to the movement of the hands of a clock.",
        "quarter turn: a quarter of a whole turn, it can be clockwise or anticlockwise.",
        "half turn: to move something around a fixed point so that it faces the opposite direction. The movement can be clockwise or anticlockwise.",
        "whole turn: to move something around a fixed point until it faces the same direction again.",
        "right angle: a quarter turn.",
        "centre: the middle point of a shape. All circles have a centre.",
        "distance: the length of space between two points. All points on the edge of the circle are the same distance to the centre.",
        "Tip: Fold a paper circle in half, open it, turn it a little and fold again. The centre is where the two folds meet."
      ,
        "angle: a measurement of turn.",
        "distance: the length of space between two points."
      ],[
        "Tip: The tortoise (or elephant) always looks in the direction it is walking.",
        "Example: A half turn clockwise is the same as two quarter turns anticlockwise.",
        "Tip: A square looks the same 4 times in a whole turn; a rectangle 2 times."
      ]),
      {id:"u11-gs",title:"Right turn and left turn",byline:"Learner's Book page 170",mode:"reference",say:true,images:[IMG("u11-gs-turns")],text:"This is a right turn. This is a left turn."},
      {id:"u11-intro",title:"Unit 11 · Geometry 2",byline:"Learner's Book pages 171–172",mode:"reference",say:true,images:[IMG("u11-intro"),IMG("u11-clock")],
       text:"This unit will teach you about turns and angles. These are quarter turns. These are half turns. This is a whole turn. An angle is the space between two lines. All circles have a centre. You will also learn about circles.\nThere are angles everywhere! Look at this clock. The minute hand and hour hand make an angle where they meet. Clock hands also turn. The direction that they move is called clockwise. Anticlockwise is the opposite direction."},
      {id:"u11-circ",title:"11.2 Circles",byline:"Learner's Book page 177",mode:"reference",say:true,images:[IMG("u11-circles")],
       text:"A circle is a round 2D shape. All points on the edge of the circle are the same distance to the centre.\nAsk your teacher for a paper circle. Fold it in half exactly, then open it out. Turn the circle a little bit then fold it again. Open it out. The centre of the circle is where the two folds meet.\nAny line that is drawn from one edge to the other and through the centre of the circle makes a line of symmetry.\nCircles are all over the world: in art, nature, buildings, and in our homes."}
    ]);

  // ═════════ UNIT 12 · Telling the time — LB pp. 182–192 · WB pp. 187–193 ═════════
  // Đồng hồ đọc từ ảnh: LB182: hồng 5 o'clock, xanh dương half past 3, cam half past 8, xanh lá half past 11.
  // LB189: xanh lá 2:15 (quarter past 2), cam 6:45 (quarter to 7). CYP LB192: đồng hồ 1 = 11:15, đồng hồ 2 = quarter to 11, digital 10:45.
  // WB187: 4:10, 10:25, 8:15, 6:05. WB189: 6:50, 5:45, 3:35. WB193 (odd one out): hàng 1 → đồng hồ 9:15 (thứ 3); hàng 2 → 06:00 (thứ 1);
  // hàng 3 → "10 minutes past 8" (thứ 3); hàng 4 → "20 minutes past 10" (thứ 4).
  const GS_TIMES=["5 o'clock","half past 3","half past 8","half past 11"];
  const QP=["quarter past 2","quarter to 7","quarter to 11","quarter past 4","quarter to 2","quarter past 7"];
  const DAY=["morning","afternoon","evening"];
  const ORD=["1st","2nd","3rd","4th"];
  const U12=[
    math("Learner's Book · Getting started","Learner's Book page 182. Count in fives to find the answers. Then match the times that are the same.",[
      fill("f7","5 × 7 = ___","35","5️⃣"),
      fill("f11","5 × 11 = ___","55","5️⃣"),
      pic(select("ca","Which time does this clock show?",GS_TIMES,"5 o'clock","🕔"),IMG("u12-gs-clock-a")),
      pic(select("cb","Which time does this clock show?",GS_TIMES,"half past 3","🕞"),IMG("u12-gs-clock-b")),
      pic(select("cc","Which time does this clock show?",GS_TIMES,"half past 8","🕣"),IMG("u12-gs-clock-c")),
      pic(select("cd","Which time does this clock show?",GS_TIMES,"half past 11","🕦"),IMG("u12-gs-clock-d"))
    ],"Counting in fives gives the minutes: 5 × 7 = 35, 5 × 11 = 55. Minute hand on 12 = o'clock; minute hand on 6 = half past: 5 o'clock, half past 3, half past 8, half past 11.",{readingId:"u12-intro"}),
    math("Learner's Book 12.1 · Telling the time","Learner's Book pages 184–185 · Exercise 12.1.",[
      fill("hour","How many minutes are in 1 hour?","60","⏰"),
      fill("halfh","How many minutes are in half an hour?","30","🕧"),
      choice("t1","20 minutes past 10 on a digital clock is ___",["10:20","20:10","10:02"],"10:20","📟"),
      choice("t2","5 minutes past 7 on a digital clock is ___",["7:05","7:50","5:07"],"7:05","📟"),
      choice("t3","25 minutes past 9 on a digital clock is ___",["9:25","9:52","25:09"],"9:25","📟")
    ],"1 hour = 60 minutes; half an hour = 30 minutes (not 12: there are 12 numbers on a clock, but 60 minutes). 20 past 10 = 10:20, 5 past 7 = 7:05, 25 past 9 = 9:25."),
    math("Learner's Book 12.1 · Minutes to the hour","Learner's Book pages 186–187 · Worked example 1 and question 4. '20 to' is the same as '40 past'.",[
      choice("to1","10 minutes to 4 on a digital clock is ___",["3:50","4:10","4:50"],"3:50","📟"),
      choice("to2","25 minutes to 1 on a digital clock is ___",["12:35","1:25","1:35"],"12:35","📟"),
      choice("to3","15 minutes to 6 on a digital clock is ___",["5:45","6:15","6:45"],"5:45","📟")
    ],"10 to 4 = 50 past 3 = 3:50. 25 to 1 = 35 past 12 = 12:35. 15 to 6 = 45 past 5 = 5:45.",{readingId:"u12-we1"}),
    math("Learner's Book 12.1 · Quarter past and quarter to","Learner's Book page 189 · question 5. Complete the clocks and write the time in words.",[
      pic(select("q1","Write the time in words.",QP,"quarter past 2","🕑"),IMG("u12-q5-clock1")),
      pic(select("q2","Write the time in words.",QP,"quarter to 7","🕡"),IMG("u12-q5-clock2")),
      pic(select("q3","Write the time in words.",QP,"quarter to 11","📟"),IMG("u12-q5-digital1")),
      pic(select("q4","Write the time in words.",QP,"quarter past 4","📟"),IMG("u12-q5-digital2"))
    ],"Minute hand on 3 = quarter past; minute hand on 9 = quarter to. 2:15 = quarter past 2; 6:45 = quarter to 7; 10:45 = quarter to 11; 4:15 = quarter past 4.",{readingId:"u12-we2"}),
    math("Learner's Book 12.1 · Morning, afternoon or evening?","Learner's Book pages 190–191 · question 6. Draw a ring around the correct time of day.",[
      pic(fixed("d1","Quarter to 5: children play football in the park.",DAY,"afternoon","⚽"),IMG("u12-scene-football")),
      pic(fixed("d2","Quarter past 3: children leave school.",DAY,"afternoon","🏫"),IMG("u12-scene-school")),
      pic(fixed("d3","Quarter to 8: a boy eats breakfast.",DAY,"morning","🥣"),IMG("u12-scene-breakfast")),
      pic(fixed("d4","Quarter past 8: a mother reads a story in bed.",DAY,"evening","📖"),IMG("u12-scene-bedtime"))
    ],"Football after school at quarter to 5 and going home at quarter past 3: afternoon. Breakfast at quarter to 8: morning. Bedtime story at quarter past 8: evening."),
    math("Learner's Book 12.1 · Let's investigate","Learner's Book page 188. The minute hand is pointing to an odd number greater than 6.",[
      multi("odd","Which numbers could the minute hand point to? Choose 3.",["7","8","9","11","5","10"],["7","9","11"],"🔢")
    ],"Odd numbers greater than 6 on a clock: 7, 9 and 11, so 35, 45 or 55 minutes past the hour."),
    math("Learner's Book · Check your progress","Learner's Book page 192.",[
      pic(multi("qt11","Which clocks show quarter to 11? Choose 2.",["the 1st clock","the 2nd clock","11:45","10:45"],["the 2nd clock","10:45"],"🕥"),IMG("u12-cyp-quarter-to-11")),
      choice("t12","20 minutes to 12 on a digital clock is ___",["11:40","12:20","11:20"],"11:40","📟"),
      choice("t6","5 minutes to 6 on a digital clock is ___",["5:55","6:05","6:55"],"5:55","📟"),
      multi("sofia","Sofia brushed her teeth at 10 minutes past 8. Which times of the day could she have written? Choose 2.",["morning","afternoon","evening"],["morning","evening"],"🪥")
    ],"Quarter to 11 = 10:45: the 2nd clock and 10:45 (the 1st clock shows quarter past 11, and 11:45 is quarter to 12). 20 to 12 = 11:40; 5 to 6 = 5:55. 10 past 8 can be in the morning or the evening."),
    // ── Workbook ──
    math("Workbook 12.1 · Focus","Workbook pages 187–190. Complete the digital clocks to match the analogue clocks.",[
      pic(choice("w1","What time does this clock show?",["4:10","2:20","10:04"],"4:10","🕓"),IMG("u12-wb-clock1")),
      pic(choice("w2","What time does this clock show?",["10:25","5:50","10:05"],"10:25","🕥"),IMG("u12-wb-clock2")),
      pic(choice("w3","What time does this clock show?",["8:15","3:40","8:03"],"8:15","🕗"),IMG("u12-wb-clock3")),
      pic(choice("w4","What time does this clock show?",["6:05","1:30","6:01"],"6:05","🕕"),IMG("u12-wb-clock4")),
      fill("qh","How many minutes are there in quarter of an hour?","15","¼")
    ],"The long hand shows the minutes (count in fives), the short hand shows the hour: 4:10, 10:25, 8:15, 6:05. A quarter of an hour is 15 minutes."),
    math("Workbook 12.1 · Focus","Workbook page 189 · question 3. Make each pair of clocks show the same time.",[
      pic(choice("p1","What time does this clock show?",["6:50","10:30","7:50"],"6:50","🕡"),IMG("u12-wb-q3-clock1")),
      pic(choice("p3","What time does this clock show?",["3:35","7:15","4:35"],"3:35","🕞"),IMG("u12-wb-q3-clock3"))
    ],"Long hand on 10 = 50 minutes, short hand nearly at 7: 6:50. Long hand on 7 = 35 minutes, short hand between 3 and 4: 3:35."),
    math("Workbook 12.1 · Practice","Workbook page 191 · question 6. Draw a ring around the correct time of day.",[
      pic(fixed("s1","Quarter past 9: “Good morning!”",DAY,"morning","🏫"),IMG("u12-wb-scene1")),
      pic(fixed("s2","Quarter to 7: “Can I watch TV before I go to bed?”",DAY,"evening","📺"),IMG("u12-wb-scene2")),
      pic(fixed("s3","Quarter to 4: “Welcome to After Schools Club”",DAY,"afternoon","✏️"),IMG("u12-wb-scene3"))
    ],"Good morning at quarter past 9: morning. TV before bed at quarter to 7: evening. After school club at quarter to 4: afternoon."),
    math("Workbook 12.1 · Challenge","Workbook pages 192–193.",[
      pic(fill("spin","“My spin for the hour was 3. My spin for the minutes was 7.” 5 × 7 = ___ minutes past the hour.","35","🎡"),IMG("u12-wb-spinner")),
      pic(choice("spin2","35 minutes past 3 is the same as ___",["25 to 4","35 to 4","25 to 3"],"25 to 4","🎡"),IMG("u12-wb-spinner")),
      pic(fixed("o1","Draw a ring around the odd one out in this row.",ORD,"3rd","🔍"),IMG("u12-wb-odd1")),
      pic(fixed("o2","Draw a ring around the odd one out in this row.",ORD,"1st","🔍"),IMG("u12-wb-odd2")),
      pic(fixed("o3","Draw a ring around the odd one out in this row.",ORD,"3rd","🔍"),IMG("u12-wb-odd3")),
      pic(fixed("o4","Draw a ring around the odd one out in this row.",ORD,"4th","🔍"),IMG("u12-wb-odd4")),
      choice("dollar","A quarter dollar is 25c. A half dollar is 50c. How could this confuse people when reading the time?",["A quarter of an hour is 15 minutes, not 25.","A quarter of an hour is 25 minutes.","Half an hour is 50 minutes."],"A quarter of an hour is 15 minutes, not 25.","💵")
    ],"5 × 7 = 35: 35 minutes past 3 = 25 to 4. Odd ones out: the clock showing quarter past 9; 06:00; 10 minutes past 8; 20 minutes past 10. A quarter hour is 15 minutes and half an hour is 30 minutes, but a quarter dollar is 25c and a half dollar is 50c."),
    // ── Dạng linh động ──
    math("Count in fives on the clock","Source: Learner's Book pages 182 and 186 · new question types. Each number on the clock is 5 more minutes past the hour.",[
      vis(fill("m3","The minute hand points to 3. How many minutes past the hour?","15","🕒"),V.table(["Number","1","2","3","4","5","6"],[["Minutes past","5","10","?","20","25","30"]])),
      vis(fill("m8","The minute hand points to 8. How many minutes past the hour?","40","🕗"),V.table(["Number","7","8","9","10","11","12"],[["Minutes past","35","?","45","50","55","60"]])),
      vis(fill("to20","20 to 5 is the same as ___ minutes past 4.","40","🔄"),V.table(["Minutes to","5","10","15","20"],[["Minutes past","55","50","45","?"]]))
    ],"Count in fives: 3 → 15 minutes, 8 → 40 minutes. 20 minutes to the next hour = 40 minutes past the hour (20 + 40 = 60)."),
    // ── New words (spec mục 7) ──
    math("New words · Telling the time","Learner's Book pages 182–189. Write the time in words.",[
      pic(word("nw-5","What time is it? Write it in words.",["five o'clock","5 o'clock","five oclock"],"🕔"),IMG("u12-gs-clock-a")),
      pic(word("nw-h3","What time is it? Write it in words.",["half past three","half past 3"],"🕞"),IMG("u12-gs-clock-b")),
      pic(word("nw-qp2","What time is it? Write it in words.",["quarter past two","quarter past 2"],"🕑"),IMG("u12-q5-clock1")),
      pic(word("nw-qt7","What time is it? Write it in words.",["quarter to seven","quarter to 7"],"🕡"),IMG("u12-q5-clock2")),
      pic(word("nw-morning","A boy eats his breakfast at quarter to 8. Is it morning, afternoon or evening?",["morning"],"🥣"),IMG("u12-scene-breakfast"))
    ],"five o'clock · half past three · quarter past two · quarter to seven · morning."),
    math("New words · Clock words and numbers","Learner's Book pages 183–192 and the Glossary.",[
      word("nw-ana","Glossary: clock that shows the time using pointers called hands.",["analogue clock","analog clock"],"🕰️"),
      word("nw-dig","Glossary: a clock that shows the time in numbers only.",["digital clock"],"📟"),
      word("nw-sec","Glossary: a very short period of time, much shorter than a minute.",["second"],"⏱️"),
      fillA("nw-60","There are 60 minutes in 1 hour. Write 60 in words.",["sixty"],"⏰"),
      fillA("nw-15","A quarter of an hour is 15 minutes. Write 15 in words.",["fifteen"],"¼"),
      order("nw-ord",["leaves","Our train","at 20 past 10"],["Our train leaves at 20 past 10","Our train leaves at twenty past ten"],"🚆"),
      flex("nw-s1","Write a sentence: how many minutes are there in 1 hour?",["There are 60 minutes in 1 hour.","60 minutes","sixty minutes"],"✍️")
    ],"analogue clock · digital clock · second · sixty · fifteen · Our train leaves at 20 past 10. · There are 60 minutes in 1 hour."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 182–192. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","quarter past",IMG("u12-q5-clock1"),["quarter past"]),
      try2("cp-t1",["quarter past"]),
      copy1("cp-c2","quarter to",IMG("u12-q5-clock2"),["quarter to"]),
      try2("cp-t2",["quarter to"]),
      copy1("cp-c3","digital clock",IMG("u12-q5-digital1"),["digital clock"]),
      try2("cp-t3",["digital clock"])
    ],"Words: quarter past · quarter to · digital clock."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["analogue clock", "analog clock"]),
      listen("cp-l2",["minutes"])
    ],"You heard: analogue clock · minutes."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u12-gs-clock-a")},{img:IMG("u12-gs-clock-b")},{img:IMG("u12-gs-clock-c")},{img:IMG("u12-gs-clock-d")}],["half past 11", "half past 3", "5 o'clock", "half past 8"],["5 o'clock", "half past 3", "half past 8", "half past 11"])
    ],"picture 1: 5 o'clock · picture 2: half past 3 · picture 3: half past 8 · picture 4: half past 11."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 182–192. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","At quarter past, the minute hand on the analogue clock points to the ___.",["3"],"📝"),
      fillA("cp-g2","It is 15 minutes ___ the hour.",["past"],"📝"),
      fillA("cp-g3","At quarter to, the minute hand on the analogue clock points to the ___.",["9"],"📝")
    ],"At quarter past, the minute hand on the analogue clock points to the 3. It is 15 minutes past the hour. At quarter to, the minute hand on the analogue clock points to the 9.",{say:"At quarter past, the minute hand on the analogue clock points to the 3. It is 15 minutes past the hour. At quarter to, the minute hand on the analogue clock points to the 9.",wordBank:["3", "past", "9", "6"]})
  ];
  reg(12,"Telling the time","Primary Mathematics 2 · Unit 12 · Learner's Book pp. 182–192 · Workbook pp. 187–193",
    [["Getting started","Count in fives · o'clock and half past",1],["12.1 Telling the time","Learner's Book",5],["Check your progress","Learner's Book page 192",1],
     ["12.1 Telling the time","Workbook",4],["New question types","Minutes past and to",1],["New words","Time words and numbers",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U12,[
      remember(12,"Telling the time",[
        "analogue clock: clock that shows the time using pointers called hands.",
        "digital clock: a clock that shows the time in numbers only.",
        "Tip: There are 60 minutes in 1 hour and 30 minutes in half an hour. Count in fives for the minutes.",
        "quarter past: the time when the minute hand has travelled a quarter of the way around a clock; 15 minutes past the hour.",
        "quarter to: the time when the minute hand has travelled three-quarters of the way around a clock. There is a quarter of an hour until the next o'clock time.",
        "Example: 20 minutes to 5: the minute hand is at the 8, the hour hand is more than halfway beyond 4. 20 to is the same as 40 past, so the digital time is 4:40.",
        "Example: Quarter past: minute hand on the 3 (12:15). Quarter to: minute hand on the 9, 45 minutes past the hour (12:45)."
      ,
        "second: a very short period of time, much shorter than a minute."
      ],[
        "Tip: A quarter of an hour is 15 minutes.",
        "Example: Hour spin 3, minute spin 7: 5 × 7 = 35, 35 minutes past 3 = 25 to 4 = 03:35.",
        "Tip: Morning, afternoon or evening? Look at what people are doing in the picture."
      ]),
      {id:"u12-intro",title:"Unit 12 · Telling the time",byline:"Learner's Book page 183",mode:"reference",say:true,images:[IMG("u12-intro")],
       text:"In this unit, you will find out how analogue and digital clocks show the time in different ways.\nOur train leaves at 20 past 10. We're early! I wonder what 10:20 will look like on my watch ..."},
      {id:"u12-we1",title:"Worked example 1 · 20 minutes to 5",byline:"Learner's Book page 186",mode:"reference",say:true,images:[IMG("u12-we1")],
       text:"Make the analogue and digital clocks show 20 minutes to 5.\n1 Draw in the minute hand on the analogue clock. 20 minutes until the next hour is the same as 40 minutes past the hour. The minute hand must be at the 8.\n2 Now draw the hour hand on the analogue clock. The hour hand must be more than halfway beyond 4 but not as far as 5.\n3 Write the time in numbers on the digital clock. 20 to is the same as 40 past, so the digital time is 4:40."},
      {id:"u12-we2",title:"Worked example 2 · Quarter past and quarter to",byline:"Learner's Book page 188",mode:"reference",say:true,images:[IMG("u12-we2")],
       text:"What is the difference between quarter past and quarter to the hour?\nAt quarter past, the minute hand on the analogue clock points to the 3. It is 15 minutes past the hour. The digital clock shows the hour number and 15 minutes.\nAt quarter to, the minute hand on the analogue clock points to the 9. It is 45 minutes past the hour and 15 minutes to the next hour. The digital clock shows the hour number and 45 minutes."}
    ]);

  // ═════════ UNIT 13 · Measures (2) — LB pp. 193–209 (Project 6: pp. 208–209) · WB pp. 194–213 ═════════
  // Đọc từ ảnh: LB193 kẹp giấy: cân 1 = 4 kẹp, cân 2 = 8, cân 3 = 2, cân 4 = 10. Nhiệt kế LB195 chỉ 50.
  // WB195: kim cân táo + lê chỉ 60 g → lê 20 g. WB197: 2 ếch = 6 khối; WB198: 2 ếch = 8 viên kẹo; WB199: chim = 1 viên sỏi (cân thăng bằng).
  // WB203–204: hộp b = 10 − 4 = 6 kg; hộp c: 7 khối = 35 kg → 5 kg/khối. WB206: dứa = 4 táo = 40 khối (câu quả lê bỏ: khó đếm số chuối).
  // WB211 bình đo: bình 2 = 80 ml, bình 4 = 55 ml (bình 1, 3 vạch không rõ → không hỏi).
  // Project 6: mức nước 4 cốc theo vạch: cốc 1 = 4 vạch, cốc 2 = 2, cốc 3 = 3, cốc 4 = 1 → Arun cốc 2, Sofia cốc 4, Marcus cốc 3, Zara cốc 1.
  // LB201 Worked example 2 (bảng more/less của sách có vẻ sai) → chỉ dùng làm bài đọc, không hỏi.
  const CMP=["is more than","is less than","is the same as"];
  const CUPS=["cup 1","cup 2","cup 3","cup 4"];
  const U13=[
    math("Learner's Book · Getting started","Learner's Book page 193. The mass of a paper clip is half the mass of a block. The mass of a block is double the mass of a paper clip.",[
      pic(fill("s1","How many blocks will balance these paper clips?","2","📎"),IMG("u13-gs-scale1")),
      pic(fill("s4","How many blocks will balance these paper clips?","5","📎"),IMG("u13-gs-scale4"))
    ],"1 block balances 2 paper clips. 4 clips → 2 blocks. 10 clips → 5 blocks."),
    math("Learner's Book 13.1 · Mass and temperature","Learner's Book pages 194–195.",[
      choice("pencil","The mass of a light object such as a pencil is measured in ___.",["grams","kilograms","litres"],"grams","✏️"),
      choice("flour","A heavier object such as a bag of flour is measured in ___.",["kilograms","grams","millilitres"],"kilograms","🛍️"),
      pic(fill("temp","We measure temperature with a thermometer. What temperature does this thermometer show?","50","🌡️"),IMG("u13-thermometer"))
    ],"Light things such as a pencil: grams. Heavier things such as a bag of flour: kilograms. The red colour reaches 50. The hotter something is, the higher up the scale the colour goes.",{readingId:"u13-mass"}),
    math("Learner's Book 13.1 · Exercise 13.1","Learner's Book page 197 · question 1. The recipe for 12 chocolate chip cookies is below. How much of each would you need if you wanted to make 6 biscuits?",[
      pic(fill("cf","flour (grams)","50","🍪"),IMG("u13-cookies")),
      pic(fill("cb","butter (grams)","20","🧈"),IMG("u13-cookies"))
    ],"6 is half of 12, so halve each amount: 50 grams flour, 20 grams butter, 15 grams sugar, 10 grams chocolate chips.",{readingId:"u13-we1"}),
    math("Learner's Book 13.2 · Capacity","Learner's Book page 200. The capacity of an object such as a jug, a bowl or a bath is measured in litres.",[
      choice("drops","Smaller capacities are measured using millilitres. About how many drops of water make 1 millilitre?",["20","5","100"],"20","💧"),
      choice("tsp","A teaspoon can hold about ___.",["5 millilitres","5 litres","1 litre"],"5 millilitres","🥄")
    ],"20 drops of water make about 1 millilitre; a teaspoon can hold about 5 millilitres."),
    math("Learner's Book 13.2 · Exercise 13.2","Learner's Book page 202 · question 2. Jug 3 litres, bottle 1 litre, tank 10 litres.",[
      pic(fill("jb","The jug can hold ___ more litres than the bottle.","2","🫙"),IMG("u13-containers")),
      pic(fill("j4","The capacity of 4 jugs is ___ litres.","12","🫙"),IMG("u13-containers")),
      pic(fill("all","The total capacity of all containers is ___ litres.","14","🐠"),IMG("u13-containers"))
    ],"3 − 1 = 2 litres more. 4 jugs: 3 + 3 + 3 + 3 = 12 litres. All: 3 + 1 + 10 = 14 litres."),
    math("Learner's Book 13.2 · Exercise 13.2","Learner's Book page 203 · question 3. Draw a ring around the correct answer.",[
      pic(select("c1","4 litres ___ three 1 litre bottles.",CMP,"is more than","🥛"),IMG("u13-compare1")),
      pic(select("c2","5 litres ___ four ½ litre cups.",CMP,"is more than","🪣"),IMG("u13-compare2")),
      pic(select("c3","4 litres ___ three 1 litre bottles and two ½ litre cups.",CMP,"is the same as","🥛"),IMG("u13-compare3"))
    ],"3 bottles = 3 litres, less than 4 litres. 4 half litres = 2 litres, less than 5 litres. 1 + 1 + 1 + ½ + ½ = 4 litres: the same."),
    math("Learner's Book 13.2 · Exercise 13.2","Learner's Book pages 204–205 · questions 4–6.",[
      pic(choice("cup","1 litre fills 2 cups. How much does each cup hold?",["½ litre","1 litre","2 litres"],"½ litre","🥤"),IMG("u13-cups-jugs")),
      pic(choice("jug","2 litres fill 4 small jugs. How much does each small jug hold?",["½ litre","1 litre","¼ litre"],"½ litre","🫗"),IMG("u13-cups-jugs")),
      pic(multi("ml","Draw a ring round the objects where the capacity would be measured in millilitres. Choose 3.",["the spoon","the small medicine bottle","the measuring spoons","the fish bowl","the sink","the watering can"],["the spoon","the small medicine bottle","the measuring spoons"],"🥄"),IMG("u13-ml-objects")),
      fill("mugs","It takes 5 cups to fill a 1-litre jug. How many cups will it take to fill a 2-litre jug?","10","☕")
    ],"Half of 1 litre is ½ litre; 2 litres shared by 4 is ½ litre. Small amounts (spoons, medicine) are measured in millilitres. 5 cups for 1 litre, so 10 cups for 2 litres (count in fives)."),
    math("Learner's Book · Check your progress","Learner's Book pages 206–207.",[
      pic(choice("setB","Set B: which holds more?",["the four 2 litre jugs","the 4 litre bottle"],"the four 2 litre jugs","🫙"),IMG("u13-cyp-sets")),
      pic(choice("setC","Set C: which holds more?",["the three 4 litre bottles","the five 2 litre jugs"],"the three 4 litre bottles","🧴"),IMG("u13-cyp-sets")),
      fill("p5","Pancakes for 10 people use 4 cups of flour. How many cups of flour for 5 people?","2","🥞"),
      fill("p20","Pancakes for 10 people use 2 eggs. How many eggs for 20 people?","4","🥚")
    ],"B: 2 + 2 + 2 + 2 = 8 litres, more than 4 litres. C: 4 + 4 + 4 = 12 litres, more than 10 litres. 5 people: halve (2 cups flour, ½ litre milk, 1 egg). 20 people: double (8 cups flour, 2 litres milk, 4 eggs)."),
    math("Project 6 · Sorting orange juice","Learner's Book pages 208–209. The teacher poured out a cup of juice for Arun. Which cup belongs to which child?",[
      pic(select("sofia","Sofia: “I'd like half as much juice as Arun has.”",CUPS,"cup 4","🧃"),IMG("u13-project6")),
      pic(select("zara","Zara: “I'd like twice as much juice as Arun has.”",CUPS,"cup 1","🧃"),IMG("u13-project6")),
      pic(select("marcus","Marcus: “I'd like the same amount of juice as Arun and Sofia have put together.”",CUPS,"cup 3","🧃"),IMG("u13-project6")),
      pic(choice("jonas","Jonas's cup: how could you describe the amount of juice?",["more than Marcus but less than Zara","less than Sofia","the same as Arun"],"more than Marcus but less than Zara","🧃"),IMG("u13-jonas"))
    ],"Arun has cup 2 (2 marks). Sofia has half: cup 4 (1 mark). Zara has twice: cup 1 (4 marks). Marcus has Arun + Sofia: cup 3 (3 marks). Jonas's juice is between 3 and 4 marks.",{readingId:"u13-p6"}),
    // ── Workbook ──
    math("Workbook 13.1 · Focus","Workbook pages 194–196.",[
      fill("wcake","Arun needs 8 cups of flour for 10 small cakes. How many cups of flour for 5 small cakes?","4","🧁"),
      pic(fill("pear","The apple and the pear are on the scales. The apple has a mass of 40 grams. What is the mass of the pear? (grams)","20","🍐"),IMG("u13-wb-pear")),
      fill("cook","4 people use 100 grams flour for cookies. How many grams of flour for 2 people?","50","🍪"),
      choice("kg","3 kilograms + 2 kilograms = ___",["5 kilograms","6 kilograms","32 kilograms"],"5 kilograms","⚖️")
    ],"5 is half of 10: 4 cups of flour. The scales show 60 grams: 60 − 40 = 20 grams. 2 is half of 4: 50 grams flour. 3 + 2 = 5 kilograms."),
    math("Workbook 13.1 · Balance scales","Workbook pages 197–199 · question 5. Find the mass of each animal.",[
      pic(fill("frog","2 frogs balance the blocks. How many blocks is 1 frog?","3","🐸"),IMG("u13-wb-frogs")),
      pic(fill("sweet","2 frogs balance the sweets. How many sweets is 1 frog?","4","🍬"),IMG("u13-wb-sweets")),
      pic(fixed("pebble","1 bird balances 1 pebble. Ring the correct answer:",["2 pebbles are heavier than 1 bird.","2 pebbles are lighter than 1 bird."],"2 pebbles are heavier than 1 bird.","🐦"),IMG("u13-wb-bird"))
    ],"6 blocks ÷ 2 = 3 blocks for 1 frog. 8 sweets ÷ 2 = 4 sweets for 1 frog. 1 bird = 1 pebble, so 2 pebbles are heavier."),
    math("Workbook 13.1 · Practice","Workbook page 200 · questions 6 and 7.",[
      choice("order","Put these masses in order starting with the lightest: 32 grams, 9 grams, 26 grams, 82 grams, 54 grams, 100 grams.",["9, 26, 32, 54, 82, 100 grams","100, 82, 54, 32, 26, 9 grams","9, 32, 26, 54, 82, 100 grams"],"9, 26, 32, 54, 82, 100 grams","📉"),
      pic(choice("table","Draw a ring around the best estimate for the table.",["14 kilograms","1 gram"],"14 kilograms","🪑"),IMG("u13-wb-estimates")),
      pic(choice("key","Draw a ring around the best estimate for the key.",["26 grams","26 kilograms"],"26 grams","🔑"),IMG("u13-wb-estimates"))
    ],"Lightest to heaviest: 9, 26, 32, 54, 82, 100 grams. A table is heavy: 14 kilograms. A key is light: 26 grams."),
    math("Workbook 13.1 · Challenge","Workbook pages 203–206. What is the mass of each box? Write your answer using kilograms.",[
      pic(fill("boxb","4 kilograms and the box balance 10 kilograms. What is the mass of the box? (kilograms)","6","📦"),IMG("u13-wb-box-b")),
      pic(fill("boxc","35 kilograms balance all these boxes. What is the mass of each box? (kilograms)","5","📦"),IMG("u13-wb-box-c")),
      pic(fill("pine","One apple weighs 10 cubes. How many cubes will balance 1 pineapple?","40","🍍"),IMG("u13-wb-pineapple"))
    ],"10 − 4 = 6 kilograms. 7 boxes = 35 kilograms, so each box is 5 kilograms. The pineapple balances 4 apples: 4 × 10 = 40 cubes."),
    math("Workbook 13.2 · Capacity","Workbook pages 207–209.",[
      pic(fixed("bucket","When the bucket is full, does it hold more or less than 1 litre?",["More","Less"],"More","🪣"),IMG("u13-wb-more-less")),
      pic(fixed("spoon","When the spoon is full, does it hold more or less than 1 litre?",["More","Less"],"Less","🥄"),IMG("u13-wb-more-less")),
      choice("bucket9","A bucket holds about ___.",["9 litres","9 millilitres"],"9 litres","🪣")
    ],"A bucket holds more than 1 litre (about 9 litres); a spoon holds much less than 1 litre.",{readingId:"u13-we2"}),
    math("Workbook 13.2 · Practice and Challenge","Workbook pages 211–212.",[
      fill("left","Sofia pours 5 litres of water from a wide jar into a tall jar. The tall jar only holds 3 litres. How many litres are left over?","2","🫙"),
      pic(fill("jug2","How many millilitres in jug 2?","80","📏"),IMG("u13-wb-jugs")),
      pic(fill("jug4","How many millilitres in jug 4?","55","📏"),IMG("u13-wb-jugs")),
      choice("enough","Three learners need their ½ litre water bottles filled. The teacher has a full 2½ litre bottle. How much is left?",["1 litre","2 litres","½ litre"],"1 litre","💧"),
      fill("rain","Marcus's bucket holds 6½ litres. He uses 3½ litres to water some plants. How many litres are left?","3","🌧️")
    ],"5 − 3 = 2 litres left over. Jug 2 shows 80 ml; jug 4 shows 55 ml. 3 × ½ = 1½ litres, so 2½ − 1½ = 1 litre is left. 6½ − 3½ = 3 litres."),
    // ── Dạng linh động ──
    math("Paper clips and blocks","Source: Learner's Book page 193 · new question types. 1 block = 2 paper clips.",[
      vis(fill("clips8","Scale 2 has 8 paper clips. How many blocks balance them?","4","📎"),V.row(rep(["emoji:📎"],8))),
      vis(fill("clips2","Scale 3 has 2 paper clips. How many blocks balance them?","1","📎"),V.row(rep(["emoji:📎"],2)))
    ],"Every 2 paper clips balance 1 block: 8 clips → 4 blocks, 2 clips → 1 block."),
    math("Cups to fill a jug","Source: Learner's Book page 205 · question 6 · new question types. It takes 5 cups to fill a 1-litre jug. Continue the pattern.",[
      vis(fill("j5","How many cups fill a 5-litre jug?","25","☕"),V.table(["Jug","1 litre","2 litres","3 litres","4 litres","5 litres","6 litres"],[["Cups","5","10","15","20","?","?"]])),
      vis(fill("j6","How many cups fill a 6-litre jug?","30","☕"),V.table(["Jug","1 litre","2 litres","3 litres","4 litres","5 litres","6 litres"],[["Cups","5","10","15","20","?","?"]]))
    ],"Count in fives (the multiplication table for 5): 5, 10, 15, 20, 25, 30."),
    // ── New words (spec mục 7) ──
    math("New words · Mass and temperature","Learner's Book pages 193–197 and the Glossary. Write the word.",[
      pic(word("nw-thermo","We measure temperature with a ___.",["thermometer"],"🌡️"),IMG("u13-thermometer")),
      pic(word("nw-scales","You will need balance ___ to compare the bird and the pebble.",["scales"],"⚖️"),IMG("u13-wb-bird")),
      word("nw-g","The mass of a light object such as a pencil is measured in ___.",["grams","gram"],"✏️"),
      word("nw-kg","A heavier object such as a bag of flour is measured in ___.",["kilograms","kilogram"],"🛍️"),
      word("nw-mass","Glossary: the amount of matter that makes up an object. It is usually measured in grams or kilograms.",["mass"],"🧱"),
      word("nw-temp","___ is something we feel. We choose our clothes so we don't get too hot or cold.",["temperature"],"☀️"),
      word("nw-half","The mass of a paper clip is ___ the mass of a block.",["half"],"📎")
    ],"thermometer · scales · grams · kilograms · mass · temperature · half."),
    math("New words · Capacity, numbers and sentences","Learner's Book pages 194–207 and the Glossary.",[
      word("nw-cap","Glossary: the total amount that a container can hold.",["capacity"],"🫙"),
      word("nw-l","The capacity of a jug, a bowl or a bath is measured in ___.",["litres","liters","litre","liter"],"🛁"),
      word("nw-ml","Glossary: a unit of capacity less than a litre.",["millilitre","milliliter","millilitres","milliliters"],"🥄"),
      fillA("nw-100","Write 100 in words.",["one hundred","a hundred"],"💯"),
      fillA("nw-50","50 grams of flour: write 50 in words.",["fifty"],"🔢"),
      order("nw-ord",["can hold","A bucket","than a glass","more water"],["A bucket can hold more water than a glass"],"🪣"),
      flex("nw-s1","The balloon is big. Is it heavy or light? Write a sentence.",["The balloon is big and light.","balloon light","it light"],"🎈")
    ],"capacity · litres (liters) · millilitre (milliliter) · one hundred · fifty · A bucket can hold more water than a glass. · The balloon is big and light."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 193–209. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","kilogram",IMG("u13-wb-box-c"),["kilogram", "kilograms"]),
      try2("cp-t1",["kilogram", "kilograms"]),
      copy1("cp-c2","thermometer",IMG("u13-thermometer"),["thermometer"]),
      try2("cp-t2",["thermometer"]),
      copy1("cp-c3","litre",IMG("u13-cups-jugs"),["litre", "liter", "litres", "liters"]),
      try2("cp-t3",["litre", "liter", "litres", "liters"])
    ],"Words: kilogram · thermometer · litre."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["gram", "grams"]),
      listen("cp-l2",["millilitre", "milliliter", "millilitres", "milliliters"])
    ],"You heard: gram · millilitre."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u13-thermometer")},{img:IMG("u13-wb-frogs")},{img:IMG("u13-wb-jugs")},{img:IMG("u13-jonas")}],["jugs", "cup", "thermometer", "balance scales"],["thermometer", "balance scales", "jugs", "cup"])
    ],"picture 1: thermometer · picture 2: balance scales · picture 3: jugs · picture 4: cup."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 193–209. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","Mass does not depend on ___.",["size"],"📝"),
      fillA("cp-g2","We measure temperature with a ___.",["thermometer"],"📝"),
      fillA("cp-g3","A bucket can hold more water than a ___.",["glass"],"📝")
    ],"Mass does not depend on size. We measure temperature with a thermometer. A bucket can hold more water than a glass.",{say:"Mass does not depend on size. We measure temperature with a thermometer. A bucket can hold more water than a glass.",wordBank:["size", "thermometer", "glass", "kilogram"]})
  ];
  reg(13,"Measures 2","Primary Mathematics 2 · Unit 13 · Learner's Book pp. 193–209 (Project 6) · Workbook pp. 194–213",
    [["Getting started","Half and double",1],["13.1 Mass and temperature","Learner's Book",2],["13.2 Capacity","Learner's Book",4],["Check your progress","Learner's Book pages 206–207",1],["Project 6","Sorting orange juice",1],
     ["13.1 Mass","Workbook",4],["13.2 Capacity","Workbook",2],["New question types","Patterns with mass and capacity",2],["New words","Mass, temperature and capacity words",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U13,[
      remember(13,"Measures 2",[
        "mass: the amount of matter that makes up an object. It is usually measured in grams or kilograms.",
        "gram: a unit to measure mass. kilogram: a unit to measure mass.",
        "Tip: Light things are not always small. Big things are not always heavy. This balloon is big and light.",
        "Tip: We can measure temperature using a thermometer. The hotter something is, the higher up the scale the colour inside it goes.",
        "Example: A recipe makes 10 biscuits with 100 grams flour, 50 grams sugar, 50 grams butter. For 5 biscuits halve each amount: 50 grams flour, 25 grams sugar, 25 grams butter.",
        "capacity: the total amount that a container can hold.",
        "litre: a unit of capacity. millilitre: a unit of capacity less than a litre.",
        "Tip: 20 drops of water make about 1 millilitre; a teaspoon can hold about 5 millilitres."
      ,
        "Tip: We measure temperature with a thermometer. We weigh things on scales."
      ],[
        "Example: 10 small cakes need 8 cups of flour, 4 cups of sugar, 2 cups of butter, 2 eggs. For 5 cakes: 4 cups of flour, 2 cups of sugar, 1 cup of butter, 1 egg.",
        "Tip: On balance scales, both sides have the same mass when the scales are level.",
        "Example: Label bottles: start with full and empty, then half full, then almost full and almost empty."
      ]),
      {id:"u13-mass",title:"13.1 Mass and temperature",byline:"Learner's Book pages 194–195",mode:"reference",say:true,images:[IMG("u13-intro"),IMG("u13-mass-temp")],
       text:"This unit is about measuring mass, temperature and capacity. Mass does not depend on size. There can be large light objects and small heavy objects.\nTemperature is something we feel. We measure temperature with a thermometer.\nCapacity is about how much space there is that can hold something. A bucket can hold more water than a glass. A swimming pool can hold more water than a bucket.\nThe mass of a light object such as a pencil is measured in grams. A heavier object such as a bag of flour is measured in kilograms. Light things are not always small. Big things are not always heavy. This balloon is big and light.\nWe can measure temperature using a thermometer. The hotter something is, the higher up the scale the colour inside it goes."},
      {id:"u13-we1",title:"Worked example 1 · Halving a recipe",byline:"Learner's Book page 196",mode:"reference",say:true,images:[IMG("u13-we1")],
       text:"This recipe makes 10 biscuits: 100 grams flour, 50 grams sugar, 50 grams butter. How much of each would you need if you wanted to make 5 biscuits?\n5 is half of 10 so we need to halve the amount of flour, sugar and butter.\nAnswer: For 5 biscuits we need 50 grams of flour, 25 grams of sugar and 25 grams of butter."},
      {id:"u13-p6",title:"Project 6 · Sorting orange juice",byline:"Learner's Book page 208",mode:"reference",say:true,images:[IMG("u13-project6")],
       text:"A group of children asked their teacher to pour them some orange juice to drink. The teacher poured out a cup of juice for Arun. The other children looked at Arun's cup and explained how much juice they would like.\nAll four of these cups of juice were laid out on the table."},
      {id:"u13-we2",title:"Worked example 2 · Full, half full, empty",byline:"Workbook page 207",mode:"reference",say:true,images:[IMG("u13-wb-we2")],
       text:"Compare the amounts of water. Use the words in the boxes to label the bottles: Empty, Half full, Full, Almost full, Almost empty.\nI think it will be a good idea to start with the full and empty bottles. The one that is half full is easy. That just leaves the last two, almost full and almost empty."}
    ]);

  // ═════════ UNIT 14 · Pattern and probability — LB pp. 210–217 · WB pp. 214–219 ═════════
  // Đọc từ ảnh: LB213 Q1: dãy a đều (sọc dọc, chấm, chấm lặp lại), dãy b ngẫu nhiên (c, d không chắc nên không hỏi).
  // Vòng quay LB213: A sọc ¼, B sọc khoảng một nửa → B. Vòng quay lục giác LB216: 3 đỏ, 3 xanh.
  // WB214 Q1: hàng 1 đen-trắng lặp lại; hàng 2 lặp đen-xám-trắng (ô 1 phải là đen). WB215 lọ của Yusuf: 2 bút chì và 2 viên bi.
  // WB217 vòng quay số chấm 1–6: 3 lẻ, 3 chẵn.
  const DEFS=["probability","random","regular pattern","outcome","experiment"];
  const NEXT3=["yellow square, dotted circle, blue circle","blue circle, dotted circle, yellow square","yellow square, blue circle, dotted circle"];
  const U14=[
    math("Learner's Book 14.1 · Key words","Learner's Book page 212 and the Glossary. Choose the word that matches each meaning.",[
      select("k1","how likely something is to happen",DEFS,"probability","🎲"),
      select("k2","not following a plan or pattern",DEFS,"random","🔀"),
      select("k3","a pattern that follows a rule",DEFS,"regular pattern","🔁"),
      select("k4","a result or effect of an action or situation",DEFS,"outcome","🎯"),
      select("k5","a test done to learn or discover if something is true or not true",DEFS,"experiment","🧪")
    ],"probability: how likely something is to happen. random: not following a plan or pattern. regular pattern: a pattern that follows a rule. outcome: a result or effect. experiment: a test done to learn or discover if something is true or not true.",{readingId:"u14-intro"}),
    math("Learner's Book 14.1 · Worked example 1","Learner's Book page 212. Complete these regular patterns. Look at the order of the colours.",[
      pic(choice("r1","Row 1: circle, triangle, circle, triangle, circle, ___ What comes next?",["triangle","circle"],"triangle","🔺"),IMG("u14-we1")),
      pic(choice("r4","Row 4: circle, triangle, triangle, circle, triangle, triangle, circle … What comes after the last circle?",["triangle","circle"],"triangle","🔺"),IMG("u14-we1"))
    ],"After a circle comes a triangle. In row 4 a circle is before 2 triangles, and 2 triangles are after a circle."),
    math("Learner's Book 14.1 · Exercise 14.1","Learner's Book page 213 · questions 1 and 2.",[
      pic(fixed("pa","Pattern a: is it regular or random?",["regular","random"],"regular","🟦"),IMG("u14-q1-patterns")),
      pic(fixed("pb","Pattern b: is it regular or random?",["regular","random"],"random","🟦"),IMG("u14-q1-patterns")),
      pic(choice("pa2","Pattern a repeats stripes, dots, dots. Which go in the last 2 empty boxes?",["dots, dots","stripes, dots","stripes, stripes"],"dots, dots","🟦"),IMG("u14-q1-patterns")),
      pic(fixed("spin","The arrow turns on each spinner. On which spinner is the arrow most likely to land on stripes? Tip: Look at which pattern takes up the most space.",["A","B"],"B","🌀"),IMG("u14-spinners"))
    ],"Pattern a follows a rule (stripes, dots, dots) so the last boxes are dots, dots. Pattern b has no rule: random. Stripes take up more space on spinner B than on spinner A (only a quarter)."),
    math("Learner's Book 14.1 · Chance experiments","Learner's Book pages 214–216.",[
      pic(choice("coin","When you toss a coin, what can the outcome be?",["heads or tails","always heads","always tails"],"heads or tails","🪙"),IMG("u14-coin")),
      choice("nine","Higher or lower game with number cards 0–9: the card turned over is 9. Will the next card be higher or lower?",["lower","higher"],"lower","🃏"),
      choice("zero","The card turned over is 0. Will the next card be higher or lower?",["higher","lower"],"higher","🃏"),
      pic(fill("red","How many red parts does this spinner have?","3","🔴"),IMG("u14-hex-spinner")),
      pic(choice("rb","Is the paper clip more likely to land on red or on blue?",["Red and blue are equally likely.","Red is more likely.","Blue is more likely."],"Red and blue are equally likely.","⚖️"),IMG("u14-hex-spinner"))
    ],"A coin lands on heads or tails. 9 is the highest card, so the next card must be lower; 0 is the lowest, so the next must be higher. 3 red and 3 blue parts: red and blue have the same chance.",{readingId:"u14-chance"}),
    math("Learner's Book · Check your progress","Learner's Book page 217.",[
      pic(choice("cyp1","Complete this regular pattern. What goes in the 3 empty spaces?",NEXT3,"yellow square, dotted circle, blue circle","🟨"),IMG("u14-cyp-pattern")),
      pic(choice("cookie","There are 9 cookies in the jar. 6 are chocolate chip cookies. If I close my eyes and pick one, will it be a chocolate chip cookie?",["It is likely, because 6 of the 9 cookies are chocolate chip.","It is impossible.","It is certain, every time."],"It is likely, because 6 of the 9 cookies are chocolate chip.","🍪"),IMG("u14-cyp-cookies")),
      choice("whale","What is the chance that whales grow wings and fly?",["no chance: it is impossible","it is likely","it is certain"],"no chance: it is impossible","🐋"),
      free("rain","What is the chance that it could rain tomorrow? Give your reasons.","🌧️")
    ],"The pattern repeats yellow square, dotted circle, blue circle. 6 out of 9 cookies are chocolate chip, so it is likely (but not certain). Whales cannot grow wings: no chance."),
    // ── Workbook ──
    math("Workbook 14.1 · Focus","Workbook pages 214–215.",[
      pic(choice("rule","What is the difference between a regular pattern and a random sequence?",["A regular pattern follows a rule; a random sequence does not.","A random sequence follows a rule; a regular pattern does not.","They are the same."],"A regular pattern follows a rule; a random sequence does not.","📏"),IMG("u14-wb-we1")),
      pic(choice("row1","Row 1 repeats black, white. Which colour goes in box 7?",["black","white","grey"],"black","⬛"),IMG("u14-wb-q1")),
      pic(choice("row2","Row 2 repeats black, grey, white. Which colour goes in the first box?",["black","grey","white"],"black","⬛"),IMG("u14-wb-q1")),
      pic(multi("jar","Without looking, Yusuf picks an object from the jar. What could he have picked? Choose 2.",["a pencil","a marble","a teddy bear","a ruler"],["a pencil","a marble"],"🫙"),IMG("u14-wb-jar"))
    ],"A regular pattern follows a rule (white, black, black, …); a random sequence does not, so you can't say what comes next. Row 1: black, white, black, white, black, white, black … Row 2: black, grey, white, black, grey, white … The jar has pencils and marbles only."),
    math("Workbook 14.1 · Practice and Challenge","Workbook pages 216–219.",[
      choice("same","You have 5 objects of one colour and 5 of another in a container. You take 2 out without looking, then 2 more. Do you always get the same colours?",["No, the outcome is random.","Yes, always the same."],"No, the outcome is random.","🔮"),
      pic(fill("odd","How many parts of this spinner show an odd number of dots?","3","🎡"),IMG("u14-wb-spinner")),
      pic(choice("oe","Is the paper clip more likely to land on an odd or an even number?",["Odd and even are equally likely.","Odd is more likely.","Even is more likely."],"Odd and even are equally likely.","🎡"),IMG("u14-wb-spinner")),
      pic(choice("seq","Describe the sequence.",["It starts with a square and every third shape is a hexagon, but the shapes in between change.","Square, triangle, hexagon repeats again and again.","All the shapes are the same."],"It starts with a square and every third shape is a hexagon, but the shapes in between change.","🔷"),IMG("u14-wb-sequence"))
    ],"Taking objects without looking gives random outcomes. The spinner has 1, 3, 5 (odd) and 2, 4, 6 (even): equally likely. In the sequence the 1st, 4th and 7th shapes are squares and the 3rd, 6th and 9th are hexagons, but the 2nd, 5th and 8th shapes change."),
    // ── Dạng linh động ──
    math("Regular patterns","Source: Workbook page 214 and Learner's Book pages 210 and 217 · new question types.",[
      pickUnit("unit1","Tap the pictures of ONE pattern unit: white, black, black …",rep(["square:white","square:black","square:black"],3),3),
      vis(shapes(choice("next","What comes next?",["circle","triangle"],"triangle","🔺"),{circle:"circle:blue",triangle:"triangle:green"}),V.row([...rep(["circle:blue","triangle:green"],3),"?"])),
      pickUnit("unit2","Tap the pictures of ONE pattern unit.",rep(["square:yellow","circle:dotted","circle:blue"],3),3),
      vis(shapes(choice("next2","What comes next?",["circle","triangle"],"triangle","🔺"),{circle:"circle:blue",triangle:"triangle:green"}),V.row([...rep(["circle:blue","triangle:green","triangle:green"],2),"circle:blue","?"]))
    ],"White, black, black repeats. Circle, triangle repeats, so a triangle comes next. Yellow square, dotted circle, blue circle repeats. A circle is before 2 triangles, so a triangle comes after the circle."),
    // ── New words (spec mục 7) ──
    math("New words · Chance words","Learner's Book page 212 and the Glossary. Write the word.",[
      word("nw-chance","Glossary: the likelihood that something will happen.",["chance"],"🍀"),
      word("nw-prob","Glossary: how likely something is to happen.",["probability"],"🎲"),
      word("nw-rand","Glossary: not following a plan or pattern.",["random"],"🔀"),
      word("nw-reg","Glossary: a pattern that follows a rule.",["regular pattern"],"🔁"),
      word("nw-exp","Glossary: a test done to learn or discover if something is true or not true.",["experiment"],"🧪"),
      word("nw-out","Glossary: a result or effect of an action or situation.",["outcome"],"🎯"),
      pic(word("nw-heads","Toss a coin. The side with the face is called ___.",["heads","head"],"🪙"),IMG("u14-coin"))
    ],"chance · probability · random · regular pattern · experiment · outcome · heads."),
    math("New words · Shapes, numbers and sentences","Learner's Book pages 210–217.",[
      vis(word("nw-tri","What is this shape? Write the word.",["triangle"],"🔺"),V.row(["triangle:green"])),
      vis(word("nw-cir","What is this shape? Write the word.",["circle"],"🔵"),V.row(["circle:blue"])),
      fillA("nw-9","There are 9 cookies in the cookie jar. Write 9 in words.",["nine"],"🍪"),
      order("nw-ord",["everywhere","are","Patterns"],["Patterns are everywhere"],"🌀"),
      pic(flex("nw-s1","Write a sentence about what a coin can land on.",["It can land on heads or tails.","heads tails","head tail"],"✍️"),IMG("u14-coin"))
    ],"triangle · circle · nine · Patterns are everywhere. · It can land on heads or tails."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 210–217. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","spinner",IMG("u14-hex-spinner"),["spinner"]),
      try2("cp-t1",["spinner"]),
      copy1("cp-c2","coin",IMG("u14-coin"),["coin"]),
      try2("cp-t2",["coin"]),
      copy1("cp-c3","regular pattern",IMG("u14-cyp-pattern"),["regular pattern"]),
      try2("cp-t3",["regular pattern"])
    ],"Words: spinner · coin · regular pattern."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["chance"]),
      listen("cp-l2",["outcome"])
    ],"You heard: chance · outcome."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u14-coin")},{img:IMG("u14-hex-spinner")},{img:IMG("u14-wb-jar")},{img:IMG("u14-q1-patterns")}],["patterns", "jar", "coin", "spinner"],["coin", "spinner", "jar", "patterns"])
    ],"picture 1: coin · picture 2: spinner · picture 3: jar · picture 4: patterns."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 210–217. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","They can be found in nature, art and ___ as well as mathematics.",["music"],"📝"),
      fillA("cp-g2","Probability and chance are all about ___.",["patterns"],"📝"),
      fillA("cp-g3","This will help you to decide whether or not to take an ___ with you.",["umbrella"],"📝")
    ],"Patterns are everywhere. They can be found in nature, art and music as well as mathematics. Probability and chance are all about patterns. This will help you to decide whether or not to take an umbrella with you.",{say:"Patterns are everywhere. They can be found in nature, art and music as well as mathematics. Probability and chance are all about patterns. This will help you to decide whether or not to take an umbrella with you.",wordBank:["music", "patterns", "umbrella", "coin"]})
  ];
  reg(14,"Pattern and probability","Primary Mathematics 2 · Unit 14 · Learner's Book pp. 210–217 · Workbook pp. 214–219",
    [["Key words","Pattern and probability",1],["14.1 Pattern and probability","Learner's Book",3],["Check your progress","Learner's Book page 217",1],
     ["14.1 Pattern and probability","Workbook",2],["New question types","Pattern units",1],["New words","Chance words and shapes",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U14,[
      remember(14,"Pattern and probability",[
        "chance: the likelihood that something will happen.",
        "probability: how likely something is to happen.",
        "random: not following a plan or pattern.",
        "regular pattern: a pattern that follows a rule.",
        "experiment: a test done to learn or discover if something is true or not true.",
        "outcome: a result or effect of an action or situation.",
        "Tip: Chance is about the probability of something happening or being true, for example 'What is the chance of rain today?'",
        "Tip: On a spinner, look at which pattern takes up the most space."
      ,
        "Tip: When you toss a coin the outcome is heads or tails."
      ],[
        "Example: A regular pattern follows a rule. This one repeats white, black, black, white, black, black.",
        "Example: A random sequence does not follow a rule. I can't say what comes next."
      ]),
      {id:"u14-intro",title:"Unit 14 · Pattern and probability",byline:"Learner's Book pages 211–212",mode:"reference",say:true,images:[IMG("u14-intro")],
       text:"Patterns are everywhere. They can be found in nature, art and music as well as mathematics. Patterns can help you say what you think will happen in the future. Probability and chance are all about patterns.\nIf it's a sunny day, do you think you will see a rainbow? What about on a rainy day?\nChance is about the probability of something happening or being true. You use it when you are making decisions such as 'What is the chance of rain today?' This will help you to decide whether or not to take an umbrella with you."},
      {id:"u14-chance",title:"Chance experiments",byline:"Learner's Book pages 214–216",mode:"reference",say:true,images:[IMG("u14-coin"),IMG("u14-hex-spinner")],
       text:"Toss a coin. Say what you think the result will be before you toss the coin. How good were your guesses?\nNumber cards 0–9: say if the next card turned will be higher or lower than the previous one, giving your reasons.\nUse a pencil to hold a paperclip at the centre of the spinner. After 10 spins each, look at and compare the 2 tables. What do you notice?"}
    ]);

  // ═════════ UNIT 15 · Symmetry, position and movement — LB pp. 218–226 · WB pp. 220–227 ═════════
  // Đọc từ ảnh: LB218 hàng học sinh: tay giơ + cười, tay xuống + buồn, tay xuống + buồn, tay giơ + cười, tay xuống + buồn → tiếp: tay xuống + buồn, tay giơ + cười.
  // LB224 Let's investigate: bắt đầu ô giữa (hàng 3, cột 3) quay lên → đi 1 → quay ¼ ngược chiều (sang trái) → đi 2 → quay nửa vòng → đi 4 → tới roundabout (hàng 2, cột 5).
  // LB223 Lebeda: chỉ hỏi ao ở ô phía sau (ô trên) và lều đối diện cây (hướng trái/phải phụ thuộc góc nhìn nên không hỏi).
  // WB222: mũi tên → ô 2 (chỉ xuống); mặt cười → ô 4. WB223: lá cờ → ô 3; hình ¾ tròn → ô 2. Kim phút từ 12: a 6, b 6, c 3, d 9.
  const MEAN=["mirror line","reflection","reverse","equivalent"];
  const U15=[
    math("Learner's Book · Getting started","Learner's Book page 218. Look at the row of learners. Look at their arms and faces.",[
      pic(choice("next","Draw the next 2 learners at the end of the row. What will they look like?",["arms down and sad, then arms up and happy","arms up and happy, then arms up and happy","arms down and sad, then arms down and sad"],"arms down and sad, then arms up and happy","🙆"),IMG("u15-gs-learners"))
    ],"The pattern is: arms up and happy, arms down and sad, arms down and sad. So next: arms down and sad, then arms up and happy.",{readingId:"u15-intro"}),
    math("Learner's Book 15.1 · Symmetry","Learner's Book page 220 and the Glossary.",[
      choice("sym","Symmetry is when both sides of a line of symmetry ___.",["look the same","are different colours","are different sizes"],"look the same","🪞"),
      select("m1","imaginary line where you could fold an image or shape and have both sides match exactly",MEAN,"mirror line","📏"),
      select("m2","an image you can see in a mirror",MEAN,"reflection","🪞"),
      select("m3","in the opposite order or way",MEAN,"reverse","🔙"),
      select("m4","when two (or more) calculations or numbers have the same value",MEAN,"equivalent","🟰")
    ],"Symmetry is when both sides of a line of symmetry look the same. If you place a mirror on an object's line of symmetry, you can see the reflection in the mirror. The reflection is symmetrical.",{readingId:"u15-sym"}),
    math("Learner's Book 15.1 · Exercise 15.1","Learner's Book page 221 · questions 1 and 2.",[
      pic(choice("half1","Sketch the other half of the first shape (half a square). What shape do you make?",["a rectangle","a triangle","a circle"],"a rectangle","⬛"),IMG("u15-halves")),
      pic(choice("half3","Sketch the other half of the third shape (half a circle). What shape do you make?",["a circle","a square","a triangle"],"a circle","⚪"),IMG("u15-halves")),
      pic(choice("tort","The tortoise is facing right. Which turn makes it face down the grid towards the lettuce row?",["a quarter turn clockwise","a quarter turn anticlockwise","a whole turn"],"a quarter turn clockwise","🐢"),IMG("u15-tortoise"))
    ],"The other half of a square half makes a rectangle; the other half of a semicircle makes a circle. Facing right, a quarter turn clockwise makes the tortoise face down."),
    math("Learner's Book 15.1 · Position and movement","Learner's Book pages 222–224.",[
      choice("dance","Dance: 'Forward one step', then 'Back one step'. Where are you now?",["back where you started","two steps forward","one step to the right"],"back where you started","💃"),
      pic(choice("pond","Lebeda is facing the gate. She makes a half turn and faces the pond. Which box is the pond in?",["the box behind Lebeda (at the top)","the box on the left","the box on the right"],"the box behind Lebeda (at the top)","🏞️"),IMG("u15-lebeda")),
      pic(choice("tent","She makes a quarter turn clockwise to face the tree, then a half turn to face the tent. Where is the tent?",["opposite the tree","next to the pond","behind the gate"],"opposite the tree","⛺"),IMG("u15-lebeda")),
      pic(choice("where","Follow the 5 instructions from the start. Where are you?",["at the roundabout","at the tree house","at the slide","at the swing"],"at the roundabout","🎠"),IMG("u15-investigate"))
    ],"Forward one step then back one step undoes the move (reverse). A half turn faces the opposite way, so the pond is behind her and the tent is opposite the tree. Grid: walk 1 up, turn left, walk 2, half turn, walk 4 → the roundabout.",{readingId:"u15-dance"}),
    math("Learner's Book · Check your progress","Learner's Book page 226.",[
      pic(choice("cats","Colour or pattern the last 2 cats in the row to follow the pattern.",["ginger cat, then stripy cat","stripy cat, then stripy cat","ginger cat, then ginger cat"],"ginger cat, then stripy cat","🐈"),IMG("u15-cyp-cats")),
      pic(choice("heart","What will the heart look like when it has turned anticlockwise through a half turn?",["upside down, with the point at the top","the same as before","lying on its side"],"upside down, with the point at the top","❤️"),IMG("u15-cyp-shapes"))
    ],"The cats go stripy, ginger, stripy, ginger, stripy, so next are ginger then stripy. A half turn turns the heart upside down."),
    // ── Workbook ──
    math("Workbook 15.1 · Focus","Workbook pages 220–222.",[
      pic(choice("check","How do you know a picture is symmetrical?",["I draw some of the shape. Then I use a mirror to check that it is symmetrical.","I count the colours.","I measure the picture with a ruler."],"I draw some of the shape. Then I use a mirror to check that it is symmetrical.","🪞"),IMG("u15-wb-we1")),
      pic(fixed("q2a","Tick what the arrow will look like when it has turned clockwise one quarter turn.",["1st","2nd","3rd","4th"],"2nd","➡️"),IMG("u15-wb-q2a")),
      pic(fixed("q2b","Tick what the smiley face will look like when it has turned clockwise one quarter turn.",["1st","2nd","3rd","4th"],"4th","🙂"),IMG("u15-wb-q2b"))
    ],"Use a mirror on the mirror line to check. An arrow pointing right turns clockwise a quarter turn to point down. The smiley face's eyes move to the right and its mouth to the left."),
    math("Workbook 15.1 · The minute hand","Workbook page 222 · question 3. The minute hand starts at 12. What number does it stop on?",[
      pic(fill("a","Half a turn anticlockwise","6","🕛"),IMG("u15-wb-clocks")),
      pic(fill("b","Half a turn clockwise","6","🕛"),IMG("u15-wb-clocks")),
      pic(fill("c","1 quarter turn clockwise","3","🕛"),IMG("u15-wb-clocks")),
      pic(fill("d","1 quarter turn anticlockwise","9","🕛"),IMG("u15-wb-clocks"))
    ],"From 12: a half turn either way stops on 6; a quarter turn clockwise stops on 3; a quarter turn anticlockwise stops on 9."),
    math("Workbook 15.1 · Practice","Workbook pages 223–224.",[
      pic(fixed("q5a","Tick what the flag shape will look like when it has turned clockwise one half turn.",["1st","2nd","3rd","4th"],"3rd","🚩"),IMG("u15-wb-q5a")),
      pic(fixed("q5b","Tick what this shape will look like when it has turned clockwise one half turn.",["1st","2nd","3rd","4th"],"2nd","◔"),IMG("u15-wb-q5b")),
      choice("whole","The minute hand starts at 12. Which instruction stops on the same number as 'a whole turn clockwise'?",["a whole turn anticlockwise","half a turn clockwise","a quarter turn clockwise"],"a whole turn anticlockwise","🔄")
    ],"After a half turn the notch of the flag is on the left; the missing quarter of the circle moves to the opposite corner. A whole turn either way brings the hand back to 12."),
    math("Workbook 15.1 · Challenge","Workbook pages 225–227.",[
      pic(choice("house","Draw a mirror line on the house. Where does it go?",["a vertical line down the middle","a line across the roof","a line along the bottom"],"a vertical line down the middle","🏠"),IMG("u15-wb-house")),
      choice("tri","A triangle pointing up turns clockwise a half turn. What does it look like?",["a triangle pointing down","a triangle pointing up","a triangle pointing left"],"a triangle pointing down","🔺"),
      pic(multi("ten","The minute hand started at 12 and now points to 3. Write 2 different descriptions. Choose 2.",["a quarter turn clockwise","three quarter turns anticlockwise","a half turn clockwise","a quarter turn anticlockwise"],["a quarter turn clockwise","three quarter turns anticlockwise"],"🕒"),IMG("u15-wb-q10a")),
      pic(multi("tenc","The minute hand started at 12 and now points to 6. Choose 2 descriptions.",["a half turn clockwise","a half turn anticlockwise","a quarter turn clockwise","a whole turn"],["a half turn clockwise","a half turn anticlockwise"],"🕕"),IMG("u15-wb-q10c"))
    ],"The house is symmetrical about a vertical line down the middle. A half turn turns the triangle upside down. 12 to 3: a quarter turn clockwise = three quarter turns anticlockwise. 12 to 6: a half turn clockwise = a half turn anticlockwise (equivalent turns)."),
    // ── Dạng linh động ──
    math("Turns of the minute hand","Source: Workbook pages 222 and 224 · new question types. The minute hand starts at 12.",[
      vis(fill("t1","A quarter turn clockwise. Which number does it stop on?","3","🕛"),V.table(["Turn from 12","Stops on"],[["whole turn","12"],["half turn","6"],["quarter turn clockwise","?"],["quarter turn anticlockwise","9"]])),
      vis(fill("t2","Two quarter turns clockwise. Which number does it stop on?","6","🕛"),V.table(["Turn from 12","Stops on"],[["one quarter turn clockwise","3"],["two quarter turns clockwise","?"],["three quarter turns clockwise","9"],["four quarter turns clockwise","12"]]))
    ],"Each quarter turn clockwise moves the minute hand 3 numbers: 12 → 3 → 6 → 9 → 12. Two quarter turns = a half turn."),
    math("Arms and faces pattern","Source: Learner's Book page 218 · new question types.",[
      pickUnit("unit","Tap the pictures of ONE pattern unit.",rep(["emoji:🙌","emoji:😞","emoji:😞"],3),3),
      vis(select("nx","What comes next?",["🙌 arms up, happy","😞 arms down, sad"],"🙌 arms up, happy","❓"),V.row(["emoji:🙌","emoji:😞","emoji:😞","emoji:🙌","emoji:😞","emoji:😞","?"]))
    ],"Arms up and happy, then arms down and sad twice, repeats. After two sad faces comes arms up and happy."),
    // ── New words (spec mục 7) ──
    math("New words · Symmetry words","Learner's Book pages 220–226 and the Glossary. Write the word.",[
      pic(word("nw-ml","Draw a ___ down the middle of the house. Both sides match exactly.",["mirror line"],"🏠"),IMG("u15-wb-house")),
      word("nw-symm","Glossary: having two halves the same where one is the mirror image of the other.",["symmetrical"],"🦋"),
      word("nw-sym","Glossary: two parts that match exactly as in a mirror.",["symmetry"],"🪞"),
      word("nw-refl","Glossary: an image you can see in a mirror.",["reflection"],"🪞"),
      word("nw-rev","Glossary: in the opposite order or way.",["reverse"],"🔙"),
      word("nw-eq","Glossary: when two (or more) calculations or numbers have the same value.",["equivalent"],"🟰")
    ],"mirror line · symmetrical · symmetry · reflection · reverse · equivalent."),
    math("New words · Shapes, movement and sentences","Learner's Book pages 221–226.",[
      pic(word("nw-heart","What is the first shape? Write the word.",["heart"],"❤️"),IMG("u15-cyp-shapes")),
      vis(word("nw-tri","What is this shape? Write the word.",["triangle"],"🔺"),V.row(["triangle:white"])),
      pic(word("nw-fwd","The first instruction for the tortoise: Take 2 steps ___.",["forwards","forward"],"🐢"),IMG("u15-tortoise")),
      word("nw-back","What is the opposite of forwards?",["backwards","backward"],"🔙"),
      order("nw-ord",["is","The reflection","symmetrical"],["The reflection is symmetrical"],"🪞"),
      pic(flex("nw-s1","Write an instruction to move the tortoise.",["Take 2 steps forwards.","steps forwards","steps forward","step forwards","step forward"],"✍️"),IMG("u15-tortoise"))
    ],"heart · triangle · forwards · backwards · The reflection is symmetrical. · Take 2 steps forwards."),
    // ── Cambridge practice (spec mục 9) ──
    math("Cambridge practice · Vocabulary Write","Source: Learner's Book pages 218–226. Look and copy the word (1st try). Then listen and write it again (2nd try).",[
      copy1("cp-c1","mirror line",IMG("u15-wb-house"),["mirror line"]),
      try2("cp-t1",["mirror line"]),
      copy1("cp-c2","reflection",IMG("u15-symmetry"),["reflection"]),
      try2("cp-t2",["reflection"]),
      copy1("cp-c3","symmetrical",IMG("u15-wb-we1"),["symmetrical"]),
      try2("cp-t3",["symmetrical"])
    ],"Words: mirror line · reflection · symmetrical."),
    math("Cambridge practice · Listen and write","Listen to the word and write it.",[
      listen("cp-l1",["forwards", "forward"]),
      listen("cp-l2",["anticlockwise", "counterclockwise", "counter-clockwise"])
    ],"You heard: forwards · anticlockwise."),
    math("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("cp-m","Look and match.",[{img:IMG("u15-tortoise")},{img:IMG("u15-wb-house")},{img:IMG("u15-cyp-cats")},{img:IMG("u15-gs-learners")}],["cats", "learners", "house", "tortoise"],["tortoise", "house", "cats", "learners"])
    ],"picture 1: tortoise · picture 2: house · picture 3: cats · picture 4: learners."),
    math("Cambridge practice · Listen and fill in the blanks","Source: Learner's Book pages 218–226. Listen. Then tap a word in the box to fill each gap.",[
      fillA("cp-g1","Symmetry is when both sides of a line of symmetry look the ___.",["same"],"📝"),
      fillA("cp-g2","If you place a ___ on an object's line of symmetry, you can see the reflection in the mirror.",["mirror"],"📝"),
      fillA("cp-g3","The reflection is ___.",["symmetrical"],"📝")
    ],"Symmetry is when both sides of a line of symmetry look the same. If you place a mirror on an object's line of symmetry, you can see the reflection in the mirror. The reflection is symmetrical.",{say:"Symmetry is when both sides of a line of symmetry look the same. If you place a mirror on an object's line of symmetry, you can see the reflection in the mirror. The reflection is symmetrical.",wordBank:["same", "mirror", "symmetrical", "pattern"]})
  ];
  reg(15,"Symmetry, position and movement","Primary Mathematics 2 · Unit 15 · Learner's Book pp. 218–226 · Workbook pp. 220–227",
    [["Getting started","Patterns with arms and faces",1],["15.1 Symmetry, position and movement","Learner's Book",3],["Check your progress","Learner's Book page 226",1],
     ["15.1 Symmetry, position and movement","Workbook",4],["New question types","Turns and patterns",2],["New words","Symmetry and movement words",2],["Cambridge practice","Vocabulary, listening, matching",4]],
    U15,[
      remember(15,"Symmetry, position and movement",[
        "Tip: Symmetry is when both sides of a line of symmetry look the same.",
        "mirror line: imaginary line where you could fold an image or shape and have both sides match exactly.",
        "reflection: an image you can see in a mirror. If you place a mirror on an object's line of symmetry, you can see the reflection in the mirror.",
        "reverse: in the opposite order or way.",
        "equivalent: when two (or more) calculations or numbers have the same value.",
        "clockwise: in the direction in which the hands of a clock move. anticlockwise: in the opposite direction.",
        "Example: Dance: Forward two steps. Quarter turn to the right. Forward one step. Quarter turn to the right. Forward one step. Quarter turn to the right."
      ,
        "symmetrical: having two halves the same where one is the mirror image of the other.",
        "symmetry: two parts that match exactly as in a mirror."
      ],[
        "Tip: I draw some of the shape. Then I use a mirror to check that it is symmetrical.",
        "Example: The minute hand starts at 12: half a turn → 6; a quarter turn clockwise → 3; a quarter turn anticlockwise → 9; a whole turn → 12.",
        "Tip: A quarter turn clockwise is equivalent to three quarter turns anticlockwise."
      ]),
      {id:"u15-intro",title:"Unit 15 · Symmetry, position and movement",byline:"Learner's Book page 219",mode:"reference",say:true,images:[IMG("u15-intro")],
       text:"This unit covers symmetry, position and movement. You will recognise and design your own symmetrical pictures and patterns. You will be using words that will help you to talk about the position and direction of you, your friends or objects. You will begin to be able to describe movement.\nFollow these instructions for a dance: Forward two steps. Quarter turn to the right. Forward one step. Quarter turn to the right. Forward one step. Quarter turn to the right. Do this four times."},
      {id:"u15-sym",title:"15.1 Symmetry",byline:"Learner's Book page 220",mode:"reference",say:true,images:[IMG("u15-symmetry")],
       text:"Symmetry is when both sides of a line of symmetry look the same.\nIf you place a mirror on an object's line of symmetry, you can see the reflection in the mirror. The reflection is symmetrical."},
      {id:"u15-dance",title:"A dance",byline:"Learner's Book page 222",mode:"reference",say:true,images:[IMG("u15-dance")],
       text:"Follow these instructions for a dance:\n1 Forward two steps\n2 Quarter turn clockwise\n3 Forward one step\n4 Back one step\n5 Quarter turn anticlockwise\n6 Back one step\n7 Forward one step\nDraw a picture of the dance on squared paper. Make up your own dance. Use some reverse descriptions. Write the instructions for your dance."}
    ]);
})();
