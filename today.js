(()=>{
const $=id=>document.getElementById(id),en=document.documentElement.lang==='en',t=(a,b)=>en?b:a,stages=familyCare.stages;
let now=todayBJ(),state={},failed=false;
const key='care-day-v1',num=id=>Math.max(0,+$(id).value||0),diff=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/86400000),money=n=>'¥'+n.toFixed(2),mins=n=>Math.floor(n/60)+'h '+Math.round(n%60)+'min';
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{failed=true}
state.orders??={};state.pay??=[];state.start??=now;state.mode??='prep';state.pref??={};
const setup=document.createElement('form');setup.id='todaySetup';$('toolnav').after(setup);
setup.innerHTML=`<strong>${t('今天的照护安排','Today’s care')} <small id="localDay"></small></strong>
<label>${t('目前阶段','Current stage')}<select id="life"><option value="prep">${t('备孕','Planning')}</option><option value="preg">${t('已怀孕','Pregnant')}</option><option value="born">${t('已出生','Born')}</option></select></label>
<label id="wkBox">${t('孕周','Week')}<input id="gw" type="number" min="0" max="42"></label><label id="dyBox">+ ${t('天','days')}<input id="gd" type="number" min="0" max="6"></label>
<label id="bornBox">${t('孩子出生日期','Birth date')}<input id="dob" type="date" required></label>
<button>${t('生成今日计划','Build today’s plan')}</button><small id="dayError"></small>`;
function save(){try{localStorage.setItem(key,JSON.stringify(state));failed=false}catch{failed=true} $('dayError').textContent=failed?t('本机保存失败，请检查浏览器存储。','Browser storage failed.'):''}
const gene=document.createElement('section');gene.id='gene';
gene.innerHTML=`<b>${t('第一步 · 性生活前的双方遗传病携带者筛查（自愿）','First step · optional carrier screening before sexual activity')}</b>
<p>${t('双方先整理家族病史和既往检测，向北医三院遗传咨询门诊核实可选的单基因病携带者筛查、测序范围及各项收费。双方分别知情同意后，按门诊要求共同到院采样（如抽血），取报告后一起咨询。','Gather family medical history and prior results. Check available carrier panels, sequencing coverage and prices with the genetics clinic at Peking University Third Hospital. Each person consents separately. Attend together for sampling as directed and review results with a genetic counsellor.')}</p>
<p>${t('用于评估后代遗传风险，不检测性传播感染。阴性仍有残余风险。如发现双方携带同一隐性疾病相关变异，或有其他高风险结果，先咨询医学遗传专业人员。无需在这里上传报告。','This assesses inherited risk, not sexually transmitted infections. A negative result leaves residual risk. Discuss shared recessive conditions or other high-risk findings with a genetics professional. Do not upload reports here.')}</p>
<a href="https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202612/t20261209_4979206.html">${t('北京妇产医院 · 2026 携带者筛查说明','Beijing maternity hospital · 2026')}</a>
<div class="row">${[t('每人预算 ¥','Per person ¥'),t('每人往返及就诊分钟','Minutes each incl. travel'),t('两人车餐 ¥','Transport & meals ¥'),t('计划到院日','Visit date')].map((v,i)=>'<label>'+v+'<input id="gene'+i+'" type="'+(i===3?'date':'number')+'" min="'+(i===3?'1900-01-01':i===1?1:0)+'" value="'+(i===3?(/^\d{4}-\d\d-\d\d$/.test(state.gene?.[3])?state.gene[3]:now):Math.max(0,Number(state.gene?.[i]??[1500,210,80][i])))+'"></label>').join('')}</div>
<output id="geneSum"></output><label><input id="geneOn" type="checkbox"> ${t('双方确认安排，加入当日打卡和费用','Both agree · add to daily tasks and costs')}</label>
<small>${t('一次共同到院的示例，非医院报价。确认费用是否已含咨询、采样及报告解读；常规孕前检查预算中不要重复填写。','One shared trip assumed, not a hospital quote. Verify consultation, sampling and report fees. Exclude duplicates from the routine checkup budget.')}</small>`;
$('prep0').before(gene);$('prep0').closest('#prepare').querySelector('h3').textContent=t('性前筛查与备孕六个月','Screening & six months of planning');
const first=document.createElement('a');first.href='#gene';first.textContent=t('性前遗传筛查','Carrier screening');$('rail').previousElementSibling.previousElementSibling.prepend(first);
$('geneOn').checked=!!state.geneOn;
function geneCalc(){
 const cost=2*num('gene0')+num('gene2');
 $('geneSum').textContent='2 × '+money(num('gene0'))+' + '+money(num('gene2'))+' = '+money(cost)+' · '+t('每人 ','Each ')+mins(num('gene1'))+' · '+t('两人合计 ','Combined ')+mins(num('gene1')*2);
}
gene.oninput=()=>{state.gene=[num('gene0'),num('gene1'),num('gene2'),$('gene3').value];state.geneOn=$('geneOn').checked;save();geneCalc();render()};geneCalc();
function fields(){const mode=$('life').value;for(const id of ['gw','gd','dob']){const x=$(id);x.required=true;x.disabled=mode!==(id==='dob'?'born':'preg');x.parentElement.hidden=x.disabled}}
$('life').onchange=fields;
function setFields(){
 $('localDay').textContent=now;$('life').value=state.mode;
 const age=state.lmp?diff(now,state.lmp):168;
 $('gw').value=Math.floor(age/7);$('gd').value=age%7;$('dob').value=state.birth||now;$('dob').max=now;fields()
}
function at(day,record=state){return phaseAt(day,record)}
function phaseAt(day,state){
 const age=state.mode==='born'?diff(day,state.birth):-1;
 let m=-1;if(age>=0){m=(+day.slice(0,4)- +state.birth.slice(0,4))*12+(+day.slice(5,7)- +state.birth.slice(5,7));if(date(state.birth,0,m)>day)m--}
 const days=state.mode==='preg'?diff(day,state.lmp):age>=0?-1:state.mode==='born'?280+diff(day,state.birth):-1,w=Math.floor(days/7);
 const s=age>=0?(age<Math.max(1,num('days'))?5:age<=14?6:age<=42?7:m>=12?10:age<num('leave')?8:9):days<0?0:w<14?1:w<28?2:w<36?3:4;
 return {s,w,m,age,days}
}
$('brief').hidden=true;const dayPlan=document.createElement('div');dayPlan.id='todayPlan';$('daily').querySelector('h3').after(dayPlan);
const side=$('desk').querySelector('.columns').lastElementChild;
const board=document.createElement('div');board.id='orderBoard';side.querySelector('h3').after(board);
board.innerHTML='<div><b>'+t('需要采购','Needed')+'</b><div id="toBuy"></div></div><div><b>'+t('已购 · 待取','Ordered')+'</b><div id="toGet"></div></div>';
const goods=[...$('goods').children],preset={5:[7,14],6:[8,30],7:[3,7],8:[2,5],9:[2,10],10:[3,20],13:[1,1],14:[1,1],15:[1,1],16:[1,1],17:[1,1],18:[1,1],19:[1,1]};
const supplyHead=document.createElement('div');$('shoppingPlan').prepend(supplyHead);
supplyHead.innerHTML='<label><input type="checkbox" id="milkOpt">'+t('按需准备一小罐婴儿配方奶粉（按喂养计划确认）','Optional small tin of infant formula if needed')+'</label><p>'+t('耗材数量是可修改的备货示例。药品按医嘱设置。现有库存以用量起算日为准，系统按日估算剩余量。取件码只存在此浏览器，取回后清除。','Sample stock targets only. Confirm medicines with a clinician. Stock is counted from the start date. Pickup codes stay local until receipt.')+'</p>';
$('milkOpt').checked=!!state.milk;
function allowed(i){
 const {w,m,age}=at(now),born=age>=0;
 if(i===4)return born;
 if(i===5)return (w>=36||born&&m<2);
 if(i===6||i===10)return w>=36||born;
 if(i===7||i===8||i===9||i===14)return w>=32||born&&m<2;
 if(i===11)return m>=6;
 if(i===13)return state.milk&&(w>=36||born&&m<2);
 if(i===15)return w>=36||born&&m<1;
 if(i>=16)return m>=[0,3,5,5][i-16]&&m<[3,12,9,12][i-16];
 return true
}
window.supplyEnabled=allowed;
const visibleName=i=>i===12?$('rxName').value||plans[i][0]:plans[i][0];
function seed(){
 const a=at(now);
 if(state.autoLeaf===undefined)state.autoLeaf=num('use0')===1&&num('span0')===180&&!num('have0');
 if(state.autoLeaf)$('use0').value=(a.age>=0||a.w>12)?0:1;
 supplyHead.querySelector('label').hidden=!(a.w>=36||a.age>=0&&a.m<2);
 $('kit').hidden=a.age<0;$('shelf').previousElementSibling.hidden=a.age<0;
 $('qPack4').closest('label').hidden=a.age<0;
 if(a.age<0)$('qPack4').value=0;$('qPack4').dispatchEvent(new Event('input',{bubbles:true}));
 goods.forEach((g,i)=>{
 g.hidden=!allowed(i);if(g.hidden)return;
 if(state.pref[i]&&[5,6,7,8,9,10].includes(i)&&state.pref[i]=== $('start'+i).value&&a.age>=0&&state.pref[i]>state.birth){$('start'+i).value=state.birth;state.pref[i]=state.birth}
 if(!state.pref[i]&&preset[i]){
 if(!num('use'+i)&&!num('have'+i)&&!$('placed'+i).checked){
 const [rate,span]=preset[i];$('use'+i).value=rate;$('span'+i).value=span;
 $('start'+i).value=i>=13?now:(a.w>=0?date(state.lmp,280):now)
 }
 state.pref[i]=$('start'+i).value
 }
 });
 save();window.saveShopping()
}
window.stockRemaining=i=>need(i)?.balance;window.todayStage=()=>at(now).s;
function position(){
 const {s,m,age,w}=at(now);window.markCareStage?.(age>=0?3:w>=0?1:0);
 if(state.mode==='preg')$('lmp').value=state.lmp;
 $('birth').value=state.mode==='born'?state.birth:'';
 idx=Math.max(0,weeks.findLastIndex(x=>x<=w));draw();
 if(age>=0){journey.month(Math.min(36,m));if(age===7||age===42||age===num('leave')){const pos=[...$('chooseLine').options].findIndex(x=>x.text===t(age===7?'首周访视':age===42?'产后42天':'母亲返岗',age===7?'First week':age===42?'Day 42':'Return to work'));if(pos>=0)journey.set(pos)}}
 else journey.set(idx);
 $('phaseLog').value=s;$('phaseLog').dispatchEvent(new Event('change'));$('logDay').value=now;$('logDay').onchange();$('qd').value=now;
}
setup.onsubmit=e=>{
 e.preventDefault();const mode=$('life').value;
 const lmp=date(now,-7*num('gw')-num('gd')),birth=$('dob').value;
 if(mode!==state.mode||(mode==='preg'&&state.lmp!==lmp)||(mode==='born'&&state.birth!==birth)){
 state.history??=[];if(state.start<now)state.history.push({mode:state.mode,lmp:state.lmp,birth:state.birth,from:state.start,until:now});state.start=now;
 }
 state.mode=mode;if(mode==='preg')state.lmp=lmp;if(mode==='born')state.birth=birth;
 seed();position();location.hash='daily';render();$('daily').scrollIntoView()
};
function need(i){
 const rate=num('use'+i),span=Math.floor(num('span'+i)),size=num('size'+i),start=$('start'+i).value;
 if(!rate||!span||!size||!start)return null;
 const stock=num('have'+i),lead=Math.ceil(num($('via'+i).value)),buffer=Math.ceil(num('buffer'));
 const single=i>=13||[7,8,9].includes(i),elapsed=single?0:Math.max(0,diff(now,start)),balance=Math.max(0,stock-elapsed*rate);
 const packs=Math.ceil(Math.max(0,rate*span-balance)/size);
 const due=i>=13?now:date(start,Math.floor(stock/rate)-lead-buffer);
 return {packs,balance,due,units:packs*size,price:packs*num('price'+i),lead,point:$('point'+i).value}
}
const pointTime=p=>p==='3'?0:num('walk'+p)*2+num('line'+p);
function control(el,label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;el.append(b)}
function line(parent,text){const el=document.createElement('div');el.textContent=text;parent.append(el);return el}
function purchase(i,day){
 const n=need(i);if(!n?.packs||state.orders[i]){alert(t('请核对需求或待取订单','Check quantity or existing order'));return}
 state.orders[i]={...n,day,eta:date(day,n.lead),code:'',ready:false};$('placed'+i).checked=true;$('ordered'+i).value=day;
 save();window.saveShopping();draw();render()
}
function cancel(i){delete state.orders[i];$('placed'+i).checked=false;save();window.saveShopping();draw();render()}
function receive(i){
 const o=state.orders[i];if(!o||!confirm(t('实际收到并入库数量 ','Confirm received units ')+o.units+'?'))return;
 const start=$('start'+i),balance=need(i)?.balance??num('have'+i);
 $('have'+i).value=+(balance+o.units).toFixed(3);if(start.value<now)start.value=now;
 state.pay.push({day:o.day,price:o.price,i,received:now});cancel(i)
}
function schedule(d,span){
 const {s,w,days,m,age}=at(d,span),weekday=(new Date(d).getUTCDay()+6)%7,base=stages[s][3],arr=[];
 function task(j,n,minutes,name,cost=0){
 for(let k=0;k<n;k++)arr.push({s,j,d,minutes,name,cost,id:[d,s,j,k].join('/')})
 }
 base.forEach(([n,min,name],j)=>{
 const count=s>=5&&s<=7?n:n===7?1:n===5?+(weekday<5):n===2&&s>=9?+(weekday>=5):+Array.from({length:n},(_,k)=>(Math.floor(k*7/n)+j)%7).includes(weekday);
 task(j,count,min,name)
 });
 const index=weeks.indexOf(w);
 if(days>=0&&index>0&&days%7===0){const v=calc(index);task(base.length,1,v.time,t('共同产检 · ','Joint prenatal visit · ')+data[index][2],v.sum)}
 if(age===0)task(base.length,1,90,t('入院手续、出院交通与住院费用预留','Admission, transport and hospital reserve'),num('hospital')+num('days')*num('room')+num('ride'));
 if(age>0&&(age===42||date(span.birth,0,m)===d&&shots.some(x=>x[0]===m))){
 const shot=shots.find(x=>x[0]===m);
 task(base.length,1,Math.round(num('per')*60),age===42?t('核对母亲42天复查预约','Check day 42 appointment'):t('核对儿保及接种预约 · ','Check child appointment · ')+shot.slice(1).join(' · '),num('pcost'))
 }
 if(age>=0&&s>=6){task(base.length+2,1,s<8?240:120,t('夜间值守（单列）','Night standby'));if(m>=1)task(base.length+3,1,30,t('按天气和孩子状态安排户外活动','Outdoor time as appropriate'))}
 return arr
}
function todo(){
 const rows=workLog.get().rows,done=new Set(rows.map(r=>r.planId).filter(Boolean)),free=new Map(),pending=[];
 for(const r of rows)if(!r.planId){const key=[r.d,r.s,r.j].join('/');free.set(key,(free.get(key)||0)+1)}
 const stack=[...(state.history||[]),{mode:state.mode,lmp:state.lmp,birth:state.birth,from:state.start,until:date(now,1)}];
 for(const span of stack){
 for(let d=span.from;d<span.until;d=date(d,1)){
 for(const a of schedule(d,span)){
 const k=[d,a.s,a.j].join('/');
 if(done.has(a.id))continue;
 if(free.get(k)){free.set(k,free.get(k)-1);continue}
 pending.push(a)
 }
 }
 }
 if(state.mode==='prep'&&state.geneOn&&state.gene?.[3]&&state.gene[3]<=now){
 const id='gene/'+state.gene[3];if(!done.has(id))pending.unshift({id,d:state.gene[3],s:0,j:stages[0][3].length,name:t('双方遗传病携带者筛查','Carrier screening together'),minutes:num('gene1'),cost:2*num('gene0')+num('gene2')})
 }
 return pending
}
function render(){
 const {w,days,age,m,s}=at(now);
 const names=[],pick=[];const buy=$('toBuy'),get=$('toGet');buy.replaceChildren();get.replaceChildren();let dueCost=0,count=0,trips=new Map(),paid=state.pay.filter(x=>x.day===now).reduce((a,x)=>a+x.price,0);
 const ordered=Object.entries(state.orders);
 for(const [key,o] of ordered){
 const i=+key;if(!allowed(i))continue;if(o.day===now)paid+=o.price;
 const p=$('point'+i),el=line(get,visibleName(i)+' × '+o.packs+' · '+money(o.price));
 line(el,o.ready?t('已到 · ','Arrived · ')+p.options[+o.point].text:t('预计 ','ETA ')+o.eta);
 if(o.ready||o.eta<=now){trips.set(o.point,pointTime(o.point));pick.push(visibleName(i)+' · '+p.options[+o.point].text+(o.ready?t('（已到）',' (ready)'):t('（先核实到货）',' (verify arrival)')))}
 if(!o.ready)control(el,t('确认到货','Arrived'),()=>{o.ready=true;save();render()});
 else{
 if(o.point!=='3'){const code=document.createElement('input');code.placeholder=t('取件码（可选）','Pickup code');code.maxLength=32;code.value=o.code;code.autocomplete='off';code.oninput=e=>{e.stopPropagation();o.code=code.value;save()};el.append(code)}
 control(el,t('确认取回入库','Receive'),()=>receive(i))
 }
 control(el,t('撤销订单','Undo order'),()=>{if(confirm(t('确认撤销订单记录？','Undo order record?')))cancel(i)})
 }
 const pendingGoods=[];
 goods.forEach((g,i)=>{
 const o=state.orders[i],n=need(i);
 const box=$('placed'+i);box.checked=!!o;
 if(o){$('ordered'+i).value=o.day;line(get,t('在手 ','On hand ')+(n?.balance??num('have'+i)).toFixed(1));return}
 if(!allowed(i)||!n?.packs)return;
 pendingGoods.push({i,...n});
 });
 for(const n of pendingGoods.sort((a,b)=>a.due.localeCompare(b.due))){
 const i=n.i,urgent=n.due<=now;if(urgent){names.push(visibleName(i)+' × '+n.packs);dueCost+=n.price;count++}
 const e=line(buy,'');const a=document.createElement('a');a.href='#have'+i;a.textContent=visibleName(i)+' × '+n.packs;e.append(a);
 line(e,(urgent?t('今天 ','Today '):n.due+' ')+money(n.price));line(e,t('在手 ','On hand ')+n.balance.toFixed(1));
 const src=goods[i].querySelector('a');if(src){const link=src.cloneNode(true);link.textContent=t('京东','JD');e.append(link)}
 control(e,t('已下单','Ordered'),()=>purchase(i,now))
 }
 if(!get.children.length)line(get,t('暂无待取','No parcels'));
 if(!buy.children.length)line(buy,t('暂无缺货','No shortage'));
 dayPlan.replaceChildren();
 line(dayPlan,now+' · '+(age>=0?m+t(' 月龄 · 出生后 ',' mo · days ')+age+t(' 天 · ',' · '):w>=0?t('孕 ','Week ')+w+' + '+days%7+' · ':'')+stages[s][0]).className='dayName';
 const pending=todo(),late=pending.filter(a=>a.d<now),today=pending.filter(a=>a.d===now);
 const night=a=>a.j===stages[a.s][3].length+2;
 const time=arr=>arr.reduce((v,a)=>v+a.minutes,0);
 const pickup=[...trips.values()].reduce((a,b)=>a+b,0),shopping=count*10;
 const medical=today.reduce((a,b)=>a+b.cost,0)+workLog.get().rows.filter(r=>r.d===now).reduce((a,b)=>a+(b.budget||0),0),total=dueCost+medical+paid;
 const summary=line(dayPlan,'');summary.className='dayNumbers';
 line(summary,t('今日剩余主动工时 ','Remaining active work ')+mins(time(today.filter(x=>!night(x)))+pickup+shopping));
 line(summary,t('另计夜班 ','Standby ')+mins(time(today.filter(night))));
 line(summary,t('今日预计支出 ','Estimated today ')+money(total));
 line(summary,t('往日待核对 ','Carried forward ')+late.length+t(' 项',' tasks'));
 line(dayPlan,t('待购 ','To buy ')+count+' · '+money(dueCost)+t('，已订 ',' · Ordered ')+money(paid)+t('，门诊预留 ',' · Visit ')+money(medical));
 line(dayPlan,t('下单约 ','Ordering ')+shopping+t(' 分钟，预计取件 ',' min · Pickup ')+[...trips.values()].filter(Boolean).length+t(' 趟，',' trips, ')+pickup+' min');
 if(names.length)line(dayPlan,t('今日采购 · ','Order today · ')+names.join(' / '));
 if(pick.length)line(dayPlan,t('今日查收 · ','Collect · ')+pick.join(' / '));
 const jump=document.createElement('a');jump.href='#orderBoard';jump.textContent=t('查看采购与待取件 ↓','View orders & parcels ↓');dayPlan.append(jump);
 const details=document.createElement('small');details.textContent=t('每种下单预留10分钟，同点取件合并。门诊按示例节点估算，请核实预约。仅统计已配置的门诊与采购，不自动扣款。','Allow 10 min per order. Same-point pickups combined. Verify visit dates. Only configured visits and orders included. No payments sent.');dayPlan.append(details);
 if(late.length){
 const panel=document.createElement('details'),title=document.createElement('summary');title.textContent=t('往日未完成 · 原计划 ','Overdue · originally ')+mins(time(late));panel.append(title);
 line(panel,t('逐项核对。已错过的就医、喂养和夜班请重新安排，不叠加补做。','Review missed visits, feeds or shifts individually. Do not double up.'));
 dayPlan.append(panel);late.forEach(x=>add(panel,x))
 }
 function add(parent,a){
 const el=line(parent,(a.d===now?'':a.d+' · ')+a.name+' · '+a.minutes+' min');el.className='job';
 control(el,t('打卡','Log'),()=>{const v=prompt(t('实际完成分钟','Actual minutes'),a.minutes);if(v===null)return;if(!Number.isInteger(+v)||+v<1||+v>1440){alert(t('请输入1至1440分钟','Enter 1–1440 minutes'));return}
 workLog.finishPlan({s:a.s,j:a.j,d:now,w:a.d<now?1:0,m:+v,n:night(a),planId:a.id,budget:a.cost});render()})
 }
 today.forEach(x=>add(dayPlan,x));
 if(!today.length)line(dayPlan,t('今天的常规任务已完成','Routine complete'));
}
$('milkOpt').onchange=()=>{state.milk=$('milkOpt').checked;seed();draw();render()};
goods.forEach((row,i)=>{
 const placed=$('placed'+i),ordered=$('ordered'+i);
 placed.closest('label').hidden=true;ordered.closest('label').hidden=true;
 const b=row.querySelector('button');b.textContent=t('登记已下单','Record purchase');b.onclick=()=>{if(state.orders[i])return;purchase(i,now)};
 if(placed.checked&&ordered.value&&!state.orders[i]&&need(i)?.packs){const n=need(i);state.orders[i]={...n,day:ordered.value,eta:date(ordered.value,n.lead),code:'',ready:false}}
});
function reload(){
 now=todayBJ();setFields();seed();position();render()
}
$('shoppingPlan').addEventListener('input',e=>{if(['use0','span0'].includes(e.target.id)){state.autoLeaf=false;save()}queueMicrotask(render)});
 document.addEventListener('input',e=>{if(!e.target.closest('#shoppingPlan,#todaySetup,#orderBoard'))queueMicrotask(render)});
new MutationObserver(render).observe($('loghistory'),{childList:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&now!==todayBJ())reload()});
setInterval(()=>{if(now!==todayBJ())reload()},30000);
document.addEventListener('click',e=>{if(e.target.closest('a[href="#daily"]'))position()});
window.addEventListener('hashchange',()=>{if(location.hash==='#daily')position()});
setFields();seed();draw();render();if(['#daily','#desk'].includes(location.hash))position()
})();
