// Cambridge Stage 2 · Science — Cambridge Primary Science 2 (Learner's Book 2 + Workbook 2, bản SAMPLE có lớp chữ).
// Mỗi unit một quiz (Unit 1–6). Ảnh: web/assets/cambridge/s2-science/ (tạo bằng web/_reference/tao_anh_cam-s2-science.py).
// Số trang PDF: Learner's Book = trang in + 7; Workbook = trang in + 5. Trong quiz ghi số trang IN của sách.
// Định nghĩa lấy nguyên văn Glossary (Learner's Book tr. 174–184).
// Lưu ý sách mẫu: mục lục in có topic 5.3 "Our spinning Earth" nhưng sách KHÔNG có trang này (Unit 5 chỉ có 3 topic).
(()=>{
  const IMG=name=>`assets/cambridge/s2-science/${name}.webp`;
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
  // Câu định nghĩa: đáp án và lựa chọn nhiễu đều là định nghĩa nguyên văn trong Glossary.
  const def=(id,term,answer,others)=>choice(id,`Key word “${term}” (Glossary). Which is the meaning?`,[answer,...others],answer,"📖");
  const SUBJ={name:"Science",icon:"🐾",accent:"#31a66d",soft:"#f5efff",scoreByField:true};
  const BASE={uploadDate:"cam-s2-science",uploadLabel:"Science · Primary Science 2",uploadSet:"Cambridge Stage 2",subjectKey:"science"};
  const notes=(unit,title,lb,wb)=>({id:`notes-cam-s2-sc-u${unit}`,title:`Remember — Unit ${unit}`,byline:`Primary Science 2 · Unit ${unit}`,mode:"notes",
    days:[{date:"",heading:`Learner's Book · Unit ${unit} · ${title}`,items:lb},{date:"",heading:`Workbook · Unit ${unit}`,items:wb}]});

  // ═════════ UNIT 1 · Environments and habitats ═════════
  // LB tr. 2–35 (PDF 9–42) · WB tr. 2–18 (PDF 7–23)
  const D={
    habitat:"the place a living thing finds everything it needs to grow and have young",
    environment:"the natural and man-made space and things around you",
    model:"a copy we make (often smaller) of a real thing",
    compare:"to look at two things and find things that are similar and different",
    desert:"a very dry place with little or no living things",
    local:"the area around you",
    droppings:"solid waste made by animals",
    tracks:"marks made by an animal as it moves",
    clues:"things we observe which help us understand",
    insect:"a small animal with three body parts and six legs",
    absorb:"when water soaks into the material",
    quarry:"a place where the surface rocks are removed so that rock from just below the surface can be dug out",
    mine:"hole dug to extract rocks or minerals",
    gravel:"small pieces of rock",
    pollution:"harmful materials in the environment",
    litter:"something dropped on the ground which should be put in a bin",
    recycle:"reuse a material so that it does not get dumped",
    reserve:"a place which is made to be a good habitat for plants and animals"
  };
  const ROCKS=["granite","chalk","marble","slate"];
  const PLACES=["a quarry","a deep mine","a river bed"];
  const U1=[
    sci("Learner's Book 1.1 · Habitats","Read “Habitats” (Learner's Book page 3).",[
      def("u1-hab","habitat",D.habitat,[D.environment,D.model,D.local]),
      choice("u1-eagle","This eagle’s habitat is around forests and lakes. What does the eagle need?",["food, water, air and a home","light, water, soil and air","only light","only soil"],"food, water, air and a home","🦅")
    ],"A habitat gives the living thing everything it needs to live. The plant on the wall needs light, water, soil and air (a very small habitat). The eagle needs food, water, air and a home (a very large habitat).",{readingId:"u1-habitats"}),
    sci("Learner's Book 1.1 · Your local environment","Read “Your local environment” (Learner's Book page 4).",[
      def("u1-env","environment",D.environment,[D.habitat,D.compare,D.desert]),
      choice("u1-move","Plants grow in a habitat but they cannot ___ from place to place. Animals can move in their habitat.",["move","grow","drink"],"move","🌳")
    ],"The environment is the air, water and land where people, animals and plants live. Plants cannot move from place to place; animals can move in their habitat.",{readingId:"u1-local"}),
    sci("Learner's Book 1.1 · Think like a scientist","A habitat for fish · Looking at habitats (Learner's Book page 5).",[
      pic(choice("u1-tank","This tank is a habitat for fish. Why do we call this tank a habitat?",["It gives the fish everything they need.","It is made of glass.","It is very big."],"It gives the fish everything they need.","🐠"),IMG("u01-fish-tank")),
      pic(choice("u1-two","Look at these two habitats. Compare them. Which one has more plants and animals?",["the habitat on the left","the habitat on the right"],"the habitat on the left","🔍"),IMG("u01-two-habitats"))
    ],"The tank is a habitat because the fish have everything they need there. The habitat on the left has many plants, flowers, a pond and animals; the one on the right is mostly rocks."),
    sci("Learner's Book 1.2 · Plants in different habitats","Learner's Book pages 7–8.",[
      pic(def("u1-desert","desert",D.desert,[D.habitat,D.gravel,D.local]),IMG("u01-desert-plants")),
      pic(choice("u1-crack","This plant is growing on a path. Its roots have grown down a ___ to find soil.",["crack","pot","river"],"crack","🌸"),IMG("u01-plant-crack"))
    ],"All plants need water. Some plants live in hot deserts with very little water. The plant on the path grew its roots down a crack to find soil."),
    sci("Learner's Book 1.2 · Find me a habitat","Environments where plants don’t grow · Activity “Find me a habitat” (Learner's Book pages 10–11).",[
      pic(choice("u1-noplants","The pictures show places where plants don’t grow. Why are there no plants here?",["It is too dry or too cold for plants.","There is too much light.","There are too many animals."],"It is too dry or too cold for plants.","🏜️"),IMG("u01-no-plants")),
      pic(select("u1-rice","Look at the photo. This plant needs a habitat which is warm, with lots of light and water. It grows in very wet soil. Which plant is it?",["rice","pond weed","cactus"],"rice","🌾"),IMG("u01-rice")),
      pic(select("u1-pond","Look at the photo. This plant needs a habitat underwater in a pond, lake or river. It needs light. It must not get very cold. Which plant is it?",["rice","pond weed","cactus"],"pond weed","💧"),IMG("u01-pond-weed")),
      pic(select("u1-cactus","Look at the photo. This plant needs a habitat which is very hot. It needs light. It needs very little water. Which plant is it?",["rice","pond weed","cactus"],"cactus","🌵"),IMG("u01-cactus"))
    ],"Different plants like different habitats. A desert is too dry and the snowy mountain is too cold (Workbook 1.2: the seed will die there). Rice: warm, light, water, very wet soil. Pond weed: underwater, light, not very cold. Cactus: very hot, light, very little water."),
    sci("Learner's Book 1.3 · Animals in different habitats","Learner's Book page 14.",[
      multi("u1-clues","All animals need a habitat, but animals may hide from us. Which clues tell us animals are around? Choose 4.",["tracks","droppings","leaves that have been eaten","birds singing","a rainbow","a plant pot"],["tracks","droppings","leaves that have been eaten","birds singing"],"🐾"),
      def("u1-drop","droppings",D.droppings,[D.tracks,D.clues,D.gravel])
    ],"The clues might be tracks, droppings, leaves that have been eaten or birds singing. Sometimes we can see the animal’s home. Droppings = solid waste made by animals."),
    sci("Learner's Book 1.3 · Habitats for animals around school","Think like a scientist (Learner's Book page 15).",[
      pic(choice("u1-eggs","Use a magnifying glass to look for animals or ___ in the school gardens.",["eggs","coins","rocks"],"eggs","🔎"),IMG("u01-eggs")),
      def("u1-insect","insect",D.insect,["an animal with feathers and wings, most birds can fly","an animal that has hair or fur and has live babies instead of laying eggs",D.droppings])
    ],"The children look for animals or eggs with a magnifying glass and stay quiet so they don’t scare the animals. An insect is a small animal with three body parts and six legs."),
    sci("Learner's Book 1.3 · A habitat for snails · Insect hotel","Activity 1 and Activity 2 (Learner's Book pages 16–17).",[
      pic(choice("u1-snail","Snails like to hide in ___ places. They eat leaves and soft wood.",["cool damp","hot dry","bright sunny"],"cool damp","🐌"),IMG("u01-snail")),
      choice("u1-wash","Safety: what must you do after touching soil, leaves, twigs or snails?",["wash hands with soap and water","touch your eyes","eat your snack"],"wash hands with soap and water","🧼"),
      pic(choice("u1-hotel","The insect hotel is made from ___. Insects love to hide in them, eat them and lay eggs there.",["sticks and stems","glass and metal","paper and plastic"],"sticks and stems","🐝"),IMG("u01-insect-hotel"))
    ],"Snails like cool damp places and eat leaves and soft wood. Wash hands with soap and water after touching soil, leaves, twigs or snails. The insect hotel is made from sticks and stems tied with string."),
    sci("Learner's Book 1.4 · Properties of rocks","Look at each photo (Learner's Book page 21).",[
      pic(select("u1-granite","Rocks can be strong. Which rock is this strong rock?",ROCKS,"granite","🪨"),IMG("u01-granite")),
      pic(select("u1-chalk","Rocks can be soft. Which rock is this soft white rock?",ROCKS,"chalk","🪨"),IMG("u01-chalk")),
      pic(select("u1-marble","Rocks can be made into shapes. Which rock is this?",ROCKS,"marble","🪨"),IMG("u01-marble")),
      pic(select("u1-slate","Rocks can be waterproof. Which rock is this?",ROCKS,"slate","🪨"),IMG("u01-slate")),
      choice("u1-coal","Most rocks do not burn, but ___ is a rock that burns.",["coal","slate","chalk"],"coal","🔥")
    ],"Granite is strong. White chalk is soft. Marble can be made into shapes. Slate is waterproof. Coal is a rock that burns."),
    sci("Learner's Book 1.4 · Testing rocks","Think like a scientist 1 and 2 (Learner's Book pages 22–24).",[
      choice("u1-scratch","How do Sofia and Zara test the hardness of a rock?",["They try to scratch it with a paperclip.","They drop it into water.","They try to burn it."],"They try to scratch it with a paperclip.","📎"),
      def("u1-absorb","absorb",D.absorb,[D.recycle,"a material that does not let water through","make a liquid spin"])
    ],"They test hardness by trying to scratch the rock with a paperclip. Tom and Mumtaz drip water onto rocks: chalk absorbs water; slate does not (it is waterproof).",{readingId:"u1-rocks"}),
    sci("Learner's Book 1.4 · Digging up rocks","Look at each photo (Learner's Book pages 24–25).",[
      pic(select("u1-q","Where do people dig rock here?",PLACES,"a quarry","⛏️"),IMG("u01-quarry")),
      pic(select("u1-m","Where do people dig rock here?",PLACES,"a deep mine","⛏️"),IMG("u01-deep-mine")),
      pic(select("u1-r","Where do people dig rock here?",PLACES,"a river bed","⛏️"),IMG("u01-river-bed")),
      def("u1-quarrydef","quarry",D.quarry,[D.mine,D.gravel,D.reserve])
    ],"A quarry is at the Earth’s surface (limestone, marble, slate, sandstone). A deep mine is deep underground (coal, marble, salt). From a river bed we dig sand, gravel and pebbles."),
    sci("Learner's Book 1.4 · Rocks and the environment","Learner's Book page 25.",[
      pic(choice("u1-damage","There was once a forest here, a home for hundreds of animals and plants. What happens when people dig up rocks?",["Trees and plants are killed and animals lose their homes.","More trees and plants grow.","More animals come to live here."],"Trees and plants are killed and animals lose their homes.","🌲"),IMG("u01-quarry-damage")),
      pic(choice("u1-sort","Using water to sort stones: the moving water in the bowl sorts lighter, smaller stones from the ___ stones.",["larger, heavier","wet, shiny","white, soft"],"larger, heavier","🥣"),IMG("u01-sorting-stones"))
    ],"Digging up rocks damages the environment: trees and plants are killed, animals are killed and lose their homes. Moving water sorts lighter, smaller stones from larger, heavier stones."),
    sci("Learner's Book 1.5 · How can we care for our environment?","Learner's Book pages 28–30.",[
      pic(def("u1-poll","pollution",D.pollution,[D.litter,D.recycle,D.reserve]),IMG("u01-beach-pollution")),
      pic(choice("u1-sign","What does this sign mean?",["We can recycle materials.","Danger! Do not touch.","This is a nature reserve."],"We can recycle materials.","♻️"),IMG("u01-recycle-sign")),
      multi("u1-canrec","Which materials can we recycle? Choose 3.",["glass","paper","metal","soil","rocks"],["glass","paper","metal"],"♻️")
    ],"Pollution is bad for animals and plants. The recycle sign means the material can be used again and not cause pollution. We can recycle glass, paper, plastic, card, metal and electrical cells."),
    sci("Learner's Book 1.5 · Nature reserve and survey","Activity 2 and Think like a scientist (Learner's Book pages 30–31).",[
      pic(def("u1-nr","nature reserve",D.reserve,[D.quarry,D.pollution,D.environment]),IMG("u01-nature-reserve")),
      choice("u1-safe","Litter can be dangerous. What should you do before you pick up litter?",["talk to an adult","use your bare hands","put it in your pocket"],"talk to an adult","⚠️")
    ],"The children want to make their school garden into a nature reserve, a good habitat for plants and animals. Litter can be dangerous, so talk to an adult before you pick it up."),
    sci("Check your progress · Unit 1","Learner's Book pages 34–35.",[
      pic(multi("u1-shore","Which two animals might live on the seashore? Choose 2.",["fish","crab","lion","goat","rabbit","earthworm"],["fish","crab"],"🏖️"),IMG("u01-cyp-seashore")),
      pic(multi("u1-tree","Which four things does the tree need in its habitat? Choose 4.",["soil","water","the Sun","air","the Moon","a rainbow","a plant pot"],["soil","water","the Sun","air"],"🌳"),IMG("u01-cyp-tree")),
      pic(choice("u1-miner","Where does this woman work? Look at her helmet with a light.",["in a mine","in a shop","on a beach"],"in a mine","⛑️"),IMG("u01-cyp-miner"))
    ],"Fish and crabs live on the seashore. A tree needs soil, water, the Sun and air. The woman with the helmet lamp works in a mine (rocks from mines: coal, marble, salt)."),
    sci("Workbook 1.1 and 1.2","Workbook pages 3, 5 and 7–8.",[
      pic(select("u1-wbdry","A cool forest and a hot desert: the desert habitat is hot and ___.",["dry","cool","wet"],"dry","🏜️"),IMG("u01-wb-forest-desert")),
      pic(multi("u1-wbneeds","Which things will the plant need to grow? Choose 3.",["soil","Sun","water","rock","trowel","gardener"],["soil","Sun","water"],"🌱"),IMG("u01-wb-plant-needs")),
      pic(select("u1-wbriver","Marcus plants a seed in each habitat. By a river the seed will ___.",["grow","die"],"grow","🌱"),IMG("u01-wb-three-habitats"))
    ],"The desert habitat is hot and dry; the forest is cool. A plant needs soil, the Sun and water. By a river the seed will grow because it has water; in the hot desert and the cold habitat it will die."),
    sci("Workbook 1.3 · Animals in different habitats","Workbook pages 9–10.",[
      pic(select("u1-wbduck","Where might the duck live? (The goat has been done for you.)",["river","tree","seashore","field"],"river","🦆"),IMG("u01-wb-animal-habitats")),
      pic(select("u1-wbeagle","Each animal in the picture needs a habitat. The animal with the largest habitat is the ___.",["eagle","frog","bee","mouse"],"eagle","🦅"),IMG("u01-wb-picture-habitats"))
    ],"The duck lives on the river (goat – field, crab – seashore, bird – tree). The eagle hunts around many fields, rivers and forests, so it has the largest habitat."),
    sci("Workbook 1.4 · Rocks and the environment","Workbook pages 12 and 14.",[
      select("u1-wbchalk","A very soft rock used to make sticks for writing.",["chalk","marble","coal","slate","granite"],"chalk","✏️"),
      pic(select("u1-wblost","The machine is going to clear the land for a quarry. The habitat of plants and animals will be ___.",["lost","safe","bigger"],"lost","🚜"),IMG("u01-wb-machine"))
    ],"Chalk is a very soft rock used to make sticks for writing. When the land is cleared for a quarry, the habitat will be lost, the river will be polluted and many animals will have to find a new home or die."),
    sci("Workbook 1.5 · Can we care for our environment?","Workbook pages 15–17.",[
      pic(multi("u1-wbright","Some children looked at this environment. Which things are right? Choose 3.",["The plants have been hurt by the people.","Cutting down the trees is bad for the environment.","Litter in the pond has killed the fish.","There is nothing we can do."],["The plants have been hurt by the people.","Cutting down the trees is bad for the environment.","Litter in the pond has killed the fish."],"✅"),IMG("u01-wb-environment-talk")),
      pic(choice("u1-wbmost","Dan’s class recycles paper each day. On which day did they recycle most paper?",["Tuesday","Monday","Thursday","Friday"],"Tuesday","📄"),IMG("u01-wb-dan-table")),
      pic(choice("u1-wbtrend","The forest is being cut down to make paper. What is happening to the number of animals in the forest?",["It is going down.","It is going up.","It stays the same."],"It is going down.","📉"),IMG("u01-wb-forest-animals"))
    ],"“There is nothing we can do” is wrong – we can help. Dan’s class recycled most paper on Tuesday (80 pages). The number of animals goes down from 65 in January to 28 in June as the forest is cut down."),
    sci("Project · Our school’s outdoor environment","Make a small book about the environment of the school grounds (Learner's Book page 33).",[
      multi("u1-project","What should you think about for your book? Choose 3.",["habitats for plants","habitats for animals","making a nature reserve","launching a rocket","melting chocolate"],["habitats for plants","habitats for animals","making a nature reserve"],"📘"),
      free("u1-improve","How could you care for and improve the outdoor spaces around your school? Write or say your idea.","💬")
    ],"Think about habitats for plants and animals, an insect hotel, ways to improve the outdoor environment and making a nature reserve.")
  ];
  registerQuiz({...BASE,id:"cam-s2-sc-u1",title:"Unit 1 · Environments and habitats",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 1 · Learner's Book pp. 2–35 · Workbook pp. 2–18",
      groups:groupsOf([["Habitats","1.1 · habitat, environment, model habitats",3],["Plants in different habitats","1.2 · desert, crack, rice, pond weed, cactus",2],["Animals in different habitats","1.3 · clues, eggs, snails, insect hotel",3],["Rocks and the environment","1.4 · properties, testing, digging",4],["Caring for our environment","1.5 · pollution, recycle, nature reserve",2],["Check your progress","Unit 1 review",1],["Workbook","1.1 – 1.5",4],["Project","Our school’s outdoor environment",1]]),
      questions:U1,
      readings:[
        notes(1,"Environments and habitats",[
          "Key words 1.1: compare · habitat · label · model · environment · home · local",
          `habitat: ${D.habitat}`,
          `environment: ${D.environment}`,
          `model: ${D.model}`,
          "Tip: A habitat gives a living thing everything it needs to live. Plants grow in a habitat but cannot move from place to place. Animals can move in their habitat.",
          "Key words 1.2: crack · photograph · describe · pretend · record · desert",
          `desert: ${D.desert}`,
          "Tip: All plants need water. Rice likes warm, wet soil; pond weed lives underwater; a cactus likes very hot places with very little water.",
          "Key words 1.3: attract · clues · droppings · egg · hide · insect · scare · tracks",
          `insect: ${D.insect}`,
          "Tip: Clues that animals are around: tracks, droppings, leaves that have been eaten, birds singing.",
          "Key words 1.4: absorb · sample · explosive · gravel · mine · quarry · stones · swirl · waterproof",
          "Rocks: granite is strong · chalk is soft · marble can be made into shapes · slate is waterproof · coal burns",
          `quarry: ${D.quarry}`,
          `mine: ${D.mine}`,
          "Tip: Digging up rocks damages the environment – plants are killed and animals lose their homes.",
          "Key words 1.5: litter · material · nature reserve · pollution · protect · recycle",
          `pollution: ${D.pollution}`,
          `recycle: ${D.recycle}`,
          "We can recycle: glass · paper · plastic · card · metal · electrical cells",
          "Safety: Wash hands with soap and water after touching soil, leaves, twigs or snails. Talk to an adult before you pick up litter."
        ],[
          "1.1: A habitat is the natural home of an animal or plant. The desert habitat is hot and dry; the forest habitat is cool.",
          "1.2: A plant needs light, water, soil and air. A seed will die in a hot desert or a very cold place; by a river it will grow because it has water.",
          "1.3: goat – field · duck – river · crab – seashore · bird – tree. The eagle has the largest habitat.",
          "1.4: chalk – sticks for writing · marble – floor tiles and statues · coal – burn to stay warm · slate – roof tiles · granite – bridges and buildings",
          "1.5: Dan’s class recycled most paper on Tuesday (80) and least on Friday (30). When a forest is cut down, the number of animals goes down."
        ]),
        {id:"u1-habitats",title:"Habitats",byline:"Learner's Book 1.1 · page 3",mode:"reference",images:[IMG("u01-habitats-page")],
          text:"Each living thing needs a place to live.\nWe call this place the living thing’s habitat.\nA habitat gives the living thing everything it needs to live.\nThis plant’s habitat is a wall. The wall is its home.\nThe plant has everything it needs to live.\nIt needs, light, water, soil and air.\nIt has a very small habitat.\nThis eagle’s habitat is around forests and lakes. Here, the eagle finds everything it needs to live.\nIt needs food, water, air and a home.\nIt has a very large habitat."},
        {id:"u1-local",title:"Your local environment",byline:"Learner's Book 1.1 · page 4",mode:"reference",images:[IMG("u01-local-environment")],
          text:"Your local environment has different habitats for different animals and plants.\nWhat living things and their habitats are in this picture?\nPlants grow in a habitat but they cannot move from place to place.\nAnimals can move in their habitat.\nA spider’s habitat can be in a tree. A tree’s habitat can be part of a garden. A lizard’s habitat can be a rocky place."},
        {id:"u1-rocks",title:"Learning more about rocks",byline:"Learner's Book 1.4 · Think like a scientist 1 and 2 · pages 22–23",mode:"reference",images:[IMG("u01-limestone-table"),IMG("u01-absorb-test")],
          text:"Sofia and Zara have a sample of rock or a picture of a rock.\nThey make a table about each rock.\nThey test the hardness of the rock by trying to scratch it with a paperclip.\nAll About Limestone: It is grey with some dark grey parts and some lines. I can see some small bits. We use it to make walls. It is hard.\nTom and Mumtaz are testing rocks to see if they absorb water. They drip water onto the rock and observe what happens."}
      ]}
  });

  // ═════════ UNIT 2 · Forces and movement ═════════
  // LB tr. 36–58 (PDF 43–65) · WB tr. 19–28 (PDF 24–33)
  const F={
    force:"a push or a pull",
    push:"to try to move something away from you",
    pull:"to try to move something towards you",
    stretch:"change the shape of a material by pulling, when something gets longer",
    squash:"changing the shape of a material by pushing, when something gets shorter",
    launch:"when something starts moving into the air or into water",
    pattern:"a change that is similar each time",
    height:"how far from the bottom to the top of an object",
    speed:"how fast something is moving",
    brakes:"the parts of a bike or other vehicle that make it slow down",
    pedals:"the parts of a bike you push with your feet to make it move",
    direction:"a path towards or away from something",
    turn:"when something moving changes to move on a different path",
    diagram:"a drawing that shows important information and explains this with labels and arrows, lines and text"
  };
  const PP=["push","pull"];
  const BIG=["big force","small force"];
  const U2=[
    sci("Learner's Book 2.1 · Forces around us","Read “Pushes and pulls are forces” (Learner's Book page 37).",[
      def("u2-force","force",F.force,[F.speed,F.direction,F.pattern]),
      def("u2-push","push",F.push,[F.pull,F.stretch,F.turn]),
      def("u2-pull","pull",F.pull,[F.push,F.squash,F.launch])
    ],"Pushes and pulls are forces. A push is a force away from you. A pull is a force towards you.",{readingId:"u2-forces"}),
    sci("Learner's Book 2.1 · Push or pull?","Look at each photo (Learner's Book page 37).",[
      pic(fixed("u2-girl","Is this girl pushing or pulling?",PP,"push","👧"),IMG("u02-girl-pushing")),
      pic(fixed("u2-boys","Are these boys pushing or pulling?",PP,"pull","👦"),IMG("u02-boys-pulling")),
      pic(fixed("u2-stop","Forces can make things move and they can make things stop. This man uses a ___ to stop the ball.",PP,"push","⚽"),IMG("u02-man-stop-ball"))
    ],"This girl is pushing. These boys are pulling. The man uses a push to stop the ball."),
    sci("Learner's Book 2.1 · Small forces and big forces","Omar pulls his toys with elastic. The elastic can stretch (Learner's Book page 39).",[
      pic(choice("u2-bigpull","Which toy needs a big pull to make it move?",["the rocking horse","the toy car","the rocket"],"the rocking horse","🐴"),IMG("u02-omar-toys")),
      pic(choice("u2-smallpull","Which toy needs a small pull to make it move?",["the toy car","the rocking horse"],"the toy car","🚗"),IMG("u02-omar-toys")),
      def("u2-stretch","stretch",F.stretch,[F.squash,F.launch,F.height])
    ],"The big, heavy rocking horse needs a big pull; the small toy car needs a small pull. The elastic stretches (gets longer) when Omar pulls."),
    sci("Learner's Book 2.1 · Make a paper rocket launcher","Think like a scientist (Learner's Book page 40).",[
      choice("u2-squash","Zara can launch her rocket by squashing the bottle with a ___.",["push","pull"],"push","🚀"),
      choice("u2-big","Use a small push, then a big push. Which push makes the rocket go higher?",["the big push","the small push"],"the big push","📏"),
      choice("u2-safe","Remember to work safely. Do not launch your rocket ___.",["towards people","from the floor","with a small push"],"towards people","⚠️"),
      def("u2-launch","launch",F.launch,[F.stretch,F.turn,F.speed])
    ],"Zara launches the rocket by squashing the bottle with a push. A bigger push launches it higher. Do not launch your rocket towards people.",{readingId:"u2-rocket"}),
    sci("Learner's Book 2.2 · Changing shape","Learner's Book pages 43–44.",[
      pic(multi("u2-shape","We can use forces to change the shape of objects. What is being changed in these photos? Choose 3.",["bread","clay","wood","glass"],["bread","clay","wood"],"✋"),IMG("u02-shape-objects")),
      pic(choice("u2-height","Drop a ball of soft clay. Count the bricks to measure the ___ you drop the ball from.",["height","speed","colour"],"height","🧱"),IMG("u02-clay-drop")),
      def("u2-pattern","pattern",F.pattern,[F.height,F.diagram,F.direction])
    ],"We use forces to make bread, to make clay into a pot and to change the shape of wood. Count bricks to measure the height. A pattern in results is when there is a similar change in the result each time."),
    sci("Learner's Book 2.2 · How forces can change rubber bands","Think like a scientist 2 (Learner's Book pages 44–46).",[
      pic(choice("u2-band","The books are pulling on the rubber band. What happens when there is a bigger pull (more books)?",["The rubber band gets longer.","The rubber band gets shorter.","Nothing happens."],"The rubber band gets longer.","📚"),IMG("u02-rubber-band")),
      pic(choice("u2-lola","Lola says “There is no pattern in my results.” Why is Lola wrong?",["Her results are not in order. In order: more books – more sticky notes.","She used too many books.","Rubber bands never change."],"Her results are not in order. In order: more books – more sticky notes.","🤔"),IMG("u02-lola"))
    ],"A bigger pull stretches the rubber band, so it gets longer. Lola’s table is not in order (0, 3, 1, 2 books). In order, 0 → 1, 1 → 2, 2 → 3, 3 → 4 sticky notes: the more books, the longer the band."),
    sci("Learner's Book 2.3 · Changing speed","Mia has a new bike (Learner's Book page 47).",[
      pic(select("u2-pedals","To go faster on a bike you push on the ___.",["pedals","brakes"],"pedals","🚲"),IMG("u02-bike")),
      pic(select("u2-brakes","To go slower you pull on the ___.",["pedals","brakes"],"brakes","🚲"),IMG("u02-bike")),
      choice("u2-speedup","Going faster is called ___.",["speeding up","slowing down","changing direction"],"speeding up","⏩"),
      def("u2-speed","speed",F.speed,[F.direction,F.height,F.force])
    ],"Push on the pedals to go faster; pull on the brakes to go slower. Going faster is speeding up; going slower is slowing down. When something speeds up or slows down it is because of a force."),
    sci("Learner's Book 2.3 · Blow the ball","Think like a scientist 2 (Learner's Book pages 49–51).",[
      pic(choice("u2-blow","Marcus pushes the ball towards Sofia. Sofia blows towards the ball. The air pushes the ball to make it go ___.",["slower","faster","higher"],"slower","🌬️"),IMG("u02-blow-ball")),
      choice("u2-bigger","Sofia thinks there is a pattern: “The bigger the push, the ...”",["faster the ball goes","slower the ball goes","smaller the ball gets"],"faster the ball goes","🔵"),
      pic(choice("u2-bowling","A bowling ball needs to have lots of ___ to knock over the pins.",["speed","colour","water"],"speed","🎳"),IMG("u02-bowling"))
    ],"Blowing against the ball pushes it and makes it slower. The bigger the push, the faster the ball goes. A bowling ball needs lots of speed to knock over the pins."),
    sci("Learner's Book 2.4 · Changing direction","Learner's Book pages 53–55.",[
      pic(choice("u2-boat","Forces are needed to make things change direction. This boat has pushed the water to make it ___.",["turn","stop","sink"],"turn","🚤"),IMG("u02-boat")),
      def("u2-dir","direction",F.direction,[F.turn,F.speed,F.pattern]),
      pic(choice("u2-diagram","Arun and Zara draw a diagram. Diagrams only show the things that are important. They have ___.",["labels and arrows","photos and colours","only words"],"labels and arrows","✏️"),IMG("u02-diagram-ball")),
      pic(choice("u2-wheel","These people are playing wheelchair basketball. How can they make the wheelchairs change direction?",["They use a force: they push the wheels.","They close their eyes.","They stop moving their arms."],"They use a force: they push the wheels.","♿"),IMG("u02-wheelchair"))
    ],"When you go one way and then turn to go a different way you change direction. Forces are needed to change direction. A diagram shows only the important things, with labels and arrows."),
    sci("Project · How people use forces","Paco is a school caretaker (Learner's Book page 56).",[
      multi("u2-paco","How does Paco use forces to look after the school? Choose 3.",["to sweep","to mend things","to move things","to make light"],["to sweep","to mend things","to move things"],"🧹")
    ],"Paco uses forces (pushes and pulls) to sweep, to mend things and to move things.",{readingId:"u2-caretaker"}),
    sci("Check your progress · Unit 2","Learner's Book pages 57–58.",[
      pic(fixed("u2-scooter","Is this girl pulling or pushing? (Look at her foot.)",["pulling","pushing"],"pushing","🛴"),IMG("u02-cyp-scooter")),
      pic(choice("u2-kamili","Here is a ball bouncing towards Kamili. How can she stop it?",["She can push against the ball with her hands.","She can look away.","She can sing to it."],"She can push against the ball with her hands.","🏐"),IMG("u02-cyp-kamili")),
      pic(choice("u2-chipo","Vishni and Chipo are riding bicycles. How can Chipo go faster?",["push harder on the pedals","pull the brakes","stop pedalling"],"push harder on the pedals","🚲"),IMG("u02-cyp-bikes")),
      pic(choice("u2-vishni","How can Vishni slow down?",["pull on the brakes","push harder on the pedals"],"pull on the brakes","🚲"),IMG("u02-cyp-bikes")),
      pic(free("u2-nico","Nico says: “If I kick the ball straight at the net, I will score a goal!” Is his prediction correct? Explain.","⚽"),IMG("u02-cyp-nico"))
    ],"She pushes the ground with her foot to move the scooter. A push can stop the ball and a push can change its direction. Push the pedals to go faster; pull the brakes to slow down; turn the handlebars to change direction."),
    sci("Workbook 2.1 · Big force or small force?","Workbook page 20.",[
      pic(select("u2-elephant","The elephant is using a ___.",BIG,"big force","🐘"),IMG("u02-wb-elephant")),
      pic(select("u2-ant","The ant can push a leaf with a ___.",BIG,"small force","🐜"),IMG("u02-wb-ant")),
      pic(select("u2-train","The train needs a ___ to make it move.",BIG,"big force","🚆"),IMG("u02-wb-train"))
    ],"The elephant pushing a log uses a big force. The ant pushes a leaf with a small force. The train needs a big force to make it move."),
    sci("Workbook 2.2 · Max rolls clay","Workbook page 24 · Max’s results.",[
      pic(fill("u2-15","How long was the clay after 15 rolls? (paperclips)","7","📎"),IMG("u02-wb-max-table")),
      pic(fill("u2-diff","How much longer was the clay after 15 rolls than after 5 rolls? (paperclips)","5","➖"),IMG("u02-wb-max-table")),
      pic(choice("u2-more","The more you roll the clay the ...",["...longer it gets.","...shorter it gets.","...harder it gets."],"...longer it gets.","🔁"),IMG("u02-wb-max-table"))
    ],"After 15 rolls the clay was 7 paperclips long; after 5 rolls it was 2. 7 − 2 = 5 paperclips longer. The more you roll the clay the longer it gets."),
    sci("Workbook 2.3 · Changing speed","Workbook pages 25–26.",[
      pic(fixed("u2-bigpush","Will the toy car move fast or slow with a big push?",["fast","slow"],"fast","🚗"),IMG("u02-wb-push-speed")),
      pic(choice("u2-round","Sofia is playing on a roundabout. How can Sofia go faster?",["push harder with her foot","drag her feet on the ground","let go"],"push harder with her foot","🎠"),IMG("u02-wb-roundabout"))
    ],"A big push makes things move fast; a small push makes them move slowly. A bigger push makes the roundabout speed up."),
    sci("Workbook 2.4 · Changing direction","Workbook pages 26 and 28.",[
      select("u2-faster","A bigger push will make an object move ___.",["faster","turn","slower","direction"],"faster","➡️"),
      select("u2-change","Forces can make moving objects change ___.",["faster","turn","slower","direction"],"direction","↪️"),
      pic(select("u2-paper","Drop the paper in different ways. A and B change direction. C does not ___ until it hits the floor.",["turn","melt","stretch"],"turn","📄"),IMG("u02-wb-paper-drop"))
    ],"A bigger push makes an object move faster; a smaller push makes it move slower. Forces can make moving objects change direction (turn). The screwed-up paper C falls straight down and does not turn.",{wordBank:["faster","turn","slower","direction"]})
  ];
  registerQuiz({...BASE,id:"cam-s2-sc-u2",title:"Unit 2 · Forces and movement",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 2 · Learner's Book pp. 36–58 · Workbook pp. 19–28",
      groups:groupsOf([["Forces around us","2.1 · push, pull, big and small forces, rocket",4],["Changing shape","2.2 · clay, rubber bands, patterns",2],["Changing speed","2.3 · pedals, brakes, blow the ball",2],["Changing direction","2.4 · turn, diagrams",1],["Project","How people use forces",1],["Check your progress","Unit 2 review",1],["Workbook","2.1 – 2.4",4]]),
      questions:U2,
      readings:[
        notes(2,"Forces and movement",[
          "Key words 2.1: away · force · launch · pull/pulls · push/pushes · rocket · stretch · squashing · towards",
          `force: ${F.force}`,
          `push: ${F.push}`,
          `pull: ${F.pull}`,
          "Tip: Forces can make things move and they can make things stop. There are small forces and big forces.",
          "Key words 2.2: height · pattern · investigate · results · measure · shape · object",
          `pattern: ${F.pattern}`,
          "Tip: We can use forces to change the shape of bread, clay and wood. A bigger pull makes a rubber band longer.",
          "Key words 2.3: brakes · explain · fast/faster · pedals · slow/slower · slow down · speed · speed up",
          `speed: ${F.speed}`,
          "Tip: Push on the pedals to go faster (speeding up). Pull on the brakes to go slower (slowing down).",
          "Key words 2.4: diagram · direction · turn",
          `diagram: ${F.diagram}`,
          "Tip: Forces are needed to make things change direction. Sometimes, when a prediction is wrong, you learn something new.",
          "Safety: Do not launch your rocket towards people. Be careful of other people when you use a ball."
        ],[
          "2.1: A push is a force away from you. A pull is a force towards you. An elephant uses a big force; an ant uses a small force.",
          "2.2: Max’s clay: 5 rolls – 2, 10 – 4, 15 – 7, 20 – 10 paperclips. The more you roll the clay the longer it gets.",
          "2.3: Pull the brakes to slow down. Push the pedals to speed up. A big push – fast; a small push – slow.",
          "2.4: A bigger push makes an object move faster. Pushes and pulls can make moving objects turn."
        ]),
        {id:"u2-forces",title:"Pushes and pulls are forces",byline:"Learner's Book 2.1 · page 37",mode:"reference",images:[IMG("u02-push-pull")],
          text:"Pushes and pulls are forces.\nA push is a force away from you.\nA pull is a force towards you.\nThis girl is pushing. These boys are pulling.\nForces can make things move and they can make things stop.\nThis man uses a push to stop the ball."},
        {id:"u2-rocket",title:"Make a paper rocket launcher",byline:"Learner's Book 2.1 · Think like a scientist · page 40",mode:"reference",images:[IMG("u02-rocket")],
          text:"Zara has made a rocket. She can launch it by squashing the bottle with a push.\nMake your own paper rocket. Look at the pictures to see what to do.\nUse a small push to launch your rocket. Then use a big push.\nLaunch your rocket from the floor.\nPredict how high the rocket will go each time.\nRemember to work safely. Do not launch your rocket towards people."},
        {id:"u2-caretaker",title:"Project: How people use forces",byline:"Learner's Book · page 56",mode:"reference",images:[IMG("u02-caretaker")],
          text:"Paco is a school caretaker.\nHow does he use forces to look after the school?\nHe uses forces to sweep.\nHe uses forces to mend things.\nHe uses forces to move things.\nAre there other people who use forces in your school?"}
      ]}
  });

  // ═════════ UNIT 3 · Getting materials right ═════════
  // LB tr. 59–87 (PDF 66–94) · WB tr. 29–43 (PDF 34–48)
  const G={
    natural:"can be found in nature, not made by people",
    cotton:"a fluffy white material that comes from a plant and is made into a fabric",
    rubber:"a material that can bend easily and comes from the rubber tree",
    oil:"a black liquid material that is found underground that can burn",
    flexible:"something that can bend, squash or twist, not rigid",
    rigid:"something that keeps its shape and is not easy to bend, squash or twist, not flexible",
    absorbent:"something that soaks up water and other liquids, not waterproof",
    waterproof:"a material that does not let water through",
    transparent:"a material you can see through clearly",
    venn:"a picture used for sorting with two circles that overlap",
    block:"a way of showing results that uses squares or blocks instead of numbers",
    melt:"to change from solid to liquid",
    mixture:"something that is made by putting different materials together",
    solid:"a material that keeps its shape and does not flow",
    liquid:"a material that can flow and be poured, for example, water is a liquid"
  };
  const SRC=["wood","sand","oil"];
  const U3=[
    sci("Learner's Book 3.1 · Natural materials","Learner's Book page 60.",[
      pic(choice("u3-rubber","This woman is getting ___ from a rubber tree.",["rubber","paper","glass"],"rubber","🌳"),IMG("u03-rubber-tree")),
      pic(choice("u3-oil","Oil is natural. Where does oil come from?",["underground","the sky","the sea shore"],"underground","🛢️"),IMG("u03-oil")),
      def("u3-natural","natural",G.natural,[G.mixture,G.transparent,G.rigid])
    ],"There are many natural materials: wood, sand, water, rock, rubber and oil. Rubber comes from a rubber tree. Oil comes from underground."),
    sci("Learner's Book 3.1 · Made materials","Other materials have to be made by people (Learner's Book page 61).",[
      pic(select("u3-paper","Paper is made from ___.",SRC,"wood","📄"),IMG("u03-paper-made")),
      pic(select("u3-glass","Glass is made from ___.",SRC,"sand","🍾"),IMG("u03-glass-made")),
      pic(select("u3-plastic","Plastic is made from ___.",SRC,"oil","🧴"),IMG("u03-plastic-made"))
    ],"Paper is made from wood. Glass is made from sand. Plastic is made from oil.",{wordBank:SRC}),
    sci("Learner's Book 3.1 · Finding out where materials come from","Think like a scientist (Learner's Book page 62).",[
      choice("u3-cotton","Cotton is a fabric used to make many clothes. Where does cotton come from?",["It grows on a plant.","It is made from oil.","It is dug from a mine."],"It grows on a plant.","👕"),
      choice("u3-find","How can we find out where materials come from?",["use a book, a website or a video","look at the Sun","drop them on the floor"],"use a book, a website or a video","📚")
    ],"Cotton grows on a plant; it is made into fabric in a factory; it is used to make clothes. We can use books, websites or videos to answer science questions.",{readingId:"u3-cotton"}),
    sci("Learner's Book 3.2 · Properties of materials","Learner's Book pages 65–66.",[
      pic(choice("u3-rubberflex","Rock is rigid but rubber can be ___.",["flexible","transparent","absorbent"],"flexible","🪢"),IMG("u03-rock-rubber")),
      pic(select("u3-plasticwp","Water cannot get through plastic. Plastic is ___.",["waterproof","absorbent"],"waterproof","🪣"),IMG("u03-plastic-fabric")),
      pic(select("u3-fabricab","Water soaks into most fabric. Most fabric is ___.",["waterproof","absorbent"],"absorbent","👚"),IMG("u03-plastic-fabric")),
      pic(fixed("u3-metal","Metal is strong but it has other characteristics. Is metal waterproof or absorbent?",["waterproof","absorbent"],"waterproof","🔨"),IMG("u03-metal")),
      def("u3-flex","flexible",G.flexible,[G.rigid,G.absorbent,G.transparent])
    ],"Rock is rigid but rubber can be flexible. Plastic is waterproof. Most fabric is absorbent. Metal is strong and waterproof. The properties of a material are also called its characteristics."),
    sci("Learner's Book 3.2 · Questions about materials","Think like a scientist 1 (Learner's Book pages 66–67).",[
      pic(fixed("u3-weak","Is paper strong or weak? You can find the answer by testing paper.",["strong","weak"],"weak","📃"),IMG("u03-paper-weak")),
      choice("u3-sharp","Safety: some materials may be sharp when broken. What should you do?",["Do not touch sharp edges.","Pick up the pieces quickly.","Put them in your mouth."],"Do not touch sharp edges.","⚠️")
    ],"Paper is weak (find out by testing). Paper is smooth (find out by observing). Some materials may be sharp when broken – do not touch sharp edges."),
    sci("Learner's Book 3.2 · Using a Venn diagram for sorting","Think like a scientist 2 (Learner's Book page 68).",[
      pic(choice("u3-key","The metal key is shiny but not flexible. Where does it go?",["in the circle labelled ‘shiny’","in the circle labelled ‘flexible’","in both circles"],"in the circle labelled ‘shiny’","🔑"),IMG("u03-venn")),
      pic(choice("u3-bottle","The plastic bottle is shiny and flexible. Where does it go?",["in both circles","in the circle labelled ‘shiny’ only","outside the circles"],"in both circles","🧴"),IMG("u03-venn")),
      def("u3-venndef","Venn diagram",G.venn,[G.block,"a way of showing results that uses pictures instead of numbers","a grid of squares we use to write or draw results"])
    ],"The metal key goes in ‘shiny’. The writing paper (dull and flexible) goes in ‘flexible’. The plastic bottle is shiny and flexible, so it goes in both circles (where they overlap)."),
    sci("Learner's Book 3.3 · Using the right material","Learner's Book pages 70–72.",[
      def("u3-transp","transparent",G.transparent,[G.waterproof,G.flexible,G.absorbent]),
      choice("u3-knife","We make metal into knives, forks and spoons because metal is ___.",["strong and can be sharp","soft and absorbent","transparent"],"strong and can be sharp","🍴"),
      pic(choice("u3-silly","Metal is a sensible material for a bike. What kind of material is rubber for a bike?",["a silly material","a sensible material"],"a silly material","🚲"),IMG("u03-silly-materials")),
      choice("u3-sam","Sam says “Plastic is good for a chair because it is waterproof.” Is Sam right?",["No – we do not need a waterproof material to make an indoor chair.","Yes – every chair must be waterproof."],"No – we do not need a waterproof material to make an indoor chair.","🪑")
    ],"Glass is good for a window because it is transparent – we can see through it. Wood is hard and strong (chairs, tables); plastic is waterproof (cups, bottles); metal is strong and can be sharp (knives, forks, spoons). Rubber is a silly material for a bike.",{readingId:"u3-useful"}),
    sci("Learner's Book 3.4 · Testing materials","Testing cushions · Which fabric is best for an umbrella? (Learner's Book pages 74–75).",[
      pic(choice("u3-soft","Zara and Marcus put a rock on each cushion and measure how far it goes down. Look at their block graph. Which cushion is the softest?",["green","red","blue"],"green","🟩"),IMG("u03-cushions-graph")),
      pic(choice("u3-hard","Which cushion is the hardest?",["blue","red","green"],"blue","🟦"),IMG("u03-cushions-graph")),
      def("u3-block","block graph",G.block,[G.venn,"a way of showing results that uses pictures instead of numbers","a drawing that shows important information and explains this with labels and arrows, lines and text"]),
      pic(select("u3-drop","Put a small drop of water onto each fabric. If the water stays on top the fabric is ___.",["waterproof","absorbent"],"waterproof","💧"),IMG("u03-fabric-drop")),
      choice("u3-band","Safety in the paper bag test: why must you not stretch the rubber bands too much?",["They could break and hurt people.","They will melt.","They will turn brown."],"They could break and hurt people.","⚠️")
    ],"The rock sank down 5 bricks in the green cushion (softest), 3 in the red and 2 in the blue (hardest). If water stays on top, the fabric is waterproof; if it is absorbed, the fabric is absorbent. Do not stretch rubber bands too much."),
    sci("Learner's Book 3.5 · Making a cake","Read “Making a cake” (Learner's Book pages 79–80).",[
      choice("u3-first","What does Arun do FIRST?",["He mixes the sugar and butter together, then adds the eggs.","He heats the mixture in the oven.","He adds the liquid chocolate and the flour."],"He mixes the sugar and butter together, then adds the eggs.","1️⃣"),
      choice("u3-next","NEXT, he makes the chocolate melt by making it hot. What happens to the chocolate?",["The solid chocolate changes into liquid chocolate.","The chocolate turns into an egg.","The chocolate gets harder."],"The solid chocolate changes into liquid chocolate.","🍫"),
      choice("u3-last","What does Arun do LAST?",["He heats the mixture in the oven.","He breaks some eggs.","He mixes sugar and butter."],"He heats the mixture in the oven.","🎂"),
      choice("u3-egg","Which material changed from a liquid to a solid when it was heated?",["egg","chocolate","flour"],"egg","🥚"),
      def("u3-mix","mixture",G.mixture,[G.melt,G.solid,G.liquid])
    ],"First a mixture of sugar, butter and eggs; next he melts the chocolate (solid → liquid); then he adds the liquid chocolate and flour; last he heats the mixture in the oven. The heat makes the liquid egg change into a new solid material.",{readingId:"u3-cake"}),
    sci("Learner's Book 3.5 · Changing materials","Learner's Book pages 80–82.",[
      choice("u3-back","Liquid chocolate can be made back into solid chocolate by ___.",["making it cold","making it hot","adding eggs"],"making it cold","❄️"),
      pic(choice("u3-toast","The bread has been changed into a new material. What is the new material like?",["a different colour, harder and more rigid","softer and more flexible","exactly the same as bread"],"a different colour, harder and more rigid","🍞"),IMG("u03-toast")),
      choice("u3-toaster","Safety: what must you not do when bread is heated in a grill or a toaster?",["Do not touch the toaster or grill. They get very hot.","Do not look at the bread.","Do not use a magnifying glass."],"Do not touch the toaster or grill. They get very hot.","🔥"),
      pic(choice("u3-apple","When you peel an apple or a banana it starts to turn brown. What makes the material of the apple change into a new material?",["air","water","light"],"air","🍎"),IMG("u03-jun-apple"))
    ],"Heating liquid egg makes a new material that cannot change back. Heating chocolate only changes its properties – cold makes it solid again. Toast is a new material: a different colour, harder and more rigid. Air makes peeled apple turn brown.",{readingId:"u3-bread"}),
    sci("Project · Materials can damage the Earth","Learner's Book pages 84–85.",[
      pic(choice("u3-trees","Trees are cut down to make paper. How can we save trees?",["We can recycle used paper to make new paper.","We can use more paper.","We can drop paper as litter."],"We can recycle used paper to make new paper.","🌲"),IMG("u03-forest-cut")),
      pic(choice("u3-plasticpoll","Plastic is made from oil. Getting the oil out causes pollution. What does recycling used plastic mean?",["less pollution","more pollution","more litter in the sea"],"less pollution","♻️"),IMG("u03-earth-poster"))
    ],"Cutting down trees is bad for forest habitats; recycling paper saves trees. Recycling plastic means less pollution. Science teaches us to use recycled paper and plastic and not to drop litter."),
    sci("Check your progress · Unit 3","Learner's Book pages 86–87.",[
      pic(multi("u3-made","Which three of these materials have been made? Choose 3.",["plastic","paper","glass","rock","wood","cotton"],["plastic","paper","glass"],"🏭"),IMG("u03-cyp-materials")),
      pic(choice("u3-newmat","Which of these changes makes a new material?",["burning wood","melting chocolate"],"burning wood","🔥"),IMG("u03-cyp-burn-melt")),
      choice("u3-ice","What happens to ice when we heat it?",["It melts and changes into water.","It burns.","It becomes a new solid."],"It melts and changes into water.","🧊")
    ],"Plastic (from oil), paper (from wood) and glass (from sand) have been made; rock, wood and cotton are natural. Burning wood makes a new material; melting chocolate does not. Heated ice melts into water."),
    sci("Workbook 3.1 – 3.5","Workbook pages 31, 37, 39 and 42.",[
      pic(fixed("u3-wool","Read the information about wool. Is wool a natural or a made material?",["natural","made"],"natural","🐑"),IMG("u03-wb-wool")),
      pic(choice("u3-car","Why are the windows of a car made of glass? Because glass is ___.",["transparent","flexible","soft"],"transparent","🚗"),IMG("u03-wb-car")),
      pic(choice("u3-ben","Ben bends rulers and measures with bricks. Which ruler was the most flexible?",["thin plastic ruler","wooden ruler","thick plastic ruler","metal ruler"],"thin plastic ruler","📏"),IMG("u03-wb-ben-results")),
      pic(fixed("u3-ben2","Ben says “The metal ruler is the least flexible.” Is Ben correct?",["yes","no"],"no","📏"),IMG("u03-wb-ben-results")),
      pic(fixed("u3-juice","Is this a solid or a liquid?",["solid","liquid"],"liquid","🥤"),IMG("u03-wb-juice"))
    ],"Wool comes from sheep, so it is natural; it is used to make clothes like jumpers, socks and hats. Car windows are glass because glass is transparent. Thin plastic ruler 7 bricks = most flexible; wooden ruler 2 bricks = least flexible, so Ben is wrong. A drink is a liquid.")
  ];
  registerQuiz({...BASE,id:"cam-s2-sc-u3",title:"Unit 3 · Getting materials right",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 3 · Learner's Book pp. 59–87 · Workbook pp. 29–43",
      groups:groupsOf([["Natural and made materials","3.1 · rubber, oil, paper, glass, plastic, cotton",3],["Properties of materials","3.2 · flexible, waterproof, Venn diagram",3],["Using the right material","3.3 · transparent, sensible and silly",1],["Testing materials","3.4 · block graph, umbrella fabric",1],["Changing materials","3.5 · cake, melt, toast",2],["Project","Materials can damage the Earth",1],["Check your progress","Unit 3 review",1],["Workbook","3.1 – 3.5",1]]),
      questions:U3,
      readings:[
        notes(3,"Getting materials right",[
          "Key words 3.1: cotton · glass · natural · oil · paper · plastic · rubber · sand · water · wood",
          `natural: ${G.natural}`,
          "Natural materials: wood · sand · water · rock · rubber · oil",
          "Made materials: paper is made from wood · glass is made from sand · plastic is made from oil",
          "Key words 3.2: absorbent · characteristic · dull · flexible · property/properties · rigid · rough · shiny · smooth · strong · Venn diagram · weak",
          `flexible: ${G.flexible}`,
          `rigid: ${G.rigid}`,
          `absorbent: ${G.absorbent}`,
          "Key words 3.3: transparent",
          `transparent: ${G.transparent}`,
          "Tip: Glass – windows (transparent). Wood – chairs and tables (hard and strong). Plastic – cups and bottles (waterproof). Metal – knives, forks and spoons (strong, can be sharp).",
          "Key words 3.4: block graph",
          `block graph: ${G.block}`,
          "Key words 3.5: information · liquid · melt · mixture · solid",
          `melt: ${G.melt}`,
          `mixture: ${G.mixture}`,
          "Tip: Heating liquid egg makes a new solid material that cannot change back. Heating chocolate only changes its properties; making it cold turns it back into a solid.",
          "Tip: A diagram is like a picture but it only shows the important information. It has labels.",
          "Safety: Do not touch sharp edges. Do not stretch rubber bands too much. Do not touch the toaster or grill – they get very hot."
        ],[
          "3.1: rock, wood, oil – natural · plastic, glass, paper – made. Wool comes from sheep and is natural.",
          "3.2: Most metal is strong and rigid. Most fabric is absorbent and flexible.",
          "3.3: A chair – wood is strong. A window – glass is transparent. A bottle – plastic is waterproof. Car tyres – rubber is flexible.",
          "3.4: Ben’s rulers (bricks): wooden 2 · thin plastic 7 · thick plastic 5 · metal 3.",
          "3.5: A bar of chocolate is a solid. Hot chocolate will melt into a liquid; when it gets cold it turns back into a solid."
        ]),
        {id:"u3-cotton",title:"Finding out where materials come from",byline:"Learner's Book 3.1 · Think like a scientist · page 62",mode:"reference",images:[IMG("u03-cotton-chain")],
          text:"Cotton is a fabric used to make many clothes.\nWhere does cotton come from?\nCotton grows on a plant. It is made into fabric in a factory. It is used to make clothes.\nUse a book, website or video to find out where other materials come from."},
        {id:"u3-useful",title:"Using the right material",byline:"Learner's Book 3.3 · pages 71–72",mode:"reference",images:[IMG("u03-wood-plastic-metal"),IMG("u03-sam-chair")],
          text:"Wood is hard and strong. We can make wood into chairs and tables.\nPlastic is waterproof and comes in many colours. We can make plastic into cups and bottles.\nMetal is strong and can be sharp. We make metal into knives, forks and spoons.\nMetal is a sensible material for a bike because of the properties of metal.\nRubber is a silly material for a bike."},
        {id:"u3-cake",title:"Making a cake",byline:"Learner's Book 3.5 · pages 79–80",mode:"reference",images:[IMG("u03-cake-1"),IMG("u03-cake-2")],
          text:"Arun is making a cake. He has some solid materials: flour, sugar, butter and chocolate. He breaks some eggs. These are a liquid.\nHe changes these materials to make the cake.\nFirst, he makes a mixture of three different materials. He mixes the sugar and butter together, then adds the eggs.\nNext, he makes the chocolate melt by making it hot. The solid chocolate changes into liquid chocolate.\nThen he adds the liquid chocolate and the flour to his mixture.\nNow he heats the mixture in the oven. The heat makes the liquid egg change into a new solid material. This new material holds the other materials together so the cake can keep its shape."},
        {id:"u3-bread",title:"Observing toast",byline:"Learner's Book 3.5 · Think like a scientist 1 · page 81",mode:"reference",images:[IMG("u03-bread-diagram")],
          text:"This is a picture of some bread. This is a diagram of some bread.\nA diagram is like a picture but it only shows the important information.\nA diagram has labels to show more information.\nHere the diagram does not show the knife or the cutting board because we are only learning about the bread."}
      ]}
  });

  // ═════════ UNIT 4 · Humans and animals grow ═════════
  // LB tr. 88–122 (PDF 95–129) · WB tr. 44–58 (PDF 49–63)
  const H={
    mammal:"an animal that has hair or fur and has live babies instead of laying eggs",
    bird:"an animal with feathers and wings, most birds can fly",
    young:"an animal’s babies are called its young",
    adult:"an animal that is fully grown and could become a parent",
    pictogram:"a way of showing results that uses pictures instead of numbers",
    inherit:"getting a characteristic from a parent when you are born",
    identical:"exactly the same",
    diet:"the food we eat",
    germs:"very small living things that can make you ill",
    exercise:"moving around using your muscles",
    calcium:"something found in milk and other dairy food that helps teeth grow strong",
    fluoride:"something found in some toothpastes which makes teeth stronger"
  };
  const TRI=["Eat lots","Eat some","Eat a little"];
  const TEETH=["for biting food","for gripping and tearing food","for chewing and grinding food"];
  const PRINT=["loop","whorl","arch"];
  const U4=[
    sci("Learner's Book 4.1 · Comparing animals","Compare these animals (Learner's Book pages 89–90).",[
      pic(choice("u4-neck","The giraffe looks different from the zebra because it has a longer ___.",["neck","tail","fur"],"neck","🦒"),IMG("u04-giraffe-zebra")),
      def("u4-mammal","mammal",H.mammal,[H.bird,"a small animal with three body parts and six legs",H.adult]),
      pic(choice("u4-feathers","Birds look different to mammals. They do not have fur or hair. Birds have ___.",["feathers","scales","stripes"],"feathers","🦜"),IMG("u04-parrots")),
      def("u4-bird","bird",H.bird,[H.mammal,"soft hair that covers the skin of some animals",H.young])
    ],"The giraffe has a longer neck than the zebra; both have four legs, a tail and fur. Animals with hair or fur are mammals; people are a special kind of mammal (humans). Birds have feathers; a bird and a human both have two legs."),
    sci("Learner's Book 4.1 · Asking questions about animals","Think like a scientist 1 and 2 (Learner's Book pages 91–93).",[
      choice("u4-elephant","Marcus asks “Do elephants have hair?” He does not have a real elephant to observe. How can he find out?",["use a book, a video or the internet","ask a cat","guess"],"use a book, a video or the internet","📚"),
      pic(fill("u4-nolegs","Sofia makes a block graph about how many legs very small animals have. How many animals did Sofia find with no legs (0 legs)?","1","🐌"),IMG("u04-sofia-graph")),
      choice("u4-sting","Safety: when you look for small animals, what must you not do?",["Do not touch animals that can sting or bite.","Do not use a magnifying glass.","Do not count their legs."],"Do not touch animals that can sting or bite.","⚠️")
    ],"Marcus uses a book, a video or the internet and finds out that elephants do have hair – they are mammals like humans. Sofia’s graph shows one red block for 0 legs. Do not touch animals that can sting or bite."),
    sci("Learner's Book 4.2 · Adults and babies","Learner's Book pages 94–96.",[
      def("u4-young","young (noun)",H.young,[H.adult,"an animal’s mother or father","how many years a living thing has been alive"]),
      pic(choice("u4-calf","A young elephant is called a ___.",["calf","cub","chick"],"calf","🐘"),IMG("u04-elephant-calf")),
      pic(choice("u4-chick","A young penguin is called a ___. When it gets older it will grow different coloured feathers.",["chick","calf","cub"],"chick","🐧"),IMG("u04-penguin-chick")),
      pic(choice("u4-cub","Look at the zoo. “Look at the little bear ___!”",["cub","calf","chick"],"cub","🐻"),IMG("u04-zoo-babies")),
      def("u4-adult","adult",H.adult,[H.young,"a very young animal","a person"])
    ],"All animals make babies, called their young. The young change as they grow older (growth). Fully grown animals are adults. A young elephant is a calf, a young penguin is a chick, a young bear is a cub."),
    sci("Learner's Book 4.2 · How humans grow","Learner's Book pages 98–99.",[
      pic(choice("u4-first","These pictures show how humans change as they grow older. What does the FIRST picture show?",["a baby","a teenager","an adult","old age"],"a baby","👶"),IMG("u04-human-stages")),
      pic(choice("u4-last","What does the LAST picture show?",["old age","a toddler","a child"],"old age","👵"),IMG("u04-human-stages")),
      pic(fill("u4-child10","Sofia’s pictogram: how many bottles tall was the child aged 10?","6","🍼"),IMG("u04-pictogram")),
      pic(choice("u4-pattern","Describe the pattern in Sofia’s results.",["The older the person, the taller they are.","The older the person, the shorter they are.","Everyone is the same height."],"The older the person, the taller they are.","📈"),IMG("u04-pictogram"))
    ],"baby → toddler → child → teenager → adult → old age. Sofia’s pictogram: toddler aged 5 – 4 bottles, child aged 10 – 6 bottles, adult aged 30 – 7 bottles. A pictogram is like a block chart but uses pictures instead of blocks."),
    sci("Learner's Book 4.3 · Inheriting characteristics","Learner's Book pages 101–103.",[
      pic(choice("u4-sheep","These animals are all sheep. Why do they look different?",["They have different characteristics because they have different parents.","They eat different food.","They are different ages."],"They have different characteristics because they have different parents.","🐑"),IMG("u04-sheep")),
      def("u4-inherit","inherit",H.inherit,[H.identical,"the pattern of lines in the skin of your fingers","a pattern of lines"]),
      pic(choice("u4-tiger","Every tiger has a different pattern of stripes. A tiger cub’s stripes are ___ its parents’ stripes.",["not the same as, but similar to","exactly the same as","very different from"],"not the same as, but similar to","🐯"),IMG("u04-tigers")),
      pic(choice("u4-twins","These children are identical twins. Why do they look the same?",["They have inherited the same characteristics from their parents.","They wear the same clothes.","They are the same age as their parents."],"They have inherited the same characteristics from their parents.","👬"),IMG("u04-fingerprint-twins"))
    ],"Animals inherit some characteristics from one parent and some from the other, so they look similar to their parents but not identical. A cub’s stripes are similar to its parents’. Identical twins look the same because they inherited the same characteristics."),
    sci("Learner's Book 4.3 · Sorting fingerprints","Compare your fingerprint with these three pictures (Learner's Book page 105).",[
      pic(select("u4-loop","Which type of fingerprint is this?",PRINT,"loop","☝️"),IMG("u04-loop")),
      pic(select("u4-whorl","Which type of fingerprint is this?",PRINT,"whorl","☝️"),IMG("u04-whorl")),
      pic(select("u4-arch","Which type of fingerprint is this?",PRINT,"arch","☝️"),IMG("u04-arch"))
    ],"Loop: the lines come in and loop back. Whorl: the lines go round in circles. Arch: the lines go up and over like a hill. Every person has a different fingerprint, similar to their parents’."),
    sci("Learner's Book 4.4 · Healthy eating","Look at the food triangle (Learner's Book page 107).",[
      def("u4-diet","diet",H.diet,[H.exercise,H.germs,"something to put on a toothbrush to help clean teeth and make them strong"]),
      pic(select("u4-choc","Where does chocolate go in the food triangle?",TRI,"Eat a little","🍫"),IMG("u04-food-triangle")),
      pic(select("u4-fish","Where do fish, meat and eggs go?",TRI,"Eat some","🐟"),IMG("u04-food-triangle")),
      pic(select("u4-fruit","Where do fruit and vegetables go?",TRI,"Eat lots","🥦"),IMG("u04-food-triangle"))
    ],"The food we eat is our diet. Eat lots: fruit, vegetables, rice, bread, pasta. Eat some: eggs, lentils, milk, meat, fish. Eat a little: sweets, chocolate, butter, cake."),
    sci("Learner's Book 4.4 · Being ill · Exercise","Learner's Book pages 108–110.",[
      def("u4-germs","germs",H.germs,[H.diet,H.exercise,"when your head hurts"]),
      multi("u4-stopgerms","How can we stop germs getting into our body? Choose 3.",["Wash your hands after going to the toilet.","Wash your hands before eating.","Do not eat dirty food or drink dirty water.","Eat lots of sweets."],["Wash your hands after going to the toilet.","Wash your hands before eating.","Do not eat dirty food or drink dirty water."],"🧼"),
      multi("u4-exercise","Which of these is exercise? Choose 3.",["running","swimming","playing football","reading","sleeping"],["running","swimming","playing football"],"🏃"),
      choice("u4-heart","Your heart is a ___. Exercise is good for your heart.",["muscle","bone","tooth"],"muscle","❤️")
    ],"Germs can make us ill when they get inside us. Wash hands after the toilet and before eating; do not eat dirty food or drink dirty water; cover your mouth when you cough or sneeze. Exercise uses muscles; your heart is a muscle."),
    sci("Learner's Book 4.5 · Types of teeth","Look at each tooth (Learner's Book page 115).",[
      pic(select("u4-incisor","What is this tooth for? (straight at the top and sharp)",TEETH,"for biting food","🦷"),IMG("u04-incisor")),
      pic(select("u4-canine","What is this tooth for? (pointed)",TEETH,"for gripping and tearing food","🦷"),IMG("u04-canine")),
      pic(select("u4-molar","What is this tooth for? (wide and bumpy)",TEETH,"for chewing and grinding food","🦷"),IMG("u04-molar")),
      choice("u4-adult32","Children have 20 baby teeth. How many teeth do adults have?",["32","20","10"],"32","🔢")
    ],"Incisors are for biting food. Canines are for gripping and tearing food. Molars are for chewing and grinding food. Teeth have roots to fix them to your gums. Children have 20 baby teeth; adults have 32 teeth.",{readingId:"u4-teeth"}),
    sci("Learner's Book 4.5 · Looking after teeth","Learner's Book pages 113–114.",[
      def("u4-fluoride","fluoride",H.fluoride,[H.calcium,"food that has milk in it or food that is made from milk","the part of the mouth that teeth grow from"]),
      choice("u4-brush","Brush your teeth twice every day for ___ to keep them clean.",["two minutes","two seconds","two hours"],"two minutes","🪥"),
      pic(choice("u4-eggshell","What does sugar do to teeth? Teeth are made of a similar material to ___.",["egg shells","chalk sticks","plastic cups"],"egg shells","🥚"),IMG("u04-egg-shell"))
    ],"Eat a healthy diet with calcium (milk, dairy foods, some beans and fish); eat very little sugary food; brush twice a day for two minutes with fluoride toothpaste; go to the dentist twice a year. Egg shell is like teeth, so we test sugar on egg shell."),
    sci("Project · People who use science","Learner's Book pages 117–119.",[
      pic(choice("u4-zoo","Who uses science to learn about animals?",["a zoologist","a dentist","a police officer"],"a zoologist","🦍"),IMG("u04-zoologist")),
      pic(choice("u4-coach","A sports coach uses science to plan the best ___.",["exercises","teeth","circuits"],"exercises","🏋️"),IMG("u04-sports-coach"))
    ],"A dentist uses science to look after teeth. A sports coach plans the best exercises. The police use science to catch people. A zoologist uses science to learn about animals."),
    sci("Check your progress · Unit 4","Match the adult animals with their young (Learner's Book page 120).",[
      pic(choice("u4-hen","Which is the young of the hen?",["the yellow chick","the two cubs","the tadpoles","the young goat"],"the yellow chick","🐔"),IMG("u04-cyp-adult-young")),
      pic(choice("u4-cheetah","Which is the young of the cheetah?",["the two cubs","the yellow chick","the tadpoles","the young goat"],"the two cubs","🐆"),IMG("u04-cyp-adult-young"))
    ],"hen – chick · cheetah – cubs · frog – tadpoles · goat – young goat."),
    sci("Workbook 4.1 – 4.5","Workbook pages 44, 47, 48, 50 and 52.",[
      pic(fill("u4-ants","Zara’s tally chart: how many ants did she see in the park?","5","🐜"),IMG("u04-wb-tally")),
      pic(fill("u4-brown","Arun’s block chart: how many brown animals did he find?","4","🟫"),IMG("u04-wb-arun-colours")),
      pic(multi("u4-monkey","How will this baby monkey change as it grows? Choose 3.",["It will grow taller.","It will grow longer fur.","It will grow a longer tail.","It will grow more arms.","It will grow feathers."],["It will grow taller.","It will grow longer fur.","It will grow a longer tail."],"🐒"),IMG("u04-wb-monkey")),
      pic(fill("u4-cat6","Sam forgot to measure his cat at 6 months. Look at the pattern. How many bricks tall was the cat at 6 months?","3","🐈"),IMG("u04-wb-cat-graph")),
      pic(choice("u4-sofiaprint","Look at the fingerprints of the children. Which type is Sofia’s fingerprint?",PRINT,"whorl","☝️"),IMG("u04-wb-child-prints"))
    ],"Zara saw 5 ants (tally IIII with a line across). Arun found 4 brown animals (black 2, grey 3). The monkey will grow taller, with longer fur and a longer tail. Cat: 1, 2, ?, 4, 5, 5 bricks – about 3 at 6 months; it stops growing when it is an adult. Sofia’s print goes round in circles – a whorl.")
  ];
  registerQuiz({...BASE,id:"cam-s2-sc-u4",title:"Unit 4 · Humans and animals grow",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 4 · Learner's Book pp. 88–122 · Workbook pp. 44–58",
      groups:groupsOf([["Comparing animals","4.1 · mammals, birds, block graphs",2],["Growing","4.2 · young, adults, pictogram",2],["Inheriting characteristics","4.3 · inherit, twins, fingerprints",2],["Keeping healthy","4.4 · food triangle, germs, exercise",2],["Teeth","4.5 · incisors, canines, molars",2],["Project","People who use science",1],["Check your progress","Unit 4 review",1],["Workbook","4.1 – 4.5",1]]),
      questions:U4,
      readings:[
        notes(4,"Humans and animals grow",[
          "Key words 4.1: bird · feathers · fur · human · mammal",
          `mammal: ${H.mammal}`,
          `bird: ${H.bird}`,
          "Key words 4.2: adult · age · baby · calf · chick · cub · growth/grow · old/older · parent · pictogram · young",
          "Young animals: elephant – calf · penguin – chick · bear – cub",
          "Humans grow: baby · toddler · child · teenager · adult · old age",
          `pictogram: ${H.pictogram}`,
          "Key words 4.3: fingerprint · identical · inherit · stripes · twins",
          `inherit: ${H.inherit}`,
          "Fingerprint types: loop · whorl · arch",
          "Key words 4.4: clean · diet · exercise · germs · headache · heart · ill · illness · muscles · sick · sweat",
          `diet: ${H.diet}`,
          `germs: ${H.germs}`,
          `exercise: ${H.exercise}`,
          "Food triangle: Eat lots – fruit, vegetables, rice, bread, pasta · Eat some – eggs, lentils, milk, meat, fish · Eat a little – sweets, chocolate, butter, cake",
          "Key words 4.5: calcium · canine · dairy · dentist · fluoride · gums · incisor · molar · toothpaste",
          "incisor: a type of tooth with a flat sharp top for biting food",
          "canine: a type of tooth with a pointed top for gripping food",
          "molar: a type of tooth with a wide lumpy top for chewing food",
          `fluoride: ${H.fluoride}`,
          "Tip: Brush your teeth twice every day for two minutes. Eat very little sugary food. Go to the dentist twice a year. Children have 20 baby teeth; adults have 32.",
          "Safety: Do not touch animals that can sting or bite. Wash your hands before you touch your teeth. Do not touch other people’s teeth."
        ],[
          "4.1: Zara’s tally chart – bird 3 · spider 1 · cat 1 · ant 5. Arun’s chart – black 2 · brown 4 · grey 3.",
          "4.2: A baby monkey will grow taller, with longer fur and a longer tail. Sam’s cat grew until 10 months (5 bricks), then stopped – it was fully grown.",
          "4.3: characteristic · inherit · fingerprint · identical",
          "4.4: To stay healthy, wash with water and soap, exercise every day and eat a healthy diet.",
          "4.5: Incisor – biting · canine – gripping and tearing · molar – chewing and grinding. The part of a tooth in the gum is the root."
        ]),
        {id:"u4-teeth",title:"Types of teeth",byline:"Learner's Book 4.5 · pages 113 and 115",mode:"reference",images:[IMG("u04-mouth"),IMG("u04-toothpaste")],
          text:"Humans have three main types of teeth: incisors, canines and molars.\nTeeth have roots to fix them to your gums.\nIncisors are for biting food. They are straight at the top and sharp.\nCanines are for gripping and tearing food. They are pointed.\nMolars are for chewing and grinding food. They are wide and bumpy.\nChildren have 20 baby teeth. As you grow older these teeth will fall out because larger adult teeth are growing in your gums.\nAdults have 32 teeth."}
      ]}
  });

  // ═════════ UNIT 5 · Light ═════════
  // LB tr. 123–145 (PDF 130–152) · WB tr. 59–68 (PDF 64–73)
  // Sách mẫu chỉ có 3 topic: 5.1 Light sources · 5.2 Darkness · 5.3 Shadows on the move (không có "Our spinning Earth").
  const K={
    source:"an object which makes light",
    reflect:"light changing direction after hitting a surface",
    bright:"a bright object gives off a lot of light, opposite to dull",
    dark:"less light or no light",
    night:"the hours of darkness",
    star:"a very large burning object in the sky which is very far away and so appears very small",
    shadow:"area that looks dark caused when an object blocks light",
    sundial:"a device which casts a shadow indicating the time of day",
    daylight:"the light we get from the Sun"
  };
  const LS=["a light source","not a light source"];
  const U5=[
    sci("Learner's Book 5.1 · Light sources","Learner's Book pages 123–124.",[
      def("u5-source","light source",K.source,[K.reflect,K.shadow,K.daylight]),
      pic(choice("u5-fireworks","Fireworks burn very brightly. They are a ___.",["light source","shadow","mirror"],"light source","🎆"),IMG("u05-fireworks")),
      choice("u5-day","In the day time, we get most of our light from the ___.",["Sun","Moon","street lights"],"Sun","☀️"),
      choice("u5-never","Safety: why must you never look at the Sun?",["It will hurt your eyes.","It will make you cold.","It will make the Sun move."],"It will hurt your eyes.","⚠️")
    ],"A light source makes light: fireworks, flames, electric lights, TVs and computer screens. At night street lights give us light; in the day most of our light comes from the Sun. Never look at the Sun – it will hurt your eyes."),
    sci("Learner's Book 5.1 · Reflecting light","Learner's Book pages 124–125.",[
      pic(choice("u5-moon","The Moon is not a light source. The Moon ___ light from the Sun.",["reflects","makes","burns"],"reflects","🌕"),IMG("u05-moon")),
      def("u5-reflect","reflect",K.reflect,[K.source,K.shadow,"making or reflecting light"]),
      pic(choice("u5-bright","Glass reflects light. Materials which reflect a lot of light look ___.",["bright","dark","wet"],"bright","🚴"),IMG("u05-glass-cyclist"))
    ],"Some materials reflect light; they do not make light. The Moon reflects light from the Sun. Glass and the sea reflect light. Materials which reflect a lot of light look bright."),
    sci("Learner's Book 5.1 · Is it a light source?","Activity 1 · Look at each object (Learner's Book page 126).",[
      pic(select("u5-foil","Is this foil a light source?",LS,"not a light source","✨"),IMG("u05-foil")),
      pic(select("u5-tablet","Is this computer screen a light source?",LS,"a light source","📱"),IMG("u05-tablet")),
      pic(select("u5-candle","Is this burning candle a light source?",LS,"a light source","🕯️"),IMG("u05-candle")),
      pic(select("u5-mirror","Is this mirror a light source?",LS,"not a light source","🪞"),IMG("u05-mirror"))
    ],"The computer screen and the candle flame make light – they are light sources. The foil and the mirror only reflect light – they are not light sources."),
    sci("Learner's Book 5.1 · Which flashlight is brighter?","Think like a scientist (Learner's Book page 128).",[
      choice("u5-sheets","Hold sheets of paper to stop the light. Count how many sheets are needed. Which flashlight is the brightest?",["the one that needs the most sheets to block the light","the one that needs the fewest sheets","the smallest one"],"the one that needs the most sheets to block the light","🔦")
    ],"The brightest flashlight needs the most sheets of paper to block its light. Remember, never look at very bright lights.",{readingId:"u5-flashlight"}),
    sci("Workbook 5.1 · Light sources","Workbook pages 60–61.",[
      pic(multi("u5-wbtick","Which of these are light sources? Choose 4.",["the flashlight","the burning match","the Sun","the lamp","the clouds","the hand on the switch"],["the flashlight","the burning match","the Sun","the lamp"],"✅"),IMG("u05-wb-tick")),
      pic(choice("u5-wrong","The Sun has nearly gone and the Moon is in the sky. Which child is wrong?",["“The Moon is bright – it must be a light source.”","“The Sun is a light source.”","“The Moon is not a light source – it reflects light from the Sun.”"],"“The Moon is bright – it must be a light source.”","🌙"),IMG("u05-wb-moon-debate")),
      select("u5-sunown","Sofia is right because she knows that the Sun ___.",["makes its own light","does not make its own light"],"makes its own light","☀️"),
      select("u5-moonown","Arun is wrong because the Moon ___.",["makes its own light","does not make its own light"],"does not make its own light","🌙")
    ],"The flashlight, the burning match, the Sun and the lamp make light. The Sun makes its own light. The Moon does not make its own light – it reflects light from the Sun, so the child who says “The Moon is bright – it must be a light source” is wrong."),
    sci("Learner's Book 5.2 · Darkness","Learner's Book pages 130–131.",[
      def("u5-dark","dark",K.dark,[K.night,K.shadow,K.daylight]),
      pic(choice("u5-hafeez","Hafeez is in his bedroom at night time. It is dark but there is some light. How is the light getting in?",["through the gap in the curtains at the window","through the floor","from his toy rabbit"],"through the gap in the curtains at the window","🛏️"),IMG("u05-hafeez")),
      choice("u5-nolight","If there is no light from a light source, it will be very ___.",["dark","bright","hot"],"dark","🌑"),
      def("u5-night","night time",K.night,[K.daylight,"the hours of the day when we get light from the Sun",K.dark])
    ],"Light gets into Hafeez’s room through the window between the curtains (from street lights or the Moon). With no light from a light source it is very dark. At night we don’t have sunlight, so we use light sources."),
    sci("Learner's Book 5.2 · Using a dark box","Activity 2 and Think like a scientist (Learner's Book pages 133–135).",[
      pic(choice("u5-darkbox","Put objects into a dark box and look through the hole. Which objects are easier to see in the dark?",["white and light-coloured objects","dark-coloured objects"],"white and light-coloured objects","📦"),IMG("u05-dark-box")),
      choice("u5-lid","The red brick: lid closed – hard to see; lid open a little – I can see; lid wide open – easy to see. What is the pattern?",["The more light there is, the easier it is to see.","The less light there is, the easier it is to see.","There is no pattern."],"The more light there is, the easier it is to see.","💡")
    ],"Light-coloured and white objects are easier to see in the dark than dark-coloured objects. The more light gets into the box, the easier it is to see the object.",{readingId:"u5-lid"}),
    sci("Learner's Book 5.2 · Working in the dark","Learner's Book page 134 · Workbook pages 62 and 64.",[
      pic(choice("u5-miners","Some people work underground. They have clothes which ___ light so they can be seen.",["reflect","make","block"],"reflect","⛑️"),IMG("u05-miners")),
      pic(choice("u5-headlamp","Jalil works at night. Why does Jalil wear a head lamp?",["so she can see in the dark","to keep her head warm","so she can read the computer"],"so she can see in the dark","🔦"),IMG("u05-wb-jalil")),
      pic(choice("u5-computer","Why is the computer easy to read at night?",["The computer screen is a light source.","The computer reflects the Moon.","Computers are always white."],"The computer screen is a light source.","💻"),IMG("u05-wb-jalil")),
      pic(choice("u5-tent","Ashrif makes a dark tent. Which object will be hard to find in the dark?",["the dark shoe","the white plate"],"the dark shoe","👞"),IMG("u05-wb-tent-objects"))
    ],"People who work underground or at night need bright lights and clothes which reflect light. Jalil’s head lamp helps her see; her reflective jacket helps drivers see her; a computer screen is a light source. Dark objects are hard to find in the dark."),
    sci("Learner's Book 5.3 · Shadows on the move","Learner's Book pages 138–140.",[
      def("u5-star","star",K.star,[K.source,K.sundial,"large body which orbits Earth and which, on most nights, reflects light to Earth"]),
      choice("u5-nearest","Our nearest star is the ___. It is very bright and hot.",["Sun","Moon","Earth"],"Sun","⭐"),
      def("u5-shadow","shadow",K.shadow,[K.dark,K.reflect,K.night]),
      pic(choice("u5-midday","Look at the Sun and the tree’s shadow during the day. When is the Sun highest in the sky?",["at midday","at 8 o’clock in the morning","at 4 o’clock in the afternoon"],"at midday","🌳"),IMG("u05-tree-shadow")),
      pic(choice("u5-shorter","The children say: “Our shadows are long but get ___.” (morning to midday)",["shorter","longer","brighter"],"shorter","👧"),IMG("u05-children-sun"))
    ],"The Sun is our nearest star. It looks as though it moves across the sky. A shadow is a dark area made when an object blocks light. The Sun is highest at midday, so shadows are shortest then; in the morning and afternoon shadows are long."),
    sci("Learner's Book 5.3 · Sundials and my shadow","Learner's Book pages 140–141.",[
      pic(def("u5-sundial","sundial",K.sundial,[K.star,"an electric light that you can hold in your hand","a device to control the flow of electricity (on/off)"]),IMG("u05-sundial")),
      fixed("u5-cloudy","If the Sun is not shining, can you tell the time using a sundial?",["yes","no"],"no","☁️"),
      pic(choice("u5-same","The children draw around Zara’s shadow every hour. Why does the same person have to stand on the cross each time?",["so the test is fair and we can compare the shadows","because Zara is the tallest","so the Sun can find her"],"so the test is fair and we can compare the shadows","✖️"),IMG("u05-zara-shadow"))
    ],"The shadow on a sundial moves and tells the time, so with no sunshine there is no shadow and you cannot tell the time. The same person stands on the same cross so that only the time changes – a fair test."),
    sci("Workbook 5.3 · Short shadows","Workbook page 65.",[
      pic(choice("u5-wbshort","It is lunchtime and the children have very short shadows. Why are the shadows very short?",["The Sun is high in the sky.","The children are small.","It is daytime."],"The Sun is high in the sky.","🌞"),IMG("u05-wb-short-shadows"))
    ],"At lunchtime (midday) the Sun is high in the sky, so shadows are very short. Later in the day the Sun is lower and shadows get longer. (Khusi is wrong: shadows are not shorter because the Sun is brighter.)"),
    sci("Project · My book of light","Learner's Book page 143.",[
      pic(choice("u5-newton","Just over 300 years ago, Isaac Newton wrote a book about ___.",["light","teeth","rocks"],"light","📖"),IMG("u05-newton")),
      choice("u5-air","Long ago, people did not understand light. What did some people think light was?",["a kind of air","a kind of water","a kind of rock"],"a kind of air","💭")
    ],"Long ago some people thought light was a kind of air. Isaac Newton wrote a book about light and asked “What is light?”. We still use some of his ideas, but now we understand much more."),
    sci("Check your progress · Unit 5","Learner's Book pages 144–145.",[
      pic(multi("u5-cypsrc","Which of these are light sources? Choose 2.",["C – the burning candle","D – the Sun","A – the Moon","B – the mirror","E – the cake"],["C – the burning candle","D – the Sun"],"💡"),IMG("u05-cyp-light-sources")),
      pic(choice("u5-drisha","Drisha has lost her ball. What could she use to help find the ball?",["a flashlight","a mirror","a sundial"],"a flashlight","🔦"),IMG("u05-cyp-drisha")),
      pic(choice("u5-firstdial","Put the sundials in order as we would see them in the day. Which sundial comes FIRST?",["B","C","A"],"B","🕗"),IMG("u05-cyp-sundials")),
      pic(choice("u5-lastdial","Which sundial comes LAST?",["A","B","C"],"A","🕒"),IMG("u05-cyp-sundials")),
      pic(choice("u5-picA","In picture A, the shadows are very short. Is the Sun high or low in the sky?",["high","low"],"high","⬆️"),IMG("u05-cyp-sun-pictures")),
      pic(choice("u5-picB","In picture B, the shadows are very long. Is it lunch time or evening?",["evening","lunch time"],"evening","🌇"),IMG("u05-cyp-sun-pictures"))
    ],"The candle and the Sun make light; the Moon and the mirror reflect light. It is too dark for Drisha to see her ball – a flashlight would help. Sundials: B (8 o’clock, morning) → C (about 11 o’clock) → A (3 o’clock, afternoon). Short shadows: Sun high, lunch time. Long shadows: Sun low, evening.")
  ];
  registerQuiz({...BASE,id:"cam-s2-sc-u5",title:"Unit 5 · Light",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 5 · Learner's Book pp. 123–145 · Workbook pp. 59–68",
      groups:groupsOf([["Light sources","5.1 · light sources, reflect, brightness",5],["Darkness","5.2 · dark, dark box, working in the dark",3],["Shadows on the move","5.3 · Sun, shadows, sundials",3],["Project","My book of light",1],["Check your progress","Unit 5 review",1]]),
      questions:U5,
      readings:[
        notes(5,"Light",[
          "Key words 5.1: bright · flashlight · light source · Moon · reflect · shine",
          `light source: ${K.source}`,
          `reflect: ${K.reflect}`,
          "Light sources: fireworks · flames · electric lights · street lights · TVs · computer screens · the Sun",
          "Tip: The Moon is not a light source – the Moon reflects light from the Sun. Glass and the sea also reflect light.",
          "Key words 5.2: dark · night time",
          `dark: ${K.dark}`,
          "Tip: With little or no light there is darkness. Light-coloured objects are easier to see in the dark. The more light, the easier it is to see.",
          "Key words 5.3: daylight · position · shadow · star · sundial",
          `star: ${K.star}`,
          `shadow: ${K.shadow}`,
          `sundial: ${K.sundial}`,
          "Tip: The Sun is our nearest star. It looks as though it moves across the sky. It is highest at midday, so shadows are shortest then.",
          "Project: Isaac Newton wrote a book about light just over 300 years ago.",
          "Safety: Never look at the Sun – it will hurt your eyes. Never look at very bright lights."
        ],[
          "5.1: Light sources – flame · lamp · street light · flashlight. The Sun makes its own light; the Moon does not make its own light.",
          "5.2: No light – it is too dark to see. Some light – hard to see. Lots of light – she can see well. Dark objects are hard to find in a dark tent.",
          "5.2: Jalil works at night with a head lamp (to see) and a reflective jacket (to be seen). A computer screen is a light source.",
          "5.3: Shadows are short at lunchtime because the Sun is high in the sky. A pencil’s shadow changes every hour as the Sun moves."
        ]),
        {id:"u5-flashlight",title:"Which flashlight is brighter?",byline:"Learner's Book 5.1 · Think like a scientist · page 128",mode:"reference",images:[IMG("u05-flashlight-test")],
          text:"Some flashlights are brighter than other flashlights.\nUse this test to see which flashlight is brightest.\nRemember, never look at very bright lights. They can hurt your eyes.\nHold sheets of paper to stop the light from the flashlight.\nThen count how many sheets are needed to stop the light.\nRecord your results on a table like this: small red flashlight – 4 sheets."},
        {id:"u5-lid",title:"How much light do I need to see?",byline:"Learner's Book 5.2 · Think like a scientist · page 135",mode:"reference",images:[IMG("u05-lid-table")],
          text:"Now use a box with a flap in the top.\nPut an object in the box. Predict whether it will be easy or hard to see. Then observe the object with the flap closed, open a little and then open.\nbrick · red · lid closed: hard to see · lid open a little: I can see · lid wide open: easy to see the brick.\nWhich colours are easier to see? Is there a pattern in the results?"}
      ]}
  });

  // ═════════ UNIT 6 · Electricity ═════════
  // LB tr. 146–169 (PDF 153–176) · WB tr. 69–81 (PDF 74–86)
  const E={
    electricity:"we use it to make things work like TVs, computers, phones",
    mains:"very powerful electricity we use in buildings",
    cell:"a source of energy or electricity that can power a circuit",
    switch:"a device to control the flow of electricity (on/off)",
    station:"a factory that makes electricity",
    invention:"something new created by a person",
    discovery:"something found for the first time",
    shock:"a dangerous amount of electricity in a person’s body",
    socket:"the place you connect some electrical appliances to the mains",
    circuit:"a circle of joined wire and electrical parts along which electricity flows",
    complete:"no missing parts",
    conductor:"a material through which electricity will flow",
    wire:"a long thin piece of metal"
  };
  const SW=["press switch","slide switch","rocker switch"];
  const LIGHT=["The lamp does light up.","The lamp does not light up."];
  const U6=[
    sci("Learner's Book 6.1 · Where do we use electricity?","Look at the picture (Learner's Book pages 146–147).",[
      def("u6-elec","electricity",E.electricity,[E.mains,E.cell,E.circuit]),
      pic(multi("u6-uses","How do we use electricity in this home? Choose 4.",["to make light","to make sound","to heat things up","to cool things down","to make rain"],["to make light","to make sound","to heat things up","to cool things down"],"🏠"),IMG("u06-house")),
      choice("u6-rover","The Mars Curiosity Rover is a robot on planet Mars. What does it use electricity for?",["to move, test for water, look for rocks and take photographs","to grow plants","to make fireworks"],"to move, test for water, look for rocks and take photographs","🤖")
    ],"We use electricity to make light, make sound, heat things up, cool things down and make things move. The Mars Curiosity Rover uses electricity to move, test for water, look for rocks and take photographs."),
    sci("Learner's Book 6.1 · Mains electricity","Learner's Book pages 147–148.",[
      def("u6-mains","mains electricity",E.mains,[E.electricity,E.cell,E.shock]),
      choice("u6-adults","Who should move, plug in and unplug mains electrical appliances?",["only adults","children","pets"],"only adults","🔌"),
      pic(choice("u6-station","Mains electricity is made in a ___.",["power station","cell","lamp holder"],"power station","🏭"),IMG("u06-power-station")),
      choice("u6-high","The electricity travels along the wires, high in the air. Why?",["so that we are safe","so that birds can sit on them","so that it is faster"],"so that we are safe","⚡")
    ],"Mains electricity is very powerful. It can be dangerous. It can kill you. Only adults should move, plug in and unplug mains appliances. It is made in a power station and travels along wires high in the air so that we are safe."),
    sci("Learner's Book 6.1 · Cells","Learner's Book pages 148–149.",[
      def("u6-cell","cell (electrical)",E.cell,[E.mains,E.switch,E.station]),
      pic(choice("u6-carry","Cells are used to power electrical appliances that people ___, like flashlights, watches or mobile phones.",["carry around","plug into the wall","keep in the kitchen"],"carry around","⌚"),IMG("u06-watch-flashlight-phone")),
      pic(choice("u6-phone","Which cell will fit into the mobile phone?",["c","a","b"],"c","📱"),IMG("u06-cells"))
    ],"A cell is a source of electricity. Cells power appliances people carry around, like flashlights, watches and mobile phones. The flat cell c fits a mobile phone; the long cell a fits a flashlight."),
    sci("Learner's Book 6.1 · Switches","Electrical appliances have on/off switches (Learner's Book page 149).",[
      pic(select("u6-press","What type of switch is this?",SW,"press switch","🔘"),IMG("u06-press-switch")),
      pic(select("u6-slide","What type of switch is this?",SW,"slide switch","🎚️"),IMG("u06-slide-switch")),
      pic(select("u6-rocker","What type of switch is this?",SW,"rocker switch","🔲"),IMG("u06-rocker-switch")),
      def("u6-switch","switch",E.switch,[E.cell,"a connection to mains electricity",E.wire])
    ],"Some switches can be pressed, some slide and some can be rocked. A door bell has a press switch."),
    sci("Learner's Book 6.1 · Faraday and Edison","Learner's Book pages 150–151.",[
      pic(choice("u6-faraday","Over 200 years ago, Michael Faraday found out many things about electricity. One discovery was that electricity could ___ things.",["move","freeze","grow"],"move","🧪"),IMG("u06-faraday")),
      choice("u6-edison","Thomas Edison was a great inventor. He invented the electric ___.",["light bulb","toothbrush","bicycle"],"light bulb","💡"),
      def("u6-invention","invention",E.invention,[E.discovery,"an appliance that can do things by following instructions","it may hurt you"])
    ],"Michael Faraday discovered that electricity could move things; we use his science in all electrical appliances. Thomas Edison invented the electric light bulb."),
    sci("Learner's Book 6.2 · Keep safe with electricity","Read the Electricity Safety Rules (Learner's Book page 153).",[
      multi("u6-rules","Which of these are Electricity Safety Rules? Choose 3.",["Children should not touch mains wall sockets.","Keep water away from electrical appliances.","Do not open or burn electrical cells.","Children should plug in mains appliances.","Touch damaged wires to fix them."],["Children should not touch mains wall sockets.","Keep water away from electrical appliances.","Do not open or burn electrical cells."],"📋"),
      pic(select("u6-metal","Electricity moves through the ___ part of a wire.",["metal","plastic"],"metal","🔌"),IMG("u06-wire")),
      pic(select("u6-plastic","The metal should be covered by ___. It is there to protect you.",["metal","plastic"],"plastic","🔌"),IMG("u06-wire")),
      pic(choice("u6-damaged","Never touch damaged wires. They could give you an ___.",["electric shock","extra cell","new switch"],"electric shock","⚡"),IMG("u06-damaged-wire")),
      def("u6-shock","electric shock",E.shock,[E.mains,E.socket,"it may hurt you"])
    ],"Six rules: do not move or touch mains appliances, wires or plugs; do not touch wall sockets; keep water away; keep dirt away; keep away from damaged wires or appliances; do not open or burn cells. Electricity moves through the metal; the plastic covering protects you.",{readingId:"u6-safety"}),
    sci("Learner's Book 6.2 · Dangers","Look at each picture (Learner's Book pages 154–155).",[
      pic(choice("u6-wet","Never touch anything that uses mains electricity with wet hands. Mains electricity can move through ___.",["water","plastic","wood"],"water","💧"),IMG("u06-wet-hands")),
      pic(choice("u6-dirt","Electricity can move through dust and ___. Keep them away from wall sockets.",["dirt","glass","rubber"],"dirt","🍞"),IMG("u06-dirty-toaster")),
      pic(choice("u6-brokencell","What might happen if you touch a broken cell?",["It can burn your skin and hurt your eyes.","It will make the lamp brighter.","Nothing will happen."],"It can burn your skin and hurt your eyes.","🔋"),IMG("u06-broken-cell"))
    ],"Mains electricity can move through water – never touch mains things with wet hands. Electricity can move through dust and dirt. Broken cells can burn your skin and hurt your eyes. Never stick anything into a wall socket."),
    sci("Learner's Book 6.2 · Electrical safety survey","Think like a scientist (Learner's Book page 157).",[
      pic(fill("u6-survey","We got answers from 15 children. Q1 “Are children allowed to plug electrical appliances into a mains wall socket?” How many children said “no”?","7","📊"),IMG("u06-survey"))
    ],"Q1: 5 said yes, 7 said no and 3 said don’t know (5 + 7 + 3 = 15). The answer “no” is correct – children should not plug appliances into a mains wall socket."),
    sci("Learner's Book 6.3 · Making circuits","Read “Making a circuit” (Learner's Book pages 160–161).",[
      def("u6-circuit","circuit",E.circuit,[E.conductor,E.complete,E.wire]),
      pic(choice("u6-complete","The lamp will shine when it is in a ___ circuit.",["complete","broken","plastic"],"complete","💡"),IMG("u06-circuit-flow")),
      choice("u6-two","How many connections does each cell have?",["two","one","four"],"two","🔋"),
      pic(choice("u6-broken","These circuits are not working. Why?",["The circuit is not complete – a wire is missing or not joined to a connection.","The lamps are too bright.","There are too many cells."],"The circuit is not complete – a wire is missing or not joined to a connection.","❌"),IMG("u06-broken-circuits"))
    ],"A circuit is a path for electricity to move along and make things work. Each cell has two connections and both are used. The lamp shines only in a complete circuit; if a wire is missing or not connected, the circuit does not work.",{readingId:"u6-parts"}),
    sci("Learner's Book 6.3 · Metal is a conductor","Learner's Book pages 163–165.",[
      def("u6-conductor","conductor",E.conductor,[E.circuit,E.wire,"a shiny metal through which electricity will flow"]),
      pic(fixed("u6-clip","A metal paperclip is put in the gap of the circuit. Will the lamp light up?",["yes","no"],"yes","📎"),IMG("u06-gap-paperclip")),
      choice("u6-copper","Copper is a good conductor of electricity, so we use it in electrical ___.",["wires","cell holders","switch covers"],"wires","🧵"),
      choice("u6-cover","Some materials like plastic do not conduct electricity. Why is there plastic on the outside of a wire?",["It keeps us safe.","It makes the lamp brighter.","It carries the electricity."],"It keeps us safe.","🛡️")
    ],"Metal is a conductor – electricity flows along the metal part of a wire, so a metal paperclip completes the circuit and the lamp lights up. Copper is used in wires. Plastic does not conduct electricity; the plastic outside the wire keeps us safe."),
    sci("Project · Invent a new electrical appliance","Learner's Book page 167.",[
      pic(free("u6-invent","Draw or describe your idea for a new electrical appliance. Does it use cells or mains electricity? Does it have a switch? What does it do?","✏️"),IMG("u06-inventions"))
    ],"Ideas from the book: an appliance to take your pet for a walk, play ball with you, clean a mobile phone or add lights to your shoes."),
    sci("Check your progress · Unit 6","Learner's Book pages 168–169.",[
      pic(multi("u6-names","Name these things. Which names are correct for the four parts? Choose 4.",["lamp","lamp holder","wire","cell","switch"],["lamp","lamp holder","wire","cell"],"🔤"),IMG("u06-cyp-parts")),
      pic(choice("u6-lampC","Look at circuit C (on the right). Will the lamp be on or off?",["off – the wire is not connected","on – the circuit is complete"],"off – the wire is not connected","💡"),IMG("u06-cyp-lamps"))
    ],"The four parts are a lamp, a lamp holder, a wire and a cell. In circuit C one wire is not joined, so the circuit is not complete and the lamp is off."),
    sci("Workbook 6.1 – 6.3","Workbook pages 69–71, 75 and 78.",[
      pic(choice("u6-plant","Which of these does NOT use electricity?",["the plant","the hair dryer","the radio","the laptop"],"the plant","🌻"),IMG("u06-wb-uses")),
      pic(choice("u6-kettle","Does the kettle use cells or mains electricity?",["mains","cells"],"mains","🫖"),IMG("u06-wb-cells-mains")),
      pic(choice("u6-wool","Edison tried many materials inside the light bulb. Which material was not bright?",["wool","cotton","coconut string","paper"],"wool","🧶"),IMG("u06-wb-edison")),
      choice("u6-socketwhy","Why should children never touch a mains wall socket?",["They could get an electric shock.","The socket will break.","The lamp will go out."],"They could get an electric shock.","⚠️"),
      pic(select("u6-c1","Circuit 1: what happens?",LIGHT,"The lamp does light up.","1️⃣"),IMG("u06-wb-circuit1")),
      pic(select("u6-c2","Circuit 2: what happens?",LIGHT,"The lamp does not light up.","2️⃣"),IMG("u06-wb-circuit2")),
      pic(select("u6-c4","Circuit 4: what happens? (The lamp touches the two wires.)",LIGHT,"The lamp does light up.","4️⃣"),IMG("u06-wb-circuit4"))
    ],"A plant does not use electricity. A kettle uses mains electricity. Wool was not bright (0 seconds); coconut string lasted longest (12 seconds). Touching a mains wall socket could give you an electric shock. Circuit 1 and circuit 4 are complete; circuit 2 has only one wire.")
  ];
  registerQuiz({...BASE,id:"cam-s2-sc-u6",title:"Unit 6 · Electricity",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 6 · Learner's Book pp. 146–169 · Workbook pp. 69–81",
      groups:groupsOf([["Where do we use electricity?","6.1 · mains, cells, switches, Faraday and Edison",5],["Keep safe with electricity","6.2 · safety rules, dangers, survey",3],["Making circuits","6.3 · complete circuits, conductors",2],["Project","Invent a new electrical appliance",1],["Check your progress","Unit 6 review",1],["Workbook","6.1 – 6.3",1]]),
      questions:U6,
      readings:[
        notes(6,"Electricity",[
          "Key words 6.1: cell · dangerous · discovery · electrical appliance · electricity · invention · mains electricity · plug · power station · robot · rocked · slide · switch · wire",
          `electricity: ${E.electricity}`,
          `mains electricity: ${E.mains}`,
          `cell (electrical): ${E.cell}`,
          `switch: ${E.switch}`,
          "Switches: press switch · slide switch · rocker switch",
          "Tip: Michael Faraday discovered that electricity could move things. Thomas Edison invented the electric light bulb.",
          "Key words 6.2: electric shock · protect · safe · wall socket",
          `electric shock: ${E.shock}`,
          "Electricity Safety Rules: do not touch mains appliances, wires or plugs · do not touch wall sockets · keep water away · keep dirt away · keep away from damaged wires · do not open or burn cells",
          "Key words 6.3: circuit · complete · conductor · connect · connection · flow · lamp · steel",
          `circuit: ${E.circuit}`,
          `conductor: ${E.conductor}`,
          "Tip: The lamp shines only in a complete circuit. Each cell has two connections. Metal is a conductor; copper is used in wires; plastic does not conduct electricity.",
          "Safety: Only adults should move, plug in and unplug mains appliances. Never touch mains things with wet hands. Never touch an open cell."
        ],[
          "6.1: Uses mains – kettle · hair dryer. Uses cells – toy car · torch. A flashlight uses cells because we carry it around.",
          "6.1: Edison’s materials – wool was not bright; coconut string lasted longest (12 seconds).",
          "6.2: Keep water away from electricity. Do not touch damaged wires. Never play with electricity, it can kill you.",
          "6.3: Parts – lamp · cell holder · lamp holder · cell. More cells make the lamp brighter. Small cells keep circuits safe."
        ]),
        {id:"u6-safety",title:"Electricity Safety Rules",byline:"Learner's Book 6.2 · page 153",mode:"reference",images:[IMG("u06-safety-rules")],
          text:"Electricity can be very dangerous if you don’t take care.\nElectricity is safe if you follow the rules.\n1 Children should not move or touch mains appliances, wires or plugs.\n2 Children should not touch mains wall sockets.\n3 Keep water away from electrical appliances.\n4 Keep dirt away from electrical appliances.\n5 Keep away from damaged wire or electrical appliances.\n6 Do not open or burn electrical cells.\nElectricity moves through the metal part of a wire.\nThe metal should be covered by plastic. The plastic is to protect you."},
        {id:"u6-parts",title:"Making a circuit",byline:"Learner's Book 6.3 · pages 160 and 162",mode:"reference",images:[IMG("u06-circuit-parts"),IMG("u06-lamp-test")],
          text:"You are going to use the things shown here to make an electrical circuit.\nA circuit is a path for the electricity to move along and make things work.\ncell · cell holder · connection · lamp · lamp holder · wire\nEach cell has two connections and both are used in a circuit.\nThe cell holder holds the cell and connects the cell to the wires.\nThe lamp holder holds the lamp and connects the lamp to the wires.\nThe lamp will shine when it is in a complete circuit.\nWe can test that a lamp is working. We use two wires and a cell like this. This is a complete circuit."}
      ]}
  });
})();
