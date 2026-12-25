'use strict';
const $=q=>document.querySelector(q),D=window.works,A=D[4],m=$('main'),mast=$('#mast'),foot=$('#foot')
const titles=['','Точность прогноза развития России','Дерево целей','Диаграмма Ганта','Специализация регионов СФО','Формы регионального развития']
const pages=['home','forecast','tree','calendar','regions','support']
const hints=['','Прогноз и факт по пяти показателям за 2014 и 2024 годы','Как наладить выпуск спектрометров в регионе','Когда разрабатывать и обновлять документы региона','Десять регионов в 2005 и 2024 годах','Семь форм, льготы и примеры из Новосибирской области']
const icons={homeUp:'M12 20V4m-7 7 7-7 7 7',list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',check:'m4 12 5 5L20 6',help:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 16v.2M9.6 9a2.45 2.45 0 1 1 4.1 2.3c-.9.69-1.7.95-1.7 2',data:'M3 4h18v16H3ZM3 10h18M10 10v10M3 15h18',down:'M12 5v14m-6-6 6 6 6-6',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',moon:'M20 14.1A8 8 0 0 1 9.9 4 8.45 8.45 0 1 0 20 14.1Z',arrow:'M5 12h14m-6-6 6 6-6 6',back:'M19 12H5m6-6-6 6 6 6',up:'M5 19 19 5M6 5h13v13',caret:'m6 9 6 6 6-6',play:'M6 4.5a1 1 0 0 1 1.5-.85l13 7.5a1 1 0 0 1 0 1.7l-13 7.5a1 1 0 0 1-1.5-.85Z',close:'M5 5l14 14M19 5 5 19',download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',fullscreen:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',doc:'M6 3h8l5 5v13H5V3h1m8 0v6h5M9 13h6m-6 4h4',link:'M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2M7 10l-2 2a5 5 0 0 0 7 7l2-2',book:'M12 6C9 3 6 3 2 4v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',search:'M18 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 6 5 5',menu:'M3 6h18M3 12h18M3 18h18',print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6Z'}
const ic=(k,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const num=(v,n=2)=>Number(v).toLocaleString('ru-RU',{minimumFractionDigits:n,maximumFractionDigits:n}).replace('-', '−')
const signed=(v,n=2)=>(v>0?'+':'')+num(v,n),I=i=>String(i).padStart(2,'0'),letter=i=>String.fromCharCode(i+65),base=(t,id)=>t?.[id]??null
const nm=k=>A.names[A.keys.indexOf(k)],nameReg=k=>k==='SF'?'Сибирский федеральный округ':nm(k)
const link=(v,label)=>`<a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" title="${esc(v.label)}">${esc(label||v.label)}${ic('up',15)}</a>`
const pathExt=i=>[1,3,4].includes(i)?'xlsx':'docx'
const dl=(i,ext=pathExt(i),compact=false)=>`<a download="${I(i)}_${titles[i].replaceAll(' ','_')}.${ext}" href="files/${I(i)}.${ext}" class="btn ${ext==='pdf'?'subtle':'light'}" aria-label="Скачать «${titles[i]}» в формате ${ext==='xlsx'?'Excel (XLSX)':ext==='docx'?'Word (DOCX)':'PDF'}">${ic('download',17)}Скачать ${ext==='docx'?'Word':ext==='xlsx'?'Excel':'PDF'}</a>`
const downloads=i=>`<div class="downloads">${dl(i,undefined,true)}${dl(i,'pdf',true)}</div>`
const cite=(i,ids)=>`<span class="citations">${ids.map(j=>D[i].sources[j]?citeHint(i,j):'').join(' ')}</span>`
const opts=(items,val)=>items.map(([v,t])=>`<option value="${v}" ${''+v===''+val?'selected':''}>${esc(t)}</option>`).join('')
const pick=(label,items,current,act,cls='')=>`<label class="picker ${cls}"><span>${label}</span><select data-pick="${act}" aria-label="${label}">${opts(items,current)}</select>${ic('caret',18)}</label>`
const seg=(labels,current,act,aria='Выбор года')=>`<div role="group" class="seg" aria-label="${aria}">${labels.map(([key,label])=>`<button data-act="${act}" data-v="${key}" aria-pressed="${''+key===''+current}">${label}</button>`).join('')}</div>`
const years=[[2005,'2005'],[2024,'2024']]
const artlink=(i)=>'#/'+pages[i]
const pickerRegs=A.keys.slice(1).map(k=>[k,nameReg(k)])
const fullLogo=`<a class="brand" href="#/" aria-label="Атлас Сибири, на главную"><img src="assets/atlas.svg" alt="" width="40" height="40">Атлас Сибири</a>`
const themeSwitch=`<button class="round theme-switch" data-act="theme" data-theme-label aria-label="Сменить тему"><span>${ic('sun',23)}</span><span>${ic('moon',23)}</span></button>`
const authors=['Алексеенко Илья Игоревич','Фурсов Андрей Анатольевич']
const credits=(cls,heading='Выполнили')=>`<div class="credits ${cls}"><span class="credit-title">${heading}</span><span class="credit-name">${authors[0]}</span><span class="credit-name">${authors[1]}</span></div>`
function shared(page){
 const nav=`<a class="navlink ${(page==='home'||pages.includes(page))?'here':''}" href="#/">Работы</a><a class="navlink ${page==='presentations'?'here':''}" href="#/presentations">Презентации</a><a class="navlink ${page==='sources'?'here':''}" href="#/sources">Источники</a><a class="navlink ${page==='files'?'here':''}" href="#/files">Файлы</a>`
 mast.innerHTML=`<div class="wrap top">${fullLogo}<nav aria-label="Основное меню">${nav}</nav><button class="site-search" title="Поиск по сайту (Ctrl + K)" data-ui="search" aria-label="Поиск по сайту" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k">${ic('search',20)}<span>Поиск</span><kbd>Ctrl K</kbd></button>${themeSwitch}<a class="btn primary" aria-label="К семинару" href="#/seminar">${ic('book',17)}<span class="long">К семинару</span><span class="short">Семинар</span></a><button data-act="menu" class="round mobile" aria-label="Меню" aria-expanded="false" aria-controls="mobile-menu">${ic('menu')}</button></div><div id="mobile-menu" hidden>${nav}</div>`
 foot.innerHTML=`<div class="wrap foot"><div>${['home','sources','seminar'].includes(page)?credits('end-credits','Авторы'):''}СИУ РАНХиГС · Новосибирск, 2026</div><div>Программно-целевой подход<br>в управлении регионом</div><a href="#/sources">Данные и методика ${ic('arrow',17)}</a></div>`
}
const host=url=>new URL(url).hostname.replace(/^www\./,'').replace('xn--80acudsbkfjdz2czc.xn--p1ai','научныйприбор.рф').replace('xn--90ab5f.xn--p1ai','вэб.рф')
const sourceList=i=>explainSources(i)
const sourceEnd=i=>`<details class="refs" id="work-sources"><summary>Источники работы <span>${D[i].sources.length}</span>${ic('caret')}</summary>${sourceList(i)}</details><div class="after"><a href="#/">${ic('back')} Все работы</a>${downloads(i)}${i<5?`<a href="${artlink(i+1)}">${titles[i+1]} ${ic('arrow')}</a>`:'<a href="#/seminar">К семинару '+ic('arrow')+'</a>'}</div>`
const paper=(i,body,title=titles[i])=>`<article class="wrap paper assignment-page" data-work="${i}"><div class="crumb"><a href="#/">${ic('back',17)} Все работы</a><span> / </span>Задание ${I(i)}<div class="spacer"></div><button class="see-sources" data-act="sources">${ic("book",18)} Источники (${D[i].sources.length})</button>${downloads(i)}</div><h1>${title}</h1>${credits('work-credits')}${readingHead(i)}${body}${sourceEnd(i)}</article>`
// Сначала объясняем ответ, затем даём возможность повторить расчёт.
const briefs=[null,
 {task:'Сопоставить прогноз Минэкономразвития с фактом за 2014 и 2024 годы по пяти показателям.',answer:'В 2014 году прогноз роста оказался точнее. Средняя абсолютная ошибка по темпам роста ВВП, промышленности и сельского хозяйства составила 1,57 процентного пункта против 3,40 в 2024 году.',read:'Прогноз и факт',proof:'Проверить ошибку',seen:'forecast-check',print:3},
 {task:'Обосновать проблему технологического суверенитета на примере Новосибирской области и разложить цель на задачи и мероприятия.',answer:'Предлагаем к концу 2030 года изготовить в области минимум три новых спектрометра, передать их хотя бы двум внешним заказчикам и провести первое обслуживание каждого прибора.',read:'Схема и веса',proof:'Проверить результат',seen:'acceptance',print:2},
 {task:'Показать, в каком порядке регион разрабатывает документы и когда их нужно обновлять.',answer:'По условию стратегия действует с 2027 года. Документы для неё готовят в 2026-м. Через шесть лет, в 2032 году, наступает срок подготовки следующих долгосрочных прогнозов.',read:'Открыть график',proof:'Почему 2032 год',seen:'calendar-check',print:2},
 {task:'Определить специализацию округа и десяти регионов по двум коэффициентам за 2024 год. Сравнить с 2005 годом.',answer:'По формуле с занятия в 2024 году выделяются образование, энергетика и строительство. При сравнении по сумме ВРП регионов оба порога проходят образование и энергетика. Разницу объясняет российская база расчёта.',read:'Посмотреть расчёт',proof:'Сравнить годы',seen:'changes',print:4},
 {task:'Сравнить формы развития регионов, число объектов, условия поддержки и конкретные налоговые льготы.',answer:'На примере семи форм видно, как разделить работу. В технопарке можно испытать прибор, у участников кластера заказать детали, а в промышленном парке разместить сборку.',read:'Сравнить формы',proof:'Пример по области',seen:'local-parks',print:3}]
function readingHead(i){
 const t=briefs[i]
 return `<div class="summary-pair"><p class="assignment"><b>Задание</b>${t.task}</p><p class="answer"><b>Короткий ответ</b>${t.answer}</p></div>
 <nav class="reading-nav" aria-label="Разделы работы ${i}">
 <details class="work-menu"><summary aria-label="Сменить работу. Работа ${i}" title="Перейти к другой работе">${ic('list',19)}<span>Работа ${I(i)}</span>${ic('caret',16)}</summary>
 <div class="work-pop">${titles.slice(1).map((t,j)=>`<a href="${artlink(j+1)}" ${j+1===i?'aria-current="page"':''}><span>${I(j+1)}</span>${t}${j+1===i?ic('check',18):''}</a>`).join('')}<a href="#/">${ic('back',17)} Все работы</a></div></details>
 <button data-jump="interactive">${['','Прогноз и факт','Схема и веса','График','Расчёт','Сравнение'][i]}</button>
 <button data-jump="${t.seen}">${['','Проверка ошибки','Проверка цели','Почему 2032 год','Сравнение лет','Пример НСО'][i]}</button>
 ${i===4?`<button data-jump="national">Формула с занятия</button>`:''}${i===5?`<button data-jump="park-limit">Субсидия</button>`:''}
 <button data-jump="work-sources">Источники</button><div class="nav-space"></div>
 <a class="seminar-link" href="#/presentations/${i}/1">${ic('play',15)} Слайды</a><a class="seminar-link" href="#/seminar/${i}">Вопросы (${D[i].questions.length})</a>
 <a href="files/${I(i)}.pdf#page=${t.print}" class="read-pdf" target="_blank" rel="noopener">Открыть PDF ${ic('up',17)}</a>
 <i class="read-progress" aria-hidden="true"></i></nav>`
}
const atPage=(i,j,pg,label)=>link({...D[i].sources[j],url:D[i].sources[j].url.split('#')[0]+'#page='+pg},label)
const docType=u=>u.includes('/gisip/reg_')||/\.pdf(?:$|[#?])|\/file\/pdf|sozd\.duma\.gov\.ru\/download/.test(u)&&!D[1].sources.slice(15,17).some(v=>v.url===u)?'Документ':/\.xlsx?|\.rtf|sozd\.duma\.gov\.ru\/download/.test(u)?'Скачать файл':/fedstat\.ru/.test(u)?'Таблица ЕМИСС':/\/api\/Documents/.test(u)?'Выгрузка с портала':'Перейти к источнику'
function detailsFor(i,j){
 if(i===4&&D[i].sources[j]?.loc)return D[i].sources[j].loc
 if(i===1)return D[1].locations[j]||''
 return ({
 '2-3':'Откройте страницу 20 файла. В ней объяснено, что означает национальный контроль над технологиями.',
 '2-4':'На странице 23 файла приведены предел субсидии и правило софинансирования. На страницах 44–45 показано, на что можно потратить деньги.',
 '2-6':'Открывается каталог лаборатории с тремя установками. Печатный источник — тезисы конференции, с. 55–56, номер издания 978-5-91845-123-6. В публикации 5 отдельно названы два действующих прибора.',
 '2-12':'На странице института найдите раздел «Широкополосный импульсный ЭПР-спектрометр».',
 '3-1':'Статья 11, часть 4 — документы субъекта РФ. Статьи 32–38 — назначение и порядок подготовки.',
 '3-2':'Пункт 2. Срок и периодичность бюджетного прогноза субъекта РФ.',
 '3-3':'Пункт 1. Утверждение государственных программ субъекта РФ.',
 '3-4':'Часть 7 статьи 9. Найдите общий срок внесения изменений и исключения из него.',
 '3-7':'Статья 5, часть 5. Проверьте, на каком этапе проект стратегии поступает в Законодательное собрание области.',
 '3-8':'Пункты 2–6 и 9–11 порядка разработки прогноза. Уточнения даны в актах под номерами 17 и 20.',
 '3-9':'Пункт 12 — направление проекта стратегии. Пункты 21–23 — порядок корректировки.',
 '3-10':'Пункты 2–6, 11, 14–15. Для проверки конкретного цикла откройте также документы 26 и 15.',
 '3-11':'Пункты 17, 18, 21, 26–28. Посмотрите, когда корректировка плана требует нового решения.',
 '3-12':'Пункт 1 и подпункт 2 пункта 3. Сопоставьте с постановлением № 257-п под номером 27.',
 '3-13':'Пункт 5 и приложение, пункты 32–33, 42, 44, 50, 52. Отдельно проверьте срок экспертизы по пункту 42.',
 '3-15':'Пример утверждения прогноза. Пункт 1 устанавливает горизонт на 2027–2029 годы.',
 '3-16':'Рекомендация 2, с. 27. Здесь обоснована последовательность взаимозависимых работ.',
 '3-17':'Подпункт «в» подпункта 2 пункта 1. Изменения в порядке подготовки долгосрочного прогноза.',
 '3-18':'Пункт 1. Поправки к порядку, утверждённому постановлением № 420-п.',
 '3-19':'Подпункты 2–4 пункта 1 и пункт 2. Сравните с порядками разработки стратегии и плана.',
 '3-20':'Подпункт 4 пункта 1 и подпункт 2 пункта 2. Поправки к порядкам прогнозирования.',
 '3-21':'Пункты 1–3. Учтите эти изменения при чтении постановления № 420-п.',
 '3-23':'Пункт 1. Для исходного прогноза проверьте начальный и конечный годы, затем сравните с документом 25.',
 '3-25':'Этим актом прогноз на 2022–2036 годы изменили в 2024 году. Конечный год сохранился.',
 '3-26':'Подготовка среднесрочного прогноза. Сопоставьте апрельское решение с октябрьским распоряжением № 519-рп.',
 '3-27':'Приложение 1, пункты 2–3. Поправки приведены в документах 12 и 28.',
 '3-29':'Пункты 4–6, 10 и 12–16 о согласовании проекта. Для срока учитывайте изменения из документа 30.',
 '3-30':'Пункт 1. Общий срок рассмотрения проекта стратегии после изменения правил составляет до трёх месяцев.',
 '3-14':'Региональная стратегия до 2030 года. Условный горизонт в работе — 2027–2038 годы.',
 '3-28':'В приложении к постановлению показаны плановые расходы на национальные проекты.',
 '4-1':'Пример для транспорта в Новосибирской области. Выберите 2024 год, текущие основные цены и раздел H. Единица измерения — тысяча рублей.',
 '4-2':'Нужна среднегодовая численность всего постоянного населения. Не выбирайте значение на 1 января.',
 '4-5':'Для расчёта за 2005 год выберите текущие цены. Для сравнения сельского хозяйства сложите разделы A и B.',
 '4-8':'На листе «2.2024» в строке 88 найдите столбец I для торговли и J для транспорта. Сравните со строкой 7.',
 '4-11':'ВРП на жителя округа за 2005 год — ячейка I77 листа «3». Для 2024 года — ячейка J77 листа «4».',
 '4-3':'Для сверки выберите отрасль и территорию за 2024 год. Доли округлены до десятых долей процента.',
 '4-4':'Сравните со значением, полученным при делении ВРП в рублях на среднегодовую численность жителей.',
 '4-6':'Проверьте структуру за 2005 год. Для сопоставления с 2024 годом учитывайте переход к ОКВЭД 2.',
 '4-7':'Выберите ВРП на жителя за 2005 год. Дополнительная сверка приведена в таблице 11.',
 '4-12':'В определении коэффициента локализации сравниваются две отраслевые доли.',
 '4-13':'На с. 13 приведены коэффициенты локализации и душевого производства. В этой работе для отраслей использована добавленная стоимость.',
 '5-8':'Приложение 18. Пункт 5 задаёт требования к территории, пункт 11 — пределы по площади и затратам. В пункте 12 перечислены учитываемые налоги и пошлины.',
 '5-9':'Пункт 3. Проверьте оба порога первого года для резидента ТОР «Линево» — объём вложений и число новых постоянных рабочих мест.',
 '5-14':'Раздел «Назначение». В решении от 30 декабря 2025 года № 22-68641-00035-Р размер возмещения приведён на с. 9.',
 '5-24':'Раздел «Назначение». Для проекта с сетями и зданием применяется специальное правило из подпункта «а» пункта 11 приложения 18 к госпрограмме.',
 '5-32':'Сверьте переходные положения закона с датой получения статуса резидента. Условия предусмотрены в статье 56.1 Налогового кодекса.',
 '5-21':'Карточка 52 перечисляет регионы и участников кластера. Последняя карточка в выгрузке от 20 декабря — 153, с. 390.',
 '5-22':'Выгрузка за 20 декабря заканчивается карточкой 120 на с. 170. Пример по области — с. 20, 88, 96, 105.',
 '5-23':'С. 131 — карточка 66 без указанного статуса. Последняя запись — 69, с. 138.',
 '5-28':'Портал выдаёт перечень в машиночитаемом формате. Для чтения откройте нужное постановление из списка ниже.'
 })[i+'-'+(j+1)]||''
}
function citeHint(i,j){
 const v=D[i].sources[j],ex=detailsFor(i,j)
 return `<a href="${esc(v.url)}" data-note="${i}-${j}" target="_blank" rel="noopener noreferrer" aria-label="Источник ${j+1}. ${esc(v.label)}. ${esc(ex)}">[${j+1}]</a>`
}
function moreSource(i,j){
 const key=i+'-'+(j+1)
 if(key==='2-6')return `<div class="extra-link">${link(D[2].sources[11],'Сведения института о разработке')} ${link(D[2].sources[12],'Страница конференции')}</div>`
 if(key==='5-8')return `<div class="extra-link">${link(rule328,'Открыть текст пункта 11 с расчётом для сетей и здания')}</div>`
 if(key==='5-14')return `<div class="extra-link">${link({label:'Минпромторг России. Решение № 22-68641-00035-Р',url:'https://gisp.gov.ru/nmp/upload/docs/7a77fd3958efbfbd27f38acaa052eb04363e999039521ee14c9492067b8b8a73.pdf#page=9'},'Решение о субсидии, с. 9')}<a href="files/05.pdf#page=6" target="_blank" rel="noopener">Пример расчёта в работе, с. 6 ${ic('up',16)}</a></div>`
 if(key==='5-24')return `<div class="extra-link">${link(rule328,'Условия, установленные постановлением № 328')}<a href="files/05.pdf#page=7" target="_blank" rel="noopener">Пример расчёта в работе, с. 7 ${ic('up',16)}</a></div>`
 if(key==='5-28')return `<div class="extra-link"><a href="#/support/6/0/acts">Открыть 13 постановлений по отдельности ${ic('arrow',16)}</a></div>`
 if(i===5&&[20,21,22].includes(j))return `<div class="extra-link"><a href="files/gisp-check.csv" download>Скачать номера карточек и страницы реестров от 19 декабря ${ic('download',16)}</a></div>`
 return ''
}
function explainSources(i){
 return `<ol class="sources">${D[i].sources.map((v,j)=>{
 const det=detailsFor(i,j)
 return `<li id="ref-${i}-${j+1}" data-filter="${esc((v.label+' '+v.url+' '+host(v.url)+' '+det).toLocaleLowerCase('ru-RU'))}"><span>${I(j+1)}</span><div>${link(v)}${det?`<p class="locator">${esc(det)}</p>`:''}<small class="origin">${esc(host(v.url))} · ${docType(v.url)}</small>${moreSource(i,j)}</div></li>`
 }).join('')}</ol>`
}
function forecastCheck(y,r){
 const errors=r.slice(0,3).map(t=>Math.abs(t.forecast-t.fact)),total=errors.reduce((a,b)=>a+b,0)
 const biggest=errors.indexOf(Math.max(...errors)),top=['ВВП','промышленность','сельское хозяйство'][biggest]
 return `<section id="forecast-check" class="inspect"><h2>Что сильнее всего повлияло на ошибку</h2>
 <p>${num(100*errors[biggest]/total,1)} % суммы абсолютных отклонений за ${y} год приходится на ${top}. Для сравнения взяты три темпа роста. У курса и цены нефти другие единицы измерения.</p>
 <div class="error-strip" aria-hidden="true">${errors.map(v=>`<i style="flex:${v}"></i>`).join('')}</div>
 <div class="error-key">${errors.map((e,j)=>`<div><b>${['ВВП','Промышленность','Сельское хозяйство'][j]}</b><span>${num(e,1)} п. п. · ${num(100*e/total,1)} %</span></div>`).join('')}</div>
 <p>Если исключить сельское хозяйство, средняя ошибка составит (${num(errors[0],1)} + ${num(errors[1],1)}) / 2 = ${num((errors[0]+errors[1])/2)} п. п. за ${y} год. По двум оставшимся показателям прогноз на 2014 год тоже точнее. ${cite(1,y===2024?[1,3,4,20]:[0,3,4,19])}</p>
 <details class="proof"><summary>Какие значения уточнил Росстат ${ic('caret')}</summary>
 <p>В докладе за январь–декабрь 2025 года для промышленности за 2024 год стоял индекс 105,1 %. В годовой таблице от 17 ноября 2026 года после перехода к весам 2023 года указано 104,6 %. Для расчёта мы взяли уточнённый прирост 4,6 %. ${cite(1,[5,20])}</p><p>При прогнозе 2,6 % отклонение уменьшилось с 2,5 до 2,0 процентного пункта. Средняя ошибка по трём показателям снизилась с 3,57 до 3,40 п. п.</p>
 <div class="evidence">${atPage(1,5,6,'Ранний выпуск, с. 6')}${link(D[1].sources[20],'Уточнённая таблица, лист «1», G5')}</div></details></section>`
}
function finance(){
 return `<section class="textblock"><h2>Как проверить, хватит ли денег</h2>
 <p>По правилам Новосибирской области 2026 года для первой категории заявителей верхняя граница субсидии на один год — 1,5 млн рублей. Допустим, заявителю одобрили всю сумму. Тогда ему нужно обеспечить как минимум столько же своих или привлечённых средств. ${cite(2,[3])}</p>
 <div class="funds"><div><strong>1,5 млн ₽</strong>Субсидия за год</div><span>+</span><div><strong>1,5 млн ₽</strong>Минимальный вклад заявителя</div></div>
 <p>В этом примере нужно подтвердить минимум 3 млн рублей. Внутри доли заявителя как минимум 300 тысяч рублей пойдёт на исследования или разработки научного учреждения либо вуза. Прибавлять эти деньги ещё раз нельзя. Стоимость партии определит смета.</p>
 <div class="evidence">${atPage(2,3,23,'Размер субсидии, пункты 39–40')}${atPage(2,3,45,'Участие научной организации, приложение 2')}</div></section>`
}
const workPage=(i,page,label)=>`<a href="files/${I(i)}.pdf#page=${page}" target="_blank" rel="noopener">${esc(label)} ${ic('up',17)}</a>`
const acceptanceCases=[
 ['Один получатель','Все три прибора обслужены, но их приняла одна организация.','1 ИНН','Цель не достигнута. Даже если приборы установили в разных филиалах, у организации один ИНН. Нужен второй внешний заказчик.'],
 ['Повторный акт','В трёх актах указаны два разных заводских номера.','2 из 3','Цель не достигнута. Повторный акт относится к тому же прибору. Если получателей уже двое, остаётся передать и обслужить ещё один экземпляр.'],
 ['Не хватает акта','Два заказчика приняли три прибора. Обслужены два.','66,7 %','Цель не достигнута. Охват сервисом равен 2 / 3 × 100 %. Третий прибор тоже должен пройти обслуживание. Нужен акт с его заводским номером.'],
 ['Вся партия','Три новых номера, два внешних заказчика и три акта обслуживания.','100 %','Цель достигнута. Сверяем номера в протоколах испытаний, актах приёмки и сервисных актах. По каждому из трёх принятых приборов есть документ о первом обслуживании в срок.'],
 ['Четвёртый прибор','Два заказчика приняли четыре прибора. Обслужены три.','75 %','Цель не достигнута. В расчёт входят все принятые приборы. Три акта из четырёх дают 3 / 4 × 100 % = 75 %. Обслужить нужно и четвёртый прибор.'],
 ['Нет приёмки','Ни один прибор ещё не принят заказчиком.','0 шт.','Цель не достигнута. Рассчитать охват обслуживанием пока нельзя. В знаменателе должно стоять число принятых приборов, а оно равно нулю.']]
function scenario(n=0){
 const a=acceptanceCases[n]
 return `<div class="case-pick">${acceptanceCases.map((c,j)=>`<button data-case="${j}" aria-pressed="${j===n}">${c[0]}</button>`).join('')}</div><div class="case-answer" aria-live="polite"><strong>${a[2]}</strong><div><h3>${a[1]}</h3><p>${a[3]}</p></div></div>`
}
function calendarCheck(){
 return `<section class="textblock" id="calendar-check"><h2>Почему именно 2032 год</h2>
 <p>Отсчёт ведём с начала разработки. Первый комплект готовят в 2026 году, второй — спустя шесть лет, в 2032-м. Стратегия начинает действовать годом позже разработки, поэтому отсчёт от 2027 года сдвинул бы подготовку на год.</p>
 <div class="dates-line"><span><strong>2026</strong>Разработка</span><i>+ 6 лет</i><span><strong>2032</strong>Новый прогноз</span></div>
 <p>В самом регионе уже был случай, когда долгосрочный прогноз уточнили до очередного полного цикла. Прогноз на 2022–2036 годы утвердили 29 декабря 2021 года. 6 августа 2024 года в него внесли изменения. ${cite(3,[22,24])}</p>
 <div class="evidence">${link(D[3].sources[22],'Прогноз № 564-п')}${link(D[3].sources[24],'Поправки № 371-п')}</div>
 <details class="proof"><summary>Как связан бюджет с прогнозом ${ic('caret')}</summary>
 <p>В областном бюджетном прогнозе на национальные проекты предусмотрено 22,98 млрд рублей на 2026 год, 25,65 млрд на 2027-й и 26,25 млрд на 2028-й. Между первым и последним годом плановая сумма увеличивается на 3,27 млрд рублей. Это план, фактическое исполнение предстоит проверить по отчётам о бюджете. ${cite(3,[27])}</p></details></section>`
}
function crosscheck(y,k,i){
 const n=A.check[k],r=A[y].rows[k],ru=A[y].rows.RU,rel=(r.grp/r.pop)/(ru.grp/ru.pop),threshold=Math.max(1,1/rel)
 const column=letter(i+2+(i>=12?2:0)),flat=letter(y===2024?9:8)+n.pcRow
 return `<details class="proof check-ratio"><summary>Почему два показателя могут расходиться ${ic('caret')}</summary>
 <p>Первый показатель, Кл, сравнивает доли отрасли. Второй, Кдп, сравнивает добавленную стоимость на жителя. Оба рассчитаны по одним и тем же отраслевым данным. Связывает их ВРП на жителя. ${cite(4,[11,12])}</p>
 <div class="formula">Кдп = Кл × отношение ВРП на жителя к среднему по России<strong>${precise(r.coeff[i][0])} × ${num(rel,4)} ≈ ${precise(r.coeff[i][1])}</strong></div>
 <p>${nameReg(k)}, ${y} год. На одного жителя приходится ${num(rel*100,1)} % среднего ВРП по России. Поэтому для превышения обоих порогов Кл должен быть больше ${threshold===1?'1':'примерно '+num(threshold,4)}. Сравнение проведено до округления.</p>
 <div class="evidence">${link(D[4].sources[12],'Методика РАНХиГС, с. 13')}${link(D[4].sources[10],`Росстат, лист «${y===2024?'4':'3'}», ${flat}`)}${y===2024?link(D[4].sources[7],`ВДС отрасли, «2.2024», ${column}${n.federalRow}`):''}</div></details>`
}
function localParks(){
 const list=[['«Новосиб»','Новосибирск, ул. Станционная, 30а',43,59,88],['«Экран»','Новосибирск, ул. Даргомыжского, 8а',17,66,96],['Промышленно-логистический парк','Новосибирский район, село Толмачёво',12,12,20],['Экопромышленный парк','Новосибирский район, Верх-Тулинский сельсовет',3,73,105]]
 return `<section id="local-parks"><h2>Сколько резидентов находится за пределами Новосибирска</h2><p>В четырёх карточках индустриальных парков области мы насчитали 75 записей о резидентах. Из них 15 приходятся на площадки в Новосибирском районе. Для разграничения взят адрес самого парка. ${cite(5,[21])}</p>
 <div class="local-list">${list.map(([name,where,n,id,pg])=>`<div><div><b>${name}</b><small>${where}</small></div><div class="track"><i style="width:${n/43*100}%"></i></div><strong>${n}</strong>${atPage(5,21,pg,`№ ${id}, с. ${pg}`)}</div>`).join('')}</div>
 <p class="local-total"><strong>20 %</strong><span>(12 + 3) / (43 + 17 + 12 + 3) × 100</span></p>
 <p>Это доля записей о резидентах. Одна организация может встречаться несколько раз. Чтобы оценить занятость за пределами города, нужно узнать, сколько человек работают на каждой площадке.</p><p class="small">ГИСП формирует реестры заново при каждом запросе. Если страница не открывается или нумерация изменилась, <a href="files/gisp-check.csv" download>скачайте таблицу с номерами карточек и страницами</a>. В неё вошли три реестра от 19 декабря 2026 года.</p></section>`
}
function actsBlock(){
 return `<details class="proof" id="acts"><summary>Все 13 постановлений о создании научно-технологических центров ${ic('caret')}</summary>
 <p>Поиск по названию акта на 20 декабря 2026 года дал 13 постановлений. Их число совпало со сводкой Минэкономразвития. Каждый центр учитывается один раз независимо от количества его площадок. ${cite(5,[26,27])}</p>
 <ol class="act-list">${D[5].acts.map(a=>`<li>${link(a)}<span>${a.on.slice(0,10).split('-').reverse().join('.')} · № ${esc(a.id)}</span></li>`).join('')}</ol></details>`
}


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
  return `<path data-act="map" data-v="${t}" class="area level-${v<2?1:v<4?2:v<6?3:4} ${t===k?'chosen':''}" aria-label="${nm(t)}, ${v} ${gt(v)}" d="${territory[t].path}" fill="${t===k?'#284fe5':tone(v)}"></path>`
 }).join('')
 const groups=y===2024?A.short:A[y].labels
 const names=r.joint.map((j,t)=>t?groups[j][0].toLowerCase()+groups[j].slice(1):groups[j])
 const shown=count>1&&names.slice(0,2).join(', ').length<=32?2:1
 const extra=count-shown
 const sectors=names.slice(0,shown).join(', ')
 return `<div class="map-head"><div><h2>Специализация Сибири</h2><p>Выберите регион на карте или в списке. Цвет показывает число отраслей специализации.</p></div>${seg(years,y,'hy')}</div>
 <div class="carto"><svg class="map" viewBox="0 0 640 505" role="img" aria-label="СФО, ${y} год. Выбранный регион — ${nm(k)}. Для переключения с клавиатуры используйте список под картой."><path d="${gridPath}" fill="none" stroke="#83bba7" stroke-width=".76" opacity=".34"/>${paths}<g pointer-events="none" class="pointer" aria-hidden="true">${call}</g></svg><div class="geo-tip" hidden></div>
 <div class="map-key" aria-label="Число отраслей">${[[1,'0–1'],[2,'2–3'],[4,'4–5'],[6,'6 и более']].map(([n,t])=>`<span><i style="background:${tone(n)}"></i>${t}</span>`).join('')}</div>
 <div class="map-north" aria-hidden="true"><svg width="22" height="44" viewBox="0 0 22 44"><text x="11" y="11" text-anchor="middle" fill="currentColor" font-size="12" font-weight="650">С</text><path d="M11 16 19 39 11 34 3 39Z" fill="currentColor"/><path d="M11 21 16 35 11 32Z" fill="#dcf4e7"/></svg></div>
 </div>
 <div class="map-info"><div>${pick('Регион',pickerRegs.slice(1),k,'map','map-sel')}
 <p aria-live="polite" aria-atomic="true"><span class="sr-only">${nm(k)}, ${y} год. ${count} ${gt(count)}. </span>${count?`<button class="map-sectors" data-ui="industries" aria-haspopup="dialog" aria-label="Отрасли специализации и расчёты. ${nm(k)}, ${y} год" title="Открыть список отраслей и выбрать расчёт"><span>${esc(sectors)}</span>${extra>0?`<b>Ещё ${extra}</b>`:ic('list',16)}</button>`:'Ни одна отрасль не превысила оба порога'}</p></div>
 <a class="map-open" aria-label="Открыть расчёт. ${nm(k)}, ${y} год" href="#/regions/${k}/${y}/${r.joint[0]??0}/calc">Расчёт ${ic('arrow',20)}</a></div>
 <div class="attrib"><button data-ui="method" aria-haspopup="dialog">${ic('help',16)} Как считали</button><span>Росстат · <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></span></div>`
}
// Меняем только данные карты, сохраняя геометрию, фокус и состояние кнопок.
function refreshMap(container){
 const draft=document.createElement('template')
 draft.innerHTML=mapView()
 const incoming=s=>draft.content.querySelector(s),live=s=>container.querySelector(s)
 for(const b of container.querySelectorAll('[data-act=hy]'))b.setAttribute('aria-pressed',+b.dataset.v===state.hy)
 live('.map').setAttribute('aria-label',incoming('.map').getAttribute('aria-label'))
 for(const shape of container.querySelectorAll('.area')){
  const next=incoming('.area[data-v="'+shape.dataset.v+'"]')
  for(const name of ['class','fill','aria-label'])shape.setAttribute(name,next.getAttribute(name))
 }
 const pointer=live('.pointer'),chosen=live('.area.chosen')
 if(chosen.nextElementSibling!==pointer)pointer.before(chosen)
 pointer.replaceChildren(...incoming('.pointer').childNodes)
 live('.map-sel select').value=state.home
 live('.map-info p').replaceChildren(...incoming('.map-info p').childNodes)
 for(const key of ['aria-label','href'])live('.map-open').setAttribute(key,incoming('.map-open').getAttribute(key))
 live('.geo-tip').hidden=true
}
function home(){
 return `<div class="home wrap"><section class="index"><h1>Как развивается<br>регион<span class="dot">?</span></h1><p class="intro">Пять работ об экономике Сибири, планировании и мерах поддержки регионов.</p>
 <nav class="worklist" aria-label="Пять работ">${titles.slice(1).map((t,j)=>`<a href="${artlink(j+1)}"><span class="ix">${I(j+1)}</span><span>${t}<small>${hints[j+1]}</small></span><span class="row-arrow">${ic('arrow',20)}</span></a>`).join('')}</nav></section>
 <section class="map-panel" aria-label="Карта специализации регионов Сибири">${mapView()}</section></div>`
}
function explain(y,k,i){
 const r=A[y].rows[k],u=A[y].rows.RU,[l,p]=r.coeff[i],s=A[y].labels[i]
 const cell=letter(A.keys.indexOf(k)+1)+(5+i)
 const gap=(v,subject)=>`${subject} ${v===1?'совпадает со средней по России':(v>1?'выше':'ниже')+' средней по России на '+num(Math.abs(v-1)*100,Math.abs(v-1)<.00051?3:1)+' %'}`
 const reading=`${gap(l,'Доля отрасли')}. ${gap(p,'Добавленная стоимость на жителя')}.`
 const bar=(text,value)=>`<div class="brow"><span>${text}</span><div class="track"><i style="width:${100*value/(Math.max(1.7,l,p)*1.07)}%"></i><b style="left:${100/(Math.max(1.7,l,p)*1.07)}%"></b></div><strong>${precise(value)}</strong></div>`
 return `<div class="explain"><div><h3>${s}</h3><div class="verdict ${l>1&&p>1?'yes':''}">${l>1&&p>1?ic('check',18)+' Оба коэффициента выше 1':(l>1?'Только Кл выше 1':p>1?'Только Кдп выше 1':'Оба коэффициента не выше 1')}</div><div class="bars">${bar('Кл',l)}${bar('Кдп',p)}</div><div class="legendline">Кл сравнивает доли отрасли, Кдп — добавленную стоимость на жителя. Вертикальная черта обозначает среднее по России.</div><p>${reading}</p><p class="plain-amount">На каждого жителя приходится <b>${num(r.v[i]*1000/r.pop,0)} ₽</b> добавленной стоимости в этой отрасли. В среднем по стране — ${num(u.v[i]*1000/u.pop,0)} ₽.</p></div>
 <div class="how"><h3>Как считали</h3><div class="eq"><span>Доля в ВРП региона и страны</span><strong>${num(r.share[i],3)} % / ${num(u.share[i],3)} % ≈ ${precise(l)}</strong></div>
 <div class="eq"><span>ВДС отрасли на жителя, руб.</span><strong>${num(r.v[i]*1000/r.pop,1)} / ${num(u.v[i]*1000/u.pop,1)} ≈ ${precise(p)}</strong></div>
 <p class="small">Листы «Кл ${y}» и «Кдп ${y}», ячейка <b>${cell}</b>. В формулах сохранена полная точность. ${cite(4,y===2024?[0,1,3]:[4,1,6])}</p></div></div>
 <details class="proof"><summary>Проверить исходные числа в ЕМИСС ${ic('caret')}</summary>
 <p>Росстат · ${y} год · ${esc(s)}. Для проверки выберите в ЕМИСС текущие цены, год и территорию. Для численности населения нужна средняя за год по всем жителям.</p>
 <div class="table-wrap"><table class="numbers"><thead><tr><th>Источник</th><th>${nm(k)}</th><th>Россия</th></tr></thead><tbody>
 ${[[y===2024?0:4,'ВДС отрасли, тыс. руб.',r.v[i],u.v[i],1],[y===2024?0:4,'ВРП в основных ценах, тыс. руб.',r.grp,u.grp,1],[1,'Население, чел.',r.pop,u.pop,0],[y===2024?3:6,'ВРП на жителя, руб.',r.pc,u.pc,1],[y===2024?2:5,'Опубликованная доля, %',r.refshare[i],u.refshare[i],1]].map(([j,t,v,w,n])=>`<tr><th>${link(A.sources[j],t)}</th><td>${num(v,n)}</td><td>${num(w,n)}</td></tr>`).join('')}</tbody></table></div>
 <p>${k==='SF'?'Итог округа собран из сумм десяти регионов. ':''}Доли в готовой таблице структуры ВРП опубликованы с одним десятичным знаком. Для коэффициентов использованы абсолютные суммы, чтобы не потерять точность. Расхождение с опубликованной долей по выбранной территории составляет ${num(Math.abs(r.diff[i]),3)} п. п.</p>
 <a href="files/rosstat-${y}.csv" class="btn light" download>${ic('download')} Данные Росстата и расчёт за ${y} год</a></details>`
}
// Сопоставление по формуле учебного слайда. Суммы ВДС и ВВП хранятся в тыс. руб.
function nationalComparison(){
 const metrics=(year,indices)=>{
  const nat=A.national[year],rows=A[year].rows,district=rows.SF
  const total=list=>indices.reduce((s,j)=>s+list[j],0)
  const region=total(district.v),country=total(nat.v)
  return [(region/district.grp)/(country/nat.gdp),(region/country)/(district.pop/rows.RU.pop)]
 }
 const matched=new Map(A.groups.map(([,before,now])=>[now,before]))
 const list=A[2024].labels.slice(0,19).map((label,j)=>({label,j,now:metrics(2024,[j]),before:matched.has(j)?metrics(2005,matched.get(j)):null}))
 list.sort((a,b)=>Math.min(...b.now)-Math.min(...a.now))
 const pair=items=>items?items.map(n=>`<td>${num(n,4)}</td>`).join(''):'<td>—</td><td>—</td>'
 const row=({j,label,now,before})=>`<tr><th scope="row">${letter(j)} · ${esc(label)}</th>${pair(before)}${pair(now)}<td>${Math.min(...now)>1?'<strong>Да</strong>':'Нет'}</td></tr>`
 const table=(items,msg)=>`<div class="table-wrap"><table class="numbers" data-national><caption>${msg}</caption><thead><tr><th rowspan="2" scope="col">Отрасль СФО</th><th colspan="2" scope="colgroup">2005 год</th><th colspan="2" scope="colgroup">2024 год</th><th rowspan="2" scope="col">Оба &gt; 1 в 2024 г.</th></tr><tr><th scope="col">Кл</th><th scope="col">Кдп</th><th scope="col">Кл</th><th scope="col">Кдп</th></tr></thead><tbody>${items.map(row).join('')}</tbody></table></div>`
 return `<section class="textblock" id="national"><h2>Почему по формуле со слайда получаются три отрасли</h2>
 <p>Здесь сравниваем весь Сибирский федеральный округ со страной. В формуле с занятия долю отрасли в ВРП округа делим на её долю в ВВП России. Для расчёта на жителя берём добавленную стоимость отрасли из национальных счетов Росстата. ${cite(4,[0,1,13,16])}</p>
 ${table(list.slice(0,6),'Шесть отраслей с наибольшим Кдп за 2024 год. Россия = 1.')}
 <p><strong>В 2024 году оба критерия выполнили образование, энергетика и строительство.</strong> Ближе всех к порогу обрабатывающие производства. До единицы не хватает 0,0041 по Кдп. Следом идут добыча полезных ископаемых и сельское, лесное хозяйство с рыболовством.</p>
 <p>В строительстве ВДС по России составляет 9 345,76 млрд рублей в национальных счетах и 10 471,33 млрд при суммировании данных субъектов. С первой базой Кдп равен 1,0447, со второй — 0,9324. Именно смена отраслевой суммы меняет отбор. Замена только ВРП на ВВП влияет лишь на Кл.</p>
 <details class="refs"><summary>Остальные 13 отраслей и сравнение с 2005 годом ${ic('caret')}</summary>
 ${table(list.slice(6),'Остальные отрасли в порядке убывания Кдп за 2024 год.')}
 <p>Прочерк означает, что прямого соответствия нет. Например, в 2005 году энергетика включала водоснабжение. Сельское хозяйство и рыболовство для сравнения объединили по суммам ВДС.</p>
 <p>В 2005 году оба порога прошли пять из 15 разделов, в 2024 году — три из 19. У классификаторов разный состав. Если сравнивать только девять близких групп, останутся четыре в 2005 году и две в 2024 году. В образовании оба показателя выше единицы в каждом году. В строительстве показатель на жителя вырос с 0,7004 до 1,0447. ${cite(4,[1,4,14,15,17])}</p></details>
 <p class="small">ВРП оценивается в основных ценах. ВВП в рыночных ценах включает чистые налоги на продукты. Для сравнения в единых ценах в основной таблице сохранён расчёт по сумме ВРП регионов. ${workPage(4,17,'Сравнить две методики на с. 17')}</p></section>`
}
function regionBody(){
 const {reg:k,year:y,ind:i}=state,r=A[y].rows[k],u=A[y].rows.RU,labels=A[y].labels
 const inputs=`<div class="controls">${pick('Территория',pickerRegs,k,'reg')}${pick('Отрасль',labels.map((v,j)=>[j,letter(j)+' · '+v]),i,'ind','grow')}${seg(years,y,'year')}</div>`
 const col=(val)=>`<td class="${val>1?'positive':''}">${num(val,4)}</td>`
 return `<div class="start-calc"><h2>Расчёт по региону</h2><p>Здесь сравниваем регион с суммой по субъектам России. Среднее по стране равно 1.</p><div class="expick"><span>Примеры для Новосибирской области за 2024 год</span><button data-example="6" aria-pressed="${k==='54'&&i===6&&y===2024}">Торговля</button><button data-example="7" aria-pressed="${k==='54'&&i===7&&y===2024}">Транспорт</button></div></div>${inputs}${state.yearNote?`<p class="year-note" role="status">${esc(state.yearNote)}</p>`:""}${explain(y,k,i)}${crosscheck(y,k,i)}
 <section class="textblock"><h2>${nameReg(k)} в ${y} году</h2><p>${y===2024?A.conclusions[k]:`Число отраслей, где оба коэффициента выше единицы, — ${r.joint.length}. ВРП на жителя составил ${num(r.pc,1)} руб. В среднем по стране он был равен ${num(u.pc,1)} руб.`} ${cite(4,y===2024?[0,1,2]:[4,1,5])}</p></section>
 <div class="table-wrap"><table class="numbers sector"><caption>База по России — сумма ВРП регионов. Сравнение по разделам ${y===2024?'ОКВЭД 2':'ОКВЭД-2007'}. Выберите строку, чтобы увидеть расчёт.</caption><thead><tr><th>Отрасль</th><th>ВДС, млн руб.</th><th>Доля, %</th><th>По РФ, %</th><th>Кл</th><th>Кдп</th></tr></thead><tbody>${labels.map((label,j)=>`<tr class="${i===j?'selrow':''}" data-row="${j}"><th><button data-act="row" aria-pressed="${i===j}" data-v="${j}"><span>${letter(j)}</span>${esc(label)}</button></th><td>${num(r.v[j]/1000,1)}</td><td>${num(r.share[j])}</td><td>${num(u.share[j])}</td>${col(r.coeff[j][0])}${col(r.coeff[j][1])}</tr>`).join('')}</tbody></table></div>
 <div class="table-note">Жирным выделены значения строго выше 1. Численность населения — ${num(r.pop,0)} чел. ВРП — ${num(r.grp/1000,1)} млн руб. ${cite(4,y===2024?[0,1]:[4,1])}</div>
 <section id="changes"><h2>Что изменилось с 2005 года</h2><p>В таблице сопоставлены девять групп для выбранной территории. За каждый год берём сумму ВРП российских регионов. ${cite(4,[0,1,4,7])}</p>
 <div class="table-wrap"><table class="numbers"><thead><tr><th>Группа</th><th>Кл 2005</th><th>Кл 2024</th><th>Изменение</th><th>Кдп 2005</th><th>Кдп 2024</th><th>Изменение</th></tr></thead><tbody>${A.groups.map(([t],j)=>`<tr><th>${t}</th>${[0,1].map(n=>{const f=A[2005].rows[k].cmp[j][n],v=A[2024].rows[k].cmp[j][n];return `<td>${num(f,3)}</td><td>${num(v,3)}</td><td>${signed(v-f,3)}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></section>
 ${nationalComparison()}
 <section class="textblock"><h2>Что видно по сумме ВРП регионов</h2>${A.insights.map(t=>`<p>${t}</p>`).join('')}<p>В Новосибирской области в 2024 году на одного жителя пришлось 70,7 % средней по стране добавленной стоимости обрабатывающих производств. При этом по сравнению с 2023 годом физический объём добавленной стоимости отрасли вырос на 9,4 %. Статистику роста можно проверить в ${link(D[4].sources[7],'таблице Росстата, лист «1. 2024», E87')}. Первый показатель сравнивает область со страной, второй — с прошлым годом. Чтобы решить, поддерживать ли местное приборостроение, нужно проверить конкретную технологию и спрос на неё. <a href="#/tree">Такой пример разобран в дереве целей.</a></p></section>
 <details class="refs"><summary>Сопоставимость данных и границы расчёта ${ic('caret')}</summary><div class="textblock">${A.notes.map(t=>`<p>${t}</p>`).join('')}<p>Для СФО в исходном ряду населения за 2005 год указан прежний состав округа. Расчёт по десяти субъектам дал 103 308,6 руб. ВРП на жителя, столько же, сколько в пересчитанном сборнике Росстата. ${cite(4,[1,6,8,9,10])}</p></div></details>`
}
function regionPage(){return paper(4,`<div id="interactive">${regionBody()}</div>`)}


function forecastBody(){
 const y=state.fy,r=D[1].rows.filter(t=>t.year===y)
 return `<div class="section-top"><h2>Прогноз и факт за ${y} год</h2>${seg([[2014,2014],[2024,2024]],y,'fy')}</div>
 <div class="plot"><div class="key"><span><i></i>Прогноз</span><span><i></i>Факт</span><span>Прирост к предыдущему году, %</span></div>${r.slice(0,3).map((v,j)=>`<div class="plotline"><div>${['Реальный ВВП','Промышленность','Сельское хозяйство'][j]}</div><div class="plotbars">${[v.forecast,v.fact].map((n,b)=>`<div class="pbar ${b?'fact':''} ${n<0?'minus':''}" style="left:${41+Math.min(n,0)*9}%;width:${Math.abs(n)*9}%"><i class="plot-fill" aria-hidden="true"></i><b>${signed(n,1)}</b></div>`).join('')}</div></div>`).join('')}</div>
 <div class="table-wrap"><table class="numbers forecast"><caption>Отклонение равно факту минус прогноз. Нажмите на название показателя, чтобы прочитать пояснение.</caption><thead><tr><th>Показатель</th><th>Прогноз</th><th>Факт</th><th>Отклонение</th></tr></thead><tbody>${r.map((v,j)=>`<tr><th><details><summary>${esc(v.name)} ${ic('caret',16)}</summary><p>${esc(v.comment)} ${cite(1,v.refs)}</p></details></th><td>${num(v.forecast,j>=4?2:1)} ${v.unit}</td><td>${num(v.fact,j>=4?2:1)} ${v.unit}</td><td>${signed(v.fact-v.forecast,j>=4?2:1)} ${j<3?'п. п.':v.unit}</td></tr>`).join('')}</tbody></table></div>
 ${forecastCheck(y,r)}<div class="textblock"><h2>Где прогноз разошёлся с фактом</h2><p>${y===2024?'Прогноз предполагал, что производство сельхозпродукции вырастет на 2,3 %. По уточнённым данным оно сократилось на 3,3 %. Разница составила 5,6 процентного пункта.':'Реальный ВВП прибавил 0,7 % при ожидаемом росте на 3 %. У промышленности ошибка прогноза составила всего 0,3 процентного пункта.'} ${cite(1,y===2024?[1,4,12]:[0,3,19])}</p>
 <div class="formula">Средняя абсолютная ошибка по трём темпам прироста<strong>(${r.slice(0,3).map(t=>num(Math.abs(t.fact-t.forecast),1)).join(' + ')}) / 3 = ${num(r.slice(0,3).reduce((s,t)=>s+Math.abs(t.fact-t.forecast),0)/3)} п. п.</strong></div>
 <p>По курсу доллара вышло наоборот. В 2024 году прогноз оказался ближе к факту, чем в 2014-м. Отклонение уменьшилось с 5 до 2,3 рубля за доллар. ${cite(1,[0,1,6,7])}</p>
 <h2>Почему у одной цены нефти два отклонения</h2><p>В прогнозе осени 2023 года фигурирует экспортная цена российской нефти. Этот показатель нельзя напрямую подставлять в строку цены сорта «Юралс». Для 2024 года взят двухлетний прогноз по сорту «Юралс», внесённый в Госдуму в сентябре 2022 года. ${cite(1,[1,2])}</p>
 <p>С прогнозом 67,50 долл. за баррель сопоставлены две оценки. По отчётной таблице Минэкономразвития отклонение составило −0,90 долл., по расчёту Банка России +0,35 долл. Знак меняется вместе с источником фактической цены. ${cite(1,[7,9])}</p><p>Разница заметна уже в месячных рядах. За декабрь 2024 года в таблице Минэкономразвития указано 60,5 долл. за баррель, а ФНС для расчёта налога на добычу полезных ископаемых приводит 63,44 долл. Эти цены служат разным целям. Одним изменением способа усреднения расхождение объяснить нельзя. ${cite(1,[7,18])}</p><h2>Как сверить прогноз</h2><p>В приложениях к проектам бюджета найдите базовый вариант и колонку нужного года. Для 2014 года показатели и цены приведены на страницах 14, 19 и 263 прогноза. Для 2024 года общие показатели находятся на страницах 103–106, а цена сорта «Юралс» в отдельном прогнозе 2022 года — на странице 91. ${cite(1,[0,1,2])}</p><p>По курсу доллара основные строки повторяют отчётные данные Минэкономразвития. За 2024 год в отчёте указано 92,4 рубля за доллар. Среднее двенадцати опубликованных месячных значений равно 92,55. Если усреднить официальные курсы Банка России по календарным дням, получится 92,5652. В таблице приведены все три способа проверки. ${cite(1,[6,7,10])}</p></div>`
}
const forecastPage=()=>paper(1,`<div id="interactive">${forecastBody()}</div>`,'Точность прогноза развития России')
function treeBody(){
 const T=D[2],t=T.tasks[state.tree]
 return `<div class="tree"><div class="root"><strong>Генеральная цель</strong><p>${esc(T.goal)}</p></div><div class="branches">${T.tasks.map((b,i)=>`<button data-act="tree" data-v="${i}" aria-pressed="${i===state.tree}" aria-controls="branch-info"><strong>${b.weight} %</strong><span>${b.name}</span>${ic('caret',18)}</button>`).join('')}</div></div>
 <div class="branch-detail" id="branch-info"><h3>${state.tree+1}. ${esc(t.name)}</h3><p>${esc(t.why)}</p>
 <div class="actions">${t.actions.map((v,j)=>`<div><div class="actionnum">Мероприятие ${state.tree+1}.${j+1} · ${v.weight} % задачи</div><h3>${esc(v.name)}</h3><p class="action-owner">Отвечает ${esc(v.owner[0].toLocaleLowerCase('ru-RU')+v.owner.slice(1))}</p><p class="action-how">${esc(v.how)}</p><dl>${[['Показатель',v.indicator],['Единица',v.unit],['Целевое значение',v.target+(v.unit==='%'?' %':'')],['Срок',v.deadline],['Как проверить',v.source],['Данные за 2026 год',v.baseline],['Вес в общей цели',`${t.weight} % × ${v.weight} % = ${t.weight*v.weight/100} %`]].map(([l,x])=>`<dt>${l}</dt><dd>${esc(x)}</dd>`).join('')}</dl></div>`).join('')}</div></div>`
}
const treePage=()=>paper(2,`<section class="textblock"><h2>Что мешает выпуску</h2><p>${esc(D[2].problem)} ${cite(2,[4,5,11])}</p>
 <p>Для нас вклад области в технологический суверенитет состоит в том, чтобы местный изготовитель мог повторить сборку и обслуживать приборы по документации российских разработчиков. Происхождение каждой детали нужно проверять отдельно.</p></section>
 <h2>Дерево целей и восемь мероприятий</h2><p>Выберите задачу, чтобы увидеть два действия, сроки и документы для проверки. Веса, сроки и распределение обязанностей мы предлагаем для проекта.</p><div id="interactive">${treeBody()}</div>
 <section class="textblock"><h2>Почему три прибора</h2><p>${esc(D[2].reason)}</p>
 <h2>Когда можно начинать сборку</h2><p>Координатор собирает заявки лабораторий, комиссия выбирает изготовителя. Затем предприятие согласует с заказчиками поставку и первое обслуживание. Начать сборку можно, когда стороны подписали договоры, смета полностью обеспечена и изготовитель получил документацию с правом на выпуск и сервис.</p>
 <p>К концу 2029 года планируем испытать партию. С января по март 2030 года разработчики обучат двух действующих инженеров изготовителя. До 30 июня каждый должен самостоятельно найти и устранить учебную неисправность, повторить измерение и подтвердить результат протоколом. Если основной инженер выбывает, вызов принимает резервный. Замену допускают после такой же проверки.</p>
 <div class="evidence">${workPage(2,5,'От заявки до договора, с. 5')}${workPage(2,8,'Проверка инженеров, с. 8')}</div>
 <h2>Что означают веса</h2><p>Сумма весов четырёх задач равна 100 %. Внутри каждой задачи веса двух мероприятий тоже дают 100 %. На приёмку приходится 60 % задачи весом 35 %, то есть 21 % всей работы. Вес показывает значимость этапа. Саму цель проверяем по приборам, внешним заказчикам и сервисным актам.</p>
 <p>Каждый заводской номер считаем один раз. Внешних заказчиков различаем по ИНН. Для открытых закупок по закону № 44-ФЗ документ о приёмке можно сверить с записью в реестре контрактов. ${cite(2,[0,10])}</p></section>
 <section id="acceptance"><h2>Достигнута ли цель</h2><p>Представим, что к 31 декабря 2030 года сборка в области и испытания по единой документации подтверждены. Выберите пример и проверьте, что следует из актов.</p><div class="scenarios">${scenario()}</div>
 <div class="evidence">${workPage(2,9,'Условия зачёта, с. 9')}<a href="#/seminar/2">20 вопросов по дереву целей ${ic('arrow',18)}</a></div></section>${finance()}`,'Дерево целей для выпуска спектрометров')

const gyears=Array.from({length:13},(_,i)=>2026+i)
const glabel={prep:'Подготовка',active:'Действие',review:'Пересмотр или новый цикл',optional:'По отдельному решению'}
function ganttBody(){
 const a=D[3],g=a.rows[state.gantt]
 return `<div class="g-key">${Object.entries(glabel).map(([k,t])=>`<span><i class="${k}"></i>${t}</span>`).join('')}</div>
 <div class="table-wrap calendar" tabindex="0" aria-label="График по годам, прокрутите вправо для просмотра всего периода"><table><thead><tr><th>Документ</th>${gyears.map(y=>`<th class="${y===2032?'focusyear':''}">${y}</th>`).join('')}</tr></thead><tbody>
 ${a.rows.map((v,i)=>`<tr class="${i===state.gantt?'selrow':''}"><th><button data-act="gantt" data-v="${i}" aria-controls="gantt-result" aria-pressed="${i===state.gantt}">${v.name}</button></th>${gyears.map(y=>{const e=v.events.find(v=>v.start<=y&&v.end>=y);return `<td class="${y===2032?'focusyear':''}">${e?`<button tabindex="-1" data-act="gantt" data-v="${i}" title="${y} · ${esc(e.label)}" aria-label="${y} · ${esc(e.label)}" class="gbar ${e.kind} ${e.start===y?'start':''} ${e.end===y?'end':''}">${({prep:'П',review:'А',optional:'У'})[e.kind]||''}</button>`:''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
 <div class="g-detail" id="gantt-result"><div><h3>${g.name}</h3><p>${esc(g.description)} ${cite(3,g.refs)}</p></div><ol>${g.events.map(v=>`<li><strong>${v.start}${v.end!==v.start?'–'+v.end:''}</strong><span>${esc(v.label)}</span></li>`).join('')}</ol></div>`
}
function documentMatrix(){
 const names=['Долгосрочный прогноз СЭР','Следующий выпуск прогноза СЭР','Стратегия','Бюджетный прогноз','Следующий бюджетный прогноз','Среднесрочный прогноз СЭР','План реализации стратегии','Государственные программы','Схема области','Межрегиональная схема']
 return `<details class="proof"><summary>Подробный график по годам ${ic('caret')}</summary><p>Строки следующих выпусков показывают, как подготовка нового прогноза совмещается с действием предыдущего. Для трёхлетнего прогноза приведены последние две цифры первого и последнего года.</p>
 <div class="table-wrap calendar matrix"><table><thead><tr><th>Выпуск документа</th>${D[3].matrix[0].map(y=>`<th>${y}</th>`).join('')}</tr></thead><tbody>
 ${D[3].matrix.slice(1).map((cells,i)=>`<tr><th>${names[i]}</th>${cells.map((v,q)=>`<td class="${q===6?'focusyear':''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small">Р — разработка, Д — действие, Д/Р — действие и подготовка следующего выпуска. К — проверка целей, И — итоги, А — актуализация. У/Р и У обозначают подготовку и применение схемы по решению регионов. Римскими цифрами отмечены этапы плана, звёздочкой — проверка перед следующим этапом.</p></details>`
}
const calendarPage=()=>paper(3,`<section><h2>Календарь на 2026–2038 годы</h2><p>Выберите строку, чтобы увидеть основания и сроки. П означает подготовку, А — актуализацию, У — условное событие.</p><div id="interactive">${ganttBody()}</div>${documentMatrix()}</section>${calendarCheck()}<div class="textblock"><h2>Что обновляется по своему графику</h2><p>В 2032 году, через шесть лет после начала разработки, готовятся долгосрочные прогнозы на 2033–2044 годы. Для самой стратегии это удобный момент проверить предпосылки. Решение о её корректировке принимается отдельно. ${cite(3,[0,1,6,7,8,11])}</p><p>Среднесрочный прогноз готовят каждый год на следующие три года. В плане реализации стратегии первый этап охватывает 2027–2029 годы, второй — 2030–2032 годы, третий — 2033–2038 годы. ${cite(3,[0,9,10])}</p><p>Межрегиональная схема включена условно. Её разрабатывают, если соседние субъекты приняли согласованные решения. Для схемы с линейным объектом и для областной схемы без таких объектов в примере действуют разные сроки. ${cite(3,[3,4,5])}</p></div>`,'Диаграмма Ганта для документов региона')
const formShort=['ОЭЗ','ТОР','Кластер','Индустриальный парк','Технопарк','Наукоград','ИНТЦ']
function formBody(){
 const t=D[5].rows,sel=state.forms
 return `<div class="compare">${sel.map((j,i)=>{const a=t[j];return `<div>${pick(i?'С чем сравнить':'Что сравнить',t.map((v,n)=>[n,formShort[n]]),j,'f'+i)}<h3>${a.name}</h3><p>${esc(a.definition)}</p><h4>Сколько в России</h4><p>${esc(a.count)}</p><h4>Какие меры доступны</h4><p>${esc(a.tools)}</p><h4>Пример применения</h4><p>${esc(a.example)}</p><p class="small">Источники ${cite(5,a.refs)}</p></div>`}).join('')}</div>`
}
function parkProof(){
 const parks=D[5].parks
 return `<section class="parks"><h2>Почему 69 карточек не означают 69 работающих технопарков</h2><p>В сводном реестре ГИСП от 19 декабря 2026 года вместе учтены промышленные технопарки и технопарки в сфере высоких технологий. Каждая ячейка ниже соответствует одной карточке в порядке выгрузки. ${cite(5,[22])}</p>
 <div class="pkey"><span><i class="live"></i><b>35</b> действуют</span><span><i class="planned"></i><b>33</b> создаются</span><span><i class="unknown"></i><b>1</b> без статуса</span></div>
 <div class="park-grid" aria-label="Статус технопарков по номерам карточек">${parks.map(([n,pg,t])=>`<button aria-label="Карточка ${n}, ${t==='нет'?'статус не указан':t}" title="Карточка ${n}, с. ${pg}" data-act="park" data-v="${n-1}" class="${t==='нет'?'unknown':t==='Действует'?'live':'planned'}" aria-pressed="${n===66}">${n}</button>`).join('')}</div>
 <div class="park-info"><p id="park-status" aria-live="polite">Карточка № 66, с. 131. В поле «Статус парка» нет значения.</p><a class="btn light" href="files/gisp-check.csv" download>${ic('download')} Проверка трёх реестров</a></div>
 <p class="small">В таблице для скачивания указаны номера карточек и страницы в трёх выгрузках ГИСП за одну дату. При обновлении реестра нумерация может измениться. ${cite(5,[20,21,22])}</p></section>`
}
const rule328={url:'http://pravo.gov.ru/proxy/ips/?docview&page=1&print=1&nd=102352828&rdk=44#:~:text='+encodeURIComponent('предельный размер субсидии для проекта рассчитывается путем сложения'),label:'Правительство РФ. Постановление № 328, приложение 18, пункт 11, подпункт «а». Редакция на 20 декабря 2026 года.'}
function limitResult(cost){
 const base=2*30+1000*0.09,share=cost*.75,min=Math.min(base,share)
 const reason=share===base?'Два ограничения совпали.':share<base?'Предел по затратам оказался ниже.':'Сумму ограничивают площадь участка и площадь здания.'
 return `<div class="lim-numbers"><div><small>Предел по площади</small><strong>150 млн ₽</strong><span>2 × 30 + 1 000 × 0,09</span></div><div><small>Предел по затратам</small><strong>${num(share,0)} млн ₽</strong><span>${cost} × 75 %</span></div></div><p>${reason} Верхняя граница субсидии составляет <b>${min} млн рублей</b>.</p>`
}
function supportLimit(){
 return `<section class="inspect" id="park-limit"><h2>Сколько может получить регион на создание парка</h2>
 <p>Допустим, управляющая компания частного парка строит инженерные сети на территории в 2 га и здание площадью 1 000 м². На гектар приходится до 30 млн рублей, на квадратный метр здания — до 90 тысяч рублей. ${cite(5,[7,23])}</p>
 <details class="proof"><summary>Почему здесь складывают два предела ${ic('caret')}</summary>
 <p>В кратком описании ГИСП между ставками стоит «или». В подпункте «а» пункта 11 приложения 18 к госпрограмме разобран случай, когда один проект включает и сети, и строительство здания. Именно для такого проекта положено сложить суммы. В примере это 60 и 90 млн рублей.</p>
 <div class="evidence">${link(rule328,'Правило сложения, п. 11') }${link(D[5].sources[23],'Карточка ГИСП, раздел «Назначение»')}</div></details>
 <p>Второе ограничение составляет 75 % подтверждённых затрат. Выберите сумму затрат и посмотрите, какое из двух ограничений определит результат.</p>
 <div class="case-pick" role="group" aria-label="Подтверждённые затраты на инфраструктуру">${[160,200,240].map(c=>`<button data-cost="${c}" aria-pressed="${c===160}">${c} млн ₽</button>`).join('')}</div>
 <div class="limit-result" aria-live="polite" aria-atomic="true">${limitResult(160)}</div>
 <p class="small">Расчёт условный. Субсидию получает регион. Для отбора проверяют территорию по пункту 5, для затрат нужна положительная экспертиза достоверности сметы. При определении суммы учитывают также налоги и таможенные пошлины резидентов. ${cite(5,[7])}</p></section>`
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-cost]')
 if(!button)return
 const region=button.closest('#park-limit'),result=region.querySelector('.limit-result')
 region.querySelectorAll('[data-cost]').forEach(x=>x.setAttribute('aria-pressed',x===button))
 result.innerHTML=limitResult(+button.dataset.cost);displayMotion(result,5)
})
function supportPage(){return paper(5,`<h2>Сравнение двух форм</h2><p>Выберите две формы из семи. Для каждой формы указано, какие объекты вошли в подсчёт и на какую дату.</p><div id="interactive">${formBody()}</div>${localParks()}${supportLimit()}${parkProof()}${actsBlock()}<section class="textblock"><h2>Как совместить инструменты в Новосибирской области</h2><p>${esc(D[5].conclusion)} ${cite(5,[8,13,19,29,33])}</p><p>Для трёх спектрометров из <a href="#/tree">дерева целей</a> мы бы заказали корпуса и платы у подрядчиков, а настройку оставили разработчику. Расширять цех стоит после повторных заказов.</p><p>Для территории «Линево» можно проверить два условия на примере предприятия с 4 млн рублей капитальных вложений. При восьми новых постоянных местах порог занятости не пройден. При двенадцати пройдены оба количественных порога первого года. Отдельно проверяют вид деятельности и другие условия получения статуса. ${cite(5,[8,33])}</p></section><h2>Все семь форм</h2><div class="table-wrap"><table class="forms-all"><thead><tr><th>Форма</th><th>Количество и охват</th><th>Ссылки</th></tr></thead><tbody>${D[5].rows.map((r,j)=>`<tr><th><button data-act="openform" data-v="${j}">${r.name} ${ic('up',17)}</button></th><td>${esc(r.count)}</td><td>${cite(5,r.refs)}</td></tr>`).join('')}</tbody></table></div>`)}
const deckFileNames=['','Точность_прогноза','Дерево_целей','Диаграмма_Ганта','Специализация_СФО','Формы_развития']
const deckDescriptions=['',
 'Почему в 2024 году на сельское хозяйство пришлось больше половины суммы ошибок прогноза.',
 'Как проследить путь каждого спектрометра от испытаний до первого обслуживания в лаборатории.',
 'Почему следующий цикл разработки начинается в 2032 году и когда можно уточнить прогноз досрочно.',
 'Почему у торговли и транспорта Новосибирской области разные результаты по двум критериям.',
 'Кому положены льготы и как отличить новые рабочие места от перевода сотрудников из города.']
const deckLink=(i,fmt)=>`<a class="btn light" href="files/slides-${I(i)}.${fmt}${fmt==='pdf'?'#page=1':''}" ${fmt==='pdf'?'target="_blank" rel="noopener"':`download="${I(i)}_${deckFileNames[i]}.pptx"`} aria-label="${fmt==='pdf'?'Открыть слайды':'Скачать презентацию'} к работе ${i} в ${fmt.toUpperCase()}">${fmt==='pdf'?ic('up',17):ic('download',17)} ${fmt==='pdf'?'Открыть PDF':'Скачать PPTX'}</a>`
const deckShelf=()=>`<div class="deck-shelf">${titles.slice(1).map((t,j)=>`<div class="shelf-work"><span class="ix">${I(j+1)}</span><div><h3><a href="#/presentations/${j+1}/1" aria-label="Смотреть презентацию «${t}»">${t} ${ic('play',16)}</a></h3><p>${deckDescriptions[j+1]}</p></div><div class="shelf-actions">${deckLink(j+1,'pdf')}${deckLink(j+1,'pptx')}</div></div>`).join('')}</div>
 <div class="shelf-end"><a class="btn primary" href="files/slides.zip" download="Пять_презентаций.zip">${ic('download')} Скачать все презентации</a>
 <a href="files/slides.pdf#page=1" target="_blank" rel="noopener">20 слайдов в одном PDF ${ic('up',17)}</a></div>`
const presentationsPage=()=>window.atlasReader?.page()||`<div class="wrap paper deck-list"><h1>Презентации</h1>${credits('work-credits','Авторы')}<p class="lead">Просмотр слайдов не загрузился. Обновите страницу или откройте нужную презентацию в PDF.</p>${deckShelf()}</div>`
const seminarTitles=['Все работы','Прогноз','Дерево целей','График','Специализация СФО','Меры поддержки']
const seminarFile=()=>`<a class="btn light guide-file" download="К_семинару_вопросы_и_ответы.pdf" href="files/seminar.pdf">${ic('download',19)} Скачать памятку в PDF</a>`
const qaFold=s=>s.toLocaleLowerCase('ru-RU').replaceAll('ё','е').replace(/[\u00a0\s]+/gu,' ').replace(/[‐–‑—]/gu,'-').trim()
function questionsOf(i) {
 const x=D[i].questions
 return `<section class="qa-work" data-questions="${i}">
 <header><span>Работа ${I(i)}</span><div class="qa-items-links"><a href="#/presentations/${i}/1">Презентация ${ic('play',16)}</a><a href="${artlink(i)}">Открыть работу ${ic('arrow',18)}</a></div></header>
 <h2>${titles[i]}</h2>
 ${x.map((v,j)=>`${j%5===0?`<div class="qa-group"><h3>${esc(v.group)}</h3>`:''}
 <details class="qa-item" id="q-${i}-${j+1}" data-q="${j+1}">
 <summary><span class="qa-index">${I(j+1)}</span><span>${esc(v.q)}</span>${ic('caret',23)}</summary>
 <div class="qa-reply"><p>${esc(v.a)}</p>
 <div class="qa-proof"><a class="qa-page" href="files/${I(i)}.pdf#page=${v.page}" target="_blank" rel="noopener">Работа ${i}, с. ${v.page} ${ic('up',17)}</a>
 ${v.refs.length?`<span>${v.refs.length>1?'Источники':'Источник'} ${cite(i,v.refs.map(v=>v-1))}</span>`:'<span>Проектное решение</span>'}
 ${i===5&&j>=8?'<span>Условный пример</span>':''}
 <a class="qa-self" href="#/seminar/${i}/${j+1}" aria-label="Ссылка на вопрос ${j+1} по работе ${i}">${ic('link',18)} Ссылка на вопрос</a></div>
 </div></details>${(j+1)%5===0?'</div>':''}`).join('')}</section>`
}
function seminarPage(){
 return `<article class="wrap paper seminar">
 <div class="qa-intro"><div><h1>К семинару</h1><p>Пять презентаций по четыре слайда и 60 вопросов с ответами. Из каждого ответа можно перейти к нужной странице работы.</p><a class="qa-overview" href="#/show/1">${ic('play',16)} Обзор всех работ за пять слайдов</a></div>
 <div class="qa-buttons"><a class="btn primary" href="#/presentations">${ic('play',18)} Смотреть презентации</a>${seminarFile()}</div></div>
 <div class="qa-tools" id="question-tools">
 <h2>Вопросы и ответы</h2>
 <label class="qa-search">${ic('search',22)}<input type="search" id="qa-search" aria-label="Поиск по вопросам и ответам" placeholder="Например, приёмка или ВРП" autocomplete="off"></label>
 <div class="qa-topics" role="group" aria-label="Выбрать работу">${seminarTitles.map((t,i)=>`<button data-topic="${i}" aria-pressed="false">${t}</button>`).join('')}</div>
 <div class="qa-state"><span role="status" id="qa-count"></span><button type="button" class="qa-clear" hidden>Сбросить фильтры</button><button type="button" class="qa-expand">Раскрыть все ответы</button></div>
 </div>
 <div class="qa-none" hidden><p>По этому запросу вопросов нет. Попробуйте другое слово или поищите во всех работах.</p><button class="btn light" type="button" id="qa-reset">Показать все вопросы</button></div>
 ${[1,2,3,4,5].map(questionsOf).join('')}
 <button class="qa-return" data-jump="qa-search">Вернуться к поиску ${ic('up',18)}</button>
 </article>`
}
function mountQuestions(initial,question) {
 const root=$('.seminar'),query=$('#qa-search'),count=$('#qa-count'),expand=$('.qa-expand'),buttons=[...root.querySelectorAll('[data-topic]')]
 let topic=initial,shown=[]
 const index=[...root.querySelectorAll('.qa-work')].map(section=>{
  const id=+section.dataset.questions
  return {section,id,parts:[...section.querySelectorAll('.qa-group')].map(group=>({group,items:[...group.querySelectorAll('details')].map(el=>{
   const v=D[id].questions[+el.dataset.q-1]
   return {el,t:qaFold([titles[id],v.group,v.q,v.a].join(' '))}
  })}))}
 })
 const label=()=>{expand.textContent=shown.every(el=>el.open)?'Свернуть ответы':'Раскрыть все ответы'}
 const save=()=>replaceRoute('seminar'+(topic?'/'+topic:''))
 function refresh(){
  const tools=root.querySelector('.qa-tools')
  const pinned=tools.getBoundingClientRect().top<=1
  const words=qaFold(query.value).split(' ').filter(Boolean)
  buttons.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.topic===topic))
  shown=[]
  for(const {section,id,parts} of index){
   const before=shown.length
   for(const {group,items} of parts){
    const from=shown.length
    for(const {el,t} of items){
     el.hidden=!!(topic&&topic!==id)||!words.every(x=>t.includes(x))
     if(!el.hidden)shown.push(el)
    }
    group.hidden=from===shown.length
   }
   section.hidden=before===shown.length
  }
  count.textContent='Найдено '+shown.length+' из 60'
  $('.qa-none').hidden=shown.length!==0
  expand.hidden=shown.length===0
  $('.qa-clear').hidden=!(topic||query.value)
  if(pinned)atlasUI.pinTools(tools)
  label()
 }
 query.addEventListener('input',()=>{if(route()[2])save();refresh()})
 buttons.forEach(b=>b.addEventListener('click',()=>{topic=+b.dataset.topic;save();refresh()}))
 $('.qa-clear').addEventListener('click',()=>$('#qa-reset').click())
 $('#qa-reset').addEventListener('click',()=>{topic=0;query.value='';save();refresh();query.focus()})
 expand.addEventListener('click',()=>{const open=!shown.every(el=>el.open);shown.forEach(el=>el.open=open);label()})
 root.addEventListener('toggle',label,true)
 refresh()
 const target=topic&&question?document.getElementById('q-'+topic+'-'+question):null
 if(topic&&!target)requestAnimationFrame(()=>{if(root.isConnected)atlasUI.pinTools(root.querySelector('.qa-tools'))})
 if(target){
  target.open=true
  requestAnimationFrame(()=>{if(target.isConnected)goToBlock(target,true)})
 }
}

function filesPage(){return `<div class="wrap paper file-page">
 <div class="file-intro"><div><h1>Файлы работ</h1>${credits('work-credits','Авторы')}</div>
 <a class="btn primary bundle" download="Атлас_Сибири_пять_работ.zip" href="files/atlas.zip">${ic('download',21)} Скачать пять работ <span>ZIP · 1,2 МБ</span></a></div>
 <p class="lead">В архиве три таблицы Excel с формулами, два документа Word и пять PDF для печати.</p>
 <nav class="file-nav" aria-label="Разделы загрузок"><button data-jump="works-list">Работы</button><button data-jump="file-slides">Презентации</button><button data-jump="file-study">К семинару</button><button data-jump="file-data">Данные и источники</button></nav>
 <div class="filelist" id="works-list">${titles.slice(1).map((t,j)=>`<div><a href="${artlink(j+1)}"><span class="ix">${I(j+1)}</span><span>${t}</span>${ic('arrow',17)}</a>${downloads(j+1)}</div>`).join('')}</div>
 <section id="file-slides"><h2>Презентации</h2>${deckShelf()}</section>
 <section id="file-study"><h2>К семинару</h2><div class="guide-download">${seminarFile()}<a class="seminar-link" href="#/seminar">60 вопросов с ответами ${ic('arrow',18)}</a></div></section>
 <section id="file-data"><h2>Данные и источники</h2><p>В таблицах Росстата можно сверить численность населения, добавленную стоимость и оба коэффициента по десяти регионам СФО. Данные и реестры скачиваются в формате CSV.</p>
 <div class="csv-row">${[2005,2024].map(y=>`<a class="btn light" href="files/rosstat-${y}.csv" download>${ic('download',18)} Росстат, ${y} год</a>`).join('')}<a class="btn light" href="files/gisp-check.csv" download>${ic("download",18)} Реестры ГИСП</a><a class="btn light" href="files/sources.csv" download>${ic("download",18)} Все источники</a></div></section></div>`}
function sourcesPage(){return `<div class="wrap paper source-page">
 <h1>Источники и методика</h1><p class="lead">Номера источников совпадают со ссылками в работах. Нажмите на название, чтобы открыть публикацию ведомства или исходную таблицу.</p>
 <div class="source-download"><a class="btn light" href="files/sources.csv" download>${ic('download')} Скачать список в CSV</a><a href="#/regions/54/2024/7/calc">Пример проверки расчёта ${ic('arrow',18)}</a></div>
 <div class="source-tools" id="source-tools"><div class="find-line"><label class="search">${ic('search',22)}<input type="search" placeholder="Росстат, 172-ФЗ, номер таблицы…" aria-label="Найти источник" autocomplete="off"></label>
 <span class="small" id="matches" aria-live="polite"></span><button data-ui="reset-sources" hidden>Сбросить фильтры</button></div>
 <div class="case-pick filter-work" role="group" aria-label="Отбор по заданию">${seminarTitles.map((l,i)=>`<button aria-pressed="${!i}" data-filterwork="${i}">${i?I(i)+' · ':''}${l}</button>`).join('')}</div></div>
 <div id="no-references" hidden><h2>Источников по запросу нет</h2><p>Попробуйте сократить запрос или выбрать все работы.</p><button class="btn light" data-ui="reset-sources">Показать все источники</button></div>
 ${titles.slice(1).map((t,j)=>`<section class="srcblock" data-work="${j+1}"><h2><a href="${artlink(j+1)}">${I(j+1)}. ${t} ${ic('arrow',22)}</a></h2>${sourceList(j+1)}</section>`).join('')}
 <section class="textblock"><h2>Карта и оформление</h2><p>Границы десяти регионов упрощены для показа. Источник геометрии — <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© участники OpenStreetMap, ODbL</a>, GIS-Lab, <a href="https://github.com/codeforgermany/click_that_hood/blob/main/public/data/russia.geojson" target="_blank" rel="noopener">Click That ’Hood</a>. <a href="assets/map-license.txt">Лицензия проекта</a>. Значения на карте рассчитаны по данным Росстата.</p><p>Шрифт Google Sans с кириллицей. <a href="assets/OFL.txt">Лицензия на шрифт</a>. Данные и правовые источники проверены 20–21 декабря 2026 года.</p></section></div>`}


const showOrder=[1,2,3,4,5]
function deck(slide){
 const id=showOrder[slide-1]
 const [title,sub,visual,tail]=[
 ['Почему у торговли и транспорта разные результаты?','Новосибирская область · 2024 год · База по России — сумма ВРП',
 `<div class="duo">${[6,7].map(i=>`<div><h2>${i===6?'Торговля и ремонт':'Транспорт и хранение'}</h2>${A[2024].rows['54'].coeff[i].map((v,j)=>`<div class="brow"><span>${j===0?'Кл':'Кдп'}</span><div class="track"><i style="width:${v*55}%"></i><b style="left:55%"></b></div><strong>${num(v,3)}</strong></div>`).join('')}</div>`).join('')}</div>`,
 'Доля торговли в экономике области выше, чем по России, а добавленная стоимость на жителя ниже. У транспорта оба коэффициента выше единицы.'],
 ['Как выпустить первую партию приборов?','Новосибирская область · Проект на 2027–2030 годы',
 `<div class="slide-goal"><div><strong>3</strong>новых прибора или больше</div>${ic('arrow',50)}<div><strong>2</strong>внешних заказчика или больше</div></div><div class="weight-strip">${D[2].tasks.map((v,j)=>`<div style="flex:${v.weight}">${v.weight} %<small>${['Спрос и бюджет','Производство','Выпуск и приёмка','Сервис'][j]}</small></div>`).join('')}</div>`,
 'К концу 2030 года нужно передать заказчикам новую партию ЭПР-спектрометров на 9 ГГц и обслужить каждый принятый прибор. Сверяем заводские номера в актах.'],
 ['Как довести разработку до серии?','Условный маршрут для Новосибирской области',
 `<div class="flow">${[['Технопарк','Доработка и испытания'],['Кластер','Поставщики компонентов'],['Промышленный парк','Площадка для сборки']].map(([t,q])=>`<div><strong>${t}</strong><span>${q}</span></div>`).join(ic('arrow',34))}</div>`,
 'Технопарк, кластер и промышленный парк можно сочетать в одном проекте. Право на льготы проверяют отдельно для конкретной площадки, вида деятельности и получателя.'],
 ['Какие документы обновляют через шесть лет?','Условная стратегия Новосибирской области · 2027–2038 годы',
 `<div class="flow years">${[[2026,'Разработка'],[2027,'Начало действия'],[2032,'Новый цикл прогнозов'],[2033,'Новый период']].map(([t,q])=>`<div><strong>${t}</strong><span>${q}</span></div>`).join(ic('arrow',25))}</div>`,
 'В 2032 году готовят следующие долгосрочные прогнозы на 2033–2044 годы. Решение о корректировке самой стратегии принимают отдельно.'],
 ['Что меняется при выборе источника?','Цена нефти сорта «Юралс» в 2024 году · долл. за баррель',
 `<div class="flow numbers-show">${[['67,50','Прогноз 2022 года'],['66,60','Минэкономразвития'],['67,85','Банк России']].map(([v,t])=>`<div><strong>${v}</strong><span>${t}</span></div>`).join('')}</div>`,
 'В сравнении с одним и тем же прогнозом отклонение меняет знак. Поэтому для сорта «Юралс» приведены обе оценки, а средняя ошибка рассчитана отдельно по трём темпам прироста.']
 ][[4,2,5,3,1].indexOf(id)]
 return `<article class="slide"><div class="slide-top"><span>${I(slide)} / 05</span><a href="${artlink(id)}">К работе ${I(id)} ${ic('up',17)}</a><a class="slide-deck" href="#/presentations/${id}/1">Презентация</a><a class="slide-qa" href="#/seminar/${id}">Вопросы</a><div class="spacer"></div>${credits('show-credits','Авторы')}${themeSwitch}<button class="round" data-act="full" aria-label="Полный экран">${ic('fullscreen',22)}</button><a href="#/" class="round" aria-label="Закрыть показ">${ic('close',24)}</a></div>
 <div class="slide-inner"><h1>${title}</h1><p class="s-sub">${sub}</p>${visual}<p class="s-tail">${tail}</p></div><div class="slide-foot"><button class="btn light" data-act="slide" data-v="-1" ${slide===1?'disabled':''}>${ic('back')} Назад</button><div class="dots">${showOrder.map((v,i)=>`<a href="#/show/${i+1}" class="${slide===i+1?'on':''}" aria-label="Слайд ${i+1}"></a>`).join('')}</div><button class="btn primary" data-act="slide" data-v="1">${slide===5?'Завершить':'Дальше'} ${ic('arrow')}</button></div></article>`
}
const route=()=>location.hash.replace(/^#\/?/,'').split('/').filter(Boolean)
const valid=(s,a,v)=>a.includes(s)?s:v,clip=(n,max,def=0)=>Number.isInteger(+n)&&+n>=0&&+n<=max?+n:def
let lastPage=''
function render(){
 const prev=lastPage,lastSlide=state.slide
 let [page='home',p,q,r]=route()
 if(!pages.concat(['show','sources','files','seminar','presentations']).includes(page))page='home'
 const show=page==='show'
 document.body.classList.toggle('show',show)
 if(page!=='presentations')window.atlasReader?.leave()
 if(!show&&page!=='presentations'&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 if(!show)shared(page)
 document.body.dataset.section=page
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
 const renders={home,forecast:forecastPage,tree:treePage,regions:regionPage,calendar:calendarPage,support:supportPage,show:()=>deck(state.slide),sources:sourcesPage,files:filesPage,seminar:seminarPage,presentations:presentationsPage}
 m.innerHTML=renders[page]()
 if(page==='seminar')mountQuestions(clip(p,5),clip(q,20))
 window.syncTheme()
 document.title=({seminar:'К семинару',presentations:'Презентации',show:'Краткий обзор · '+state.slide+'/5',files:'Файлы работ',sources:'Источники',home:'Как развивается регион'}[page]||titles[pages.indexOf(page)])+' · Атлас Сибири'
 window.scrollTo(0,0);m.focus({preventScroll:true});lastPage=page;motionAtRoute(page,prev,lastSlide)
 if(page==='presentations')window.atlasReader?.mount()
 atlasUI.mount(page,prev)
}
function replaceRoute(path){
 try{history.replaceState(null,'','#/'+path)}catch(e){if(location.hash!=='#/'+path)location.hash='/'+path}
}
function selectAction(act,v,el){
 const wasKeyboard=el&&el.matches(':focus-visible'),scroll=$('.calendar')?.scrollLeft||0
 let container=$('#interactive'),fn,hash,focusSelector=`[data-act="${act}"][data-v="${v}"],[data-pick="${act}"]`
 switch(act){
 case 'hy':case 'map':
  if(act==='hy'&&state.hy===+v||act==='map'&&state.home===v)return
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
 document.querySelectorAll('.park-grid button').forEach(b=>{b.setAttribute('aria-pressed',String(b===el));b.tabIndex=b===el?0:-1})
 $('#park-status').textContent=`Карточка № ${n}, с. ${pg}. ${t==='нет'?'В поле «Статус парка» нет значения.':t==='Действует'?'Парк действует.':'Парк создаётся.'}`
 return}
 case 'openform':case 'f0':case 'f1':{
  const side=act==='f1'?1:0
  if(state.forms[1-side]===+v)state.forms[1-side]=state.forms[side]
  state.forms[side]=+v;fn=formBody;hash='support/'+state.forms.join('/');break}
 case 'sources':{const t=$('.paper > details.refs');if(t)goToBlock(t);return}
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
 if(container&&fn){
  const before=trackBefore(container),opened=[...container.querySelectorAll('details')].map(e=>[...e.classList].join('.')+'|'+e.querySelector('summary')?.innerText).filter((t,j)=>container.querySelectorAll('details')[j].open)
  if(act==='hy'||act==='map')refreshMap(container)
  else container.innerHTML=fn()
  replaceRoute(hash)
  container.querySelectorAll('details').forEach(t=>{if(opened.includes([...t.classList].join('.')+'|'+t.querySelector('summary')?.innerText))t.open=true})
  trackAfter(container,before,act)
  atlasUI.update(act,container)
  if(act==='gantt')$('.calendar').scrollLeft=scroll
  if(['tree','gantt'].includes(act)){
   const target=$(act==='tree'?'.branch-detail':'.g-detail')
   if(target.getBoundingClientRect().top>innerHeight*.76){
    const sel=container.querySelector('[data-act="'+act+'"][aria-pressed=true]')
    const anchor=act==='tree'?container.querySelector('.branches'):sel.closest('tr')
    const y=Math.min(target.getBoundingClientRect().top-innerHeight*.56,anchor.getBoundingClientRect().top-105)
    if(y>0)window.scrollBy({top:y,behavior:reduced()?'instant':'smooth'})
   }
  }
  if(act==='row'||act==='openform'){container.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'});container.querySelector('select')?.focus({preventScroll:true})}
  else if(wasKeyboard)container.querySelector(focusSelector)?.focus({preventScroll:true})
 }
}
function goSlide(step){const n=state.slide+step;if(n<1)return;location.hash=n>5?'/seminar':'/show/'+n}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function toast(t){atlasUI.notice(t)}
document.addEventListener('change',e=>{const el=e.target.closest('select[data-pick]');if(el)selectAction(el.dataset.pick,el.value,el)})
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(el){selectAction(el.dataset.act,el.dataset.v,el);return}
 const row=e.target.closest('tr[data-row]');if(row)selectAction('row',row.dataset.row,row)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#mobile-menu')&&!$('#mobile-menu').hidden){$('[data-act="menu"]').click();$('[data-act="menu"]').focus();return}
 if(!document.body.classList.contains('show'))return
 if(e.key==='Escape'){location.hash='/';return}
 if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '&&!e.target.closest('button,a')){e.preventDefault();goSlide(1)}
 if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();goSlide(-1)}
})
// Изменение шкалы анимируется с прежних значений. Текст доступен сразу.
const sweep='cubic-bezier(.16,.76,.21,1)'
function displayMotion(node,dist=8,x=false,duration=280){
 if(!node||reduced()||!node.animate)return
 node._motion?.cancel()
 const offset=x?`translateX(${dist}px)`:`translateY(${dist}px)`
 node._motion=node.animate([{opacity:.58,transform:offset},{opacity:1,transform:'none'}],{duration,easing:sweep})
}
function trackBefore(container){
 if(!container||reduced())return null
 const bars=[...container.querySelectorAll('.bars .track>i,.bars .track>b,.plotbars .pbar')]
 const selected=container.querySelector('.seg [aria-pressed=true]')
 return {bars:bars.map(b=>[b.getBoundingClientRect().width,b.getBoundingClientRect().left]),selected:selected?.getBoundingClientRect().left}
}
function trackAfter(container,record,act){
 if(!container)return
 if(record){
  const selected=container.querySelector('.seg [aria-pressed=true]')
  if(selected&&record.selected!=null){
   const dx=record.selected-selected.getBoundingClientRect().left
   if(dx&&Math.abs(dx)<120)atlasUI.moveSelection(selected,dx)
  }
  ;[...container.querySelectorAll('.bars .track>i,.bars .track>b,.plotbars .pbar')].forEach((e,i)=>{
   const prev=record.bars[i]
   if(!prev)return
   const box=e.getBoundingClientRect()
   if(box.width<=0)return
   const ratio=prev[0]/box.width,dir=prev[1]-box.left
   if(Math.abs(ratio-1)<.001&&Math.abs(dir)<.2)return
   if(e.matches('.pbar'))atlasUI.plotChange(e,prev,box)
   else e.animate([{transform:'translateX('+dir+'px) scaleX('+ratio+')',transformOrigin:'left'},{transform:'none',transformOrigin:'left'}],{duration:320,easing:sweep})
  })
  if(['reg','year','ind','row'].includes(act))displayMotion(container.querySelector('.how'),5)
  if(['f0','f1','openform'].includes(act))displayMotion(container.querySelectorAll('.compare>div')[act==='f1'?1:0]?.querySelector('h3'),6)
  if(act==='tree')displayMotion(container.querySelector('.branch-detail'),7)
  if(act==='gantt')displayMotion(container.querySelector('.g-detail'),6)
 }
}
function goToBlock(el,direct=false){
 if(!el)return
 if(el.matches('details'))el.open=true
 const focus=el.matches('details')?el.querySelector('summary'):el
 if(!focus.matches('summary,a,button,input,select'))focus.setAttribute('tabindex','-1')
 focus.focus({preventScroll:true})
 el.scrollIntoView({block:'start',behavior:direct||reduced()?'instant':'smooth'})
}
function closeHint(){document.querySelector('.source-hint')?.remove()}
function hint(anchor){
 if(!anchor||!anchor.isConnected||window.innerWidth<650)return
 const [i,j]=anchor.dataset.note.split('-').map(Number),v=D[i].sources[j],det=detailsFor(i,j)
 closeHint()
 const box=document.createElement('div')
 box.className='source-hint';box.setAttribute('aria-hidden','true')
 box.innerHTML=`<small>${esc(host(v.url))} · ${docType(v.url)}</small><b>${esc(v.label)}</b>${det?`<span>${esc(det)}</span>`:''}`
 document.body.append(box)
 const a=anchor.getBoundingClientRect(),t=box.getBoundingClientRect()
 box.style.left=Math.max(15,Math.min(innerWidth-t.width-15,a.left-t.width/3))+'px'
 box.style.top=(a.top>t.height+18?a.top-t.height-9:Math.min(innerHeight-t.height-12,a.bottom+8))+'px'
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')hint(e.target.closest('[data-note]'))})
document.addEventListener('pointerout',e=>{const a=e.target.closest('[data-note]');if(a&&!a.contains(e.relatedTarget))closeHint()})
document.addEventListener('focusin',e=>{closeHint();hint(e.target.closest('[data-note]'))})
document.addEventListener('focusout',closeHint)
addEventListener('resize',closeHint)
addEventListener('scroll',closeHint,true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeHint()})
document.addEventListener('click',e=>{
 const jump=e.target.closest('[data-jump]')
 if(jump){atlasUI.jump(jump.dataset.jump);return}
 const btn=e.target.closest('[data-case]')
 if(btn){
  const n=+btn.dataset.case,root=btn.closest('.scenarios')
  root.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
  const target=root.querySelector('.case-answer'),tmp=document.createElement('div');tmp.innerHTML=scenario(n)
  target.innerHTML=tmp.querySelector('.case-answer').innerHTML;displayMotion(target,6)
 }

})
document.addEventListener('toggle',e=>{
 if(e.target.matches?.('details[open]')&&!reduced()){
  const contents=e.target.querySelectorAll(':scope>p,:scope>div,:scope>ol')
  contents.forEach(c=>displayMotion(c,5,false,220))
 }
},true)
function motionAtRoute(page,prev,lastSlide){
 closeHint()
 if(page==='show'){
  displayMotion($('.slide-inner'),prev==='show'&&state.slide<lastSlide?-24:24,true,330)
 }else if(prev&&prev!==page){
  displayMotion(m.firstElementChild,6,false,205)
 }
 const deep=page==='regions'?({calc:'interactive',national:'national'})[route()[4]]:page==='support'?({limit:'park-limit',acts:'acts'})[route()[3]]:null
 if(deep&&typeof deep==='string'&&!history.state?.atlas){
  const destination=document.getElementById(deep)
  requestAnimationFrame(()=>{if(destination?.isConnected)goToBlock(destination,true)})
 }
}


document.addEventListener('click',e=>{
 const button=e.target.closest('[data-example]')
 if(!button)return
 state.reg='54';state.year=2024;state.yearNote=''
 selectAction('ind',button.dataset.example,button)
 document.querySelector('[data-example="'+button.dataset.example+'"]')?.focus({preventScroll:true})
 if($('.bars')?.getBoundingClientRect().bottom>innerHeight)document.querySelector('.controls').scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'})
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
