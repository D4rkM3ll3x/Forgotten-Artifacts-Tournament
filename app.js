// Rendering for the Teams, Brackets & Matches and Scoreboard views.
// Data lives in data.js. Texts for each language are in L below.
{
const lang=['ru','de'].includes(document.documentElement.lang)?document.documentElement.lang:'en';
const L={
 en:{
  tbd:'TBD',notSched:'Not scheduled yet',round:'Round',
  pairLater:'Pairings follow',qNoGame:'No game yet',qIn:'Main Event',qOut:'Out',qTie:'Tie',qCutLine:n=>'Top '+n+' advance to the Main Event',qQual:'Qualified',qWc:'Wildcard?',qWcLine:(x,y)=>'Places '+x+'–'+y+': potential Wildcards',qEmpty:'No qualifier games yet. Scheduled and played games appear here.',awaiting:'Awaiting teams',completed:'Completed',inProgress:'In progress',
  team:'Team',played:'Played',forfeit:'Forfeit',wildcard:'Wildcard',wcGame:'Wildcard match · Style Points only',qualified:'Qualified for the Main Event',playing:'Playing now',open:'Open',scheduled:'Scheduled',
  pairPrev:'Pairings for this round are published once the previous round is complete.',
  out:'Eliminated',standEmpty:'Standings appear here after the first results of Round 1 are reported.',
  spEmpty:'No Style Points awarded yet. Commentators award them during the Main Event.',
  soloEmpty:'No solo players at the moment.',discord:'Discord',form:'Form',
  thPlayer:'Player',thFaction:'Faction',thDiscord:'Discord'
 },
 de:{
  tbd:'Offen',notSched:'Noch kein Termin',round:'Runde',
  pairLater:'Paarungen folgen',qNoGame:'Noch kein Spiel',qIn:'Hauptturnier',qOut:'Raus',qTie:'Gleichstand',qCutLine:n=>'Die besten '+n+' ziehen ins Hauptturnier ein',qQual:'Qualifiziert',qWc:'Wildcard?',qWcLine:(x,y)=>'Plätze '+x+'–'+y+': mögliche Wildcards',qEmpty:'Noch keine Quali-Spiele. Angesetzte und gespielte Spiele erscheinen hier.',awaiting:'Warten auf Teams',completed:'Abgeschlossen',inProgress:'Läuft',
  team:'Team',played:'Gespielt',forfeit:'Kampflos',wildcard:'Wildcard',wcGame:'Wildcard-Spiel · nur Style Points',qualified:'Fürs Hauptturnier qualifiziert',playing:'Läuft gerade',open:'Offen',scheduled:'Angesetzt',
  pairPrev:'Paarungen für diese Runde erscheinen, sobald die vorherige Runde abgeschlossen ist.',
  out:'Ausgeschieden',standEmpty:'Die Tabelle erscheint, sobald die ersten Ergebnisse aus Runde 1 gemeldet sind.',
  spEmpty:'Noch keine Style Points vergeben. Die Kommentatoren vergeben sie während des Hauptturniers.',
  soloEmpty:'Aktuell keine Einzelspieler.',discord:'Discord',form:'Form',
  thPlayer:'Spieler',thFaction:'Fraktion',thDiscord:'Discord'
 },
 ru:{
  tbd:'Не определено',notSched:'Время не назначено',round:'Раунд',
  pairLater:'Пары позже',qNoGame:'Ещё не играла',qIn:'Основной этап',qOut:'Выбыла',qTie:'Ничья',qCutLine:n=>'Лучшие '+n+' проходят в основной этап',qQual:'Прошла',qWc:'Вайлдкард?',qWcLine:(x,y)=>'Места '+x+'–'+y+': возможные вайлдкарды',qEmpty:'Отборочных игр пока нет. Назначенные и сыгранные игры появятся здесь.',awaiting:'Ожидание команд',completed:'Завершён',inProgress:'Идёт',
  team:'Команда',played:'Сыгран',forfeit:'Техническое поражение',wildcard:'Вайлдкард',wcGame:'Матч вайлдкардов · только очки стиля',qualified:'Прошли в основной этап',playing:'Идёт сейчас',open:'Открыт',scheduled:'Назначен',
  pairPrev:'Пары этого раунда публикуются после завершения предыдущего.',
  out:'Выбыли',standEmpty:'Таблица появится после первых результатов раунда 1.',
  spEmpty:'Очки стиля ещё не начислены. Комментаторы начисляют их во время основного этапа.',
  soloEmpty:'Сейчас нет игроков без команды.',discord:'Discord',form:'Форма',
  thPlayer:'Игрок',thFaction:'Фракция',thDiscord:'Discord'
 }
}[lang];
// faction names per language (data.js uses the English names)
const FX={ru:{'Necrons':'Некроны','Space Marines':'Космический десант','Astra Militarum':'Имперская Гвардия','Orks':'Орки','Tyranids':'Тираниды','Chaos Space Marines':'Космодесант Хаоса',"T'au":'Тау','Craftworld Aeldari':'Крафтворлдские Эльдары','Adeptus Mechanicus':'Адептус Механикус','Adepta Sororitas':'Сёстры Битвы','Drukhari':'Друкхари'}}[lang]||{};
const fxn=f=>FX[f]||f;
T._={n:'TBD',p:[],ph:1};
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const opt=x=>x?esc(x):'<span class="tbdn">?</span>';
const optF=x=>opt(x&&fxn(x));
// players of a team; optional list of names limits it to one match's line-up
const pl=(k,only)=>T[k].wcard?L.tbd:T[k].p.filter(x=>!only||only.includes(x[0])).map(x=>x[0]+' ('+(x[1]?fxn(x[1]):'?')+')').join(' · ');
const nm=k=>(T[k].ph?'<span class="tbdn">'+L.tbd+'</span>':T[k].wcard?'<span class="wcq">'+L.wildcard+'</span>':esc(T[k].n))+(T[k].wc?' <span class="tag">WC</span>':'');
const stTxt=s=>s==='Not scheduled yet'?L.notSched:s;
// records before each round: rounds -> {rec, form, before}
const record=rounds=>{
 const rec={},form={},before=[];Object.keys(T).forEach(k=>{rec[k]=[0,0];form[k]=[]});
 rounds.forEach(ms=>{
  const snap={};Object.keys(T).forEach(k=>snap[k]=rec[k].slice());before.push(snap);
  ms.forEach(m=>{if(!m[2])return;const w=m[2],l=m[0]===w?m[1]:m[0];rec[w][0]++;rec[l][1]++;form[w].push('W');form[l].push('L')});
 });
 return {rec,form,before};
};
const QGs=typeof QG!=='undefined'?QG:[],QC=typeof QCUT!=='undefined'?QCUT:10,QW=typeof QWC!=='undefined'?QWC:0;
const M=record(R),Q=record([QGs]);
const MN=typeof MAIN!=='undefined'?MAIN.filter(k=>T[k]):[];
const WC=typeof WCS==='number'?WCS:0;
// a wildcard game: neither team is one of the Main Event teams. It doesn't count for the ranking, only for Style Points.
const isWc=m=>MN.length>0&&!T[m[0]].ph&&!MN.includes(m[0])&&!MN.includes(m[1]);
const rec=M.rec,form=M.form;
// registered teams and solo players
const real=Object.keys(T).filter(k=>!T[k].ph&&!T[k].wcard&&!T[k].adhoc);
document.getElementById('teams').innerHTML=real.slice().sort((x,y)=>T[x].n.localeCompare(T[y].n)).map(k=>`<div class="box tcard"><h4>${nm(k)}</h4><ul class="pl">${T[k].p.map(x=>`<li><span class="pn">${esc(x[0])}</span><span class="pf">${optF(x[1])}</span><span class="pd">${L.discord}: ${opt(x[2])}</span></li>`).join('')}</ul></div>`).join('');
document.getElementById('tcount').textContent=real.length;
document.getElementById('scount').textContent=S.length;
document.getElementById('solo').innerHTML=S.length?S.map(x=>`<li><b>${esc(x[0])}</b>${x[3]?` <span class="tag">${esc(x[3])}</span>`:''}<span class="sf">${optF(x[1])}</span><span class="sd">${L.discord}: ${opt(x[2])}</span></li>`).join(''):`<li class="sd">${L.soloEmpty}</li>`;
// swiss columns for a set of rounds
const swiss=(rounds,before,lab)=>rounds.map((ms,i)=>{
 const status=ms.length===0?L.pairLater:ms.every(m=>T[m[0]].ph)?L.awaiting:ms.every(m=>m[2])?L.completed:L.inProgress;
 // empty main event rounds 2–5: show the possible record groups with TBD games as a visual preview
 if(!ms.length&&rounds===R&&i>=1&&R[0].length&&MN.length){
  const pair=R[0].filter(m=>!isWc(m)).length>>1,wcN=R[0].filter(isWc).length;
  const tbd=`<div class="mini open"><div><span><span class="abm">A</span><span class="tbdn">${L.tbd}</span></span><span class="r"></span></div><div><span><span class="abm">B</span><span class="tbdn">${L.tbd}</span></span><span class="r"></span></div></div>`;
  const grp=(lab2,k)=>k?`<div class="grpb"><p class="lab">${lab2}</p>${tbd.repeat(k)}</div>`:'';
  // round 2 shows the real number of games per group; later rounds one example game per possible record
  const recs=Array.from({length:i+1},(_,w)=>(i-w)+'–'+w);
  return `<div class="rcol"><h4>${lab} ${i+1}<small>${status}</small></h4><div class="empty">${L.pairPrev}</div>${recs.map(r=>grp(r,i===1?pair:1)).join('')}${wcN?grp(L.wildcard,wcN).replace('class="grpb"','class="grpb wc"'):''}</div>`;
 }
 if(!ms.length)return `<div class="rcol"><h4>${lab} ${i+1}<small>${status}</small></h4><div class="empty">${L.pairPrev}</div></div>`;
 // group by record; a game between two different records gets its own group ("1–0 / 0–1") placed between them
 const sc=r=>r.split(' / ').reduce((s,x)=>s+(+x.split('–')[0]-+x.split('–')[1]),0)/r.split(' / ').length;
 const g={};ms.forEach(m=>{let r;if(rounds===R&&isWc(m))r='WC';else{const a=before[i][m[0]].join('–'),b=before[i][m[1]].join('–');r=a===b?a:[a,b].sort((x,y)=>sc(y)-sc(x)).join(' / ')}(g[r]=g[r]||[]).push(m)});
 const keys=Object.keys(g).sort((x,y)=>(x==='WC')-(y==='WC')||sc(y)-sc(x));
 return `<div class="rcol"><h4>${lab} ${i+1}<small>${status}</small></h4>`+keys.map(r=>`<div class="grpb${r==='WC'?' wc':''}"><p class="lab">${r==='WC'?L.wildcard:r}</p>`+g[r].map(m=>{
  const row=(k,ab)=>`<div class="${m[2]?(m[2]===k?'w':'l'):''}"><span><span class="abm">${ab}</span>${T[k].ph?'<span class="tbdn">'+L.tbd+'</span>':nm(k)}</span><span class="r">${m[2]?(m[2]===k?'W':'L'):''}</span></div>`;
  return `<div class="mini${m[2]?'':' open'}">${row(m[0],'A')}${row(m[1],'B')}</div>`}).join('')+'</div>').join('')+'</div>';
}).join('');
document.getElementById('swiss').innerHTML=swiss(R,M.before,L.round);
if(document.getElementById('qstand')){
 // qualifier standings with cut line
 const played=k=>Q.rec[k][0]+Q.rec[k][1];
 // a team in a game that is being played right now has met the one-game requirement
 const liveT=new Set(QGs.filter(m=>!m[2]&&m[3]&&m[3][0]==='!').flatMap(m=>[m[0],m[1]]));
 const act=k=>played(k)>0||liveT.has(k);
 const inM=k=>MN.includes(k);
 const qs=real.slice().sort((x,y)=>act(y)-act(x)||Q.rec[y][0]-Q.rec[x][0]||Q.rec[x][1]-Q.rec[y][1]||inM(y)-inM(x)||T[x].n.localeCompare(T[y].n));
 const anyQ=QGs.some(m=>m[2]);
 const key=k=>Q.rec[k].join('-');
 const tieKey=!MN.length&&qs.length>QC&&act(qs[QC-1])&&key(qs[QC-1])===key(qs[QC])?key(qs[QC-1]):null;
 // after the organizer's decision: teams outside the Main Event on the record of the wildcard places are wildcard candidates
 const wcRec=new Set(qs.slice(QC,QC+QW).filter(k=>!inM(k)&&act(k)).map(key));
 let qr=0,qp='';
 document.getElementById('qcount').textContent=real.length;
 document.getElementById('qcut').textContent=QC;
 document.getElementById('qstand').innerHTML=qs.map((k,i)=>{
  const p=played(k),on=act(k);
  if(on&&key(k)!==qp){qr=i+1;qp=key(k)}
  const st=MN.length?(inM(k)?[' in',L.qQual]:[' out',L.qOut]):!on?['',L.qNoGame]:tieKey&&key(k)===tieKey?[' live',L.qTie]:i<QC?[' in',L.qIn]:i<QC+QW?[' wc',L.qWc]:[' out',L.qOut];
  const row=`<tr class="${i<QC&&on?'qin':''}"><td class="rk">${on?qr:'–'}</td><td><span class="tm">${nm(k)}</span><span class="fx">${esc(T[k].p.map(x=>x[0]).join(' · '))}${liveT.has(k)?` · ${L.playing}`:''}</span></td><td class="n hm">${p}</td><td class="n">${Q.rec[k][0]}</td><td class="n">${Q.rec[k][1]}</td><td><span class="chip${st[0]}">${st[1]}</span></td></tr>`;
  return row+(anyQ&&i===QC-1&&qs.length>QC?`<tr class="cutrow"><td colspan="6"><span>${L.qCutLine(QC)}</span></td></tr>`:'');
 }).join('');
}
// one match card: [teamA, teamB, winner or '', status]
const card=(m,no)=>{
 const done=!!m[2],side=(k,c)=>`<div class="side ${c}${done&&m[2]!==k?' lose':''}"><span class="ab">${L.team} ${c.toUpperCase()}</span><h5>${nm(k)}${done?`<span class="res ${m[2]===k?'W':'L'}">${m[2]===k?'W':'L'}</span>`:''}</h5><p>${esc(pl(k,m[4]&&m[4][k]))}</p></div>`;
 const notS=!m[3]||m[3]==='Not scheduled yet',now=!!m[3]&&m[3][0]==='!';
 const mid=done?`<div class="mid"><div class="score">${m[2]===m[0]?'1 – 0':'0 – 1'}</div>${m[3]&&!notS?`<span class="st">${esc(m[3])}</span>`:''}<span class="chip">${m[4]&&m[4].ff?L.forfeit:L.played}</span></div>`:`<div class="mid"><div class="score">vs</div><span class="st">${esc(stTxt((m[3]||'Not scheduled yet').replace(/^!/,'')))}</span><span class="chip${notS?'':' live'}">${notS?L.open:now?L.playing:L.scheduled}</span></div>`;
 const wcg=no==='WC';
 return `<div class="match${no?' num':''}${wcg?' wcm':''}">${no?`<span class="mno${wcg?' wcn':''}" aria-label="${wcg?L.wcGame:'Game '+no}">${no}</span>`:''}${side(m[0],'a')}${mid.replace('<div class="mid">',wcg?`<div class="mid"><span class="wctag">${L.wcGame}</span>`:'<div class="mid">')}${side(m[1],'b')}${m[5]?`<p class="mnote">${esc(m[5])}</p>`:''}</div>`;
};
// qualifier games, newest on top: scheduled (latest date first), then playing now, then played (newest first).
// Keep QG in date order within scheduled and within played games.
const ql=document.getElementById('qlist');
if(ql){
 const done=QGs.filter(m=>m[2]),live=QGs.filter(m=>!m[2]&&m[3]&&m[3][0]==='!'),open=QGs.filter(m=>!m[2]&&!(m[3]&&m[3][0]==='!'));
 // games are numbered in the order they were (or will be) played: #1 is the first game
 const no=new Map([...done,...live,...open].map((m,i)=>[m,i+1]));
 ql.innerHTML=QGs.length?[...open.slice().reverse(),...live,...done.slice().reverse()].map(m=>card(m,no.get(m))).join(''):Array(3).fill(['_','_','','Not scheduled yet']).map(m=>card(m)).join('');
}
// round detail: qualifier rounds first, then main event rounds
const sel=document.getElementById('rsel'),list=document.getElementById('rlist');
const ALL=R.map((ms,i)=>({lab:L.round+' '+(i+1),ms}));
let cur=ALL.findIndex(r=>!r.ms.length||r.ms.some(m=>!m[2]));if(cur<0)cur=ALL.length-1;
const drawR=()=>{
 sel.innerHTML=ALL.map((r,i)=>`<button type="button" id="rbtn${i+1}" aria-pressed="${i===cur}" data-r="${i}">${r.lab}</button>`).join('');
 const ms=ALL[cur].ms;
 // main event games are numbered across rounds: round 1 is #1–#5, round 2 continues at #6, ...
 // wildcard games are marked WC and not counted in the numbering
 let n=R.slice(0,cur).reduce((n,r)=>n+r.filter(m=>!isWc(m)).length,0);
 list.innerHTML=ms.length?ms.map(m=>card(m,T[m[0]].ph?0:isWc(m)?'WC':++n)).join(''):`<div class="empty">${L.pairPrev}</div>`;
};
sel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=+b.dataset.r;drawR()});
drawR();
// qualified teams above the main event bracket
const mt=document.getElementById('mainteams');
if(mt&&MN.length)mt.innerHTML=`<p class="lab">${L.qualified} (${MN.length})</p><ul>${MN.slice().sort((x,y)=>T[x].n.localeCompare(T[y].n)).map(k=>`<li>${esc(T[k].n)}</li>`).join('')}${`<li class="wc">${L.wildcard}</li>`.repeat(WC)}</ul>`;
if(typeof QDONE!=='undefined'&&QDONE)document.querySelectorAll('#qualifier h2,#qstandings h2').forEach(h=>h.insertAdjacentHTML('beforeend',` <span class="chip">${L.completed}</span>`));
// current main event round next to the "live" note on the scoreboard
const ml=document.getElementById('melive');
if(ml){let r=R.findIndex(ms=>!ms.length||ms.some(m=>!m[2]));if(r<0)r=R.length-1;ml.textContent+=' · '+L.round+' '+(r+1)}
// standings
const OU=typeof OUT!=='undefined'?OUT:[];
const st=(MN.length?MN:real).slice().sort((x,y)=>OU.includes(x)-OU.includes(y)||rec[y][0]-rec[x][0]||rec[x][1]-rec[y][1]||T[x].n.localeCompare(T[y].n));
let rank=0,prev='';
const anyPlayed=R.some(ms=>ms.some(m=>m[2]));
document.getElementById('stand').innerHTML=!anyPlayed&&!MN.length?`<tr><td colspan="6" class="emptyrow">${L.standEmpty}</td></tr>`:st.map((k,i)=>{const out=OU.includes(k);const key=rec[k].join();if(!out&&key!==prev){rank=anyPlayed?i+1:'–';prev=key}
 const fm=form[k].map(r=>`<i class="${r}">${r}</i>`).join('')+'<i class="O"></i>'.repeat(5-form[k].length);
 return `<tr${out?' class="out"':''}><td class="rk">${out?'–':rank}</td><td><span class="tm">${nm(k)}</span>${out?`<span class="chip">${L.out}</span>`:''}<span class="fx">${esc(pl(k))}</span></td><td class="n hm">${rec[k][0]+rec[k][1]}</td><td class="n">${rec[k][0]}</td><td class="n">${rec[k][1]}</td><td class="hm"><span class="form" aria-label="${L.form}">${fm}</span></td></tr>`}).join('');
// style points
const mx=SP.length?SP[0][1]:1;
document.getElementById('sp').innerHTML=SP.length?SP.map((r,i)=>`<li><div class="top"><span><b>${i+1}.</b> ${nm(r[0])}</span><b>${r[1]}</b></div><div class="bar"><span style="width:${r[1]/mx*100}%"></span></div><div class="why">${esc(r[2])}</div></li>`).join(''):`<li class="empty">${L.spEmpty}</li>`;
// routing
const views=['rulebook','teams','matches','scoreboard'];
const route=()=>{
 const h=location.hash.slice(1);
 const v=views.includes(h)?h:'rulebook';
 views.forEach(x=>{document.getElementById('v-'+x).hidden=x!==v});
 document.querySelectorAll('.tabs a').forEach(a=>{if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(views.includes(h))window.scrollTo(0,0);
 // keep the current view when switching language
 document.querySelectorAll('.lang a').forEach(a=>{a.href=a.dataset.base+(views.includes(h)?'#'+h:'')});
};
window.addEventListener('hashchange',route);route();
// top bar: one row when it fits, otherwise title + language on top and tabs below
const bar=document.querySelector('.topbar .in');
const fit=()=>{bar.classList.remove('stack');if(bar.scrollWidth>bar.clientWidth+1)bar.classList.add('stack')};
const barRO=new ResizeObserver(fit);barRO.observe(document.body);
if(document.fonts)document.fonts.ready.then(fit);
fit();
}
