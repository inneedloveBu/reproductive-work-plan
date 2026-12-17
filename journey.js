(()=>{
const en=document.documentElement.lang==='en',L=(a,b)=>en?b:a;
const host=$('journey');
host.innerHTML='<div class="row"><b>'+L('共同时间线','Shared timeline')+'</b><button id="runLine" class="on">'+L('▶ 播放','▶ Play')+'</button><button id="backLine">←</button><select aria-label="Timeline" id="chooseLine"></select><button id="nextLine">→</button></div><div id="dateFields" class="row"></div><div id="band"></div><div id="moment"></div><div class="row" id="lineActions"><button id="openWork">'+L('父亲打卡','Log work')+'</button><button id="openBuy">'+L('补剂与采购','Shop & plan')+'</button><button id="openVisit"></button></div><small>'+L('年龄按月显示，未列的月份也可查看。接种、补剂按实际记录和医生评估，不按月自动加量。','Every month is selectable. Check vaccination records and clinical advice. No automatic dose increases.')+'</small>';
for(const id of ['lmp','birth'])$('dateFields').append($(id).closest('label'));
const kidText=new Map(childChecks);
let position=0,clock,steps=[],phase=0,product=0;
const intro=L('备孕','Planning'),month=m=>m?m+L(' 月龄',' mo'):L('出生','Birth');
function make(){
 const born=$('birth').value||date($('lmp').value,280);
 const age=Math.max(1,Math.round(val('leave'))),anchor=born||'2025-01-01';
 steps=weeks.map((w,i)=>({i,w,name:i?w+L(' 孕周',' wk'):intro,d:i?date($('lmp').value,w*7):''}));
 let list=Array.from({length:37},(_,m)=>({m,name:month(m),d:date(born,0,m),sort:date(anchor,0,m)}));
 for(const [days,name] of [[7,L('首周访视','First week')],[42,L('产后42天','Day 42')],[age,L('母亲返岗','Return to work')]])list.push({days,name,d:date(born,days),sort:date(anchor,days)});
 steps.push(...list.sort((a,b)=>a.sort.localeCompare(b.sort)));
 $('chooseLine').innerHTML=steps.map((s,j)=>'<option value="'+j+'">'+s.name+'</option>').join('');
 render()
}
function render(){
 const s=steps[position],m=s.m,w=s.w,a=s.i,age=s.days??(m*30.44);
 $('chooseLine').value=position;
 $('backLine').disabled=!position;$('nextLine').disabled=position===steps.length-1;
 $('band').innerHTML=steps.map((v,j)=>'<i class="'+(j===position?'here':j<position?'past':'')+'"></i>').join('');
 let exam,shot,food,dad;
 if(a!=null){
 phase=a===0?0:w<14?1:w<28?2:w<36?3:4;product=w<=12?0:1;
 exam=data[a][2];shot=data[a][3];
 food=w<=12?L('一般风险女方每天叶酸0.4毫克，核对复合制剂。','Average risk: 0.4 mg folic acid daily. Check combined products.'):L('按膳食和血检评估钙、维D和铁。低汞熟鱼优先，DHA按需。','Review calcium, vitamin D and iron with the clinician. Choose low-mercury cooked fish.');
 dad=L('双方同行，父亲负责预约、报告和餐休。两人各留 ','Attend together. Father handles bookings, results and breaks. Allow each ')+fmt(calc(a).time)+' · '+money(calc(a).sum);
 }else{
 phase=m===0?5:age<=14?6:age<=42?7:age<val('leave')?8:m>=12?10:9;product=4;
 exam=kidText.get(m)||L('观察生长、进食、活动与语言变化。无固定新增儿保项目，有异常及时就诊。','Track growth, eating, movement and language. No new routine review listed. Seek advice for concerns.');
 shot=shots.find(x=>x[0]===m)?.[2]||L('无统一新增剂次，核对接种证与补种预约。','No new routine dose listed. Check records and catch-up dates.');
 food=m>=12?L('复核奶类、蛋白质、含铁食物和维D来源。按儿保评估调整，避免重复补充。','Review dairy, protein, iron-rich foods and vitamin D. Adjust with your clinician.'):m>=6?L('满6月龄开始富铁辅食。核对维D和奶量，不自行加铁。','Introduce iron-rich foods at six months. Review milk and vitamin D before adding iron.'):L('请儿保核对喂养、配方奶含量和维D规格。早产另评估。','Review feeds, formula and vitamin D with paediatrics. Prematurity needs individual advice.');
 dad=L('清点余量、更新接种证和下次预约。门诊由双亲共同参加。','Check supplies, records and follow-up. Both parents attend.');
 if(m===0){exam=L('母亲出血、伤口与血压；宝宝黄疸、喂养、听力及足跟血筛查。','Maternal bleeding, wounds and BP. Check newborn jaundice, feeds, hearing and blood screening.');dad=L('办理出院、核对筛查结果，安排安全座椅。','Arrange discharge, results and a car seat.')}
 if(s.days===7)exam=L('核实社区访视，关注母亲恶露、乳房、情绪及宝宝体重、黄疸、脐部。','Confirm home visit. Check bleeding, breasts, mood, baby weight, jaundice and cord.');
 if(s.days===42)exam=L('母亲复查血压、伤口、恶露、盆底症状、情绪和避孕计划。','Review maternal BP, healing, bleeding, pelvic floor, mood and contraception.');
 if(s.name===L('母亲返岗','Return to work')){exam=L('确认母亲恢复、哺乳休息、职业暴露及托育交接。','Review recovery, pumping breaks, occupational exposure and childcare.');dad=L('负责接送与备用照护，清洗喂养工具。','Handle handover, backup care and equipment.');phase=9}
 if(m>=12)dad+=L(' 本月落实接送、周末独立照护和病假替班。',' Plan pickups, solo weekend care and sick-day cover.');
 }
 if(m!=null)dad+=' '+childPlan.routine(m)+' '+childPlan.slot(m)+' '+childPlan.activity(m);
 const titles=[L('身体检查','Health'),a!=null?L('抽血与化验','Tests'):L('预防接种','Vaccines'),L('饮食与补剂','Nutrition'),L('父亲任务','Father’s tasks')];
 $('openWork').dataset.stage=phase;$('openWork').dataset.event=String(m??('d'+s.days)); $('openWork').dataset.month=m??(s.days==null?-1:Math.floor(s.days/30.44));
 $('moment').innerHTML='<h2>'+s.name+'　<small>'+(s.d||'')+'</small></h2><div class="grid">'+[exam,shot,food,dad].map((x,j)=>'<div><b>'+titles[j]+'</b><p>'+x+'</p></div>').join('')+'</div>';
 $('openVisit').textContent=a!=null?L('看本次明细','Visit details'):L('查接种依据','Vaccine guide');
}
function halt(){clearInterval(clock);clock=null;$('runLine').textContent=L('▶ 播放','▶ Play')}
function move(n){halt();position=n;render()}
$('runLine').onclick=()=>{if(clock)return halt();stop();if(position===steps.length-1)move(0);$('runLine').textContent=L('暂停','Pause');clock=setInterval(()=>{position++;render();if(position===steps.length-1)halt()},5500)};
$('chooseLine').onchange=e=>move(+e.target.value);
$('nextLine').onclick=()=>move(position+1);$('backLine').onclick=()=>move(position-1);
$('openVisit').onclick=()=>{halt();stop();if(steps[position].i!=null){idx=steps[position].i;draw();$('preg').scrollIntoView()}else $('shots').scrollIntoView()};
$('openWork').onclick=()=>{halt();$('phaseLog').value=phase;$('phaseLog').dispatchEvent(new Event('change'));$('phase').querySelector('[data-p="'+phase+'"]').click();$('work').scrollIntoView()};
$('openBuy').onclick=()=>{halt();const row=$('goods').children[product];row.open=true;row.scrollIntoView()};
document.addEventListener('input',e=>{if(e.target.id!=='chooseLine'){halt();make()}});
make();
const quote=document.createElement('div');
quote.className='call';
quote.innerHTML='<b>'+L('五种补剂 · 包装比价','Five supplements · compare packs')+'</b><p>'+L('每种先按一盒比价。这里不安排服用，也不计入正式采购，实际需求按下面的用量计算。','One pack of each for comparison only. This does not set doses or add to purchases.')+'</p><div class="row" id="compare"></div><p id="quoted"></p>';
$('goods').before(quote);
$('compare').innerHTML=plans.slice(0,5).map(([name],j)=>'<label>'+name+'<input min="0" type="number" value="1" id="qPack'+j+'"></label>').join('');
function quotePrice(){
 const nums=plans.slice(0,5).map((x,j)=>Math.floor(val('qPack'+j))*val('price'+j));
 $('quoted').textContent=nums.map(v=>money(v)).join(' + ')+' = '+money(nums.reduce((a,b)=>a+b,0));
}
document.addEventListener('input',quotePrice);
quotePrice();
window.journey={month:m=>move(steps.findIndex(x=>x.m===m)),get:()=>position,set:p=>{childPlan.show();quotePrice();make();move(p||0)}};
})();
