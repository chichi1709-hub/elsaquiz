// BONUS QUIZZES — bài làm trực tiếp cho từng link trong thẻ "Bonus" (game Baamboozle/Wordwall, video YouTube, Big Book).
// Câu hỏi/đáp án của game lấy NGUYÊN VĂN từ dữ liệu gốc của trang (Baamboozle: dấu đáp án đúng; Wordwall: file
// content-model JSON). Video/sách: câu hỏi dựng từ các ý dạy và ví dụ thật trong video/sách (không chép lời bài hát
// hay nguyên văn sách). Bài bonus có hidden:true → không hiện trong Danh sách, mở từ nút "Do the quiz here".
(()=>{
  const rot=(items,key)=>{let h=0;for(const c of key)h=(h*31+c.charCodeAt(0))>>>0;const s=h%items.length;return [...items.slice(s),...items.slice(0,s)]};
  const ch=(id,label,choices,answer,icon="")=>({id,label,type:"choice",choices:rot(choices,id+label),answer,icon});
  const fixed=(id,label,choices,answer,icon="")=>({id,label,type:"choice",choices,answer,icon});
  const sel=(id,label,choices,answer,icon="")=>({id,label,type:"select",choices,answer,icon});
  const multi=(id,label,choices,answer,icon="")=>({id,label,type:"multi",choices:rot(choices,id+label),answer,icon});
  const tf=(id,label,isTrue,icon="")=>fixed(id,label,["TRUE","FALSE"],isTrue?"TRUE":"FALSE",icon);
  const card=(section,text,fields,explain)=>({section,text,type:"compound",layout:"icon-activity",img:"assets/mascot/academy/language.webp",fields,explain});
  const chunk=(list,size)=>Array.from({length:Math.ceil(list.length/size)},(_,i)=>list.slice(i*size,i*size+size));
  const ICON={language:"📚",science:"🐾",math:"🧮",wellbeing:"💞"},ACC={language:"#9b69e8",science:"#31a66d",math:"#ff8a3d",wellbeing:"#e45d9c"};
  window.BONUS_QUIZ_BY_URL=window.BONUS_QUIZ_BY_URL||{};
  // Chuẩn hoá link để so khớp: bỏ "index.php/", bỏ tham số (trừ ?v= của YouTube), bỏ "/" cuối.
  window.normalizeBonusUrl=url=>{
    try{const u=new URL(url);const v=u.hostname.includes("youtube")?u.searchParams.get("v"):null;
      return (u.hostname.replace(/^www\./,"")+u.pathname.replace("/index.php","").replace(/\/$/,"")+(v?`?v=${v}`:"")).toLowerCase()}catch{return url}
  };
  // remember: ý cần nhớ lấy từ nội dung link → hiện trong thẻ REMEMBER của bài có link này (tiêu đề = tên link).
  window.BONUS_REMEMBER=window.BONUS_REMEMBER||{};
  function bonus({id,urls,subjectKey="language",title,source,cards,remember}){
    for(const url of urls) window.BONUS_QUIZ_BY_URL[window.normalizeBonusUrl(url)]=id;
    if(remember) window.BONUS_REMEMBER[id]=remember;
    registerQuiz({id,hidden:true,uploadDate:"2026-10-14",subjectKey,title:`Bonus – ${title}`,
      subject:{name:subjectKey==="science"?"Science":subjectKey==="math"?"Math":subjectKey==="wellbeing"?"Wellbeing":"Language Arts",icon:ICON[subjectKey],accent:ACC[subjectKey],soft:"#f5efff",
        subtitle:`Bonus quiz · ${source}`,scoreByField:true,
        groups:[{title:`1. ${title}`,subtitle:source,start:0,end:cards.length-1}],questions:cards,
        readings:[{id:`${id}-src`,title:"Bonus",byline:source,mode:"bonus",links:urls.slice(0,1).map(url=>({label:"Open the original",url})),text:""}]}});
  }

  // ───────── 1. HFW game (Baamboozle 3706689 "Unit 2 - Week 1 - Gap Fill HFW") ─────────
  const HFW=["again","help","new","there","use"];
  const hfw=[["Can you read the story ____?","again"],["I have a ____ pencil.","new"],["Please ____ me open this box.","help"],["We ____ crayons in art class.","use"],["Is ____ a dog outside?","there"],
    ["The teacher said 'Try ______'","again"],["I got a ____ backpack.","new"],["Can you ____ me find my shoes?","help"],["I like to ____ my computer.","use"],["Is ____ a bird in the tree?","there"],
    ["Let's sing the song ____!","again"],["This is my ____ friend.","new"],["Please ____ me clean up.","help"],["I ____ a ruler for school.","use"],["Is ____ water in the bottle?","there"],
    ["Play the game ____!","again"],["She has a ____ dress.","new"],["Can you ____ me carry this bag?","help"],["We ____ our books every day.","use"],["Is ____ a ball on the floor?","there"],
    ["Let's read that page ____!","again"],["He got a ____ car.","new"],["Please ____ me draw a cat.","help"],["I want to ____ a fork to eat.","use"],["Is ____ milk in the fridge?","there"],
    ["Say the word ____!","again"],["My family moved to a ____ house.","new"],["Can you ____ me with my coat?","help"],["I ____ scissors to cut paper.","use"],["Is ____ a spider on the wall?","there"]];
  bonus({id:"bonus-hfw-again-help-new-there-use",urls:["https://www.baamboozle.com/game/3706689"],title:"High-Frequency Words Game",source:"Baamboozle · Unit 2 - Week 1 - Gap Fill HFW",
    cards:chunk(hfw,5).map((rows,k)=>({...card("Gap Fill HFW",`Choose the missing word. (${k*5+1}–${k*5+rows.length})`,rows.map(([q,a],i)=>sel(`h${k}${i}`,q,HFW,a)),rows.map(([q,a])=>q.replace(/_+/,a)).join(" · ")),wordBank:HFW}))});

  // ───────── 2. Video "Sit or Stand Short E Words" ─────────
  const shortE=[["pen",1],["web",1],["rug",0],["ten",1],["jet",1],["pan",0],["red",1],["leg",1],["pin",0],["fox",0],["net",1],["sun",0],["gem",1],["zip",0],["wet",1],["cap",0]];
  bonus({id:"bonus-video-short-e-sit-or-stand",remember:["Short e: Stand up if the word has the short e sound in the middle: pen, web, ten, jet, red, leg, net, gem, wet."],urls:["https://www.youtube.com/watch?v=Lkuucy5Fegk"],title:"Short e: Sit or Stand",source:"Video · Sit or Stand Short E Words (Little Playful Learners)",
    cards:[card("Short e","Stand up if the middle sound is short e. Sit down if it is not.",[fixed("rule","In the video, you STAND UP when you hear…",["the short e sound","the short a sound"],"the short e sound","🧍")],"Stand up if the word has the short e sound in the middle."),
      ...chunk(shortE,8).map((rows,k)=>card("Short e",`Stand or sit? (${k*8+1}–${k*8+rows.length})`,rows.map(([w,e],i)=>sel(`e${k}${i}`,w,["stand (short e)","sit (not short e)"],e?"stand (short e)":"sit (not short e)")),
        "Short e (stand): pen, web, ten, jet, red, leg, net, gem, wet · Not short e (sit): rug, pan, pin, fox, sun, zip, cap"))]});

  // ───────── 3. Video "The -ed song" (Nessy) ─────────
  bonus({id:"bonus-video-ed-song",remember:["-ed: e + d makes -ed. It goes at the end of a word.", "-ed works on verbs (action words) and sends them into the past: jump → jumped."],urls:["https://www.youtube.com/watch?v=w1tDY0pPq3w"],title:"The -ed Song",source:"Video · Nessy · The -ed song",
    cards:[card("-ed","Answer the questions about the -ed song.",[
      ch("make","Which letters make -ed?",["e + d","a + d","e + t"],"e + d","🔤"),
      ch("where","Where does -ed go?",["at the end of a word","at the start of a word","in the middle of a word"],"at the end of a word","➡️"),
      ch("which","-ed works on…",["verbs (action words)","names of people","colors"],"verbs (action words)","🏃"),
      ch("when","Adding -ed sends the word…",["into the past","into the future","to a new place"],"into the past","⏮️"),
      ch("jump","jump + ed =",["jumped","jumpd","edjump"],"jumped","🦘")],
      "e + d makes -ed. It goes at the end of a word. It works on verbs (action words) and turns them into the past tense: jump → jumped.")]});

  // ───────── 4. Wordwall 12306745 "ed ending" ─────────
  const SND=["/t/","/d/","/id/"];
  const edEnding=[["lived","/d/"],["tired","/d/"],["called","/d/"],["loved","/d/"],["asked","/t/"],["looked","/t/"],["scratched","/t/"],["laughed","/t/"],["wanted","/id/"],["needed","/id/"],["folded","/id/"],["started","/id/"]];
  bonus({id:"bonus-wordwall-ed-ending",remember:["/d/: lived, tired, called, loved", "/t/: asked, looked, scratched, laughed", "/id/: wanted, needed, folded, started"],urls:["https://wordwall.net/resource/12306745/ed-ending"],title:"-ed Ending Sort",source:"Wordwall · ed ending (group sort)",
    cards:chunk(rot(edEnding,"edEnding"),6).map((rows,k)=>card("-ed ending","Which sound does -ed make? (/id/ is written /ed/ in the game)",rows.map(([w,a],i)=>sel(`w${k}${i}`,w,SND,a)),
      "/d/: lived, tired, called, loved · /t/: asked, looked, scratched, laughed · /id/: wanted, needed, folded, started"))});

  // ───────── 5. Video "What is a Noun?" (Jack Hartmann) ─────────
  const PPT=["person","place","thing"];
  const jh=[["teacher","person"],["scientist","person"],["mother","person"],["firefighter","person"],["sister","person"],["library","place"],["schoolyard","place"],["classroom","place"],["mall","place"],["bicycle","thing"],["pencil","thing"],["pumpkin","thing"],["computer","thing"],["star","thing"]];
  bonus({id:"bonus-video-what-is-a-noun",remember:["A noun is a person, place or thing.", "Person: teacher, scientist, mother, firefighter, sister", "Place: library, schoolyard, classroom, mall", "Thing: bicycle, pencil, pumpkin, computer, star"],urls:["https://www.youtube.com/watch?v=9cu7C07pNbA","https://youtu.be/9cu7C07pNbA"],title:"What is a Noun?",source:"Video · Jack Hartmann · What is a Noun?",
    cards:[card("Nouns","What is a noun?",[ch("def","A noun is a…",["person, place or thing","color","action word"],"person, place or thing","📛")],"A noun is a person, place or thing."),
      ...chunk(rot(jh,"jh"),7).map((rows,k)=>card("Nouns","Is it a person, a place or a thing?",rows.map(([w,a],i)=>sel(`n${k}${i}`,w,PPT,a)),
        "Person: teacher, scientist, mother, firefighter, sister · Place: library, schoolyard, classroom, mall · Thing: bicycle, pencil, pumpkin, computer, star"))]});

  // ───────── 6. Baamboozle 80716 "Find the Nouns - Beginner level" ─────────
  const findNoun=[["My finger hurts.","finger"],["The kangaroo is brown.","kangaroo"],["She tickles the bear.","bear"],["She kicks a ball.","ball"],["What a cute cat!","cat"],["The dog is white.","dog"],["He climbs a tree.","tree"],["The boy cries.","boy"],
    ["Her book is yellow.","book"],["Dad drives quickly.","Dad"],["My shirt is very dirty.","shirt"],["The lion is dangerous.","lion"],["That is a big house!","house"],["I drink green tea.","tea"],["Mum loves cooking.","Mum"],["I am very scared of big spiders!","spiders"],
    ["This penguin is black and white.","penguin"],["I like to hike up mountains quickly.","mountains"],["They have lots of books.","books"],["That boy is so noisy!","boy"],["This is a very hot month.","month"],["Butterflies are beautiful.","Butterflies"],["Eating vegetables is very good for you.","vegetables"],["I have six puppies.","puppies"]];
  const words=s=>[...new Set(s.replace(/[.!?]/g,"").split(" ").filter(w=>w.length>1||w==="I"))];
  bonus({id:"bonus-find-the-nouns",urls:["https://www.baamboozle.com/index.php/game/80716","https://www.baamboozle.com/game/80716"],title:"Find the Nouns",source:"Baamboozle · Find the Nouns - Beginner level",
    cards:chunk(findNoun,6).map((rows,k)=>card("Find the noun","Find the noun in the sentence.",rows.map(([s,a],i)=>fixed(`f${k}${i}`,s,words(s),a)),rows.map(([s,a])=>`${s} → ${a}`).join(" · ")))});

  // ───────── 7. Baamboozle 451314 "Nouns! Nouns! Nouns!" ─────────
  const PPTA=["person","place","thing","animal"];
  bonus({id:"bonus-nouns-nouns-nouns",urls:["https://www.baamboozle.com/game/451314"],title:"Nouns! Nouns! Nouns!",source:"Baamboozle · Nouns! Nouns! Nouns!",
    cards:[card("Nouns","Find the nouns in this sentence.",[multi("copy","I have a copybook in my schoolbag.",["I","have","copybook","in","my","schoolbag"],["copybook","schoolbag"],"🎒")],"copybook and schoolbag"),
      card("Nouns","Is this noun a person, place, thing, or animal?",[sel("arg","ARGENTINA",PPTA,"place"),sel("baby","BABY",PPTA,"person"),sel("comp","COMPUTER",PPTA,"thing"),sel("garden","GARDEN",PPTA,"place"),sel("croc","CROCODILE",PPTA,"animal"),sel("student","STUDENT",PPTA,"person"),sel("shoes","SHOES",PPTA,"thing")],
        "Argentina – place · baby – person · computer – thing · garden – place · crocodile – animal · student – person · shoes – thing"),
      card("Nouns","How many nouns are there?",[fixed("c1","My house is near the school.",["1","2","3","4"],"2"),fixed("c2","Maria parked the car in Unicenter.",["1","2","3","4"],"3"),fixed("c3","Go to the supermarket and buy milk, eggs, and sugar.",["2","3","4","5"],"4"),
        fixed("c4","I'm going to the park to play football.",["1","2","3","4"],"2"),fixed("c5","The dog is drinking water.",["1","2","3","4"],"2")],
        "2 (house, school) · 3 (Maria, car, Unicenter) · 4 (supermarket, milk, eggs, sugar) · 2 (park, football) · 2 (dog, water)"),
      card("Nouns","Find the noun in this sentence.",[fixed("i1","This ice cream is cold!",["ice cream","is","cold"],"ice cream"),fixed("i2","Can you go to the supermarket today?",["go","supermarket","today"],"supermarket"),
        fixed("i3","My children are playing.",["My","children","playing"],"children"),fixed("i4","My sofa is big and blue.",["sofa","big","blue"],"sofa"),fixed("i5","That is a tall tree!",["That","tall","tree"],"tree")],
        "ice cream · supermarket · children · sofa · tree")]});

  // ───────── 8. Video "Captain Comma" (ABCmouse) ─────────
  bonus({id:"bonus-video-captain-comma",remember:["Commas: lion, tiger, and bear · salad, soup, and bread · jump, swim, and splash", "A comma in the wrong place can be as confusing as no commas at all."],urls:["https://www.youtube.com/watch?v=zGvlH1YVPc4"],title:"Captain Comma",source:"Video · ABCmouse · Learn about Commas with Captain Comma",
    cards:[card("Commas","Captain Comma fixes the signs. Choose the sign with the commas in the right places.",[
      ch("zoo","At the zoo, visit a…",["lion, tiger, and bear","lion tiger and bear","lion, tiger and, bear"],"lion, tiger, and bear","🦁"),
      ch("diner","At Jane's Diner, enjoy…",["salad, soup, and bread","salad soup, and bread","salad, soup and, bread"],"salad, soup, and bread","🥗"),
      ch("pool","At Pool Paradise, you can…",["jump, swim, and splash","jump swim and splash","jump, swim and, splash"],"jump, swim, and splash","🏊"),
      ch("market","At Mel's Market, pick up…",["apples, oranges, and bananas","apples oranges and bananas","apples, oranges and, bananas"],"apples, oranges, and bananas","🍎"),
      tf("wrong","A comma in the wrong place can be as confusing as no commas at all.",true,"🤔")],
      "lion, tiger, and bear · salad, soup, and bread · jump, swim, and splash · apples, oranges, and bananas · A comma in the wrong place can be confusing too. Use commas wisely!")]});

  // ───────── 9. Video "Commas in a Series" (LollyPond) ─────────
  bonus({id:"bonus-video-commas-lollypond",remember:["Commas make lists clear: My best friends are Jenny, Bruce, and Dennis.", "Without commas it is confusing: Jenny Bruce and Dennis."],urls:["https://www.youtube.com/watch?v=cQOX3UdeAZI"],title:"Commas in a Series (song)",source:"Video · LollyPond · Commas in a Series",
    cards:[card("Commas","Answer the questions about the song.",[
      ch("friends","My best friends are Jenny, Bruce, and Dennis. How many friends?",["3","2","1"],"3","👫"),
      ch("nocomma","My best friends are Jenny Bruce and Dennis. Without commas, can you tell how many friends?",["No, it is confusing.","Yes, it is easy."],"No, it is confusing.","😕"),
      ch("beach","For the beach I need…",["a hat, a towel, and sunscreen","a hat a towel and sunscreen","a hat, a towel and, sunscreen"],"a hat, a towel, and sunscreen","🏖️"),
      tf("clear","Commas make lists clear.",true,"✨")],
      "Jenny, Bruce, and Dennis = 3 friends. Without commas it is confusing. Put a comma after each thing in the list except the last: a hat, a towel, and sunscreen.")]});

  // ───────── 10. Baamboozle 114894 "Commas in a Series" ─────────
  const OK=["It's correct!","It's NOT correct!"];
  const commas=[["a dog, cat, and monkey",1],["blueberries bananas, strawberries, and oranges.",0],["Would you like to go to the park, mall, or pool?",1],["trees, flowers weeds, and bushes.",0],["I bought soap, napkins, crayons, erasers, and rulers at the store today.",1],["trucks, vans, cars, and motorcycles.",1],
    ["I will wear shorts, socks pants, and a shirt.",0],["I need to buy flour, salt, sugar rice, and oil.",0],["A rainbow has the colors red, orange, yellow, green, blue, and purple.",1],["feet, eyes nose, mouth and arms.",0],["Kaleb, Zayden Kaleo Zaiden, and Brennen.",0],["Did you see Frozen, Aladdin, or Cinderella?",1],
    ["Should I start at the bank, store, or post office?",1],["Mrs. Yoshida, Mrs. Mizutani, and Ms. Carin.",1],["Do you want to play Legos, Connect 4, or Battleship?",1],["movies, tv shows music, and plays.",0],["I want to see the planets, stars, and the moon.",1],["Don't forget your phone, wallet, mask, and keys!",1],
    ["Do you enjoy Language Arts, Math Science PE or Art the most?",0],["fish, sharks turtles jellyfish, or eels?",0],["questions, sentences, commands, and exclamations.",1],["I just planted tomatoes, cabbages, corn, and eggplant in my garden.",1],["Being healthy means I will get enough sleep eat good foods, exercise and drink lots of water.",0],["Would you like a sticker, stamp or star?",0]];
  bonus({id:"bonus-commas-correct-or-not",urls:["https://www.baamboozle.com/game/114894"],title:"Commas: Correct or Not?",source:"Baamboozle · Commas in a Series",
    cards:chunk(commas,6).map((rows,k)=>card("Commas","Is the comma use correct?",rows.map(([s,c],i)=>fixed(`c${k}${i}`,s,OK,c?OK[0]:OK[1])),rows.map(([s,c])=>`${c?"✓":"✗"} ${s}`).join(" · ")))});

  // ───────── 11. Video "The Suffix ED Makes 3 Sounds" (Sue's Strategies) ─────────
  bonus({id:"bonus-video-ed-3-sounds",remember:["-ed shows that an action happened in the past.", "/id/: words ending in d or t (Ded Ted): landed, started", "/t/: whisper sounds (k, p, sh, ch): kicked, pumped, pitched", "/d/: noisy (voice) sounds: roared, chewed, sneezed"],urls:["https://www.youtube.com/watch?v=Dsd0eFgU0m8"],title:"The Suffix -ed Makes 3 Sounds",source:"Video · Sue's Strategies · Episode 18",
    cards:[card("-ed","The suffix -ed shows that an action happened in the past.",[
      ch("past","-ed shows that an action happened…",["in the past","right now","tomorrow"],"in the past","⏮️"),
      ch("ded","When the root word ends in d or t, -ed sounds like…",["/id/","/t/","/d/"],"/id/","📏"),
      ch("whisper","When the word ends in a whisper sound (k, p, sh, ch), -ed sounds like…",["/t/","/d/","/id/"],"/t/","🤫"),
      ch("noisy","When the word ends in a noisy (voice) sound, -ed sounds like…",["/d/","/t/","/id/"],"/d/","🔊")],
      "Ded Ted: words ending in d or t → /id/ · Whisper sounds → /t/ · Noisy sounds → /d/. Look at the letters at the end of the word."),
      card("-ed","What sound does -ed make?",[sel("landed","landed",SND,"/id/"),sel("started","started",SND,"/id/"),sel("kicked","kicked",SND,"/t/"),sel("pumped","pumped",SND,"/t/"),
        sel("pitched","pitched",SND,"/t/"),sel("roared","roared",SND,"/d/"),sel("chewed","chewed",SND,"/d/"),sel("sneezed","sneezed",SND,"/d/")],
        "landed, started → /id/ · kicked, pumped, pitched → /t/ · roared, chewed, sneezed → /d/")]});

  // ───────── 12. Wordwall 10907171 "Ed Pronunciation Endings" ─────────
  const edPro=[["jumped","/t/"],["played","/d/"],["fixed","/t/"],["waited","/id/"],["worked","/t/"],["cleaned","/d/"],["liked","/t/"],["talked","/t/"],["called","/d/"],["excited","/id/"],
    ["rained","/d/"],["invited","/id/"],["stopped","/t/"],["listened","/d/"],["stayed","/d/"],["bored","/d/"],["helped","/t/"],["relaxed","/t/"],["washed","/t/"],["tired","/d/"]];
  bonus({id:"bonus-wordwall-ed-pronunciation",urls:["https://wordwall.net/resource/10907171/ed-pronunciation-endings"],title:"-ed Pronunciation Endings",source:"Wordwall · Ed Pronunciation Endings",
    cards:chunk(edPro,5).map((rows,k)=>card("-ed","Which sound does -ed make?",rows.map(([w,a],i)=>sel(`p${k}${i}`,w,SND,a)),rows.map(([w,a])=>`${w} ${a}`).join(" · ")))});

  // ───────── 13. Video "Community Places" (Teacher Lily) ─────────
  const PLACES=["hospital","police station","school","fire station","playground","bakery","barbershop","mall","restaurant","market","bank","drugstore"];
  bonus({id:"bonus-video-community-places",remember:["Community: a group of people who share something in common.", "Hospital: Doctors and nurses treat sick or hurt people.", "Fire station: Firefighters work here.", "Bakery: The baker sells bread, cakes, muffins and cookies."],urls:["https://www.youtube.com/watch?v=A_Gy6DbFFeo"],title:"Community Places",source:"Video · Community Places for Kindergarten (Teacher Lily)",
    cards:[card("Community","A community is a group of people who share something in common. Where do you go?",[
      sel("hosp","Doctors and nurses treat sick or hurt people.",PLACES,"hospital","🏥"),sel("pol","Policemen and policewomen work here.",PLACES,"police station","🚓"),
      sel("sch","We learn to read, write and count with our teachers.",PLACES,"school","🏫"),sel("fire","We call for help when there is a fire. Firefighters work here.",PLACES,"fire station","🚒"),
      sel("play","Children play, jog, relax and have fun.",PLACES,"playground","🛝"),sel("bake","The baker sells bread, cakes, muffins and cookies.",PLACES,"bakery","🥐")],
      "hospital · police station · school · fire station · playground · bakery"),
      card("Community","Where do you go?",[
        sel("barb","You get a haircut.",PLACES,"barbershop","💇"),sel("mall","You shop and enjoy the day.",PLACES,"mall","🛍️"),
        sel("rest","You buy and eat cooked food. A chef and waiters work here.",PLACES,"restaurant","🍽️"),sel("mkt","Vendors sell fresh meat and vegetables.",PLACES,"market","🥕"),
        sel("bank","It keeps money safe.",PLACES,"bank","🏦"),sel("drug","The pharmacist sells medicine and vitamins.",PLACES,"drugstore","💊")],
        "barbershop · mall · restaurant · market · bank · drugstore")]});

  // ───────── 14. Video "Short Vowel Letter u" (English4abc) ─────────
  const SU=["bug","nut","sun","hut","bus","cup","rug","gum"];
  bonus({id:"bonus-video-short-u",urls:["https://www.youtube.com/watch?v=i81NmRz4nu0"],title:"Short Vowel u",source:"Video · English4abc · Short Vowel Letter u",
    cards:[card("Short u","u is a short vowel. Look at the picture. Choose the word.",[
      sel("bug","🐞",SU,"bug"),sel("nut","🥜",SU,"nut"),sel("sun","☀️",SU,"sun"),sel("hut","🛖",SU,"hut"),sel("bus","🚌",SU,"bus"),sel("cup","☕",SU,"cup"),sel("rug","🟫 (a small carpet on the floor)",SU,"rug"),sel("gum","🍬 (you chew it)",SU,"gum")],
      "bug, nut, sun, hut, bus, cup, rug, gum — all have the short u sound.")]});

  // ───────── 15. Baamboozle 709861 "Short vowel u" (đáp án phụ thuộc hình → thêm gợi ý) ─────────
  const bz=[["🎉 _un (a happy time)","fun",["fun","run","sun"]],["🤗 _ug","hug",["hug","rug","bug"]],["🏃 _un","run",["run","fun","bun"]],["☀️ _un","sun",["sun","run","fun"]],["🦆 _uck","duck",["duck","truck","luck"]],
    ["🦘 _ump","jump",["jump","bump","pump"]],["🚌 __us","bus",["bus","plus","us"]],["☕ __up","cup",["cup","pup","up"]],["🏺 __ug (holds water)","jug",["jug","hug","rug"]],["🥁 __rum","drum",["drum","gum","plum"]],
    ["🐻 __ub (a baby bear)","cub",["cub","tub","rub"]],["🛁 __ub (you take a bath in it)","tub",["tub","cub","rub"]],["🐷 __ud (pigs play in it)","mud",["mud","bud","dud"]],["✂️ __ut","cut",["cut","nut","hut"]],["🥜 __uts","nuts",["nuts","huts","cuts"]],
    ["🍬 __um (you chew it)","gum",["gum","drum","hum"]],["🚚 __ruck","truck",["truck","duck","luck"]],["🟫 __ug (on the floor)","rug",["rug","bug","mug"]],["🐞 __ug","bug",["bug","rug","hug"]],["🍔 __un (bread for a burger)","bun",["bun","sun","fun"]]];
  bonus({id:"bonus-short-vowel-u-game",urls:["https://www.baamboozle.com/index.php/game/709861","https://www.baamboozle.com/game/709861"],title:"Short Vowel u Game",source:"Baamboozle · Short vowel u",
    cards:chunk(bz,5).map((rows,k)=>card("Short u","Look at the picture. Choose the word.",rows.map(([q,a,c],i)=>ch(`u${k}${i}`,q,c,a)),rows.map(([,a])=>a).join(" · ")))});

  // ───────── 16. Big Book "The 3 Little Dassies" (Google Drive) ─────────
  bonus({id:"bonus-big-book-3-little-dassies",urls:["https://drive.google.com/file/d/1kN424M8TAn-k_VeqA8Uvezyt1cC9Z6MC/view?usp=drive_link"],title:"The 3 Little Dassies (Big Book)",source:"Big Book · The 3 Little Dassies (Jan Brett)",
    cards:[card("3 Little Dassies","Think about the Big Book.",[
      ch("names","What are the three dassie sisters called?",["Mimbi, Pimbi and Timbi","Gus, Russ and Bud","Jen, Jim and Rex"],"Mimbi, Pimbi and Timbi","🐹"),
      ch("why","Why do they leave home?",["They want a cooler, less crowded place, safe from eagles.","They want to go to school.","They are looking for food."],"They want a cooler, less crowded place, safe from eagles.","🏜️"),
      ch("agama","Who is Agama Man?",["a friendly lizard","an eagle","a farmer"],"a friendly lizard","🦎"),
      ch("shiver","Why do the dassies shiver in the hot sun?",["They are scared of the eagles.","They are cold.","They are wet."],"They are scared of the eagles.","😨")],
      "Mimbi, Pimbi and Timbi want a cooler, less crowded place, safe from big eagles. Agama Man is a friendly lizard. They shiver because they are scared of the eagles, not cold."),
      card("3 Little Dassies","What happens next?",[
        sel("mimbi","Mimbi builds a house of…",["grass","sticks","stones"],"grass","🌾"),sel("pimbi","Pimbi builds a house of…",["grass","sticks","stones"],"sticks","🪵"),sel("timbi","Timbi builds a house of…",["grass","sticks","stones"],"stones","🪨"),
        ch("strong","Which house does not move when the eagle flaps and claps?",["the stone house","the grass house","the stick house"],"the stone house","🏠"),
        ch("end","How does the eagle end up?",["He falls down the chimney and flies away black as soot.","He lives with the dassies.","He builds a stone house."],"He falls down the chimney and flies away black as soot.","🔥")],
        "Grass house and stick house fall apart. The stone house does not move. The eagle tumbles down the chimney into the fire and flies home black and sooty.")]});

  // ───────── 17. Big Book "Millie Waits for the Mail" (Google Drive) ─────────
  bonus({id:"bonus-big-book-millie",urls:["https://drive.google.com/file/d/1Ab-WyOJrt3t_3m5uGtUI2QWt6o-o2Urb/view?usp=drive_link"],title:"Millie Waits for the Mail (Big Book)",source:"Big Book · Millie Waits for the Mail (Alexander Steffensmeier)",
    cards:[card("Millie","Think about the Big Book.",[
      ch("who","Who is Millie?",["a cow","a dog","a mail carrier"],"a cow","🐄"),
      ch("loves","What does Millie love more than anything else?",["scaring the mail carrier","eating grass","sleeping"],"scaring the mail carrier","😱"),
      ch("bike","How does the mail carrier ride?",["on a yellow bicycle","on a tractor","in a bus"],"on a yellow bicycle","🚲"),
      ch("farmer","Why doesn't the farmer like Millie's game?",["His packages arrive broken.","Millie eats his food.","Millie is too loud."],"His packages arrive broken.","📦")],
      "Millie the cow loves to scare the mail carrier and chase him off the farm on his yellow bicycle. The farmer's packages arrive broken."),
      card("Millie","What happens next?",[
        ch("idea","What is the mail carrier's idea?",["to bring Millie a package","to buy a new bike","to stop the mail"],"to bring Millie a package","🎁"),
        ch("pkg","What happens to the package?",["It lands under the tractor and is flattened.","Millie opens it.","The farmer keeps it."],"It lands under the tractor and is flattened.","🚜"),
        ch("bike2","What happens to the bicycle?",["Millie crushes it by accident.","It is painted red.","The farmer rides it."],"Millie crushes it by accident.","💥"),
        ch("end","At the end, what does Millie love to do?",["deliver the mail","scare the farmer","hide in a barrel"],"deliver the mail","📬")],
        "The mail carrier brings Millie a package, but it is flattened by the tractor. Millie crushes the bicycle, so now Millie helps deliver the mail.")]});

  // ───────── 18. Video StoryBots "Nouns, Adjectives & Verbs" ─────────
  const NAV=["noun","adjective","verb"];
  bonus({id:"bonus-video-storybots-nouns",remember:["Noun: a person, place or thing.", "Adjective: a word that describes a noun.", "Verb: an action word."],urls:["https://www.youtube.com/watch?v=_II6ySgUtWc"],title:"Nouns, Adjectives & Verbs",source:"Video · StoryBots: Learn About Nouns, Adjectives & Verbs",
    cards:[card("Words","Choose the correct answer.",[
      ch("noun","A noun is…",["a person, place or thing","an action word","a word that describes a noun"],"a person, place or thing","📛"),
      ch("adj","An adjective is…",["a word that describes a noun","an action word","a place"],"a word that describes a noun","🎨"),
      ch("verb","A verb is…",["an action word","a person","a color"],"an action word","🏃")],
      "A noun is a person, place or thing. An adjective is a word that describes a noun. A verb is an action word."),
      card("Words","Is it a noun, an adjective or a verb?",[sel("beach","beach",NAV,"noun"),sel("shiny","shiny",NAV,"adjective"),sel("jump","jump",NAV,"verb"),sel("kite","kite",NAV,"noun"),
        sel("floppy","floppy",NAV,"adjective"),sel("swim","swim",NAV,"verb"),sel("robot","robot",NAV,"noun"),sel("cold","cold",NAV,"adjective"),sel("dance","dance",NAV,"verb")],
        "Nouns: beach, kite, robot · Adjectives: shiny, floppy, cold · Verbs: jump, swim, dance")]});

  // ───────── 19. Wordwall 26230545 "Nouns vs. Action Verbs" ─────────
  const NV=["noun","verb"];
  const nvs=[["castle","noun"],["rabbit","noun"],["basket","noun"],["doctor","noun"],["playground","noun"],["fireman","noun"],["cactus","noun"],["hit","verb"],["swing","verb"],["chop","verb"],["eat","verb"],["sleep","verb"],["give","verb"],["ride","verb"]];
  bonus({id:"bonus-wordwall-nouns-vs-verbs",urls:["https://wordwall.net/resource/26230545/english/nouns-vs-action-verb"],title:"Nouns vs. Action Verbs",source:"Wordwall · Nouns vs. Action Verbs (group sort)",
    cards:chunk(rot(nvs,"nvs"),7).map((rows,k)=>card("Noun or verb","Is it a noun or an action verb?",rows.map(([w,a],i)=>sel(`v${k}${i}`,w,NV,a)),
      "Nouns: castle, rabbit, basket, doctor, playground, fireman, cactus · Verbs: hit, swing, chop, eat, sleep, give, ride"))});

  // ───────── 20. Baamboozle 1117076 "Short e" (đáp án phụ thuộc hình → thêm gợi ý) ─────────
  bonus({id:"bonus-short-e-game",urls:["https://www.baamboozle.com/game/1117076"],title:"Short e Game",source:"Baamboozle · Short e (Teacher Tonya)",
    cards:[card("Short e","Look at the picture. Choose the sentence.",[
      fixed("bed","🐱🛏️ Where is the cat?",["It is in a bed.","It is in a beg.","It is in a web."],"It is in a bed."),
      fixed("hen","🐔 What is this?",["This is a hen.","This is a net.","This is a vet."],"This is a hen."),
      fixed("men","👨‍👨‍👦 What are they?",["They are men.","They are led.","They are beg."],"They are men."),
      fixed("pet","🐶 What is this?",["It is a pet.","It is a wed.","It is a get."],"It is a pet."),
      fixed("vet","🩺 Who is he?",["He is a pet.","He is a wed.","He is a vet."],"He is a vet."),
      fixed("web","🕷️ Where is the animal?",["It is in the den.","It is in the jet.","It is in the web."],"It is in the web.")],
      "bed · hen · men · pet · vet · web"),
      card("Short e","Look at the picture. Choose the answer.",[
        fixed("pen","🖊️ What does he have?",["He has a pen.","He has a net.","He has a pet."],"He has a pen."),
        fixed("leg","🦵 What is this?",["This is a hem.","This is a leg.","This is a peg."],"This is a leg."),
        fixed("net","🥅 What is it?",["It is a met.","It is a net.","It is a set."],"It is a net."),
        fixed("met","🤝 What did they do?",["They led.","They wed.","They met."],"They met."),
        fixed("wed","💒 What did they do?",["They got wet.","They got wed.","They got fed."],"They got wed."),
        {id:"ten",label:"🔟 Spell the word 10.",type:"fill",answer:["ten","t-e-n","t - e - n"]}],
        "pen · leg · net · met · wed · t-e-n")]});

  // ───────── 21. Video "Rocco the Rhyming Rhino" (Jack Hartmann) ─────────
  bonus({id:"bonus-video-rocco-rhyming",urls:["https://www.youtube.com/watch?v=nAUdQZ8Xivw"],title:"Rocco the Rhyming Rhino",source:"Video · Jack Hartmann · Rocco the Rhyming Rhino",
    cards:[card("Rhyme","Rocco listens with his ears and thinks with his mind. Which word rhymes?",[
      ch("hat","hat",["cat","hot","hug"],"cat","🎩"),ch("hi","hi",["bye","hat","man"],"bye","👋"),ch("man","man",["can","bug","hi"],"can","👨"),ch("hug","hug",["bug","hat","can"],"bug","🤗")],
      "hat – cat · hi – bye · man – can · hug – bug"),
      card("Rhyme","Now you say a rhyming word! Choose one.",[
        ch("dig","dig",["pig","dog","sun"],"pig","⛏️"),ch("ring","ring",["sing","run","cat"],"sing","💍"),ch("frog","frog",["dog","fish","cup"],"dog","🐸"),ch("tall","tall",["ball","tree","bed"],"ball","🦒")],
        "dig – pig · ring – sing · frog – dog · tall – ball (other rhyming words are OK too!)")]});

  // ───────── 22. Wordwall 10197518 "Rhyming words" ─────────
  const rhymes=[["shed","head"],["gate","eight"],["hare","bear"],["zoo","blue"],["meat","greet"],["sky","high"],["kite","fight"],["train","pain"],["chat","flat"],["jaw","claw"],["moon","spoon"],["star","car"],["well","spell"]];
  const RH=rhymes.map(r=>r[1]);
  bonus({id:"bonus-wordwall-rhyming-words",urls:["https://wordwall.net/resource/10197518/rhyming-words"],title:"Rhyming Words Match",source:"Wordwall · Rhyming words (find the match)",
    cards:chunk(rhymes,7).map((rows,k)=>card("Rhyme","Find the rhyming word.",rows.map(([a,b],i)=>sel(`r${k}${i}`,a,RH,b)),rows.map(([a,b])=>`${a} – ${b}`).join(" · ")))});

  // ───────── 23. Video "Cubs in a Hut" read-aloud ─────────
  bonus({id:"bonus-video-cubs-in-a-hut",urls:["https://www.youtube.com/watch?v=EJu-msisNog"],title:"Cubs in a Hut (read-aloud)",source:"Video · Cub in the hut: Wonders Grade 1 Unit 2 Week 2",
    cards:[card("Cubs in a Hut","Listen to the story. Answer the questions.",[
      ch("who","Who are the cubs?",["Gus, Russ and Bud","Mimbi, Pimbi and Timbi","Ben and Jet"],"Gus, Russ and Bud","🐻"),
      multi("made","What do they make the hut with? Choose 3.",["sticks","mud","grass","bricks"],["sticks","mud","grass"],"🛖"),
      ch("problem","What is the problem?",["The hut drips and gets wet.","The hut is too small.","The cubs are hungry."],"The hut drips and gets wet.","💧"),
      ch("fix","What do the cubs do?",["They fix the hut.","They run away.","They sleep outside."],"They fix the hut.","🔨"),
      ch("end","At the end, the cubs are as snug as…",["bugs in a rug","fish in a dish","cats in a hat"],"bugs in a rug","🐞")],
      "Gus, Russ and Bud make a hut with sticks, mud and grass. One night it drips. They fix it. Three cubs are as snug as bugs in a rug!")]});

  // ───────── 24. Wordwall 14757170 "Animals Structure Function" ─────────
  const SF=["body part that helps an animal survive","job of a body part","help animals see","help animal walk","help animal fly","help animal find food","protects body and sheds as the animal grows"];
  bonus({id:"bonus-wordwall-animal-structure-function",remember:["structure → body part that helps an animal survive", "function → job of a body part", "Eyes help animals see · Legs help animal walk · Wings help animal fly · Antennae help animal find food · Exoskeleton protects body and sheds as the animal grows"],subjectKey:"science",urls:["https://wordwall.net/resource/14757170/science/animals-structure-function"],title:"Animals Structure Function",source:"Wordwall · Animals Structure Function (match up)",
    cards:[{...card("Structure and function","Match each word with its meaning.",[sel("structure","structure",SF,SF[0],"🦴"),sel("function","function",SF,SF[1],"⚙️"),sel("eyes","eyes",SF,SF[2],"👀"),
      sel("legs","legs",SF,SF[3],"🦵"),sel("wings","wings",SF,SF[4],"🪽"),sel("antennae","antennae",SF,SF[5],"🐜"),sel("exo","exoskeleton",SF,SF[6],"🦀")],
      "structure → body part that helps an animal survive · function → job of a body part · eyes → help animals see · legs → help animal walk · wings → help animal fly · antennae → help animal find food · exoskeleton → protects body and sheds as the animal grows"),img:"assets/mascot/academy/science.webp"}]});
  // ───────── 25. Video "Contractions – Phonics Mix" (English4abc) ─────────
  const C2=[["you are","you’re"],["he is","he’s"],["she is","she’s"],["it is","it’s"],["we are","we’re"],["they are","they’re"],["that is","that’s"],["who is","who’s"]];
  bonus({id:"bonus-video-contractions",remember:["A contraction joins two words into one with an apostrophe (’).","’s = is: he’s · she’s · it’s · that’s · who’s","’re = are: you’re · we’re · they’re"],urls:["https://www.youtube.com/watch?v=0_NVE-yttBE","https://youtu.be/0_NVE-yttBE"],title:"Contractions (song)",source:"Video · English4abc · Contractions Phonics Mix",
    cards:[card("Contractions","Listen to the song. Answer the questions.",[
      ch("what","A contraction joins ___ into one word.",["two words","two letters","two sentences"],"two words","🔗"),
      ch("mark","Which mark do we use in a contraction?",["an apostrophe (’)","a comma (,)","a period (.)"],"an apostrophe (’)","✏️")],
      "A contraction joins two words into one. We write it with an apostrophe (’)."),
      card("Contractions","Two words → one word.",C2.map(([a,b],i)=>sel(`c${i}`,a,C2.map(r=>r[1]),b)),C2.map(([a,b])=>`${a} → ${b}`).join(" · "))]});

  // ───────── 26. Baamboozle 2941674 "'s Contractions" (16 câu, 2 chiều) ─────────
  const S2=[["he’s","he is"],["there is","there’s"],["what’s","what is"],["who is","who’s"],["it is","it’s"],["she is","she’s"],["where’s","where is"],["that is","that’s"],["that’s","that is"],["where is","where’s"],["she’s","she is"],["it’s","it is"],["who’s","who is"],["what is","what’s"],["there’s","there is"],["he is","he’s"]];
  const SHORT2=["he’s","she’s","it’s","that’s","what’s","where’s","who’s","there’s"],LONG2=SHORT2.map(w=>w.replace("’s"," is"));
  bonus({id:"bonus-contractions-s-game",remember:["’s Contractions: he’s · she’s · it’s · that’s · what’s · where’s · who’s · there’s","there’s = there is · who’s = who is · that’s = that is"],urls:["https://www.baamboozle.com/index.php/slideshow/2941674","https://www.baamboozle.com/slideshow/2941674","https://www.baamboozle.com/game/2941674"],title:"’s Contractions Game",source:"Baamboozle · ’s Contractions (match the 2 words)",
    cards:chunk(S2,8).map((rows,k)=>card("’s contractions","Match the contraction and the two words.",rows.map(([q,a],i)=>sel(`s${k}${i}`,q,a.includes("’")?SHORT2:LONG2,a)),rows.map(([q,a])=>`${q} → ${a}`).join(" · ")))});
  // ───────── 27. Wordwall 5186766 "Plural Nouns - s or es" (group sort) ─────────
  const PL=[["boy","s"],["park","s"],["doll","s"],["car","s"],["shirt","s"],["pencil","s"],["marker","s"],["ball","s"],["lunch","es"],["glass","es"],["brush","es"],["box","es"],["dish","es"],["bush","es"],["porch","es"],["inch","es"]];
  bonus({id:"bonus-wordwall-plural-s-es",remember:["Add s: boy · park · doll · car · shirt · pencil · marker · ball","Add es: lunch · glass · brush · box · dish · bush · porch · inch"],urls:["https://wordwall.net/resource/5186766/plural-nouns-s-or-es"],title:"Plural Nouns – s or es",source:"Wordwall · Plural Nouns - s or es (group sort)",
    cards:chunk(rot(PL,"PL"),8).map((rows,k)=>card("Plural nouns","Add “s” or add “es”?",rows.map(([w,a],i)=>sel(`p${k}${i}`,w,["s","es"],a)),
      "Add s: boys, parks, dolls, cars, shirts, pencils, markers, balls · Add es: lunches, glasses, brushes, boxes, dishes, bushes, porches, inches"))});

  // ───────── 28. Video "The Pigs, the Wolf, and the Mud" (Mrs. Kania read-aloud) ─────────
  bonus({id:"bonus-video-pigs-wolf-mud",urls:["https://www.youtube.com/watch?v=vvR2yjmbWGE"],title:"The Pigs, the Wolf, and the Mud (read-aloud)",source:"Video · First Grade Wonders · The Pigs, the Wolf, and the Mud",
    cards:[card("The Pigs, the Wolf, and the Mud","Listen to the story. Answer the questions.",[
      ch("love","The three pigs love…",["mud and a mess","a clean house","bricks"],"mud and a mess","🐷"),
      ch("door","The wolf rings the bell. What do the pigs say?",["No, you will eat us up!","Come in!","Hello, friend!"],"No, you will eat us up!","🔔"),
      ch("huff","What happens when the wolf huffs and puffs?",["He gets mud all over him.","The hut flies away.","The pigs run away."],"He gets mud all over him.","💨"),
      ch("kick","Then the wolf kicks the hut. What happens?",["The hut falls in.","The hut gets bigger.","Nothing happens."],"The hut falls in.","🦵"),
      ch("leave","Why does the wolf leave?",["He does not like the mud.","He is sleepy.","He wants to swim."],"He does not like the mud.","🚪"),
      ch("new","What do the pigs use for their new hut?",["mud","bricks","sticks"],"mud","🛖")],
      "The pigs love mud and a mess. The wolf huffs and puffs, but he gets mud all over him — he can’t huff and puff in mud. He kicks the hut and it falls in. He does not like the mud, so he leaves. The pigs build a new hut out of mud.")]});
  // ───────── 29. Video StoryBots "Adding S & ES to Words" (bài hát, không có phụ đề → lấy từ chữ trên màn hình) ─────────
  const VS=[["cup","s"],["pup","s"],["lollipop","s"],["apple","s"],["tree","s"],["bus","es"],["glass","es"],["brush","es"],["dress","es"],["box","es"],["fox","es"],["dish","es"],["peach","es"]];
  bonus({id:"bonus-video-adding-s-es",remember:["S and ES turn one thing into many things.","Add s: cups · pups · lollipops · apples · trees","Add es: buses · glasses · brushes · dresses · boxes · foxes · dishes · peaches"],urls:["https://www.youtube.com/watch?v=S36TFFcYe0I"],title:"Adding S & ES (StoryBots)",source:"Video · StoryBots · Adding “S” & “ES” to Words",
    cards:[card("Plural nouns","Watch the video. Answer the question.",[
      ch("many","Adding s or es turns one thing into…",["many things","one thing","no things"],"many things","🔢")],"S and ES turn one thing into many things."),
      card("Plural nouns","Add “s” or “es”?",VS.map(([w,a],i)=>sel(`v${i}`,w,["s","es"],a)),
      "Add s: cups, pups, lollipops, apples, trees · Add es: buses, glasses, brushes, dresses, boxes, foxes, dishes, peaches")]});
  // ───────── 30. Baamboozle 1116709 "Basic Grammar Contractions" (24 câu) ─────────
  const BG=[["I am Doraemon.","I’m"],["It is a dog.","It’s"],["What is your name?","What’s"],["No, I do not.","don’t"],["No, I can not.","can’t"],["There is 1 fish.","There’s"],["They are fish.","They’re"],["I am from America.","I’m"],["How is the weather?","How’s"],["I am happy.","I’m"],["It is 3 o'clock.","It’s"],["It is blue.","It’s"],["They are dogs.","They’re"],["I am Urashimatarou.","I’m"],["It is a cat.","It’s"],["I am sad.","I’m"],["It is snowy.","It’s"],["It is sunny.","It’s"],["They are cats.","They’re"],["What is the time?","What’s"],["It is a triangle.","It’s"]];
  const BGW=["I’m","It’s","What’s","There’s","How’s","They’re","don’t","can’t"];
  bonus({id:"bonus-contractions-basic",remember:["I am → I’m · it is → it’s · what is → what’s · there is → there’s · how is → how’s","they are → they’re · do not → don’t · can not → can’t"],urls:["https://www.baamboozle.com/game/1116709"],title:"Basic Grammar Contractions",source:"Baamboozle · Basic Grammar Contractions",
    cards:[...chunk(BG,7).map((rows,k)=>card("Contractions","Say it with a contraction.",rows.map(([q,a],i)=>sel(`b${k}${i}`,q,BGW,a)),rows.map(([q,a])=>`${q} → ${a}`).join(" · "))),
      card("Contractions","Choose the answer.",[
        ch("isnt","No, it is not. → No, it ___.",["isn’t","aren’t","don’t"],"isn’t","❌"),
        ch("arent","No, they are not. → No, they ___.",["aren’t","isn’t","can’t"],"aren’t","❌"),
        ch("bye","“God be with ye” became which word?",["Goodbye","Good night","Hello"],"Goodbye","👋")],
        "No, it isn’t (No, it’s not). · No, they aren’t (No, they’re not). · Goodbye comes from “God be with ye”.")]});

  // ───────── 31. Baamboozle 71105 "Short U sound" (câu hỏi là tranh → thêm emoji gợi ý) ─────────
  const SU2=[["🐞","bug",["bug","bag","big"]],["🛖","hut",["hut","hat","hit"]],["🐷🟫 (pigs play in it)","mud",["mud","mad","mid"]],["🎉","fun",["fun","fan","fin"]],["🥜","nut",["nut","net","not"]],["🛁","tub",["tub","tab","tib"]],["✂️","cut",["cut","cat","cot"]],["🐶 (a baby dog)","pup",["pup","pop","pip"]],
    ["🥁","drum",["drum","dram","drim"]],["🏺 (it holds water)","jug",["jug","jog","jig"]],["☀️","sun",["sun","son","sin"]],["🏃","run",["run","ran","rin"]],["☕","cup",["cup","cap","cop"]],["🟫 (a small carpet on the floor)","rug",["rug","rag","rig"]],["🤗","hug",["hug","hog","hag"]]];
  bonus({id:"bonus-short-u-sound-game",urls:["https://www.baamboozle.com/game/71105"],title:"Short U Sound",source:"Baamboozle · Short U sound (Teacher Bi)",
    cards:chunk(SU2,8).map((rows,k)=>card("Short u","What is it? Choose the short u word.",rows.map(([q,a,c],i)=>ch(`s${k}${i}`,q,c,a)),rows.map(([,a])=>a).join(" · ")))});

  // ───────── 32. Video "ph" (Kids vs Phonics) ─────────
  bonus({id:"bonus-video-ph",remember:["ph makes the /f/ sound: photo · phone · dolphin · elephant"],urls:["https://www.youtube.com/watch?v=DXvp4Ybx0W4"],title:"ph (Kids vs Phonics)",source:"Video · Kids vs Phonics · ph",
    cards:[card("ph","Watch the video. Answer the questions.",[
      ch("sound","ph makes the sound…",["/f/","/p/","/h/"],"/f/","🔊"),
      sel("photo","In photo and phone, ph sounds like…",["/f/","/p/"],"/f/","📷"),
      ch("dolphin","Phin is a…",["dolphin","elephant","dog"],"dolphin","🐬"),
      ch("elephant","Phil is an…",["elephant","dolphin","eagle"],"elephant","🐘"),
      ch("call","How does Phil call Phin at the end?",["from the pay phone","with a letter","by shouting"],"from the pay phone","📞"),
      multi("words","Which words have ph? Choose 4.",["photo","phone","dolphin","elephant","fish","fun"],["photo","phone","dolphin","elephant"],"🔤")],
      "ph makes the /f/ sound: photo, phone, dolphin, elephant. Phin the dolphin and Phil the elephant: in the end, Phil phones Phin from the pay phone.")]});

  // ───────── 33. Video "Sesame Street: Family Song" (Wellbeing) ─────────
  bonus({id:"bonus-video-family-song",subjectKey:"wellbeing",remember:["Family is the people you love: brothers, sisters, mom and dad, grandparents, aunts and uncles.","Near or far, they are still your family."],urls:["https://www.youtube.com/watch?v=ii_LtHrEiao"],title:"Family Song (Sesame Street)",source:"Video · Sesame Street: Family Song",
    cards:[card("Family","Listen to the song. Answer the questions.",[
      ch("q","What question does the girl ask in the song?",["What is a family?","Where is my dog?","What time is it?"],"What is a family?","❓"),
      multi("who","Who is in a family? Choose 4.",["brothers","sisters","mom and dad","grandpa","a car"],["brothers","sisters","mom and dad","grandpa"],"👪"),
      multi("animals","Which animal families are in the song? Choose 3.",["fish in the sea","monkeys in a tree","ducks in the mud","cars on the road"],["fish in the sea","monkeys in a tree","ducks in the mud"],"🐒"),
      ch("far","Family can live near or far. Are they still your family?",["Yes","No"],"Yes","🌍")],
      "A family can be brothers, sisters, mom and dad, grandparents, aunts and uncles. There are animal families too: fish in the sea, monkeys in a tree, ducks in the mud. Near or far, they are still your family.")]});
  // ───────── 34. Baamboozle 1091989 "Singular & Plural regular Nouns (s, es, ies, ves)" ─────────
  // Trang công khai không đánh dấu đáp án đúng → chọn theo ngữ pháp; bỏ 3 câu phụ thuộc hình (mango/key/book) và câu a/an; sửa lỗi chính tả của nguồn.
  const SP=[["There are many ___ in the classroom.",["boys","boy"],"boys"],["There is a ___ at the bus stop.",["bus","buses"],"bus"],["There are ___ in the tree.",["monkeys","monkeies"],"monkeys"],
    ["Maple ___ are falling on the ground.",["leaves","leaf"],"leaves"],["Don’t eat too many ___. You will have to see a dentist.",["candies","candys"],"candies"],["I am looking for ___ to cut paper.",["scissors","scissor"],"scissors"],
    ["A chef uses many ___ when making food.",["knives","knife"],"knives"],["I want to buy two ___ of bread. (loaf)",["loaves","loaf"],"loaves"],["The pianists are playing ___ on the stage.",["pianos","piano"],"pianos"],
    ["There are three ___ in my house.",["bedrooms","bedroom"],"bedrooms"],["Tony loves music, so he listens to the ___.",["radio","radioes"],"radio"],["The police caught two ___ who stole the diamond.",["thieves","thief"],"thieves"],
    ["Businessmen wear a shirt and ___ with a tie.",["trousers","a trouser"],"trousers"],["Most girls like cartoons about ___. (princess)",["princesses","princess"],"princesses"],
    ["There is ___ on the bed.",["a pillow","pillows"],"a pillow"],["There are five ___. (box)",["boxes","boxs","box"],"boxes"],["There are two ___. (cherry)",["cherries","cherrys","cherry"],"cherries"]];
  bonus({id:"bonus-singular-plural-game",remember:["Plural: add s (boys, monkeys) · add es (buses, boxes, princesses)","Some plurals change: leaf → leaves · knife → knives · cherry → cherries"],urls:["https://www.baamboozle.com/game/1091989"],title:"Singular & Plural Nouns Game",source:"Baamboozle · Singular & Plural regular Nouns (s, es, ies, ves)",
    cards:chunk(SP,6).map((rows,k)=>card("Singular and plural","Choose the right noun.",rows.map(([q,c,a],i)=>fixed(`p${k}${i}`,q,c,a)),rows.map(([q,,a])=>q.replace("___",a)).join(" · ")))});

  // ───────── 35. Video "Homes Around the World" (read-aloud, Kristen Hunter) ─────────
  bonus({id:"bonus-video-homes-around-world",remember:["People build homes to fit the place where they live.","Wood home on stilts (wet place) · clay home (hot place, keeps cool) · igloo of ice (cold place)"],urls:["https://www.youtube.com/watch?v=SESo805XIAg"],title:"Homes Around the World (read-aloud)",source:"Video · Homes Around the World (Wonders read-aloud)",
    cards:[card("Homes Around the World","Listen to the text. Answer the questions.",[
      ch("main","People build homes to ___.",["fit the place where they live","look the same everywhere","be very small"],"fit the place where they live","🌍"),
      sel("stilts","home on stilts",["wet place","hot place","cold place"],"wet place","🛖"),
      sel("clay","clay home",["wet place","hot place","cold place"],"hot place","☀️"),
      sel("igloo","igloo",["wet place","hot place","cold place"],"cold place","🧊"),
      ch("cool","What does the clay do for the home?",["It keeps the home cool inside.","It keeps the home wet.","It makes the home float."],"It keeps the home cool inside.","🏜️"),
      ch("ask","The text ends with a question. What is it?",["What is your home like?","Where is the igloo?","Who built the house?"],"What is your home like?","❓")],
      "People build homes to fit the place where they live: a wood home on stilts for a wet place, a clay home for a hot place (clay keeps it cool), an igloo of ice for a cold place. What is your home like?")]});

  // ───────── 36. Video "Contractions Rap Song" (Mr Spelling) ─────────
  const RAP=[["I am","I’m"],["you are","you’re"],["he is","he’s"],["it is","it’s"],["we are","we’re"],["they are","they’re"],["that is","that’s"],["there is","there’s"],["do not","don’t"],["would not","wouldn’t"]];
  bonus({id:"bonus-video-contractions-rap",remember:["Take two words, make them one. Take out some letters and put an apostrophe (’) where they were."],urls:["https://www.youtube.com/watch?v=XXjt8CLBHWw"],title:"Contractions Rap",source:"Video · Mr Spelling · Contractions Rap Song",
    cards:[card("Contractions","Take two words and make them one.",[
      ch("mark","Where the letters were taken out, we put ___.",["an apostrophe (’)","a comma (,)","a period (.)"],"an apostrophe (’)","✏️"),
      ch("they","they + have →",["they’ve","theyhave","they’s"],"they’ve","🔗")],
      "Take two words and make them one. Take out some letters and mark the place with an apostrophe: they + have → they’ve."),
      card("Contractions","Two words → one word.",RAP.map(([a,b],i)=>sel(`r${i}`,a,RAP.map(r=>r[1]),b)),RAP.map(([a,b])=>`${a} → ${b}`).join(" · "))]});

  // ───────── 37. Close Reading "The Crows and the Bear" (Little Fox) ─────────
  bonus({id:"bonus-close-reading-crows-bear",urls:["https://www.youtube.com/watch?v=-igkhaZFWSs"],title:"The Crows and the Bear (Close Reading)",source:"Video · Little Fox · The Crows and the Bear",
    cards:[card("The Crows","Retell the first story.",[
      ch("where","Where do the friends pick apples?",["in the apple orchard on the farm","in a shop","in the city"],"in the apple orchard on the farm","🍎"),
      ch("scare","What does the scarecrow do?",["It scares crows so they don’t eat the corn.","It picks apples.","It plays with Pig."],"It scares crows so they don’t eat the corn.","🌾"),
      ch("gone","The apples are gone. What do the friends think?",["Pig ate them.","Dog ate them.","The bear ate them."],"Pig ate them.","🐷"),
      ch("truth","What did Pig really do with the apples?",["He gave them to the hungry crows.","He ate them all.","He hid them in the barn."],"He gave them to the hungry crows.","🐦"),
      ch("lesson","What is the lesson?",["Share, be honest, and don’t blame before you know.","Keep all the apples for you.","Never help others."],"Share, be honest, and don’t blame before you know.","💡")],
      "The friends pick apples in the orchard. The scarecrow keeps crows from the corn, so the crows are hungry. The apples are gone and everyone blames Pig, but Pig gave them to the crows and picked more apples for his friends. “You are a good friend, Pig.”"),
      card("The Bear","Retell the second story.",[
        ch("ate","Something big and black ate Red Bird’s food. What was it?",["a bear","a monster","a cat"],"a bear","🐻"),
        ch("plan","What is Cow’s plan?",["Put blueberries on the path.","Build a big wall.","Run away from the farm."],"Put blueberries on the path.","🫐"),
        ch("end","How does the story end?",["The bear eats the blueberries and everyone is safe.","The bear eats Red Bird’s food again.","Dog runs away."],"The bear eats the blueberries and everyone is safe.","😊")],
        "Dog sees a big, black animal eat Red Bird’s food. Cow says it is just the bear. Her plan: pick blueberries and put them on the path. The bear follows Dog to the path and eats the blueberries. Everyone is safe.")]});
  // ───────── 38. Wordwall 26481293 "Rhyming Pictures" (quiz bằng hình → ghi tên + emoji) ─────────
  const RP=[["🪣 well",["☀️ sun","✏️ pencil","🔔 bell"],"🔔 bell"],["🧹 rake",["🐍 snake","🏃 run","🏠 house"],"🐍 snake"],["👑 crown",["🍳 pan","☹️ frown","🐭 mouse"],"☹️ frown"],
    ["🚪 door",["⬇️ floor","🦇 bat","🐞 ladybug"],"⬇️ floor"],["🐞 bug",["🍜 noodles","🟫 rug","🐱 cat"],"🟫 rug"],["😢 cry",["🪰 fly","🚌 bus","💍 ring"],"🪰 fly"],
    ["🏫 school",["🚗 car","☕ mug","🏊 pool"],"🏊 pool"],["🚗 car",["🫗 jug","⭐ star","🐸 frog"],"⭐ star"],["🦈 fin",["🌀 fan","🍳 pan","🗑️ bin"],"🗑️ bin"],
    ["🍲 pot",["🥵 hot","🐶 dog","🥒 pickle"],"🥵 hot"],["⚾ bat",["👶 baby","🍎 apple","🦇 bat"],"🦇 bat"],["🍔 bun",["🤡 clown","🌭 hot dog","🎉 fun"],"🎉 fun"]];
  bonus({id:"bonus-wordwall-rhyming-pictures",remember:["Rhyming words end with the same sounds: well – bell · rake – snake · bug – rug · car – star · bun – fun"],urls:["https://wordwall.net/resource/26481293/phonics/rhyming-pictures"],title:"Rhyming Pictures",source:"Wordwall · Rhyming Pictures (quiz)",
    cards:chunk(RP,6).map((rows,k)=>card("Rhyme","Which picture rhymes?",rows.map(([q,c,a],i)=>fixed(`r${k}${i}`,q,c,a)),rows.map(([q,,a])=>`${q.split(" ")[1]} – ${a.split(" ").slice(1).join(" ")}`).join(" · ")))});
  // ───────── 39. Baamboozle 3616560 "Contractions" (9 câu; trang không đánh dấu đáp án → chọn theo ngữ pháp, sửa lỗi chính tả nguồn) ─────────
  const CT=[["I am very tired today. (I am)",["I’m","I’am"],"I’m"],["He is bored because his work is boring. (He is)",["He’s","His"],"He’s"],["Let us go and see the chimpanzees! (Let us)",["Let’s","Le’ts"],"Let’s"],
    ["We are so excited to go to the party. (We are)",["We’re","W’ere"],"We’re"],["She is not going bowling. (is not)",["isn’t","is’nt"],"isn’t"],["I do not know when my dad will finish work. (do not)",["don’t","do’nt"],"don’t"],
    ["He did not go to school today because he was ill. (did not)",["didn’t","did’nt"],"didn’t"],["It is not time to go to swimming practice yet. (is not)",["it isn’t","it’s isn’t"],"it isn’t"],["She does not have enough money to buy ice cream. (does not)",["doesn’t","does’nt"],"doesn’t"]];
  bonus({id:"bonus-contractions-baamboozle-3616560",remember:["The apostrophe (’) goes where the letters are taken out: do not → don’t (not do’nt) · let us → let’s (not le’ts)"],urls:["https://www.baamboozle.com/game/3616560"],title:"Contractions Game",source:"Baamboozle · Contractions (ARCHER1875)",
    cards:chunk(CT,5).map((rows,k)=>card("Contractions","Choose the correct contraction.",rows.map(([q,c,a],i)=>fixed(`c${k}${i}`,q,c,a)),rows.map(([q,,a])=>`${q.match(/\(([^)]*)\)$/)[1]} → ${a}`).join(" · ")))});
  // ───────── 40. Video Alphablocks "Up (Short Vowel U)" ─────────
  bonus({id:"bonus-video-alphablocks-up",remember:["Short u words from Alphablocks: up · cup · pup · sum · mug · mud"],urls:["https://www.youtube.com/watch?v=LgLbumOrXMA"],title:"Alphablocks: Up (short u)",source:"Video · Alphablocks · Up (Short Vowel U)",
    cards:[card("Short u","Watch the video. Answer the questions.",[
      ch("sound","The letter U says the sound you hear in ___.",["up","ape","you"],"up","🎈"),
      sel("cup","c + u + p =",["cup","pup","mug","mud","sum"],"cup","☕"),
      sel("pup","p + u + p =",["cup","pup","mug","mud","sum"],"pup","🐶"),
      sel("mug","m + u + g =",["cup","pup","mug","mud","sum"],"mug","🍺"),
      sel("mud","m + u + d =",["cup","pup","mug","mud","sum"],"mud","🟤"),
      ch("pop","When o takes the place of u, pup becomes ___.",["pop","pip","pap"],"pop","🎈")],
      "U says /u/ as in up. Short u words in the video: up, cup, pup, sum, mug, mud. When o replaces u, pup becomes pop (short o).")]});

  // ───────── 41. Baamboozle 2385375 "regular plurals" (16 câu điền, thêm -s) ─────────
  const RPL=[["crayon","many","crayons"],["dog","two","dogs"],["apple","many","apples"],["chair","many","chairs"],["cat","two","cats"],["computer","many","computers"],["cup","many","cups"],["plate","many","plates"],
    ["bird","many","birds"],["shoe","two","shoes"],["house","many","houses"],["banana","many","bananas"],["coin","many","coins"],["hand","two","hands"],["eye","two","eyes"],["car","many","cars"]];
  bonus({id:"bonus-regular-plurals-game",remember:["Regular plurals: add -s → crayons · dogs · apples · shoes · houses · eyes"],urls:["https://www.baamboozle.com/game/2385375"],title:"Regular Plurals Game",source:"Baamboozle · regular plurals (Dipo)",
    cards:chunk(RPL,8).map((rows,k)=>card("Plural nouns","Write the plural noun.",rows.map(([w,q,a],i)=>({id:`p${k}${i}`,label:`one ${w}, ${q} ___`,type:"fill",answer:[a]})),rows.map(([w,q,a])=>`one ${w}, ${q} ${a}`).join(" · ")))});
  // ───────── 42. Wordwall 30459871 "Animals Offspring" (find the match; sửa chính tả "cayote" → coyote) ─────────
  const OFF=[["lion","cub"],["goat","kid"],["horse","foal"],["deer","fawn"],["cat","kitten"],["dog","puppy"],["coyote","whelp"],["bat","pup"],["cow","calf"],["zebra","colt"]];
  bonus({id:"bonus-wordwall-animals-offspring",subjectKey:"science",remember:["Baby animals: lion – cub · goat – kid · horse – foal · deer – fawn · cat – kitten · dog – puppy · bat – pup · cow – calf"],urls:["https://wordwall.net/resource/30459871/animals-offspring"],title:"Animals Offspring",source:"Wordwall · Animals Offspring (find the match)",
    cards:chunk(OFF,5).map((rows,k)=>card("Animals and their babies","Match the animal with its baby.",rows.map(([a,b],i)=>sel(`o${k}${i}`,a,OFF.map(r=>r[1]),b)),
      rows.map(([a,b])=>`${a} → ${b}`).join(" · ")+(k===1?" (In the game a baby coyote is a whelp and a baby zebra is a colt; they can also be called a pup and a foal.)":"")))});

  // ───────── 43. Video "Sesame Street: Celebrations | Elmo's World" (Wellbeing) ─────────
  bonus({id:"bonus-video-elmo-celebrations",subjectKey:"wellbeing",remember:["Celebrations are a fun way to enjoy special occasions, like birthdays. People celebrate all over the world."],urls:["https://www.youtube.com/watch?v=KYsoVzzG2cM"],title:"Elmo’s World: Celebrations",source:"Video · Sesame Street · Celebrations | Elmo’s World",
    cards:[card("Celebrations","Watch the video. Answer the questions.",[
      ch("what","Celebrations are a fun way to enjoy ___.",["special occasions","homework","rainy days"],"special occasions","🎉"),
      multi("holidays","Which holidays have celebrations in the video? Choose 3.",["4th of July","Halloween","Christmas","Monday"],["4th of July","Halloween","Christmas"],"🎃"),
      ch("clothes","At celebrations, people sometimes wear special clothes and make special ___.",["food","homework","cars"],"food","🍰"),
      ch("hats","Stripes, polka dots, stripes, polka dots, stripes, ___ — which hat comes next?",["polka dots","zigzag","stripes"],"polka dots","🥳"),
      ch("friends","What do Mr. Noodle and his dog celebrate?",["being friends","a big storm","a new car"],"being friends","🐶")],
      "Celebrations are a fun way to enjoy special occasions like birthdays or winning a big game. Holidays have celebrations too. People celebrate all over the world. Mr. Noodle and Schmoodle celebrate being friends.")]});

  // ───────── 44. Video "Where Plants and Animals Live" (NGScience) ─────────
  bonus({id:"bonus-video-where-animals-live",remember:["A habitat gives plants and animals what they need: plants – sunlight, water, air · animals – food, water, air","Habitats: desert · rainforest · under the water · grasslands"],urls:["https://www.youtube.com/watch?v=9_a68jGhJVc"],title:"Where Plants and Animals Live",source:"Video · Next Generation Science · Where Plants and Animals Live",
    cards:[card("Habitats","Watch the video. Answer the questions.",[
      ch("habitat","The places where plants and animals live are called ___.",["habitats","houses","schools"],"habitats","🏞️"),
      multi("animals","What do animals get from their habitat? Choose 3.",["food","water","air","toys"],["food","water","air"],"🦒"),
      sel("camel","camels and lizards",["desert","rainforest","under the water","grasslands"],"desert","🐫"),
      sel("bird","tall trees and colorful birds, lots of rain",["desert","rainforest","under the water","grasslands"],"rainforest","🦜"),
      sel("fish","fish, dolphins, octopuses, sea turtles",["desert","rainforest","under the water","grasslands"],"under the water","🐠"),
      sel("rabbit","rabbits, butterflies, grasshoppers",["desert","rainforest","under the water","grasslands"],"grasslands","🐇")],
      "Habitats give plants (sunlight, water, air) and animals (food, water, air) what they need. Desert: camels, lizards · Rainforest: tall trees, colorful birds · Under the water: fish, dolphins, octopuses, sea turtles · Grasslands: rabbits, butterflies, grasshoppers.")]});

  // ───────── 45. Video "ST Ending Consonant Blend" (Rock 'N Learn) ─────────
  const STW=["first","last","rest","test","list","lost","nest","dust"];
  bonus({id:"bonus-video-st-ending-blend",remember:["s + t at the end of a word make /st/: first · last · rest · test · nest · dust · must"],urls:["https://www.youtube.com/watch?v=30JDH6k-rsE"],title:"ST Ending Blend",source:"Video · Rock ’N Learn · ST Ending Consonant Blend",
    cards:[card("Ending blend st","Watch the video. Answer the questions.",[
      ch("sound","At the end of a word, s and t together make the sound ___.",["/st/","/sh/","/ts/"],"/st/","🔊"),
      ch("blend","In a blend, each letter ___.",["keeps its own sound","is silent","makes a new sound"],"keeps its own sound","🔤"),
      multi("words","Which words end with st? Choose 4.",["fast","nest","must","dust","fun","sink"],["fast","nest","must","dust"],"🪺")],
      "s says /s/, t says /t/; at the end of a word they blend to /st/ and each letter keeps its sound: first, last, rest, test, mast, gust, list, lost, chest, fast, best, nest, must, dust."),
      card("Ending blend st","Finish the word with st.",[
        sel("ne","🪺 ne__",["st","sk","nd"],"st","🪺"),sel("ve","🦺 ve__",["st","sk","nd"],"st","🦺"),sel("fi","✊ fi__",["st","sk","nd"],"st","✊"),sel("ma","🎭 ma__",["st","sk","nd"],"sk","🎭"),sel("ha","✋ ha__",["st","sk","nd"],"nd","✋")],
        "nest · vest · fist (st) · mask (sk) · hand (nd)")]});

  // ───────── 46. Video Close Reading 26/10 "Cat Falls In the Well | Fun in Snow" (Little Fox · Bat and Friends) ─────────
  bonus({id:"bonus-video-cat-falls-in-the-well",remember:["Characters: Dog, Cat, Pig, Cow (and Bat) · Setting: a farm","The Dark Well: Cat falls in the well → the friends help → they pull Cat up in a pail with a rope."],urls:["https://www.youtube.com/watch?v=ve8aXtEubx4"],title:"The Dark Well · Winter Fun",source:"Video · Little Fox · Bat and Friends: Cat Falls In the Well · Fun in Snow",
    cards:[card("The Dark Well","Listen and read along. Then answer.",[
      multi("chars","Who are the friends in the story? Choose 4.",["Dog","Cat","Pig","Cow","Lion","Fish"],["Dog","Cat","Pig","Cow"],"🐶"),
      ch("where","Where do the friends live?",["on a farm","in a city","in the ocean"],"on a farm","🏡"),
      ch("problem","What is the problem?",["Cat falls into the well.","Dog loses his newspaper.","Pig cannot find her hat."],"Cat falls into the well.","🕳️"),
      ch("well","The well is deep and very ___.",["dark","hot","small"],"dark","🌑"),
      ch("first","What does Dog do FIRST?",["He runs to Cow and Pig for help.","He jumps into the well.","He goes to sleep."],"He runs to Cow and Pig for help.","1️⃣"),
      ch("wish","Pig makes a wish. Does the wish get Cat out?",["No, it does not work.","Yes, Cat jumps out."],"No, it does not work.","🌟"),
      ch("legs","Pig and Cow hold Dog’s legs. Can Dog reach Cat?",["No, the well is too deep.","Yes, he gets Cat out."],"No, the well is too deep.","🦵"),
      ch("next","NEXT, Dog runs into the barn. What does he bring back?",["a rope and a pail","a sled","a ball"],"a rope and a pail","🪣"),
      ch("last","What happens LAST?",["Cat jumps into the pail and the friends pull her up.","Cat stays in the well.","Dog falls into the well too."],"Cat jumps into the pail and the friends pull her up.","🔚"),
      ch("came","At the end, Pig says: “My wish came ___!”",["true","back","down"],"true","✨")],
      "The Dark Well: Dog, Cat, Pig, and Cow live on a farm. Cat falls into the well. The well is deep and very dark. Dog runs to Cow and Pig. Pig makes a wish, but it does not work. Pig and Cow hold Dog’s legs, but the well is too deep. Dog gets a rope and a pail from the barn. Cat jumps into the pail and they pull her up. “My wish came true!”"),
      card("Winter Fun","The second story in the video.",[
        ch("snow","What falls outside the barn?",["snow","rain","leaves"],"snow","❄️"),
        ch("sled","Dog wants to slide down the hill. What do they use?",["a sled","a car","a boat"],"a sled","🛷"),
        ch("whee","What does Dog say when he goes down the hill?",["Whee!","Oh no!","Beep! Beep!"],"Whee!","🎢"),
        ch("cow","Does Cow want to ride the sled?",["No, thanks.","Yes, she goes first."],"No, thanks.","🐄"),
        ch("make","What do the friends make at the end?",["snow friends (snowmen)","a snow house","a cake"],"snow friends (snowmen)","☃️"),
        ch("bat","They make one more. What is it?",["a Snow Bat","a Snow Fox","a Snow Fish"],"a Snow Bat","🦇")],
        "Winter Fun: Snow falls. Dog finds a sled in the barn. Dog goes down the hill: “Whee!” Pig and Cat ride together and fall off. Cow says no thanks. They make Snow Cow, Snow Cat, Snow Dog, Snow Pig, and one more: a Snow Bat. They are all snow friends.")]});

  // ───────── 47. Video "Words that end in -ing" (English4abc) ─────────
  const INGV=[["drive","driving","🚗"],["fish","fishing","🎣"],["ride","riding","🫏"],["read","reading","📖"],["sing","singing","🎤"],["run","running","🏃"],["swim","swimming","🏊"],["skip","skipping","🪢"]];
  bonus({id:"bonus-video-words-end-in-ing",remember:["Add -ing to an action word: fish → fishing · read → reading · sing → singing","drive → driving · ride → riding (drop the e) · run → running · swim → swimming · skip → skipping (double the last letter)"],urls:["https://www.youtube.com/watch?v=Tgir2JRG5Q4"],title:"Words that end in -ing",source:"Video · English4abc · Words that end in “-ing”",
    cards:[card("Words that end in -ing","Watch the video. Which word ends in -ing?",INGV.map(([b,w,e])=>ch(b,`${e} ${b} → ___`,[w,b,`${b}s`],w,e)),
      "The video words: "+INGV.map(([b,w])=>`${b} → ${w}`).join(" · ")+". drive/ride: drop the e · run/swim/skip: double the last letter.")]});

  // ───────── 48. Baamboozle 1544210 "Base Words, Suffix -ing" (đáp án đúng có đánh dấu trên trang) ─────────
  const ING=[["sleep","sleeping",["sliping","sleepng"]],["clean","cleaning",["clining","clean ing"]],["cook","cooking",["cuking","cook ing"]],
    ["take a bath","taking a bath",["take a bathing","taking a bathing"]],["eat","eating",["eat ing","iting"]],["watch TV","watching TV",["watching TVing","watch TVing"]],
    ["talk","talking",["talk ing","tall king"]],["run","running",["run ning","raw ning"]],["drink","drinking",["drin king","dreanking"]],
    ["swim","swimming",["sweam ming","swim ming"]],["fly","flying",["fling","fly ing"]],["jump","jumping",["jump ping","jumming"]],
    ["read","reading",["read ding","riding"]],["write","writing",["write ing","wreting"]],["smell","smelling",["smiling","smell ing"]],
    ["cut","cutting",["cut ting","coating"]],["smile","smiling",["smileling","smile ling"]],["draw","drawing",["draw wing","drawwing"]],
    ["paint","painting",["paint ting","paing"]],["erase","erasing",["eraseing","erase sing"]],["sing","singing",["sininging","sing ging"]],
    ["think","thinking",["think king","thining"]],["walk","walking",["wall king","walling"]],["slide","sliding",["slide ding","slideing"]],["dance","dancing",["danceing","dance sing"]]];
  bonus({id:"bonus-baamboozle-suffix-ing",remember:["Add the suffix -ing to the base verb: sleep → sleeping · eat → eating · fly → flying","Drop the e: write → writing · smile → smiling · dance → dancing · Double the last letter: run → running · swim → swimming · cut → cutting"],urls:["https://www.baamboozle.com/game/1544210"],title:"Base Words, Suffix -ing",source:"Game · Baamboozle · Base Words, Suffix -ing",
    cards:chunk(ING,9).map((rows,k)=>card("Base words + -ing","Add the suffix -ing to the base verb.",rows.map(([b,w,x],i)=>ch(`g${k}${i}`,`${b} → ___`,[w,...x],w)),
      rows.map(([b,w])=>`${b} → ${w}`).join(" · ")))});

  // ───────── 49. Turtle Diary "Possessive Nouns" (Sling Sentence; đáp án theo dữ liệu game; chọn các câu hợp lớp 1) ─────────
  const TDP=[["The boy’s tooth is loose.","boy’s",["tooth","loose","is"]],["The cat’s tail swished back and forth.","cat’s",["tail","swished","back"]],
    ["The student’s answer was right.","student’s",["answer","was","right"]],["Jasmine’s aunt is visiting.","Jasmine’s",["is","visiting","aunt"]],
    ["My friend’s party was fun.","friend’s",["party","was","fun"]],["The turtle’s shell was brown and green.","turtle’s",["shell","brown","was"]],
    ["The pen’s ink is red.","pen’s",["ink","red","is"]],["The fireman’s truck is new.","fireman’s",["truck","new","is"]],
    ["The cow’s baby was born yesterday.","cow’s",["baby","yesterday","born"]],["The zoo’s monkeys were loud.","zoo’s",["monkeys","were","loud"]],
    ["The sun’s rays are bright.","sun’s",["rays","bright","are"]],["The boy’s shirt is red.","boy’s",["shirt","red","is"]],
    ["The children’s toys are on the shelf.","children’s",["toys","shelf","are"]],["The dog’s owner walked him to the park.","dog’s",["owner","park","him"]],
    ["My mother’s birthday is in November.","mother’s",["birthday","November","is"]],["The cat’s collar is missing.","cat’s",["collar","missing","is"]],
    ["The girls’ shoes are soiled with mud.","girls’",["shoes","mud","with"]],["The students’ desks are arranged in rows.","students’",["desks","rows","are"]],
    ["The birds’ nest was made of straw.","birds’",["nest","straw","made"]],["My sister’s name is Jenny.","sister’s",["name","Jenny","My"]],
    ["My aunt’s house is nearby.","aunt’s",["house","nearby","My"]],["We heard the coach’s whistle.","coach’s",["the","heard","We"]],
    ["I put milk in the baby’s bottle.","baby’s",["milk","bottle","put"]],["I respect my parents’ rules.","parents’",["my","respect","rules"]]];
  bonus({id:"bonus-turtlediary-possessive-nouns",remember:["Possessive nouns show who owns or has something. Look for the apostrophe: the boy’s shirt · the girls’ shoes"],urls:["https://www.turtlediary.com/game/possessive-nouns.html"],title:"Possessive Nouns",source:"Game · Turtle Diary · Possessive Nouns (Sling Sentence)",
    cards:chunk(TDP,8).map((rows,k)=>card("Find the possessive noun","Click on the possessive noun in the sentence.",rows.map(([q,a,x],i)=>ch(`t${k}${i}`,q,[a,...x],a)),
      rows.map(([q,a])=>`${q} → ${a}`).join(" · ")))});

  // ───────── 50. Wordwall 6822711 "Possessive and Plural nouns" (Quiz; đáp án có đánh dấu trong game) ─────────
  const WWP=[["My _____ toy is green.","cat’s",["cat","cats"],"🐱"],["The _____ desk is a mess.","girl’s",["girls","girl"],"👧"],["He has a lot of ____.","books",["book’s","book"],"📚"],
    ["Bill’s mom has two ___.","rings",["ring’s","ring"],"💍"],["____ mom has two rings.","Bill’s",["Bills","Bill"],"👦"],["He will sing two ___.","songs",["song","song’s"],"🎤"],
    ["The ___ door is red.","car’s",["cars","car"],"🚗"],["I see the ____ pen.","kid’s",["kid","kids"],"🖊️"],["The ____ are full.","bags",["bag’s","bag"],"🛍️"],
    ["The bat has ___.","fangs",["fang’s","fang"],"🦇"],["The ___ egg is blue.","bird’s",["birds","birdz"],"🥚"],["Can I see ____ hat?","Dan’s",["Dans","Dan"],"🎩"],
    ["I can put on her ____.","socks",["sock’s","sox"],"🧦"],["I toss two ___ in the net.","balls",["ball’s","ball"],"🏀"],["I put the ___ tank by my bed.","fish’s",["fish","fishes"],"🐠"],
    ["___ van is new.","Hank’s",["Hank","Hanks"],"🚐"],["(👑👑 two kings) The ___ can sing.","kings",["king’s","king"],"👑"],["Bess has the ___ tag.","pup’s",["pups","pup"],"🐶"],
    ["____ wish is to sing.","Val’s",["Vals","Val"],"🎶"],["The ____ web is big.","bug’s",["bugz","bugs"],"🕸️"]];
  bonus({id:"bonus-wordwall-possessive-plural-nouns",remember:["Plural noun = more than one: books · rings · socks","Possessive noun = who has something: the cat’s toy · Dan’s hat · the bug’s web"],urls:["https://wordwall.net/resource/6822711/english/possessive-and-plural-nouns"],title:"Possessive and Plural Nouns",source:"Game · Wordwall · Possessive and Plural nouns",
    cards:chunk(WWP,10).map((rows,k)=>card("Possessive or plural?","Choose the word that fits.",rows.map(([q,a,x,e],i)=>ch(`w${k}${i}`,q,[a,...x],a,e)),
      rows.map(([q,a])=>q.replace(/_+/,a)).join(" · ")))});

  // ───────── 51. Baamboozle 1017950 "Ending blends" (đáp án do người tạo ghi trên thẻ; "hand" kết thúc bằng nd) ─────────
  const EB=[["list","st","📝"],["fist","st","✊"],["rest","st","🏖️"],["nest","st","🪺"],["west","st","🧭"],["hand","nd","✋"],["left","ft","⬅️"],["craft","ft","🎨"],
    ["loft","ft","🏠"],["shift","ft","⌨️"],["land","nd","🌴"],["wind","nd","🌬️"],["pond","nd","🐟"],["bend","nd","🙇"],["bond","nd","🔗"],["bank","nk","🏦"],
    ["tank","nk","🛢️"],["pink","nk","🩷"],["think","nk","🤔"],["link","nk","⛓️"],["rank","nk","🏆"],["monk","nk","🧘"],["sand","nd","🏜️"]];
  bonus({id:"bonus-baamboozle-ending-blends",remember:["Ending blends: st (nest, list) · ft (left, craft) · nd (hand, sand) · nk (bank, pink)"],urls:["https://www.baamboozle.com/game/1017950"],title:"Ending Blends",source:"Game · Baamboozle · Ending blends",
    cards:chunk(EB,12).map((rows,k)=>card("Ending blends","Choose the correct ending blend of the word.",rows.map(([w,b,e],i)=>sel(`e${k}${i}`,`${e} ${w}`,["st","ft","nd","nk"],b,e)),
      rows.map(([w,b])=>`${w} (${b})`).join(" · ")))});

  // ───────── 52. Baamboozle 3735670 "HFW - UNIT 2, WEEK 3" (đáp án ghi trên thẻ game) ─────────
  const HFW3=["eat","no","of","under","who"],HFW3C=["Who","Eat","No","Of","Under"];
  const H3=[["I like to ___ apples.","eat","🍎"],["We will ___ dinner soon.","eat","🍽️"],["He wants to ___ his lunch now.","eat","🥪"],["Let’s go out to ___ pizza!","eat","🍕"],["The cat began to ___ the fish.","eat","🐟"],
    ["There is a box ___ toys on the floor.","of","🧸"],["She has a bag ___ marbles.","of","🔮"],["A cup ___ tea is on the table.","of","🍵"],["The room is full ___ balloons.","of","🎈"],["He drank a glass ___ milk.","of","🥛"],
    ["The cat is hiding ___ the bed.","under","🛏️"],["Your shoes are ___ the chair.","under","👟"],["We sat ___ a big tree for shade.","under","🌳"],["The dog sleeps ___ the table.","under","🐶"],["The ball rolled ___ the car.","under","⚽"],
    ["___ is your teacher?","who","👩‍🏫"],["Do you know ___ called me?","who","📞"],["I wonder ___ ate the cake.","who","🎂"],["There is ___ school today.","no","🏫"],["I said ___ when he asked to play.","no","🙅"]];
  bonus({id:"bonus-baamboozle-hfw-u2w3",remember:["High-frequency words: eat · no · of · under · who"],urls:["https://www.baamboozle.com/game/3735670"],title:"HFW – Unit 2, Week 3",source:"Game · Baamboozle · HFW - UNIT 2, WEEK 3",
    cards:chunk(H3,10).map((rows,k)=>card("High-frequency words","Read the sentence. Choose the word: eat, no, of, under, who.",rows.map(([q,a,e],i)=>q.startsWith("___")?sel(`h${k}${i}`,`${e} ${q}`,HFW3C,a[0].toUpperCase()+a.slice(1),e):sel(`h${k}${i}`,`${e} ${q}`,HFW3,a,e)),
      rows.map(([q,a])=>q.replace("___",q.startsWith("___")?a[0].toUpperCase()+a.slice(1):a)).join(" · ")))});

  // ───────── 53. Video ELF Kids "Present Continuous Verb Chant - What Are You Doing?" (8 động từ trong video) ─────────
  const ELF=[["sit","sitting","I’m ___ in a chair.","🪑",["siting","sits"]],["push","pushing","I’m ___ a cart.","🛒",["push","pushs"]],["pull","pulling","I’m ___ a wagon.","🛻",["pull","puling"]],
    ["sing","singing","I’m ___ a song.","🎤",["sing","singging"]],["read","reading","I’m ___ a book.","📖",["read","readding"]],["wash","washing","I’m ___ my hands.","🧼",["wash","washs"]],
    ["brush","brushing","I’m ___ my hair.","🪮",["brush","brushs"]],["dry","drying","I’m ___ my hair.","💨",["dry","driing"]]];
  bonus({id:"bonus-video-what-are-you-doing",remember:["What are you doing? → I’m sitting in a chair. · I’m reading a book. · I’m washing my hands.","sit → sitting · push → pushing · sing → singing · dry → drying"],urls:["https://www.youtube.com/watch?v=Dl8g2pZ82ME","https://youtu.be/Dl8g2pZ82ME"],title:"What Are You Doing?",source:"Video · ELF Kids Videos · Present Continuous Verb Chant - What Are You Doing?",
    cards:[card("What are you doing?","Watch the video. Choose the word with -ing.",ELF.map(([b,w,q,e,x])=>ch(b,`${e} ${b} → What are you doing? ${q}`,[w,...x],w,e)),
      "What are you doing? "+ELF.map(([b,w,q])=>q.replace("___",w)).join(" · "))]});

  // ───────── 54. Baamboozle 572397 "Verbs ending -ing" (đáp án ghi trên thẻ game) ─────────
  const VI=[["What is the boy doing?","The boy is ___.","sleep","sleeping","😴"],["What is he doing?","He is ___.","eat","eating","🍔"],["What is she doing?","She is ___.","drink","drinking","🥤"],
    ["What is the boy doing?","The boy is ___.","swim","swimming","🏊"],["What are they doing?","They are ___ books.","read","reading","📚"],["What is he doing?","He is ___.","fish","fishing","🎣"],
    ["What are they doing?","They are ___.","sing","singing","🎶"],["What are they doing?","They are ___ with a ball.","play","playing","⚽"],["What is she doing?","She is ___ a bike.","ride","riding","🚲"],
    ["What is the boy doing?","The boy is ___ a kite.","fly","flying","🪁"],["What is he doing?","He is ___ television.","watch","watching","📺"],["What are they doing?","They are ___ basketball.","play","playing","🏀"],
    ["What is she doing?","She is ___ football.","play","playing","⚽"],["What is the boy doing?","The boy is ___ badminton.","play","playing","🏸"],["What is she doing?","She is ___.","cook","cooking","🍳"],
    ["What is he doing?","He is ___ to music.","listen","listening","🎧"]];
  const viWrong=(b,w)=>b==="swim"?["swim","swiming"]:b==="ride"?["ride","rideing"]:[b,b+"s"];
  bonus({id:"bonus-baamboozle-verbs-ing",remember:["What is he doing? → He is fishing. · What are they doing? → They are singing.","swim → swimming · ride → riding"],urls:["https://www.baamboozle.com/game/572397"],title:"Verbs ending -ing",source:"Game · Baamboozle · Verbs ending -ing",
    cards:chunk(VI,8).map((rows,k)=>card("What is he/she doing?","Look at the picture clue. Choose the verb with -ing.",rows.map(([q,a,b,w,e],i)=>ch(`v${k}${i}`,`${e} ${q} ${a}`,[w,...viWrong(b,w)],w,e)),
      rows.map(([q,a,b,w])=>a.replace("___",w)).join(" · ")))});

  // ───────── 55. Baamboozle 569738 "Ending Blends" (R&V Tutorial; diary đặt link này dưới mục Grammar nhưng game là Ending Blends; bỏ thẻ "fart") ─────────
  const RV_AR=[["arm","ar","💪"],["fork","or","🍴"],["farm","ar","🚜"],["barn","ar","🏚️"],["cart","ar","🛒"]];
  const RV_BL=[["pond","nd","🪷"],["sand","nd","🏖️"],["band","nd","🎺"],["bank","nk","🏦"],["blink","nk","😉"],["ant","nt","🐜"],["mask","sk","🎭"],["desk","sk","🪑"],["cast","st","🦴"],["list","st","📝"]];
  bonus({id:"bonus-baamboozle-ending-blends-rv",remember:["Read the words: arm · fork · farm · barn · cart","Ending blends: pond · sand · band (nd) · bank · blink (nk) · ant (nt) · mask · desk (sk) · cast · list (st)"],urls:["https://www.baamboozle.com/game/569738"],title:"Ending Blends (Read the words)",source:"Game · Baamboozle · Ending Blends (R&V Tutorial)",
    cards:[card("Read the words · ar, or","Read the word. Which letters do you hear: ar or or?",RV_AR.map(([w,b,e],i)=>sel(`a${i}`,`${e} ${w}`,["ar","or"],b,e)),RV_AR.map(([w,b])=>`${w} (${b})`).join(" · ")),
      card("Read the words · Ending blends","Read the word. Choose the ending blend.",RV_BL.map(([w,b,e],i)=>sel(`b${i}`,`${e} ${w}`,["nd","nk","nt","sk","st"],b,e)),RV_BL.map(([w,b])=>`${w} (${b})`).join(" · "))]});

  // ───────── 56. Big Book "Babies in the Bayou" (Jim Arnosky; Drive folder Unit 2_Week 3) — câu hỏi dựng từ nội dung sách, không chép nguyên văn ─────────
  const BAYOU=["baby alligators","baby raccoons","baby turtles","ducklings"];
  bonus({id:"bonus-bigbook-babies-in-the-bayou",remember:["A bayou is a southern waterway that mixes with the sea.","Babies in the bayou: alligators · raccoons · turtles · ducklings. Each mother helps her babies."],urls:["https://drive.google.com/drive/folders/1PTUgfhZgxcmCDjxmE0LptXmnVENlGePd"],title:"Babies in the Bayou",source:"Big Book · Babies in the Bayou by Jim Arnosky",
    cards:[card("Babies in the Bayou · Which baby?","Listen and read along with the story. Which babies are they?",[
        sel("tails","🐊 They have black and yellow tails and rows of sharp white teeth.",BAYOU,"baby alligators","🐊"),
        sel("log","😴 They are all sleeping on a log near their mother.",BAYOU,"baby alligators","🪵"),
        sel("rings","🦝 They have rings around their tails. Each little face is masked in black.",BAYOU,"baby raccoons","🦝"),
        sel("dig","🥚 Their mother shows them how to dig for tasty turtle eggs.",BAYOU,"baby raccoons","⛏️"),
        sel("shells","🐢 They have shells upon their backs and strong little legs.",BAYOU,"baby turtles","🐢"),
        sel("plop","💦 One after another, they plop into the water.",BAYOU,"baby turtles","💦"),
        sel("webs","🦶 They have webs between their toes.",BAYOU,"ducklings","🦆"),
        sel("row","🪷 They follow their mother in a row through the lily pads.",BAYOU,"ducklings","🪷")
      ],"Baby alligators: black and yellow tails, sharp white teeth, sleeping on a log. · Baby raccoons: rings around their tails, faces masked in black, dig for turtle eggs. · Baby turtles: shells on their backs, strong little legs, plop into the water. · Ducklings: webs between their toes, follow their mother in a row."),
      card("Babies in the Bayou · The mothers","How do the animal mothers help their babies?",[
        ch("bayou","What is a bayou?",["a southern waterway that mixes with the sea","a big sandy desert","a snowy mountain"],"a southern waterway that mixes with the sea","🌊"),
        ch("gator","How does the mother alligator help her babies?",["She guards them and lets no one come near.","She teaches them to fly.","She leaves them alone."],"She guards them and lets no one come near.","🐊"),
        ch("duck","How does the mother duck help her ducklings?",["She leads them away from danger.","She digs for turtle eggs.","She sleeps on a log."],"She leads them away from danger.","🦆"),
        ch("danger","The ducklings stay away from danger. Which animal has hungry mouths with sharp white teeth?",["the alligators","the turtles","the white birds"],"the alligators","⚠️"),
        ch("birds","In the bayou, white birds ___ in shallow water.",["wade","dig","sleep"],"wade","🦩"),
        ch("author","Who wrote and drew “Babies in the Bayou”?",["Jim Arnosky","Nancy Finton","Jack Prelutsky"],"Jim Arnosky","✍️")
      ],"A bayou is a southern waterway that mixes with the sea. The mother alligator guards her babies and lets no one come near. The mother raccoon shows her babies how to dig for turtle eggs. The mother duck leads her ducklings away from danger — away from the alligators’ hungry mouths. White birds wade in shallow water. Author: Jim Arnosky.")]});

  // ───────── 57. Video Close Reading 02/11 "The Hungry Groundhog & Angry Bees" (Little Fox · Bat and Friends) — 2 truyện trong 1 video ─────────
  bonus({id:"bonus-video-hungry-groundhog",subjectKey:"science",remember:["Groundhog digs holes all over the farm to look for food. He finds lots of carrots, and the friends have a feast.","Super Pig chases the bees away from the clover. He is not a very good super pig, but he is a super friend."],urls:["https://www.youtube.com/watch?v=HuBuzGaDgDA"],title:"The Hungry Groundhog & Angry Bees",source:"Video · Little Fox · Bat and Friends",
    cards:[card("Story 1 · The Hungry Groundhog","Listen to the story. Choose the answer.",[
        ch("trip","Cow, Cat, and Dog were not looking at the ground. What happened?",["They tripped on holes.","They found carrots.","They fell asleep."],"They tripped on holes.","🕳️"),
        ch("bat","Bat fell in a hole. Who did he meet?",["Groundhog","Farmer","a bee"],"Groundhog","🦇"),
        ch("why","“Did you make all the holes?” Why did Groundhog make the holes?",["He was looking for food.","He wanted to hide from Cat.","He wanted to make a pond."],"He was looking for food.","⛏️"),
        ch("hungry","“Talking about food makes me hungry.” Who said it?",["Pig","Cow","Farmer"],"Pig","🐷"),
        ch("farmer","Farmer went into the garden. What did he NOT see?",["any carrots","any vegetables","the barn"],"any carrots","👨‍🌾"),
        ch("feast","Where did Groundhog find the carrots?",["Right here on the farm.","At the pond.","In the city."],"Right here on the farm.","🥕"),
        ch("dogfood","“Carrots taste better than dog food.” Who said it?",["Dog","Cat","Bat"],"Dog","🐶")
      ],"Cow, Cat, and Dog tripped on holes; Pig fell over; Bat fell in a hole and met Groundhog. Groundhog made the holes because he was looking for food. He found lots of carrots “right here on the farm”, and Farmer asked “Who took my carrots?” The friends had a carrot feast in the barn."),
      card("Story 2 · Super Pig and the bees","Listen to the story. Choose the answer.",[
        ch("clover","Cow likes clover, but there are ___ on it.",["bees","bugs","birds"],"bees","🐝"),
        ch("sting","What happened to Super Pig’s nose?",["A big bee stung it.","It got very cold.","It turned blue."],"A big bee stung it.","🐽"),
        ch("mud","Where did Super Pig put his nose?",["in the mud at the pond","in the clover","in the barn"],"in the mud at the pond","🟫"),
        ch("roof","Super Pig helped Cat get down from the ___.",["roof","tree","hole"],"roof","🏠"),
        ch("friend","“I am not a very good super pig.” What did Cow say?",["“But you are a super friend.”","“You are a bad pig.”","“Go away, bees!”"],"“But you are a super friend.”","💞")
      ],"Cow likes clover, but there are bees on it. Super Pig chases the bees; a big bee stings his nose, so he puts it in the mud at the pond. He helps Cat down from the roof. “I am not a very good super pig.” “But you are a super friend,” said Cow.")]});

  // ───────── 58. Video "First Grade Wonders At a Pond" (Mrs. Kania) — câu hỏi dựng theo nội dung truyện, không chép nguyên văn cả bài ─────────
  bonus({id:"bonus-video-at-a-pond",remember:["At a Pond by Nancy Finton · Genre: nonfiction","Author’s Purpose: Nancy Finton wanted to write about animals that live at a pond. She wanted readers to see the animals close up."],urls:["https://www.youtube.com/watch?v=v4HEN27yPOA"],title:"At a Pond",source:"Video · Anchor Text · At a Pond by Nancy Finton",
    cards:[card("At a Pond · Who lives at a pond?","Watch and listen. Choose the answer.",[
        multi("frogs","What do frogs do? Choose 3.",["swim","hop","jump","fly"],["swim","hop","jump"],"🐸"),
        ch("rest","Frogs rest on ___ on the pond.",["plants","rocks in the sun","nests"],"plants","🪷"),
        ch("dip","This duck dips its ___ to get bugs.",["bill","tail","foot"],"bill","🦆"),
        ch("eggs","“Who is in the eggs?”",["ducklings — Quack, quack!","fish — Gulp!","frogs — Yum, yum!"],"ducklings — Quack, quack!","🥚"),
        ch("turtles","Turtles swim and swim. Then they stop and ___ in the sun.",["rest","dig","fly"],"rest","🐢"),
        ch("gulp","“A big fish comes up to eat.”",["Gulp!","Quack, quack!","Dip, dip, dip!"],"Gulp!","🐟"),
        multi("more","Which other animals can you see at a pond? Choose 3.",["raccoon","beaver","toad","camel","penguin"],["raccoon","beaver","toad"],"👀")
      ],"Frogs swim, hop, and jump; they rest on plants on the pond. A duck dips its bill to get bugs. Ducks make nests on land — Quack, quack! Turtles swim, then rest in the sun. Fish live in water — Gulp! Other pond animals: egret, raccoon, newt, goldfish, toad, beaver."),
      card("At a Pond · The author","Meet the Author. Author’s Purpose.",[
        ch("author","Who wrote “At a Pond”?",["Nancy Finton","Jim Arnosky","Mrs. Kania"],"Nancy Finton","✍️"),
        ch("city","Nancy Finton loves living and working in a big, busy ___.",["city","farm","forest"],"city","🏙️"),
        ch("purpose","Why did Nancy Finton write “At a Pond”?",["She wanted readers to see the animals that live at a pond close up.","She wanted to tell a made-up story about talking frogs.","She wanted to teach us how to build a nest."],"She wanted readers to see the animals that live at a pond close up.","🎯"),
        ch("draw","Response: Draw a place where animals live ___. Write about your picture.",["together","alone","in the sky"],"together","🖍️")
      ],"Nancy Finton loves living and working in a big, busy city, but sometimes she wishes she were sitting by a quiet pond. Author’s purpose: she wanted to write about animals that live at a pond and wanted readers to see the animals close up.")]});

  // ───────── 59. Homework 03/11 — Claude Artifact "What Animals Do" (Science U2 · Lesson 4 · pages 54–56) ─────────
  // Đã mở đủ: tab Predict, Look (12 thẻ, nút "Show what's happening"), Sort (Show group names, Check, Our table), Talk (Show ideas), nút ⓘ.
  // Câu mô tả từng thẻ và ý trong tab Talk lấy nguyên văn từ trang.
  const DOING=[["heron","Heron","The heron parents bring food to their chicks in the nest.","🐦"],["lion","Lion","The mother lion carries her cub in her mouth to a safe place.","🦁"],
    ["duck","Duck","The ducklings follow their mother. They learn to swim and find food.","🦆"],["cow","Cow","The calf drinks milk from its mother.","🐄"],
    ["kangaroo","Kangaroo","The baby kangaroo, called a joey, stays safe and warm in its mother’s pouch.","🦘"],["orangutan","Orangutan","The mother orangutan stays close while her baby learns to stand and climb.","🦧"],
    ["penguin","Penguin","The penguin feeds its chick food from its beak.","🐧"],["hen","Hen","The chicks hide under their mother’s feathers to stay safe and warm.","🐔"],
    ["cheetah","Cheetah","The cheetah cubs watch their mother. They learn how to hunt.","🐆"],["pig","Pig","The piglets drink milk from their mother.","🐷"],
    ["elephant","Elephant","The big elephants stand around the baby to keep it safe.","🐘"],["polar","Polar Bear","The cubs follow their mother. She shows them how to find food.","🐻‍❄️"]];
  const doingCh=i=>{const others=DOING.filter((_,j)=>j!==i),a=(i*5+3)%others.length;return [DOING[i][2],others[a][2],others[(a+4)%others.length][2]]};
  bonus({id:"bonus-artifact-what-animals-do",subjectKey:"science",urls:["https://claude.ai/artifact/WbXGaapfUyVX5hjH5D2CGB"],title:"What Animals Do",source:"Homework link · Science U2 · Lesson 4 · pages 54–56",
    remember:["Feeding: Parents give food. · Protecting: Parents keep babies safe. · Teaching: Parents show babies how.","Other ways parents care for their offspring: carrying babies on their backs, cleaning and grooming, keeping babies warm, building nests and dens, listening to baby signals like chirps and cries."],
    cards:[...chunk(DOING.map(([id,name,text,icon],i)=>({...ch(id,`${name}: Who is the parent? Who is the baby? What is the parent doing?`,doingCh(i),text,icon),img:`assets/2026-11-03/card-${id}.webp`,bigImg:true})),6).map((fields,i)=>
        card(`Look at the photo cards (${i+1}/2)`,"Tap “Show what’s happening”. Choose what the picture shows.",fields,fields.map(f=>f.answer).join(" · "))),
      card("Let’s talk about it (page 56)","Show ideas.",[
        sel("feed","Feeding: ___",["food and milk help babies grow big and strong.","babies stay safe from danger and cold.","babies learn how to find food and live on their own."],"food and milk help babies grow big and strong.","🍼"),
        sel("protect","Protecting: ___",["food and milk help babies grow big and strong.","babies stay safe from danger and cold.","babies learn how to find food and live on their own."],"babies stay safe from danger and cold.","🛡️"),
        sel("teach","Teaching: ___",["food and milk help babies grow big and strong.","babies stay safe from danger and cold.","babies learn how to find food and live on their own."],"babies learn how to find food and live on their own.","🎓"),
        multi("ways","What are some other ways parents care for their offspring? Choose 5.",["Carrying babies on their backs","Cleaning and grooming","Keeping babies warm","Building nests and dens","Listening to baby signals, like chirps and cries","Leaving babies alone in the cold","Taking food away from babies"],["Carrying babies on their backs","Cleaning and grooming","Keeping babies warm","Building nests and dens","Listening to baby signals, like chirps and cries"],"💞")
      ],"These behaviors help babies survive because… Feeding: food and milk help babies grow big and strong. Protecting: babies stay safe from danger and cold. Teaching: babies learn how to find food and live on their own. Other ways parents care: carrying babies on their backs, cleaning and grooming, keeping babies warm, building nests and dens, listening to baby signals like chirps and cries.")]});

  // ───────── 60. Video "Simple phonics (final consonant blends) phase 4" (Simply Phonics) — Phonics 03/11 ─────────
  const FCB=[["bank","nk","🏦"],["think","nk","🤔"],["sunk","nk","🚣"],["last","st","🏁"],["rest","st","😴"],["fist","st","✊"],["sand","nd","🏖️"],["bend","nd","↪️"],["fund","nd","🪙"],
    ["camp","mp","⛺"],["chimp","mp","🐒"],["jump","mp","🦘"],["raft","ft","🛶"],["left","ft","⬅️"],["soft","ft","🧸"]],FCB_BL=["nk","st","nd","mp","ft"];
  bonus({id:"bonus-video-final-consonant-blends",urls:["https://www.youtube.com/watch?v=ZxlPKVURslA"],title:"Final consonant blends",source:"Video · Simply Phonics phase 4",
    remember:["Some consonants can be blended to make a slightly different sound.","Final consonant blends appear at the end of words: bump, tank.","nk: bank, think, sunk · st: last, rest, fist · nd: sand, bend, fund · mp: camp, chimp, jump · ft: raft, left, soft"],
    cards:[card("Final consonant blends","Watch the video. Choose the answer.",[
        ch("where","Final consonant blends appear at the ___ of words.",["end","start","middle"],"end","🔚"),
        ch("bump","“bump” — which blend is at the end?",["mp","nk","st"],"mp","💥"),
        ch("tank","“tank” — which blend is at the end?",["nk","nd","ft"],"nk","🛢️"),
        multi("five","Which final consonant blends are in the video? Choose 5.",["nk","st","nd","mp","ft","sh","ch"],["nk","st","nd","mp","ft"],"🔤")
      ],"Some consonants can be blended to make a slightly different sound. Final consonant blends appear at the end of words: bump (mp), tank (nk). Blends in the video: nk, st, nd, mp, ft."),
      ...chunk(FCB.map(([w,b,icon])=>sel(w,w,FCB_BL,b,icon)),8).map((fields,i)=>
        card(`Read these words (${i+1}/2)`,"Read these words containing final consonant blends. Choose the blend.",fields,fields.map(f=>`${f.id} (${f.answer})`).join(" · ")))]});

  // ───────── 61. Video "Gerunds - Present Continuous (-ing) Song" (Rockin' English Lessons) — Structural Analysis -ing 04/11 ─────────
  const RING=[["eat","eating",["eats","eated"],"🍎"],["drink","drinking",["drinks","drinked"],"🥤"],["sleep","sleeping",["sleeps","sleped"],"😴"],
    ["dream","dreaming",["dreams","dreamed"],"💭"],["read","reading",["reads","readed"],"📖"],["write","writing",["writes","writeing"],"✍️"],
    ["listen","listening",["listens","listend"],"👂"],["talk","talking",["talks","talkking"],"🗣️"],["laugh","laughing",["laughs","laughed"],"😂"],
    ["cry","crying",["cries","cryed"],"😢"],["walk","walking",["walks","walked"],"🚶"],["sing","singing",["sings","singed"],"🎤"]];
  bonus({id:"bonus-video-ing-song",urls:["https://www.youtube.com/watch?v=b7IjgaG9NOI"],title:"-ing Song",source:"Video · Rockin’ English Lessons · Present Continuous (-ing) Song",
    remember:["Add -ing to an action word to tell what he is doing now: eat → eating · drink → drinking · sleep → sleeping · read → reading · write → writing · sing → singing"],
    cards:[card("Add -ing","Watch the video. Add -ing to the action word.",RING.map(([w,a,x,e])=>ch(`r-${w}`,`${w} + ing = ___`,[a,...x],a,e)),RING.map(([w,a])=>`${w} → ${a}`).join(" · ")),
      card("What is he doing?","Choose the word with -ing.",[
        ch("apple","He is ___ an apple.",["eating","drinking","sleeping"],"eating","🍎"),
        ch("water","He is ___ water.",["drinking","eating","reading"],"drinking","💧"),
        ch("book","He is ___ a book.",["reading","singing","crying"],"reading","📖"),
        ch("song","He is ___ a song.",["singing","walking","talking"],"singing","🎵")
      ],"He is eating an apple. · He is drinking water. · He is reading a book. · He is singing a song.")]});

  // ───────── 62. Wordwall 119464473 "verbs -ed or -ing" (Quiz; đáp án isCorrect trong content-model JSON) ─────────
  const WWI=[["Yesterday, I ___ (play) football.","played","playing"],["He is ___ (sing) now.","singing","sang"],["Ahmed ___ (watch) TV yesterday.","watched","watching"],
    ["I am ___ (visit) my family now.","visiting","visited"],["They are ___ (go) to the school now.","going","went"],["Ahmed ___ (visit) Egypt last week.","visited","visiting"],
    ["Ahmed is ___ (swim) in the pool today.","swimming","swam"],["Ahmed ___ (paint) a picture yesterday.","painted","painting"],
    ["Ahmed ___ (jump) on the trampoline last week.","jumped","jumping"],["I am ___ with my family.","staying","stayed"]];
  bonus({id:"bonus-wordwall-verbs-ed-ing",urls:["https://wordwall.net/resource/119464473/verbs-ed-or-ing"],title:"Verbs -ed or -ing",source:"Game · Wordwall · verbs -ed or -ing",
    remember:["is / am / are + -ing = happening now: He is singing now. · I am visiting my family now.","yesterday / last week: Ahmed watched TV yesterday. · Ahmed visited Egypt last week."],
    cards:[card("-ed or -ing?","Choose the correct word.",WWI.map(([q,a,x],i)=>ch(`w${i}`,q,[a,x],a,"✏️")),WWI.map(([q,a])=>q.replace(/___( \(\w+\))?/,a)).join(" · "))]});

  // ───────── 63. Video "The Apostrophe Song" (MC Grammar) — Grammar: Possessive Nouns 04/11 ─────────
  bonus({id:"bonus-video-apostrophe-song",urls:["https://www.youtube.com/watch?v=QlOdsZhcKHE"],title:"The Apostrophe Song",source:"Video · MC Grammar · The Apostrophe Song",
    remember:["Apostrophes: possess or omit.","Possession: when you possess something, that means you own it. Put the apostrophe after the owner (MC Grammar’s voice) or owners (the kids’ choice).","Omission: You are → You’re · I am → I’m"],
    cards:[card("The Apostrophe Song","Watch the video. Choose the answer.",[
      ch("two","What are the two ways to use an apostrophe?",["possess and omit","add and take away","read and write"],"possess and omit","🎤"),
      ch("own","When you possess something, that means you ___ it.",["own","lose","eat"],"own","🔑"),
      ch("after","To show who owns something, put the apostrophe after the ___.",["owner","last word","first letter"],"owner","📍"),
      ch("mc","The voice of MC Grammar (one person) = MC ___ voice",["Grammar’s","Grammars’","Grammars"],"Grammar’s","🗣️"),
      ch("kids","The choice of the kids (more than one kid) = the ___ choice",["kids’","kid’s","kids"],"kids’","🧒"),
      ch("youre","Omit: You are a star! → ___ a star!",["You’re","Your","Youre"],"You’re","⭐"),
      ch("im","Omit: I am your teacher. → ___ your teacher.",["I’m","Im","I’am"],"I’m","🧑‍🏫")
    ],"Apostrophes: possess or omit. Possess = own: MC Grammar’s voice (one owner) · the kids’ choice (more than one owner). Omit: You are → You’re · I am → I’m.")]});

  // ───────── 64. Wordwall 123033853 "Animal behaviours" (Gameshow quiz; đáp án isCorrect trong content-model JSON) — Science homework 05/11 ─────────
  const WWB=[["What is behaviour?","The way a person, animal, or thing acts or does something",["The way a person, animal or thing gets something from its parents"]],
    ["What is learn?","Learn means to gain knowledge or a skill",["Learn means to gain food and water"]],
    ["What is signal?","is a sound or movement that gives information",["is the food an animal eats"]],
    ["Which is an animal behaviour?","feeding",["chicken","family","happy"]],
    ["What are the 4 animal behaviours?","Teaching, protecting, feeding and taking care",["Food, toys, teaching and eating"]],
    ["What do baby birds do to signal when they are ready to eat?","They open their mouths and make sounds",["They open their mouths and sing a song"]],
    ["What is it called when chimpanzees clean each other?","grooming",["eating","playing","bathing"]],
    ["Why do animals groom each other?","To clean each other",["To taste what their friends taste like"]],
    ["Are polar bears born knowing how to find food?","No",["Yes"]],
    ["Are dolphins born knowing how to swim?","Yes",["No"]]];
  bonus({id:"bonus-wordwall-animal-behaviours",subjectKey:"science",urls:["https://wordwall.net/resource/123033853/khoa-h%E1%BB%8Dc/animal-behaviours"],title:"Animal behaviours",source:"Game · Wordwall · Animal behaviours",
    remember:["Animal behaviours: teaching, protecting, feeding and taking care","Grooming: chimpanzees clean each other.","Baby birds open their mouths and make sounds to signal when they are ready to eat.","Polar bears are not born knowing how to find food. Dolphins are born knowing how to swim."],
    cards:[card("Animal behaviours","Choose the correct answer.",WWB.map(([q,a,x],i)=>{const yn=a==="Yes"||a==="No";return (yn?fixed:ch)(`b${i}`,q,yn?["Yes","No"]:[a,...x],a,"🐾")}),WWB.map(([q,a])=>`${q} ${a}`).join(" · "))]});

  // ───────── 65. Video "Community Helpers for Kids" (Kids Academy) — LA warm-up 05/11 (Unit 2 Week 4) ─────────
  // Video không có lời: nội dung đọc từ ảnh khung hình (storyboard) — 3 từ role · research · transportation và 3 câu đố Community Helper Trivia.
  bonus({id:"bonus-video-community-helpers",urls:["https://www.youtube.com/watch?v=jt2q1cHsH6E"],title:"Community Helpers",source:"Video · Kids Academy · Community Helpers",
    remember:["Community Helper Trivia: a hairdresser cuts hair · a librarian helps you research · a bus driver gives you transportation"],
    cards:[card("Community Helper Trivia","Watch the video. Which community helper can help?",[
      fixed("hair","1. A girl has long hair. She wants a haircut. Who can help her?",["hairdresser","tailor","butcher","lumberjack"],"hairdresser","💇"),
      fixed("library","2. A boy wants to research an animal. Who can help him find books?",["mechanic","librarian","grocery store clerk","detective"],"librarian","📚"),
      fixed("bus","3. A boy wants to go from his house to the store. Who can take him there?",["pilot","boat captain","bus driver","race car driver"],"bus driver","🚌"),
      ch("transport","A bus, a car, a boat and a plane are kinds of ___.",["transportation","research","food"],"transportation","🚗"),
      ch("research","You use books, a computer and a globe to ___.",["research","cook","drive"],"research","🌍")
    ],"1. hairdresser · 2. librarian (research) · 3. bus driver (transportation). Bus, car, boat, plane = transportation. Books, computer, globe = research.")]});

  // ───────── 66. Video "Digraphs" (Jack Hartmann) — Phonics: Consonant Digraphs 05/11 ─────────
  const DGS=["sh","th","ch","ph","wh"];
  const DGW=[["shake","sh","🫨"],["shine","sh","✨"],["shark","sh","🦈"],["thunder","th","⛈️"],["thirty","th","3️⃣"],["thumb","th","👍"],
    ["chew","ch","😋"],["chair","ch","🪑"],["cheese","ch","🧀"],["phone","ph","📱"],["photo","ph","📷"],["phonics","ph","🔤"],
    ["whale","wh","🐋"],["wheel","wh","🛞"],["white","wh","⚪"]];
  bonus({id:"bonus-video-digraphs-song",urls:["https://www.youtube.com/watch?v=NK8_Tvu6bJk"],title:"Digraphs Song",source:"Video · Jack Hartmann · Digraphs",
    remember:["Digraphs have two letters. Digraphs make one sound: sh · th · ch · ph · wh"],
    cards:[card("What is a digraph?","Watch the video. Choose the answer.",[
      ch("two","Digraphs have ___ letters.",["two","one","three"],"two","✌️"),
      ch("one","Digraphs make ___ sound.",["one","two","three"],"one","☝️"),
      ch("sh","Letter s says /s/. Letter h says /h/. Put the letters together and they make a new sound: ___",["/sh/","/s/","/h/"],"/sh/","🔊")
    ],"Digraphs have two letters. Digraphs make one sound. s + h → /sh/."),
      ...chunk(DGW.map(([w,d,icon])=>sel(w,w,DGS,d,icon)),8).map((fields,i)=>
        card(`Which digraph? (${i+1}/2)`,"Say the word. Which digraph do you hear at the beginning?",fields,fields.map(f=>`${f.id} (${f.answer})`).join(" · ")))]});

  // ───────── 67. Baamboozle 425808 "Proper and Common Nouns" (21 câu, câu 14 trùng câu 2 → bỏ) — Grammar 06/11 ─────────
  const BPN=[["Harry Potter","proper"],["McDonald's","proper"],["cookie","common"],["Honda","proper"],["restaurant","common"],["day","common"],["car","common"],
    ["Oreo","proper"],["girl","common"],["Walmart","proper"],["Monday","proper"],["mountain","common"],["Justin Bieber","proper"],["boy","common"],
    ["Taylor Swift","proper"],["movie","common"],["book","common"],["zoo","common"],["store","common"],["Saturn","proper"]];
  bonus({id:"bonus-baamboozle-proper-common-nouns",urls:["https://www.baamboozle.com/game/425808"],title:"Proper and Common Nouns",source:"Game · Baamboozle · Proper and Common Nouns",
    remember:["Proper nouns (names, begin with a capital letter): Harry Potter · McDonald's · Honda · Oreo · Walmart · Monday · Saturn","Common nouns: cookie · restaurant · day · car · girl · mountain · boy · movie · book · zoo · store"],
    cards:chunk(BPN.map(([w,a],i)=>fixed(`n${i}`,`Is "${w}" a common noun or proper noun?`,["common","proper"],a,a==="proper"?"🔠":"🔡")),10).map((fields,i)=>
      card(`Common or proper? (${i+1}/2)`,"Choose common or proper.",fields,fields.map(f=>`${f.label.match(/"(.+)"/)[1]}: ${f.answer}`).join(" · ")))});

  // ───────── 68. Video "Thump Thump Helps Out" (Wonders Grade 1 Shared Read) — LA 06/11 ─────────
  bonus({id:"bonus-video-thump-thump",urls:["https://www.youtube.com/watch?v=WmjIStt45Kk"],title:"Thump Thump Helps Out",source:"Video · Wonders Shared Read · Thump Thump Helps Out",
    remember:["Thump Thump Helps Out (fantasy): the bus got stuck in the mud → Thump Thump thumped → big rabbits rushed to help fix the bus."],
    cards:[card("Thump Thump Helps Out","Watch the video. Choose the answer.",[
      fixed("first","What happens FIRST?",["Thump Thump thumps a lot, and the little rabbits say “Hush!”","Thump Thump’s bus hits a rock.","The big rabbits fix the bus."],"Thump Thump thumps a lot, and the little rabbits say “Hush!”","1️⃣"),
      fixed("next","What happens NEXT?",["Thump Thump’s bus hits a rock and gets stuck in the mud.","The kids get home fast.","Thump Thump thumps a lot just for fun."],"Thump Thump’s bus hits a rock and gets stuck in the mud.","➡️"),
      fixed("then","What does Thump Thump do to help?",["He thumps and thumps and thumps.","He pushes the bus.","He calls on the phone."],"He thumps and thumps and thumps.","🥁"),
      fixed("last","What happens LAST?",["The big rabbits want Thump Thump to thump loud and long if a rabbit needs help.","The little rabbits say “Hush!”","The bus hits a rock."],"The big rabbits want Thump Thump to thump loud and long if a rabbit needs help.","🔚"),
      ch("who","Who is the bus driver?",["Thump Thump","Miss Sheldon","a big rabbit"],"Thump Thump","🚌")
    ],"First Thump Thump thumps a lot and the little rabbits say “Hush!” Next his bus hits a rock and gets stuck in the mud. He thumps and thumps, and the big rabbits rush to help fix the bus. Last, the big rabbits want him to thump loud and long if a rabbit needs help.")]});

  // ───────── 69. Video "The Three Billy Goats Gruff" (A Thousand Little Dreams) — Close Reading 06/11 (đọc từ storyboard) ─────────
  const GOATS=["Big Billy","Bigger Billy","Biggest Billy"];
  bonus({id:"bonus-video-billy-goats-gruff",urls:["https://www.youtube.com/watch?v=zNlgGhYVxYU"],title:"The Three Billy Goats Gruff",source:"Video · A Thousand Little Dreams · The Three Billy Goats Gruff",
    remember:["The Three Billy Goats Gruff: Big Billy (little), Bigger Billy, Biggest Billy and a grumpy troll.","When we are kind, and when we share, everybody is happy."],
    cards:[card("The Three Billy Goats Gruff","Watch the video. Choose the answer.",[
      sel("little","Which goat is little and always hungry?",GOATS,"Big Billy","🐐"),
      sel("jump","Which goat likes to jump and play?",GOATS,"Bigger Billy","🤸"),
      sel("brave","Which goat is big, strong and brave?",GOATS,"Biggest Billy","💪"),
      ch("why","Why do the goats want to cross the bridge?",["to eat fresh green grass","to find the troll","to swim in the river"],"to eat fresh green grass","🌿"),
      ch("troll","Who lives under the bridge?",["a grumpy troll","a big fish","a farmer"],"a grumpy troll","👹"),
      ch("wait","Bigger Billy says: “Please don’t eat me! Wait for my ___. He is the biggest!”",["brother","mother","friend"],"brother","👬"),
      ch("bump","What does Biggest Billy do to the troll?",["He bumps the troll off the bridge. SPLASH!","He gives the troll a cake.","He runs away."],"He bumps the troll off the bridge. SPLASH!","💥"),
      ch("stick","The troll cannot swim. How do the goats help?",["They pull him out with a long stick.","They call a boat.","They throw grass."],"They pull him out with a long stick.","🪵"),
      ch("sorry","Why was the troll grumpy?",["He was hungry and alone.","He did not like grass.","He was too hot."],"He was hungry and alone.","😢"),
      fixed("end","How does the story end?",["The troll becomes the goats’ friend.","The troll eats the goats.","The goats never come back."],"The troll becomes the goats’ friend.","🤝"),
      ch("message","What is the message of the story?",["When we are kind, and when we share, everybody is happy.","Big goats always win.","Never cross a bridge."],"When we are kind, and when we share, everybody is happy.","💛")
    ],"Big Billy is little and hungry · Bigger Billy likes to jump and play · Biggest Billy is big, strong and brave. They want to eat the green grass across the bridge. Biggest Billy bumps the grumpy troll into the river. The troll cannot swim, so the goats pull him out with a long stick. He was hungry and alone. He says sorry and becomes their friend. When we are kind, and when we share, everybody is happy.")]});
  // ───────── 70. Video "The Chicks and the Fox" (Little Fox · Bat and Friends) — Close Reading 09/11 (đọc phụ đề từ storyboard) ─────────
  bonus({id:"bonus-video-chicks-and-fox",urls:["https://www.youtube.com/watch?v=b-L-eY7boWA"],title:"The Chicks and the Fox",source:"Video · Little Fox · Bat and Friends · The Chicks and the Fox",
    remember:["The Chicks and the Fox: Bat found a soft, yellow chick in the barn. The chick must go to its mother.","A fox came to the farm. Bat and his friends made some noise, and the fox ran far."],
    cards:[card("The thing in the barn","Watch the video. Choose the answer.",[
      ch("saw","What did Bat see in the barn?",["something brown and hard","a big red apple","a little white dog"],"something brown and hard","🦇"),
      ch("hat","Cow asked, “Is it a hat?” What did Bat say?",["“It is not a hat.”","“Yes, it is a hat.”","“It is a box.”"],"“It is not a hat.”","🎩"),
      ch("box","Who asked, “Is it a box?”",["Pig","Cow","Cat"],"Pig","📦"),
      ch("rock","Cat said, “A rock is brown and hard. A rock can be small too.” Was it a rock?",["No, it was not a rock.","Yes, it was a rock."],"No, it was not a rock.","🪨"),
      ch("cheep","The new thing was yellow. What did it say?",["“Cheep! Cheep!”","“Moo! Moo!”","“Oink! Oink!”"],"“Cheep! Cheep!”","🐥"),
      ch("story","Cow said, “But you have something too.” What did Bat have?",["a story about the thing in the barn","a new hat","a big box"],"a story about the thing in the barn","📖")
    ],"Bat saw something brown and hard in the barn. It was not a hat, a box, or a rock. The thing was a soft, yellow chick. It said, “Cheep! Cheep!” The chick must go to its mother. Cow said Bat has a story to tell his friends."),
    card("The fox","Watch the video. Choose the answer.",[
      ch("henhouse","Pig said, “The fox will see the henhouse.” What will the fox do?",["It will eat the hens.","It will build a house.","It will sleep."],"It will eat the hens.","🐔"),
      ch("cat","Where did Cat watch from?",["the windmill","the apple tree","the henhouse"],"the windmill","🌬️"),
      ch("noise","Bat swooped down at the fox. What noises did they make?",["“Hiss!” and “Moo!”","“Cheep!” and “Quack!”","“Woof!” and “Baa!”"],"“Hiss!” and “Moo!”","📢"),
      ch("woke","The noise woke up someone. Who?",["Dog","Cow","the hens"],"Dog","🐶"),
      ch("thanks","What did Dog say?",["“Thank you.”","“Go away.”","“Good night.”"],"“Thank you.”","🙏"),
      ch("message","What does the story teach us?",["Friends can work together to keep others safe.","Foxes are good friends.","Never go into a barn."],"Friends can work together to keep others safe.","🤝")
    ],"A fox came to the farm. Pig said the fox would eat the hens. They let Dog sleep and made a plan. Cow hid behind the henhouse, Pig behind the tractor, Cat watched from the windmill and Bat went to an apple tree. Bat swooped down at the fox. Hiss! Moo! The fox ran far. The noise woke up Dog. “Thank you,” said Dog. Friends can work together to keep others safe.")]});

  // ───────── 71. Game Baamboozle 900749 "2 Syllables Word (Closed Syllables)" — LA 09/11 (25 từ; "insect" lặp 2 lần → giữ 1) ─────────
  const CLOSED=["gob-lin","hic-cup","sel-fish","kit-ten","in-sect","nut-meg","back-pack","nap-kin","in-ject","sand-wich","fran-tic","splen-did","sub-mit","cac-tus","mas-cot","den-tist","con-tent","tab-let","plas-tic","sun-tan","tan-trum","bas-ket","un-plug","con-test","cob-web"];
  const splitAt=(word,i)=>`${word.slice(0,i)}-${word.slice(i)}`;
  bonus({id:"bonus-baamboozle-closed-syllables",urls:["https://www.baamboozle.com/game/900749"],title:"2 Syllables Word (Closed Syllables)",source:"Game · Baamboozle · 2 Syllables Word (Closed Syllables)",
    remember:["Closed syllables: each part ends in a consonant and has one vowel letter → the vowel sound is short: gob-lin · kit-ten · nap-kin · bas-ket · cob-web"],
    cards:chunk(CLOSED.map(answer=>{const word=answer.replace("-",""),i=answer.indexOf("-");
      return ch(word,`Split the word into two closed syllables: ${word}`,[answer,splitAt(word,i-1),splitAt(word,i+1)],answer,"✂️")}),13).map((fields,i)=>
      card(`Closed syllables (${i+1}/2)`,"Choose the correct way to split the word.",fields,fields.map(f=>f.answer).join(" · ")))});

  // ───────── 72. Video "Syllables!" (Scratch Garden) — LA 10/11 (đọc từ storyboard: chữ trên màn hình chia âm tiết) ─────────
  const NUM=["1","2","3","4"];
  const SYL=[["ball","ball"],["acorn","a·corn"],["unicorn","un·i·corn"],["invisible","in·vi·si·ble"],["seven","se·ven"],["cat","cat"],["scratch","scratch"],["garden","gar·den"],["January","Jan·u·ar·y"],["spectacles","spec·ta·cles"],["elephant","e·le·phant"],["watermelon","wa·ter·mel·on"]];
  bonus({id:"bonus-video-syllables",urls:["https://www.youtube.com/watch?v=9S7DY2lgJlU"],title:"Syllables!",source:"Video · Scratch Garden · Syllables!",
    remember:["Syllables: dog (1) · ap-ple (2) · la-dy-bug (3) · sal-a-man-der (4)","ball (1) · gar-den (2) · un-i-corn (3) · wa-ter-mel-on (4)"],
    cards:[card("One, two, three, four syllables","Watch the video. Choose the answer.",[
      sel("dog","How many syllables are in “dog”?",NUM,"1","🐶"),
      sel("apple","How many syllables are in “apple”?",NUM,"2","🍎"),
      ch("apple-split","How does the video split “apple”?",["ap · ple","a · pple","app · le"],"ap · ple","✂️"),
      sel("ladybug","How many syllables are in “ladybug”?",NUM,"3","🐞"),
      ch("ladybug-split","How does the video split “ladybug”?",["la · dy · bug","lad · ybug","lady · b · ug"],"la · dy · bug","✂️"),
      sel("salamander","How many syllables are in “salamander”?",NUM,"4","🦎"),
      ch("salamander-split","How does the video split “salamander”?",["sal · a · man · der","sa · la · mander","salam · an · der"],"sal · a · man · der","✂️")
    ],"dog (1) · ap · ple (2) · la · dy · bug (3) · sal · a · man · der (4)"),
    card("Words from the video","How many syllables does the word have?",SYL.map(([word,parts])=>sel(word.toLowerCase(),word,NUM,String(parts.split("·").length),"👏")),
      SYL.map(([,parts])=>parts).join(" · "))]});

  // ───────── 73. Game Baamboozle 118972 "1 Syllable, 2 Syllables, 3 Syllables!" — LA 10/11 (32 từ, đáp án nguyên văn) ─────────
  const SYL3=[["queen","queen"],["remember","re/mem/ber"],["game","game"],["dog","dog"],["space","space"],["library","li/brar/y"],["mountain","moun/tain"],["cat","cat"],["computer","com/pu/ter"],["pineapple","pine/ap/ple"],["mango","man/go"],["flower","flow/er"],["alphabet","al/pha/bet"],["pencil","pen/cil"],["strawberry","straw/ber/ry"],["butterfly","but/ter/fly"],
    ["halloween","ha/llo/ween"],["piano","pi/a/no"],["pumpkin","pump/kin"],["internet","in/ter/net"],["morning","morn/ing"],["house","house"],["notebook","note/book"],["astronaut","as/tro/naut"],["problem","prob/lem"],["galaxy","ga/lax/y"],["tower","tow/er"],["pancake","pan/cake"],["lantern","lan/tern"],["orange","or/ange"],["waterfall","wa/ter/fall"],["cape","cape"]];
  bonus({id:"bonus-baamboozle-syllables-123",urls:["https://www.baamboozle.com/game/118972"],title:"1 Syllable, 2 Syllables, 3 Syllables!",source:"Game · Baamboozle · 1 Syllable, 2 Syllables, 3 Syllables!",
    remember:["1 syllable: queen · game · dog · cat · house","2 syllables: moun/tain · pen/cil · pump/kin · note/book","3 syllables: re/mem/ber · com/pu/ter · but/ter/fly · wa/ter/fall"],
    cards:chunk(SYL3.map(([word,parts])=>sel(word,`How many syllables? ${word}`,["1","2","3"],String(parts.split("/").length),"👏")),16).map((fields,i)=>
      card(`Count the syllables (${i+1}/2)`,"Say the word. Clap the syllables. Choose 1, 2 or 3.",fields,SYL3.slice(i*16,i*16+16).map(([w,p])=>`${p} ${p.split("/").length}`).join(" · ")))});

  // ───────── 74. Big Book "The Story of Martin Luther King Jr." (Johnny Ray Moore; Drive folder Unit 2_Week 4) — LA 11/11
  //            (câu hỏi dựng từ nội dung từng trang sách, không chép nguyên văn) ─────────
  bonus({id:"bonus-bigbook-mlk",urls:["https://drive.google.com/drive/folders/1ZMWcDyl7pUDWeSug4w2w7CgdjpUmfmnT"],title:"The Story of Martin Luther King Jr. (Big Book)",source:"Big Book · The Story of Martin Luther King Jr. (Johnny Ray Moore)",
    remember:["Biography: the story of a real person’s life, written by another person.","Martin Luther King Jr. was born in 1929 in Atlanta, Georgia. He had a dream: everyone can go to any school, eat in any restaurant and drink from any water fountain."],
    cards:[card("Martin as a boy","Think about the Big Book. Choose the answer.",[
      ch("when","We celebrate the birthday of Martin Luther King Jr. every ___.",["January","July","December"],"January","📅"),
      ch("liked","Martin liked to go to ___.",["school","the zoo","the beach"],"school","🏫"),
      ch("more","Martin always did ___ than his teachers asked him to do.",["more","less","nothing"],"more","📚"),
      ch("fixing","Martin’s school was old. It needed a lot of ___.",["fixing","books","children"],"fixing","🔨"),
      ch("sign","Martin had to find a water fountain with a sign. What did the sign read?",["COLORED","WHITE","STOP"],"COLORED","🚰"),
      ch("best","Martin was angry. He wanted to go to the ___ school.",["best","oldest","smallest"],"best","⭐")
    ],"Every January we celebrate his birthday. Martin liked school and always did more than his teachers asked. His school was old and needed a lot of fixing. He had to find a water fountain with a sign that read “COLORED.” He wanted to go to the best school."),
    card("Martin’s dream","Think about the Big Book. Choose the answer.",[
      fixed("first","What happens FIRST in the book?",["Martin is born in Atlanta, Georgia.","Martin speaks to more than 200,000 people.","Martin makes his dream come true."],"Martin is born in Atlanta, Georgia.","1️⃣"),
      fixed("next","Martin grew up. What did he become NEXT?",["a preacher","a teacher","a doctor"],"a preacher","➡️"),
      ch("true","Martin made his dream come ___.",["true","back","down"],"true","🌟"),
      ch("like","At the end, we dream our dreams, just like ___.",["Martin Luther King Jr.","Nell the elephant","Thump Thump"],"Martin Luther King Jr.","💭")
    ],"Martin was born in 1929 in Atlanta, Georgia. When he grew up, he became a preacher and spoke to more than 200,000 people. Martin made his dream come true. Now we can all dream our dreams, just like Martin Luther King Jr.")]});

  // ───────── 75. Video "What Are Common and Proper Nouns?" (Tutoring Hour) — LA 11/11 (đọc từ storyboard: các cặp danh từ trên cuộn giấy) ─────────
  const NOUN_PAIRS=[["boy","Oliver","👦"],["girl","Scarlet","👧"],["cat","Fluffy","🐱"],["park","Horizon Park","🛝"],["car","Lamborghini","🚗"],["school","Pleasant Grove Elementary School","🏫"],
    ["continents","North America","🌎"],["mountains","The Rockies","🏔️"],["river","The Mississippi River","🏞️"],["city","Chicago","🏙️"],["dragon","Sydney","🐉"]];
  bonus({id:"bonus-video-common-proper-nouns",urls:["https://www.youtube.com/watch?v=ZHwBhVsaqK8"],title:"What Are Common and Proper Nouns?",source:"Video · Tutoring Hour · Common and Proper Nouns",
    remember:["A common noun is a general name given to a person, place, or thing. It is written in lowercase unless it starts a sentence.","A proper noun is a specific name given to a person, place, or thing. It always begins with an uppercase letter.","boy → Oliver · park → Horizon Park · city → Chicago · river → The Mississippi River"],
    cards:[card("Common noun or proper noun?","Watch the video. Choose the answer.",[
      fixed("common","A common noun is a ___ name given to a person, place, or thing.",["general","specific"],"general","📝"),
      fixed("proper","A proper noun is a ___ name given to a person, place, or thing.",["specific","general"],"specific","🏷️"),
      ch("upper","A proper noun always begins with ___.",["an uppercase letter","a lowercase letter","a number"],"an uppercase letter","🔠"),
      ch("lower","A common noun is written in lowercase unless it ___.",["starts a sentence","is a place","is long"],"starts a sentence","🔡")
    ],"Use a common noun to talk about something in general: boy, park, city. Use a proper noun to be specific: Oliver, Horizon Park, Chicago. A proper noun always begins with an uppercase letter."),
    card("Find the proper noun","The wizard shows a common noun. Which proper noun goes with it?",NOUN_PAIRS.map(([common,proper,icon],i)=>
      ch(common,`Common noun: ${common}. Which one is a proper noun for it?`,[proper,NOUN_PAIRS[(i+1)%NOUN_PAIRS.length][0],NOUN_PAIRS[(i+3)%NOUN_PAIRS.length][0]],proper,icon)),
      NOUN_PAIRS.map(([c,p])=>`${c} → ${p}`).join(" · "))]});

  // ───────── 76. Game Baamboozle 1743329 "Common and Proper Nouns" — LA 11/11 (đáp án nguyên văn; bỏ 7 câu "Choose the correct
  //            abbreviation" vì các lựa chọn chỉ khác chữ hoa/dấu chấm (Ms./ms/MS), hệ thống chấm bỏ qua hoa thường và dấu câu;
  //            câu "Lotte Tower" lặp 2 lần → giữ 1) ─────────
  const BZ_NOUNS=[
    ["Find the proper noun in the sentence: “Ms. Erica is the art teacher.”",["art teacher","Ms. Erica"],"Ms. Erica"],
    ["Find the proper noun in the sentence: “I will go to Jeju Island next week.”",["I","Jeju Island","next week"],"Jeju Island"],
    ["Find the common noun in the sentence: “I can see Lotte Tower from my home.”",["Lotte Tower","home"],"home"],
    ["Find the common noun in the sentence: “Billy went to the amusement park.”",["amusement park","Billy"],"amusement park"],
    ["Find the proper noun in the sentence: “We met at Mcdonalds at noon.”",["McDonalds","noon","We"],"McDonalds"],
    ["Find the proper noun in the sentence: “I can see Lotte Tower from my home.”",["home","Lotte Tower"],"Lotte Tower"],
    ["Which of the following is a proper noun?",["swimming pool","New York City","park","museum"],"New York City"],
    ["Find the common noun in the sentence: “My teacher baked a cake.”",["teacher","baked"],"teacher"],
    ["Find the proper noun in the sentence: “Lisa tied a ribbon in her hair.”",["ribbon","Lisa","her hair"],"Lisa"],
    ["Find the common noun in the sentence: “Next week, my friends and I will go to Legoland!”",["friends","Legoland"],"friends"],
    ["Find the proper noun in the sentence: “Everland is the best amusement park!”",["amusement park","Everland"],"Everland"],
    ["Find the common noun in the sentence: “The students went to Lotte World.”",["Lotte World","students"],"students"],
    ["Find the common noun in the sentence: “I like to play on my computer.”",["my","play","computer"],"computer"],
    ["Find the common noun in the sentence: “Ms. Erica is the art teacher.”",["Ms. Erica","teacher"],"teacher"],
    ["Choose the correct proper noun: “Shaun loves to eat cake!”",["Shaun","cake"],"Shaun"],
    ["Find the common noun in the sentence: “Everland is the best amusement park!”",["amusement park","Everland"],"amusement park"],
    ["Find the proper noun in the sentence: “My birthday is in April.”",["April","My","birthday"],"April"],
    ["Which of the following is a common noun?",["Samsung","Ratatouille","bottle","George"],"bottle"]];
  bonus({id:"bonus-baamboozle-common-proper-nouns",urls:["https://www.baamboozle.com/game/1743329"],title:"Common and Proper Nouns",source:"Game · Baamboozle · Common and Proper Nouns",
    remember:["Proper nouns: Ms. Erica · Jeju Island · Lotte Tower · Everland · New York City · April","Common nouns: home · teacher · friends · students · computer · bottle"],
    cards:chunk(BZ_NOUNS.map(([label,choices,answer],i)=>ch(`bz${i+1}`,label,choices,answer,/common/i.test(label)?"🔡":"🔠")),9).map((fields,i)=>
      card(`Common and proper nouns (${i+1}/2)`,"Choose the correct answer.",fields,BZ_NOUNS.slice(i*9,i*9+9).map(([,,a])=>a).join(" · ")))});

  // ───────── 77. Video "Nell's Books" (Literature Anthology pages 64–79, đọc to) — LA 11/11 (câu hỏi dựng từ từng trang, không chép nguyên văn) ─────────
  bonus({id:"bonus-video-nells-books",urls:["https://www.youtube.com/watch?v=jvfgUSXTmEw"],title:"Nell’s Books",source:"Video · Literature Anthology · Nell’s Books (Miriam Cohen)",
    remember:["shelf: a flat piece of material, such as wood or metal, that holds things","clang: a loud noise · bang: a sudden noise · wish: something you hope for or want"],
    cards:[card("Nell’s Books · pages 66–73","Watch the video. Choose the answer.",[
      ch("like","Nell liked to ___. She could do it all day long.",["read","dance","swim"],"read","📖"),
      ch("pig","Pig asked Nell, “Will you ___ with me?”",["shop","read","sleep"],"shop","🛍️"),
      ch("fun","Dog said, “That Nell is not ___ at all.”",["fun","big","sad"],"fun","😒"),
      ch("rain","Then one day it ___. Dog and Cat set up a tent.",["rained","snowed","was hot"],"rained","🌧️"),
      ch("sick","It rained the next day, too. The friends were sick of tents and ___.",["dressing up","reading","eating"],"dressing up","🎭"),
      ch("shelf","Nell went to her ___ and gave books to her friends.",["shelf","truck","tent"],"shelf","📚"),
      ch("yuck","What did Dog say when Nell gave him a book?",["“Yuck!”","“Thank you!”","“Hooray!”"],"“Yuck!”","🤢")
    ],"Nell liked to read all day long. Pig wanted to shop and Dog said Nell was not fun. One day it rained, and it rained the next day too. Nell went to her shelf and gave books to her friends. “Yuck!” said Dog. “Ick!” said Cat and Pig."),
    card("Nell’s Books · pages 74–79","Watch the video. Choose the answer.",[
      fixed("where","Where did Dog read?",["in his tent","in a tub","in a pot"],"in his tent","⛺"),
      fixed("pigtub","Where did Pig read?",["in a tub","in his tent","in a pot"],"in a tub","🛁"),
      fixed("catpot","Where did Cat read?",["in a pot","in a tub","in his tent"],"in a pot","🪴"),
      ch("noise","The next day, Nell heard clanging and ___.",["banging","singing","barking"],"banging","🔔"),
      ch("bookmobile","What did the friends make for Nell?",["a truck full of books (Nell’s Books)","a new tent","a big cake"],"a truck full of books (Nell’s Books)","🚚"),
      ch("wish","“You can hand out books to all,” said Cat. What did Nell say?",["“That is just my wish!”","“Shh! I am reading.”","“Yuck!”"],"“That is just my wish!”","🌟"),
      ch("end","At the end, what did Dog and Cat and Pig say?",["“Shh! Let us read!”","“Let’s go shopping!”","“Let’s play tennis!”"],"“Shh! Let us read!”","🤫")
    ],"Dog read in his tent, Pig read in a tub, Cat read in a pot. Nell heard clanging and banging: her friends made a bookmobile called Nell’s Books. “That is just my wish!” said Nell. At the end the friends said, “Shh! Let us read!”")]});
  // ───────── 78. Video "Silly Bull | Syllables" (Nessy, không lời — đọc storyboard) — LA 12/11 ─────────
  bonus({id:"bonus-video-silly-bull-syllables",urls:["https://youtu.be/0QcPb5bku70","https://www.youtube.com/watch?v=0QcPb5bku70"],title:"Silly Bull · Syllables",source:"Video · Nessy · Learn Syllables with Silly Bull",
    remember:["Vowels: a · e · i · o · u","cactus → cac / tus (2 syllables)","important → im / por / tant (3 syllables)"],
    cards:[card("Learn syllables with Silly Bull","Watch the video. Choose the answer.",[
      ch("vowels","Silly Bull shows the letters a, e, i, o, u. These letters are the ___.",["vowels","digraphs","end blends"],"vowels","🔤"),
      fixed("cactus","Silly Bull splits the word cactus. Which is correct?",["cac / tus","ca / ctus","cact / us"],"cac / tus","🌵"),
      sel("cactus2","How many syllables are in cactus?",["1","2","3"],"2","🌵"),
      fixed("important","Silly Bull splits the word important. Which is correct?",["im / por / tant","imp / or / tant","i / mpor / tant"],"im / por / tant","🍎"),
      sel("important2","How many syllables are in important?",["1","2","3"],"3","🍎")
    ],"Vowels: a, e, i, o, u. cactus → cac / tus (2 syllables). important → im / por / tant (3 syllables).")]});

  // ───────── 79. Wordwall "Closed syllable vs Not closed syllable #2" (Group sort, content-model JSON) — LA 12/11 ─────────
  const WW_CLOSED=[["hend","Closed syllable"],["hein","Not closed syllable"],["bliz","Closed syllable"],["kle","Not closed syllable"],["ness","Closed syllable"],
    ["ode","Not closed syllable"],["hol","Closed syllable"],["ca","Not closed syllable"],["gret","Closed syllable"],["mire","Not closed syllable"]];
  bonus({id:"bonus-wordwall-closed-syllable-2",urls:["https://wordwall.net/resource/38491859/reading/closed-syllable-vs-not-closed-syllable-2"],title:"Closed syllable vs Not closed syllable #2",source:"Game · Wordwall · Group sort",
    remember:["Closed syllable: hend · bliz · ness · hol · gret","Not closed syllable: hein · kle · ode · ca · mire"],
    cards:[card("Closed syllable or not?","Sort each syllable into the right group.",
      WW_CLOSED.map(([w,a],i)=>sel(`ww${i+1}`,w,["Closed syllable","Not closed syllable"],a,a==="Closed syllable"?"🚪":"🔓")),
      "Closed syllable: hend · bliz · ness · hol · gret. Not closed syllable: hein · kle · ode · ca · mire.")]});

  // ───────── 80. Video "Digraphs | ch, sh" (Little Fox · Letter Teams · Fish for Lunch, đọc storyboard) — LA 12/11 ─────────
  const FOX=[["cheese","ch","🧀"],["chips","ch","🍟"],["lunch","ch","🥪"],["sheep","sh","🐑"],["fish","sh","🐟"],["brush","sh","🪥"]];
  bonus({id:"bonus-video-digraphs-ch-sh",urls:["https://www.youtube.com/watch?v=eUM94K5clyA"],title:"Digraphs ch, sh · Fish for Lunch",source:"Video · Little Fox · Letter Teams: Fish for Lunch",
    remember:["ch: cheese · chips · lunch","sh: sheep · fish · brush"],
    cards:[card("Letter teams: ch and sh","Watch the video. Which letter team do you see?",FOX.map(([w,d,icon])=>sel(`fox-${w}`,w,["ch","sh"],d,icon)),
      "c and h make a new sound: ch (cheese · chips · lunch). s and h make a new sound: sh (sheep · fish · brush)."),
    card("Story: Fish for Lunch","Watch the story. Choose the answer.",[
      ch("time","It is time for ___.",["lunch","bed","school"],"lunch","🕛"),
      ch("want","“I want ___!”",["fish","cake","milk"],"fish","🐟"),
      ch("shed","The pals go to the ___. They get poles.",["shed","shop","ship"],"shed","🛖"),
      ch("lake","They go to the ___.",["lake","shop","park"],"lake","🏞️"),
      ch("catch","“Blue, what did you catch?” “It is a ___.”",["brush","fish","shell"],"brush","🪥"),
      ch("ask","There are no fish! Who do the pals ask?",["the sheep","the fox","the duck"],"the sheep","🐑"),
      ch("swap","The sheep wants cheese and chips. What do the pals get from the sheep?",["a fish","a brush","a pole"],"a fish","🐟"),
      fixed("first","What happens FIRST?",["The pals want fish for lunch.","The pals ask the sheep.","They all eat lunch together."],"The pals want fish for lunch.","1️⃣"),
      fixed("last","What happens LAST?",["They all eat lunch together.","The pals go to the shed.","Blue catches a brush."],"They all eat lunch together.","🔚")
    ],"It is time for lunch. The pals want fish. They go to the shed, get poles and go to the lake. Blue catches a brush! There are no fish, so they ask the sheep. The sheep wants cheese and chips, and the pals get a fish. They all eat lunch together.")]});

  // ───────── 81. Baamboozle 281844 "Digraphs" (34 câu, đáp án nguyên văn trang /study) — LA 12/11 ─────────
  const BZ_DG=[["shark","sh"],["church","ch"],["shoes","sh"],["bathroom","th"],["tooth","th"],["chicken","ch"],["theater","th"],["ship","sh"],["dolphin","ph"],
    ["phone","ph"],["thermometer","th"],["brush","sh"],["chair","ch"],["whistle","wh"],["elephant","ph"],["pharmacy","ph"],["trash","sh"],["thunder","th"],
    ["chain","ch"],["thumb","th"],["whale","wh"],["birthday","th"],["wheel","wh"],["chess","ch"],["wheat","wh"],["check","ch"],["shell","sh"],["cheese","ch"],
    ["feather","th"],["cherries","ch"],["alphabet","ph"],["photographer","ph"],["three","th"],["sheep","sh"]];
  const DG5=["sh","th","ph","wh","ch"];
  bonus({id:"bonus-baamboozle-digraphs",urls:["https://www.baamboozle.com/game/281844"],title:"Digraphs",source:"Game · Baamboozle · Digraphs",
    remember:["sh: shark · shoes · ship · brush · trash · shell · sheep","th: bathroom · tooth · thumb · birthday · feather · three","ch: church · chicken · chair · chain · cheese","ph: dolphin · phone · elephant · alphabet","wh: whistle · whale · wheel · wheat"],
    cards:chunk(BZ_DG,12).map((list,i,all)=>card(`What digraph does this word have? (${i+1}/${all.length})`,"Choose sh, th, ph, wh or ch.",
      list.map(([w,d])=>sel(`bzd-${w}`,w,DG5,d,"🔤")),list.map(([w,d])=>`${w} (${d})`).join(" · ")))});

  // ───────── 82. Video "Aesop's Fables" (Little Fox · 4 truyện, đọc phụ đề) — Close Reading 13/11 ─────────
  bonus({id:"bonus-video-aesops-fables",urls:["https://www.youtube.com/watch?v=TPdr2F2-dic"],title:"Aesop’s Fables",source:"Video · Little Fox · The Grasshopper and the Ants, The Tortoise and the Hare, The Miser and His Gold, The Fox and the Crow",
    remember:["The Grasshopper and the Ants: work and gather food before winter comes.","The Tortoise and the Hare: slow and steady can win the race.","The Miser and His Gold: riches you never spend are like no riches at all.","The Fox and the Crow: don’t trust those who flatter you."],
    cards:[
      card("The Grasshopper and the Ants","Watch the story. Choose the answer.",[
        ch("move","One summer, a young grasshopper moved into a ___.",["forest","pond","city"],"forest","🌳"),
        ch("carry","What are the ants carrying when they march by?",["green leaves and grass","books and toys","gold coins"],"green leaves and grass","🍃"),
        ch("foolish","Grasshopper laughs: “It’s summer! It’s too early to get ready for ___.”",["winter","school","a party"],"winter","❄️"),
        ch("cold","One morning Grasshopper wakes up cold. What does he see?",["It is snowing.","It is raining.","The sun is hot."],"It is snowing.","🌨️"),
        fixed("first","What happens FIRST?",["Grasshopper asks the ants to play.","The ants share their food.","Grasshopper gathers food in spring."],"Grasshopper asks the ants to play.","1️⃣"),
        fixed("last","What happens LAST?",["Grasshopper goes out to gather food for winter.","Grasshopper dances all summer.","Grasshopper moves into the forest."],"Grasshopper goes out to gather food for winter.","🔚")
      ],"Grasshopper moves into a forest. The ants carry green leaves and grass and gather food for winter, but Grasshopper only plays. When it snows he cannot find food, and the ants share their food. In spring he goes out to gather food for winter."),
      card("The Tortoise and the Hare","Watch the story. Choose the answer.",[
        ch("walk","The tortoise is taking a nice slow walk around the ___.",["lake","farm","school"],"lake","🏞️"),
        ch("flop","The hare races past. What happens to the tortoise?",["He flops over onto his back.","He jumps in the lake.","He falls asleep."],"He flops over onto his back.","🙃"),
        ch("path","The tortoise says the path is for ___.",["everyone","speedy runners only","the fox"],"everyone","🛤️"),
        ch("steady","How does the tortoise walk in the race?",["at the same steady pace","very fast, then he stops","backwards"],"at the same steady pace","🐢"),
        ch("wake","When the hare wakes up, where is the tortoise?",["crossing the finish line","asleep under a tree","at the starting line"],"crossing the finish line","🏁")
      ],"The hare races past and the tortoise flops onto his back. The tortoise says the path is for everyone, so they race. The hare eats carrots and falls asleep. The tortoise walks at the same steady pace and crosses the finish line first."),
      card("The Miser and His Gold","Watch the story. Choose the answer.",[
        ch("bury","Where does the miser hide his gold?",["He buries it in a big hole in his garden.","He puts it in a bank.","He gives it to the villagers."],"He buries it in a big hole in his garden.","🕳️"),
        ch("thief","Who takes the gold at night?",["a thief","the old man","a fox"],"a thief","🦹"),
        ch("spend","The old man asks: “Did you ever spend it?” What does the miser say?",["No. He only came to look at it.","Yes, every day.","He bought a house."],"No. He only came to look at it.","💰")
      ],"The miser loves gold but hates to spend it. He buries it in his garden and looks at it every day. A thief sees him and takes the gold at night. The old man says: you didn’t spend your riches, so it is the same as having no riches at all."),
      card("The Fox and the Crow","Watch the story. Choose the answer.",[
        ch("brag","Crow sings loudly every morning. Is she a good singer?",["No, she is not a good singer.","Yes, she is the best singer.","She never sings."],"No, she is not a good singer.","🐦‍⬛"),
        ch("say","What does Fox say about Crow’s feathers?",["They shine like the sun.","They are dirty.","They are too small."],"They shine like the sun.","☀️"),
        ch("fall","Crow opens her beak to sing. What happens?",["The cheese falls down and Fox eats it.","Fox gives her more cheese.","Crow flies away with the cheese."],"The cheese falls down and Fox eats it.","🧀")
      ],"Crow thinks she sings beautifully, but she is not a good singer. Fox says her feathers shine like the sun and asks her to sing. When she opens her beak, the cheese falls and Fox gobbles it down. Don’t trust those who flatter you.")
    ]});

  // ───────── 83. Wordwall 123817218 "Animal behaviors review" (Quiz, 10 câu nguyên văn content-model JSON) — Science 13/11 ─────────
  const WW_BEH=[["What is a signal?","a sound or movement that gives information","a sound or information that gives movement"],["What is behaviour?","the way an animal acts or does something","the way an animal learns"],
    ["What is learn?","to gain knowledge or information","to gain food"],["Where do animals learn behavior from?","their parents","youtube"],["True or false? Some animals are born already knowing some behavior.","true","false"],
    ["Baby whales are born already knowing how to …?","swim","find food"],["What are the 4 animal behaviours?","taking care, feeding, protecting and teaching","taking care, feeding, protecting and sleeping"],
    ["What is grooming?","cleaning","eating"],["What animal behaviour would a polar bear have to learn?","hunting","sleeping"],["Baby birds will do what when they are ready to eat?","make a noise and open their mouth","make a noise and fall asleep"]];
  bonus({id:"bonus-wordwall-animal-behaviors-review",subjectKey:"science",urls:["https://wordwall.net/resource/123817218/khoa-h%E1%BB%8Dc/animal-behaviors-review"],title:"Animal behaviors review",source:"Game · Wordwall · Quiz (10 questions)",
    remember:["signal: a sound or movement that gives information","behaviour: the way an animal acts or does something","learn: to gain knowledge or information","grooming: cleaning","The 4 animal behaviours: taking care, feeding, protecting and teaching"],
    cards:[{...card("Animal behaviors review","Play the game. Choose the correct answer.",WW_BEH.map(([q,a,b],i)=>ch(`wwb${i+1}`,q,[a,b],a,"🐾")),WW_BEH.map(([q,a])=>`${q} → ${a}`).join(" · ")),img:"assets/mascot/academy/science.webp"}]});

  // ───────── 84. Video "Helping at Home, Helping the Neighborhood" (Sesame Workshop, đọc phụ đề) — Wellbeing 13/11 ─────────
  bonus({id:"bonus-video-helping-neighborhood",subjectKey:"wellbeing",urls:["https://www.youtube.com/watch?v=3BMAW6eYRAA"],title:"Helping at Home, Helping the Neighborhood",source:"Video · Sesame Workshop · Community Service",
    remember:["Turn the water off when you are done.","Turn off the lights when no one is in a room to save electricity.","Donate clean clothes or toys to show kindness to others."],
    cards:[{...card("Helping at Home, Helping the Neighborhood","Watch the video. Choose the answer.",[
      fixed("wash","Julia helps clean the containers: wash, rinse, ___!",["dry","eat","sleep"],"dry","🧽"),
      ch("where","Where will the containers be used for art class?",["at the community center","at the zoo","at the beach"],"at the community center","🏫"),
      ch("kind","By reusing these items, they are being kind to their community and the ___.",["environment","television","weather"],"environment","🌍"),
      ch("only","How can we help our environment and our community?",["Only use what we need and do not waste water and electricity.","Use lots of water every day.","Keep the lights on all night."],"Only use what we need and do not waste water and electricity.","♻️"),
      ch("music","What does someone want to donate?",["music books","old shoes","a dog"],"music books","🎼"),
      ch("drive","What is happening this weekend?",["a local clothes and home goods drive","a big race","a birthday party"],"a local clothes and home goods drive","🧺"),
      ch("dog","What is the name of the dog?",["Rose","Julia","Sam"],"Rose","🐶")
    ],"Wash, rinse, dry! Julia helped clean old containers to reuse them for art class at the community center. Being careful to only use what we need and not waste water and electricity helps our environment and our community. A local clothes and home goods drive is happening this weekend. The dog is Rose."),img:"assets/mascot/academy/success.webp"}]});

  // ───────── 85. Video "Syllable Smash | Silly Bull" (Nessy, phụ đề + storyboard) — LA 13/11 ─────────
  bonus({id:"bonus-video-syllable-smash",urls:["https://www.youtube.com/watch?v=v8c_ZJEFfBE"],title:"Syllable Smash · Silly Bull",source:"Video · Nessy · Syllable Smash",
    remember:["Every word has a beat. Each beat is called a syllable.","Put a hand under your chin, say the word and count the times your mouth opens.","syl / la / ble → 3 syllables"],
    cards:[card("Syllable Smash","Watch the video. Choose the answer.",[
      ch("split","What do we do with a word?",["Split it into chunks, then build the chunks back up again.","Say it very fast.","Write it backwards."],"Split it into chunks, then build the chunks back up again.","🔨"),
      ch("chunk","Each chunk is a beat. What do we call a beat?",["a syllable","a sentence","a letter"],"a syllable","🥁"),
      ch("count","Your mouth opens 2 times when you say a word. How many syllables does it have?",["2","1","3"],"2","👄"),
      sel("syl","syl / la / ble — how many syllables?",["1","2","3"],"3","🎸")
    ],"Split a word into chunks, then build the chunks back up again. Each chunk is a beat, called a syllable. Count the times your mouth opens: that is the number of syllables. syl / la / ble = 3.")]});

  // ───────── 86. Wordwall 11209624 "Open & Closed Syllables" (True or false, 2 nhóm, nguyên văn JSON) — LA 13/11 ─────────
  const WW_OC=[["go","Open Syllable"],["gob","Closed Syllable"],["so","Open Syllable"],["soft","Closed Syllable"],["no","Open Syllable"],["not","Closed Syllable"],["she","Open Syllable"],["shell","Closed Syllable"],
    ["he","Open Syllable"],["help","Closed Syllable"],["be","Open Syllable"],["beg","Closed Syllable"],["we","Open Syllable"],["welt","Closed Syllable"],["hi","Open Syllable"],["hick","Closed Syllable"],
    ["I","Open Syllable"],["ill","Closed Syllable"],["me","Open Syllable"],["melt","Closed Syllable"]];
  bonus({id:"bonus-wordwall-open-closed-syllables",urls:["https://wordwall.net/resource/11209624/reading/open-closed-syllables"],title:"Open & Closed Syllables",source:"Game · Wordwall · True or false (2 groups)",
    remember:["Open Syllable: go · so · no · she · he · be · we · hi · I · me","Closed Syllable: gob · soft · not · shell · help · beg · welt · hick · ill · melt"],
    cards:chunk(WW_OC,10).map((list,i,all)=>card(`Open or closed syllable? (${i+1}/${all.length})`,"Is it an Open Syllable or a Closed Syllable?",
      list.map(([w,g])=>sel(`ocs-${w.toLowerCase()}`,w,["Open Syllable","Closed Syllable"],g,g==="Open Syllable"?"🔓":"🚪")),list.map(([w,g])=>`${w} (${g})`).join(" · ")))});
  // ───────── 87. Video "Proper and Common Noun Song" (Bibo KidloLand, không phụ đề → đọc storyboard) — LA 16/11 ─────────
  const NOUN_KIDLO=[["man","John","🧑"],["mountain","Mount Everest","🏔️"],["dog","Rover","🐶"],["planet","Earth","🌍"],["city","New York","🏙️"]];
  bonus({id:"bonus-video-common-proper-noun-song",urls:["https://youtu.be/emGW2RUVa2Y","https://www.youtube.com/watch?v=emGW2RUVa2Y"],title:"Proper and Common Noun Song",source:"Video · Bibo KidloLand · Common noun and proper noun",
    remember:NOUN_KIDLO.map(([c,p])=>`common noun: ${c} · proper noun: ${p}`),
    cards:[card("Proper and Common Noun Song","Watch the video. Is it a common noun or a proper noun?",
      NOUN_KIDLO.flatMap(([c,p,icon])=>[sel(`cn-${c.replace(/ /g,"")}`,c,["common noun","proper noun"],"common noun",icon),sel(`pn-${p.replace(/ /g,"").toLowerCase()}`,p,["common noun","proper noun"],"proper noun",icon)]),
      NOUN_KIDLO.map(([c,p])=>`${c} (common noun) → ${p} (proper noun)`).join(" · ")+". A proper noun starts with a capital letter.")]});

  // ───────── 88–90. Videos StoryBots "SH", "NG", "TH" (Netflix Jr., không phụ đề → đọc storyboard) — LA 16/11 ─────────
  bonus({id:"bonus-video-storybots-sh",urls:["https://youtu.be/K7UgI0JCebc","https://www.youtube.com/watch?v=K7UgI0JCebc"],title:"What Sound Does “SH” Make?",source:"Video · StoryBots: Learn to Read · sh",
    remember:["Words with sh in the video: sheep · ship · brush · hush · shine · shampoo · shower · share · show"],
    cards:[card("What Sound Does “SH” Make?","Watch the video. Choose the answer.",[
      multi("sh-words","Which words from the video have sh? Choose 4.",["sheep","brush","shower","share","sock","bus"],["sheep","brush","shower","share"],"🐑"),
      ch("sh-start","In which word is sh at the START?",["shampoo","brush","hush"],"shampoo","🧴"),
      ch("sh-end","In which word is sh at the END?",["brush","ship","shine"],"brush","🪥"),
      ch("sh-quiet","Which sh word means “be quiet”?",["hush","ship","shine"],"hush","🤫"),
      ch("sh-ship","Which sh word names a big boat?",["ship","sip","chip"],"ship","🚢")
    ],"s and h together make one sound: sh. sh at the start: sheep, ship, shine, shampoo, shower, share, show. sh at the end: brush, hush.")]});
  bonus({id:"bonus-video-storybots-ng",urls:["https://youtu.be/9K70YXyyJ_M","https://www.youtube.com/watch?v=9K70YXyyJ_M"],title:"How To Use “NG” in Words",source:"Video · StoryBots: Learn to Read · ng",
    remember:["Words with ng in the video: ding dong song · rings · wings · noticing · thinking · wrong · doing · running · hiking · humming · kissing · kangaroo · hummingbird · swinging · rocking"],
    cards:[card("How To Use “NG” in Words","Watch the video. Choose the answer.",[
      multi("ng-words","Which words from the video have ng? Choose 4.",["song","rings","wings","wrong","sun","win"],["song","rings","wings","wrong"],"🔔"),
      ch("ng-ing","Many action words end with ___: running, hiking, humming, kissing.",["-ing","-ed","-s"],"-ing","🏃"),
      ch("ng-kanga","Where is ng in kangaroo?",["in the middle: ka-ng-aroo","at the end","at the start"],"in the middle: ka-ng-aroo","🦘"),
      ch("ng-bird","Which bird has ng in its name?",["hummingbird","robin","duck"],"hummingbird","🐦"),
      ch("ng-ring","Which ng word names something you wear on your finger?",["ring","rig","rink"],"ring","💍")
    ],"n and g together make one sound: ng. ng is often at the end: song, rings, wings, wrong, and -ing words (running, hiking, swinging, rocking). In kangaroo and hummingbird, ng is in the middle.")]});
  bonus({id:"bonus-video-storybots-th",urls:["https://youtu.be/KN4nNA2o6Ts","https://www.youtube.com/watch?v=KN4nNA2o6Ts"],title:"What Sound Does “TH” Make?",source:"Video · StoryBots: Learn to Read · th",
    remember:["th at the start: thrill · think · throw · thaw · this · that · there · then","th in the middle: together · feather · mother · weather","th at the end: math · north · path · bath"],
    cards:[card("What Sound Does “TH” Make?","Watch the video. Where is th in the word?",[
      sel("th-think","think",["at the start","in the middle","at the end"],"at the start","💭"),
      sel("th-feather","feather",["at the start","in the middle","at the end"],"in the middle","🪶"),
      sel("th-math","math",["at the start","in the middle","at the end"],"at the end","➗"),
      sel("th-mother","mother",["at the start","in the middle","at the end"],"in the middle","👩"),
      sel("th-bath","bath",["at the start","in the middle","at the end"],"at the end","🛁"),
      sel("th-throw","throw",["at the start","in the middle","at the end"],"at the start","⚾"),
      multi("th-words","Which words have th? Choose 3.",["path","weather","together","tap","wet"],["path","weather","together"],"🌦️")
    ],"t and h together make one sound: th. Start: think, throw, thaw, this, that, there, then. Middle: together, feather, mother, weather. End: math, north, path, bath.")]});

  // ───────── 91. Baamboozle 5043843 "Consonant Digraphs: th, sh, ng" (16 câu nguyên văn trang game) — LA 16/11 ─────────
  const BZ_DG3=[["shop","sh"],["fish","sh"],["bath","th"],["wing","ng"],["bring","ng"],["thin","th"],["path","th"],["song","ng"],["crash","sh"]];
  const BZ_READ3=[["SHIP","sh"],["SHED","sh"],["CASH","sh"],["RUSH","sh"],["DISH","sh"],["SHOP","sh"],["THUMB","th"]];
  bonus({id:"bonus-baamboozle-digraphs-th-sh-ng",urls:["https://www.baamboozle.com/game/5043843"],title:"Consonant Digraphs: th, sh, ng",source:"Game · Baamboozle · 16 questions",
    remember:["sh: shop · fish · crash · ship · shed · cash · rush · dish","th: bath · thin · path · thumb","ng: wing · bring · song"],
    cards:[card("What is the digraph?","Read the word. What is the digraph?",BZ_DG3.map(([w,d])=>sel(`bzd-${w}`,`${w}: What is the digraph?`,["sh","th","ng"],d,"🔤")),BZ_DG3.map(([w,d])=>`${w} → ${d}`).join(" · ")),
      card("Read the word and say the name","Read the word aloud. Which digraph do you see?",BZ_READ3.map(([w,d])=>sel(`bzr-${w.toLowerCase()}`,`Read the word: ${w}`,["sh","th","ng"],d,"🗣️")),BZ_READ3.map(([w,d])=>`${w} (${d})`).join(" · "))]});

  // ───────── 92. Video "What is a Syllable? Open and Closed Syllables" (Kids Academy, đọc storyboard) — LA 16/11 ─────────
  bonus({id:"bonus-video-open-closed-syllables-kids-academy",urls:["https://youtu.be/epk-hnVC10k","https://www.youtube.com/watch?v=epk-hnVC10k"],title:"What is a Syllable? Open and Closed Syllables",source:"Video · Kids Academy · Divide words into syllables",
    remember:["Vowels: A E I O U","Open Syllables: ti-ger · pi-lot","Closed Syllables: sand-wich · car-pet · pic-nic","bas-ket-ball · ba-na-na"],
    cards:[card("Divide Words into Syllables","Watch the video. Choose the answer.",[
      multi("vowels","Which letters are vowels? Choose 5.",["A","E","I","O","U","B","T"],["A","E","I","O","U"],"🔠"),
      ch("tiger","Divide the word: tiger",["ti-ger","tig-er","t-iger"],"ti-ger","🐯"),
      ch("pilot","Divide the word: pilot",["pi-lot","pil-ot","p-ilot"],"pi-lot","✈️"),
      ch("sandwich","Divide the word: sandwich",["sand-wich","sa-ndwich","sandw-ich"],"sand-wich","🥪"),
      ch("carpet","Divide the word: carpet",["car-pet","ca-rpet","carp-et"],"car-pet","🧶"),
      ch("picnic","Divide the word: picnic",["pic-nic","pi-cnic","picn-ic"],"pic-nic","🧺"),
      sel("ti-open","ti in ti-ger is ___.",["an open syllable","a closed syllable"],"an open syllable","🔓"),
      sel("pic-closed","pic in pic-nic is ___.",["an open syllable","a closed syllable"],"a closed syllable","🚪"),
      sel("basket","How many syllables? bas-ket-ball",["1","2","3"],"3","🏀"),
      sel("banana","How many syllables? ba-na-na",["1","2","3"],"3","🍌")
    ],"Vowels: A E I O U. Open syllables: ti-ger, pi-lot. Closed syllables: sand-wich, car-pet, pic-nic. bas-ket-ball and ba-na-na have 3 syllables.")]});

  // ───────── 93. Video "Maps and Directions | Types of Maps | Cardinal Directions" (learning junction, phụ đề) — LA 18/11 warm-up ─────────
  bonus({id:"bonus-video-maps-and-directions",urls:["https://youtu.be/mtsx8V3mE8o","https://www.youtube.com/watch?v=mtsx8V3mE8o"],title:"Maps and Directions",source:"Video · Maps and Directions · Types of Maps · Cardinal Directions",
    remember:["A map is an illustration of an area such as a city, a country or a continent. It is a drawing that gives special clues about an area.","The sun rises in the east. North is at the top of a map and south is at the bottom.","North, south, east and west are called the cardinal directions."],
    cards:[card("Maps and Directions","Watch the video. Choose the answer.",[
      ch("map","A map is…",["a drawing that gives special clues about an area","a story about animals","a song about the sun"],"a drawing that gives special clues about an area","🗺️"),
      ch("park","At the start, the child in the park looks at a…",["park map","phone","book"],"park map","🏞️"),
      ch("east","The sun rises in the…",["east","west","north"],"east","🌅"),
      ch("north","On a map, what is at the top?",["north","south","east"],"north","⬆️"),
      ch("south","On a map, what is at the bottom?",["south","north","west"],"south","⬇️"),
      multi("cardinal","Which are the cardinal directions? Choose 4.",["north","south","east","west","left","up"],["north","south","east","west"],"🧭"),
      ch("capital","On a world map, capitals are shown by a…",["star","dot","line"],"star","⭐"),
      ch("road","A road map shows major roads and minor roads. Which places did the road map show?",["a school, a hotel and a restaurant","a beach and a volcano","a farm and a zoo"],"a school, a hotel and a restaurant","🛣️")
    ],"A map is an illustration of an area: a drawing that gives special clues about an area. The sun rises in the east. North is at the top, south at the bottom. North, south, east and west are the cardinal directions. Capitals are shown by a star. The road map showed a school, a hotel and a restaurant.")]});

  // ───────── 94. Video "Consonant Pairs Ch, Sh, Wh, Th" (bài hát → chỉ dựng câu từ các từ trên màn hình) — LA 18/11 ─────────
  const PAIRS=[["chick","ch","🐤"],["cheese","ch","🧀"],["chair","ch","🪑"],["shark","sh","🦈"],["shell","sh","🐚"],["shoe","sh","👟"],["whale","wh","🐋"],["wheel","wh","🛞"],["whistle","wh","📯"],["three","th","3️⃣"],["thumb","th","👍"],["thread","th","🧵"]];
  bonus({id:"bonus-video-consonant-pairs-ch-sh-wh-th",urls:["https://youtu.be/FrdxnYuLwTI","https://www.youtube.com/watch?v=FrdxnYuLwTI"],title:"Consonant Pairs Ch, Sh, Wh, Th",source:"Video · Consonant Pairs Ch, Sh, Wh, Th",
    remember:["Two letters blend together and make one new sound.","ch: chick · cheese · chair","sh: shark · shell · shoe","wh: whale · wheel · whistle","th: three · thumb · thread"],
    cards:[card("Consonant Pairs","Watch the video. Which pair of letters starts the word?",[
      ch("two","A consonant pair is two letters that make…",["one new sound","two sounds","no sound"],"one new sound","🎩"),
      ...PAIRS.map(([w,d,i])=>sel(`cp-${w}`,w,["ch","sh","wh","th"],d,i))],
      "ch: chick, cheese, chair · sh: shark, shell, shoe · wh: whale, wheel, whistle · th: three, thumb, thread.")]});

  // ───────── 95. Baamboozle 5059149 "ch wh phonics" (30 câu nguyên văn trang game) — LA 18/11 ─────────
  const CHWH=[["It is brown and sweet. What is it?","chocolate"],["It is yellow. Mice like to eat it. We like to eat it too! What is it?","cheese"],["It is a place. We go there to pray and sing songs. Where is it?","church"],["It is a big animal. It lives in the sea. What is it?","whale"],["It is a colour. What is it?","white"],["We use these to eat food in Hong Kong and China. What are they?","chopsticks"],["It is round. Cars and bicycles and buses have them. What is it?","wheel"],["This is part of a story or textbook. What is it?","chapter"],["This is a question word. We use it to find out a place. What is it?","where"],["This is a question word. We use it to find out a reason. What is it?","why"],["This is a fruit. It is red and there is a stone in the middle. What is it?","cherry"],["It is silver. It is noisy. The P.E teachers use it during the sports competitions and games. What is it?","whistle"],["We sit on this every day. What is it?","chair"],["This is an adjective. It means 'not expensive'. What is it?","cheap"],["This is a bird. It is yummy at KFC. What is it?","chicken"]];
  const CHWH_RIDDLE_OPT={chocolate:["cherry","cheese"],cheese:["chocolate","chicken"],church:["chair","chapter"],whale:["wheel","white"],white:["whale","why"],chopsticks:["chairs","wheels"],wheel:["whale","whistle"],chapter:["church","chair"],where:["why","white"],why:["where","when"],cherry:["cheese","chocolate"],whistle:["wheel","whale"],chair:["cheap","church"],cheap:["chair","cherry"],chicken:["cheese","cherry"]};
  const PA=[["Say \"top\". Now add /s/ to the beginning.","stop",["spot","tops"]],["Say \"fill\" without the /f/.","ill",["fit","fin"]],["Say \"at\". Now add /k/ to the beginning.","cat",["hat","act"]],["Say \"feet\" without the /f/.","eat",["fee","meet"]],["Say \"ox\". Now add /b/ to the beginning.","box",["fox","oxen"]],["Say \"bin\" without the /b/.","in",["bit","pin"]],["Say \"tray\". Now add /n/ to the end.","train",["tree","rain"]],["Say \"in\". Now add /p/ to the beginning.","pin",["tin","nip"]],["Say \"cheat\" without the \"ch\".","eat",["cheese","sheet"]],["Say \"mean\" without the /n/.","me",["men","bean"]],["Say \"app\". Now add /t/ to the beginning.","tap",["cap","apt"]],["Say \"tea\". Now add /m/ to the end.","team",["meat","teeth"]],["Say \"crow\" without the /k/.","row",["cow","crew"]],["Say \"rose\" without the /z/.","row",["nose","rope"]],["Say \"smile\" without the /s/.","mile",["smell","mail"]]];
  bonus({id:"bonus-baamboozle-ch-wh-phonics",urls:["https://www.baamboozle.com/game/5059149"],title:"ch wh phonics",source:"Game · Baamboozle · 30 questions",
    remember:["ch words: chocolate · cheese · church · chopsticks · chapter · cherry · chair · cheap · chicken","wh words: whale · white · wheel · where · why · whistle","Add a sound: at + /k/ → cat · ox + /b/ → box · in + /p/ → pin · tray + /n/ → train"],
    cards:[...chunk(CHWH,8).map((rows,k)=>card("ch or wh? Guess the word",`Read the clue. Choose the ch or wh word. (${k*8+1}–${k*8+rows.length})`,rows.map(([q,a],i)=>ch(`r${k}${i}`,q,[a,...CHWH_RIDDLE_OPT[a]],a,"🔎")),rows.map(([q,a])=>a).join(" · "))),
      ...chunk(PA,8).map((rows,k)=>card("Add or take away a sound",`Say the word. Add or take away a sound. (${k*8+16}–${k*8+15+rows.length})`,rows.map(([q,a,o],i)=>ch(`p${k}${i}`,q,[a,...o],a,"🗣️")),rows.map(([q,a])=>`${q} → ${a}`).join(" · ")))]});

  // ───────── 96. Video "Irregular Plural Nouns" (Superlexia, phụ đề) — LA 25/11 ─────────
  bonus({id:"bonus-video-irregular-plural-nouns-superlexia",urls:["https://youtu.be/uQwlDUAQY6g","https://www.youtube.com/watch?v=uQwlDUAQY6g"],title:"Irregular Plural Nouns",source:"Video · Superlexia · Irregular Plural Nouns",
    remember:["Most nouns become plural by adding -s, -es or -ies. Irregular plural nouns do not follow this rule.","child → children · person → people · man → men · woman → women · mouse → mice · tooth → teeth · foot → feet","sheep, deer and moose stay the same.","f or fe → -ves: leaf → leaves · knife → knives · wolf → wolves"],
    cards:[card("Irregular Plural Nouns","Watch the video. One… Many…",[
      ch("rule","Most nouns become plural by adding…",["-s, -es or -ies","-ing","-ed"],"-s, -es or -ies","➕"),
      ch("child","one child → many ___",["children","childs","childes"],"children","🧒"),
      ch("person","one person → many ___",["people","persons","peoples"],"people","👥"),
      ch("man","one man → two ___",["men","mans","manes"],"men","👨"),
      ch("mouse","one mouse → three ___",["mice","mouses","mousees"],"mice","🐭"),
      ch("tooth","one tooth → many ___",["teeth","tooths","toothes"],"teeth","🦷"),
      ch("foot","one foot → two ___",["feet","foots","footes"],"feet","🦶"),
      ch("sheep","one sheep → many ___",["sheep","sheeps","sheepes"],"sheep","🐑"),
      ch("leaf","one leaf → many ___",["leaves","leafs","leafes"],"leaves","🍂"),
      ch("knife","one knife → three ___",["knives","knifes","knifees"],"knives","🔪")
    ],"Irregular plural nouns: child → children · person → people · man → men · woman → women · mouse → mice · tooth → teeth · foot → feet. sheep, deer, moose stay the same. f/fe → -ves: leaf → leaves, knife → knives, wolf → wolves.")]});

  // ───────── 97. Liveworksheets 47664 "Irregular plurals" (14 từ, đáp án từ dữ liệu trang) — LA 25/11 ─────────
  const LW=[["man","men"],["foot","feet"],["knife","knives"],["woman","women"],["child","children"],["sheep","sheep"],["tooth","teeth"],["fish","fish"],["person","people"],["mouse","mice"],["leaf","leaves"],["wolf","wolves"],["scarf","scarves"],["goose","geese"]];
  bonus({id:"bonus-liveworksheets-irregular-plurals",urls:["https://www.liveworksheets.com/worksheet/en/english-second-language-esl/47664","https://www.liveworksheets.com/worksheet/en/esl-grammar/47664"],title:"Irregular plurals",source:"Worksheet · Liveworksheets · 14 nouns",
    remember:LW.map(([s,p])=>`${s} → ${p}`),
    cards:chunk(LW,7).map((rows,k)=>card("Irregular plurals",`Write the plural of the following nouns. (${k*7+1}–${k*7+rows.length})`,rows.map(([s,p],i)=>({id:`lw${k}${i}`,label:`${s} → ___`,type:"fill",answer:[p],icon:"✏️"})),rows.map(([s,p])=>`${s} → ${p}`).join(" · ")))});

  // ───────── 98. Baamboozle 374315 "Irregular Plural Nouns/Irregular Plurals" (28 câu nguyên văn) — LA 25/11 ─────────
  const IRP=[["One foot.  Two ___.","feet","foots"],["One child. Several ___.","children","childs"],["One tooth.  Many ___.","teeth","tooths"],["One man.   Two ___.","men","mans"],["One woman.  Three ___.","women","womans"],["One box.  Three ___.","boxes","boxs"],["One mouse.  Three ___.","mice","mouses"],["One person.  Many ___.","people","persons"],["One leaf.  Many ___.","leaves","leafs"],["One dish.  Five ___.","dishes","dishs"],["One goose. Three ___.","geese","gooses"],["One cherry.  Many ___.","cherries","cherrys"],["One berry.  Many ___.","berries","berrys"],["One butterfly.  Many ___.","butterflies","butterflys"],["One sheep.  Many ___.","sheep","sheeps"],["One fish.  Many ___.","fish","fishs"],["One deer.  Many ___.","deer","deers"],["One shelf. Three ___.","shelves","shelfs"],["One tomato.  Many ___.","tomatoes","tomatos"],["One bus.  Many ___.","buses","buss"],["One wolf.  Many ___.","wolves","wolfs"],["One knife.  Three ___.","knives","knifes"],["One calf. Two ___.","calves","calfs"],["One hair brush.  Many hair ___.","brushes","brushs"],["One potato.  Many ___.","potatoes","potatos"],["One Scarf.  Three ___.","scarves","scarfs"],["One loaf of bread. Two ___ of bread.","loaves","loafs"],["One dress. Many ___.","dresses","dresss"]];
  bonus({id:"bonus-baamboozle-irregular-plurals",urls:["https://www.baamboozle.com/game/374315"],title:"Irregular Plural Nouns",source:"Game · Baamboozle · 28 questions",
    remember:["-es: box → boxes · dish → dishes · bus → buses · dress → dresses · brush → brushes · tomato → tomatoes · potato → potatoes","Irregular: foot → feet · child → children · tooth → teeth · man → men · woman → women · mouse → mice · person → people · goose → geese","Same: sheep · fish · deer","-ves: leaf → leaves · shelf → shelves · wolf → wolves · knife → knives · calf → calves · scarf → scarves · loaf → loaves"],
    cards:chunk(IRP,7).map((rows,k)=>card("One… Many…",`Choose the plural. (${k*7+1}–${k*7+rows.length})`,rows.map(([q,a,b],i)=>ch(`ip${k}${i}`,q,[a,b],a,"🔢")),rows.map(([q,a])=>q.replace("___",a)).join(" · ")))});

  // ───────── 99. Video "Which Way on the Map?" (Wonders Grade 1 Unit 2 Week 5, đọc trang sách) — LA 25/11, 26/11 ─────────
  bonus({id:"bonus-video-which-way-on-the-map",urls:["https://www.youtube.com/watch?v=ng-ujm2Ugxs","https://youtu.be/ng-ujm2Ugxs"],title:"Which Way on the Map?",source:"Video · Wonders Grade 1 Unit 2 Week 5 · Shared Read",
    remember:["Mitch and Steph live in a big town. The map shows each place in town.","The school has red bricks. The park is by a lake. The post office has a big box: they get stamps and drop a letter.","Where can Mitch and Steph get lunch? Check the map!"],
    cards:[card("Which Way on the Map?","Watch the video. Choose the answer.",[
      ch("who","Who lives in a big town?",["Mitch and Steph","Phil and Phin","Ella and Victor"],"Mitch and Steph","👫"),
      ch("map","The map shows each ___ in town.",["place","tree","car"],"place","🗺️"),
      ch("school","This place has red bricks. Many children go here. Which place is this?",["the school","the park","the post office"],"the school","🏫"),
      ch("park","This place is by a lake. People chat on benches. Which place is this?",["the park","the school","the post office"],"the park","🏞️"),
      ch("post","This place has a big box. Mitch and Steph stop and get stamps. Which place is this?",["the post office","the school","the park"],"the post office","🏤"),
      ch("catch","At the park, Mitch and Steph will run and play ___.",["catch","chess","tag"],"catch","🥎"),
      fixed("last","What do Mitch and Steph look for LAST?",["a place to get lunch","the school","the park"],"a place to get lunch","🍱"),
      ch("town","What does the sign on the map say?",["Welcome to Chatham","Welcome to Bell Park","Welcome to Chatwell"],"Welcome to Chatham","🪧")
    ],"Mitch and Steph live in a big town (Chatham). School: red bricks. Park: by a lake, people chat on benches, they play catch. Post office: a big box, stamps, a letter. Last: Where can Mitch and Steph get lunch? Check the map!")]});

  // ───────── 100. Video "Guess The Animal Sounds For Kids" (trò đoán 20 con vật) — Science 26/11 ─────────
  const GUESS=["rooster","sheep","chicken","lion","dog","camel","cow","duck","whale","horse","tiger","owl","cat","turkey","pig","elephant","goat","bear","gorilla","dolphin"];
  bonus({id:"bonus-video-guess-animal-sounds",subjectKey:"science",urls:["https://www.youtube.com/watch?v=Z-2LjBgEEhE","https://youtu.be/Z-2LjBgEEhE"],title:"Guess The Animal Sounds",source:"Video · Guess The Animal Sounds For Kids · 20 animals",
    remember:["Listen carefully: What animal makes this sound?","Animals in the game: "+GUESS.join(" · ")],
    cards:[card("Guess The Animal Sounds","Watch the video. Listen carefully: What animal makes this sound?",[
      ch("ask","What does the video ask?",["What animal makes this sound?","What color is the animal?","Where does the animal live?"],"What animal makes this sound?","👂"),
      fixed("first","Which animal is FIRST?",["rooster","dolphin","lion"],"rooster","🐓"),
      fixed("last","Which animal is LAST?",["dolphin","rooster","cat"],"dolphin","🐬"),
      multi("in","Which animals are in the game? Choose 4.",["lion","whale","owl","elephant","penguin","frog"],["lion","whale","owl","elephant"],"🦁"),
      multi("sea","Which animals in the game live in the sea? Choose 2.",["whale","dolphin","camel","goat"],["whale","dolphin"],"🌊"),
      {id:"fav",label:"Which animal sound do you like best? Write it.",type:"text-any",icon:"🔊"}
    ],"Animals: "+GUESS.join(", ")+". First: rooster. Last: dolphin. Animals communicate with sounds.")]});

  // ───────── 101. Video "ph | Fun Phonics" (Kids vs Phonics, đọc chữ trên màn hình) — LA 26/11 ─────────
  bonus({id:"bonus-video-ph-fun-phonics",urls:["https://youtu.be/DXvp4Ybx0W4","https://www.youtube.com/watch?v=DXvp4Ybx0W4"],title:"ph | Fun Phonics",source:"Video · Kids vs Phonics · ph",
    remember:["ph makes the /f/ sound: photo · phone · dolphin · elephant · Phin · Phil · phew","Phil the elephant phones Phin the dolphin from the pay phone."],
    cards:[card("ph | Fun Phonics","Watch the video. Choose the answer.",[
      ch("sound","The letters ph make the sound…",["/f/","/p/","/h/"],"/f/","🔤"),
      multi("words","Which words from the video have ph? Choose 4.",["photo","phone","dolphin","elephant","fish","pen"],["photo","phone","dolphin","elephant"],"📸"),
      ch("phil","Who is Phil?",["an elephant","a dolphin","a fish"],"an elephant","🐘"),
      ch("phin","Who is Phin?",["a dolphin","an elephant","a bird"],"a dolphin","🐬"),
      ch("lost","Phil lost his phone. How did he call Phin?",["from a pay phone","with a letter","with a drum"],"from a pay phone","☎️"),
      ch("end","Where is ph in dolphin and elephant?",["in the middle","at the start","at the end"],"in the middle","🔎")
    ],"ph makes the /f/ sound: photo, phone, dolphin, elephant, Phin, Phil, phew. Phil the elephant lost his phone, so he phoned Phin the dolphin from the pay phone.")]});

  // ───────── 102. Baamboozle 577948 "TH/CH/SH/WH/PH" (23 câu: tranh → từ) — LA 26/11 ─────────
  const BZ_DG5_577948=[["dolphin","ph","🐬"],["phone","ph","📱"],["white","wh","⚪"],["whisker","wh","🐱"],["graph","ph","📊"],["shell","sh","🐚"],["wheel","wh","🛞"],["tooth","th","🦷"],["sheep","sh","🐑"],["chip","ch","🍟"],["chop","ch","🔪"],["witch","ch","🧙"],["thorn","th","🌹"],["sloth","th","🦥"],["children","ch","🧒"],["whale","wh","🐋"],["mouth","th","👄"],["whipcream","wh","🍦"],["thank you","th","🙏"],["ship","sh","🚢"],["photo","ph","📷"],["whistle","wh","📯"],["chick","ch","🐤"]];
  bonus({id:"bonus-baamboozle-th-ch-sh-wh-ph",urls:["https://www.baamboozle.com/game/577948"],title:"TH/CH/SH/WH/PH",source:"Game · Baamboozle · 23 questions",
    remember:["th: tooth · thorn · sloth · mouth · thank you","ch: chip · chop · children · chick · witch (tch)","sh: shell · sheep · ship","wh: white · whisker · wheel · whale · whistle","ph: dolphin · phone · graph · photo"],
    cards:chunk(BZ_DG5_577948,8).map((rows,k)=>card("What is this sound?",`Which letters make the sound? (${k*8+1}–${k*8+rows.length})`,rows.map(([w,d,i],j)=>sel(`dg${k}${j}`,w,["th","ch","sh","wh","ph"],d,i)),rows.map(([w,d])=>`${w} (${d})`).join(" · ")))});

  // ───────── 103. Baamboozle 852100 "Plural -s or -es" (17 câu nguyên văn) — LA 27/11 ─────────
  const SES=[["brush","-es","brushes"],["beach","-es","beaches"],["box","-es","boxes"],["wish","-es","wishes"],["bus","-es","buses"],["couch","-es","couches"],["bench","-es","benches"],["witch","-es","witches"],["eye","-s","eyes"],["piece","-s","pieces"],["place","-s","places"],["teacher","-s","teachers"],["friend","-s","friends"],["nose","-s","noses"],["plant","-s","plants"],["cat","-s","cats"],["pencil","-s","pencils"]];
  bonus({id:"bonus-baamboozle-plural-s-or-es",urls:["https://www.baamboozle.com/game/852100"],title:"Plural -s or -es",source:"Game · Baamboozle · 17 questions",
    remember:["-es: brushes · beaches · boxes · wishes · buses · couches · benches · witches","-s: eyes · pieces · places · teachers · friends · noses · plants · cats · pencils"],
    cards:chunk(SES,9).map((rows,k)=>card("Plural -s or -es",`Add -s or -es? (${k*9+1}–${k*9+rows.length})`,rows.map(([w,e],i)=>sel(`se${k}${i}`,w,["-s","-es"],e,"➕")),rows.map(([w,e,p])=>`${w} → ${p}`).join(" · ")))});

  // ───────── 104. Wordwall 60964182 "Sources Of Sound" (15 câu nguyên văn content-model; câu 14–15 lựa chọn là tranh → ghi tên tranh) — Science 27/11 ─────────
  const SOS=[["How do humans make sounds?","By talking.",["By listening.","By writing."],"🗣️"],["How do we make sounds with our body?","By whistling, claping, stomping.",["By waving","By writing and reading."],"👏"],["What happend when you clap hard?","You make a loud sound",["You make a soft sound","You make no sound"],"👐"],["Which part of the body allows us to hear things?","Ear",["Eyes","Nose"],"👂"],["What do you do to listen to soft sounds?","stay silent and pay attention",["stay away","cover our ears with hand"],"🤫"],["What should you do to protect your hearing when you hear loud sound?","Cover our ears with our hands / wear earmuffs",["Get closer to the sound sources","stay silent"],"🎧"],["What sound this animal make? (a cat)","meow",["moo","squeak"],"🐱"],["What sound this animal make? (a tiger)","roar",["moo","woof"],"🐯"],["What sound this animal make? (a cow)","moo",["meow","roar"],"🐮"],["What happens to your friend's voice when they moves farther away","their voice get softer",["their voice still stable","their voice get louder"],"🚶"],["what other things make sounds?","musical instruments",["whiteboard","table"],"🎺"],["To make sound, we use our hands to?","clap",["snap","stomp"],"🙌"],["To make sound, we use our feet to?","stomp",["whistle","snap"],"🦶"],["which animal makes a loud sound","a monkey",["an ant","a rabbit"],"🐒"],["Which things makes a quiet sound","a clock",["a trumpet","a desk bell"],"🕰️"]];
  bonus({id:"bonus-wordwall-sources-of-sound",subjectKey:"science",urls:["https://wordwall.net/resource/60964182/sources-of-sound"],title:"Sources Of Sound",source:"Game · Wordwall · Open the box · 15 questions",
    remember:["We hear sounds with our ears. Humans make sounds by talking, whistling, clapping and stomping.","Clap hard → a loud sound. When a friend moves farther away, their voice gets softer.","Protect your hearing from loud sounds: cover your ears with your hands or wear earmuffs."],
    cards:chunk(SOS,8).map((rows,k)=>card("Sources Of Sound",`Open the box. Choose the answer. (${k*8+1}–${k*8+rows.length})`,rows.map(([q,a,o,i],j)=>ch(`so${k}${j}`,q,[a,...o],a,i)),rows.map(([q,a])=>`${q} → ${a}`).join(" · ")))});

  // ───────── 105. Video "Fun with Maps: Wonders Story" (Literature Anthology 86–93, đọc trang sách) — LA 27/11 ─────────
  bonus({id:"bonus-video-fun-with-maps",urls:["https://www.youtube.com/watch?v=XW6Kc5kD6rY","https://youtu.be/XW6Kc5kD6rY"],title:"Fun with Maps",source:"Video · Wonders Story · Literature Anthology pages 86–93",
    remember:["A map is a drawing of a place. A map shows us where we are. It shows us how to get around, too.","A map can be of a small place (Phil’s room), a big place (a town), a fun place (a park) or an imaginary place (a treasure map).","The symbols on maps stand for real things. A key tells what the symbols mean."],
    cards:[card("Fun with Maps","Watch the video. Choose the answer.",[
      ch("map","A map is a drawing of a ___.",["place","person","song"],"place","🗺️"),
      ch("small","Which map is of a small place?",["Phil’s room","the town","the treasure map"],"Phil’s room","🛏️"),
      ch("big","Which map is of a big place?",["the town","Phil’s room","the park"],"the town","🏙️"),
      ch("fun","Which map is of a fun place?",["the park","the town","Phil’s room"],"the park","🎡"),
      ch("imag","Which map is of an imaginary place?",["the treasure map","the town","the park"],"the treasure map","🏴‍☠️"),
      ch("symbol","The symbols on maps stand for…",["real things","nothing","colors"],"real things","🔣"),
      ch("key","A ___ tells what the symbols mean.",["key","title","page"],"key","🔑"),
      ch("swing","On the park map, what does the swing-set symbol stand for?",["playground","pond","snack bar"],"playground","🛝"),
      ch("gold","What do the routes on the treasure map lead to?",["the chest of gold","a school","a library"],"the chest of gold","💰")
    ],"A map is a drawing of a place. Small place: Phil’s room · big place: a town · fun place: a park (Bell Park) · imaginary place: a treasure map. The symbols on maps stand for real things. A key tells what the symbols mean. The swing set stands for the playground. The routes lead to the chest of gold.")]});

  // ───────── 106. Video "I Can Follow the Rules" (Little Bee Library, đọc phụ đề) — Wellbeing 02/12 ─────────
  bonus({id:"bonus-video-i-can-follow-the-rules",subjectKey:"wellbeing",urls:["https://youtu.be/_51zT-PTgS0","https://www.youtube.com/watch?v=_51zT-PTgS0"],title:"I Can Follow the Rules",source:"Video · Little Bee Library · story",
    remember:["We have rules so we will be safe.","Use your inside voice. Use your walking feet.","Be kind to one another: the best rule of all!"],
    cards:[{...card("I Can Follow the Rules","Watch the story. Choose the answer.",[
      ch("eva","Who is the girl in the story?",["Eva","Anya","Miss Jan"],"Eva","👧"),
      ch("teacher","Who is the teacher?",["Miss Jan","Eva","Anya"],"Miss Jan","👩‍🏫"),
      ch("voice","Eva yelled across the room. Miss Jan said: “Please use your ___ voice.”",["inside","loud","outside"],"inside","🤫"),
      ch("feet","Eva ran to Anya. Miss Jan said: “Use your ___ feet, please.”",["walking","running","jumping"],"walking","🚶"),
      ch("feel","At first, how did Eva feel about the rules?",["The rules got in the way of her fun.","She loved every rule.","She did not hear the rules."],"The rules got in the way of her fun.","😤"),
      ch("hero","Eva and Anya played dress up. Eva was…",["Super Eva, the hero","a teacher","a doctor"],"Super Eva, the hero","🦸"),
      ch("crash","Eva tried to super leap over the ___ and fell. Crash!",["dollhouse","table","door"],"dollhouse","🏠"),
      ch("why","Miss Jan said: We want you to have lots of fun, but we also have rules so you will be…",["safe","late","sleepy"],"safe","🛡️"),
      ch("sorry","Eva said: “I’m sorry. I will ___ the rules.”",["follow","break","forget"],"follow","✅"),
      ch("best","The last classroom rule, the best rule of all, is: Be ___ to one another.",["kind","loud","fast"],"kind","💞")
    ],"Eva yelled and ran in class. Miss Jan said: use your inside voice and your walking feet. Eva fell over the dollhouse. We have rules so we will be safe. Eva said sorry and will follow the rules. The best rule of all: be kind to one another."),img:"assets/mascot/academy/success.webp"}]});

  // ───────── 107. Video "Irregular Nouns Are Crazy!" (Luba y Paky, bài hát — chỉ dựng câu từ ý) — LA 02/12 ─────────
  bonus({id:"bonus-video-irregular-nouns-are-crazy",urls:["https://youtu.be/9oM6-Clo8n8","https://www.youtube.com/watch?v=9oM6-Clo8n8"],title:"Irregular Nouns Are Crazy!",source:"Video · Luba y Paky · song",
    remember:["Irregular nouns change to a new word for more than one: mouse → mice · tooth → teeth · goose → geese · child → children · person → people","Some words do not change at all: sheep → sheep · fish → fish · deer → deer"],
    cards:[card("Irregular Nouns Are Crazy!","Watch the video. One… More than one…",[
      ch("mouse","one mouse → two ___",["mice","mouses","mousees"],"mice","🐭"),
      ch("tooth","one tooth → many ___",["teeth","tooths","toothes"],"teeth","🦷"),
      ch("goose","one goose → many ___",["geese","gooses","goosees"],"geese","🪿"),
      ch("child","one child → many ___",["children","childs","childes"],"children","🧒"),
      ch("person","one person → a bunch of ___",["people","persones","peoples"],"people","👥"),
      ch("sheep","one sheep → a lot of ___",["sheep","sheeps","sheepes"],"sheep","🐑"),
      ch("fish","one fish → a lot of ___",["fish","fishs","fishies"],"fish","🐟"),
      ch("deer","one deer → a lot of ___",["deer","deers","deeres"],"deer","🦌"),
      multi("same","Which words do NOT change for more than one? Choose 3.",["sheep","fish","deer","mouse","goose"],["sheep","fish","deer"],"🟰")
    ],"mouse → mice · tooth → teeth · goose → geese · child → children · person → people. Some words do not change at all: sheep, fish, deer.")]});

  // ───────── 108. Baamboozle 472525 "A1- Regular & Irregular plurals" (31 câu nguyên văn, đọc /game/472525 + ?page=2) — LA 02/12 ─────────
  const BZ_RIP_472525=[["What's the plural of SHEEP?","sheep","sheeps"],["What's the plural of FISH?","fish","fishs"],["What's the plural of BABY?","babies","babys"],["What's the plural of CHILD?","children","childs"],
    ["What's the plural of MAN?","men","mans"],["What's the plural of WOMAN?","women","womans"],["What's the plural of PERSON?","people","persones"],["What's the plural of FAMILY?","families","familys"],
    ["What's the plural of WIFE?","wives","wifes"],["What's the plural of MOUSE?","mice","mouses"],["What's the plural of TOMATO?","tomatoes","tomatos"],["What's the plural of BUS?","buses","buss"],
    ["What's the plural of FOOT?","feet","foots"],["What's the plural of TOOTH?","teeth","tooths"],["What's the plural of LEAF?","leaves","leafs"],["What's the plural of STUDENT?","students","studentes"],
    ["What is the plural of CHILD?","children","childrens"],["What is the plural of BOTTLE?","bottles","bottlees"],["What is the plural of BABY?","babies","babyes"],["What is the plural of FAMILY?","families","familyes"],
    ["What is the plural of BOX?","boxes","boxs"],["What is the plural of BUS?","buses","busses"],["What is the plural of FOOT?","feet","feets"],["What's the plural of BAG?","bags","bages"],
    ["What is the plural of FRIEND?","friends","friendes"],["What's the plural of LIBRARY?","libraries","librarys"],["What is the plural of TOY?","toys","toies"],["What is the plural of BRUSH?","brushes","brushs"],
    ["What is the plural of POTATO?","potatoes","potatos"],["What is the plural of CAR?","cars","cares"],["What is the plural of MONKEY?","monkeys","monkies"]];
  bonus({id:"bonus-baamboozle-regular-irregular-plurals",urls:["https://www.baamboozle.com/game/472525"],title:"Regular & Irregular plurals",source:"Game · Baamboozle · 31 questions",
    remember:["Regular: add -s (bags · toys · cars · monkeys · friends) or -es (boxes · buses · brushes · tomatoes · potatoes)","y → ies: baby → babies · family → families · library → libraries","Irregular: child → children · man → men · woman → women · person → people · mouse → mice · foot → feet · tooth → teeth · wife → wives · leaf → leaves","Same: sheep → sheep · fish → fish"],
    cards:chunk(BZ_RIP_472525,8).map((rows,k)=>card("Regular & Irregular plurals",`Choose the plural. (${k*8+1}–${k*8+rows.length})`,rows.map(([q,a,b],i)=>ch(`rip${k}${i}`,q,[a,b],a,"🔢")),rows.map(([q,a])=>`${q} ${a}`).join(" · ")))});

  // ───────── 109. Video "Digraph Review Song: CK, SH, CH, TH" (Mr Spelling, UFLI Lesson 49) — LA 03/12 (diary ghi ch, -tch, wh, ph) ─────────
  bonus({id:"bonus-video-digraph-review-ck-sh-ch-th",urls:["https://youtu.be/bquLJVI9veQ","https://www.youtube.com/watch?v=bquLJVI9veQ"],title:"Digraph Review Song: CK, SH, CH, TH",source:"Video · Mr Spelling · UFLI Lesson 49",
    remember:["Digraphs are two letters making one sound.","ck as in duck · sh as in ship · ch as in chop · th as in thumb · th as in this"],
    cards:[card("Digraph Review Song","Watch the video. Choose the answer.",[
      ch("two","Digraphs are ___ letters making one sound.",["two","three","four"],"two","✌️"),
      ch("ck","/k/ as in ___ (ck)",["duck","ship","chop"],"duck","🦆"),
      ch("sh","/sh/ as in ___",["ship","chop","thumb"],"ship","🚢"),
      ch("ch","/ch/ as in ___",["chop","ship","duck"],"chop","🪓"),
      ch("th1","/th/ as in ___ (the first th word)",["thumb","chop","duck"],"thumb","👍"),
      ch("th2","/th/ as in ___ (the second th word)",["this","ship","duck"],"this","👉"),
      sel("duck","Which letters make the /k/ sound at the end of duck?",["ck","sh","ch","th"],"ck","🔤"),
      multi("song","Which digraphs are in the song? Choose 4.",["ck","sh","ch","th","wh","ph"],["ck","sh","ch","th"],"🎵")
    ],"Digraphs are two letters making one sound: ck as in duck · sh as in ship · ch as in chop · th as in thumb · th as in this. (This song does not have wh or ph.)")]});

  // ───────── 110. Wordwall 61947543 "How Animals Communicate" (Quiz, 6 câu nguyên văn + ảnh) — Science 03/12 homework ─────────
  // ───────── 111. claude.ai/artifact/JzFcJTEUZhsVP41eBJzFQF "Animal Talk!" (16 câu, chơi 2 lượt) — Science 03/12 homework ─────────
  // Dữ liệu: window.SCI_HW_GAMES_0312 (quiz-2026-12-03.js).
  const HW12=window.SCI_HW_GAMES_0312;
  if(HW12){
    const WW12=HW12.wordwall,AT12=HW12.animalTalk;
    bonus({id:"bonus-wordwall-how-animals-communicate",subjectKey:"science",urls:[WW12.url],title:"How Animals Communicate",source:"Game · Wordwall · Quiz · 6 questions",
      remember:["sound: rattlesnake · bird","smell: skunk","touch and movement: cats · polar bears","see: tiger"],
      cards:[{...card("How Animals Communicate","Play the game. "+WW12.question,WW12.rows.map((r,i)=>({...fixed(`ww${i+1}`,`Picture ${i+1}: ${WW12.question}`,WW12.choices,r.answer,r.icon),img:r.img,bigImg:true})),WW12.rows.map(r=>`${r.animal} → ${r.answer}`).join(" · ")),img:"assets/mascot/academy/science.webp"}]});
    bonus({id:"bonus-artifact-animal-talk",subjectKey:"science",urls:[AT12.url],title:"Animal Talk!",source:"Game · Animal Talk Review · 16 questions",
      remember:["Word Power: sound · energy · communicate","Sound: a frog croaks · an owl says hoo, hoo · a wolf howls. Move: a bee dances · a peacock opens its feathers · a dog wags its tail","A cat hisses and puffs up: Stay away! · A puppy scratches at the door: to go outside · A calf says moo: with a sound","People and animals can communicate."],
      cards:chunk(AT12.rows,8).map((rows,k)=>({...card("Animal Talk!",k?"Sound or move? · Animal Talk":"Word Power · Sound or move?",rows.map(([tag,q,a,wrong,icon,img],i)=>({...ch(`at${k}${i}`,`${tag}: ${q}`,[a,...wrong],a,icon),...(img?{img,bigImg:true}:{})})),rows.map(([,q,a])=>`${q} → ${a}`).join(" · ")),img:"assets/mascot/academy/science.webp"}))});
  }
  // ───────── 112. Video "Nessy Spelling Strategy | Plurals -s -es" (đọc phụ đề + khung hình) — LA 04/12 ─────────
  bonus({id:"bonus-video-nessy-plurals-s-es",urls:["https://youtu.be/lD1OaD4FBqM","https://www.youtube.com/watch?v=lD1OaD4FBqM"],title:"Plurals -s -es",source:"Video · Nessy Spelling Strategy",
    remember:["A plural means more than one. The s tells us there is more than one: duck → ducks","Use -es after one of these hissing sounds: box → boxes · glass → glasses · dish → dishes · bunch → bunches"],
    cards:[{...card("Plurals -s -es","Watch the video. The Plural-a-tor makes more than one.",[
      ch("more","The machine makes ___.",["more than one","only one","nothing"],"more than one","🤖"),
      ch("tail","The special tail at the end of a word is called a ___.",["plural","verb","name"],"plural","🐟"),
      ch("s","The s tells us there is more than one ___.",["duck","box","dish"],"duck","🦆"),
      ch("ducks","one duck → lots of ___",["ducks","duckes","duck"],"ducks","🦆"),
      ch("hiss","Use -es after one of these ___ sounds.",["hissing","quiet","long"],"hissing","🐍"),
      {...ch("box","one box → ___",["boxes","boxs","box"],"boxes","📦"),img:"assets/2026-12-04/la-nessy-es.webp",bigImg:true},
      ch("glass","one glass → ___",["glasses","glasss","glass"],"glasses","🥛"),
      ch("dish","one dish → ___",["dishes","dishs","dish"],"dishes","🍽️"),
      ch("bunch","one bunch → ___",["bunches","bunchs","bunch"],"bunches","🍌"),
      multi("es","Which plurals end in -es? Choose 4.",["boxes","glasses","dishes","bunches","ducks"],["boxes","glasses","dishes","bunches"],"🔤")
    ],"The s tells us there is more than one: duck → ducks. Use -es after one of these hissing sounds: boxes · glasses · dishes · bunches.")}]});

  // ───────── 113. Baamboozle 63540 "Irregular Plural Nouns" (24 câu nguyên văn, /game/63540 + ?page=2; lựa chọn sai tự dựng, tránh dạng cũng đúng như scarfs/hoofs/persons/tunas) — LA 04/12 ─────────
  const BZ_IPN_63540=[["I have 10 ___ (scarf) in my closet.","scarves","scarfes"],["Kim has 2 ___ (child) aged four and six.","children","childs"],["I brush my ___ (tooth) in the morning.","teeth","tooths"],
    ["Cats like to chase ___ (mouse).","mice","mouses"],["Two ___ (half) make a whole.","halves","halfs"],["My ___ (hamster) are cute.","hamsters","hamsteres"],
    ["There are several ___ (ox) on the road.","oxen","oxes"],["Four ___ (man) entered the shop.","men","mans"],["___ (woman) like wearing ___ (dress).","women, dresses","womans, dresss"],
    ["Deer and ___ (moose) are still found in the state.","moose","mooses"],["We saw a flock of ___ (goose) in the lake.","geese","gooses"],["There are always lots of ___ (fish) in the sea.","fish","fishs"],
    ["We wear socks on our ___ (foot).","feet","foots"],["People say that cats have 9 ___ (life).","lives","lifes"],["The horse's ___ (hoof) need to be cleaned.","hooves","hoofes"],
    ["Paul wants to buy four ___ (loaf) of bread.","loaves","loafs"],["I like ___ (sheep). They are soft and cute.","sheep","sheeps"],["I see ___ (person) walking along the street.","people","persones"],
    ["The ___ (leaf) are falling from the trees.","leaves","leafs"],["The fisherman was fishing for ___ (tuna).","tuna","tunaes"],["The ___ (policeman) were driving their cars.","policemen","policemans"],
    ["Did you know that ___ (wolf) howl at the moon?","wolves","wolfs"],["I put three ___ (knife) on the table.","knives","knifes"],["We need two ___ (die) to play this game.","dice","dices"]];
  bonus({id:"bonus-baamboozle-irregular-plural-nouns-63540",urls:["https://www.baamboozle.com/game/63540"],title:"Irregular Plural Nouns",source:"Game · Baamboozle · 24 questions",
    remember:["f / fe → ves: scarf → scarves · half → halves · life → lives · hoof → hooves · loaf → loaves · leaf → leaves · wolf → wolves · knife → knives","New word: child → children · tooth → teeth · mouse → mice · ox → oxen · man → men · woman → women · goose → geese · foot → feet · person → people · policeman → policemen · die → dice","Same: moose · fish · sheep · tuna"],
    cards:chunk(BZ_IPN_63540,8).map((rows,k)=>card("Irregular Plural Nouns",`Write the plural of the word in brackets. (${k*8+1}–${k*8+rows.length})`,rows.map(([q,a,b],i)=>ch(`ipn${k}${i}`,q,[a,b],a,"🔢")),rows.map(([q,a])=>q.replace(/___ \(([^)]*)\)/g,"("+"$1"+")")+" → "+a).join(" · ")))});

  // ───────── 114. TinyTap "The Digraph Game" (Jane Hray; game.json + ảnh slide; 24 tranh, bỏ 2 slide chim giới thiệu + 1 slide nhân vật hoạt hình) — LA 04/12 ─────────
  const TT_DG=[["chick","ch"],["thumb","th"],["whale","wh"],["sheep","sh"],["thirty","th"],["chair","ch"],["shark","sh"],["whiskers","wh"],["whisper","wh"],["thief","th"],["cheese","ch"],["shirt","sh"],
    ["whistle","wh"],["chips","ch"],["thimble","th"],["cherry","ch"],["shoes","sh"],["whipped cream","wh"],["cheerleader","ch"],["theater","th"],["wheel","wh"],["chop","ch",1],["phone","ph",1],["think","th",1]];
  bonus({id:"bonus-tinytap-the-digraph-game",urls:["https://www.tinytap.com/activities/gesa/play/the-digraph-game"],title:"The Digraph Game",source:"Game · TinyTap · 24 pictures",
    remember:["sh: sheep · shark · shirt · shoes","th: thumb · thirty · thief · thimble · theater · think","ch: chick · chair · cheese · chips · cherry · cheerleader · chop","wh: whale · whiskers · whisper · whistle · whipped cream · wheel","ph: phone"],
    cards:chunk(TT_DG,8).map((rows,k)=>card("The Digraph Game",`Look at the picture. Which digraph does the word begin with? (${k*8+1}–${k*8+rows.length})`,
      rows.map(([w,dg,ph],i)=>({...sel(`tt${k}${i}`,`__${w.slice(dg.length)} — which digraph is missing?`,ph?["sh","th","ch","wh","ph"]:["sh","th","ch","wh"],dg,"🔤"),img:`assets/2026-12-04/tt-${w.replace(/ /g,"-")}.webp`,bigImg:true})),
      rows.map(([w,dg])=>`${w} (${dg})`).join(" · ")))});

  // ───────── 115. Video "Know and Follow Rules" (Cheri J. Meiners, đọc phụ đề — chỉ dựng câu từ ý) — Wellbeing 04/12 ─────────
  bonus({id:"bonus-video-know-and-follow-rules",subjectKey:"wellbeing",urls:["https://youtu.be/9S5Ishxz_g8","https://www.youtube.com/watch?v=9S5Ishxz_g8"],title:"Know and Follow Rules",source:"Video · Cheri J. Meiners · story",
    remember:["Rules help us know what to do. Rules help us learn: listen, follow directions, do your best.","Rules help us show respect, be polite, make things fair and keep everyone safe.","When we all know and follow rules, it helps us get along."],
    cards:[{...card("Know and Follow Rules","Watch the story. Choose the answer.",[
      ch("know","We have rules to help us know what to ___.",["do","eat","buy"],"do","📋"),
      ch("where","We have rules for play and rules for ___.",["work","sleep","dinner"],"work","✏️"),
      ch("listen","One rule I know is to listen. I look at the person ___.",["talking","sleeping","running"],"talking","👂"),
      ch("help","If I want help, I can ___.",["ask","shout","hide"],"ask","🙋"),
      ch("first","I follow directions. I do things the ___ time I am told.",["first","third","last"],"first","1️⃣"),
      ch("hands","I keep my hands and feet to ___.",["myself","my friends","the toys"],"myself","🙌"),
      ch("permission","I ask ___ to use things that aren’t mine.",["permission","nobody","my pet"],"permission","🙏"),
      multi("polite","Rules remind me to be polite. What do I say? Choose 3.",["please","thank you","excuse me","go away"],["please","thank you","excuse me"],"💬"),
      ch("turn","When I play games, I wait my ___.",["turn","bus","lunch"],"turn","⏳"),
      ch("hall","Rules help keep everyone safe. In the hallway I ___.",["walk","run","jump"],"walk","🚶"),
      ch("along","When we all know and follow rules, it helps us ___.",["get along","get lost","get angry"],"get along","🤝")
    ],"Rules help us know what to do. Listen and look at the person talking. Follow directions the first time. Keep your hands and feet to yourself. Ask permission. Say please, thank you and excuse me. Wait your turn. Walk in the hallway. Following rules helps us get along."),img:"assets/mascot/academy/success.webp"}]});
  // ───────── 116. Wordwall 4945505 "Regular and irregular plural nouns" (25 câu nguyên văn, ảnh câu hỏi của game; dữ liệu window.LA_GAMES_0712) — LA 07/12 ─────────
  const G0712=window.LA_GAMES_0712||{};
  if(G0712.plurals) bonus({id:"bonus-wordwall-regular-irregular-plural-nouns-4945505",urls:[G0712.plurals.url],title:"Regular and irregular plural nouns",source:"Game · Wordwall · 25 questions",
    remember:["Add -s: giant → giants · queen → queens","Add -es: box → boxes · bench → benches · princess → princesses · witch → witches","y → ies: butterfly → butterflies · fairy → fairies","f → ves: shelf → shelves · half → halves · knife → knives · leaf → leaves","New word: foot → feet · goose → geese · mouse → mice · person → people · tooth → teeth · ox → oxen · woman → women · child → children · octopus → octopi · cactus → cacti","Same: fish → fish · deer → deer · sheep → sheep"],
    cards:chunk(G0712.plurals.rows,9).map((rows,k)=>card("Regular and irregular plural nouns",`What is the plural form? (${k*9+1}–${k*9+rows.length})`,
      rows.map((r,i)=>({...ch(`pl${k}${i}`,`What is the plural form of ${r.word}?`,[r.answer,...r.wrong],r.answer,r.icon),...(r.img?{img:r.img,bigImg:true}:{})})),
      rows.map(r=>`${r.word} → ${r.answer}`).join(" · ")))});

  // ───────── 117. Baamboozle 465723 "Open and Closed Syllables" (29 âm tiết; game ẩn đáp án → theo quy tắc) — LA 07/12 ─────────
  if(G0712.syllables){const SY=G0712.syllables,OC=["open","closed"];
    bonus({id:"bonus-baamboozle-open-closed-syllables-465723",urls:[SY.url],title:"Open and Closed Syllables",source:"Game · Baamboozle · 29 syllables",
      remember:["Closed syllable: When a syllable ends in a consonant and has one vowel letter, the vowel sound is usually short. ep · jog · met · fin · chat","Open syllable (ends with a vowel): go · she · hi · we · so"],
      cards:chunk(SY.order,10).map((rows,k)=>card("Open and Closed Syllables",`Read the syllable. Does it end with a vowel (open) or a consonant (closed)? (${k*10+1}–${k*10+rows.length})`,
        rows.map((w,i)=>sel(`oc${k}${i}`,w,OC,SY.closed.includes(w)?"closed":"open","🔤")),
        rows.map(w=>`${w} (${SY.closed.includes(w)?"closed":"open"})`).join(" · ")))});}

  // ───────── 118. Wordwall 15261175 "-ed and -ing endings" (10 cặp, ảnh của game) — LA 07/12 ─────────
  if(G0712.eding) bonus({id:"bonus-wordwall-ed-and-ing-endings-15261175",urls:[G0712.eding.url,"http://wordwall.net/resource/15261175/english/ed-and-ing-endings"],title:"-ed and -ing endings",source:"Game · Wordwall · 10 pairs",
    remember:["Double the last letter: swim → swimming · hop → hopped · sit → sitting · run → running","Drop the e: rake → raked · use → using · like → liked · take → taking · smile → smiled · make → making"],
    cards:[card("-ed and -ing endings","Match. Add the ending. Choose the right word.",
      G0712.eding.rows.map((r,i)=>({...ch(`ei${i}`,`${r.base} + ${r.end} → ___`,[r.answer,...r.wrong],r.answer,"✍️"),img:r.img,bigImg:true})),
      G0712.eding.rows.map(r=>`${r.base} + ${r.end} → ${r.answer}`).join(" · "))]});

  // ───────── 119. Wordwall 20384141 "Consonant digraph game" (15 tranh, bỏ checkers vì game ghi đáp án sh; dữ liệu window.LA_GAMES_0812) — LA 08/12 ─────────
  const G0812=window.LA_GAMES_0812||{},S0812=window.SCI_GAMES_0812||{};
  if(G0812.digraph) bonus({id:"bonus-wordwall-consonant-digraph-20384141",urls:[G0812.digraph.url],title:"Consonant digraph game",source:"Game · Wordwall · 14 pictures",
    remember:["ch: chest · chicken · cheese","sh: shower · sheep · ship · shark · shoes","th: thirty · thumb · tooth · father (voiced th, like the, that, this)","ph: phone · wh: whale"],
    cards:[...chunk(G0812.digraph.rows,7).map((rows,k)=>card("Consonant digraph game",`Look at the picture. Which digraph is missing? (${k*7+1}–${k*7+rows.length})`,
      rows.map((r,i)=>({...sel(`dg${k}${i}`,`${r.blank} — which digraph is missing?`,r.choices,r.answer,"🔤"),img:r.img,bigImg:true})),
      rows.map(r=>`${r.word} (${r.answer})`).join(" · "))),
      card("Consonant digraph game","Look at the picture. Which th sound?",[{...fixed("voiced","father — which th sound do you hear?",G0812.digraph.voiced.choices,G0812.digraph.voiced.answer,"🗣️"),img:G0812.digraph.voiced.img,bigImg:true}],
        "father has the voiced th sound, like the, that, this. thumb has the unvoiced th sound.")]});

  // ───────── 120. Baamboozle 549403 "Singular and Plural Nouns" (23 thẻ → 21, ảnh của game chụp lại) — LA 08/12 ─────────
  if(G0812.plurals) bonus({id:"bonus-baamboozle-singular-plural-nouns-549403",urls:[G0812.plurals.url],title:"Singular and Plural Nouns",source:"Game · Baamboozle · 21 pictures",
    remember:["Singular = 1 noun. Plural = 2 or more nouns: add s. dog → dogs · flower → flowers · kitten → kittens · frog → frogs"],
    cards:chunk(G0812.plurals.rows,7).map((rows,k)=>card("Singular and Plural Nouns",`What is the correct plural noun? (${k*7+1}–${k*7+rows.length})`,
      rows.map((r,i)=>({...ch(`sp${k}${i}`,`What is the correct plural noun of ${r.word}?`,[r.answer,r.wrong],r.answer,"🔢"),img:r.img,bigImg:true})),
      rows.map(r=>`${r.word} → ${r.answer}`).join(" · ")))});

  // ───────── 121. Wordwall 121855980 "Sound vibrations" (7 cặp, ảnh của game) — Science 08/12 (homework) ─────────
  if(S0812.vibrations) bonus({id:"bonus-wordwall-sound-vibrations-121855980",subjectKey:"science",urls:[S0812.vibrations.url],title:"Sound vibrations",source:"Game · Wordwall · 7 pictures",
    remember:["Make a sound when vibrating: piano · guitar · dog barking · firetruck","Not vibrating: apple · chair · ball"],
    cards:[{...card("Sound vibrations","Does it make a sound when vibrating?",S0812.vibrations.rows.map((r,i)=>({...sel(`sv${i}`,r.thing,S0812.vibrations.choices,r.answer,"🎈"),img:r.img,bigImg:true})),
      "Make a sound when vibrating: piano, guitar, dog barking, firetruck. Not vibrating: apple, chair, ball."),img:"assets/mascot/academy/science.webp"}]});

  // ───────── 122. Wordwall 96472660 "Sound, pitch, volume_Grade 1" (10 câu, không có hình) — Science 15/12 (homework) ─────────
  const S1512=window.SCI_GAMES_1512||{};
  if(S1512.pitch) bonus({id:"bonus-wordwall-sound-pitch-volume-96472660",subjectKey:"science",urls:[S1512.pitch.url],title:"Sound, pitch, volume",source:"Game · Wordwall · 10 questions",
    remember:["High pitch: whistle · bird chirping · flute","Low pitch: drum · tuba","Loud: lion’s roar · fireworks · car horn","Soft: whisper · cat purring"],
    cards:[{...card("Sound, pitch, volume","High pitch or low pitch? Loud or soft?",S1512.pitch.rows.map((r,i)=>sel(`sp${i}`,r.q,r.choices,r.answer,r.icon)),
      "High pitch: whistle, bird chirping, flute. Low pitch: drum, tuba. Loud: lion’s roar, fireworks, car horn. Soft: whisper, cat purring."),img:"assets/mascot/academy/science.webp"}]});

  // ───────── 123. Big Book "Mystery Vine" (Google Drive, 19 trang — Cathryn Falwell) — LA 24/12 ─────────
  bonus({id:"bonus-big-book-mystery-vine",urls:["https://drive.google.com/file/d/1d2lojBup7yNLCgR9YAVJpgmcoHoLluwn/view?usp=drive_link"],title:"Mystery Vine (Big Book)",source:"Big Book · Mystery Vine (Cathryn Falwell) · Realistic Fiction",
    remember:["Realistic fiction stories are made-up stories that have characters, settings, and events that could happen in real life.","BEGINNING: The family plant some seeds. MIDDLE: They see the mystery vine. They take the pumpkins from the vine. END: They make pumpkin pie and bread, and want to plant another vine next spring."],
    cards:[card("Mystery Vine","Think about the Big Book. How do plants change as they grow?",[
      ch("weeds","Last spring they planted lots of seeds. They watched them grow and pulled the ___.",["weeds","flowers","carrots"],"weeds","🌱"),
      ch("crisp","First came lettuce, crisp and ___.",["crunching","soft","sweet"],"crunching","🥬"),
      ch("peas","Bright green ___, so good for munching.",["peas","beans","grapes"],"peas","🫛"),
      ch("line","___ all in a line… But what was that young Mystery Vine?",["Radishes","Pumpkins","Apples"],"Radishes","🌶️"),
      ch("tomato","With sunny days and summer showers, ___ plants made tiny flowers.",["tomato","pumpkin","lettuce"],"tomato","🍅"),
      ch("beans","They tied the ___ to poles with twine.",["beans","carrots","pumpkins"],"beans","🪢"),
      ch("pickles","Cucumbers were good for making ___.",["pickles","pies","juice"],"pickles","🥒"),
      ch("cold","Fall is here. It’s getting ___. The garden now is looking old.",["cold","hot","wet"],"cold","🍂"),
      ch("round","Surprise! The Mystery Vine is growing pumpkins, round and ___!",["fine","blue","tiny"],"fine","🎃"),
      multi("eat","Lots of pumpkins! What do they make to eat? Choose 2.",["pumpkin breads","pies","pizza","ice cream"],["pumpkin breads","pies"],"🥧"),
      ch("lantern","Jack-o’-___! Trick or treat!",["lanterns","boxes","hats"],"lanterns","🏮"),
      ch("genre","What is the genre of “Mystery Vine”?",["Realistic Fiction","Play","Fantasy"],"Realistic Fiction","📖")
    ],"Spring: they planted seeds and pulled the weeds. Lettuce and peas came first, then radishes, tomato flowers, beans tied with twine, carrots and cucumbers. The vine grew yellow blossoms. In the fall the Mystery Vine was growing pumpkins — pumpkin breads, pies and jack-o’-lanterns. They roast the seeds, but save some to plant another Mystery Vine.")]});

  // ───────── 124. Video "Time to Plant!" (YouTube pTDPAQoxXRU — Shared Read RWC p.48, lời thoại theo phụ đề) — LA 24/12 ─────────
  bonus({id:"bonus-video-time-to-plant",urls:["https://www.youtube.com/watch?v=pTDPAQoxXRU"],title:"Time to Plant!",source:"Video · Shared Read · Wonders Grade 1 Unit 3 · Play",
    remember:["A play has a cast (characters), a narrator and dialogue.","Sun and water made them grow."],
    cards:[card("Time to Plant!","Watch the play. Choose the answer.",[
      ch("ask","Beth: “Dad, can we plant a ___?”",["garden","tree","cake"],"garden","🌻"),
      ch("fine","Dad: “Yes! That will be ___!”",["fine","bad","late"],"fine","👍"),
      ch("veg","Gramps: “We can plant ___.”",["vegetables","flowers","rocks"],"vegetables","🥕"),
      ch("dig","“Dad and I will ___.”",["dig","swim","sing"],"dig","⛏️"),
      ch("green","“I will set in ___ plants.”",["green","pretty","red"],"green","🌿"),
      ch("water","“And I will get ___.”",["water","seeds","bags"],"water","💧"),
      ch("rain","Days pass. The sun shines. Rain plinks and ___.",["plunks","sings","stops"],"plunks","🌧️"),
      ch("buds","“I can spot ___ on the vines.”",["buds","bugs","birds"],"buds","🌱"),
      ch("pick","The vegetables got big. “We ___ pick them.”",["should","together","water"],"should","🧺"),
      ch("ripe","Sun and water made them ___.",["ripe","cold","small"],"ripe","🍅"),
      ch("plan","“Yikes, that’s a lot! We can’t eat them all.” “I think I have a ___.”",["plan","pie","bike"],"plan","💡"),
      ch("pretty","“This bag is for you.” “They are such ___ vegetables.”",["pretty","green","old"],"pretty","🛍️")
    ],"Beth asks to plant a garden. Dad says yes; Gramps says they can plant vegetables; Mike says “Let’s do it together.” They dig, drop in seeds, set in green plants and get water. Sun and water made them grow and made them ripe. They picked piles and piles, so they gave bags of vegetables away: “They are such pretty vegetables.”")]});

  // ───────── 125. Video "PLAYS for Kids — Characteristics and Elements" (YouTube DM45oSN-HGc, Smile and Learn) — LA 24/12 ─────────
  bonus({id:"bonus-video-plays-for-kids",urls:["https://youtu.be/DM45oSN-HGc","https://www.youtube.com/watch?v=DM45oSN-HGc"],title:"Plays for Kids",source:"Video · Smile and Learn · Characteristics and elements of plays",
    remember:["A play is performed on a stage. It has dialogues between characters that tell a story.","Elements of a play: the stage, the characters, the script and the audience."],
    cards:[card("Plays for Kids","Watch the video. Choose the answer.",[
      ch("where","A play is performed on a ___.",["stage","bus","bed"],"stage","🎭"),
      ch("dialog","A play is made up of ___ between characters that tell a story.",["dialogues","pictures","songs only"],"dialogues","💬"),
      multi("elements","The most important elements of a play are… Choose 4.",["the stage","the characters","the script","the audience","the bus"],["the stage","the characters","the script","the audience"],"🧩"),
      ch("stage","The ___ shows where the characters are and what is happening around them.",["stage","script","audience"],"stage","🏛️"),
      ch("actors","The ___ play the different characters in the play.",["actors","audience","authors"],"actors","🧑‍🎤"),
      ch("script","The ___ is the text that the actors perform.",["script","stage","ticket"],"script","📜"),
      multi("parts","A script has… Choose 2.",["lines","stage directions","prices"],["lines","stage directions"],"📝"),
      ch("aud","The actors put on the play for the ___.",["audience","stage","script"],"audience","👏"),
      ch("acts","A long play can be split into acts and ___.",["scenes","chapters only","songs"],"scenes","🎬"),
      multi("types","The most important types of plays have been… Choose 2.",["comedy","tragedy","recipe"],["comedy","tragedy"],"🎭")
    ],"A play is performed on a stage and is made up of dialogues between characters. Elements: the stage, the characters (played by actors — main and secondary characters), the script (lines and stage directions) and the audience. Plays are split into acts and scenes. Comedy and tragedy are the most important types.")]});
})();
