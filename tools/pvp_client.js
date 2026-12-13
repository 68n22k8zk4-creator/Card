/* ================= ОНЛАЙН-БОЙ С ДРУГОМ ================= */
// Создатель комнаты (host) считает бой, гость (guest) получает состояние и отправляет свои ходы.
var MODE='bot';
const TURN_MS=60000;
let WS=null,syncQ=[],syncBusy=false,pendingAct=null,rewardWait=null,PVP_REW=null,lobbyCode=null;
function netSend(o){if(WS&&WS.readyState===1)WS.send(JSON.stringify(o))}
function snap(){return{round:G.round,turn:G.turn,over:G.over,prio:G.prio,forced:G.forced,timeUp:G.timeUp,lastPrio:G.lastPrio,rem:G.end-Date.now(),p:G.p}}
function emit(ev,d={},withState){if(MODE!=='host'||!G)return;netSend({t:'sync',ev,d,s:withState?snap():null})}
function connectWS(){
 return new Promise((res,rej)=>{
  if(WS&&WS.readyState===1)return res();
  const w=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');WS=w;
  const to=setTimeout(()=>rej(new Error('Нет связи с сервером')),8000);
  w.onopen=()=>netSend({t:'auth',token:NET.token});
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(er){return}if(m.t==='authed'){clearTimeout(to);res();return}onWS(m)};
  w.onerror=()=>{clearTimeout(to);rej(new Error('Нет связи с сервером'))};
  w.onclose=()=>{if(WS===w)WS=null;if(MODE!=='bot'&&G&&!G.over){toast('Связь с сервером потеряна');finish(0,'Связь потеряна')}};
 });
}
function pvpClose(){MODE='bot';syncQ=[];pendingAct=null;lobbyCode=null;if(WS){const w=WS;WS=null;try{netSend({t:'leave'});w.close()}catch(e){}}}

/* ---- лобби ---- */
function openLobby(){
 if(!NET.online){toast('Бой с другом работает только на сервере');return}
 if(!deckValid()){toast('Сначала собери колоду');return}
 showModal(`<h2>Бой с другом</h2><p>Создай комнату и отправь другу код, или введи код друга.</p>
 <div class="act"><button class="btn" data-a="mkroom">Создать комнату</button></div>
 <p style="margin-top:14px">Код комнаты</p><div class="act" style="margin-top:4px"><input id="roomCode" class="codein" maxlength="5" autocomplete="off" autocapitalize="characters" placeholder="ABCDE"><button class="btn" data-a="joinroom">Войти</button></div>
 <p class="hint2" id="lobbyMsg"></p><div class="act"><button class="btn ghost" data-a="cancelroom">Закрыть</button></div>`);
}
async function lobbyAct(a){
 const msg=t=>{const e=$('lobbyMsg');if(e)e.textContent=t};
 if(a==='cancelroom'){pvpClose();hideModal();return}
 try{await connectWS()}catch(e){msg(e.message);return}
 if(a==='mkroom')netSend({t:'create'});
 if(a==='joinroom'){const c=($('roomCode').value||'').trim().toUpperCase();if(c.length<4){msg('Введи код из 5 символов');return}netSend({t:'join',code:c});msg('Подключаемся…')}
}
$('mbox').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&['mkroom','joinroom','cancelroom'].includes(b.dataset.a)){sfx('click');lobbyAct(b.dataset.a)}});
function onWS(m){
 if(m.t==='err'){const e=$('lobbyMsg');if(e&&!$('modal').classList.contains('hide'))e.textContent=m.msg;else toast(m.msg);return}
 if(m.t==='created'){lobbyCode=m.code;showModal(`<h2>Комната создана</h2><p>Отправь другу код:</p><div class="roomcode">${m.code}</div><p class="hint2">Ждём, когда друг войдёт… Бой начнётся сам.</p><div class="act"><button class="btn ghost" data-a="copycode">Скопировать</button><button class="btn ghost" data-a="cancelroom">Отмена</button></div>`);return}
 if(m.t==='start'){hideModal();startPvp(m);return}
 if(m.t==='sync'){if(MODE==='guest'){syncQ.push(m);runQ()}return}
 if(m.t==='act'){if(MODE==='host'&&pendingAct){const r=pendingAct;pendingAct=null;r(m.a)}return}
 if(m.t==='reward'){PVP_REW=m;if(rewardWait){const r=rewardWait;rewardWait=null;r(m)}return}
 if(m.t==='left'){if(m.reward){PVP_REW=m.reward}if(G&&!G.over){toast('Соперник вышел');finish(1,'Соперник вышел из боя')}return}
}
$('mbox').addEventListener('click',e=>{const b=e.target.closest('[data-a="copycode"]');if(b&&lobbyCode){try{navigator.clipboard.writeText(lobbyCode);toast('Код скопирован')}catch(er){}}});

function startPvp(m){
 MODE=m.role;ac();uid=0;resolveAct=null;busy=false;PVP_REW=null;syncQ=[];
 hideScreens();$('menu').classList.add('hide');$('game').classList.remove('hide');$('tTimer').style.color='';
 clearInterval(timerInt);timerInt=setInterval(tickTimer,500);
 toast('Бой с '+m.foe.nick);
 if(MODE==='host'){G=newGamePvp(m.me,m.foe);setPrio(null);renderAll();emit('state',{},1);loop()}
 else{G=null;$('r0f').innerHTML=$('r0b').innerHTML=$('r1f').innerHTML=$('r1b').innerHTML='';$('tray').innerHTML='';setHint('Соперник готовит бой…')}
}

/* ---- хост ждёт ход гостя ---- */
function waitAct(ms){return new Promise(r=>{pendingAct=r;setTimeout(()=>{if(pendingAct===r){pendingAct=null;r(null)}},Math.max(0,ms))})}
async function remoteTurn(pi){
 const deadline=Date.now()+TURN_MS;
 for(let tries=0;tries<4&&!G.over;tries++){
  const a=await waitAct(deadline-Date.now());
  if(!a){toast('Соперник не успел сходить');emit('toast',{text:'Время хода вышло'});return}
  if(await execAction(pi,a))return;
  emit('turn',{pi,i:0,n:1,retry:1},1);
 }
}

/* ---- гость показывает бой ---- */
const fieldCards=g=>g?g.p.flatMap(P=>[...P.front,...P.back,...P.adv].filter(Boolean)):[];
function applyState(s){
 const old=new Map(fieldCards(G).map(c=>[c.uid,c.hp])),oh=G?G.p.map(P=>P.heroHp):null;
 const g=JSON.parse(JSON.stringify(s));g.p.reverse();g.turn=g.turn<0?-1:1-g.turn;g.end=Date.now()+g.rem;g.sel=null;
 G=g;renderAll();setPrio(G.prio);$('tRound').textContent=G.round;
 fieldCards(G).forEach(c=>{const o=old.get(c.uid);if(o===undefined||o===c.hp)return;const d=c.hp-o,el=cardEl(c.uid);floatText(el,(d>0?'+':'')+d,d>0?'heal':'');if(d<0){shake(el);sfx('hit')}});
 if(oh)G.p.forEach((P,i)=>{const d=P.heroHp-oh[i];if(d){floatText($('h'+i).querySelector('.av'),(d>0?'+':'')+d,d>0?'heal':'');if(d<0){shake($('h'+i));sfx('hero')}}});
}
const FLIP={'Вражеский герой повержен':'Твой герой пал','Твой герой пал':'Вражеский герой повержен','Твоя колода опустела первой':'Колода врага опустела первой','Колода врага опустела первой':'Твоя колода опустела первой'};
async function runQ(){
 if(syncBusy)return;syncBusy=true;
 while(syncQ.length&&MODE==='guest'){
  const m=syncQ.shift(),d=m.d||{};
  try{
   if(m.s)applyState(m.s);
   switch(m.ev){
    case'place':sfx('place');await placeAnim(cardEl(d.uid));break;
    case'adv':{sfx('swing');const el=cardEl(d.uid);if(el&&FXON())el.animate([{translate:`0 ${d.pi===0?-90:90}px`,opacity:.3},{translate:'0 0',opacity:1}],{duration:380/CFG.speed});if(d.pi===0)toast(`${(locate(d.uid)||{c:{}}).c.name} наступает`);break}
    case'atk':{const L=locate(d.s);const to=d.to.uid!=null?cardEl(d.to.uid):$('h'+(1-d.to.side)).querySelector('.av');if(L)await attackAnim(L.c,cardEl(d.s),to);break}
    case'prio':G.turn=-1;renderHero(0);renderHero(1);setHint('Раунд завершён…');await revealPrio(d.k);break;
    case'death':{const L=locate(d.uid);if(L)await killAnim(L.c,d.burned);sfx(d.burned?'burn':'death');break}
    case'expire':{const el=cardEl(d.uid);floatText(el,'в отбой','info');if(el&&FXON())await el.animate([{opacity:1},{opacity:0}],{duration:380/CFG.speed}).finished.catch(()=>{});break}
    case'spell':{const b=bonusStar(BONUS_BY_ID[d.id],d.star),gpi=1-d.pi;b._pi=gpi;if(gpi===1)toast('Враг: '+b.name);sfx('spell');
     await spellAnim(b,d.tuid!=null?cardEl(d.tuid):null,b.fx==='hstrike'?$('h'+(1-gpi)).querySelector('.av'):['hheal','herosh','haste'].includes(b.fx)?$('h'+gpi).querySelector('.av'):null);
     if(b.fx==='omen')toast(`Приоритет раунда: ${STA[b.stat]}`);break}
    case'toast':toast(d.text);break;
    case'turn':{const mine=1-d.pi===0;if(mine){resolveAct=()=>{};busy=false;clearSel();renderTray();sfx('turn');if(d.n>1)toast(`Действие ${d.i+1} из 2`);if(d.retry)toast('Этот ход нельзя — выбери другой')}else{resolveAct=null;clearSel();setHint('Ход соперника…')}break}
    case'end':if(G&&!G.over)finish(-d.r,FLIP[d.why]||d.why);break;
   }
  }catch(e){console.error(e)}
 }
 syncBusy=false;
}
function pvpReward(){
 return new Promise((res,rej)=>{
  if(PVP_REW){const r=PVP_REW;PVP_REW=null;return r.err?rej(new Error(r.err)):res(r)}
  rewardWait=m=>m.err?rej(new Error(m.err)):res(m);
  setTimeout(()=>{if(rewardWait){rewardWait=null;rej(new Error('Награда не пришла — проверь связь'))}},15000);
 });
}
$('bFriend').onclick=()=>{ac();sfx('click');openLobby()};
