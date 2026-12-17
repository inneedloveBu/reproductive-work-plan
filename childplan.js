const childPlan=(()=>{
 const english=document.documentElement.lang==='en',T=(cn,en)=>english?en:cn;
 const care=[
 [0,0,0,'按需喂养，观察黄疸、吃奶和排泄；仰卧独睡。','Feed responsively. Check jaundice and nappies. Place on back in own cot.','以恢复和出院指导为准，暂不设外出指标。','Follow discharge advice. No outing target.'],
 [2,1,15,'父亲换尿布、安抚、清洁奶具；清醒时陪玩。','Nappies, settling, washing feeding equipment and awake play.','选安静阴凉处短走，避开直晒。','Short shaded walks away from direct sun.'],
 [5,2,15,'回应发声、追视、伸手抓握，地垫上陪翻身。','Respond to sounds, reaching and rolling on a mat.','树荫下看树叶、听声音，随时观察冷热。','Watch leaves and listen in the shade. Check comfort.'],
 [8,2,25,'准备富铁辅食；坐稳进食，全程看护。','Prepare iron-rich solids. Supervise upright feeding.','安全平整地垫上伸手、翻身或爬行。','Reach, roll or crawl on a safe, flat mat.'],
 [11,2,30,'整理小物件防误吞；陪练抓取和自主移动。','Remove choking hazards. Support grasping and independent movement.','在安全围护区爬行、扶站，不催走。','Crawl or stand with support when ready.'],
 [17,2,40,'协助自主用勺、刷牙、看图说话，检查家具固定。','Support spoon use, brushing and picture books. Anchor furniture.','平地走、蹲下捡大球，成人近身保护。','Walk and retrieve a large ball with close supervision.'],
 [23,2,50,'回应简单词句、共读，安排午睡和规律餐点。','Respond to words, read together and plan meals and naps.','追球、推拉玩具、走不同路面。','Chase a ball, push toys and explore surfaces.'],
 [29,2,60,'练习洗手、穿脱衣物，按准备程度引导如厕。','Practise handwashing and dressing. Follow readiness for toileting.','跑停游戏、踢球、在看护下走矮台阶。','Stop-and-go games, kicking and supervised low steps.'],
 [35,2,60,'练习轮流、收玩具和表达需要，安排试托。','Practise taking turns, tidying and asking for help. Trial childcare.','平衡游戏、沙地探索、与同伴轮流。','Balance games, sand play and taking turns.'],
 [36,2,60,'整理入园体检和接种资料，演练接送交接。','Prepare nursery records and rehearse drop-off.','追逐、跳跃、投球，按能力分段。','Short bouts of running, jumping and throwing.']];
 const at=m=>care.find(a=>m<=a[0]);
 const review=new Map(childChecks),vacc=new Map(shots.map(x=>[x[0],x[2]]));
 const host=$('kid');
 host.innerHTML='<h2>'+T('出生至3岁 · 父亲逐月工作表','Birth to age three · Monthly tasks for fathers')+'</h2><section><p>'+T('默认展开全部月龄。两位家长共同就医，父亲预约、准备材料、带孩子户外活动并登记，代劳记在父亲责任下。出生后首周另联系社区安排访视。','Both parents attend visits. The father books, prepares, organises outings and logs care. Helpers cover his duties. Arrange a community visit in the first week.')+'</p><div class="row" id="ageFilter"></div><p class="sub">'+T('户外栏为每日排班示例，按天气、空气质量和孩子状态调整，可改室内，不作为处罚依据。当天多项检查能否合并由门诊确认。','Outdoor slots are daily planning examples. Adapt to air quality, weather and health. No penalties for changes. Ask the clinic about combining visits.')+'</p><div id="monthRows"></div><p class="call">'+T('全天活动包括室内和户外。不会自主移动的婴儿清醒时在看护下分次俯卧，每天合计至少30分钟，睡眠仍仰卧。1～2岁每天各类活动合计至少180分钟；满3岁后其中至少60分钟为中高强度活动。坐推车时间不当作主动运动。','Activity includes indoor and outdoor play. For non-mobile infants, spread at least 30 minutes of supervised awake tummy time across the day. Sleep on the back. Ages 1–2 need at least 180 minutes of varied activity daily. From age three include at least 60 minutes of moderate to vigorous activity. Stroller rides are not active play.')+'</p><a href="https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more">'+T('世界卫生组织活动建议','WHO activity guidelines')+'</a> · <a href="https://wjw.beijing.gov.cn/wjwh/ztzl/ggwsfw/201912/P020191217743891499573.pdf">'+T('儿童健康管理规范','Child health schedule')+'</a> · <a href="#shots">'+T('接种程序与查验依据','Immunisation references')+'</a></section>';
 const ranges=[[0,36,T('全部','All')],[0,11,T('未满1岁','Under 1')],[12,23,T('1岁','Age 1')],[24,36,T('2～3岁','Ages 2–3')]];
 let range=0;
 const slot=m=>{const [,n,d]=at(m);return n?n+' × '+d+T('分钟／日',' min/day'):T('按需','As needed')};
 const activity=m=>at(m)[english?6:5],routine=m=>at(m)[english?4:3];
 function show(){
 $('ageFilter').innerHTML=ranges.map((r,i)=>'<button data-range="'+i+'" class="'+(i===range?'on':'')+'">'+r[2]+'</button>').join('');
 const heads=[T('月龄 / 预计日期','Month / date'),T('体检与筛查','Checkups'),T('核对接种证','Vaccines'),T('日常照护','Daily care'),T('户外活动','Outdoor play')];
 let body='';
 for(let m=ranges[range][0];m<=ranges[range][1];m++){
 const med=m===0?T('新生儿查体、黄疸、听力与足跟血筛查，核对结果。','Newborn exam, jaundice, hearing and blood screening.'):review.get(m)||T('日常观察生长和发育，无固定新增儿保。','Observe development. No routine new checkup.');
 const vaccine=vacc.get(m)||T('无固定新增剂次，核对漏种。','Check missed doses.');
 const when=date($('birth').value,0,m);
 body+='<tr><th><button data-month="'+m+'">'+(m?m+T('月',' mo'):T('出生','Birth'))+'</button><br><small>'+when+'</small></th>'+[med,vaccine,routine(m),'<b>'+slot(m)+'</b><br>'+activity(m)+(m?'<br><button data-out="'+m+'">'+T('户外打卡','Log outing')+'</button>':'')].map((v,i)=>'<td data-col="'+heads[i+1]+'">'+v+'</td>').join('')+'</tr>';
 }
 $('monthRows').innerHTML='<table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
 }
 $('ageFilter').onclick=e=>{if(e.target.dataset.range!=null){range=+e.target.dataset.range;show()}};
 $('monthRows').onclick=e=>{
 const {month,out}=e.target.dataset;if(month==null&&out==null)return;
 const m=+(month??out);journey.month(m);
 if(out==null){$('journey').scrollIntoView();return}
 $('openWork').click();$('taskLog').selectedIndex=$('taskLog').options.length-1;$('taskLog').onchange();$('actual').value=at(m)[2];$('logform').scrollIntoView({block:'center'});
 };
 for(const id of ['birth','lmp'])$(id).addEventListener('input',show);
 show();return {show,slot,activity,routine}
})();
