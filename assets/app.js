'use strict';
const $=q=>document.querySelector(q),D=window.works,A=D[4],m=$('main'),mast=$('#mast'),foot=$('#foot')
const titles=['','Точность прогноза','Дерево целей','Диаграмма Ганта','Специализация регионов СФО','Формы регионального развития']
const pages=['home','forecast','tree','calendar','regions','support']
const hints=['','Россия, 2014 и 2024 годы','Новосибирская область, 2027–2030 годы','Разработка документов с 2026 года','Десять регионов, 2005 и 2024 годы','Семь форм и условия поддержки']
const icons={sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',moon:'M20 14.1A8 8 0 0 1 9.9 4 8.45 8.45 0 1 0 20 14.1Z',arrow:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',up:'M5 19 19 5M6 5h13v13',caret:'m6 9 6 6 6-6',play:'M6 4.5a1 1 0 0 1 1.5-.85l13 7.5a1 1 0 0 1 0 1.7l-13 7.5a1 1 0 0 1-1.5-.85Z',close:'M5 5l14 14M19 5 5 19',download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',fullscreen:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',doc:'M6 3h8l5 5v13H5V3h1m8 0v6h5M9 13h6m-6 4h4',link:'M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2',book:'M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',search:'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 6 5 5',menu:'M3 6h18M3 12h18M3 18h18',print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Z'}
const ic=(k,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=(v,n=2)=>Number(v).toLocaleString('ru-RU',{minimumFractionDigits:n,maximumFractionDigits:n}).replace('-', '−')
const signed=(v,n=2)=>(v>0?'+':'')+num(v,n),I=i=>String(i).padStart(2,'0'),letter=i=>String.fromCharCode(i+65),base=(t,id)=>t?.[id]??null
const nm=k=>A.names[A.keys.indexOf(k)],nameReg=k=>k==='SF'?'Сибирский федеральный округ':nm(k)
const link=(v,label)=>`<a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" title="${esc(v.label)}">${esc(label||v.label)}${ic('up',15)}</a>`
const pathExt=i=>[1,3,4].includes(i)?'xlsx':'docx'
const dl=(i,ext=pathExt(i),compact=false)=>`<a download="${I(i)}_${titles[i].replaceAll(' ','_')}.${ext}" href="files/${I(i)}.${ext}" class="btn ${ext==='pdf'?'subtle':'light'}" aria-label="Скачать «${titles[i]}» в формате ${ext.toUpperCase()}">${ic('download',17)}${compact?'':'Скачать '}${ext==='docx'?'Word':ext==='xlsx'?'Excel':'PDF'}</a>`
const downloads=i=>`<div class="downloads">${dl(i,undefined,true)}${dl(i,'pdf',true)}</div>`
const cite=(i,ids)=>`<span class="citations">${ids.map(j=>D[i].sources[j]?link(D[i].sources[j],'['+(j+1)+']'):'').join(' ')}</span>`
const opts=(items,val)=>items.map(([v,t])=>`<option value="${v}" ${''+v===''+val?'selected':''}>${esc(t)}</option>`).join('')
const pick=(label,items,current,act,cls='')=>`<label class="picker ${cls}"><span>${label}</span><select data-pick="${act}" aria-label="${label}">${opts(items,current)}</select>${ic('caret',18)}</label>`
const seg=(labels,current,act,aria='Выбор года')=>`<div role="group" class="seg" aria-label="${aria}">${labels.map(([key,label])=>`<button data-act="${act}" data-v="${key}" aria-pressed="${''+key===''+current}">${label}</button>`).join('')}</div>`
const years=[[2005,'2005'],[2024,'2024']]
const artlink=(i)=>'#/'+pages[i]
const pickerRegs=A.keys.slice(1).map(k=>[k,nameReg(k)])
const fullLogo=`<a class="brand" href="#/" aria-label="Атлас Сибири, на главную"><img src="assets/atlas.svg" alt="" width="40" height="40">Атлас Сибири</a>`
const themeSwitch=`<button class="round theme-switch" data-act="theme" data-theme-label aria-label="Сменить тему"><span>${ic('sun',23)}</span><span>${ic('moon',23)}</span></button>`
function shared(page){
 const nav=`<a class="navlink ${page==='home'?'here':''}" href="#/">Работы</a><a class="navlink ${page==='sources'?'here':''}" href="#/sources">Источники</a><a class="navlink ${page==='files'?'here':''}" href="#/files">Файлы</a>`
 mast.innerHTML=`<div class="wrap top">${fullLogo}<nav aria-label="Основное меню">${nav}</nav>${themeSwitch}<a class="btn primary" aria-label="Начать защиту" href="#/show/1">${ic('play',17)}<span class="long">Начать защиту</span><span class="short">Защита</span></a><button data-act="menu" class="round mobile" aria-label="Меню" aria-expanded="false" aria-controls="mobile-menu">${ic('menu')}</button></div><div id="mobile-menu" hidden>${nav}</div>`
 foot.innerHTML=`<div class="wrap foot"><div><strong>Илья Алексеенко</strong><br>СИУ РАНХиГС · Новосибирск, 2026</div><div>Программно-целевой подход<br>в управлении регионом</div><a href="#/sources">Данные и методика ${ic('arrow',17)}</a></div>`
}
const host=url=>new URL(url).hostname.replace(/^www\./,'').replace('xn--80acudsbkfjdz2czc.xn--p1ai','научныйприбор.рф').replace('xn--90ab5f.xn--p1ai','вэб.рф')
const sourceList=i=>`<ol class="sources">${D[i].sources.map((v,j)=>`<li data-filter="${esc((v.label+' '+v.url+' '+host(v.url)).toLocaleLowerCase('ru-RU'))}"><span>${I(j+1)}</span><div>${link(v)}<small class="origin">${esc(host(v.url))}${i===1&&D[i].locations?.[j]?` · ${esc(D[i].locations[j])}`:""}</small></div></li>`).join('')}</ol>`
const sourceEnd=i=>`<details class="refs"><summary>Источники работы <span>${D[i].sources.length}</span>${ic('caret')}</summary>${sourceList(i)}</details><div class="after"><a href="#/">${ic('back')} Все работы</a>${downloads(i)}${i<5?`<a href="${artlink(i+1)}">${titles[i+1]} ${ic('arrow')}</a>`:'<a href="#/show/1">К защите '+ic('arrow')+'</a>'}</div>`
const paper=(i,lead,body,title=titles[i])=>`<article class="wrap paper"><div class="crumb"><a href="#/">${ic('back',17)} Все работы</a><span> / </span>Работа ${I(i)}<div class="spacer"></div><button class="see-sources" data-act="sources">${ic("book",18)} Источники</button>${downloads(i)}</div><h1>${title}</h1><p class="lead">${lead}</p>${body}${sourceEnd(i)}</article>`
const sortedKeys=['24','38','70','55','22','04','17','19','42','54']
const state={yearNote:'',home:'54',hy:2024,reg:'54',year:2024,ind:7,fy:2024,tree:0,gantt:0,forms:[3,4],slide:1}
const precise=v=>num(v,((v!==1&&Math.abs(v-1)<.00051)||(v>0&&v<.0005))?5:3)
const tone=n=>n<2?'#b4e5cf':n<4?'#6dc8a8':n<6?'#209579':'#006455'
const gt=n=>n===1?'отрасль':n>=2&&n<=4?'отрасли':'отраслей'
function mapView(){
 const y=state.hy,k=state.home,rows=A[y].rows,r=rows[k],count=r.joint.length
 const labels={'24':[335,256],'38':[419,354],'55':[151,360],'54':[198,382],'19':[289,419],'42':[259,405],'04':[253,465],'17':[323,450],'22':[217,430],'70':[228,340]}
 let [x,yy]=labels[k],right=x>=280,x1=right?538:109,y1=Math.max(107,Math.min(yy-68,362))
 if(k==='24')y1=164
 const call=`<path d="M${x} ${yy} L${right?x+51:x-51} ${y1} H${x1}" fill="none" stroke="#2348df" stroke-width="1.9" /><circle cx="${x}" cy="${yy}" r="6" fill="#fff" stroke="#284de9" stroke-width="3"/><g transform="translate(${x1} ${y1})"><rect rx="19" x="-76" y="-19" width="152" height="38" fill="#2144d1"/><text x="0" y="6" fill="#fff" font-size="17" font-weight="620" text-anchor="middle">${count} ${gt(count)}</text></g>`
 const paths=sortedKeys.filter(t=>t!==k).concat(k).map(t=>{
  const v=rows[t].joint.length
  return `<path data-act="map" data-v="${t}" class="area level-${v<2?1:v<4?2:v<6?3:4} ${t===k?'chosen':''}" aria-label="${nm(t)}, ${v} ${gt(v)}" d="${territory[t].path}" fill="${t===k?'#284fe5':tone(v)}"><title>${nm(t)} · ${v} ${gt(v)}</title></path>`
 }).join('')
 let groups=y===2024?A.short:A[y].labels
 return `<div class="map-head"><div><h2>Специализация Сибири</h2><p>В скольких отраслях доля в экономике и добавленная стоимость на жителя выше средних по России?</p></div>${seg(years,y,'hy')}</div>
 <div class="carto"><svg class="map" viewBox="0 0 640 505" role="img" aria-label="СФО, ${y} год. Выбранный регион — ${nm(k)}. Для переключения с клавиатуры используйте список под картой."><path d="${gridPath}" fill="none" stroke="#83bba7" stroke-width=".76" opacity=".34"/>${paths}<g pointer-events="none" class="pointer">${call}</g></svg><div class="geo-tip" hidden></div>
 <div class="map-key">${[[1,'0–1'],[2,'2–3'],[4,'4–5'],[6,'6 и более']].map(([n,t])=>`<span><i style="background:${tone(n)}"></i>${t}</span>`).join('')}</div>
 <div class="map-north" aria-hidden="true"><svg width="22" height="44" viewBox="0 0 22 44"><text x="11" y="11" text-anchor="middle" fill="currentColor" font-size="12" font-weight="650">С</text><path d="M11 16 19 39 11 34 3 39Z" fill="currentColor"/><path d="M11 21 16 35 11 32Z" fill="#dcf4e7"/></svg></div>
 </div>
 <div class="map-info"><div>${pick('Регион',pickerRegs.slice(1),k,'map','map-sel')}<p aria-live="polite">${r.joint.length?r.joint.map((j,t)=>t?groups[j][0].toLowerCase()+groups[j].slice(1):groups[j]).join(', '):'Ни одна отрасль не превысила оба порога'}</p></div>
 <a class="map-open" title="Открыть расчёт по региону" aria-label="Открыть расчёт. ${nm(k)}" href="#/regions/${k}/${y}/${r.joint[0]??0}">${ic('arrow',24)}</a></div>
 <div class="attrib"><a href="#/regions/${k}/${y}/${r.joint[0]??0}">Как считали</a><span>Росстат · <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></span></div>`
}
function home(){
 return `<div class="home wrap"><section class="index"><h1>Как развивается<br>регион<span class="dot">.</span></h1><p class="intro">Как выбрать отрасль для поддержки и проверить результат? Пять работ на примере Сибири.</p>
 <nav class="worklist" aria-label="Пять работ">${titles.slice(1).map((t,j)=>`<a href="${artlink(j+1)}"><span class="ix">${I(j+1)}</span><span>${t}<small>${hints[j+1]}</small></span>${ic('arrow',22)}</a>`).join('')}</nav></section>
 <section class="map-panel" aria-label="Карта специализации регионов Сибири">${mapView()}</section></div>`
}
function explain(y,k,i){
 const r=A[y].rows[k],u=A[y].rows.RU,[l,p]=r.coeff[i],s=A[y].labels[i]
 const cell=letter(A.keys.indexOf(k)+1)+(5+i),both=l>1&&p>1
 const meaning=both?'Отрасль превышает средний российский уровень по обоим критериям.':l>1?'Доля отрасли в экономике выше средней по стране. На жителя отрасль создаёт меньше добавленной стоимости, чем в среднем по России.':p>1?'Доля отрасли ниже средней по стране. Добавленная стоимость на жителя при этом выше.':'Ни по доле в экономике, ни по добавленной стоимости на жителя превышения нет.'
 const bar=(text,value)=>`<div class="brow"><span>${text}</span><div class="track"><i style="width:${100*value/(Math.max(1.7,l,p)*1.07)}%"></i><b style="left:${100/(Math.max(1.7,l,p)*1.07)}%"></b></div><strong>${precise(value)}</strong></div>`
 return `<div class="explain"><div><h3>${s}</h3><div class="bars">${bar('Кл',l)}${bar('Кдп',p)}</div><div class="legendline">Черта на шкале показывает среднее по России, принятое за 1.</div><p>${meaning}</p></div>
 <div class="how"><h3>Как считали</h3><div class="eq"><span>Доля в ВРП региона и страны</span><strong>${num(r.share[i],3)} % / ${num(u.share[i],3)} % ≈ ${precise(l)}</strong></div>
 <div class="eq"><span>ВДС отрасли на жителя, руб.</span><strong>${num(r.v[i]*1000/r.pop,1)} / ${num(u.v[i]*1000/u.pop,1)} ≈ ${precise(p)}</strong></div>
 <p class="small">Листы «Кл ${y}» и «Кдп ${y}», ячейка <b>${cell}</b>. В формулах сохранена полная точность. ${cite(4,y===2024?[0,1,3]:[4,1,6])}</p></div></div>
 <details class="proof"><summary>Проверить исходные числа в ЕМИСС ${ic('caret')}</summary>
 <p>Росстат · ${y} год · ${esc(s)}. Для проверки выберите в ЕМИСС текущие цены, год и территорию. Показатель населения берётся в среднем за год по всему населению.</p>
 <div class="table-wrap"><table class="numbers"><thead><tr><th>Источник</th><th>${nm(k)}</th><th>Россия</th></tr></thead><tbody>
 ${[[y===2024?0:4,'ВДС отрасли, тыс. руб.',r.v[i],u.v[i],1],[y===2024?0:4,'ВРП в основных ценах, тыс. руб.',r.grp,u.grp,1],[1,'Население, чел.',r.pop,u.pop,0],[y===2024?3:6,'ВРП на жителя, руб.',r.pc,u.pc,1],[y===2024?2:5,'Опубликованная доля, %',r.refshare[i],u.refshare[i],1]].map(([j,t,v,w,n])=>`<tr><th>${link(A.sources[j],t)}</th><td>${num(v,n)}</td><td>${num(w,n)}</td></tr>`).join('')}</tbody></table></div>
 <p>${k==='SF'?'Итог округа собран из сумм десяти регионов. ':''}Доли в готовой таблице структуры ВРП опубликованы с одним десятичным знаком. Для коэффициентов использованы абсолютные суммы, чтобы не потерять точность. Расхождение с опубликованной долей по выбранной территории составляет ${num(Math.abs(r.diff[i]),3)} п. п.</p>
 <a href="files/rosstat-${y}.csv" class="btn light" download>${ic('download')} Данные Росстата и расчёт за ${y} год</a></details>`
}
function regionBody(){
 const {reg:k,year:y,ind:i}=state,r=A[y].rows[k],u=A[y].rows.RU,labels=A[y].labels
 const inputs=`<div class="controls">${pick('Территория',pickerRegs,k,'reg')}${pick('Отрасль',labels.map((v,j)=>[j,letter(j)+' · '+v]),i,'ind','grow')}${seg(years,y,'year')}</div>`
 const col=(val)=>`<td class="${val>1?'positive':''}">${num(val,4)}</td>`
 return `${inputs}${state.yearNote?`<p class="year-note" role="status">${esc(state.yearNote)}</p>`:""}${explain(y,k,i)}
 <section class="textblock"><h2>${nameReg(k)} в ${y} году</h2><p>${y===2024?A.conclusions[k]:`Число отраслей, где оба коэффициента выше единицы, — ${r.joint.length}. ВРП на жителя составил ${num(r.pc,1)} руб. В среднем по стране он был равен ${num(u.pc,1)} руб.`} ${cite(4,y===2024?[0,1,2]:[4,1,5])}</p></section>
 <div class="table-wrap"><table class="numbers sector"><caption>Сравнение с Россией по разделам ${y===2024?'ОКВЭД 2':'ОКВЭД-2007'}. Выберите строку, чтобы увидеть расчёт.</caption><thead><tr><th>Отрасль</th><th>ВДС, млн руб.</th><th>Доля, %</th><th>По РФ, %</th><th>Кл</th><th>Кдп</th></tr></thead><tbody>${labels.map((label,j)=>`<tr class="${i===j?'selrow':''}" data-row="${j}"><th><button data-act="row" data-v="${j}"><span>${letter(j)}</span>${esc(label)}</button></th><td>${num(r.v[j]/1000,1)}</td><td>${num(r.share[j])}</td><td>${num(u.share[j])}</td>${col(r.coeff[j][0])}${col(r.coeff[j][1])}</tr>`).join('')}</tbody></table></div>
 <div class="table-note">Жирным выделены значения строго выше 1. Численность населения — ${num(r.pop,0)} чел. ВРП — ${num(r.grp/1000,1)} млн руб. ${cite(4,y===2024?[0,1]:[4,1])}</div>
 <section id="changes"><h2>Что изменилось с 2005 года</h2><p>В таблице сопоставлены девять групп для выбранной территории. У каждого года своя общероссийская база. ${cite(4,[0,1,4,10])}</p>
 <div class="table-wrap"><table class="numbers"><thead><tr><th>Группа</th><th>Кл 2005</th><th>Кл 2024</th><th>Изменение</th><th>Кдп 2005</th><th>Кдп 2024</th><th>Изменение</th></tr></thead><tbody>${A.groups.map(([t],j)=>`<tr><th>${t}</th>${[0,1].map(n=>{const f=A[2005].rows[k].cmp[j][n],v=A[2024].rows[k].cmp[j][n];return `<td>${num(f,3)}</td><td>${num(v,3)}</td><td>${signed(v-f,3)}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></section>
 <section class="textblock"><h2>Что видно в целом по СФО</h2>${A.insights.map(t=>`<p>${t}</p>`).join('')}<p>Например, в Новосибирской области для всей обработки Кл равен 0,933. Этот раздел объединяет разные производства. Чтобы решить, поддерживать ли местное приборостроение, нужно проверить конкретную технологию и спрос на неё. <a href="#/tree">Такой пример разобран в дереве целей.</a></p></section>
 <details class="refs"><summary>Сопоставимость данных и границы расчёта ${ic('caret')}</summary><div class="textblock">${A.notes.map(t=>`<p>${t}</p>`).join('')}<p>Для СФО в исходном ряду населения за 2005 год указан прежний состав округа. Расчёт по десяти субъектам дал 103 308,6 руб. ВРП на жителя, столько же, сколько в пересчитанном сборнике Росстата. ${cite(4,[1,6,8,9])}</p></div></details>`
}
function regionPage(){return paper(4,'Коэффициент локализации (Кл) сравнивает долю отрасли в экономике территории с её долей по России. Коэффициент душевого производства (Кдп) сравнивает добавленную стоимость на одного жителя.',`<div id="interactive">${regionBody()}</div>`)}


function forecastBody(){
 const y=state.fy,r=D[1].rows.filter(t=>t.year===y)
 return `<div class="section-top"><h2>Прогноз и факт за ${y} год</h2>${seg([[2014,2014],[2024,2024]],y,'fy')}</div>
 <div class="plot"><div class="key"><span><i></i>Прогноз</span><span><i></i>Факт</span><span>Прирост к предыдущему году, %</span></div>${r.slice(0,3).map((v,j)=>`<div class="plotline"><div>${['Реальный ВВП','Промышленность','Сельское хозяйство'][j]}</div><div class="plotbars">${[v.forecast,v.fact].map((n,b)=>`<div class="pbar ${b?'fact':''} ${n<0?'minus':''}" style="left:${41+Math.min(n,0)*9}%;width:${Math.abs(n)*9}%"><b>${signed(n,1)}</b></div>`).join('')}</div></div>`).join('')}</div>
 <div class="table-wrap"><table class="numbers forecast"><caption>Отклонение равно факту минус прогноз. Нажмите на название показателя, чтобы прочитать пояснение.</caption><thead><tr><th>Показатель</th><th>Прогноз</th><th>Факт</th><th>Отклонение</th></tr></thead><tbody>${r.map((v,j)=>`<tr><th><details><summary>${esc(v.name)} ${ic('caret',16)}</summary><p>${esc(v.comment)} ${cite(1,v.refs)}</p></details></th><td>${num(v.forecast,j>=4?2:1)} ${v.unit}</td><td>${num(v.fact,j>=4?2:1)} ${v.unit}</td><td>${signed(v.fact-v.forecast,j>=4?2:1)} ${j<3?'п. п.':v.unit}</td></tr>`).join('')}</tbody></table></div>
 <div class="textblock"><h2>Где прогноз разошёлся с фактом</h2><p>${y===2024?'Прогноз предполагал, что производство сельхозпродукции вырастет на 2,3 %. По уточнённым данным оно сократилось на 3,3 %. Промах составил 5,6 процентного пункта.':'Реальный ВВП прибавил 0,7 % при ожидаемом росте на 3 %. У промышленности ошибка прогноза составила всего 0,3 процентного пункта.'} ${cite(1,y===2024?[1,5,12]:[0,3,4])}</p>
 <div class="formula">Средняя абсолютная ошибка по трём темпам прироста<strong>(${r.slice(0,3).map(t=>num(Math.abs(t.fact-t.forecast),1)).join(' + ')}) / 3 = ${num(r.slice(0,3).reduce((s,t)=>s+Math.abs(t.fact-t.forecast),0)/3)} п. п.</strong></div>
 <p>${esc(D[1].conclusion)}</p>
 <h2>Почему для Urals отдельное сравнение</h2><p>В прогнозе осени 2023 года фигурирует экспортная цена российской нефти. Этот показатель нельзя напрямую подставлять в строку Urals. Для 2024 года взят прогноз цены Urals от 28 сентября 2022 года на более длинный срок. ${cite(1,[1,2])}</p>
 <p>С прогнозом 67,50 долл. за баррель сопоставлены две оценки. По отчётной таблице Минэкономразвития отклонение составило −0,90 долл., по расчёту Банка России +0,35 долл. Знак меняется вместе с источником фактической цены. ${cite(1,[7,9])}</p><p>Разница заметна уже в месячных рядах. За декабрь 2024 года в таблице Минэкономразвития указано 60,5 долл. за баррель, а ФНС для расчёта налога на добычу полезных ископаемых приводит 63,44 долл. Эти цены служат разным целям. Одним изменением способа усреднения расхождение объяснить нельзя. ${cite(1,[7,18])}</p><h2>Как сверить прогноз</h2><p>В приложениях к проектам бюджета найдите базовый вариант и колонку нужного года. Для 2014 года показатели и цены приведены на страницах 14, 19 и 263 прогноза. Для 2024 года общие показатели находятся на страницах 103–106, а цена Urals в отдельном прогнозе 2022 года — на странице 91. ${cite(1,[0,1,2])}</p><p>По курсу доллара основные строки повторяют отчётные данные Минэкономразвития. В Excel отдельно показано, как меняется результат, если усреднить официальные курсы Банка России по календарным дням. ${cite(1,[6,7,10])}</p></div>`
}
const forecastPage=()=>paper(1,'В каком году Минэкономразвития точнее оценило рост экономики? На одних и тех же трёх показателях средняя ошибка в 2014 году составила 1,57 п. п., в 2024 году — 3,57 п. п.',`<div id="interactive">${forecastBody()}</div>`,'Точность прогноза развития России')
function treeBody(){
 const T=D[2],t=T.tasks[state.tree]
 return `<div class="tree"><div class="root"><strong>Цель проекта</strong><p>${esc(T.goal)}</p></div><div class="branches">${T.tasks.map((t,i)=>`<button data-act="tree" data-v="${i}" aria-pressed="${i===state.tree}"><strong>${t.weight} %</strong><span>${t.name}</span>${ic('caret',18)}</button>`).join('')}</div></div>
 <div class="branch-detail"><h3>${t.name}</h3><p>${t.why}</p>
 <div class="actions">${t.actions.map((v,j)=>`<div><div class="actionnum">Мероприятие ${state.tree+1}.${j+1} · ${v.weight} % задачи</div><h3>${v.name}</h3><dl>${[['Показатель',v.indicator],['Единица',v.unit],['Исходное значение',v.baseline],['Цель',v.target],['Срок',v.deadline],['Ответственный',v.owner],['Как проверить',v.source],['Вес в общей цели',`${t.weight} % × ${v.weight} % = ${t.weight*v.weight/100} %`]].map(([l,x])=>`<dt>${l}</dt><dd>${esc(x)}</dd>`).join('')}</dl></div>`).join('')}</div></div>`
}
const treePage=()=>paper(2,'Как перейти от работающих научных установок к поставкам отечественных приборов из Новосибирской области? Проект касается технологического суверенитета России в научном приборостроении.',`<section class="textblock"><h2>Что мешает выпуску</h2><p>${esc(D[2].problem)} ${cite(2,[4,5])}</p></section><h2>Дерево целей и восемь мероприятий</h2><p>Выберите одну из четырёх задач. Под ней откроются два мероприятия с их сроками и показателями.</p><div id="interactive">${treeBody()}</div>
 <section class="textblock"><h2>Почему три прибора</h2><p>${esc(D[2].reason)} ${cite(2,[4,5,6,7])}</p>
 <h2>Как оценить результат</h2><p>Сумма весов четырёх задач равна 100 %. Внутри каждой задачи веса двух мероприятий тоже составляют 100 %. Например, приёмка приборов получает 60 % от задачи весом 35 %, то есть 21 % всей цели. Это проектная оценка значимости.</p><p>${esc(D[2].conclusion)} ${cite(2,[0,1,3,10])}</p></section>`,'Дерево целей. Научные приборы для лабораторий')
const gyears=Array.from({length:13},(_,i)=>2026+i)
const glabel={prep:'Подготовка',active:'Действие',review:'Пересмотр или новый цикл',optional:'По отдельному решению'}
function ganttBody(){
 const a=D[3],g=a.rows[state.gantt]
 return `<div class="g-key">${Object.entries(glabel).map(([k,t])=>`<span><i class="${k}"></i>${t}</span>`).join('')}</div>
 <div class="table-wrap calendar" tabindex="0" aria-label="График по годам, прокрутите вправо для просмотра всего периода"><table><thead><tr><th>Документ</th>${gyears.map(y=>`<th class="${y===2032?'focusyear':''}">${y}</th>`).join('')}</tr></thead><tbody>
 ${a.rows.map((v,i)=>`<tr class="${i===state.gantt?'selrow':''}"><th><button data-act="gantt" data-v="${i}" aria-pressed="${i===state.gantt}">${v.name}</button></th>${gyears.map(y=>{const e=v.events.find(v=>v.start<=y&&v.end>=y);return `<td class="${y===2032?'focusyear':''}">${e?`<button tabindex="-1" data-act="gantt" data-v="${i}" title="${y} · ${esc(e.label)}" aria-label="${y} · ${esc(e.label)}" class="gbar ${e.kind} ${e.start===y?'start':''} ${e.end===y?'end':''}">${({prep:'П',review:'А',optional:'У'})[e.kind]||''}</button>`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="g-detail"><div><h3>${g.name}</h3><p>${esc(g.description)} ${cite(3,g.refs)}</p></div><ol>${g.events.map(v=>`<li><strong>${v.start}${v.end!==v.start?'–'+v.end:''}</strong><span>${esc(v.label)}</span></li>`).join('')}</ol></div>`
}
function documentMatrix(){
 const names=['Долгосрочный прогноз СЭР','Следующий выпуск прогноза СЭР','Стратегия','Бюджетный прогноз','Следующий бюджетный прогноз','Среднесрочный прогноз СЭР','План реализации стратегии','Государственные программы','Схема области','Межрегиональная схема']
 return `<details class="proof"><summary>Подробный график из Excel ${ic('caret')}</summary><p>Строки следующих выпусков показывают, как подготовка нового прогноза совмещается с действием предыдущего. Для трёхлетнего прогноза приведены последние две цифры первого и последнего года.</p>
 <div class="table-wrap calendar matrix"><table><thead><tr><th>Выпуск документа</th>${D[3].matrix[0].map(y=>`<th>${y}</th>`).join('')}</tr></thead><tbody>
 ${D[3].matrix.slice(1).map((cells,i)=>`<tr><th>${names[i]}</th>${cells.map((v,q)=>`<td class="${q===6?'focusyear':''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small">Р — разработка, Д — действие, Д/Р — действие и подготовка следующего выпуска. К — проверка целей, И — итоги, А — актуализация. У/Р и У обозначают подготовку и применение схемы по решению регионов. Римскими цифрами отмечены этапы плана, звёздочкой — проверка перед следующим этапом.</p></details>`
}
const calendarPage=()=>paper(3,'В учебном примере Новосибирская область готовит стратегию в 2026 году. Срок её действия — с 2027 по 2038 год. У документов, на которые она опирается, разные циклы обновления.',`<section><h2>Календарь на 2026–2038 годы</h2><p>Выберите строку, чтобы увидеть основания и сроки. П означает подготовку, А — актуализацию, У — условное событие.</p><div id="interactive">${ganttBody()}</div>${documentMatrix()}</section><div class="textblock"><h2>Что происходит через шесть лет</h2><p>В 2032 году, через шесть лет после начала разработки, готовятся долгосрочные прогнозы на 2033–2044 годы. Для самой стратегии это удобный момент проверить предпосылки. Решение о её корректировке принимается отдельно. ${cite(3,[0,1,6,7,8,11])}</p><p>Среднесрочный прогноз готовят каждый год на следующие три года. В плане реализации стратегии первый этап охватывает 2027–2029 годы, второй — 2030–2032 годы, третий — 2033–2038 годы. ${cite(3,[0,9,10])}</p><p>Межрегиональная схема включена условно. Её разрабатывают, если соседние субъекты приняли согласованные решения. Для схемы с линейным объектом и для областной схемы без таких объектов в примере действуют разные сроки. ${cite(3,[3,4,5])}</p></div>`,'Диаграмма Ганта для документов региона')
const formShort=['ОЭЗ','ТОР','Кластер','Индустриальный парк','Технопарк','Наукоград','ИНТЦ']
function formBody(){
 const t=D[5].rows,sel=state.forms
 return `<div class="compare">${sel.map((j,i)=>{const a=t[j];return `<div>${pick('Форма '+(i+1),t.map((v,n)=>[n,formShort[n]]),j,'f'+i)}<h3>${a.name}</h3><p>${esc(a.definition)}</p><h4>Сколько в России</h4><p>${esc(a.count)}</p><h4>Какие меры доступны</h4><p>${esc(a.tools)}</p><h4>Пример применения</h4><p>${esc(a.example)}</p><p class="small">Источники ${cite(5,a.refs)}</p></div>`}).join('')}</div>`
}
function parkProof(){
 const parks=D[5].parks
 return `<section class="parks"><h2>Почему 69 карточек не означают 69 работающих технопарков</h2><p>В сводном реестре ГИСП от 19 декабря 2026 года вместе учтены промышленные технопарки и технопарки в сфере высоких технологий. Каждая ячейка ниже соответствует одной карточке в порядке выгрузки. ${cite(5,[22])}</p>
 <div class="pkey"><span><i class="live"></i><b>35</b> действуют</span><span><i class="planned"></i><b>33</b> создаются</span><span><i class="unknown"></i><b>1</b> без статуса</span></div>
 <div class="park-grid" aria-label="Статус технопарков по номерам карточек">${parks.map(([n,pg,t])=>`<button aria-label="Карточка ${n}, ${t==='нет'?'статус не указан':t}" title="Карточка ${n}, с. ${pg}" data-act="park" data-v="${n-1}" class="${t==='нет'?'unknown':t==='Действует'?'live':'planned'}" aria-pressed="${n===66}">${n}</button>`).join('')}</div>
 <div class="park-info"><p id="park-status" aria-live="polite">Карточка № 66, с. 131. В поле «Статус парка» нет значения.</p><a class="btn light" href="files/gisp-check.csv" download>${ic('download')} Проверка трёх реестров</a></div>
 <p class="small">В CSV даны номера карточек и страницы в трёх выгрузках ГИСП за одну дату. При обновлении реестра нумерация может измениться. ${cite(5,[20,21,22])}</p></section>`
}
function supportPage(){return paper(5,'В одной форме развития важен статус территории, в другой — условия для размещения производства или кооперация поставщиков. От статуса получателя зависит, какую поддержку он вправе оформить.',`<h2>Сравнение двух форм</h2><p>Выберите две формы из семи. У каждого количества указаны дата и границы учёта.</p><div id="interactive">${formBody()}</div>${parkProof()}<section class="textblock"><h2>Как совместить инструменты в Новосибирской области</h2><p>${esc(D[5].conclusion)} ${cite(5,[8,13,19,29])}</p><p>Одного статуса площадки недостаточно, чтобы предприятие автоматически получило все перечисленные льготы. Перед расчётом необходимо проверить вид деятельности, статус резидента, срок и норму конкретного региона.</p></section><h2>Все семь форм</h2><div class="table-wrap"><table class="forms-all"><thead><tr><th>Форма</th><th>Количество и охват</th><th>Ссылки</th></tr></thead><tbody>${D[5].rows.map((r,j)=>`<tr><th><button data-act="openform" data-v="${j}">${r.name} ${ic('up',17)}</button></th><td>${esc(r.count)}</td><td>${cite(5,r.refs)}</td></tr>`).join('')}</tbody></table></div>`)}
function filesPage(){return `<div class="wrap paper"><h1>Файлы работ</h1><p class="lead">В Excel можно проследить формулы и проверить исходные числа. Схема дерева и сравнительная таблица открываются в Word. Для чтения у каждой работы есть PDF.</p><div class="filelist">${titles.slice(1).map((t,j)=>`<div><a href="${artlink(j+1)}"><span class="ix">${I(j+1)}</span>${t}</a>${downloads(j+1)}</div>`).join('')}</div><a class="btn primary" download href="files/atlas.zip">${ic('download')} Скачать все работы в ZIP</a><section><h2>Исходные данные для проверки</h2><p>В каждой строке есть территория, отрасль, абсолютные суммы, численность населения, две оценки доли и оба рассчитанных коэффициента. Для сравнения регионов СФО взяты десять субъектов одного состава.</p>
 <div class="csv-row">${[2005,2024].map(y=>`<a class="btn light" href="files/rosstat-${y}.csv" download>${ic('download',18)} Росстат, ${y} год</a>`).join('')}<a class="btn light" href="files/gisp-check.csv" download>${ic("download",18)} Реестры ГИСП</a><a class="btn light" href="files/sources.csv" download>${ic("download",18)} Все источники</a></div></section></div>`}
function sourcesPage(){return `<div class="wrap paper"><h1>Источники и методика</h1><p class="lead">У каждой работы своя нумерация ссылок. Цифры за 2005 и 2024 годы относятся к выбранным годам наблюдения. Даты обновления рядов указаны по паспортам ЕМИСС.</p>
 <div class="source-download"><a class="btn light" href="files/sources.csv" download>${ic('download')} Реестр источников в CSV</a><a href="#/regions/54/2024/7">Пример проверки расчёта ${ic('arrow',18)}</a></div><label class="search">${ic('search',23)}<input type="search" placeholder="Например, Росстат или 172-ФЗ" aria-label="Найти источник"></label><p class="small" id="matches" aria-live="polite"></p>
 ${titles.slice(1).map((t,j)=>`<section class="srcblock"><h2><a href="${artlink(j+1)}">${I(j+1)}. ${t} ${ic('arrow',22)}</a></h2>${sourceList(j+1)}</section>`).join('')}
 <section class="textblock"><h2>Карта и оформление</h2><p>Границы десяти регионов упрощены для показа. Источник геометрии — <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© участники OpenStreetMap, ODbL</a>, GIS-Lab, <a href="https://github.com/codeforgermany/click_that_hood/blob/main/public/data/russia.geojson" target="_blank" rel="noopener">Click That ’Hood</a>. <a href="assets/map-license.txt">Лицензия проекта</a>. Значения на карте рассчитаны по данным Росстата.</p><p>Шрифт Google Sans с кириллицей. <a href="assets/OFL.txt">SIL Open Font License</a>. Данные и правовые источники проверены 20 декабря 2026 года.</p></section></div>`}


const showOrder=[4,2,5,3,1]
function deck(slide){
 const id=showOrder[slide-1]
 const [title,sub,visual,tail]=[
 ['Почему у торговли и транспорта разные результаты?','Новосибирская область · 2024 год · Россия = 1',
 `<div class="duo">${[6,7].map(i=>`<div><h2>${i===6?'Торговля и ремонт':'Транспорт и хранение'}</h2>${A[2024].rows['54'].coeff[i].map((v,j)=>`<div class="brow"><span>${j===0?'Кл':'Кдп'}</span><div class="track"><i style="width:${v*55}%"></i><b style="left:55%"></b></div><strong>${num(v,3)}</strong></div>`).join('')}</div>`).join('')}</div>`,
 'Доля торговли в экономике области выше, чем по России, а добавленная стоимость на жителя ниже. У транспорта оба коэффициента выше единицы.'],
 ['Как вывести прибор из лаборатории в серию?','Новосибирская область · Проект на 2027–2030 годы',
 `<div class="slide-goal"><div><strong>3</strong>новых прибора</div>${ic('arrow',50)}<div><strong>2</strong>внешних заказчика или больше</div></div><div class="weight-strip">${D[2].tasks.map((v,j)=>`<div style="flex:${v.weight}">${v.weight} %<small>${['Спрос и бюджет','Производство','Выпуск и приёмка','Сервис'][j]}</small></div>`).join('')}</div>`,
 'К 31 декабря 2030 года два внешних заказчика должны подтвердить приёмку как минимум трёх новых ЭПР-спектрометров на 9 ГГц. Существующие приборы в эту цель не входят.'],
 ['Как довести разработку до серии?','Условный маршрут для Новосибирской области',
 `<div class="flow">${[['Технопарк','Доработка и испытания'],['Кластер','Поставщики компонентов'],['Промышленный парк','Площадка для сборки']].map(([t,q])=>`<div><strong>${t}</strong><span>${q}</span></div>`).join(ic('arrow',34))}</div>`,
 'Технопарк, кластер и промышленный парк можно сочетать в одном проекте. Право на льготы проверяют отдельно для конкретной площадки, вида деятельности и получателя.'],
 ['Какие документы обновляют через шесть лет?','Условная стратегия Новосибирской области · 2027–2038 годы',
 `<div class="flow years">${[[2026,'Разработка'],[2027,'Начало действия'],[2032,'Новый цикл прогнозов'],[2033,'Новый период']].map(([t,q])=>`<div><strong>${t}</strong><span>${q}</span></div>`).join(ic('arrow',25))}</div>`,
 'В 2032 году готовят следующие долгосрочные прогнозы на 2033–2044 годы. Решение о корректировке самой стратегии принимают отдельно.'],
 ['Что меняется при выборе источника?','Цена нефти Urals в 2024 году · долл. за баррель',
 `<div class="flow numbers-show">${[['67,50','Прогноз 2022 года'],['66,60','Минэкономразвития'],['67,85','Банк России']].map(([v,t])=>`<div><strong>${v}</strong><span>${t}</span></div>`).join('')}</div>`,
 'В сравнении с одним и тем же прогнозом отклонение меняет знак. Поэтому для Urals приведены обе оценки, а средняя ошибка рассчитана отдельно по трём темпам прироста.']
 ][slide-1]
 return `<article class="slide"><div class="slide-top"><span>${I(slide)} / 05</span><a href="${artlink(id)}">К работе ${I(id)} ${ic('up',17)}</a><div class="spacer"></div>${themeSwitch}<button class="round" data-act="full" aria-label="Полный экран">${ic('fullscreen',22)}</button><a href="#/" class="round" aria-label="Выйти из защиты">${ic('close',24)}</a></div>
 <div class="slide-inner"><h1>${title}</h1><p class="s-sub">${sub}</p>${visual}<p class="s-tail">${tail}</p></div><div class="slide-foot"><button class="btn light" data-act="slide" data-v="-1" ${slide===1?'disabled':''}>${ic('back')} Назад</button><div class="dots">${showOrder.map((v,i)=>`<a href="#/show/${i+1}" class="${slide===i+1?'on':''}" aria-label="Слайд ${i+1}"></a>`).join('')}</div><button class="btn primary" data-act="slide" data-v="1">${slide===5?'Завершить':'Дальше'} ${ic('arrow')}</button></div></article>`
}
const route=()=>location.hash.replace(/^#\/?/,'').split('/').filter(Boolean)
const valid=(s,a,v)=>a.includes(s)?s:v,clip=(n,max,def=0)=>Number.isInteger(+n)&&+n>=0&&+n<=max?+n:def
function render(){
 let [page='home',p,q,r]=route()
 if(!pages.concat(['show','sources','files']).includes(page))page='home'
 const show=page==='show'
 document.body.classList.toggle('show',show)
 if(!show&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 if(!show)shared(page)
 if(page==='regions'){
  state.yearNote='';state.reg=valid(p,A.keys.slice(1),'54');state.year=valid(+q,[2005,2024],2024)
  state.ind=clip(r,A[state.year].labels.length-1,7)
 }
 if(page==='tree')state.tree=clip(p,3)
 if(page==='support'){state.forms=[clip(p,6,3),clip(q,6,4)];if(state.forms[0]===state.forms[1])state.forms[1]=(state.forms[0]+1)%7}
 if(page==='forecast')state.fy=valid(+p,[2014,2024],2024)
 if(page==='calendar')state.gantt=clip(p,7)
 if(page==='show')state.slide=clip(p,5,1)||1
 if(page==='home'&&p){state.home=valid(p,A.keys.slice(2),'54');state.hy=valid(+q,[2005,2024],2024)}
 const renders={home,forecast:forecastPage,tree:treePage,regions:regionPage,calendar:calendarPage,support:supportPage,show:()=>deck(state.slide),sources:sourcesPage,files:filesPage}
 m.innerHTML=renders[page]()
 window.syncTheme()
 document.title=({show:'Защита · '+state.slide+'/5',files:'Файлы работ',sources:'Источники',home:'Как развивается регион'}[page]||titles[pages.indexOf(page)])+' · Атлас Сибири'
 window.scrollTo(0,0);m.focus({preventScroll:true})
}
function replaceRoute(path){
 try{history.replaceState(null,'','#/'+path)}catch(e){if(location.hash!=='#/'+path)location.hash='/'+path}
}
function selectAction(act,v,el){
 const wasKeyboard=el&&el.matches(':focus-visible'),scroll=$('.calendar')?.scrollLeft||0
 let container=$('#interactive'),fn,hash,focusSelector=`[data-act="${act}"][data-v="${v}"],[data-pick="${act}"]`
 switch(act){
 case 'hy':case 'map':
  if(act==='hy')state.hy=+v;else state.home=v
  container=$('.map-panel');fn=mapView;hash='home/'+state.home+'/'+state.hy
  if(act==='map')focusSelector='[data-pick="map"]'
  break
 case 'fy':state.fy=+v;fn=forecastBody;hash='forecast/'+v;break
 case 'reg':case 'year':case 'ind':case 'row':
  if(act==='reg')state.reg=v
  else if(act==='year'){
   if(state.year!==+v){const match=A.groups.find(g=>state.year===2005?g[1].includes(state.ind):g[2]===state.ind)
    const was=A[state.year].labels[state.ind],near=state.year===2024?{3:4,4:4,7:8,9:8,10:9,11:10,12:10,13:10,17:14,18:14}:{4:3,8:7,9:10,10:11,14:18}
    state.year=+v;state.ind=match?(state.year===2005?match[1][0]:match[2]):(near[state.ind]??0)
    state.yearNote=match&&match[1].length===1?'':match?'В 2005 году сельское хозяйство и рыболовство учитывались раздельно. Для сравнения ниже они объединены.':'Классификатор изменился. Вместо раздела «'+was+'» открыт близкий по смыслу раздел «'+A[state.year].labels[state.ind]+'». Их значения напрямую несопоставимы.'}
  }else{state.ind=+v;state.yearNote=''}
  fn=regionBody;hash='regions/'+state.reg+'/'+state.year+'/'+state.ind;break
 case 'tree':state.tree=+v;fn=treeBody;hash='tree/'+v;break
 case 'gantt':state.gantt=+v;fn=ganttBody;hash='calendar/'+v;break
 case 'park':{
 const [n,pg,t]=D[5].parks[+v]
 document.querySelectorAll('.park-grid button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))
 $('#park-status').textContent=`Карточка № ${n}, с. ${pg}. ${t==='нет'?'В поле «Статус парка» нет значения.':t==='Действует'?'Парк действует.':'Парк создаётся.'}`
 return}
 case 'openform':case 'f0':case 'f1':{
  const side=act==='f1'?1:0
  if(state.forms[1-side]===+v)state.forms[1-side]=state.forms[side]
  state.forms[side]=+v;fn=formBody;hash='support/'+state.forms.join('/');break}
 case 'sources':{const t=$('.paper > details.refs');if(t){t.open=true;t.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});t.querySelector('summary').focus({preventScroll:true})}return}
 case 'theme':window.toggleTheme();return
 case 'menu':{const menu=$('#mobile-menu');menu.hidden=!menu.hidden;el.setAttribute('aria-expanded',!menu.hidden);el.innerHTML=ic(menu.hidden?'menu':'close');return}
 case 'slide':goSlide(+v);return
 case 'full':
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  else if(document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>toast('Для полного экрана нажмите F11.'))
  else toast('На этом устройстве полный экран включается в меню браузера.')
  return
 default:return
 }
 if(container&&fn){container.innerHTML=fn();replaceRoute(hash)
  if(act==='gantt')$('.calendar').scrollLeft=scroll
  if(act==='row'||act==='openform'){container.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});container.querySelector('select')?.focus({preventScroll:true})}
  else if(wasKeyboard)container.querySelector(focusSelector)?.focus({preventScroll:true})
 }
}
function goSlide(step){const n=state.slide+step;if(n<1)return;location.hash=n>5?'/':'/show/'+n}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function toast(t){const s=$('#status');s.textContent=t;setTimeout(()=>s.textContent='',3600)}
document.addEventListener('change',e=>{const el=e.target.closest('select[data-pick]');if(el)selectAction(el.dataset.pick,el.value,el)})
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(el){selectAction(el.dataset.act,el.dataset.v,el);return}
 const row=e.target.closest('tr[data-row]');if(row)selectAction('row',row.dataset.row,row)
})
document.addEventListener('input',e=>{
 if(!e.target.matches('.search input'))return
 let count=0,t=e.target.value.toLocaleLowerCase('ru-RU').replaceAll('ё','е').replace(/[‐–‑—]/g,'-').trim()
 document.querySelectorAll('.srcblock').forEach(section=>{let n=0;section.querySelectorAll('li').forEach(li=>{
  const ok=li.dataset.filter.replaceAll('ё','е').replace(/[‐–‑—]/g,'-').includes(t);li.hidden=!ok;if(ok)n++})
  count+=n;section.hidden=n===0})
 $('#matches').textContent=!t?'':count?'Найдено ссылок — '+count:'Совпадений нет. Попробуйте название ведомства или номер закона.'
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#mobile-menu')&&!$('#mobile-menu').hidden){$('[data-act="menu"]').click();$('[data-act="menu"]').focus();return}
 if(!document.body.classList.contains('show'))return
 if(e.key==='Escape'){location.hash='/';return}
 if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '&&!e.target.closest('button,a')){e.preventDefault();goSlide(1)}
 if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();goSlide(-1)}
})
addEventListener('hashchange',render);render()


document.addEventListener('pointermove',ev=>{
 const t=ev.target.closest('.area'),tip=$('.geo-tip')
 if(!tip)return
 if(!t||ev.pointerType==='touch'){tip.hidden=true;return}
 const k=t.dataset.v,n=A[state.hy].rows[k].joint.length,b=$('.carto').getBoundingClientRect()
 tip.textContent=nm(k)+' · '+n+' '+gt(n);tip.hidden=false
 tip.style.left=Math.max(9,Math.min(ev.clientX-b.left+12,b.width-tip.offsetWidth-9))+'px'
 tip.style.top=Math.max(10,ev.clientY-b.top-tip.offsetHeight-11)+'px'
})

