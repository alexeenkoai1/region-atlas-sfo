/* Единая навигация атласа. Поиск работает по уже загруженным материалам, в том числе без сети. */
window.atlasUI=(()=>{
 'use strict'
 const all=(selector,root=document)=>Array.from(root.querySelectorAll(selector))
 const byId=id=>document.getElementById(id)
 let timer,announceTimer,saveTimer,frame=0,controller,cache,activePage='',loadedHash='',restoring=false
 let rail,links=[],progress,up,stickyTop=0,previousTab
 if('scrollRestoration' in history)history.scrollRestoration='manual'
 function announce(t){
  let zone=byId('live-feedback')
  if(!zone){
   zone=document.createElement('span')
   zone.className='sr-only';zone.id='live-feedback'
   zone.setAttribute('role','status');zone.setAttribute('aria-atomic','true')
   document.body.append(zone)
  }
  clearTimeout(announceTimer)
  announceTimer=setTimeout(()=>{zone.textContent=t},65)
 }
 function notice(t){
  const node=byId('status')
  clearTimeout(timer)
  node.textContent=t
  if(!reduced()){
   node.getAnimations().forEach(x=>x.cancel())
   node.animate([{opacity:.1,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:190,easing:sweep})
  }
  timer=setTimeout(()=>{node.textContent=''},2600)
 }
 function moveSelection(button,dx){
  if(!dx||!button||reduced())return
  // Only the background travels. Both year labels remain fixed and readable.
  const key=button.parentElement
  key.querySelector('.moving-choice')?.remove()
  const chip=document.createElement('i'),b=button.getBoundingClientRect(),r=key.getBoundingClientRect()
  chip.className='moving-choice';chip.setAttribute('aria-hidden','true')
  Object.assign(chip.style,{left:b.left-r.left-key.clientLeft+'px',top:b.top-r.top-key.clientTop+'px',width:b.width+'px',height:b.height+'px',background:getComputedStyle(button).backgroundColor})
  key.append(chip)
  const motion=chip.animate([{transform:'translateX('+dx+'px)',opacity:.16},{transform:'none',opacity:.65}],{duration:215,easing:sweep})
  motion.onfinish=motion.oncancel=()=>chip.remove()
 }
 function plotChange(el,prev,box){
  const fill=el.querySelector('.plot-fill')
  if(!fill)return
  const dx=prev[1]-box.left
  const k=prev[0]/box.width
  const crossesZero=(Math.abs(dx)<1||Math.abs(dx+prev[0]-box.width)<1)===false
  const from=crossesZero?'translateX('+dx+'px) scaleX('+k+')':'scaleX('+k+')'
  const axis=crossesZero?'left':el.classList.contains('minus')?'right':'left'
  const effect=[{transform:from,transformOrigin:axis}]
  if(crossesZero)effect.push({transform:'translateX('+(el.classList.contains('minus')?box.width:0)+'px) scaleX(0)',transformOrigin:'left',offset:.38})
  effect.push({transform:'none',transformOrigin:axis})
  fill.animate(effect,{duration:360,easing:sweep})
  el.querySelector('b')?.animate([{opacity:.55},{opacity:1}],{duration:225,easing:sweep})
 }
 function update(act,container){
  loadedHash=location.hash
  if(act==='hy'||act==='map'){
   const note=container.querySelector('.pointer')
   if(!reduced())note.animate([{opacity:.45},{opacity:1}],{duration:200,easing:sweep})
  }else if(act==='tree'||act==='gantt'){
   const info=container.querySelector(act==='tree'?'.branch-detail':'.g-detail')
   announce(info.querySelector('h3').textContent+'. '+info.querySelector('p').textContent)
  }else if(['year','reg','ind','row'].includes(act)){
   announce(nameReg(state.reg)+', '+state.year+'. '+container.querySelector('.explain h3').textContent+'. '+container.querySelector('.verdict').textContent)
  }else if(act==='fy')announce('Прогноз и факт за '+state.fy+' год')
  else if(act==='f0'||act==='f1'||act==='openform')announce('Сравнение. '+all('.compare h3',container).map(x=>x.textContent).join(' и '))
  layout();queueSave()
 }
 function closeDialog(dlg){
  if(dlg?.open)dlg.close()
 }
 function dialog(title,body,opener,extra=''){
  const d=document.createElement('dialog')
  d.className='atlas-dialog '+extra
  d.setAttribute('aria-labelledby','atlas-dialog-title')
  d.innerHTML=`<div class="dialog-top"><h2 id="atlas-dialog-title">${esc(title)}</h2><button class="round" data-ui="dismiss" aria-label="Закрыть">${ic('close',20)}</button></div>${body}`
  document.body.append(d)
  const last=opener||document.activeElement
  d.addEventListener('close',()=>{
   d.remove()
   if(last?.isConnected&&!d.dataset.leaving)last.focus({preventScroll:true})
  },{once:true})
  d.addEventListener('click',e=>{
   const a=e.target.closest('a')
   if(a?.hash?.startsWith('#/')&&a.getAttribute('href')?.startsWith('#/')&&!e.ctrlKey&&!e.metaKey){
    d.dataset.leaving='1'
    closeDialog(d)
    if(a.hash===location.hash){
     e.preventDefault()
     history.replaceState(null,'',location.href)
     render()
    }
   }else if(a?.hasAttribute('download'))closeDialog(d)
   if(e.target!==d)return
   const r=d.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
  })
  d.showModal()
  return d
 }
 function manualLink(url,el){
  const d=dialog('Ссылка на слайд',`<p>Браузер ограничил доступ к буферу обмена. Скопируйте выделенную ссылку сочетанием Ctrl + C.</p><input class="copy-link" readonly aria-label="Ссылка на слайд" value="${esc(url)}">`,el)
  const field=d.querySelector('input');field.focus();field.select()
 }
 function slideDownloads(file,b,p,el){
  const label=titles[b],stem=I(b)+'_'+deckFileNames[b]+'_Презентация'
  const d=dialog('Скачать презентацию',`<p class="dialog-lead">${esc(label)}</p>
    <div class="download-options">${['pdf','pptx'].map(ext=>`<a href="files/slides-${I(b)}.${ext}" download="${stem}.${ext}"><span><strong>${ext==='pdf'?'Скачать PDF':'Скачать PowerPoint'}</strong><small>${ext==='pdf'?'Для чтения и печати':'Для редактирования слайдов · PPTX'}</small></span>${ic('download',20)}</a>`).join('')}</div>
    <button class="browse-decks" data-ui="browse-decks">Все пять презентаций ${ic('down',16)}</button>`,el)
  d.querySelector('.browse-decks').onclick=()=>{
   d.dataset.leaving='1';d.close()
   file.querySelector('h3 a').focus({preventScroll:true})
   file.scrollIntoView({block:'center',behavior:reduced()?'instant':'smooth'})
  }
 }
 function industries(el){
  const y=state.hy,k=state.home,rows=A[y].rows[k].joint
  const items=rows.map(j=>`<a href="#/regions/${k}/${y}/${j}/calc"><span>${esc(A[y].labels[j])}</span>${ic('arrow',18)}</a>`)
  dialog('Отрасли специализации',`<p class="dialog-lead">${esc(nm(k))}, ${y} год</p>
   <p>Оба коэффициента выше единицы. Выберите отрасль, чтобы посмотреть расчёт.</p>
   <div class="download-options industry-links">${items.join('')}</div>`,el)
 }
 function methodology(el){
  const k=state.home,y=state.hy,r=A[y].rows[k],j=r.joint[0]??0
  dialog('Что показывает карта',`<p class="dialog-lead">${esc(nm(k))}, ${y} год</p>
  <p>В этом регионе оба показателя выше единицы у ${r.joint.length} из ${A[y].labels.length} отраслей. Цвет показывает, сколько таких отраслей в каждом регионе. Синим отмечен ваш выбор.</p>
  <dl class="map-rules"><dt>Доля в экономике</dt><dd>Сравниваем долю отрасли в ВРП региона с её долей в сумме ВРП всех российских регионов.</dd><dt>В расчёте на жителя</dt><dd>Сравниваем добавленную стоимость отрасли на одного жителя в регионе и в среднем по России.</dd></dl>
  <p>За 2005 и 2024 годы Росстат публикует данные по разным классификаторам. Напрямую сопоставляем девять укрупнённых групп.</p>
  <div class="method-actions"><a class="btn primary" href="#/regions/${k}/${y}/${j}/calc">Открыть расчёт ${ic('arrow',18)}</a><a href="#/regions/SF/2024/5/national">Сравнить методы для СФО ${ic('arrow',16)}</a></div>`,el)
 }
 const normalize=t=>qaFold(String(t)).replace(/[^a-zа-я0-9]+/gi,' ').trim()
 function catalog(){
  if(cache)return cache
  const list=[]
  function add(name,kind,href,extra='',rank=0){
   list.push({name,kind,href,rank,label:normalize(name),match:normalize([name,kind,extra].join(' '))})
  }
  for(let i=1;i<=5;i++){
   const k='Работа '+I(i),brief=briefs[i]
   add(titles[i],k,artlink(i),k+' '+i+' '+hints[i]+' '+brief.task+' '+brief.answer,6)
  }
  add('Скачать все работы','Файлы','#/files','архив таблицы Excel Word XLSX DOCX PDF книги',5)
  add('Презентации по пяти работам','Слайды','#/presentations','выступление просмотр PowerPoint PPTX',4)
  add('Все источники и методика','Источники','#/sources','данные список публикации реестр',4)
  add('60 вопросов с ответами','К семинару','#/seminar','подготовка разбор',4)
  add('Две методики расчёта специализации СФО','Работа 04','#/regions/SF/2024/5/national','три отрасли формула с занятия строительство ВВП ВРП',5)
  add('Расчёт субсидии на создание парка','Работа 05','#/support/3/4/limit','промышленный парк инфраструктура',4)
  add('Постановления о создании 13 центров','Работа 05','#/support/6/0/acts','инновационные научно технологические центры ИНТЦ',4)
  for(const [k,name] of pickerRegs)add(name,'Расчёт по региону','#/regions/'+k+'/2024/'+(A[2024].rows[k].joint[0]??0)+'/calc','сравнение отрасли карта 2005 2024',3)
  for(let i=1;i<=5;i++){
   add(titles[i],'Презентация '+I(i),'#/presentations/'+i+'/1','слайды просмотр',-1)
   D[i].questions.forEach((v,j)=>add(v.q,'Вопрос · работа '+I(i),'#/seminar/'+i+'/'+(j+1),v.group+' '+v.a,1))
   D[i].sources.forEach((v,j)=>add(v.label,'Источник '+(j+1)+' · работа '+I(i),'#/sources/'+i+'/'+(j+1),[v.url,detailsFor(i,j)].join(' '),0))
  }
  return cache=list
 }
 function find(el){
  const d=dialog('Поиск по сайту',`<label class="find-box">${ic('search',23)}<input type="search" autofocus placeholder="Например, Росстат, 2032 или строительство" aria-label="Поиск по сайту" aria-controls="global-hits" autocomplete="off"></label>
   <div class="find-heading" role="status"></div><div id="global-hits"></div>
   <div class="find-keys"><span><kbd>↑</kbd> <kbd>↓</kbd> выбрать</span><span><kbd>Enter</kbd> открыть</span><span><kbd>Esc</kbd> закрыть</span></div>`,el,'find-dialog')
  const field=d.querySelector('input'),hits=d.querySelector('#global-hits'),label=d.querySelector('.find-heading'),data=catalog()
  function refresh(){
   const q=normalize(field.value),terms=q?q.split(' '):[]
   const score=v=>v.rank+(v.label===q?100:v.label.startsWith(q)?40:v.label.includes(q)?28:0)+terms.filter(t=>v.label.includes(t)).length*5
   const shown=q?data.filter(v=>terms.every(t=>v.match.includes(t))).sort((a,b)=>score(b)-score(a)):data.slice(0,9)
   label.textContent=q?(shown.length?'Найдено материалов — '+shown.length:'Совпадений нет'):'Работы и разделы'
   hits.innerHTML=shown.length?shown.map(v=>`<a href="${v.href}"><span><small>${esc(v.kind)}</small><b>${esc(v.name)}</b></span>${ic('arrow',18)}</a>`).join(''):`<div class="empty-hits"><p>Попробуйте другое название, год или номер закона.</p><button class="btn light" type="button">Очистить запрос</button></div>`
   hits.scrollTop=0
   hits.querySelector('button')?.addEventListener('click',()=>{field.value='';refresh();field.focus()})
  }
  d.addEventListener('keydown',e=>{
   if(e.isComposing)return
   const items=all('a',hits),idx=items.indexOf(e.target)
   if(e.key==='Enter'&&e.target===field){e.preventDefault();items[0]?.click();return}
   if(!['ArrowDown','ArrowUp'].includes(e.key)||!items.length)return
   e.preventDefault()
   const j=e.key==='ArrowDown'?Math.min(idx+1,items.length-1):idx<0?items.length-1:idx-1
   const target=j<0?field:items[j]
   target.focus({preventScroll:true});target.scrollIntoView({block:'nearest'})
  })
  field.oninput=refresh;refresh();field.focus()
 }
 function initSources(section,entry){
  const box=$('.search input'),buttons=all('[data-filterwork]'),items=all('.srcblock').map(node=>({node,rows:all('li[data-filter]',node).map(li=>({li,text:normalize(li.dataset.filter)}))}))
  const total=items.reduce((n,x)=>n+x.rows.length,0)
  let topic=clip(section,5)
  function apply(scroll=false){
   const q=normalize(box.value),words=q?q.split(' '):[]
   let count=0
   buttons.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filterwork===topic))
   for(const {node,rows} of items){
    const show=!topic||topic===+node.dataset.work
    let any=false
    for(const {li,text} of rows){
     li.hidden=!show||!words.every(x=>text.includes(x))
     if(!li.hidden){count++;any=true}
    }
    node.hidden=!any
   }
   byId('matches').textContent='Найдено '+count+' из '+total
   byId('no-references').hidden=!!count
   $('.find-line [data-ui="reset-sources"]').hidden=!topic&&!box.value
   if(scroll&&rail?.getBoundingClientRect().top<=1)pinTools(rail)
  }
  function change(n,reset=false){
   if(reset)box.value=''
   topic=n
   replaceRoute('sources'+(topic?'/'+topic:''));loadedHash=location.hash
   $('.ref-picked')?.classList.remove('ref-picked')
   apply(true);queueSave()
   if(reset)box.focus({preventScroll:true})
  }
  buttons.forEach(b=>b.onclick=()=>change(+b.dataset.filterwork))
  all('[data-ui="reset-sources"]').forEach(btn=>btn.onclick=()=>change(0,true))
  box.oninput=()=>change(topic)
  apply()
  const requested=byId('ref-'+topic+'-'+Number(entry))
  if(requested){
   requested.classList.add('ref-picked')
   requestAnimationFrame(()=>{if(requested.isConnected){goToBlock(requested,true);requested.querySelector('a').focus({preventScroll:true})}})
  }
 }
 function pinTools(element){
  const sibling=element.previousElementSibling
  if(!sibling)return
  const margin=Math.max(parseFloat(getComputedStyle(sibling).marginBottom)||0,parseFloat(getComputedStyle(element).marginTop)||0)
  window.scrollTo({top:Math.ceil(scrollY+sibling.getBoundingClientRect().bottom+margin),behavior:'instant'})
 }
 function closeMenus(){
  all('.work-menu[open]').forEach(x=>x.open=false)
 }
 function jump(id){
  closeMenus()
  const dest=byId(id)
  if(dest)goToBlock(dest)
 }
 function syncPark(){
  const cur=$('.park-grid [aria-pressed="true"]')
  if(!cur)return
  all('.park-grid button').forEach(x=>x.tabIndex=x===cur?0:-1)
 }
 function layout(){
  if(rail){
   stickyTop=getComputedStyle(rail).position==='sticky'?Math.ceil(rail.getBoundingClientRect().height):0
   document.documentElement.style.setProperty('--reading-height',stickyTop+'px')
   links=all('button[data-jump]',rail).map(btn=>[btn,byId(btn.dataset.jump)]).filter(x=>x[1])
  }else{
   stickyTop=0;links=[];document.documentElement.style.removeProperty('--reading-height')
  }
  scrollState()
 }
 function scrollState(){
  if(frame)return
  frame=requestAnimationFrame(()=>{
   frame=0
   const stuck=rail&&stickyTop&&rail.getBoundingClientRect().top<1.1
   if(rail)rail.classList.toggle('pinned',!!stuck)
   if(up)up.hidden=scrollY<innerHeight*.72
   if(progress)progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')'
   if(!links.length)return
   let active=null,best=-Infinity
   for(const [b,target] of links){
    const y=target.getBoundingClientRect().top
    if(y<stickyTop+Math.min(innerHeight*.28,215)&&y>best){best=y;active=b}
   }
   if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=links.at(-1)[0]
   for(const [b] of links){
    if(b===active)b.setAttribute('aria-current','location')
    else b.removeAttribute('aria-current')
   }
  })
 }
 function detailsOnPage(){return all('main details:not(.work-menu)')}
 function save(origin){
  if(restoring||loadedHash!==location.hash||!['forecast','calendar','tree','regions','support','sources','seminar','files','home','presentations'].includes(activePage))return
  const selected=k=>$('['+k+'][aria-pressed="true"]')?.getAttribute(k)
  const record={hash:location.hash,y:scrollY,open:detailsOnPage().map((d,j)=>d.open?j:-1).filter(j=>j!==-1),cost:selected('data-cost'),scenario:selected('data-case'),park:$('[data-act=park][aria-pressed=true]')?.dataset.v,search:$('.search input,#qa-search')?.value||'',focus:origin?.getAttribute('href'),scroll:all('.table-wrap').map(v=>v.scrollLeft)}
  try{history.replaceState({...history.state,atlas:record},'',location.href)}catch{}
 }
 function queueSave(){
  if(restoring)return
  clearTimeout(saveTimer);saveTimer=setTimeout(()=>save(),160)
 }
 function restore(record){
  restoring=true
  try{
   for(const [key,val] of [['data-cost',record.cost],['data-case',record.scenario],['data-act=park][data-v',record.park]]){
    if(val==null||!/^\d+$/.test(val))continue
    const btn=$('['+key+'="'+val+'"]')
    if(btn&&btn.getAttribute('aria-pressed')!=='true')btn.click()
   }
   const field=$('.search input,#qa-search')
   if(field&&record.search){field.value=record.search;field.dispatchEvent(new Event('input',{bubbles:true}))}
   detailsOnPage().forEach((d,i)=>d.open=record.open.includes(i))
   all('.table-wrap').forEach((v,j)=>v.scrollLeft=record.scroll?.[j]||0)
   const matching=record.focus&&all('a').filter(a=>a.getAttribute('href')===record.focus&&a.getClientRects().length)
   requestAnimationFrame(()=>{
    if(loadedHash!==record.hash)return
    window.scrollTo({top:record.y,behavior:'instant'})
    if(matching?.length)matching.sort((a,b)=>Math.abs(a.getBoundingClientRect().top-innerHeight/2)-Math.abs(b.getBoundingClientRect().top-innerHeight/2))[0]?.focus({preventScroll:true})
    scrollState()
   })
  }finally{restoring=false}
 }
 function mount(page,prev){
  clearTimeout(saveTimer)
  closeMenus()
  for(const d of all('.atlas-dialog[open]')){d.dataset.leaving='1';d.close()}
  controller?.abort();controller=new AbortController()
  const record=history.state?.atlas
  activePage=page;loadedHash=location.hash
  if(page!=='show'){
   all('#mast .here').forEach(a=>a.setAttribute('aria-current',pages.indexOf(page)>0?'true':'page'))
   if(page==='seminar')$('#mast .primary').setAttribute('aria-current','page')
  }
  rail=$('.reading-nav,.file-nav,.source-tools,.qa-tools')
  progress=$('.read-progress')
  if(page==='sources')initSources(...route().slice(1))
  up=byId('back-start')
  if(!up){
   up=document.createElement('button');up.id='back-start';up.type='button'
   up.innerHTML=ic('homeUp',19)+'<span>Наверх</span>'
   up.title='Вернуться в начало страницы';up.setAttribute('aria-label',up.title);up.hidden=true
   document.body.append(up)
   up.onclick=()=>{m.focus({preventScroll:true});window.scrollTo({top:0,behavior:reduced()?'instant':'smooth'})}
  }
  if(page==='support')syncPark()
  if(page==='calendar')all('.calendar tbody tr').forEach(row=>row.addEventListener('click',e=>{
   if(!e.target.closest('button,a')&&row.querySelector('button[data-act="gantt"]'))row.querySelector('button').click()
  },{signal:controller.signal}))
  if(rail&&window.ResizeObserver){
   const obs=new ResizeObserver(layout);obs.observe(rail)
   controller.signal.addEventListener('abort',()=>obs.disconnect(),{once:true})
  }
  const menu=$('.work-menu')
  if(menu){
   menu.addEventListener('toggle',()=>{
    if(!menu.open)return
    const popup=menu.querySelector('.work-pop'),pos=menu.getBoundingClientRect()
    const above=pos.top-18,below=innerHeight-pos.bottom-18
    const flip=below<popup.scrollHeight&&above>below
    popup.classList.toggle('above',flip)
    popup.style.maxHeight=Math.max(140,Math.min(425,flip?above:below))+'px'
    if(!reduced())displayMotion(popup,flip?5:-5,false,160)
   })
   menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))menu.open=false})
  }
  const currentTab=$('.rr-books [aria-current]')
  if(currentTab){
   const r=currentTab.getBoundingClientRect()
   if(previousTab&&previousTab.left!==r.left&&!reduced()&&r.width>0&&previousTab.width>0){
    currentTab.animate([{transform:`translateX(${previousTab.left-r.left}px) scaleX(${previousTab.width/r.width})`,transformOrigin:'left'},{transform:'none',transformOrigin:'left'}],{pseudoElement:'::after',duration:225,easing:sweep})
   }
   previousTab=r
  }else previousTab=null
  layout()
  if(record?.hash===location.hash)restore(record)
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#/"]')
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&!a.hasAttribute('data-rr-link')){
   clearTimeout(saveTimer)
   save(a)
  }
  if(!e.target.closest('.work-menu'))closeMenus()
 },true)
 document.addEventListener('click',e=>{
  const btn=e.target.closest('button'),action=btn?.dataset.ui
  if(action==='search')find(btn)
  if(action==='method')methodology(btn)
  if(action==='industries')industries(btn)
  if(action==='dismiss')closeDialog(btn.closest('dialog'))
  if(btn?.matches('[data-cost],[data-case],[data-act=park],[data-topic]')){loadedHash=location.hash;queueSave()}
  const download=e.target.closest('a[download]')
  if(download&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
   const type=download.getAttribute('href').split('.').pop().toUpperCase()
   if(download.getAttribute('href').startsWith('files/'))notice('Скачивание файла · '+type)
  }
 })
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||document.querySelector('dialog[open]'))return
  if(e.key==='Escape'&&$('.work-menu[open]')){
   const menu=$('.work-menu[open]');menu.open=false;menu.querySelector('summary').focus();e.preventDefault();return
  }
  const field=e.target.closest('textarea,input,select,[contenteditable=true]')
  const hotkey=((e.ctrlKey||e.metaKey)&&e.code==='KeyK')||(e.key==='/'&&!field&&!e.ctrlKey&&!e.altKey&&!e.metaKey)
  if(hotkey&&!document.body.matches('.show,.rr-full')){e.preventDefault();find(document.activeElement);return}
  const tile=e.target.closest('.park-grid button')
  if(tile){
   const grid=tile.parentElement,items=all('button',grid),n=items.indexOf(tile),cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length
   const dest=({ArrowUp:n-cols,ArrowDown:n+cols,ArrowLeft:n-1,ArrowRight:n+1,Home:0,End:items.length-1})[e.key]
   if(dest!=null){e.preventDefault();const step=items[Math.min(items.length-1,Math.max(0,dest))];step.focus({preventScroll:true});step.click();step.scrollIntoView({block:'nearest'})}
  }
 })
 document.addEventListener('input',e=>{if(e.target.id==='qa-search'){loadedHash=location.hash;queueSave()}})
 document.addEventListener('toggle',e=>{if(e.target.matches('main details:not(.work-menu)'))queueSave()},true)
 addEventListener('scroll',()=>{scrollState();queueSave()},{passive:true})
 addEventListener('resize',layout)
 return {mount,notice,jump,pinTools,moveSelection,plotChange,update,manualLink,slideDownloads,announce}
})()
