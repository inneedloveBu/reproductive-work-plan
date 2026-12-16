const workLog=(()=>{
 const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
 const root=document.getElementById('work'), stages=familyCare.stages;
 const key='work-plan-log-v1',today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date());
 let db={rows:[],stage:0,stamp:0},ok=true;
 try{db=JSON.parse(localStorage.getItem(key))||db}catch{ok=false}
 const q=id=>root.querySelector('#'+id);
 const extra=[t('共同就医','Joint visit'),t('取件与采购','Pickup and shopping'),t('夜间值守（另计）','Night duty (separate)')];
 const tasks=()=>[...stages[db.stage][3],...extra.map((x,i)=>[0,[180,20,60][i],x])];
 const choices=[t('父亲完成','Father'),t('父亲补做','Father, late'),t('确认替班','Agreed cover')];
 const rowTitle=r=>stages[r.s][3][r.j]?.[2]||extra[r.j-stages[r.s][3].length];
 root.innerHTML='<h3>'+t('工作打卡 · 父亲的实际工作量','Work log · Father’s actual workload')+'</h3><div class="row"><label>'+t('阶段','Stage')+'<select id="phaseLog">'+stages.map((x,i)=>'<option value="'+i+'">'+x[0]+'</option>').join('')+'</select></label><label>'+t('工作日期（北京）','Work date (Beijing)')+'<input style="width:auto" type="date" id="logDay" value="'+today()+'" max="'+today()+'"></label></div><div id="workstats" class="rule" aria-live="polite"></div><div id="worklist"></div><form id="logform" class="row"><label style="width:100%">'+t('工作项目','Task')+'<select id="taskLog" style="width:100%;min-width:0"></select></label><label>'+t('完成方式','Completed by')+'<select id="logWho">'+choices.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select></label><label>'+t('实际分钟','Minutes worked')+'<input id="actual" type="number" min="1" max="1440" required></label><button class="on" type="submit">'+t('完成一次打卡','Log one completion')+'</button></form><p class="sub" id="lognotice"></p><details><summary>'+t('全部打卡记录与导出','All entries and export')+'</summary><button id="exportlog">CSV</button><div id="loghistory"></div></details><p class="sub">'+t('周计划从周一开始，日计划按当天。剩余次数不等于拖欠。替班计入覆盖，不算父亲工时。值守和主动劳动分开统计。下面的履约试算独立填写。仅本浏览器保存打卡，清除站点数据会丢失。','Weeks start Monday. Remaining tasks are not necessarily overdue. Cover counts toward targets only. Standby is separate. The accountability scenario below is independent. Logs stay in this browser until site data is cleared.')+'</p>';
 function save(){db.stamp=Date.now();try{localStorage.setItem(key,JSON.stringify(db));ok=true}catch{ok=false}}
 function render(reset=false){
 const s=db.stage,day=q('logDay').value||today(),daily=['日','day'].includes(stages[s][2]);
 const start=daily?day:date(day,-((new Date(day).getUTCDay()+6)%7)),end=date(start,daily?0:6);
 const rows=db.rows.filter(r=>r.s===s&&r.d>=start&&r.d<=end);
 const sum=(a,night=false)=>a.reduce((v,r)=>v+(r.w!==2&&r.n===night?r.m:0),0);
 const hx=n=>Math.floor(n/60)+'h '+n%60+'m';
 let total=0,left=0;
 q('phaseLog').value=s;
 if(reset){q('taskLog').innerHTML=tasks().map(([n,m,x],j)=>'<option value="'+j+'">'+x+'</option>').join('');q('actual').value=tasks()[0][1]}
 q('worklist').innerHTML=stages[s][3].map(([n,m,x],j)=>{
 const c=rows.filter(r=>r.j===j).length;total+=n;left+=Math.max(0,n-c);
 return '<div style="margin:12px 0"><button type="button" data-task="'+j+'">'+t('选取','Select')+'</button> '+x+' · '+c+'/'+n+' <small>('+m+' min)</small><progress style="display:block;width:100%;height:8px;accent-color:#197565" max="'+n+'" value="'+c+'"></progress></div>'
 }).join('');
 q('workstats').innerHTML='<b>'+start+(daily?'':' — '+end)+'</b><div class="grid"><div>'+t('计划覆盖','Coverage')+'<b class="num">'+(total-left)+' / '+total+'</b>'+t('剩余 ','Remaining ')+left+'</div><div>'+t('本期父亲主动工时','Father this period')+'<b class="num">'+hx(sum(rows))+'</b>'+t('值守 ','Standby ')+hx(sum(rows,true))+'</div><div>'+t('跨阶段累计主动工时','All active time')+'<b class="num">'+hx(sum(db.rows))+'</b>'+t('值守 ','Standby ')+hx(sum(db.rows,true))+'</div></div>';
 q('loghistory').innerHTML=db.rows.map((r,i)=>'<p>'+r.d+' · '+stages[r.s][0]+' · '+rowTitle(r)+' · '+choices[r.w]+' · '+r.m+' min <button data-undo="'+i+'">'+t('撤销','Undo')+'</button></p>').reverse().join('');
 q('lognotice').textContent=ok?t('每次提交记一条，可在下方记录中撤销。','One entry per submission. Undo in the history below.'):t('无法保存，请立即导出。','Storage unavailable. Export now.');
 }
 root.oninput=e=>e.stopPropagation();
 q('phaseLog').onchange=e=>{db.stage=+e.target.value;save();render(true)};
 q('logDay').onchange=()=>render();
 q('taskLog').onchange=()=>q('actual').value=tasks()[+q('taskLog').value][1];
 root.onclick=e=>{let a=e.target.dataset;if(a.task!=null){q('taskLog').value=a.task;q('taskLog').onchange();q('actual').focus();q('actual').select()}if(a.undo!=null&&confirm(t('撤销这条记录？','Undo this entry?'))){db.rows.splice(+a.undo,1);save();render()}};
 q('logform').onsubmit=e=>{e.preventDefault();const d=q('logDay').value,j=+q('taskLog').value;
 if(!d||d>today()){q('lognotice').textContent=t('请选择今天或以前的日期','Select today or an earlier day');return}
 db.rows.push({s:db.stage,d,j,w:+q('logWho').value,m:+q('actual').value,n:j===tasks().length-1});save();render();if(ok)q('lognotice').textContent=t('已保存 · ','Saved · ')+d+' · '+q('actual').value+' min'};
 q('exportlog').onclick=()=>{const csv=[['Date','Stage','Task','Worker','Minutes','Standby'],...db.rows.map(r=>[r.d,stages[r.s][0],rowTitle(r),choices[r.w],r.m,r.n])].map(a=>a.map(x=>JSON.stringify(String(x))).join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='work-log.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 render(true);
 return {get:()=>db,restore:x=>{if(x&&x.stamp>=db.stamp){db=x;save()}render(true)}};
})();
