(()=>{
const t=(a,b)=>document.documentElement.lang==='en'?b:a,$=id=>document.getElementById(id),main=document.querySelector('main'),desk=$('desk'),cols=desk.querySelector('.columns'),daily=$('daily'),nav=document.querySelector('nav');
const center=document.createElement('div');center.id='center';daily.before(center);
const top=document.createElement('div');top.id='tabs';cols.before(top);
const nodes=[...main.children],pages=[daily,$('bills'),$('duty')];center.append(...pages,main);
mastTitle();function mastTitle(){desk.querySelector('h1').textContent=t('双职工双亲 · 父亲的工作安排、打卡计划与惩罚措施','Two working parents · Father’s work plan, check-ins and penalties')}nodes[0].remove();nodes.at(-1).remove();
let group;
for(const node of nodes.slice(1,-1)){
 if(node.tagName==='SECTION'&&!node.id){group.append(node);continue}
 group=document.createElement('article');main.append(group);group.append(node);pages.push(group);
}
nodes.at(-2).id='sources';
for(const a of nav.querySelectorAll('a:not(#langSwitch)'))top.append(a);
const links=(id,label)=>{let a=document.createElement('a');a.href='#'+id;a.textContent=label;top.append(a)};
links('daily',t('每日打卡','Daily'));links('journey',t('阶段总览','Overview'));links('kit',t('宝宝采购','Baby list'));links('sources',t('出处','Sources'));
const mast=desk.querySelector('.mast');mast.append($('langSwitch'));nav.remove();
mast.querySelector('small').textContent=t('北京 · 华严北里　/　劳动供养比假设 1∶1.1　/　双亲每次同行','BEIJING · HUAYAN BEILI / ASSUMED 1:1.1 / BOTH ATTEND');
function show(id,scroll=true){
 if(id==='desk'||!id)id='daily';
 const el=$(id),page=pages.find(p=>p.contains(el));if(!page)return;
 for(const p of pages)p.hidden=p!==page;
 main.hidden=page.parentNode!==main;
 for(const a of desk.querySelectorAll('#tabs a,.mast a[href^="#"]'))a.classList.toggle('active',page.contains($(a.hash.slice(1))));
 for(let x=el.parentElement;x&&x!==center;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;
 if(scroll)el.scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(a)show(a.hash.slice(1));
 const b=e.target.closest('button');if(!b)return;
 if(b.closest('#rail')){show('daily',false);history.replaceState(null,'','#daily')}
 if(b.id==='openWork')show('work',false);
 if(b.id==='openBuy')show('shoppingPlan',false);
 if(b.id==='openVisit')show($('openWork').dataset.stage<5?'preg':'shots',false);
},true);
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));
const kit=document.createElement('div');kit.id='kit';kit.className='pane';center.append(kit);pages.push(kit);
const items=[
[0,'婴儿黑白追视卡','Contrast cards',1,19],[0,'婴儿棉柔巾','Dry wipes',2,15],[0,'新生儿纸尿裤 NB','NB nappies',1,79],
[3,'婴儿一体式实心牙胶玩具','Solid teething toy',1,35],[4,'婴儿实心硅胶磨牙棒 非食品 防吞','Solid teething stick (non-food)',1,29],
[5,'辅食研磨盆','Mashing bowl',1,39],[5,'婴儿吸盘辅食碗','Suction bowl',2,25],[5,'婴儿软头勺','Soft spoon',2,12],[5,'婴儿防水围兜','Bib',2,15],[5,'婴儿餐椅 安全带','High chair',1,299],
[6,'婴儿强化铁米粉','Iron-fortified cereal',1,48],[6,'婴儿敞口杯','Open cup',1,25],[6,'辅食分装冷冻盒','Freezer trays',1,32],
[8,'宝宝分格餐盘','Divided plate',1,39],[10,'婴儿自主进食短柄勺','Training spoon',1,18],[12,'儿童餐叉圆头','Rounded fork',1,16],[18,'儿童户外水杯','Water bottle',1,42],[24,'儿童训练筷','Training chopsticks',1,19],[30,'幼儿园姓名贴','Name labels',1,15]];
const foods=t(['约满6个月且具备进食准备后再开始。备餐具、确认能坐稳并控制头颈。','约6–8个月 · 强化铁米粉、熟肉泥、南瓜泥、熟软果泥，从少量开始。','9–11个月 · 软粥、碎肉、去刺鱼碎、软菜碎，按能力调整粗细。','12–36个月 · 软饭、蛋、豆腐、肉鱼、蔬果，按咀嚼能力切小煮软。'],['Wait for readiness around six months, including steady head control and supported sitting.','6–8 mo · fortified cereal, cooked meat purée, pumpkin and soft fruit. Start small.','9–11 mo · soft porridge, minced meat, boneless fish and soft chopped vegetables.','12–36 mo · soft rice, eggs, tofu, meat, fish, fruit and vegetables. Adapt texture.']);
kit.innerHTML='<h3>'+t('辅食与成长用品 · 0–36 月','Feeding & play · 0–36 mo')+'</h3><p>'+foods.join('</p><p>')+'</p><p>'+t('坐直进食，全程看护。牙胶二选一，按适用月龄选整件无小零件款，破损即弃，不用硬饼干磨牙。追视卡由成人手持。下列为首次采购预算，单价为示例，京东链接为搜索。','Supervise upright meals. Pick one intact age-rated solid teether, no loose parts or hard biscuits. Adult holds cards. Sample first purchases, JD search links.')+'</p><b id="kitSum"></b>';
let list=[];
items.forEach(([m,zh,en,n,v],i)=>{
 const line=document.createElement('div');line.className='supply';
 line.innerHTML='<span>'+m+t(' 月 ',' mo ')+'<a target="_blank" rel="noopener noreferrer" href="https://search.jd.com/Search?keyword='+encodeURIComponent(zh)+'">'+t(zh,en)+' ↗ JD</a></span><label>'+t('数量','Qty')+'<input type="number" min="0" value="'+(i===4?0:n)+'"></label><label>'+t('单价','Price')+'<input type="number" min="0" step=".01" value="'+v+'"></label><b></b>';kit.append(line);list.push(line);
});
kit.insertAdjacentHTML('beforeend','<a href="https://www.cdc.gov/infant-toddler-nutrition/vitamins-minerals/iron.html">CDC · Iron</a> / <a href="https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html">CDC · Choking</a> / <a href="https://www.fda.gov/consumers/consumer-updates/safely-soothing-teething-pain-and-sensory-needs-babies-and-older-children">FDA · Teething</a>');
const preview=document.createElement('div');$('shelf').before(preview);
function update(){
 const m=+$('openWork').dataset.month;let total=0,part=0;
 preview.innerHTML='<a href="#kit">'+t('宝宝采购与辅食清单 →','Baby supplies & foods →')+'</a>';
 list.forEach((line,i)=>{const [n,p]=line.querySelectorAll('input'),cost=Math.round(Math.max(0,+n.value)*Math.max(0,+p.value)*100)/100;total+=cost;line.lastChild.textContent='¥'+cost.toFixed(2);const now=items[i][0]===m;line.classList.toggle('now',now);if(now){part+=cost;preview.append(line.firstChild.cloneNode(true))}});
 $('kitSum').textContent=t('全部预算 ','Total ')+'¥'+total.toFixed(2)+t(' · 当前节点新增 ',' · New this stage ')+'¥'+part.toFixed(2);
 preview.append(document.createElement('small'));preview.lastChild.textContent=m<0?t('出生起按月查看','From birth onwards'):foods[m<6?0:m<9?1:m<12?2:3]+' · ¥'+part.toFixed(2)
}
kit.oninput=update;new MutationObserver(update).observe($('moment'),{childList:true});update();
const stats=document.createElement('div');stats.id='budget';stats.className='pane';center.append(stats);pages.push(stats);links('budget',t('工资与住房','Pay & housing'));
stats.innerHTML=`<h3>${t('北京 · 工资、消费与女方住房','Beijing · wages, spending and mother’s home')}</h3>
<p>${t('1∶1.1 是情景假设，未查到近两年可核验的全国劳动供养率。以下指标分别列示。','1:1.1 is an assumption. No verified recent national wage support ratio was found.')}</p>
<p><a href="https://rsj.beijing.gov.cn/bm/ywml/202007/t20200717_1950961.html">${t('北京人社局 · 2026 年更新','Beijing HRSS · updated 2026')}</a> · ${t('2025 全口径城镇单位就业人员年均工资 ¥145,391，月均 ¥12,116。该口径仅用于核定社保缴费基数上下限。','2025 urban employment wage ¥145,391/year, ¥12,116/month. For social insurance contribution limits only.')}</p>
<p><a href="https://tjj.beijing.gov.cn/tjsj_31433/sjjd_31444/202601/t20260121_4452019.html">${t('国家统计局北京调查总队 · 2026','NBS Beijing · 2026')}</a> · ${t('2025 北京居民人均年消费 ¥50,667，折月 ¥4,222.25，已含居住类消费，不重复加房租。','2025 spending ¥50,667 per person/year or ¥4,222.25/month including housing.')}</p>
<p><a href="https://www.cih-index.com/data/index/city/beijing.html">${t("中指研究院 · 2026 年 11 月北京住宅样本","China Index Academy · Beijing, Nov 2026")}</a> · ${t("全市样本均租 ¥80/㎡·月，中位数 ¥76，行业调查。","Industry sample mean ¥80/m²/month, median ¥76.")}</p>
<p><a href="https://zjw.beijing.gov.cn/bjjs/zwgk46/ywtz/qt72/743957363/index.shtml">${t('北京住建委转发行业协会 · 2025年12月','Beijing housing authority · Dec 2025')}</a> · ${t('2024 成交年度，华严北里小区二居整租样本年均 ¥111.56/㎡·月，非实时估价。女方个人所有、自住，实际租金 ¥0。','2024 annual sample, Huayan Beili two-bedroom ¥111.56/m²/month. Mother owns and occupies it, rent paid ¥0.')}</p>
${t(['面积 ㎡','租金参考 ¥/㎡','父亲月总收入示例','母亲月总收入示例'],['Area m²','Reference ¥/m²','Father gross example','Mother gross example']).map((v,i)=>'<label>'+v+'<input id="num'+i+'" type="number" min="0" step="any" value="'+[70,111.56,12000,12000][i]+'"></label>').join('')}
<output id="totals"></output><a href="#duty">${t('核算持续照护费用 →','Ongoing care budget →')}</a>`;
function calc(){const [a,r,f,m]=[0,1,2,3].map(i=>Math.max(0,+$('num'+i).value));$('totals').textContent=t('月合计税前 ','Combined gross/month ')+'¥'+(f+m)+t(' · 住房使用参考/月 ',' · Housing/month ')+'¥'+(a*r).toFixed(2)+t(' · 同面积全市均租参考 ',' · City comparison ')+'¥'+(a*80).toFixed(2)}
stats.oninput=calc;calc();
const duty=$('duty');
const stages=t(['备孕及孕期','出生首月 · 月嫂','满月到返岗 · 育儿嫂','返岗到入园 · 育儿嫂','入园后 · 接送与假期','入学及以后 · 持续复核'],['Planning & pregnancy','First month · maternity care','Before return · nanny','Return to nursery · nanny','Nursery · pickups & holidays','School and beyond · ongoing review']);
const input=(id,label,v)=>'<label>'+label+'<input id="'+id+'" type="number" min="0" step="any" value="'+v+'"></label>';
duty.innerHTML=`<h3>${t('05　持续履责 · 父亲排班与购买照护','05　Ongoing care · father’s rota and paid cover')}</h3>
<p>${t('父亲从备孕起参与安排，双亲每次就医同行。孩子由母亲直接抚养的安排不减少父亲在本计划中的责任。母亲优先保证休息、上班、通勤、培训、出差、科研和晋升答辩。关系或住址变化不取消任务。','Plan from preconception and attend visits together. Maternal direct care does not reduce the father’s role here. Protect rest, commuting, work, training, travel, research and promotion reviews. Changes of relationship or residence do not cancel tasks.')}</p>
<p>${t('父亲亲自到岗，或提前出资落实合格人员。未订到、临时取消或付不起的班由父亲补上。无法安全履行时立即落实备用人选。不得默认母亲请假、辞职或放弃晋升。','Father covers personally or funds qualified help in advance. He fills unbooked, cancelled or unaffordable shifts. Arrange safe backup immediately when needed. Never assume the mother takes leave, resigns or misses promotion.')}</p>
<div class="row"><label>${t('排班月份','Month')}<input type="month" id="dm" value="${todayBJ().slice(0,7)}"></label><label>${t('阶段','Stage')}<select id="ds">${stages.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select></label></div>
<p id="dnote"></p><div id="drows"></div>
<details><summary>${t('基础费用、附加支出与单价','Basic costs, extras & rates')}</summary><div class="row" id="dfees"></div></details>
<output id="dout"></output><p id="dsave"></p>
<p>${t('每周日确认未来两周的班次、联系人、交通及备用人选。父亲每月5日前落实当月费用，月底凭票核实、补差。孩子日常费用、购买照护和个人工时分开记。补班不能抵扣基本费用。','Confirm the next two weeks of shifts, contacts, transport and backups each Sunday. Father funds by the 5th and reconcile receipts monthly. Track child expenses, paid care and personal hours separately. Time does not offset basic costs.')}</p>
<p>${t('这里只排班，不自动记支出。已包含在套餐内的夜班填入“已含”，勿重复收费。夜间为在岗覆盖，不等于连续主动劳动。服务按多人轮班估算，须安排休息。','Planning only. Mark bundled nights as included to prevent double charging. Overnight availability is not continuous active work. Allow for multiple carers and rest periods.')}</p>
<a href="#bills">${t('凭票记账 →','Record expenses →')}</a> · <a href="#daily">${t('实际工作打卡 →','Log actual work →')}</a>
<p>${t('三岁后延续接送、病假、假期、教育和医疗安排，按月复核。以上为协商计划，备孕和性行为不构成签约，亦不代表同意未来的性行为。预算不等于法院裁判金额。','Continue pickups, illness, holidays, education and health care after age three. Review monthly. This proposed plan is not signed by planning pregnancy or having sex. It implies no future sexual consent. Estimates are not court awards.')}</p>
<a href="https://www.daojia.com/bj/jiazheng-baike/969/">${t('北京月嫂商业报价参考 · 2026','Beijing commercial reference · 2026')}</a> · <a href="https://www.court.gov.cn/zixun/xiangqing/452771.html">${t('最高法 · 2025 解释（二）','SPC · 2025')}</a> · <a href="https://www.court.gov.cn/zixun/xiangqing/495081.html">${t('最高法 · 2026 未成年人案件指引','SPC · 2026 child guidance')}</a>`;
const dval=id=>Math.max(0,Number($(id).value)||0),cash=x=>'¥'+x.toFixed(2);
let dk,blocks;
function loadDuty(){
 const s=+$('ds').value,month=$('dm').value;if(!month)return;
 dk='rwp-duty-v1:'+month+':'+s;
 const [y,m]=month.split('-').map(Number),days=new Date(y,m,0).getDate();
 const title=t(['白天 08–18','白班轮休替补','傍晚 18–22','夜间 22–08','额外家务、采购与送餐','病假、差旅或晋升额外支援'],['Day 08–18','Day relief','Evening 18–22','Night 22–08','Extra chores & errands','Illness, travel or review support']);
 const bundle=s>0&&s<4;
 const hrs=s===0?[0,0,0,0,days*2,8]:[bundle?260:s===4?days*10-22*8:days*10-22*7,bundle?(days-26)*10:0,days*4,days*10,days,8];
 blocks=hrs.map((h,i)=>({h,i})).filter(x=>x.h);
 $('dnote').textContent=t('金额和排班均为示例。月嫂套餐参考商业报价，其他费率须按合同调整。填小时数。只填已确认的覆盖，父亲亲自排班与已购服务不可重叠。','Illustrative costs. Maternity package based on a commercial quote. Adjust other rates to contract. Only enter confirmed, non-overlapping coverage.')+(bundle?t(' 首26天白班按整包计，部分购买按小时另算。',' First 26 day shifts priced as a package. Partial bookings use hourly rates.'):s>=4?t(' 已扣除22个上学日，放假时补回白班。',' Assumes 22 school days. Restore hours during holidays.'):'');
 $('drows').innerHTML=blocks.map(({h,i})=>'<div class="shift"><b>'+title[i]+'</b><div class="row">'+input('need'+i,t('需求 h','Need h'),h)+input('buy'+i,t('已购 h','Booked h'),0)+(i===3&&bundle?input('inc3',t('套餐另含 h','Bundled h'),0):'')+input('own'+i,t('父亲已排 h','Father h'),0)+input('rate'+i,t('散班 ¥/h','Rate ¥/h'),[50,55,55,40,45,60][i])+'</div><strong id="gap'+i+'"></strong></div>').join('');
 const fee=t(['26天白班套餐 ¥','孩子食品与耗材','基础教育与医疗','已购服务食宿交通','中介、保险与节假日附加'],['26-day package ¥','Food & supplies','Education & health','Meals, room & travel','Agency, insurance & holiday extras']);
 $('dfees').innerHTML=fee.map((v,i)=>!i&&!bundle?'':input('df'+i,v,[s===1?12800:8500,s?1800:0,s?1200:0,0,0][i])).join('');
 try{const saved=JSON.parse(localStorage.getItem(dk)||'{}');for(const x of duty.querySelectorAll('input[type=number]'))if(saved[x.id]!=null)x.value=saved[x.id]}catch{}
 computeDuty();
}
function computeDuty(){
 let full=0,paid=0,missing=0,own=0,book=0;
 const pack=$('df0')?dval('df0'):0;
 for(const {i} of blocks){
 const n=dval('need'+i),b=Math.min(n,dval('buy'+i)),inc=i===3&&$('inc3')&&dval('buy0')>=260?Math.min(n-b,dval('inc3')):0,o=Math.min(n-b-inc,dval('own'+i)),g=n-b-inc-o,rate=dval('rate'+i);
 const price=h=>i===0&&pack&&h>=260?pack+(h-260)*rate:h*rate;
 full+=price(n-inc);paid+=price(b);book+=b+inc;missing+=g;own+=o;
 $('gap'+i).textContent=t('全购 ','Full ')+cash(price(n-inc))+t(' · 已购 ',' · Booked ')+cash(price(b))+t(' · 父亲待补 ',' · Father to fill ')+g.toFixed(1)+' h'+(b<dval('buy'+i)||o<dval('own'+i)||(i===3&&$('inc3')&&inc<dval('inc3'))?t('（超额或未落实套餐的时数未计入）',' (excess or unconfirmed bundle excluded)'):'');
 }
 const base=dval('df1')+dval('df2'),extras=dval('df3')+dval('df4');
 $('dout').textContent=t('基本支出 ','Basic costs ')+cash(base)+t(' + 全部外购 ',' + all shifts ')+cash(full)+t(' + 附加 ',' + extras ')+cash(extras)+t(' = 全购月预算 ',' = full monthly budget ')+cash(base+full+extras)+t('。按现有预订需付 ',' · Current commitments ')+cash(base+paid+extras)+t('。已购覆盖 ',' · Paid cover ')+book.toFixed(1)+' h'+t('，父亲已排 ',' · Father scheduled ')+own.toFixed(1)+' h'+t('，尚需父亲补排 ',' · Father still to schedule ')+missing.toFixed(1)+' h'+(missing?t('。尚未落实。待补时数是岗位缺口，不能由一人连续值守。父亲须安排轮换与备用人员。',' · Unfilled coverage, not continuous hours for one person. Arrange shifts and backup.'):t('。时数已排，仍须核对实际到岗。',' · Check actual attendance.'));
 try{localStorage.setItem(dk,JSON.stringify(Object.fromEntries([...duty.querySelectorAll('input[type=number]')].map(x=>[x.id,x.value]))));$('dsave').textContent=t('仅本浏览器按月份和阶段保存。每月只选一种方案计入预算。阶段切换不会删除原记录。','Saved locally by month and stage. Use one scenario per month.')}catch{$('dsave').textContent=t('无法保存','Not saved')}
}
$('ds').value=1;$('ds').onchange=$('dm').onchange=loadDuty;duty.oninput=e=>{if(e.target.type==='number')computeDuty()};loadDuty();
daily.insertAdjacentHTML('beforeend','<a href="#duty">'+t('持续履责 · 核对班次和费用 →','Review ongoing shifts & costs →')+'</a>');


show(location.hash.slice(1),!!location.hash);$('langSwitch').href+=location.hash;window.addEventListener('hashchange',()=>{$('langSwitch').hash=location.hash});
const box=document.createElement('details');box.id='proof';
box.innerHTML=`<summary>${t('附打卡凭证 · 照片 / 视频 + 地点','Attach photo or video + place')}</summary>
<p>${t('自愿，仅保存在本浏览器。原文件可能含定位，请避免拍摄孩子正脸、门牌和病历。设备清理会丢失。地点是自报或当前设备位置，不能验证拍摄现场。','Optional, local browser only. Originals may contain GPS. Avoid faces, addresses and records. Clearing data removes files. Location is self-reported or current, not verified capture location.')}</p>
<input id="media" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime">
<input id="place" maxlength="100" placeholder="${t('填写地点或点击定位','Enter place or locate')}">
<button type="button" id="locate">${t('获取当前位置','Locate now')}</button><small id="gps"></small>`;
$('quick').before(box);let loc=0;
$('place').oninput=()=>loc++;
$('locate').onclick=()=>{const i=++loc;$('gps').textContent=t('定位中…','Locating…');const fail=()=>{if(i===loc)$('gps').textContent=t('定位不可用，请手填。','Enter manually.')};if(!navigator.geolocation)return fail();navigator.geolocation.getCurrentPosition(({coords:c})=>{if(i===loc){$('place').value=c.latitude.toFixed(4)+', '+c.longitude.toFixed(4);$('gps').textContent='±'+Math.round(c.accuracy)+' m'}},fail,{timeout:10000})};
function dbOp(method,id,value){return new Promise((resolve,reject)=>{const req=indexedDB.open('rwp-private-media',1);req.onupgradeneeded=()=>req.result.createObjectStore('proof');req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction('proof',method==='get'?'readonly':'readwrite'),s=tx.objectStore('proof'),r=method==='put'?s.put(value,id):s[method](id);tx.oncomplete=()=>{db.close();resolve(r.result)};tx.onabort=()=>{db.close();reject(tx.error)}}})}
const records=document.createElement('details');records.innerHTML='<summary>'+t('查看 / 删除带地点的凭证','Review / delete evidence')+'</summary><div></div>';daily.append(records);
const saved=records.lastChild;let urls=[],version=0;
async function review(){const token=++version;urls.forEach(URL.revokeObjectURL);urls=[];saved.replaceChildren();if(!records.open)return;
for(const r of workLog.get().rows.slice().reverse().filter(x=>x.proof)){
 let f;try{f=await dbOp('get',r.proof)}catch{saved.textContent=t('无法读取附件','Storage unavailable');return}if(token!==version)return;if(!f)continue;
 const item=document.createElement('div'),media=document.createElement(f.file.type.startsWith('video')?'video':'img'),del=document.createElement('button');
 item.textContent=r.d+' · '+f.task+' · '+r.m+' min · '+f.place+' · '+new Date(f.time).toLocaleString();media.src=URL.createObjectURL(f.file);urls.push(media.src);media.controls=true;media.style='display:block;max-width:100%;max-height:300px';del.textContent=t('删除凭证','Delete evidence');del.onclick=async()=>{if(confirm(t('仅删除附件和地点？','Delete media and place?'))){try{await dbOp('delete',r.proof);review()}catch{alert(t('删除失败','Delete failed'))}}};item.append(media,del);saved.append(item)}
 if(!saved.children.length)saved.textContent=t('暂无凭证','No evidence')}
records.ontoggle=review;
const submit=$('quick').onsubmit;
$('quick').onsubmit=async e=>{e.preventDefault();const file=$('media').files[0],place=$('place').value.trim(),task=$('qt').selectedOptions[0].text;
if(!file&&!place)return submit(e);
if(!file||!place||!(/^(image\/(jpeg|png|webp)|video\/(mp4|webm|quicktime))$/.test(file.type))||file.size>52428800){box.open=true;$('saved').textContent=t('请同时提供地点和照片或视频（最大50 MB）。','Include a place and photo/video up to 50 MB.');return}
const id=crypto.randomUUID(),button=$('quick').querySelector('button');button.disabled=true;
try{window.pendingProof=id;const before=workLog.get().rows.length;submit(e);window.pendingProof=null;
if(workLog.get().rows.length===before)return;
if(JSON.parse(localStorage.getItem('work-plan-log-v1')).rows.at(-1).proof!==id)throw Error();
await dbOp('put',id,{file,place,task,time:Date.now()});$('media').value=$('place').value=$('gps').textContent='';loc++;$('saved').textContent+=t(' · 附件已存',' · Evidence saved');review()
}catch{$('saved').textContent=t('附件未保存，请核对工时记录，勿重复打卡。','Attachment failed. Check work history before retrying.')}finally{button.disabled=false;window.pendingProof=null}};
window.removeProof=async id=>{try{await dbOp('delete',id);review()}catch{alert(t('附件删除失败','Attachment removal failed'))}};
})();
