const ARTIMG={};
{
const IC={
s:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 19L17 7M14 4h6v6M4 16l4 4M3 21l2-2"/></svg>',
l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 20C8 10 14 6 21 3c-3 7-7 13-17 17zM9 15l-5 5"/></svg>',
z:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>',
u:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
melee:'<svg viewBox="0 0 24 24" fill="none" stroke="#ffcf8a" stroke-width="2.6" stroke-linecap="round"><path d="M14 4l6 0 0 6-10 10-6-6zM4 20l3-3"/></svg>',
ranged:'<svg viewBox="0 0 24 24" fill="none" stroke="#9fd0ff" stroke-width="2.4" stroke-linecap="round"><path d="M6 3c8 3 8 15 0 18M6 3v18M3 12h18M17 9l4 3-4 3"/></svg>',
snd:'<svg viewBox="0 0 24 24" fill="none" stroke="#d6aa5a" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4zM16 8a5 5 0 010 8M19 5a9 9 0 010 14"/></svg>',
mute:'<svg viewBox="0 0 24 24" fill="none" stroke="#6b6155" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>'
};
/* ================= ПРОЦЕДУРНЫЕ АРТЫ ================= */
const hsl=(h,s,l)=>`hsl(${(h%360+360)%360},${s}%,${l}%)`;
const SCENE={
 sword:'<path d="M0 96h8V78l4-4 4 4v18h10V84h6v-8l5-5 5 5v8h6v12h12V70l6-8 6 8v26h28v24H0z"/>',
 archer:'<path d="M0 120V88l6-14 5 14 4-22 6 22 5-12 4 12 6-24 6 24 4-10 4 10 6-20 6 20 5-14 5 14 6-26 6 26 4-10 4 10v32z"/>',
 mage:'<path d="M0 120V96h14V58l6-10 6 10v38h30V80h4l4-8 4 8h4v16h28v24z"/>',
 orc:'<path d="M0 120V92l10-6 12 8 6-12 10 10 14-4 10 8 12-10 14 8 12-6v32z"/>',
 ogre:'<path d="M0 120V86c10-8 24-10 34-2 8-10 22-10 30 0 10-8 26-6 36 4v32z"/>',
 fairy:'<path d="M0 120V94c6 0 8-12 14-12s6 12 12 12 8-16 16-16 8 16 14 16 6-10 12-10 8 10 14 10 6-8 18-6v32z"/><circle cx="18" cy="30" r="1.2"/><circle cx="80" cy="22" r="1"/><circle cx="70" cy="50" r="1.3"/>',
 undead:'<path d="M0 120V100h8V88h2v-4h4v4h2v12h18v-6c0-6 8-6 8 0v6h20V86h2v-4h4v4h2v14h30v20z"/>',
 dwarf:'<path d="M0 120V60l14-16 10 10 12-20 14 14 12-18 14 22 12-10 12 18v60zM40 120V96c0-8 20-8 20 0v24z"/>',
 rogue:'<path d="M0 120V84h12l6-8 6 8h8V70h14l4-6 4 6h10v12h10l8-10 8 10h10v38z"/>',
 demon:'<path d="M0 120V98l8-16 6 10 8-22 6 18 10-12 6 14 8-24 8 22 8-14 6 16 10-20 6 30v20z"/>'
};
function headSvg(f,a,sk,ac,h){
 const eye=`<g fill="${a}"><ellipse cx="44.5" cy="45" rx="2.4" ry="1.4"/><ellipse cx="55.5" cy="45" rx="2.4" ry="1.4"/></g><g fill="${a}" opacity=".35"><ellipse cx="44.5" cy="45" rx="5" ry="3"/><ellipse cx="55.5" cy="45" rx="5" ry="3"/></g>`;
 const face=`<ellipse cx="50" cy="46" rx="11" ry="13" fill="${sk}"/><ellipse cx="50" cy="50" rx="11" ry="9" fill="#000" opacity=".18"/>`;
 switch(f){
 case'sword':return `${face}<path d="M37 46c0-14 6-21 13-21s13 7 13 21v6H37z" fill="${ac}"/><path d="M37 46c0-14 6-21 13-21s13 7 13 21" fill="none" stroke="#fff3" stroke-width="1.2"/><rect x="40" y="42" width="20" height="5" rx="1.5" fill="#000"/><path d="M50 24v-6" stroke="${a}" stroke-width="2"/><path d="M47 18c2-6 4-6 6 0" fill="${a}"/>${eye}`;
 case'archer':return `${face}<path d="M34 50c0-18 7-27 16-27s16 9 16 27l-4 8c0-12-5-20-12-20s-12 8-12 20z" fill="${ac}"/>${eye}`;
 case'mage':return `${face}<path d="M30 38h40l-6-3-14-26-6 18z" fill="${ac}"/><circle cx="50" cy="20" r="2" fill="${a}"/><path d="M42 52c2 10 6 14 8 14s6-4 8-14" fill="#ddd" opacity=".85"/>${eye}`;
 case'orc':return `${face}<path d="M38 40l24 0" stroke="#000" stroke-width="3" opacity=".4"/><path d="M44 55l-2-6 3 2zM56 55l2-6-3 2z" fill="#f2ead8"/><path d="M38 34c4-8 20-8 24 0" fill="none" stroke="#000" stroke-width="2" opacity=".3"/>${eye}`;
 case'ogre':return `<ellipse cx="50" cy="44" rx="15" ry="15" fill="${sk}"/><ellipse cx="50" cy="50" rx="13" ry="9" fill="#000" opacity=".2"/><path d="M38 36c6-4 18-4 24 0" stroke="#000" stroke-width="3" opacity=".35"/><path d="M42 56l1-5 2 4zM58 56l-1-5-2 4z" fill="#eee"/>${eye}`;
 case'fairy':return `<ellipse cx="50" cy="46" rx="9" ry="11" fill="${sk}"/><path d="M40 44c-2-14 6-20 10-20s14 4 10 22c-2-8-6-12-10-12s-8 4-10 10z" fill="${ac}"/><g fill="${a}"><circle cx="46" cy="45" r="1.4"/><circle cx="54" cy="45" r="1.4"/></g><path d="M44 26l-6-10M56 26l6-10" stroke="${ac}" stroke-width="1.4"/><circle cx="38" cy="16" r="1.8" fill="${a}"/><circle cx="62" cy="16" r="1.8" fill="${a}"/>`;
 case'undead':return `<ellipse cx="50" cy="44" rx="11" ry="13" fill="${sk}"/><path d="M42 54h16v6H42z" fill="${sk}"/><path d="M44 54v6M48 54v6M52 54v6M56 54v6" stroke="#000" stroke-width=".8"/><ellipse cx="45" cy="45" rx="3.4" ry="3.8" fill="#000"/><ellipse cx="55" cy="45" rx="3.4" ry="3.8" fill="#000"/><circle cx="45" cy="45" r="1.4" fill="${a}"/><circle cx="55" cy="45" r="1.4" fill="${a}"/><path d="M49 49l1 3 1-3z" fill="#000"/>`;
 case'dwarf':return `${face}<path d="M37 42c0-12 6-17 13-17s13 5 13 17z" fill="${ac}"/><path d="M36 42h28" stroke="#c9a24a" stroke-width="2.5"/><path d="M38 50c0 16 6 24 12 24s12-8 12-24c-4 4-8 5-12 5s-8-1-12-5z" fill="${hsl(h+20,45,42)}"/><path d="M50 56v16M45 56l2 14M55 56l-2 14" stroke="#000" stroke-width=".6" opacity=".4"/>${eye}`;
 case'rogue':return `<path d="M33 52c0-20 8-29 17-29s17 9 17 29l-3 6H36z" fill="${ac}"/><ellipse cx="50" cy="47" rx="10" ry="11" fill="#000"/><path d="M40 50h20v8H40z" fill="${hsl(h,20,14)}"/>${eye}`;
 case'demon':return `${face}<path d="M40 36c-6-2-10-10-8-18 4 6 8 8 12 10zM60 36c6-2 10-10 8-18-4 6-8 8-12 10z" fill="#2a1a14"/><path d="M44 54c4 3 8 3 12 0" stroke="#000" stroke-width="1.2" fill="none"/>${eye}`;
 }
}
function weaponSvg(f,a,ac,h){
 switch(f){
 case'sword':return `<path d="M78 16l3 62-3 4-3-4z" fill="#d4dbe3"/><path d="M78 18v58" stroke="#fff" stroke-width=".6" opacity=".7"/><rect x="70" y="80" width="16" height="3" rx="1" fill="#b08a3a"/><rect x="76.5" y="83" width="3" height="12" fill="#3a2a18"/><path d="M12 62l16-5 16 5v16c0 12-8 18-16 21-8-3-16-9-16-21z" fill="${ac}" stroke="#c9a24a" stroke-width="1.5"/><circle cx="28" cy="74" r="4" fill="${a}"/>`;
 case'archer':return `<path d="M82 12c15 22 15 60 0 84" fill="none" stroke="#6a4a2a" stroke-width="3.2"/><path d="M82 12v84" stroke="#e8e0d0" stroke-width=".8"/><path d="M82 54H46" stroke="#cfc6b6" stroke-width="1.4"/><path d="M46 54l5-3v6z" fill="${a}"/><circle cx="46" cy="54" r="4" fill="${a}" opacity=".35"/>`;
 case'mage':return `<path d="M80 14v96" stroke="#4a3220" stroke-width="3"/><circle cx="80" cy="14" r="6.5" fill="${a}"/><circle cx="80" cy="14" r="13" fill="${a}" opacity=".25"/><circle cx="24" cy="72" r="7" fill="${a}" opacity=".8"/><circle cx="24" cy="72" r="14" fill="${a}" opacity=".2"/>`;
 case'orc':return `<path d="M80 14v96" stroke="#4a3220" stroke-width="4"/><path d="M80 20c14 2 20 12 18 24-6-6-12-6-18-4z" fill="#9aa0a6"/><path d="M80 20c-10 4-14 12-12 20 4-4 8-4 12-4z" fill="#7a8088"/>`;
 case'ogre':return `<path d="M76 108l8-70" stroke="#5a3a1c" stroke-width="5" stroke-linecap="round"/><ellipse cx="85" cy="30" rx="10" ry="15" fill="#6a4424" transform="rotate(8 85 30)"/><g fill="#ccc"><circle cx="80" cy="24" r="1.6"/><circle cx="90" cy="30" r="1.6"/><circle cx="84" cy="38" r="1.6"/></g>`;
 case'fairy':return `<path d="M50 70c-26-30-44-16-38 4 4 12 22 10 38-4zM50 70c26-30 44-16 38 4-4 12-22 10-38-4z" fill="${a}" opacity=".35" stroke="${a}" stroke-width=".8"/><path d="M50 72c-18 14-30 24-24 34 6 6 16-4 24-34zM50 72c18 14 30 24 24 34-6 6-16-4-24-34z" fill="${a}" opacity=".25"/><path d="M76 40l-12 30" stroke="#e8d0a0" stroke-width="1.4"/><circle cx="76" cy="40" r="3" fill="#fff"/><circle cx="76" cy="40" r="8" fill="${a}" opacity=".35"/>`;
 case'undead':return `<path d="M80 10v100" stroke="#3a3028" stroke-width="3"/><path d="M80 14c-18-4-34 4-44 18 14-8 28-10 44-6z" fill="#b8c4ce"/><path d="M36 32c14-8 28-10 44-6" stroke="${a}" stroke-width=".8" opacity=".7"/>`;
 case'dwarf':return `<path d="M80 30v80" stroke="#4a3220" stroke-width="4"/><rect x="68" y="16" width="24" height="16" rx="2" fill="#8a9098"/><rect x="68" y="16" width="24" height="16" rx="2" fill="none" stroke="#c9a24a" stroke-width="1.2"/><path d="M74 24h12" stroke="${a}" stroke-width="1.6"/>`;
 case'rogue':return `<path d="M18 64l7-24 2 1-5 24z" fill="#d4dbe3"/><path d="M82 64l-7-24-2 1 5 24z" fill="#d4dbe3"/><circle cx="21" cy="66" r="2.6" fill="${a}"/><circle cx="79" cy="66" r="2.6" fill="${a}"/><path d="M14 40h1M86 46h1" stroke="${a}" stroke-width="1"/>`;
 case'demon':return `<circle cx="76" cy="66" r="9" fill="${a}"/><circle cx="76" cy="66" r="17" fill="${a}" opacity=".25"/><path d="M70 62c4-10 8-14 6-22 6 8 6 14 0 26z" fill="#ffd27a" opacity=".85"/><path d="M14 104c4-20 10-26 6-38 8 10 10 24 2 38z" fill="${a}" opacity=".5"/>`;
 }
}
const artCache={};
function unitArt(u){
 if(artCache[u.id])return artCache[u.id];
 const f=FAM.find(x=>x.id===u.fam),i=u.vi,h=f.hue+((hash(u.id)%7)-3)*9;
 const id='u'+u.id,hv=(hash(u.id+'c')%90)-45,a=hsl(h+(i%2?25:-10)+hv/3,95,62),ac=hsl(h+hv,22+i*4,18+(i%3)*5),sk=f.skin;
 const cape=i>=3?`<path d="M22 120c2-30 10-50 28-56 18 6 26 26 28 56z" fill="${hsl(h+hv+180,35,18)}"/><path d="M22 120c2-30 10-50 28-56" stroke="${a}" stroke-width=".6" fill="none" opacity=".6"/>`:'';
 const pad=i%2?`<ellipse cx="28" cy="74" rx="10" ry="6" fill="${ac}" stroke="#ffffff30"/><ellipse cx="72" cy="74" rx="10" ry="6" fill="${ac}" stroke="#ffffff30"/>`:'';
 const emb=i>=5?`<circle cx="50" cy="90" r="5" fill="none" stroke="${a}" stroke-width="1.4"/><circle cx="50" cy="90" r="2" fill="${a}"/>`:'';
 const belt=i%3===0?`<rect x="30" y="102" width="40" height="4" fill="#2a1a10"/><rect x="47" y="101" width="6" height="6" fill="#c9a24a"/>`:'';
 const big=(f.id==='ogre'?1.18:f.id==='fairy'?.82:f.id==='dwarf'?.95:1)*(1+i*.012);
 const rr=u.rar;
 const deco=rr==='leg'?`<path d="M38 26l4-9 4 6 4-9 4 9 4-6 4 9z" fill="#f2c25a" stroke="#7a5a12" stroke-width=".6"/><circle cx="50" cy="44" r="36" fill="none" stroke="#f2c25a" stroke-width=".8" opacity=".5"/>`
  :rr==='epic'?`<circle cx="50" cy="48" r="38" fill="none" stroke="${a}" stroke-width="1" stroke-dasharray="2 3" opacity=".7"/><circle cx="50" cy="48" r="32" fill="none" stroke="${a}" stroke-width=".5" opacity=".5"/>`:'';
 const spark=[...Array(rr==='common'?4:9)].map((_,k)=>{const hk=hash(id+k);return `<circle cx="${hk%100}" cy="${(hk>>8)%110}" r="${.5+(hk%10)/10}"/>`}).join('');
 const s=`<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice"><defs>
<radialGradient id="g${id}" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="${hsl(h,45,24)}"/><stop offset="1" stop-color="${hsl(h,40,5)}"/></radialGradient>
<radialGradient id="a${id}"><stop offset="0" stop-color="${a}" stop-opacity="${rr==='common'?.35:.55}"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient>
<linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hsl(h+12,20,30)}"/><stop offset="1" stop-color="${hsl(h+12,20,10)}"/></linearGradient>
<linearGradient id="v${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></linearGradient></defs>
<rect width="100" height="120" fill="url(#g${id})"/>
<circle cx="50" cy="50" r="44" fill="url(#a${id})"/>
<g fill="#000" opacity=".55">${SCENE[f.id]}</g>
${deco}
<g transform="translate(50 120) scale(${big}) translate(-50 -120)">
${cape}${f.id==='fairy'?weaponSvg(f.id,a,ac,h):''}
<path d="M16 120c0-34 14-56 34-58 20 2 34 24 34 58z" fill="url(#b${id})"/>
<path d="M24 74c7-7 16-10 26-10s19 3 26 10l-4 10H28z" fill="${ac}" stroke="#ffffff22"/>
<path d="M50 66v54" stroke="#000" stroke-width="1" opacity=".3"/>${pad}${belt}${emb}
${headSvg(f.id,a,sk,ac,h)}
${f.id!=='fairy'?weaponSvg(f.id,a,ac,h):''}
</g>
<g fill="${a}" opacity=".75">${spark}</g>
<rect width="100" height="120" fill="url(#v${id})"/></svg>`;
 return artCache[u.id]=s;
}
const BCOL={heal:'#e04450',rage:'#ff8a3a',stat:'#f2c25a',haste:'#5aa6e6',fire:'#ff6a1a',hstrike:'#d8d0c0',hheal:'#7ee29a',armor:'#9aa8c0',life:'#e8c46a',curse:'#9a4ae6',weaken:'#8a7aa0',recall:'#5ae6d0',massheal:'#5ae68a',massdmg:'#ff4a2a',freeze:'#8adfff',omen:'#f0d070',vamp:'#c0203a',herosh:'#ffe08a'};
const BICON={
 heal:c=>`<path d="M42 30h16v10l10 14c4 8 0 26-18 26S28 62 32 54l10-14z" fill="#1a0a0c" stroke="${c}" stroke-width="2.5"/><path d="M33 58c6 4 28 4 34 0 2 12-6 20-17 20s-19-8-17-20z" fill="${c}"/><rect x="40" y="24" width="20" height="7" rx="2" fill="#8a6a32"/>`,
 rage:c=>`<path d="M50 18l26 26-26 52-26-52z" fill="#1a0e06" stroke="${c}" stroke-width="2.5"/><path d="M50 32v44M38 46l12 10 12-10M42 66h16" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 stat:c=>`<circle cx="50" cy="56" r="26" fill="#1a140a" stroke="${c}" stroke-width="2.5"/><path d="M50 38v36M32 56h36" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
 haste:c=>`<path d="M34 22h32M34 98h32M38 22c0 22 24 22 24 38s-24 16-24 38M62 22c0 22-24 22-24 38s24 16 24 38" fill="none" stroke="${c}" stroke-width="3"/><path d="M42 88c4-8 12-8 16 0z" fill="${c}"/><path d="M44 36h12l-6 10z" fill="${c}"/>`,
 fire:c=>`<path d="M50 96c-18 0-26-14-22-28 3-10 12-14 10-28 10 6 14 14 14 22 4-4 4-10 2-16 12 8 20 22 16 34-3 10-10 16-20 16z" fill="${c}"/><path d="M50 92c-8 0-12-6-10-12 2-6 8-8 8-14 6 4 12 10 10 18-1 5-4 8-8 8z" fill="#ffe08a"/>`,
 hstrike:c=>`<path d="M30 92L70 26" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M66 22l10-4-4 10z" fill="${c}"/><circle cx="34" cy="86" r="12" fill="none" stroke="#e04450" stroke-width="2.5"/><circle cx="34" cy="86" r="4" fill="#e04450"/>`,
 hheal:c=>`<path d="M50 92C26 76 18 62 22 48c4-12 20-14 28-2 8-12 24-10 28 2 4 14-4 28-28 44z" fill="${c}"/><path d="M50 52v24M38 64h24" stroke="#0a1a0e" stroke-width="5" stroke-linecap="round"/>`,
 armor:c=>`<path d="M50 20l28 10v22c0 22-14 36-28 42-14-6-28-20-28-42V30z" fill="#1a1e26" stroke="${c}" stroke-width="3"/><path d="M50 32l16 6v14c0 14-8 22-16 26z" fill="${c}" opacity=".5"/>`,
 life:c=>`<path d="M34 22h32M34 98h32M38 22c0 22 24 22 24 38s-24 16-24 38M62 22c0 22-24 22-24 38s24 16 24 38" fill="none" stroke="${c}" stroke-width="3"/><circle cx="50" cy="60" r="8" fill="${c}"/><circle cx="50" cy="60" r="16" fill="${c}" opacity=".25"/>`,
 curse:c=>`<path d="M50 28c-16 0-24 10-24 24 0 8 4 12 8 14v10h32V66c4-2 8-6 8-14 0-14-8-24-24-24z" fill="#1a0e22" stroke="${c}" stroke-width="2.5"/><circle cx="41" cy="52" r="5" fill="${c}"/><circle cx="59" cy="52" r="5" fill="${c}"/><path d="M44 76v6M50 76v6M56 76v6" stroke="${c}" stroke-width="2"/>`,
 weaken:c=>`<path d="M30 88l18-30M52 52l18-30" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M44 62l12-6" stroke="#ff8a8a" stroke-width="3"/><path d="M26 40l48 40" stroke="#e04450" stroke-width="3" opacity=".8"/>`,
 recall:c=>`<path d="M70 44A22 22 0 1 0 72 66" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M62 34l12 10-14 6z" fill="${c}"/><rect x="42" y="46" width="16" height="22" rx="2" fill="${c}" opacity=".6"/>`,
 massheal:c=>`<circle cx="50" cy="60" r="30" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 4"/><path d="M50 82C36 72 30 64 33 55c3-8 12-8 17-2 5-6 14-6 17 2 3 9-3 17-17 27z" fill="${c}"/>`,
 massdmg:c=>`<circle cx="62" cy="42" r="14" fill="${c}"/><path d="M52 52L24 92M58 56L40 96M48 48L18 76" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".6"/><circle cx="62" cy="42" r="6" fill="#ffe08a"/>`,
 freeze:c=>`<g stroke="${c}" stroke-width="3.5" stroke-linecap="round"><path d="M50 24v72M19 42l62 36M19 78l62-36"/><path d="M44 30l6 6 6-6M44 90l6-6 6 6"/></g>`,
 omen:c=>`<path d="M14 60s14-24 36-24 36 24 36 24-14 24-36 24-36-24-36-24z" fill="#1a160a" stroke="${c}" stroke-width="2.5"/><circle cx="50" cy="60" r="12" fill="${c}"/><circle cx="50" cy="60" r="5" fill="#000"/><path d="M50 20v8M26 28l5 6M74 28l-5 6" stroke="${c}" stroke-width="2.5"/>`,
 vamp:c=>`<path d="M30 30c6 30 14 50 20 50s14-20 20-50c-6 6-14 8-20 8s-14-2-20-8z" fill="#1a0408" stroke="${c}" stroke-width="2.5"/><path d="M40 40l3 16 3-14M60 40l-3 16-3-14" fill="#f2ead8"/><circle cx="50" cy="88" r="4" fill="${c}"/>`,
 herosh:c=>`<path d="M18 86a32 32 0 0 1 64 0z" fill="${c}" opacity=".18" stroke="${c}" stroke-width="2.5"/><path d="M50 60c-6 0-9 5-9 10v16h18V70c0-5-3-10-9-10z" fill="#2a2010"/><circle cx="50" cy="54" r="6" fill="#2a2010"/>`
};
function bonusArt(b){
 const k='b'+b.id;if(artCache[k])return artCache[k];
 const c=BCOL[b.fx],rc=RAR[b.rar].c;
 return artCache[k]=`<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="sp${b.id}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="${c}" stop-opacity=".38"/><stop offset="1" stop-color="#07060b"/></radialGradient></defs><rect width="100" height="120" fill="url(#sp${b.id})"/><circle cx="50" cy="58" r="42" fill="none" stroke="${rc}" stroke-width=".8" opacity=".55"/><circle cx="50" cy="58" r="46" fill="none" stroke="${rc}" stroke-width=".4" stroke-dasharray="1 3" opacity=".6"/>${BICON[b.fx](c)}</svg>`;
}
function heroArtImg(id){return `<img class="pic" alt="" draggable="false" src="cards/${id}.webp">`}

/* ================= ЗВУК (WebAudio) ================= */
let AC=null,muted=false;
try{muted=localStorage.getItem('cp_mute')==='1'}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,type='sine',v=.2,f2=null,delay=0){const a=ac();if(!a||muted)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
let nb=null;
function noise(d,v=.2,fq=1500,delay=0,q=1){const a=ac();if(!a||muted)return;if(!nb){nb=a.createBuffer(1,a.sampleRate,a.sampleRate);const c=nb.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const t=a.currentTime+delay,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=fq;f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(a.destination);s.start(t);s.stop(t+d+.02)}
const SFX={
 click:()=>tone(900,.05,'triangle',.08),
 place:()=>{tone(140,.22,'sine',.35,55);noise(.12,.25,500)},
 swing:()=>noise(.18,.22,2600,0,.7),
 hit:()=>{noise(.14,.4,1200);tone(180,.12,'square',.08,70)},
 crit:()=>{noise(.2,.45,900);tone(110,.3,'sawtooth',.12,40)},
 shot:()=>{tone(1400,.12,'triangle',.1,500);noise(.08,.15,4000)},
 hero:()=>{tone(80,.5,'sine',.45,35);noise(.3,.3,300)},
 death:()=>{tone(330,.6,'sawtooth',.12,50);noise(.4,.15,700)},
 burn:()=>{noise(.8,.3,900,0,.5);tone(200,.8,'sawtooth',.1,40)},
 spell:()=>{[660,880,1180].forEach((f,i)=>tone(f,.25,'sine',.12,null,i*.07))},
 tick:()=>tone(1500,.03,'square',.04),
 reveal:()=>{tone(392,.35,'triangle',.18);tone(587,.45,'triangle',.14,null,.08)},
 win:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.6,'triangle',.16,null,i*.12)),
 lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.6,'sawtooth',.08,null,i*.16)),
 turn:()=>tone(620,.12,'sine',.1)
};
const sfx=k=>{try{SFX[k]()}catch(e){}};

/* ================= НАСТРОЙКИ ================= */
let CFG={time:10,speed:1,fx:'high',rules:null};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('cp_cfg')||'{}'))}catch(e){}
const DEF_RULES={deck:16,time:10,bonus:1,hp:1,turn:60,life:0};
const normRules=r=>{const R=Object.assign({},DEF_RULES,r||{});const pick=(v,a,d)=>a.includes(+v)?+v:d;R.deck=pick(R.deck,[16,36,52],16);R.time=pick(R.time,[5,10,15,30],10);R.bonus=R.bonus?1:0;R.hp=pick(R.hp,[1,1.5,2],1);R.turn=pick(R.turn,[30,60,90],60);R.life=R.life?1:0;return R};
let RULES=normRules(CFG.rules||{time:CFG.time});
const saveCfg=()=>{try{localStorage.setItem('cp_cfg',JSON.stringify(CFG))}catch(e){}};
const applyFx=()=>{document.body.classList.remove('fx-high','fx-low','fx-off');document.body.classList.add('fx-'+CFG.fx)};
const FXON=()=>CFG.fx!=='off',FXHI=()=>CFG.fx==='high';
const sleep=ms=>new Promise(r=>setTimeout(r,CFG.fx==='off'?Math.min(ms,120)/CFG.speed:ms/CFG.speed));
IC.arm='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l9 3.5V12c0 5.5-4 9-9 10-5-1-9-4.5-9-10V5.5z"/></svg>';
IC.heart='<svg width="14" height="14" viewBox="0 0 24 24" fill="#fff"><path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7.5-10 13z"/></svg>';

/* ================= ПРАВИЛА ================= */
const COLS=4,HAND=6;
const lifeOf=c=>c.lifeN||((RAR[c.rar].lvl>=2?2:1));
const armorOf=c=>c.armor+c.armorB;
const ambushOf=c=>c.amb||1;
let G=null,uid=0;
const $=id=>document.getElementById(id);
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const RW={common:60,rare:25,epic:11,leg:4};
function pickW(pool){const t=pool.reduce((s,x)=>s+RW[x.rar],0);let r=Math.random()*t;for(const x of pool){r-=RW[x.rar];if(r<=0)return x}return pool[0]}
function mkUnit(t,star=1){const x=unitStats(t,star);return{uid:++uid,kind:'unit',t,star,id:t.id,fam:t.fam,name:t.name,cat:t.cat,rar:t.rar,lvl:RAR[t.rar].lvl,s:x.s,l:x.l,u:x.u,base:{s:x.s,l:x.l,u:x.u},maxHp:x.hp,hp:x.hp,armor:x.armor,lifeN:x.life,amb:x.ambush,armorB:0,buff:0,bon:{s:0,l:0,u:0},deaths:0,life:0,frozen:-1}}
function mkBonus(b,star=1){const bb=bonusStar(b,star);return{uid:++uid,kind:'bonus',b:bb,star,id:b.id,name:b.name,rar:b.rar,tgt:b.tgt,fx:b.fx}}
function mkDeck(star=1){const d=[],st=()=>Math.max(1,Math.min(MAXSTAR,Math.round(star+(Math.random()-.5)))),N=RULES.deck,nb=RULES.bonus?Math.round(N*5/16):0;for(let i=0;i<N-nb;i++)d.push(mkUnit(pickW(UNITS),st()));for(let i=0;i<nb;i++)d.push(mkBonus(pickW(BONUS),st()));return shuffle(d)}
function expandDeck(items){const base=items.filter(Boolean),N=RULES.deck;
 const us=shuffle(base.filter(it=>it.type==='unit')),bs=shuffle(base.filter(it=>it.type==='bonus'));if(!us.length)return [];
 const nb=RULES.bonus?Math.min(bs.length,Math.round(N*6/16)):0,nu=N-nb,out=[];
 for(let i=0;i<nu;i++)out.push(us[i%us.length]);for(let i=0;i<nb;i++)out.push(bs[i]);
 return shuffle(out.map(it=>it.type==='unit'?mkUnit(UNIT_BY_ID[it.id],it.star):mkBonus(BONUS_BY_ID[it.id],it.star)))}
function myDeck(){return expandDeck(SAVE.deck.map(inv))}
function mkPlayer(hero,bot,hp,def,pile){hp=Math.round(hp*RULES.hp);return{hero,name:hero.name,bot,heroHp:hp,heroMax:hp,heroDef:def,pile,hand:[],out:0,front:Array(COLS).fill(null),back:Array(COLS).fill(null),adv:Array(COLS).fill(null),hasteNext:false,shield:-1}}
function deckFrom(lo){return expandDeck(lo.deck)}
function newGamePvp(me,foe){
 const mk=(lo,bot)=>{const P=mkPlayer(HERO_BY_ID[lo.hero.id],bot,lo.hp,lo.def,deckFrom(lo));P.nick=lo.nick;return P};
 const g={round:0,turn:-1,over:false,prio:null,forced:null,lastPrio:[],sel:null,end:Date.now()+RULES.time*60000,timeUp:false,avg:1,st:[{},{}],p:[mk(me,false),mk(foe,false)]};
 g.p[1].remote=true;
 g.p.forEach(P=>{while(P.hand.length<HAND&&P.pile.length)P.hand.push(P.pile.pop())});
 return g;
}
const BOTNICKS=['Гримвальд','Морана','Тёмный Ульрих','Ведунья Ярина','Барон Кость','Сир Мрак','Хельга','Ворон'];
function newGame(){
 const hi=inv(SAVE.hero),h=HERO_BY_ID[hi.id],T=heroTotal(),others=HEROES.filter(x=>x.id!==h.id);
 const its=SAVE.deck.map(inv).filter(Boolean),avg=its.reduce((s,x)=>s+x.star,0)/its.length||1;
 const bh=others[rnd(others.length)],bs=Math.max(1,Math.round(hi.star));
 const g={round:0,turn:-1,over:false,prio:null,forced:null,lastPrio:[],sel:null,end:Date.now()+RULES.time*60000,timeUp:false,avg,st:[{},{}],
  p:[mkPlayer(h,false,T.hp,T.def,myDeck()),mkPlayer(bh,true,heroHp(bh,bs)+Math.round(T.hp-heroHp(h,hi.star))*.8|0,Math.max(0,T.def-1),mkDeck(avg))]};
 g.p[0].nick=NET.nick||'Ты';g.p[1].nick='Бот · '+BOTNICKS[rnd(BOTNICKS.length)];
 g.p.forEach(P=>{while(P.hand.length<HAND&&P.pile.length)P.hand.push(P.pile.pop())});
 return g;
}
const stat=(pi,k,v=1)=>{if(G&&G.st&&v>0)G.st[pi][k]=(G.st[pi][k]||0)+v};
const val=(c,k)=>Math.max(0,c[k]+c.buff+c.bon[k]);
const onField=P=>[...P.front,...P.back,...P.adv].filter(Boolean);
function locate(u){
 for(let pi=0;pi<2;pi++){const P=G.p[pi];for(const z of['front','back','adv']){const l=P[z].findIndex(c=>c&&c.uid===u);if(l>=0)return{pi,zone:z,l,c:P[z][l]}}
  const h=P.hand.find(c=>c.uid===u);if(h)return{pi,zone:'hand',c:h}}
 return null;
}

/* ================= КАРТЫ (дизайн) ================= */
function statsHTML(c,isT){
 return `<div class="stats">${ST.map(([k])=>{const v=isT?c[k]:val(c,k),b=isT?c[k]:c.base[k];const cls=(G&&G.prio===k&&!isT?'on ':'')+(v>b?'up':v<b?'down':'');return `<div class="${cls}">${IC[k]}${v}</div>`}).join('')}</div>`;
}
// c: игровой экземпляр или шаблон (t: true)
const cimg=id=>`<img class="face" alt="" draggable="false" src="cards/${id}.webp">`;
const starsTag=n=>n>1?`<i class="cstar">${'★'.repeat(n)}</i>`:'';
function cardHTML(c,extra='',isT=false){
 if(c.kind==='hero'||isT==='hero')return `<div class="card herocard face ${extra}" style="--rc:#d6aa5a">${cimg(c.id)}<i class="hname">${c.name}</i><b class="v vhero">${c.hp}</b>${c.star>1?`<i class="hstar">★${c.star}</i>`:''}</div>`;
 if(c.kind==='bonus'){const b=c.b||c;return `<div class="card spell face ${extra}" data-uid="${c.uid||''}" style="--rc:${RAR[b.rar].c}">${cimg(b.id)}${starsTag(b.star||1)}<div class="ptxt"><b>${b.name}</b>${b.desc}</div></div>`}
 const t=c.t||c,a=isT?t.armor:armorOf(c),life=!isT&&c.life>0?`<i class="life">${'<i></i>'.repeat(c.life)}</i>`:'';
 const sv=k=>{const v=isT?c[k]:val(c,k),bs=isT?c[k]:c.base[k];return `<b class="v v${k} ${!isT&&G&&G.prio===k?'on':''} ${v>bs?'up':v<bs?'down':''}">${v}</b>`};
 const hp=isT?c.hp:c.hp,hpc=!isT&&c.hp<c.maxHp?'down':'';
 return `<div class="card unit face ${extra}" data-uid="${c.uid||''}" style="--rc:${RAR[t.rar].c}">${cimg(t.id)}<b class="v vhp ${hpc}">${hp}</b>${sv('s')}${sv('l')}${sv('u')}<i class="cat">${IC[t.cat]}</i>${a?`<i class="arm">${IC.arm}${a}</i>`:''}${life}${starsTag((c.star)||1)}${!isT&&c.frozen===G.round?'<i class="frz"></i>':''}</div>`;
}
function renderHero(i){
 const P=G.p[i],el=$('h'+i),k=curK(),t=k?sideTotal(i,k):null,to=k?sideTotal(1-i,k):null;
 el.className='hero'+(G.turn===i&&!G.over?' turn':'');
 el.innerHTML=`<div class="av"><span class="avi">${heroArtImg(P.hero.id)}</span>${t!=null?`<b class="tot ${t>to?'lead':''}">${t}</b>`:''}</div><div class="info"><div class="nm">${P.name}<span>${P.hasteNext?'<span class="haste">×2</span>':''}${P.shield===G.round?' <span class="haste">Купол</span>':''}</span></div><div class="nick">${P.nick||''}</div><div class="hpbar"><i style="width:${Math.max(0,P.heroHp/P.heroMax*100)}%"></i><em>${Math.max(0,P.heroHp)} / ${P.heroMax}</em></div></div>`;
 const pl=$('pl'+i);if(pl)pl.innerHTML=i===1?`<div class="ohand">${'<i></i>'.repeat(Math.min(P.hand.length,6))}<b>${P.hand.length}</b></div>`:'';
 const dk=$('dk'+i);if(dk)dk.innerHTML=pile3d('deck'+i,P.pile.length,'колода',false)+pile3d('','' +P.out,'отбой',true);
}
function pile3d(id,n,label,disc){const k=Math.max(1,Math.min(10,Math.ceil(+n/2)));let L='';for(let j=0;j<k;j++)L+=`<i style="--i:${j}"></i>`;
 return `<div class="p3 ${disc?'disc':''}" ${id?`id="${id}"`:''}><div class="p3s">${+n?L:''}</div><b>${n}</b><span>${label}</span></div>`}
function pileShadow(n){const k=Math.min(6,Math.ceil(n/3));let s=[];for(let j=1;j<=k;j++)s.push(`${j}px ${j}px 0 ${j%2?'#1a0a06':'#6a4a22'}`);s.push(`${k+1}px ${k+2}px 8px #000`);return s.join(',')}
function fit(){
 const vv=window.visualViewport,H=vv?vv.height:innerHeight,W=vv?vv.width:innerWidth,AR=258/216,r=document.documentElement.style;
 const land=W/H>=1.25;let cw,hw;
 if(!land){
  const Wn=Math.min(W,640);
  cw=(H-36-2*50-34-30-80)/(4*AR+1.12*AR);
  cw=Math.min(cw,(Wn-92)/4.78);cw=Math.max(40,Math.min(cw,112));
  hw=Math.min(cw*1.12,(Wn-16)/4.9);
 }else{
  const handW=Math.min(Math.max(W*.27,210),340),sideW=Math.min(Math.max(W*.15,118),190);
  r.setProperty('--handw',handW.toFixed(0)+'px');r.setProperty('--sidew',sideW.toFixed(0)+'px');
  cw=(H-36-12-16-30-10-34)/(4*AR);
  cw=Math.min(cw,(W-handW-sideW-110)/4.78);cw=Math.max(36,Math.min(cw,130));
  hw=Math.max(54,Math.min((handW-30)/3.1,(H-36-70)/(2*AR),130));
 }
 r.setProperty('--cw',cw.toFixed(1)+'px');r.setProperty('--hw',hw.toFixed(1)+'px');
}
addEventListener('resize',fit);if(window.visualViewport)visualViewport.addEventListener('resize',fit);fit();
const curK=()=>G.prio||G.lastPrio[0]||null;
const sumOf=(cards,k)=>k?cards.filter(Boolean).reduce((s,c)=>s+(c.frozen===G.round?0:val(c,k)),0):0;
function sideTotal(pi,k){const P=G.p[pi];return sumOf([...P.front,...P.back,...P.adv],k)}
function rsum(cards,pi,other){const k=curK();if(!k)return `<div class="rsum"><i>?</i></div>`;const v=sumOf(cards,k),o=sumOf(other,k);return `<div class="rsum ${v>o?'lead':''}">${IC[k]}<b>${v}</b></div>`}
function renderRows(){
 for(let pi=0;pi<2;pi++){
  const P=G.p[pi],E=G.p[1-pi];
  $(`r${pi}f`).innerHTML=rsum([...P.front,...P.adv],pi,[...E.front,...E.adv])+P.front.map((c,l)=>{const iv=E.adv[l];
   return `<div class="slot" data-p="${pi}" data-z="front" data-l="${l}">${c?cardHTML(c):''}${iv?cardHTML(iv,`intr ${pi===1?'mine':'foe'} ${c?'':'solo'}`):''}</div>`}).join('');
  $(`r${pi}b`).innerHTML=rsum(P.back,pi,E.back)+P.back.map((c,l)=>`<div class="slot back" data-p="${pi}" data-z="back" data-l="${l}">${c?cardHTML(c):''}</div>`).join('');
 }
}
function canUse(P,c){
 if(c.kind==='unit')return (c.cat==='melee'?P.front:P.back).some(x=>!x);
 if(c.tgt==='own')return onField(P).length>0;
 if(c.tgt==='foe')return onField(G.p[1-G.p.indexOf(P)]).length>0;
 return true;
}
function renderTray(){
 const P=G.p[0],el=$('tray');
 if(!P.hand.length){el.innerHTML='<div class="empty">Рука пуста</div>';return}
 const n=P.hand.length;
 el.innerHTML=P.hand.map((c,i)=>{const d=i-(n-1)/2,sel=G.sel&&G.sel.c&&G.sel.c.uid===c.uid;return `<div class="tc ${canUse(P,c)?'':'dis'} ${sel?'selc':''}" style="--r:${(d*4).toFixed(1)}deg;--y:${(Math.abs(d)*2.5).toFixed(1)}px;z-index:${i+1}">${cardHTML(c,sel?'sel':'')}</div>`}).join('');
}
function drawAnim(k){
 if(!FXON()||!k)return;const pile=$('deck0');if(!pile)return;const p=pile.getBoundingClientRect();
 const tcs=[...document.querySelectorAll('#tray .tc')].slice(-k);
 tcs.forEach((t,j)=>{const r=t.getBoundingClientRect();t.animate([{translate:`${p.left-r.left}px ${p.top-r.top}px`,scale:'.5',opacity:.2},{translate:'0 0',scale:'1',opacity:1}],{duration:420/CFG.speed,delay:j*90,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'})});
}
function renderAll(){renderHero(0);renderHero(1);renderRows();renderTray();$('tRound').textContent=G.round;markTargets()}
const cellEl=(pi,z,l)=>document.querySelector(`.slot[data-p="${pi}"][data-z="${z}"][data-l="${l}"]`);
const cardEl=u=>document.querySelector(`.arena .card[data-uid="${u}"]`);
function markTargets(){
 document.querySelectorAll('.slot.can,.slot.adv,.card.target').forEach(e=>e.classList.remove('can','adv','target'));
 const s=G&&G.sel;if(!s)return;const P=G.p[0];
 if(s.mode==='hand'&&s.c.kind==='unit'){const z=s.c.cat==='melee'?'front':'back';P[z].forEach((x,l)=>{if(!x)cellEl(0,z,l).classList.add('can')})}
 else if(s.mode==='hand'&&s.c.tgt!=='none')onField(G.p[s.c.tgt==='own'?0:1]).forEach(c=>{const e=cardEl(c.uid);if(e)e.classList.add('target')});
 else if(s.mode==='adv')cellEl(1,'front',s.l).classList.add('adv');
}
function setHint(t){$('hint').innerHTML=t}
function setPrio(k,spin){const el=$('prio');el.classList.toggle('spin',!!spin);el.innerHTML=k?`${IC[k]}<span>Приоритет: ${ST.find(x=>x[0]===k)[1]}</span>`:'Выставляйте карты'}

/* ================= ЭФФЕКТЫ И АНИМАЦИИ ================= */
function center(el){const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}}
function floatText(el,txt,cls=''){if(!el)return;const c=center(el),d=document.createElement('div');d.className='fx-dmg '+cls;d.textContent=txt;d.style.left=c.x+'px';d.style.top=c.y+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),950)}
function shake(el){if(!el||!FXON())return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
function burst(x,y,color,n=14,spread=60,up=false){
 if(!FXON())return;if(!FXHI())n=Math.ceil(n/3);
 const L=$('fx');
 for(let i=0;i<n;i++){const p=document.createElement('div');p.className='p';const s=3+Math.random()*5;
  p.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;background:${color};box-shadow:0 0 8px ${color}`;L.appendChild(p);
  const a=Math.random()*Math.PI*2,d=spread*(.4+Math.random()*.8),dx=Math.cos(a)*d,dy=up?-(30+Math.random()*spread):Math.sin(a)*d;
  p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.2)`,opacity:0}],{duration:(500+Math.random()*400)/CFG.speed,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>p.remove()}
}
function ring(x,y,color,size=90){
 if(!FXON())return;const L=$('fx'),r=document.createElement('div');r.className='p';
 r.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size}px;border:3px solid ${color};box-shadow:0 0 18px ${color},inset 0 0 18px ${color}`;L.appendChild(r);
 r.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(-50%,-50%) scale(1.2)',opacity:0}],{duration:550/CFG.speed,easing:'ease-out'}).onfinish=()=>r.remove();
}
function slashFx(x,y,color){
 if(!FXON())return;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','slash');s.setAttribute('viewBox','0 0 100 100');
 s.style.cssText=`left:${x-55}px;top:${y-55}px;width:110px;height:110px`;
 s.innerHTML=`<path d="M12 80Q50 10 88 20" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><path d="M12 80Q50 10 88 20" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
 document.body.appendChild(s);
 s.querySelectorAll('path').forEach(p=>p.animate([{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.6},{strokeDashoffset:0,opacity:0}],{duration:360/CFG.speed,fill:'forwards'}));
 setTimeout(()=>s.remove(),420/CFG.speed);
}
async function projectile(a,b,kind,color){
 const L=$('fx'),d=document.createElement('div');d.className='p';
 const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
 if(kind==='arrow'){d.style.cssText=`left:${a.x}px;top:${a.y}px;width:34px;height:3px;border-radius:2px;background:linear-gradient(90deg,#8a6a3a,${color});box-shadow:0 0 8px ${color}`;}
 else if(kind==='bullet'){kind='arrow';d.style.cssText=`left:${a.x}px;top:${a.y}px;width:14px;height:6px;border-radius:3px;background:radial-gradient(#fff,${color});box-shadow:0 0 14px 4px ${color}`;}
 else d.style.cssText=`left:${a.x}px;top:${a.y}px;width:16px;height:16px;background:radial-gradient(#fff,${color} 45%,transparent 70%);box-shadow:0 0 18px 6px ${color}`;
 L.appendChild(d);
 const rot=kind==='arrow'?` rotate(${ang}deg)`:'';
 const trail=kind!=='arrow'&&FXHI()?setInterval(()=>{const r=d.getBoundingClientRect();burst(r.left+8,r.top+8,color,2,14)},40):null;
 await d.animate([{transform:`translate(-50%,-50%)${rot}`},{transform:`translate(calc(-50% + ${b.x-a.x}px),calc(-50% + ${b.y-a.y}px))${rot}`}],{duration:(kind==='arrow'?260:380)/CFG.speed,easing:kind==='arrow'?'linear':'ease-in'}).finished.catch(()=>{});
 clearInterval(trail);d.remove();
}
const FAMFX={archer:['arrow','#e8dcc0'],gun:['bullet','#ffb050'],mage:['orb','#8ab8ff'],dmage:['orb','#b06aff'],priest:['orb','#ffe08a'],support:['orb','#7ee29a']};
const SLASH={knight:'#ffe2a6',warrior:'#ffb070',orc:'#ff7a4a',rogue:'#c9a0ff',monk:'#7af0ff'};
async function attackAnim(src,fromEl,toEl){
 if(!fromEl||!toEl)return;
 if(MODE==='host'){const cu=toEl.closest('.card'),hh=toEl.closest('.hero');emit('atk',{s:src.uid,to:cu?{uid:+cu.dataset.uid}:{side:hh?+hh.id.slice(1):0}})}
 const a=center(fromEl),b=center(toEl);
 if(!FXON()){sfx('hit');return}
 if(src.cat==='ranged'){
  const [k,col]=FAMFX[src.fam]||['orb','#bfeaff'];
  sfx(k==='arrow'?'shot':k==='bullet'?'crit':'magic');
  if(FXHI())fromEl.animate([{scale:'1'},{scale:'1.08'},{scale:'1'}],{duration:260});
  await projectile(a,b,k,col);
  burst(b.x,b.y,col,k==='arrow'?8:16,k==='arrow'?30:50);
  if(k!=='arrow')ring(b.x,b.y,col,70);
  return;
 }
 sfx('swing');
 const dx=(b.x-a.x)*.62,dy=(b.y-a.y)*.62,z=fromEl.style.zIndex;fromEl.style.zIndex=10;
 const kf=FXHI()?[{translate:'0 0',rotate:'0deg'},{translate:`${dx*.2}px ${dy*.2-8}px`,scale:'1.1',rotate:'-6deg',offset:.3},{translate:`${dx}px ${dy}px`,scale:'1.14',rotate:'4deg',offset:.6},{translate:'0 0',rotate:'0deg'}]
  :[{translate:'0 0'},{translate:`${dx}px ${dy}px`,offset:.55},{translate:'0 0'}];
 const an=fromEl.animate(kf,{duration:460/CFG.speed,easing:'cubic-bezier(.5,0,.3,1)'});
 setTimeout(()=>{slashFx(b.x,b.y,SLASH[src.fam]||'#ffe2a6');burst(b.x,b.y,'#ffd27a',8,36)},250/CFG.speed);
 await an.finished.catch(()=>{});fromEl.style.zIndex=z;
}
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1450)}
async function placeAnim(el){
 if(!el||!FXON())return;
 if(FXHI()){const r=center(el);
  await el.animate([{transform:'perspective(500px) translateY(-90px) rotateX(-70deg) scale(1.3)',opacity:0,filter:'brightness(2)'},{transform:'perspective(500px) translateY(4px) rotateX(8deg) scale(1)',opacity:1,offset:.7},{transform:'none',filter:'brightness(1)'}],{duration:480/CFG.speed,easing:'cubic-bezier(.2,.8,.3,1)'}).finished.catch(()=>{});
  burst(r.x,r.y+30,'#d6aa5a',10,50);ring(r.x,r.y,'#d6aa5a88',110);
 }else el.classList.add('fresh');
}
async function spellAnim(b,targetEl,heroEl){
 const col=BCOL[b.fx];if(!FXON())return;
 const tgt=targetEl||heroEl;const c=tgt?center(tgt):{x:innerWidth/2,y:innerHeight/2};
 const from={x:innerWidth/2,y:innerHeight*.85};
 switch(b.fx){
  case'fire':case'vamp':await projectile(from,c,'orb',col);burst(c.x,c.y,col,24,70);ring(c.x,c.y,col,100);break;
  case'hstrike':await projectile(from,c,'arrow',col);burst(c.x,c.y,'#e04450',12,40);break;
  case'massdmg':{const els=onField(G.p[1]).map(x=>cardEl(x.uid)).filter(Boolean);for(const e of els){const p=center(e);projectile({x:p.x+80,y:-20},p,'orb',col).then(()=>burst(p.x,p.y,col,14,50))}await sleep(420);break}
  case'massheal':{const els=onField(G.p[b._pi]).map(x=>cardEl(x.uid)).filter(Boolean);els.forEach(e=>{const p=center(e);burst(p.x,p.y+20,col,12,50,true)});await sleep(300);break}
  case'freeze':ring(c.x,c.y,col,120);burst(c.x,c.y,'#fff',16,60);break;
  case'curse':case'weaken':burst(c.x,c.y,col,18,40,true);ring(c.x,c.y,col,90);break;
  case'herosh':ring(c.x,c.y,col,160);burst(c.x,c.y,col,14,70);break;
  case'omen':{const p=center($('prio'));ring(p.x,p.y,col,180);burst(p.x,p.y,col,20,90);break}
  default:burst(c.x,c.y+20,col,16,50,true);ring(c.x,c.y,col,90);
 }
}

/* ================= ДЕЙСТВИЯ ================= */
function removeFromHand(P,c){P.hand=P.hand.filter(x=>x.uid!==c.uid)}
async function placeUnit(pi,c,l){
 const P=G.p[pi],E=G.p[1-pi],z=c.cat==='melee'?'front':'back';
 removeFromHand(P,c);c.life=1+lifeOf(c)+RULES.life;P[z][l]=c;stat(pi,'played');stat(pi,c.cat);stat(pi,'a_'+c.fam);
 renderRows();renderHero(pi);if(pi===0)renderTray();
 emit('place',{uid:c.uid},1);sfx('place');await placeAnim(cardEl(c.uid));
 if(z==='front'&&E.adv[l]){
  const t=E.adv[l],d=ambushOf(c);await sleep(150);
  await attackAnim(c,cardEl(c.uid),cardEl(t.uid));
  t.hp-=d;stat(pi,'ambush',d);stat(pi,'dmg',d);sfx('hit');floatText(cardEl(t.uid),'-'+d);shake(cardEl(t.uid));toast('Засада!');emit('toast',{text:'Засада!'});emit('state',{},1);
  await sleep(200);await processDeaths();renderRows();
 }
}
function advance(pi,l){
 const P=G.p[pi],c=P.front[l];if(!c||P.adv[l])return;
 P.front[l]=null;P.adv[l]=c;stat(pi,'adv');sfx('swing');renderRows();emit('adv',{uid:c.uid,pi},1);
 const el=cardEl(c.uid);if(el&&FXON())el.animate([{translate:`0 ${pi?-90:90}px`,opacity:.3},{translate:'0 0',opacity:1}],{duration:380/CFG.speed,easing:'ease-out'});
 if(pi===1)toast(`${c.name} наступает`);
}
async function castSpell(pi,c,tu){
 const P=G.p[pi],E=G.p[1-pi],b=c.b,v=b.v;removeFromHand(P,c);b._pi=pi;sfx('spell');stat(pi,'bonuses');
 const t=tu!=null?locate(tu):null,tc=t&&t.c;
 emit('spell',{pi,id:c.id,star:c.star,tuid:tu},1);
 if(pi===1)toast('Враг: '+b.name);
 await spellAnim(b,tc?cardEl(tc.uid):null,b.fx==='hstrike'?$('h'+(1-pi)).querySelector('.av'):b.fx==='hheal'||b.fx==='herosh'||b.fx==='haste'?$('h'+pi).querySelector('.av'):null);
 const ft=(x,s,cl)=>{const n=parseInt(String(s).replace(/[^0-9]/g,''))||0;if(cl==='heal')stat(pi,'heal',n);else if(!cl&&String(s)[0]==='-')stat(pi,'dmg',n);floatText(cardEl(x.uid),s,cl)};
 switch(b.fx){
  case'heal':tc.hp+=v;renderRows();ft(tc,'+'+v,'heal');break;
  case'rage':tc.buff+=v;renderRows();ft(tc,`+${v} ко всем`,'buff');break;
  case'stat':tc.bon[b.stat]+=v;renderRows();ft(tc,`+${v} ${STA[b.stat]}`,'buff');break;
  case'haste':P.hasteNext=true;break;
  case'fire':tc.hp-=v;renderRows();ft(tc,'-'+v);shake(cardEl(tc.uid));break;
  case'hstrike':if(E.shield===G.round){floatText($('h'+(1-pi)),'блок','info')}else{E.heroHp-=Math.max(1,v-E.heroDef);stat(pi,'heroDmg',Math.max(1,v-E.heroDef));sfx('hero');shake($('h'+(1-pi)));floatText($('h'+(1-pi)).querySelector('.av'),'-'+v)}break;
  case'hheal':P.heroHp=Math.min(P.heroMax,P.heroHp+v);floatText($('h'+pi).querySelector('.av'),'+'+v,'heal');break;
  case'armor':tc.armorB+=v;renderRows();ft(tc,`+${v} броня`,'buff');break;
  case'life':tc.life+=v;renderRows();ft(tc,`+${v} раунд`,'buff');break;
  case'curse':tc.buff-=v;renderRows();ft(tc,`−${v} ко всем`);break;
  case'weaken':tc.bon[b.stat]-=v;renderRows();ft(tc,`−${v} ${STA[b.stat]}`);break;
  case'recall':{const L=locate(tc.uid);P[L.zone][L.l]=null;resetCard(tc);P.hand.push(tc);renderRows();break}
  case'massheal':onField(P).forEach(x=>{x.hp+=v;ft(x,'+'+v,'heal')});renderRows();break;
  case'massdmg':onField(E).forEach(x=>{x.hp-=v;ft(x,'-'+v)});renderRows();break;
  case'freeze':tc.frozen=G.round;renderRows();ft(tc,'заморожен','info');break;
  case'omen':G.forced=b.stat;toast(`Приоритет раунда: ${STA[b.stat]}`);break;
  case'vamp':tc.hp-=v;ft(tc,'-'+v);P.heroHp=Math.min(P.heroMax,P.heroHp+v);floatText($('h'+pi).querySelector('.av'),'+'+v,'heal');renderRows();break;
  case'herosh':P.shield=G.round;break;
 }
 renderHero(0);renderHero(1);if(pi===0)renderTray();
 emit('state',{},1);await processDeaths();checkEnd();
}
function resetCard(c){c.buff=0;c.bon={s:0,l:0,u:0};c.armorB=0;c.hp=c.maxHp;c.life=0;c.frozen=-1}
const canAdvance=(P,l)=>P.front[l]&&!P.adv[l];
function canAct(pi){const P=G.p[pi];return P.hand.some(c=>canUse(P,c))||P.front.some((c,l)=>canAdvance(P,l))}
function draw(pi){const P=G.p[pi];let n=0;while(P.hand.length<HAND&&P.pile.length){P.hand.push(P.pile.pop());n++}if(n){if(pi===0)sfx('click');renderHero(pi);if(pi===0){renderTray();drawAnim(n)}}}

/* ---- игрок ---- */
let resolveAct=null,busy=false;
const IDLE='<b>Твой ход.</b> Карта из руки или тапни своего ближника, чтобы наступать';
let turnTimer=null;
function playerAct(){return new Promise(r=>{resolveAct=r;clearSel();renderTray();
 if(MODE==='host'){clearTimeout(turnTimer);turnTimer=setTimeout(()=>{if(resolveAct===r&&!busy){toast('Время хода вышло');finishPlayer()}},TURN())}})}
function clearSel(){if(G)G.sel=null;$('bUse').classList.add('hide');$('bInfo').classList.add('hide');setHint(resolveAct?IDLE:'');markTargets()}
function finishPlayer(v){const r=resolveAct;resolveAct=null;clearSel();if(G)renderTray();if(r)r(v)}
function selectHand(c){
 G.sel={mode:'hand',c};
 if(c.kind==='unit')setHint(`<b>${c.name}</b> — выбери клетку ${c.cat==='melee'?'фронта':'тыла'}`);
 else if(c.tgt==='none')setHint(`<b>${c.name}</b>: ${c.b.desc}`);
 else setHint(`<b>${c.name}</b> — выбери ${c.tgt==='own'?'свою':'вражескую'} карту`);
 const u=$('bUse');u.textContent='Применить';u.classList.toggle('hide',!(c.kind==='bonus'&&c.tgt==='none'));$('bInfo').classList.remove('hide');
 renderTray();markTargets();
}
$('tray').addEventListener('click',e=>{
 const cel=e.target.closest('.card');if(!cel||!G)return;
 const c=G.p[0].hand.find(x=>x.uid===+cel.dataset.uid);if(!c)return;
 if(!resolveAct||busy||cel.parentElement.classList.contains('dis')){openCard(c.uid);return}
 sfx('click');
 if(G.sel&&G.sel.c&&G.sel.c.uid===c.uid){clearSel();renderTray()}else selectHand(c);
});
$('bInfo').onclick=()=>{const s=G&&G.sel;if(s)openCard(s.c.uid)};
$('bUse').onclick=()=>{
 const s=G&&G.sel;if(!s||!resolveAct||busy)return;
 if(s.mode==='hand'&&s.c.tgt==='none')playerDo({k:'spell',uid:s.c.uid,tuid:null});
 else if(s.mode==='adv')playerDo({k:'adv',l:s.l});
};
$('bPass').onclick=()=>{if(resolveAct&&!busy){sfx('click');toast('Пропуск хода');playerDo({k:'pass'})}};
async function playerDo(a){
 if(busy||!resolveAct)return;busy=true;
 if(MODE==='guest'){netSend({t:'act',a});resolveAct=null;clearSel();renderTray();setHint('Ход отправлен…');busy=false;return}
 const ok=await execAction(0,a);busy=false;clearTimeout(turnTimer);finishPlayer(ok&&a.k==='spell'?'free':null);
}
async function execAction(pi,a){
 const P=G.p[pi];if(!a||typeof a!=='object')return false;
 if(a.k==='pass')return true;
 if(a.k==='adv'){if(!(a.l>=0&&a.l<COLS)||!canAdvance(P,a.l))return false;advance(pi,a.l);return true}
 const c=P.hand.find(x=>x.uid===a.uid);if(!c||!canUse(P,c))return false;
 if(a.k==='place'){if(c.kind!=='unit')return false;const z=c.cat==='melee'?'front':'back';if(!(a.l>=0&&a.l<COLS)||P[z][a.l])return false;await placeUnit(pi,c,a.l);return true}
 if(a.k==='spell'){if(c.kind!=='bonus')return false;if(c.tgt==='none'){await castSpell(pi,c,null);return true}
  const t=locate(a.tuid);if(!t||t.zone==='hand'||t.pi!==(c.tgt==='own'?pi:1-pi))return false;await castSpell(pi,c,a.tuid);return true}
 return false;
}
document.querySelector('.arena').addEventListener('click',async e=>{
 if(!G||busy)return;
 const slot=e.target.closest('.slot');if(!slot)return;
 const p=+slot.dataset.p,z=slot.dataset.z,l=+slot.dataset.l;
 const cel=e.target.closest('.card'),tapped=cel?locate(+cel.dataset.uid):null;
 const s=G.sel,P=G.p[0];
 if(resolveAct&&s){
  if(s.mode==='hand'&&s.c.kind==='unit'&&p===0&&z===(s.c.cat==='melee'?'front':'back')&&!P[z][l]){playerDo({k:'place',uid:s.c.uid,l});return}
  if(s.mode==='hand'&&s.c.kind==='bonus'&&tapped&&tapped.zone!=='hand'&&tapped.pi===(s.c.tgt==='own'?0:1)){playerDo({k:'spell',uid:s.c.uid,tuid:tapped.c.uid});return}
  if(s.mode==='adv'&&p===1&&z==='front'&&l===s.l){playerDo({k:'adv',l});return}
 }
 if(resolveAct&&tapped&&tapped.pi===0&&tapped.zone==='front'&&!(s&&s.mode==='hand')){
  if(s&&s.mode==='adv'&&s.l===tapped.l){clearSel();return}
  sfx('click');
  if(canAdvance(P,tapped.l)){G.sel={mode:'adv',l:tapped.l,c:tapped.c};setHint(`<b>${tapped.c.name}</b> — наступать на клетку врага?`);const u=$('bUse');u.textContent='Наступать';u.classList.remove('hide');$('bInfo').classList.remove('hide');markTargets();return}
 }
 if(tapped)openCard(tapped.c.uid);
});

/* ---- бот ---- */
function duelScore(u,e){let sc=0;for(const[k]of ST){const a=val(u,k),b=val(e,k);if(a>b)sc+=1+a*.08;else if(a<b)sc-=1+b*.08}return sc+(u.hp-e.hp)*.05}
const power=c=>val(c,'s')+val(c,'l')+val(c,'u')+c.hp*.5;
async function botAct(pi){
 await sleep(600);
 const P=G.p[pi],E=G.p[1-pi],opts=[],add=(sc,fn,fr)=>opts.push({sc:sc+Math.random()*1.5,fn,free:fr});
 const mine=onField(P),foes=onField(E);
 for(const c of P.hand){
  if(c.kind==='unit'){
   const z=c.cat==='melee'?'front':'back';
   P[z].forEach((x,l)=>{if(x)return;let sc=9+(P.pile.length<=E.pile.length+2?2:0);
    if(z==='front'&&E.adv[l])sc+=4+duelScore(c,E.adv[l])*1.5;
    if(z==='back')sc+=E.adv.some(Boolean)?2:1;
    add(sc,()=>placeUnit(pi,c,l))});
   continue;
  }
  const b=c.b,go=uid=>{const f=()=>castSpell(pi,c,uid);f.free=1;return f};
  switch(b.fx){
   case'heal':mine.forEach(t=>add(t.hp<=t.maxHp*.5?12:3,go(t.uid)));break;
   case'rage':case'stat':case'armor':mine.forEach(t=>add(t.life>1?8:4,go(t.uid)));break;
   case'life':mine.forEach(t=>add(power(t)>14?7:3,go(t.uid)));break;
   case'recall':mine.forEach(t=>add(t.hp<=3?7:1,go(t.uid)));break;
   case'fire':case'vamp':foes.forEach(t=>add(t.hp<=b.v?14:7,go(t.uid)));break;
   case'curse':case'weaken':case'freeze':foes.forEach(t=>add(5+power(t)*.25,go(t.uid)));break;
   case'hstrike':add(E.heroHp<=b.v?30:8,go(null));break;
   case'hheal':add(P.heroHp<=P.heroMax-b.v?9:2,go(null));break;
   case'massheal':add(mine.length>=2?10:2,go(null));break;
   case'massdmg':add(foes.length>=2?11:foes.length?5:1,go(null));break;
   case'haste':add(P.hand.filter(x=>x.kind==='unit').length>=2?8:2,go(null));break;
   case'herosh':add(!mine.length&&foes.length?11:2,go(null));break;
   case'omen':{const d=mine.reduce((s,x)=>s+val(x,b.stat),0)-foes.reduce((s,x)=>s+val(x,b.stat),0);add(mine.length?6+d*.3:1,go(null));break}
  }
 }
 P.front.forEach((c,l)=>{if(!canAdvance(P,l))return;const d=E.front[l];
  add(d?5+duelScore(c,d)*2.5:(E.back[l]?9:9.5)+(E.heroHp<=12?4:0),()=>advance(pi,l))});
 if(!opts.length){toast('Враг пропускает ход');return}
 opts.sort((a,b)=>b.sc-a.sc);await opts[0].fn();
 if(opts[0].fn.free){await sleep(300);return 'free'}
 await sleep(300);
}

/* ================= БОЙ ================= */
function rollPrio(){
 if(G.forced){const k=G.forced;G.forced=null;G.lastPrio=[k,...G.lastPrio].slice(0,2);return k}
 let pool=ST.map(x=>x[0]);const L=G.lastPrio;
 if(L.length>=2&&L[0]===L[1])pool=pool.filter(k=>k!==L[0]);
 const k=pool[rnd(pool.length)];G.lastPrio=[k,...L].slice(0,2);return k;
}
async function revealPrio(k){
 if(k===undefined){k=rollPrio();emit('prio',{k})}
 if(FXON())for(let i=0;i<10;i++){setPrio(ST[i%3][0],true);sfx('tick');await sleep(70+i*14)}
 G.prio=k;setPrio(k,false);sfx('reveal');renderRows();
 const p=center($('prio'));ring(p.x,p.y,'#d6aa5a',160);
 await sleep(500);
}
function planAttacks(k){
 const A=[],ok=c=>c.frozen!==G.round;
 const strike=(src,sp,tgt,tp)=>{if(!ok(src))return;const v=val(src,k);if(v<=0)return;
  if(!tgt){A.push({src,sp,tp,hero:true,dmg:v});return}
  const vt=val(tgt,k);A.push({src,sp,tgt,tp,dmg:v>=vt?v:Math.ceil(v/2)})};
 for(let p=0;p<2;p++){
  const P=G.p[p],o=1-p,E=G.p[o];
  for(let l=0;l<COLS;l++){
   const I=P.adv[l];
   if(I){const D=E.front[l];
    if(D){const va=ok(I)?val(I,k):0,vb=ok(D)?val(D,k):0;
     if(va>vb&&va>0)A.push({src:I,sp:p,tgt:D,tp:o,dmg:va});
     else if(vb>va&&vb>0)A.push({src:D,sp:o,tgt:I,tp:p,dmg:vb});
     else if(va===vb&&va>0){const h=Math.ceil(va/2);A.push({src:I,sp:p,tgt:D,tp:o,dmg:h},{src:D,sp:o,tgt:I,tp:p,dmg:h})}
    }else strike(I,p,E.back[l]||null,o);
   }
   const R=P.back[l];
   if(R){let t=null;
    const intr=E.adv.map((c,i)=>c?i:-1).filter(i=>i>=0).sort((a,b)=>Math.abs(a-l)-Math.abs(b-l));
    if(intr.length)t=E.adv[intr[0]];else if(E.front[l])t=E.front[l];else if(E.back[l])t=E.back[l];
    else{const all=onField(E);if(all.length)t=all.sort((a,b)=>a.hp-b.hp)[0]}
    strike(R,p,t,o);
   }
  }
 }
 return A;
}
async function killAnim(c,burned){
 emit('death',{uid:c.uid,burned});
 const el=cardEl(c.uid);if(!el||!FXON())return;el.style.zIndex=10;
 const r=center(el);
 if(burned)burst(r.x,r.y,'#ff8a2a',22,60,true);else burst(r.x,r.y,'#8a8a9a',10,40);
 await el.animate(burned?[{filter:'none',opacity:1},{filter:'brightness(3) sepia(1) hue-rotate(-30deg)',opacity:.8,offset:.4},{filter:'brightness(0)',opacity:0,scale:'.6'}]:[{opacity:1},{opacity:0,scale:'.4',rotate:'20deg'}],{duration:520/CFG.speed}).finished.catch(()=>{});
}
async function processDeaths(){
 for(let pi=0;pi<2;pi++){const P=G.p[pi];
  for(const z of['front','back','adv'])for(let l=0;l<COLS;l++){const c=P[z][l];if(!c||c.hp>0)continue;
   for(const[s]of ST)c[s]=Math.max(0,c[s]-1);
   c.deaths++;resetCard(c);
   const burned=ST.every(([s])=>c[s]<=0);stat(1-pi,'kills');if(burned)stat(1-pi,'burned');
   await killAnim(c,burned);P[z][l]=null;
   if(burned){sfx('burn');toast(`${c.name} сгорает!`);emit('toast',{text:`${c.name} сгорает!`});P.out++}
   else{sfx('death');P.pile.splice(rnd(P.pile.length+1),0,c)}
   renderRows();renderHero(pi);emit('state',{},1);
  }}
}
async function resolveRound(){
 G.turn=-1;renderHero(0);renderHero(1);setHint('Раунд завершён…');
 await sleep(250);await revealPrio();
 const A=planAttacks(G.prio);
 const T0=sideTotal(0,G.prio),T1=sideTotal(1,G.prio);G.firstNext=T0>T1?0:T1>T0?1:null;
 if(G.firstNext!=null){A.sort((x,y)=>(x.sp===G.firstNext?0:1)-(y.sp===G.firstNext?0:1));const t=G.firstNext===0?'У тебя больше — ты бьёшь первым':'У врага больше — он бьёт первым';toast(t);emit('toast',{text:G.firstNext===0?'У соперника больше — он бьёт первым':'У тебя больше — ты бьёшь первым'})}
 renderHero(0);renderHero(1);
 if(!A.length){toast('Никто не атакует');emit('toast',{text:'Никто не атакует'});await sleep(500)}
 for(const at of A){
  const fromEl=cardEl(at.src.uid);
  const toEl=at.hero?$('h'+at.tp).querySelector('.av'):cardEl(at.tgt.uid);
  await attackAnim(at.src,fromEl,toEl);
  if(at.hero){
   if(G.p[at.tp].shield===G.round){floatText(toEl,'блок','info');ring(center(toEl).x,center(toEl).y,BCOL.herosh,120)}
   else{const dd=Math.max(1,at.dmg-G.p[at.tp].heroDef);G.p[at.tp].heroHp-=dd;stat(1-at.tp,'heroDmg',dd);sfx('hero');shake($('h'+at.tp));floatText(toEl,'-'+dd);renderHero(at.tp)}
  }else{const d=Math.max(1,at.dmg-armorOf(at.tgt));at.tgt.hp-=d;stat(1-at.tp,'dmg',d);sfx(d>=8?'crit':'hit');
   const hp=toEl&&toEl.querySelector('.hp');if(hp)hp.textContent=Math.max(0,at.tgt.hp);
   shake(toEl);floatText(toEl,'-'+d)}
  emit('state',{quiet:1},1);
  await sleep(200);
 }
 await processDeaths();
 for(let pi=0;pi<2;pi++){const P=G.p[pi];
  for(const z of['front','back','adv'])for(let l=0;l<COLS;l++){const c=P[z][l];if(!c)continue;
   c.life--;if(c.life>0)continue;
   const el=cardEl(c.uid);floatText(el,'в отбой','info');emit('expire',{uid:c.uid});
   if(el&&FXON())await el.animate([{opacity:1},{opacity:0,translate:`0 ${pi?-40:40}px`}],{duration:380/CFG.speed}).finished.catch(()=>{});
   P[z][l]=null;P.out++;resetCard(c);
  }}
 G.prio=null;setPrio(null);renderAll();emit('state',{},1);await sleep(200);
}

/* ================= ЦИКЛ ================= */
async function takeTurn(pi){
 const P=G.p[pi];let n=P.hasteNext?2:1;P.hasteNext=false;
 G.turn=pi;draw(pi);renderHero(0);renderHero(1);if(pi===0)sfx('turn');
 let free=0;
 for(let i=0;i<n&&!G.over;i++){
  if(!canAct(pi)){toast(pi?'Враг пропускает ход':'Нет доступных действий');emit('toast',{text:pi?'Нет доступных действий':'Соперник пропускает ход'});emit('state',{},1);await sleep(600);break}
  if(n>1&&pi===0)toast(`Действие ${i+1} из 2`);
  emit('turn',{pi,i,n},1);
  let r;
  if(G.p[pi].bot){setHint('Ход врага…');r=await botAct(pi)}
  else if(G.p[pi].remote){setHint('Ход соперника…');r=await remoteTurn(pi)}
  else r=await playerAct();
  if(r==='free'&&!G.over){if(++free>8)break;i--;if(pi===0)toast('Бонус не тратит ход');continue}
 }
}
function checkEnd(){
 if(!G||G.over)return;
 const [a,b]=G.p,cmpHp=()=>a.heroHp/a.heroMax===b.heroHp/b.heroMax?0:a.heroHp/a.heroMax>b.heroHp/b.heroMax?1:-1;
 if(a.heroHp<=0||b.heroHp<=0){
  if(a.heroHp<=0&&b.heroHp<=0)return finish(0,'Оба героя пали');
  return finish(b.heroHp<=0?1:-1,b.heroHp<=0?'Вражеский герой повержен':'Твой герой пал');
 }
}
function checkRoundEnd(){
 checkEnd();if(G.over)return;
 const [a,b]=G.p,cmpHp=()=>a.heroHp===b.heroHp?0:a.heroHp>b.heroHp?1:-1;
 const ea=!a.pile.length,eb=!b.pile.length;
 if(ea||eb){if(ea&&eb)return finish(cmpHp(),'Обе колоды пусты — решает ХП героя');return finish(ea?1:-1,ea?'Твоя колода опустела первой':'Колода врага опустела первой')}
 if(G.timeUp){if(a.pile.length!==b.pile.length)return finish(a.pile.length<b.pile.length?1:-1,'Время вышло — меньше карт в колоде');return finish(cmpHp(),'Время вышло — решает ХП героя')}
}
async function loop(){
 const my=G;
 while(!G.over&&G===my){
  G.round++;$('tRound').textContent=G.round;
  G.p.forEach(P=>shuffle(P.pile)); // колода перемешивается каждый раунд
  const first=G.firstNext!=null?G.firstNext:(G.round+1)%2;G.firstNext=null;
  for(const pi of[first,1-first]){if(G.over||G!==my)return;await takeTurn(pi)}
  if(G.over||G!==my)return;
  await resolveRound();if(G!==my)return;checkRoundEnd();
 }
}
let timerInt=null;
function tickTimer(){
 if(!G||G.over)return;
 const ms=Math.max(0,G.end-Date.now()),m=Math.floor(ms/60000),s=Math.floor(ms/1000)%60;
 $('tTimer').textContent=`${m}:${String(s).padStart(2,'0')}`;
 if(ms<=0&&!G.timeUp){G.timeUp=true;toast('Время вышло — последний раунд');$('tTimer').style.color='#e04450'}
}
function rulesHTML(R){const seg=(a,v,o)=>`<div class="seg">${o.map(([x,n])=>`<button data-ra="${a}" data-v="${x}" class="${+v===+x?'on':''}">${n}</button>`).join('')}</div>`;
 return `<p>Карт в колоде</p>${seg('deck',R.deck,[[16,'16'],[36,'36'],[52,'52']])}
 <p>Время матча</p>${seg('time',R.time,[[5,'5 мин'],[10,'10 мин'],[15,'15 мин'],[30,'30 мин']])}
 <p>Бонус-карты</p>${seg('bonus',R.bonus,[[1,'С бонусами'],[0,'Без бонусов']])}
 <p>ХП героев</p>${seg('hp',R.hp,[[1,'Обычное'],[1.5,'×1.5'],[2,'×2']])}
 <p>Время на ход</p>${seg('turn',R.turn,[[30,'30 с'],[60,'60 с'],[90,'90 с']])}
 <p>Карта на поле</p>${seg('life',R.life,[[0,'1–2 раунда'],[1,'+1 раунд']])}
 <p>Пресет колоды</p><div class="seg wrap" id="mpSeg">${mpSegHTML()}</div>
 <p class="hint2">Карты для боя берутся случайно из пула пресета. Если в пуле меньше карт, чем нужно, добавляются копии твоих карт.</p>`}
function mpSegHTML(){ensureProg(SAVE);return SAVE.presets.map((P,i)=>{const ok=poolValid(SAVE,P.d);return `<button data-mp="${i}" class="${i===SAVE.pi?'on':''} ${ok?'':'off'}">${esc(P.n)}<small>${presetTag(P)} · ${P.d.length}</small></button>`}).join('')}
async function pickPreset(i){if(i===SAVE.pi)return;try{await act('selPreset',{slot:i})}catch(e){fail(e)}const m=$('mpSeg');if(m)m.innerHTML=mpSegHTML()}
function rulesDesc(R){return `${R.deck} карт · ${R.time} мин · ${R.bonus?'с бонусами':'без бонусов'} · ХП ×${R.hp} · ход ${R.turn} с${R.life?' · +1 раунд на поле':''}`}
let rulesNext=null;
function openMatchRules(next,title){rulesNext=next;showModal(`<h2>${title||'Правила боя'}</h2>${rulesHTML(RULES)}<div class="act"><button class="btn ghost" data-a="close">Отмена</button><button class="btn" data-a="rulesgo">В бой</button></div>`)}
$('mbox').addEventListener('click',e=>{const b=e.target.closest('[data-ra]');if(b){sfx('click');RULES[b.dataset.ra]=+b.dataset.v;RULES=normRules(RULES);CFG.rules=RULES;CFG.time=RULES.time;saveCfg();b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  if(b.dataset.ra==='deck'){const i=SAVE.presets.findIndex(P=>P.size===RULES.deck&&poolValid(SAVE,P.d));if(i>=0)pickPreset(i)}return}
 const mp=e.target.closest('[data-mp]');if(mp){sfx('click');pickPreset(+mp.dataset.mp);return}
 const g=e.target.closest('[data-a="rulesgo"]');if(g&&rulesNext&&!deckValid()){toast('Пресет не собран — выбери другой или собери в «Колоде»');return}
 if(g&&rulesNext){sfx('click');const f=rulesNext;rulesNext=null;hideModal();f()}});
async function startGame(){
 if(!deckValid()){showModal(`<h2>Колода не собрана</h2><p>В пресете нужно минимум ${POOL_MIN} карт, из них ${POOL_MINU} бойцов. В бою из колоды случайно берётся столько карт, сколько выбрано в правилах.</p><div class="act"><button class="btn ghost" data-a="close">Закрыть</button><button class="btn" data-a="todeck">К колоде</button></div>`);return}
 ac();BATTLE_ID=null;
 if(NET.online){try{BATTLE_ID=(await api('/api/battle/start',{})).bid}catch(e){fail(e);return}}
 MODE='bot';uid=0;G=newGame();resolveAct=null;busy=false;
 hideScreens();$('menu').classList.add('hide');$('game').classList.remove('hide');$('tTimer').style.color='';
 setPrio(null);renderAll();clearInterval(timerInt);timerInt=setInterval(tickTimer,500);tickTimer();loop();
}
let LAST_ST={};
function battleStats(r){return[0,1].map(pi=>{const o=Object.assign({},G.st?G.st[pi]:{}),P=G.p[pi],E=G.p[1-pi],won=pi===0?r>0:r<0;o.rounds=G.round;if(won){o.flawless=P.heroHp>=P.heroMax?1:0;o.how=E.heroHp<=0?'ko':!P.pile.length?'deck':''}return o})}
function finish(r,why){
 if(G.over)return;G.over=true;resolveAct=null;clearInterval(timerInt);clearTimeout(turnTimer);renderHero(0);renderHero(1);
 const ST2=battleStats(r);LAST_ST=ST2[0];
 if(MODE==='host'){emit('end',{r,why});netSend({t:'end',r,st:ST2})}
 sfx(r>0?'win':'lose');
 const result=r>0?'win':r<0?'lose':'draw';
 if(r>0&&FXON())for(let i=0;i<4;i++)setTimeout(()=>burst(innerWidth*(.2+Math.random()*.6),innerHeight*(.2+Math.random()*.4),['#f3d69c','#e04450','#5aa6e6','#7ee29a'][i],26,120),i*220);
 showModal(`<div class="res ${r>0?'win':'lose'} ttl">${r>0?'Победа':r<0?'Поражение':'Ничья'}</div><p style="text-align:center">${why}</p>
 <p style="text-align:center;color:var(--dim);font-size:14px">Раундов: ${G.round} · ХП героя: ${Math.max(0,G.p[0].heroHp)} — ${Math.max(0,G.p[1].heroHp)} · Колода: ${G.p[0].pile.length} — ${G.p[1].pile.length}</p>
 <div class="rew" id="rew">Награда…</div><div id="drop"></div>
 <div class="act"><button class="btn ghost" data-a="menu">В меню</button>${MODE==='bot'?'<button class="btn" data-a="again">Ещё бой</button>':''}</div>`);
 giveReward(result);
}
async function giveReward(result){
 let r;
 try{r=MODE!=='bot'?await pvpReward():NET.online?await api('/api/battle/end',{bid:BATTLE_ID,result,st:LAST_ST,rules:RULES}):ACTIONS.reward(SAVE,{result,st:LAST_ST,rules:RULES});if(r.save)SAVE=r.save;persist()}
 catch(e){const el=$('rew');if(el)el.innerHTML=`<span style="font-size:14px;color:var(--dim)">${e.message}</span>`;return}
 const el=$('rew');if(el)el.innerHTML=`${COIN}+${r.gold} ${r.gems?GEM+'+'+r.gems:''}`;
 const d=$('drop');if(d&&r.drop)d.innerHTML=`<p style="text-align:center">Трофей:</p><div class="bigcard sm">${itemCard(r.drop)}</div>`;
}

/* ================= ЭКРАНЫ ================= */
function hideScreens(){document.querySelectorAll('.screen').forEach(s=>s.classList.add('hide'));if(SAVE)renderWallet()}
function showScreen(id){hideScreens();$(id).classList.remove('hide')}
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>{sfx('click');hideScreens()});
function openHeroSel(){
 $('heroGrid').innerHTML=HEROES.map(h=>`<div class="gc" data-h="${h.id}">${cardHTML(h,'','hero')}</div>`).join('');
 showScreen('heroSel');
}
$('heroGrid').onclick=e=>{const g=e.target.closest('[data-h]');if(!g)return;sfx('place');startGame(g.dataset.h)};
let collTab='hero';
function renderColl(){
 document.querySelectorAll('#collTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===collTab));
 $('collN').textContent=new Set(SAVE.inv.filter(x=>x.type!=='armor').map(x=>x.type+x.id)).size+' / '+(HEROES.length+UNITS.length+BONUS.length);
 let h='';
 if(collTab==='hero')h=HEROES.map(x=>{const n=ownedCount('hero',x.id);return `<div class="gc ${n?'':'unown'}">${cardHTML(x,'','hero')}${n?`<i class="own">×${n}</i>`:''}</div>`}).join('');
 else if(collTab==='unit')h=Object.entries(ARCH).map(([k,n])=>{const us=UNITS.filter(u=>u.fam===k);return us.length?`<div class="sub">${n} · ${us[0].cat==='melee'?'ближний бой':'дальний бой'}</div>`+us.map(u=>{const c=ownedCount('unit',u.id);return `<div class="gc ${c?'':'unown'}" data-u="${u.id}">${cardHTML(u,'',true)}${c?`<i class="own">×${c}</i>`:''}</div>`}).join(''):''}).join('');
 else h=BONUS.map(b=>{const n=ownedCount('bonus',b.id);return `<div class="gc ${n?'':'unown'}" data-b="${b.id}">${cardHTML({kind:'bonus',b},'')}${n?`<i class="own">×${n}</i>`:''}</div>`}).join('');
 $('collGrid').innerHTML=h;$('collGrid').scrollTop=0;
}
$('collTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx('click');collTab=b.dataset.t;renderColl()};
$('collGrid').onclick=e=>{const g=e.target.closest('[data-u],[data-b]');if(!g)return;
 if(g.dataset.u){const u=UNIT_BY_ID[g.dataset.u];showModal(`<div class="bigcard">${cardHTML(u,'',true)}</div>${unitInfo(u,true)}<div class="act"><button class="btn" data-a="close">Закрыть</button></div>`)}
 else{const b=BONUS_BY_ID[g.dataset.b];showModal(`<div class="bigcard">${cardHTML({kind:'bonus',b},'')}</div><p><b>${RAR[b.rar].n}.</b> ${b.desc}.</p><div class="act"><button class="btn" data-a="close">Закрыть</button></div>`)}
};

/* ================= МОДАЛКИ ================= */
function showModal(h){$('mbox').innerHTML=h;$('modal').classList.remove('hide')}
function hideModal(){$('modal').classList.add('hide')}
$('modal').addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(e.target.id==='modal'&&!(G&&G.over)){hideModal();return}
 if(!b)return;sfx('click');const a=b.dataset.a;
 if(a==='close')hideModal();
 if(a==='again'){hideModal();startGame()}
 if(a==='logout'){hideModal();logout()}
 if(a==='todeck'){hideModal();deckTab='unit';renderDeck();showScreen('deckScr')}
 if(a==='menu'){hideModal();toMenu()}
 if(a==='t'){CFG.time=+b.dataset.v;saveCfg();openSettings()}
 if(a==='sp'){CFG.speed=+b.dataset.v;saveCfg();openSettings()}
 if(a==='fx'){CFG.fx=b.dataset.v;saveCfg();applyFx();openSettings()}
});
function unitInfo(c,isT){
 const t=c.t||c,f={n:ARCH[t.fam]};
 return `<p><b>${f.n} · ${RAR[t.rar].n} · ур. ${RAR[t.rar].lvl}.</b> ${t.cat==='melee'?'Стоит во фронте. Действием наступает на клетку врага и бьёт защитника; если клетку никто не держит — лучника за ней или героя.':'Стоит в тылу. Каждый раунд стреляет: сначала по ближникам, зашедшим к тебе, потом по карте в своей колонке.'}</p>
 <p style="color:var(--dim);font-size:14px">Живёт ${isT?unitStats(t,1).life:lifeOf(c)} раунд. после выставления · Броня ${isT?t.armor:armorOf(c)} · Засада ${isT?unitStats(t,1).ambush:ambushOf(c)} урона${!isT&&c.deaths?` · Погибала ${c.deaths} раз (−${c.deaths} к статам)`:''}</p>`;
}
function openCard(u){
 const loc=locate(u);if(!loc)return;const c=loc.c;
 const info=c.kind==='bonus'?`<p><b>${RAR[c.rar].n}.</b> ${c.b.desc}.</p>`:unitInfo(c,false);
 showModal(`<div class="bigcard">${cardHTML(c)}</div>${info}<div class="act"><button class="btn" data-a="close">Закрыть</button></div>`);
}
function openRules(){
 showModal(`<h2>Правила боя</h2><ul>
<li>Перед боем выбери <b>героя</b>. У героя только ХП: обнулишь ХП врага — победа.</li>
<li>У бойцов 3 характеристики — <b>Сила, Ловкость, Ум</b> — плюс ХП и тип: ближний или дальний бой.</li>
<li>У каждого 8 клеток: 4 во фронте для ближников и 4 в тылу для дальников. В руке всегда 6 карт, колода перемешивается каждый раунд.</li>
<li>За ход одно действие: выставить бойца, сыграть <b>бонус-карту</b> или <b>наступать</b> ближником на клетку врага.</li>
<li>Наступивший ближник клетку не занимает. Если хозяин поставит туда своего ближника — <b>засада</b>, 1–2 урона.</li>
<li>Когда оба сходили, выпадает <b>приоритет</b>. У кого стат больше, тот бьёт на это значение. Ничья — обе карты бьют на половину.</li>
<li>Дальники стреляют каждый раунд. Если их стат меньше, чем у цели, — половина урона.</li>
<li>Карта стоит 1 раунд после выставления, прокачанная — 2, потом уходит в отбой. <b>Броня</b> срезает урон.</li>
<li>Погибшая карта возвращается в колоду с −1 к статам. Все статы 0 — сгорает.</li>
<li><b>Победа:</b> первым опустошить колоду или обнулить ХП героя врага. По таймеру — меньше карт в колоде, потом больше ХП.</li>
</ul><div class="act"><button class="btn" data-a="close">Понятно</button></div>`);
}
function openSettings(){
 const seg=(a,cur,vals)=>`<div class="seg">${vals.map(([v,t])=>`<button data-a="${a}" data-v="${v}" class="${cur==v?'on':''}">${t}</button>`).join('')}</div>`;
 showModal(`<h2>Настройки</h2><p>Графика и эффекты</p>${seg('fx',CFG.fx,[['high','Высокая'],['low','Низкая'],['off','Без анимаций']])}
 <p>Скорость анимаций</p>${seg('sp',CFG.speed,[[0.75,'Медленно'],[1,'Обычно'],[1.6,'Быстро']])}
 ${NET.online?`<p>Аккаунт: <b>${NET.nick}</b></p>`:'<p class="hint2">Офлайн-режим: прогресс хранится только на этом устройстве.</p>'}
 <div class="act">${NET.online?'<button class="btn ghost" data-a="logout">Выйти</button>':''}<button class="btn" data-a="close">Готово</button></div>`);
}
function toMenu(){pvpClose();G=null;resolveAct=null;clearInterval(timerInt);hideScreens();$('game').classList.add('hide');$('menu').classList.remove('hide')}
function renderMute(){$('bMute').innerHTML=muted?IC.mute:IC.snd}
$('bMute').onclick=()=>{muted=!muted;try{localStorage.setItem('cp_mute',muted?'1':'0')}catch(e){}renderMute();sfx('click')};
$('bPlay').onclick=()=>{ac();sfx('click');if(!deckValid()){startGame();return}openMatchRules(startGame,'Бой с ботом')};
$('bShop').onclick=()=>{ac();sfx('click');renderShop();showScreen('shopScr')};
$('bForge').onclick=()=>{ac();sfx('click');renderForge();showScreen('forgeScr')};
$('bDeck').onclick=()=>{ac();sfx('click');renderDeck();showScreen('deckScr')};
$('bHero').onclick=()=>{ac();sfx('click');renderHeroScr();showScreen('heroScr')};
$('bDaily').onclick=()=>{ac();claimDaily()};
$('bColl').onclick=()=>{ac();sfx('click');collTab='hero';renderColl();showScreen('coll')};
$('bRules').onclick=()=>{ac();sfx('click');openRules()};
$('bSet').onclick=()=>{ac();sfx('click');openSettings()};
$('bExit').onclick=()=>{sfx('click');showModal(`<h2>Выйти в меню?</h2><p>Текущий бой будет потерян.</p><div class="act"><button class="btn ghost" data-a="close">Остаться</button><button class="btn" data-a="menu">Выйти</button></div>`)};
SFX.magic=()=>{tone(520,.25,'sine',.12,1200);tone(780,.3,'triangle',.08,300,.05);noise(.2,.1,3000)};
/* ================= СЕТЬ И СОХРАНЕНИЕ ================= */
const NET={online:false,token:null,nick:null};
let SAVE=null,BATTLE_ID=null;
function loadLocal(){try{const d=JSON.parse(localStorage.getItem('cp_save')||'null');if(d&&d.v===1){migrateSave(d);return d}}catch(e){}return freshSave()}
function persist(){if(!NET.online){try{localStorage.setItem('cp_save',JSON.stringify(SAVE))}catch(e){}}renderWallet()}
async function api(p,body,method='POST'){
 const r=await fetch(p,{method,headers:{'content-type':'application/json',...(NET.token?{authorization:'Bearer '+NET.token}:{})},body:method==='GET'?undefined:JSON.stringify(body||{})});
 const j=await r.json().catch(()=>({err:'Сервер недоступен'}));
 if(r.status===401&&NET.token){logout(true);throw new Error(j.err||'Нужно войти заново')}
 if(!r.ok)throw new Error(j.err||'Ошибка');return j;
}
async function act(name,args={}){
 if(NET.online){const j=await api('/api/act/'+name,args);SAVE=j.save;renderWallet();return j}
 const r=ACTIONS[name](SAVE,args);if(r.err)throw new Error(r.err);persist();return r;
}
const fail=e=>{sfx('lose');toast(e.message||'Ошибка')};
const inv=iid=>findIt(SAVE,iid);
const deckValid=()=>deckValidOf(SAVE);
const heroTotal=()=>heroTotalOf(SAVE);

/* ---- вход ---- */
function showLogin(msg=''){hideScreens();$('menu').classList.add('hide');$('game').classList.add('hide');$('loginScr').classList.remove('hide');$('lErr').textContent=msg}
async function doAuth(kind){
 const nick=$('lNick').value.trim(),pass=$('lPass').value;
 $('lErr').textContent='';$('bLogin').disabled=$('bReg').disabled=true;
 try{const j=await api('/api/'+kind,{nick,pass});NET.token=j.token;NET.nick=j.nick;SAVE=j.save;try{localStorage.setItem('cp_token',j.token)}catch(e){}
  $('loginScr').classList.add('hide');$('menu').classList.remove('hide');renderWallet();sfx('win');toast(kind==='register'?'Аккаунт создан':'С возвращением, '+j.nick)}
 catch(e){$('lErr').textContent=e.message;sfx('lose')}
 $('bLogin').disabled=$('bReg').disabled=false;
}
$('bLogin').onclick=()=>{ac();doAuth('login')};
$('bReg').onclick=()=>{ac();doAuth('register')};
$('lPass').addEventListener('keydown',e=>{if(e.key==='Enter')doAuth('login')});
function logout(silent){if(NET.token&&!silent)api('/api/logout',{}).catch(()=>{});NET.token=null;NET.nick=null;try{localStorage.removeItem('cp_token')}catch(e){}G=null;clearInterval(timerInt);hideModal();showLogin(silent?'Сессия истекла — войди снова':'')}
async function boot(){
 try{const r=await fetch('/api/health');NET.online=r.ok&&!!(await r.json()).ok}catch(e){NET.online=false}
 if(!NET.online){SAVE=loadLocal();persist();return}
 try{NET.token=localStorage.getItem('cp_token')}catch(e){}
 if(!NET.token){showLogin();return}
 try{const j=await api('/api/me',null,'GET');SAVE=j.save;NET.nick=j.nick;renderWallet()}catch(e){showLogin(e.message)}
}

/* ---- кошелёк и меню ---- */
const COIN='<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e8b84a" stroke="#8a5a12" stroke-width="2"/><path d="M9 8h6M9 16h6M12 8v8" stroke="#8a5a12" stroke-width="2"/></svg>';
const GEM='<svg width="16" height="16" viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" fill="#5ad0f0" stroke="#1a6a8a" stroke-width="1.5"/><path d="M2 9h20M9 3l3 18 3-18" stroke="#1a6a8a" stroke-width="1" fill="none"/></svg>';
const stars=n=>`<span class="stars">${'★'.repeat(n)}</span>`;
function renderWallet(){
 if(!SAVE)return;
 document.querySelectorAll('.wallet').forEach(w=>w.innerHTML=`<span>${COIN}<b>${SAVE.gold}</b></span><span>${GEM}<b>${SAVE.gems}</b></span>`);
 const d=$('bDaily');if(d){const left=DAILY_MS-(Date.now()-SAVE.daily),ready=left<=0;d.classList.toggle('ready',ready);d.textContent=ready?'Забрать ежедневную награду':'Награда через '+Math.ceil(left/3600e3)+' ч'}
 updBadges();
 const h=inv(SAVE.hero);if(h&&$('menuHero')){const T=heroTotal();$('menuHero').innerHTML=`<div class="mh-av">${heroArtImg(h.id)}</div><div><b>${HERO_BY_ID[h.id].name}</b> ${stars(h.star)}<br><span>${NET.nick?NET.nick+' · ':''}ХП ${T.hp} · защита ${T.def} · колода ${deckValid()?'готова':'не собрана'}</span></div>`}
}

/* ---- задания и достижения ---- */
const CASEN={wood:'Деревянный сундук',silver:'Серебряный сундук',gold:'Золотой сундук',bonus:'Сундук бонусов'};
const RARN={rare:'редкая',epic:'эпическая',leg:'легендарная',common:'обычная'};
const rewHTML=r=>[r.g?`<span>${COIN}${r.g}</span>`:'',r.c?`<span>${GEM}${r.c}</span>`:'',r.card?`<span style="color:${RAR[r.card].c}">карта: ${RARN[r.card]}</span>`:'',r.case?`<span>${CASEN[r.case]}</span>`:''].join('');
function achReady(){ensureProg(SAVE);let n=0;for(const A of ACH)if(!SAVE.ach[A.id]&&achDone(SAVE,A))n++;return n}
function questReady(){ensureProg(SAVE);return SAVE.q.list.filter(q=>!q.done&&questProg(SAVE,q)>=QUEST_BY_ID[q.id].n).length}
function updBadges(){if(!$('qBadge'))return;const q=questReady(),a=achReady();$('qBadge').textContent=q;$('qBadge').classList.toggle('hide',!q);$('aBadge').textContent=a>99?'99+':a;$('aBadge').classList.toggle('hide',!a)}
function showGot(g,title){const its=(g.items||[]);sfx('win');
 showModal(`<h2>${title||'Награда'}</h2><div class="rew">${g.gold?COIN+'+'+g.gold:''} ${g.gems?GEM+'+'+g.gems:''}</div>${g.case?`<p style="text-align:center">${g.case}</p>`:''}${its.length?`<div class="grid gotgrid">${its.map(it=>`<div class="gc">${itemCard(it)}</div>`).join('')}</div>`:''}<div class="act"><button class="btn" data-a="close">Отлично</button></div>`)}
function renderQuests(){ensureProg(SAVE);
 const nx=new Date();nx.setUTCHours(24,0,0,0);const ms=nx-Date.now();
 $('qInfo').innerHTML=`Каждый день — 3 новых задания: лёгкое, среднее и сложное. Новые через <b>${Math.floor(ms/3600e3)} ч ${Math.floor(ms/60e3)%60} мин</b>.`;
 $('qList').innerHTML=SAVE.q.list.map((q,i)=>{const T=QUEST_BY_ID[q.id],p=Math.min(T.n,questProg(SAVE,q)),ok=p>=T.n;
  return `<div class="qi ${q.done?'got':ok?'ready':''}"><h4>${T.d}<span class="lv lv${T.lv}">${['лёгкое','среднее','сложное'][T.lv]}</span></h4><button data-q="${i}" ${q.done||!ok?'disabled':''}>${q.done?'Получено':ok?'Забрать':p+' / '+T.n}</button><div class="rw">${rewHTML(T.rew)}</div><div class="bar"><i style="width:${p/T.n*100}%"></i></div></div>`}).join('');
}
$('qList').onclick=async e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;b.disabled=true;try{const r=await act('claimQuest',{i:+b.dataset.q});showGot(r.got,'Задание выполнено')}catch(er){fail(er)}renderQuests();renderWallet()};
let achCat='bat',achShow='all';
function renderAch(){ensureProg(SAVE);
 const got=Object.keys(SAVE.ach).length,rd=achReady();
 $('achN').innerHTML=`Получено <b>${got}</b> из ${ACH.length}`;$('bAchAll').textContent=rd?`Забрать всё (${rd})`:'Забрать всё';$('bAchAll').disabled=!rd;
 $('achTabs').innerHTML=ACH_CATS.map(([k,n])=>{const c=ACH.filter(A=>A.cat===k&&!SAVE.ach[A.id]&&achDone(SAVE,A)).length;return `<button data-c="${k}" class="${k===achCat?'on':''}">${n}${c?`<i class="badge">${c}</i>`:''}</button>`}).join('');
 document.querySelectorAll('#achShow button').forEach(b=>b.classList.toggle('on',b.dataset.s===achShow));
 let L=ACH.filter(A=>A.cat===achCat).map(A=>({A,v:achVal(SAVE,A),g:!!SAVE.ach[A.id]}));
 L=L.filter(x=>achShow==='all'||(achShow==='got'?x.g:achShow==='ready'?!x.g&&x.v>=x.A.n:!x.g&&x.v<x.A.n));
 // в «Все» показываем по ключу: полученные свёрнуто, ближайшие 3 невыполненных ступени
 if(achShow==='all'){const seen={};L=L.filter(x=>{if(x.g||x.v>=x.A.n)return true;seen[x.A.k]=(seen[x.A.k]||0)+1;return x.A.k==='seen'||seen[x.A.k]<=3})}
 L.sort((a,b)=>((b.v>=b.A.n&&!b.g)-(a.v>=a.A.n&&!a.g))||(a.g-b.g));
 const shown=L.slice(0,300);
 $('achList').innerHTML=shown.map(({A,v,g})=>{const ok=v>=A.n;return `<div class="qi ${g?'got':ok?'ready':''}"><h4>${A.t}</h4><button data-ach="${A.id}" ${g||!ok?'disabled':''}>${g?'Получено':ok?'Забрать':Math.min(v,A.n)+' / '+A.n}</button><div class="rw"><span style="color:#cdbf9c">${A.d}</span>${rewHTML(A.rew)}</div><div class="bar"><i style="width:${Math.min(1,v/A.n)*100}%"></i></div></div>`}).join('')+(L.length>300?`<p class="hint2">И ещё ${L.length-300}…</p>`:'')||'<p class="hint2">Здесь пока пусто.</p>';
}
$('achTabs').onclick=e=>{const b=e.target.closest('[data-c]');if(b){sfx('click');achCat=b.dataset.c;renderAch()}};
$('achShow').onclick=e=>{const b=e.target.closest('[data-s]');if(b){sfx('click');achShow=b.dataset.s;renderAch()}};
$('achList').onclick=async e=>{const b=e.target.closest('[data-ach]');if(!b||b.disabled)return;b.disabled=true;try{const r=await act('claimAch',{id:b.dataset.ach});showGot(r.got,ACH_BY_ID[b.dataset.ach].t)}catch(er){fail(er)}renderAch();renderWallet()};
$('bAchAll').onclick=async()=>{try{const r=await act('claimAchAll');showGot(r.got,`Достижений: ${r.got.n}`)}catch(er){fail(er)}renderAch();renderWallet()};
$('bQuest').onclick=()=>{ac();sfx('click');renderQuests();showScreen('questScr')};
$('bAch').onclick=()=>{ac();sfx('click');renderAch();showScreen('achScr')};

/* ---- карточки предметов ---- */
function itemCard(it,extra=''){
 const t=tmpl(it);
 if(it.type==='unit'){const s=unitStats(t,it.star);return cardHTML({...t,...s,kind:'unit',star:it.star,base:t},extra+' inv',true)}
 if(it.type==='bonus')return cardHTML({kind:'bonus',b:bonusStar(t,it.star),rar:t.rar},extra+' inv');
 if(it.type==='hero')return cardHTML({...t,hp:heroHp(t,it.star),star:it.star},extra,'hero');
 const st=armorStats(t,it.star);
 return `<div class="card spell armor ${extra}" style="--rc:${RAR[t.rar].c}"><div class="art">${armorArt(t)}<div class="rg"></div>${it.star>1?`<div class="lvl">${'★'.repeat(it.star)}</div>`:''}</div><div class="nm">${t.name}</div><div class="desc">+${st.hp} ХП${st.def?` · защита ${st.def}`:''}</div></div>`;
}
function armorArt(a){
 const k='a'+a.id;if(artCache[k])return artCache[k];const c=RAR[a.rar].c,m=['#8a7a6a','#a8b0b8','#6a5a8a','#e8b84a'][a.ri];
 const ic={helm:`<path d="M26 64c0-22 10-36 24-36s24 14 24 36v18H26z" fill="${m}" stroke="${c}" stroke-width="2"/><rect x="34" y="58" width="32" height="7" rx="2" fill="#111"/><path d="M50 28v54" stroke="#0004" stroke-width="3"/>${a.ri>=3?'<path d="M34 30l6-12 6 9 4-13 4 13 6-9 6 12z" fill="#f2c25a"/>':''}`,
 chest:`<path d="M30 30l12-6h16l12 6 8 18-10 4v38H30V52l-10-4z" fill="${m}" stroke="${c}" stroke-width="2"/><path d="M50 30v60M36 50h28M36 66h28" stroke="#0004" stroke-width="2"/>`,
 gloves:`<path d="M34 92V58l-6-18c-2-6 6-8 8-2l4 12V30c0-6 8-6 8 0v18V24c0-6 8-6 8 0v24V30c0-6 8-6 8 0v34l-6 28z" fill="${m}" stroke="${c}" stroke-width="2"/><rect x="34" y="84" width="30" height="10" rx="2" fill="#0006"/>`,
 boots:`<path d="M30 26h24v40l22 10c6 3 6 14-2 14H30z" fill="${m}" stroke="${c}" stroke-width="2"/><path d="M30 80h46M30 40h24" stroke="#0004" stroke-width="3"/>`}[a.slot];
 return artCache[k]=`<svg viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="ar${a.id}"><stop offset="0" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="#07060b"/></radialGradient></defs><rect width="100" height="120" fill="url(#ar${a.id})"/><g transform="translate(0 6)">${ic}</g></svg>`;
}

/* ---- ежедневная награда ---- */
async function claimDaily(){try{await act('daily');sfx('win');toast('+100 золота и +5 кристаллов')}catch(e){fail(e)}}

/* ---- магазин ---- */
function caseArt(c){return `<svg viewBox="0 0 120 90"><defs><linearGradient id="cs${c.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.col}"/><stop offset="1" stop-color="#1a120a"/></linearGradient></defs><ellipse cx="60" cy="82" rx="44" ry="6" fill="#000" opacity=".5"/><path d="M18 40h84v38H18z" fill="url(#cs${c.id})" stroke="#2a1a0a" stroke-width="2"/><path d="M18 40c0-16 12-26 42-26s42 10 42 26z" fill="${c.col}" stroke="#2a1a0a" stroke-width="2"/><path d="M18 40h84M60 14v64" stroke="#2a1a0a" stroke-width="3"/><rect x="53" y="36" width="14" height="14" rx="2" fill="#f2c25a" stroke="#2a1a0a" stroke-width="2"/><circle cx="60" cy="44" r="2" fill="#2a1a0a"/></svg>`}
function renderShop(){$('shopGrid').innerHTML=CASES.map(c=>`<div class="case"><div class="cimg">${caseArt(c)}</div><b>${c.n}</b><span>${c.d}</span><button class="btn" data-case="${c.id}">${c.cost[0]?COIN+c.cost[0]:GEM+c.cost[1]}</button></div>`).join('')}
let shopBusy=false;
$('shopGrid').onclick=async e=>{const b=e.target.closest('[data-case]');if(!b||shopBusy)return;shopBusy=true;
 const c=CASES.find(x=>x.id===b.dataset.case);
 try{const r=await act('openCase',{id:c.id});sfx('spell');
  showModal(`<h2>${c.n}</h2><p class="hint2">Нажми на карту, чтобы открыть</p><div class="reveal">${r.got.map((it,i)=>`<div class="rv" data-i="${i}" style="--rc:${RAR[tmpl(it).rar].c}"><div class="back"></div><div class="front">${itemCard(it)}</div></div>`).join('')}</div><div class="act"><button class="btn ghost" data-a="openall">Открыть все</button><button class="btn" data-a="close">Забрать</button></div>`)}
 catch(e){fail(e)}
 shopBusy=false;
};
function flip(el){if(el.classList.contains('open'))return;el.classList.add('open');const r=el.getBoundingClientRect(),col=getComputedStyle(el).getPropertyValue('--rc');sfx('reveal');burst(r.left+r.width/2,r.top+r.height/2,col,18,70);ring(r.left+r.width/2,r.top+r.height/2,col,120)}
$('mbox').addEventListener('click',e=>{const rv=e.target.closest('.rv');if(rv)flip(rv);const b=e.target.closest('[data-a="openall"]');if(b)document.querySelectorAll('.rv').forEach((x,i)=>setTimeout(()=>flip(x),i*180))});

/* ---- кузница ---- */
let forgeTab='unit';
function forgeGroups(type){const m={};SAVE.inv.filter(x=>x.type===type&&x.star<MAXSTAR).forEach(x=>{const k=x.id+'|'+x.star;(m[k]=m[k]||[]).push(x)});return Object.values(m).sort((a,b)=>b.length-a.length)}
function diffText(it){
 const t=tmpl(it),a=it.star,b=a+1;
 if(it.type==='unit'){const x=unitStats(t,a),y=unitStats(t,b),o=['+1 ко всем статам','+2 ХП'];if(y.armor>x.armor)o.push('+1 броня');if(y.life>x.life)o.push('+1 раунд жизни');if(y.ambush>x.ambush)o.push('засада 2');return o}
 if(it.type==='bonus'){const x=bonusStar(t,a),y=bonusStar(t,b);return x.v?[`сила эффекта ${x.v} → ${y.v}`]:['звезда без изменения эффекта']}
 if(it.type==='hero')return['+4 ХП герою'];
 const x=armorStats(t,a),y=armorStats(t,b),o=['+1 ХП'];if(y.def>x.def)o.push('+1 защита');return o;
}
function renderForge(){
 document.querySelectorAll('#forgeTabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===forgeTab));
 const gs=forgeGroups(forgeTab);
 $('forgeList').innerHTML=gs.length?gs.map(g=>{const it=g[0],ok=g.length>=2,nx={...it,star:it.star+1};return `<div class="fg ${ok?'':'no'}"><div class="fc">${itemCard(it)}<em>×${g.length}</em></div><div class="arrow">→</div><div class="fc">${itemCard(nx)}</div><div class="fi"><b>${tmpl(it).name} ${stars(it.star)} → ${stars(it.star+1)}</b><ul>${diffText(it).map(d=>`<li>${d}</li>`).join('')}</ul>${ok?`<button class="btn" data-merge="${it.id}|${it.star}">Соединить 2 → 1</button>`:'<span class="need">Нужна ещё такая же карта</span>'}</div></div>`}).join(''):'<p class="hint2">Здесь пока пусто.</p>';
}
$('forgeTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;sfx('click');forgeTab=b.dataset.t;renderForge()};
$('forgeList').onclick=async e=>{const b=e.target.closest('[data-merge]');if(!b||b.disabled)return;b.disabled=true;
 const[id,star]=b.dataset.merge.split('|'),rect=b.closest('.fg').getBoundingClientRect();
 try{const r=await act('merge',{type:forgeTab,id,star:+star});sfx('win');burst(rect.left+rect.width/2,rect.top+rect.height/2,'#f2c25a',30,90);ring(rect.left+rect.width/2,rect.top+rect.height/2,'#f2c25a',160);toast(`${tmpl(r.keep).name} ${'★'.repeat(r.keep.star)}`)}
 catch(e){fail(e)}
 renderForge();
};

/* ---- колода: пресеты, фильтры ---- */
let deckTab='unit',DF={cat:'all',sort:'power',arch:'all',show:'all'};
const RORD={common:0,rare:1,epic:2,leg:3};
function presetTag(P){return P.size?P.size+' карт':'любые'}
function renderDeck(){
 ensureProg(SAVE);
 document.querySelectorAll('#deckTabs [data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===deckTab));
 $('presetBar').innerHTML=SAVE.presets.map((P,i)=>`<button data-ps="${i}" class="${i===SAVE.pi?'on':''}"><b>${esc(P.n)}</b><span>${presetTag(P)} · ${P.d.length}</span></button>`).join('');
 const P=SAVE.presets[SAVE.pi],items=SAVE.deck.map(inv).filter(Boolean),u=items.filter(x=>x.type==='unit').length,b=items.length-u;
 $('deckInfo').innerHTML=`<b>${esc(P.n)}</b> — в пуле <b>${items.length}</b> карт · бойцов ${u} · бонусов ${b} ${deckValid()?'<span class="okk">готов</span>':`<span class="bad">нужно ≥${POOL_MIN} карт и ≥${POOL_MINU} бойцов</span>`}<br><span style="font-size:12px">В бою из пула случайно берётся столько карт, сколько задано правилами (лишние — копии). Бонусов не больше 6 на 16 карт.</span>
 <div class="pset"><span>Для боёв:</span>${[0,16,36,52].map(z=>`<button data-psz="${z}" class="${(P.size||0)===z?'on':''}">${z?z:'любые'}</button>`).join('')}<button data-pren="1">Переименовать</button></div>`;
 $('deckFilt').classList.toggle('hide',deckTab!=='unit');
 document.querySelectorAll('#deckFilt [data-fc]').forEach(x=>x.classList.toggle('on',x.dataset.fc===DF.cat));
 let list=SAVE.inv.filter(x=>x.type===deckTab);
 if(deckTab==='unit'){if(DF.cat!=='all')list=list.filter(x=>UNIT_BY_ID[x.id].cat===DF.cat);if(DF.arch!=='all')list=list.filter(x=>UNIT_BY_ID[x.id].fam===DF.arch)}
 if(DF.show==='in')list=list.filter(x=>SAVE.deck.includes(x.iid));if(DF.show==='out')list=list.filter(x=>!SAVE.deck.includes(x.iid));
 const key=it=>{const t=tmpl(it);if(it.type!=='unit'||DF.sort==='power')return DF.sort==='rar'?RORD[t.rar]*10+it.star:itemPower(it);if(DF.sort==='rar')return RORD[t.rar]*10+it.star;if(DF.sort==='star')return it.star;const x=unitStats(t,it.star);return DF.sort==='hp'?x.hp:x[DF.sort]};
 list.sort((a,c)=>key(c)-key(a)||(SAVE.deck.includes(c.iid)-SAVE.deck.includes(a.iid)));
 $('deckN').textContent=list.length+' шт.';
 $('deckGrid').innerHTML=list.map(it=>`<div class="gc ${SAVE.deck.includes(it.iid)?'indeck':''}" data-iid="${it.iid}">${itemCard(it)}</div>`).join('')||'<p class="hint2">Нет карт под фильтр.</p>';
}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
async function saveDeck(deck){const old=SAVE.deck;SAVE.deck=deck;SAVE.presets[SAVE.pi].d=deck.slice();renderDeck();
 try{await act('setDeck',{deck,slot:SAVE.pi})}catch(e){SAVE.deck=old;SAVE.presets[SAVE.pi].d=old.slice();fail(e)}renderDeck()}
$('deckTabs').onclick=async e=>{const b=e.target.closest('[data-t]');if(b){sfx('click');deckTab=b.dataset.t;renderDeck()}};
$('bAuto').onclick=async()=>{sfx('click');try{await act('autoDeck')}catch(e){fail(e)}renderDeck()};
$('bAllIn').onclick=()=>{sfx('click');const vis=[...document.querySelectorAll('#deckGrid [data-iid]')].map(g=>+g.dataset.iid);saveDeck([...new Set([...SAVE.deck,...vis])])};
$('bClear').onclick=()=>{sfx('click');const vis=new Set([...document.querySelectorAll('#deckGrid [data-iid]')].map(g=>+g.dataset.iid));saveDeck(SAVE.deck.filter(i=>!vis.has(i)))};
$('deckFilt').onclick=e=>{const b=e.target.closest('[data-fc]');if(b){sfx('click');DF.cat=b.dataset.fc;renderDeck()}};
$('deckFilt').onchange=e=>{const t=e.target;if(t.id==='fSort')DF.sort=t.value;if(t.id==='fArch')DF.arch=t.value;if(t.id==='fShow')DF.show=t.value;renderDeck()};
$('fArch').innerHTML='<option value="all">Все виды</option>'+Object.entries(ARCH).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('presetBar').onclick=async e=>{const b=e.target.closest('[data-ps]');if(!b)return;sfx('click');try{await act('selPreset',{slot:+b.dataset.ps})}catch(er){fail(er)}renderDeck()};
$('deckInfo').onclick=async e=>{const z=e.target.closest('[data-psz]'),rn=e.target.closest('[data-pren]');
 if(z){sfx('click');try{await act('editPreset',{slot:SAVE.pi,size:+z.dataset.psz})}catch(er){fail(er)}renderDeck()}
 if(rn){const n=prompt('Название пресета',SAVE.presets[SAVE.pi].n);if(n){try{await act('editPreset',{slot:SAVE.pi,name:n})}catch(er){fail(er)}renderDeck()}}};
$('deckGrid').onclick=async e=>{const g=e.target.closest('[data-iid]');if(!g)return;const iid=+g.dataset.iid;let deck=SAVE.deck.slice();
 deck=deck.includes(iid)?deck.filter(x=>x!==iid):[...deck,iid];sfx('click');saveDeck(deck)};

/* ---- герой и снаряжение ---- */
function renderHeroScr(){
 const h=inv(SAVE.hero),T=heroTotal();
 $('heroMain').innerHTML=`<div class="hm-card">${itemCard(h)}</div><div class="hm-stats"><div><span>ХП героя</span><b>${T.hp}</b></div><div><span>Защита</span><b>${T.def}</b></div><p class="hint2">Защита срезает урон по герою. Броню и героев улучшай в кузнице.</p></div>`;
 $('slots').innerHTML=SLOTS.map(([s,n])=>{const a=SAVE.armor[s]&&inv(SAVE.armor[s]);return `<div class="slotA" data-slot="${s}"><div class="gc">${a?itemCard(a):`<div class="card empty"><div class="art"></div><div class="nm">${n}</div></div>`}</div><span>${n}</span></div>`}).join('');
 $('heroList').innerHTML=SAVE.inv.filter(x=>x.type==='hero').map(it=>`<div class="gc ${it.iid===SAVE.hero?'indeck':''}" data-hero="${it.iid}">${itemCard(it)}</div>`).join('');
}
$('heroList').onclick=async e=>{const g=e.target.closest('[data-hero]');if(!g)return;try{await act('setHero',{iid:+g.dataset.hero});sfx('place')}catch(er){fail(er)}renderHeroScr()};
$('slots').onclick=e=>{const g=e.target.closest('[data-slot]');if(!g)return;const s=g.dataset.slot,list=SAVE.inv.filter(x=>x.type==='armor'&&ARMOR_BY_ID[x.id].slot===s);
 showModal(`<h2>${SLOTS.find(x=>x[0]===s)[1]}</h2>${list.length?`<div class="grid mini">${list.map(it=>`<div class="gc ${SAVE.armor[s]===it.iid?'indeck':''}" data-eq="${s}|${it.iid}">${itemCard(it)}</div>`).join('')}</div>`:'<p class="hint2">Нет брони для этого слота. Загляни в Оружейную в магазине.</p>'}<div class="act">${SAVE.armor[s]?`<button class="btn ghost" data-eq="${s}|0">Снять</button>`:''}<button class="btn" data-a="close">Закрыть</button></div>`)};
$('mbox').addEventListener('click',async e=>{const b=e.target.closest('[data-eq]');if(!b)return;const[s,i]=b.dataset.eq.split('|');hideModal();try{await act('setArmor',{slot:s,iid:+i||null});sfx('place')}catch(er){fail(er)}renderHeroScr()});

const ownedCount=(type,id)=>SAVE.inv.filter(x=>x.type===type&&x.id===id).length;

/* ================= ОНЛАЙН-БОЙ С ДРУГОМ ================= */
// Создатель комнаты (host) считает бой, гость (guest) получает состояние и отправляет свои ходы.
var MODE='bot';
const TURN=()=>RULES.turn*1000;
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
 if(a==='mkroom'){openMatchRules(()=>{showModal(`<h2>Бой с другом</h2><p class="hint2" id="lobbyMsg">Создаём комнату…</p>`);netSend({t:'create',rules:RULES})},'Правила комнаты');return}
 if(a==='joinroom'){const c=($('roomCode').value||'').trim().toUpperCase();if(c.length<4){msg('Введи код из 5 символов');return}netSend({t:'join',code:c});msg('Подключаемся…')}
}
$('mbox').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&['mkroom','joinroom','cancelroom'].includes(b.dataset.a)){sfx('click');lobbyAct(b.dataset.a)}});
function onWS(m){
 if(m.t==='err'){const e=$('lobbyMsg');if(e&&!$('modal').classList.contains('hide'))e.textContent=m.msg;else toast(m.msg);return}
 if(m.t==='created'){lobbyCode=m.code;showModal(`<h2>Комната создана</h2><p>Отправь другу код:</p><div class="roomcode">${m.code}</div><p class="hint2">${rulesDesc(normRules(m.rules))}</p><p class="hint2">Ждём, когда друг войдёт… Бой начнётся сам.</p><div class="act"><button class="btn ghost" data-a="copycode">Скопировать</button><button class="btn ghost" data-a="cancelroom">Отмена</button></div>`);return}
 if(m.t==='start'){hideModal();startPvp(m);return}
 if(m.t==='sync'){if(MODE==='guest'){syncQ.push(m);runQ()}return}
 if(m.t==='act'){if(MODE==='host'&&pendingAct){const r=pendingAct;pendingAct=null;r(m.a)}return}
 if(m.t==='reward'){PVP_REW=m;if(rewardWait){const r=rewardWait;rewardWait=null;r(m)}return}
 if(m.t==='left'){if(m.reward){PVP_REW=m.reward}if(G&&!G.over){toast('Соперник вышел');finish(1,'Соперник вышел из боя')}return}
}
$('mbox').addEventListener('click',e=>{const b=e.target.closest('[data-a="copycode"]');if(b&&lobbyCode){try{navigator.clipboard.writeText(lobbyCode);toast('Код скопирован')}catch(er){}}});

function startPvp(m){
 MODE=m.role;RULES=normRules(m.rules||(m.role==='host'?RULES:{}));ac();uid=0;resolveAct=null;busy=false;PVP_REW=null;syncQ=[];
 hideScreens();$('menu').classList.add('hide');$('game').classList.remove('hide');$('tTimer').style.color='';
 clearInterval(timerInt);timerInt=setInterval(tickTimer,500);
 toast('Бой с '+m.foe.nick+' · '+rulesDesc(RULES));
 if(MODE==='host'){G=newGamePvp(m.me,m.foe);setPrio(null);renderAll();emit('state',{},1);loop()}
 else{G=null;$('r0f').innerHTML=$('r0b').innerHTML=$('r1f').innerHTML=$('r1b').innerHTML='';$('tray').innerHTML='';setHint('Соперник готовит бой…')}
}

/* ---- хост ждёт ход гостя ---- */
function waitAct(ms){return new Promise(r=>{pendingAct=r;setTimeout(()=>{if(pendingAct===r){pendingAct=null;r(null)}},Math.max(0,ms))})}
async function remoteTurn(pi){
 const deadline=Date.now()+TURN();
 for(let tries=0;tries<4&&!G.over;tries++){
  const a=await waitAct(deadline-Date.now());
  if(!a){toast('Соперник не успел сходить');emit('toast',{text:'Время хода вышло'});return}
  if(await execAction(pi,a))return a.k==='spell'?'free':null;
  emit('turn',{pi,i:0,n:1,retry:1},1);
 }
}

/* ---- гость показывает бой ---- */
const fieldCards=g=>g?g.p.flatMap(P=>[...P.front,...P.back,...P.adv].filter(Boolean)):[];
function applyState(s){
 const old=new Map(fieldCards(G).map(c=>[c.uid,c.hp])),oh=G?G.p.map(P=>P.heroHp):null;
 const g=JSON.parse(JSON.stringify(s));g.p.reverse();g.turn=g.turn<0?-1:1-g.turn;g.end=Date.now()+g.rem;g.sel=null;
 const oldHand=G?G.p[0].hand.length:6;G=g;renderAll();setPrio(G.prio);$('tRound').textContent=G.round;if(G.p[0].hand.length>oldHand)drawAnim(G.p[0].hand.length-oldHand);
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

/* ---- просмотр карты при зажатии ---- */
let lpT=null,lpOn=false,lpSuppress=false,lpX=0,lpY=0;
function showPeek(u){const L=locate(u);if(!L)return;const c=L.c;
 const info=c.kind==='bonus'?`<b>${c.name}</b> · ${RAR[c.rar].n}<br>${c.b.desc}`:unitInfo(c,false).replace(/<\/?p[^>]*>/g,' ');
 $('peek').innerHTML=`<div class="pc">${cardHTML(c)}</div><div class="pi">${info}</div>`;$('peek').classList.remove('hide');lpOn=true;sfx('click');
 if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}
function hidePeek(){if(lpOn){$('peek').classList.add('hide');lpOn=false}}
document.addEventListener('pointerdown',e=>{const cel=e.target.closest('#tray .card,.arena .card');if(!cel||!G)return;lpX=e.clientX;lpY=e.clientY;clearTimeout(lpT);
 lpT=setTimeout(()=>{lpSuppress=true;showPeek(+cel.dataset.uid)},380)});
document.addEventListener('pointermove',e=>{if(lpT&&Math.hypot(e.clientX-lpX,e.clientY-lpY)>12){clearTimeout(lpT);lpT=null}});
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{clearTimeout(lpT);lpT=null;hidePeek()}));
document.addEventListener('click',e=>{if(lpSuppress){lpSuppress=false;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.card'))e.preventDefault()});
renderMute();applyFx();boot();

}
