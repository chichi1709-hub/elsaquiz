// Thư viện quiz: mỗi file trong quizzes/ gọi registerQuiz({...}) (xem quiz-registry.js và HUONG-DAN.md).
const registeredQuizzes=(window.quizRegistry||[]).filter(entry=>entry&&entry.id&&entry.subject&&Array.isArray(entry.subject.questions));
const $=selector=>document.querySelector(selector);
const mascotSets={
  academy:{label:"Elsa",path:"assets/mascot/academy",paths:["assets/mascot/academy","assets/mascot/personal"],gender:"girl",builtIn:true}
};
const characterKey="grade1-review-character-v1";
const historyKey="grade1-review-history-v1";
const usersKey="grade1-review-users-v1";
const validGenders=new Set(["girl","boy"]);
const isStoredAvatar=value=>typeof value==="string"&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value);

function fallbackAvatar(gender="girl"){
  const isBoy=gender==="boy";
  const background=isBoy?"%23dff5ff":"%23ffe0ec";
  const shirt=isBoy?"%2355bde9":"%23ff76aa";
  const hair=isBoy?"%23443a38":"%23633d35";
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Crect width='160' height='160' rx='34' fill='${background}'/%3E%3Ccircle cx='80' cy='63' r='34' fill='%23ffd2b5'/%3E%3Cpath d='M45 63c0-27 16-43 36-43 24 0 37 17 35 44-9-18-22-26-39-26-12 0-22 9-32 25z' fill='${hair}'/%3E%3Ccircle cx='68' cy='65' r='3.5' fill='%2331314d'/%3E%3Ccircle cx='93' cy='65' r='3.5' fill='%2331314d'/%3E%3Cpath d='M70 80q10 9 20 0' fill='none' stroke='%23a54f58' stroke-width='3' stroke-linecap='round'/%3E%3Cpath d='M31 151c3-34 21-53 49-53s47 19 50 53' fill='${shirt}'/%3E%3C/svg%3E`;
}

function readCustomUsers(){
  try{
    const parsed=JSON.parse(localStorage.getItem(usersKey));
    if(!Array.isArray(parsed)) return [];
    const users=parsed.filter(user=>user&&typeof user.id==="string"&&user.id.startsWith("user-")&&typeof user.label==="string"&&user.label.trim()&&user.label.trim().toLowerCase()!=="test"&&validGenders.has(user.gender)).map(user=>({
      id:user.id,
      label:user.label.trim().slice(0,30),
      gender:user.gender,
      avatar:isStoredAvatar(user.avatar)?user.avatar:"",
      createdAt:typeof user.createdAt==="string"?user.createdAt:"",
      custom:true
    }));
    if(users.length!==parsed.length){try{localStorage.setItem(usersKey,JSON.stringify(users))}catch{}}
    return users;
  }catch{return []}
}

let customUsers=readCustomUsers();
const availableBuddies=()=>[
  ...Object.entries(mascotSets).map(([id,buddy])=>({id,...buddy})),
  ...customUsers
];
const getBuddy=id=>availableBuddies().find(buddy=>buddy.id===id);
const visibleBuddies=expanded=>expanded?availableBuddies():[getBuddy(chosenCharacter)||getBuddy("academy")];
let chosenCharacter="academy";
try{chosenCharacter=localStorage.getItem(characterKey)||"academy"}catch{}
if(!getBuddy(chosenCharacter)) chosenCharacter="academy";
const buddyAsset=(buddy,pose)=>buddy.custom?(buddy.avatar||fallbackAvatar(buddy.gender)):`${buddy.path}/${pose}.webp`;
const mascotAsset=pose=>buddyAsset(getBuddy(chosenCharacter)||getBuddy("academy"),pose);
function applyBuddyTheme(){document.body.dataset.buddyGender=(getBuddy(chosenCharacter)||getBuddy("academy")).gender}
applyBuddyTheme();
const subjectOrder=["close-reading","language","math","science","wellbeing"];
// Bài bonus (hidden) không hiện trong Danh sách; chỉ mở từ nút "Do the quiz here" trong thẻ Bonus.
const isCamKey=key=>String(key).startsWith("cam-");
// Ẩn bài cũ cho Danh sách gọn (user 08/12/2026). Bài vẫn còn trong quizLibrary (link Bonus, History mở được) — muốn hiện lại thì xoá luật ở đây.
//   LA: Unit 1 · Science: Unit 2 Module 1 · Math: bài trước Test 6 (Lesson 22–39 + bộ Test 5) · Wellbeing: tất cả · Cambridge Primary: tất cả.
const ARCHIVED_SCIENCE_U2M1=/^(class-diary-2026-10-|science-unit2-module1-|class-diary-2026-11-(0[2-9]|1[0-6])-science)/;
const MATH_BEFORE_TEST6=/^math-(lessons-2[2-9]|lessons-3[01]|lesson-3\d|review-lessons-32-35)/;
const isArchived=entry=>{
  const id=entry.id,key=entry.subjectKey,date=String(entry.uploadDate||""),text=`${entry.title||""} ${entry.subject?.subtitle||""} ${entry.uploadLabel||""}`;
  if(isCamKey(date)) return true;
  if(key==="wellbeing") return true;
  if(key==="language"&&(/Unit 1/.test(text)||/la-u1/.test(date))) return true;
  if(key==="science"&&(ARCHIVED_SCIENCE_U2M1.test(id)||/^weekly-sci-u2m1/.test(date))) return true;
  if(key==="math"&&(MATH_BEFORE_TEST6.test(id)||date==="weekly-math-test-5")) return true;
  return false;
};
const quizCatalog=registeredQuizzes.filter(entry=>!entry.hidden&&!isArchived(entry)).map(({subject,...item})=>item);
let bonusReturnId=null;
const bonusQuizFor=url=>{const key=window.normalizeBonusUrl?window.normalizeBonusUrl(url):url;const id=(window.BONUS_QUIZ_BY_URL||{})[key];return id&&(quizLibrary[id]||quizLibrary[`${id}-p1`])?id:null};
const quizLibrary=Object.fromEntries(registeredQuizzes.map(entry=>[entry.id,entry]));
// Bài "Tổng hợp kiến thức tuần": uploadDate bắt đầu bằng "weekly" → nhóm riêng, đứng đầu Danh sách, không ghi ngày.
// Bài sách Cambridge (tab "📘 Cambridge", user 27/11): uploadDate "cam-s1-english"… → không hiện ở tab ngày lẫn tab Tổng hợp.
const isWeeklyKey=key=>String(key).startsWith("weekly")||isCamKey(key);
const catalogKeyOrder=(a,b)=>(isWeeklyKey(b)-isWeeklyKey(a))||(isWeeklyKey(a)?a.localeCompare(b):b.localeCompare(a));
const uploadLabels=Object.fromEntries(quizCatalog.filter(item=>item.uploadLabel).map(item=>[item.uploadDate,item.uploadLabel]));
// Tab môn học trong màn làm bài trỏ tới bài mới nhất của từng môn.
const defaultQuizIds=Object.fromEntries(subjectOrder.map(subjectKey=>{
  const pick=list=>list.reduce((best,item)=>!best||item.uploadDate>=best.uploadDate?item:best,null);
  const ofSubject=quizCatalog.filter(item=>item.subjectKey===subjectKey);
  // Ưu tiên bài theo ngày mới nhất; môn chỉ còn bài tổng hợp tuần (vd. LA W1&2) thì mở bài tổng hợp đầu tiên.
  const latest=pick(ofSubject.filter(item=>!isWeeklyKey(item.uploadDate)))||ofSubject.find(item=>isWeeklyKey(item.uploadDate));
  return latest?[subjectKey,latest.id]:null;
}).filter(Boolean));
const resolveQuizId=key=>key;
const libraryEntry=key=>quizLibrary[resolveQuizId(key)];
const subjectFor=key=>libraryEntry(key)?.subject;
const groupsFor=key=>subjectFor(key).groups;
const sharedGroupDetail=group=>String(group.detail||group.subtitle||"").replace(/\s*·\s*(?:\d+ questions?|No additional questions in this part\.)\s*$/i,"").trim();
function mergeSharedContentGroups(groups){
  const merged=[];
  for(const group of groups){
    const previous=merged[merged.length-1];
    if(previous&&previous.start===group.start&&previous.end===group.end){
      previous.title=`${previous.title} / ${group.title}`;
      previous.details.push(sharedGroupDetail(group));
      const count=Math.max(0,previous.end-previous.start+1);
      previous.subtitle=`${previous.details.filter(Boolean).join(" / ")} · ${count?`${count} question${count===1?"":"s"}`:"No additional questions in this part."}`;
      continue;
    }
    merged.push({...group,details:[sharedGroupDetail(group)]});
  }
  return merged.map(({details,...group})=>group);
}
const displayGroupsFor=key=>mergeSharedContentGroups(groupsFor(key));

let active=null;
const memory={};
const storageKey=key=>`grade1-review-list-v4-${resolveQuizId(key)}`;
const escapeHtml=value=>String(value).replace(/[&<>"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[char]));
// Ô tự gõ (fill không strict): không phân biệt hoa/thường; bỏ qua dấu . , ! ? ; : ngoặc kép, ngoặc đơn; gạch nối = khoảng trắng
// (user 27/11: "twenty-one" = "twenty one", "This is my bag" = "this is my bag."). Ô strict (viết lại câu đúng chữ hoa/dấu) giữ nguyên.
const normalize=value=>String(value??"").toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:"“”()]/g," ").replace(/[-–]/g," ").replace(/\s+/g," ").trim();
const normalizeSentence=value=>String(value??"").trim().replace(/[’]/g,"'").replace(/\s+/g," ");
const normalizeChoice=value=>String(value??"").trim().toLowerCase().replace(/[’]/g,"'").replace(/\s+/g," ");
const semanticStopWords=new Set(["a","an","the","am","are","is","was","were","be","been","being","do","does","did","to","of","at","in","on","with","and","or","but","it","its","he","she","they","them","his","her","their","this","that"]);
const semanticWords=value=>normalize(value)
  .replace(/\beveryday\b/g,"every day")
  .replace(/\bcannot\b/g,"can not")
  .replace(/[^a-z0-9'\s-]/g," ")
  .split(/\s+/)
  .filter(word=>word&&!semanticStopWords.has(word));
const flexibleSentenceMatch=(given,answer)=>{
  const actual=semanticWords(given),expected=semanticWords(answer);
  if(actual.length<2||!expected.length) return false;
  const available=[...actual];
  return expected.every(word=>{
    const index=available.indexOf(word);
    if(index<0) return false;
    available.splice(index,1);
    return true;
  });
};
const multiChoiceCount=item=>item?.type==="multi-any"?Number(item.min)||0:Array.isArray(item?.answer)?item.answer.length:0;
const multiChoiceHint=item=>{
  const count=multiChoiceCount(item);
  return count?`Choose ${count} answer${count===1?"":"s"}.`:"Choose all correct answers.";
};

function greetingForHour(hour){
  if(hour>=5&&hour<12) return {title:"Good morning, little star!",wish:"Wishing you a bright and happy learning day."};
  if(hour>=12&&hour<18) return {title:"Good afternoon, super learner!",wish:"Keep smiling, thinking, and shining your brightest."};
  return {title:"Good evening, little star!",wish:"You did your best today — now enjoy one more learning adventure."};
}

function elsaWelcomeForHour(hour){
  if(hour>=5&&hour<12) return {title:"Good morning! My name is Elsa!",wish:"Welcome to my website. Let’s start a bright learning day together!",image:"assets/mascot/academy/welcome.webp"};
  if(hour>=12&&hour<18) return {title:"Good afternoon! I’m Elsa!",wish:"Welcome to my website. Let’s learn, smile, and do our best together!",image:"assets/mascot/personal/language.webp"};
  return {title:"Good evening! My name is Elsa!",wish:"Welcome to my website. You did wonderfully today — let’s enjoy one more learning adventure together!",image:"assets/mascot/academy/success.webp"};
}

function formatUploadDate(isoDate){
  if(uploadLabels[isoDate]) return uploadLabels[isoDate];
  if(isWeeklyKey(isoDate)) return "Tổng hợp kiến thức tuần";
  const [year,month,day]=isoDate.split("-");
  return `${day}/${month}/${year}`;
}

// Trong mỗi ngày: toàn bộ Language Arts trước, rồi Science, rồi các môn khác (giữ thứ tự Part 1, 2, 3…).
const catalogSubjectRank={language:0,science:1};
function catalogGroupsByUploadDate(items=quizCatalog){
  const groups=items.reduce((result,item)=>{
    (result[item.uploadDate]??=[]).push(item);
    return result;
  },{});
  Object.values(groups).forEach(list=>{
    const position=new Map(list.map((item,index)=>[item,index]));
    list.sort((a,b)=>((catalogSubjectRank[a.subjectKey]??2)-(catalogSubjectRank[b.subjectKey]??2))||position.get(a)-position.get(b));
  });
  return groups;
}

function setActiveTopTab(view){
  const tabMap={home:"homeBtn",catalog:"catalogBtn",history:"historyBtn",mindmap:"mindmapBtn"};
  const mindmapView=document.getElementById("mindmapView");
  if(mindmapView) mindmapView.hidden=view!=="mindmap";
  Object.entries(tabMap).forEach(([name,id])=>{
    const tab=$("#"+id),selected=name===view;
    if(!tab) return;
    tab.classList.toggle("active",selected);
    tab.setAttribute("aria-selected",String(selected));
  });
}

function wheelScrollAmount(deltaY){
  if(!Number.isFinite(deltaY)||deltaY===0) return 0;
  return Math.sign(deltaY)*Math.min(220,Math.max(36,Math.abs(deltaY)));
}

function handleWheelScroll(event){
  if(event.ctrlKey||event.defaultPrevented) return;
  const amount=wheelScrollAmount(event.deltaY);
  if(!amount||document.documentElement.scrollHeight<=window.innerHeight) return;
  const internalScroller=event.target.closest?.(".result-dialog-card,.add-user-card,.mm-stage");
  if(internalScroller&&internalScroller.scrollHeight>internalScroller.clientHeight) return;
  event.preventDefault();
  window.scrollBy({top:amount,left:0,behavior:"auto"});
}

function readState(key){
  const id=resolveQuizId(key);
  if(memory[id]) return memory[id];
  try{
    const parsed=JSON.parse(localStorage.getItem(storageKey(key)))||{answers:{},submitted:false};
    parsed.answers=parsed.answers||{};
    parsed.submitted=Boolean(parsed.submitted);
    memory[id]=parsed;
  }catch{
    memory[id]={answers:{},submitted:false};
  }
  return memory[id];
}

function writeState(key){
  const id=resolveQuizId(key);
  try{
    localStorage.setItem(storageKey(key),JSON.stringify(memory[id]));
    return true;
  }catch{
    return false;
  }
}

function saveGiven(key,index,given){
  const state=readState(key);
  state.submitted=false;
  state.answers[index]={given,checked:false,correct:false};
  return writeState(key);
}

function correctFor(item,given){
  if(item.type==="compound") return Boolean(given)&&item.fields.every(field=>fieldCorrect(field,given[field.id]));
  if(item.type==="multi"){
    const expected=item.answer.map(normalizeChoice).sort();
    const actual=(Array.isArray(given)?given:[]).map(normalizeChoice).sort();
    return expected.length===actual.length&&expected.every((value,index)=>value===actual[index]);
  }
  if(item.type==="fill"){const numeric=numericAnswerMatch(item.answer,given);if(numeric) return true;if(numeric===false&&item.answer.every(a=>/^-?\d+(\.\d+)?$/.test(String(a).trim()))) return false}
  if(item.type==="fill") return item.answer.some(answer=>normalize(answer)===normalize(given));
  return normalizeChoice(item.answer)===normalizeChoice(given);
}

function fieldHasAnswer(field,given){
  if(field.type==="multi"||field.type==="connect"||field.type==="wordsearch"||field.type==="tapframe"||field.type==="pick") return Array.isArray(given)&&given.length>0;
  if(field.type==="match") return Array.isArray(given)&&given.some(Boolean);
  if(field.type==="multi-any") return Array.isArray(given)&&given.length>=field.min;
  if(field.type==="draw") return Boolean(given&&Array.isArray(given.strokes)&&given.strokes.some(stroke=>Array.isArray(stroke)&&stroke.length>1));
  return String(given??"").trim().length>0;
}

// Toán: đáp án là số → chấp nhận chỉ ghi số ("6", "6 birds") hoặc viết cả phép tính đúng ("2 + 4 = 6").
// Phép tính phải đúng (hai vế bằng nhau) và có chứa số đáp án. Trả về null nếu đáp án không phải số.
function evalArithmetic(expression){
  const clean=String(expression).replace(/[−–]/g,"-").replace(/×/g,"*").replace(/÷/g,"/").replace(/\s+/g,"");
  if(!clean||!/\d/.test(clean)||!/^[\d+\-*/().]+$/.test(clean)) return NaN;
  try{const value=Function(`"use strict";return (${clean});`)();return Number.isFinite(value)?value:NaN}catch{return NaN}
}
function numericAnswerMatch(answers,given){
  const numbers=(answers||[]).map(answer=>String(answer).trim()).filter(answer=>/^-?\d+(\.\d+)?$/.test(answer)).map(Number);
  if(!numbers.length) return null;
  const text=String(given??"").trim().replace(/[.!]$/,"");
  if(!text) return false;
  if(!text.includes("=")){
    const match=text.match(/^(-?\d+(?:\.\d+)?)(?:\s+[a-zA-Z][a-zA-Z\s]*)?$/);
    return Boolean(match)&&numbers.includes(Number(match[1]));
  }
  const sides=text.split("=").map(side=>side.replace(/[a-zA-Z]+/g,"").trim());
  const values=sides.map(evalArithmetic);
  if(values.length<2||values.some(Number.isNaN)||!values.every(value=>Math.abs(value-values[0])<1e-9)) return false;
  const used=(text.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
  return numbers.some(number=>used.includes(number));
}

function fieldCorrect(field,given){
  if(field.type==="draw") return fieldHasAnswer(field,given);
  if(field.type==="text-any") return fieldHasAnswer(field,given);
  if(field.type==="choice-any") return field.choices.some(choice=>normalizeChoice(choice)===normalizeChoice(given));
  if(field.type==="multi-any") return Array.isArray(given)&&given.length===field.min&&given.every(value=>field.choices.includes(value));
  // Ten-frame bấm ô: đúng khi tô đúng số ô, bắt đầu từ ô trên cùng bên trái, hết hàng trên rồi mới xuống hàng dưới (Lesson 32).
  if(field.type==="tapframe") return Array.isArray(given)&&given.length===field.answer&&given.every(cell=>cell<field.answer);
  // Chạm chọn 1 pattern unit trong dãy hình: đúng khi chọn liền nhau đúng 1 đơn vị lặp (đơn vị nào trong dãy cũng được).
  if(field.type==="pick"){
    const picked=(Array.isArray(given)?given:[]).map(Number).sort((a,b)=>a-b),unit=field.answer;
    return picked.length===unit&&picked[0]%unit===0&&picked.every((cell,index)=>cell===picked[0]+index)&&picked[unit-1]<field.items.length;
  }
  // Nối cặp (match): mỗi hình bên trái nối đúng 1 chữ bên phải.
  if(field.type==="match") return Array.isArray(given)&&field.answer.every((answer,i)=>normalizeChoice(given[i]||"")===normalizeChoice(answer));
  if(field.type==="multi"||field.type==="connect"||field.type==="wordsearch"){
    const expected=field.answer.map(normalizeChoice).sort();
    const actual=(Array.isArray(given)?given:[]).map(normalizeChoice).sort();
    return expected.length===actual.length&&expected.every((value,index)=>value===actual[index]);
  }
  if(field.type==="fill"&&!field.strict&&!field.flexible){const numeric=numericAnswerMatch(field.answer,given);if(numeric) return true;if(numeric===false&&field.answer.every(a=>/^-?\d+(\.\d+)?$/.test(String(a).trim()))) return false}
  // (01/12) Đáp án vừa chữ vừa số (["nine","9"]): bé gõ "nine" không khớp số thì so tiếp bằng chữ ở dưới.
  // Câu tự viết của quiz Cam (field.cover, vd. 0.5): đúng khi viết y câu mẫu, HOẶC câu có ≥2 từ, chứa đủ một cụm từ khoá
  // (answer[1…]) VÀ chứa ≥ cover phần các từ chính của câu mẫu answer[0] — tránh trường hợp chỉ cần 1 từ là đúng.
  if(field.type==="fill"&&field.flexible&&field.cover){
    if(field.answer.some(answer=>normalize(answer)===normalize(given))||flexibleSentenceMatch(given,field.answer[0])) return true;
    const words=semanticWords(given),model=semanticWords(field.answer[0]),keys=field.answer.slice(1);
    if(words.length<2||!model.length) return false;
    const keyOk=!keys.length||keys.some(key=>semanticWords(key).every(word=>words.includes(word)));
    return keyOk&&model.filter(word=>words.includes(word)).length/model.length>=field.cover;
  }
  if(field.type==="fill") return field.answer.some(answer=>{
    if(field.flexible) return normalize(answer)===normalize(given)||flexibleSentenceMatch(given,answer);
    return (field.strict?normalizeSentence(answer):normalize(answer))===(field.strict?normalizeSentence(given):normalize(given));
  });
  return normalizeChoice(field.answer)===normalizeChoice(given);
}

function isExpectedChoice(item,choice){
  const expected=Array.isArray(item.answer)?item.answer:[item.answer];
  return expected.some(answer=>normalizeChoice(answer)===normalizeChoice(choice));
}

function expectedAnswerText(item){
  if(item.type==="compound") return item.fields.map(field=>{
    if(field.type==="draw") return `${field.label}: completed drawing`;
    if(field.type==="text-any") return `${field.label}: completed response`;
    if(field.type==="choice-any") return `${field.label}: any listed choice`;
    if(field.type==="multi-any") return `${field.label}: any ${field.min} listed needs`;
    if(field.type==="tapframe") return `${field.label}: ${field.answer} counters (start at the top left, fill the top row first)`;
    if(field.type==="pick") return `${field.label}: ${field.items.slice(0,field.answer).map(mvName).join(", ")}`;
    if(field.type==="match") return `${field.label}: ${field.left.map((left,i)=>`${left.label||left.say||i+1} → ${field.answer[i]}`).join(", ")}`;
    const expected=field.type==="fill"?field.answer[0]:Array.isArray(field.answer)?field.answer.join(" • "):field.answer;
    return `${field.label}: ${expected}`;
  }).join(" | ");
  if(item.type==="multi") return item.answer.join(" • ");
  if(item.type==="fill") return item.answer[0];
  return item.answer;
}

function scorePercent(correct,total){
  return total?Math.round(correct/total*100):0;
}

function scoreBand(percent){
  if(percent>85) return "high";
  if(percent>=70) return "mid";
  return "low";
}

function resultMessage(percent){
  if(percent<70) return {
    title:"Keep going, little star!",
    message:"Keep trying — you will do even better next time!",
    icon:"🌱"
  };
  if(percent<=85) return {
    title:"Super! Great work!",
    message:"Great job! Keep learning and shining!",
    icon:"⭐"
  };
  return {
    title:"Excellent! Amazing!",
    message:"Congratulations — you did an amazing job!",
    icon:"🏆"
  };
}

function formatTestDate(date){
  const month=String(date.getMonth()+1).padStart(2,"0");
  const day=String(date.getDate()).padStart(2,"0");
  return `${month}/${day}/${date.getFullYear()}`;
}

function readHistory(){
  try{
    const parsed=JSON.parse(localStorage.getItem(historyKey));
    return Array.isArray(parsed)?parsed:[];
  }catch{
    return [];
  }
}

function persistJson(key,value){
  try{
    const serialized=JSON.stringify(value);
    localStorage.setItem(key,serialized);
    return localStorage.getItem(key)===serialized;
  }catch{return false}
}

// Tên bài cho History: tên bài + chủ đề lấy từ phụ đề (bỏ ngày và "Part x/y"), kèm môn · ngày · Part.
function quizLessonInfo(key){
  const entry=libraryEntry(key);if(!entry) return null;
  const subtitle=String(entry.subject.subtitle||"");
  const part=(subtitle.match(/Part (\d+\/\d+)/)||[])[1]||"";
  const topics=subtitle.split(/\s+·\s+/).filter(t=>t&&!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(t)&&!/^Part \d+\/\d+$/.test(t)&&!/^Class Diary/.test(t));
  const baseTitle=String(entry.title).replace(/\s*\((?:[^()]*·\s*)?Part \d+[a-z]?\)$/,"").replace(/\s*\(Part \d+[a-z]?:[^)]*\)$/,"");
  const generic=/^(Language Arts|Science|Math|Wellbeing|Close Reading)$/.test(baseTitle);
  const shortTitle=baseTitle.replace(/^(Language Arts|Science|Math|Wellbeing|Close Reading)\s+[–-]\s+/,"");
  const extra=topics.filter(t=>!shortTitle.toLowerCase().includes(t.toLowerCase())&&!t.toLowerCase().startsWith(shortTitle.toLowerCase().replace(/\s*\(.*$/,""))).slice(0,2);
  const lesson=generic?topics.slice(0,3).join(" · "):`${shortTitle}${extra.length?` — ${extra.join(" · ")}`:""}`;
  const date=formatUploadDate(entry.uploadDate);
  return {lesson:lesson||baseTitle,subject:entry.subject.name,date,part};
}

function recordHistory(key,result,date=new Date()){
  const buddy=getBuddy(chosenCharacter)||getBuddy("academy");
  const entryData=libraryEntry(key);
  const entry={
    id:`${date.getTime()}-${Math.random().toString(36).slice(2,8)}`,
    date:formatTestDate(date),
    character:buddy.label,
    subject:entryData.subject.name,
    quizTitle:entryData.title,
    quizId:resolveQuizId(key),
    ...(()=>{const info=quizLessonInfo(key)||{};return {lesson:info.lesson,lessonDate:info.date,part:info.part}})(),
    correct:result.correct,
    total:result.total,
    percent:scorePercent(result.correct,result.total)
  };
  const history=[entry,...readHistory()];
  const limits=[200,100,50,20,1];
  entry.saved=limits.some(limit=>persistJson(historyKey,history.slice(0,limit)));
  return entry;
}

function hasAnswer(item,given){
  if(item.type==="compound") return Boolean(given)&&item.fields.every(field=>fieldHasAnswer(field,given[field.id]));
  if(item.type==="multi") return Array.isArray(given)&&given.length>0;
  return String(given??"").trim().length>0;
}

function toggleChoice(item,given,choice){
  if(item.type!=="multi") return choice;
  const values=Array.isArray(given)?given:[];
  return values.includes(choice)?values.filter(value=>value!==choice):[...values,choice];
}

function questionUnitCount(subject,item){
  return subject.scoreByField&&item.type==="compound"?item.fields.length:1;
}

function questionUnitTotal(subject){
  return subject.questions.reduce((total,item)=>total+questionUnitCount(subject,item),0);
}

function counts(key){
  const state=readState(key),subject=subjectFor(key),items=subject.questions;
  let answered=0,graded=0,correct=0;
  items.forEach((item,index)=>{
    const record=state.answers[index];
    if(subject.scoreByField&&item.type==="compound"){
      item.fields.forEach(field=>{
        const given=record?.given?.[field.id];
        if(fieldHasAnswer(field,given)) answered++;
        if(record?.checked){
          graded++;
          if(fieldHasAnswer(field,given)&&fieldCorrect(field,given)) correct++;
        }
      });
      return;
    }
    if(record&&hasAnswer(item,record.given)) answered++;
    if(record?.checked){graded++;if(record.correct)correct++}
  });
  return {answered,graded,correct,total:questionUnitTotal(subject)};
}

function unansweredIndexes(key){
  const state=readState(key),items=subjectFor(key).questions;
  return items.map((item,index)=>({item,index})).filter(({item,index})=>!hasAnswer(item,state.answers[index]?.given)).map(({index})=>index);
}

function submitSubject(key){
  const missing=unansweredIndexes(key);
  const state=readState(key),items=subjectFor(key).questions;
  items.forEach((item,index)=>{
    const record=state.answers[index]||{given:item.type==="multi"?[]:item.type==="compound"?{}:"",checked:false,correct:false};
    record.correct=hasAnswer(item,record.given)&&correctFor(item,record.given);
    record.checked=true;
    state.answers[index]=record;
  });
  state.submitted=true;
  writeState(key);
  return {submitted:true,missing,...counts(key)};
}

function resetSubject(key){
  const id=resolveQuizId(key);
  memory[id]={answers:{},submitted:false};
  try{localStorage.removeItem(storageKey(key))}catch{}
  return memory[id];
}

function saveCustomUsers(){
  return persistJson(usersKey,customUsers);
}

function addCustomUser({name,gender,avatar=""}){
  const label=String(name||"").trim().replace(/\s+/g," ").slice(0,30);
  if(!label||!validGenders.has(gender)) return null;
  const user={id:`user-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,label,gender,avatar:isStoredAvatar(avatar)?avatar:"",createdAt:new Date().toISOString(),custom:true};
  customUsers.push(user);
  let saved=saveCustomUsers();
  if(!saved&&user.avatar){
    user.avatar="";
    user.avatarFallback=true;
    saved=saveCustomUsers();
  }
  if(!saved){customUsers.pop();return null}
  return user;
}

function setChosenCharacter(key){
  if(!getBuddy(key)) return false;
  try{
    localStorage.setItem(characterKey,key);
    if(localStorage.getItem(characterKey)!==key) return false;
  }catch{return false}
  chosenCharacter=key;
  applyBuddyTheme();
  return true;
}

let userListOpen=false;
function buildHome(){
  const greeting=elsaWelcomeForHour(new Date().getHours());
  $("#landingGreeting").textContent=greeting.title;
  $("#landingWish").textContent=greeting.wish;
  const mascot=$("#landingMascot");if(mascot) mascot.src=greeting.image;
}

function buildCatalogHeader(){
  $("#characterOptions").innerHTML=visibleBuddies(userListOpen).map(character=>`<button class="character-option ${character.gender} ${character.custom?"custom-user":""} ${character.id===chosenCharacter?"active":""}" data-character="${escapeHtml(character.id)}" type="button" aria-pressed="${character.id===chosenCharacter}"><img src="${buddyAsset(character,"welcome")}" alt="${escapeHtml(character.label)} avatar"><span>${escapeHtml(character.label)}</span><small>${character.id===chosenCharacter?"Selected ✓":character.custom?"User profile":"Choose me"}</small></button>`).join("");
  $("#userListBtn").setAttribute("aria-expanded",String(userListOpen));
  $("#userListBtn").classList.toggle("open",userListOpen);
  $("#userListBtn").querySelector("small").textContent=userListOpen?"Hide other profiles":"Show all profiles";
  $("#addUserBtn").hidden=!userListOpen;
  document.querySelectorAll(".character-option").forEach(button=>button.addEventListener("click",()=>chooseCharacter(button.dataset.character)));
}

function chooseCharacter(key){
  if(!setChosenCharacter(key)) return;
  userListOpen=false;
  buildCatalogHeader();
}

function toggleUserList(){userListOpen=!userListOpen;buildCatalogHeader();return userListOpen}

function compressAvatar(file){
  if(!file) return Promise.resolve("");
  if(!file.type.startsWith("image/")) return Promise.reject(new Error("Please choose an image file • Vui lòng chọn một tệp ảnh."));
  if(file.size>8*1024*1024) return Promise.reject(new Error("Photo is too large (maximum 8 MB) • Ảnh quá lớn (tối đa 8 MB)."));
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(new Error("Could not read this photo • Không thể đọc ảnh này."));
    reader.onload=()=>{
      const image=new Image();
      image.onerror=()=>reject(new Error("Could not open this photo • Không thể mở ảnh này."));
      image.onload=()=>{
        const size=240,canvas=document.createElement("canvas"),context=canvas.getContext("2d");
        canvas.width=size;canvas.height=size;
        const crop=Math.min(image.naturalWidth,image.naturalHeight);
        const sourceX=(image.naturalWidth-crop)/2,sourceY=(image.naturalHeight-crop)/2;
        context.drawImage(image,sourceX,sourceY,crop,crop,0,0,size,size);
        resolve(canvas.toDataURL("image/jpeg",.72));
      };
      image.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}

let pendingAvatar="";
function updateNewUserPreview(){
  const gender=document.querySelector('input[name="userGender"]:checked')?.value||"girl";
  $("#newUserPreview").src=pendingAvatar||fallbackAvatar(gender);
  $("#addUserDialog").dataset.gender=gender;
  document.querySelectorAll(".gender-option").forEach(option=>option.classList.toggle("selected",option.querySelector("input").checked));
}
function resetAddUserForm(){
  $("#addUserForm").reset();
  pendingAvatar="";
  $("#addUserError").hidden=true;
  $("#saveUserBtn").disabled=false;
  updateNewUserPreview();
}
function openAddUserDialog(){
  resetAddUserForm();
  $("#addUserDialog").showModal();
  requestAnimationFrame(()=>$("#newUserName").focus());
}
function closeAddUserDialog(){$("#addUserDialog").close();resetAddUserForm()}

async function handleAvatarChange(event){
  const error=$("#addUserError");
  error.hidden=true;
  try{pendingAvatar=await compressAvatar(event.currentTarget.files?.[0]);updateNewUserPreview()}
  catch(problem){pendingAvatar="";error.textContent=problem.message;error.hidden=false;event.currentTarget.value="";updateNewUserPreview()}
}

function handleAddUser(event){
  event.preventDefault();
  const error=$("#addUserError"),name=$("#newUserName").value,gender=document.querySelector('input[name="userGender"]:checked')?.value;
  const user=addCustomUser({name,gender,avatar:pendingAvatar});
  if(!user){error.textContent=name.trim()?"Could not save this user. Try a smaller photo • Không thể lưu. Hãy thử ảnh nhỏ hơn.":"Please enter a name • Vui lòng nhập tên của bé.";error.hidden=false;return}
  if(!setChosenCharacter(user.id)){
    customUsers=customUsers.filter(item=>item.id!==user.id);
    saveCustomUsers();
    error.textContent="Could not make this the active user • Không thể lưu hồ sơ này làm người dùng chính.";
    error.hidden=false;
    return;
  }
  userListOpen=false;
  $("#addUserDialog").close();
  resetAddUserForm();
  buildCatalogHeader();
}

// Thanh chuyển bài: mọi bài CÙNG NGÀY với bài đang mở, đúng thứ tự Danh sách
// (các Part của Language Arts liền nhau, hết Language Arts mới đến Science).
// Nhãn nút: "Language Arts · Part 2", hoặc phần sau dấu "–" của tiêu đề (vd. "Science · Lesson 2 Review").
const tabLabel=item=>{
  const part=/Part\s*(\d+[a-z]?)/i.exec(item.title);
  const dash=item.title.indexOf("–");
  const name=dash<0?"":item.title.slice(dash+1).replace(/\(.*?\)/g,"").trim();
  const extra=[name,part?`Part ${part[1]}`:""].filter(Boolean).join(" · ");
  return `${subjectFor(item.id).icon} ${subjectFor(item.id).name}${extra?` · ${extra}`:""}`;
};
function buildTabs(){
  const entry=libraryEntry(active);
  // Đang làm bài bonus: hiện nút quay lại bài trước + các bài cùng ngày của bài trước.
  const home=entry?.hidden?libraryEntry(bonusReturnId):entry;
  // Bài sách Cambridge: chỉ hiện các Part của cùng unit (một bộ có tới 30+ bài).
  const sameDay=home?(catalogGroupsByUploadDate()[home.uploadDate]||[]).filter(item=>!isCamKey(home.uploadDate)||baseQuizId(item.id)===baseQuizId(home.id)):[];
  const back=entry?.hidden&&home?`<button class="active" data-quiz="${escapeHtml(home.id)}" type="button">↩ Back to ${escapeHtml(tabLabel(home))}</button>`:"";
  $("#subjectTabs").innerHTML=back+sameDay.map(item=>`<button class="${item.id===entry.id?"active":""}" data-quiz="${escapeHtml(item.id)}" type="button">${escapeHtml(tabLabel(item))}</button>`).join("");
  document.querySelectorAll("#subjectTabs button").forEach(button=>button.addEventListener("click",()=>openSubject(button.dataset.quiz)));
}

// ───── Hình Toán vẽ bằng code (field.visual) — dạng đề linh động như phiếu bài tập: ten-frame, hàng counter, dãy hình, bảng, picture graph ─────
// Token hình: "triangle", "circle:gray", "cube:dotted", "text:A", "emoji:☀️", "?" (ô trống). Số liệu lấy từ Workbook/slide trong diary.
const MV_FILL={white:"#fff",light:"#d9d9d9",gray:"#9b9b9b",dark:"#565656",black:"#222",purple:"#8e5bd6",blue:"#3b82f6",yellow:"#f6c945",red:"#e5484d",green:"#3fae6b",orange:"#ff8a3d"};
const MV_DEFS=`<defs><pattern id="mv-dots" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff"/><circle cx="8" cy="8" r="4.5" fill="#444"/></pattern><pattern id="mv-stripes" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#fff"/><rect width="7" height="14" fill="#666"/></pattern></defs>`;
const mvFill=name=>name==="dotted"?"url(#mv-dots)":name==="striped"?"url(#mv-stripes)":MV_FILL[name]||"#fff";
const MV_SHAPES={
  triangle:f=>`<polygon points="30,6 56,54 4,54" fill="${f}"/>`,
  circle:f=>`<circle cx="30" cy="30" r="24" fill="${f}"/>`,
  square:f=>`<rect x="7" y="7" width="46" height="46" fill="${f}"/>`,
  trapezoid:f=>`<polygon points="17,12 43,12 56,50 4,50" fill="${f}"/>`,
  parallelogram:f=>`<polygon points="19,12 57,12 41,48 3,48" fill="${f}"/>`,
  star:f=>`<polygon points="30,4 37,22 56,23 41,35 46,54 30,43 14,54 19,35 4,23 23,22" fill="${f}"/>`,
  heart:f=>`<path d="M30 54 C8 38 2 26 8 16 C14 6 26 8 30 18 C34 8 46 6 52 16 C58 26 52 38 30 54 Z" fill="${f}"/>`,
  cube:f=>`<rect x="6" y="6" width="48" height="48" rx="4" fill="${f}"/><circle cx="30" cy="30" r="10" fill="#fff"/>`,
  book:f=>`<rect x="16" y="4" width="28" height="52" rx="2" fill="${f}"/><line x1="22" y1="4" x2="22" y2="56"/>`,
  tulip:f=>`<line x1="30" y1="36" x2="30" y2="58" stroke="#3fae6b"/><path d="M14 10 L22 20 L30 8 L38 20 L46 10 L46 28 Q30 44 14 28 Z" fill="${f}"/>`,
  flower:f=>`${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cx="30" cy="14" rx="7" ry="11" transform="rotate(${a} 30 30)" fill="${f}"/>`).join("")}<circle cx="30" cy="30" r="8" fill="#e8c34a"/>`,
  gifttall:f=>`<rect x="15" y="6" width="30" height="50" fill="${f}"/><line x1="30" y1="6" x2="30" y2="56"/><line x1="15" y1="28" x2="45" y2="28"/>`,
  giftwide:f=>`<rect x="4" y="18" width="52" height="32" fill="${f}"/><line x1="30" y1="18" x2="30" y2="50"/><line x1="4" y1="34" x2="56" y2="34"/>`,
  stripe:f=>`<rect x="2" y="2" width="56" height="56" fill="${f}"/>`,
  hat:f=>`<polygon points="30,8 50,54 10,54" fill="${f}"/><circle cx="30" cy="8" r="5" fill="#fff"/>`
};
const MV_NAMES={gifttall:"tall gift",giftwide:"wide gift",stripe:"stripe"};
function mvName(token){
  const [shape,fill]=String(token).split(":");
  if(shape==="text"||shape==="emoji") return fill;
  if(shape==="?") return "?";
  return `${fill&&!["white"].includes(fill)?`${fill} `:""}${MV_NAMES[shape]||shape}`;
}
function mvToken(token){
  const [shape,fill="white"]=String(token).split(":");
  if(shape==="?") return `<span class="mv-token mv-blank" aria-label="blank">?</span>`;
  if(shape==="text") return `<span class="mv-token mv-text">${escapeHtml(fill)}</span>`;
  if(shape==="emoji") return `<span class="mv-token mv-emoji">${escapeHtml(fill)}</span>`;
  const draw=MV_SHAPES[shape];
  if(!draw) return `<span class="mv-token mv-text">${escapeHtml(token)}</span>`;
  return `<svg class="mv-token" viewBox="0 0 60 60" role="img" aria-label="${escapeHtml(mvName(token))}">${MV_DEFS}<g stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round">${draw(mvFill(fill))}</g></svg>`;
}
const mvDot=color=>`<i class="mv-dot" style="--dot:${MV_FILL[color]||color}"></i>`;
function visualMarkup(spec){
  if(!spec) return "";
  let body="";
  if(spec.kind==="tenframe"){
    // n > 10 (số 11–20): 2 ten-frame chồng nhau, khung trên đầy trước (one group of 10 and some ones).
    const frames=spec.frames||Math.max(1,Math.ceil(spec.n/10));
    body=`<div class="mv-tens">${Array.from({length:frames},(_,f)=>`<div class="mv-frame" style="--cols:5">${Array.from({length:10},(_,cell)=>`<span>${f*10+cell<spec.n?mvDot(spec.color||"black"):""}</span>`).join("")}</div>`).join("")}</div>`;
  }else if(spec.kind==="counters"){
    body=`<div class="mv-counters">${spec.rows.map(([color,count])=>`<div class="mv-counter-row">${mvDot(color)}<div class="mv-frame" style="--cols:${spec.cols}">${Array.from({length:spec.cols},(_,cell)=>`<span>${cell<count?mvDot(color):""}</span>`).join("")}</div></div>`).join("")}</div>`;
  }else if(spec.kind==="row"){
    body=`<div class="mv-row">${spec.items.map(mvToken).join("")}</div>`;
  }else if(spec.kind==="table"){
    const cell=value=>value==="?"?`<td class="mv-missing">?</td>`:`<td>${escapeHtml(value)}</td>`;
    body=`<table class="mv-table"><thead><tr>${spec.head.map(h=>`<th>${escapeHtml(h)}</th>`).join("")}</tr></thead><tbody>${spec.rows.map(row=>`<tr>${row.map(cell).join("")}</tr>`).join("")}</tbody></table>`;
  }else if(spec.kind==="picgraph"){
    const cols=spec.cols||Math.max(...spec.rows.map(row=>row[2]));
    const icon=value=>MV_SHAPES[String(value).split(":")[0]]?mvToken(value):escapeHtml(value);
    body=`<table class="mv-table mv-picgraph">${spec.title?`<caption>${escapeHtml(spec.title)}</caption>`:""}<tbody>${spec.rows.map(([label,pictureIcon,count])=>`<tr><th>${icon(pictureIcon)} ${escapeHtml(label)}</th>${Array.from({length:cols},(_,cell)=>`<td>${cell<count?icon(pictureIcon):""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  }
  return `<div class="math-visual mv-${escapeHtml(spec.kind)}">${body}</div>`;
}

// Nút 🔊 nghe (user 01/12: dạng "Listen and …" của Cambridge): máy đọc to chữ trong data-say (giọng en-GB nếu có).
const sayButton=(text,label="Listen")=>text?`<span class="say-btn" role="button" tabindex="0" data-say="${escapeHtml(text)}" aria-label="${escapeHtml(label)}">🔊<small>${escapeHtml(label)}</small></span>`:"";
function speakText(text){
  try{
    const synth=window.speechSynthesis;if(!synth||!text) return;
    synth.cancel();
    const utter=new SpeechSynthesisUtterance(text),voices=synth.getVoices();
    utter.voice=voices.find(v=>/en[-_]GB/i.test(v.lang))||voices.find(v=>/^en/i.test(v.lang))||null;
    utter.lang=utter.voice?.lang||"en-GB";utter.rate=0.85;
    synth.speak(utter);
  }catch{}
}
document.addEventListener("click",event=>{const button=event.target.closest?.(".say-btn");if(!button) return;event.preventDefault();event.stopPropagation();speakText(button.dataset.say)},true);
document.addEventListener("keydown",event=>{const button=event.target.closest?.(".say-btn");if(button&&(event.key==="Enter"||event.key===" ")){event.preventDefault();speakText(button.dataset.say)}},true);

function compoundFieldMarkup(field,value,index,showResult,disabled){
  const fieldId=escapeHtml(field.id),label=escapeHtml(field.label);
  // field.bigImg: ảnh minh hoạ to, nằm trên câu hỏi (ảnh chụp/hình hoạt động cần nhìn rõ). field.visual: hình Toán vẽ bằng code, cũng nằm trên.
  const interactive=field.type==="tapframe"||field.type==="pick";
  const visualClass=(field.img||field.icon||field.visual||interactive?"":" no-field-visual")+((field.img&&field.bigImg)||field.visual||interactive?" big-field-visual":"");
  const typeClass=` ${escapeHtml(field.type)}-field`;
  const correct=showResult&&fieldCorrect(field,value);
  const result=showResult?`<small class="compound-field-result ${correct?"good":"try"}">${correct?"✓ Correct":"✕ Check this part"}</small>`:"";
  const fieldImage=(field.visual?visualMarkup(field.visual):field.img
    ? `<img class="compound-field-image" src="${escapeHtml(field.img)}" alt="Picture for ${label}" loading="lazy">`
    : field.icon&&!interactive?`<span class="compound-field-icon" aria-hidden="true">${escapeHtml(field.icon)}</span>`:"")+sayButton(field.say);
  if(interactive){
    const picked=Array.isArray(value)?value.map(Number):[];
    const cell=(inner,i,extra="")=>`<button type="button" class="${field.type==="tapframe"?"tap-cell":"pick-item"}${picked.includes(i)?" on":""}" data-field="${fieldId}" data-cell="${i}" aria-pressed="${picked.includes(i)}"${extra}${disabled}>${inner}</button>`;
    const fixedRows=(field.rows||[]).map(([color,count])=>`<div class="mv-counter-row">${mvDot(color)}<div class="mv-frame" style="--cols:${field.cols}">${Array.from({length:field.cols},(_,i)=>`<span>${i<count?mvDot(color):""}</span>`).join("")}</div></div>`).join("");
    const board=field.type==="tapframe"&&field.frames>1
      ? `<div class="math-visual mv-tenframe"><div class="mv-tens">${Array.from({length:field.frames},(_,f)=>`<div class="mv-frame mv-tap" style="--cols:5">${Array.from({length:10},(_,i)=>cell(mvDot(field.color||"black"),f*10+i)).join("")}</div>`).join("")}</div></div>`
      : field.type==="tapframe"
      ? `<div class="math-visual mv-counters">${fixedRows}<div class="mv-counter-row">${field.rows?mvDot(field.color||"black"):""}<div class="mv-frame mv-tap" style="--cols:${field.cols}">${Array.from({length:field.cells},(_,i)=>cell(mvDot(field.color||"black"),i)).join("")}</div></div></div>`
      : `<div class="math-visual mv-row mv-pick">${field.items.map((token,i)=>cell(mvToken(token),i)).join("")}</div>`;
    const tip=field.type==="tapframe"?"Tap a box to put a counter. Tap again to take it away.":"Tap the pictures. Tap again to undo.";
    return `<div class="compound-field${typeClass}${visualClass}" data-field="${fieldId}">${fieldImage}<div class="compound-field-content"><strong>${label}</strong><small class="multi-select-hint">${tip}</small>${board}${result}</div></div>`;
  }
  if(field.type==="text-any"){
    return `<label class="compound-field open-response-field${visualClass}">${fieldImage}<span class="compound-field-content"><strong>${label}</strong><textarea class="compound-text" data-field="${fieldId}" rows="3" placeholder="Write your answer"${disabled}>${escapeHtml(value||"")}</textarea>${result}</span></label>`;
  }
  if(field.type==="fill"){
    return `<label class="compound-field${typeClass}${visualClass}">${fieldImage}<span class="compound-field-content"><strong>${label}</strong><input class="compound-fill" data-field="${fieldId}" type="text" value="${escapeHtml(value||"")}" placeholder="Type your answer"${disabled}>${result}</span></label>`;
  }
  if(field.type==="select"){
    return `<label class="compound-field${typeClass}${visualClass}">${fieldImage}<span class="compound-field-content"><strong>${label}</strong><select class="compound-select${value?" has-value":""}" data-field="${fieldId}" aria-label="${label}"${disabled}><option value="">${field.fromWordBank?"Select a word":"Choose an answer"}</option>${field.choices.map(choice=>`<option value="${escapeHtml(choice)}"${value===choice?" selected":""}>${escapeHtml(choice)}</option>`).join("")}</select>${result}</span></label>`;
  }
  if(field.type==="draw"){
    return `<div class="compound-field drawing-field" data-field="${fieldId}"><div class="drawing-label"><strong>${label}</strong><button class="clear-drawing" type="button"${disabled}>Clear drawing</button></div><canvas class="drawing-canvas" data-field="${fieldId}" width="720" height="260" aria-label="${label}"></canvas>${result}</div>`;
  }
  // Dạng NỐI CẶP (user 01/12, "Listen/Look and match" của Cambridge): cột trái là hình (left[{img,label?,say?}]),
  // cột phải là chữ (right[…], đã xáo sẵn); chạm 1 hình rồi chạm 1 chữ → kẻ đường. Đúng khi mọi cặp đúng (answer[i] = chữ của hình i).
  if(field.type==="match"){
    const given=Array.isArray(value)?value:[];
    const left=field.left.map((item,i)=>`<button type="button" class="match-item match-left${given[i]?" linked":""}" data-left="${i}"${disabled}>${item.img?`<img src="${escapeHtml(item.img)}" alt="" loading="lazy">`:""}${item.label?`<span>${escapeHtml(item.label)}</span>`:""}${item.say?sayButton(item.say,""):""}<i class="connect-dot" aria-hidden="true"></i></button>`).join("");
    const right=field.right.map(word=>`<button type="button" class="match-item match-right${given.includes(word)?" linked":""}" data-right="${escapeHtml(word)}"${disabled}>${field.rightImages?.[word]?`<img src="${escapeHtml(field.rightImages[word])}" alt="" loading="lazy">`:""}<span>${escapeHtml(word)}</span><i class="connect-dot" aria-hidden="true"></i></button>`).join("");
    return `<div class="compound-field match-field${visualClass}" data-field="${fieldId}"><div class="compound-field-content"><strong>${label}</strong>${sayButton(field.say)}<small class="multi-select-hint">Tap a picture, then tap the word that goes with it. Tap a picture again to undo.</small><div class="match-board connect-board" data-field="${fieldId}"><svg class="connect-lines" aria-hidden="true"></svg><div class="connect-col">${left}</div><div class="connect-col">${right}</div></div>${result}</div></div>`;
  }
  // Dạng NỐI (user 27/11, Science Cam): hình ở giữa (field.center {img,label}), các hình lựa chọn 2 bên (choiceImages),
  // bé chạm vào mọi hình đúng → kẻ đường nối tới hình giữa. Chấm như multi (đúng và đủ).
  if(field.type==="connect"){
    const picked=Array.isArray(value)?value:[],half=Math.ceil(field.choices.length/2);
    const option=(choice,i,side)=>`<label class="answer-option connect-option ${side}${picked.includes(choice)?" selected":""}"><input class="compound-choice" data-field="${fieldId}" type="checkbox" name="q-${active}-${index}-${fieldId}" value="${escapeHtml(choice)}"${picked.includes(choice)?" checked":""}${disabled}>${field.choiceImages?.[choice]?`<img class="connect-img" src="${escapeHtml(field.choiceImages[choice])}" alt="" loading="lazy">`:""}<span class="connect-text"><b>${"ABCDEFGHIJKL"[i]}</b>${escapeHtml(choice)}</span><i class="connect-dot" aria-hidden="true"></i></label>`;
    const center=`<div class="connect-center">${field.center?.img?`<img src="${escapeHtml(field.center.img)}" alt="" loading="lazy">`:""}<strong>${escapeHtml(field.center?.label||"")}</strong></div>`;
    return `<fieldset class="compound-field connect-field${visualClass}" data-field="${fieldId}" aria-label="${label}"><div class="compound-field-content"><strong>${label}</strong><small class="multi-select-hint">Tap every picture that matches to draw a line. Tap again to undo.</small><div class="connect-board"><svg class="connect-lines" aria-hidden="true"></svg><div class="connect-col">${field.choices.slice(0,half).map((c,i)=>option(c,i,"left")).join("")}</div>${center}<div class="connect-col">${field.choices.slice(half).map((c,i)=>option(c,half+i,"right")).join("")}</div></div>${result}</div></fieldset>`;
  }
  const isMulti=field.type==="multi"||field.type==="multi-any"||field.type==="wordsearch";
  const selected=isMulti?(Array.isArray(value)?value:[]):[value];
  const type=isMulti?"checkbox":"radio";
  const selectionHint=isMulti?`<small class="multi-select-hint">${multiChoiceHint(field)}</small>`:"";
  const wordGrid=field.type==="wordsearch"?`<div class="word-search-grid" role="img" aria-label="Letter grid with hidden Science words">${field.grid.map(row=>row.map(letter=>`<span>${escapeHtml(letter)}</span>`).join("")).join("")}</div>`:"";
  return `<fieldset class="compound-field compound-options${field.type==="wordsearch"?" word-search-field":""}${visualClass}" data-field="${fieldId}" aria-label="${label}">${fieldImage}<div class="compound-field-content"><strong>${label}</strong>${selectionHint}${wordGrid}<div class="choice-list">${field.choices.map(choice=>`<label class="answer-option${selected.includes(choice)?" selected":""}"><input class="compound-choice" data-field="${fieldId}" type="${type}" name="q-${active}-${index}-${fieldId}" value="${escapeHtml(choice)}"${selected.includes(choice)?" checked":""}${disabled}>${field.choiceImages?.[choice]?`<img class="compound-choice-image" src="${escapeHtml(field.choiceImages[choice])}" alt="" loading="lazy">`:""}${field.choiceShapes?.[choice]?`<span class="mv-choice">${[].concat(field.choiceShapes[choice]).map(mvToken).join("")}</span>`:""}<span>${escapeHtml(choice)}</span></label>`).join("")}</div>${result}</div></fieldset>`;
}

// Kẻ đường nối từ chấm của mỗi hình đã chọn tới cạnh hình ở giữa (dạng connect).
function drawConnectLines(board){
  const svg=board?.querySelector(".connect-lines"),center=board?.querySelector(".connect-center");
  if(!svg||!center) return;
  const b=board.getBoundingClientRect(),c=center.getBoundingClientRect();
  svg.setAttribute("width",b.width);svg.setAttribute("height",b.height);svg.setAttribute("viewBox",`0 0 ${b.width} ${b.height}`);
  svg.innerHTML=[...board.querySelectorAll(".connect-option")].filter(option=>option.querySelector("input").checked).map(option=>{
    const d=option.querySelector(".connect-dot").getBoundingClientRect(),x1=d.left+d.width/2-b.left,y1=d.top+d.height/2-b.top;
    const x2=(option.classList.contains("left")?c.left:c.right)-b.left,y2=Math.min(Math.max(y1,c.top-b.top+14),c.bottom-b.top-14);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle cx="${x2}" cy="${y2}" r="5"/><circle cx="${x1}" cy="${y1}" r="5"/>`;
  }).join("");
}
// Kẻ đường nối cặp (match): chấm của hình trái → chấm của chữ phải.
function drawMatchLines(board,list){
  const svg=board?.querySelector(".connect-lines");if(!svg) return;
  const b=board.getBoundingClientRect(),dot=el=>{const d=el.querySelector(".connect-dot").getBoundingClientRect();return [d.left+d.width/2-b.left,d.top+d.height/2-b.top]};
  svg.setAttribute("width",b.width);svg.setAttribute("height",b.height);svg.setAttribute("viewBox",`0 0 ${b.width} ${b.height}`);
  const rights=[...board.querySelectorAll(".match-right")];
  svg.innerHTML=[...board.querySelectorAll(".match-left")].map(left=>{
    const word=list[Number(left.dataset.left)],right=word&&rights.find(r=>r.dataset.right===word);if(!right) return "";
    const [x1,y1]=dot(left),[x2,y2]=dot(right);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><circle cx="${x1}" cy="${y1}" r="5"/><circle cx="${x2}" cy="${y2}" r="5"/>`;
  }).join("");
}
window.addEventListener("resize",()=>{document.querySelectorAll(".connect-board:not(.match-board)").forEach(drawConnectLines);document.querySelectorAll(".match-board").forEach(board=>board._refresh?.())});

// Ảnh trong Word Bank (item.wordBankImages {từ: ảnh}) — như hộp tranh của đề Cambridge Starters.
const bankPicture=(item,word)=>item.wordBankImages?.[word]?`<img src="${escapeHtml(item.wordBankImages[word])}" alt="" loading="lazy">`:"";

function questionMarkup(item,index){
  const state=readState(active),record=state.answers[index]||{};
  const isOverviewImage=String(item.img||"").includes("science-overview-full-");
  const given=record.given;
  const showResult=state.submitted&&record.checked;
  const answered=hasAnswer(item,given);
  const statusText=showResult?(record.correct?"Correct ✓":answered?"Incorrect ✕":"Not answered ✕"):answered?"Answered ✓":"Not answered";
  const feedback=showResult
    ? record.correct
      ? `<p class="item-feedback good"><strong>✓ Correct!</strong></p>`
      : `<div class="item-feedback try"><strong>Correct answer: ${escapeHtml(expectedAnswerText(item))}</strong><p>${escapeHtml(item.explain)}</p></div>`
    : "";
  let answers="";
  const disabled=state.submitted?" disabled":"";
  if(item.type==="compound"){
    const values=given&&typeof given==="object"?given:{};
    const dropdownBank=Boolean(item.wordBank)&&item.fields.every(field=>field.type==="select");
    const wordBank=item.wordBank
      ? dropdownBank
        ? `<aside class="activity-word-bank dropdown-word-bank${item.wordBankImages?" picture-word-bank":""}" aria-label="Word Bank"><strong>Word Bank</strong><div>${item.wordBank.map(word=>`<span class="word-bank-chip">${bankPicture(item,word)}${escapeHtml(word)}</span>`).join("")}</div></aside>`
        : `<aside class="activity-word-bank${item.wordBankImages?" picture-word-bank":""}" aria-label="Word Bank"><strong>Word Bank — tap a word to fill the next blank</strong><div>${item.wordBank.map(word=>`<button class="word-bank-choice" type="button" data-word="${escapeHtml(word)}"${disabled}>${bankPicture(item,word)}${escapeHtml(word)}</button>`).join("")}</div></aside>`
      : "";
    answers=`<div class="compound-activity${dropdownBank?" dropdown-bank-activity":""}">${wordBank}${item.fields.map(field=>compoundFieldMarkup(field,values[field.id],index,showResult,disabled)).join("")}</div>`;
  }else if(item.type==="fill"){
    const resultClass=showResult?(record.correct?" correct-answer":" wrong-answer"):"";
    const resultMark=showResult?`<span class="answer-result-mark ${record.correct?"correct-mark":"wrong-mark"}" aria-label="${record.correct?"Correct":"Incorrect"}">${record.correct?"✓":"✕"}</span>`:"";
    answers=`<div class="fill-result-row"><input class="fill-answer${resultClass}" type="text" value="${escapeHtml(given||"")}" placeholder="Type your answer" aria-label="Answer question ${index+1}"${disabled}>${resultMark}</div>`;
  }else{
    const values=item.type==="multi"?(Array.isArray(given)?given:[]):[given];
    const selectionHint=item.type==="multi"?`<small class="multi-select-hint">${multiChoiceHint(item)}</small>`:"";
    answers=`${selectionHint}<div class="choice-list">${item.choices.map(choice=>{
      const selected=values.includes(choice);
      const checked=selected?" checked":"";
      const type=item.type==="multi"?"checkbox":"radio";
      const expected=isExpectedChoice(item,choice);
      const resultClass=showResult?(expected?" correct-choice":selected?" wrong-choice":""):"";
      const resultMark=showResult&&expected?`<b class="answer-result-mark correct-mark" aria-label="Correct answer">✓</b>`:showResult&&selected?`<b class="answer-result-mark wrong-mark" aria-label="Incorrect choice">✕</b>`:"";
      return `<label class="answer-option${selected?" selected":""}${state.submitted?" locked":""}${resultClass}"><input type="${type}" name="q-${active}-${index}" value="${escapeHtml(choice)}"${checked}${disabled}><span>${escapeHtml(choice)}</span>${resultMark}</label>`;
    }).join("")}</div>`;
  }
  const layoutClass=({"visual-choice":" visual-choice-question","design-activity":" design-activity-question","word-search-activity":" word-search-question","source-activity":" source-activity-question","icon-activity":" icon-activity-question"}[item.layout]||"")+(subjectFor(active).textOnly?" full-review-text-question":"");
  const imageMarkup=item.layout==="icon-activity"||!item.img?"":item.crop
    ? `<div class="question-thumb question-detail-crop" role="img" aria-label="Picture detail for: ${escapeHtml(item.text)}" style="--crop-image:url('${escapeHtml(item.img)}');--crop-x:${Number(item.crop.x)||50}%;--crop-y:${Number(item.crop.y)||50}%;--crop-size:${Number(item.crop.size)||160}%"></div>`
    : `<img class="question-thumb${isOverviewImage?" overview-image":""}" src="${item.img}" alt="Picture for: ${escapeHtml(item.text)}" loading="lazy">`;
  return `<article class="list-question${isOverviewImage?" overview-question":""}${item.type==="compound"?" worksheet-question":""}${layoutClass}${showResult?(record.correct?" result-correct":" result-wrong"):""}" data-index="${index}">
    <div class="question-number">${index+1}</div>
    ${imageMarkup}
    <div class="question-body">
      <div class="question-meta"><span>${escapeHtml(item.section)}</span><small class="save-status">${statusText}</small></div>
      <h3>${escapeHtml(item.text)}</h3>${item.say?`<p class="say-row">${sayButton(item.say,"Listen")}</p>`:""}
      ${item.hint?`<p class="item-hint">${escapeHtml(item.hint)}</p>`:""}
      ${answers}${feedback}
    </div>
  </article>`;
}

function readingCardMarkup(reading){
  if(!reading) return "";
  const images=(reading.images||[]).map((src,index)=>`<figure><img src="${escapeHtml(src)}" alt="${escapeHtml(reading.title)} page ${index+1}" loading="${index===0?"eager":"lazy"}"></figure>`).join("");
  const transcript=escapeHtml(reading.text||"").replace(/\n/g,"<br>");
  // Thẻ REMEMBER: "1. Class Diary 13/10/2026" + nội dung, "2. Class Diary …" (days do quiz-registry.js tạo).
  const days=reading.mode==="notes"&&Array.isArray(reading.days)?reading.days:null;
  // Mỗi ngày: (1) định nghĩa "Term: …" và ghi chú → lưới 2 cột không viền, term in đậm;
  // (2) Science "X help(s)/protect(s)/keep(s) …" → bảng "Animal structure | Function";
  // (3) Science "A turtle has… / Bears use…" → bảng "Animal | What it has or does". Ý gộp bằng "·" được tách riêng.
  const science=reading.mode==="notes"&&libraryEntry(active)?.subjectKey==="science";
  const TERMS=/^(protection|structure|function|structures|functions)$/i;
  const trim=text=>String(text).trim().replace(/\.$/,"");
  const cap=text=>text.charAt(0).toUpperCase()+text.slice(1);
  const classify=part=>{
    let m;
    if(science&&(m=part.match(/^(\w+)\s+→\s+(.+)$/))) return {kind:"def",term:cap(m[1]),text:m[2]};
    if((m=part.match(/^([^:]{1,32}):\s+(.+)$/))&&m[1].split(" ").length<=4) return {kind:"def",term:m[1],text:m[2]};
    if(science&&(m=part.match(/^(.+?)\s+((?:helps?|protects?|keeps?)\s+.+)$/))&&m[1].split(" ").length<=5&&!TERMS.test(m[1])) return {kind:"sf",a:cap(trim(m[1]).replace(/^the\s+/i,"")),b:trim(m[2])};
    if(science&&(m=part.match(/^((?:A|An)\s+\w+|[A-Z][a-z]+s(?:\s+and\s+[a-z]+s)?)\s+((?:has|have|uses|use|sprays|blends|can blend)\s+.+)$/))) return {kind:"animal",a:cap(m[1].replace(/^(A|An)\s+/,"")),b:trim(m[2])};
    return {kind:"note",text:part};
  };
  const noteCells=item=>{
    // Ví dụ có hình: "Example: [img:assets/…] Tiêu đề ¦ Bước 1 ¦ Bước 2" → ảnh slide + các bước đánh số (09/11/2026).
    // Bảng theo sách: "[table:Cột 1|Cột 2] Tiêu đề ¦ ô 1 = ô 2 ¦ …" → bảng có tiêu đề cột như slide (08/12/2026).
    const tb=String(item).match(/^\[table:([^|\]]+)\|([^\]]+)\]\s*(.+)$/);
    if(tb){const [caption,...rows]=tb[3].split(/\s*¦\s*/);return [{kind:"table",head:[tb[1],tb[2]],caption,rows:rows.map(row=>{const [a,...b]=row.split(/\s*=\s*/);return {a,b:b.join(" = ")}})}]}
    const ex=String(item).match(/^Example:\s*\[img:([^\]]+)\]\s*(.+)$/);
    if(ex){const [title,...steps]=ex[2].split(/\s*¦\s*/);return [{kind:"example",img:ex[1],title,steps}]}
    // "Short e: leg · head … bed. Short u: umbrella · bug" → tách từng câu "Term: a · b" để mỗi nhóm thành 1 bảng từ (08/12/2026).
    const segs=String(item).split(/(?<=\.)\s+(?=[A-Z][^.:·]{0,40}:\s)/);
    if(segs.length>1&&segs.some(seg=>/^[^:·]{1,40}:\s+[^:]*\s[·•]\s/.test(seg))) return segs.flatMap(noteCells);
    const head=String(item).match(/^([^:·]{1,40}):\s+(.+)$/);
    if(head&&/\s[·•]\s/.test(head[2])&&!head[2].includes(":")){
      const chips=head[2].replace(/\.$/,"").split(/\s+[·•]\s+/);
      // Câu dẫn trước danh sách ("Some words have a blend at the end of the word. vest") → tách ra làm dòng giải thích.
      const lead=chips[0].match(/^(.{20,}?[.?!])\s+(\S.{0,30})$/);
      if(lead) chips[0]=lead[2];
      return [{kind:"def",term:head[1],lead:lead?.[1],chips}];
    }
    const parts=String(item).split(/\s+[·•]\s+/);
    // "Bears and crabs use claws. Frogs use their tongue." → tách câu nếu câu nào cũng là dạng con vật + hành động.
    const sentences=parts.length===1?parts[0].split(/(?<=\.)\s+(?=[A-Z])/):[];
    if(science&&sentences.length>1&&sentences.every(sentence=>classify(sentence).kind==="animal")) return sentences.map(classify);
    return parts.map(classify);
  };
  const tableMarkup=(rows,head)=>rows.length?`<table class="note-grid"><thead><tr><th>${head[0]}</th><th>${head[1]}</th></tr></thead><tbody>${rows.map(row=>`<tr><td>${escapeHtml(row.a)}</td><td>${escapeHtml(row.b)}</td></tr>`).join("")}</tbody></table>`:"";
  const dayMarkup=items=>{
    const cells=items.flatMap(noteCells);
    const plain=cells.filter(cell=>cell.kind==="def"||cell.kind==="note"||cell.kind==="example"||cell.kind==="table");
    return `${plain.length?`<div class="note-table">${groupShort(layoutCells(plain)).join("")}</div>`:""}${tableMarkup(cells.filter(cell=>cell.kind==="sf"),["Animal structure","Function"])}${tableMarkup(cells.filter(cell=>cell.kind==="animal"),["Animal","What it has or does"])}`;
  };
  // Ô dài/chip chiếm cả dòng; ô lẻ cuối hàng (không có ô bên cạnh) cũng kéo cả dòng để bảng không bị ô trống.
  const layoutCells=cells=>{
    const wide=cells.map(cell=>Boolean(cell.chips)||cell.kind==="example"||cell.kind==="table"||(cell.term||"").length+(cell.text||"").length>70);
    let col=0;
    return cells.map((cell,i)=>{
      if(wide[i]){col=0;return {...cell,wide:true}}
      if(col===0&&(i===cells.length-1||wide[i+1])) return {...cell,wide:true};
      col=1-col;return cell;
    });
  };
  // Danh sách ngắn (từ vựng, ý 1–3 chữ) → bảng không viền 2/3/4 cột theo độ dài, gọn trang (08/12/2026).
  const colsFor=texts=>{const m=Math.max(...texts.map(t=>String(t).length));return Math.min(texts.length,m<=9?4:m<=16?3:2)};
  const wordsGrid=(texts,render)=>`<span class="note-words cols-${colsFor(texts)}">${texts.map(t=>`<span>${render(t)}</span>`).join("")}</span>`;
  const SHORT_CELL=28;
  const isShortCell=cell=>(cell.kind==="note"||cell.kind==="def")&&!cell.chips&&(cell.term?cell.term.length+2:0)+String(cell.text||"").length<=SHORT_CELL;
  const groupShort=cells=>{
    const out=[];
    for(let i=0;i<cells.length;){
      let j=i;while(j<cells.length&&isShortCell(cells[j])) j++;
      if(j-i>=4){
        const run=cells.slice(i,j),texts=run.map(c=>(c.term?c.term+": ":"")+c.text);
        out.push(`<div class="note-cell wide">${wordsGrid(texts.map((_,k)=>k),k=>{const c=run[k];return `${c.term?(PLAIN_LABEL.test(c.term)?`<span class="note-label">${escapeHtml(c.term)}</span>`:`<b>${escapeHtml(c.term)}</b>`):""}${emph(c.text,c.term)}`}).replace(/cols-\d/,`cols-${colsFor(texts)}`)}</div>`);
        i=j;
      }else{out.push(cellMarkup(cells[i]));i++}
    }
    return out;
  };
  // In đậm theo Class Diary: nhãn trước ":" là từ khoá (trừ nhãn chung như Example/Define/Writing Trait/Lesson n),
  // chữ diary in đậm (HFW, THURSDAY, Protection, Characters/Setting/Events, Genre: Fantasy), từ được Define.
  const PLAIN_LABEL=/^(example|define|writing trait|writing skill|homework check|lesson \d+)$/i;
  const DIARY_BOLD=[/^(Characters) are /,/^The (setting) is /,/^The (events) are /,/^(Protection) keeps /,/\b(THURSDAY)\b/,/\b(TOMORROW)\b/,/^(Fantasy)\./,/^A (contraction) is /,/^A (singular noun) names /,/^A (plural noun) names /,/^(Setting) is /,/^(Events) are /,/\b(in the next lesson)\b/,/^(The Story of Martin Luther King Jr\.)/];
  const emph=(text,term)=>{
    let safe=escapeHtml(text);
    const rules=/^define$/i.test(term||"")?[/^(?:A |An |To )?(\w+) (?:is|are|means) /,/^When you (\w+) /]:DIARY_BOLD;
    for(const rule of rules){const m=String(text).match(rule);if(m){const word=escapeHtml(m[1]);safe=safe.replace(word,`<b>${word}</b>`);break}}
    return safe;
  };
  const cellMarkup=cell=>{
    if(cell.kind==="table") return `<div class="note-cell wide note-book-table">${cell.caption?`<span class="note-table-caption">${escapeHtml(cell.caption)}</span>`:""}${tableMarkup(cell.rows,cell.head.map(escapeHtml))}</div>`;
    if(cell.kind==="example") return `<div class="note-cell wide note-example"><span class="note-label">Example</span><div class="note-example-body"><strong>${escapeHtml(cell.title)}</strong><img src="${escapeHtml(cell.img)}" alt="${escapeHtml(cell.title)}" loading="lazy"><ol>${cell.steps.map(step=>`<li>${escapeHtml(step)}</li>`).join("")}</ol></div></div>`;
    const label=cell.term?(PLAIN_LABEL.test(cell.term)?`<span class="note-label">${escapeHtml(cell.term)}</span>`:`<b>${escapeHtml(cell.term)}</b>`):"";
    const hfw=/high-frequency/i.test(cell.term||"");
    const chipText=chip=>hfw?`<b>${escapeHtml(chip)}</b>`:escapeHtml(chip);
    const body=cell.chips?(cell.lead?`<span>${emph(cell.lead,cell.term)}</span>`:"")+(cell.chips.length>=4?wordsGrid(cell.chips,chipText):`<span class="note-chips">${cell.chips.map(chip=>`<span>${chipText(chip)}</span>`).join("")}</span>`):`<span>${emph(cell.text,cell.term)}</span>`;
    return `<div class="note-cell${cell.wide?" wide":""}">${label}${body}</div>`;
  };
  // Link online (thẻ Bonus) có nội dung liên quan → thêm mục ghi nhớ, tiêu đề = tên link. Chỉ thêm ở thẻ REMEMBER đầu tiên.
  const subjectNow=days?subjectFor(active):null;
  const firstNotes=subjectNow?.readings?.find(entry=>entry.mode==="notes"&&Array.isArray(entry.days));
  const linkNotes=firstNotes===reading?[...new Map((subjectNow.readings||[]).filter(entry=>entry.mode==="bonus").flatMap(entry=>entry.links||[])
    .map(link=>[bonusQuizFor(link.url),link]).filter(([id])=>id&&(window.BONUS_REMEMBER||{})[id])).entries()].map(([id,link])=>({title:link.label,items:window.BONUS_REMEMBER[id]})):[];
  const daysMarkup=days?`<ol class="notes-days">${days.map(day=>`<li><h3>${day.heading?escapeHtml(day.heading):`Class Diary ${escapeHtml(day.date)}`}</h3>${dayMarkup(day.items)}</li>`).join("")}${linkNotes.map(note=>`<li class="notes-link"><h3>${escapeHtml(note.title)}</h3>${dayMarkup(note.items)}</li>`).join("")}</ol>`:"";
  const listening=reading.mode==="listen";
  // "notes": khối Ghi nhớ quy tắc · "bonus": danh sách link luyện thêm (không tính điểm).
  // "worksheet": phiếu Optional worksheet của Homework — giữ NGUYÊN ảnh phiếu, có nút làm phiếu ngay trên web (user 08/12/2026).
  const notes=reading.mode==="notes",bonus=reading.mode==="bonus",worksheet=reading.mode==="worksheet";
  const reference=reading.mode==="reference"||notes||bonus||worksheet;
  const sourceLink=reading.url?`<a class="reading-source-link" href="${escapeHtml(reading.url)}" target="_blank" rel="noopener noreferrer">▶ ${listening?"Listen to the story video":"Open the source"}</a>`:"";
  const extraLinks=(reading.links||[]).map(link=>{
    const quizId=bonusQuizFor(link.url);
    const inline=quizId&&quizId!==active;
    const open=inline&&bonusInlineState[quizId]?.open;
    const doHere=inline?`<button class="reading-source-link do-here" type="button" data-bonus-toggle="${escapeHtml(quizId)}" aria-expanded="${open?"true":"false"}">${open?"▲ Hide the quiz":"✏️ Do the quiz here"}</button>`:"";
    const panel=inline?`<div class="bonus-inline"${open?"":" hidden"}>${open?bonusInlineMarkup(quizId):""}</div>`:"";
    return `<div class="bonus-item"><span class="bonus-link"><b>${escapeHtml(link.label)}</b><a class="reading-source-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">▶ Open online</a>${doHere}</span>${panel}</div>`;
  }).join("")+(worksheet&&reading.quiz&&reading.quiz!==active&&quizLibrary[reading.quiz]?(()=>{
    const open=bonusInlineState[reading.quiz]?.open;
    return `<div class="bonus-item"><span class="bonus-link"><b>${escapeHtml(reading.quizLabel||"Do the worksheet on the web")}</b><button class="reading-source-link do-here" type="button" data-bonus-toggle="${escapeHtml(reading.quiz)}" aria-expanded="${open?"true":"false"}">${open?"▲ Hide the quiz":"✏️ Do the quiz here"}</button></span><div class="bonus-inline"${open?"":" hidden"}>${open?bonusInlineMarkup(reading.quiz):""}</div></div>`;
  })():"");
  const instruction=notes?"Read these notes first.":worksheet?"Homework from the class diary (optional, not scored). The worksheet is kept as it is.":bonus?"Extra practice from the class diary (not scored).":reference?"Use this source page for the questions in this section.":listening?"Listen to the complete story collection before answering its questions.":"Read this complete text before answering its questions.";
  const eyebrow=notes?"REMEMBER":worksheet?"OPTIONAL WORKSHEET":bonus?"BONUS":reference?"LOOK AT THIS SOURCE PAGE":listening?"LISTEN TO THE WHOLE STORY FIRST":"READ THE WHOLE TEXT FIRST";
  return `<section class="reading-library${reference?" reading-reference":""}" id="reading-${escapeHtml(reading.id)}"><div class="reading-library-heading"><h2>${escapeHtml(reading.title)}</h2><p>${instruction}</p>${reading.say?`<p class="say-row">${sayButton(reading.say===true?reading.text:reading.say,"Listen to the text")}</p>`:""}</div><article class="reading-card">
    <header><p class="eyebrow">${eyebrow}</p><p>${escapeHtml(reading.byline||"")}</p></header>
    ${sourceLink}${extraLinks?`<div class="reading-links">${extraLinks}</div>`:""}
    ${images?`${transcript?`<p class="reading-step">📖 Look at the book: <b>${escapeHtml(reading.title)}</b></p>`:""}<div class="reading-gallery">${images}</div>`:""}
    ${daysMarkup||(transcript?`${images?`<p class="reading-step">📝 Read the text</p>`:""}<div class="reading-transcript" aria-label="Full text of ${escapeHtml(reading.title)}">${transcript}</div>`:"")}
  </article></section>`;
}

// Bonus quiz làm ngay trong thẻ Bonus: bấm "Do the quiz here" → câu hỏi của link sổ ra bên dưới (không tính điểm bài chính).
const bonusInlineState={};
const bonusQuestions=id=>Object.keys(quizLibrary).filter(key=>key===id||key.startsWith(`${id}-p`)).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).flatMap(key=>subjectFor(key).questions);
const bonusAnswerText=field=>field.type==="text-any"?"any answer":Array.isArray(field.answer)?(field.type==="fill"?field.answer[0]:field.answer.join(", ")):field.answer;

function bonusInlineMarkup(id){
  const state=bonusInlineState[id]||(bonusInlineState[id]={open:false,values:{},checked:false});
  const cards=bonusQuestions(id);
  const total=cards.reduce((sum,card)=>sum+(card.fields?card.fields.length:1),0);
  const fieldsOf=card=>card.type==="compound"?card.fields:[{...card,id:"q",label:""}];
  let correct=0;
  const body=cards.map((card,ci)=>{
    let cardWrong=false;
    const fields=fieldsOf(card).map(field=>{
      const key=`${ci}:${field.id}`,value=state.values[key];
      const ok=state.checked&&fieldCorrect(field,value);
      if(state.checked){if(ok) correct++; else cardWrong=true}
      const name=`bq-${id}-${ci}-${field.id}`;
      let input;
      if(field.type==="select") input=`<select data-bq="${key}"${state.checked?" disabled":""}><option value="">Choose…</option>${field.choices.map(choice=>`<option value="${escapeHtml(choice)}"${value===choice?" selected":""}>${escapeHtml(choice)}</option>`).join("")}</select>`;
      else if(field.type==="text-any") input=`<textarea data-bq="${key}" rows="2" placeholder="Write your answer"${state.checked?" disabled":""}>${escapeHtml(value||"")}</textarea>`;
      else if(field.type==="fill") input=`<input type="text" data-bq="${key}" value="${escapeHtml(value||"")}" placeholder="Type your answer"${state.checked?" disabled":""}>`;
      else{
        const multi=field.type==="multi",picked=multi?(Array.isArray(value)?value:[]):[value];
        input=`<div class="bq-options">${field.choices.map(choice=>`<label class="bq-option${picked.includes(choice)?" picked":""}"><input type="${multi?"checkbox":"radio"}" name="${escapeHtml(name)}" data-bq="${key}" value="${escapeHtml(choice)}"${picked.includes(choice)?" checked":""}${state.checked?" disabled":""}><span>${escapeHtml(choice)}</span></label>`).join("")}</div>${multi?`<small class="bq-hint">Choose ${field.answer.length}.</small>`:""}`;
      }
      const mark=state.checked?(ok?`<span class="bq-mark good">✓</span>`:`<span class="bq-mark bad">✕ Answer: ${escapeHtml(bonusAnswerText(field))}</span>`):"";
      return `<div class="bq-field${state.checked?(ok?" right":" wrong"):""}">${field.label?`<p class="bq-label">${field.icon?`${escapeHtml(field.icon)} `:""}${escapeHtml(field.label)}</p>`:""}${input}${mark}</div>`;
    }).join("");
    const img=card.img&&!card.img.includes("assets/mascot/")?`<img class="bq-img" src="${escapeHtml(card.img)}" alt="" loading="lazy">`:"";
    const bank=card.wordBank?`<p class="bq-bank"><b>Word Bank:</b> ${card.wordBank.map(word=>`<span>${escapeHtml(word)}</span>`).join("")}</p>`:"";
    const explain=state.checked&&cardWrong&&card.explain?`<p class="bq-explain">💡 ${escapeHtml(card.explain)}</p>`:"";
    return `<section class="bq-card"><h4><span>${ci+1}</span>${escapeHtml(card.text)}</h4>${img}${bank}${fields}${explain}</section>`;
  }).join("");
  const answered=Object.values(state.values).filter(value=>Array.isArray(value)?value.length:String(value??"").trim()).length;
  const score=state.checked?`<b class="bq-score">⭐ ${correct} / ${total} correct</b>`:`<span class="bq-progress">${answered} / ${total} answered</span>`;
  return `<div class="bq" data-bq-quiz="${escapeHtml(id)}">${body}<div class="bq-actions">${state.checked?`<button type="button" class="bq-retry" data-bq-retry>↺ Try again</button>`:`<button type="button" class="bq-check" data-bq-check>✅ Check my answers</button>`}${score}</div></div>`;
}

function attachBonusInline(){
  document.querySelectorAll("[data-bonus-toggle]").forEach(button=>button.addEventListener("click",()=>{
    const id=button.dataset.bonusToggle,panel=button.closest(".bonus-item").querySelector(".bonus-inline");
    const state=bonusInlineState[id]||(bonusInlineState[id]={open:false,values:{},checked:false});
    state.open=!state.open;
    button.setAttribute("aria-expanded",String(state.open));
    button.textContent=state.open?"▲ Hide the quiz":"✏️ Do the quiz here";
    panel.hidden=!state.open;
    if(state.open){panel.innerHTML=bonusInlineMarkup(id);bindBonusPanel(panel,id)}
  }));
  document.querySelectorAll(".bonus-inline:not([hidden])").forEach(panel=>{const quiz=panel.querySelector("[data-bq-quiz]");if(quiz) bindBonusPanel(panel,quiz.dataset.bqQuiz)});
}

function bindBonusPanel(panel,id){
  const state=bonusInlineState[id];
  const redraw=scroll=>{panel.innerHTML=bonusInlineMarkup(id);bindBonusPanel(panel,id);if(scroll) panel.scrollIntoView({block:"start",behavior:"smooth"})};
  panel.querySelectorAll("[data-bq]").forEach(input=>input.addEventListener((input.tagName==="INPUT"&&input.type==="text")||input.tagName==="TEXTAREA"?"input":"change",()=>{
    const key=input.dataset.bq;
    if(input.type==="checkbox") state.values[key]=[...panel.querySelectorAll(`[data-bq="${CSS.escape(key)}"]:checked`)].map(box=>box.value);
    else state.values[key]=input.value;
    if(input.type==="radio"||input.type==="checkbox") input.closest(".bq-options").querySelectorAll(".bq-option").forEach(option=>option.classList.toggle("picked",option.querySelector("input").checked));
    const total=panel.querySelectorAll(".bq-field").length;
    const answered=Object.values(state.values).filter(value=>Array.isArray(value)?value.length:String(value??"").trim()).length;
    const progress=panel.querySelector(".bq-progress");if(progress) progress.textContent=`${answered} / ${total} answered`;
  }));
  panel.querySelector("[data-bq-check]")?.addEventListener("click",()=>{state.checked=true;redraw(true)});
  panel.querySelector("[data-bq-retry]")?.addEventListener("click",()=>{state.checked=false;state.values={};redraw(true)});
}

function readingLibraryMarkup(subject,position="start"){
  if(!Array.isArray(subject.readings)||!subject.readings.length) return "";
  const linked=new Set(subject.questions.map(item=>item.readingId).filter(Boolean));
  const atEnd=reading=>reading.mode==="bonus"||reading.mode==="worksheet";
  return subject.readings.filter(reading=>!linked.has(reading.id)&&(position==="end")===atEnd(reading)).map(readingCardMarkup).join("");
}

function groupMarkup(group,groupIndex){
  const questions=[],subject=subjectFor(active),shownReadings=new Set();
  for(let index=group.start;index<=group.end;index++){
    const item=subject.questions[index];
    if(item.readingId&&!shownReadings.has(item.readingId)){
      questions.push(readingCardMarkup(subject.readings?.find(reading=>reading.id===item.readingId)));
      shownReadings.add(item.readingId);
    }
    questions.push(questionMarkup(item,index));
  }
  return `<section class="content-group" id="group-${groupIndex}">
    <header class="group-heading"><div><h2>${group.title}</h2><p>${group.subtitle}</p></div></header>
    <div class="question-list">${questions.join("")}</div>
  </section>`;
}

function renderSubject(scrollTarget){
  const subject=subjectFor(active),state=readState(active),count=counts(active),subjectKey=libraryEntry(active).subjectKey;
  const percent=scorePercent(count.correct,count.total);
  document.documentElement.style.setProperty("--accent",subject.accent);
  document.documentElement.style.setProperty("--accent-soft",subject.soft);
  $("#subjectMascot").src=mascotAsset(subjectKey==="wellbeing"?"success":subjectKey==="close-reading"?"language":subjectKey);
  $("#subjectMascot").alt=`Chibi learning buddy for ${subject.name}`;
  $("#summaryMascot").src=mascotAsset("success");
  $("#subjectTitle").textContent=subject.name;
  $("#subjectSubtitle").textContent=subject.subtitle;
  $("#answerCount").textContent=`${count.answered} of ${count.total} answered`;
  $("#scoreCount").textContent=state.submitted?`${count.correct}/${count.total} correct (~${percent}%)`:"Results appear after Submit test";
  $("#miniFill").style.width=`${Math.round(count.answered/count.total*100)}%`;
  $("#subjectLabel").textContent=subject.name;
  const displayGroups=displayGroupsFor(active);
  const firstReading=subject.readings?.[0];
  $("#sectionNav").innerHTML=`${firstReading?`<a href="#reading-${escapeHtml(firstReading.id)}">Readings</a>`:""}${displayGroups.map((group,index)=>`<a href="#group-${index}">${group.title.replace(/^\d+\.\s*/,"")}</a>`).join("")}`;
  $("#groupList").innerHTML=readingLibraryMarkup(subject)+displayGroups.map(groupMarkup).join("")+readingLibraryMarkup(subject,"end");
  $("#submitProgress").textContent=state.submitted?`Submitted · ${count.correct}/${count.total} (~${percent}%)`:`${count.answered} of ${count.total} answered`;
  $("#submitTitle").textContent=state.submitted?"Review your answers above, or clear the test to try again.":"Answer every question, then submit the whole test once.";
  $("#submitBtn").textContent=state.submitted?"Test submitted":"Submit test";
  $("#submitBtn").disabled=state.submitted;
  attachQuestionEvents();
  document.querySelectorAll("[data-open-quiz]").forEach(button=>button.addEventListener("click",()=>{if(!libraryEntry(active)?.hidden) bonusReturnId=active;openSubject(button.dataset.openQuiz)}));
  attachBonusInline();
  if(scrollTarget) requestAnimationFrame(()=>document.getElementById(scrollTarget)?.scrollIntoView({block:"start"}));
}

function paintDrawing(canvas,value){
  const context=canvas.getContext("2d");
  context.clearRect(0,0,canvas.width,canvas.height);
  context.lineWidth=5;
  context.lineCap="round";
  context.lineJoin="round";
  context.strokeStyle="#245d46";
  const strokes=Array.isArray(value?.strokes)?value.strokes:[];
  strokes.forEach(stroke=>{
    if(!Array.isArray(stroke)||stroke.length<2) return;
    context.beginPath();
    stroke.forEach((point,index)=>{
      const x=point[0]*canvas.width,y=point[1]*canvas.height;
      if(index===0) context.moveTo(x,y); else context.lineTo(x,y);
    });
    context.stroke();
  });
}

function bindDrawingCanvas(canvas,fieldId,values,persist,disabled){
  paintDrawing(canvas,values[fieldId]);
  const wrapper=canvas.closest(".drawing-field");
  if(disabled) return;
  let stroke=null;
  const pointFor=event=>{
    const rect=canvas.getBoundingClientRect();
    return [Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width)),Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height))];
  };
  const finish=event=>{
    if(!stroke) return;
    if(event?.pointerId!==undefined&&canvas.hasPointerCapture?.(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    if(stroke.length>1){
      const current=values[fieldId]?.strokes||[];
      values[fieldId]={strokes:[...current,stroke]};
      persist(values);
    }
    stroke=null;
  };
  canvas.addEventListener("pointerdown",event=>{
    event.preventDefault();
    canvas.setPointerCapture?.(event.pointerId);
    stroke=[pointFor(event)];
  });
  canvas.addEventListener("pointermove",event=>{
    if(!stroke) return;
    event.preventDefault();
    stroke.push(pointFor(event));
    paintDrawing(canvas,{strokes:[...(values[fieldId]?.strokes||[]),stroke]});
  });
  canvas.addEventListener("pointerup",finish);
  canvas.addEventListener("pointercancel",finish);
  wrapper.querySelector(".clear-drawing").addEventListener("click",()=>{
    values[fieldId]={strokes:[]};
    paintDrawing(canvas,values[fieldId]);
    persist(values);
  });
}

function attachQuestionEvents(){
  const currentState=readState(active);
  document.querySelectorAll(".list-question").forEach(card=>{
    const index=Number(card.dataset.index),given=currentState.answers[index]?.given;
    card.querySelectorAll(".drawing-canvas").forEach(canvas=>paintDrawing(canvas,given?.[canvas.dataset.field]));
  });
  if(currentState.submitted) return;
  document.querySelectorAll(".list-question").forEach(card=>{
    const index=Number(card.dataset.index),item=subjectFor(active).questions[index];
    const persist=given=>{
      const saved=saveGiven(active,index,given);
      const answered=hasAnswer(item,given);
      card.querySelector(".save-status").textContent=answered?(saved?"Answered ✓":"Answered for this visit"):"Not answered";
      card.classList.toggle("unanswered",!answered);
      $("#summaryMessage").hidden=true;
      updateSummary();
    };
    if(item.type==="compound"){
      const savedValue=readState(active).answers[index]?.given;
      const values=savedValue&&typeof savedValue==="object"?structuredClone(savedValue):{};
      let activeFill=null;
      const fillInputs=[...card.querySelectorAll(".compound-fill")];
      fillInputs.forEach(input=>{
        input.addEventListener("focus",()=>{activeFill=input});
        input.addEventListener("input",event=>{values[event.currentTarget.dataset.field]=event.currentTarget.value;persist(values)});
      });
      card.querySelectorAll(".compound-text").forEach(input=>input.addEventListener("input",event=>{values[event.currentTarget.dataset.field]=event.currentTarget.value;persist(values)}));
      card.querySelectorAll(".word-bank-choice").forEach(button=>button.addEventListener("click",()=>{
        const target=activeFill&&!activeFill.value.trim()?activeFill:fillInputs.find(input=>!input.value.trim())||activeFill||fillInputs[0];
        if(!target) return;
        target.value=button.dataset.word;
        target.dispatchEvent(new Event("input",{bubbles:true}));
        target.focus();
      }));
      card.querySelectorAll(".compound-select").forEach(select=>select.addEventListener("change",event=>{event.currentTarget.classList.toggle("has-value",Boolean(event.currentTarget.value));values[event.currentTarget.dataset.field]=event.currentTarget.value;persist(values)}));
      card.querySelectorAll(".compound-choice").forEach(input=>input.addEventListener("change",event=>{
        const fieldId=event.currentTarget.dataset.field,field=item.fields.find(entry=>entry.id===fieldId),container=event.currentTarget.closest(".compound-field");
        values[fieldId]=field.type==="multi"||field.type==="connect"||field.type==="multi-any"||field.type==="wordsearch"
          ? [...container.querySelectorAll('input[type="checkbox"]:checked')].map(option=>option.value)
          : container.querySelector('input[type="radio"]:checked')?.value||"";
        container.querySelectorAll(".answer-option").forEach(option=>option.classList.toggle("selected",option.querySelector("input").checked));
        if(field.type==="connect") drawConnectLines(container.querySelector(".connect-board"));
        persist(values);
      }));
      card.querySelectorAll(".match-board").forEach(board=>{
        const fieldId=board.dataset.field,field=item.fields.find(entry=>entry.id===fieldId);let pending=null;
        const current=()=>{const list=Array.isArray(values[fieldId])?[...values[fieldId]]:[];while(list.length<field.left.length) list.push("");return list};
        const refresh=()=>{const list=current();
          board.querySelectorAll(".match-left").forEach(button=>{const i=Number(button.dataset.left);button.classList.toggle("linked",Boolean(list[i]));button.classList.toggle("pending",pending?.side==="left"&&pending.key===i)});
          board.querySelectorAll(".match-right").forEach(button=>{button.classList.toggle("linked",list.includes(button.dataset.right));button.classList.toggle("pending",pending?.side==="right"&&pending.key===button.dataset.right)});
          drawMatchLines(board,list)};
        const link=(i,word)=>{const list=current();const old=list.indexOf(word);if(old>=0) list[old]="";list[i]=word;values[fieldId]=list;pending=null;persist(values);refresh()};
        board.querySelectorAll(".match-left").forEach(button=>button.addEventListener("click",()=>{
          const i=Number(button.dataset.left),list=current();
          if(pending?.side==="right") return link(i,pending.key);
          if(list[i]){list[i]="";values[fieldId]=list;pending=null;persist(values);return refresh()}
          pending={side:"left",key:i};refresh()}));
        board.querySelectorAll(".match-right").forEach(button=>button.addEventListener("click",()=>{
          const word=button.dataset.right;
          if(pending?.side==="left") return link(pending.key,word);
          pending={side:"right",key:word};refresh()}));
        board._refresh=refresh;refresh();board.querySelectorAll("img").forEach(img=>img.addEventListener("load",refresh));
      });
      card.querySelectorAll(".connect-board:not(.match-board)").forEach(board=>{drawConnectLines(board);board.querySelectorAll("img").forEach(img=>img.addEventListener("load",()=>drawConnectLines(board)))});
      card.querySelectorAll(".drawing-canvas").forEach(canvas=>bindDrawingCanvas(canvas,canvas.dataset.field,values,persist,false));
      card.querySelectorAll(".tap-cell,.pick-item").forEach(button=>button.addEventListener("click",()=>{
        const fieldId=button.dataset.field,cell=Number(button.dataset.cell);
        const picked=new Set(Array.isArray(values[fieldId])?values[fieldId]:[]);
        if(picked.has(cell)) picked.delete(cell); else picked.add(cell);
        values[fieldId]=[...picked].sort((a,b)=>a-b);
        button.classList.toggle("on",picked.has(cell));
        button.setAttribute("aria-pressed",String(picked.has(cell)));
        persist(values);
      }));
      return;
    }
    if(item.type==="fill"){
      card.querySelector(".fill-answer").addEventListener("input",event=>persist(event.currentTarget.value));
      return;
    }
    card.querySelectorAll(".answer-option input").forEach(input=>input.addEventListener("change",()=>{
      const given=item.type==="multi"
        ? [...card.querySelectorAll('input[type="checkbox"]:checked')].map(option=>option.value)
        : card.querySelector('input[type="radio"]:checked')?.value||"";
      card.querySelectorAll(".answer-option").forEach(option=>option.classList.toggle("selected",option.querySelector("input").checked));
      persist(given);
    }));
  });
}

function updateSummary(){
  const state=readState(active),count=counts(active);
  $("#answerCount").textContent=`${count.answered} of ${count.total} answered`;
  $("#scoreCount").textContent=state.submitted?`${count.correct} correct out of ${count.total}`:"Results appear after Submit test";
  $("#miniFill").style.width=`${Math.round(count.answered/count.total*100)}%`;
  $("#submitProgress").textContent=`${count.answered} of ${count.total} answered`;
}

let pendingSubmission=null;

function openResultDialog(key,result,historySaved=true){
  const percent=scorePercent(result.correct,result.total);
  const feedback=resultMessage(percent);
  pendingSubmission={key,result};
  $("#resultDialogMascot").src=mascotAsset("success");
  $("#resultDialogTitle").textContent=`${feedback.icon} ${feedback.title}`;
  $("#resultDialogScore").textContent=`${result.correct}/${result.total} (~${percent}%)`;
  $("#resultDialogMessage").textContent=historySaved?feedback.message:`${feedback.message} History could not be saved on this device.`;
  $("#resultDialog").className=`result-dialog ${scoreBand(percent)}`;
  $("#resultDialog").showModal();
}

function reviewSubmission(){
  if(!pendingSubmission) return;
  $("#resultDialog").close();
  const firstWrong=subjectFor(pendingSubmission.key).questions.findIndex((_,index)=>!readState(pendingSubmission.key).answers[index]?.correct);
  pendingSubmission=null;
  const target=firstWrong>=0?document.querySelector(`.list-question[data-index="${firstWrong}"]`):document.querySelector(".list-question");
  target?.scrollIntoView({block:"center",behavior:"smooth"});
}

function retrySubmission(){
  if(!pendingSubmission) return;
  const {key}=pendingSubmission;
  resetSubject(key);
  $("#resultDialog").close();
  pendingSubmission=null;
  renderSubject();
  window.scrollTo({top:0,behavior:"smooth"});
}

function submitTest(){
  if(!active||pendingSubmission) return;
  const key=active;
  const result=submitSubject(key);
  const historyEntry=recordHistory(key,result);
  renderSubject();
  openResultDialog(key,result,historyEntry.saved);
}

function renderHistory(){
  const history=readHistory();
  $("#historyEmpty").hidden=history.length>0;
  $("#historyList").innerHTML=history.map(entry=>`<article class="history-row">
    <time>${escapeHtml(entry.date)}</time>
    <span>${escapeHtml(entry.character)}</span>
    <strong class="history-lesson">${escapeHtml((entry.lesson||(entry.quizId&&quizLessonInfo(entry.quizId)?.lesson))||entry.quizTitle||entry.subject)}<small>${escapeHtml([entry.subject,entry.lessonDate||(entry.quizId&&quizLessonInfo(entry.quizId)?.date),entry.part?`Part ${entry.part}`:""].filter(Boolean).join(" · "))}</small></strong>
    <b class="history-score ${scoreBand(entry.percent)}">${entry.correct}/${entry.total} (~${entry.percent}%)</b>
  </article>`).join("");
}

const latestDateKey=groups=>Object.keys(groups).filter(key=>!isWeeklyKey(key)).sort((a,b)=>b.localeCompare(a))[0];

function catalogFilteredItems(subjectKey="all",uploadDate="all"){
  return quizCatalog.filter(item=>(subjectKey==="all"||item.subjectKey===subjectKey)&&(uploadDate==="all"||item.uploadDate===uploadDate));
}

function buildCatalogDateFilter(){
  const select=$("#catalogDateFilter"),selected=select.value||"all";
  const dates=[...new Set(quizCatalog.filter(item=>!isWeeklyKey(item.uploadDate)).map(item=>item.uploadDate))].sort(catalogKeyOrder);
  select.innerHTML='<option value="all">Tất cả ngày</option>'+dates.map(date=>`<option value="${date}">${formatUploadDate(date)}</option>`).join("");
  select.value=dates.includes(selected)?selected:"all";
}

// Danh sách chia 2 tab: "Quiz theo ngày" (bài theo ngày, có bộ lọc) và "Tổng hợp" (mỗi đợt tổng hợp một khối;
// bài nhiều Part gom thành MỘT hàng có ô chọn Part, số Part đã nộp và nút "Làm tiếp").
let catalogTab=(()=>{try{return localStorage.getItem("grade1-catalog-tab")||"daily"}catch{return "daily"}})();
function setCatalogTab(tab){if(tab!=="daily"){summaryOpen=null;summarySetOpen=null}catalogTab=tab;try{localStorage.setItem("grade1-catalog-tab",tab)}catch{}renderCatalog()}
const baseQuizId=id=>String(id).replace(/-p\d+$/,"");
// Một hàng trong Danh sách. Bài đã nộp (chưa reset) hiện điểm % của lần nộp gần nhất; bài chưa làm giữ nguyên.
function catalogCardMarkup(item){
  const subject=subjectFor(item.id),count=counts(item.id),state=readState(item.id);
  const submitted=Boolean(state.submitted);
  const percent=submitted?scorePercent(count.correct,count.total):0;
  const score=submitted?`<b class="catalog-score history-score ${scoreBand(percent)}" title="Điểm lần nộp gần nhất">⭐ ${percent}%<small>${count.correct}/${count.total}</small></b>`:"";
  return `<article class="catalog-card ${escapeHtml(item.subjectKey)}${submitted?" is-done":""}">
    <div class="catalog-subject-icon" aria-hidden="true">${subject.icon}</div>
    <div class="catalog-card-copy"><p class="catalog-version">QUIZ THEO MÔN HỌC</p><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(subject.subtitle)}</p><small>${submitted?`✅ Đã nộp · ${count.correct}/${count.total} câu đúng`:`${count.answered}/${count.total} ${subject.itemLabel||"câu"} đã trả lời`}</small></div>
    <div class="catalog-card-action">${score||`<strong>${questionUnitTotal(subject)} ${subject.itemLabel||"câu hỏi"}</strong>`}<button class="check-btn" type="button" data-quiz="${escapeHtml(item.id)}" aria-label="Mở bài ${escapeHtml(subject.name)}: ${escapeHtml(item.title)}">${submitted?"Xem lại ▸":"Mở bài ▸"}</button></div>
  </article>`;
}
// Tab "Tổng hợp": chia theo môn (LA / Science / Math…), môn có bài mới nhất lên đầu. Mỗi môn hiện tối đa 3 mục mới nhất (nút "Xem thêm" nếu nhiều hơn).
// Bộ tổng hợp có uploadSet (vd. "Unit 2", "Unit 2 Module 1") được đóng chung vào MỘT TẬP (user 17/11: môn học xong Unit/Module thì gói lại).
// Bấm tập → danh sách các bộ trong tập (theo thứ tự học); bấm bộ → toàn bộ quiz của bộ đó; nút quay lại từng cấp.
const SUMMARY_SUBJECTS=[["language","📖","Language Arts"],["science","🔬","Science"],["math","🧮","Math"]];
const SUMMARY_LIMIT=3;
// LA chia theo 3 hệ thống bài kiểm tra (user 08/12/2026): Progress Test (2 tuần/lần), Unit Test (cuối mỗi Unit), Benchmark Assessment (định kỳ).
// Bộ tổng hợp LA gắn uploadSet = tên hệ thống; thứ tự cố định; hệ thống chưa có bài vẫn hiện thẻ trống (Benchmark: chờ diary).
const SUMMARY_TIERS={language:[
  ["Progress Test","📝","Kiểm tra 2 tuần/lần · mỗi bộ ôn 2 tuần học"],
  ["Unit Test","🏁","Kiểm tra cuối mỗi Unit · ôn toàn bộ Unit"],
  ["Benchmark Assessment","🎯","Kiểm tra định kỳ"]]};
const tierInfo=(subjectKey,name)=>(SUMMARY_TIERS[subjectKey]||[]).find(([n])=>n===name);
const tierIndex=(subjectKey,name)=>{const list=SUMMARY_TIERS[subjectKey]||[];const i=list.findIndex(([n])=>n===name);return i<0?list.length:i};
function summaryTierEmptyMarkup(subjectKey,[name,icon,note]){
  return `<article class="catalog-card summary-collection summary-set summary-tier-empty ${escapeHtml(subjectKey)}">
    <div class="catalog-subject-icon" aria-hidden="true">${icon}</div>
    <div class="catalog-card-copy"><p class="catalog-version">HỆ THỐNG KIỂM TRA</p><h2>${escapeHtml(name)}</h2><p>${escapeHtml(note)}</p>
      <small>Chưa có bài — sẽ tạo khi Class Diary có bài ${escapeHtml(name)}.</small></div>
  </article>`;
}
let summaryOpen=null,summarySetOpen=null;const summaryExpanded=new Set();
// Tab "📘 Cambridge" dùng chung bộ máy này: cấp đầu là 2 tập "Cambridge Stage 1/2" (uploadSet), mỗi tập 3 bộ English/Maths/Science, mỗi bộ = quiz theo unit.
const camTab=()=>catalogTab==="cambridge";
function summaryCollections(){
  const map=new Map(),cam=camTab();
  quizCatalog.forEach((item,index)=>{
    if(!isWeeklyKey(item.uploadDate)||isCamKey(item.uploadDate)!==cam) return;
    if(!map.has(item.uploadDate)) map.set(item.uploadDate,{key:item.uploadDate,subjectKey:item.subjectKey,set:item.uploadSet||null,first:index,order:index,items:[]});
    const entry=map.get(item.uploadDate);entry.items.push(item);entry.order=Math.max(entry.order,index);if(item.uploadSet) entry.set=item.uploadSet;
  });
  map.forEach(entry=>entry.items.sort((x,y)=>{const bx=baseQuizId(x.id),by=baseQuizId(y.id);return bx===by?x.id.localeCompare(y.id,undefined,{numeric:true}):0}));
  return [...map.values()].sort((x,y)=>y.order-x.order);
}
const summarySetId=(subjectKey,set)=>`${camTab()?"cambridge":subjectKey}::${set}`;
// Mục cấp đầu của một môn: tập (gom các bộ cùng uploadSet) hoặc bộ lẻ.
// Tab Cambridge: tập gom theo Stage (không theo môn), xếp Stage 1 trước.
function summaryEntries(collections){
  const out=[],sets=new Map(),cam=camTab();
  collections.forEach(entry=>{
    if(!entry.set){out.push({kind:"collection",entry,order:entry.order,subjectKey:entry.subjectKey});return}
    const id=summarySetId(entry.subjectKey,entry.set);
    if(!sets.has(id)){const set={kind:"set",id,name:entry.set,subjectKey:cam?"cambridge":entry.subjectKey,order:entry.order,first:entry.first,collections:[]};sets.set(id,set);out.push(set)}
    const set=sets.get(id);set.collections.push(entry);set.order=Math.max(set.order,entry.order);set.first=Math.min(set.first,entry.first);
  });
  sets.forEach(set=>set.collections.sort((x,y)=>x.first-y.first));
  return cam?out.sort((x,y)=>String(x.name).localeCompare(String(y.name),undefined,{numeric:true})):out.sort((x,y)=>y.order-x.order);
}
function summaryStats(items){
  const done=items.filter(item=>readState(item.id).submitted);
  const questions=items.reduce((sum,item)=>sum+questionUnitTotal(subjectFor(item.id)),0);
  const scores=done.map(item=>{const c=counts(item.id);return scorePercent(c.correct,c.total)});
  return {done:done.length,total:items.length,questions,average:scores.length?Math.round(scores.reduce((x,y)=>x+y,0)/scores.length):null};
}
const averageBadge=stats=>stats.average===null?"":`<b class="catalog-score history-score ${scoreBand(stats.average)}" title="Điểm trung bình các bài đã nộp">⭐ ${stats.average}%<small>trung bình</small></b>`;
function summaryCollectionMarkup(entry){
  const stats=summaryStats(entry.items),percent=Math.round(stats.done/stats.total*100);
  const cam=isCamKey(entry.key),units=new Set(entry.items.map(item=>baseQuizId(item.id))).size;
  const subtitle=cam?`${units} units · ${String(subjectFor(entry.items[0].id).subtitle).split(/\s+·\s+/)[0]}`:String(subjectFor(entry.items[0].id).subtitle).replace(/\s*·\s*Part \d+\/\d+.*$/,"");
  return `<article class="catalog-card summary-collection ${escapeHtml(entry.subjectKey)}${stats.done===stats.total?" is-done":""}">
    <div class="catalog-subject-icon" aria-hidden="true">${cam?escapeHtml(subjectFor(entry.items[0].id).icon):"📚"}</div>
    <div class="catalog-card-copy"><h2>${escapeHtml(formatUploadDate(entry.key))}</h2><p>${escapeHtml(subtitle)}</p>
      <small>${stats.total} bài quiz · ${stats.questions} câu · ✅ ${stats.done}/${stats.total} bài đã nộp</small>
      <div class="summary-progress" aria-hidden="true"><span style="width:${percent}%"></span></div></div>
    <div class="catalog-card-action">${averageBadge(stats)}<button class="check-btn" type="button" data-summary-key="${escapeHtml(entry.key)}">Xem danh sách ▸</button></div>
  </article>`;
}
function summarySetMarkup(set){
  const items=set.collections.flatMap(entry=>entry.items),stats=summaryStats(items),percent=Math.round(stats.done/stats.total*100);
  const cam=set.subjectKey==="cambridge",tier=tierInfo(set.subjectKey,set.name);
  const parts=set.collections.map(entry=>`<li>${cam?escapeHtml(subjectFor(entry.items[0].id).icon):"📚"} ${escapeHtml(formatUploadDate(entry.key))} <span>· ${cam?`${new Set(entry.items.map(item=>baseQuizId(item.id))).size} units · `:""}${entry.items.length} bài</span></li>`).join("");
  return `<article class="catalog-card summary-collection summary-set ${escapeHtml(set.subjectKey)}${stats.done===stats.total?" is-done":""}">
    <div class="catalog-subject-icon" aria-hidden="true">${cam?"📘":tier?tier[1]:"🗂️"}</div>
    <div class="catalog-card-copy"><p class="catalog-version">${cam?`SÁCH CAMBRIDGE · ${set.collections.length} MÔN`:`${tier?"HỆ THỐNG KIỂM TRA":"TẬP TỔNG HỢP"} · ${set.collections.length} BỘ`}</p><h2>${escapeHtml(set.name)}</h2>${tier?`<p>${escapeHtml(tier[2])}</p>`:""}
      <ul class="summary-set-list">${parts}</ul>
      <small>${stats.total} bài quiz · ${stats.questions} câu · ✅ ${stats.done}/${stats.total} bài đã nộp</small>
      <div class="summary-progress" aria-hidden="true"><span style="width:${percent}%"></span></div></div>
    <div class="catalog-card-action">${averageBadge(stats)}<button class="check-btn" type="button" data-summary-set="${escapeHtml(set.id)}">Mở tập ▸</button></div>
  </article>`;
}
const subjectMetaFor=(subjectKey,item)=>subjectKey==="cambridge"?["cambridge","📘","Cambridge"]:SUMMARY_SUBJECTS.find(([key])=>key===subjectKey)||[subjectKey,subjectFor(item.id).icon,subjectFor(item.id).name];
function renderSummaryCatalog(){
  const collections=summaryCollections(),entries=summaryEntries(collections),cam=camTab();
  const allLabel=cam?"◂ Cambridge Stage 1 & 2":"◂ Tất cả bài tổng hợp",kind=cam?"CAMBRIDGE":"TỔNG HỢP";
  $("#catalogEmpty").hidden=collections.length>0;
  $("#catalogEmpty").textContent=cam?"Chưa có bài quiz sách Cambridge.":"Chưa có bài tổng hợp nào.";
  const open=collections.find(entry=>entry.key===summaryOpen);
  const setKey=open?(open.set?summarySetId(open.subjectKey,open.set):null):summarySetOpen;
  const openSet=entries.find(entry=>entry.kind==="set"&&entry.id===setKey);
  if(open){
    const stats=summaryStats(open.items),meta=subjectMetaFor(open.subjectKey,open.items[0]);
    const back=openSet?`<button class="summary-back" type="button" data-summary-set="${escapeHtml(openSet.id)}">◂ ${cam||tierInfo(openSet.subjectKey,openSet.name)?"":"Tập "}${escapeHtml(openSet.name)}</button>`:`<button class="summary-back" type="button" data-summary-back>${allLabel}</button>`;
    $("#catalogGroups").innerHTML=`${back}
      <section class="catalog-date-group weekly-group"><header class="catalog-date-heading"><div><small>${kind} · ${escapeHtml(meta[2]).toUpperCase()}${openSet?` · ${escapeHtml(openSet.name).toUpperCase()}`:""}</small><strong class="weekly-title">${escapeHtml(formatUploadDate(open.key))}</strong></div><span>✅ ${stats.done}/${stats.total} bài đã nộp</span></header>
      <div class="catalog-cards">${open.items.map(catalogCardMarkup).join("")}</div></section>`;
  }else if(openSet){
    summaryOpen=null;
    const items=openSet.collections.flatMap(entry=>entry.items),stats=summaryStats(items),meta=subjectMetaFor(openSet.subjectKey,items[0]);
    $("#catalogGroups").innerHTML=`<button class="summary-back" type="button" data-summary-back>${allLabel}</button>
      <section class="catalog-date-group weekly-group"><header class="catalog-date-heading"><div><small>${cam?"SÁCH CAMBRIDGE":`${tierInfo(openSet.subjectKey,openSet.name)?"HỆ THỐNG KIỂM TRA":"TẬP TỔNG HỢP"} · ${escapeHtml(meta[2]).toUpperCase()}`}</small><strong class="weekly-title">${escapeHtml(openSet.name)}</strong></div><span>✅ ${stats.done}/${stats.total} bài đã nộp</span></header>
      <div class="catalog-cards">${openSet.collections.map(summaryCollectionMarkup).join("")}</div></section>`;
  }else if(cam){
    summaryOpen=null;summarySetOpen=null;
    // Cấp đầu tab Cambridge: 2 thẻ tập Stage 1, Stage 2.
    $("#catalogGroups").innerHTML=entries.length?`<section class="summary-subject cambridge"><header class="summary-subject-heading"><span aria-hidden="true">📘</span><strong>Cambridge Primary</strong><small>${entries.length} stage · ${collections.length} bộ sách</small></header>
      <div class="catalog-cards">${entries.map(entry=>entry.kind==="set"?summarySetMarkup(entry):summaryCollectionMarkup(entry.entry)).join("")}</div></section>`:"";
  }else{
    summaryOpen=null;summarySetOpen=null;
    const extra=[...new Set(collections.map(entry=>entry.subjectKey))].filter(key=>!SUMMARY_SUBJECTS.some(([k])=>k===key))
      .map(key=>subjectMetaFor(key,collections.find(entry=>entry.subjectKey===key).items[0]));
    // Môn có bộ tổng hợp upload mới nhất lên đầu; môn chưa có bộ nào xếp cuối (giữ thứ tự LA → Science → Math).
    const latest=key=>{const first=collections.find(entry=>entry.subjectKey===key);return first?first.order:-1};
    const subjects=[...SUMMARY_SUBJECTS,...extra].map((meta,index)=>({meta,index})).sort((x,y)=>(latest(y.meta[0])-latest(x.meta[0]))||(x.index-y.index)).map(({meta})=>meta);
    $("#catalogGroups").innerHTML=subjects.map(([key,icon,name])=>{
      const tiers=SUMMARY_TIERS[key]||[];
      // Môn có hệ thống kiểm tra: các tập hệ thống lên đầu theo thứ tự cố định, sau đó tới bộ khác (theo độ mới).
      const list=entries.filter(entry=>entry.subjectKey===key).map((entry,i)=>({entry,i}))
        .sort((x,y)=>(tierIndex(key,x.entry.kind==="set"?x.entry.name:"")-tierIndex(key,y.entry.kind==="set"?y.entry.name:""))||(x.i-y.i)).map(({entry})=>entry);
      const count=collections.filter(entry=>entry.subjectKey===key).length;
      const empties=tiers.filter(([name])=>!list.some(entry=>entry.kind==="set"&&entry.name===name)).map(tier=>summaryTierEmptyMarkup(key,tier)).join("");
      const limit=Math.max(SUMMARY_LIMIT,tiers.length);
      const shown=summaryExpanded.has(key)?list:list.slice(0,limit);
      const more=list.length>limit?`<button class="summary-more" type="button" data-summary-more="${key}">${summaryExpanded.has(key)?"Thu gọn ▴":`Xem thêm ${list.length-limit} mục ▾`}</button>`:"";
      return `<section class="summary-subject ${key}"><header class="summary-subject-heading"><span aria-hidden="true">${icon}</span><strong>${escapeHtml(name)}</strong><small>${tiers.length?`${tiers.length} hệ thống kiểm tra · `:""}${count} bộ tổng hợp</small></header>
        ${list.length?`<div class="catalog-cards">${shown.map(entry=>entry.kind==="set"?summarySetMarkup(entry):summaryCollectionMarkup(entry.entry)).join("")}${empties}</div>${more}`:'<p class="summary-none">Chưa có bài tổng hợp cho môn này.</p>'}</section>`;
    }).join("");
  }
  const top=()=>window.scrollTo({top:0,behavior:"smooth"});
  document.querySelectorAll("#catalogGroups [data-quiz]").forEach(button=>button.addEventListener("click",()=>openSubject(button.dataset.quiz)));
  document.querySelectorAll("#catalogGroups [data-summary-key]").forEach(button=>button.addEventListener("click",()=>{summaryOpen=button.dataset.summaryKey;renderSummaryCatalog();top()}));
  document.querySelectorAll("#catalogGroups [data-summary-set]").forEach(button=>button.addEventListener("click",()=>{summaryOpen=null;summarySetOpen=button.dataset.summarySet;renderSummaryCatalog();top()}));
  document.querySelectorAll("#catalogGroups [data-summary-more]").forEach(button=>button.addEventListener("click",()=>{const key=button.dataset.summaryMore;summaryExpanded.has(key)?summaryExpanded.delete(key):summaryExpanded.add(key);renderSummaryCatalog()}));
  document.querySelectorAll("#catalogGroups [data-summary-back]").forEach(button=>button.addEventListener("click",()=>{summaryOpen=null;summarySetOpen=null;renderSummaryCatalog()}));
}

function renderCatalog(){
  const dailyCount=quizCatalog.filter(item=>!isWeeklyKey(item.uploadDate)).length;
  const summaryCount=new Set(quizCatalog.filter(item=>isWeeklyKey(item.uploadDate)&&!isCamKey(item.uploadDate)).map(item=>item.uploadDate)).size;
  const camCount=new Set(quizCatalog.filter(item=>isCamKey(item.uploadDate)).map(item=>baseQuizId(item.id))).size;
  if(catalogTab==="summary"&&!summaryCount) catalogTab="daily";
  if(catalogTab==="cambridge"&&!camCount) catalogTab="daily";
  $("#catalogCountDaily").textContent=dailyCount;$("#catalogCountSummary").textContent=summaryCount;
  if($("#catalogCountCambridge")){$("#catalogCountCambridge").textContent=camCount;$("#catalogTabCambridge").hidden=!camCount}
  document.querySelectorAll("[data-catalog-tab]").forEach(tab=>{const on=tab.dataset.catalogTab===catalogTab;tab.classList.toggle("active",on);tab.setAttribute("aria-selected",String(on))});
  $(".catalog-filters").hidden=catalogTab!=="daily";
  if(catalogTab!=="daily"){renderSummaryCatalog();return}
  // Môn không còn bài hiện (vd. Wellbeing đã ẩn) → bỏ khỏi bộ lọc môn.
  $("#catalogSubjectFilter").querySelectorAll("option").forEach(option=>{option.hidden=option.value!=="all"&&!quizCatalog.some(item=>item.subjectKey===option.value&&!isWeeklyKey(item.uploadDate))});
  if($("#catalogSubjectFilter").selectedOptions[0]?.hidden) $("#catalogSubjectFilter").value="all";
  const items=catalogFilteredItems($("#catalogSubjectFilter").value,$("#catalogDateFilter").value).filter(item=>!isWeeklyKey(item.uploadDate));
  const dateGroups=catalogGroupsByUploadDate(items);
  $("#catalogEmpty").hidden=items.length>0;
  $("#catalogEmpty").textContent=quizCatalog.length?"Không có bài quiz phù hợp với bộ lọc.":"Chưa có bài quiz nào. Thêm bài mới vào thư mục quizzes/.";
  $("#catalogGroups").innerHTML=Object.keys(dateGroups).sort(catalogKeyOrder).map(date=>`<section class="catalog-date-group${isWeeklyKey(date)?" weekly-group":""}">
    <header class="catalog-date-heading"><div><small>${isWeeklyKey(date)?"TỔNG HỢP":"NGÀY UPLOAD"}</small>${isWeeklyKey(date)?`<strong class="weekly-title">${escapeHtml(formatUploadDate(date))}</strong>`:`<time datetime="${date}">${formatUploadDate(date)}</time>`}</div>${date===latestDateKey(dateGroups)?'<span>Mới nhất</span>':""}</header>
    <div class="catalog-cards">${dateGroups[date].map(catalogCardMarkup).join("")}</div>
  </section>`).join("");
  document.querySelectorAll("#catalogGroups [data-quiz]").forEach(button=>button.addEventListener("click",()=>openSubject(button.dataset.quiz)));
}

function showCatalog(){
  active=null;
  setActiveTopTab("catalog");
  $("#homeView").hidden=true;
  $("#quizView").hidden=true;
  $("#historyView").hidden=true;
  $("#catalogView").hidden=false;
  $("#subjectLabel").textContent="Danh sách quiz";
  $("#miniFill").style.width="0";
  buildCatalogHeader();
  buildCatalogDateFilter();
  renderCatalog();
  window.scrollTo({top:0,behavior:"smooth"});
}

function showHistory(){
  active=null;
  setActiveTopTab("history");
  $("#homeView").hidden=true;
  $("#quizView").hidden=true;
  $("#catalogView").hidden=true;
  $("#historyView").hidden=false;
  $("#subjectLabel").textContent="History";
  $("#miniFill").style.width="0";
  renderHistory();
  window.scrollTo({top:0,behavior:"smooth"});
}

function openSubject(key){
  active=resolveQuizId(key);
  setActiveTopTab("catalog");
  $("#homeView").hidden=true;
  $("#catalogView").hidden=true;
  $("#historyView").hidden=true;
  $("#quizView").hidden=false;
  $("#summaryMessage").hidden=true;
  buildTabs();
  renderSubject();
  window.scrollTo({top:0,behavior:"smooth"});
}

function showHome(){
  active=null;
  setActiveTopTab("home");
  userListOpen=false;
  $("#homeView").hidden=false;
  $("#quizView").hidden=true;
  $("#catalogView").hidden=true;
  $("#historyView").hidden=true;
  $("#subjectLabel").textContent="Welcome";
  $("#miniFill").style.width="0";
  buildHome();
  window.scrollTo({top:0,behavior:"smooth"});
}

window.quizTestApi={bonusQuizFor,quizCatalog,quizLibrary,defaultQuizIds,resolveQuizId,libraryEntry,subjectFor,groupsFor,mergeSharedContentGroups,displayGroupsFor,readingCardMarkup,readingLibraryMarkup,mascotSets,greetingForHour,elsaWelcomeForHour,formatUploadDate,catalogGroupsByUploadDate,catalogFilteredItems,wheelScrollAmount,multiChoiceCount,multiChoiceHint,readState,writeState,saveGiven,correctFor,isExpectedChoice,expectedAnswerText,scorePercent,scoreBand,resultMessage,formatTestDate,readHistory,persistJson,recordHistory,hasAnswer,toggleChoice,questionUnitCount,questionUnitTotal,counts,unansweredIndexes,submitSubject,resetSubject,reviewSubmission,retrySubmission,storageKey,historyKey,usersKey,readCustomUsers,availableBuddies,visibleBuddies,getBuddy,numericAnswerMatch,addCustomUser,setChosenCharacter,fallbackAvatar};

if(!window.QUIZ_TEST_MODE){
  $("#homeBtn").addEventListener("click",showHome);
  $("#catalogBtn").addEventListener("click",showCatalog);
  $("#letsGoBtn").addEventListener("click",showCatalog);
  $("#catalogHomeBtn").addEventListener("click",showHome);
  $("#historyBtn").addEventListener("click",showHistory);
  $("#historyHomeBtn").addEventListener("click",showHome);
  $("#submitBtn").addEventListener("click",submitTest);
  $("#resultReviewBtn").addEventListener("click",reviewSubmission);
  $("#resultRetryBtn").addEventListener("click",retrySubmission);
  $("#resultDialog").addEventListener("cancel",event=>event.preventDefault());
  $("#addUserBtn").addEventListener("click",openAddUserDialog);
  $("#userListBtn").addEventListener("click",toggleUserList);
  $("#catalogSubjectFilter").addEventListener("change",renderCatalog);
  $("#catalogDateFilter").addEventListener("change",renderCatalog);
  document.querySelectorAll("[data-catalog-tab]").forEach(tab=>tab.addEventListener("click",()=>setCatalogTab(tab.dataset.catalogTab)));
  $("#cancelAddUserBtn").addEventListener("click",closeAddUserDialog);
  $("#cancelAddUserFooterBtn").addEventListener("click",closeAddUserDialog);
  $("#addUserDialog").addEventListener("cancel",event=>{event.preventDefault();closeAddUserDialog()});
  $("#addUserForm").addEventListener("submit",handleAddUser);
  $("#newUserAvatar").addEventListener("change",handleAvatarChange);
  document.querySelectorAll('input[name="userGender"]').forEach(input=>input.addEventListener("change",updateNewUserPreview));
  $("#clearBtn").addEventListener("click",()=>{
    if(!active||!confirm(`Clear all saved answers for ${subjectFor(active).name}?`)) return;
    resetSubject(active);
    renderSubject();
  });
  window.addEventListener("wheel",handleWheelScroll,{passive:false});
  buildHome();
}
