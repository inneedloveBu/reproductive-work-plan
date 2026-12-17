function arrangeCare({t,$,top,mast,center,cols,main,pages,daily,kit,show,links}){
const A=(id,label)=>'<a href="#'+id+'">'+label+'</a>',P=x=>'<p>'+x+'</p>',page=(id,title)=>{const x=document.createElement('div');x.id=id;x.className='pane';x.innerHTML='<h3>'+title+'</h3>';pages.push(x);center.append(x);return x};
const phases=t(['备孕','孕期陪诊','入院与分娩','产后与成长'],['Planning','Pregnancy','Birth & hospital','Recovery & growth']);
const ids=['prepare','expect','delivery','together'];
$('use11').closest('label').firstChild.textContent=t('每天用量（克）','Daily grams');
const team=$('team').closest('article'),heading=$('teamtitle').closest('article');team.prepend($('teamtitle'));heading.remove();pages.splice(pages.indexOf(heading),1);
top.replaceChildren();mast.querySelectorAll('a:not(#langSwitch)').forEach(x=>x.remove());
mast.querySelector('h1').textContent=t('从备孕到三岁 · 父亲的照护计划','From planning to three · Father’s care plan');
mast.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 200 105"><path fill="#d4e6b8" d="M12 96Q7 46 55 59Q59 5 115 20Q168 22 163 66Q201 64 193 96Z"/><g stroke="#4e7050" stroke-width="3" stroke-linecap="round"><path fill="#fff7df" d="M46 92Q31 39 79 42Q97 44 107 75Q127 45 151 61Q172 72 157 94Z"/><path fill="#fff7df" d="M51 52Q16 5 41 8Q53 8 65 44Q57 0 76 7Q87 12 78 44M131 59Q121 23 135 29L143 55Q145 21 157 35L153 62"/><path d="M66 66h2M86 63h2M129 75h2M144 75h2M76 72q4 6 8 0M135 80q3 4 5 0" fill="none"/></g><path fill="#bd6c50" d="M110 44C88 32 107 21 111 32C124 20 132 36 110 44"/></svg>');
ids.forEach((id,i)=>links(id,'0'+(i+1)+'　'+phases[i]));
const tools=document.createElement('div');tools.id='toolnav';top.after(tools);
tools.innerHTML=['daily','stock','duty','bills','budget','sources'].map((id,i)=>A(id,t(['每日打卡','采购与取件','持续履责','收支月结','工资住房','资料来源'],['Daily log','Shopping','Coverage','Accounts','Housing & pay','Sources'])[i])).join('');
daily.querySelector('h3').textContent=t('每日工作打卡','Daily work log');
daily.insertAdjacentHTML('afterbegin',A('work',t('工时明细与导出','Work history & export'))+A('team',t('分工与风险','Duties & risks'))+A('penalties',t('履约复盘','Review')));
const pre=page('prepare',t('试孕前六个月 · 一起准备','Six months before trying'));
const months=t([
'提前 6 个月｜整理双方病史、用药、疫苗和既往检查。父亲预约孕前门诊，记录身高和晨重，开始戒烟、停酒。','提前 5 个月｜按医嘱处理慢性病、口腔问题及职业暴露。每周固定一天晨起如厕后、早餐前用同一台秤记录。','提前 4 个月｜从短时快走开始，逐步增加运动量。固定两天力量练习，避免连续两天练同一组肌肉。','提前 3 个月｜双方复诊核对用药。父亲按医嘱购入叶酸，核对规格、库存、到货日，勿自行停药。','提前 2 个月｜经本人同意记录周期，核对规律性。预留门诊和休息时间，落实家务、餐食及接送。','提前 1 个月｜复核检查结果和补货日期，准备验孕用品，确认就医路线和紧急联系人。按双方意愿安排试孕。'],[
'6 months · Gather medical, vaccine and medicine records. Book a preconception review, record height and weight, stop smoking and alcohol.','5 months · Address chronic conditions, dental needs and occupational exposure. Weigh weekly on the same scale after waking and using the bathroom, before breakfast.','4 months · Build up brisk walks gradually. Plan strength sessions on two non-consecutive days.','3 months · Review medication together. Buy recommended folic acid and check strength, stock and delivery. Do not stop medication independently.','2 months · Track cycles with permission, plan time off, transport, meals and chores.','1 month · Review results, stock, tests, hospital route and emergency contacts. Try only by mutual choice.']);
const field=(id,label,value,type='number')=>'<label>'+label+'<input id="'+id+'" type="'+type+'" value="'+value+'" '+(type==='number'?'min="0" step="any"':'')+'></label>';
pre.innerHTML+=months.map((v,i)=>'<p class="step" id="prep'+i+'">'+v+'</p>').join('')+A('before',t('孕前检查与慢病筛查','Health screening'))+A('stock',t('药品及用品','Supplies'))+
'<h4 id="cycle">'+t('父亲协助估算排卵日','Estimating ovulation together')+'</h4>'+P(t('先征得本人同意。周期从月经第一天算到下次月经前一天。规律周期按下次月经预计首日倒推约14天，只作粗估。周期不规律请咨询妇科，不能用于避孕。','Ask permission first. Count from day one through the day before the next period. Estimate about 14 days before the next period for regular cycles only. Seek advice for irregular cycles. Never use as contraception.'))+
'<div class="row">'+field('cycleDay',t('最近月经首日（示例）','Last period (example)'),todayBJ(),'date')+field('cycleLength',t('平均周期天数','Cycle days'),28)+'</div><output id="ov"></output>'+
'<h4 id="bodylog">'+t('父亲 · 称重与运动记录','Father · weight & activity')+'</h4>'+P(t('逐步达到每周 150 分钟中等强度有氧，例如周一至周五各快走30分钟。周二、周六增加徒手深蹲和靠墙俯卧撑。按身体情况调整。','Build towards 150 minutes of moderate activity, e.g. 30 minutes of brisk walking each weekday. Add squats and wall push-ups on Tuesday and Saturday as tolerated.'))+
'<div class="row">'+field('fitDay',t('记录日','Date'),todayBJ(),'date')+field('tall',t('身高 cm','Height cm'),175)+field('mass',t('体重 kg','Weight kg'),70)+field('aer',t('当天有氧分钟','Aerobic minutes'),30)+field('lift',t('当天力量分钟','Strength minutes'),0)+'</div><output id="bmiOut"></output><button id="fitSave">'+t('记录当天 · 同日更新','Save or update day')+'</button><div id="fitPast"></div><a href="https://www.yantai.gov.cn/col/col80450/art/2026/art_293fea6bc1c9498bbdb073a12512c63b.html">'+t('运动参考 · 2026','Activity guidance · 2026')+'</a>';
const num=id=>Math.max(0,+$(id).value||0);
let fit={};try{fit=JSON.parse(localStorage.getItem('rwp-fit'))||{}}catch{}
function fitness(){
 const l=num('cycleLength'),d=$('cycleDay').value;
 $('ov').textContent=d&&Number.isInteger(l)&&l>=21&&l<=35?t('预计下次月经 ','Next period ')+date(d,l)+t(' · 排卵日约 ',' · Ovulation around ')+date(d,l-14):t('请核对日期；超出此简易工具范围时不作推算。','Check date and cycle. Outside calculator range.');
 const day=$('fitDay').value,h=num('tall')/100,b=num('mass')/(h*h);
 $('fitSave').disabled=!day||day>todayBJ()||!isFinite(b)||!b||num('aer')+num('lift')>1440;
 $('bmiOut').textContent=$('fitSave').disabled?t('请检查日期、身高、体重和时长','Check date and values'):'BMI '+b.toFixed(1)+' · kg/m²';
 const keys=Object.keys(fit).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)).sort().reverse(),week=keys.filter(k=>day&&k<=day&&k>=date(day,-6));
 $('fitPast').textContent=t('近7天有氧 ','Last 7 days ')+week.reduce((a,k)=>a+fit[k].a,0)+' / 150 min · '+t('力量训练天数 ','Strength days ')+week.filter(k=>fit[k].s>0).length+' / 2';
 for(const k of keys.slice(0,12)){const el=document.createElement('p');el.textContent=k+' · '+fit[k].w+' kg · BMI '+fit[k].b+' · '+fit[k].a+' + '+fit[k].s+' min';const del=document.createElement('button');del.textContent=t('删除','Remove');del.onclick=()=>{delete fit[k];storeFit()};el.append(del);$('fitPast').append(el)}
}
function storeFit(){fitness();try{localStorage.setItem('rwp-fit',JSON.stringify(fit))}catch{$('fitPast').textContent=t('未保存','Not saved')}}
$('fitSave').onclick=()=>{fit[$('fitDay').value]={w:num('mass'),b:(num('mass')/(num('tall')/100)**2).toFixed(1),a:num('aer'),s:num('lift')};storeFit()};
pre.oninput=fitness;fitness();
const expect=page('expect',t('从确认怀孕到临产','From confirmation to labour'));
expect.innerHTML+=P(t('从左侧选择孕周查看当天检查。早孕先确认妊娠、建档和筛查时间；中期核对结构超声、糖耐和复查；晚期核对胎位、胎心监护与入院安排。以产科通知为准。','Choose a week for checks. Confirm pregnancy and screening dates, plan anatomy scans and glucose testing, then review presentation, monitoring and admission with the clinic.'))+P(t('父亲提前核对预约、空腹要求和两人请假。当天共同到院，办理取号、缴费、取报告和取药，安排餐休。回家后记录下次日期和药品余量。','Father confirms appointments, fasting and time off for both. Attend together. Handle check-in, payment, reports, pharmacy, meals and breaks. Record the next visit and stock.'))+A('preg',t('逐次产检','Visits'))+A('cost',t('交通与费用','Travel & costs'))+A('food',t('营养与补剂','Nutrition'))+A('stock',t('取药和补货','Orders'))+A('trip',t('请假与出行','Leave & travel'))+A('team',t('风险分支','Risks'));
expect.append($('journey'));
const birth=page('delivery',t('重大节点 · 入院到出院','Milestone · admission to discharge'));
birth.innerHTML+=A('pack',t('待产包逐项检查','Packing checklist'))+A('stock',t('缺什么，去补货','Restock'))+A('team',t('风险与应对','Risk guidance'))+
P(t('32–36周 · 核对病房规定、证件和用药过敏史，确认北医三院夜间入口、备用车辆和陪护要求。','Weeks 32–36 · Confirm hospital rules, records, allergies, night entrance, transport and companions.'))+
P(t('入院 · 疑似破水、阴道出血、胎动明显减少或规律痛性宫缩，立即联系产科就医。大量出血、晕厥或呼吸困难拨120，不等打卡或收拾行李。','Admission · Contact maternity care immediately for possible ruptured membranes, bleeding, reduced movement or regular painful contractions. Call 120 for heavy bleeding, fainting or breathing difficulty.'))+
P(t('分诊 · 父亲带齐病历、医保凭证和药单，协助登记。产科按需评估血压、胎心、宫缩、宫颈和化验。镇痛、进食和饮水按医护安排。','Triage · Bring records, insurance and medicines. Staff assess blood pressure, fetal heart, contractions, cervix and labs as needed. Follow clinical advice for analgesia, food and drink.'))+
P(t('阴道分娩 · 可能涉及镇痛、助产、会阴裂伤及缝合。产程停滞或胎儿状况异常时可能转剖宫产。','Vaginal birth · Pain relief, assisted delivery or tear repair may be needed. Labour arrest or fetal concerns can prompt caesarean delivery.'))+
P(t('剖宫产 · 团队评估手术指征、麻醉与备血。术后注意出血、感染、伤口和血栓风险，按指导活动。父亲协调新生儿照护和额外住院安排，尊重母亲医疗决定。','Caesarean · Review indications, anaesthesia and blood preparation with staff. Watch for bleeding, infection, wound problems and clots. Follow mobilisation advice. Father arranges newborn care and extra stay, respecting maternal decisions.'))+
P(t('出生与出院 · 同时开启母亲和孩子两条记录。核对出院医嘱、伤口护理、黄疸与喂养、筛查和接种记录。保存费用清单，预约复诊。','Birth and discharge · Start both tracks. Check discharge instructions, wounds, jaundice, feeding, screening and vaccines. Keep bills and arrange follow-up.'))+
'<h4>'+t('住院预算 · 点击采用示例','Hospital costs · apply example')+'</h4>'+P(t('以下自付额和天数仅用于压力测试，并非院方报价或医保定额。转剖按一次住院核算。选择后同步更新返岗总账。','Illustrative out-of-pocket amounts and days only, not hospital quotes. Count conversion once. Applying a scenario updates the return-to-work budget.'))+
t(['阴道分娩','计划剖宫产','产程中转剖'],['Vaginal','Planned caesarean','Unplanned caesarean']).map((x,i)=>'<button data-route="'+i+'">'+x+' · ¥'+[3000,6000,8500][i]+' / '+[3,5,6][i]+t('天','d')+'</button>').join(' ')+
'<div class="row" id="stay"></div><output id="staySum"></output>'+A('after',t('产后至返岗总账','Recovery budget'))+A('together',t('出生当天开始双线','Start both tracks'))+
'<p><a href="https://www.beijing.gov.cn/fuwu/bmfw/bmjy/202107/t20210707_2431119.html">'+t('北京分娩报销','Beijing insurance')+'</a> · <a href="https://wjw.beijing.gov.cn/xwzx_20031/jcdt/202611/t20261104_4931647.html">'+t('北京妇产医院预警','Warning signs')+'</a> · <a href="https://www.yantai.gov.cn/art/2025/3/28/art_68575_3251603.html">'+t('剖宫产指征','Caesarean indications')+'</a></p>';
for(const id of ['hospital','days','room','ride'])$('stay').append($(id).closest('label'));
function stay(){$('staySum').textContent=t('住院自付 + 陪护餐杂 + 接送 = ','Medical + meals + rides = ')+'¥'+(num('hospital')+num('days')*num('room')+num('ride')).toFixed(2)}
birth.onclick=e=>{const i=e.target.dataset.route;if(i==null)return;$('hospital').value=[3000,6000,8500][i];$('days').value=[3,5,6][i];draw();stay()};birth.oninput=stay;stay();
const post=page('together',t('出生当天起 · 母亲与孩子','From birth · mother and child'));
post.innerHTML+='<div id="pair"></div>'+A('after',t('母亲恢复与返岗','Recovery & work'))+A('kid',t('孩子逐月表','Monthly care'))+A('shots',t('预防接种','Vaccines'))+A('kit',t('辅食与用品','Feeding & supplies'))+A('duty',t('排班','Coverage'))+P(t('产后大量出血、胸痛、呼吸困难或晕厥及时拨120。发热、恶露异味、伤口红肿或持续情绪低落及时就医，不等42天。','Call 120 for heavy bleeding, chest pain, breathlessness or fainting. Seek prompt care for fever, foul discharge, wound redness or persistent low mood. Do not wait until day 42.'))+'<a href="https://www.bjfsh.gov.cn/ztzx/2025/fsqganx/yxsy/cr/202503/t20250305_40086578.shtml">'+t('北京妇产医院出院指导','Discharge guidance')+'</a>';
function pair(){
 const event=$('openWork').dataset.event,m=+$('openWork').dataset.month;
 const recovery=t(['产后当天 · 配合监测出血、疼痛、排尿与伤口，父亲安排餐休和夜间照护。','首周 · 记录恶露、伤口、乳房不适和睡眠，联系社区访视。','满月 · 核对情绪、疼痛和活动耐受，预约42天复查。','第42天 · 复查恢复、伤口、盆底、情绪和避孕需求。','42天后 · 依恢复情况逐步活动，安排复诊、复工与哺乳休息，父亲落实托育和替班。'],['Birth · Monitor bleeding, pain, urination and wounds. Father arranges meals and night care.','First week · Review discharge, wounds, breast discomfort and sleep. Arrange community visit.','One month · Check mood, pain and activity. Book day 42 review.','Day 42 · Review healing, pelvic floor, mood and contraception.','After day 42 · Gradual activity, follow-up, return to work and feeding breaks. Father arranges childcare and cover.']);
 const parts=[...$('moment').querySelectorAll('.grid>div')];
 const step=event==='0'?0:event==='d7'?1:event==='1'?2:event==='d42'?3:4;
 const data=parts.map(x=>x.querySelector('p').textContent);
 if(step===0){recovery[0]+=t(' 关注血压变化。',' Monitor blood pressure.');data[0]=t('评估黄疸、喂养、听力和足跟血筛查。','Check jaundice, feeding, hearing and blood screening.')}
 if(step===1)data[0]=t('社区访视核对体重、黄疸及脐部。','Community visit for weight, jaundice and cord.');
 if(step===3)data[0]=t('核对满月检查记录，按儿保预约复查。','Review one-month findings and follow-up dates.');
 if(step===4&&event.startsWith('d')){recovery[4]=data[0];data[0]=t('确认托育交接、接送授权和备用照护。','Confirm childcare, pickup authorisation and backup care.')}

 $('pair').innerHTML='<h4>'+(m<0?t('出生当天','Birth'):$('moment').querySelector('h2').textContent)+'</h4><div class="tracks"><div><b>'+t('母亲恢复','Mother')+'</b>'+P(recovery[m<0?0:step])+'</div><div><b>'+t('孩子成长','Child')+'</b>'+P(m<0?t('出生筛查、喂养与接种','Screening, feeding and vaccines'):data.slice(0,3).join(' · '))+'</div></div>'+P(m<0?'':parts[3].textContent)
}
new MutationObserver(pair).observe($('moment'),{childList:true});pair();
const stock=page('stock',t('药品、补剂和用品 · 补货取件','Medicines, supplements & supplies'));
stock.append($('shoppingPlan'),kit);pages.splice(pages.indexOf(kit),1);
const side=cols.lastElementChild;side.querySelector('h3').textContent=t('采购与取件','Shopping & pickup');
const rx=$('rx').closest('details');stock.querySelector('h3').after(rx);
$('shelf').hidden=true;side.querySelector('p').textContent=t('按医嘱核对用量，按库存安排下一趟。','Confirm doses and plan the next trip.');
const queue=document.createElement('div');queue.hidden=true;side.querySelector('p').after(queue);
const goods=[...$('goods').children];goods.forEach(x=>x.open=false);
function refresh(){
 queue.replaceChildren();
 const tasks=reminders.slice().sort((a,b)=>a[0].localeCompare(b[0]));
 for(const [day,kind,i] of tasks.slice(0,5)){const a=document.createElement('a');a.href='#have'+i;a.textContent=(day<=todayBJ()?t('现在 · ','Now · '):day+' · ')+kind+' · '+(i===12?($('rxName')?.value||plans[i][0]):plans[i][0]);queue.append(a)}
 queue.append(document.createTextNode($('shopping').textContent));
}
new MutationObserver(refresh).observe($('shopping'),{childList:true});refresh();
const med=goods[12];med.querySelector('p').remove();med.querySelector('summary').insertAdjacentHTML('afterend',field('rxName',t('药品简称（仅本机）','Medicine alias (local only)'),t('处方药','Prescription'),'text')+P(t('用量、规格和价格按处方及药房票据填写。不自行购买或调整处方药。','Enter dose, pack and price from the prescription and pharmacy receipt. Do not self-prescribe.')));
 $('use12').closest('label').firstChild.textContent=t('每日用量（与包装单位一致）','Daily units (match pack)');
 const fields=[...$('shoppingPlan').querySelectorAll('input,select')].filter(x=>x.id&&!x.id.startsWith('qPack'));
function persist(){try{localStorage.setItem('restock-v1',JSON.stringify(Object.fromEntries(fields.map(x=>[x.id,x.type==='checkbox'?x.checked:x.value]))))}catch{queue.append(t('未保存','Not saved'))}}
try{const data=JSON.parse(localStorage.getItem('restock-v1')||'{}');for(const x of fields)if(x.id in data){if(x.type==='checkbox')x.checked=data[x.id];else x.value=data[x.id]}draw();refresh()}catch{}
window.saveShopping=persist;$('shoppingPlan').addEventListener('input',()=>queueMicrotask(persist));
goods.forEach((row,i)=>{const b=document.createElement('button');b.textContent=t('确认取回 · 计入库存','Received · update stock');row.append(b);b.onclick=()=>{
 const start=$('start'+i).value;if($('ordered'+i).value>todayBJ()){alert(t('请先核对实际下单日期','Verify actual order date'));return}if(!start||!$('placed'+i).checked||!$('ordered'+i).value){alert(t('先核对已下单和下单日期','Confirm the order and date first.'));return}
 const units=Math.ceil(Math.max(0,num('use'+i)*Math.floor(num('span'+i))-num('have'+i))/num('size'+i))*num('size'+i);
 if(!units||!Number.isFinite(units)||!confirm(t('确认实际收到以下数量并入库？','Confirm units received: ')+units))return;
 $('have'+i).value=num('have'+i)+units;$('placed'+i).checked=false;draw();persist()
}});
const left=cols.firstElementChild;left.querySelector('h3').textContent=t('照护时间线','Timeline');const stages=document.createElement('div');$('rail').before(stages);
stages.innerHTML=months.map((_,i)=>A('prep'+i,t('提前 '+(6-i)+' 个月',(6-i)+' months before'))).join('')+A('cycle',t('排卵估算','Cycle'))+A('bodylog',t('体重与锻炼','Weight & activity'))+A('before',t('孕前筛查','Screening'));
const deliveryNav=document.createElement('div');stages.after(deliveryNav);deliveryNav.innerHTML=A('pack',t('待产包','Packing'))+A('delivery',t('入院与风险','Admission'))+A('stay',t('住院费用','Costs'))+A('together',t('母婴双线','Mother & child'));
let active=0;
function mark(i){
 active=i;stages.hidden=i!==0;deliveryNav.hidden=i!==2;$('rail').hidden=i!==1&&i!==3;
 top.querySelectorAll('a').forEach((a,j)=>a.classList.toggle('active',j===i));
 [...$('rail').children].forEach((x,j)=>x.hidden=i===1?j===0||j>=16:j<16);
 const current=$('rail').querySelector('[aria-pressed=true]');if(current&&!current.hidden)$('rail').scrollTop=current.offsetTop-110;
}
window.markCareStage=mark;new MutationObserver(()=>mark(active)).observe($('rail'),{childList:true});
function navigate(id){
 const pg=pages.find(p=>p.contains($(id)));
 let i=ids.indexOf(id);
 if(i<0)i=[['before','prepare'],['expect','preg','cost','food','trip'],['delivery','pack'],['together','kid','after','shots']].findIndex(set=>set.some(x=>pg?.contains($(x))));
 if(i===1&&(journey.get()===0||journey.get()>=16))journey.set(1);
 if(i===3&&journey.get()<16)journey.month(0);if(id==='together'&&location.hash==='#delivery')journey.month(0);
 if(i===0&&journey.get()!==0)journey.set(0);
 if(i>=0)mark(i);else mark(active);
 tools.querySelectorAll('a').forEach(a=>a.classList.toggle('active',!!pg?.contains($(a.hash.slice(1)))));
}
const go=id=>{navigate(id);show(id,false);history.replaceState(null,'','#'+id);$('langSwitch').hash=id};
$('rail').addEventListener('click',e=>{const j=e.target.dataset.pos;if(j==null)return;go(+j>=16?'together':'expect');if(+j<16){idx=+j;draw()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)navigate(a.hash.slice(1));if(e.target.closest('#all [data-i]'))show('preg',false)},true);
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));
for(const x of [expect,post,birth,pre])x.insertAdjacentHTML('beforeend',A('daily',t('记录本阶段工作 →','Log work →')));
$('sources').open=true;
navigate(location.hash.slice(1)||'prepare');
}
