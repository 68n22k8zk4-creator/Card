/* ================= ДАННЫЕ: 12 героев, 100 бойцов, 50 бонусов ================= */
const ST=[['s','Сила'],['l','Ловкость'],['u','Ум']];
const RAR={common:{n:'Обычная',c:'#8b8478',lvl:1},rare:{n:'Редкая',c:'#4e8fe0',lvl:2},epic:{n:'Эпическая',c:'#a65ae6',lvl:2},leg:{n:'Легендарная',c:'#f0a73a',lvl:3}};
const RAR_BY_IDX=['common','common','common','common','common','rare','rare','rare','epic','leg'];

// Герои: только ХП. Арты — из ARTIMG.
const HEROES=[
 ['ash','Рыцарь Пепла',34],['shade','Теневой Клинок',28],['necro','Некромант',30],['archer','Лучница Сумрака',29],
 ['bers','Берсерк Крови',36],['guard','Страж Склепа',38],['witch','Болотная Ведьма',30],['hunter','Охотник на Нежить',32],
 ['paladin','Падший Паладин',35],['archmage','Архимаг Бездны',29],['dragon','Драконоборец',36],['reaper','Жнец Душ',31]
].map(([id,name,hp])=>({id,name,hp,kind:'hero',rar:'epic'}));

// Расы и классы бойцов
const FAM=[
 {id:'sword',n:'Мечники',cat:'melee',w:{s:.45,l:.3,u:.25},hp:1,hue:30,skin:'#c49a74',names:['Новобранец','Ратник','Стражник','Наёмник','Латник','Ветеран клинка','Капитан стражи','Рыцарь Ордена','Клинок Рассвета','Король-воитель']},
 {id:'archer',n:'Лучники',cat:'ranged',w:{s:.22,l:.53,u:.25},hp:.9,hue:150,skin:'#c49a74',names:['Охотник','Следопыт','Стрелок','Арбалетчик','Егерь','Снайпер чащи','Лучник Сумрака','Страж леса','Око Бури','Королева Стрел']},
 {id:'mage',n:'Маги',cat:'ranged',w:{s:.12,l:.25,u:.63},hp:.85,hue:240,skin:'#c49a74',names:['Ученик мага','Чародей','Пиромант','Криомант','Заклинатель','Боевой маг','Чернокнижник','Магистр рун','Повелитель стихий','Архимаг Вечности']},
 {id:'orc',n:'Орки',cat:'melee',w:{s:.55,l:.27,u:.18},hp:1.15,hue:95,skin:'#5f8a3a',names:['Орк-громила','Орк-рубака','Орк-налётчик','Орк-копейщик','Орк-берсерк','Вожак орды','Кровавый клык','Боевой вождь','Разоритель','Владыка Орды']},
 {id:'ogre',n:'Огры',cat:'melee',w:{s:.64,l:.18,u:.18},hp:1.4,hue:40,skin:'#9a8460',names:['Огр-увалень','Огр-дубина','Огр-людоед','Огр-камнелом','Огр-обжора','Огр-вышибала','Огр-вожак','Каменный огр','Огр-исполин','Царь Огров']},
 {id:'fairy',n:'Феи',cat:'ranged',w:{s:.1,l:.45,u:.45},hp:.7,hue:300,skin:'#f0d0e0',names:['Светлячок','Пикси','Лесная фея','Фея росы','Фея шипов','Фея лунного света','Фея бурь','Фея снов','Тёмная фея','Королева фей']},
 {id:'undead',n:'Нежить',cat:'melee',w:{s:.42,l:.3,u:.28},hp:1,hue:175,skin:'#d8d0b8',names:['Скелет','Зомби','Упырь','Гуль','Скелет-воин','Рыцарь смерти','Призрак','Костяной страж','Лич-воитель','Король мёртвых']},
 {id:'dwarf',n:'Гномы',cat:'melee',w:{s:.45,l:.2,u:.35},hp:1.2,hue:20,skin:'#d0a07a',names:['Гном-рудокоп','Гном-кузнец','Гном-щитоносец','Гном-топорщик','Гном-подрывник','Гном-ветеран','Хранитель горна','Рунный страж','Тан Подгорья','Король-под-Горой']},
 {id:'rogue',n:'Тени',cat:'melee',w:{s:.3,l:.55,u:.15},hp:.85,hue:265,skin:'#b08a6a',names:['Карманник','Головорез','Разбойник','Ассасин','Ночной нож','Мастер ядов','Тень гильдии','Безликий','Клинок ночи','Принц воров']},
 {id:'demon',n:'Демоны',cat:'ranged',w:{s:.35,l:.2,u:.45},hp:1,hue:5,skin:'#a8322a',names:['Бес','Чертёнок огня','Культист','Суккуб','Адская гончая','Демон-заклинатель','Пламенный бес','Лорд пепла','Архидемон','Владыка Бездны']}
];
const BUDGET=[12,13,13,14,15,17,18,18,21,24];
const HPB={common:10,rare:12,epic:14,leg:16};
function hash(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
const UNITS=[];
FAM.forEach(f=>f.names.forEach((name,i)=>{
 const rar=RAR_BY_IDX[i],b=BUDGET[i],h=hash(f.id+i);
 const jit=k=>((h>>({s:0,l:5,u:10}[k]))%5-2)*.04;
 let ws={};ST.forEach(([k])=>ws[k]=Math.max(.06,f.w[k]+jit(k)));const sum=ws.s+ws.l+ws.u;
 const st={};let tot=0;ST.forEach(([k])=>{st[k]=Math.max(1,Math.round(b*ws[k]/sum));tot+=st[k]});
 const top=ST.map(x=>x[0]).sort((a,c)=>ws[c]-ws[a])[0];st[top]+=b-tot;
 const hp=Math.round((HPB[rar]+(h%3)-1)*f.hp);
 UNITS.push({id:f.id+i,fam:f.id,vi:i,name,cat:f.cat,rar,s:st.s,l:st.l,u:st.u,hp,armor:(RAR[rar].lvl>=2?RAR[rar].lvl-1:0)+(f.id==='dwarf'?1:0)});
}));

// 50 бонус-карт: [id, имя, эффект, сила, цель, редкость, стат]
const BONUS=[
 ['heal1','Малое зелье','heal',4,'own','common'],['heal2','Зелье крови','heal',6,'own','common'],['heal3','Эликсир жизни','heal',8,'own','rare'],['heal4','Слеза феникса','heal',12,'own','epic'],
 ['rage1','Руна ярости','rage',2,'own','common'],['rage2','Боевой клич','rage',3,'rare'==='x'?'':'own','rare'],['rage3','Знак берсерка','rage',4,'own','epic'],['rage4','Печать титана','rage',5,'own','leg'],
 ['str1','Зелье силы','stat',4,'own','common','s'],['str2','Перчатки гиганта','stat',6,'own','rare','s'],['agi1','Зелье ловкости','stat',4,'own','common','l'],['agi2','Крылья ветра','stat',6,'own','rare','l'],['int1','Зелье разума','stat',4,'own','common','u'],['int2','Корона мудреца','stat',6,'own','rare','u'],
 ['haste1','Эликсир спешки','haste',2,'none','rare'],['haste2','Свиток ускорения','haste',2,'none','epic'],
 ['fire1','Искра','fire',3,'foe','common'],['fire2','Огненный шар','fire',5,'foe','common'],['fire3','Молния','fire',7,'foe','rare'],['fire4','Гнев небес','fire',9,'foe','epic'],
 ['hit1','Метательный нож','hstrike',3,'none','common'],['hit2','Отравленная стрела','hstrike',5,'none','rare'],['hit3','Казнь','hstrike',7,'none','epic'],
 ['hh1','Бинты','hheal',4,'none','common'],['hh2','Святая вода','hheal',7,'none','rare'],['hh3','Благословение','hheal',10,'none','epic'],
 ['arm1','Кольчуга','armor',1,'own','common'],['arm2','Латы','armor',2,'rare'==='x'?'':'own','rare'],['arm3','Драконья чешуя','armor',3,'own','epic'],
 ['life1','Песочные часы','life',1,'own','common'],['life2','Камень вечности','life',2,'own','epic'],
 ['cur1','Проклятие','curse',2,'foe','common'],['cur2','Порча','curse',3,'foe','rare'],['cur3','Чёрная метка','curse',4,'foe','epic'],
 ['wk1','Сломанный меч','weaken',4,'foe','common','s'],['wk2','Путы','weaken',4,'foe','common','l'],['wk3','Помутнение','weaken',4,'foe','common','u'],
 ['rec1','Отзыв','recall',0,'own','rare'],['rec2','Портал','recall',0,'own','epic'],
 ['mh1','Круг исцеления','massheal',3,'none','rare'],['mh2','Роса жизни','massheal',5,'none','leg'],
 ['md1','Огненный дождь','massdmg',2,'none','rare'],['md2','Метеорит','massdmg',4,'none','leg'],
 ['frz1','Ледяные оковы','freeze',0,'foe','rare'],['frz2','Окаменение','freeze',0,'foe','epic'],
 ['om1','Знамение силы','omen',0,'none','rare','s'],['om2','Знамение ловкости','omen',0,'none','rare','l'],['om3','Знамение ума','omen',0,'none','rare','u'],
 ['vamp','Вампиризм','vamp',4,'foe','epic'],['shld','Купол героя','herosh',0,'none','leg']
].map(([id,name,fx,v,tgt,rar,stat])=>({id,name,fx,v,tgt,rar,stat,kind:'bonus'}));
const STN={s:'силе',l:'ловкости',u:'уму'},STA={s:'Сила',l:'Ловкость',u:'Ум'};
function bonusDesc(b){const v=b.v;return({
 heal:`+${v} ХП своей карте`,rage:`+${v} ко всем статам своей карты`,stat:`+${v} к ${STN[b.stat]} своей карты`,
 haste:'Следующий ход — 2 действия',fire:`${v} урона карте врага`,hstrike:`${v} урона вражескому герою`,hheal:`+${v} ХП твоему герою`,
 armor:`+${v} брони своей карте`,life:`Карта стоит на ${v} ${v>1?'раунда':'раунд'} дольше`,curse:`−${v} ко всем статам карты врага`,
 weaken:`−${v} к ${STN[b.stat]} карты врага`,recall:'Вернуть свою карту в руку здоровой',massheal:`+${v} ХП всем своим картам`,
 massdmg:`${v} урона всем картам врага`,freeze:'Карта врага не атакует в этом раунде',omen:`Приоритет раунда: ${STA[b.stat]}`,
 vamp:`${v} урона карте врага и +${v} ХП герою`,herosh:'Герой не получает урон в этом раунде'
})[b.fx]}
BONUS.forEach(b=>b.desc=bonusDesc(b));
const UNIT_BY_ID=Object.fromEntries(UNITS.map(u=>[u.id,u])),BONUS_BY_ID=Object.fromEntries(BONUS.map(b=>[b.id,b])),HERO_BY_ID=Object.fromEntries(HEROES.map(h=>[h.id,h]));


/* ================= ПРАВИЛА ПРОГРЕССА (общие для сервера и браузера) ================= */
const MAXSTAR=5,DECK_N=16,DECK_MAXB=6,DECK_MINU=10,DAILY_MS=20*3600e3;
const SLOTS=[['helm','Шлем'],['chest','Нагрудник'],['gloves','Перчатки'],['boots','Сапоги']];
const RLIST=['common','rare','epic','leg'];
const ANAMES={helm:['Кожаный капюшон','Стальной шлем','Шлем рыцаря смерти','Корона пепла'],chest:['Стёганка','Кольчуга стража','Латы Бездны','Доспех дракона'],gloves:['Кожаные перчатки','Боевые рукавицы','Длани тьмы','Перчатки титана'],boots:['Сапоги странника','Поножи латника','Сапоги тени','Поступь феникса']};
const ARMOR=[];SLOTS.forEach(([s])=>RLIST.forEach((r,i)=>ARMOR.push({id:s+i,slot:s,name:ANAMES[s][i],rar:r,ri:i,kind:'armor'})));
const ARMOR_BY_ID=Object.fromEntries(ARMOR.map(a=>[a.id,a]));
function armorStats(a,star=1){
 const hp=[2,4,6,9][a.ri]+(star-1),def=({helm:[0,0,0,1],chest:[0,1,1,2],gloves:[0,0,1,1],boots:[0,0,1,1]})[a.slot][a.ri]+(a.slot==='chest'?(star>=3)+(star>=5):star>=4?1:0);
 return{hp,def};
}
function unitStats(t,star=1){const k=star-1;return{s:t.s+k,l:t.l+k,u:t.u+k,hp:t.hp+2*k,armor:t.armor+Math.floor(k/2),life:(RAR[t.rar].lvl>=2?2:1)+(star>=4?1:0),ambush:(RAR[t.rar].lvl>=2||star>=3)?2:1}}
function bonusStar(b,star=1){const bb={...b,v:b.v?b.v+star-1:0,star};bb.desc=bonusDesc(bb);return bb}
const heroHp=(h,star=1)=>h.hp+4*(star-1);
const rint=n=>Math.floor(Math.random()*n);
function tmpl(it){return it.type==='unit'?UNIT_BY_ID[it.id]:it.type==='bonus'?BONUS_BY_ID[it.id]:it.type==='hero'?HERO_BY_ID[it.id]:ARMOR_BY_ID[it.id]}
function itemPower(it){const t=tmpl(it);if(it.type==='unit'){const s=unitStats(t,it.star);return s.s+s.l+s.u+s.hp*.6+s.armor*2}if(it.type==='bonus')return RLIST.indexOf(t.rar)*5+it.star*2+5;return 0}
const findIt=(s,iid)=>s.inv.find(x=>x.iid===iid);
function addItemTo(s,type,id){const it={iid:s.nid++,type,id,star:1};s.inv.push(it);return it}
function autoDeck(s){
 const by=type=>s.inv.filter(x=>x.type===type).sort((a,b)=>itemPower(b)-itemPower(a));
 const b=by('bonus').slice(0,5),u=by('unit').slice(0,DECK_N-b.length);
 s.deck=[...u,...b].map(x=>x.iid);
}
function deckValidOf(s){const items=s.deck.map(i=>findIt(s,i)).filter(Boolean);const u=items.filter(x=>x.type==='unit').length,b=items.length-u;return items.length===DECK_N&&u>=DECK_MINU&&b<=DECK_MAXB}
function heroTotalOf(s){const h=findIt(s,s.hero);let hp=heroHp(HERO_BY_ID[h.id],h.star),def=0;SLOTS.forEach(([sl])=>{const a=s.armor[sl]&&findIt(s,s.armor[sl]);if(a){const st=armorStats(ARMOR_BY_ID[a.id],a.star);hp+=st.hp;def+=st.def}});return{hp,def}}
function freshSave(){
 const s={v:1,gold:300,gems:20,inv:[],deck:[],hero:null,armor:{helm:null,chest:null,gloves:null,boots:null},daily:0,w:0,l:0,nid:1};
 const com=UNITS.filter(u=>u.rar==='common');
 FAM.forEach(f=>addItemTo(s,'unit',f.id+rint(5)));for(let i=0;i<3;i++)addItemTo(s,'unit',com[rint(com.length)].id);
 BONUS.filter(b=>b.rar==='common').sort(()=>Math.random()-.5).slice(0,6).forEach(b=>addItemTo(s,'bonus',b.id));
 ['ash','archer','necro'].forEach(h=>addItemTo(s,'hero',h));
 s.armor.helm=addItemTo(s,'armor','helm0').iid;s.armor.chest=addItemTo(s,'armor','chest0').iid;
 s.hero=s.inv.find(x=>x.type==='hero').iid;
 autoDeck(s);return s;
}
const CASES=[
 {id:'wood',n:'Деревянный сундук',cost:[150,0],cnt:3,odds:[80,17,3,0],pool:'mix',d:'3 карты, чаще обычные',col:'#8a6a3a'},
 {id:'silver',n:'Серебряный сундук',cost:[400,0],cnt:4,odds:[55,33,10,2],pool:'mix',guar:'rare',d:'4 карты, одна редкая или лучше',col:'#b8c4d0'},
 {id:'gold',n:'Золотой сундук',cost:[0,30],cnt:5,odds:[30,40,24,6],pool:'mix',guar:'epic',d:'5 карт, одна эпическая или лучше',col:'#f2c25a'},
 {id:'bonus',n:'Сундук бонусов',cost:[200,0],cnt:3,odds:[70,24,5,1],pool:'bonus',d:'3 бонус-карты',col:'#5aa6e6'},
 {id:'armor',n:'Оружейная',cost:[300,0],cnt:1,odds:[60,30,8,2],pool:'armor',d:'1 предмет брони',col:'#9aa8c0'},
 {id:'hero',n:'Призыв героя',cost:[0,60],cnt:1,odds:[100,0,0,0],pool:'hero',d:'Случайный герой',col:'#e04450'}
];
function rollRar(odds){let r=Math.random()*100;for(let i=0;i<4;i++){r-=odds[i];if(r<0)return RLIST[i]}return 'common'}
function rollItem(pool,rar){
 if(pool==='hero'){const h=HEROES[rint(HEROES.length)];return['hero',h.id]}
 if(pool==='armor'){const a=ARMOR.filter(x=>x.rar===rar);return['armor',a[rint(a.length)].id]}
 const isB=pool==='bonus'||(pool==='mix'&&Math.random()<.25);
 const src=(isB?BONUS:UNITS).filter(x=>x.rar===rar);const pick=src.length?src[rint(src.length)]:(isB?BONUS:UNITS)[0];
 return[isB?'bonus':'unit',pick.id];
}
const REWARD={win:[120,3],lose:[40,0],draw:[70,0]};
// Все действия: меняют сохранение и возвращают результат или {err}
const ACTIONS={
 daily(s,{},now=Date.now()){if(now-s.daily<DAILY_MS)return{err:'Награда ещё не готова'};s.daily=now;s.gold+=100;s.gems+=5;return{gold:100,gems:5}},
 openCase(s,{id}){const c=CASES.find(x=>x.id===id);if(!c)return{err:'Нет такого сундука'};
  if(s.gold<c.cost[0]||s.gems<c.cost[1])return{err:'Не хватает '+(c.cost[0]?'золота':'кристаллов')};
  s.gold-=c.cost[0];s.gems-=c.cost[1];const got=[];
  for(let i=0;i<c.cnt;i++){let r=rollRar(c.odds);if(i===0&&c.guar&&RLIST.indexOf(r)<RLIST.indexOf(c.guar))r=c.guar;const[t,id2]=rollItem(c.pool,r);got.push(addItemTo(s,t,id2))}
  return{got}},
 merge(s,{type,id,star}){star=+star;
  const inUse=x=>s.deck.includes(x.iid)||s.hero===x.iid||Object.values(s.armor).includes(x.iid);
  const g=s.inv.filter(x=>x.type===type&&x.id===id&&x.star===star).sort((a,b)=>inUse(a)-inUse(b));
  if(star>=MAXSTAR||g.length<2)return{err:'Нечего соединять'};
  const[gone,keep]=g;s.inv=s.inv.filter(x=>x.iid!==gone.iid);keep.star++;
  s.deck=s.deck.filter(x=>x!==gone.iid);if(s.hero===gone.iid)s.hero=keep.iid;SLOTS.forEach(([sl])=>{if(s.armor[sl]===gone.iid)s.armor[sl]=keep.iid});
  return{keep}},
 setDeck(s,{deck}){if(!Array.isArray(deck)||deck.length>DECK_N||new Set(deck).size!==deck.length)return{err:'Неверная колода'};
  const its=deck.map(i=>findIt(s,i));if(its.some(x=>!x||(x.type!=='unit'&&x.type!=='bonus')))return{err:'Неверная колода'};
  if(its.filter(x=>x.type==='bonus').length>DECK_MAXB)return{err:'Слишком много бонусов'};s.deck=deck.slice();return{}},
 autoDeck(s){autoDeck(s);return{}},
 setHero(s,{iid}){const h=findIt(s,iid);if(!h||h.type!=='hero')return{err:'Нет такого героя'};s.hero=iid;return{}},
 setArmor(s,{slot,iid}){if(!SLOTS.some(x=>x[0]===slot))return{err:'Нет слота'};if(!iid){s.armor[slot]=null;return{}}
  const a=findIt(s,iid);if(!a||a.type!=='armor'||ARMOR_BY_ID[a.id].slot!==slot)return{err:'Не подходит'};s.armor[slot]=iid;return{}},
 reward(s,{result}){const r=REWARD[result];if(!r)return{err:'Неверный результат'};s.gold+=r[0];s.gems+=r[1];if(result==='win')s.w++;if(result==='lose')s.l++;
  let drop=null;if(result==='win'&&Math.random()<.35){const[t,id]=rollItem('mix',rollRar([70,24,5,1]));drop=addItemTo(s,t,id)}
  return{gold:r[0],gems:r[1],drop}}
};
if(typeof module!=='undefined')module.exports={HEROES,UNITS,BONUS,ARMOR,CASES,ACTIONS,freshSave,deckValidOf,heroTotalOf,findIt,MAXSTAR};
