// Beijing example. Supply inputs are units, never prescribed doses.
const todayBJ=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
const shots=[
[0,'Newborn screen','Hep B 1, BCG'],[1,'One month','Hep B 2'],[2,'Vaccination','Polio 1, DTaP 1'],[3,'Review','Polio 2'],[4,'Vaccination','Polio 3, DTaP 2'],[5,'As needed','Check missed doses'],[6,'Review and hearing','Hep B 3, DTaP 3, MenA 1'],[8,'Review','MMR 1, start Japanese encephalitis'],[9,'Vaccination','MenA 2'],[12,'Review and hearing','Review record'],[18,'Review and blood test','DTaP 4, MMR 2, start hepatitis A'],[24,'Review and hearing','Japanese encephalitis booster, inactivated hepatitis A dose 2'],[30,'Review and blood test','Prepare nursery records'],[36,'Review and hearing','First MenAC dose, check age eligibility']];
const bag=[
['Documents','Both IDs, insurance, maternity booklet, notes, reports, medicines and allergies'],
['Mother','Two front-opening outfits, underwear, nursing bra, wash kit, non-slip slippers, cup, straw and maternity pads'],
['Baby','Two outfits, weather-appropriate wrap, newborn nappies, wipes and infant car seat'],
['Support supplies','Charger, tissues, spare clothes, water, meals, night entrance and backup contact. Check documents weekly.'],
['First month','Separate cot, firm flat mattress, two sheets, thermometer, cleaning and feeding supplies as needed'],
['Six months onward','Stable highchair, bowl, soft spoon, cup, toothbrush from first tooth, secure furniture before crawling']];
let plans=[],reminders=[];
function field(id,label,v,type='number'){
return '<label>'+label+'<input id="'+id+'" type="'+type+'" '+(type==='number'?'min="0" step="any"':'')+' value="'+v+'"></label>'}
function mountPlan(){
plans=prod.map(x=>[...x]);plans[4][2]=16.8;
plans.push(['NB nappies','Sample 52',65,52],['Cotton wipes','Sample 100',12,100]);
plans.push(...(document.documentElement.lang==='en'?[['Maternity pads','10 pads',29,10],['Nursing underpads','10 pads',35,10],['Breast pads','30 pads',39,30],['Baby wipes','80 wipes',15,80],['Iron-fortified cereal','200 g',48,200]]:[['产妇卫生巾','10片',29,10],['护理垫','10片',35,10],['防溢乳垫','30片',39,30],['婴儿湿巾','80抽',15,80],['婴儿强化铁米粉','200克',48,200]]));
plans.push(document.documentElement.lang==='en'?['Prescription','Check pack',0,1]:['处方药','按处方核实',0,1]);
plans.push(...(document.documentElement.lang==='en'?[['Infant formula (optional)','1 small tin',160,1],['Hospital essentials','1 set',150,1],['Newborn clothes and wrap','1 set',120,1],['Contrast cards','1 set',19,1],['Teether','1',35,1],['Mashing bowl','1',39,1],['Baby bowls and spoons','1 set',74,1]]:[['婴儿配方奶粉（As needed）','1小罐',160,1],['待产包 洗漱拖鞋睡衣','1套',150,1],['新生儿衣物包被','1套',120,1],['黑白追视卡','1套',19,1],['婴儿牙胶','1件',35,1],['辅食研磨盆','1件',39,1],['婴儿辅食碗勺','1套',74,1]]));
$('shoppingPlan').innerHTML='<h3>Restocking and pickup time</h3><p>The example uses 180 days of folic acid. Use confirmed daily counts only. For infant vitamin D check formula and other products first. Enter tablets or units of packaging, never mg or IU. Set each start date separately.</p><div class="row">'+field('buffer','Buffer days',5)+field('jdtime','JD lead days',2)+field('tbtime','Taobao lead days',4)+'</div><div class="grid">'+['Locker','Local desk','Off-site desk'].map((a,j)=>'<div><b>Beijing example · '+a+'</b><div class="row">'+field('walk'+j,'Walk each way',[3,7,13][j])+field('line'+j,'Queue minutes',[2,5,8][j])+'</div></div>').join('')+'</div><p class="sub">Sample collection points and shipping times. Price examples are historical except JD vitamin D and estimated supplies. Check listings, delivery fees and final local prices before ordering.</p><div id="goods"></div><div id="shopping" class="call"></div><button id="exportdates" type="button">Export reminders (.ics)</button><p class="sub">Import into your calendar for 9 am Beijing reminders. Check the pickup code first. Replace old reminders after edits. Only item numbers are exported.</p>';
$('goods').innerHTML=plans.map(([a,b,c,d,e],i)=>{
let term=encodeURIComponent(['斯利安 叶酸 31片','迪巧 成人钙 60片','速力菲 20片','纽曼思 成人 DHA 60粒','星鲨 维生素D 400单位 30粒','新生儿纸尿裤 NB','棉柔巾','产妇卫生巾','护理垫','防溢乳垫','婴儿湿巾','婴儿强化铁米粉','','婴儿配方奶粉 小罐','待产包 洗漱拖鞋睡衣','新生儿衣物包被','黑白追视卡','婴儿牙胶','辅食研磨盆','婴儿辅食碗勺'][i]);
return '<details '+'open'+'><summary>Item '+(i+1)+' · '+a+' · '+b+'　<span class="note" id="qty'+i+'"></span></summary><p><a target="_blank" rel="noopener" href="'+(i===4?'https://item.jd.com/product/p9nYENi9-RZ4oh4pNG4Ypg.html':'https://search.jd.com/Search?keyword='+term)+'">JD '+(i===4?'listing':'search')+'</a>　<a target="_blank" rel="noopener" href="https://s.taobao.com/search?q='+term+'">Taobao search</a>　'+(e?'<a target="_blank" rel="noopener" href="https://www.315jiage.cn/n'+e+'">Price history</a>':'Sample cost')+'</p><div class="row">'+field('use'+i,'Units per day',i===0?1:0)+field('span'+i,'Days',i===0?180:30)+field('size'+i,'Units per pack',d)+field('have'+i,'Units in stock',0)+field('price'+i,'Pack price ¥',c)+field('start'+i,'Start date',todayBJ(),'date')+field('ordered'+i,'Order date if placed','','date')+'<label>Channel<select id="via'+i+'"><option value="jdtime">JD </option><option value="tbtime">Taobao</option></select></label><label>Pickup<select id="point'+i+'"><option value="0">Locker</option><option value="1" selected>Local desk</option><option value="2">Off-site desk</option><option value="3">Home delivery</option></select></label></div><div id="eta'+i+'"></div></details>'}).join('');
$('exportdates').onclick=downloadDates;
plans.forEach((_,i)=>{
 const d=$('ordered'+i),en=document.documentElement.lang==='en';
 d.closest('label').firstChild.textContent=en?'Order date (example)':'下单日期示例';
 d.value=todayBJ();d.disabled=true;
 d.closest('label').insertAdjacentHTML('beforebegin','<label><input style="width:18px" type="checkbox" id="placed'+i+'">'+(en?'Already ordered':'实际已下单')+'</label>');
});
$('pack').innerHTML='<h2>Hospital bag and baby supplies</h2><section><p>Check ward supplies around week 32 and pack by 36. Quantities are examples based on <a href="https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jksh/202407/t20240701_3733742.html">Beijing maternity guidance</a>, subject to ward rules.</p>'+bag.map(([a,b])=>'<label style="display:flex;gap:10px;margin:10px 0"><input type="checkbox" style="width:20px;flex-shrink:0"><span><b>'+a+'</b>　'+b+'</span></label>').join('')+'</section>';
$('trip').innerHTML='<h2>Leave and travel in Beijing</h2><section><p>Eligible employees are modelled at 98 + 60 days. Paternity leave is 15 days. No representative average found. Check university policy and extensions. Enter birth date above.</p><div class="row">'+field('beforeDays','Days before birth',15)+field('plusDays','Extra approved days',0)+'<button id="applyLeave">Apply to budget</button></div><p id="leaveview" class="call"></p><p><a href="https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202611/t20261119_4952861.html">Beijing leave</a> · <a href="https://rsj.beijing.gov.cn/xxgk/tzgg/202203/P020220314332312298605.pdf">Paternity leave</a></p><h3>Flying with Air China</h3><p>Before 36 weeks bring maternity records or a valid gestational certificate and check in at the counter. Restrictions include 36 weeks or more, within four weeks of due date, threatened miscarriage and less than seven days postpartum. Infants must be at least 14 days old. Verify both flights and operating carrier.<a href="https://webresource.airchina.com.cn/zh-CN/content/c/2026-04-20/29105.shtml">Air China terms</a></p><p id="fly"></p><h3>High-speed trains</h3><p>No universal pregnancy cutoff found. The <a href="https://kyfw.12306.cn/otn/gonggao/specialKeyPassengers.html">12306 threshold at 36 weeks</a> concerns assistance for unaccompanied passengers. Allow breaks and movement, especially over four hours. Seek advice after surgery, clots or limited mobility. Seek care before travel for bleeding, leaking waters or regular contractions.<a href="https://www.cdc.gov/blood-clots/risk-factors/travel.html/">Travel clot risk</a></p></section>';
$('applyLeave').onclick=()=>{$('leave').value=remainingLeave();draw()};
$('shots').innerHTML='<h2>Check vaccination records before nursery</h2><section><p>Early visits include vaccinations. Full exams are not required every month. Dates show age milestones only. Confirm prior doses, combinations and eligibility locally. Inactivated and live schedules differ. Inactivated Japanese encephalitis starts with two doses.</p><p>Ask the community clinic to check age-appropriate records and catch-up needs. Submit nursery paperwork. Do not advance future doses. Optional vaccines are not a universal requirement. Allow observation time.</p><a href="https://www.cqcdc.cn/uploads/ueditor/file/20260708/1783502527109709.pdf">National schedule 2026</a> · <a href="https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202612/t20261215_4992887.html">Beijing guidance</a> · <a href="https://www.bjfsh.gov.cn/zhxw/fsdt/202308/t20230825_40065753.shtml">Nursery checks</a></section>';
}
function remainingLeave(){return Math.max(1,158+Math.floor(val('plusDays'))-Math.floor(val('beforeDays')))}
function updatePlan(birth){
const today=todayBJ(),trips=new Map();
let spend=0,minutes=0;
reminders=[];
$('birth').closest('label').querySelector('small')?.remove();
$('birth').closest('label').insertAdjacentHTML('beforeend','<small>'+(document.documentElement.lang==='en'?'Calculated date ':'采用日期 ')+birth+'</small>');
plans.forEach((p,i)=>{
 const rate=val('use'+i),days=Math.floor(val('span'+i)),stock=val('have'+i),size=val('size'+i),start=$('start'+i).value;
 $('ordered'+i).disabled=!$('placed'+i).checked;const output=$('eta'+i),badge=$('qty'+i);
 output.textContent='';if(window.supplyEnabled&&!window.supplyEnabled(i)){badge.textContent='';return}
 if(!size||!start){badge.textContent='Enter pack size and date';return}
 const need=Math.ceil(Math.max(0,rate*days-(window.stockRemaining?.(i)??stock))/size),cost=need*val('price'+i);
 spend+=cost;
 badge.textContent=need?need+' packs · '+money(cost):rate?'Stock sufficient':'Enter use';
 if(!need)return;
 let shortage=date(start,Math.floor(stock/rate)),lead=Math.ceil(val($('via'+i).value)),due=date(shortage,-lead-Math.ceil(val('buffer'))),ordered=$('placed'+i).checked?$('ordered'+i).value:'';
 let buy=ordered||(due<today?today:due),arrival=date(buy,lead),point=$('point'+i).value;
 if(!$('placed'+i).checked)$('ordered'+i).value=buy;
 let trip=point=== '3'?0:2*val('walk'+point)+val('line'+point);
 if(!ordered)reminders.push([buy,'Restock',i]);
 reminders.push([arrival,point==='3'?'Receive':'Check code',i]);
 if(trip)trips.set(point+'-'+arrival,trip);
 output.textContent='Need '+(rate*days).toFixed(1)+' · First short date '+shortage+'。'+(ordered?'Ordered '+ordered:due<=today?'Order now':'Order by '+due)+' · ETA '+arrival+(trip?' check code, pickup '+trip+' min. ':' receive. ')+(arrival>shortage?'Potential gap. Check local pharmacy or clinician without changing dosage.':'')+(ordered&&arrival<=today?' Check arrival status.':'');
});
for(const t of trips.values())minutes+=t;
$('shopping').textContent='Purchases '+money(spend)+' · Father collects '+trips.size+' times, about '+minutes+' minutes. Same-day pickups at one point count once. Assumes one order per item. Excludes delivery. Avoid double counting supplies.';
$('exportdates').disabled=!reminders.length;
$('leaveview').textContent='After birth: '+remainingLeave()+' days. '+(birth?'Leave from '+date(birth,-Math.floor(val('beforeDays')))+', return '+date(birth,remainingLeave())+'。':'Enter birth date above. ')+' Budget uses '+val('leave')+' days. ';
let due=$('lmp').value?date($('lmp').value,280):'';
$('fly').textContent=(due?'Air China restriction from '+date(due,-28)+' based on period date. ':'')+($('birth').value?'If actual birth date, earliest maternal threshold '+date(birth,7)+', baby '+date(birth,14)+'. ':'')+'Eligibility is not medical clearance.';

return spend;
}
function downloadDates(){
 const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Reproductive Work Plan//CN'];
 for(const [day,type,i] of reminders){
 const d=day.replaceAll('-','');
 lines.push('BEGIN:VEVENT','UID:'+i+'-'+d+'-'+type+'@reproductive-work-plan.local','DTSTAMP:'+stamp,'DTSTART:'+d+'T010000Z','DTEND:'+d+'T011000Z','SUMMARY:Item '+(i+1)+' '+type,'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:Review order','END:VALARM','END:VEVENT');
 }
 lines.push('END:VCALENDAR');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));a.download='pickup.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
