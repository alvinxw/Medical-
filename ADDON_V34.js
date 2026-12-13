/* MedSim 3L v34.0 — Advanced Cardiovascular Case Conference & Surgery Learning.
   Uses only supplied v33/v34 educational fields; flags known source-data inconsistencies. */
let cv34Cases=[],cv34Index=0,cv34Notes={};
function cv34Esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function showCV34(){
 selected=null;
 document.getElementById('app').innerHTML=`<div class="toolbar"><button onclick="showHome()">← Beranda</button><span class="tag">MEDSIM 3L · v34.0</span></div>
 <section class="hero"><span class="tag">CARDIOVASCULAR CASE CONFERENCE</span><h1>Advanced Clinical Case & Cardiovascular Surgery Simulation</h1><p>Latihan mengintegrasikan data kasus, penalaran klinis, diskusi bedah kardiovaskular dan refleksi pascaoperasi.</p>
 <div class="notice"><b>Data integrity notice:</b> Lima kasus kardiovaskular di bank sumber memiliki keluhan utama generik yang sama, termasuk pada kasus yang judulnya berbeda. Keluhan tersebut ditampilkan sebagai data sumber, tetapi ditandai perlu verifikasi. Tidak ada hasil pemeriksaan, diagnosis tambahan atau keputusan terapi yang dibuat-buat.</div></section>
 <div class="grid" id="cv34Topics"></div><section class="card" style="margin-top:12px"><h2>Cardiovascular case conference</h2><p class="muted">Pilih satu kasus. Gunakan hanya data yang ditampilkan dan catat apa yang masih belum diketahui.</p><div class="cols" style="grid-template-columns:260px minmax(300px,1fr)"><aside class="card sticky" id="cv34Nav">Loading cases…</aside><div id="cv34Case">Loading case details…</div></div></section>
 <section class="notice" style="margin-top:12px">Simulasi ini untuk pendidikan. Tidak menyediakan instruksi operasi, keputusan intervensi, protokol terapi atau panduan perawatan pasien individual. Tindakan klinis memerlukan supervisi dan protokol institusi.</section>`;
 const topics=[
 ['CABG case discussion','Indication, coronary anatomy, alternatives, risk and shared decision-making.'],
 ['Valve surgery conference','Valve lesion, anatomy, severity evidence, ventricular response and multidisciplinary review.'],
 ['Aortic disease discussion','Aortic anatomy, clinical stability, imaging context and specialist escalation.'],
 ['Cardiopulmonary bypass principles','High-level purpose, team roles and organ-protection concepts; no operative steps.'],
 ['Postoperative review','Structured review of hemodynamics, bleeding, rhythm, respiratory status, renal function and wound.']
 ];
 document.getElementById('cv34Topics').innerHTML=topics.map(t=>`<article class="card"><h3>${cv34Esc(t[0])}</h3><p class="muted">${cv34Esc(t[1])}</p></article>`).join('');
 try{const r=await fetch('./cv34-case-conference.json');if(!r.ok)throw Error('Case file unavailable');cv34Cases=await r.json();cv34RenderNav();cv34RenderCase(0);}
 catch(e){document.getElementById('cv34Case').textContent='Unable to load cases: '+e.message;}
}
function cv34RenderNav(){
 const n=document.getElementById('cv34Nav');if(!n)return;
 n.innerHTML='<h3>Available cases</h3>'+cv34Cases.map((c,i)=>`<button style="display:block;width:100%;text-align:left;margin:5px 0" class="${i===cv34Index?'primary':''}" onclick="cv34RenderCase(${i})">${cv34Esc(c.id)} · ${cv34Esc(c.title)}</button>`).join('');
}
function cv34RenderCase(i){
 cv34Index=i;const c=cv34Cases[i],el=document.getElementById('cv34Case');if(!c||!el)return;
 const note=cv34Notes[c.id]||{};
 el.innerHTML=`<span class="tag">${cv34Esc(c.id)}</span><span class="tag">${cv34Esc(c.specialty)}</span><h2>${cv34Esc(c.title)}</h2>
 <p><b>Age:</b> ${cv34Esc(c.age)} · <b>Sex:</b> ${cv34Esc(c.sex)}</p>
 <div class="notice"><b>Source-provided chief complaint:</b> ${cv34Esc(c.chiefComplaint)}<br><small>This same generic complaint appears in the five cardiovascular records reviewed. Verify the source data before using it as a clinical fact.</small></div>
 <h3>Patient opening</h3><p>${cv34Esc(c.patientOpening)}</p><h3>Available history brief</h3><p>${cv34Esc(c.historySeed)}</p>
 <h3>Examination context</h3><p>${cv34Esc(c.exam)}</p><h3>Investigation note</h3><p>${cv34Esc(c.investigation)}</p>
 <h3>Learning objectives supplied</h3><ul>${(c.learningObjectives||[]).map(x=>`<li>${cv34Esc(x)}</li>`).join('')}</ul>
 <h3>Red-flag learning prompts</h3><ul>${(c.redFlags||[]).map(x=>`<li>${cv34Esc(x)}</li>`).join('')}</ul>
 <section class="notice"><b>Your case conference notes</b>
 <label>1. Problem representation (do not add missing findings)</label><textarea id="cv34Problem" rows="3" style="width:100%">${cv34Esc(note.problem||'')}</textarea>
 <label>2. Key information still missing</label><textarea id="cv34Missing" rows="3" style="width:100%">${cv34Esc(note.missing||'')}</textarea>
 <label>3. Differential considerations and evidence needed</label><textarea id="cv34Differential" rows="3" style="width:100%">${cv34Esc(note.differential||'')}</textarea>
 <label>4. Multidisciplinary questions / surgical considerations</label><textarea id="cv34Surgery" rows="3" style="width:100%">${cv34Esc(note.surgery||'')}</textarea>
 <button class="primary" onclick="cv34Save()">Save notes in this session</button><button onclick="window.print()">Print case conference</button><p id="cv34Saved" class="muted"></p></section>
 <p class="muted">${cv34Esc(c.disclaimer)}</p>
 <div class="toolbar"><button ${i===0?'disabled':''} onclick="cv34RenderCase(${i-1})">Previous case</button><button ${i===cv34Cases.length-1?'disabled':''} onclick="cv34RenderCase(${i+1})">Next case</button></div>`;
 cv34RenderNav();
}
function cv34Save(){
 const c=cv34Cases[cv34Index];
 cv34Notes[c.id]={problem:document.getElementById('cv34Problem').value,missing:document.getElementById('cv34Missing').value,differential:document.getElementById('cv34Differential').value,surgery:document.getElementById('cv34Surgery').value};
 document.getElementById('cv34Saved').textContent='Notes saved for this browser session. They are not uploaded or persisted to an account.';
}
