(()=>{
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a,$=id=>document.getElementById(id);
const today=todayBJ(),opts=a=>a.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('');
const board=document.createElement('div');board.id='desk';
document.querySelector('main').before(board);
const cats=t(['外卖','快递及采购','医疗','临时替班','其他','父亲已转母亲','母亲已转父亲'],['Takeaway','Shopping & parcels','Medical','Cover','Other','Father paid mother','Mother paid father']);
board.innerHTML=`
<div class="mast"><small>BEIJING　 /　 REPRODUCTIVE WORK PLAN　 ·　 1 : 1.1</small>
<h1>${t('双职工双亲 · 父亲工作空间','Two working parents · Father’s workspace')}</h1>
<a href="#daily">${t('今日打卡','Today')}</a><a href="#bills">${t('收支与月结','Accounts')}</a><a href="#duty">${t('持续履责','Ongoing care')}</a><a href="#work">${t('工时明细','Work history')}</a></div>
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
<div class="pane" id="duty"></div>`;
let prev;function sync(){const token=$('moment').innerHTML+window.todayStage?.();if(prev===token)return;prev=token;
 const i=journey.get(),ph=(window.todayStage?.()??+$('openWork').dataset.stage);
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
$('qt').onchange=()=>{const a=familyCare.stages[(window.todayStage?.()??+$('openWork').dataset.stage)][3],j=+$('qt').value;$('qm').value=a[j]?.[1]??[180,20,60,30][j-a.length]};
$('quick').onsubmit=e=>{e.preventDefault();$('phaseLog').value=window.todayStage?.()??$('openWork').dataset.stage;$('phaseLog').dispatchEvent(new Event("change"));$('logDay').value=$('qd').value;$('logDay').onchange();$('taskLog').value=$('qt').value;$('logWho').value=$('qw').value;$('actual').value=$('qm').value;$('logform').requestSubmit();$('saved').textContent=$('lognotice').textContent};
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
})();
