class SplitHeatPump extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'})}
 getCardSize(){return 6}
 setConfig(config){
 if(!config.entity?.startsWith('climate.'))throw Error('Set entity to a climate entity')
 this.cfg=config;this.previous=null
 const root=this.shadowRoot
 root.innerHTML=`<ha-card><style>
*{box-sizing:border-box}ha-card{display:block;color:#edf6ff;font:15px system-ui;overflow:hidden}main{width:min(100%,100%);background:#142234;border:1px solid #314356;border-radius:24px;overflow:hidden;--air:#ffad59}header,footer,nav,section{display:flex;align-items:center;justify-content:space-between;padding:18px 4%;gap:5px}small,footer,label{color:#aac0d4;font-size:13px}h2{margin:3px 0;font-weight:550}i{display:inline-block;background:#49dfb3;width:8px;height:8px;border-radius:50%;animation:pulse 2s infinite}button,select{background:#24374c;color:inherit;border:0;border-radius:10px;padding:12px 2px;font:inherit;cursor:pointer;flex:1}button[aria-pressed=true]{background:var(--air);color:#101d29;font-weight:bold}svg{display:block;width:100%;fill:#eef7ff}text{font-size:19px}.big{font-size:44px;font-weight:550}.flow{stroke-dasharray:10 16;animation:move 1s linear infinite}.wind{stroke:var(--air);stroke-linecap:round;fill:none;stroke-width:4;transition:transform .5s;transform-origin:170px 239px}#rotor{transform-origin:505px 256px;animation:spin 2s linear infinite}#blade{transition:transform .5s;transform-origin:165px 234px}#frost{animation:pulse 2s infinite}section div{flex:1;text-align:center}b{display:block;font-size:clamp(17px,3vw,24px);margin-top:5px}section{border-bottom:1px solid #304055}footer{flex-wrap:wrap}select{padding:8px}label{display:grid;gap:6px;flex:1}@keyframes spin{to{transform:rotate(360deg)}}@keyframes move{to{stroke-dashoffset:-104}}@keyframes pulse{50%{opacity:.42}}@media(max-width:500px){main{font-size:12px}nav{padding:12px 2%}small,label,footer{font-size:11px}h2{font-size:18px}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}

footer{flex-wrap:wrap} main{container-type:inline-size} @container(max-width:500px){h2{font-size:17px}small,footer,header span{font-size:11px}b{font-size:17px}}button{padding:9px;flex:none} [data-id]{cursor:pointer}
</style><main><header><div><small id="status"></small><h2 id="title"></h2></div><span><i id="dot"></i>　<span id="statusText"></span></span></header>
<svg viewBox="0 0 720 405">
<defs>
<linearGradient id=metal x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".68" stop-color="#dce4ec"/><stop offset="1" stop-color="#8597a8"/></linearGradient>
<linearGradient id=fade x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id=m><rect width="350" height="128" y="235" fill="url(#fade)"/></mask>
<pattern id=wall width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 10L10 0" stroke="#516278"/></pattern>
</defs>
<path fill="var(--air)" opacity=".07" d="M0 0H350V405H0Z"/><path fill="#18324a" d="M370 0H720V405H370Z"/><path fill="url(#wall)" d="M350 0H370V405H350Z"/>
<text x="34" y="41">Inne</text><text x="34" id="inside" y="95" class="big"></text><text x="206" y="88" id=setpoint fill="var(--air)"></text>
<text x="405" y="41">Ute</text><text x="405" y="95" class="big" id=outside></text>
<g fill="none" stroke-width="6"><path id=hot d="M445 281H396Q382 281 382 267V193Q382 180 369 180H295"/><path id=cold d="M295 207H345Q357 207 357 219V289Q357 303 371 303H445"/><g stroke="white" opacity=".65" stroke-width="2" class="flow" id=loop><use href="#hot"/><use href="#cold"/></g></g>
<rect x="34" y="152" width="275" height="98" rx="14" fill="#091320"/><rect x="34" y="140" width="275" height="103" rx="12" fill="url(#metal)"/><rect x="39" y="146" width="265" height="73" rx="7" fill="#f3f6fa"/><text x="170" y="185" text-anchor="middle" fill="#485361" style="font:bold 10px Arial">MITSUBISHI ELECTRIC</text><circle cx="288" cy="210" r="3" fill="#1bc782"/>
<path d="M50 225H293L285 244H58Z" fill="#162233"/><g id=vanes></g><path id=blade d="M52 235H292L285 245H59Z" fill="url(#metal)"/>
<g mask="url(#m)"><g id=wind class="wind flow"></g></g>
<g fill="#8095a9"><rect x="436" y="328" width="42" height="18"/><rect x="609" y="328" width="42" height="18"/></g>
<rect x="410" y="175" width="260" height="160" rx="10" fill="url(#metal)"/><path d="M594 176V334" stroke="#9eabb7"/><text x="632" y="205" text-anchor="middle" fill="#445569" style="font:bold 9px Arial">MITSUBISHI</text>
<circle cx="505" cy="256" r="72" fill="#102032"/><g id=rotor fill="#70879c"></g><g id=grid fill="none" stroke="#c3cdd5" opacity=".72"/><circle cx="505" cy="256" r="14" fill="url(#metal)"/>
<g id=compressor fill="#33485c"><rect x="615" y="247" width="34" height="58" rx="13"/><path d="M632 250V237H651" fill="none" stroke="#33485c" stroke-width="6"/><rect x="611" y="302" width="42" height="5"/></g>
<g id=frost fill="#bff7ff"><path d="M409 184V164H670V195L660 177L649 212L640 178L593 181L585 210L578 178L460 179L450 202L441 176Z"/><text x="510" y="150" class="big">❄</text></g>
<text x="175" y="383" text-anchor="middle" id=fanLabel></text><text x="545" y="383" text-anchor="middle" id=compLabel></text></svg>
<section><div><small>Eleffekt</small><b id=watts></b></div><div><small>Kompressor</small><b id=hz></b></div><div><small>Energi totalt</small><b id="energy"></b></div></section>

<footer><span id="vane"></span><button id="control">Styr pumpen</button></footer></main></ha-card>`
 const $=id=>root.getElementById(id)
 const draw=this.draw=(id,n,f)=>$(id).innerHTML=Array.from({length:n},(_,i)=>f(i)).join('')
draw('rotor',5,i=>'<path transform="rotate('+72*i+' 505 256)" d="M505 256Q452 206 501 192Q543 188 505 256"/>')
draw('grid',10,i=>'<circle cx="505" cy="256" r="'+(17+i*6)+'"/>')
draw('wind',7,i=>'<path d="M'+(73+i*32)+' 250q0 52 '+((i-3)*14)+' 109"/>')

 this.ids={compLabel:config.operating,control:config.entity,inside:config.entity,setpoint:config.entity,title:config.entity,watts:config.power,hz:config.frequency,energy:config.energy,outside:config.outdoor,fanLabel:config.fan,status:config.status,vane:config.vertical}
 for(const [id,entityId] of Object.entries(this.ids))if(entityId){
 $(id).dataset.id=entityId
 $(id).onclick=()=>this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}))
 }
 if(this.last)this.hass=this.last
 }
 set hass(hass){
 this.last=hass
 const c=this.cfg
 if(!c)return
 const refs=Object.values(c).map(k=>hass.states[k]);if(this.previous&&refs.every((r,i)=>r===this.previous[i]))return;this.previous=refs
 const $=id=>this.shadowRoot.getElementById(id),obj=k=>hass.states[c[k]],s=k=>obj(k)?.state,
 a=obj('entity')?.attributes||{}, valid=v=>v!=null&&!['unknown','unavailable',''].includes(v),
 fmt=(v,n=1)=>valid(v)&&Number.isFinite(+v)?Number(v).toLocaleString('sv-SE',{minimumFractionDigits:n,maximumFractionDigits:n}):'—',
 put=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v}
 const ok=valid(s('entity'))&&(!c.connected||s('connected')==='on')&&(!c.age||+s('age')<60)
 const def=ok&&s('defrost')==='on', h=ok?+s('frequency'):0,
 action=a.hvac_action, cooling=action==='cooling'||action==='drying'||s('entity')==='cool'||s('entity')==='dry',
 flag=s('operating'),
 known=flag==='on'||flag==='off',
 activeAction=['heating','cooling','drying'].includes(action),
 running=ok&&(known?flag==='on':h>0||activeAction),
 idle=ok&&(known?flag==='off':action==='idle'||s('entity')==='off'||action==='fan'),
 fan=s('fan'), blowing=ok&&!def&&s('entity')!=='off'&&(valid(fan)?!['OFF','STOP','0','NONE'].includes(fan.toUpperCase()):running||action==='fan'),
 mode=def?3:running?+cooling:blowing?2:4,
 color=['#ffaf62','#66ceff','#a4e7db','#9be5ff','#b4c5dc'][mode],
 x=Math.sign((s('horizontal')||'').replace(/[^→>]/g,'').length-(s('horizontal')||'').replace(/[^←<]/g,'').length),
 y=/↑/.test(s('vertical'))?-1:/↓/.test(s('vertical'))?1:0,
 f=({QUIET:0,LOW:0,HIGH:2,POWERFUL:2})[fan]??1
 this.shadowRoot.querySelector('main').style.setProperty('--air',color)
 $('dot').style.background=ok?'#49dfb3':'#ff7160'
 put('title',c.name||a.friendly_name||'Luftvärmepump')
 put('status',ok?({'PREHEAT':'Förvärmning','NORMAL':'Normal drift'}[s('status')]||s('status')||s('entity')):'Kontrollera anslutningen')
 put('statusText',!ok?'Inga aktuella data':def?'Avfrostning':s('entity')==='off'?'Av':s('status')==='PREHEAT'?'Värmeläge':running?(s('entity')==='dry'?'Avfuktning':cooling?'Kyla':action==='heating'||s('entity')==='heat'?'Värme':'Drift'):s('entity')==='fan_only'?'Fläkt':action==='idle'?'Vila':blowing?'Fläkt':'Vila')
 put('inside',ok?fmt(a.current_temperature)+'°':'—')
 put('outside',ok?fmt(s('outdoor'))+'°':'—')
 put('setpoint',ok&&valid(a.temperature)?'Mål '+fmt(a.temperature,Number.isInteger(a.temperature)?0:1)+'°':'')
 for(const [id,key,n] of [['watts','power',0],['hz','frequency',1],['energy','energy',1]])put(id,ok&&valid(s(key))?fmt(s(key),n)+' '+(obj(key).attributes.unit_of_measurement||''):'—')
 if(ok&&running&&!(h>0))put('hz','Hz saknas')
 put('fanLabel',ok?'Fläkt · '+(valid(fan)?fan:'—'):'—')
 put('compLabel',!ok?'—':def?'Avfrostar':running?(known||h>0?'Kompressor i drift':'Drift enligt HA'):idle?'Kompressor i vila':'Status saknas')
 put('vane',ok?'Luftriktning　'+[s('vertical'),s('horizontal')].filter(valid).join('　'):'—')
 $('frost').style.display=mode===3?'':'none'
$('wind').style.opacity=blowing?1:0;$('wind').style.animationDuration=(2.6-f*.9)+'s';$('wind').style.transform='skewX('+x*28+'deg) scaleY('+(1+y*.26)+')'
$('blade').style.transform='translateY('+(!blowing?-8:y*4)+'px) scaleY('+(!blowing?2:1)+')'
this.draw('vanes',15,i=>'<path stroke="#8195a5" stroke-width="3" d="M'+(61+i*15)+' 226l'+x*6+' 12"/>')
$('rotor').style.animationPlayState=running&&!def?'running':'paused';$('rotor').style.animationDuration=(h>0?50/h:2)+'s'
$('compressor').style.animation=running?'pulse '+(44/(h||40))+'s infinite':'none'
$('loop').style.display=running?'':'none';$('loop').style.animationDirection=mode?'reverse':'normal'
$('hot').style.stroke=running?(mode?'#58bfff':'#ff964b'):'#62778b';$('cold').style.stroke=running?(mode?'#ff964b':'#58bfff'):'#62778b'

 }
}
if(!customElements.get('air-to-air-heatpump-card')){
 customElements.define('air-to-air-heatpump-card',SplitHeatPump)
 window.customCards=window.customCards||[]
 window.customCards.push({type:'air-to-air-heatpump-card',name:'Air to Air Heat Pump',description:'Animated split system • configure in YAML'})
}
