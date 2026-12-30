/**
 * Localized product body copy (summary / tag / highlights / applications).
 *
 * 英文原文仍在 App.tsx 的 products 数据里；这里只补充译文，渲染时按 locale 取用，缺失则回退英文。
 * 译文只翻译原意，不新增参数或认证表述。
 */
export interface ProductText {
  summary: string;
  tag: string;
  highlights: string[];
  applications: string[];
}

export const PRODUCT_TEXT_ZH: Record<string, ProductText> = {
  'box-substation': {
    summary: '户外成套预装式箱式变电站，将中压开关设备、高效电力变压器与低压配电单元集成在模块化、耐候的分隔舱体内。',
    tag: '户外配电',
    highlights: [
      '模块化三舱物理隔离（高压室、变压器舱、低压室）',
      '智能双温控通风：自动恒温强制风冷与 PTC 防凝露加热器',
      '高等级防腐外壳（镀铝锌板、不锈钢、GRC 或 100mm 西伯利亚夹芯板）',
      '工厂预装接线、通过例行试验，现场并网即可投入使用',
    ],
    applications: [
      '集中式光伏升压撬装站',
      '风电场汇集与配电',
      '城市市政电网变电站基础设施',
      '重型工业制造园区',
      '矿山、油气田偏远微电网',
    ],
  },
  'mv-lv-switchgear': {
    summary: '高性能抽出式金属铠装开关柜成套装置，四隔室分隔（LSC2B-PM）、IAC AFLR 31.5kA 内部电弧等级，集成 SCADA 微机保护。',
    tag: '保护与控制',
    highlights: [
      'KYN28A-24 / KYN28A-12 空气绝缘抽出式真空开关柜，具备完整五防联锁',
      '符合 IEC 62271-200 与俄罗斯 GOST 14693 / GOST 15150 标准，适应严苛重工业电网',
      'LSC2B-PM 最高服务连续性等级，顶部设专用泄压活门',
      'Form 4b / Form 4a 内部隔室分隔，适用于智能电机控制中心（MNS / GCS / Blokset）',
      '集成数字保护继电器（GE Multilin / 施耐德 / ABB / 飞驰 FPC）与 IEC 61850 遥测',
    ],
    applications: [
      '发电与变电站控制室',
      '商业高层建筑变电站',
      '大型钢铁与石化联合装置',
      '超大规模数据中心中压配电',
      '采矿与水处理基础设施',
    ],
  },
  'prefabricated-cabins': {
    summary: '重型集装箱式变电站解决方案（E-House / BMZ），预集成中低压开关柜、直流 UPS、暖通与消防系统，适用于集中式光伏、储能（BESS）与矿区微电网。',
    tag: '模块化储能与电网',
    highlights: [
      '标准 ISO 海运集装箱尺寸（20 尺、40 尺、45 尺或定制多模块拼接）',
      '预集成内部桥架、直流电池、智能暖通、自动气溶胶灭火与 SCADA',
      '保温等级适应极端沙漠高温（+55°C）或西伯利亚严寒（-60°C）环境',
      '现场土建与调试周期最多缩短 75%',
    ],
    applications: [
      '集中式光伏与风电升压汇集站',
      'BESS 电池储能变流系统',
      '偏远矿区与油田模块化变电站',
      '岛屿与离网国防微电网',
    ],
  },
  'dry-type-transformers': {
    summary: '阻燃自熄环氧树脂浇注干式电力变压器，专为户内变电站、超高层建筑、数据中心与地下铁路设计，局部放电低于 5 pC。',
    tag: '户内安全供电',
    highlights: [
      '纯电解铜箔绕组，真空浇注石英填料环氧树脂',
      '通过 F 级 / H 级绝缘（155°C / 180°C）认证，F1 级自熄阻燃',
      '极低局部放电（< 5 pC）与低负载损耗，符合 IEC 60076-11 生态设计',
      '三相绕组内置 PT100 铂电阻温度传感器，配数字风机冷却控制器',
      '具备较高抗突发短路电动力的能力',
    ],
    applications: [
      '高层写字楼与商业广场',
      '地铁与地下轨道交通牵引供电',
      '医院与机场洁净配电室',
      '超大规模数据中心与服务器园区',
      '半导体洁净厂房',
    ],
  },
  'oil-immersed-transformers': {
    summary: '波纹油箱全密封油浸式电力变压器，具备高过载能力、可靠耐候与低运行损耗，符合 IEC 60076、IEEE C57 及 GOST 11677。',
    tag: '电网变电站',
    highlights: [
      '波纹片油箱设计实现热膨胀而无需储油柜，油与空气完全隔离',
      '高等级取向硅钢片铁芯，多级阶梯叠装，空载损耗降低 25%',
      '真空注油工艺消除气泡，击穿电压 > 55 kV',
      '高介电矿物绝缘油或可降解合成酯，满足极端环境安全要求',
      '设计寿命 30 年以上免维护，C5-M 重防腐涂层',
    ],
    applications: [
      '国家电网与一次变电站',
      '光伏与风电新能源升压',
      '大型石化与冶金联合企业',
      '矿区电力枢纽与农业电气化电网',
    ],
  },
  'distribution-boxes': {
    summary: '标准化或定制设计的壁挂式、落地式低压配电箱，适用于电机控制、照明与动力支路。',
    tag: '末端配电控制',
    highlights: [
      '模块化清晰布局，母排隔离、电缆进线导管',
      '可选智能计量、漏电保护与浪涌保护器',
      '厚料冷轧钢板箱体，静电喷塑',
      '可定制断路器组合（ABB、施耐德、正泰等）',
    ],
    applications: ['工厂电机控制中心', '商业暖通与泵站', '住宅配电', '车间照明与插座供电'],
  },
  'psa-nitrogen-generator': {
    summary: '飞驰自主研发的高纯度变压吸附（PSA）与膜分离制氮成套装置，适用于煤矿井下惰化、瓦斯抑爆、石化管道吹扫与冶金热处理。',
    tag: '飞驰自主气体分离',
    highlights: [
      '飞驰 FC-N2 自主碳分子筛（CMS）PSA 气体分离技术',
      '氮气纯度 95%～99.999% 可调，流量 50～3000 Nm³/h',
      '取得 MA/KA 矿用安全标志认证，Ex d I / Ex d II 隔爆型',
      '西门子 PLC 触摸屏智能控制，氧含量在线监测与不合格气体自动排放',
      '重型撬装框架或矿车底盘，便于井下移动与现场快速部署',
    ],
    applications: ['煤矿采空区注氮防灭火', '瓦斯抑爆与环境惰化', '石油天然气管道置换吹扫', '冶金金属热处理与激光辅助气'],
  },
  'blokset-switchgear': {
    summary: '施耐德电气官方授权 Blokset，提供经型式试验的 Form 4b 内部隔室分隔、高操作安全性与智能母排温度监测，适用于重载电网与工业枢纽。',
    tag: '施耐德电气授权',
    highlights: [
      '施耐德电气官方制造授权，原装元件全程可追溯',
      'Form 4b 内部隔室分隔，检修时人员安全最大化',
      '额定母排电流最高 6300 A，短路耐受最高 100 kA / 1 s',
      '集成智能数字电表、热传感诊断与 Modbus / IEC 61850 协议',
    ],
    applications: ['大型电厂与重工业', '高层商业综合体', '汽车整车制造工厂', '机场与海港配电'],
  },
  'unisafe-switchgear': {
    summary: 'ABB 全面授权空气绝缘金属铠装中压开关柜，具备五防机械联锁、兼容 VD4/HVX 断路器，并通过 IAC AFLR 内部电弧安全试验验证。',
    tag: 'ABB 战略授权',
    highlights: [
      'ABB 完整技术授权，严格按照 ABB 全球质量标准制造',
      '空气绝缘环保架构，不依赖 SF6 温室气体',
      '内部电弧等级 IAC AFLR 31.5 kA / 1 s 与 50 kA / 1 s 均获认证',
      '配备 ABB VD4 真空断路器或 HVX 手车式断路器',
    ],
    applications: ['国家电网（国网 / 南网）', '地铁地下轨道牵引', '石化与煤化工炼化装置', '海外 EPC 发电项目'],
  },
  'mdmax-digital-switchgear': {
    summary: '在 ABB 授权下制造的前沿数字化开关柜，具备母排温度实时无线监测、预测性维护算法与云端 SCADA 无缝集成。',
    tag: 'ABB 数字化智能',
    highlights: [
      'ABB 授权下一代智能模块化开关柜平台',
      '全部母排接头采用非接触红外与无线实时温度传感',
      '智能微动开关触点监测抽屉插入深度与操作次数',
      '无缝连接 SCADA、DCS、能源管理系统与云平台看板',
    ],
    applications: ['超大规模数据中心', '智能数字化变电站', '半导体洁净车间', '连续流程化工厂'],
  },
  'solid-thermal-storage': {
    summary: '高压固体蓄热式电供热机组，利用低谷电与富余可再生能源，持续提供清洁蒸汽、供热与工业热能。',
    tag: '清洁供热与削峰填谷',
    highlights: [
      '利用夜间低谷电与富余风电、光伏',
      '固体陶瓷蓄热介质，最高可安全升温至 750°C',
      '50 kW～20 MW 模块化输出，满足集中供热与工业蒸汽',
      '集成智能 PLC 自动控制，支持全无人值守运行',
    ],
    applications: ['集中供热', '工业绿色蒸汽制备', '可再生能源弃电消纳', '电网调峰辅助服务'],
  },
};

export type ProductTextLocale = 'zh';

export function localizedProductText(slug: string, locale: string): ProductText | undefined {
  if (locale === 'zh') return PRODUCT_TEXT_ZH[slug];
  if (locale === 'ru') return PRODUCT_TEXT_RU[slug];
  if (locale === 'es') return PRODUCT_TEXT_ES[slug];
  if (locale === 'ja') return PRODUCT_TEXT_JA[slug];
  return undefined;
}
export const PRODUCT_TEXT_RU: Record<string, ProductText> = {
  "box-substation": {
    "summary": "Комплектные трансформаторные подстанции наружной установки (КТП), объединяющие РУ среднего напряжения, силовой трансформатор и РУ низкого напряжения в модульных всёпогодных отсеках.",
    "tag": "Наружное распределение",
    "highlights": [
      "Модульная трёхсекционная компоновка с физическим разделением: РУ ВН, трансформаторный отсек, РУ НН",
      "Интеллектуальная двухконтурная вентиляция: автоматическая принудительная с термостатом и антиконденсационный нагреватель PTC",
      "Высокозащищённый корпус: алюмоцинк, нержавеющая сталь, стеклофибробетон или сэндвич-панели 100 мм для Сибири",
      "Заводская сборка и приёмо-сдаточные испытания — подключение к сети «под ключ» на площадке"
    ],
    "applications": [
      "Повышающие КТП для солнечных электростанций (utility-scale)",
      "Сбор и распределение мощности ветропарков",
      "Городская коммунальная сетевая инфраструктура",
      "Промышленные площадки тяжёлого машиностроения",
      "Шахты, нефтегазовые промыслы и удалённые микросети"
    ]
  },
  "mv-lv-switchgear": {
    "summary": "Серия высоконадёжных выкатных шкафов КРУ с металлической изоляцией: разделение на 4 отсека (LSC2B-PM), дуговая стойкость IAC AFLR 31,5 кА, микропроцессорная защита и SCADA.",
    "tag": "Защита и управление",
    "highlights": [
      "Воздушные выкатные вакуумные ячейки KYN28A-24 / KYN28A-12 с полной системой пяти блокировок",
      "Соответствие IEC 62271-200 и ГОСТ 14693 / ГОСТ 15150 для жёстких промышленных сетей",
      "Класс LSC2B-PM по непрерывности обслуживания, каналы сброса давления в верхней части",
      "Разделение отсеков Form 4b / Form 4a для интеллектуальных центров управления двигателями (MNS / GCS / Blokset)",
      "Цифровые реле защиты (GE Multilin / Schneider / ABB / Feichi FPC) и телеметрия IEC 61850"
    ],
    "applications": [
      "Генерирующие компании и диспетчерские подстанции",
      "Трансформаторные подстанции высотных коммерческих зданий",
      "Крупные металлургические и нефтехимические комбинаты",
      "Распределение СН в гипермасштабируемых ЦОД",
      "Инфраструктура шахт и водоподготовки"
    ]
  },
  "prefabricated-cabins": {
    "summary": "Тяжёлые блочно-модульные подстанции (E-House / БМЗ) с предварительно смонтированными РУ ВН/НН, цепями постоянного тока, ИБП, ОВиК и пожарной защитой для солнечных, накопительных и шахтных микросетей.",
    "tag": "Модульная энергетика и сети",
    "highlights": [
      "Стандартные размеры морских контейнеров ISO (20, 40, 45 футов или индивидуальная стыковка модулей)",
      "Шинопроводы, цепи АБ, интеллектуальная вентиляция, автоматическое аэрозольное пожаротушение и SCADA",
      "Теплоизоляция для пустынь (+55 °C) и сибирских морозов (−60 °C)",
      "Сокращение сроков строительства и пусконаладки до 75 %"
    ],
    "applications": [
      "Повышающие и сборные подстанции солнечных и ветровых электростанций",
      "Преобразовательные системы BESS (накопители энергии)",
      "Модульные подстанции удалённых рудников и месторождений",
      "Островные и автономные микросети"
    ]
  },
  "dry-type-transformers": {
    "summary": "Сухие трансформаторы с литой эпоксидной изоляцией и самозатухающими свойствами для внутренних подстанций, высотных зданий, ЦОД и метро; частичные разряды менее 5 пКл.",
    "tag": "Пожаровзрывобезопасное питание",
    "highlights": [
      "Обмотки из электролитической медной фольги, вакуумная заливка эпоксидной смолой с кварцевым наполнителем",
      "Класс изоляции F / H (155 °C / 180 °C), самозатухание класса F1",
      "Минимальные частичные разряды (< 5 пКл) и малые потери холостого хода по IEC 60076-11",
      "Термодатчики PT100 в трёх обмотках и цифровой контроллер вентиляторов",
      "Высокая стойкость к электродинамическим нагрузкам КЗ"
    ],
    "applications": [
      "Высотные офисы и торговые комплексы",
      "Тяговое электроснабжение метро и железных дорог",
      "Чистые распределительные пункты больниц и аэропортов",
      "Гипермасштабируемые ЦОД и серверные кампусы",
      "Чистые помещения полупроводниковых заводов"
    ]
  },
  "oil-immersed-transformers": {
    "summary": "Герметичные масляные трансформаторы с гофрированным баком: высокая перегрузочная способность, надёжная защита от атмосферных воздействий и низкие потери по IEC 60076, IEEE C57 и ГОСТ 11677.",
    "tag": "Сетевые подстанции",
    "highlights": [
      "Гофрированные стенки бака обеспечивают тепловое расширение без расширительного бачка; масло полностью изолировано от воздуха",
      "Магнитопровод из высокоориентированной кремнистой стали со ступенчатой шихтовкой: потери ХХ ниже на 25 %",
      "Вакуумная заливка масла исключает пузырьки; пробивное напряжение масла > 55 кВ",
      "Высококачественное минеральное или биоразлагаемое синтетическое эфирное масло для экстремальных условий",
      "Срок службы 30+ лет без обслуживания, антикоррозийное покрытие C5-M"
    ],
    "applications": [
      "Магистральные подстанции сетевых компаний",
      "Повышающие подстанции солнечной и ветровой генерации",
      "Крупные нефтехимические и металлургические комбинаты",
      "Шахтные узлы питания и сельские электрические сети"
    ]
  },
  "distribution-boxes": {
    "summary": "Стандартные или изготовленные на заказ щиты НН настенного и напольного исполнения для управления двигателями, освещения и распределения силовых цепей.",
    "tag": "Терминальное распределение",
    "highlights": [
      "Модульная компоновка с изолированными шинами и кабельными вводами",
      "Опции: интеллектуальный учёт электроэнергии, УЗО, ограничители перенапряжений",
      "Корпус из толстой холоднокатаной стали с порошковой окраской",
      "Индивидуальный подбор аппаратов защиты (ABB, Schneider Electric, Chint и др.)"
    ],
    "applications": [
      "Центры управления двигателями на заводах",
      "Инженерные системы и насосные станции зданий",
      "Распределение в жилых комплексах",
      "Освещение и розеточные сети цехов"
    ]
  },
  "psa-nitrogen-generator": {
    "summary": "Собственная разработка Feichi: установки PSA и мембранного разделения азота высокой чистоты для инертизации в шахтах, предотвращения взрывов метана, продувки трубопроводов и термообработки металла.",
    "tag": "Собственная технология разделения газов",
    "highlights": [
      "Собственная технология PSA на углеродных молекулярных ситах (CMS) FC-N2",
      "Чистота азота 95–99,999 %, производительность 50–3000 Нм³/ч",
      "Сертификация безопасности MA/KA, взрывозащита Ex d I / Ex d II",
      "ПЛК Siemens с сенсорной панелью, контроль O2 онлайн и автоматический сброс некондиционного газа",
      "Тяжёлая рама на салазках или шахтная колёсная тележка для быстрого монтажа"
    ],
    "applications": [
      "Азотное пожаротушение выработанных пространств угольных шахт",
      "Предотвращение взрывов метана и инертизация среды",
      "Продувка и вытеснение среды в нефтегазовых трубопроводах",
      "Термообработка металла и вспомогательные газы лазерной резки"
    ]
  },
  "blokset-switchgear": {
    "summary": "Официально авторизованный Blokset Schneider Electric: типовые испытания Form 4b, максимальная безопасность обслуживания и интеллектуальный контроль температуры шин для ответственных сетей и промышленных узлов.",
    "tag": "Авторизация Schneider Electric",
    "highlights": [
      "Официальная производственная лицензия Schneider Electric, прослеживаемость оригинальных компонентов",
      "Разделение отсеков Form 4b для максимальной безопасности персонала при обслуживании",
      "Номинальный ток главных шин до 6300 А, стойкость КЗ до 100 кА / 1 с",
      "Интеллектуальные счётчики, тепловая диагностика, протоколы Modbus / IEC 61850"
    ],
    "applications": [
      "Крупные электростанции и тяжёлая промышленность",
      "Высотные коммерческие комплексы",
      "Автомобильные заводы",
      "Распределение энергии аэропортов и портов"
    ]
  },
  "unisafe-switchgear": {
    "summary": "Полностью авторизованные ABB ячейки КРУ с воздушной изоляцией: пятикратная механическая блокировка, совместимость с выключателями VD4/HVX, подтверждённая дуговая стойкость IAC AFLR.",
    "tag": "Стратегическая лицензия ABB",
    "highlights": [
      "Полная техническая лицензия ABB, производство по глобальным стандартам качества ABB",
      "Воздушная экологичная изоляция без парникового газа SF6",
      "Дуговая стойкость IAC AFLR 31,5 кА / 1 с и 50 кА / 1 с",
      "Оснащение вакуумными выключателями ABB VD4 или выкатными HVX"
    ],
    "applications": [
      "Магистральные сети (State Grid / China Southern Power Grid)",
      "Тяговое электроснабжение метро",
      "Нефтехимические и углехимические установки",
      "Зарубежные EPC-проекты генерации"
    ]
  },
  "mdmax-digital-switchgear": {
    "summary": "Передовые цифровые шкафы производства по лицензии ABB: беспроводной контроль температуры шин, предиктивная диагностика и бесшовная интеграция с облачной SCADA.",
    "tag": "Цифровая платформа ABB",
    "highlights": [
      "Авторизованная ABB платформа интеллектуальных модульных шкафов нового поколения",
      "Бесконтактные ИК и беспроводные датчики температуры всех шинных соединений",
      "Контроль глубины вката и числа операций выкатных блоков микропереключателями",
      "Интеграция со SCADA, DCS, АСУЭ и облачными панелями"
    ],
    "applications": [
      "Гипермасштабируемые ЦОД",
      "Цифровые подстанции",
      "Чистые помещения полупроводниковых производств",
      "Непрерывные химические производства"
    ]
  },
  "solid-thermal-storage": {
    "summary": "Высоковольтные электронагревательные установки с твердым аккумулированием тепла, использующие ночной тариф и избыточную возобновляемую энергию для производства пара, теплоснабжения и технологического тепла.",
    "tag": "Чистое тепло и выравнивание нагрузки",
    "highlights": [
      "Использование ночного тарифа и избыточной энергии ветра/солнца",
      "Твердый керамический аккумулятор, безопасный нагрев до 750 °C",
      "Модульная мощность 50 кВт – 20 МВт для централизованного тепла и пара",
      "Интеллектуальное управление ПЛК, полностью автоматический режим без персонала"
    ],
    "applications": [
      "Централизованное теплоснабжение",
      "Экологичное производство пара для промышленности",
      "Утилизация избытков ВИЭ",
      "Услуги регулирования нагрузки сети"
    ]
  }
};


export const PRODUCT_SPECS_ZH: Record<string, Record<string, string>> = {
  "box-substation": {
    "ratedVoltage": "6 kV / 10 kV / 24 kV / 35 kV（高压）→ 0.4 kV（低压）（50/60 Hz）",
    "ratedCapacity": "50 kVA - 2500 kVA（可定制至 3150 kVA / 4000 kVA）",
    "ipRating": "IP43 / IP54（户外外壳）/ IP2X（内部隔室）",
    "ambientTemp": "-60°C 至 +45°C（ГОСТ УХЛ1 西伯利亚型 / 沙漠 +50°C）",
    "enclosureMaterial": "镀铝锌钢板 / 304 不锈钢 / GRC 复合板 / 100mm 聚氨酯夹芯板",
    "shortCircuitWithstand": "20 kA / 25 kA / 31.5 kA（1 s / 3 s 耐受）"
  },
  "mv-lv-switchgear": {
    "ratedVoltage": "0.4 kV、6 kV、10 kV、24 kV、35 kV（50 Hz / 60 Hz）",
    "ratedCapacity": "主母排额定电流最高 4000 A（馈线最高 3150 A）",
    "ipRating": "IP40 / IP42 / IP54（户内/户外可定制）",
    "ambientTemp": "-40°C 至 +45°C（ГОСТ УХЛ3 / УХЛ1，配智能 PTC 防凝露加热器）",
    "enclosureMaterial": "2.0mm 镀铝锌钢板数控加工，电镀锌门板",
    "shortCircuitWithstand": "热稳定：最高 50 kA / 4s | 动稳定峰值：最高 125 kA | 内部电弧：IAC AFLR 31.5 kA / 1s"
  },
  "prefabricated-cabins": {
    "ratedVoltage": "按项目单线图定制（10kV、35kV、110kV GIS / AIS）",
    "ratedCapacity": "支持最高 5000 kVA BESS 变流撬装或 110kV 变电站控制室",
    "ipRating": "IP55 / IP65 全天候全焊接密封集装箱外壳",
    "ambientTemp": "-60°C 至 +55°C（极寒西伯利亚 / 中东高温沙漠）",
    "enclosureMaterial": "耐候钢（Cor-Ten）配 C5-M 海洋级多层防腐涂层",
    "shortCircuitWithstand": "按项目单线图规格与抗震设防要求设计"
  },
  "dry-type-transformers": {
    "ratedVoltage": "6 kV、10 kV、20 kV、35 kV（高压）/ 0.4 kV（低压）（50/60 Hz）",
    "ratedCapacity": "30 kVA - 3150 kVA（可工程定制至 5000 kVA）",
    "ipRating": "IP00（铁芯与绕组）/ IP20 / IP23 / IP31（带防护外壳）",
    "ambientTemp": "-25°C 至 +40°C（西伯利亚特殊型可低至 -40°C）",
    "enclosureMaterial": "冷轧钢板 / 304 不锈钢外壳，带通风百叶",
    "shortCircuitWithstand": "经国家高压电器质量检验中心按 IEC 60076-11 认证"
  },
  "oil-immersed-transformers": {
    "ratedVoltage": "6 kV / 10 kV / 24 kV / 35 kV / 66 kV / 110 kV（高压）→ 0.4 kV / 6.3 kV / 10.5 kV（低压）",
    "ratedCapacity": "50 kVA - 63,000 kVA（可按电网变电站工程定制）",
    "ipRating": "IP55 / IP65 户外防水全密封",
    "ambientTemp": "-60°C 至 +50°C（ГОСТ 15150-69 УХЛ1 西伯利亚型）",
    "enclosureMaterial": "厚钢板油箱，热浸镀锌并机器人焊接波纹散热片",
    "shortCircuitWithstand": "通过国家级高压实验室动、热稳定短路型式试验"
  },
  "distribution-boxes": {
    "ratedVoltage": "AC 220 V / 380 V / 415 V / 690 V",
    "ratedCapacity": "进线断路器额定电流 63 A - 800 A",
    "ipRating": "IP30（户内）/ IP54（户外防雨）",
    "ambientTemp": "-25°C 至 +40°C",
    "enclosureMaterial": "电镀锌冷轧钢板，静电喷塑",
    "shortCircuitWithstand": "15 kA - 35 kA（1 s）"
  },
  "psa-nitrogen-generator": {
    "ratedCapacity": "50 - 3000 Nm³/h（氮气纯度 95% - 99.999%）",
    "ipRating": "IP55 / Ex d I Mb（矿用隔爆型）",
    "ambientTemp": "-20°C 至 +45°C（可连续重载运行）",
    "enclosureMaterial": "重型撬装钢架 / 矿车移动底盘",
    "shortCircuitWithstand": "集成隔爆磁力启动器，带过载与漏电保护"
  },
  "blokset-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / 施耐德技术标准",
    "ratedCapacity": "主母排：最高 6300 A | 分断：最高 100 kA",
    "ipRating": "IP31 / IP42 / IP54（可定制）",
    "ambientTemp": "-25°C 至 +40°C（降容可至 +55°C）",
    "enclosureMaterial": "镀铝锌重型钢架，静电粉末喷涂",
    "shortCircuitWithstand": "100 kA / 1s（热稳定）| 220 kA（动稳定峰值）"
  },
  "unisafe-switchgear": {
    "ratedCapacity": "主母排：630 A ~ 4000 A | 分断：25 kA ~ 50 kA/3s",
    "ipRating": "IP4X（外壳）/ IP2X（隔室之间）",
    "ambientTemp": "-40°C 至 +40°C（兼容 ГОСТ УХЛ1）",
    "enclosureMaterial": "2.0mm 高等级镀铝锌钢板，多折弯模块化结构",
    "shortCircuitWithstand": "50 kA / 3s（热稳定）| 125 kA（峰值耐受）"
  },
  "mdmax-digital-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / ABB 数字化标准",
    "ratedCapacity": "主母排最高 6300 A | 短路 80 kA / 100 kA",
    "ipRating": "IP30 / IP40 / IP54",
    "ambientTemp": "-25°C 至 +40°C",
    "enclosureMaterial": "高精度镀锌框架，模块化数字仪表门板",
    "shortCircuitWithstand": "80 kA / 1s | 100 kA / 1s"
  },
  "solid-thermal-storage": {
    "standards": "GB/T 39288 / IEC 60335 / 国家清洁能源标准",
    "ratedVoltage": "AC 0.4 kV / 6 kV / 10 kV（高压直热）",
    "ratedCapacity": "热容量：50 kW ~ 20 MW（可定制）",
    "ipRating": "IP43（户内厂房）/ IP54（集装箱户外）",
    "ambientTemp": "-45°C 至 +40°C（极寒地区运行）",
    "enclosureMaterial": "高效微孔气凝胶与耐火陶瓷保温",
    "shortCircuitWithstand": "集成快速真空接触器与高压熔断器保护"
  }
};

export function localizedProductSpecs(slug: string, locale: string): Record<string, string> | undefined {
  if (locale === 'zh') return PRODUCT_SPECS_ZH[slug];
  if (locale === 'ru') return PRODUCT_SPECS_RU[slug];
  if (locale === 'es') return PRODUCT_SPECS_ES[slug];
  if (locale === 'ja') return PRODUCT_SPECS_JA[slug];
  return undefined;
}

export const PRODUCT_SPECS_RU: Record<string, Record<string, string>> = {
  "box-substation": {
    "ratedVoltage": "6 / 10 / 24 / 35 кВ (ВН) → 0,4 кВ (НН), 50/60 Гц",
    "ratedCapacity": "50–2500 кВА (по заказу до 3150 / 4000 кВА)",
    "ipRating": "IP43 / IP54 (наружный корпус) / IP2X (внутренние отсеки)",
    "ambientTemp": "от −60°C до +45°C (исполнение УХЛ1 для Сибири / +50°C для пустынь)",
    "enclosureMaterial": "Алюмоцинковый лист / нержавеющая сталь AISI 304 / стеклофибробетон / сэндвич-панели 100 мм с ППУ",
    "shortCircuitWithstand": "20 кА / 25 кА / 31,5 кА (термическая стойкость 1 с / 3 с)"
  },
  "mv-lv-switchgear": {
    "ratedVoltage": "0,4 кВ; 6 кВ; 10 кВ; 24 кВ; 35 кВ (50 / 60 Гц)",
    "ratedCapacity": "Номинальный ток главных шин до 4000 А (отходящие линии до 3150 А)",
    "ipRating": "IP40 / IP42 / IP54 (внутреннее / наружное исполнение по заказу)",
    "ambientTemp": "от −40°C до +45°C (ГОСТ УХЛ3 / УХЛ1, антиконденсационный нагреватель PTC)",
    "enclosureMaterial": "Лист алюмоцинка 2,0 мм с ЧПУ-обработкой, оцинкованные двери",
    "shortCircuitWithstand": "Термическая стойкость: до 50 кА / 4 с | Электродинамическая: до 125 кА | Дуга: IAC AFLR 31,5 кА / 1 с"
  },
  "prefabricated-cabins": {
    "ratedVoltage": "по однолинейной схеме проекта (10 / 35 / 110 кВ, КРУЭ / открытое РУ)",
    "ratedCapacity": "до 5000 кВА конвертерных блоков BESS или помещение управления подстанцией 110 кВ",
    "ipRating": "IP55 / IP65, цельнометаллический контейнер круглогодичного исполнения",
    "ambientTemp": "от −60°C до +55°C (Крайний Север / жаркие пустыни Ближнего Востока)",
    "enclosureMaterial": "Атмосферостойкая сталь (Cor-Ten) с морским покрытием C5-M",
    "shortCircuitWithstand": "по однолинейной схеме и требованиям сейсмостойкости проекта"
  },
  "dry-type-transformers": {
    "ratedVoltage": "6 / 10 / 20 / 35 кВ (ВН) / 0,4 кВ (НН), 50/60 Гц",
    "ratedCapacity": "30–3150 кВА (по проекту до 5000 кВА)",
    "ipRating": "IP00 (магнитопровод и обмотки) / IP20 / IP23 / IP31 (в кожухе)",
    "ambientTemp": "от −25°C до +40°C (специальное исполнение для Сибири до −40°C)",
    "enclosureMaterial": "Кожух из холоднокатаной стали / нержавеющей стали AISI 304 с жалюзийной вентиляцией",
    "shortCircuitWithstand": "Испытано в национальном центре высоковольтного оборудования по IEC 60076-11"
  },
  "oil-immersed-transformers": {
    "ratedVoltage": "6 / 10 / 24 / 35 / 66 / 110 кВ (ВН) → 0,4 / 6,3 / 10,5 кВ (НН)",
    "ratedCapacity": "50–63 000 кВА (изготовление под сетевые подстанции)",
    "ipRating": "IP55 / IP65, герметичное наружное исполнение",
    "ambientTemp": "от −60°C до +50°C (ГОСТ 15150-69 УХЛ1, сибирское исполнение)",
    "enclosureMaterial": "Толстостенный бак, горячее цинкование, роботизированная сварка радиаторов",
    "shortCircuitWithstand": "Типовые испытания на электродинамическую и термическую стойкость КЗ в аккредитованной лаборатории"
  },
  "distribution-boxes": {
    "ratedVoltage": "AC 220 / 380 / 415 / 690 В",
    "ratedCapacity": "Номинальный ток вводного автомата 63–800 А",
    "ipRating": "IP30 (внутри помещений) / IP54 (уличное исполнение)",
    "ambientTemp": "от −25°C до +40°C",
    "enclosureMaterial": "Электрооцинкованная холоднокатаная сталь, порошковая окраска",
    "shortCircuitWithstand": "15–35 кА (1 с)"
  },
  "psa-nitrogen-generator": {
    "ratedCapacity": "50–3000 Нм³/ч (чистота 95–99,999 %)",
    "ipRating": "IP55 / Ex d I Mb (рудничное взрывозащищённое исполнение)",
    "ambientTemp": "от −20°C до +45°C (непрерывная работа под нагрузкой)",
    "enclosureMaterial": "Тяжёлая стальная рама на салазках / шахтная тележка",
    "shortCircuitWithstand": "Взрывозащищённые магнитные пускатели с защитой от перегрузки и утечки"
  },
  "blokset-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / стандарты Schneider Electric",
    "ratedCapacity": "Главные шины: до 6300 А | Отключение: до 100 кА",
    "ipRating": "IP31 / IP42 / IP54 (по заказу)",
    "ambientTemp": "от −25°C до +40°C (при снижении нагрузки до +55°C)",
    "enclosureMaterial": "Тяжёлый каркас из алюмоцинковой стали, порошковая окраска",
    "shortCircuitWithstand": "100 кА / 1 с (термическая) | 220 кА (электродинамическая)"
  },
  "unisafe-switchgear": {
    "ratedCapacity": "Главные шины: 630–4000 А | Отключение: 25–50 кА / 3 с",
    "ipRating": "IP4X (корпус) / IP2X (между отсеками)",
    "ambientTemp": "от −40°C до +40°C (совместимо с ГОСТ УХЛ1)",
    "enclosureMaterial": "Алюмоцинковый лист 2,0 мм, многогибочная модульная конструкция",
    "shortCircuitWithstand": "50 кА / 3 с (термическая) | 125 кА (амплитуда)"
  },
  "mdmax-digital-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / цифровые стандарты ABB",
    "ratedCapacity": "Главные шины до 6300 А | КЗ 80 / 100 кА",
    "ipRating": "IP30 / IP40 / IP54",
    "ambientTemp": "от −25°C до +40°C",
    "enclosureMaterial": "Прецизионный оцинкованный каркас, модульные панели с цифровыми приборами",
    "shortCircuitWithstand": "80 кА / 1 с | 100 кА / 1 с"
  },
  "solid-thermal-storage": {
    "standards": "GB/T 39288 / IEC 60335 / национальные стандарты чистой энергетики",
    "ratedVoltage": "AC 0,4 / 6 / 10 кВ (прямой нагрев ВН)",
    "ratedCapacity": "Тепловая мощность 50 кВт – 20 МВт (по заказу)",
    "ipRating": "IP43 (цех) / IP54 (уличный контейнер)",
    "ambientTemp": "от −45°C до +40°C (для холодного климата)",
    "enclosureMaterial": "Аэрогелевая и огнеупорная керамическая изоляция",
    "shortCircuitWithstand": "Быстродействующие вакуумные контакторы и высоковольтные предохранители"
  }
};


export const PRODUCT_TEXT_ES: Record<string, ProductText> = {
  "box-substation": {
    "summary": "Subestación compacta prefabricada de intemperie que integra celdas de media tensión, transformador de alta eficiencia y distribución de baja tensión en un recinto modular estanco y compartimentado.",
    "tag": "DISTRIBUCIÓN DE POTENCIA EN EXTERIOR",
    "highlights": [
      "Aislamiento físico modular en 3 cámaras (sala de media tensión, bahía del transformador, cuadro de baja tensión)",
      "Ventilación térmica doble inteligente con refrigeración forzada por termostato y resistencias antihumedad PTC",
      "Recinto anticorrosión de alta gama (aluminio-zinc, acero inoxidable, GRC o paneles sándwich de 100 mm para Siberia)",
      "Preensamblada, cableada en fábrica y con pruebas de rutina, lista para energizar la red en sitio"
    ],
    "applications": [
      "Subestaciones elevadoras para plantas solares fotovoltaicas",
      "Recolección y distribución de energía en parques eólicos",
      "Infraestructura de subestaciones de red municipal urbana",
      "Parques industriales de manufactura pesada",
      "Microredes remotas para minería, petróleo y gas"
    ]
  },
  "mv-lv-switchgear": {
    "summary": "Conjuntos de aparamenta blindada extraíble de alto rendimiento con 4 compartimentos segregados (LSC2B-PM), clasificación de arco interno IAC AFLR 31,5 kA y protección integrada por microprocesador con SCADA.",
    "tag": "PROTECCIÓN Y CONTROL",
    "highlights": [
      "Celdas extraíbles de vacío aisladas en aire KYN28A-24 / KYN28A-12 con los cinco enclavamientos completos",
      "Cumple IEC 62271-200 y las normas rusas GOST 14693 / GOST 15150 para redes industriales severas",
      "Categoría LSC2B-PM de máxima continuidad de servicio con compuertas superiores de alivio de presión",
      "Segregación Form 4b / Form 4a para centros de control de motores inteligentes (MNS / GCS / Blokset)",
      "Relés digitales de protección (GE Multilin / Schneider / ABB / Feichi FPC) y telemetría IEC 61850"
    ],
    "applications": [
      "Generación de energía y salas de control de subestaciones",
      "Subestaciones de edificios comerciales en altura",
      "Complejos siderúrgicos y petroquímicos",
      "Distribución de media tensión en centros de datos hiperescala",
      "Infraestructura minera y de tratamiento de agua"
    ]
  },
  "prefabricated-cabins": {
    "summary": "Solución de subestación contenedorizada de servicio pesado (E-House / BMZ) preintegrada con cuadros de MT/BT, UPS de CC, HVAC y extinción de incendios para plantas solares, BESS y microredes mineras.",
    "tag": "ALMACENAMIENTO MODULAR Y RED",
    "highlights": [
      "Contenedor ISO estándar (20, 40 y 45 pies, o empalme de múltiples módulos a medida)",
      "Preintegrado con bandejas de cables, baterías de CC, HVAC inteligente, extinción automática por aerosol y SCADA",
      "Aislamiento térmico apto para desierto extremo (+55 °C) o heladas siberianas (−60 °C)",
      "Reduce hasta un 75 % la obra civil y el tiempo de puesta en servicio en sitio"
    ],
    "applications": [
      "Subestaciones elevadoras para PV solar y parques eólicos",
      "Sistemas de conversión de potencia BESS",
      "Subestaciones modulares para minería y campos petroleros remotos",
      "Microredes insulares y fuera de red para defensa"
    ]
  },
  "dry-type-transformers": {
    "summary": "Transformadores de potencia secos con aislamiento de resina epoxi, retardantes de llama y autoextinguibles, diseñados para subestaciones interiores, torres, centros de datos y ferrocarriles subterráneos, con baja descarga parcial (< 5 pC).",
    "tag": "POTENCIA SEGURA EN INTERIOR",
    "highlights": [
      "Bobina de lámina de cobre electrolítico con vaciado de resina epoxi rellena de cuarzo al vacío",
      "Aislamiento clase F / H certificado (155 °C / 180 °C) con clase de inflamabilidad F1 autoextinguible",
      "Descarga parcial mínima (< 5 pC) y pérdidas de carga reducidas conforme a IEC 60076-11 Ecodesign",
      "Sensores térmicos PT100 en los devanados trifásicos con controlador digital de ventiladores",
      "Alta capacidad electromecánica frente a las fuerzas dinámicas de cortocircuito",
    ],
    "applications": [
      "Torres de oficinas y plazas comerciales en altura",
      "Tracción eléctrica de metro y ferrocarril subterráneo",
      "Salas limpias de subestaciones en hospitales y aeropuertos",
      "Centros de datos hiperescala y núcleos de servidores",
      "Fábricas de salas limpias de semiconductores"
    ]
  },
  "oil-immersed-transformers": {
    "summary": "Transformador de potencia en aceite con tanque corrugado y sellado hermético que ofrece alta capacidad de sobrecarga, protección robusta contra la intemperie y bajas pérdidas según IEC 60076, IEEE C57 y GOST 11677.",
    "tag": "SUBESTACIONES DE RED",
    "highlights": [
      "Tanque de aletas corrugadas que permite la expansión térmica sin conservador y aísla totalmente el aceite del aire",
      "Núcleo de acero al silicio de grano orientado con apilado escalonado que reduce las pérdidas en vacío un 25 %",
      "Llenado de aceite al vacío que elimina burbujas y garantiza una tensión de ruptura dieléctrica > 55 kV",
      "Aceite mineral de alta rigidez dieléctrica o éster sintético biodegradable para máxima seguridad ambiental",
      "Operación sin mantenimiento durante más de 30 años con recubrimiento anticorrosivo C5-M"
    ],
    "applications": [
      "Redes eléctricas de servicio público y subestaciones primarias",
      "Elevación de energía solar PV y parques eólicos",
      "Complejos petroquímicos y metalúrgicos pesados",
      "Nodos de potencia mineros y redes de electrificación agrícola"
    ]
  },
  "distribution-boxes": {
    "summary": "Cuadros de distribución de baja tensión murales o de piso, estandarizados o a medida, para control de motores, alumbrado y circuitos derivados de potencia.",
    "tag": "CONTROL TERMINAL DE POTENCIA",
    "highlights": [
      "Disposición modular clara con barraje aislado y conductos de entrada de cable",
      "Opcional: medición inteligente, protección diferencial y pararrayos",
      "Gabinete de acero laminado en frío de calibre grueso con pintura en polvo electrostática",
      "Combinaciones de interruptores a medida (ABB, Schneider, Chint, etc.)"
    ],
    "applications": [
      "Centros de control de motores en fábrica",
      "Climatización comercial y estaciones de bombeo",
      "Distribución residencial",
      "Alumbrado y tomas de taller"
    ]
  },
  "psa-nitrogen-generator": {
    "summary": "Equipos de generación de nitrógeno por adsorción por oscilación de presión (PSA) y membrana de alta pureza, tecnología propia de Feichi, para inertización en minas subterráneas, supresión de explosiones de gas, purga de tuberías petroquímicas y tratamiento térmico metalúrgico.",
    "tag": "SEPARACIÓN DE GASES PROPIA",
    "highlights": [
      "Tecnología propia Feichi FC-N2 de tamices moleculares de carbono (CMS) por PSA",
      "Pureza de nitrógeno regulable de 95 % a 99,999 % con caudales de 50 a 3000 Nm³/h",
      "Certificación minera MA/KA y protección antideflagrante Ex d I / Ex d II",
      "Control inteligente con PLC Siemens y panel táctil, telemetría de oxígeno y purga automática de gas fuera de especificación",
      "Bastidor pesado sobre patines o chasis de vagoneta minera para movilidad subterránea",
    ],
    "applications": [
      "Inyección de nitrógeno y extinción de incendios en huecos mineros",
      "Prevención de explosiones de gas e inertización de atmósferas",
      "Purga y desplazamiento en tuberías de petróleo y gas",
      "Gas protector en tratamiento térmico metalúrgico y corte láser"
    ]
  },
  "blokset-switchgear": {
    "summary": "Autorizado oficialmente por Schneider Electric, Blokset ofrece segregación interna Form 4b ensayada por tipo, máxima seguridad operativa y monitoreo inteligente de temperatura del barraje para redes de potencia y nodos industriales.",
    "tag": "AUTORIZADO SCHNEIDER ELECTRIC",
    "highlights": [
      "Autorización oficial de fabricación Schneider Electric con trazabilidad de componentes originales",
      "Segregación interna Form 4b para máxima seguridad del personal en mantenimiento",
      "Corriente nominal del barraje principal hasta 6300 A con aguante al cortocircuito de 100 kA / 1 s",
      "Medidor digital inteligente, diagnóstico térmico y protocolos Modbus / IEC 61850"
    ],
    "applications": [
      "Grandes centrales eléctricas e industria pesada",
      "Complejos comerciales en altura",
      "Plantas de fabricación de automóviles",
      "Distribución eléctrica en aeropuertos y puertos"
    ]
  },
  "unisafe-switchgear": {
    "summary": "Celdas de media tensión blindadas y aisladas en aire, totalmente autorizadas por ABB, con enclavamiento mecánico de cinco prevenciones, compatibilidad con interruptores VD4/HVX y clasificación de arco IAC AFLR.",
    "tag": "AUTORIZACIÓN ESTRATÉGICA ABB",
    "highlights": [
      "Autorización técnica completa de ABB, fabricadas estrictamente según sus normas globales de calidad",
      "Arquitectura aislada en aire y respetuosa con el ambiente, sin dependencia del gas SF6",
      "Clasificación de arco interno IAC AFLR 31,5 kA / 1 s y 50 kA / 1 s certificada",
      "Equipada con interruptor de vacío ABB VD4 o interruptor HVX sobre carro extraíble"
    ],
    "applications": [
      "Redes de servicio público (SGCC / FGC)",
      "Tracción eléctrica de metro subterráneo",
      "Refinerías petroquímicas y carboquímicas",
      "Proyectos EPC de generación en el extranjero"
    ]
  },
  "mdmax-digital-switchgear": {
    "summary": "Aparamenta digital de vanguardia fabricada bajo autorización de ABB, con monitoreo inalámbrico de temperatura del barraje en tiempo real, mantenimiento predictivo e integración fluida con SCADA en la nube.",
    "tag": "DIGITAL INTELIGENTE ABB",
    "highlights": [
      "Plataforma de cuadros modulares inteligentes de nueva generación autorizada por ABB",
      "Sensores térmicos infrarrojos sin contacto e inalámbricos en todas las juntas del barraje",
      "Microinterruptores que registran la profundidad de inserción y los ciclos de operación de los cajones",
      "Conectividad fluida con SCADA, DCS, sistemas de gestión energética y paneles en la nube"
    ],
    "applications": [
      "Centros de datos hiperescala",
      "Subestaciones digitales inteligentes",
      "Salas limpias de semiconductores",
      "Plantas químicas de proceso continuo"
    ]
  },
  "solid-thermal-storage": {
    "summary": "Unidades eléctricas de almacenamiento térmico sólido de alta tensión que aprovechan la electricidad de valle y el excedente renovable para suministrar vapor limpio, calefacción y energía térmica industrial.",
    "tag": "CALEFACCIÓN LIMPIA Y GESTIÓN DE PUNTA",
    "highlights": [
      "Aprovecha la tarifa nocturna de valle y el excedente de energía eólica y solar",
      "Cerámica sólida de almacenamiento que alcanza 750 °C con seguridad",
      "Capacidad modular de 50 kW a 20 MW para calefacción de distrito y vapor industrial",
      "Sistema automático con PLC inteligente que permite operación sin personal"
    ],
    "applications": [
      "Calefacción de distrito centralizada",
      "Generación de vapor industrial limpio",
      "Absorción de excedentes renovables",
      "Servicios auxiliares de red y gestión de puntas"
    ]
  }
};

export const PRODUCT_SPECS_ES: Record<string, Record<string, string>> = {
  "box-substation": {
    "standards": "IEC 62271-202 / GB/T 17467 / IEEE C37.121 / GOST 14695 / GOST 15150 УХЛ1",
    "ratedVoltage": "6 kV / 10 kV / 24 kV / 35 kV (MT) -> 0,4 kV (BT), 50/60 Hz",
    "ratedCapacity": "50 kVA – 2500 kVA (personalizable hasta 3150 kVA / 4000 kVA)",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP43 / IP54 (recinto exterior) / IP2X (compartimentos internos)",
    "ambientTemp": "−60 °C a +45 °C (ejecución siberiana GOST УХЛ1 / desierto +50 °C)",
    "enclosureMaterial": "Chapa de acero aluminio-zinc / acero inoxidable 304 / compuesto GRC / sándwich de poliuretano de 100 mm",
    "shortCircuitWithstand": "20 kA / 25 kA / 31,5 kA (aguante 1 s / 3 s)"
  },
  "mv-lv-switchgear": {
    "standards": "IEC 62271-200 / IEC 61439-2 / GB 3906 / GOST 14693 / GOST 15150 УХЛ3",
    "ratedVoltage": "0,4 kV, 6 kV, 10 kV, 24 kV, 35 kV (50 Hz / 60 Hz)",
    "ratedCapacity": "Barraje principal hasta 4000 A (alimentador hasta 3150 A)",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP40 / IP42 / IP54 (exterior o interior, personalizable)",
    "ambientTemp": "−40 °C a +45 °C (GOST УХЛ3 / УХЛ1 con calefactores antihumedad PTC)",
    "enclosureMaterial": "Chapa de acero aluminio-zinc de 2,0 mm con mecanizado CNC y puertas galvanizadas",
    "shortCircuitWithstand": "Térmico: hasta 50 kA / 4 s | Pico dinámico: hasta 125 kA | Arco interno: IAC AFLR 31,5 kA / 1 s"
  },
  "prefabricated-cabins": {
    "standards": "ISO 1496 / GB/T 17467 / IEC 62271-202 / GOST 22853 / GOST 15150 УХЛ1",
    "ratedVoltage": "A medida según el diagrama unifilar del proyecto (10 kV, 35 kV, 110 kV GIS / AIS)",
    "ratedCapacity": "Soporta hasta 5000 kVA en módulos de conversión BESS o salas de control de subestación de 110 kV",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP55 / IP65, envolvente soldada y sellada para intemperie",
    "ambientTemp": "−60 °C a +55 °C (frío siberiano extremo / desierto cálido de Oriente Medio)",
    "enclosureMaterial": "Acero intemperie Cor-Ten con recubrimiento anticorrosión marino C5-M multicapa",
    "shortCircuitWithstand": "Diseñado según el diagrama unifilar y los criterios de zona sísmica del proyecto"
  },
  "dry-type-transformers": {
    "standards": "IEC 60076-11 / GB 1094.11 / IEEE C57.12.01 / GOST 52719 / EN 50588-1",
    "ratedVoltage": "6 kV, 10 kV, 20 kV, 35 kV (MT) / 0,4 kV (BT) (50/60 Hz)",
    "ratedCapacity": "30 kVA – 3150 kVA (ingeniería a medida hasta 5000 kVA)",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP00 (núcleo y bobina) / IP20 / IP23 / IP31 (con envolvente protectora)",
    "ambientTemp": "−25 °C a +40 °C (ejecución especial siberiana hasta −40 °C)",
    "enclosureMaterial": "Alojamiento de acero laminado en frío / acero inoxidable 304 con lamas de ventilación",
    "shortCircuitWithstand": "Certificado por el Centro Nacional de Inspección de Calidad de Alta Tensión según IEC 60076-11"
  },
  "oil-immersed-transformers": {
    "standards": "IEC 60076 / GB 1094 / IEEE C57.12.00 / GOST 11677 / GOST 52719",
    "ratedVoltage": "6 kV / 10 kV / 24 kV / 35 kV / 66 kV / 110 kV (MT) -> 0,4 kV / 6,3 kV / 10,5 kV (BT)",
    "ratedCapacity": "50 kVA – 63 000 kVA (ingeniería a medida para subestaciones de red)",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP55 / IP65, intemperie impermeable y sellado hermético",
    "ambientTemp": "−60 °C a +50 °C (ejecución siberiana GOST 15150-69 УХЛ1)",
    "enclosureMaterial": "Tanque de chapa de acero pesada con aletas corrugadas galvanizadas en caliente y soldadas por robot",
    "shortCircuitWithstand": "Conforme a los ensayos tipo de cortocircuito dinámico y térmico en laboratorio nacional de alta tensión"
  },
  "distribution-boxes": {
    "standards": "IEC 61439-1 / GB/T 7251.12",
    "ratedVoltage": "CA 220 V / 380 V / 415 V / 690 V",
    "ratedCapacity": "Corriente del interruptor de entrada 63–800 A",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP30 (interior) / IP54 (intemperie)",
    "ambientTemp": "−25 °C a +40 °C",
    "enclosureMaterial": "Chapa de acero laminado en frío galvanizada electrolíticamente, pintura en polvo",
    "shortCircuitWithstand": "15–35 kA (1 s)"
  },
  "psa-nitrogen-generator": {
    "standards": "Certificación MA/KA / GB 3836 / IEC 60079 / ISO 9001 / GOST 31441 / GOST 31610",
    "ratedVoltage": "CA 380 V / 660 V / 1140 V (50 Hz / 60 Hz)",
    "ratedCapacity": "50 – 3000 Nm³/h (pureza de nitrógeno 95 % – 99,999 %)",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP55 / Ex d I Mb (antideflagrante para minería subterránea)",
    "ambientTemp": "−20 °C a +45 °C (servicio continuo pesado)",
    "enclosureMaterial": "Bastidor de acero pesado sobre patines / chasis móvil de vagoneta minera",
    "shortCircuitWithstand": "Arrancador magnético antideflagrante con protección de sobrecarga y fuga a tierra"
  },
  "blokset-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / norma técnica Schneider",
    "ratedVoltage": "CA 380 V / 400 V / 690 V",
    "ratedCapacity": "Barraje principal: hasta 6300 A | Corte: hasta 100 kA",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP31 / IP42 / IP54 (personalizable)",
    "ambientTemp": "−25 °C a +40 °C (derrateo hasta +55 °C)",
    "enclosureMaterial": "Bastidor pesado de acero recubierto de aluminio-zinc con pintura en polvo electrostática",
    "shortCircuitWithstand": "100 kA / 1 s (térmico) | 220 kA (pico dinámico)"
  },
  "unisafe-switchgear": {
    "standards": "IEC 62271-200 / GB 3906 / DL/T 404 / GOST 14693",
    "ratedVoltage": "12 kV / 17,5 kV / 24 kV",
    "ratedCapacity": "Barraje principal: 630 A ~ 4000 A | Corte: 25 kA ~ 50 kA / 3 s",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP4X (envolvente) / IP2X (entre compartimentos)",
    "ambientTemp": "−40 °C a +40 °C (compatible GOST УХЛ1)",
    "enclosureMaterial": "Chapa de aluminio-zinc de 2,0 mm de alta calidad, construcción modular multidoz",
    "shortCircuitWithstand": "50 kA / 3 s (térmico) | 125 kA (pico)"
  },
  "mdmax-digital-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / norma digital ABB",
    "ratedVoltage": "CA 380 V / 415 V / 690 V",
    "ratedCapacity": "Barraje principal hasta 6300 A | Cortocircuito 80 kA / 100 kA",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP30 / IP40 / IP54",
    "ambientTemp": "−25 °C a +40 °C",
    "enclosureMaterial": "Bastidor galvanizado de alta precisión con puerta de instrumentación digital modular",
    "shortCircuitWithstand": "80 kA / 1 s | 100 kA / 1 s"
  },
  "solid-thermal-storage": {
    "standards": "GB/T 39288 / IEC 60335 / norma nacional de energía limpia",
    "ratedVoltage": "CA 0,4 kV / 6 kV / 10 kV (calentamiento directo en alta tensión)",
    "ratedCapacity": "Potencia térmica: 50 kW ~ 20 MW (dimensionamiento a medida)",
    "frequency": "50 Hz / 60 Hz",
    "ipRating": "IP43 (sala interior) / IP54 (contenedor exterior)",
    "ambientTemp": "−45 °C a +40 °C (operación en regiones de frío extremo)",
    "enclosureMaterial": "Aislamiento de aerogel microporoso de alta eficiencia y cerámica refractaria",
    "shortCircuitWithstand": "Contactor de vacío rápido integrado y protección por fusibles de alta tensión"
  }
};

export const PRODUCT_TEXT_JA: Record<string, ProductText> = {
  "box-substation": {
    "summary": "高圧開閉装置、高効率変圧器、低圧配電ユニットを一体化した屋外パッケージ型キュービクル式変電設備。モジュール構造の耐候性筐体に各機器を区画収納します。",
    "tag": "屋外配電",
    "highlights": [
      "高圧室・変圧器室・低圧盤室の3区画による物理的分離構造",
      "サーモスタット制御の強制空冷とPTC結露防止ヒーターを備えた二重換気システム",
      "アルミ亜鉛めっき鋼板・ステンレス・GRC・100mmサンドイッチパネルなど耐候・耐食筐体を選択可能",
      "工場で組立・配線・出荷試験を完了し、現地では電源投入のみで運用開始が可能"
    ],
    "applications": [
      "メガソーラー向け昇圧変電設備",
      "風力発電所の集電・配電",
      "都市部の配電網変電設備",
      "重工業製造団地の受変電設備",
      "鉱山・石油ガス田の遠隔マイクログリッド"
    ]
  },
  "mv-lv-switchgear": {
    "summary": "4区画分離（LSC2B-PM）、IAC AFLR 31.5kAの内部アーク分類、SCADA対応のマイコン保護を備えた高性能引出形金属閉鎖形開閉装置。",
    "tag": "保護・制御",
    "highlights": [
      "5防インターロックを完備したKYN28A-24 / KYN28A-12 空気絶縁引出形真空開閉装置",
      "過酷な産業用系統に対応するIEC 62271-200およびGOST 14693 / GOST 15150への適合",
      "上部に圧力放出フラップを設けた最高連続性区分LSC2B-PM",
      "インテリジェントMCC（MNS / GCS / Blokset）向けForm 4b / Form 4aの区画分離",
      "ディジタル保護リレー（GE Multilin / Schneider / ABB / Feichi FPC）とIEC 61850テレメトリ"
    ],
    "applications": [
      "発電所および変電所の制御室",
      "高層商業ビルの変電設備",
      "鉄鋼・石油化学コンビナート",
      "ハイパースケールデータセンターの高圧配電",
      "鉱山採掘および水処理インフラ"
    ]
  },
  "prefabricated-cabins": {
    "summary": "高圧・低圧開閉盤、直流UPS、空調、消火設備を事前に統合したコンテナ型変電設備（E-House / BMZ）。大規模太陽光、BESS、鉱山マイクログリッド向けです。",
    "tag": "モジュール型エネルギー・系統",
    "highlights": [
      "ISO海上コンテナ規格（20ft / 40ft / 45ft、または複数モジュールの連結構成）",
      "ケーブルトレイ、直流バッテリ、スマート空調、自動エアロゾル消火、SCADAを事前統合",
      "砂漠の高温（+55°C）からシベリアの厳寒（−60°C）まで対応する断熱仕様",
      "現地の土木工事と試運転期間を最大75%短縮"
    ],
    "applications": [
      "大規模太陽光・風力発電所の昇圧変電設備",
      "BESS蓄電池の電力変換システム",
      "遠隔鉱山・油田のモジュール変電設備",
      "離島・オフグリッドの防衛用マイクログリッド"
    ]
  },
  "dry-type-transformers": {
    "summary": "難燃・自己消火性のエポキシ樹脂注型乾式変圧器。屋内変電室、高層ビル、データセンター、地下鉄向けで、部分放電は5pC未満です。",
    "tag": "屋内安全電源",
    "highlights": [
      "電解銅箔巻線と石英フィラー入りエポキシ樹脂の真空注型",
      "F種 / H種絶縁（155°C / 180°C）、難燃性クラスF1の自己消火性",
      "IEC 60076-11 Ecodesignに適合する極低部分放電（5pC未満）と低負荷損",
      "三相巻線にPT100温度センサを埋設し、ディジタルファン制御器で冷却",
      "短絡時の電磁機械力に対する高い耐力を確保"
    ],
    "applications": [
      "高層オフィスビル・商業施設",
      "地下鉄・鉄道の牽引電源",
      "病院・空港の清浄系変電室",
      "ハイパースケールデータセンター",
      "半導体クリーンルーム工場"
    ]
  },
  "oil-immersed-transformers": {
    "summary": "波板タンク密閉形の油入変圧器。高い過負荷耐力と堅牢な耐候性を備え、IEC 60076、IEEE C57、GOST 11677に適合する低損失設計です。",
    "tag": "系統変電",
    "highlights": [
      "波板フィンタンクにより油保存器なしで熱膨張を吸収し、絶縁油を外気から完全遮断",
      "段積み構造の方向性ケイ素鋼板鉄心により無負荷損を25%低減",
      "真空注油により気泡を排除し、絶縁破壊電圧55kV以上を確保",
      "高電界強度の鉱物油または生分解性合成エステル油を選択可能",
      "C5-M防食塗装により30年以上のメンテナンスフリー運転"
    ],
    "applications": [
      "電力会社の系統および一次変電所",
      "太陽光・風力発電の昇圧設備",
      "石油化学・冶金の大規模コンビナート",
      "鉱山の電力拠点および農業電化網"
    ]
  },
  "distribution-boxes": {
    "summary": "電動機制御、照明、動力分岐回路向けの標準型・特注型低圧配電箱（壁掛形・床置形）。",
    "tag": "末端動力制御",
    "highlights": [
      "絶縁ブスバーとケーブル引込導管を備えた明快なモジュール配置",
      "スマート計測、漏電保護、サージアレスタをオプション設定",
      "厚板冷延鋼板キャビネットに静電粉体塗装",
      "遮断器構成を指定可能（ABB、Schneider、Chintなど）"
    ],
    "applications": [
      "工場のモータコントロールセンター",
      "商業空調・ポンプステーション",
      "集合住宅の配電",
      "工場の照明・コンセント回路"
    ]
  },
  "psa-nitrogen-generator": {
    "summary": "Feichi独自の高純度PSA式・膜分離式窒素発生装置。炭鉱の坑内不活性化、ガス爆発防止、石油化学配管のパージ、金属熱処理に適用します。",
    "tag": "独自ガス分離技術",
    "highlights": [
      "Feichi FC-N2 独自の炭素分子篩（CMS）PSAガス分離技術",
      "窒素純度95%〜99.999%、流量50〜3000Nm³/hで調整可能",
      "MA/KA鉱山安全認証およびEx d I / Ex d II 耐圧防爆構造",
      "Siemens PLCとタッチパネルによる統合制御、酸素濃度監視と規格外ガス自動放出",
      "坑内移動と迅速な現地配備に対応するスキッド架台または鉱車シャーシ"
    ],
    "applications": [
      "炭鉱採掘跡（採空区）への窒素注入と坑内火災抑制",
      "ガス爆発防止と雰囲気の不活性化",
      "石油・天然ガス配管の置換パージ",
      "金属熱処理およびレーザ切断用保護ガス"
    ]
  },
  "blokset-switchgear": {
    "summary": "Schneider Electric正式認可のBlokset。形式試験済みForm 4b区画分離、高い作業安全性、ブスバー温度のインテリジェント監視を備え、大容量系統や産業拠点に対応します。",
    "tag": "Schneider Electric認可",
    "highlights": [
      "Schneider Electricの正式製造認可と純正部品のトレーサビリティ",
      "保守作業時の安全性を最大化するForm 4b区画分離",
      "主ブスバー定格6300A、短絡耐力100kA / 1s",
      "インテリジェント電力計、温度診断、Modbus / IEC 61850プロトコル対応"
    ],
    "applications": [
      "大型発電所および重工業",
      "高層商業複合施設",
      "自動車製造工場",
      "空港・港湾の電力配電"
    ]
  },
  "unisafe-switchgear": {
    "summary": "ABBの正式認可を受けた空気絶縁形高圧金属閉鎖形開閉装置。5防機械インターロック、VD4/HVX遮断器対応、IAC AFLR耐アーク試験の実績を備えます。",
    "tag": "ABB戦略的認可",
    "highlights": [
      "ABBの完全な技術認可のもと、ABBグローバル品質基準に厳格に準拠して製造",
      "SF6温室効果ガスに依存しない空気絶縁の環境対応構造",
      "内部アーク分類IAC AFLR 31.5kA / 1s および 50kA / 1s を認証取得",
      "ABB VD4真空遮断器または引出形HVX遮断器を搭載"
    ],
    "applications": [
      "電力会社の基幹系統（SGCC / 南方電網）",
      "地下鉄の牽引電力",
      "石油化学・石炭化学プラント",
      "海外EPC発電プロジェクト"
    ]
  },
  "mdmax-digital-switchgear": {
    "summary": "ABB認可のもとで製造する次世代ディジタル開閉装置。ブスバー温度のワイヤレスリアルタイム監視、予知保全、クラウドSCADAとのシームレス連携を特長とします。",
    "tag": "ABBディジタル",
    "highlights": [
      "ABB認可の次世代スマートモジュール形開閉装置プラットフォーム",
      "全ブスバー接続部に非接触赤外線・ワイヤレス温度センサを配置",
      "引出ユニットの挿入深さと動作回数をスマートマイクロスイッチで監視",
      "SCADA、DCS、エネルギー管理システム、クラウドダッシュボードと連携"
    ],
    "applications": [
      "ハイパースケールデータセンター",
      "インテリジェントディジタル変電所",
      "半導体クリーンルーム",
      "連続プロセス化学プラント"
    ]
  },
  "solid-thermal-storage": {
    "summary": "夜間電力や再生可能エネルギーの余剰電力を利用し、清浄な蒸気・暖房・産業用熱を供給する高圧固体蓄熱式電熱装置。",
    "tag": "クリーン熱・ピークシフト",
    "highlights": [
      "夜間割安電力と風力・太陽光の余剰電力を活用",
      "750°Cまで安全に蓄熱できる固体セラミック蓄熱体",
      "地域熱供給・産業用蒸気向けに50kW〜20MWのモジュール出力",
      "無人運転に対応するPLC統合自動制御"
    ],
    "applications": [
      "地域集中熱供給",
      "産業用クリーン蒸気生成",
      "再生可能エネルギー余剰の吸収",
      "系統ピークカット・調整力供給"
    ]
  }
};

export const PRODUCT_SPECS_JA: Record<string, Record<string, string>> = {
  "box-substation": {
    "standards": "IEC 62271-202 / GB/T 17467 / IEEE C37.121 / GOST 14695 / GOST 15150 УХЛ1",
    "ratedVoltage": "6kV / 10kV / 24kV / 35kV（高圧）→ 0.4kV（低圧）、50/60Hz",
    "ratedCapacity": "50kVA〜2500kVA（最大3150kVA / 4000kVAまで特注対応）",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP43 / IP54（屋外筐体）/ IP2X（内部区画）",
    "ambientTemp": "−60°C〜+45°C（GOST УХЛ1シベリア仕様 / 砂漠+50°C仕様）",
    "enclosureMaterial": "アルミ亜鉛鋼板 / ステンレス304 / GRC複合材 / 100mmポリウレタンサンドイッチ",
    "shortCircuitWithstand": "20kA / 25kA / 31.5kA（1秒 / 3秒耐力）"
  },
  "mv-lv-switchgear": {
    "standards": "IEC 62271-200 / IEC 61439-2 / GB 3906 / GOST 14693 / GOST 15150 УХЛ3",
    "ratedVoltage": "0.4kV、6kV、10kV、24kV、35kV（50Hz / 60Hz）",
    "ratedCapacity": "主ブスバー定格最大4000A（フィーダ最大3150A）",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP40 / IP42 / IP54（屋内・屋外仕様を選択可能）",
    "ambientTemp": "−40°C〜+45°C（GOST УХЛ3 / УХЛ1、PTC結露防止ヒーター付）",
    "enclosureMaterial": "2.0mmアルミ亜鉛めっき鋼板をCNC加工、扉は電気亜鉛めっき",
    "shortCircuitWithstand": "熱耐力：最大50kA / 4秒｜動的ピーク：最大125kA｜内部アーク：IAC AFLR 31.5kA / 1秒"
  },
  "prefabricated-cabins": {
    "standards": "ISO 1496 / GB/T 17467 / IEC 62271-202 / GOST 22853 / GOST 15150 УХЛ1",
    "ratedVoltage": "プロジェクトの単線結線図に基づき設計（10kV、35kV、110kV GIS / AIS）",
    "ratedCapacity": "BESS電力変換ユニット最大5000kVA、または110kV変電所制御室に対応",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP55 / IP65、全溶接密閉形の耐候コンテナ筐体",
    "ambientTemp": "−60°C〜+55°C（シベリア厳寒 / 中東高温砂漠）",
    "enclosureMaterial": "耐候性鋼Cor-TenにC5-M海洋グレード多層防食塗装",
    "shortCircuitWithstand": "プロジェクトの単線結線図および耐震区分に基づき設計"
  },
  "dry-type-transformers": {
    "standards": "IEC 60076-11 / GB 1094.11 / IEEE C57.12.01 / GOST 52719 / EN 50588-1",
    "ratedVoltage": "6kV、10kV、20kV、35kV（高圧）/ 0.4kV（低圧）、50/60Hz",
    "ratedCapacity": "30kVA〜3150kVA（最大5000kVAまで特注設計）",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP00（鉄心・巻線）/ IP20 / IP23 / IP31（保護筐体付）",
    "ambientTemp": "−25°C〜+40°C（シベリア向け−40°C特別仕様あり）",
    "enclosureMaterial": "冷延鋼板 / ステンレス304筐体、通気ルーバー付",
    "shortCircuitWithstand": "国家高電圧品質検査センターにてIEC 60076-11に基づき認証取得"
  },
  "oil-immersed-transformers": {
    "standards": "IEC 60076 / GB 1094 / IEEE C57.12.00 / GOST 11677 / GOST 52719",
    "ratedVoltage": "6kV / 10kV / 24kV / 35kV / 66kV / 110kV（高圧）→ 0.4kV / 6.3kV / 10.5kV（低圧）",
    "ratedCapacity": "50kVA〜63,000kVA（系統変電所向け特注設計）",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP55 / IP65、屋外防水・密閉構造",
    "ambientTemp": "−60°C〜+50°C（GOST 15150-69 УХЛ1シベリア仕様）",
    "enclosureMaterial": "厚鋼板タンク、溶融亜鉛めっきとロボット溶接による波板ラジエータフィン",
    "shortCircuitWithstand": "国家高電圧試験所における短絡動耐力・熱耐力形式試験に適合"
  },
  "distribution-boxes": {
    "standards": "IEC 61439-1 / GB/T 7251.12",
    "ratedVoltage": "AC 220V / 380V / 415V / 690V",
    "ratedCapacity": "主幹遮断器定格 63A〜800A",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP30（屋内）/ IP54（屋外耐候）",
    "ambientTemp": "−25°C〜+40°C",
    "enclosureMaterial": "電気亜鉛めっき冷延鋼板、粉体塗装",
    "shortCircuitWithstand": "15kA〜35kA（1秒）"
  },
  "psa-nitrogen-generator": {
    "standards": "MA/KA認証 / GB 3836 / IEC 60079 / ISO 9001 / GOST 31441 / GOST 31610",
    "ratedVoltage": "AC 380V / 660V / 1140V（50Hz / 60Hz）",
    "ratedCapacity": "50〜3000Nm³/h（窒素純度95%〜99.999%）",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP55 / Ex d I Mb（坑内用耐圧防爆）",
    "ambientTemp": "−20°C〜+45°C（連続高負荷運転）",
    "enclosureMaterial": "スキッド架台付重厚鋼フレーム / 鉱車式移動シャーシ",
    "shortCircuitWithstand": "過負荷・地絡保護付耐圧防爆電磁開閉器を統合"
  },
  "blokset-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / Schneider技術標準",
    "ratedVoltage": "AC 380V / 400V / 690V",
    "ratedCapacity": "主ブスバー：最大6300A｜遮断：最大100kA",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP31 / IP42 / IP54（選択可能）",
    "ambientTemp": "−25°C〜+40°C（+55°Cまで低減運転対応）",
    "enclosureMaterial": "アルミ亜鉛めっき重厚鋼フレームに静電粉体塗装",
    "shortCircuitWithstand": "100kA / 1秒（熱）｜220kA（動的ピーク）"
  },
  "unisafe-switchgear": {
    "standards": "IEC 62271-200 / GB 3906 / DL/T 404 / GOST 14693",
    "ratedVoltage": "12kV / 17.5kV / 24kV",
    "ratedCapacity": "主ブスバー：630A〜4000A｜遮断：25kA〜50kA / 3秒",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP4X（筐体）/ IP2X（区画間）",
    "ambientTemp": "−40°C〜+40°C（GOST УХЛ1対応）",
    "enclosureMaterial": "高品質2.0mmアルミ亜鉛鋼板、多曲げモジュール構造",
    "shortCircuitWithstand": "50kA / 3秒（熱）｜125kA（ピーク耐力）"
  },
  "mdmax-digital-switchgear": {
    "standards": "IEC 61439-1/2 / GB/T 7251.12 / ABBディジタル標準",
    "ratedVoltage": "AC 380V / 415V / 690V",
    "ratedCapacity": "主ブスバー最大6300A｜短絡80kA / 100kA",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP30 / IP40 / IP54",
    "ambientTemp": "−25°C〜+40°C",
    "enclosureMaterial": "高精度亜鉛めっきフレーム、モジュール式ディジタル計器扉",
    "shortCircuitWithstand": "80kA / 1秒｜100kA / 1秒"
  },
  "solid-thermal-storage": {
    "standards": "GB/T 39288 / IEC 60335 / 国家クリーンエネルギー標準",
    "ratedVoltage": "AC 0.4kV / 6kV / 10kV（高圧直接加熱）",
    "ratedCapacity": "熱出力：50kW〜20MW（容量は特注設計）",
    "frequency": "50Hz / 60Hz",
    "ipRating": "IP43（屋内プラント）/ IP54（屋外コンテナ）",
    "ambientTemp": "−45°C〜+40°C（寒冷地域運用）",
    "enclosureMaterial": "高性能マイクロポーラスエアロゲルと耐火セラミック断熱材",
    "shortCircuitWithstand": "高速真空接触器と高圧ヒューズ保護を統合"
  }
};
