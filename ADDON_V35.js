/* MedSim 3L v35.0 — Cardiovascular Diagnostic & Surgical Decision Lab.
   Text-bank correlation and structured learning only; no patient diagnosis or automated image interpretation. */
let cv35Modules=[],cv35Index=0,cv35Reviewed={},cv35Quiz={};
let cv35Banks={};
function cv35Esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function cv35Fetch(file){if(cv35Banks[file])return cv35Banks[file];const r=await fetch('./'+file);if(!r.ok)throw Error('Could not load '+file);cv35Banks[file]=await r.json();return cv35Banks[file];}
async function showCV35(){
 selected=null;
 document.getElementById('app').innerHTML=`<div class="toolbar"><button onclick="showHome()">← Beranda</button><span class="tag">MEDSIM 3L · v35.0</span></div>
 <section class="hero"><span class="tag">CARDIOVASCULAR DIAGNOSTIC & SURGICAL DECISION LAB</span><h1>Coronary Anatomy & Clinical Correlation Lab</h1><p>Hubungkan anatomi koroner, wilayah miokard, pola ECG, temuan ekokardiografi dan diskusi Heart Team secara sistematis.</p>
 <div class="notice"><b>Scope:</b> Ini adalah pembelajaran berbasis teks. Bank ECG, echo dan radiologi proyek berisi vignette atau stasiun ilustratif, bukan tracing atau citra pasien. Aplikasi tidak menentukan culprit vessel, diagnosis, PCI atau CABG secara otomatis.</div></section>
 <div class="cols" style="grid-template-columns:260px minmax(300px,1fr)"><aside class="card sticky"><h3>Learning pathway</h3><div id="cv35Nav">Loading…</div><hr><p id="cv35Progress" class="muted">0 reviewed</p></aside><section class="card" id="cv35Content">Loading curriculum…</section></div>
 <section class="card" style="margin-top:14px"><h2>Cross-modality correlation worksheet</h2><p class="muted">Pilih satu sumber vignette untuk latihan mendeskripsikan data. Pemilihan sumber tidak menyatakan bahwa temuan berasal dari pasien atau kasus yang sama.</p>
 <div class="grid"><label>ECG teaching bank<select id="cv35Ecg"></select></label><label>Echo teaching bank<select id="cv35Echo"></select></label><label>Radiology teaching bank<select id="cv35Img"></select></label></div>
 <div class="toolbar"><button class="primary" onclick="cv35ShowCorrelation()">Build learning worksheet</button></div><div id="cv35Correlation"></div></section>
 <section class="notice" style="margin-top:12px">CABG versus PCI, valve intervention and other procedural decisions require current guidelines, patient-specific assessment, informed preferences and multidisciplinary specialist review. This module does not provide an individual treatment recommendation.</section>`;
 try{
  cv35Modules=await cv35Fetch('cv35-modules.json');
  cv35RenderNav();cv35RenderModule(0);
  const [ecg,echo,img]=await Promise.all([cv35Fetch('ecg-bank.json'),cv35Fetch('echo-cases.json'),cv35Fetch('imaging-bank.json')]);
  cv35FillSelect('cv35Ecg',ecg,x=>`${x.id} · ${x.pattern}`,0);
  cv35FillSelect('cv35Echo',echo,x=>`${x.id} · ${x.topic}`,0);
  cv35FillSelect('cv35Img',img,x=>`${x.id} · ${x.finding}`,0);
 }catch(e){const el=document.getElementById('cv35Content');if(el)el.textContent='Unable to load learning material: '+e.message;}
}
function cv35FillSelect(id,arr,label,index){const el=document.getElementById(id);if(el)el.innerHTML=arr.map((x,i)=>`<option value="${i}">${cv35Esc(label(x))}</option>`).join('');}
function cv35RenderNav(){const n=document.getElementById('cv35Nav');if(!n)return;n.innerHTML=cv35Modules.map((m,i)=>`<button style="display:block;width:100%;text-align:left;margin:4px 0" class="${i===cv35Index?'primary':''}" onclick="cv35RenderModule(${i})">${i+1}. ${cv35Esc(m.title)} ${cv35Reviewed[m.id]?'✓':''}</button>`).join('');const p=document.getElementById('cv35Progress');if(p)p.textContent=`${Object.keys(cv35Reviewed).length} / ${cv35Modules.length} modules reviewed`;}
function cv35RenderModule(i){
 cv35Index=i;const m=cv35Modules[i],el=document.getElementById('cv35Content');if(!m||!el)return;const prev=cv35Quiz[m.id];
 el.innerHTML=`<span class="tag">${cv35Esc(m.id)}</span><h2>${cv35Esc(m.title)}</h2><h3>Core concept</h3><p>${cv35Esc(m.summary)}</p><h3>Clinical correlation</h3><p>${cv35Esc(m.clinical_link)}</p><section class="notice"><b>Knowledge check</b><p>${cv35Esc(m.quiz.q)}</p>${m.quiz.options.map((o,j)=>`<label style="display:block;padding:6px"><input type="radio" name="cv35q" value="${j}" ${prev&&prev.pick===j?'checked':''}> ${cv35Esc(o)}</label>`).join('')}<div class="toolbar"><button class="primary" onclick="cv35Check('${m.id}')">Check answer</button><button onclick="cv35Mark('${m.id}')">Mark reviewed</button></div><div id="cv35Feedback">${prev?cv35Feedback(m,prev):''}</div></section><div class="toolbar"><button ${i===0?'disabled':''} onclick="cv35RenderModule(${i-1})">Previous</button><button ${i===cv35Modules.length-1?'disabled':''} onclick="cv35RenderModule(${i+1})">Next</button><button onclick="window.print()">Print module</button></div><p class="muted">Educational reference summary; verify clinical practice against current local guidance and supervised specialist teaching.</p>`;
 cv35RenderNav();
}
function cv35Feedback(m,a){return `<p><b>${a.pick===m.quiz.answer?'Correct':'Review the concept'}</b></p><p>${cv35Esc(m.quiz.why)}</p>`;}
function cv35Check(id){const m=cv35Modules.find(x=>x.id===id),sel=document.querySelector('input[name="cv35q"]:checked'),out=document.getElementById('cv35Feedback');if(!sel){out.textContent='Choose an answer first.';return;}cv35Quiz[id]={pick:Number(sel.value)};cv35Reviewed[id]=true;out.innerHTML=cv35Feedback(m,cv35Quiz[id]);cv35RenderNav();}
function cv35Mark(id){cv35Reviewed[id]=true;cv35RenderNav();}
async function cv35ShowCorrelation(){
 const out=document.getElementById('cv35Correlation');if(!out)return;
 try{
  const [ecg,echo,img]=await Promise.all([cv35Fetch('ecg-bank.json'),cv35Fetch('echo-cases.json'),cv35Fetch('imaging-bank.json')]);
  const e=ecg[Number(document.getElementById('cv35Ecg').value)],h=echo[Number(document.getElementById('cv35Echo').value)],r=img[Number(document.getElementById('cv35Img').value)];
  out.innerHTML=`<div class="grid"><article class="card"><span class="tag">ECG · ${cv35Esc(e.id)}</span><h3>${cv35Esc(e.pattern)}</h3><p>${cv35Esc(e.case)}</p><p><b>Teaching key:</b> ${cv35Esc(e.key)}</p><small>${cv35Esc(e.limitation)}</small></article><article class="card"><span class="tag">ECHO · ${cv35Esc(h.id)}</span><h3>${cv35Esc(h.topic)}</h3><p>${cv35Esc(h.scenario)}</p><p><b>Teaching point:</b> ${cv35Esc(h.teaching_point)}</p><small>${cv35Esc(h.limitation)}</small></article><article class="card"><span class="tag">IMAGING · ${cv35Esc(r.id)}</span><h3>${cv35Esc(r.finding)}</h3><p>${cv35Esc(r.scenario)}</p><p><b>Learning point:</b> ${cv35Esc(r.learning_point)}</p><small>${cv35Esc(r.limitation)}</small></article></div>
  <section class="notice"><h3>Your synthesis</h3><p>These are three independently selected educational records, not a single patient encounter. Do not combine them into one diagnosis.</p><label>Describe each source separately and state its limitations<textarea id="cv35Synthesis" rows="4" style="width:100%" placeholder="ECG description… Echo station… Imaging vignette… Limitations…"></textarea></label><label>What additional patient/context information would be needed?<textarea id="cv35Missing" rows="3" style="width:100%" placeholder="Clinical history, examination, actual original tracing/images, dates, quality…"></textarea></label><button class="primary" onclick="cv35SaveWorksheet()">Print worksheet</button></section>`;
 }catch(e){out.textContent='Could not build worksheet: '+e.message;}
}
function cv35SaveWorksheet(){const a=document.getElementById('cv35Synthesis')?.value||'',b=document.getElementById('cv35Missing')?.value||'';const w=window.open('','_blank');if(!w){alert('Allow pop-ups to print the worksheet.');return;}w.document.write(`<html><head><title>MedSim 3L v35 Worksheet</title></head><body><h1>Cross-modality learning worksheet</h1><h2>Separate descriptions</h2><p>${cv35Esc(a).replace(/\n/g,'<br>')}</p><h2>Missing context</h2><p>${cv35Esc(b).replace(/\n/g,'<br>')}</p><p>Educational only. Selected records are independent text vignettes, not one patient.</p><script>window.print()<\/script></body></html>`);w.document.close();}
