const workLog=(()=>{
 const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
 const root=document.getElementById('work'), stages=familyCare.stages;
 const key='work-plan-log-v1',today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
 let db={rows:[],stage:0,stamp:0},ok=true;
 try{db=JSON.parse(localStorage.getItem(key))||db}catch{ok=false}
 const q=id=>root.querySelector('#'+id);
 const extra=[t('共同就医','Joint visit'),t('取件与采购','Pickup and shopping'),t('夜间值守（另计）','Night duty (separate)'),t('带孩子户外活动','Outdoor play')];
 const tasks=()=>[...stages[db.stage][3],...extra.map((x,i)=>[0,[180,20,60,30][i],x])];
 const choices=[t('父亲完成','Father'),t('父亲补做','Father, late'),t('代父亲完成','Cover for father')];
 const rowTitle=r=>stages[r.s][3][r.j]?.[2]||extra[r.j-stages[r.s][3].length];
 root.innerHTML='<h3>'+t('劳动打卡 · 时间、趟数与参考价值','Work log · Time, trips and estimates')+'</h3><div class="row"><label>'+t('阶段','Stage')+'<select id="phaseLog">'+stages.map((x,i)=>'<option value="'+i+'">'+x[0]+'</option>').join('')+'</select></label><label>'+t('工作日期（北京）','Work date (Beijing)')+'<input style="width:auto" type="date" id="logDay" value="'+today()+'" max="'+today()+'"></label></div><div id="workstats" class="rule" aria-live="polite"></div><div id="worklist"></div><form id="logform" class="row"><label style="width:100%">'+t('工作项目','Task')+'<select id="taskLog" style="width:100%;min-width:0"></select></label><label>'+t('完成方式','Completed by')+'<select id="logWho">'+choices.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></label><label>'+t('实际分钟','Minutes worked')+'<input id="actual" type="number" min="1" max="1440" required></label><button class="on" type="submit">'+t('完成一次打卡','Log one completion')+'</button></form><p class="sub" id="lognotice"></p><details><summary>'+t('全部打卡记录与导出','All entries and export')+'</summary><button id="exportlog">CSV</button><div id="loghistory"></div></details><p class="sub">'+t('周计划从周一开始，日计划按当天。剩余次数不等于拖欠。替班计入覆盖，不算父亲工时。值守和主动劳动分开统计。下面的履约试算独立填写。仅本浏览器保存打卡，清除站点数据会丢失。','Weeks start Monday. Remaining tasks are not necessarily overdue. Cover counts toward targets only. Standby is separate. The accountability scenario below is independent. Logs stay in this browser until site data is cleared.')+'</p>';
const categories=[
 ['亲喂','Breastfeeding','feed'],['瓶喂','Bottle feeding','feed'],['吸奶与储奶','Pumping and storage','pump'],['冲奶、洗奶具','Feed preparation and cleanup','care'],['拍嗝、安抚、哄睡','Burping and settling','care'],['换尿布、洗澡','Changing and bathing','care'],['陪玩与早教','Play and learning','care'],['夜间起身照护','Active night care','care'],['夜间待命','Night standby','standby'],['做饭与辅食','Meals and solids','cook'],['家务、洗衣、清洁','Laundry and cleaning','home'],['取件、代购、送物','Pickup or shopping','run'],['取餐、送餐','Meal delivery','meal'],['接送与外出办事','Drop-offs and errands','trip'],['产检、儿保与接种','Health appointments','trip'],['预约、采购计划与沟通','Scheduling and planning','plan'],['备孕与用药管理','Preconception and medication','plan'],['分娩及手术历时','Labour and delivery','birth'],['产后康复训练','Recovery exercises','recover'],['身体不适影响活动','Activity limited by symptoms','impact'],['其他劳动','Other work','other'],['进食、休息与个人护理','Meals, rest and personal care','self']
];
const nameOf=i=>categories[i][en?1:0];
const tag=r=>categories[r.k][2];
const fmtPrice=n=>n==null?t('未计价','Unpriced'):'¥'+Number(n).toFixed(2);
const noRef=t('缺少可比的男性从业者分项报价，未计价','No comparable male-provider quote used. Unpriced.');
root.insertAdjacentHTML('afterbegin','<h3>'+t('父亲负责家务和育儿 · 母亲照顾自己','Father leads care · Mother prioritises recovery')+'</h3><p class="sub">'+t('母亲按需要进食、睡眠、就医和自我照护，不设考核或罚款。母亲自理不计工时，仅自愿承担少量育儿。除此以外，家务、跑腿、安排预约和照顾孩子全部由父亲负责。亲友或付费人员代劳，均记在父亲责任下，单列工时。','No targets for the mother. Prioritise meals, sleep, health and recovery. Self-care is excluded. The mother may choose limited childcare. All other childcare, domestic work and errands belong to the father. Helpers cover his duties and their time is separate.')+'</p>');
q('workstats').insertAdjacentHTML('beforebegin','<div id="ledger"></div>');
q('ledger').innerHTML=`<form id="entry"><div class="row"><label>${t('承担者','Worker')}<select id="person"><option value="0">${t('母亲 · 自理或少量育儿','Mother · self-care or optional childcare')}</option><option value="1" selected>${t('父亲 · 配送跑腿','Father · deliveries')}</option></select></label><label>${t('劳动内容','Task')}<select id="kind"></select></label><label>${t('开始时间','Start')}<input id="clocked" style="width:auto" type="time" required></label><label>${t('实际分钟','Minutes')}<input id="duration" type="number" min="1" max="1440" required></label><label id="pricebox"><span id="priceunit"></span><input type="number" min="0" step=".01" id="unitprice" placeholder="—"></label><button class="on">${t('记一次','Log entry')}</button></div><p id="estimate" class="price"></p></form>
<div id="duosum" aria-live="polite"></div><div id="recent"></div>

<details><summary>${t('灰字估价依据与记录明细','Grey estimates and complete history')}</summary>
<p class="price">${t('母亲仅按自愿育儿的实际分钟估价，不设最低次数。按一线城市白班育儿月报价6000～9000元的中点7500元，每月26天、每天8小时，折合36.06元/小时。可改为实际报价。此为示意折算，非北京统计均价，未计生理付出。','Only voluntary childcare minutes are priced. No quotas. A sample rate of ¥36.06/h uses the midpoint of a ¥6,000–9,000 monthly range over 26 eight-hour days. This is a proxy, not a Beijing average or a value for physical strain.')} <a href="https://cj.sina.com.cn/articles/view/7879923682/1d5ae17e206801fgl6">${t('报价参考','Rate source')}</a></p>
<p class="price">${t('父亲仅按跑腿和送餐的实际同路线报价估值。没有采用其他男性从业者的分项报价，不代表没有男性从业者。两人计价范围不同，不用金额比较贡献。未计价不等于零。','Only comparable delivery quotes are used for fathers. No other male-provider rates are assumed. Different scopes make totals unsuitable for comparing contributions. Unpriced work still counts.')}</p><div id="allLabour"></div></details>
<h3>${t('父亲任务完成进度','Father’s task progress')}</h3><small>${t('配送跑腿填在上面，其他工作在这里记录，不重复登记。','Log deliveries above and other work here. Do not double count.')}</small>`;
const each=()=>db.entries||[];
const BJtime=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit'}).format(new Date());
q('clocked').value=BJtime();
function fillTypes(){
 q('kind').innerHTML=categories.map((c,i)=>(q('person').value==='0'?['feed','pump','care','self','birth','recover','impact'].includes(c[2]):['run','meal'].includes(c[2]))?'<option value="'+i+'">'+nameOf(i)+'</option>':'').join('');setRate()
}
function setRate(){
 const kind=tag({k:+q('kind').value}),per=['run','meal'].includes(kind);
 q('pricebox').hidden=['birth','impact','standby','self','recover'].includes(kind);
 q('pricebox').style.display=q('pricebox').hidden?'none':'grid';
 q('priceunit').textContent=per?t('同路线平台报价 ¥/趟','Delivery quote ¥/trip'):t('参考 ¥/小时','Rate ¥/hour');
 q('unitprice').value=({feed:36.06,pump:36.06,care:36.06,run:15,meal:6})[kind]??0;
 q('duration').value=({run:19,meal:15,trip:180,standby:60,feed:20,pump:20})[kind]||30;preview()
}
function estimate(){
 const rate=q('unitprice').value;
 return Number(rate)<=0||q('pricebox').hidden?null:Math.round(100*Number(rate)*(['run','meal'].includes(tag({k:+q('kind').value}))?1:Number(q('duration').value)/60))/100
}
function preview(){
 const kind=tag({k:+q('kind').value});
 q('estimate').textContent=(['run','meal'].includes(kind)?t('跑腿15元、配送6元为预算占位，按同路线实际报价改。不含商品价。','Sample ¥15 errand and ¥6 delivery. Replace with a live quote. '):t('替代服务时间参考，非共同实际开支。','Service proxy, not actual spending. '))+(q('duration').value?fmtPrice(estimate()):'')
}
q('person').onchange=fillTypes;q('kind').onchange=setRate;q('duration').oninput=preview;q('unitprice').oninput=preview;
fillTypes();
const holder=document.createElement('details');
holder.innerHTML='<summary>'+t('按需记录 · 母亲自理、少量育儿或父亲配送跑腿','Optional records · maternal self-care, childcare or father’s errands')+'</summary>';
q('entry').before(holder);holder.append(q('entry'));
const defaults={reservePlan:250000,reserveUsed:0,gest:40,recoverDays:42};
const phys=Object.keys(defaults);
root.insertAdjacentHTML('afterbegin',`<div id="reservePanel"><h3>${t('母亲身体损伤代偿 · 双方约定','Maternal compensation · planning scenario')}</h3>
<div class="row"><label>${t('应急储备基准 ¥','Reserve ¥')}<input id="reservePlan" type="number" min="0"></label><label>${t('已动用金额 ¥','Drawn down ¥')}<input id="reserveUsed" type="number" min="0"></label><label>${t('妊娠周数示例','Example weeks')}<input id="gest" type="number" min="0" max="45"></label><label>${t('恢复观察天数示例','Review days')}<input id="recoverDays" type="number" min="0"></label></div>
<div class="row" style="margin:12px 0">${[100000,200000,250000,300000].map(v=>'<button data-reserve="'+v+'">'+money(v)+'</button>').join('')}</div>
<div class="grid" id="reserveResult" aria-live="polite"></div>
<p class="price">${t('预留款扣除已用部分，余额最低为零。另加15万元身体损伤代偿。文章给出的10万元为最低储备示例，20万至30万元为较稳妥缓冲，默认取区间中点。未动用资金不等于实际节省的医疗费；并发症不归责于母亲。此处独立试算，不计入门诊、劳动或罚款，不建议在风险期内提前动用。','Unused reserve, floored at zero, plus ¥150,000 set by the parents. The source suggests ¥100,000 minimum or ¥200,000–300,000 as a buffer. The midpoint is a scenario, not observed savings. Complications are never the mother’s fault. Keep emergency funds available. This figure is separate from costs and work logs.')} <a target="_blank" rel="noopener" href="https://www.bilibili.com/opus/1278905827597484050">${t('原文《攒多少年薪才敢躺产床》','Original article')}</a></p></div>`);
function calcFund(){
 const available=Math.max(0,val('reservePlan')-val('reserveUsed'));
 q('reserveResult').innerHTML=[[t('风险储备余额','Unused reserve'),available],[t('身体损伤代偿','Physical burden'),150000],[t('母亲代偿合计','Total for mother'),available+150000]].map(([a,v])=>'<div>'+a+'<b class="num">'+money(v)+'</b></div>').join('');
}

for(const id of phys){q(id).value=db[id]||defaults[id];q(id).oninput=()=>{if(q(id).checkValidity()){db[id]=q(id).value;calcFund();save()}}}
calcFund();
q('reservePanel').onclick=e=>{if(e.target.dataset.reserve){q('reservePlan').value=e.target.dataset.reserve;q('reservePlan').oninput()}};
q('entry').onsubmit=e=>{
 e.preventDefault();const d=q('logDay').value;
 if(!d||d>today()){q('estimate').textContent=t('请核对日期','Check date');return}
 const r={d,s:db.stage,k:+q('kind').value,m:+q('duration').value,p:+q('person').value,time:q('clocked').value,amount:estimate()};
 (db.entries??=[]).push(r);save();render();q('clocked').value=BJtime();
 q('estimate').textContent=ok?t('已保存','Saved')+' · '+nameOf(r.k)+' '+r.m+' min · '+fmtPrice(r.amount):t('未保存至磁盘，请导出','Storage unavailable. Export now.')
};
q('ledger').onclick=e=>{let j=e.target.dataset.removeEntry;if(j!=null&&confirm(t('撤销这条记录？','Undo entry?'))){db.entries.splice(+j,1);save();render()}};
function ledger(start,end){
 const rows=each().map((r,i)=>({...r,i})).reverse();
 const active=r=>r.p===1||['feed','pump','care'].includes(tag(r));
 const period=r=>r.s===db.stage&&r.d>=start&&r.d<=end;
 const parent=p=>p?t('父亲','Father'):t('母亲 · 自愿育儿','Mother · voluntary care');
 const sumM=a=>a.reduce((v,r)=>v+r.m,0);
 const countRuns=r=>['run','meal','trip'].includes(tag(r));
 const card=p=>{
 if(!p){const all=rows.filter(r=>!r.p&&active(r)),now=all.filter(period),feeds=now.filter(r=>tag(r)==='feed');return '<div><b>'+parent(0)+'</b><strong class=num>'+sumM(now)+' min</strong>'+t('喂奶 ','Feeds ')+feeds.length+' / '+sumM(feeds)+' min<p class=price>'+t('本期参考 ','Period ')+(now.length?fmtPrice(now.reduce((v,r)=>v+r.amount,0)):t('无记录','No entries'))+'</p><small>'+t('累计育儿 ','Total care ')+sumM(all)+' min · '+fmtPrice(all.length?all.reduce((v,r)=>v+r.amount,0):null)+'</small></div>'};const a=rows.filter(r=>r.p===p&&active(r)),b=a.filter(period),f=p?db.rows.filter(r=>r.w!==2):[],oldRun=r=>[0,1].includes(r.j-stages[r.s][3].length),amount=a.filter(r=>r.amount!=null);
 const met=x=>x.length?fmtPrice(x.reduce((v,r)=>v+r.amount,0)):t('尚未计价','Unpriced');
 return '<div><b>'+parent(p)+'</b><strong class="num">'+(sumM(b.filter(active))+sumM(f.filter(r=>period(r)&&!r.n)))+' min</strong>'+t('本期跑腿及就医 ','Trips this period ')+(b.filter(countRuns).length+f.filter(r=>period(r)&&oldRun(r)).length)+(p?'':t(' · 喂奶 ',' · Feeds ')+b.filter(r=>tag(r)==='feed').length)+'<p class="price">'+t('本期参考 ','Period ')+met(amount.filter(period))+'</p><small>'+t('全部主动分钟 ','All active min ')+(sumM(a.filter(active))+sumM(f.filter(r=>!r.n)))+t(' · 总趟数 ',' · Trips ')+(a.filter(countRuns).length+f.filter(oldRun).length)+(p?'':t(' · 总喂奶次数 ',' · Feeds ')+a.filter(r=>tag(r)==='feed').length+' / '+sumM(a.filter(r=>tag(r)==='feed'))+' min')+'<br>'+t('累计参考 ','All estimates ')+met(amount)+'</small></div>'
 };
 const coverRows=db.rows.filter(r=>r.w===2&&period(r)),fatherRows=db.rows.filter(r=>r.w!==2&&period(r));
 const assigned='<div class="call">'+t('本期父亲责任 · 亲自主动劳动 ','Father’s responsibility · own active work ')+(sumM(fatherRows.filter(r=>!r.n))+sumM(rows.filter(r=>period(r)&&r.p===1)))+' min · '+t('他人代劳 ','covered by others ')+coverRows.length+t('次，主动劳动 ',' times, active ')+sumM(coverRows.filter(r=>!r.n))+t('分钟，代值守 ',' min, standby ')+sumM(coverRows.filter(r=>r.n))+' min</div>';
 q('duosum').innerHTML=assigned+'<b>'+start+' — '+end+'</b><div class="grid">'+card(1)+card(0)+'</div><p class="price">'+t('母亲累计分钟：分娩 / 活动受限 / 待命　','Mother, minutes: birth / limitations / standby ')+['birth','impact','standby'].map(k=>sumM(rows.filter(r=>tag(r)===k&&!r.p))).join(' / ')+'</p>';
 const line=r=>'<p>'+r.d+' '+r.time+' · '+(r.p?parent(1):t('母亲','Mother'))+' · '+nameOf(r.k)+' · '+r.m+' min　<span class="price">'+fmtPrice(active(r)?r.amount:null)+'</span> <button data-remove-entry="'+r.i+'">'+t('撤销','Undo')+'</button></p>';
 q('recent').innerHTML=rows.filter(period).slice(0,3).map(line).join('');
 q('allLabour').innerHTML=rows.map(line).join('');
}

 function save(){db.stamp=Date.now();try{localStorage.setItem(key,JSON.stringify(db));ok=true}catch{ok=false}}
 function render(reset=false){
 const s=db.stage,day=q('logDay').value||today(),daily=['日','day'].includes(stages[s][2]);
 const start=daily?day:date(day,-((new Date(day).getUTCDay()+6)%7)),end=date(start,daily?0:6);
 ledger(start,end);const rows=db.rows.filter(r=>r.s===s&&r.d>=start&&r.d<=end);
 const sumMins=a=>a.reduce((v,r)=>v+r.m,0);const add=each().filter(r=>r.p===1);const sum=(a,night=false)=>a.reduce((v,r)=>v+(r.w!==2&&r.n===night?r.m:0),0);
 const hx=n=>Math.floor(n/60)+'h '+n%60+'m';
 let total=0,left=0;
 q('phaseLog').value=s;
 if(!q('fatherPlan'))q('workstats').insertAdjacentHTML('beforebegin','<div id="fatherPlan" class="call"></div>');
 const batches=[2,3,3,4,4,1,1,1,4,4,4][s],night=[0,0,0,0,0,0,4,4,18,15,8][s],active=stages[s][3].reduce((v,[n,m])=>v+n*m,0);
 q('fatherPlan').textContent=t('父亲计划 · 每','Father plan per ')+stages[s][2]+t(' 主动劳动 ',' · Active ')+hx(active)+t('，夜间值守 ',' · Standby ')+night+t('小时，另预留跑腿 ',' h · Extra errands ')+batches+t('趟，每趟19分钟。计划为排班示例，已含在任务里的跑腿不再重复打卡。',' × 19 min. Illustrative. Do not count errands twice.');

 if(reset){q('taskLog').innerHTML=tasks().map(([n,m,x],j)=>'<option value="'+j+'">'+x+'</option>').join('');q('actual').value=tasks()[0][1]}
 q('worklist').innerHTML=stages[s][3].map(([n,m,x],j)=>{
 const c=rows.filter(r=>r.j===j).length;total+=n;left+=Math.max(0,n-c);
 return '<div style="margin:12px 0"><button type="button" data-task="'+j+'">'+t('选取','Select')+'</button> '+x+' · '+c+'/'+n+' <small>('+m+' min) · '+noRef+'</small><progress style="display:block;width:100%;height:8px;accent-color:#197565" max="'+n+'" value="'+c+'"></progress></div>'
 }).join('');
 q('workstats').innerHTML='<p class=price>'+noRef+'</p><b>'+start+(daily?'':' — '+end)+'</b><div class="grid"><div>'+t('计划覆盖','Coverage')+'<b class="num">'+(total-left)+' / '+total+'</b>'+t('剩余 ','Remaining ')+left+'</div><div>'+t('本期父亲主动工时','Father this period')+'<b class="num">'+hx(sum(rows)+sumMins(add.filter(r=>r.s===s&&r.d>=start&&r.d<=end)))+'</b>'+t('值守 ','Standby ')+hx(sum(rows,true))+'</div><div>'+t('跨阶段累计主动工时','All active time')+'<b class="num">'+hx(sum(db.rows)+sumMins(add))+'</b>'+t('值守 ','Standby ')+hx(sum(db.rows,true))+'</div></div>';
 q('loghistory').innerHTML=db.rows.map((r,i)=>'<p>'+r.d+' · '+stages[r.s][0]+' · '+rowTitle(r)+' · '+choices[r.w]+' · '+r.m+ ' min <span class="price">'+(r.w===2?t('代父亲完成','Cover for father'):r.j===stages[r.s][3].length+1?t('旧记录未报价','No quote'):noRef)+'</span> <button data-undo="'+i+'">'+t('撤销','Undo')+'</button></p>').reverse().join('');
 q('lognotice').textContent=ok?t('每次提交记一条，可在下方记录中撤销。','One entry per submission. Undo in the history below.'):t('无法保存，请立即导出。','Storage unavailable. Export now.');
 }
 root.oninput=e=>e.stopPropagation();
 q('phaseLog').onchange=e=>{db.stage=+e.target.value;save();render(true)};
 q('logDay').onchange=()=>render();
 q('taskLog').onchange=()=>{if(+q('taskLog').value===stages[db.stage][3].length+1){holder.open=true;q('person').value=1;fillTypes();q('duration').focus();q('taskLog').value=0}q('actual').value=tasks()[+q('taskLog').value][1]};
 root.onclick=e=>{let a=e.target.dataset;if(a.task!=null){q('taskLog').value=a.task;q('taskLog').onchange();q('actual').focus();q('actual').select()}if(a.undo!=null&&confirm(t('撤销这条记录？','Undo this entry?'))){const [gone]=db.rows.splice(+a.undo,1);save();render();if(ok&&gone.proof)window.removeProof(gone.proof)}};
 q('logform').onsubmit=e=>{e.preventDefault();const d=q('logDay').value,j=+q('taskLog').value;
 if(!d||d>today()){q('lognotice').textContent=t('请选择今天或以前的日期','Select today or an earlier day');return}
 db.rows.push({proof:window.pendingProof||null,s:db.stage,d,j,w:+q('logWho').value,m:+q('actual').value,n:j===stages[db.stage][3].length+2});save();render();if(ok)q('lognotice').textContent=t('已保存 · ','Saved · ')+d+' · '+q('actual').value+' min'};
 q('exportlog').onclick=()=>{const csv=[['Date','Stage','Task','Worker','Minutes','Standby','Time','Reference CNY'],...each().map(r=>[r.d,stages[r.s][0],nameOf(r.k),r.p?'Father':'Mother',r.m,tag(r)==='standby',r.time,r.p||['feed','pump','care'].includes(tag(r))?r.amount??'':'']),...db.rows.map(r=>[r.d,stages[r.s][0],rowTitle(r),choices[r.w],r.m,r.n,'',''])].map(a=>a.map(x=>JSON.stringify(String(x))).join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='work-log.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 render(true);
 return {get:()=>db,finishPlan:r=>{db.rows.push(r);save();render();if(!ok)alert(t('打卡未存入浏览器','Entry not saved locally'))},restore:x=>{if(x&&x.stamp>=db.stamp){db=x;save()}for(const id of phys)q(id).value=db[id]||defaults[id];calcFund();render(true)}};
})();
