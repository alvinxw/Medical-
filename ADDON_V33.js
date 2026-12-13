/* MedSim 3L v33.0 — Advanced Cardiovascular Medicine & Surgery Simulator.
   Educational curriculum only. No patient-specific diagnosis, procedural instruction or treatment protocol. */
let cv33Data=null,cv33Index=0,cv33Answers={},cv33Lang='id';
function cv33Esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function showCV33(){
 selected=null;
 document.getElementById('app').innerHTML=`<div class="toolbar"><button onclick="showHome()">← Beranda</button><span class="tag">MEDSIM 3L · v33.0</span></div>
 <section class="hero"><span class="tag">CARDIOVASCULAR MEDICINE & SURGERY</span><h1>Advanced Cardiovascular Learning Lab</h1><p>Jalur belajar terstruktur dari anatomi dan fisiologi hingga kardiologi intervensi, bedah kardiotoraks dan perawatan pascaoperasi.</p><div class="notice"><b>Educational scope:</b> Materi ini merupakan ringkasan pengantar untuk pembelajaran. Bukan pedoman klinis, protokol operasi, rekomendasi terapi, atau pengganti supervisi spesialis.</div></section>
 <div class="cols" style="grid-template-columns:minmax(220px,300px) minmax(300px,1fr)"><aside class="card sticky"><h3>Learning pathway</h3><div id="cv33Nav">Loading…</div><hr><p class="muted">10 modul · Foundation, Core, Advanced</p></aside><section class="card" id="cv33Content">Memuat kurikulum…</section></div>
 <section class="card" style="margin-top:12px"><h3>Progress</h3><div id="cv33Progress">0 / 10 modules reviewed</div><div class="toolbar"><button onclick="cv33Reset()">Reset self-study progress</button><button onclick="window.print()">Print current module</button></div></section>`;
 try{const r=await fetch('./cv33-curriculum.json');if(!r.ok)throw Error('Curriculum file unavailable');cv33Data=await r.json();cv33RenderNav();cv33RenderModule(0);}
 catch(e){document.getElementById('cv33Content').textContent='Unable to load curriculum: '+e.message;}
}
function cv33RenderNav(){
 const n=document.getElementById('cv33Nav');if(!n)return;
 n.innerHTML=cv33Data.map((m,i)=>`<button style="display:block;width:100%;text-align:left;margin:4px 0" class="${i===cv33Index?'primary':''}" onclick="cv33RenderModule(${i})">${i+1}. ${cv33Esc(m.title)} <small>· ${cv33Esc(m.level)}</small></button>`).join('');
 cv33UpdateProgress();
}
function cv33RenderModule(i){
 cv33Index=i;const m=cv33Data[i],el=document.getElementById('cv33Content');if(!m||!el)return;
 const q=m.quiz,chosen=cv33Answers[m.id];
 el.innerHTML=`<span class="tag">${cv33Esc(m.level)}</span><span class="tag">${cv33Esc(m.id)}</span><h2>${cv33Esc(m.title)}</h2>
 <h3>Learning objectives</h3><ul>${m.objectives.map(x=>`<li>${cv33Esc(x)}</li>`).join('')}</ul>
 <h3>Core concept</h3><p>${cv33Esc(m.content)}</p><h3>Clinical reasoning framework</h3><p>${cv33Esc(m.reasoning)}</p>
 <section class="notice"><b>Knowledge check</b><p>${cv33Esc(q.q)}</p>${q.options.map((o,j)=>`<label style="display:block;padding:7px"><input type="radio" name="cv33q" value="${j}" ${chosen!==undefined&&chosen.pick===j?'checked':''}> ${cv33Esc(o)}</label>`).join('')}
 <button class="primary" onclick="cv33Check('${m.id}')">Check answer</button><div id="cv33Feedback">${chosen?cv33FeedbackHTML(m,chosen):''}</div></section>
 <div class="toolbar"><button ${i===0?'disabled':''} onclick="cv33RenderModule(${i-1})">Previous module</button><button ${i===cv33Data.length-1?'disabled':''} onclick="cv33RenderModule(${i+1})">Next module</button><button onclick="cv33Mark('${m.id}')">Mark reviewed</button></div>
 <p class="muted">Educational summary. Verify clinical recommendations against current local/national guidelines and specialist teaching. This module intentionally omits drug doses, operative steps and patient-specific treatment instructions.</p>`;
 cv33RenderNav();
}
function cv33FeedbackHTML(m,a){return `<p><b>${a.pick===m.quiz.answer?'Correct':'Review this concept'}</b></p><p>${cv33Esc(m.quiz.why)}</p>`;}
function cv33Check(id){
 const m=cv33Data.find(x=>x.id===id),sel=document.querySelector('input[name="cv33q"]:checked');
 if(!sel){document.getElementById('cv33Feedback').textContent='Choose an answer first.';return;}
 cv33Answers[id]={pick:Number(sel.value),reviewed:true};document.getElementById('cv33Feedback').innerHTML=cv33FeedbackHTML(m,cv33Answers[id]);cv33UpdateProgress();
}
function cv33Mark(id){cv33Answers[id]=Object.assign({},cv33Answers[id]||{},{reviewed:true});cv33UpdateProgress();cv33RenderModule(cv33Index);}
function cv33UpdateProgress(){
 const n=Object.values(cv33Answers).filter(x=>x.reviewed).length,el=document.getElementById('cv33Progress');if(el)el.textContent=`${n} / ${cv33Data?.length||10} modules reviewed · ${Object.values(cv33Answers).filter(x=>x.pick!==undefined&&cv33Data?.some(m=>m.id===Object.keys(cv33Answers).find(k=>cv33Answers[k]===x)&&m.quiz.answer===x.pick)).length} correct answers`;
}
function cv33Reset(){cv33Answers={};cv33RenderNav();cv33RenderModule(cv33Index);}
