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
  // BỔ SUNG 27/11: New words (gõ chữ), Think deeper (hiểu sâu), Connect (nối hình).
  const W=w=>`(${w.split(" ").map(x=>x[0]+" _".repeat(x.length-1)).join(" / ")})`;
  const word=(id,label,w,alts=[],icon="✏️")=>({id,label:`${label} ${W(w)}`,type:"fill",answer:[w,...alts],icon});
  const order=(id,words,sentence,icon="🔀")=>({id,label:`Put the words in order: ${words}`,type:"fill",answer:[sentence],icon});
  const sentence=(id,label,model,keys,icon="📝")=>({id,label,type:"fill",answer:[model,...keys],flexible:true,icon});
  const connect=(id,label,center,items,answer)=>({id,label,type:"connect",center,choices:items.map(([name])=>name),choiceImages:Object.fromEntries(items),answer});
  // BỔ SUNG 01/12: Cambridge practice (viết 2 lượt, nghe-viết, nối cặp, nghe-điền từ).
  const copy=(id,w,img,icon="✍️")=>pic({id,label:`1st try — look and copy: ${w}`,type:"fill",answer:[w],icon},img);
  const again=(id,w,alts=[],icon="🔊")=>({id,label:`2nd try — listen and write it again ${W(w)}`,type:"fill",answer:[w,...alts],say:w,icon});
  const listen=(id,w,alts=[],icon="🎧")=>({id,label:`Listen and write ${W(w)}`,type:"fill",answer:[w,...alts],say:w,icon});
  const match=(id,label,left,right,answer,extra={})=>({id,label,type:"match",left,right,answer,...extra});
  const notes=(unit,title,lb,wb,nw)=>({id:`notes-cam-s2-sc-u${unit}`,title:`Remember — Unit ${unit}`,byline:`Primary Science 2 · Unit ${unit}`,mode:"notes",
    days:[{date:"",heading:`Learner's Book · Unit ${unit} · ${title}`,items:nw?[...lb,`New words: ${nw}`]:lb},{date:"",heading:`Workbook · Unit ${unit}`,items:wb}]});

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
  U1.push(
    sci("Think deeper · Habitats and plants","Explain and compare (Learner's Book 1.1–1.3 · Workbook 1.3–1.4).",[
      choice("u1-td-food","The plant on the wall needs light, water, soil and air. The eagle needs food, water, air and a home. Which does the eagle need that is NOT on the plant’s list?",["food","light","soil"],"food","🦅"),
      choice("u1-td-roots","This plant is growing on a path. Why did its roots grow down a crack?",["to find soil","to find light","to hide from animals"],"to find soil","🌱"),
      choice("u1-td-observe","Why are animals harder to observe than plants?",["Animals can move and hide from us; plants cannot move from place to place.","Animals are always very small.","Plants hide from us."],"Animals can move and hide from us; plants cannot move from place to place.","🔍"),
      choice("u1-td-snails","Snails like to hide in cool damp places. Where is the best place to look for snails?",["under damp leaves in a shady place","on a hot dry path","on a sunny wall"],"under damp leaves in a shady place","🐌"),
      pic(choice("u1-td-river","The machine is going to clear the land for a quarry. What will happen to the river?",["It will be polluted.","It will be cleaner.","It will get bigger."],"It will be polluted.","🚜"),IMG("u01-wb-machine")),
      choice("u1-td-eat","Rabbits and mice eat seeds and plants. What do the snake and the eagle eat?",["small animals","seeds","grass"],"small animals","🐍")
    ],"The eagle needs food (and a home); the plant does not. Roots grow down a crack to find soil. Animals move and hide, so they are harder to observe. Snails like cool damp places. A quarry pollutes the river. Snakes and eagles eat small animals."),
    sci("Think deeper · Rocks","Classify, fix and explain (Learner's Book 1.4).",[
      pic(choice("u1-td-slate","Why do we use slate for roofs?",["Slate is waterproof, so rain does not get through.","Slate is soft.","Slate burns."],"Slate is waterproof, so rain does not get through.","🏠"),IMG("u01-cyp-slate-roof")),
      choice("u1-td-fix","Fix the wrong sentence: “Chalk is a very strong rock used to make bridges.”",["Granite is a very strong rock used to make bridges; chalk is a very soft rock.","Chalk is a black rock which we burn.","Chalk is waterproof, so we use it for roofs."],"Granite is a very strong rock used to make bridges; chalk is a very soft rock.","✏️"),
      choice("u1-td-odd","Odd one out: which rock do we NOT get from a quarry?",["coal","limestone","slate","sandstone"],"coal","⛏️"),
      fixed("u1-td-predict","Slate — Prediction: Will it absorb water? No. Result: Did it absorb water? No. Was the prediction right?",["yes","no"],"yes","✅")
    ],"Slate is waterproof, so it is used for roofs. Granite is strong (bridges); chalk is soft (sticks for writing). Coal comes from deep mines, not quarries. The slate prediction (no) matched the result (no)."),
    sci("Think deeper · Caring for the environment","Read the book’s tables (Learner's Book page 31 · Workbook pages 16–17).",[
      pic(choice("u1-td-good","Which place in the survey is a good habitat?",["school allotment","school car park","street outside school"],"school allotment","🌻"),IMG("u01-survey-table")),
      pic(choice("u1-td-street","How could we improve the street outside school?",["We could plant a tree.","We could park more cars.","We could drop litter."],"We could plant a tree.","🌳"),IMG("u01-survey-table")),
      pic(choice("u1-td-least","On which day did Dan’s class recycle least paper?",["Friday","Wednesday","Tuesday","Monday"],"Friday","📄"),IMG("u01-wb-dan-table")),
      pic(choice("u1-td-why","Why did they recycle less paper on Wednesday and Friday?",["They had PE and Swimming lessons.","They had more English lessons.","They had no lessons."],"They had PE and Swimming lessons.","🏊"),IMG("u01-wb-dan-table")),
      pic(choice("u1-td-july","If Sia and Jaz count the animals in July, what might the number be?",["fewer than 28","more than 65","exactly 65"],"fewer than 28","📉"),IMG("u01-wb-forest-animals"))
    ],"The school allotment has many plants and animals and no pollution. Plant a tree in the street. Least paper on Friday (30) – PE on Wednesday and Swimming on Friday. The numbers go down every month, so July will be fewer than 28."),
    sci("Connect · Habitats","Draw lines to connect the pictures (Workbook pages 5 and 9 · Learner's Book page 34).",[
      connect("u1-c-plant","Connect the plant to all the things it needs to grow.",{img:IMG("u01-c-plant"),label:"Plant"},[["Soil",IMG("u01-c-soil")],["Rock",IMG("u01-c-rock")],["Sun",IMG("u01-c-sun")],["Trowel",IMG("u01-c-trowel")],["Water",IMG("u01-c-water")],["Gardener",IMG("u01-c-gardener")]],["Soil","Sun","Water"]),
      connect("u1-c-shore","Connect the seashore to the animals that might live there.",{img:IMG("u01-c-seashore"),label:"Seashore"},[["Crab",IMG("u01-c-crab")],["Goat",IMG("u01-c-goat")],["Fish",IMG("u01-c-fish")],["Rabbit",IMG("u01-c-rabbit")],["Earthworm",IMG("u01-c-earthworm")]],["Crab","Fish"])
    ],"The plant needs soil, the Sun and water. Fish and crabs might live on the seashore; goats, rabbits and earthworms do not."),
    sci("New words · Pictures","What is it? Write the word.",[
      pic(word("u1-nw-desert","Look at the photo. This very dry place is a ___.","desert"),IMG("u01-nw-desert")),
      pic(word("u1-nw-quarry","People dig rock at the Earth’s surface here. It is a ___.","quarry"),IMG("u01-quarry")),
      pic(word("u1-nw-eggs","What did the children find on the leaf?","eggs",["egg"]),IMG("u01-eggs")),
      pic(word("u1-nw-snail","What animal is it?","snail"),IMG("u01-snail")),
      pic(word("u1-nw-granite","This rock is very strong. What is it?","granite"),IMG("u01-granite")),
      pic(word("u1-nw-cactus","What plant is it? It needs very little water.","cactus"),IMG("u01-cactus")),
      pic(word("u1-nw-recycle","This sign means that we can ___ materials.","recycle"),IMG("u01-recycle-sign"))
    ],"desert · quarry · eggs · snail · granite · cactus · recycle"),
    sci("New words · Glossary","Read the meaning from the Glossary. Write the word.",[
      word("u1-nw-habitat",`___: ${D.habitat}.`,"habitat"),
      word("u1-nw-pollution",`___: ${D.pollution}.`,"pollution"),
      word("u1-nw-gravel",`___: ${D.gravel}.`,"gravel"),
      word("u1-nw-litter",`___: ${D.litter}.`,"litter")
    ],"habitat · pollution · gravel · litter"),
    sci("New words · Sentences","Write sentences from the book.",[
      order("u1-nw-o1","tank / This / a / is / habitat / fish / for","This tank is a habitat for fish"),
      order("u1-nw-o2","is / Pollution / for / bad / animals / plants / and","Pollution is bad for animals and plants"),
      sentence("u1-nw-s1","Write a sentence: what does a plant need in its habitat? Use the word “water”.","A plant needs water.",["water"])
    ],"This tank is a habitat for fish. · Pollution is bad for animals and plants. · A plant needs water (and light, soil and air).")
  );
  U1.push(
    sci("Cambridge practice · Vocabulary Write","Write each key word two times. 1st try: look and copy. 2nd try: listen and write it again. Then listen and write.",[
      copy("u1-cp-w1a","habitat",IMG("u01-two-habitats")),
      again("u1-cp-w1b","habitat",[]),
      copy("u1-cp-w2a","quarry",IMG("u01-quarry")),
      again("u1-cp-w2b","quarry",[]),
      copy("u1-cp-w3a","pollution",IMG("u01-beach-pollution")),
      again("u1-cp-w3b","pollution",[]),
      listen("u1-cp-l1","litter",[]),
      listen("u1-cp-l2","recycle",[])
    ],"Key words: habitat · quarry · pollution · litter · recycle."),
    sci("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("u1-cp-match","Look and match the rocks.",[{img:IMG("u01-granite")},{img:IMG("u01-chalk")},{img:IMG("u01-marble")},{img:IMG("u01-slate")}],["slate","marble","granite","chalk"],["granite","chalk","marble","slate"],{icon:"🔗"})
    ],"granite – strong · chalk – soft and white · marble – made into shapes · slate – waterproof (roofs)."),
    sci("Cambridge practice · Listen and fill in the blanks","Habitats (Learner's Book page 3). Listen, then choose a word from the box for each gap.",[
      fill("u1-cp-g1","We call this place the living thing’s ___.","habitat","📝"),
      fill("u1-cp-g2","This plant’s habitat is a ___. The wall is its home.","wall","📝"),
      fill("u1-cp-g3","This eagle’s habitat is around forests and ___.","lakes","📝"),
      fill("u1-cp-g4","It needs food, water, air and a ___.","home","📝")
    ],"habitat · wall · lakes · home",{say:"Each living thing needs a place to live. We call this place the living thing’s habitat. A habitat gives the living thing everything it needs to live. This plant’s habitat is a wall. The wall is its home. This eagle’s habitat is around forests and lakes. It needs food, water, air and a home.",wordBank:["habitat","wall","lakes","home","soil","river"]})
  );
  registerQuiz({...BASE,id:"cam-s2-sc-u1",title:"Unit 1 · Environments and habitats",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 1 · Learner's Book pp. 2–35 · Workbook pp. 2–18",
      groups:groupsOf([["Habitats","1.1 · habitat, environment, model habitats",3],["Plants in different habitats","1.2 · desert, crack, rice, pond weed, cactus",2],["Animals in different habitats","1.3 · clues, eggs, snails, insect hotel",3],["Rocks and the environment","1.4 · properties, testing, digging",4],["Caring for our environment","1.5 · pollution, recycle, nature reserve",2],["Check your progress","Unit 1 review",1],["Workbook","1.1 – 1.5",4],["Project","Our school’s outdoor environment",1],["Think deeper","why, how, the book’s tables",3],["Connect","habitats",1],["New words","pictures, Glossary, sentences",3],["Cambridge practice","write, listen, match",3]]),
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
        ],"desert · quarry · eggs · snail · granite · cactus · recycle · gravel · litter"),
        {id:"u1-habitats",title:"Habitats",byline:"Learner's Book 1.1 · page 3",mode:"reference",say:true,images:[IMG("u01-habitats-page")],
          text:"Each living thing needs a place to live.\nWe call this place the living thing’s habitat.\nA habitat gives the living thing everything it needs to live.\nThis plant’s habitat is a wall. The wall is its home.\nThe plant has everything it needs to live.\nIt needs, light, water, soil and air.\nIt has a very small habitat.\nThis eagle’s habitat is around forests and lakes. Here, the eagle finds everything it needs to live.\nIt needs food, water, air and a home.\nIt has a very large habitat."},
        {id:"u1-local",title:"Your local environment",byline:"Learner's Book 1.1 · page 4",mode:"reference",say:true,images:[IMG("u01-local-environment")],
          text:"Your local environment has different habitats for different animals and plants.\nWhat living things and their habitats are in this picture?\nPlants grow in a habitat but they cannot move from place to place.\nAnimals can move in their habitat.\nA spider’s habitat can be in a tree. A tree’s habitat can be part of a garden. A lizard’s habitat can be a rocky place."},
        {id:"u1-rocks",title:"Learning more about rocks",byline:"Learner's Book 1.4 · Think like a scientist 1 and 2 · pages 22–23",mode:"reference",say:true,images:[IMG("u01-limestone-table"),IMG("u01-absorb-test")],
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
  U2.push(
    sci("Think deeper · Forces and shape","Explain, read the table and predict (Learner's Book 2.1–2.2 · Workbook 2.2).",[
      choice("u2-td-safe","Why must you not launch your rocket towards people?",["It could hit and hurt them.","It will not fly.","It will get wet."],"It could hit and hurt them.","⚠️"),
      choice("u2-td-fair","To compare a small push and a big push fairly, what should stay the same?",["the same rocket, launched from the floor each time","a different rocket each time","a different place each time"],"the same rocket, launched from the floor each time","⚖️"),
      pic(choice("u2-td-lola","Put Lola’s results in order. With 3 books, how many sticky notes long was the rubber band?",["4","3","1"],"4","📚"),IMG("u02-lola")),
      choice("u2-td-onebook","Why is it a good idea to add one book each time?",["Each change is the same, so it is easy to see a pattern.","It is quicker to add all the books at once.","Books are heavy."],"Each change is the same, so it is easy to see a pattern.","➕"),
      pic(choice("u2-td-clay","The ball of clay is dropped from 2, 4, 6 and 8 bricks. Use the pattern to predict what happens from 10 bricks.",["It will squash even flatter.","It will not change shape.","It will bounce back up."],"It will squash even flatter.","🧱"),IMG("u02-clay-drop")),
      pic(choice("u2-td-max5","Max’s table: how long was the clay after 5 rolls?",["2 paperclips","4 paperclips","7 paperclips"],"2 paperclips","📎"),IMG("u02-wb-max-table"))
    ],"A rocket could hurt people. Keep everything the same except the push. Lola: 3 books → 4 sticky notes. Adding one book each time makes the pattern easy to see. Higher drop → flatter clay. Max: 5 rolls → 2 paperclips."),
    sci("Think deeper · Speed and direction","Fix, apply and explain (Learner's Book 2.3–2.4 · Workbook 2.4).",[
      choice("u2-td-fix","Fix the wrong sentence: “To go slower on a bike you push on the pedals.”",["To go slower you pull on the brakes.","To go slower you push harder on the pedals.","To go slower you stand up."],"To go slower you pull on the brakes.","✏️"),
      choice("u2-td-bowl","How would you make a bowling ball go fast?",["give it a big push","give it a very small push","blow on it gently"],"give it a big push","🎳"),
      choice("u2-td-blow","How can Sofia and Marcus make the ball go faster without touching it?",["blow behind the ball, in the direction it is moving","blow at the front of the ball","stop blowing"],"blow behind the ball, in the direction it is moving","🌬️"),
      select("u2-td-slower","A smaller push will make an object move ___.",["faster","slower"],"slower","🐢"),
      pic(choice("u2-td-paperC","Which paper falls straight down and does not turn until it hits the floor?",["C","A","B"],"C","📄"),IMG("u02-wb-paper-drop")),
      choice("u2-td-diagram","You want to show your prediction of where a pushed ball will go. What should you draw?",["a diagram with labels and arrows","a picture with lots of colours and no arrows","nothing"],"a diagram with labels and arrows","✏️")
    ],"Pull the brakes to go slower. A big push makes a bowling ball fast. Blowing behind the ball pushes it faster. A smaller push makes things slower. C (screwed-up paper) does not turn. A diagram shows the important things with labels and arrows."),
    sci("Connect · Big and small forces","Draw lines to connect the pictures (Workbook page 20 · Learner's Book page 39).",[
      connect("u2-c-big","Connect “big force” to the pictures that need a big force.",{img:IMG("u02-big-rock"),label:"Big force"},[["Elephant",IMG("u02-wb-elephant")],["Ant",IMG("u02-wb-ant")],["Train",IMG("u02-wb-train")],["Scissors",IMG("u02-wb-scissors")]],["Elephant","Train"]),
      connect("u2-c-small","Connect “small force” to the pictures that need only a small force.",{img:IMG("u02-c-small-pull"),label:"Small force"},[["Ant",IMG("u02-wb-ant")],["Elephant",IMG("u02-wb-elephant")],["Scissors",IMG("u02-wb-scissors")],["Train",IMG("u02-wb-train")]],["Ant","Scissors"])
    ],"Big force: the elephant pushing a log and the train. Small force: the ant pushing a leaf and moving scissors."),
    sci("New words · Pictures","What is it? Write the word.",[
      pic(word("u2-nw-push","What is the girl doing to the bike?","push",["pushing","pushes"]),IMG("u02-girl-pushing")),
      pic(word("u2-nw-pull","What are the boys doing to the ball?","pull",["pulling","pulls"]),IMG("u02-boys-pulling")),
      pic(word("u2-nw-rocket","What has Zara made?","rocket"),IMG("u02-nw-rocket"))
    ],"push · pull · rocket"),
    sci("New words · Glossary","Read the meaning from the Glossary. Write the word.",[
      word("u2-nw-force",`___: ${F.force}.`,"force"),
      word("u2-nw-speed",`___: ${F.speed}.`,"speed"),
      word("u2-nw-brakes",`___: ${F.brakes}.`,"brakes"),
      word("u2-nw-pedals",`___: ${F.pedals}.`,"pedals"),
      word("u2-nw-direction",`___: ${F.direction}.`,"direction"),
      word("u2-nw-pattern",`___: ${F.pattern}.`,"pattern"),
      word("u2-nw-stretch",`___: ${F.stretch}.`,"stretch")
    ],"force · speed · brakes · pedals · direction · pattern · stretch"),
    sci("New words · Sentences","Write sentences from the book.",[
      order("u2-nw-o1","Pushes / forces / and / are / pulls","Pushes and pulls are forces"),
      order("u2-nw-o2","is / A / force / push / a / away / you / from","A push is a force away from you"),
      sentence("u2-nw-s1","Write a sentence: how do you go faster on a bike? Use the words “push” and “pedals”.","Push on the pedals.",["push","pedals"])
    ],"Pushes and pulls are forces. · A push is a force away from you. · To go faster you push on the pedals.")
  );
  U2.push(
    sci("Cambridge practice · Vocabulary Write","Write each key word two times. 1st try: look and copy. 2nd try: listen and write it again. Then listen and write.",[
      copy("u2-cp-w1a","push",IMG("u02-girl-pushing")),
      again("u2-cp-w1b","push",["pushing"]),
      copy("u2-cp-w2a","pull",IMG("u02-boys-pulling")),
      again("u2-cp-w2b","pull",["pulling"]),
      copy("u2-cp-w3a","rocket",IMG("u02-nw-rocket")),
      again("u2-cp-w3b","rocket",[]),
      listen("u2-cp-l1","force",[]),
      listen("u2-cp-l2","direction",[])
    ],"Key words: push · pull · rocket · force · direction."),
    sci("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("u2-cp-match","Look and match.",[{img:IMG("u02-girl-pushing")},{img:IMG("u02-boys-pulling")},{img:IMG("u02-nw-rocket")},{img:IMG("u02-boat")}],["rocket","turn","pull","push"],["push","pull","rocket","turn"],{icon:"🔗"})
    ],"The girl is pushing · the boys are pulling · Zara’s rocket · the boat pushes the water to turn."),
    sci("Cambridge practice · Listen and fill in the blanks","Changing speed (Learner's Book page 47). Listen, then choose a word from the box for each gap.",[
      fill("u2-cp-g1","To go faster on a bike you push on the ___.","pedals","📝"),
      fill("u2-cp-g2","To go slower you pull on the ___.","brakes","📝"),
      fill("u2-cp-g3","Going faster is called speeding ___.","up","📝"),
      fill("u2-cp-g4","Your ___ is how fast you are moving.","speed","📝")
    ],"pedals · brakes · up · speed",{say:"To go faster on a bike you push on the pedals. To go slower you pull on the brakes. Going faster is called speeding up. Going slower is called slowing down. Your speed is how fast you are moving.",wordBank:["pedals","brakes","up","speed","down","force"]})
  );
  registerQuiz({...BASE,id:"cam-s2-sc-u2",title:"Unit 2 · Forces and movement",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 2 · Learner's Book pp. 36–58 · Workbook pp. 19–28",
      groups:groupsOf([["Forces around us","2.1 · push, pull, big and small forces, rocket",4],["Changing shape","2.2 · clay, rubber bands, patterns",2],["Changing speed","2.3 · pedals, brakes, blow the ball",2],["Changing direction","2.4 · turn, diagrams",1],["Project","How people use forces",1],["Check your progress","Unit 2 review",1],["Workbook","2.1 – 2.4",4],["Think deeper","explain, predict, fix",2],["Connect","big and small forces",1],["New words","pictures, Glossary, sentences",3],["Cambridge practice","write, listen, match",3]]),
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
        ],"push · pull · rocket · force · speed · brakes · pedals · direction · pattern · stretch"),
        {id:"u2-forces",title:"Pushes and pulls are forces",byline:"Learner's Book 2.1 · page 37",mode:"reference",say:true,images:[IMG("u02-push-pull")],
          text:"Pushes and pulls are forces.\nA push is a force away from you.\nA pull is a force towards you.\nThis girl is pushing. These boys are pulling.\nForces can make things move and they can make things stop.\nThis man uses a push to stop the ball."},
        {id:"u2-rocket",title:"Make a paper rocket launcher",byline:"Learner's Book 2.1 · Think like a scientist · page 40",mode:"reference",say:true,images:[IMG("u02-rocket")],
          text:"Zara has made a rocket. She can launch it by squashing the bottle with a push.\nMake your own paper rocket. Look at the pictures to see what to do.\nUse a small push to launch your rocket. Then use a big push.\nLaunch your rocket from the floor.\nPredict how high the rocket will go each time.\nRemember to work safely. Do not launch your rocket towards people."},
        {id:"u2-caretaker",title:"Project: How people use forces",byline:"Learner's Book · page 56",mode:"reference",say:true,images:[IMG("u02-caretaker")],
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
  U3.push(
    sci("Think deeper · Materials and properties","Classify, apply and explain (Learner's Book 3.1–3.4 · Workbook 3.3).",[
      choice("u3-td-odd","Odd one out: which is NOT a natural material?",["plastic","wood","sand","rock"],"plastic","🔎"),
      choice("u3-td-cotton","Is cotton a natural or a made material? Why?",["Natural – it grows on a plant.","Made – it comes from oil.","Made – it is dug from a mine."],"Natural – it grows on a plant.","👕"),
      pic(choice("u3-td-glassbottle","Where should the glass bottle go in the Venn diagram? (Glass is shiny but not flexible.)",["in the circle labelled ‘shiny’","in the circle labelled ‘flexible’","in both circles"],"in the circle labelled ‘shiny’","🍾"),IMG("u03-venn")),
      select("u3-td-tshirt","A t-shirt can be made of fabric because fabric is ___.",["hard","soft","rigid"],"soft","👚"),
      select("u3-td-chair","A chair can be made of wood because wood is ___.",["soft","strong","flexible"],"strong","🪑"),
      choice("u3-td-umbrella","A drop of water soaks into a fabric. Is it a good fabric for an umbrella?",["No – it is absorbent, not waterproof.","Yes – because it is absorbent.","Yes – all fabrics are waterproof."],"No – it is absorbent, not waterproof.","☂️")
    ],"Plastic is made from oil; wood, sand and rock are natural. Cotton grows on a plant. The glass bottle is shiny, not flexible. Fabric is soft; wood is strong. An umbrella must be waterproof."),
    sci("Think deeper · Testing and changing materials","Read the table, fair test, cause and effect (Learner's Book 3.4–3.5 · Workbook 3.4).",[
      pic(choice("u3-td-diffbricks","Ben’s results: how many more bricks did Ben need for the thin plastic ruler than for the wooden ruler?",["5","2","7"],"5","📏"),IMG("u03-wb-ben-results")),
      choice("u3-td-thick","Two of Ben’s rulers were plastic. Why did they not bend by the same amount?",["One was thin and one was thick.","One was wet.","One was made of wood."],"One was thin and one was thick.","📏"),
      pic(choice("u3-td-fair","Zara and Marcus test which cushion is the softest. To make it a fair test, what must be the same for every cushion?",["the same rock","a different rock each time","a different ruler each time"],"the same rock","⚖️"),IMG("u03-cushions-graph")),
      choice("u3-td-reverse","Which change can be changed back?",["melting chocolate","heating liquid egg","toasting bread","burning wood"],"melting chocolate","🍫"),
      choice("u3-td-shape","Why does the cake keep its shape after it is heated in the oven?",["The heated egg becomes a new solid material that holds the other materials together.","The chocolate melts.","The flour turns into a liquid."],"The heated egg becomes a new solid material that holds the other materials together.","🎂"),
      choice("u3-td-fixegg","Fix the wrong sentence: “When we heat liquid egg, we can change it back into liquid egg.”",["The new solid material cannot be changed back into liquid egg.","Liquid egg turns into chocolate.","Heating does not change egg."],"The new solid material cannot be changed back into liquid egg.","✏️")
    ],"Thin plastic 7 − wooden 2 = 5 bricks. The rulers had different thickness. Use the same rock on every cushion. Melted chocolate can become solid again; egg, toast and burnt wood cannot change back. The heated egg holds the cake together."),
    sci("Connect · Materials","Draw lines to connect the pictures (Learner's Book pages 60–61 and 71 · Workbook page 35).",[
      connect("u3-c-natural","Connect “natural materials” to the materials that come from the world around us.",{img:IMG("u03-rubber-tree"),label:"Natural materials"},[["Wood",IMG("u03-wood")],["Paper",IMG("u03-paper-made")],["Sand",IMG("u03-sand")],["Glass",IMG("u03-glass-made")],["Rock",IMG("u03-rock")],["Plastic",IMG("u03-plastic-made")]],["Wood","Sand","Rock"]),
      connect("u3-c-metal","Connect metal to the objects that are made of metal.",{img:IMG("u03-metal"),label:"Metal"},[["Knives, forks and spoons",IMG("u03-c-cutlery")],["Chairs",IMG("u03-c-chairs")],["Bridge",IMG("u03-c-bridge")],["Cups",IMG("u03-c-cups")],["Window",IMG("u03-c-window")],["Balloon",IMG("u03-c-balloon")]],["Knives, forks and spoons","Bridge"])
    ],"Natural: wood, sand, rock (paper, glass and plastic are made). Metal: knives, forks and spoons, and the bridge. The chairs are wood, the cups are plastic, the window is glass and the balloon is rubber."),
    sci("New words · Pictures","What is it? Write the word.",[
      pic(word("u3-nw-wood","What natural material is it?","wood"),IMG("u03-wood")),
      pic(word("u3-nw-sand","What natural material is it?","sand"),IMG("u03-sand")),
      pic(word("u3-nw-rock","What natural material is it?","rock"),IMG("u03-rock")),
      pic(word("u3-nw-oil","This machine gets a natural material from underground. What is it?","oil"),IMG("u03-oil")),
      pic(word("u3-nw-rubber","This woman is getting a material from a tree. What is it?","rubber"),IMG("u03-rubber-tree")),
      pic(word("u3-nw-glass","These bottles are made from sand. What material are they?","glass"),IMG("u03-glass-made"))
    ],"wood · sand · rock · oil · rubber · glass"),
    sci("New words · Glossary","Read the meaning from the Glossary. Write the word.",[
      word("u3-nw-transparent",`___: ${G.transparent}.`,"transparent"),
      word("u3-nw-flexible",`___: ${G.flexible}.`,"flexible"),
      word("u3-nw-absorbent",`___: ${G.absorbent}.`,"absorbent"),
      word("u3-nw-waterproof",`___: ${G.waterproof}.`,"waterproof"),
      word("u3-nw-melt",`___: ${G.melt}.`,"melt"),
      word("u3-nw-mixture",`___: ${G.mixture}.`,"mixture")
    ],"transparent · flexible · absorbent · waterproof · melt · mixture"),
    sci("New words · Sentences","Write sentences from the book.",[
      order("u3-nw-o1","made / Glass / is / sand / from","Glass is made from sand"),
      sentence("u3-nw-s1","Write a sentence about plastic. Use the word “waterproof”.","Plastic is waterproof.",["plastic","waterproof"])
    ],"Glass is made from sand. · Plastic is waterproof.")
  );
  U3.push(
    sci("Cambridge practice · Vocabulary Write","Write each key word two times. 1st try: look and copy. 2nd try: listen and write it again. Then listen and write.",[
      copy("u3-cp-w1a","wood",IMG("u03-wood")),
      again("u3-cp-w1b","wood",[]),
      copy("u3-cp-w2a","glass",IMG("u03-glass-made")),
      again("u3-cp-w2b","glass",[]),
      copy("u3-cp-w3a","rubber",IMG("u03-rubber-tree")),
      again("u3-cp-w3b","rubber",[]),
      listen("u3-cp-l1","transparent",[]),
      listen("u3-cp-l2","waterproof",[])
    ],"Key words: wood · glass · rubber · transparent · waterproof."),
    sci("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("u3-cp-match","Look and match the natural materials.",[{img:IMG("u03-wood")},{img:IMG("u03-sand")},{img:IMG("u03-rock")},{img:IMG("u03-oil")}],["oil","rock","wood","sand"],["wood","sand","rock","oil"],{icon:"🔗"})
    ],"wood · sand · rock · oil – all natural materials."),
    sci("Cambridge practice · Listen and fill in the blanks","Natural and made materials (Learner's Book pages 61 and 70). Listen, then choose a word from the box for each gap.",[
      fill("u3-cp-g1","Paper is made from ___.","wood","📝"),
      fill("u3-cp-g2","Glass is made from ___.","sand","📝"),
      fill("u3-cp-g3","Plastic is made from ___.","oil","📝"),
      fill("u3-cp-g4","Glass is good for a window because it is ___.","transparent","📝")
    ],"wood · sand · oil · transparent",{say:"Paper is made from wood. Glass is made from sand. Plastic is made from oil. Glass is good for a window because it is transparent.",wordBank:["wood","sand","oil","transparent","rock","water"]})
  );
  registerQuiz({...BASE,id:"cam-s2-sc-u3",title:"Unit 3 · Getting materials right",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 3 · Learner's Book pp. 59–87 · Workbook pp. 29–43",
      groups:groupsOf([["Natural and made materials","3.1 · rubber, oil, paper, glass, plastic, cotton",3],["Properties of materials","3.2 · flexible, waterproof, Venn diagram",3],["Using the right material","3.3 · transparent, sensible and silly",1],["Testing materials","3.4 · block graph, umbrella fabric",1],["Changing materials","3.5 · cake, melt, toast",2],["Project","Materials can damage the Earth",1],["Check your progress","Unit 3 review",1],["Workbook","3.1 – 3.5",1],["Think deeper","classify, fair test, changes",2],["Connect","materials",1],["New words","pictures, Glossary, sentences",3],["Cambridge practice","write, listen, match",3]]),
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
        ],"wood · sand · rock · oil · rubber · glass · waterproof"),
        {id:"u3-cotton",title:"Finding out where materials come from",byline:"Learner's Book 3.1 · Think like a scientist · page 62",mode:"reference",say:true,images:[IMG("u03-cotton-chain")],
          text:"Cotton is a fabric used to make many clothes.\nWhere does cotton come from?\nCotton grows on a plant. It is made into fabric in a factory. It is used to make clothes.\nUse a book, website or video to find out where other materials come from."},
        {id:"u3-useful",title:"Using the right material",byline:"Learner's Book 3.3 · pages 71–72",mode:"reference",say:true,images:[IMG("u03-wood-plastic-metal"),IMG("u03-sam-chair")],
          text:"Wood is hard and strong. We can make wood into chairs and tables.\nPlastic is waterproof and comes in many colours. We can make plastic into cups and bottles.\nMetal is strong and can be sharp. We make metal into knives, forks and spoons.\nMetal is a sensible material for a bike because of the properties of metal.\nRubber is a silly material for a bike."},
        {id:"u3-cake",title:"Making a cake",byline:"Learner's Book 3.5 · pages 79–80",mode:"reference",say:true,images:[IMG("u03-cake-1"),IMG("u03-cake-2")],
          text:"Arun is making a cake. He has some solid materials: flour, sugar, butter and chocolate. He breaks some eggs. These are a liquid.\nHe changes these materials to make the cake.\nFirst, he makes a mixture of three different materials. He mixes the sugar and butter together, then adds the eggs.\nNext, he makes the chocolate melt by making it hot. The solid chocolate changes into liquid chocolate.\nThen he adds the liquid chocolate and the flour to his mixture.\nNow he heats the mixture in the oven. The heat makes the liquid egg change into a new solid material. This new material holds the other materials together so the cake can keep its shape."},
        {id:"u3-bread",title:"Observing toast",byline:"Learner's Book 3.5 · Think like a scientist 1 · page 81",mode:"reference",say:true,images:[IMG("u03-bread-diagram")],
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
  U4.push(
    sci("Think deeper · Animals and growing","Classify, compare and read graphs (Learner's Book 4.1–4.3 · Workbook 4.2).",[
      pic(choice("u4-td-parrot","Is a parrot a mammal or a bird? Why?",["a bird – it has feathers","a mammal – it has fur","a mammal – it has two legs"],"a bird – it has feathers","🦜"),IMG("u04-parrots")),
      choice("u4-td-odd","Odd one out: which animal is NOT a mammal?",["penguin","giraffe","zebra","elephant"],"penguin","🐧"),
      pic(choice("u4-td-calf","The calf looks very similar to the adult elephant. How is it different?",["It is smaller.","It has no trunk.","It has feathers."],"It is smaller.","🐘"),IMG("u04-elephant-calf")),
      pic(choice("u4-td-adult30","Sofia’s pictogram: how many bottles tall was the adult aged 30?",["7","6","4"],"7","🍼"),IMG("u04-pictogram")),
      pic(choice("u4-td-more","How many more bottles tall was the child aged 10 than the toddler aged 5?",["2","1","6"],"2","➕"),IMG("u04-pictogram")),
      pic(select("u4-td-legs","As the baby deer grows, does its number of legs change or stay the same?",["changes","stays the same"],"stays the same","🦌"),IMG("u04-wb-deer")),
      pic(select("u4-td-antlers","Do its antlers change or stay the same?",["changes","stays the same"],"changes","🦌"),IMG("u04-wb-deer")),
      pic(choice("u4-td-cat","Why does Sam’s cat stop growing bigger after 10 months?",["It is fully grown – it is an adult.","It is ill.","It eats too much."],"It is fully grown – it is an adult.","🐈"),IMG("u04-wb-cat-graph")),
      choice("u4-td-identical","Why do you look similar to your parents but not identical?",["You inherit some characteristics from one parent and some from the other.","You eat the same food.","You live in the same house."],"You inherit some characteristics from one parent and some from the other.","👪")
    ],"A parrot has feathers, so it is a bird; a penguin is a bird too. The calf is smaller and will grow bigger. Pictogram: adult 7, child 6, toddler 4 bottles. The deer keeps four legs; its antlers change. The cat is fully grown at 10 months. We inherit some characteristics from each parent."),
    sci("Think deeper · Keeping healthy and teeth","Fix, explain and predict (Learner's Book 4.4–4.5 · Workbook 4.1).",[
      choice("u4-td-fix","Fix the wrong idea: “Eat chocolate. Sugar gives you energy.”",["Eat only a little chocolate; eat lots of fruit and vegetables.","Eat lots of chocolate every day.","Never eat any food."],"Eat only a little chocolate; eat lots of fruit and vegetables.","✏️"),
      choice("u4-td-wash","Why is it good to wash your hands before eating?",["to stop germs getting into your body","to make your hands warm","to make the food taste good"],"to stop germs getting into your body","🧼"),
      choice("u4-td-sweat","Why do we need to wash after exercising?",["Exercising makes us sweat.","Exercise makes us hungry.","Exercise makes our teeth dirty."],"Exercising makes us sweat.","🚿"),
      choice("u4-td-chew","Which teeth do you use for chewing and grinding food?",["molars","incisors","canines"],"molars","🦷"),
      pic(choice("u4-td-egg","Predict: after seven days, which egg shell will be damaged more?",["the egg shell in the sugary drink","the egg shell in water"],"the egg shell in the sugary drink","🥚"),IMG("u04-egg-shell")),
      pic(choice("u4-td-grey","Arun’s block chart: how many more brown animals did he find than grey animals?",["1","2","4"],"1","🟫"),IMG("u04-wb-arun-colours"))
    ],"Chocolate is in the “eat a little” group. Washing hands stops germs. Exercise makes us sweat, so we wash. Molars chew and grind. Sugar is bad for teeth, so the egg shell in the sugary drink is damaged more. Brown 4 − grey 3 = 1."),
    sci("Connect · Teeth and mammals","Draw lines to connect the pictures (Learner's Book pages 89–90, 113 and 120–122 · Workbook page 54).",[
      connect("u4-c-teeth","Connect Zara’s teeth to the things that help her to look after her teeth.",{img:IMG("u04-c-zara"),label:"Healthy teeth"},[["Toothbrush",IMG("u04-c-toothbrush")],["Chocolate",IMG("u04-c-chocolate")],["Dentist",IMG("u04-dentist")],["Milk",IMG("u04-c-milk")],["Cheese",IMG("u04-c-cheese")]],["Toothbrush","Dentist","Milk","Cheese"]),
      connect("u4-c-mammals","Connect “mammals” to the animals that are mammals (they have hair or fur).",{img:IMG("u04-elephant-calf"),label:"Mammals"},[["Tiger",IMG("u04-tigers")],["Hen",IMG("u04-c-hen")],["Sheep",IMG("u04-sheep")],["Frog",IMG("u04-c-frog")],["Goat",IMG("u04-c-goat")],["Parrots",IMG("u04-parrots")]],["Tiger","Sheep","Goat"])
    ],"Teeth: brush them, go to the dentist, and eat milk and dairy foods like cheese (calcium); eat very little sugary food like chocolate. Mammals: tiger, sheep, goat. The hen and parrots are birds; the frog is not a mammal."),
    sci("New words · Pictures","What is it? Write the word.",[
      pic(word("u4-nw-feather","Birds have these. What is it?","feather",["feathers"]),IMG("u04-nw-feather")),
      pic(word("u4-nw-calf","A young elephant is called a ___.","calf"),IMG("u04-elephant-calf")),
      pic(word("u4-nw-chick","A young penguin is called a ___.","chick"),IMG("u04-penguin-chick")),
      pic(word("u4-nw-twins","These two children look the same. They are identical ___.","twins"),IMG("u04-fingerprint-twins")),
      pic(word("u4-nw-fingerprint","This is the pattern of lines in the skin of your finger. What is it?","fingerprint"),IMG("u04-nw-fingerprint")),
      pic(word("u4-nw-molar","This wide, bumpy tooth chews and grinds food. What is it?","molar",["molars"]),IMG("u04-molar")),
      pic(word("u4-nw-canine","This pointed tooth grips and tears food. What is it?","canine",["canines"]),IMG("u04-canine")),
      pic(word("u4-nw-dentist","This person looks after people’s teeth. Who is she?","dentist"),IMG("u04-dentist"))
    ],"feather · calf · chick · twins · fingerprint · molar · canine · dentist"),
    sci("New words · Glossary","Read the meaning from the Glossary. Write the word.",[
      word("u4-nw-mammal",`___: ${H.mammal}.`,"mammal"),
      word("u4-nw-germs",`___: ${H.germs}.`,"germs"),
      word("u4-nw-diet",`___: ${H.diet}.`,"diet"),
      word("u4-nw-identical",`___: ${H.identical}.`,"identical")
    ],"mammal · germs · diet · identical"),
    sci("New words · Sentences","Write sentences from the book.",[
      order("u4-nw-o1","heart / Your / a / is / muscle","Your heart is a muscle"),
      sentence("u4-nw-s1","Write a sentence: how can you look after your teeth? Use the words “brush” and “teeth”.","Brush your teeth twice every day.",["brush","teeth"])
    ],"Your heart is a muscle. · Brush your teeth twice every day for two minutes.")
  );
  U4.push(
    sci("Cambridge practice · Vocabulary Write","Write each key word two times. 1st try: look and copy. 2nd try: listen and write it again. Then listen and write.",[
      copy("u4-cp-w1a","calf",IMG("u04-elephant-calf")),
      again("u4-cp-w1b","calf",[]),
      copy("u4-cp-w2a","chick",IMG("u04-penguin-chick")),
      again("u4-cp-w2b","chick",[]),
      copy("u4-cp-w3a","molar",IMG("u04-molar")),
      again("u4-cp-w3b","molar",["molars"]),
      listen("u4-cp-l1","mammal",[]),
      listen("u4-cp-l2","germs",[])
    ],"Key words: calf · chick · molar · mammal · germs."),
    sci("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("u4-cp-match","Look and match.",[{img:IMG("u04-incisor")},{img:IMG("u04-canine")},{img:IMG("u04-molar")},{img:IMG("u04-dentist")}],["dentist","molar","incisor","canine"],["incisor","canine","molar","dentist"],{icon:"🔗"})
    ],"incisor – biting · canine – gripping and tearing · molar – chewing and grinding · a dentist looks after teeth."),
    sci("Cambridge practice · Listen and fill in the blanks","Types of teeth (Learner's Book page 115). Listen, then choose a word from the box for each gap.",[
      fill("u4-cp-g1","Incisors are for ___ food.","biting","📝"),
      fill("u4-cp-g2","Canines are for gripping and ___ food.","tearing","📝"),
      fill("u4-cp-g3","Molars are for chewing and ___ food.","grinding","📝"),
      fill("u4-cp-g4","Adults have ___ teeth.","32","📝")
    ],"biting · tearing · grinding · 32",{say:"Incisors are for biting food. Canines are for gripping and tearing food. Molars are for chewing and grinding food. Children have 20 baby teeth. Adults have 32 teeth.",wordBank:["biting","tearing","grinding","32","20","roots"]})
  );
  registerQuiz({...BASE,id:"cam-s2-sc-u4",title:"Unit 4 · Humans and animals grow",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 4 · Learner's Book pp. 88–122 · Workbook pp. 44–58",
      groups:groupsOf([["Comparing animals","4.1 · mammals, birds, block graphs",2],["Growing","4.2 · young, adults, pictogram",2],["Inheriting characteristics","4.3 · inherit, twins, fingerprints",2],["Keeping healthy","4.4 · food triangle, germs, exercise",2],["Teeth","4.5 · incisors, canines, molars",2],["Project","People who use science",1],["Check your progress","Unit 4 review",1],["Workbook","4.1 – 4.5",1],["Think deeper","classify, graphs, health",2],["Connect","teeth and mammals",1],["New words","pictures, Glossary, sentences",3],["Cambridge practice","write, listen, match",3]]),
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
        ],"feather · fingerprint · twins · molar · canine · dentist · identical"),
        {id:"u4-teeth",title:"Types of teeth",byline:"Learner's Book 4.5 · pages 113 and 115",mode:"reference",say:true,images:[IMG("u04-mouth"),IMG("u04-toothpaste")],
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
  U5.push(
    sci("Think deeper · Light and dark","Classify, predict and read the table (Learner's Book 5.1–5.2 · Workbook 5.2).",[
      choice("u5-td-odd","Odd one out: which is NOT a light source?",["a mirror","a candle flame","the Sun","a TV"],"a mirror","🪞"),
      choice("u5-td-predict","Predict: you put a dark-coloured object in the dark box. Will it be easy or hard to see?",["hard to see","easy to see"],"hard to see","📦"),
      pic(choice("u5-td-lid","Read the table: the lid is open a little. What did they write for the red brick?",["I can see","hard to see","easy to see the brick"],"I can see","🧱"),IMG("u05-lid-table")),
      choice("u5-td-reflective","Why do people who work at night wear clothes which reflect light?",["so that they can be seen","so that they can see in the dark","to keep them warm"],"so that they can be seen","🦺"),
      pic(choice("u5-td-driver","The car driver can see Jalil. Why?",["Her jacket reflects the light from the car.","Her jacket is a light source.","It is daytime."],"Her jacket reflects the light from the car.","🚗"),IMG("u05-wb-jalil")),
      choice("u5-td-jan","Jan looks into the box when there is no light. Which sentence is right?",["It is too dark to see.","It is light, she can see well.","There is some light, but it is hard to see."],"It is too dark to see.","👀")
    ],"A mirror only reflects light. Dark objects are hard to see in the dark box. Lid open a little: “I can see”. Reflective clothes help people to be seen; Jalil’s jacket reflects the car’s light. With no light it is too dark to see."),
    sci("Think deeper · The Sun and shadows","Explain, fix and stay safe (Learner's Book 5.3 · Workbook 5.3 · Science skills page 171).",[
      choice("u5-td-really","The Sun appears to move across the sky. What does “appears” mean here?",["It only looks as though it moves.","It really flies around very fast.","It moves only at night."],"It only looks as though it moves.","☀️"),
      pic(choice("u5-td-8am","At 8 o’clock in the morning the Sun is low in the sky. Is the tree’s shadow long or short?",["long","short"],"long","🌳"),IMG("u05-tree-shadow")),
      pic(choice("u5-td-pencil","The pencil’s shadow is drawn every hour from 10 o’clock. At which time will the shadow be shortest?",["12 noon","10 o’clock","2 o’clock"],"12 noon","✏️"),IMG("u05-wb-pencil")),
      choice("u5-td-khusi","Khusi says: “Shadows are shorter at midday because the Sun is brighter.” Fix it.",["Shadows are shorter at midday because the Sun is high in the sky.","Shadows are shorter because the children are small.","Shadows are shorter because it is daytime."],"Shadows are shorter at midday because the Sun is high in the sky.","✉️"),
      choice("u5-td-safe","Sofia and Arun are looking at shadows. How can they stay safe?",["Never look at the Sun – it will damage your eyes.","Look straight at the Sun to find it.","Use a mirror to look at the Sun."],"Never look at the Sun – it will damage your eyes.","😎"),
      fixed("u5-td-cloud","On a cloudy day with no sunshine, is there a shadow on the sundial?",["yes","no"],"no","☁️")
    ],"The Sun only looks as though it moves. A low Sun makes long shadows; at 12 noon the Sun is highest and shadows are shortest. Shadows are short at midday because the Sun is high, not because it is brighter. Never look at the Sun. No sunshine – no shadow."),
    sci("Connect · Light sources","Draw lines to connect the pictures (Learner's Book pages 124–126 and 144).",[
      connect("u5-c-sources","Connect “light sources” to the things that make their own light.",{img:IMG("u05-fireworks"),label:"Light sources"},[["Candle",IMG("u05-candle")],["Mirror",IMG("u05-mirror")],["Sun",IMG("u05-c-sun")],["Foil",IMG("u05-foil")],["Computer screen",IMG("u05-tablet")],["Moon",IMG("u05-moon")]],["Candle","Sun","Computer screen"]),
      connect("u5-c-reflect","Connect “reflects light” to the things that reflect light but do not make light.",{img:IMG("u05-sea"),label:"Reflects light"},[["Moon",IMG("u05-moon")],["Candle",IMG("u05-candle")],["Mirror",IMG("u05-mirror")],["Sun",IMG("u05-c-sun")],["Glass",IMG("u05-c-glass")],["Foil",IMG("u05-foil")]],["Moon","Mirror","Glass","Foil"])
    ],"Light sources: candle flame, the Sun, a computer screen. They reflect light but do not make it: the Moon, a mirror, glass, foil."),
    sci("New words · Pictures","What is it? Write the word.",[
      pic(word("u5-nw-moon","It reflects light from the Sun. What is it?","Moon"),IMG("u05-moon")),
      pic(word("u5-nw-sun","Our nearest star. What is it?","Sun"),IMG("u05-c-sun")),
      pic(word("u5-nw-flashlight","An electric light that you can hold in your hand. What is it?","flashlight",["torch"]),IMG("u05-nw-flashlight")),
      pic(word("u5-nw-shadow","Look at the ground under the children. What is it?","shadow",["shadows"]),IMG("u05-wb-short-shadows")),
      pic(word("u5-nw-sundial","Its shadow tells the time. What is it?","sundial"),IMG("u05-sundial")),
      pic(word("u5-nw-mirror","It reflects light. What is it?","mirror"),IMG("u05-mirror")),
      pic(word("u5-nw-candle","This light source has a flame. What is it?","candle"),IMG("u05-candle"))
    ],"Moon · Sun · flashlight · shadow · sundial · mirror · candle"),
    sci("New words · Glossary","Read the meaning from the Glossary. Write the word.",[
      word("u5-nw-source",`___: ${K.source}.`,"light source"),
      word("u5-nw-reflect",`___: ${K.reflect}.`,"reflect"),
      word("u5-nw-dark",`___: ${K.dark}.`,"dark"),
      word("u5-nw-star",`___: ${K.star}.`,"star"),
      word("u5-nw-daylight",`___: ${K.daylight}.`,"daylight")
    ],"light source · reflect · dark · star · daylight"),
    sci("New words · Sentences","Write sentences from the book.",[
      order("u5-nw-o1","Moon / The / light / reflects / from / Sun / the","The Moon reflects light from the Sun"),
      sentence("u5-nw-s1","Write a sentence: is the Moon a light source? Use the word “not”.","The Moon is not a light source.",["moon","not"])
    ],"The Moon reflects light from the Sun. · The Moon is not a light source.")
  );
  U5.push(
    sci("Cambridge practice · Vocabulary Write","Write each key word two times. 1st try: look and copy. 2nd try: listen and write it again. Then listen and write.",[
      copy("u5-cp-w1a","Moon",IMG("u05-moon")),
      again("u5-cp-w1b","Moon",[]),
      copy("u5-cp-w2a","shadow",IMG("u05-wb-short-shadows")),
      again("u5-cp-w2b","shadow",["shadows"]),
      copy("u5-cp-w3a","sundial",IMG("u05-sundial")),
      again("u5-cp-w3b","sundial",[]),
      listen("u5-cp-l1","light source",[]),
      listen("u5-cp-l2","reflect",[])
    ],"Key words: Moon · shadow · sundial · light source · reflect."),
    sci("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("u5-cp-match","Look and match.",[{img:IMG("u05-candle")},{img:IMG("u05-mirror")},{img:IMG("u05-c-sun")},{img:IMG("u05-moon")}],["Moon","candle","Sun","mirror"],["candle","mirror","Sun","Moon"],{icon:"🔗"})
    ],"candle · mirror · Sun · Moon. The candle and the Sun make light; the mirror and the Moon reflect light."),
    sci("Cambridge practice · Listen and fill in the blanks","Light sources (Learner's Book page 124). Listen, then choose a word from the box for each gap.",[
      fill("u5-cp-g1","A light source makes ___.","light","📝"),
      fill("u5-cp-g2","At night, street ___ give us light.","lights","📝"),
      fill("u5-cp-g3","In the day time, we get most of our light from the ___.","Sun","📝"),
      fill("u5-cp-g4","The Moon ___ light from the Sun.","reflects","📝")
    ],"light · lights · Sun · reflects",{say:"A light source makes light. At night, street lights give us light. In the day time, we get most of our light from the Sun. The Moon reflects light from the Sun.",wordBank:["light","lights","Sun","reflects","Moon","shadow"]})
  );
  registerQuiz({...BASE,id:"cam-s2-sc-u5",title:"Unit 5 · Light",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 5 · Learner's Book pp. 123–145 · Workbook pp. 59–68",
      groups:groupsOf([["Light sources","5.1 · light sources, reflect, brightness",5],["Darkness","5.2 · dark, dark box, working in the dark",3],["Shadows on the move","5.3 · Sun, shadows, sundials",3],["Project","My book of light",1],["Check your progress","Unit 5 review",1],["Think deeper","light, dark, shadows",2],["Connect","light sources",1],["New words","pictures, Glossary, sentences",3],["Cambridge practice","write, listen, match",3]]),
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
        ],"Moon · Sun · flashlight · mirror · candle · daylight"),
        {id:"u5-flashlight",title:"Which flashlight is brighter?",byline:"Learner's Book 5.1 · Think like a scientist · page 128",mode:"reference",say:true,images:[IMG("u05-flashlight-test")],
          text:"Some flashlights are brighter than other flashlights.\nUse this test to see which flashlight is brightest.\nRemember, never look at very bright lights. They can hurt your eyes.\nHold sheets of paper to stop the light from the flashlight.\nThen count how many sheets are needed to stop the light.\nRecord your results on a table like this: small red flashlight – 4 sheets."},
        {id:"u5-lid",title:"How much light do I need to see?",byline:"Learner's Book 5.2 · Think like a scientist · page 135",mode:"reference",say:true,images:[IMG("u05-lid-table")],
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
  U6.push(
    sci("Think deeper · Using electricity safely","Explain, fix and read tables (Learner's Book 6.1–6.2 · Workbook 6.1–6.2).",[
      choice("u6-td-flash","Why does a flashlight use cells, not mains electricity?",["People carry it around.","It needs a power station.","It is too big to carry."],"People carry it around.","🔦"),
      choice("u6-td-cover","What would happen if mains wires did not have a plastic covering?",["You could touch the metal and get an electric shock.","The lamp would be brighter.","Nothing would happen."],"You could touch the metal and get an electric shock.","⚡"),
      choice("u6-td-water","A child says: “Water is not always dangerous near mains appliances.” Fix it.",["Keep water away – mains electricity can move through water.","Water is never dangerous.","Only hot water is dangerous."],"Keep water away – mains electricity can move through water.","💧"),
      choice("u6-td-radio","A child says: “This radio still works, it must be safe.” Why is this wrong?",["A damaged appliance can still give you an electric shock.","Radios never use electricity.","Working things are always safe."],"A damaged appliance can still give you an electric shock.","📻"),
      pic(choice("u6-td-dontknow","The survey: how many children said “don’t know” to Q1?",["3","5","7"],"3","📊"),IMG("u06-survey")),
      pic(choice("u6-td-longest","Edison’s table: which material lasted the longest?",["coconut string","cotton","wood","paper"],"coconut string","⏱️"),IMG("u06-wb-edison")),
      pic(choice("u6-td-same","Which two materials lasted the same time (8 seconds)?",["cotton and wood","hair and paper","wool and cotton"],"cotton and wood","⏱️"),IMG("u06-wb-edison"))
    ],"Cells power things we carry around. Without plastic you could touch the metal and get a shock. Keep water away from mains appliances. A damaged appliance is dangerous even if it works. Survey Q1: 3 don’t know. Edison: coconut string 12 seconds; cotton and wood 8 seconds each."),
    sci("Think deeper · Circuits","Explain, classify and compare circuits (Learner's Book 6.1 and 6.3 · Workbook 6.3).",[
      choice("u6-td-conn","Why are the connections important in a circuit?",["Electricity needs a complete path; if a connection is missing the lamp will not light.","Connections make the cell bigger.","Connections are only for decoration."],"Electricity needs a complete path; if a connection is missing the lamp will not light.","🔗"),
      choice("u6-td-odd","Odd one out: which is NOT a conductor of electricity?",["plastic","metal foil","copper","steel"],"plastic","🔎"),
      choice("u6-td-door","A door bell has which type of switch?",["press switch","slide switch","rocker switch"],"press switch","🔔"),
      pic(choice("u6-td-test","How can we test that a lamp is working?",["Use two wires and a cell to make a complete circuit.","Put it in water.","Look at it in the dark."],"Use two wires and a cell to make a complete circuit.","💡"),IMG("u06-lamp-test")),
      pic(choice("u6-td-brightest","The cells and lamps in circuits A, B and C are all the same. Which circuit will have the brightest lamp?",["C – it has the most cells","A – it has only one cell","They are all the same"],"C – it has the most cells","🔋"),IMG("u06-wb-abc"))
    ],"A circuit needs a complete path. Plastic is not a conductor; metal foil, copper and steel are. A door bell has a press switch. Test a lamp with two wires and a cell. More cells make the lamp brighter, so circuit C is brightest."),
    sci("Connect · Mains and conductors","Draw lines to connect the pictures (Learner's Book pages 147–148 and 163–165 · Workbook page 70).",[
      connect("u6-c-mains","Connect mains electricity to the appliances that use mains electricity.",{img:IMG("u06-c-mains"),label:"Mains electricity"},[["Kettle",IMG("u06-c-kettle")],["Watch",IMG("u06-c-watch")],["Hair dryer",IMG("u06-c-hairdryer")],["Torch",IMG("u06-c-torch")],["Mobile phone",IMG("u06-c-phone")]],["Kettle","Hair dryer"]),
      connect("u6-c-conductor","Each material is put in the gap of the circuit. Connect the circuit to the materials that make the lamp light up (conductors).",{img:IMG("u06-gap"),label:"Circuit with a gap"},[["Metal foil",IMG("u05-foil")],["Plastic bricks",IMG("u06-c-plastic")],["Paperclip",IMG("u06-c-paperclip")],["Wood",IMG("u06-c-wood")],["Metal spoon",IMG("u06-c-spoon")],["Paper",IMG("u06-c-paper")]],["Metal foil","Paperclip","Metal spoon"])
    ],"Mains: kettle and hair dryer (wire and plug). Watch, torch and mobile phone use cells. Conductors are metal: metal foil, the paperclip and the metal spoon. Plastic, wood and paper do not conduct electricity."),
    sci("New words · Pictures","What is it? Write the word.",[
      pic(word("u6-nw-socket","You connect some electrical appliances to the mains here. What is it?","wall socket",["socket"]),IMG("u06-nw-socket")),
      pic(word("u6-nw-cell","A source of electricity that can power a circuit. What is it?","cell",["battery"]),IMG("u06-nw-cell")),
      pic(word("u6-nw-lamp","It gives light when it is in a circuit. What is it?","lamp",["bulb","light bulb"]),IMG("u06-nw-lamp")),
      pic(word("u6-nw-switch","You press it to turn things on and off. What is it?","switch"),IMG("u06-press-switch")),
      pic(word("u6-nw-circuit","Electricity flows around this path. What is it?","circuit"),IMG("u06-circuit-flow")),
      pic(word("u6-nw-wire","A long thin piece of metal covered by plastic. What is it?","wire"),IMG("u06-wire")),
      pic(word("u6-nw-station","Mains electricity is made here. What is it?","power station"),IMG("u06-power-station"))
    ],"wall socket · cell · lamp · switch · circuit · wire · power station"),
    sci("New words · Glossary","Read the meaning from the Glossary. Write the word.",[
      word("u6-nw-conductor",`___: ${E.conductor}.`,"conductor"),
      word("u6-nw-invention",`___: ${E.invention}.`,"invention"),
      word("u6-nw-discovery",`___: ${E.discovery}.`,"discovery"),
      word("u6-nw-electricity",`___: ${E.electricity}.`,"electricity")
    ],"conductor · invention · discovery · electricity"),
    sci("New words · Sentences","Write sentences from the book.",[
      order("u6-nw-o1","Metal / a / is / conductor / electricity / of","Metal is a conductor of electricity"),
      sentence("u6-nw-s1","Write a safety rule about water and electrical appliances. Use the words “water” and “away”.","Keep water away from electrical appliances.",["water","away"])
    ],"Metal is a conductor of electricity. · Keep water away from electrical appliances.")
  );
  U6.push(
    sci("Cambridge practice · Vocabulary Write","Write each key word two times. 1st try: look and copy. 2nd try: listen and write it again. Then listen and write.",[
      copy("u6-cp-w1a","switch",IMG("u06-press-switch")),
      again("u6-cp-w1b","switch",[]),
      copy("u6-cp-w2a","cell",IMG("u06-nw-cell")),
      again("u6-cp-w2b","cell",["battery"]),
      copy("u6-cp-w3a","circuit",IMG("u06-circuit-flow")),
      again("u6-cp-w3b","circuit",[]),
      listen("u6-cp-l1","electricity",[]),
      listen("u6-cp-l2","conductor",[])
    ],"Key words: switch · cell · circuit · electricity · conductor."),
    sci("Cambridge practice · Look and match","Look at the pictures from the book. Match each picture to a word.",[
      match("u6-cp-match","Look and match.",[{img:IMG("u06-press-switch")},{img:IMG("u06-slide-switch")},{img:IMG("u06-rocker-switch")},{img:IMG("u06-nw-lamp")}],["lamp","rocker switch","press switch","slide switch"],["press switch","slide switch","rocker switch","lamp"],{icon:"🔗"})
    ],"press switch · slide switch · rocker switch · lamp."),
    sci("Cambridge practice · Listen and fill in the blanks","Electricity Safety Rules (Learner's Book page 153). Listen, then choose a word from the box for each gap.",[
      fill("u6-cp-g1","Keep ___ away from electrical appliances. (rule 3)","water","📝"),
      fill("u6-cp-g2","Keep ___ away from electrical appliances. (rule 4)","dirt","📝"),
      fill("u6-cp-g3","Electricity moves through the ___ part of a wire.","metal","📝"),
      fill("u6-cp-g4","The metal should be covered by ___.","plastic","📝")
    ],"water · dirt · metal · plastic",{say:"Keep water away from electrical appliances. Keep dirt away from electrical appliances. Electricity moves through the metal part of a wire. The metal should be covered by plastic. The plastic is to protect you.",wordBank:["water","dirt","metal","plastic","wire","cell"]})
  );
  registerQuiz({...BASE,id:"cam-s2-sc-u6",title:"Unit 6 · Electricity",
    subject:{...SUBJ,subtitle:"Primary Science 2 · Unit 6 · Learner's Book pp. 146–169 · Workbook pp. 69–81",
      groups:groupsOf([["Where do we use electricity?","6.1 · mains, cells, switches, Faraday and Edison",5],["Keep safe with electricity","6.2 · safety rules, dangers, survey",3],["Making circuits","6.3 · complete circuits, conductors",2],["Project","Invent a new electrical appliance",1],["Check your progress","Unit 6 review",1],["Workbook","6.1 – 6.3",1],["Think deeper","safety and circuits",2],["Connect","mains and conductors",1],["New words","pictures, Glossary, sentences",3],["Cambridge practice","write, listen, match",3]]),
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
        ],"wall socket · lamp · wire · power station · invention · discovery · electricity"),
        {id:"u6-safety",title:"Electricity Safety Rules",byline:"Learner's Book 6.2 · page 153",mode:"reference",say:true,images:[IMG("u06-safety-rules")],
          text:"Electricity can be very dangerous if you don’t take care.\nElectricity is safe if you follow the rules.\n1 Children should not move or touch mains appliances, wires or plugs.\n2 Children should not touch mains wall sockets.\n3 Keep water away from electrical appliances.\n4 Keep dirt away from electrical appliances.\n5 Keep away from damaged wire or electrical appliances.\n6 Do not open or burn electrical cells.\nElectricity moves through the metal part of a wire.\nThe metal should be covered by plastic. The plastic is to protect you."},
        {id:"u6-parts",title:"Making a circuit",byline:"Learner's Book 6.3 · pages 160 and 162",mode:"reference",say:true,images:[IMG("u06-circuit-parts"),IMG("u06-lamp-test")],
          text:"You are going to use the things shown here to make an electrical circuit.\nA circuit is a path for the electricity to move along and make things work.\ncell · cell holder · connection · lamp · lamp holder · wire\nEach cell has two connections and both are used in a circuit.\nThe cell holder holds the cell and connects the cell to the wires.\nThe lamp holder holds the lamp and connects the lamp to the wires.\nThe lamp will shine when it is in a complete circuit.\nWe can test that a lamp is working. We use two wires and a cell like this. This is a complete circuit."}
      ]}
  });
})();
