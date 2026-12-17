// Carry a single handoff in the current tab. No data enters a URL or server.
(()=>{
const link=document.getElementById('langSwitch'),key='reproductive-work-plan-handoff';
const initial=Array.from(document.querySelectorAll('main input,main select')),inputs=()=>initial,sections=Array.from(document.querySelectorAll('main details'));
link.onclick=()=>{
 const fields=inputs().map(x=>x.type==='checkbox'?x.checked:x.value);
 const state={fields,pos:journey.get(),care:window.familyCare.get(),idx,work:workLog.get(),opened:sections.map(d=>d.open),time:Date.now()};
 try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}
};
try{
 const raw=sessionStorage.getItem(key);
 sessionStorage.removeItem(key);
 if(!raw)return;
 const saved=JSON.parse(raw);
 if(Date.now()-saved.time>15000)return;
 window.familyCare.set(saved.care);
 inputs().forEach((x,j)=>{if(x.id==="person"){x.value=saved.fields[j];x.onchange();return}if(x.id==="kind"){x.value=saved.fields[j];x.onchange();return}if(x.type==='checkbox')x.checked=saved.fields[j];else x.value=saved.fields[j]});
 workLog.restore(saved.work);idx=saved.idx;
 sections.forEach((d,i)=>d.open=saved.opened[i]);
 draw();journey.set(saved.pos);window.familyCare.refresh();
}catch{}
})();
