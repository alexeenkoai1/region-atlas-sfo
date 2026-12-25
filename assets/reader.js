'use strict'
// Номера ссылок в каждой презентации соответствуют нумерации источников в самой работе.
window.atlasReader=(()=>{
 const books=[
  null,
  {
    "name": "Точность прогноза",
    "ref": [
      3,
      [
        1,
        2,
        4,
        5,
        21
      ],
      "Прогнозы Минэкономразвития и данные Росстата"
    ],
    "pages": [
      {
        "title": "Где прогноз разошёлся с фактом",
        "intro": "Сопоставляем прогноз Минэкономразвития с фактическим приростом за каждый год. В последнем столбце из фактического прироста вычитаем прогноз.",
        "rows": [
          [
            "Прирост за год",
            "2014 г.\nпрогноз",
            "2014 г.\nфакт",
            "2024 г.\nпрогноз",
            "2024 г.\nфакт",
            "2024 г.\nразница, п. п."
          ],
          [
            "Реальный ВВП",
            "3,0 %",
            "0,7 %",
            "2,3 %",
            "4,9 %",
            "+2,6"
          ],
          [
            "Промышленность",
            "2,2 %",
            "2,5 %",
            "2,6 %",
            "4,6 %",
            "+2,0"
          ],
          [
            "Сельское хозяйство",
            "2,0 %",
            "4,1 %",
            "2,3 %",
            "−3,3 %",
            "−5,6"
          ]
        ],
        "note": "Чтобы ошибки с разными знаками не погашали друг друга, берём их модули. За 2024 год средняя ошибка равна (2,6 + 2,0 + 5,6) / 3 = 3,40 п. п.",
        "ref": [
          3,
          [
            1,
            2,
            4,
            5,
            20,
            21
          ],
          "Минэкономразвития и Росстат"
        ]
      },
      {
        "title": "Сельское хозяйство дало 54,9 % суммы ошибок",
        "intro": "Абсолютные отклонения прогноза на 2024 год, в процентных пунктах",
        "chart": {
          "cats": [
            "Сельское хозяйство",
            "Реальный ВВП",
            "Промышленность"
          ],
          "vals": [
            5.6,
            2.6,
            2
          ]
        },
        "side": "При прогнозе роста на 2,3 % выпуск сократился на 3,3 %. Вклад отрасли в сумму ошибок равен 5,6 из 10,2 п. п.\n\nДаже без сельского хозяйства прогноз на 2014 год точнее. Средняя ошибка по двум оставшимся показателям составила 1,30 против 2,30 п. п.",
        "ref": [
          8,
          [
            2,
            4,
            5,
            13,
            21
          ],
          "Росстат и годовой отчёт Банка России"
        ]
      },
      {
        "title": "Курс доллара и цена нефти",
        "intro": "Курс сравниваем в рублях за доллар, цену нефти в долларах за баррель. В среднюю ошибку темпов роста эти показатели не входят.",
        "rows": [
          [
            "Среднее за год",
            "Прогноз",
            "Факт",
            "Разница"
          ],
          [
            "Курс доллара в 2014 году",
            "33,4",
            "38,4",
            "+5,0"
          ],
          [
            "Курс доллара в 2024 году",
            "90,1",
            "92,4",
            "+2,3"
          ],
          [
            "«Юралс» в 2014 году",
            "101,0",
            "97,6",
            "−3,4"
          ],
          [
            "«Юралс» в 2024 году",
            "67,50",
            "66,60",
            "−0,90"
          ]
        ],
        "note": "Прогноз «Юралс» на 2024 год взят из выпуска 2022 года. По данным Минэкономразвития фактическая цена ниже прогноза. У Банка России она равна 67,85 доллара, что выше прогноза на 0,35 доллара.",
        "ref": [
          7,
          [
            1,
            2,
            3,
            7,
            8,
            10,
            11
          ],
          "Минэкономразвития и Банк России"
        ]
      }
    ]
  },
  {
    "name": "Дерево целей",
    "ref": [
      2,
      [
        3,
        5,
        6,
        12
      ],
      "Авторский проект на основе материалов СО РАН"
    ],
    "pages": [
      {
        "title": "Как повторить сборку для других лабораторий",
        "intro": "ЭПР означает электронный парамагнитный резонанс. В Новосибирске уже работают два таких прибора. В публикациях мы не нашли подтверждения заказов на новую партию.",
        "rows": [
          [
            "Задача",
            "Вес",
            "Два действия"
          ],
          [
            "Заказы и смета",
            "20 %",
            "Согласовать заявки и заключить договоры, которые обеспечат всю смету."
          ],
          [
            "Освоение сборки",
            "30 %",
            "Выбрать площадку и передать изготовителю документацию с правами на сборку и сервис."
          ],
          [
            "Выпуск и приёмка",
            "35 %",
            "Испытать каждый прибор и оформить приёмку в лабораториях заказчиков."
          ],
          [
            "Обслуживание",
            "15 %",
            "Обучить и проверить двух инженеров, затем обслужить каждый прибор у заказчика."
          ]
        ],
        "note": "Веса отражают приоритеты авторов проекта. На выпуск и приёмку приходится наибольшая доля, поскольку заказчик получает работающий прибор именно на этом этапе.",
        "ref": [
          4,
          [
            3,
            5,
            6
          ],
          "СО РАН и расчёт авторов"
        ]
      },
      {
        "title": "Кто отвечает за работу прибора",
        "intro": "До начала сборки изготовителю нужны договоры поставки и обслуживания, полное покрытие сметы и согласованная документация. Затем проект проходит четыре проверки.",
        "rows": [
          [
            "Срок по проекту",
            "Ответственный",
            "Что подтверждает результат"
          ],
          [
            "Декабрь 2029 г.",
            "Начальник производства",
            "Протоколы испытаний минимум трёх новых приборов с разными номерами."
          ],
          [
            "Июнь 2030 г.",
            "Начальник сервисной службы",
            "Именные протоколы двух инженеров. Каждый устранил поломку и повторил измерение."
          ],
          [
            "Сентябрь 2030 г.",
            "Руководитель поставки",
            "Акты приёмки у двух или более внешних заказчиков с разными ИНН."
          ],
          [
            "Декабрь 2030 г.",
            "Ведущий инженер сервиса",
            "Сервисные акты на каждый прибор, который приняли заказчики."
          ]
        ],
        "note": "С января по март 2030 года два инженера проходят практику. До 30 июня каждый сдаёт экзамен. Если основной инженер выбывает, вызов принимает резервный.",
        "ref": [
          8,
          [],
          "План испытаний и обслуживания, предложенный авторами"
        ]
      },
      {
        "title": "Когда трёх сервисных актов недостаточно",
        "intro": "Два внешних заказчика приняли четыре прибора с разными номерами. Допустим, к концу 2030 года изготовитель обслужил только три из них.",
        "big": "75 %",
        "caption": "3 из 4 принятых приборов",
        "explain": "В расчёт попадает вся принятая партия. Четвёртый прибор тоже должен пройти обслуживание. До этого цель остаётся невыполненной.",
        "note": "По заводским номерам сверяем испытания, приёмку и сервис. Заказчиков различаем по ИНН. Два филиала одной организации с одинаковым ИНН считаются одним получателем.",
        "ref": [
          9,
          [],
          "Условный пример проверки генеральной цели"
        ]
      }
    ]
  },
  {
    "name": "Диаграмма Ганта",
    "ref": [
      3,
      [
        1,
        2,
        12
      ],
      "Закон № 172-ФЗ и Бюджетный кодекс РФ"
    ],
    "pages": [
      {
        "title": "Сроки стратегии и долгосрочных прогнозов",
        "intro": "Для примера стратегия рассчитана на 2027–2038 годы. Год подготовки документов предшествует первому году их действия.",
        "rows": [
          [
            "Документ",
            "2026",
            "2027–2029",
            "2030–2032",
            "2033–2038"
          ],
          [
            "Стратегия",
            "Подготовка",
            "Действует",
            "Действует",
            "Действует"
          ],
          [
            "План реализации",
            "Подготовка",
            "Этап 1",
            "Этап 2",
            "Этап 3"
          ],
          [
            "Долгосрочный прогноз развития",
            "Подготовка",
            "Прогноз 2026 г.",
            "Новый выпуск в 2032 г.",
            "Прогноз 2032 г."
          ],
          [
            "Бюджетный прогноз",
            "Проект",
            "Утверждение в 2027 г.",
            "Новый проект в 2032 г.",
            "Новый период"
          ]
        ],
        "note": "В модели три этапа длительностью три, три и шесть лет. Новый комплект долгосрочных прогнозов охватывает 2033–2044 годы и позволяет пересмотреть условия последнего этапа.",
        "ref": [
          2,
          [
            1,
            2,
            11,
            12
          ],
          "Учебный график по федеральным и областным нормам"
        ]
      },
      {
        "title": "Какие документы обновляют в другие сроки",
        "intro": "В диаграмме восемь видов документов. Помимо стратегии, плана и двух долгосрочных прогнозов есть ещё четыре строки со своими правилами.",
        "rows": [
          [
            "Документ",
            "Как определяем срок"
          ],
          [
            "Среднесрочный прогноз",
            "Ежегодно на очередной год и два следующих. В 2026 году это 2027–2029 годы."
          ],
          [
            "Государственные программы",
            "Результаты оценивают каждый год. В модели предусмотрены два периода по шесть лет."
          ],
          [
            "Территориальная схема области",
            "При утверждении в 2026 году без линейных объектов обновление потребуется к той же дате 2036 года."
          ],
          [
            "Совместная схема соседних регионов",
            "Подготовка начинается по решению регионов. Каждый из них утверждает схему отдельным актом."
          ]
        ],
        "note": "Если включить в областную схему региональную дорогу, предельный срок обновления составит 20 лет. При утверждении в декабре 2026 года это декабрь 2046 года.",
        "ref": [
          6,
          [
            1,
            3,
            4,
            5,
            6,
            7,
            10,
            13
          ],
          "Градостроительный и Бюджетный кодексы РФ"
        ]
      },
      {
        "title": "Область уже уточняла прогноз досрочно",
        "intro": "В реальном региональном прогнозе горизонт отличается от учебного примера.",
        "big": "2024",
        "caption": "6 августа, постановление № 371-п",
        "explain": "В декабре 2021 года область утвердила долгосрочный прогноз на 2022–2036 годы. В августе 2024 года Правительство области уточнило его до начала очередного цикла.",
        "note": "Обновление прогноза само по себе не меняет стратегию. В нашей модели перед корректировкой нужно сравнить оценки за общие годы, определить дефицит средств и оценить последствия переноса мероприятий.",
        "ref": [
          7,
          [
            9,
            11,
            12,
            23,
            25
          ],
          "Постановления Правительства области № 564-п и № 371-п"
        ]
      }
    ]
  },
  {
    "name": "Специализация СФО",
    "ref": [
      2,
      [
        1,
        2,
        8,
        13
      ],
      "Расчёты авторов по данным Росстата"
    ],
    "pages": [
      {
        "title": "Почему одной высокой доли недостаточно",
        "intro": "Коэффициент локализации сравнивает долю отрасли в экономике территории с долей по России. Второй коэффициент сравнивает добавленную стоимость на жителя. Для отбора оба должны быть выше единицы.",
        "rows": [
          [
            "Отрасль в СФО, 2024 год",
            "Локализация",
            "На жителя",
            "Оба выше 1"
          ],
          [
            "Энергетика",
            "1,398",
            "1,080",
            "Да"
          ],
          [
            "Образование",
            "1,341",
            "1,035",
            "Да"
          ],
          [
            "Обрабатывающие производства",
            "1,209",
            "0,934",
            "Нет"
          ]
        ],
        "note": "У десяти отраслей доля в экономике округа выше российской. Восемь из этих десяти уступают по добавленной стоимости на жителя. Для отбора сравниваем коэффициенты до округления.",
        "ref": [
          2,
          [
            1,
            2,
            8,
            13
          ],
          "Росстат, ЕМИСС и методика расчёта"
        ]
      },
      {
        "title": "Торговля и транспорт в Новосибирской области",
        "intro": "Добавленная стоимость на жителя в 2024 году относительно среднего по России, в процентах. Значение 100 % соответствует уровню страны.",
        "chart": {
          "cats": [
            "Транспорт",
            "Торговля"
          ],
          "vals": [
            119.7,
            92.8
          ]
        },
        "side": "Доля торговли в экономике области выше российской на 22,5 %, а добавленная стоимость на жителя ниже на 7,2 %.\n\nДоля транспорта в области выше российской на 58,1 %. На жителя отрасль даёт 108 517 рублей в области и 90 645 рублей в среднем по России.",
        "ref": [
          4,
          [
            1,
            2,
            4,
            8
          ],
          "Росстат, расчёт для Новосибирской области"
        ]
      },
      {
        "title": "Как изменилась роль обработки в Сибири",
        "intro": "В обоих срезах мы взяли одни и те же десять регионов. Чтобы восстановить границы нынешнего СФО за 2005 год, отдельно сложили данные субъектов.",
        "rows": [
          [
            "Показатель для округа",
            "2005 год",
            "2024 год"
          ],
          [
            "Доля обработки в экономике",
            "29,47 %",
            "18,56 %"
          ],
          [
            "Коэффициент локализации",
            "1,59",
            "1,21"
          ],
          [
            "Коэффициент душевого производства",
            "1,31",
            "0,93"
          ]
        ],
        "note": "Доля обработки остаётся выше российской. Преимущество по добавленной стоимости на жителя округ утратил. Судить о физическом объёме выпуска по этим коэффициентам нельзя.",
        "ref": [
          7,
          [
            1,
            2,
            5,
            8,
            9,
            11
          ],
          "Росстат, сопоставление за 2005 и 2024 годы"
        ]
      }
    ]
  },
  {
    "name": "Формы развития",
    "ref": [
      8,
      [
        22
      ],
      "Реестр индустриальных парков Минпромторга России"
    ],
    "pages": [
      {
        "title": "Какие объекты посчитаны по России",
        "intro": "Срез на 19–20 декабря 2026 года. Для наукоградов использован мониторинг на 31 декабря 2025 года.",
        "rows": [
          [
            "Форма развития",
            "Число",
            "Что вошло в подсчёт"
          ],
          [
            "Особые экономические зоны",
            "62",
            "Сводка Минэкономразвития"
          ],
          [
            "Территории опережающего развития",
            "111",
            "Обычные ТОР по двум перечням"
          ],
          [
            "Промышленные кластеры",
            "153",
            "Объединения предприятий из реестра"
          ],
          [
            "Индустриальные парки",
            "120",
            "Площадки в реестре Минпромторга"
          ],
          [
            "Технопарки",
            "69",
            "35 действуют, 33 создаются, 1 без статуса"
          ],
          [
            "Наукограды",
            "12",
            "Муниципальные образования"
          ],
          [
            "Инновационные научно-технологические центры",
            "13",
            "Центры по постановлениям о создании"
          ]
        ],
        "note": "Одно предприятие может выпускать продукцию в парке и одновременно участвовать в кластере. Сумма строк не покажет, сколько компаний получили поддержку.",
        "ref": [
          5,
          [
            15,
            17,
            18,
            21,
            22,
            23,
            26,
            27,
            28
          ],
          "Минэкономразвития, Минпромторг и Минобрнауки России"
        ]
      },
      {
        "title": "От чего зависит право на поддержку",
        "intro": "Статус получателя и обязательства предприятия определяют право на льготу или субсидию.",
        "rows": [
          [
            "Форма",
            "Условия",
            "Результат"
          ],
          [
            "Особая экономическая зона",
            "Организация-резидент приобрела землю в собственность в границах зоны.",
            "По общему правилу участок освобождается от земельного налога на пять лет."
          ],
          [
            "ТОР «Линево»",
            "В первый год в реестре нужны капвложения от 2,5 млн рублей и десять новых постоянных мест.",
            "При вложениях 4 млн рублей и восьми новых местах не хватает ещё двух мест."
          ],
          [
            "Промышленный кластер",
            "Покупатель стартовой партии выиграл отбор по импортозамещению и заключил соглашение.",
            "При допустимых расходах 8 млн рублей возмещение до 50 % составит не более 4 млн рублей."
          ]
        ],
        "note": "Пять лет отсчитывают с месяца возникновения права собственности. Для ТОР проверяют и отраслевые ограничения. Суммы в двух примерах условны.",
        "ref": [
          6,
          [
            1,
            3,
            9,
            11,
            14,
            32,
            34
          ],
          "Налоговый кодекс РФ и условия федеральных мер поддержки"
        ]
      },
      {
        "title": "Как отличить рост в районе от роста в области",
        "intro": "Условный пример для площадки в Линёве. Предприятие перевело восемь сотрудников из Новосибирска и наняло ещё четверых.",
        "big": "+12",
        "caption": "работников в посёлке",
        "explain": "Если в городе восемь прежних мест закрылись, область получила лишь четыре новых места. Ещё восемь предприятие перенесло из города в посёлок.",
        "note": "Поэтому долю резидентов вне Новосибирска стоит дополнить двумя показателями. Сколько постоянных мест появилось в области и сколько заказов получили местные поставщики?",
        "ref": [
          8,
          [
            9,
            22
          ],
          "Пример авторов и данные о площадках в области"
        ]
      }
    ]
  }
]
 const topics=['','Прогноз','Дерево целей','Диаграмма Ганта','Специализация СФО','Меры поддержки']
 const checks=[
  null,
  ['В каком году прогноз оказался точнее?','Прогноз Минэкономразвития на 2014 год оказался точнее. В 2024 году средняя ошибка по трём показателям роста была более чем вдвое выше.'],
  ['Как наладить выпуск спектрометров?','К концу 2030 года предлагаем выпустить в Новосибирской области опытную партию импульсных ЭПР-спектрометров на 9 ГГц. Цель достигнута, если выполнены все три условия.'],
  ['Когда области обновлять прогнозы?','В нашем учебном графике Новосибирская область начнёт готовить следующие долгосрочные прогнозы в 2032 году. Отсчёт идёт с года разработки документов.'],
  ['В чём специализация Сибири?','При сравнении по сумме ВРП регионов в 2024 году выделяются энергетика и образование. По формуле с занятия, где используются ВВП и национальная ВДС, порог проходит ещё и строительство.'],
  ['Где работают резиденты индустриальных парков?','В реестре Минпромторга мы нашли 75 записей о резидентах четырёх парков Новосибирской области. На площадки за пределами Новосибирска приходится пятая часть записей.']
 ]
 const deckUrl=(b,p)=>'#/presentations/'+b+'/'+p
 const pos=(b,p)=>(b-1)*4+p
 const address=n=>deckUrl(Math.ceil(n/4),1+(n-1)%4)
 const glyph=(name,label,body)=>`<button class="round rr-tool" type="button" data-reader="${name}" aria-label="${label}" title="${label}">${body}<span class="rr-tool-label">${name==='files'?'Скачать':name==='share'?'Скопировать ссылку':name==='full'?(isFull()?'Свернуть':'На весь экран'):label}</span></button>`
 const sansWrap=t=>esc(t).replace(/(\d) (гг?\.|%|п\. п\.|ГГц|млн|лет|рублей|тыс\.)/g,'$1 $2').replace(/№ /g,'№ ').replace(/(\d) (?=\d{3}(?!\d))/g,'$1 ').replace(/(ЭПР)-/g,'$1‑')
 function prose(s,kind=''){
  return s?s.split('\n\n').map(t=>`<p class="${kind}">${sansWrap(t)}</p>`).join(''):''
 }
 function numbers(rows,cls='',caption=''){
  const [head,...body]=rows
  const txt=t=>sansWrap(t).replace(/\n/g,'<br>')
  return `<table class="rr-table ${cls}" aria-label="${esc(caption||head[0])}"><thead><tr>${head.map(h=>`<th scope="col">${txt(h)}</th>`).join('')}</tr></thead>
  <tbody>${body.map(row=>`<tr><th scope="row">${txt(row[0])}</th>${row.slice(1).map((cell,k)=>`<td data-label="${esc(head[k+1].replace(/\n/g,' '))}">${txt(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
 }
 function scene(title,body,visual,style=''){
  return `<div class="rr-layout ${style}"><div class="rr-copy"><h1 id="rr-heading">${sansWrap(title)}</h1>${body}</div><div class="rr-visual">${visual}</div></div>`
 }
 function chart(names,values,max,dp,title,reference=false){
  return `<figure class="rr-bars"><figcaption>${title}</figcaption>${names.map((t,j)=>`<div class="rr-bar"><div><span>${esc(t)}</span><strong>${num(values[j],dp)}${reference?' %':''}</strong></div><div class="rr-track" aria-hidden="true"><i style="width:${values[j]/max*100}%"></i>${reference?`<b style="left:${100/max*100}%"></b>`:''}</div></div>`).join('')}${reference?`<div class="rr-refmark"><i></i> Россия в среднем · 100 %</div>`:''}</figure>`
 }
 function timeLine(items){
  return `<ol class="rr-events">${items.map(([date,event])=>`<li><strong>${sansWrap(date)}</strong><span>${sansWrap(event)}</span></li>`).join('')}</ol>`
 }
 function opening(b){
  const [h,t]=checks[b]
  let graph
  if(b===1){
   graph=chart(['2014 год','2024 год'],[1.57,3.4],3.4,2,'Средняя абсолютная ошибка, п. п.')
    +prose('Реальный ВВП, промышленность и сельское хозяйство.','rr-caption')
  }else if(b===2){
   graph=`<dl class="rr-standards">${[['≥ 3','новых прибора прошли испытания'],['≥ 2','внешних заказчика приняли приборы'],['100 %','принятых приборов прошли первое обслуживание']].map(([n,s])=>`<div><dt>${n}</dt><dd>${s}</dd></div>`).join('')}</dl>`
  }else if(b===3){
   graph=timeLine([['2026','Область готовит документы'],['2027','Начинает действовать стратегия'],['2032','Область готовит новые долгосрочные прогнозы']])+prose('2026 + 6 лет = 2032 год.','rr-caption')
  }else if(b===4){
   const parts=A[2024].rows.SF.coeff.slice(0,19)
   const counts=[parts.filter(([l,c])=>l>1&&c>1).length,parts.filter(([l,c])=>l>1&&c<=1).length,parts.filter(([l])=>l<=1).length]
   graph=`<figure class="rr-sectors"><figcaption>19 отраслей СФО по сумме ВРП</figcaption>${['Выше по обоим критериям','Выше только доля в экономике','Доля не выше средней по России'].map((t,j)=>`<div class="rr-sector"><span>${t}</span><b>${counts[j]}</b><div aria-hidden="true">${'<i></i>'.repeat(counts[j])}</div></div>`).join('')}</figure>`
  }else{
   graph=`<figure class="rr-park"><figcaption>Записи о резидентах парков</figcaption><div class="rr-matrix" aria-hidden="true">${'<i></i>'.repeat(75)}</div><div class="rr-key"><span>За пределами города</span><strong>15</strong><span>В Новосибирске</span><strong>60</strong></div></figure>`
  }
  return scene(h,prose(t),graph,'rr-opening rr-mint')
 }
 function forecast(year,rows){
  const j=year===2024?3:1
  const data=rows.slice(1).map(row=>{
   const parse=s=>Number(s.replace(',','.').replace('−','-').split(' ')[0])
   const diff=parse(row[j+1])-parse(row[j])
   return [row[0],row[j],row[j+1],signed(diff,1)]
  })
  const errors=data.map(r=>Math.abs(Number(r[3].replace('−','-').replace(',','.'))))
  return `<div class="rr-year" role="group" aria-label="Год прогноза">${[2014,2024].map(y=>`<button data-rr-year="${y}" aria-pressed="${y===year}">${y} год</button>`).join('')}</div>
   ${numbers([['Прирост за год','Прогноз','Факт','Разница,\nп. п.'],...data],'rr-amount','Прогноз и факт за '+year+' год')}
   <p class="rr-formula" aria-live="polite">Средняя абсолютная ошибка за ${year} год<br><strong>(${errors.map(v=>num(v,1)).join(' + ')}) / 3 = ${num(errors.reduce((a,b)=>a+b)/3,2)} п. п.</strong></p>`
 }
 function service(done=false){
  return `<div class="rr-service">
   <div class="rr-checks" aria-hidden="true">${[1,2,3,4].map(i=>`<span class="${i===4&&!done?'rr-empty':''}">${i===4&&!done?'4':'<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7"/></svg>'}</span>`).join('')}</div>
   <div aria-live="polite"><strong>${done?'100':'75'} %</strong><p>${done?'Все четыре прибора обслужены. Условие по сервису выполнено.':'Обслужены три прибора из четырёх. Условие по сервису ещё не выполнено.'}</p></div>
   <button class="btn primary" data-reader="service" aria-pressed="${done}">${done?'Вернуть исходный пример':'Обслужить четвёртый прибор'}</button></div>`
 }
 function slide(b,p,v){
  if(p===1)return opening(b)
  const key=b*10+p
  const {title,rows,intro,note,side,chart:bars}=v
  const body=prose(intro)+prose(note,'rr-note')
  switch(key){
  case 12:return scene(title,prose('Из фактического прироста вычитаем прогноз Минэкономразвития. Знак показывает, оказался ли результат выше или ниже ожиданий.')+prose('При расчёте средней ошибки берём модули отклонений. Так ошибки с разными знаками не погашают друг друга.','rr-note'),forecast(2024,rows),'rr-data')
  case 13:return scene(title,prose(side),chart(bars.cats,bars.vals,5.6,1,'Абсолютная ошибка прогноза на 2024 год, п. п.'),'rr-mint')
  case 14:return scene(title,body,numbers(rows,'rr-amount',title),'rr-data')
  case 22:{
   const values=rows.slice(1).map(row=>parseInt(row[1],10))
   return scene(title,body,`<div class="rr-weights" aria-hidden="true">${values.map(n=>`<i style="flex:${n}">${n} %</i>`).join('')}</div>`+numbers(rows,'rr-tasks',title),'rr-data')
  }
  case 23:return scene(title,body,numbers(rows,'rr-deadlines',title),'rr-data')
  case 24:return scene(title,prose('Условный пример. Два внешних заказчика приняли четыре прибора с разными заводскими номерами. По плану к концу 2030 года изготовитель должен обслужить всю принятую партию.')+prose(note,'rr-note'),service(),'rr-mint')
  case 32:return `<div class="rr-wide"><h1 id="rr-heading">${title}</h1>${prose(intro)}${numbers(rows,'rr-schedule',title)}${prose(note,'rr-note')}</div>`
  case 33:return scene(title,body,numbers(rows,'rr-terms',title),'rr-data')
  case 34:return scene(title,prose('В Новосибирской области долгосрочный прогноз уточнили меньше чем через три года после утверждения. Для этого не пришлось ждать очередного выпуска.')+prose(note,'rr-note'),timeLine([['Декабрь 2021 г.','Правительство области утвердило прогноз на 2022–2036 годы постановлением № 564-п.'],['6 августа 2024 г.','Область уточнила действующий прогноз постановлением № 371-п.']]),'rr-mint rr-real')
  case 42:return scene(title,prose('У десяти отраслей доля в экономике округа выше российской. Две из них также превышают средний уровень по добавленной стоимости на жителя. Здесь базой служит сумма ВРП.')+prose('Для строительства Кдп равен 0,9324 по региональным счетам и 1,0447 по национальным. Разница возникает из-за оценки ВДС отрасли по России.','rr-note')+`<p class="rr-note">${workPage(4,17,'Сравнить расчёты на с. 17')}</p>`,numbers([...rows,['Строительство','1,208','0,932','Нет']],'rr-amount rr-coeff',title),'rr-data')
  case 43:return scene(title,prose(side),chart(bars.cats,bars.vals,125,1,'Добавленная стоимость на жителя в 2024 году относительно уровня России',true),'rr-mint')
  case 44:return scene(title,body,numbers(rows,'rr-amount rr-past',title),'rr-data')
  case 52:return scene(title,body,numbers(rows,'rr-forms',title),'rr-data')
  case 53:return scene(title,body,numbers(rows,'rr-benefits',title),'rr-data')
  case 54:return scene(title,prose(intro)+prose('Если в городе восемь прежних мест закрылись, область получила лишь четыре новых места. Для оценки пользы площадки стоит также учитывать заказы у местных поставщиков.','rr-note'),
   `<figure class="rr-jobs"><figcaption>Как изменилась занятость</figcaption><div class="rr-transfer">${[['Линёво','+12'],['Новосибирск','−8'],['Область в целом','+4']].map(([t,n])=>`<div><span>${t}</span><strong>${n}</strong></div>`).join('')}</div></figure>`,'rr-mint')
  }
 }

 let current=0
 const isFull=()=>document.body.classList.contains('rr-full')
 const closeScreen='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/></svg>'
 const screenLabel=()=>isFull()?'Выйти из полноэкранного режима':'На весь экран'
 function top(b){
  const tabs=topics.slice(1).map((t,j)=>`<a data-rr-link href="${deckUrl(j+1,1)}" ${j+1===b?'aria-current="true"':''}><span>${I(j+1)}</span>${t}</a>`).join('')
  return `<div class="rr-head"><nav class="rr-books" aria-label="Презентации по работам">${tabs}</nav>
   <label class="rr-pick"><select aria-label="Выбрать презентацию">${opts(topics.slice(1).map((t,j)=>[j+1,I(j+1)+'  '+t]),b)}</select>${ic('caret',19)}</label>
   <div class="rr-other">${themeSwitch}${glyph('files','Скачать презентации',ic('download',20))}${glyph('full',screenLabel(),isFull()?closeScreen:ic('fullscreen',20))}</div></div>`
 }
 function controls(b,p,v){
  const n=pos(b,p),next=n===20?'Сначала':p===4?'Следующая работа':'Дальше'
  const pageLinks=Array.from({length:4},(_,j)=>{
   const title=j?books[b].pages[j-1].title:checks[b][0]
   const label='Слайд '+(j+1)+'. '+title
   return `<a data-rr-link class="rr-dot" href="${deckUrl(b,j+1)}" aria-label="${esc(label)}" title="${esc(label)}" ${j+1===p?'aria-current="step"':''}></a>`
  }).join('')
  return `<div class="rr-actions">
   <div class="rr-tools"><button data-reader="sources" aria-haspopup="dialog">${ic('book',19)} ${v.ref[1].length?'Источники':'Обоснование'}</button><a href="${artlink(b)}">К работе ${ic('arrow',18)}</a><a href="#/seminar/${b}">Вопросы ${ic('arrow',18)}</a>
   ${glyph('share','Скопировать ссылку на слайд',ic('link',20))}</div>
   <nav class="rr-pager" aria-label="Переключение слайдов">
    ${n>1?`<a class="round rr-prev" data-rr-link href="${address(n-1)}" aria-label="Предыдущий слайд" title="Предыдущий слайд">${ic('back',23)}</a>`:`<button class="round rr-prev" disabled aria-label="Предыдущий слайд">${ic('back',23)}</button>`}
    <div class="rr-progress">${pageLinks}</div><span class="rr-count" aria-label="Слайд ${p} из 4">${p} из 4</span>
    <a class="btn primary rr-next" data-rr-link href="${address(n===20?1:n+1)}" aria-label="${next}"><span>${next}</span>${ic('arrow',22)}</a>
   </nav>
  </div>`
 }
 function refs(b,p,v){
  const [page,ids,label]=v.ref
  return `<dialog class="rr-sources" aria-labelledby="rr-reference-title">
   <div class="rr-dialoghead"><h2 id="rr-reference-title">${ids.length?'Источники слайда':'Обоснование'}</h2><form method="dialog"><button class="round" aria-label="Закрыть" autofocus>${ic('close')}</button></form></div>
   <p>${esc(label)}</p><div class="rr-page">${workPage(b,page,'Открыть работу '+b+' на с. '+page)}</div>
   ${b===4&&p<=2?`<div class="rr-note">${link(D[4].sources[13],'ВДС в национальных счетах Росстата, лист «1»')}&nbsp; ${workPage(4,17,'Оба расчёта на с. 17')}</div>`:''}
   ${ids.length?`<ol>${ids.map(n=>`<li value="${n}">${link(D[b].sources[n-1])}</li>`).join('')}</ol>`:prose('Условия, сроки и критерии проверки предложили авторы проекта. Их можно сверить с описанием мероприятия в работе.')}
   </dialog>`
 }
 function page(){
  const [,b0,p0]=route(),b=clip(b0,5,1)||1,p=clip(p0,4,1)||1
  const v=p===1?books[b]:books[b].pages[p-2]
  return `<section class="wrap rr-reader" aria-label="Презентации" data-book="${b}" data-index="${p}">
   ${top(b)}
   <article class="rr-frame" aria-labelledby="rr-heading" aria-roledescription="слайд" data-no="${b}${p}">${slide(b,p,v)}</article>
   ${controls(b,p,v)}
   ${credits('work-credits rr-sign','Авторы')}
   ${refs(b,p,v)}
  </section>
  <section class="wrap paper deck-list" aria-labelledby="rr-file-title"><h2 id="rr-file-title" tabindex="-1">Файлы презентаций</h2>${credits('work-credits','Авторы')}
  <p class="lead">В каждой презентации четыре слайда. Выберите название работы для просмотра на сайте или скачайте файл.</p>${deckShelf()}</section>`
 }
 function leave(){current=0;document.body.classList.remove('rr-full')}
 function move(n,focus=''){
  if(n<1||n>20)return
  replaceRoute(address(n).slice(2))
  render()
  if(focus)$(focus)?.focus({preventScroll:true})
 }
 function screen(on){
  document.body.classList.toggle('rr-full',on)
  const el=$('[data-reader="full"]')
  if(!el)return
  el.title=screenLabel()
  el.setAttribute('aria-label',el.title)
  el.innerHTML=(on?closeScreen:ic('fullscreen',20))+'<span class="rr-tool-label">'+(on?'Свернуть':'На весь экран')+'</span>'
  window.scrollTo(0,0)
 }
 function toggleScreen(){
  const on=!isFull()
  screen(on)
  if(on)document.documentElement.requestFullscreen?.().catch(()=>{})
  else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 }
 function mount(){
  const root=$('.rr-reader'),b=+root.dataset.book,p=+root.dataset.index
  const previous=current
  const files=[...document.querySelectorAll('.deck-list .shelf-work')]
  const file=files[b-1]
  file.classList.add('rr-current-file')
  const download=$('.rr-other [data-reader="files"]')
  download.title='Скачать презентацию «'+books[b].name+'» в PDF или PowerPoint'
  download.setAttribute('aria-label',download.title)
  files.forEach((row,j)=>row.querySelector('h3 a').addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button>0)return
   e.preventDefault()
   move(pos(j+1,1))
  }))
  current=pos(b,p)
  document.title=books[b].name+' · Слайд '+p+' из 4 · Атлас Сибири'
  if(previous&&previous!==current){
   displayMotion($('.rr-frame'),current>previous?13:-13,true,225)
   atlasUI.announce('Работа '+b+'. Слайд '+p+' из 4. '+$('.rr-frame h1').innerText)
  }
  const sc=$('.rr-sources')
  sc.addEventListener('click',e=>{
   if(e.target!==sc)return
   const r=sc.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sc.close()
  })
  const select=$('.rr-pick select')
  select.addEventListener('change',()=>move(pos(+select.value,1),'.rr-pick select'))
  const frame=$('.rr-frame')
  let start
  frame.addEventListener('touchstart',ev=>{
   start=ev.touches.length===1&&!ev.target.closest('button,a,select')?ev.touches[0]:null
  },{passive:true})
  frame.addEventListener('touchcancel',()=>start=null)
  frame.addEventListener('touchend',ev=>{
   if(!start||window.getSelection()?.toString())return
   const dx=ev.changedTouches[0].clientX-start.clientX,dy=ev.changedTouches[0].clientY-start.clientY
   start=null
   if(Math.abs(dx)>55&&Math.abs(dx)>1.65*Math.abs(dy))move(current+(dx<0?1:-1))
  },{passive:true})
  root.addEventListener('click',async e=>{
   const el=e.target.closest('button,a')
   if(!el||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return
   if(el.hasAttribute('data-rr-link')){
    e.preventDefault()
    const [,,q,s]=el.hash.split('/'),x=pos(+q,+s)
    const target=el.closest('.rr-books')?'.rr-books [aria-current]':el.classList.contains('rr-dot')?'.rr-dot[aria-current]':el.classList.contains('rr-prev')&&x!==1?'.rr-prev':'.rr-next'
    move(x,el.matches(':focus-visible')?target:'')
    return
   }
   if(el.dataset.rrYear){
    const oldYear=$('.rr-year [aria-pressed=true]')?.getBoundingClientRect().left
    $('.rr-visual').innerHTML=forecast(+el.dataset.rrYear,books[1].pages[0].rows)
    const year=$('.rr-year [aria-pressed=true]')
    year.focus({preventScroll:true})
    if(oldYear!=null)atlasUI.moveSelection(year,oldYear-year.getBoundingClientRect().left)
    displayMotion($('.rr-formula'),4,false,200)
   }
   switch(el.dataset.reader){
   case 'service':
    $('.rr-visual').innerHTML=service(el.getAttribute('aria-pressed')!=='true')
    $('[data-reader="service"]').focus({preventScroll:true})
    displayMotion($('.rr-service strong'),4,false,185)
    break
   case 'sources':sc.showModal();sc.scrollTop=0;break
   case 'full':toggleScreen();break
   case 'files':
    atlasUI.slideDownloads(file,b,p,el)
    break
   case 'share':{
    const base=location.protocol==='file:'?'https://alexeenkoai1.github.io/region-atlas-sfo/':location.href.split('#')[0]
    const url=base+deckUrl(b,p)
    try{await navigator.clipboard.writeText(url);toast('Ссылка на слайд скопирована')}
    catch{atlasUI.manualLink(url,el)}
    break
   }
   }
  })
 }
 document.addEventListener('fullscreenchange',()=>{
  if(!document.fullscreenElement&&isFull())screen(false)
 })
 document.addEventListener('keydown',e=>{
  if(!current||e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.target.closest('select,input,textarea,dialog,[contenteditable="true"]')||$('dialog[open]')||!$('#mobile-menu')?.hidden)return
  if(e.key==='Escape'&&isFull()){e.preventDefault();toggleScreen();return}
  if($('.rr-reader').getBoundingClientRect().bottom<innerHeight*.28||e.target.closest('.deck-list,#foot'))return
  const n=({ArrowRight:current+1,ArrowLeft:current-1,PageDown:current+1,PageUp:current-1,Home:current-(current-1)%4,End:current+3-(current-1)%4})[e.key]
  if(n!==undefined){e.preventDefault();if(n!==current)move(n)}
 })
 return {page,mount,leave}
})()
