// Quiz Cambridge Stage 1 · Science (Cambridge Primary Science · Learner's Book 1 + Workbook 1, Jon Board & Alan Cross, 2nd ed. 2021)
// Mỗi unit một quiz: cam-s1-sc-u1 … cam-s1-sc-u6 (tab 📘 Cambridge, bộ "Cambridge Stage 1").
// Nguồn: PDF scan "science learner book 1.pdf" (trang PDF = trang in + 8) và "Science workbook.pdf" (trang PDF = trang in + 6).
// Định nghĩa trích nguyên văn Glossary của Learner's Book (tr. 145–152).
// Ảnh: web/assets/cambridge/s1-science/ (tạo bằng web/_reference/tao_anh_cam-s1-science.py).
(()=>{
  const IMG=name=>`assets/cambridge/s1-science/${name}.webp`;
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
  const SUBJ={name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff"};
  const BASE={uploadDate:"cam-s1-science",uploadLabel:"Science · Primary Science 1",uploadSet:"Cambridge Stage 1",subjectKey:"science"};
  const ref=(id,title,byline,images,text="")=>({id,title,byline,mode:"reference",images,text,say:true});   // 01/12: bài khoa học được đọc to
  const remember=(id,unit,title,lb,wb)=>({id,title:`Remember — Unit ${unit}`,byline:`Primary Science 1 · Unit ${unit} · ${title}`,mode:"notes",
    days:[{date:"",heading:`Learner's Book · Unit ${unit} · ${title}`,items:lb},{date:"",heading:`Workbook · Unit ${unit}`,items:wb}]});
  const LN=["living","non-living"];
  // Bổ sung 27/11: câu NỐI (connect), ô gõ chữ có gợi ý, câu viết tự do chấm theo từ khoá.
  const connect=(id,label,center,items,answer)=>({id,label,type:"connect",center,choices:items.map(([name])=>name),choiceImages:Object.fromEntries(items),answer});
  const hint=w=>"("+w.split(" ").map(x=>x[0]+" _".repeat(x.length-1)).join("   ")+")";
  const word=(id,label,answers,icon)=>({id,label:`${label} ${hint(answers[0])}`,type:"fill",answer:answers,icon});
  const order=(id,words,answers,icon)=>({id,label:`Put the words in order: ${words}`,type:"fill",answer:answers,icon});
  const flex=(id,label,sample,keys,icon)=>({id,label,type:"fill",answer:[sample,...keys],flexible:true,icon});
  const C=(name,img)=>[name,IMG(img)];
  // Bổ sung 01/12 (spec mục 9): Vocabulary Write 1st/2nd try, nghe-viết, nối cặp.
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});
  const vw=(id,w,img,alts=[])=>[pic({id:`${id}-1`,label:`1st try — look and copy: ${w}`,type:"fill",answer:[w,...alts],icon:"✏️"},IMG(img)),
    {...word(`${id}-2`,"2nd try — listen and write it again",[w,...alts],"🔁"),say:w}];
  const listen=(id,w,alts=[])=>({id,label:"Listen and write the word.",type:"fill",answer:[w,...alts],say:w,icon:"🎧"});
  const gap=(id,label,ans,alts=[])=>({id,label,type:"fill",answer:[ans,...alts],icon:"✍️"});

  // ───────── UNIT 1 · LIVING THINGS ───────── (LB tr. 2–19, WB tr. 2–14)
  // Ghi chú: Check your progress câu 3 có ảnh cây màu đỏ (không rõ cần gì) → chỉ dùng ảnh cánh đồng ngô khô.
  const U1=[
    sci("Learner's Book 1.1 · Animals and plants alive!","Learner's Book pages 2–3: Use your eyes to look at the picture. What can you see?",[
      pic(choice("plant","Point to a plant in the picture.",["the trees","the elephants","the water"],"the trees","🌳"),IMG("u01-elephants")),
      pic(choice("animal","Point to an animal in the picture.",["the elephants","the trees","the water"],"the elephants","🐘"),IMG("u01-elephants")),
      pic(choice("nonliving","Point to what is non-living in the picture.",["the water","the elephants","the trees"],"the water","💧"),IMG("u01-elephants"))
    ],"Trees are plants. Elephants are animals. Plants and animals are alive. Water moves but it is not alive.",{readingId:"u1-alive"}),
    sci("Learner's Book 1.1 · Key words","Glossary (Learner's Book page 145–149). Choose the key word.",[
      choice("kw-plant","“a living thing that can make its own food”",["plant","animal","water"],"plant","🌱"),
      choice("kw-animal","“a living thing that eats other living things”",["animal","plant","rock"],"animal","🦁")
    ],"plant: a living thing that can make its own food. animal: a living thing that eats other living things."),
    sci("Learner's Book 1.1 · Activity · Living or non-living?","Learner's Book page 4: Zara is putting things into two groups.",[
      pic(choice("toy","Where should Zara put the toy?",["in the non-living group","in the living group"],"in the non-living group","🧸"),IMG("u01-zara-groups")),
      pic(choice("used","Point to something that used to be alive.",["the stick","the water bottle"],"the stick","🪵"),IMG("u01-zara-groups")),
      choice("safe","Think like a scientist (page 3): Go outside to look for living things. Be careful in case there are plants or animals that are ___.",["prickly, sting or bite","green","very small"],"prickly, sting or bite","⚠️")
    ],"A toy is not alive, so it goes in the non-living group. The stick used to be part of a living tree. Be careful of plants or animals that are prickly, sting or bite."),
    sci("Workbook 1.1 · Focus and Practice","Workbook pages 2–3",[
      pic(multi("shop","Colour in only the things that are alive. Choose 5.",["the plant","the boy","the fish","the tortoise","the rabbit","the bags of cat food","the jars"],["the plant","the boy","the fish","the tortoise","the rabbit"],"🖍️"),IMG("u01-wb-petshop")),
      pic(select("sun","Draw a line to the right group: Sun",LN,"non-living","☀️"),IMG("u01-wb-living-groups")),
      pic(select("butterfly","Draw a line to the right group: butterfly",LN,"living","🦋"),IMG("u01-wb-living-groups")),
      pic(select("chair","Draw a line to the right group: chair",LN,"non-living","🪑"),IMG("u01-wb-living-groups"))
    ],"Alive: the plant, the boy, the fish, the tortoise and the rabbit. The Sun and the chair are non-living. A butterfly is living."),
    sci("Workbook 1.1 · Challenge","Workbook page 4: Cross out the wrong word.",[
      choice("cat","A cat can move / food.",["move","food"],"move","🐱"),
      choice("water","Water does not need move / food.",["food","move"],"food","💧"),
      choice("rock","A rock is alive / not alive.",["not alive","alive"],"not alive","🪨")
    ],"A cat can move. Water does not need food. A rock is not alive."),

    sci("Learner's Book 1.2 · Activity 2 · Making a model plant","Learner's Book page 6: Sofia can tell us what the parts do.",[
      choice("flower","The ___ is the part where the seeds are made.",["flower","leaf","root","stem"],"flower","🌸"),
      choice("leaf","The leaf makes ___ for the plant.",["food","seeds","soil"],"food","🍃"),
      choice("roots","The roots collect ___. The roots hold the plant still.",["water","light","seeds"],"water","💧"),
      choice("stem","The stem holds the ___ up.",["leaves and flowers","roots","seeds in the soil"],"leaves and flowers","🌿")
    ],"The flower is where the seeds are made. The leaf makes food. The roots collect water and hold the plant still. The stem holds the leaves and flowers up.",{readingId:"u1-model"}),
    sci("Learner's Book 1.2 · Parts of a plant","Learner's Book pages 5–8 and Check your progress page 18",[
      pic(choice("cyp-root","Name the part of the plant that grows down into the soil.",["roots","stem","leaf","flower"],"roots","🌱"),IMG("u01-cyp-plant")),
      choice("kw-seeds","Glossary: “what plants grow from”",["seeds","roots","leaves"],"seeds","🌰"),
      pic(choice("glass","Think like a scientist · Observing plant parts: what is the girl using to look carefully at the plant?",["a magnifying glass","a watering can","a camera"],"a magnifying glass","🔍"),IMG("u01-observe"))
    ],"root: the part of a plant that grows down into the soil. seeds: what plants grow from. A magnifying glass makes things look larger so they are easier to see."),
    sci("Workbook 1.2 · Challenge","Workbook pages 6–7: When a plant starts to grow it grows a root and a stem. The leaves grow on the stem. Later, the plant makes flowers.",[
      pic(choice("first","Which picture shows the plant FIRST?",["Picture 3","Picture 2","Picture 4","Picture 1"],"Picture 3","1️⃣"),IMG("u01-wb-growth")),
      pic(choice("last","Which picture shows the plant LAST?",["Picture 1","Picture 2","Picture 3","Picture 4"],"Picture 1","🌻"),IMG("u01-wb-growth")),
      choice("why","There is only a flower on picture 1 because:",["flowers are the last thing to grow","the flowers have fallen off in the other pictures"],"flowers are the last thing to grow","🤔")
    ],"The right order is 3, 2, 4, 1: root and stem first, then leaves, then the flower. Flowers are the last thing to grow."),

    sci("Learner's Book 1.3 · Plants and light","Learner's Book pages 9–10",[
      choice("grow","When plants get bigger we say they ___.",["grow","move","stop"],"grow","🌱"),
      pic(choice("bent","Marcus asks a question: ‘Why is this plant bent?’ What is the answer?",["It is growing towards the light.","It needs more soil.","It is too cold."],"It is growing towards the light.","🌷"),IMG("u01-marcus-bent")),
      pic(choice("box","Think like a scientist: Marcus covers one plant with a box. Which question does he want to answer?",["What will happen to a plant with no light?","How tall is the plant?","Does the plant like boxes?"],"What will happen to a plant with no light?","📦"),IMG("u01-box-test"))
    ],"grow: get bigger or change as you get older. The plant is bent because it is growing towards the light. Marcus asks: What will happen to a plant with no light?"),
    sci("Learner's Book 1.3 · Look at this cave","Learner's Book page 11",[
      pic(choice("cave","Why are no plants growing inside the cave?",["There is no light.","There is too much water.","There are too many rocks."],"There is no light.","🕳️"),IMG("u01-cave")),
      choice("food","Plants use light to make ___.",["food","water","soil"],"food","☀️")
    ],"Plants use light to make food. Plants can't grow in the cave because there is no light."),
    sci("Workbook 1.3 · Plants and light","Workbook pages 8–10",[
      pic(choice("dark","One of these plants is growing in the dark. The other is growing in the light. Which plant is growing in the dark?",["the plant on the left","the plant on the right"],"the plant on the left","🌑"),IMG("u01-wb-dark-light")),
      select("yellow","Write the words in the right box: yellow leaves",["Plants with light","Plants in the dark"],"Plants in the dark","🟨"),
      select("big","Write the words in the right box: big leaves",["Plants with light","Plants in the dark"],"Plants with light","🍃"),
      pic(choice("plantB","Plant B was grown in the light / dark.",["dark","light"],"dark","🪴"),IMG("u01-wb-plants-ab"))
    ],"A plant in the dark has a tall, thin stem with small, yellow leaves. A plant with light has big, green leaves. Plant B was grown in the dark."),

    sci("Learner's Book 1.4 · Activity · Healthy plants?","Learner's Book page 13: What do you think will happen to these plants?",[
      pic(choice("A","Plant A is dry and brown. What went wrong?",["It did not have enough water.","It had too much water.","It had too much light."],"It did not have enough water.","🥀"),IMG("u01-healthy-ab")),
      pic(choice("B","Plant B is standing in water. What went wrong?",["It had too much water.","It did not have enough water.","It had no light."],"It had too much water.","💦"),IMG("u01-healthy-ab"))
    ],"If plants do not have enough water they can die. If plants have too much water they can die."),
    sci("Learner's Book 1.4 · Think like a scientist","Learner's Book pages 13–15",[
      pic(choice("leavesroots","Zara asks: ‘Do plants get water through their leaves or roots?’ Sofia told us the answer in topic 1.2. Which is it?",["roots","leaves"],"roots","🌱"),IMG("u01-zara-water")),
      pic(choice("amount","Think like a scientist 2 · How much water do plants need? Give some plants lots of water. Give some plants a little water. Give some plants ___.",["no water","milk","sand"],"no water","🚿"),IMG("u01-water-amount")),
      choice("kw-predict","Glossary: “when we say what we think will happen”",["predict","record","explain"],"predict","🔮"),
      choice("kw-table","Glossary: “a grid where we record things”",["table","model","list"],"table","📋"),
      pic(choice("lucas","Lucas says: ‘Some plants do not need water.’ What would you say to him?",["You are wrong. All plants need water. Without enough water they can die.","You are right. Plants only need light."],"You are wrong. All plants need water. Without enough water they can die.","💬"),IMG("u01-lucas"))
    ],"The roots collect water. Some plants get lots of water, some a little and some no water. predict: when we say what we think will happen. table: a grid where we record things. Lucas is wrong: plants need water."),
    sci("Workbook 1.4 · Plants need water","Workbook pages 11–14",[
      pic(choice("noweek","This plant has no water. The plant isn't given water for a week. What will the plant look like next week?",["dry and drooping","bigger, with flowers"],"dry and drooping","🥬"),IMG("u01-wb-no-water")),
      pic(choice("rain","Day 3 had no rain, like day 2. What will the plant look like on day 3?",["like day 2: dry and drooping","like day 4: big and healthy"],"like day 2: dry and drooping","🌧️"),IMG("u01-wb-rain-table")),
      pic(choice("tallest","Look at the bricks. On which day was the plant tallest?",["Day 4","Day 1","Day 2","Day 3"],"Day 4","🧱"),IMG("u01-wb-bricks-1")),
      pic(choice("wilt","On days 5 and 6 we stop watering. What happens to the plant?",["It wilts and gets shorter.","It grows taller.","It grows flowers."],"It wilts and gets shorter.","🥀"),IMG("u01-wb-bricks-2"))
    ],"Without water a plant dries and droops. With no rain the plant dries and droops. The plant was tallest on day 4. When we stop watering, the plant wilts because it had no water."),

    sci("Project · Gardens and gardeners","Learner's Book pages 16–17 · Science in Context: people who use science in their jobs.",[
      pic(choice("gardener","Who will look after the garden? What does the gardener do?",["The gardener will give the plants lots of light and water.","The gardener will put the plants in a dark box."],"The gardener will give the plants lots of light and water.","👩‍🌾"),IMG("u01-garden")),
      pic(choice("tiny","Part 2: Make a tiny garden. Which thing will you use to give your plants water?",["the watering can","the seed tray","the plant labels"],"the watering can","🚿"),IMG("u01-tiny-garden"))
    ],"The gardener uses science: plants need lots of light and water. A watering can gives the plants water."),
    sci("Check your progress · Unit 1","Learner's Book pages 18–19: Talk about these questions.",[
      pic(choice("alive","Look at the picture. What is alive?",["the plant","the rocks"],"the plant","🌱"),IMG("u01-cyp-plant")),
      pic(choice("field","What do these plants need?",["water","a box","more rocks"],"water","🌾"),IMG("u01-cyp-field")),
      pic(multi("amy","Help Amy. What do the seeds need to grow? Choose 2.",["water","light","a dark box","toys"],["water","light"],"🌻"),IMG("u01-amy"))
    ],"The plant is alive; the rocks are not alive. The dry plants need water. Seeds need water and light to grow."),
    // ── Bổ sung 27/11: Think deeper + Connect + New words
    sci("Think deeper · Living or non-living?","Learner's Book pages 2–4 and Workbook page 3",[
      connect("c-living","Connect “Living” to all the living things.",{img:IMG("c01-living"),label:"Living"},
        [C("Lion","c01-lion"),C("Sun","c01-sun"),C("Tree","c01-tree"),C("Water","c01-water"),C("Butterfly","c01-butterfly"),C("Chair","c01-chair")],["Lion","Tree","Butterfly"]),
      choice("odd","Odd one out: lion · tree · butterfly · chair. Which one is NOT alive?",["chair","lion","tree","butterfly"],"chair","🔎"),
      choice("watermove","Water moves. Is water alive?",["No. Water moves but it is not alive.","Yes, because it moves."],"No. Water moves but it is not alive.","💧"),
      choice("teddy","Zara's teddy is in the non-living group. Which reason is right?",["It does not grow, need food or make waste.","It is too small to be alive.","It is brown."],"It does not grow, need food or make waste.","🧸")
    ],"Living: the lion, the tree and the butterfly. The Sun, water and the chair are non-living. Living things grow, need food, make waste, use air and reproduce. Water moves but it is not alive."),
    sci("Think deeper · What do plants need?","Learner's Book pages 9–19 and Workbook pages 6–14",[
      connect("c-plant","Connect the plant to all the things it needs to grow well.",{img:IMG("u01-tomato-plant"),label:"Plant"},
        [C("Sun","c01-sun"),C("Watering can","c01-watering-can"),C("Teddy","c01-teddy"),C("Book","c01-book"),C("Chair","c01-chair")],["Sun","Watering can"]),
      pic(choice("nolight","Marcus covers one plant with a box. Predict: what will the plant with no light look like?",["It will have small, yellow leaves.","It will have big, green leaves.","It will grow flowers."],"It will have small, yellow leaves.","📦"),IMG("u01-box-test")),
      pic(choice("bag","Zara puts a plastic bag around the leaves of one plant and waters the roots. Why the bag?",["So the water can only get to the roots.","To keep the plant warm.","So the plant cannot grow."],"So the water can only get to the roots.","🛍️"),IMG("u01-zara-water")),
      pic(choice("day4","Read the table. Day 4 had rain. What does the plant look like on day 4?",["healthy, with flowers","dry and drooping"],"healthy, with flowers","🌧️"),IMG("u01-wb-rain-table")),
      choice("rootfirst","There is a root and a stem in each picture of the growing plant because:",["the roots grow first, then the stem.","you can't draw a picture without them."],"the roots grow first, then the stem.","🌱"),
      choice("toomuch","Fix the wrong sentence: “Plants can never have too much water.”",["If plants have too much water they can die.","Plants need water every minute."],"If plants have too much water they can die.","✏️"),
      choice("wash","Safety: what must you do after touching plants?",["Wash your hands.","Eat a leaf.","Put the plant in a box."],"Wash your hands.","🧼")
    ],"Plants need light (Sun) and water (watering can). A plant with no light gets small, yellow leaves. The bag keeps the water off the leaves, so only the roots get water. With rain the plant is healthy. Roots grow first. Too much water can kill a plant. Wash your hands after touching plants."),
    sci("New words · Living things","Read the clue. Type the word. Glossary, Learner's Book pages 145–152.",[
      word("w-leaf","part of a plant which makes food",["leaf","leaves"],"🍃"),
      word("w-flower","part of a plant which makes fruit and seeds",["flower","flowers"],"🌸"),
      word("w-root","the part of a plant that grows down into the soil",["root","roots"],"🌱"),
      word("w-stem","Leaves and flowers grow from the plant ___.",["stem"],"🌿"),
      word("w-seeds","what plants grow from",["seeds","seed"],"🌰"),
      word("w-plant","a living thing that can make its own food",["plant"],"🪴"),
      word("w-animal","a living thing that eats other living things",["animal"],"🦁"),
      word("w-predict","when we say what we think will happen",["predict"],"🔮"),
      pic(word("p-lion","What is it? Is it a plant or an animal? Write the word.",["animal","lion"],"❓"),IMG("c01-lion")),
      pic(word("p-tree","What is it? Is it a plant or an animal? Write the word.",["plant","tree"],"❓"),IMG("c01-tree"))
    ],"leaf · flower · root · stem · seeds · plant · animal · predict. The lion is an animal; the tree is a plant."),
    sci("New words · Sentences","Learner's Book pages 3, 11 and 13: write the book's sentences.",[
      order("o-food","food / make / Plants / own / their",["Plants make their own food"],"🧩"),
      order("o-need","need / living / All / food / things",["All living things need food"],"🧩"),
      flex("f-water","Write a sentence: what do plants need? Use the word water.","Plants need water.",["water"],"✍️"),
      pic(flex("f-cave","Write a sentence: why can't plants grow in the cave? Use the word light.","There is no light.",["light"],"✍️"),IMG("u01-cave"))
    ],"Plants make their own food. All living things need food. Plants need water. Plants can't grow in the cave because there is no light."),
    // ── Bổ sung 01/12: Cambridge practice
    sci("Cambridge practice · Vocabulary write","Look, copy and write. Then listen and write the word again.",[
      ...vw("v-plant","plant","c01-tree"),...vw("v-animal","animal","c01-lion"),...vw("v-seeds","seeds","u01-amy",["seed"])
    ],"plant · animal · seeds."),
    sci("Cambridge practice · Listen and match","Listen and write. Then look and match.",[
      listen("l-leaf","leaf"),listen("l-flower","flower"),
      match("m-words","Look and match each picture to a key word.",[{img:IMG("c01-lion")},{img:IMG("c01-tree")},{img:IMG("c01-watering-can")},{img:IMG("u01-amy")},{img:IMG("u01-marcus-bent")}],
        ["seeds","light","animal","water","plant"],["animal","plant","water","seeds","light"])
    ],"leaf · flower. Lion: animal. Tree: plant. Watering can: water. Amy's sunflower packet: seeds. The plant grows towards the light."),
    sci("Cambridge practice · Listen and fill in the blanks","Learner's Book page 6: Sofia tells us what the parts of a plant do. Listen, then choose a word from the box.",[
      gap("g-seeds","The flower is the part where the ___ are made.","seeds"),
      gap("g-food","The leaf makes ___ for the plant.","food"),
      gap("g-water","The roots collect ___. The roots hold the plant still.","water")
    ],"The flower is the part where the seeds are made. The leaf makes food for the plant. The roots collect water.",
    {say:"The flower is the part where the seeds are made. The leaf makes food for the plant. The roots collect water. The roots hold the plant still. The stem holds the leaves and flowers up.",wordBank:["seeds","food","water","light","soil"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-sc-u1",title:"Unit 1 · Living things",
    subject:{...SUBJ,subtitle:"Primary Science 1 · Unit 1 · Learner's Book pp. 2–19 · Workbook pp. 2–14",scoreByField:true,
      groups:groupsOf([["Animals and plants alive!","Topic 1.1 · living and non-living",5],["Parts of a plant","Topic 1.2 · flower, leaf, stem, root",3],["Plants and light","Topic 1.3 · light and dark",3],["Plants need water","Topic 1.4 · predict and record",3],["Project and Check your progress","Gardens and gardeners · Unit 1 review",2],["Think deeper","Connect, why and how",2],["New words","Type the key words and sentences",2],["Cambridge practice","Write, listen and match",3]]),
      questions:U1,
      readings:[
        remember("notes-cam-s1-sc-u1",1,"Living things",[
          "alive: something that is living",
          "living: living things grow, need food, make waste, use air and reproduce",
          "non-living: something that is not alive",
          "plant: a living thing that can make its own food",
          "animal: a living thing that eats other living things",
          "Tip: Water moves but it is not alive. Some non-living things used to be alive; some have never been alive.",
          "flower: part of a plant which makes fruit and seeds",
          "leaf: part of a plant which makes food",
          "root: the part of a plant that grows down into the soil",
          "stem: leaves and flowers grow from the plant stem",
          "seeds: what plants grow from",
          "The roots collect water and hold the plant still. The stem holds the leaves and flowers up.",
          "grow: get bigger or change as you get older",
          "light: a bright glow from a light source that helps us to see and enables plants to make food",
          "investigation: testing something to find the answer to a question",
          "predict: when we say what we think will happen",
          "record: when we draw or write a note of something we have observed",
          "table: a grid where we record things",
          "Tip: If plants do not have enough water they can die. If plants have too much water they can die.",
          "Safety: Do not eat plants you find and wash your hands after touching any plants."
        ],[
          "Living: plant, boy, fish, tortoise, rabbit, butterfly, lion, tree. Non-living: Sun, water, chair.",
          "A plant grows a root and a stem first, then leaves, and flowers last.",
          "Plants in the dark: tall stem, small yellow leaves. Plants with light: big green leaves.",
          "When we stop watering, the plant wilts."
        ]),
        ref("u1-alive","Animals and plants alive!","Learner's Book 1.1 · pages 2–3",[IMG("u01-elephants")],
          "Use your eyes to look at the picture. What can you see?\nPoint to a plant. Most plants are green.\nPlants make their own food.\nPoint to an animal in the picture.\nAnimals move around and eat other things.\nPlants and animals are alive.\nThey are living things.\nAll living things need food.\nWater moves but it is not alive.\nPoint to what is non-living in the picture."),
        ref("u1-model","Making a model plant","Learner's Book 1.2 · Activity 1 and 2 · page 6",[IMG("u01-tomato-plant"),IMG("u01-sofia-model")],
          "Plants have many parts. Look carefully at the plant in the drawing. Point to a leaf, a flower, the stem and the roots.\nSofia can tell us what the parts do.\nThe flower is the part where the seeds are made.\nThe leaf makes food for the plant.\nThe roots collect water. The roots hold the plant still.\nThe stem holds the leaves and flowers up.")
      ]}
  });

  // ───────── UNIT 2 · SOUND ───────── (LB tr. 20–40, WB tr. 15–22)
  // Bỏ: ô chữ (word search) WB tr. 22; câu "Can the people hear the man?" (tr. 32) không có đáp án trong sách → chỉ để làm ảnh bài đọc.
  const LQ=["loud","quiet"],IO=["indoor sources of sound","outdoor sources of sound","indoor and outdoor sources of sound"];
  const U2=[
    sci("Learner's Book 2.1 · Sound sources","Learner's Book page 21",[
      choice("source","A thing that makes a sound is called a ___.",["sound source","sense","result"],"sound source","🔊"),
      pic(choice("elec","Some sound sources use electricity. Which one in the pictures uses electricity?",["the radio","the bird","the trumpet","the door"],"the radio","🔌"),IMG("u02-sound-sources"))
    ],"A thing that makes a sound is called a sound source. The radio uses electricity.",{readingId:"u2-sources"}),
    sci("Learner's Book 2.1 · Count the sound sources","Learner's Book page 22: Count the sound sources in this picture. Name the sound sources that use electricity.",[
      pic(multi("street","Name the sound sources that use electricity. Choose 2.",["the radio on the fruit stall","the mobile phone","the cat","the birds","the man playing the trumpet"],["the radio on the fruit stall","the mobile phone"],"📻"),IMG("u02-street"))
    ],"The radio and the mobile phone use electricity. The cat, the birds and the trumpet make sounds without electricity."),
    sci("Learner's Book 2.1 · Think like a scientist · Find that sound!","Learner's Book pages 24–25",[
      choice("scientists","___ are people who do investigations to answer questions.",["Scientists","Sound sources","Instruments"],"Scientists","🧑‍🔬"),
      choice("results","What you find out is called your ___.",["results","predictions","ears"],"results","📋"),
      pic(choice("question","Zara wears a blindfold. Which question are the children trying to answer?",["Can a friend point to sounds you make?","Which sound is the loudest?","How far can a ball roll?"],"Can a friend point to sounds you make?","🙈"),IMG("u02-find-sound")),
      choice("wrong","Were some of your predictions wrong? When predictions are wrong it shows we have ___.",["learnt something new","made a mistake and must stop","broken the sound source"],"learnt something new","💡")
    ],"Scientists are people who do investigations to answer questions. What you find out is called your results. When predictions are wrong it shows we have learnt something new."),
    sci("Workbook 2.1 · Sound sources","Workbook pages 15 and 17",[
      pic(multi("class","Draw a circle around each thing that is a sound source. Choose 4.",["the telephone","the clock","the drums","the guitar","the picture on the wall"],["the telephone","the clock","the drums","the guitar"],"⭕"),IMG("u02-wb-classroom")),
      pic(select("tv","Draw a line to the right place: the TV",IO,"indoor sources of sound","📺"),IMG("u02-wb-indoor")),
      pic(select("car","Draw a line to the right place: the car",IO,"outdoor sources of sound","🚗"),IMG("u02-wb-indoor")),
      pic(select("rain","Draw a line to the right place: the rain cloud",IO,"outdoor sources of sound","🌧️"),IMG("u02-wb-indoor"))
    ],"The telephone, clock, drums and guitar are sound sources; a picture does not make a sound. A TV is an indoor sound source. A car and rain are outdoor sound sources."),

    sci("Learner's Book 2.2 · Loud and quiet","Learner's Book page 26: Some sound sources are loud. Some sound sources are quiet.",[
      pic(choice("mouse","Which animal makes a quiet sound?",["the mouse","the lion"],"the mouse","🐭"),IMG("u02-mouse-lion")),
      pic(choice("lion","Which animal can make a loud sound?",["the lion","the mouse"],"the lion","🦁"),IMG("u02-mouse-lion"))
    ],"A mouse makes a quiet sound. A lion can make a loud sound."),
    sci("Learner's Book 2.2 · Instruments and music","Learner's Book page 27",[
      pic(choice("sense","The children are playing instruments. They hear the music with their ___.",["sense of hearing","sense of smell","eyes"],"sense of hearing","👂"),IMG("u02-band")),
      choice("kw-instrument","Glossary: “something we use to make music”",["instrument","source","sense"],"instrument","🎸"),
      choice("damage","Very loud sounds can ___ your ears.",["damage","help","clean"],"damage","⚠️")
    ],"They hear the music with their sense of hearing. instrument: something we use to make music. Very loud sounds can damage your ears."),
    sci("Learner's Book 2.2 · Activity 1 · Grouping loud and quiet sounds","Learner's Book pages 27–28: Look at the picture. Marcus is using his sense of hearing. He can hear loud and quiet sounds.",[
      pic(choice("loud","Which sound in the picture is loud?",["the radio","the dripping tap"],"the radio","📻"),IMG("u02-marcus-hear")),
      pic(choice("quiet","Which sound in the picture is quiet?",["the dripping tap","the radio"],"the dripping tap","💧"),IMG("u02-marcus-hear"))
    ],"The radio is a loud sound. The dripping tap is a quiet sound. We record when we draw or write something."),
    sci("Learner's Book 2.2 · Activity 2 · Make sounds louder and quieter","Learner's Book pages 28–29",[
      pic(choice("tara","If you hold your hand by your ear the sound will be ___.",["louder","quieter"],"louder","✋"),IMG("u02-tara")),
      pic(choice("ume","Ume is covering her ears. What does this do?",["It stops some of the sound going into her ears.","It makes the sound louder.","It makes the sound source move."],"It stops some of the sound going into her ears.","🙉"),IMG("u02-ume"))
    ],"Your hand by your ear makes the sound louder: it helps you hear quiet sounds. Covering your ears stops some of the sound going into your ears; this can stop loud sounds damaging your ears."),
    sci("Learner's Book 2.2 · Think like a scientist · Do big ears help us hear?","Learner's Book pages 29–30",[
      pic(choice("fox","Some animals have large ears so they can hear sounds of ___.",["danger","music","rain"],"danger","🦊"),IMG("u02-fox")),
      pic(choice("arun","Arun makes big card ears. What does he want to find out?",["if they help him to hear very quiet sounds","if they keep his head warm","if they make the clock louder"],"if they help him to hear very quiet sounds","👂"),IMG("u02-card-ears"))
    ],"Some animals have large ears so they can hear sounds of danger. Arun tests if big card ears help him to hear very quiet sounds."),
    sci("Learner's Book 2.2 · Activity 3 · Take care of your ears!","Learner's Book pages 30–31: Your sense of hearing helps you play, learn and keep safe.",[
      pic(multi("care","You need to take good care of your ears. Make sure you: Choose 3.",["don't listen to very loud sounds","don't stick things into your ears","keep your ears clean","listen to music very loudly"],["don't listen to very loud sounds","don't stick things into your ears","keep your ears clean"],"🧼"),IMG("u02-ear-care"))
    ],"Don't listen to very loud sounds. Don't stick things into your ears. Keep your ears clean."),
    sci("Workbook 2.2 · Loud and quiet","Workbook pages 18–20",[
      pic(select("bulldozer","Draw a circle around the correct word: the bulldozer",LQ,"loud","🚜"),IMG("u02-wb-loud-quiet")),
      pic(select("ant","Draw a circle around the correct word: the ant",LQ,"quiet","🐜"),IMG("u02-wb-loud-quiet")),
      pic(select("fire","Draw it in the right box: the fire engine",["You need loud sounds here","You need quiet sounds here"],"You need loud sounds here","🚒"),IMG("u02-wb-need")),
      pic(choice("loudest","Which is the loudest thing?",["volcano","train","curtains","tap dripping"],"volcano","🌋"),IMG("u02-wb-loudest")),
      pic(choice("quietest","Which is the quietest thing?",["curtains","volcano","train","tap with lots of water coming out"],"curtains","🪟"),IMG("u02-wb-loudest"))
    ],"A bulldozer is loud; an ant is quiet. A fire engine needs a loud sound. The volcano is the loudest; the curtains are the quietest."),

    sci("Learner's Book 2.3 · Sound moves","Learner's Book page 33",[
      choice("away","Sounds move away from a ___.",["sound source","listener","window"],"sound source","〰️"),
      pic(choice("listening","We hear the sound when it gets to our ears. We call this ___.",["listening","comparing","predicting"],"listening","👂"),IMG("u02-listening")),
      pic(choice("triangle","The children are comparing the sound in different places. Who will hear a loud sound?",["the child nearest to the triangle","the child farthest from the triangle"],"the child nearest to the triangle","🔺"),IMG("u02-triangle"))
    ],"Sounds move away from a sound source. We hear the sound when it gets to our ears: this is listening. The child nearest to the triangle hears the loudest sound.",{readingId:"u2-moves"}),
    sci("Learner's Book 2.3 · Near and far","Learner's Book page 34",[
      pic(choice("near","When you are near to a sound source the sound is ___.",["louder","quieter"],"louder","🥁"),IMG("u02-near-far")),
      pic(choice("far","When you are far away from a sound source the sound is ___.",["quieter","louder"],"quieter","🚶"),IMG("u02-near-far")),
      choice("kw-near","Glossary: “a short distance away (not far away)”",["near","far away","move"],"near","📏")
    ],"Near: the sound is louder. Far away: the sound is quieter. near: a short distance away (not far away)."),
    sci("Workbook 2.3 · Keep your ears safe","Workbook pages 21–22: Loud sounds can hurt your ears.",[
      pic(multi("safe","Circle only the people who are being safe. Choose 2.",["the boy covering his ears","the man with the drill wearing ear protectors","the girl standing next to the big loud speaker","the boy with very loud music in his headphones"],["the boy covering his ears","the man with the drill wearing ear protectors"],"🛡️"),IMG("u02-wb-safe")),
      select("louder","Sound sources are louder when you are ___.",["near","far away"],"near","🔊"),
      pic(choice("drummer","How is this boy keeping his ears safe from the loud drums?",["He is wearing ear protectors.","He is playing very fast.","He is standing far from the drums."],"He is wearing ear protectors.","🎧"),IMG("u02-drummer"))
    ],"Do not stand near to a very loud sound. It is not safe. Covering your ears or wearing ear protectors keeps your ears safe. Sound sources are louder when you are near."),

    sci("Project · Making musical instruments","Learner's Book pages 36–38 · Science in Context: science explains how objects work.",[
      pic(choice("drum","This is a drum. You can make a drum with a metal can, a balloon and a ___.",["rubber band","glue stick","pencil"],"rubber band","🥁"),IMG("u02-drum")),
      pic(choice("shaker","You can make a shaker with a cardboard tube, some tape and ___.",["rice","water","a balloon"],"rice","🪇"),IMG("u02-shaker")),
      pic(choice("guitar","You can make a guitar with a lid, a wooden stick and ___.",["rubber bands","rice","a metal can"],"rubber bands","🎸"),IMG("u02-guitar"))
    ],"Drum: a metal can, a balloon and a rubber band. Shaker: a cardboard tube, rice and some tape. Guitar: a lid, a wooden stick and rubber bands."),
    sci("Check your progress · Unit 2","Learner's Book pages 39–40: Talk about these questions.",[
      pic(multi("cyp-src","Which pictures show a sound source? Choose 5.",["the car","the trumpet","the TV","the mobile phone","the aeroplane","the flower","the book","the bowl of fruit"],["the car","the trumpet","the TV","the mobile phone","the aeroplane"],"🔊"),IMG("u02-cyp-sources")),
      pic(choice("cyp-girl","What might happen to this girl's ears?",["Very loud sounds can damage her ears.","Her ears will grow bigger.","Nothing, loud sounds are safe."],"Very loud sounds can damage her ears.","🎧"),IMG("u02-cyp-girl")),
      pic(select("cyp-left","Which words go with the LEFT picture (the boy stands by the door)?",["far away · quieter","near · louder"],"far away · quieter","⬅️"),IMG("u02-cyp-near-far")),
      pic(select("cyp-right","Which words go with the RIGHT picture (the boy stands next to the piano)?",["near · louder","far away · quieter"],"near · louder","➡️"),IMG("u02-cyp-near-far")),
      pic(choice("ben","Ben can't hear the music. What can he do?",["Move near to the radio.","Cover his ears.","Move far away from the radio."],"Move near to the radio.","🎶"),IMG("u02-cyp-ben"))
    ],"Sound sources: car, trumpet, TV, phone, aeroplane. Very loud sounds can damage your ears. Far away: quieter; near: louder. Ben can move near to the sound source (or hold his hand by his ear)."),
    // ── Bổ sung 27/11: Think deeper + Connect + New words
    sci("Think deeper · Sound sources and loud sounds","Learner's Book pages 21–31 and Workbook pages 18–20",[
      connect("c-sources","Connect the ear to all the sound sources.",{img:IMG("c02-ear"),label:"Ear"},
        [C("Car","c02-car"),C("Flower","c02-flower"),C("Book","c02-book"),C("Trumpet","c02-trumpet"),C("TV","c02-tv"),C("Fruit","c02-fruit"),C("Painting","c02-painting"),C("Phone","c02-phone")],["Car","Trumpet","TV","Phone"]),
      connect("c-loud","Connect “Loud sounds” to all the things that make a loud sound.",{img:IMG("c02-speakers"),label:"Loud sounds"},
        [C("Lion","c02-lion"),C("Mouse","c02-mouse"),C("Volcano","c02-volcano"),C("Train","c02-train"),C("Curtains","c02-curtains"),C("Dripping tap","c02-tap"),C("Bulldozer","c02-bulldozer"),C("Ant","c02-ant")],["Lion","Volcano","Train","Bulldozer"]),
      choice("noelec","Which sound source does NOT use electricity?",["the trumpet","the TV","the mobile phone"],"the trumpet","🎺"),
      choice("blind","Find that sound! Why does Zara wear a blindfold?",["So she must use her sense of hearing, not her eyes.","So the sound is louder.","So she can sleep."],"So she must use her sense of hearing, not her eyes.","🙈")
    ],"Sound sources: the car, trumpet, TV and phone. Loud: the lion, volcano, train and bulldozer; quiet: the mouse, curtains, dripping tap and ant. A trumpet needs no electricity. With a blindfold Zara can only use her hearing."),
    sci("Think deeper · Hearing and sound moving","Learner's Book pages 28–35",[
      pic(choice("tableread","Read Arun's table. He predicted the clock ‘will be louder’. Was his prediction right?",["Yes. The tick is under ‘It was louder’.","No. It was the same."],"Yes. The tick is under ‘It was louder’.","📋"),IMG("u02-ears-table")),
      choice("bigears","Why do big ears (or a hand by your ear) help you hear quiet sounds?",["They help you hear more sound.","They stop all the sound.","They make the sound source move."],"They help you hear more sound.","👂"),
      pic(choice("closer","Sofia is bringing the sound source closer to Arun. How does the sound change?",["It gets louder.","It gets quieter.","It stays the same."],"It gets louder.","🔊"),IMG("u02-near-far")),
      choice("fixfar","Fix the wrong sentence: “When you are far away from a sound source the sound is louder.”",["When you are far away from a sound source the sound is quieter.","When you are far away there is no sound source."],"When you are far away from a sound source the sound is quieter.","✏️"),
      choice("stick","Why should you not stick things into your ears?",["It can hurt or damage your ears.","It makes sounds louder.","It keeps your ears clean."],"It can hurt or damage your ears.","⚠️")
    ],"The tick is under ‘It was louder’, so Arun was right. Big ears and a hand by your ear help you hear more sound. Near a sound source the sound is louder; far away it is quieter. Don't stick things into your ears."),
    sci("New words · Sound","Read the clue. Type the word. Glossary, Learner's Book pages 145–152.",[
      word("w-sound","something you hear",["sound"],"🔉"),
      word("w-source","a place where something starts",["source"],"📍"),
      word("w-ears","our organs with which we hear things",["ears","ear"],"👂"),
      word("w-loud","a big sound",["loud"],"📢"),
      word("w-quiet","less sound",["quiet"],"🤫"),
      word("w-instrument","something we use to make music",["instrument"],"🎸"),
      word("w-near","a short distance away (not far away)",["near"],"📏"),
      word("w-results","what we found out",["results","result"],"📋"),
      pic(word("p-ear","What is it? Write the word.",["ear","ears"],"❓"),IMG("c02-ear")),
      pic(word("p-trumpet","What musical instrument is it? Write the word.",["trumpet"],"❓"),IMG("c02-trumpet"))
    ],"sound · source · ears · loud · quiet · instrument · near · results · ear · trumpet."),
    sci("New words · Sentences","Learner's Book pages 21 and 27: write the book's sentences.",[
      order("o-hear","hear / We / sounds / our / with / ears",["We hear sounds with our ears"],"🧩"),
      order("o-damage","can / damage / Very / sounds / your / loud / ears",["Very loud sounds can damage your ears"],"🧩"),
      flex("f-safe","Write a sentence: how can you keep your ears safe? Use the word loud.","Do not listen to very loud sounds.",["loud"],"✍️")
    ],"We hear sounds with our ears. Very loud sounds can damage your ears. Do not listen to very loud sounds."),
    // ── Bổ sung 01/12: Cambridge practice
    sci("Cambridge practice · Vocabulary write","Look, copy and write. Then listen and write the word again.",[
      ...vw("v-ear","ear","c02-ear",["ears"]),...vw("v-loud","loud","c02-lion"),...vw("v-quiet","quiet","c02-mouse")
    ],"ear · loud (a lion can make a loud sound) · quiet (a mouse makes a quiet sound)."),
    sci("Cambridge practice · Listen and match","Listen and write. Then look and match.",[
      listen("l-sound","sound"),listen("l-listen","listen"),
      match("m-words","Look and match each picture to a word.",[{img:IMG("c02-ear")},{img:IMG("c02-lion")},{img:IMG("c02-mouse")},{img:IMG("c02-trumpet")}],
        ["quiet","instrument","ear","loud"],["ear","loud","quiet","instrument"])
    ],"sound · listen. Ear: ear. Lion: loud. Mouse: quiet. Trumpet: instrument."),
    sci("Cambridge practice · Listen and fill in the blanks","Learner's Book page 21. Listen, then choose a word from the box.",[
      gap("g-source","A thing that makes a sound is called a sound ___.","source"),
      gap("g-elec","Some sound sources use ___.","electricity"),
      gap("g-ears","We hear sounds with our ___.","ears")
    ],"A thing that makes a sound is called a sound source. Some sound sources use electricity. We hear sounds with our ears.",
    {say:"A thing that makes a sound is called a sound source. Some sound sources use electricity. We hear sounds with our ears. To keep your ears safe, do not listen to very loud sounds.",wordBank:["source","electricity","ears","eyes","music"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-sc-u2",title:"Unit 2 · Sound",
    subject:{...SUBJ,subtitle:"Primary Science 1 · Unit 2 · Learner's Book pp. 20–40 · Workbook pp. 15–22",scoreByField:true,
      groups:groupsOf([["Sound sources","Topic 2.1 · sources, electricity, results",4],["Loud and quiet","Topic 2.2 · hearing, big ears, ear care",7],["Sound moves","Topic 2.3 · near and far, keep safe",3],["Project and Check your progress","Musical instruments · Unit 2 review",2],["Think deeper","Connect, why and how",2],["New words","Type the key words and sentences",2],["Cambridge practice","Write, listen and match",3]]),
      questions:U2,
      readings:[
        remember("notes-cam-s1-sc-u2",2,"Sound",[
          "sound: something you hear",
          "source: a place where something starts",
          "Sound source: A thing that makes a sound is called a sound source. Some sound sources use electricity.",
          "ears: our organs with which we hear things",
          "hear: you hear sounds using your ears",
          "scientist: a person who does science",
          "results: what we found out",
          "Tip: When predictions are wrong it shows we have learnt something new.",
          "loud: a big sound",
          "quiet: less sound",
          "instrument: something we use to make music",
          "music: tunes played on instrument, sometimes with singing",
          "damage: something is broken or hurt",
          "danger: something that can cause us harm, for example, very loud sounds",
          "Tip: A hand by your ear makes sounds louder. Covering your ears stops some of the sound going into your ears.",
          "Ear care: don't listen to very loud sounds; don't stick things into your ears; keep your ears clean.",
          "listen: when we use our ears to hear sound",
          "near: a short distance away (not far away)",
          "far away: a long distance away (not near)",
          "Tip: Sounds move away from a sound source. Near a sound source the sound is louder; far away the sound is quieter."
        ],[
          "Indoor sound sources: TV, shower, chef cooking. Outdoor: car, aeroplane, rain, eagle. Both: drum, phone, people talking.",
          "Loud: bulldozer, volcano, train, fire engine. Quiet: ant, curtains, dripping tap.",
          "Being safe: cover your ears or wear ear protectors near loud sounds."
        ]),
        ref("u2-sources","Sound sources","Learner's Book 2.1 · page 21",[IMG("u02-sound-sources")],
          "A thing that makes a sound is called a sound source.\nSome sound sources use electricity.\nWe hear sounds with our ears.\nTo keep your ears safe, do not listen to very loud sounds."),
        ref("u2-moves","Sound moves","Learner's Book 2.3 · pages 32–33",[IMG("u02-man-boat"),IMG("u02-listening")],
          "Can the people hear the man? Tell a friend what you think.\nSounds move away from a sound source.\nWe hear the sound when it gets to our ears. We call this listening.")
      ]}
  });

  // ───────── UNIT 3 · MATERIALS IN MY WORLD ───────── (LB tr. 41–60, WB tr. 23–36)
  // Bỏ: WB tr. 30 câu "castle" (bản scan có vòng tròn viết tay quanh chữ castle); WB tr. 36 bảng của Zara (đáp án không rõ).
  // Check your progress câu 4: chỉ hỏi dây chun giãn dài nhất (B); câu weak/strong phụ thuộc cách hiểu hình nên bỏ.
  const MAT=["wood","plastic","metal","glass","rock","paper","fabric","rubber"];
  const U3=[
    sci("Learner's Book 3.1 · Different materials","Learner's Book page 42: What materials can you see in the playground? Can you see water, wood, plastic, metal, glass, rock, paper, fabric and rubber?",[
      pic(select("tyre","The swing is made from an old tyre. What material is it?",MAT,"rubber","🛞"),IMG("u03-playground")),
      pic(select("windows","What material are the school windows made of?",MAT,"glass","🪟"),IMG("u03-playground")),
      pic(select("stones","The children step on big stones. What material are they?",MAT,"rock","🪨"),IMG("u03-playground"))
    ],"The tyre swing is rubber. The windows are glass. The big stones are rock."),
    sci("Learner's Book 3.1 · Key words","Glossary (Learner's Book pages 145–152) and Think like a scientist · Finding materials (page 43)",[
      choice("kw-wood","“a material that comes from the trunk of a tree”",["wood","paper","rock"],"wood","🪵"),
      choice("kw-fabric","“a soft, flexible material used to make clothes”",["fabric","rubber","plastic"],"fabric","👕"),
      choice("kw-rubber","“a material that is very flexible and waterproof, used to make balloons”",["rubber","glass","metal"],"rubber","🎈"),
      choice("feel","Use your eyes. Observe carefully. Use your hands. What does the material ___ like?",["feel","sound","smell"],"feel","✋")
    ],"wood: from the trunk of a tree. fabric: a soft, flexible material used to make clothes. rubber: very flexible and waterproof, used to make balloons. Use your hands to feel materials."),
    sci("Workbook 3.1 · What materials are these things made of?","Workbook pages 24–25",[
      pic(select("balloon","Picture a: the balloons",["plastic","rubber","metal","paper","fabric","rock"],"rubber","🎈"),IMG("u03-wb-made-of")),
      pic(select("lego","Picture e: the toy bricks",["plastic","rubber","metal","paper","fabric","rock"],"plastic","🧱"),IMG("u03-wb-made-of")),
      select("clip","The paper clip is made from ___.",["metal","paper","fabric"],"metal","📎")
    ],"The balloons are rubber. The toy bricks are plastic. The paper clip is metal."),

    sci("Learner's Book 3.2 · Properties of materials","Learner's Book page 44: Strong, weak, hard and soft are properties of materials. Flexible, rigid, shiny and dull are different properties.",[
      pic(choice("metal","Top row, first picture: This metal is ___.",["strong","weak"],"strong","🥫"),IMG("u03-props-row1")),
      pic(choice("paper","Top row, second picture: This paper is ___.",["weak","strong"],"weak","📄"),IMG("u03-props-row1")),
      pic(choice("plastic","Bottom row, first picture: This plastic is ___.",["flexible","rigid"],"flexible","🥤"),IMG("u03-props-row2")),
      pic(choice("wood","Bottom row, second picture: This wood is ___.",["rigid","flexible"],"rigid","🪵"),IMG("u03-props-row2")),
      choice("kw-property","Glossary: “what something is like, for example a mirror is smooth and shiny”",["property","material","shape"],"property","🪞")
    ],"This metal is strong. This paper is weak. This plastic is flexible. This wood is rigid. property: what something is like, for example a mirror is smooth and shiny.",{readingId:"u3-props"}),
    sci("Learner's Book 3.2 · Using materials and fabrics","Learner's Book pages 45–46",[
      pic(choice("clothes","Point to some clothes. Clothes are made from fabric. Many fabrics are ___.",["soft and flexible","hard and rigid","shiny and weak"],"soft and flexible","👗"),IMG("u03-house")),
      pic(choice("rough","Which fabric is rough?",["the brown fabric on the left","the orange fabric on the right"],"the brown fabric on the left","🧶"),IMG("u03-fabrics")),
      choice("threads","Rough fabrics have bigger ___.",["threads","holes","colours"],"threads","🧵")
    ],"Many fabrics are soft and flexible. Some fabrics are rough; some are smooth. Rough fabrics have bigger threads. threads: thin pieces of fabric that make up the material."),
    sci("Workbook 3.2 · Properties of materials","Workbook pages 26–29",[
      pic(select("rock","Draw a circle around the correct word: rock",["hard","weak","soft"],"hard","🪨"),IMG("u03-wb-props-1")),
      pic(select("bridge","Draw a circle around the correct word: metal bridge",["weak","soft","strong"],"strong","🌉"),IMG("u03-wb-props-1")),
      pic(choice("brick","The brick is ___.",["strong and dull","weak and soft"],"strong and dull","🧱"),IMG("u03-wb-pairs")),
      pic(choice("mirror","The mirror is made from ___ because this material is shiny.",["glass","paper","rock"],"glass","🪞"),IMG("u03-wb-mirror"))
    ],"A rock is hard. A metal bridge is strong. The brick is strong and dull. The mirror is made from glass because it is shiny."),

    sci("Learner's Book 3.3 · Sorting materials","Learner's Book page 49",[
      choice("earth","The planet we live on is called ___.",["Earth","the Sun","the Moon"],"Earth","🌍"),
      choice("waste","When we recycle we make less ___.",["waste","water","noise"],"waste","♻️"),
      choice("kw-recycle","Glossary: “to make a used material into a new material”",["recycle","sort","measure"],"recycle","🔄")
    ],"The planet we live on is called Earth. When we recycle materials we can use them again, so we make less waste. Recycling is one way to look after planet Earth.",{readingId:"u3-recycle"}),
    sci("Learner's Book 3.3 · Think like a scientist","Learner's Book pages 48–51: Sorting materials by observing and by testing",[
      pic(select("keys","Put things that are similar into groups: the keys",["metal","plastic"],"metal","🔑"),IMG("u03-sort-objects")),
      pic(select("dice","Put things that are similar into groups: the dice",["metal","plastic"],"plastic","🎲"),IMG("u03-sort-objects")),
      pic(choice("spoon","Which group does the metal spoon go in?",["hard","soft"],"hard","🥄"),IMG("u03-hard-soft")),
      pic(choice("test","These children are testing materials. Which question are they answering?",["Which materials are flexible?","Which materials are shiny?","Which materials are wet?"],"Which materials are flexible?","🧪"),IMG("u03-flex-rigid"))
    ],"Keys are metal; dice are plastic. A metal spoon is hard. The children test: ‘Which materials are flexible?’ Some metal things can be sharp, so be careful when touching them."),
    sci("Workbook 3.3 · Sorting materials","Workbook pages 31–33",[
      pic(choice("milk","Draw a line to show which bin this MILK bottle should go into.",["the plastic bin","the paper bin","the glass bin","the metal bin"],"the plastic bin","🥛"),IMG("u03-wb-bins")),
      choice("fab","Fabric is rigid / hard / flexible.",["flexible","rigid","hard"],"flexible","🧣"),
      choice("glass","Glass is hard / soft / flexible.",["hard","soft","flexible"],"hard","🍾")
    ],"The milk bottle is plastic, so it goes in the plastic bin. Fabric is flexible. Glass is hard."),

    sci("Learner's Book 3.4 · Changing materials","Learner's Book pages 53–55: We can change the shape of most materials.",[
      pic(select("clay","Picture 2: she presses the clay. The clay is ___.",["stretched","compressed","twisted","bent"],"compressed","🫓"),IMG("u03-change-shape")),
      pic(select("glove","Picture 3: she turns the glove in different ways. The glove is ___.",["stretched","compressed","twisted","bent"],"twisted","🧤"),IMG("u03-change-shape")),
      pic(choice("marcus","Record your results like Marcus has. What is Marcus doing to the fabric?",["twisting it","compressing it","bending it"],"twisting it","🧣"),IMG("u03-marcus-record")),
      choice("rigid","Which materials would not change shape? These materials are ___.",["rigid","elastic","flexible"],"rigid","🧱"),
      pic(choice("elastic","The rubber rope keeping this woman safe is ___.",["elastic","rigid","weak"],"elastic","🪢"),IMG("u03-bungee"))
    ],"Most materials can be stretched, compressed, twisted or bent. Marcus twists the fabric. Materials that do not change shape are rigid. Materials that stretch and then go back to their old shape are called elastic. Rubber is an elastic material."),
    sci("Learner's Book 3.4 · Which rubber band stretches most?","Learner's Book page 56: Count the bricks to measure how far different rubber bands stretch.",[
      pic(choice("measure","How do the children measure how far the rubber band stretches?",["They count the bricks.","They look and guess.","They listen to the band."],"They count the bricks.","🧱"),IMG("u03-band-test")),
      choice("kw-stretch","Glossary: “change the shape of an object by pulling, making it longer or wider”",["stretch","compress","twist"],"stretch","↔️")
    ],"They count the bricks to measure how far the rubber band stretches. Measuring is a good way to compare things. stretch: change the shape of an object by pulling, making it longer or wider."),
    sci("Workbook 3.4 · Changing materials","Workbook page 34: Draw a circle around the word that matches each picture.",[
      pic(select("wa","Picture a: the man and the metal pipe",["bend","twist","stretch","compress"],"bend","🔧"),IMG("u03-wb-change")),
      pic(select("wc","Picture c: the boy and the catapult",["bend","twist","stretch","compress"],"stretch","🪃"),IMG("u03-wb-change")),
      pic(select("wd","Picture d: the hand and the orange",["bend","twist","stretch","compress"],"compress","🍊"),IMG("u03-wb-change"))
    ],"a: bend · c: stretch · d: compress (squeeze)."),

    sci("Project · Reusing materials","Learner's Book pages 57–58 · Science in Context: how science helps us understand our effect on the world.",[
      pic(choice("pot","What is this plant pot made from?",["a plastic bottle","a metal can","a paper bag"],"a plastic bottle","🪴"),IMG("u03-litter")),
      pic(choice("pens","These pen holders are made from used ___.",["metal cans","glass bottles","fabric"],"metal cans","🖊️"),IMG("u03-reuse"))
    ],"When waste materials are not put in the bin or recycled they become litter. Litter is bad for people, animals and plants. The plant pot is a reused plastic bottle; the pen holders are used metal cans."),
    sci("Check your progress · Unit 3","Learner's Book pages 59–60: Talk about these questions.",[
      pic(select("cyp-news","Which recycling bin does the newspaper go in?",["PLASTIC","GLASS","METAL","PAPER"],"PAPER","📰"),IMG("u03-cyp-bins")),
      pic(select("cyp-bottle","Which recycling bin does the green glass bottle go in?",["PLASTIC","GLASS","METAL","PAPER"],"GLASS","🍾"),IMG("u03-cyp-bins")),
      pic(choice("cyp-tyre","Are these children right? Which child is right?",["The tyres are made of rubber because it grips well.","The tyres are made of rubber because rubber is black.","The tyres are made of rubber because it is slippery."],"The tyres are made of rubber because it grips well.","🚲"),IMG("u03-cyp-tyres")),
      pic(select("cyp-ball","Which of these has been stretched, compressed, twisted and bent? The football has been ___.",["stretched","compressed","twisted","bent"],"compressed","⚽"),IMG("u03-cyp-shapes")),
      pic(select("cyp-hanger","The wire coat hanger has been ___.",["stretched","compressed","twisted","bent"],"bent","🪝"),IMG("u03-cyp-shapes")),
      pic(choice("cyp-band","Look at these rubber bands. Which rubber band has stretched the longest?",["B","A","C"],"B","📏"),IMG("u03-cyp-bands"))
    ],"Newspaper → paper bin; glass bottle → glass bin. Tyres are rubber because it grips well. The football is compressed; the coat hanger is bent. Rubber band B stretched the longest."),
    // ── Bổ sung 27/11: Think deeper + Connect + New words
    sci("Think deeper · Sorting materials","Learner's Book pages 42–52 and Workbook pages 31–33",[
      connect("c-metal","Connect the METAL bin to all the things made of metal.",{img:IMG("c03-metal-bin"),label:"Metal bin"},
        [C("Keys","c03-keys"),C("Scissors","c03-scissors"),C("Coins","c03-coins"),C("Tin can","c03-tin-can"),C("Dice","c03-dice"),C("Plastic bottle","c03-plastic-bottle"),C("Newspaper","c03-newspaper"),C("Glass bottle","c03-glass-bottle")],["Keys","Scissors","Coins","Tin can"]),
      connect("c-flex","Connect “Flexible” to all the flexible things.",{img:IMG("c03-flexible-girl"),label:"Flexible"},
        [C("Scarf","c03-scarf"),C("Rubber bands","c03-rubber-band"),C("Balloon","c03-balloon"),C("Metal key","c03-key"),C("Toy bricks","c03-toy-bricks"),C("Rock","c03-rock"),C("Glass bottle","c03-glass")],["Scarf","Rubber bands","Balloon"]),
      choice("notprop","Odd one out: strong · shiny · rough · plastic. Which one is a material, NOT a property?",["plastic","strong","shiny","rough"],"plastic","🔎"),
      choice("whyfabric","Why are clothes made from fabric?",["Many fabrics are soft and flexible.","Fabric is hard and rigid.","Fabric is shiny like metal."],"Many fabrics are soft and flexible.","👕"),
      pic(choice("testing","The boy tries to bend a spoon to find out if it is flexible. Is he observing or testing?",["testing","observing"],"testing","🥄"),IMG("u03-flex-rigid")),
      choice("recycle","Why is recycling good for planet Earth?",["When we recycle we make less waste.","It makes more litter.","It makes things heavier."],"When we recycle we make less waste.","♻️")
    ],"Metal: keys, scissors, coins and the tin can. Flexible: the scarf, rubber bands and balloon. Plastic is a material; strong, shiny and rough are properties. Clothes are fabric because many fabrics are soft and flexible. Bending is testing. Recycling makes less waste."),
    sci("Think deeper · Changing materials","Learner's Book pages 53–60",[
      choice("elastic","A rubber band stretches and then goes back to its old shape. We say it is ___.",["elastic","rigid","weak"],"elastic","🪢"),
      choice("measure","Measuring is a good way to compare things. Why is it better than just looking?",["We can count the bricks and compare the numbers.","Looking is always wrong.","It is quicker to guess."],"We can count the bricks and compare the numbers.","🧱"),
      choice("rigidodd","Which material would NOT change shape when you try to bend it?",["a wooden block (rigid)","a fabric scarf","a rubber band"],"a wooden block (rigid)","🪵"),
      choice("sharp","Safety: some metal things can be sharp. What should you do?",["Be careful when touching them.","Bend them quickly.","Throw them as litter."],"Be careful when touching them.","⚠️")
    ],"Materials that stretch and go back to their old shape are elastic. Counting bricks lets us compare numbers. Rigid materials (like wood) do not change shape. Be careful with sharp metal things."),
    sci("New words · Materials","Read the clue or look at the picture. Type the word.",[
      word("w-wood","a material that comes from the trunk of a tree",["wood"],"🪵"),
      word("w-glass","a material that is clear, used in windows",["glass"],"🪟"),
      word("w-flexible","when something can bend easily",["flexible"],"🧣"),
      word("w-rough","bumpy, not smooth",["rough"],"🧱"),
      word("w-recycle","to make a used material into a new material",["recycle"],"♻️"),
      word("w-stretch","change the shape of an object by pulling, making it longer or wider",["stretch"],"↔️"),
      pic(word("p-keys","What material are these keys made of?",["metal"],"❓"),IMG("c03-keys")),
      pic(word("p-bottle","What material is this bottle made of?",["glass"],"❓"),IMG("c03-glass-bottle")),
      pic(word("p-news","What material is the newspaper made of?",["paper"],"❓"),IMG("c03-newspaper")),
      pic(word("p-plastic","What material is this water bottle made of?",["plastic"],"❓"),IMG("c03-plastic-bottle"))
    ],"wood · glass · flexible · rough · recycle · stretch · metal keys · glass bottle · paper · plastic bottle."),
    sci("New words · Sentences","Learner's Book pages 44, 45 and 55: write the book's sentences.",[
      order("o-clothes","made / Clothes / fabric / from / are",["Clothes are made from fabric"],"🧩"),
      order("o-rubber","is / Rubber / elastic / an / material",["Rubber is an elastic material"],"🧩"),
      pic(flex("f-metal","Write a sentence about this metal can. Use the words metal and strong.","This metal is strong.",["metal","strong"],"✍️"),IMG("c03-tin-can"))
    ],"Clothes are made from fabric. Rubber is an elastic material. This metal is strong."),
    // ── Bổ sung 01/12: Cambridge practice
    sci("Cambridge practice · Vocabulary write","Look, copy and write. Then listen and write the word again.",[
      ...vw("v-metal","metal","c03-keys"),...vw("v-glass","glass","c03-glass-bottle"),...vw("v-paper","paper","c03-newspaper")
    ],"metal (keys) · glass (bottle) · paper (newspaper)."),
    sci("Cambridge practice · Listen and match","Listen and write. Then look and match.",[
      listen("l-rubber","rubber"),listen("l-fabric","fabric"),
      match("m-words","What is it made of? Look and match.",[{img:IMG("c03-keys")},{img:IMG("c03-glass-bottle")},{img:IMG("c03-newspaper")},{img:IMG("c03-plastic-bottle")},{img:IMG("c03-scarf")}],
        ["plastic","fabric","metal","paper","glass"],["metal","glass","paper","plastic","fabric"])
    ],"rubber · fabric. Keys: metal. Green bottle: glass. Newspaper: paper. Yellow bottle: plastic. Scarf: fabric."),
    sci("Cambridge practice · Listen and fill in the blanks","Learner's Book pages 45 and 55. Listen, then choose a word from the box.",[
      gap("g-fabric","Clothes are made from ___.","fabric"),
      gap("g-flexible","Many fabrics are soft and ___.","flexible"),
      gap("g-elastic","Materials that stretch and then go back to their old shape are called ___.","elastic")
    ],"Clothes are made from fabric. Many fabrics are soft and flexible. Materials that stretch and then go back to their old shape are called elastic.",
    {say:"Clothes are made from fabric. Many fabrics are soft and flexible. Materials that stretch and then go back to their old shape are called elastic. Rubber is an elastic material.",wordBank:["fabric","flexible","elastic","rigid","glass"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-sc-u3",title:"Unit 3 · Materials in my world",
    subject:{...SUBJ,subtitle:"Primary Science 1 · Unit 3 · Learner's Book pp. 41–60 · Workbook pp. 23–36",scoreByField:true,
      groups:groupsOf([["Different materials","Topic 3.1 · naming materials",3],["Properties of materials","Topic 3.2 · strong, soft, flexible, rough",3],["Sorting materials","Topic 3.3 · recycle, observe, test",3],["Changing materials","Topic 3.4 · stretch, compress, twist, bend",3],["Project and Check your progress","Reusing materials · Unit 3 review",2],["Think deeper","Connect, why and how",2],["New words","Type the key words and sentences",2],["Cambridge practice","Write, listen and match",3]]),
      questions:U3,
      readings:[
        remember("notes-cam-s1-sc-u3",3,"Materials in my world",[
          "materials: we use materials like wood, metal, plastic or glass to make many things that we use",
          "wood: a material that comes from the trunk of a tree",
          "metal: a material that is often strong and shiny",
          "glass: a material that is clear, used in windows",
          "plastic: a man-made material that can be set into almost any shape",
          "fabric: a soft, flexible material used to make clothes",
          "rubber: a material that is very flexible and waterproof, used to make balloons",
          "property: what something is like, for example a mirror is smooth and shiny",
          "Properties: strong / weak · hard / soft · flexible / rigid · shiny / dull · rough / smooth",
          "flexible: when something can bend easily",
          "rough: bumpy, not smooth",
          "rigid: when something cannot bend easily, not flexible",
          "threads: thin pieces of fabric that make up the material",
          "recycle: to make a used material into a new material",
          "waste: when something is thrown away",
          "testing: doing something to find out what happens",
          "Tip: We can sort materials by observing or by testing.",
          "stretch: change the shape of an object by pulling, making it longer or wider",
          "compress: change the shape of an object by pushing or crushing it",
          "twist: change the shape of an object by turning parts of it in different ways",
          "bend: change the shape of an object so it becomes curved, folded and not straight",
          "elastic: something that goes back into shape after being stretched, compressed, twisted or bent; a material that can stretch and return to its first shape",
          "measure: find out how big a quantity is",
          "Tip: Litter is bad for people, animals and plants. We can recycle or reuse materials."
        ],[
          "Made of: books → paper; clothes → fabric; water bottles → plastic; paper clip → metal; castle → rock; can → metal.",
          "The brick is strong and dull. The rock is hard and rough. The glass bottle is shiny and smooth. The paper is smooth and weak.",
          "Fabric is flexible. Metal is strong. Glass is hard.",
          "Changed shape: the can was compressed; the pipe was bent; the rope was twisted; the fruit was compressed."
        ]),
        ref("u3-props","Properties of materials","Learner's Book 3.2 · page 44",[IMG("u03-props-row1"),IMG("u03-props-row2")],
          "This metal is strong. This paper is weak. This wood is hard. This fabric is soft.\nThis plastic is flexible. This wood is rigid. This metal is shiny. This paper is dull.\nStrong, weak, hard and soft are properties of materials.\nFlexible, rigid, shiny and dull are different properties."),
        ref("u3-recycle","Recycling","Learner's Book 3.3 · page 49",[IMG("u03-recycle"),IMG("u03-sorted-waste")],
          "The planet we live on is called Earth.\nWhen we recycle materials we can use them again.\nWhen we recycle we make less waste.\nRecycling is one way to look after planet Earth.\nThis plastic bottle can be recycled. It could be made into another bottle.\nThe paper can be recycled to make new paper.\nThe fabric of the clothes can be used to make new clothes.\nThis girl has sorted her materials. Which materials can you see?")
      ]}
  });

  // ───────── UNIT 4 · THE EARTH ───────── (LB tr. 61–87, WB tr. 37–49)
  // Bỏ: WB tr. 37 (tick điều phi hành gia thấy — đáp án không rõ), WB tr. 44–45 tên đá (ảnh đen trắng, khó nhận), CYP câu 3 (trường học làm bằng đá — tranh không rõ).
  const RG=["White rocks or rocks you can see through","Grey rocks","Red rocks"];
  const U4=[
    sci("Learner's Book 4.1 · Planet Earth","Learner's Book page 62: Look at this picture of planet Earth.",[
      pic(choice("land","Some parts of the surface of Earth are dry ___, but some parts are covered by water.",["land","ice","space"],"land","🏞️"),IMG("u04-earth")),
      pic(choice("ball","Planet Earth is very big. It is shaped like a ___.",["ball","box","plate"],"ball","🌍"),IMG("u04-earth")),
      pic(choice("water","Point to where water covers the land. What colour is the water in the picture?",["blue","yellow","brown"],"blue","💧"),IMG("u04-earth"))
    ],"Some parts of the surface of Earth are dry land, but some parts are covered by water. Planet Earth is shaped like a ball. In the picture the water is blue.",{readingId:"u4-earth"}),
    sci("Learner's Book 4.1 · You are an astronaut!","Learner's Book pages 63–64",[
      pic(choice("kw-astro","Meg is an astronaut. Glossary: an astronaut is “a person who ___”.",["travels in outer space","digs up rocks","looks after plants"],"travels in outer space","👩‍🚀"),IMG("u04-astronaut")),
      choice("life","Earth is the only planet with ___ on it.",["life","rocks","water"],"life","🌱")
    ],"astronaut: a person who travels in outer space. Meg can see the Earth is shaped like a ball. Earth is the only planet with life on it."),
    sci("Workbook 4.1 · Planet Earth","Workbook pages 38–39: Earth is the only planet with life on it.",[
      pic(choice("wb-land","Draw a line from the labels to the right place on the Earth. Which label goes on the light-coloured parts (Africa)?",["land","land covered by a sea","land covered by a lake"],"land","🗺️"),IMG("u04-wb-earth-labels")),
      choice("planet","The Earth is a ___.",["planet","star","ball of water"],"planet","🪐"),
      choice("living","Earth is home to lots of ___.",["living things","stars","astronauts"],"living things","🐾")
    ],"Land is the dry part. The Earth is a planet, like a very large ball. Earth is home to lots of living things."),

    sci("Learner's Book 4.2 · Heat and light from the Sun","Learner's Book pages 66–67",[
      choice("stars","Many lights in the night sky are stars. They are very big and very hot, but very, very far away. So they look ___.",["small","cold","dark"],"small","✨"),
      pic(choice("sun","One star is much closer to planet Earth. This star is the ___.",["Sun","Moon","Earth"],"Sun","☀️"),IMG("u04-sun-earth")),
      choice("never","Why must you never look at the Sun?",["It will hurt your eyes.","It will make you cold.","It will make the Sun go away."],"It will hurt your eyes.","🕶️")
    ],"Stars are very far away so they look small. The Sun is the star closest to Earth. It gives the heat and light we need. Never look at the Sun. It will hurt your eyes.",{readingId:"u4-sun"}),
    sci("Learner's Book 4.2 · Why do we need the Sun?","Learner's Book pages 68–70",[
      pic(fixed("park","Without the Sun, planet Earth would be dark all the time. Could you do these things without light from the Sun?",["Yes","No"],"No","🛝"),IMG("u04-park")),
      pic(choice("sunlight","Plants need ___ to grow.",["sunlight","snow","darkness"],"sunlight","🌳"),IMG("u04-tree-scene")),
      pic(choice("freeze","Without the Sun, the Earth would be very cold. Water would ___.",["freeze","boil","grow"],"freeze","🧊"),IMG("u04-animals-heat")),
      pic(choice("die","Without the Sun, plants and animals would ___.",["die","grow bigger","be happier"],"die","🥀"),IMG("u04-animals-heat"))
    ],"Without the Sun, planet Earth would be dark all the time, so we could not play like this. Plants need sunlight to grow. Without the Sun the Earth would be dark and very cold; water would freeze; plants and animals would die."),
    sci("Learner's Book 4.2 · Think like a scientist · Model of the Sun and the Earth","Learner's Book page 71: Marcus and Arun have a globe of planet Earth.",[
      pic(choice("daylight","The flashlight shows how light from the Sun gives ___.",["daylight","rain","night"],"daylight","🔦"),IMG("u04-globe")),
      pic(choice("safe","Be careful not to shine the flashlight in someone's eyes. Why?",["It could hurt their eyes.","It could break the globe.","It makes the room cold."],"It could hurt their eyes.","⚠️"),IMG("u04-globe"))
    ],"The flashlight is like the Sun: it shows how light from the Sun gives daylight. Do not shine a flashlight in someone's eyes — it could hurt their eyes."),
    sci("Workbook 4.2 · Heat and light from the Sun","Workbook pages 40–43",[
      pic(fixed("glass","Does light from the Sun help the boy looking through a magnifying glass?",["yes","no"],"yes","🔍"),IMG("u04-wb-sun-help")),
      select("see","Light from the Sun helps us to ___.",["see","cold","Sun"],"see","👀"),
      select("warm","The Sun gives us heat to keep us ___.",["warm","cold","see"],"warm","🌡️"),
      pic(choice("dayside","Marcus, holding the flashlight, can only see one side of Earth. He can see the ___ of the Earth.",["day side","night side"],"day side","🌗"),IMG("u04-wb-model"))
    ],"Light from the Sun helps us to see. Heat from the Sun keeps us warm; without it we would be very cold. The flashlight lights the day side of the Earth."),

    sci("Learner's Book 4.3 · Rocks","Learner's Book pages 73–74: The Earth is made of rocks.",[
      choice("sand","Stones are small rocks. Sand is made of very small pieces of ___.",["rock","glass","soil"],"rock","🏖️"),
      pic(choice("quarry","People dig out rocks with tools and diggers in a place called a ___.",["quarry","lake","garden"],"quarry","🚜"),IMG("u04-quarry"))
    ],"Stones are small rocks. Sand is made of very small pieces of rock. People dig out rocks in a place called a quarry."),
    sci("Learner's Book 4.3 · Activity · Observing and sorting rocks","Learner's Book pages 75–76: Look at these pictures of rocks. Sort the rocks into groups.",[
      pic(select("chalk","Chalk — white",RG,"White rocks or rocks you can see through","🤍"),IMG("u04-rock-groups")),
      pic(select("slate","Slate — grey or purple",RG,"Grey rocks","🩶"),IMG("u04-rock-groups")),
      pic(select("sandstone","Sandstone — red or pink",RG,"Red rocks","❤️"),IMG("u04-rock-groups"))
    ],"Chalk (white) and quartz (white and clear) go in the white group. Slate is grey. Sandstone is red or pink.",{readingId:"u4-rocks"}),
    sci("Learner's Book 4.3 · Think like a scientist","Learner's Book pages 77–78",[
      pic(choice("fingers","Making rocks wet: ‘I will observe the rock with my eyes and my ___.’",["fingers","ears","nose"],"fingers","🖐️"),IMG("u04-wet-rocks")),
      pic(choice("seafloor","Think like a scientist 2: What is this scientist observing?",["the floor of the sea","the Moon","a quarry"],"the floor of the sea","🤿"),IMG("u04-sea-floor")),
      pic(choice("climb","Look at this climber on the rock. Why do they need dry rock to climb?",["Wet rock is slippery.","Dry rock is softer.","Wet rock is too hot."],"Wet rock is slippery.","🧗"),IMG("u04-climber"))
    ],"We observe rocks with our eyes and fingers. This scientist is observing the floor of the sea. Climbers need dry rock: you can slip on wet rock."),
    sci("Workbook 4.3 · Marcus scratches rocks","Workbook page 46: Marcus uses a wooden stick to scratch rocks.",[
      pic(choice("hardest","The hardest rock was ___.",["granite","sandstone","coal","limestone"],"granite","🪨"),IMG("u04-wb-scratch")),
      pic(choice("softest","The softest rock was ___.",["sandstone","granite","coal"],"sandstone","🏜️"),IMG("u04-wb-scratch")),
      pic(choice("broke","The granite broke the stick because it is ___.",["hard","soft","wet"],"hard","🥢"),IMG("u04-wb-scratch"))
    ],"Granite was not scratched and broke the stick: it is the hardest. Sandstone lost lots of sand: it is the softest."),

    sci("Learner's Book 4.4 · Soil","Learner's Book pages 79–80",[
      pic(choice("food","This plant is growing in soil. Food for humans and food for animals grows in ___.",["soil","water","rocks"],"soil","🌶️"),IMG("u04-pepper")),
      choice("kw-soil","Soil is made of bits of rock, living things and ___.",["living things that have died","plastic and glass","only water"],"living things that have died","🪱")
    ],"Food for humans and animals grows in soil. Soil is made of bits of rock, living things and living things that have died.",{readingId:"u4-soil"}),
    sci("Learner's Book 4.4 · Observing and testing soil","Learner's Book pages 81–83",[
      pic(choice("worms","Without earthworms there would not be ___.",["soil","rocks","water"],"soil","🪱"),IMG("u04-worms")),
      pic(choice("stir","Add a little soil into a bowl of water and stir. Do you see stones and sand? This is ___.",["rock","food","plastic"],"rock","🥣"),IMG("u04-test-soil"))
    ],"Earthworms make soil: without earthworms there would not be soil, and without soil there would be no plants and no food. Stones and sand in soil are rock. Wash your hands after touching soil."),
    sci("Workbook 4.4 · Soil","Workbook pages 47–49",[
      pic(multi("carrot","Read what the children said. Tick the things that are right. Choose 2.",["The plants need soil to grow.","Soil has living things growing in it.","Plants only need water.","Soil is just dirt."],["The plants need soil to grow.","Soil has living things growing in it."],"🥕"),IMG("u04-wb-carrot")),
      pic(choice("notsoil","Which of these things do you NOT find in the soil?",["the Sun","the earthworm","the roots","the beetle"],"the Sun","☀️"),IMG("u04-wb-soil-things")),
      pic(choice("better","The soil from the park / garden is better because it has living things in it.",["garden","park"],"garden","🪴"),IMG("u04-wb-two-soils"))
    ],"Plants need soil to grow and soil has living things in it. The Sun is not in the soil. The school garden soil is better because it has living things in it."),

    sci("Project · Scientists learn about planets","Learner's Book pages 84–85 · Science in Context: the ideas of scientists change over time.",[
      pic(choice("flat","In the past scientists thought the Earth was ___.",["flat","like a ball","made of water"],"flat","🥞"),IMG("u04-old-ideas")),
      pic(choice("telescope","About 400 years ago, a scientist called Galileo made a ___ to observe the Moon and planets better.",["telescope","globe","flashlight"],"telescope","🔭"),IMG("u04-galileo")),
      choice("balls","Scientists now know that these old ideas are wrong. The planets and Sun are all like large ___.",["balls","squares","plates"],"balls","🪐")
    ],"Long ago some people thought the Earth was flat or square. Galileo made a telescope. Now we know the planets and Sun are all like large balls.",{readingId:"u4-project"}),
    sci("Check your progress · Unit 4","Learner's Book pages 86–87: Talk about these questions.",[
      pic(select("cyp-water","Choose the right letter: Water covers land.",["A","B","C"],"C","💧"),IMG("u04-cyp-labels")),
      pic(select("cyp-land","Choose the right letter: Land.",["A","B","C"],"A","🌿"),IMG("u04-cyp-labels")),
      pic(select("cyp-dig","Choose the right letter: Animals dig in the soil.",["A","B","C"],"B","🐇"),IMG("u04-cyp-labels")),
      select("cyp-heat","The ___ from the Sun keeps animals and plants warm.",["heat","light"],"heat","🔥"),
      select("cyp-light","Without the Sun's ___ plants would not grow.",["light","heat"],"light","💡"),
      pic(choice("cyp-dead","Look at this picture of soil. Name a dead thing.",["the bone","the beetle","the earthworm"],"the bone","🦴"),IMG("u04-cyp-soil"))
    ],"A = land, B = the hole where animals dig, C = water. Heat keeps living things warm; plants need light to grow. The bone and dead leaves are dead things; beetles, worms and the centipede are living."),
    // ── Bổ sung 27/11: Think deeper + Connect + New words
    sci("Think deeper · Rocks and soil","Learner's Book pages 73–83 and Workbook pages 44–49",[
      connect("c-white","Sort the rocks. Connect “White rocks or rocks you can see through” to the right rocks.",{img:IMG("c04-white-group"),label:"White rocks or rocks you can see through"},
        [C("Quartz","c04-quartz"),C("Granite","c04-granite"),C("Diamond","c04-diamond"),C("Slate","c04-slate"),C("Sandstone","c04-sandstone"),C("Chalk","c04-chalk")],["Quartz","Diamond","Chalk"]),
      connect("c-soil","Connect the soil to all the things you can find in soil.",{img:IMG("c04-soil-hands"),label:"Soil"},
        [C("Earthworm","c04-earthworm"),C("Beetle","c04-beetle"),C("Rock","c04-rock"),C("Bone","c04-bone"),C("Roots","c04-roots"),C("Sun","c04-sun"),C("Telescope","u04-telescope")],["Earthworm","Beetle","Rock","Bone","Roots"]),
      pic(choice("limestone","Read Marcus's results. What happened when he scratched the limestone?",["Some rock came off. The stick was scratched a little.","The stick broke.","Nothing happened."],"Some rock came off. The stick was scratched a little.","📋"),IMG("u04-wb-scratch")),
      choice("stir","You stir soil in water and see stones and sand. What does this show?",["There is rock in the soil.","Soil is made of water.","Soil is alive."],"There is rock in the soil.","🥣"),
      choice("fixsoil","Fix the wrong sentence: “Soil is just rock.”",["Soil is made of bits of rock, living things and living things that have died.","Soil is just water."],"Soil is made of bits of rock, living things and living things that have died.","✏️")
    ],"White rocks: quartz, diamond and chalk. In soil: earthworms, beetles, rocks, bones and roots (not the Sun or a telescope). Limestone: some rock came off and the stick was scratched a little. Stones and sand in soil are rock. Soil is bits of rock, living things and dead things."),
    sci("Think deeper · The Earth and the Sun","Learner's Book pages 62–72",[
      choice("cannotsee","Arun and Zara cannot tell that the Earth is a ball. Why?",["The Earth is so big.","The Earth is flat.","It is night."],"The Earth is so big.","🌍"),
      choice("small","Stars are very big and very hot. Why do they look small?",["They are very, very far away.","They are cold.","They are made of rock."],"They are very, very far away.","✨"),
      pic(choice("model","In Marcus and Arun's model, what is the flashlight?",["the Sun","the Moon","a star at night"],"the Sun","🔦"),IMG("u04-globe")),
      choice("heatlight","Which is right?",["The Sun's heat keeps us warm. The Sun's light helps plants grow.","The Sun's light keeps water frozen.","The Sun gives no heat."],"The Sun's heat keeps us warm. The Sun's light helps plants grow.","☀️")
    ],"The Earth is so big that we cannot see it is a ball. Stars are very far away, so they look small. The flashlight is the Sun. The Sun's heat keeps us warm and its light helps plants grow."),
    sci("New words · The Earth","Read the clue or look at the picture. Type the word.",[
      word("w-astronaut","a person who travels in outer space",["astronaut"],"👩‍🚀"),
      word("w-lake","a very large pool of water",["lake"],"🏞️"),
      word("w-quarry","a place to dig up rock",["quarry"],"⛏️"),
      word("w-soil","a mix of small pieces of rock, living things and living things that have died; plants grow in ___",["soil"],"🪴"),
      word("w-star","a light in the night sky, very big but very far away so it looks small",["star"],"⭐"),
      word("w-freeze","when very cold water turns to ice",["freeze"],"🧊"),
      word("w-globe","a ball-shaped model of a planet or moon",["globe"],"🌐"),
      pic(word("p-worm","What animal is it? It helps to make soil.",["earthworm","earthworms","worm"],"❓"),IMG("c04-earthworm")),
      pic(word("p-earth","What is the name of our planet?",["Earth"],"❓"),IMG("u04-earth")),
      pic(word("p-chalk","This white rock is called ___.",["chalk"],"❓"),IMG("c04-chalk"))
    ],"astronaut · lake · quarry · soil · star · freeze · globe · earthworm · Earth · chalk."),
    sci("New words · Sentences","Learner's Book pages 62–67: write the book's sentences.",[
      order("o-ball","Planet / is / Earth / like / a / ball",["Planet Earth is like a ball"],"🧩"),
      order("o-star","is / This / the / star / Sun",["This star is the Sun"],"🧩"),
      flex("f-eyes","Write a sentence: why must you never look at the Sun? Use the word eyes.","It will hurt your eyes.",["eyes"],"✍️")
    ],"Planet Earth is like a ball. This star is the Sun. Never look at the Sun. It will hurt your eyes."),
    // ── Bổ sung 01/12: Cambridge practice
    sci("Cambridge practice · Vocabulary write","Look, copy and write. Then listen and write the word again.",[
      ...vw("v-sun","Sun","c04-sun"),...vw("v-soil","soil","c04-soil-hands"),...vw("v-astro","astronaut","u04-astronaut")
    ],"Sun · soil · astronaut."),
    sci("Cambridge practice · Listen and match","Listen and write. Then look and match.",[
      listen("l-rock","rock",["rocks"]),listen("l-star","star",["stars"]),
      match("m-words","Look and match each picture to a word.",[{img:IMG("c04-sun")},{img:IMG("u04-earth")},{img:IMG("c04-earthworm")},{img:IMG("u04-quarry")},{img:IMG("u04-telescope")}],
        ["quarry","telescope","Sun","earthworm","Earth"],["Sun","Earth","earthworm","quarry","telescope"])
    ],"rock · star. Sun · Earth · earthworm · quarry · telescope."),
    sci("Cambridge practice · Listen and fill in the blanks","Learner's Book page 67. Listen, then choose a word from the box.",[
      gap("g-sun","One star is much closer to planet Earth. This star is the ___.","Sun"),
      gap("g-light","The Sun gives the heat and ___ we need.","light"),
      gap("g-eyes","Never look at the Sun. It will hurt your ___.","eyes")
    ],"This star is the Sun. The Sun gives the heat and light we need. Never look at the Sun. It will hurt your eyes.",
    {say:"One star is much closer to planet Earth. This star is the Sun. The Sun gives the heat and light we need. Never look at the Sun. It will hurt your eyes.",wordBank:["Sun","light","eyes","Moon","ears"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-sc-u4",title:"Unit 4 · The Earth",
    subject:{...SUBJ,subtitle:"Primary Science 1 · Unit 4 · Learner's Book pp. 61–87 · Workbook pp. 37–49",scoreByField:true,
      groups:groupsOf([["Planet Earth","Topic 4.1 · land, water, astronaut",3],["Heat and light from the Sun","Topic 4.2 · the Sun is a star",4],["Rocks","Topic 4.3 · quarry, sorting rocks, hard and soft",4],["Soil","Topic 4.4 · rock, living things, earthworms",3],["Project and Check your progress","Scientists learn about planets · Unit 4 review",2],["Think deeper","Connect, why and how",2],["New words","Type the key words and sentences",2],["Cambridge practice","Write, listen and match",3]]),
      questions:U4,
      readings:[
        remember("notes-cam-s1-sc-u4",4,"The Earth",[
          "Earth: the planet that we live on",
          "surface: the outside of something",
          "land: the rocks and soils on the Earth's surface",
          "sea: large area of salty water",
          "lake: a very large pool of water",
          "space: everything that is outside planet Earth",
          "astronaut: a person who travels in outer space",
          "science report: information given by a scientist",
          "Tip: Planet Earth is shaped like a ball. Earth is the only planet with life on it.",
          "star: a light in the night sky, very big but very far away so it looks small",
          "Sun: our nearest star which gives us heat and light",
          "sunlight: light from the Sun",
          "heat: makes us warm",
          "freeze: when very cold water turns to ice",
          "die: stop living",
          "globe: a ball-shaped model of a planet or moon",
          "Safety: Never look at the Sun. It will hurt your eyes.",
          "quarry: a place to dig up rock",
          "Rocks: quartz (white and clear) · diamond (clear and shiny) · granite (pink and black) · slate (grey or purple) · sandstone (red or pink) · chalk (white)",
          "Tip: Stones are small rocks. Sand is made of very small pieces of rock.",
          "soil: a mix of small pieces of rock, living things and living things that have died; plants grow in soil",
          "earthworms: long, thin, often red or brown animals that live in and make the soil",
          "Tip: Without earthworms there would not be soil. Without soil there would be no plants and no food.",
          "Tip: About 400 years ago Galileo made a telescope to observe the Moon and planets better."
        ],[
          "Tip: Light from the Sun helps us to see. Light from the Sun can hurt our eyes. At night there is no light from the Sun.",
          "Rock test: granite was the hardest; sandstone was the softest.",
          "Soil has living things in it: beetle, earthworm. Dead things: dead leaf, bone."
        ]),
        ref("u4-earth","Planet Earth","Learner's Book 4.1 · pages 62–63",[IMG("u04-earth"),IMG("u04-astronaut")],
          "Look at this picture of planet Earth.\nSome parts of the surface of Earth are dry land, but some parts are covered by water.\nYou live on planet Earth.\nYou live on the dry land. You make your home on the dry land.\nPlanet Earth is very big.\nIt is shaped like a ball.\nMeg is an astronaut. She flies so high that she goes into space.\nShe can see the Earth is shaped like a ball."),
        ref("u4-sun","Heat and light from the Sun","Learner's Book 4.2 · pages 66–67",[IMG("u04-sun-earth")],
          "At night there are many bright lights in the sky.\nMany of these lights are stars, and they are very big and very hot.\nBut they are very, very far away. So they look small.\nOne star is much closer to planet Earth. This star is the Sun.\nThe Sun gives the heat and light we need.\nNever look at the Sun. It will hurt your eyes.\nLight from the Sun comes to planet Earth.\nThe light helps plants grow.\nYou use the light to see what you are doing.\nLight from the Sun keeps the Earth warm."),
        ref("u4-rocks","Observing and sorting rocks","Learner's Book 4.3 · pages 75–76",[IMG("u04-rocks-1"),IMG("u04-rocks-2")],
          "This scientist studies rocks. You can be scientists, too. Look at these pictures of rocks.\nQuartz — white and clear\nDiamond — clear and shiny\nGranite — pink and black\nSlate — grey or purple\nSandstone — red or pink\nChalk — white"),
        ref("u4-soil","Soil","Learner's Book 4.4 · pages 79–81",[IMG("u04-soil-girl"),IMG("u04-soil-animals")],
          "The surface of the land can be made of soil.\nFood for humans and food for animals grows in soil.\nSoil is made of bits of rock, living things and living things that have died.\nYou can find soil if you dig a hole.\nYou can find soil in a plant pot.\nEarthworms help to make soil.\nWithout earthworms there would not be soil.\nWithout soil there would be no plants and no food!"),
        ref("u4-project","Scientists learn about planets","Learner's Book Project · pages 84–85",[IMG("u04-old-ideas"),IMG("u04-galileo"),IMG("u04-telescope")],
          "In the past scientists thought the Earth was flat. Some thought that people could fall off the edge of the Earth. Some Chinese people thought the Earth was square.\nLong ago, some people thought the world rested on four elephants and the elephants stood on a giant turtle.\nScientists now know that these old ideas are wrong. The planets and Sun are all like large balls.\nAbout 400 years ago, a scientist called Galileo made a telescope to observe the Moon and planets better.\nThe telescope makes things look bigger so that you can see them better.\nNow telescopes are bigger and can see much more. This very big telescope is in space!")
      ]}
  });

  // ───────── UNIT 5 · HUMANS ───────── (LB tr. 88–107, WB tr. 50–63)
  // WB tr. 51–52: chỉ hỏi người B (knee), C (hand), D (eye) vì nhìn rõ chỗ băng; WB tr. 53 chỉ hỏi ai chân dài nhất/ngắn nhất (không đếm gạch).
  const YN=["Yes","No"];
  const U5=[
    sci("Learner's Book 5.1 · Our bodies","Learner's Book page 89: Look at the parts of the body. Read the labels.",[
      choice("humans","Men, women and children are ___.",["humans","animals that fly","plants"],"humans","👨‍👩‍👧"),
      choice("skin","Our bodies are covered in ___.",["skin","fabric","hair"],"skin","🖐️"),
      pic(choice("foot","Read the labels. Which body part do you stand on?",["foot","elbow","shoulder","chest"],"foot","🦶"),IMG("u05-body-labels"))
    ],"Men, women and children are humans. Our bodies are covered in skin. We stand on our feet.",{readingId:"u5-body"}),
    sci("Learner's Book 5.1 · Think like a scientist · Comparing bodies","Learner's Book pages 90–91 and Workbook page 53",[
      pic(choice("femi","Look at the picture of the two boys. Femi is ___ than Dan.",["taller","shorter"],"taller","📏"),IMG("u05-femi-dan")),
      pic(choice("longest","These children are comparing their feet. Who has the longest feet?",["Amna","Bill","Arun","Fen"],"Amna","🦶"),IMG("u05-wb-feet")),
      pic(choice("shortest","Who has the shortest feet?",["Arun","Amna","Bill","Fen"],"Arun","👣"),IMG("u05-wb-feet"))
    ],"Femi is taller than Dan. Amna's foot is the longest; Arun's foot is the shortest. Human bodies are not all the same."),
    sci("Workbook 5.1 · These people are hurt","Workbook pages 51–52",[
      pic(select("B","B: This man has hurt his ___.",["knee","foot","finger"],"knee","🩹"),IMG("u05-wb-hurt")),
      pic(select("C","C: This woman has hurt her ___.",["knee","foot","hand"],"hand","✋"),IMG("u05-wb-hurt")),
      pic(select("D","D: This boy has hurt his ___.",["finger","hand","eye"],"eye","👁️"),IMG("u05-wb-hurt"))
    ],"B has hurt his knee. C has hurt her hand. D has hurt his eye."),

    sci("Learner's Book 5.2 · Our amazing senses","Learner's Book page 92: We use our senses to find out what is around us.",[
      choice("five","How many senses do humans have?",["five","two","ten"],"five","🖐️"),
      pic(select("sight","Sight: we use our ___ to see.",["eyes","ears","nose","skin","mouth"],"eyes","👀"),IMG("u05-senses-boy")),
      pic(select("smell","Smell: we use our ___ to smell.",["eyes","ears","nose","skin","mouth"],"nose","👃"),IMG("u05-senses-boy")),
      pic(select("taste","Taste: we use our ___ to taste.",["eyes","ears","nose","skin","mouth"],"mouth","👅"),IMG("u05-senses-boy"))
    ],"Humans have five senses. Sight: eyes. Hearing: ears. Smell: nose. Touch: skin. Taste: mouth.",{readingId:"u5-senses"}),
    sci("Learner's Book 5.2 · Activity · I can't see!","Learner's Book page 93: Sofia is playing a game. She has to put the arm on the boy.",[
      pic(choice("cover","Her eyes are covered. She cannot use her sense of ___.",["sight","hearing","smell"],"sight","🙈"),IMG("u05-cant-see")),
      pic(choice("zara","Zara is telling her what to do. Sofia is using her sense of ___.",["hearing","sight","taste"],"hearing","👂"),IMG("u05-cant-see")),
      choice("kw-observe","Glossary: “using our senses to find out what is around us”",["observe","predict","measure"],"observe","🔍")
    ],"Sofia cannot see, so she uses her sense of hearing. observe: using our senses to find out what is around us."),
    sci("Learner's Book 5.2 · Think like a scientist · What can you smell?","Learner's Book page 94: Arun writes his predictions and results in a table.",[
      pic(choice("sense","Arun is investigating what is inside the pots. Which sense does he use to make a prediction?",["smell","sight","hearing"],"smell","👃"),IMG("u05-smell-table")),
      pic(choice("wrong","Were Arun's predictions right? Which pot did he get wrong?",["B","A","C"],"B","🍋"),IMG("u05-smell-table"))
    ],"Arun uses his sense of smell. A: coffee, coffee (right). B: he predicted orange but it was lemon (wrong). C: chocolate, chocolate (right)."),
    sci("Workbook 5.2 · Our amazing senses","Workbook pages 54 and 57",[
      pic(select("coffee","Colour in red the things you can smell. Colour in blue the things you can hear. Coffee:",["red (smell)","blue (hear)"],"red (smell)","☕"),IMG("u05-wb-smell-hear")),
      pic(select("drum","Drum:",["red (smell)","blue (hear)"],"blue (hear)","🥁"),IMG("u05-wb-smell-hear")),
      pic(fill("right","Alex is investigating touch. How many predictions were right?","1","✅"),IMG("u05-wb-alex")),
      pic(fill("wrongs","How many predictions were wrong?","2","❌"),IMG("u05-wb-alex"))
    ],"We smell coffee and hear a drum. Alex: orange→lemon (wrong), book→book (right), pencil→pen (wrong). 1 right, 2 wrong."),

    sci("Learner's Book 5.3 · Similar and different","Learner's Book pages 96–97",[
      pic(choice("eyes","Look at these children. They all look similar in some ways. They all have two ___.",["eyes","hats","bags"],"eyes","👀"),IMG("u05-class")),
      pic(choice("same","These children are twins. They do not look different. We say they look the ___.",["same","different","taller"],"same","👯"),IMG("u05-twins")),
      choice("kw-twins","Glossary: “two children born at the same time to the same mother”",["twins","friends","humans"],"twins","👭"),
      pic(choice("hair","Think like a scientist: what have these children used to make groups?",["hair colour","shoes","height"],"hair colour","💇"),IMG("u05-hair-groups"))
    ],"They all have two eyes, but different hair. Twins look the same. The children made a brown group, a black group and a blonde group by hair colour."),
    sci("Workbook 5.3 · Similar and different","Workbook pages 59–60",[
      pic(fixed("boys","Look at these children. ‘They are both boys.’ Is this right?",YN,"No","👫"),IMG("u05-wb-two-children")),
      pic(multi("fair","Put these people into groups. Who goes in the ‘fair hair’ group? Choose 2.",["Chi","Dan","Umar","Obi","Sam"],["Chi","Dan"],"👱"),IMG("u05-wb-five-people")),
      pic(multi("tall","Who goes in the ‘tall’ group? Choose 2.",["Umar","Dan","Chi","Obi","Sam"],["Umar","Dan"],"📏"),IMG("u05-wb-five-people"))
    ],"One is a girl and one is a boy. Chi and Dan have fair hair. Umar and Dan are tall. Some people are in more than one group."),

    sci("Learner's Book 5.4 · Staying alive","Learner's Book pages 99–100: Humans and other animals need the right things to stay alive.",[
      pic(fixed("toys","Which things does Marcus need to stay alive? Does he need toys?",YN,"No","🧸"),IMG("u05-marcus-shop")),
      pic(choice("air","This woman has ___ in a bottle so she can breathe under water.",["air","water","food"],"air","🤿"),IMG("u05-diver")),
      pic(choice("gills","All animals need air to stay alive. The shark uses ___ to breathe.",["gills","lungs in a bottle","fins"],"gills","🦈"),IMG("u05-diver")),
      choice("food","All animals need water to drink and the right ___ to stay alive.",["food","toys","clothes"],"food","🍎")
    ],"Humans and animals need air, water and the right food to stay alive — not toys. The diver has air in a bottle. Gills take in air from the water.",{readingId:"u5-alive"}),
    sci("Learner's Book 5.4 · Healthy food","Learner's Book pages 100–102",[
      choice("kw-healthy","Food that is good for humans is called ___ food.",["healthy","unhealthy"],"healthy","🥦"),
      pic(choice("chips","Which food on this table is unhealthy?",["the chips","the vegetables","the milk"],"the chips","🍟"),IMG("u05-food-table")),
      pic(choice("kiwi","Sam thinks he won't like kiwi fruit. He tastes it: ‘It's nice.’ What does this show?",["His prediction was not right, so he learnt something new.","His prediction was right.","Kiwi fruit is unhealthy."],"His prediction was not right, so he learnt something new.","🥝"),IMG("u05-kiwi"))
    ],"Food that is good for humans is called healthy food; food that is not good for us is unhealthy food. Sam's prediction was not right. When our predictions are wrong, we learn something new."),
    sci("Workbook 5.4 · Staying alive","Workbook pages 62–63",[
      pic(fixed("veg","Vegetables:",["Healthy","Not healthy"],"Healthy","🥕"),IMG("u05-wb-food")),
      pic(fixed("cake","Cake:",["Healthy","Not healthy"],"Not healthy","🧁"),IMG("u05-wb-food")),
      select("wrongfood","If you eat the wrong food you will be ___.",["unhealthy","alive","healthy"],"unhealthy","🍬")
    ],"Vegetables are healthy. Cake is not healthy. If you eat the wrong food you will be unhealthy."),

    sci("Project · Making a healthy salad","Learner's Book page 104 · Science in Context: people who use science in their jobs.",[
      pic(choice("mixture","Lin is a cook. She makes food for the children. Lin makes a salad. A salad is a mixture of different ___.",["foods","drinks","sweets"],"foods","🥗"),IMG("u05-salad")),
      pic(fixed("salad","She uses noodles, tomatoes, peppers, bean sprouts and carrots. Is her salad healthy?",YN,"Yes","🥬"),IMG("u05-salad"))
    ],"Lin has to make the food healthy. A salad is a mixture of different foods. Her salad of noodles, tomatoes, peppers, bean sprouts and carrots is healthy."),
    sci("Check your progress · Unit 5","Learner's Book pages 105–107: Talk about these questions.",[
      pic(fixed("hear","Lina has her eyes closed. She cannot see. Can she hear?",YN,"Yes","👂"),IMG("u05-cyp-lina")),
      pic(choice("nose","Which body part does she use to smell?",["nose","ears","skin"],"nose","👃"),IMG("u05-cyp-lina")),
      pic(fill("black","Some children compared hair colour. How many children had black hair?","5","⚫"),IMG("u05-cyp-hair")),
      pic(fill("all","How many children were there altogether?","10","➕"),IMG("u05-cyp-hair")),
      pic(choice("lunch","Which lunch box is healthier?",["the blue lunch box with water, sandwiches and an apple","the green lunch box with cola, a cake and chocolate"],"the blue lunch box with water, sandwiches and an apple","🍱"),IMG("u05-cyp-lunch"))
    ],"Lina can still hear, taste, touch and smell (ears, mouth, skin, nose). Black hair: 5, blonde: 1, ginger: 4, altogether 10. The lunch box with water, sandwiches and fruit is healthier."),
    // ── Bổ sung 27/11: Think deeper + Connect + New words
    sci("Think deeper · Senses and food","Learner's Book pages 92–104 and Workbook pages 54 and 62",[
      connect("c-smell","Connect “Smell” to all the things you can smell.",{img:IMG("c05-smelling"),label:"Smell"},
        [C("Coffee","c05-coffee"),C("Orange","c05-orange"),C("Tambourine","c05-tambourine"),C("Mobile phone","c05-phone"),C("Drum","c05-drum"),C("Chocolate","c05-chocolate"),C("Banana","c05-banana")],["Coffee","Orange","Chocolate","Banana"]),
      connect("c-healthy","Connect “Healthy food” to all the healthy foods.",{img:IMG("c05-healthy"),label:"Healthy food"},
        [C("Fruit","c05-fruit"),C("Vegetables","c05-vegetables"),C("Bread","c05-bread"),C("Cake","c05-cake"),C("Sweets","c05-sweets"),C("Chips","c05-chips")],["Fruit","Vegetables","Bread"]),
      choice("diver","Why does the woman take air in a bottle under water?",["All animals, and humans, need air to breathe.","The air keeps her warm.","She needs food in the bottle."],"All animals, and humans, need air to breathe.","🤿"),
      choice("fixtoys","Fix the wrong sentence: “Marcus needs toys to stay alive.”",["Marcus needs air, water and the right food to stay alive.","Marcus needs toys and sweets to stay alive."],"Marcus needs air, water and the right food to stay alive.","✏️")
    ],"We smell coffee, oranges, chocolate and bananas; we hear the tambourine, phone and drum. Healthy: fruit, vegetables and (brown) bread; not healthy: cake, sweets and chips. Humans and animals need air, water and the right food."),
    sci("Think deeper · Bodies and groups","Learner's Book pages 89–98",[
      choice("shorter","Femi is taller than Dan. So Dan is ___ than Femi.",["shorter","taller"],"shorter","📏"),
      pic(choice("fewest","Read the results. Which hair colour had the fewest children?",["blonde","black","ginger"],"blonde","📊"),IMG("u05-cyp-hair")),
      choice("onething","To make groups, use ONE thing that is different. Which is one thing?",["eye colour","the whole body","everything about a friend"],"eye colour","👁️"),
      choice("drumsense","You see a drum and hear it. Which body parts do you use?",["eyes and ears","nose and mouth","skin and nose"],"eyes and ears","🥁")
    ],"Dan is shorter than Femi. Blonde had 1 child, the fewest. Make groups with one thing, like height, eye colour or clothes. You see with your eyes and hear with your ears."),
    sci("New words · Humans","Read the clue or look at the picture. Type the word.",[
      word("w-skin","the material that covers our bodies",["skin"],"✋"),
      word("w-breathe","to take in air using your mouth and nose",["breathe"],"🌬️"),
      word("w-healthy","something that is good for our bodies",["healthy"],"🥦"),
      word("w-unhealthy","something that is not good for our bodies",["unhealthy"],"🍭"),
      word("w-human","men, women and children are ___",["humans","human"],"👨‍👩‍👧"),
      word("w-touch","you use your skin to feel things",["touch"],"🖐️"),
      pic(word("p-tall","Femi is ___ than Dan.",["taller"],"❓"),IMG("u05-femi-dan")),
      pic(word("p-twins","These children are ___.",["twins"],"❓"),IMG("u05-twins")),
      pic(word("p-smell","She is using her sense of ___.",["smell"],"❓"),IMG("c05-smelling"))
    ],"skin · breathe · healthy · unhealthy · humans · touch · taller · twins · smell."),
    sci("New words · Sentences","Learner's Book pages 92 and 100: write the book's sentences.",[
      order("o-eyes","use / We / to / our / eyes / see",["We use our eyes to see"],"🧩"),
      order("o-air","air / All / need / alive / animals / to / stay",["All animals need air to stay alive"],"🧩"),
      flex("f-healthy","Write a sentence: name a healthy food. Use the word healthy.","Fruit is healthy.",["healthy"],"✍️")
    ],"We use our eyes to see. All animals need air to stay alive. Fruit is healthy."),
    // ── Bổ sung 01/12: Cambridge practice
    sci("Cambridge practice · Vocabulary write","Look, copy and write. Then listen and write the word again.",[
      ...vw("v-smell","smell","c05-smelling"),...vw("v-twins","twins","u05-twins"),...vw("v-healthy","healthy","c05-vegetables")
    ],"smell · twins · healthy (vegetables are healthy)."),
    sci("Cambridge practice · Listen and match","Listen and write. Then look and match.",[
      listen("l-nose","nose"),listen("l-taste","taste"),
      match("m-words","Look and match each picture to a word.",[{img:IMG("c05-smelling")},{img:IMG("u05-twins")},{img:IMG("u05-femi-dan")},{img:IMG("c05-cake")},{img:IMG("c05-vegetables")}],
        ["healthy","smell","unhealthy","twins","tall"],["smell","twins","tall","unhealthy","healthy"])
    ],"nose · taste. Smelling: smell. Two girls who look the same: twins. Femi: tall. Cakes: unhealthy. Vegetables: healthy."),
    sci("Cambridge practice · Listen and fill in the blanks","Learner's Book page 92: Humans have five senses. Listen, then choose a word from the box.",[
      gap("g-eyes","Sight: we use our ___ to see.","eyes"),
      gap("g-ears","Hearing: we use our ___ to hear.","ears"),
      gap("g-nose","Smell: we use our ___ to smell.","nose")
    ],"Sight: eyes. Hearing: ears. Smell: nose. Touch: skin. Taste: mouth.",
    {say:"Humans have five senses. Sight: we use our eyes to see. Hearing: we use our ears to hear. Smell: we use our nose to smell. Touch: we use our skin to touch. Taste: we use our mouth to taste.",wordBank:["eyes","ears","nose","hands","feet"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-sc-u5",title:"Unit 5 · Humans",
    subject:{...SUBJ,subtitle:"Primary Science 1 · Unit 5 · Learner's Book pp. 88–107 · Workbook pp. 50–63",scoreByField:true,
      groups:groupsOf([["Our bodies","Topic 5.1 · body parts, comparing bodies",3],["Our amazing senses","Topic 5.2 · five senses",4],["Similar and different","Topic 5.3 · twins, groups",2],["Staying alive","Topic 5.4 · air, water, healthy food",3],["Project and Check your progress","Healthy salad · Unit 5 review",2],["Think deeper","Connect, why and how",2],["New words","Type the key words and sentences",2],["Cambridge practice","Write, listen and match",3]]),
      questions:U5,
      readings:[
        remember("notes-cam-s1-sc-u5",5,"Humans",[
          "human: men, women and children are humans",
          "body: the whole part of a human or other animal",
          "skin: the material that covers our bodies",
          "label: a word written on a picture to name something in the picture",
          "Body parts: head · hair · eye · ear · nose · mouth · shoulder · chest · arm · elbow · hand · finger · tummy · hip · leg · knee · foot · toe · back",
          "long: when two ends of something are far apart",
          "Tip: Some people's bodies are different and they may need to do some things differently.",
          "senses: the things animals, including humans, use to find out about the world around them, how we know what is happening with sounds, sights, touch, taste and smells",
          "sight: you use your eyes to see things",
          "hearing: you use your ears to hear sounds",
          "smell: you use your nose to smell",
          "touch: you use your skin to feel things",
          "taste: you use your mouth to taste things",
          "observe: using our senses to find out what is around us",
          "similar: being the same in some way",
          "same: similar in every way",
          "twins: two children born at the same time to the same mother",
          "blonde: hair that is yellow",
          "air: the material that is all around us that we breathe to stay alive",
          "breathe: to take in air using your mouth and nose",
          "gills: fish have gills that can take in air from water",
          "healthy: something that is good for our bodies",
          "unhealthy: something that is not good for our bodies",
          "Tip: All animals need air, water and the right food to stay alive. When our predictions are wrong, we learn something new."
        ],[
          "You touch with your skin. You hear with your ears. You see with your eyes. You taste with your mouth. You smell with your nose.",
          "Healthy: fruit, vegetables. Not healthy: cake, sweets.",
          "Tip: Some people will be in more than one group (short, tall, black hair, fair hair)."
        ]),
        ref("u5-body","Our bodies","Learner's Book 5.1 · page 89",[IMG("u05-body-labels")],
          "Men, women and children are humans.\nHuman bodies have arms, legs, a head and other parts.\nOur bodies are covered in skin.\nLook at the parts of the body. Read the labels.\nHow many legs do you have? How many fingers do you have?\nSome people's bodies are different and they may need to do some things differently."),
        ref("u5-senses","Our amazing senses","Learner's Book 5.2 · page 92",[IMG("u05-senses-boy")],
          "We use our senses to find out what is around us.\nHumans have five senses:\nSight: we use our eyes to see.\nHearing: we use our ears to hear.\nSmell: we use our nose to smell.\nTouch: we use our skin to touch.\nTaste: we use our mouth to taste."),
        ref("u5-alive","Staying alive","Learner's Book 5.4 · page 100",[IMG("u05-diver"),IMG("u05-food-table")],
          "Humans and other animals need the right things to stay alive.\nThis woman has air in a bottle so she can breathe under water.\nAll animals need air to stay alive. The shark uses gills to breathe.\nGills take in air from the water.\nAll animals need water to drink and the right food to stay alive.\nFood that is good for humans is called healthy food.\nFood that is not good for us is called unhealthy food.")
      ]}
  });

  // ───────── UNIT 6 · FORCES ───────── (LB tr. 108–140, WB tr. 64–79)
  // Bỏ: WB tr. 64 (tô người đang chuyển động), WB tr. 71 (biggest push/pull — tranh không rõ), WB tr. 75 (hình đất nặn dẹt — không chắc nổi/chìm),
  //     CYP câu 5 vật thứ tư (vật trắng trên tay — không nhận ra). Ảnh u06-classroom có nhãn push/pull nên chỉ dùng trong bài đọc.
  const MOVE=["running","jumping","swinging","turning"],PP=["push","pull"],FS=["float","sink"],MAG=["magnetic","non-magnetic"],HE=["hand","electric"];
  const U6=[
    sci("Learner's Book 6.1 · Moving things","Learner's Book pages 108–110: All around us are things that move.",[
      choice("kw-force","Some things are easy to move. Some things are hard to move. They all need a ___ to make them move.",["force","rope","slope"],"force","💪"),
      choice("heavy","Things that are big and things that are heavy can be ___ to move.",["harder","easier"],"harder","🏋️"),
      pic(choice("plane","Will these people be able to pull this plane? They are using a ___ force.",["pulling","pushing"],"pulling","✈️"),IMG("u06-plane-pull"))
    ],"force: a push or pull on an object. Small and light things can be easy to move; big and heavy things can be harder to move. The people are pulling the plane.",{readingId:"u6-moving"}),
    sci("Learner's Book 6.1 · Activity 2 · How people move","Learner's Book page 111: Find different ways to move.",[
      pic(select("run","How is this boy moving?",MOVE,"running","🏃"),IMG("u06-run")),
      pic(select("jump","How is this girl moving?",MOVE,"jumping","🤸"),IMG("u06-jump")),
      pic(select("swing","How is this girl moving?",MOVE,"swinging","🎠"),IMG("u06-swing")),
      pic(select("turn","How is this boy moving?",MOVE,"turning","🌀"),IMG("u06-turn")),
      choice("kw-swing","Glossary: “to move backwards and forwards”",["swing","jump","turn"],"swing","↔️")
    ],"running · jumping · swinging · turning. swing: to move backwards and forwards. jump: move so that you are not touching the ground for a short time."),
    sci("Learner's Book 6.1 · Think like a scientist · How far will it roll?","Learner's Book pages 112–113: Arun and Zara are rolling balls down a slope.",[
      choice("kw-slope","Glossary: “a surface which starts high and ends low”",["slope","floor","table"],"slope","📐"),
      pic(choice("predict","What does Arun say?",["I predict that the red ball will not roll as far.","The red ball is the biggest.","The ball will not move."],"I predict that the red ball will not roll as far.","🔮"),IMG("u06-slope")),
      pic(fill("hands","Look at the table. How many hands did the ball roll? (Result)","4","✋"),IMG("u06-roll-table"))
    ],"slope: a surface which starts high and ends low. Arun predicts the red ball will not roll as far. The ball was predicted to roll 3 hands; the result was 4 hands."),
    sci("Workbook 6.1 · Moving things","Workbook pages 65–66",[
      pic(choice("bike","A bicycle has lots of moving parts. Which is a moving part of Zara's bicycle?",["the wheels","the seat"],"the wheels","🚲"),IMG("u06-wb-bike")),
      pic(select("pinwheel","How does the windmill toy move?",["rocking","rotating","moving forwards or backwards"],"rotating","🌀"),IMG("u06-wb-toys")),
      pic(select("horse","How does the rocking horse move?",["rocking","rotating","moving forwards or backwards"],"rocking","🐴"),IMG("u06-wb-toys")),
      pic(select("train","How does the toy train move?",["rocking","rotating","moving forwards or backwards"],"moving forwards or backwards","🚂"),IMG("u06-wb-toys"))
    ],"The wheels (and pedals) of a bicycle move. The windmill rotates. The rocking horse rocks. The train moves forwards or backwards."),

    sci("Learner's Book 6.2 · Push and pull forces","Learner's Book pages 115–117",[
      pic(choice("bull","This bulldozer is a machine. It uses a ___ force.",["pushing","pulling"],"pushing","🚜"),IMG("u06-bulldozer")),
      choice("kw-pull","Glossary: “try to draw towards you”",["pull","push","slide"],"pull","🧲"),
      choice("kw-push","Glossary: “pressing something”",["push","pull","stop"],"push","👐"),
      pic(choice("wagon","The children on the left are ___ the wagon. The boy on the right is ___ it.",["pushing · pulling","pulling · pushing"],"pushing · pulling","🛒"),IMG("u06-wagon")),
      choice("start","Sometimes we push or pull to ___ things moving. To make things ___ we sometimes pull or push.",["start · stop","stop · start"],"start · stop","🚦")
    ],"A bulldozer uses a pushing force. pull: try to draw towards you. push: pressing something. We push or pull to start things moving, and to make things stop.",{readingId:"u6-pushpull"}),
    sci("Learner's Book 6.2 · Think like a scientist · How far will it slide?","Learner's Book pages 118–119: Adra asks: ‘With the same push, how far will each thing slide?’",[
      pic(choice("band","Adra is pulling the rubber band. When she lets go, the rubber band will ___ the book.",["push","pull","stop"],"push","📘"),IMG("u06-band-slide")),
      choice("line","Always put the thing that you are testing at the same starting line. Why is this important?",["So the test is fair and we can compare how far things slide.","So the book looks nice.","So the rubber band does not move."],"So the test is fair and we can compare how far things slide.","🏁"),
      pic(fill("box","Look at the table. How far did the box slide? ___ bricks","9","🧱"),IMG("u06-slide-table")),
      choice("safe","What must you take care with?",["putting the rubber band on the chair legs","reading the table","counting the bricks"],"putting the rubber band on the chair legs","⚠️")
    ],"The rubber band pushes the book. Use the same starting line so the test is fair. The box slid 9 bricks. Take care putting the rubber band on the chair legs."),
    sci("Workbook 6.2 · Push and pull forces","Workbook pages 67–70",[
      pic(select("trolley","Draw a circle around the correct word: the shopping trolley",PP,"push","🛒"),IMG("u06-wb-pushpull")),
      pic(select("cart","the horse and cart",PP,"pull","🐎"),IMG("u06-wb-pushpull")),
      pic(select("drawer","the hand and the drawer (look at the arrow)",PP,"push","🗄️"),IMG("u06-wb-pushpull")),
      select("faster","They can make the ball go faster by pushing it ___.",["harder","head","foot"],"harder","⚽")
    ],"We push a shopping trolley. The horse pulls the cart. The hand pushes the drawer shut. Pushing harder makes the ball go faster; a little push makes it go slowly."),

    sci("Learner's Book 6.3 · Making things move","Learner's Book pages 121–124",[
      pic(choice("skate","When you move, you use push and pull forces. The skateboarder pushes with his ___.",["feet","hand","head"],"feet","🛹"),IMG("u06-skateboard")),
      pic(choice("balloon","A balloon can help us to see a ___ force.",["pushing","pulling","magnetic"],"pushing","🎈"),IMG("u06-balloon-push")),
      pic(choice("chair","Look at the table. Which push made the chair move?",["the bigger push","the tiny push","the little push"],"the bigger push","🪑"),IMG("u06-push-table")),
      pic(choice("pen","Look at the table. With which push did the pen slide 9 bricks?",["the biggest push","the little push","the bigger push"],"the biggest push","🖊️"),IMG("u06-pen-table"))
    ],"The skateboarder pushes with his feet and pulls with his hand. A balloon shows a pushing force. The chair only moved with a bigger push. A bigger push makes things go further: pen 4, 6, 9 bricks."),
    sci("Learner's Book 6.3 · Electricity can make things move","Learner's Book pages 125–127",[
      pic(choice("car","This toy car has electric ___.",["cells","mains","wires"],"cells","🔋"),IMG("u06-toy-car")),
      pic(choice("mixer","The food mixer uses ___ electricity.",["mains","cell"],"mains","🔌"),IMG("u06-mixer")),
      choice("kw-mains","Glossary: “powerful electricity we use in buildings”",["mains","cell","machine"],"mains","🏠"),
      pic(choice("fan","Electricity from the cells makes the fan turn. The turning fan pushes ___.",["air","water","the cells"],"air","🌬️"),IMG("u06-fan")),
      choice("plugs","Take care! You should not touch mains powered ___.",["plugs and wires","toy cars","balloons"],"plugs and wires","⚠️")
    ],"The toy car has electric cells. The food mixer uses mains electricity: powerful electricity we use in buildings. The turning fan pushes air. Do not touch mains powered plugs and wires."),
    sci("Workbook 6.3 · Making things move","Workbook pages 72–73: Some are pushed by hand. Some are moved by electricity.",[
      pic(select("dryer","the hair dryer",HE,"electric","💨"),IMG("u06-wb-hand-electric")),
      pic(select("wagon2","the wagon",HE,"hand","🛒"),IMG("u06-wb-hand-electric")),
      pic(select("ball","the football",HE,"hand","⚽"),IMG("u06-wb-hand-electric")),
      pic(choice("bigpush","With a big push (big arrow), will the car go a long way or a short way?",["a long way","a short way"],"a long way","➡️"),IMG("u06-wb-long-short"))
    ],"A hair dryer is electric. A wagon and a football are moved by hand. A big push makes the car or ball go a long way; a small push, a short way."),

    sci("Learner's Book 6.4 · Floating and sinking","Learner's Book pages 128–129: Some things float in water. Lots of things sink in water.",[
      pic(multi("tank","Look at the picture. What things sink? Choose 3.",["the key","the black ball","the metal bowl","the beach ball","the balloon","the teddy"],["the key","the black ball","the metal bowl"],"⬇️"),IMG("u06-tank")),
      choice("kw-float","Glossary: “when an object stays at the surface of water, for example, an inflated rubber balloon”",["float","sink","slide"],"float","🎈"),
      choice("kw-sink","Glossary: “when an object does not float, for example a metal key”",["sink","float","swing"],"sink","🔑")
    ],"The key, the black ball and the metal bowl are at the bottom: they sink. The balloon, beach ball and teddy float. float: stays at the surface of water. sink: does not float."),
    sci("Learner's Book 6.4 · Make it float","Learner's Book pages 130–132",[
      pic(choice("clay","Will this ball of clay sink or float?",["sink","float"],"sink","🔴"),IMG("u06-clay-ball")),
      pic(choice("change","We can change some things that sink to make them float. How?",["Change the shape of the clay.","Make the clay ball smaller.","Paint the clay."],"Change the shape of the clay.","🛶"),IMG("u06-clay-shapes")),
      pic(choice("sofia","Think like a scientist: Sofia knows that ___ can help things to float.",["air","sand","metal"],"air","🎈"),IMG("u06-sofia-air")),
      pic(choice("giant","Try to say why these giant balls float on the water.",["They are filled with air.","They are made of metal.","They are very heavy."],"They are filled with air.","🫧"),IMG("u06-giant-balls")),
      choice("deep","Always take care near deep water, it can be very ___.",["dangerous","quiet","shiny"],"dangerous","🌊")
    ],"A ball of clay sinks, but we can change its shape (like a boat) to make it float. Some materials, like wood, float. Some things filled with air float. Always take care near deep water."),
    sci("Workbook 6.4 · Floating and sinking","Workbook pages 74–76",[
      pic(select("coin","Will it float or sink? the coin",FS,"sink","🪙"),IMG("u06-wb-predict")),
      pic(select("balloon2","the balloon",FS,"float","🎈"),IMG("u06-wb-predict")),
      pic(choice("bowl","Look at these clay shapes. Which shape will float?",["the bowl shape","the ball shape"],"the bowl shape","🥣"),IMG("u06-wb-clay")),
      pic(choice("spoon","The metal spoon sinks. The beach ball floats high in the water. Which of these will sink like the spoon?",["the coin","the balloon","the apple"],"the coin","🥄"),IMG("u06-wb-float-high"))
    ],"A coin sinks; a balloon floats. A bowl shape of clay floats; a ball of clay sinks. The metal coin sinks like the metal spoon."),

    sci("Learner's Book 6.5 · Magnets can pull","Learner's Book pages 133–136",[
      pic(choice("clips","Anita's magnet is pulling metal ___.",["paper clips","plastic toys","wooden blocks"],"paper clips","🧲"),IMG("u06-anita")),
      choice("attracted","Magnetic materials are pulled towards magnets by a magnetic force. We say that they are ___ to magnets.",["attracted","elastic","compressed"],"attracted","➡️"),
      choice("kw-non","Glossary: “a material which is not attracted to magnets, for example, wood, water”",["non-magnetic","magnetic","magnet"],"non-magnetic","🪵"),
      pic(choice("fridge","Sunil's magnets are attracted to the fridge door but not to the wooden door. Why?",["The fridge door is metal; wood is non-magnetic.","The wooden door is too big.","Magnets only work in the kitchen."],"The fridge door is metal; wood is non-magnetic.","🚪"),IMG("u06-fridge")),
      pic(choice("clip","Shimna moves the paper clip on a string towards the magnet. What will happen?",["The magnet pulls the paper clip towards it.","The paper clip falls off.","Nothing happens."],"The magnet pulls the paper clip towards it.","📎"),IMG("u06-paperclip"))
    ],"Magnets pull magnetic materials: they are attracted. Only some metals are magnetic. Wood, plastic and water are non-magnetic. The fridge door is metal, so the magnets stick to it.",{readingId:"u6-magnets"}),
    sci("Workbook 6.5 · Magnets can pull","Workbook pages 77–79",[
      pic(multi("groups","Group the magnetic materials together. Choose 2.",["metal keys","metal nail","brick","wood","cotton","paper"],["metal keys","metal nail"],"🔑"),IMG("u06-wb-magnet-groups")),
      pic(select("chairm","Depal tests materials with a magnet: the plastic chair",MAG,"non-magnetic","🪑"),IMG("u06-wb-depal")),
      pic(select("scissors","the metal scissors",MAG,"magnetic","✂️"),IMG("u06-wb-depal")),
      pic(choice("rubber","Why does the magnet not pull on the rubber balloon?",["Rubber is non-magnetic.","The balloon is too big.","The balloon is red."],"Rubber is non-magnetic.","🎈"),IMG("u06-wb-balloon"))
    ],"Metal keys and a metal nail are magnetic. The plastic chair is non-magnetic; the metal scissors are magnetic. Rubber is non-magnetic, so the magnet does not pull the balloon."),

    sci("Project · My things that move","Learner's Book pages 137–138 · Science in Context: science explains how objects work.",[
      pic(choice("tug","You know the orange tug boats can pull the big ship. Could the little red and white boat pull the big ship?",["No, its pull force is too small.","Yes, it is the strongest boat."],"No, its pull force is too small.","🚢"),IMG("u06-tugboats")),
      pic(choice("jack","Read the label: ‘This toy can jump. We can push the handle.’ Would it float or sink?",["It would sink.","It would float."],"It would sink.","🎁"),IMG("u06-jack-box"))
    ],"Big things are harder to move, so the little boat could not pull the big ship. The label says: This toy can jump. We can push the handle. It would sink."),
    sci("Check your progress · Unit 6","Learner's Book pages 139–140: Talk about these questions.",[
      pic(choice("cyp-girl","Is the girl pulling or pushing?",["pushing","pulling"],"pushing","👩"),IMG("u06-cyp-girl")),
      pic(select("cyp-boy","How is the boy moving?",MOVE,"swinging","🎠"),IMG("u06-cyp-boy")),
      pic(choice("cyp-horse","How are these people moving? The horse is ___ the cart.",["pulling","pushing"],"pulling","🐎"),IMG("u06-cyp-people")),
      pic(choice("cyp-bike","Leela and Safiya are riding bicycles. How do their feet move?",["They push the pedals round and round.","They do not move.","They pull the handlebars."],"They push the pedals round and round.","🚴"),IMG("u06-cyp-bikes")),
      pic(select("cyp-key","Say which things will float and sink in water: the key",FS,"sink","🔑"),IMG("u06-cyp-float")),
      pic(select("cyp-ball","the beach ball",FS,"float","🏐"),IMG("u06-cyp-float")),
      pic(choice("cyp-nails","Say what will happen to these metal nails.",["The magnet will pull them up.","They will float.","They will stretch."],"The magnet will pull them up.","🧲"),IMG("u06-cyp-nails"))
    ],"The girl is pushing the pushchair. The boy is swinging. The horse pulls the cart. Their feet push the pedals round. The key sinks; the beach ball floats. Metal nails are attracted to the magnet."),
    // ── Bổ sung 27/11: Think deeper + Connect + New words
    sci("Think deeper · Magnets and floating","Learner's Book pages 128–136 and Workbook pages 74–79",[
      connect("c-magnet","Connect the magnet to all the things it will attract.",{img:IMG("c06-magnet"),label:"Magnet"},
        [C("Metal keys","c06-keys"),C("Metal nail","c06-nail"),C("Scissors","c06-scissors"),C("Metal can","c06-can"),C("Brick","c06-brick"),C("Wood","c06-wood"),C("Paper","c06-paper"),C("Balloon","c06-balloon")],["Metal keys","Metal nail","Scissors","Metal can"]),
      connect("c-float","Connect the duck to all the things that will float, like the duck.",{img:IMG("c06-duck"),label:"Floats"},
        [C("Spoon","c06-spoon"),C("Key","c06-key"),C("Coin","c06-coin"),C("Ball","c06-ball"),C("Rock","c06-rock"),C("Balloon","c06-balloon2")],["Ball","Balloon"]),
      choice("pattern","Arun and Marcus test materials. What pattern do they find?",["Some metal things are magnetic; wood and plastic are not.","Everything is magnetic.","Only wood is magnetic."],"Some metal things are magnetic; wood and plastic are not.","🧲"),
      choice("clayboat","A ball of clay sinks. Predict: what can happen if you change it into a boat shape?",["It can float.","It sinks faster.","It becomes magnetic."],"It can float.","🛶")
    ],"The magnet attracts the metal keys, nail, scissors and can, not the brick, wood, paper or rubber balloon. The ball and balloon float (they have air inside); the spoon, key, coin and rock sink. Changing the shape of clay can make it float."),
    sci("Think deeper · Pushes and pulls","Learner's Book pages 108–127",[
      choice("heavy","Why do big, heavy things need more people to move them?",["They need a bigger force.","They need a smaller force.","They cannot be moved at all."],"They need a bigger force.","🏋️"),
      choice("fair","Adra asks: ‘With the same push, how far will each thing slide?’ What must stay the same each time?",["the push and the starting line","the thing that slides","the colour of the bricks"],"the push and the starting line","🏁"),
      pic(choice("bigger","Read the table. What happens to the pen when the push is bigger?",["It slides further.","It slides less far.","It stops."],"It slides further.","📋"),IMG("u06-pen-table")),
      pic(choice("fixtiny","Fix the wrong sentence: “A tiny push will always move a chair.”",["The chair only moved with a bigger push.","The chair moved with a tiny push."],"The chair only moved with a bigger push.","✏️"),IMG("u06-push-table")),
      choice("noelec","Which of these moves without electricity?",["a skateboard","a food mixer","an electric fan"],"a skateboard","🛹")
    ],"Big, heavy things need a bigger force. In a fair test the push and the starting line stay the same; only the thing changes. A bigger push makes the pen slide further (4, 6, 9 bricks). The chair only moved with a bigger push. A skateboard needs no electricity."),
    sci("New words · Forces","Read the clue or look at the picture. Type the word.",[
      word("w-force","a push or pull on an object",["force"],"💪"),
      word("w-pull","try to draw towards you",["pull"],"🧲"),
      word("w-push","pressing something",["push"],"👐"),
      word("w-slope","a surface which starts high and ends low",["slope"],"📐"),
      word("w-float","when an object stays at the surface of water, for example, an inflated rubber balloon",["float"],"🎈"),
      word("w-sink","when an object does not float, for example a metal key",["sink"],"🔑"),
      pic(word("p-run","How is this boy moving?",["running","run"],"❓"),IMG("u06-run")),
      pic(word("p-jump","How is this girl moving?",["jumping","jump"],"❓"),IMG("u06-jump")),
      pic(word("p-magnet","What is it? Write the word.",["magnet"],"❓"),IMG("c06-magnet")),
      pic(word("p-machine","This bulldozer is a ___. It uses a pushing force.",["machine"],"❓"),IMG("u06-bulldozer"))
    ],"force · pull · push · slope · float · sink · running · jumping · magnet · machine."),
    sci("New words · Sentences","Learner's Book pages 110, 128 and 133: write the book's sentences.",[
      order("o-float","float / Some / in / things / water",["Some things float in water"],"🧩"),
      order("o-force","need / They / a / to / all / force / make / them / move",["They all need a force to make them move"],"🧩"),
      pic(flex("f-magnet","Write a sentence about the magnet and the paper clips. Use the word magnet.","The magnet pulls the paper clips.",["magnet"],"✍️"),IMG("u06-anita"))
    ],"Some things float in water. They all need a force to make them move. The magnet pulls the metal paper clips."),
    // ── Bổ sung 01/12: Cambridge practice
    sci("Cambridge practice · Vocabulary write","Look, copy and write. Then listen and write the word again.",[
      ...vw("v-magnet","magnet","c06-magnet"),...vw("v-float","float","c06-duck"),...vw("v-push","push","u06-bulldozer")
    ],"magnet · float (the duck floats) · push (the bulldozer uses a pushing force)."),
    sci("Cambridge practice · Listen and match","Listen and write. Then look and match.",[
      listen("l-pull","pull"),listen("l-sink","sink"),
      match("m-words","Look and match each picture to a word.",[{img:IMG("c06-magnet")},{img:IMG("c06-duck")},{img:IMG("u06-run")},{img:IMG("u06-swing")},{img:IMG("u06-jump")}],
        ["jump","magnet","swing","float","run"],["magnet","float","run","swing","jump"])
    ],"pull · sink. Magnet · float (duck) · run · swing · jump."),
    sci("Cambridge practice · Listen and fill in the blanks","Learner's Book pages 128 and 133. Listen, then choose a word from the box.",[
      gap("g-float","Some things ___ in water.","float"),
      gap("g-sink","Lots of things ___ in water.","sink"),
      gap("g-attracted","Magnetic materials are pulled towards magnets. We say that they are ___ to magnets.","attracted")
    ],"Some things float in water. Lots of things sink in water. Magnetic materials are attracted to magnets.",
    {say:"Some things float in water. Lots of things sink in water. Some materials are magnetic. They are pulled towards magnets. We say that they are attracted to magnets.",wordBank:["float","sink","attracted","push","rigid"]})
  ];
  registerQuiz({...BASE,id:"cam-s1-sc-u6",title:"Unit 6 · Forces",
    subject:{...SUBJ,subtitle:"Primary Science 1 · Unit 6 · Learner's Book pp. 108–140 · Workbook pp. 64–79",scoreByField:true,
      groups:groupsOf([["Moving things","Topic 6.1 · force, ways of moving",4],["Push and pull forces","Topic 6.2 · push, pull, slide",3],["Making things move","Topic 6.3 · bigger pushes, electricity",3],["Floating and sinking","Topic 6.4 · float, sink, air",3],["Magnets can pull","Topic 6.5 · magnetic and non-magnetic",2],["Project and Check your progress","My things that move · Unit 6 review",2],["Think deeper","Connect, why and how",2],["New words","Type the key words and sentences",2],["Cambridge practice","Write, listen and match",3]]),
      questions:U6,
      readings:[
        remember("notes-cam-s1-sc-u6",6,"Forces",[
          "force: a push or pull on an object",
          "move: change place or position",
          "run: to move quickly",
          "jump: move so that you are not touching the ground for a short time",
          "swing: to move backwards and forwards",
          "turn: move to the right or left",
          "rolling: turning over and over",
          "slope: a surface which starts high and ends low",
          "Tip: Small and light things can be easy to move. Big and heavy things can be harder to move.",
          "push: pressing something",
          "pull: try to draw towards you",
          "machine: a mechanical device",
          "slide: move across a surface in contact with it",
          "start: begin to move",
          "stop: end movement",
          "Tip: Always put the thing you are testing at the same starting line.",
          "tiny: very small",
          "little: small",
          "cell: a source of energy or power for a circuit",
          "mains: powerful electricity we use in buildings",
          "Safety: You should not touch mains powered plugs and wires.",
          "float: when an object stays at the surface of water, for example, an inflated rubber balloon",
          "sink: when an object does not float, for example a metal key",
          "Tip: Some materials, like wood, float. Some things filled with air float. A clay ball sinks, but a clay boat floats.",
          "magnet: a material, often metal, that is magnetic",
          "magnetic: a material including some metals, which is attracted to magnets",
          "non-magnetic: a material which is not attracted to magnets, for example, wood, water",
          "attract: pull towards something"
        ],[
          "Toys move by rocking, rotating, or moving forwards or backwards.",
          "Pushing a ball harder makes it go faster; a big push makes it go a long way.",
          "Moved by hand: wagon, football. Moved by electricity: hair dryer, food mixer, fan.",
          "Magnetic: metal keys, metal nail, metal scissors. Non-magnetic: wood, plastic, paper, cotton, brick, rubber."
        ]),
        ref("u6-moving","Moving things","Learner's Book 6.1 · pages 109–110",[IMG("u06-moving-scene"),IMG("u06-toys"),IMG("u06-astronaut")],
          "All around us are things that move.\nLook at the picture and how things move.\nHow does the ball move? How does the rope move? How do the children move?\nSome things are easy to move. Some things are hard to move.\nThey all need a force to make them move.\nThings that are small and things that are light can be easy to move.\nThings that are big and things that are heavy can be harder to move.\nWe have to take care when moving big things. Moving things can hurt us or other people.\nMoving in space can be hard. How is this astronaut moving?"),
        ref("u6-pushpull","Push and pull forces","Learner's Book 6.2 · pages 115–117",[IMG("u06-bulldozer"),IMG("u06-classroom")],
          "This bulldozer is a machine. It uses a pushing force.\nWe can move things with a push or pull force.\nPush and pull this science book.\nThink of other things you can push and pull.\nSometimes we push or pull to start things moving.\nTo make things stop we sometimes pull or push."),
        ref("u6-magnets","Magnets can pull","Learner's Book 6.5 · pages 133–134",[IMG("u06-anita"),IMG("u06-magnet-test")],
          "There are lots of different types of magnets.\nSome materials are magnetic. They are pulled towards magnets.\nMagnetic materials are pulled towards magnets by a magnetic force.\nWe say that they are attracted to magnets.\nMaterials that are not attracted to magnets are called non-magnetic materials.\nAnita has lots of different types of magnets. Her magnet is pulling metal paper clips.")
      ]}
  });
})();
