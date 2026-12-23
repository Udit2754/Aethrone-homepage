const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(hover:none)').matches,MAIL='info@aethroneaerospace.com';
document.documentElement.classList.add('js');

// ---------- hero montage: clips take turns; dots choose one, the button pauses ----------
const CLIPS=[['mill','h1',0],['launch','news',2.2],['drone','h3',4],['rail','land',5]],mont=$('#montage'),reel=$('#reel');
mont.innerHTML=CLIPS.map(([v,p])=>`<div><img src="assets/${p}.jpg" alt=""><video muted playsinline loop preload="none" src="assets/video/${v}.mp4"></video></div>`).join('');
reel.innerHTML=CLIPS.map((_,i)=>`<button aria-label="Show clip ${i+1}"><i></i></button>`).join('')+'<button class="pp" aria-label="Pause video"></button>';
const slides=[...mont.children],dots=$$('#reel button:not(.pp)'),pp=$('.pp');let clip=0,paused=still,since=performance.now();
const icon=()=>{pp.innerHTML=paused?'<svg viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z"/></svg>':'<svg viewBox="0 0 20 20"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg>';pp.setAttribute('aria-label',paused?'Play video':'Pause video')};
function cut(i){clip=i;since=performance.now();slides.forEach((s,k)=>{const v=s.lastChild,on=k===i;s.classList.toggle('on',on);dots[k].setAttribute('aria-pressed',on);if(on&&!paused){if(v.readyState)v.currentTime=CLIPS[k][2];else v.addEventListener('loadedmetadata',()=>v.currentTime=CLIPS[k][2],{once:true});v.play().catch(()=>{})}else setTimeout(()=>{if(clip!==k||paused)v.pause()},on?0:1100)})}
dots.forEach((b,i)=>b.onclick=()=>cut(i));pp.onclick=()=>{paused=!paused;icon();const v=slides[clip].lastChild;paused?v.pause():v.play().catch(()=>{});since=performance.now()};
icon();cut(0);setInterval(()=>{if(!paused&&!document.hidden&&scrollY<innerHeight&&performance.now()-since>6000)cut((clip+1)%CLIPS.length)},500);

// ---------- domains: footage plays while a card is pointed at ----------
$('#domaingrid').innerHTML=[['LAND','land','rail','Launchers and ground equipment for unmanned aircraft.'],['AIR','air','','Tactical UAVs, aerial targets and recovery systems.'],['SEA','sea','sea','Naval aerial robotics for search and rescue.'],['AI, Autonomy &amp; Intelligent Systems','ai','ai','Onboard autonomy for surveillance and inspection.']].map(([n,i,v,t])=>`<button type="button" class="card cut" aria-pressed="false"><div class="cut"><div class="pic"><img class="tone" src="assets/${i}.jpg" alt="" loading="lazy">${v?`<video class="tone" muted loop playsinline preload="none" src="assets/video/${v}.mp4"></video>`:''}</div><div class="txt"><h3>${n}</h3><p>${t}</p></div></div></button>`).join('');
const dcs=$$('#domaingrid .card');dcs.forEach(c=>c.onclick=()=>{const on=c.getAttribute('aria-pressed')!=='true';dcs.forEach(k=>{k.setAttribute('aria-pressed',k===c&&on);k.classList.toggle('on',k===c&&on)});$('#domaingrid').classList.toggle('picked',on)});
dcs.forEach(c=>{const v=c.querySelector('video');if(!v||still)return;const go=()=>v.play().then(()=>c.classList.add('play')).catch(()=>{}),stop=()=>{c.classList.remove('play');v.pause()};
  if(touch)new IntersectionObserver(e=>e[0].isIntersecting?go():stop(),{threshold:.7}).observe(c);else{c.onmouseenter=c.onfocus=go;c.onmouseleave=c.onblur=stop}});

// ---------- deliverables ----------
const DEL=[['Launchers','Portable catapults and tube launchers for unmanned aircraft from 10 to 30 kg.',['YPJ 30 bungee catapult','YPJ 30-T towed trolley','FBM 10 tube launcher'],'<video class="tone" muted loop playsinline preload="none" poster="assets/news.jpg" src="assets/video/launch.mp4#t=2"></video>'],
['Recovery and Delivery Systems','Parachute and airbag recovery for airframes from 5 to 300 kg.',['Parachute recovery','Airbag recovery','Land and sea'],'<img class="tone" src="assets/d-recover.jpg" alt="">'],
['Design and Development services','From first concept to a design that can be qualified and certified.',['CAD','CFD','Structural analysis','Composite design'],'<img class="tone" src="assets/d-design.jpg" alt="">'],
['Aerial Targets for counter-UAS (CUAS)','Target aircraft for testing and training counter-UAS teams.',['Target UAV'],'<img class="tone" src="assets/craft5.webp" alt="">',1],
['Aerial Robotics (naval)','Rapid-response search and rescue drones, developed with the Indian Navy under iDEX.',['Search and rescue','Maritime'],'<video class="tone" muted loop playsinline preload="none" poster="assets/h3.jpg" src="assets/video/drone.mp4"></video>']];
$('#dlist').innerHTML=DEL.map(([n,t,l],i)=>`<div><h3><button class="tog" id="d${i}" aria-controls="df${i}"><span>${n}</span></button></h3><div class="fold" id="df${i}"><div><p>${t}</p></div></div></div>`).join('');
$('#dstage').innerHTML=DEL.map(d=>`<div><div class="pic${d[4]?' fit':''}">${d[3]}</div></div>`).join('');
const db=$$('#dlist button'),ds=[...$('#dstage').children];let dn=-1;
function deliver(i){if(i===dn)return;ds.forEach((s,k)=>{s.classList.toggle('was',k===dn);s.classList.toggle('on',k===i);const v=s.querySelector('video');if(v&&!still)k===i&&dn>-1?v.play().catch(()=>{}):v.pause()});db.forEach((b,k)=>{b.setAttribute('aria-expanded',k===i);$('#df'+k).classList.toggle('open',k===i)});dn=i}
db.forEach((b,i)=>b.onclick=()=>deliver(i));deliver(0);
new IntersectionObserver(e=>{const v=ds[dn].querySelector('video');if(v&&!still)e[0].isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.2}).observe($('#dstage'));

// ---------- platforms: pick a name, use the arrows, or click the aircraft ----------
const PLAT=['Light combat helicopter','Light utility helicopter','Advanced light helicopter','Rotary UAV','Advanced air mobility','Target UAV','Cruise missile','Loitering munition'];
$('#planes').innerHTML=PLAT.map((n,i)=>`<button role="tab" id="t${i}" aria-controls="bay">${n}</button>`).join('');
const tabs=$$('#planes button'),lift=$('#lift'),bay=$('#bay'),pname=$('#pname');let at=-1;
function pick(i,d){i=(i+8)%8;if(i===at)return;const first=at<0;d=d||(i>at?1:-1);at=i;lift.style.setProperty('--d',d);
  tabs.forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});bay.setAttribute('aria-labelledby','t'+i);
  [...lift.children].forEach(o=>{if(still)return o.remove();o.className='old';setTimeout(()=>o.remove(),390)});
  const im=new Image;im.src=`assets/craft${i}.webp`;im.alt=PLAT[i];im.draggable=false;if(!first)im.className='new';lift.append(im);
  pname.textContent=PLAT[i];if(!first){pname.className='';void pname.offsetWidth;pname.className='new'}$('#count').textContent=`${i+1} / 8`}
tabs.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();pick(i+d,d);tabs[at].focus()}});
bay.onclick=()=>pick(at+1,1);$('#next').onclick=e=>{e.stopPropagation();pick(at+1,1)};$('#prev').onclick=e=>{e.stopPropagation();pick(at-1,-1)};
if(!still&&!touch){bay.onmousemove=e=>{const r=bay.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;lift.style.transform=`rotateY(${x*16}deg) rotateX(${-y*12}deg)`};bay.onmouseleave=()=>lift.style.transform=''}
pick(0);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){PLAT.forEach((_,i)=>{new Image().src=`assets/craft${i}.webp`});o.disconnect()}},{rootMargin:'600px'}).observe(bay);

// ---------- awards ----------
const ROWS=[[2025,'Techkriti Defense Excellence Showcase','Presented cutting-edge tactical UAV innovations directly to Chief of Defence Staff Gen. Anil Chauhan at the Rakshakriti defense expo; received commendation for technical excellence.'],
[2024,'iDEX Challenge Partner – Indian Navy','Formally selected under Innovations for Defence Excellence (iDEX) to design and manufacture rapid-response search and rescue drones in partnership with the Indian Navy.'],
[2024,'Abhivyakti Technical Breakthrough Award','Unveiled the pioneering AI-enabled self-destructing tactical UAV system, engineered to prevent capture or IP compromise in contested border zones.'],
[2024,'INSRC Abu Dhabi International Representative','Showcased advanced maritime rescue UAV configurations at the International Search and Rescue Conference &amp; Exhibition, Abu Dhabi.'],
[2023,'Institutional Venture Capital Funding','Secured seed funding from Forge Innovation &amp; Ventures and SIIC, IIT Kanpur, enabling scale-up of production facilities.'],
[2023,'DPIIT Deep-Tech Incubation','Awarded physical laboratory and design facilities at the SIIC IIT Kanpur campus, establishing direct collaborative access to aerospace research resources.']].map(r=>`<div class="tr" role="row"><span role="cell">${r[0]}</span><strong role="cell">${r[1]}</strong><span role="cell">${r[2]}</span></div>`);
$('#rows').innerHTML=ROWS.slice(0,4).join('');$('#rows2').innerHTML=ROWS.slice(4).join('');
$('#all').onclick=e=>{const o=$('#more').classList.toggle('open');e.target.setAttribute('aria-expanded',o);e.target.textContent=o?'VIEW FEWER':'VIEW ALL →'};

// ---------- partners ----------
$('#plist').innerHTML=[['SIIC','SIIC IIT Kanpur','Startup Incubation and Innovation Centre'],['Forge','Forge Innovation &amp; Ventures','Institutional investor and manufacturing accelerator'],['iDEX','iDEX','Innovations for Defence Excellence'],['','Indian Navy','Strategic trial and deployment partner'],['MBRAH','Mohammed Bin Rashid Aerospace Hub','Dubai South manufacturing JV partner'],['DPIIT','DPIIT','Department for Promotion of Industry and Internal Trade']].map(([m,n,t])=>`<li>${m?`<b${m===n?'':' aria-hidden="true"'}>${m}</b>`:'<img src="assets/logo3.png" alt="">'}<p>${m===n?'':n}<small>${t}</small></p></li>`).join('');

// ---------- map ----------
const SITES=[['Viman Nagar HQ','Pune','Corporate headquarters and design facilities',73.9,18.57],['SIIC IIT Kanpur','Kanpur','Laboratory and design facilities',80.23,26.51],['Dubai South, MBRAH','Dubai South','Joint-venture manufacturing facility',55.16,24.9],['New Mexico','United States','',-106,34.5]].map(s=>[...s,s[3]+170,76-s[4]]);
const map=$('#map'),world=$('#world'),small=matchMedia('(max-width:640px)'),home=()=>small.matches?[48,4,222,124]:[0,0,350,132];
map.insertAdjacentHTML('beforeend',SITES.map(s=>`<button class="pin" aria-label="${[s[0],s[1],s[2]].filter(Boolean).join(', ')}"><i></i><span class="tip"><strong>${s[0]}</strong><em>${s[1]}</em><span>${s[2]}</span></span></button>`).join(''));
const land=$('#land').getAttribute('d');
$('#sites').innerHTML=SITES.map((s,i)=>`<button class="card cut" aria-pressed="false"><div class="cut"><svg class="mini" preserveAspectRatio="xMidYMid slice" viewBox="${s[5]-24} ${s[6]-13.5} 48 27" aria-hidden="true"><path d="${land}"/><circle cx="${s[5]}" cy="${s[6]}" r=".9"/></svg><div class="txt"><h3>${s[0]}${i?'':', Pune'}</h3><p>${s[2]||s[1]}</p></div></div></button>`).join('');
const pins=$$('.pin'),sc=$$('#sites .card');let view=home(),sel=-1;
const draw=()=>{world.setAttribute('viewBox',view.join(' '));pins.forEach((p,i)=>{const x=(SITES[i][5]-view[0])/view[2],y=(SITES[i][6]-view[1])/view[3];p.style.left=x*100+'%';p.style.top=y*100+'%';const off=x<0||x>1||y<0||y>1;p.style.display=off?'none':'';if(off)return;const t=p.lastElementChild,W=map.clientWidth,w=t.offsetWidth;t.style.left=clamp(x*W-w/2,0,W-w)-x*W+p.offsetWidth/2+'px'})};
// picking a place rings its pin on the world map while the others go quiet
function choose(i){sel=i===sel?-1:i;map.classList.toggle('picked',sel>=0);sc.forEach((c,k)=>{c.classList.toggle('on',k===sel);c.setAttribute('aria-pressed',k===sel)});pins.forEach((p,k)=>p.classList.toggle('on',k===sel));const r=map.getBoundingClientRect();if(sel>=0&&(r.top<0||r.bottom>innerHeight))map.scrollIntoView({block:'start',behavior:still?'auto':'smooth'})}
sc.forEach((c,i)=>{c.onclick=()=>choose(i);if(pins[i]){c.onmouseenter=()=>sel<0&&pins[i].classList.add('on');c.onmouseleave=()=>sel!==i&&pins[i].classList.remove('on')}});pins.forEach((p,i)=>p.onclick=()=>choose(i));
addEventListener('resize',()=>draw());small.addEventListener('change',()=>{view=home();draw()});draw();

// ---------- news: headlines first, details on request ----------
const NEWS=[['DEFENCE TECHNOLOGY','Tactical UAV with Integrated Self-Destruct Tech Developed for Border Intelligence','MAR 19, 2024','Developed under trials with the Indian Navy, Aethrone Aerospace has unveiled an AI-enabled tactical drone designed for border surveillance and intelligence gathering. Engineered to protect operational security in contested environments, the drone features a secure self-destruct mechanism to prevent hardware or stored data from being compromised by adversarial forces.','Read Drone Security Analysis'],
['ROBOTICS','Autonomous Substation Inspection Robots Developed for Power Grid Monitoring','APR 29, 2024','Military-grade autonomous mobile robots equipped with LiDAR, infrared thermal imaging, and machine-learning diagnostics transforming high-voltage substation monitoring.','Read Robotics Engineering Overview'],
['GLOBAL EXPANSION','Aethrone Aerospace Signs Agreement with Mohammed Bin Rashid Aerospace Hub, Dubai South','2024','A major step for global operations: a new manufacturing facility at Dubai South will support international sales, exports, and production of advanced composite parts and tactical UAV platforms across the MENA region.','Read International Expansion News'],
['DEFENCE EXPO','Aethrone Aerospace Presents Tactical UAV Systems to Chief of Defence Staff at Rakshakriti 2025','2025','Presented cutting-edge tactical UAV innovations to Gen. Anil Chauhan at Techkriti’s Rakshakriti defense expo, receiving commendation for technical excellence.','Read Expo Coverage']];
const story=([g,h,d,p,l],i)=>`<p class="meta"><span class="tag">// ${g}</span><time>${d}</time></p><h3><button class="tog" aria-expanded="false" aria-controls="nf${i}"><span>${h}</span></button></h3><div class="fold" id="nf${i}"><div><p>${p}</p><a class="more" href="#" data-page="${l.slice(5)}">${l} →</a></div></div>`;
$('#leadtext').innerHTML=story(NEWS[0],0);$('#side').innerHTML=NEWS.slice(1).map((n,i)=>`<article>${story(n,i+1)}</article>`).join('');
const nb=$$('#news .tog');nb.forEach((b,i)=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')!=='true';nb.forEach((x,k)=>{x.setAttribute('aria-expanded',k===i&&o);$('#nf'+k).classList.toggle('open',k===i&&o)})});

// ---------- form ----------
const CC='AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW'.split(' '),dn2=new Intl.DisplayNames('en',{type:'region'});
const FIELDS=[['company','Company Name',1,'text','organization','Enter your company name.'],['person','Contact Person Name',1,'text','name','Enter a contact name.'],['email','E-mail Address',1,'email','email','Enter an email address, like name@company.com.'],['mobile','Mobile Number',0,'tel','tel','Start with the country code, like +91 98765 43210.'],['country','Country',1,'select','country','Choose a country.'],['city','City',1,'text','address-level2','Enter your city.']];
const PH={company:'Your company',person:'Full name',email:'name@company.com',mobile:'+91 98765 43210',city:'City'};
const form=$('#rfq');form.innerHTML=FIELDS.map(([id,l,r,t,ac,e])=>{const a=`id="${id}"${PH[id]?` placeholder="${PH[id]}"`:''} name="${id}" autocomplete="${ac}" aria-describedby="e-${id}"${r?' required':''}`;return`<div class="field"><label for="${id}">${l}${r?'<i>*</i>':' (optional)'}</label>${t==='select'?`<select ${a}><option value="">Select</option>${CC.map(c=>[c,dn2.of(c)]).sort((x,y)=>x[1].localeCompare(y[1])).map(([c,n])=>`<option value="${c}">${n}</option>`).join('')}</select>`:`<input type="${t}" ${a}${id==='mobile'?' pattern="\\+[0-9 \\(\\)\\-]{7,20}"':''}>`}<p class="err" id="e-${id}">${e}</p>${id==='country'?'<p class="hint">Used for export-compliance tracking.</p>':''}</div>`}).join('')+'<button class="btn primary wide">Initiate Engineering RFQ</button><p class="wide sent" id="sent" role="status"></p>';
const ins=FIELDS.map(f=>$('#'+f[0])),ok=i=>{const bad=(i.required&&!i.value.trim())||!i.checkValidity();i.parentNode.classList.toggle('bad',bad);i.setAttribute('aria-invalid',bad);return!bad};
ins.forEach(i=>{i.onblur=()=>i.value&&ok(i);i.oninput=()=>i.parentNode.classList.contains('bad')&&ok(i)});
form.onsubmit=e=>{e.preventDefault();const bad=ins.filter(i=>!ok(i));if(bad.length)return bad[0].focus();
  const body=FIELDS.map(([id,l])=>`${l}: ${id==='country'?dn2.of($('#country').value):$('#'+id).value}`).join('\n');
  location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Engineering RFQ: '+$('#company').value)}&body=${encodeURIComponent(body)}`;$('#sent').textContent='Your email app should open with these details. Add your system requirements, then send it.'};

// ---------- pages outside this homepage ----------
const note=$('#note');let nt;document.addEventListener('click',e=>{const l=e.target.closest('[data-page]');if(!l)return;e.preventDefault();note.textContent=`${l.dataset.page} opens on its own page, which is not part of this homepage design.`;note.classList.add('show');clearTimeout(nt);nt=setTimeout(()=>note.classList.remove('show'),3800)});

// ---------- scroll ----------
const nav=$('#nav'),menu=$('#menu'),front=$('.front'),lit=$('#lit'),who=$('#who');lit.innerHTML=lit.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const words=[...lit.children];let last=scrollY;
function onScroll(){const y=scrollY,vh=innerHeight,open=menu.classList.contains('open');
  if(Math.abs(y-last)>5){nav.classList.toggle('away',y>last&&y>90&&!open);last=y}nav.classList.toggle('solid',y>vh*.6);
  if(!still&&y<vh*1.1){const p=clamp(y/vh);mont.style.transform=`translateY(${p*18}%) scale(${1-p*.07})`;front.style.transform=`translateY(${-p*90}px)`;front.style.opacity=1-p*1.3}
  const s=who.getBoundingClientRect(),r=lit.getBoundingClientRect(),run=s.height-vh,q=(run>vh*.4?clamp((vh*.12-s.top)/(run*.86+vh*.12)):clamp((vh*.8-r.top)/(vh*.5+r.height*.5)))*(words.length+3);words.forEach((w,i)=>{w.style.opacity=still?1:.16+.84*clamp((q-i)/3)})}
let tick=0;addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;onScroll()})},{passive:true});onScroll();
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'0px 0px -12%'});$$('.rise').forEach(e=>ro.observe(e));
const links=$$('#menu a[href^="#"]').filter(l=>l.hash.length>1),io=new IntersectionObserver(es=>es.forEach(x=>{const l=links.find(l=>l.hash==='#'+x.target.id);x.isIntersecting?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')}),{rootMargin:'-45% 0px -54%'});links.forEach(l=>io.observe($(l.hash)));
const burger=$('.burger'),toggle=o=>{menu.classList.toggle('open',o);nav.classList.toggle('menu',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>toggle(!menu.classList.contains('open'));menu.addEventListener('click',e=>e.target.closest('a')&&toggle(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);burger.focus()}});
