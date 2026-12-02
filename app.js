const sections=[
 {key:"skills",label:"Skills",array:"skills"},
 {key:"mcps",label:"MCPs",array:"servers"},
 {key:"loops",label:"Agent Loops",array:"loops"},
 {key:"subagents",label:"Subagents",array:"subagents"},
 {key:"hooks",label:"Hooks",array:"hooks"},
 {key:"plugins",label:"Plugins",array:"plugins"},
 {key:"prompts",label:"Prompts",array:"prompts"},
 {key:"tools",label:"Tools",array:"tools"},
 {key:"mods",label:"Mods",array:"mods"}
];
const $=s=>document.querySelector(s);let all=[],active="all",page=1;const pageSize=60;
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const first=(o,keys)=>{for(const k of keys)if(o[k]!==undefined&&o[k]!==null&&o[k]!=="")return o[k];return ""};
const label=s=>sections.find(x=>x.key===s)?.label||s;
async function load(){
 try{
  const docs=await Promise.all(sections.map(async s=>{const r=await fetch(`data/${s.key}.json`);if(!r.ok)throw Error(s.key);return [s,await r.json()]}));
  for(const [s,doc] of docs){for(const item of (doc[s.array]||[])){all.push({...item,_section:s.key,_sectionLabel:s.label,_name:first(item,["name","title","id"]),_desc:first(item,["description","summary","about"]),_url:first(item,["url","githubUrl","repositoryUrl","website","homepage","sourceUrl"]),_install:first(item,["install","installCommand","command"])})}}
  $("#total-count").textContent=all.length.toLocaleString("en-US");$("#source-date").textContent="نسخة المصدر: 29 نوفمبر 2026";
  $("#section-count").textContent=sections.length;renderStats();renderCategories();render();
 }catch(e){console.error(e);$("#load-error").hidden=false;$("#results-subtitle").textContent="تعذر تحميل البيانات."}
}
function renderStats(){$("#stats").innerHTML=sections.map(s=>{const n=all.filter(x=>x._section===s.key).length;return `<div class="stat"><b>${n}</b><span>${esc(s.label)}</span></div>`}).join("")}
function renderCategories(){$("#categories").innerHTML=[{key:"all",label:"كل الأقسام"},...sections].map(s=>{const n=s.key==="all"?all.length:all.filter(x=>x._section===s.key).length;return `<button data-cat="${s.key}" class="${active===s.key?"active":""}">${esc(s.label)}<span>${n}</span></button>`}).join("");$("#categories").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.cat;renderCategories();render()}))}
function searchable(x){return [x._name,x._desc,x.category,x.source,x.id,x._sectionLabel,...(Array.isArray(x.tags)?x.tags:[])].join(" ").toLowerCase()}
function render(){
 const q=$("#search").value.trim().toLowerCase();let list=all.filter(x=>(active==="all"||x._section===active)&&(!q||searchable(x).includes(q)));
 if($("#sort").value==="category")list.sort((a,b)=>(a.category||"").localeCompare(b.category||"")||a._name.localeCompare(b._name));else list.sort((a,b)=>a._name.localeCompare(b._name));
 $("#results-title").textContent=active==="all"?"جميع العناصر":label(active);$("#results-subtitle").textContent=`عرض ${list.length.toLocaleString("en-US")} من ${all.length.toLocaleString("en-US")} عنصر`;
 const shown=list.slice(0,page*pageSize);$("#cards").innerHTML=shown.map((x,i)=>`<article class="item-card"><div class="card-top"><span class="tag">${esc(x._sectionLabel)} · ${esc(x.category||"عام")}</span><span class="card-id">${esc(x.id||"")}</span></div><h3>${esc(x._name)}</h3><p>${esc(x._desc||"لا يوجد وصف في المصدر.")}</p><div class="card-bottom"><span>${esc(x.source||"")}</span><button class="details-btn" data-index="${all.indexOf(x)}">التفاصيل ←</button></div></article>`).join("");
 $("#empty").hidden=list.length!==0;$("#load-more").hidden=shown.length>=list.length;$("#load-more").textContent="عرض المزيد ("+(list.length-shown.length)+")";$("#cards").querySelectorAll("[data-index]").forEach(b=>b.addEventListener("click",()=>showDetails(all[Number(b.dataset.index)])));
}
function showDetails(x){
 const fields=[["القسم",x._sectionLabel],["التصنيف",x.category],["المصدر",x.source],["الترخيص",x.license],["التوافق",first(x,["compatibility","platforms","platform"])],["التثبيت",x._install],["النجوم",x.stars],["عمليات التثبيت",x.installs],["الحالة",x.verified===true?"معلّم كمتحقق في المصدر":"" ]].filter(p=>p[1]!==undefined&&p[1]!==null&&p[1]!=="");
 const links=[["المشروع",x._url],["الموقع الرسمي",first(x,["website","homepage"])],["المصدر",first(x,["sourceUrl","githubUrl"])]].filter((p,i)=>p[1]&&/^https?:\/\//i.test(p[1]));
 $("#detail-content").innerHTML=`<span class="tag">${esc(x._sectionLabel)}</span><h2 class="detail-title">${esc(x._name)}</h2><p class="detail-desc">${esc(x._desc||"لا يوجد وصف في المصدر.")}</p><div class="detail-grid">${fields.map(([k,v])=>`<div class="detail-field"><small>${esc(k)}</small><span>${esc(Array.isArray(v)?v.join("، "):v)}</span></div>`).join("")}</div>${Array.isArray(x.tags)?`<p>الوسوم: ${x.tags.map(esc).join(" · ")}</p>`:""}<div class="detail-links">${links.map(([k,v])=>`<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)} ↗</a>`).join("")}</div>`;
 $("#details").showModal();
}
$("#load-more").addEventListener("click",()=>{page++;renderPage()});$("#search").addEventListener("input",render);$("#sort").addEventListener("change",render);$("#close-details").addEventListener("click",()=>$("#details").close());$("#details").addEventListener("click",e=>{if(e.target===$("#details"))$("#details").close()});
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
load();