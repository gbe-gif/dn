const paths = {key:'M-2 -2a6 6 0 1 0 -8 -8a6 6 0 0 0 8 8l13 13m-4 -4l4 -4m-8 0l3 -3M-7 -7l1 1',sound:'M-9 5v-13l16 -3V4M-9 -4l16 -3M-9 5c-8 -2 -8 7 -2 5q3 -1 2 -5M7 4c-8 -2 -8 7 -2 5q3 -1 2 -5',book:'M0 9Q-6 5 -12 7V-9Q-5 -11 0 -7Q5 -11 12 -9V7Q6 5 0 9V-7',coin:'M0 -12a12 12 0 1 0 .01 0 M0 -8a8 8 0 1 0 .01 0 M0 -5l3 5 -3 5 -3 -5z',eat:'M-12 0H12Q9 10 0 10Q-9 10 -12 0M-5 11H5M-4 -4C-9 -9 -2 -8 -5 -12M2 -4C-3 -9 4 -8 1 -13M6 -1l6 -9',bath:'M-13 0H13L10 7Q9 9 6 9H-6Q-10 9 -11 5ZM-8 9l-1 2 M8 9l1 2M-10 0v-8q1 -7 7 -2l-3 3 6 -1 -3 -2M3 0q-1 -5 3 -4q3 -5 5 0',menu:'M-11 -6H11M-11 1H11M-11 8H5',compass:'M0 -11a11 11 0 1 0 .01 0M-6 6l4 -8 8 -4 -4 8zM-2 -2l4 4M0 -14v4M0 14v-4M-14 0h4M14 0h-4',close:'M-8 -8L8 8M8 -8L-8 8',list:'M-7 -7h18M-7 0h18M-7 7h18M-12 -7h.5M-12 0h.5M-12 7h.5',pin:'M0 12Q-10 0 -9 -4a9 9 0 1 1 18 0Q10 0 0 12M0 -7a3 3 0 1 1 -.01 0',house:'M-12 -2L0 -12L12 -2M-9 -4V10H9V-4M-3 10V3Q0 -3 3 3V10'}
const $ = s=>document.querySelector(s)
const icon = n=>`<svg aria-hidden="true" viewBox="-15 -15 30 30"><path d="${paths[n]}"/></svg>`
const arrow='<span class="arrow" aria-hidden="true">→</span>'
const route = (url,t,cl='',active=false)=>`<a href="#${url}" class="${cl}" ${active?'aria-current="page"':''}>${t}</a>`
const topic = id=>route('world/'+id,places[id][0]+arrow,'trail')
const button = (url,t,i='key')=>route(url,icon(i)+t+arrow,'action')
const photo = (im,css='')=> im?`<button class="photo ${css}" data-photo="${images.indexOf(im)}" aria-label="${im.alt} 확대" ${im.galleryOnly?'hidden':''}><img src="${im.src}" ${im.galleryOnly?'data-gallery-image':'loading="lazy"'} alt="${im.alt}" ${im.width&&im.height?'width="'+im.width+'" height="'+im.height+'"':''}></button>`:''
const findArt = key=>images.find(im=>!im.galleryOnly&&(im.room===key||im.place===key||im.guest===key))
const navigation = {inn:['민박집 안내','THE INN'],guests:['투숙객 명부','GUEST REGISTER'],world:['던전과 주변 지역','FIELD NOTES'],gallery:['수록 이미지','GALLERY']}
const mobileNavigation = {
 home:['홈','house'], inn:['민박집','key'], guests:['투숙객','book'],
 world:['던전·지역','compass'], gallery:['수록 이미지','picture']
}
paths.picture='M-11 -9H11V9H-11Z M-11 6l6 -6 4 4 5 -6 7 8 M-5 -5h.1'
const head = (label)=>`<div class="label">${label}</div>`
const sectionTitle = (id)=>`<div class="band edge"><div class="wrap"><small>${navigation[id][1]}</small><h1>${navigation[id][0]}</h1></div></div>`
const fee=[['coin','숙박비','1인 1박 10골드'],['key','지불 방식','현금 · 물자 · 노동'],['eat','식사','기본 식사 제공'],['bath','객실','객실 내 욕실']]
const menu = $('#menu'), main=$('main'), player=$('#player'), music=$('#music')
const portraits = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.src=target.dataset.src
  portraits.unobserve(target)
 }
},{rootMargin:'150px'}) : null
const home=()=>`<section class="cover edge">
 <div class="hero-copy">
  <div class="kicker">던전 생활 안내서</div>
  <h1><img src="assets/wordmark.webp" alt="용사네 민박" width="550" height="135"></h1>
  <p>던전에서도 정상영업중입니다.</p>
  <div class="actions">${button('inn','민박집 둘러보기')}${route('guests',icon('book')+'투숙객 명부'+arrow,'secondary')}</div>
 </div>
 </section>
 <div class="wrap guide">
 <section class="welcome ${findArt('manor')?'with-art':''}">
 <div><small>WELCOME</small><h2>오늘은 여기서 쉬어 가세요.</h2>
 <ul class="welcome-notice">
  <li>이곳은 가르시아 폰 던전이 다스리는 던전 변경백령입니다.</li>
  <li>변경백 본저인 이 민박집은 가르시아와 주인장인 당신이 함께 운영합니다.</li>
  <li>광룡 던전 입구 근처의 유일한 절대 안전지대입니다.</li>
  <li>중정에는 우물과 빨랫줄이 있고, 방마다 욕실이 있습니다.</li>
  <li>숙박비는 1인 1박 10골드입니다. <small class="fee-aside">0이 하나 더 붙은 게 맞습니다.</small></li>
 </ul>
 ${route('inn','저택과 중정'+arrow,'trail')}${topic('wild')}${topic('roads')}</div>
 ${photo(findArt('manor'),'panorama')}
 </section>
 <div class="fees">
 <div><small>GUEST GUIDE</small><h2>숙박 안내</h2></div>
 ${fee.map(([i,l,v])=>`<div>${icon(i)}<span>${l}</span><strong>${v}</strong></div>`).join('')}
 </div>
 <section class="residents"><small>GUEST REGISTER</small><h2>한 지붕 아래</h2>
 <div>${guests.map(o=>{const art=findArt(o.id);return route(guestURL(o), (art?'<img loading="lazy" alt="" width="'+art.width+'" height="'+art.height+'" '+(portraits?'data-src':'src')+'="'+art.src+'">':'')+o.name)}).join('')}</div></section>
 </div>`
const roomNumber = key=>key.replace('-', '~')
const roomName = key=>spaces[key]?.[0]||roomNumber(key)+'호'
const floorOf = key=>spaces[key]?1:Number(key[0])
const roomURL = key=>'inn/'+floorOf(key)+'/'+key
const guestURL = person=>'guests/'+person.id
const area=(id)=>groups.findIndex(group=>group[1].includes(id))
const floorKeys = {
 1:Object.keys(spaces),
 2:['201','202','203','204','205-210'],
 3:['301','302','303','304-308']
}
const roomsAt = n=>floorKeys[n]||[]
function livingSpaces(tabs){
 const garcia=guests.find(person=>person.room==='master')
 const rooms=roomsAt(1).map(key=>{
  const [name,description]=spaces[key]
  return `<section id="space-${key}" tabindex="-1">
   <h3>${name}</h3>
   <div><p>${description}</p>
   ${key==='master'?route(guestURL(garcia),'가르시아 명부 보기'+arrow,'host-link'):''}</div>
  </section>`
 }).join('')
 return `<div class="wrap living">
  <nav class="tabs" aria-label="층 선택">${tabs}</nav>
  <h2>1층 생활 공간</h2>${rooms}
 </div>`
}
const floors = ['저택과 중정','생활 공간','남자 객실','여자 객실']
const manor=()=>`<div class="levels">${[3,2,1].map(n=>route('inn/'+n,`<span>${n}F</span><div><h3>${floors[n]}</h3>${['','당신의 방 · 마스터룸 등','201호 ~ 210호','301호 ~ 308호'][n]}</div>${arrow}`)).join('')}</div>`
function inn(n,key,style){
 n=Number(n)
 if(![1,2,3].includes(n)) n=0
 const keys=roomsAt(n)
 // Previously shared links to individual short-stay rooms open the shared entry.
 if(n===2 && /^20[5-9]$|^210$/.test(key))key='205-210'
 if(n===3 && /^30[4-8]$/.test(key))key='304-308'
 if(!keys.includes(key))key=keys[0]
 const list=style==='list'
 const person=guests.find(o=>o.room===key)
 const tabs=floors.map((s,i)=>route('inn'+(i?'/'+i:''),i?i+'층<span> · '+s+'</span>':s,'',n===i)).join('')
 if(n===1)return livingSpaces(tabs)
 const pane= n?`<div class="rack-heading"><h2>${n}층 ${floors[n]}</h2>${route(roomURL(key)+(list?'':'/list'),icon(list?'key':'list')+(list?'열쇠판 보기':'목록 보기'))}</div>
 <div class="rack floor${n} ${list?'listing':''}" aria-label="공간 선택">
 ${keys.map(k=>{
  const who=guests.find(o=>o.room===k)
  const label=who?.name||'단기 객실'
  return route(roomURL(k)+(list?'/list':''),`<span class="tag">${list?roomName(k):roomNumber(k)}</span><span class="tagname">${label}</span>${list?arrow:''}`,who?'':'short-stay',key===k)
 }).join('')}</div>`:manor()
 const links=person?.links||[]
 const pager=idx=>{const k=keys[(keys.indexOf(key)+keys.length+idx)%keys.length];return route(roomURL(k)+(list?'/list':''),idx===-1?'← '+roomName(k):roomName(k)+' →')}
 const art=n?findArt(key)||findArt(person?.id||'none'):findArt('manor')
 const details= !n?`${head('THE MANOR')}<h2>저택과 중정</h2>
 <p>광룡 토벌 때 베이스캠프로 쓰인 곳입니다. 지금은 던전 변경백의 본저이자, 입구 인근의 유일한 절대 안전지대입니다.</p>
 <p>3층 석조 저택이 중정을 둘러싸고 있습니다. 중정에는 우물과 빨랫줄, 회랑이 있습니다.</p>
 ${photo(findArt('court'))}
 ${route('guests/garcia','초대 변경백　 가르시아'+arrow,'trail')}${topic('march')}`:
 `${head('ROOM '+roomNumber(key))}
 <div class="who"><h2>${person?.name||roomName(key)}</h2><span>${person?'장기 투숙객':'단기 객실'}</span></div>
 ${person?button(guestURL(person),'투숙객 명부 펼치기','book'):''}
 ${photo(art)}
 ${person?'':'<p>'+floors[n]+'입니다. 단기 투숙 시 1인 1박 10골드이며 기본 식사와 객실 내 욕실이 제공됩니다.</p>'}
 <div class="fact"><span>객실</span>${n}층 · ${roomName(key)}</div>
 ${links.map(id=>route('world/'+id,'<span>관련 기록</span>'+places[id][0]+arrow,'fact')).join('')}
 ${person?'':route('home','숙박 안내'+arrow,'trail')}
 <div class="pager">${pager(-1)}${pager(1)}</div>`
 return `${!n&&art?'<div class="wrap inn-panorama">'+photo(art,'panorama')+'</div>':''}<div class="wrap split inn"><div><nav class="tabs" aria-label="층 선택">${tabs}</nav>${pane}</div>
 <article class="record" aria-live="polite">${details}</article></div>`
}
function people(id){
 const o=guests.find(obj=>obj.id===id)||guests[0]
 const index=guests.indexOf(o)
 const prev=guests[(index+guests.length-1)%guests.length]
 const next=guests[(index+1)%guests.length]
 const art=findArt(o.id)
 const roster=(start,end)=>guests.slice(start,end).map(person=>route(guestURL(person),`<span>${roomName(person.room)}</span>${person.name}${arrow}`,'',o===person)).join('')
 const relatedGuests=(o.people||[]).map(personId=>{
  const person=guests.find(guest=>guest.id===personId)
  return route(guestURL(person),'관련 인물　'+person.name+arrow,'trail')
 }).join('')
 return `<div class="wrap split guests">
 <aside class="roster"><h3>남성 <em>05</em></h3>${roster(0,5)}<h3>여성 <em>03</em></h3>${roster(5,8)}</aside>
 <article class="record ${art?'portrait':''}">${photo(art)}
 <div class="personal">${head(o.room==='master'?'MASTER ROOM':'ROOM '+o.room)}
 <div class="who"><h2>${o.name}</h2><span>${o.role||'장기 투숙객'}</span></div>
 <div class="badges"><span>${index<5?'남성':'여성'}</span>${(o.badges||[]).map(v=>'<span>'+v+'</span>').join('')}</div>
 <blockquote>${o.quote}${o.thought?`<button type="button" class="thought" aria-pressed="false" aria-label="속마음 강조 · ${o.thought}"><em>${o.thought}</em></button>`:''}</blockquote>
 <p>${o.bio}</p>
 ${o.payment?`<div class="fact guest-payment"><span>숙박비</span><strong>${o.payment}</strong></div>`:''}
 <section class="guest-notes">
 <h3>외형</h3><p>${o.looks}</p>
 ${o.habits?'<h3>민박 생활</h3><p>'+o.habits+'</p>':''}
 ${o.identity?'<p class="identity">'+o.identity+'</p>':''}
 ${o.note?'<p class="guest-note">'+o.note+'</p>':''}
 ${o.history?'<h3>과거사</h3><p>'+o.history+'</p>':''}
 </section>
 <nav class="guest-pager" aria-label="명부 순서로 이동">
  ${route(guestURL(prev),'<span>← 이전 인물</span>'+prev.name)}
  ${route(guestURL(next),'<span>다음 인물 →</span>'+next.name)}
 </nav>
 ${relatedGuests}
 ${(o.links||[]).map(topic).join('')}
 ${art?route('gallery/'+o.id,o.name+' 수록 이미지'+arrow,'trail'):''}
 </div></article></div>`
}
function roads(){
 const stop=(k,d)=>route('world/'+k,places[k][0]+'<span>'+d+'</span>',k)
 return `<div class="map" aria-label="주변 마을 기마 약도">
 <svg viewBox="0 0 300 270" preserveAspectRatio="none" aria-hidden="true"><path d="M66 32L135 94V172 M135 94L240 176L139 239" /></svg>
 ${stop('dungeon','출발지')}${stop('glutheim','북서 · 2시간')}${stop('drakenmark','남쪽 · 30분')}${stop('korndal','동남 · 4시간')}${stop('windhafen','코른달에서 남서 · 하루')}
 </div><p>던전에서 출발하면 북서쪽 글루트하임까지 2시간, 남쪽 드라켄마르크까지 30분, 동남쪽 코른달까지 4시간입니다. 코른달에서 남서쪽으로 하루 더 달리면 빈트하펜입니다.</p>`
}
function nearbyPlaces(currentPlace){
 const orderedPlaces=groups.flatMap(([,keys])=>keys)
 const position=orderedPlaces.indexOf(currentPlace)
 const labels=['두 곳 이전','이전 지역','현재 지역','다음 지역','두 곳 다음']
 const start=Math.max(0,position-2)
 const entries=orderedPlaces.slice(start,position+3).map((key,index)=>{
  const offset=start+index-position
  const label=`<span class="place-order">${labels[offset+2]}</span><strong>${places[key][0]}</strong>`
  if(offset===0)return `<span class="place-step" aria-current="location">${label}<span aria-hidden="true">◆</span></span>`
  const direction=offset<0?'↑':'↓'
  return route('world/'+key,label+`<span aria-hidden="true">${direction}</span>`,'place-step')
 })
 return `<nav class="place-neighbors" aria-label="장소 목록 순서대로 둘러보기">${entries.join('')}</nav>`
}
function interview(){
 return `<section class="interview">
 <h3>발모재난 피해자 인터뷰</h3>
 <p class="interview-warning">※ 피해자의 충격적인 모습이 나옵니다. 바야바 트라우마 등의 심약자분들은 주의 바랍니다.</p>
 <div class="interview-body">
 <figure>${photo(witnessPhoto)}
 <figcaption>※ 피해자의 요청에 따라 얼굴을 모자이크 처리하지 않았습니다. 어차피 보이지 않습니다.</figcaption></figure>
 <dl>${witnessInterview.map(([question,answer])=>`
 <dt><span>Q.</span>${question}</dt>
 <dd><span>A.</span>${answer}</dd>`).join('')}</dl>
 </div></section>`
}
function world(key){
 const id=Object.hasOwn(places,key)?key:'dungeon', group=area(id)
 const [name,en,lines,note]=places[id]
 const index=groups.map(([name,keys],i)=>`<details ${group===i?'open':''}><summary>${name}</summary>${keys.map(k=>route('world/'+k,places[k][0],'',id===k)).join('')}</details>`).join('')
 const known={frontis:['남성','66세'],axioma:['남성','120세','외형 38세','9서클'],ebenhardt:['남성','72세']}[id]
 const badges=known?`<div class="badges">${id==='axioma'?'<strong class="tower-master-name">마탑주 오스발트</strong>':''}${known.map(a=>'<span>'+a+'</span>').join('')}</div>`:''
 const article=lines.map(l=>l.startsWith('§')?'<h3>'+l.slice(1)+'</h3>'+badges:'<p>'+l+'</p>').join('')
 const links=guests.filter(o=>o.links?.includes(id)).map(o=>route(guestURL(o),'관련 인물　'+o.name+arrow,'trail')).join('')
 return `<div class="wrap split atlas"><aside><button id="location" aria-controls="places" aria-expanded="false">${icon('compass')}장소 목록<span>${groups[group][0]}　⌄</span></button><nav id="places" aria-label="장소 목록">${index}</nav></aside>
 <article class="record"><div class="place"><div class="where">${icon('pin')}노바렌 제국 ${group===3?'':' / '+groups[group][0]}</div><h2>${name}</h2><small>${en}</small></div>
 ${photo(findArt(id),'panorama')}
 ${article}${id==='roads'?roads():''}
 ${id==='axioma'?interview():''}
 ${note?'<blockquote>'+note+'</blockquote>':''}
 ${links}
 ${nearbyPlaces(id)}
 </article></div>`
}
let gallerySet=[]
function gallery(id){
 const filters=[['places','배경'],...guests.map(({id,name})=>[id,name])]
 if(!filters.some(([key])=>key===id))id='places'
 const backgrounds=id==='places'
 gallerySet=images.filter(im=>backgrounds?Boolean(im.place):im.galleryOnly&&im.guest===id)
 return `<section class="wrap"><nav class="filters" aria-label="수록 이미지 분류">${filters.map(([key,name])=>route('gallery/'+key,name,'',id===key)).join('')}</nav>
 <div class="${backgrounds?'landscapes':'gallery'}">${gallerySet.map(im=>photo(im,backgrounds?'panorama':'')).join('')}</div>
 <p class="album-empty">아직 수록된 이미지가 없습니다.</p>
 </section>`
}
const viewer=$('#viewer')
let slides,slideIndex,zoom
function showImage(n){
 slideIndex=(n+slides.length)%slides.length
 const im=slides[slideIndex]
 zoom=1
 viewer.innerHTML=`<div class="viewerbar"><button data-zoom="-1" aria-label="축소">−</button><button data-zoom="0">원래 보기</button><button data-zoom="1" aria-label="확대">＋</button><button data-close aria-label="닫기">닫기 ×</button></div>
 <div class="canvas"><img src="${im.src}" alt="${im.alt}"></div>
 <div class="viewerbar"><button data-step="-1" ${slides.length===1?'hidden':''} aria-label="이전 이미지">←</button><span>${im.alt} · ${slideIndex+1}/${slides.length}</span><button data-step="1" ${slides.length===1?'hidden':''} aria-label="다음 이미지">→</button></div>`
 if(!viewer.open)viewer.showModal()
 viewer.querySelector('[data-close]').focus()
}
viewer.onclick=e=>{
 const el=e.target.closest('button')
 if(!el)return
 if(el.hasAttribute('data-close'))viewer.close()
 if(el.dataset.step)showImage(slideIndex+Number(el.dataset.step))
 if(el.dataset.zoom){
  const z=Number(el.dataset.zoom)
  zoom=z?Math.min(4,Math.max(1,zoom+.5*z)):1
  viewer.querySelector('img').style.cssText='width:'+zoom*100+'%;height:'+zoom*100+'%'
 }
}
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')showImage(slideIndex+(e.key==='ArrowRight'?1:-1))
}
function setupMusic(){
 const songs=tracks.filter(t=>t.src)
 if(!songs.length)return
 const audio=new Audio()
 audio.preload='none'
 audio.loop=true
 audio.volume=.55
 music.hidden=false
 player.innerHTML=`<label>음악 선택<select>${songs.map((s,i)=>'<option value="'+i+'">'+s.title+'</option>').join('')}</select></label>
 <div><button data-play>재생</button><button data-stop>정지</button><button data-next>다음 곡</button></div>
 <label>음량<input type="range" min="0" max="100" value="55"></label><span role="status"></span>`
 const select=player.querySelector('select'),play=player.querySelector('[data-play]'),status=player.querySelector('[role=status]')
 const update=()=>{
  play.textContent=audio.paused?'재생':'일시정지'
  music.innerHTML=icon('sound')+'<span>BGM　'+(audio.paused?'OFF':'ON')+'　⌄</span>'
  music.classList.toggle('playing',!audio.paused)
  music.setAttribute('aria-label','음악 설정 · '+(audio.paused?'꺼짐':'재생 중'))
 }
 function start(){
  status.textContent=''
  if(audio.getAttribute('src')!==songs[select.selectedIndex].src)audio.src=songs[select.selectedIndex].src
  audio.play().catch(e=>{if(e.name!=='AbortError')status.textContent='곡을 불러올 수 없습니다.'})
 }
 function stop(){audio.pause();audio.currentTime=0}
 audio.onpause=audio.onplay=update
 play.onclick=()=>audio.paused?start():audio.pause()
 player.querySelector('[data-stop]').onclick=stop
 select.onchange=()=>audio.paused?stop():start()
 player.querySelector('[data-next]').onclick=()=>{select.selectedIndex=(select.selectedIndex+1)%songs.length;select.onchange()}
 player.querySelector('input').oninput=e=>audio.volume=e.target.value/100
 update()
}
function showPlayer(open=false){
 music.setAttribute('aria-expanded',open)
 player.hidden=!open
}
music.onclick=()=>showPlayer(player.hidden)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!viewer.open&&!player.hidden){
  music.focus()
  showPlayer()
 }
})
document.addEventListener('click',e=>{
 if(!e.composedPath().includes($('header'))||e.target.closest('a'))showPlayer()
})
$('#top').onclick=()=>window.scrollTo(0,0)
$('.skip').onclick=e=>{e.preventDefault();main.focus()}
let previous=''
history.scrollRestoration='manual'
function remember(){
 history.replaceState({y:scrollY,focus:document.activeElement.getAttribute('href')},'')
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link&&link.hash!==location.hash&&!e.ctrlKey&&!e.metaKey)remember()
},true)
function render(){
 const hash=location.hash.slice(1),[page,id,key,style]=hash.split('/')
 const valid=Object.hasOwn(navigation,page)
 const label=images.length?Object.keys(navigation):Object.keys(navigation).filter(k=>k!=='gallery')
 menu.innerHTML=['home',...label].map(key=>{
  const [shortName,symbol]=mobileNavigation[key]
  const desktopName=navigation[key]?.[0]||shortName
  return route(key,`<span class="nav-desktop">${desktopName}</span><span class="nav-mobile">${icon(symbol)}${shortName}</span>`,
   key==='home'?'nav-home':'',valid?page===key:key==='home')
 }).join('')
 document.title=valid?navigation[page][0]+' · 용사네 민박':'용사네 민박 · 던전 생활 안내서'
 if(viewer.open)viewer.close()
 showPlayer()
 const keep=page==='inn'&&(previous==='inn/'+id||previous.startsWith('inn/'+id+'/'))&&key
 const prevY=scrollY
 portraits?.disconnect()
 main.innerHTML=valid?sectionTitle(page)+(page==='inn'?inn(id,key,style):page==='guests'?people(id):page==='world'?world(id):gallery(id)):home()
 main.querySelectorAll('[data-src]').forEach(img=>portraits?.observe(img))
 const state=history.state
 const current=Array.from(main.querySelectorAll('a')).find(a=>a.getAttribute('href')===(state?.focus||(keep?'#'+hash:'')))
 ;(current||main).focus({preventScroll:true})
 window.scrollTo(0,state?.y??(keep?prevY:0))
 if(page==='inn' && id==='1' && Object.hasOwn(spaces,key) && state?.y==null){
  const space=document.getElementById('space-'+key)
  space.focus({preventScroll:true})
  space.scrollIntoView({block:'start'})
 }
 if(page==='guests' && previous.split('/')[0]==='guests' && state?.y==null){
  main.querySelector('.guests .record').scrollIntoView({block:'start'})
 }
 previous=hash
}
main.addEventListener('load',e=>{
 if(e.target.matches('[data-gallery-image]'))e.target.closest('[data-photo]').hidden=false
},true)
main.onclick=e=>{
 const thought=e.target.closest('.thought')
 if(thought)thought.setAttribute('aria-pressed',thought.getAttribute('aria-pressed')!=='true')
 if(e.target.closest('#location')){
  const open=$('#places').classList.toggle('open')
  $('#location').setAttribute('aria-expanded',open)
 }
 const trigger=e.target.closest('[data-photo]')
 if(trigger){
  if(previous.startsWith('gallery')){
   const visiblePhotos=new Set(Array.from(main.querySelectorAll('[data-photo]:not([hidden])'),button=>images[button.dataset.photo]))
   slides=gallerySet.filter(im=>visiblePhotos.has(im))
  }else{
   const selected=images[trigger.dataset.photo]
   slides=selected===witnessPhoto?[witnessPhoto]:images.filter(im=>!im.galleryOnly && im!==witnessPhoto)
  }
  showImage(slides.indexOf(images[trigger.dataset.photo]))
 }
 if(e.target.closest('#places a')?.hash===location.hash){
  $('#places').classList.remove('open')
  $('#location').setAttribute('aria-expanded','false')
 }
}
window.addEventListener('hashchange',render)
setupMusic()
render()
