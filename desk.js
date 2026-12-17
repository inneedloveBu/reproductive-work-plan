(()=>{
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a,$=id=>document.getElementById(id);
const today=todayBJ(),opts=a=>a.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('');
const board=document.createElement('div');board.id='desk';
document.querySelector('main').before(board);
const cats=t(['外卖','快递及采购','医疗','临时替班','其他','父亲已转母亲','母亲已转父亲'],['Takeaway','Shopping & parcels','Medical','Cover','Other','Father paid mother','Mother paid father']);
board.innerHTML=`
<div class="mast"><small>BEIJING　 /　 REPRODUCTIVE WORK PLAN　 ·　 1 : 1.1</small>
<h1>${t('双职工双亲 · 父亲工作空间','Two working parents · Father’s workspace')}</h1>
<a href="#daily">${t('今日打卡','Today')}</a><a href="#bills">${t('收支与月结','Accounts')}</a><a href="#exitplan">${t('退出与法律文书','Exit & legal drafts')}</a><a href="#work">${t('工时明细','Work history')}</a></div>
<div class="columns">
<div class="pane"><h3>${t('01　时间轴','01　Timeline')}</h3><div id="rail"></div></div>
<div class="pane" id="daily"><h3>${t('02　每日动态 · 打卡','02　Daily check-in')}</h3><div id="brief"></div>
<form id="quick"><label>${t('北京日期','Beijing date')}<input type="date" id="qd" required max="${today}" value="${today}"></label><label>${t('完成方式','By')}<select id="qw">${$('logWho').innerHTML}</select></label>
<label class="wide">${t('工作项目','Task')}<select id="qt"></select></label><label>${t('实际分钟','Minutes')}<input type="number" id="qm" min="1" max="1440" required></label><button>${t('记一次','Log work')}</button></form><output id="saved"></output>
<a href="#ledger">${t('取件、跑腿及母亲自愿照护另记 →','Log errands and voluntary maternal care →')}</a></div>
<div class="pane"><h3>${t('03　药品与补剂','03　Medicines & supplements')}</h3>
<p>${t('按医嘱核对品名和用量。以下是采购示例，库存沿用本页输入。','Check names and doses with your clinician. Shopping examples use current page inputs.')}</p><div id="shelf"></div><a href="#shoppingPlan">${t('调整库存、下单与取件 →','Stock, orders & pickup →')}</a><hr><b>${t('本月待结','Balance due')}</b><p id="mini"></p><a href="#bills">${t('记一笔费用 →','Add expense →')}</a></div></div>
<div id="bills" class="pane"><h3>${t('04　账房 · 外卖、快递与月结','04　Orders, parcels & monthly accounts')}</h3>
<p>${t('当天凭订单记账，周日核票及退款，月末对账，次月 5 日前转账并登记。分摊比例逐单约定，默认各半，与劳动供养比无关。','Log receipts daily, verify refunds on Sunday, reconcile at month-end and record transfers by the 5th. Agree shares per order. The 50% default is independent of labour.')}</p>
<p>${t('外卖填餐费和包装费，另加配送。快递填商品和运费，包邮填 0。只算代取费时商品填 0。券和退款合计扣一次。实付已含运费和优惠时只填净额。自己取件只记工时，替班费凭票记一次。','Enter food plus packaging or goods, then delivery separately. For pickup alone enter zero goods. Deduct coupons and refunds once. For all-inclusive totals enter only net cost. Log self-pickup as time and paid cover once.')}</p>
<form id="billform"><label>${t('发生日','Date')}<input id="bd" type="date" value="${today}" max="${today}" required></label><label>${t('项目','Type')}<select id="bc">${opts(cats)}</select></label>
<label><span id="amt"></span><input id="ba" type="number" min="0" step=".01" max="9999999" required></label>
<label class="cost">${t('配送 / 运费','Delivery')}<input id="bf" type="number" min="0" step=".01" value="0" max="9999999" required></label>
<label class="cost">${t('优惠 + 退款','Discount + refund')}<input id="br" type="number" min="0" step=".01" value="0" max="9999999" required></label>
<label class="cost">${t('垫付人','Payer')}<select id="bp">${opts(t(['父亲','母亲'],['Father','Mother']))}</select></label>
<label class="cost">${t('父亲承担 %','Father %')}<input id="bs" type="number" min="0" max="100" step=".01" value="50" required></label>
<label>${t('票据简称（勿填隐私）','Receipt alias only')}<input id="bn" maxlength="32"></label><button>${t('入账','Save')}</button></form>
<p id="err" role="alert"></p><label>${t('结算月','Statement')} <input type="month" id="bm" value="${today.slice(0,7)}"></label>
<div id="balance"></div><div id="lines"></div><small>${t('期末 = 上期未结 + 父亲应摊 − 父亲垫付 − 父转母 + 母转父。正数父亲付，负数母亲付。迟到退款请撤销原单后按原日期重录，后续月份同步重算。仅本浏览器保存，无真实扣款。','Closing = opening + father’s share − his advances − transfers to mother + transfers to father. Positive means father owes. For late refunds replace the original entry on its original date. Later balances update. Browser only, no payments sent.')}</small></div>
<div class="pane" id="exitplan"></div>`;
let prev;function sync(){if(prev===$("moment").innerHTML)return;prev=$("moment").innerHTML;
 const i=journey.get(),ph=+$('openWork').dataset.stage;
 $('rail').innerHTML=Array.from($('chooseLine').options,(o,j)=>'<button data-pos="'+j+'" aria-pressed="'+(i===j)+'">'+o.text+'</button>').join('');
 const active=$('rail').children[i];$('rail').scrollTop=active.offsetTop-120;
 const blocks=$('moment').querySelectorAll('.grid>div');
 $('brief').innerHTML=$('moment').querySelector('h2').outerHTML+(blocks[3]?.outerHTML||'')+'<a href="#moment">'+t('本阶段检查与饮食 →','Checks and meals →')+'</a>';
 const tasks=familyCare.stages[ph][3];
 $('qt').innerHTML=Array.from($('taskLog').options).slice(-4).map((o,j)=>[tasks.length+j,o.text]).filter((_,j)=>j!==1).reduce((s,[j,n])=>s+'<option value="'+j+'">'+n+'</option>',opts(tasks.map(x=>x[2])));
 $('qm').value=tasks[0][1];$('saved').textContent='';
}
$('rail').onclick=e=>{if(e.target.dataset.pos!=null){$('chooseLine').value=e.target.dataset.pos;$('chooseLine').dispatchEvent(new Event('change'))}};
new MutationObserver(sync).observe($('moment'),{childList:true});sync();
$('qt').onchange=()=>{const a=familyCare.stages[+$('openWork').dataset.stage][3],j=+$('qt').value;$('qm').value=a[j]?.[1]??[180,20,60,30][j-a.length]};
$('quick').onsubmit=e=>{e.preventDefault();$('phaseLog').value=$('openWork').dataset.stage;$('phaseLog').dispatchEvent(new Event("change"));$('logDay').value=$('qd').value;$('logDay').onchange();$('taskLog').value=$('qt').value;$('logWho').value=$('qw').value;$('actual').value=$('qm').value;$('logform').requestSubmit();$('saved').textContent=$('lognotice').textContent};
$('shelf').insertAdjacentHTML('beforebegin','<details><summary>'+t('个人医嘱 · 当日核对','Daily prescription checklist')+'</summary><p>'+t('填药名、医嘱时点和用量，每行一次。勾选仅记本次页面，刷新或切换语言前另存。','One dose per line with name, prescribed time and amount. Session only. Save separately before reload or language change.')+'</p><textarea id="rx" rows="3"></textarea><div id="checks"></div></details>');
$('rx').oninput=()=>{const box=$('checks');const done=new Set([...box.querySelectorAll('input:checked')].map(x=>x.parentNode.textContent));box.replaceChildren();let k=0;for(const v of $('rx').value.split('\n').filter(x=>x.trim())){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.style='display:inline;width:auto';l.append(c,(++k)+'. '+v);c.checked=done.has(l.textContent);l.style.display='block';box.append(l)}};

function shelf(){$('shelf').innerHTML=plans.slice(0,5).map(([name],i)=>'<a href="#have'+i+'">'+name+'<small>'+t('库存 ','Stock ')+$('have'+i).value+' · '+$('qty'+i).textContent+'</small></a>').join('')}
shelf();$('goods').addEventListener('input',()=>requestAnimationFrame(shelf));
const key='rwp-bills-1',yuan=n=>'¥'+(Math.abs(n)/100).toFixed(2),due=n=>n?(n>0?t('父亲付母亲 ','Father owes mother '):t('母亲付父亲 ','Mother owes father '))+yuan(n):t('已结清','Settled');
let rows=[],raw='',ok=true;
try{raw=localStorage.getItem(key)||'[]';rows=JSON.parse(raw)}catch{ok=false}
function save(next){try{if(!ok||(localStorage.getItem(key)||'[]')!==raw)throw Error();localStorage.setItem(key,JSON.stringify(next));raw=JSON.stringify(next);rows=next;$('err').textContent='';drawBills();return true}catch{$('err').textContent=t('未保存，请核对其他标签页并刷新或检查存储权限。','Not saved. Check other tabs, refresh or check storage.');return false}}
function drawBills(){
 const month=$('bm').value;if(!month)return;
 let opening=0,total=0,advance=0,share=0,paid=0;
 $('lines').replaceChildren();
 rows.map((r,i)=>({...r,i})).sort((a,b)=>a.d.localeCompare(b.d)).forEach(({d,c,n,p,s,i,note})=>{
 const m=d.slice(0,7),a=c<5&&!p?n:0,b=c===5?n:c===6?-n:0,f=c<5?Math.round(n*s/100):0;
 if(m<month)opening+=f-a-b;if(m!==month)return;
 total+=c<5?n:0;advance+=a;share+=f;paid+=b;
 const line=document.createElement('div'),undo=document.createElement('button');
 line.textContent=[d,cats[c],note,yuan(n),c<5?(p?t('母亲垫','Mother advanced'):t('父亲垫','Father advanced'))+t(' · 父担 ',' · Father ')+s+'%':''].join('　');
 undo.textContent=t('撤销','Undo');undo.onclick=()=>{if(confirm(t('撤销这笔记录？','Remove entry?')))save(rows.filter((_,j)=>i!==j))};line.append(undo);$('lines').append(line);
 });
 const end=opening+share-advance-paid;
 $('mini').textContent=month+' · '+due(end);
 $('balance').textContent=t('期初 ','Opening ')+due(opening)+t(' ｜ 支出 ',' ｜ Spent ')+yuan(total)+t(' ｜ 父亲应摊 / 已垫 ',' ｜ Father share / advanced ')+yuan(share)+' / '+yuan(advance)+t(' ｜ 净转账 ',' ｜ Net transfers ')+(paid<0?'−':'')+yuan(paid)+t(' ｜ 期末 ',' ｜ Closing ')+due(end);
}
$('bm').onchange=drawBills;
$('bc').onchange=()=>{const tr=+$('bc').value>=5;$('amt').textContent=tr?t('实转金额','Transferred'):t('商品 / 服务 ¥','Goods / services ¥');board.querySelectorAll('.cost').forEach(x=>{x.hidden=tr;x.firstElementChild.disabled=tr})};$('bc').onchange();
$('billform').onsubmit=e=>{e.preventDefault();const cents=id=>Math.round(+$(id).value*100),c=+$('bc').value,d=$('bd').value,n=cents('ba')+(c<5?cents('bf')-cents('br'):0);
 if(n<=0){$('err').textContent=t('净额须大于零，全退请撤销原单。','Net must be positive. Remove fully refunded entries.');return}
 $('bm').value=d.slice(0,7);if(save([...rows,{d,c,n,p:+$('bp').value,s:+$('bs').value,note:$('bn').value}])){$('ba').value=$('bn').value='';$('bf').value=$('br').value=0}};
drawBills();
const names=t(['分开协议（未登记）','离婚协议','民事起诉状 · 抚养费','民事起诉状 · 离婚'],['Separation (unmarried)','Divorce agreement','Claim for child support','Divorce petition']);
const phases=t(['备孕','孕早期','孕中期','孕晚期及分娩','产后恢复','返岗至一岁','一至三岁'],['Planning','Early pregnancy','Mid pregnancy','Late pregnancy & delivery','Recovery','Return through age one','Ages one to three']);
const actions=t(['暂停共同采购，列清押金、预付款和退款归属。','安排可信陪诊人，保留检查费票据，医疗决定由本人作出。','逐项确认下次检查、交通、请假和已垫款。','先联系产院及备用陪护，落实入院交通、证件和出院去处。','先补足夜间照护与复诊交通，保存出生、亲子关系和支付材料。','列明托育、接送、病假替班和每月实际支出。','落实稳定居所、接送授权、就医和探望交接，核对托费。'],['Pause joint orders and list deposits and refunds.','Find a trusted companion and keep receipts. Medical decisions remain personal.','Confirm next visit, transport, leave and advances.','Confirm hospital, backup support, documents, transport and discharge destination.','Arrange night cover and follow-up travel. Keep birth, parentage and payment records.','Document childcare, pickups, sick cover and monthly costs.','Confirm housing, pickup permissions, care, contact and fees.']);
const fees=t(['搬迁等一次性费用','替班小时 / 月','每小时 ¥','其他新增支出 / 月','过渡月数'],['One-off moving etc.','Cover hours/month','Hourly ¥','Other extra/month','Months']);
$('exitplan').innerHTML=`<h3>${t('05　父亲中途退出 · 安排、成本与文书','05　If the father leaves · care, costs & drafts')}</h3>
<select id="xp" aria-label="Stage">${opts(phases)}</select><p id="action"></p>
<p>${t('先保障就医、住处与孩子安全，再列交接日期、未完成事项、替班人和票据。以下仅为过渡预算示例，勿重复加上账本已有费用。','Secure care and housing first. Record handover dates, gaps, cover and receipts. Example transition budget only. Exclude amounts already logged.')}</p>
<div class="row">${fees.map((n,i)=>'<label>'+n+'<input id="fee'+i+'" type="number" min="0" value="'+[1000,40,40,500,3][i]+'"></label>').join('')}</div><p id="estimate"></p>
<p>${t('中国大陆参考。分开不免除对子女的义务，非婚生子女享有同等权利。孕期请删除尚未发生的子女条款，出生后按情况补签。亲子关系有争议时先咨询确认路径。劳动比、打卡罚款、风险金和 15 万代偿均不自动成为债务或法定赔偿。','Mainland China. Children have equal rights regardless of marriage. Remove inapplicable clauses before birth and revisit after birth. Get advice on disputed parentage. Work ratios, penalties, reserves and the ¥150,000 scenario create no automatic debt or award.')}</p>
<p>${t('协议离婚需双方亲自申请，婚姻登记机关收到申请后 30 日内可撤回，期满后 30 日内双方须亲自申领离婚证，逾期视为撤回。女方孕期、分娩后一年内或终止妊娠后六个月内男方原则上不得提出离婚，女方提出或法院认为确有必要受理的除外。','For divorce by registration, apply jointly in person. Either party may withdraw within 30 days of receipt. Both must then request certificates in person within the next 30 days or the application lapses. Restrictions on husbands filing during pregnancy, within one year of birth or six months of termination have exceptions under Art. 1082.')}</p>
<select id="docType" aria-label="Draft">${opts(names)}</select><p>${t('可编辑，切换草稿或刷新前请下载。只在本页编辑，不自动提交。','Editable. Download before switching drafts or refreshing. No submission. English drafts are for reference.')}</p><textarea id="paper" rows="13"></textarea><button id="getdoc">${t('下载当前草稿 TXT','Download draft TXT')}</button>
<p>${t('仅供整理事实，签署或立案前请律师核对管辖、请求、证据和金额。保留合法取得的原始材料，涉及安全风险时优先求助。','For preparation only. Have local counsel review jurisdiction, relief, evidence and amounts. Preserve lawful originals. Prioritise safety.')}</p>
<a href="https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_60fb3863b7364b759123a42d1df568ca.html">${t('民法典','Civil Code')} §§1067,1071,1076–1091</a> · <a href="https://www.court.gov.cn/zixun/xiangqing/452771.html">${t('最高法解释（二）第4条','SPC Interpretation II, Art. 4')}</a> · <a href="https://www.court.gov.cn/zixun/xiangqing/282071.html">${t('抚养费依据','Support guidance')}</a> · <a href="https://www.court.gov.cn/zixun/xiangqing/470661.html">${t('法院示范文本说明','Court forms')}</a>`;
function estimate(){const [a,b,c,d,m]=fees.map((_,i)=>Math.max(0,+$('fee'+i).value));$('estimate').textContent=a+' + ('+b+' × '+c+' + '+d+') × '+m+' = '+yuan(Math.round((a+(b*c+d)*m)*100))+t(' 过渡资金需求，非判赔预测',' transition costs only, not an award')}
$('exitplan').addEventListener('input',estimate);estimate();
$('xp').onchange=()=>$('action').textContent=actions[+$('xp').value];$('xp').onchange();
const shared=t('子女[姓名、出生日期]由[ ]直接抚养，另一方每月[日]前向[账户]支付[ ]元至[ ]。必要教育、医疗费用凭票按[ ]分担，变化时协商调整，不限制子女依法请求。探望[频次、地点、接送、安全安排]。','Child [name, DOB] lives with [ ]. Other parent pays [amount] to [account] by [day] until [ ]. Share documented education and health costs [split]. Review changes without limiting child rights. Contact [times, location, transport, safety].');
const drafts=t([
'双方未登记结婚，自[日期]分开，住所交还、钥匙、物品及押金按[清单]交接。双方各自财产及共同出资项目按[证据、份额、折价款、期限]处理。争议项[ ]另行解决。',
'双方于[日期、地点、登记号]登记结婚，现自愿离婚。财产[住房、贷款、存款、车辆、其他权益]逐项列明归属、折价和过户期限[ ]。负担较多育儿等义务的经济补偿约定[ ]。办理离婚登记后按约履行。',
'原告[未成年子女]，法定代理人[直接抚养方及关系]。被告[另一方]。\n诉讼请求：判令被告自[日期]起每月[日]前支付抚养费[ ]元至[ ]；另支付有依据且不重复的欠付部分[期间、计算、已付、差额]；依法承担诉讼费。\n事实与理由：亲子关系依据[ ]，实际照护[ ]，月生活、教育、医疗开支[ ]，当地生活水平及双方负担能力[ ]，催付及回复[ ]。',
'原告[本人]，被告[配偶]。\n诉讼请求：判决离婚；子女[ ]由[ ]直接抚养，另一方每月支付[ ]元至[ ]，探望方式[ ]；依法分割财产和处理债务[清单与具体方案]；如适用，依据第1088条请求经济补偿[金额及依据]；诉讼费用依法承担。\n事实与理由：登记信息[ ]，感情破裂事实及时间线[ ]，实际育儿分工与子女利益[ ]，财产债务证据[ ]。'
],['Unmarried parties separate on [date]. Return keys, belongings and deposit [schedule]. List individual assets and joint contributions [proof, shares, payment date]. Reserve disputed items [ ].','Marriage registered [date, place, number]. Both freely agree to divorce. Allocate property, accounts, loans and title transfers [terms and dates]. Care compensation if agreed [ ]. Perform upon registration of divorce.','Claimant [child], legal representative [parent, relationship]. Defendant [other parent]. Demand monthly support [amount, day, start, end], separate documented arrears [period less payments] and costs. Facts [parentage, care, needs, local costs, means, requests and replies].','Claimant [self], defendant [spouse]. Request divorce, direct care [ ], support [amount and term], contact [ ], property and debt allocation [ ], applicable Art. 1088 compensation [amount and basis] and costs. Facts [registration, breakdown chronology, child interests, care and financial evidence].']);
$('docType').onchange=()=>{const i=+$('docType').value;$('paper').value=[names[i],...(i<2?[t('甲乙双方[姓名、身份信息、联系方式]','Parties [names, ID and contact]'),drafts[i],shared,t('已核对垫付款[附表]，由[ ]于[ ]支付[ ]。债务[债权人、用途、余额、内部承担]，不损害第三人权利。双方签字及日期[ ]。','Advances [schedule, payer, amount, due date]. Debts [creditor, purpose, balance, allocation] subject to third-party rights. Both signatures and date [ ].')]:[t('致[有管辖权的人民法院]。各方信息[姓名、性别、出生日期、民族、职业、单位、住所、联系方式]。','To [court]. Each party [name, sex, DOB, ethnicity, occupation, employer, address, contact].'),drafts[i],t('证据目录[编号、名称、来源、证明事项、页码]，证人[姓名、住所]。附身份证明、关系证明、票据及转账记录、起诉状副本。具状人[ ] 日期[ ]。','Evidence [index, source, relevance, pages], witnesses [names, addresses]. Attach IDs, relationship proof, receipts, transfers and copies. Signature and date [ ].')])].join('\n\n')};$('docType').onchange();
$('getdoc').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',$('paper').value],{type:'text/plain'}));a.download='draft-'+$('docType').value+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
})();
