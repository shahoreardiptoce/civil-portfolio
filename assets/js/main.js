const IMG = {"cad":"assets/images/cad.jpg","teal":"assets/images/teal.jpg","meeting":"assets/images/meeting.jpg","taqwa":"assets/images/taqwa.jpg","sanchao":"assets/images/sanchao.jpg","rebar":"assets/images/rebar.jpg","hero":"assets/images/hero.jpg","group":"assets/images/group.jpg","jr":"assets/images/jr.jpg","iccb":"assets/images/iccb.jpg","site":"assets/images/site.jpg","iabsign":"assets/images/iabsign.jpg","glass":"assets/images/glass.jpg","curtain":"assets/images/curtain.jpg","floorplan":"assets/images/floorplan.jpg","collay":"assets/images/collay.jpg"};
const $ = (id) => document.getElementById(id);
document.querySelectorAll('img[data-img]').forEach(i=>{i.src=IMG[i.dataset.img];});
const fmt = (n, d=2) => Number(n).toLocaleString('en-US', { minimumFractionDigits:d, maximumFractionDigits:d });
$('year').textContent = new Date().getFullYear();

/* mobile menu */
$('mobile-menu-btn').addEventListener('click', () => $('mobile-menu').classList.toggle('hidden'));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => $('mobile-menu').classList.add('hidden')));

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('active')), { threshold: .08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* modals */
function openModal(id){ const m=$(id); m.classList.remove('hidden'); m.classList.add('flex'); document.body.style.overflow='hidden'; }
function closeModal(id){ const m=$(id); m.classList.add('hidden'); m.classList.remove('flex'); document.body.style.overflow=''; }
['project-modal','lightbox-modal','cv-modal'].forEach(id => $(id).addEventListener('click', e => { if(e.target.id===id) closeModal(id); }));
document.addEventListener('keydown', e => { if(e.key==='Escape') ['project-modal','lightbox-modal','cv-modal'].forEach(closeModal); });

/* toast + copy */
function showToast(msg){ $('toast-msg').textContent=msg; const t=$('toast'); t.classList.remove('hidden'); t.classList.add('flex'); setTimeout(()=>{t.classList.add('hidden');t.classList.remove('flex');},2800); }
function copyText(text,msg){
  if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(text).then(()=>showToast(msg)).catch(()=>fallbackCopy(text,msg)); }
  else fallbackCopy(text,msg);
}
function fallbackCopy(text,msg){ const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');showToast(msg);}catch(e){showToast('Copy failed');} document.body.removeChild(ta); }

/* projects */
const projects = [
  {
    img:'rebar', ph:'Box+Culvert', color:'text-safety-400',
    tag:'PROJECT 01 // RCC & ESTIMATION', title:'Single-Cell RCC Box Culvert — Detailed Estimate',
    short:'Quantity take-off, rod schedule, formwork, labour and full BOQ with VAT and contingency for a 3.00 m × 3.00 m box culvert, 6.00 m long.',
    desc:'A complete detailed estimate prepared in Bangla following BNBC, the PWD Schedule of Rates and BDS EN 197-1 cement requirements. Inputs live in an Excel sheet so every quantity updates when a dimension changes.',
    responsibility:'Prepared the quantity take-off, bar schedule, formwork quantities and BOQ, with assumptions and rates organized for review.',
    scope:[
      'Excavation 25.20 m³, PCC (1:3:6, 100 mm) 2.52 m³, wearing course 1.89 m³.',
      'RCC (1:1.5:3): bottom slab 6.48 m³, side walls 10.80 m³, top slab 6.48 m³ — total 23.76 m³.',
      'Formwork 93.60 m² (walls 72.00 m² + slab soffit 21.60 m²).',
      'Bar-bending method shown on the bottom slab: 16 mm @ 150 c/c (237.00 kg) and 12 mm @ 200 c/c (99.32 kg).',
      'Cement requirement for the RCC portion ≈ 190 bags; labour deployment table included.',
      'BOQ subtotal ৳7,05,930 + 10% VAT + 3% contingency = ৳7,97,701 (sample rates).'
    ],
    metrics:'RCC 23.76 m³ · Formwork 93.60 m² · ৳7,97,701', tools:'MS Excel, AutoCAD, BNBC, PWD SoR, BDS EN 197-1'
  },
  {
    img:'floorplan', fit:'object-contain bg-white p-3', ph:'Residential+Building', color:'text-sky-400',
    tag:'PROJECT 02 // CAD PLANNING', title:'G+9 Residential Building — Architectural Drawing Set',
    short:'Site plan, ground floor parking, typical floor plan (1st–9th), roof plan, sections and four elevations on a 4,500 sft plot.',
    desc:'A full architectural set for a multi-storey residential building on a 60′ × 75′ plot (4,500 sft) facing a 20′ wide road, with ground-floor parking, ramp, generator room, lift and staircase core.',
    responsibility:'Prepared the architectural drawing set, including site, floor, roof, section and elevation sheets.',
    scope:[
      'Site plan and surrounding site plan; plot 60′ × 75′ with 20′ road frontage.',
      'Ground floor plan: driveway, ramp, parking bays, generator room, lobby.',
      'Typical floor plan for 1st–9th floors with master, guest and child bedrooms, kitchens, balconies, lift (6′×7′) and stair (12′-2″×9′-10″).',
      'Roof plan with drainage outlets, layout plan, building sections A-A′ / B-B′ and North, South, East, West elevations.',
      'Floor-to-floor height of 10′-0″ from 3′-0″ ground floor level up to 9th floor at 93′-0″.'
    ],
    metrics:'4,500 sft plot · 3,387.92 sft proposed area · 20′ road', tools:'AutoCAD 2D, BNBC layout practice'
  },
  {
    img:'collay', fit:'object-contain bg-white p-3', ph:'Structural+Layouts', color:'text-emerald-400',
    tag:'PROJECT 03 // STRUCTURAL LAYOUTS', title:'Structural Layout Drawings — Footing, Column & Beams',
    short:'Footing layout, column schedule layout, floor beam plan and grade beam plan on a 7-axis × 4-axis grid.',
    desc:'Structural layout drawings for the same building: foundation, columns and beam framing, set out on gridlines A–D and 1–7.',
    responsibility:'Prepared the footing, column and beam layout sheets and coordinated the grid references across drawings.',
    scope:[
      'Footing layout with three sizes: F1 5′×5′, F2 7′×7′ and F3 12′×12′ (lift/core).',
      'Column layout with four sections: C1 12″×15″, C2 12″×18″, C3 12″×20″, C4 12″×22″.',
      'Floor beam plan (FB1–FB9, 12″×15″) and grade/great beam plan (GB1–GB9).',
      'Grid dimensioning of bays between 12′-6″ and 22′-11″.'
    ],
    metrics:'3 footing types · 4 column types · FB1–FB9, GB1–GB9', tools:'AutoCAD 2D, RCC detailing practice'
  }
];
$('project-grid').innerHTML = projects.map((p,i)=>`
  <article class="glass-card rounded-2xl overflow-hidden flex flex-col">
    <div class="relative h-52 bg-navy-950 overflow-hidden border-b border-slate-800">
      <img src="${IMG[p.img]}" alt="${p.title}" loading="lazy" class="w-full h-full ${p.fit||'object-cover opacity-85'}" />
      <div class="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent"></div>
      <span class="absolute top-4 left-4 px-3 py-1 rounded-md bg-navy-950/90 border border-slate-700 font-mono text-[11px] ${p.color}">${p.tag}</span>
    </div>
    <div class="p-6 flex-1 flex flex-col justify-between gap-5">
      <div><h3 class="font-display text-lg font-bold text-white mb-2">${p.title}</h3><p class="text-sm text-slate-300 leading-relaxed">${p.short}</p></div>
      <button onclick="openProject(${i})" class="w-full py-3 rounded-xl bg-slate-800 hover:bg-safety-500 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2">View Details <i data-lucide="arrow-up-right" class="w-4 h-4"></i></button>
    </div>
  </article>`).join('');
function openProject(i){
  const p = projects[i];
  $('pm-cat').textContent=p.tag; $('pm-title').textContent=p.title; $('pm-desc').textContent=p.desc; $('pm-role').textContent=p.responsibility;
  $('pm-metrics').textContent=p.metrics; $('pm-tools').textContent=p.tools;
  $('pm-scope').innerHTML = p.scope.map(s=>`<li>${s}</li>`).join('');
  openModal('project-modal');
}

/* BOQ table (from the estimate) */
const boq = [
  ['১','Earth excavation (incl. spreading/disposal)','m³',25.20,250],
  ['২','PCC (1:3:6), 100 mm thick','m³',2.52,8500],
  ['৩','RCC bottom slab (1:1.5:3)','m³',6.48,13500],
  ['৪','RCC side walls (1:1.5:3)','m³',10.80,13500],
  ['৫','RCC top slab (1:1.5:3)','m³',6.48,13500],
  ['৬','Rod work (Grade 60 deformed bar) — provisional','kg',2400,115],
  ['৭','Formwork / shuttering','m²',93.6,650],
  ['৮','Wearing course','m³',1.89,9000],
  ['৯','Back filling & compaction','m³',12.00,300]
];
const sub = boq.reduce((s,r)=>s+Math.round(r[3]*r[4]),0);
const vat = Math.round(sub*0.10), cont = Math.round(sub*0.03);
$('boq-body').innerHTML = boq.map(r=>`
  <tr class="hover:bg-slate-800/40"><td class="py-3 px-4 text-safety-400 font-semibold">${r[0]}</td><td class="py-3 px-4 text-slate-200 font-sans">${r[1]}</td><td class="py-3 px-4 text-sky-300">${r[2]}</td><td class="py-3 px-4 text-right">${fmt(r[3])}</td><td class="py-3 px-4 text-right">${fmt(r[4],0)}</td><td class="py-3 px-4 text-right text-emerald-400">${fmt(Math.round(r[3]*r[4]),0)}</td></tr>`).join('')
 + `<tr class="bg-slate-900/60"><td colspan="5" class="py-3 px-4 text-right text-slate-300">Sub-total (civil works)</td><td class="py-3 px-4 text-right text-white">${fmt(sub,0)}</td></tr>
    <tr><td colspan="5" class="py-3 px-4 text-right text-slate-300">VAT 10%</td><td class="py-3 px-4 text-right">${fmt(vat,0)}</td></tr>
    <tr><td colspan="5" class="py-3 px-4 text-right text-slate-300">Contingency 3%</td><td class="py-3 px-4 text-right">${fmt(cont,0)}</td></tr>
    <tr class="bg-safety-500/10"><td colspan="5" class="py-3.5 px-4 text-right font-semibold text-white">Grand total (৳)</td><td class="py-3.5 px-4 text-right font-bold text-safety-400">${fmt(sub+vat+cont,0)}</td></tr>`;

/* calculator */
const calcDefs = [
  ['span','Clear span',3.00],['height','Clear height',3.00],['length','Length',6.00],['slab','Slab thickness',0.30],
  ['wall','Wall thickness',0.30],['pcc','PCC thickness',0.10],['wear','Wearing course',0.075],['depth','Excavation depth',1.00],['extra','Working space / side',0.30]
];
$('calc-inputs').innerHTML = calcDefs.map(d=>`
  <label class="block"><span class="block text-slate-400 mb-1">${d[1]}</span>
  <input type="number" step="0.005" min="0" id="c-${d[0]}" value="${d[2]}" class="calc-in w-full px-3 py-2 rounded-lg bg-navy-950/90 border border-slate-700 focus:border-safety-500 focus:outline-none text-white" /></label>`).join('');
function v(k){ const n = parseFloat($('c-'+k).value); return isNaN(n)||n<0 ? 0 : n; }
function runCalc(){
  const ext = v('span')+2*v('wall'), work = ext+2*v('extra'), L=v('length'), H=v('height');
  const exc = L*work*v('depth'), pcc = L*work*v('pcc');
  const bot = L*ext*v('slab'), walls = 2*L*H*v('wall'), top = L*ext*v('slab');
  const rcc = bot+walls+top, form = 2*L*H*2 + L*ext, wear = L*work*v('wear');
  const cement = rcc*1.54/5.5/0.035;
  const items = [['Excavation',exc,'m³'],['PCC',pcc,'m³'],['Bottom slab',bot,'m³'],['Side walls',walls,'m³'],['Top slab',top,'m³'],['Total RCC',rcc,'m³'],['Formwork',form,'m²'],['Wearing course',wear,'m³'],['Cement (RCC)',cement,'bags']];
  $('calc-out').innerHTML = items.map((it,i)=>`
    <div class="p-3 rounded-xl border ${it[0]==='Total RCC'?'bg-safety-500/10 border-safety-500/40':'bg-navy-950/80 border-slate-800'}">
      <p class="font-mono text-[11px] text-slate-400">${it[0]}</p>
      <p class="font-display font-bold text-lg ${it[0]==='Total RCC'?'text-safety-400':'text-white'}">${it[2]==='bags'?Math.round(it[1]):fmt(it[1])} <span class="text-xs text-slate-400 font-normal">${it[2]}</span></p>
    </div>`).join('');
}
function resetCalc(){ calcDefs.forEach(d=>$('c-'+d[0]).value=d[2]); runCalc(); }
document.querySelectorAll('.calc-in').forEach(i=>i.addEventListener('input',runCalc));
runCalc();

/* gallery */
const gallery = [
  ['cad','training','Interior Bangladesh','AutoCAD drafting at my workstation','Reviewing a plan layout in AutoCAD during industrial training.'],
  ['rebar','site','Site Visit','Checking a reinforcement cage against the bar schedule','Comparing bar spacing and detailing on site with the drawing book.'],
  ['meeting','training','Interior Bangladesh','Training briefing session','Technical discussion with the training group and mentor.'],
  ['site','site','Site Visit','Reinforcement yard and excavation','Bar-bending machines, stacked rebar and a deep excavation on a city construction site.'],
  ['iabsign','expo','IAB Build Expo 2026','IAB Build Expo 2026','Attending the expo as a visitor.'],
  ['curtain','expo','IAB Build Expo 2026','Material library stand','Looking through curtain and finish samples with fellow trainees.'],
  ['glass','expo','IAB Build Expo 2026','Glass blocks and door hardware','Discussing glass blocks and hardware with an exhibitor.'],
  ['taqwa','expo','Build Bangladesh 2026','Concrete blocks and pavers','Hollow blocks, interlocking pavers and kerbstones at the Taqwa Tech Engineering stall.'],
  ['sanchao','expo','Build Bangladesh 2026','Abrasives and cutting discs','Learning about cutting and grinding discs at the Sanchao stall.'],
  ['jr','expo','International Furniture Fair','Furniture fair visit','At the JR Furniture stand during the International Furniture Fair.'],
  ['group','expo','Expo visit','Training group at the expo','With fellow trainees and our mentor at the exhibition.'],
  ['iccb','expo','ICCB Bashundhara','International Convention City Bashundhara','Outside the venue on expo day.']
];
const filters = [['all','All'],['training','Training'],['site','Site Visits'],['expo','Expos']];
$('gallery-filters').innerHTML = filters.map((f,i)=>`<button data-filter="${f[0]}" class="filter-btn px-3.5 py-2 rounded-lg text-xs font-mono ${i===0?'bg-safety-500 text-white font-semibold':'bg-slate-800/90 text-slate-300 border border-slate-700'} transition-all">${f[1]}</button>`).join('');
$('masonry-gallery').innerHTML = gallery.map((g,i)=>`
  <div class="masonry-item gallery-card" data-category="${g[1]}">
    <div onclick="openLightbox(${i})" class="glass-card rounded-2xl overflow-hidden cursor-pointer group" tabindex="0" onkeydown="if(event.key==='Enter')openLightbox(${i})">
      <div class="overflow-hidden bg-navy-950"><img src="${IMG[g[0]]}" alt="${g[3]}" loading="lazy" class="w-full h-auto group-hover:scale-105 transition-transform duration-500" /></div>
      <div class="p-4"><span class="font-mono text-[10px] uppercase text-sky-400">${g[2]}</span><h4 class="font-semibold text-white text-sm mt-1">${g[3]}</h4></div>
    </div>
  </div>`).join('');
document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.filter-btn').forEach(b=>{b.className='filter-btn px-3.5 py-2 rounded-lg text-xs font-mono bg-slate-800/90 text-slate-300 border border-slate-700 transition-all';});
  btn.className='filter-btn px-3.5 py-2 rounded-lg text-xs font-mono bg-safety-500 text-white font-semibold transition-all';
  const f=btn.dataset.filter;
  document.querySelectorAll('.gallery-card').forEach(c=>c.style.display=(f==='all'||c.dataset.category===f)?'block':'none');
}));
function openLightbox(i){
  const g=gallery[i], card=document.querySelectorAll('.gallery-card')[i].querySelector('img');
  $('lb-img').src=card.src; $('lb-img').alt=g[3]; $('lb-cat').textContent=g[2]; $('lb-title').textContent=g[3]; $('lb-caption').textContent=g[4];
  openModal('lightbox-modal');
}

/* contact form → mailto (nothing is sent until the visitor sends the email) */
$('contact-form').addEventListener('submit', e=>{
  e.preventDefault();
  const body = `${$('message').value}\n\n— ${$('name').value} (${$('email').value})`;
  window.location.href = `mailto:shahorear.dipto.ce@gmail.com?subject=${encodeURIComponent($('subject').value)}&body=${encodeURIComponent(body)}`;
  showToast('Opening your email app…');
});

if (window.lucide) lucide.createIcons();

