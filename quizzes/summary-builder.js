// BỘ KHUNG BÀI TỔNG HỢP dạng MỘT loại “Practice Test - Part 1…n” (quy tắc user 16/11/2026), dùng cho các bộ tổng hợp từ 30/11/2026.
// window.buildPracticeSummary({
//   key:"weekly-…", label:"Tổng hợp kiến thức …", set:"Progress Test" (tuỳ chọn; LA = tên hệ thống kiểm tra, Science = "Unit 2 Module 2"), subjectKey, subject:{name,icon,accent,soft}, idPrefix:"la-u2-w5-w6",
//   sources:[id bài ngày…]  → Remember ghép từ thẻ notes (mới nhất trước) + link Bonus gom từ thẻ bonus (xáo trộn, CHIA ĐỀU cho các Part),
//   test:{cards,groups,readings,subtitle} (Part 1, giữ nguyên thứ tự — đề thử / Practice Sheet), overview:[thẻ] (tuỳ chọn),
//   pick:[[id bài ngày, /regex section/, [id ý]|null, "Chủ đề"]] → chỉ lấy ý chính của từng bài ngày (không chép hết),
//   sub:"…", notesTitle:"Remember — …", linkByline:"…", extraReadings:[…],
//   lead:[{cards,groups,readings,subtitle}] (tuỳ chọn) → Part cố định đặt NGAY SAU Part 1, trước Part 2…n xáo trộn (vd. Math: Part 1 = buổi ôn của cô, Part 2 = Practice Sheet),
//   extra:[{cards,groups,readings,subtitle,links:[url…]}] (tuỳ chọn; link Bonus chia đều cho Part 1…n, Part extra giữ đủ link của nó) → Part riêng đặt SAU Part 2…n, giữ nguyên thứ tự (vd. Part bài homework có hình đối chiếu) })
// Part 2…n: overview + pick, xáo trộn cố định rồi chia đều ≤ 30 ý/Part (thẻ nhiều ý xếp trước vào Part ít ý nhất).
// File này phải nằm TRƯỚC các file quiz-summary-* dùng nó và SAU các file quiz theo ngày trong index.html.
(()=>{
  const seeded=key=>{let h=2166136261;for(const c of key){h^=c.charCodeAt(0);h=Math.imul(h,16777619)>>>0}return()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;h^=h>>>16;return(h>>>0)/4294967296}};
  const shuffle=(list,key)=>{const rand=seeded(key),out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
  const groupsOf=parts=>{let start=0;return parts.map(([title,subtitle,count],index)=>{const group={title:`${index+1}. ${title}`,subtitle,start,end:start+count-1};start+=count;return group})};
  const dayOf=src=>(src.uploadDate||"").slice(5).split("-").reverse().join("/");
  window.buildPracticeSummary=o=>{
    const limit=o.limit||30,all=window.quizSources||{};
    const sources=o.sources.map(id=>[id,all[id]]).filter(([,src])=>src);
    const RANGE=sources.length?`${dayOf(sources[0][1])}–${dayOf(sources[sources.length-1][1])}/2026`:"";
    const NOTES=[...sources].reverse().flatMap(([,src])=>{const n=(src.subject.readings||[]).find(r=>r.mode==="notes");return n?n.text.split("\n").filter(Boolean):[]});
    const notesCard=id=>({id,title:o.notesTitle,byline:`${o.subject.name} · Class Diary ${RANGE}`,mode:"notes",text:NOTES.join("\n")});
    // Pool Part 2…n
    const pool=[],srcReadings=new Map();
    (o.overview||[]).forEach(q=>pool.push({q,topic:q.topic||q.section}));
    for(const [id,re,ids,topic] of o.pick||[]){
      const src=all[id];if(!src) continue;
      const card=src.subject.questions.find(c=>re.test(c.section||""));if(!card) continue;
      const fields=ids?card.fields.filter(f=>ids.includes(f.id)):card.fields;if(!fields.length) continue;
      const copy={...card,fields,section:`${card.section} (${dayOf(src)})`};
      if(card.readingId){const rid=`${id}--${card.readingId}`;copy.readingId=rid;
        if(!srcReadings.has(rid)){const r=(src.subject.readings||[]).find(x=>x.id===card.readingId);if(r) srcReadings.set(rid,{...r,id:rid})}}
      pool.push({q:copy,topic});
    }
    pool.forEach((x,i)=>x.order=i);
    const size=x=>x.q.fields.length,total=pool.reduce((a,x)=>a+size(x),0);
    const order=shuffle(pool,o.idPrefix+"-practice").map((x,rank)=>({x,rank})).sort((a,b)=>size(b.x)-size(a.x)||a.rank-b.rank).map(r=>r.x);
    let buckets=[];
    if(pool.length) for(let count=Math.ceil(total/limit);;count++){
      buckets=Array.from({length:count},()=>({items:[],n:0}));
      for(const x of order){const b=buckets.reduce((a,c)=>c.n<a.n?c:a);b.items.push(x);b.n+=size(x)}
      if(buckets.every(b=>b.n<=limit)) break;
    }
    const extra=o.extra||[],lead=o.lead||[],first=(o.test?1:0)+lead.length,PARTS=first+buckets.length+extra.length;
    // Link Bonus: gom, xáo trộn, chia đều cho các Part.
    const links=new Map();
    for(const [,src] of sources)(src.subject.readings||[]).filter(r=>r.mode==="bonus").forEach(r=>(r.links||[]).forEach(l=>{if(!links.has(l.url)) links.set(l.url,l)}));
    const linkParts=Array.from({length:PARTS},()=>[]),NORMAL=PARTS-extra.length;
    shuffle([...links.values()],o.idPrefix+"-links").forEach((l,i)=>linkParts[i%NORMAL].push(l));
    // Part riêng (extra): luôn có đủ link của chính nó (e.links = [url…], vd. game homework), không phụ thuộc chia đều.
    extra.forEach((e,j)=>(e.links||[]).forEach(url=>{const l=links.get(url);if(l) linkParts[NORMAL+j].push(l)}));
    const bonusOf=k=>linkParts[k].length?[{id:`bonus-${o.idPrefix}-p${k+1}`,title:"Bonus · Video & game",byline:o.linkByline,mode:"bonus",links:linkParts[k],text:""}]:[];
    const base={uploadDate:o.key,uploadLabel:o.label,subjectKey:o.subjectKey,...(o.set?{uploadSet:o.set}:{})};
    const subject=(subtitle,groups,questions,readings)=>({...o.subject,subtitle,scoreByField:true,groups,questions,readings});
    if(o.test) registerQuiz({...base,id:`${o.idPrefix}-practice-p1`,title:"Practice Test - Part 1",
      subject:subject(`${o.sub} · Part 1/${PARTS}${o.test.subtitle?` · ${o.test.subtitle}`:""}`,groupsOf(o.test.groups),o.test.cards,
        [...(o.test.readings||[]),notesCard(`notes-${o.idPrefix}-p1`),...bonusOf(0)])});
    lead.forEach((e,j)=>{
      const n=(o.test?1:0)+j+1;
      registerQuiz({...base,id:`${o.idPrefix}-practice-p${n}`,title:`Practice Test - Part ${n}`,
        subject:subject(`${o.sub} · Part ${n}/${PARTS}${e.subtitle?` · ${e.subtitle}`:""}`,groupsOf(e.groups),e.cards,
          [...(e.readings||[]),notesCard(`notes-${o.idPrefix}-p${n}`),...bonusOf(n-1)])});
    });
    buckets.forEach((b,k)=>{
      const items=b.items.sort((a,c)=>a.order-c.order),questions=items.map(x=>x.q);
      const runs=[];items.forEach(x=>{const last=runs[runs.length-1];if(last&&last[0]===x.topic) last[2]++;else runs.push([x.topic,"",1])});
      const used=new Set(questions.map(q=>q.readingId).filter(Boolean));
      const n=k+first+1;
      registerQuiz({...base,id:`${o.idPrefix}-practice-p${n}`,title:`Practice Test - Part ${n}`,
        subject:subject(`${o.sub} · Part ${n}/${PARTS}`,groupsOf(runs),questions,
          [...[...srcReadings.values()].filter(r=>used.has(r.id)),...(o.extraReadings||[]),notesCard(`notes-${o.idPrefix}-p${n}`),...bonusOf(k+first)])});
    });
    extra.forEach((e,j)=>{
      const n=first+buckets.length+j+1;
      registerQuiz({...base,id:`${o.idPrefix}-practice-p${n}`,title:`Practice Test - Part ${n}`,
        subject:subject(`${o.sub} · Part ${n}/${PARTS}${e.subtitle?` · ${e.subtitle}`:""}`,groupsOf(e.groups),e.cards,
          [...(e.readings||[]),notesCard(`notes-${o.idPrefix}-p${n}`),...bonusOf(n-1)])});
    });
    return {RANGE,PARTS};
  };
})();
