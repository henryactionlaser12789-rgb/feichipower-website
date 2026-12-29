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
  return undefined;
}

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
  return locale === 'zh' ? PRODUCT_SPECS_ZH[slug] : undefined;
}
