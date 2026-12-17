// Beijing example. Supply inputs are units, never prescribed doses.
const todayBJ=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
const shots=[
[0,'出生筛查','乙肝①、卡介苗'],[1,'满月','乙肝②'],[2,'接种','脊灰①、百白破①'],[3,'儿保','脊灰②'],[4,'接种','脊灰③、百白破②'],[5,'按需','核对漏针，无统一新增项'],[6,'儿保、听力','乙肝③、百白破③、A群流脑①'],[8,'儿保','麻腮风①、乙脑起始剂次'],[9,'接种','A群流脑②'],[12,'儿保、听力','核对记录'],[18,'儿保、验血','百白破④、麻腮风②、甲肝起始剂次'],[24,'儿保、听力','乙脑加强；甲肝灭活方案第②剂'],[30,'儿保、验血','入园前整理接种记录'],[36,'儿保、听力','A群C群流脑首剂，按实际年龄查验']];
const bag=[
['证件袋','双方身份证、医保凭证、母子健康手册、产科病历、检查报告、用药和过敏记录'],
['妈妈住院','前开睡衣2套、内裤及哺乳内衣、洗漱包、防滑拖鞋、水杯和吸管、产妇卫生巾、护理垫各1小包'],
['宝宝出院','新生儿衣物2套、适季包被、NB尿裤小包、棉柔巾、车用安全提篮或新生儿安全座椅'],
['陪护用品','充电器、纸巾、换洗衣物、陪护餐水、夜间入口及备用联系人；每周检查证件位置'],
['回家首月','独立婴儿床和硬实平整床垫、床单2条、体温计、清洁用品；按喂养需要备奶瓶及清洁工具，不囤配方奶'],
['满6个月后','稳固餐椅、小碗软勺、饮水杯、第一颗牙萌出后备儿童牙刷；会移动前固定家具和防坠落']];
let plans=[],reminders=[];
function field(id,label,v,type='number'){
return '<label>'+label+'<input id="'+id+'" type="'+type+'" '+(type==='number'?'min="0" step="any"':'')+' value="'+v+'"></label>'}
function mountPlan(){
plans=prod.map(x=>[...x]);plans[4][2]=16.8;
plans.push(['新生儿纸尿裤 NB','示例 52片',65,52],['棉柔巾','示例 100抽',12,100]);
plans.push(...(document.documentElement.lang==='en'?[['Maternity pads','10 pads',29,10],['Nursing underpads','10 pads',35,10],['Breast pads','30 pads',39,30],['Baby wipes','80 wipes',15,80],['Iron-fortified cereal','200 g',48,200]]:[['产妇卫生巾','10片',29,10],['护理垫','10片',35,10],['防溢乳垫','30片',39,30],['婴儿湿巾','80抽',15,80],['婴儿强化铁米粉','200克',48,200]]));
plans.push(document.documentElement.lang==='en'?['Prescription','Check pack',0,1]:['处方药','按处方核实',0,1]);
plans.push(...(document.documentElement.lang==='en'?[['Infant formula (optional)','1 small tin',160,1],['Hospital essentials','1 set',150,1],['Newborn clothes and wrap','1 set',120,1],['Contrast cards','1 set',19,1],['Teether','1',35,1],['Mashing bowl','1',39,1],['Baby bowls and spoons','1 set',74,1]]:[['婴儿配方奶粉（按需）','1小罐',160,1],['待产包 洗漱拖鞋睡衣','1套',150,1],['新生儿衣物包被','1套',120,1],['黑白追视卡','1套',19,1],['婴儿牙胶','1件',35,1],['辅食研磨盆','1件',39,1],['婴儿辅食碗勺','1套',74,1]]));
$('shoppingPlan').innerHTML='<h3>补货、到货与父亲取件工时</h3><p>示范按180天叶酸计算，其他补剂待医嘱确认。宝宝维D仅在儿保确认后填每天实际粒数，核对配方奶及复合制剂，勿把毫克或国际单位填成粒数。每个商品独立填写计划期和库存。首日默认为今天，可改为预计启用日。</p><div class="row">'+field('buffer','余量预留天数',5)+field('jdtime','京东预计天数',2)+field('tbtime','淘宝预计天数',4)+'</div><div class="grid">'+['楼下柜','小区驿站','街外驿站'].map((a,j)=>'<div><b>北京示例 · '+a+'</b><div class="row">'+field('walk'+j,'单程分钟',[3,7,13][j])+field('line'+j,'排队取件分钟',[2,5,8][j])+'</div></div>').join('')+'</div><p class="sub">点位与运输天数为假设。京东、淘宝搜索按品牌规格打开；样本为第三方历史价，星鲨取京东页面展示价，耗材为预算占位。核对店铺、批准文号、规格、运费和结算价后再填。库存刚好覆盖计划期时不会安排采购。</p><div id="goods"></div><div id="shopping" class="call"></div><button id="exportdates" type="button">导出补货与取件提醒（.ics）</button><p class="sub">导入个人日历后由日历通知，默认北京上午9点检查物流。预计到货并非取件码，收到实际通知再去。日期或库存改变后请替换旧提醒，不会自动同步。导出仅含采购编号，不含姓名地址。</p>';
$('goods').innerHTML=plans.map(([a,b,c,d,e],i)=>{
let term=encodeURIComponent(a.replace('（历史报价）','')+' '+b.replace('示例 ',''));
return '<details '+'open'+'><summary>采购'+(i+1)+' · '+a+' · '+b+'　<span class="note" id="qty'+i+'"></span></summary><p><a target="_blank" rel="noopener" href="'+(i===4?'https://item.jd.com/product/p9nYENi9-RZ4oh4pNG4Ypg.html':'https://search.jd.com/Search?keyword='+term)+'">京东'+(i===4?'商品':'搜索')+'</a>　<a target="_blank" rel="noopener" href="https://s.taobao.com/search?q='+term+'">淘宝搜索</a>　'+(e?'<a target="_blank" rel="noopener" href="https://www.315jiage.cn/n'+e+'">历史价样本</a>':'耗材预算')+'</p><div class="row">'+field('use'+i,'每天用量（片/粒/抽）',i===0?1:0)+field('span'+i,'计划天数',i===0?180:30)+field('size'+i,'每盒/瓶/包数量',d)+field('have'+i,'已有片/粒/抽',0)+field('price'+i,'每盒/瓶/包元',c)+field('start'+i,'用量起算',todayBJ(),'date')+field('ordered'+i,'已下单日（可空）','','date')+'<label>发货渠道<select id="via'+i+'"><option value="jdtime">京东</option><option value="tbtime">淘宝</option></select></label><label>取件点<select id="point'+i+'"><option value="0">楼下柜</option><option value="1" selected>小区驿站</option><option value="2">街外驿站</option><option value="3">送上门</option></select></label></div><div id="eta'+i+'"></div></details>'}).join('');
$('exportdates').onclick=downloadDates;
plans.forEach((_,i)=>{
 const d=$('ordered'+i),en=document.documentElement.lang==='en';
 d.closest('label').firstChild.textContent=en?'Order date (example)':'下单日期示例';
 d.value=todayBJ();d.disabled=true;
 d.closest('label').insertAdjacentHTML('beforebegin','<label><input style="width:18px" type="checkbox" id="placed'+i+'">'+(en?'Already ordered':'实际已下单')+'</label>');
});
$('pack').innerHTML='<h2>待产包与宝宝用品</h2><section><p>建议32周先问病房提供什么，36周前装好。以下数量为排班示例，按<a href="https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jksh/202407/t20240701_3733742.html">北京市卫健委清单</a>整理，非北医三院强制规格。</p>'+bag.map(([a,b])=>'<label style="display:flex;gap:10px;margin:10px 0"><input type="checkbox" style="width:20px;flex-shrink:0"><span><b>'+a+'</b>　'+b+'</span></label>').join('')+'</section>';
$('trip').innerHTML='<h2>北京休假与出行窗口</h2><section><p>符合条件的北京女职工按98天＋60天模拟，男方陪产假15日。未找到代表北京单位实际休假长度的可靠平均值。在校生、难产、多胎及单位额外假期另核。顶部填生日或预产日后可联动。</p><div class="row">'+field('beforeDays','产前已休天数',15)+field('plusDays','另获批准天数',0)+'<button id="applyLeave">应用到返岗预算</button></div><p id="leaveview" class="call"></p><p><a href="https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202611/t20261119_4952861.html">北京产假</a> · <a href="https://rsj.beijing.gov.cn/xxgk/tzgg/202203/P020220314332312298605.pdf">陪产假依据</a></p><h3>飞机 · 以国航实际承运为例</h3><p>不足36周需孕检报告或有效孕周证明并到人工柜台。已满36周、距预产期不超过4周、先兆流产、产后不足7天等不承运。婴儿须出生满14天。提前分别核验去程和返程，其他航司另查。<a href="https://webresource.airchina.com.cn/zh-CN/content/c/2026-04-20/29105.shtml">国航运输总条件</a></p><p id="fly"></p><h3>高铁 · 按身体状况评估</h3><p>未查到全国统一禁乘孕周。<a href="https://kyfw.12306.cn/otn/gonggao/specialKeyPassengers.html">12306所列36周</a>涉及无陪伴孕妇重点服务。双方同行也应预留步行和休息。长途超过4小时注意血栓风险，适时活动、补水。产后尤其剖宫产、既往血栓或活动受限者先问医生；有出血、破水、规律宫缩等先就医。<a href="https://www.cdc.gov/blood-clots/risk-factors/travel.html/">旅行血栓风险</a></p></section>';
$('applyLeave').onclick=()=>{$('leave').value=remainingLeave();draw()};
$('shots').innerHTML='<h2>入园之前 · 按月龄核对预防接种证</h2><section><p>前几个月的频繁到访往往包括疫苗，常规儿保不要求每月一次。胎龄、联合疫苗、既往剂次和接种禁忌交门诊核对。时间线日期是月龄到达日，不是预约。乙脑和甲肝的减毒与灭活程序不同，乙脑灭活起始含两剂，按门诊排期。</p><p>入园前先带接种证到社区核对适龄剂次，按安排补种并按园方要求提交查验材料。尚未到龄的剂次不提前打，非免疫规划疫苗不作为统一入园条件。接种后按门诊要求留观。</p><a href="https://www.cqcdc.cn/uploads/ueditor/file/20260708/1783502527109709.pdf">国家程序表（2026）</a> · <a href="https://www.beijing.gov.cn/fuwu/bmfw/sy/jrts/202612/t20261215_4992887.html">北京接种说明</a> · <a href="https://www.bjfsh.gov.cn/zhxw/fsdt/202308/t20230825_40065753.shtml">入园查验</a></section>';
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
 if(!size||!start){badge.textContent='请补全包装数量和日期';return}
 const need=Math.ceil(Math.max(0,rate*days-(window.stockRemaining?.(i)??stock))/size),cost=need*val('price'+i);
 spend+=cost;
 badge.textContent=need?need+'盒/包 · '+money(cost):rate?'库存够用':'待填用量';
 if(!need)return;
 let shortage=date(start,Math.floor(stock/rate)),lead=Math.ceil(val($('via'+i).value)),due=date(shortage,-lead-Math.ceil(val('buffer'))),ordered=$('placed'+i).checked?$('ordered'+i).value:'';
 let buy=ordered||(due<today?today:due),arrival=date(buy,lead),point=$('point'+i).value;
 if(!$('placed'+i).checked)$('ordered'+i).value=buy;
 let trip=point=== '3'?0:2*val('walk'+point)+val('line'+point);
 if(!ordered)reminders.push([buy,'补货',i]);
 reminders.push([arrival,point==='3'?'查收':'核对取件码',i]);
 if(trip)trips.set(point+'-'+arrival,trip);
 output.textContent='需求 '+(rate*days).toFixed(1)+'，现有库存预计首个不足日 '+shortage+'。'+(ordered?'已下单 '+ordered:due<=today?'现在补货':'建议下单 '+due)+'，预计 '+arrival+(trip?' 核对取件码，父亲往返约'+trip+'分钟。':' 查收。')+(arrival>shortage?'预计有缺口，先核实附近药房或咨询医生，不擅自更改用量。':'')+(ordered&&arrival<=today?'已到预计日，请核实是否入库。':'');
});
for(const t of trips.values())minutes+=t;
$('shopping').textContent='计划采购 '+money(spend)+' · 父亲取件 '+trips.size+' 趟，约 '+minutes+' 分钟。同一天同一点合并，按每种商品一次买齐。运费另计，耗材不要再填入同一时期的月度预算。';
$('exportdates').disabled=!reminders.length;
$('leaveview').textContent='模拟产后剩余 '+remainingLeave()+' 天。'+(birth?'起休 '+date(birth,-Math.floor(val('beforeDays')))+'，拟返岗 '+date(birth,remainingLeave())+'。':'请在顶部选择生日。')+'当前预算按 '+val('leave')+' 天。';
let due=$('lmp').value?date($('lmp').value,280):'';
$('fly').textContent=(due?'按末次月经估计自 '+date(due,-28)+' 起达到国航限制。':'')+($('birth').value?'若填写的是实际生日，妈妈至早 '+date(birth,7)+'、宝宝至早 '+date(birth,14)+' 达到上述时间门槛。':'')+'达到门槛不等于医学上适宜出行。';

return spend;
}
function downloadDates(){
 const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Reproductive Work Plan//CN'];
 for(const [day,type,i] of reminders){
 const d=day.replaceAll('-','');
 lines.push('BEGIN:VEVENT','UID:'+i+'-'+d+'-'+type+'@reproductive-work-plan.local','DTSTAMP:'+stamp,'DTSTART:'+d+'T010000Z','DTEND:'+d+'T011000Z','SUMMARY:采购'+(i+1)+' '+type,'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:核对采购计划','END:VALARM','END:VEVENT');
 }
 lines.push('END:VCALENDAR');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}));a.download='pickup.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
