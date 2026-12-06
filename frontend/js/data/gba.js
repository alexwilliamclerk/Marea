// 从大湾区出发 / From the Greater Bay Area: routes, public services and figures for sellers in the
// Guangdong–Hong Kong–Macao Greater Bay Area (粤港澳大湾区), shown by js/gba.js.
//
// How this was built (2026-12-05, see README「粤港澳大湾区」): three researchers (routes, public
// services, companies and trade figures) opened every page they cite; an independent checker
// re-opened each page and confirmed, corrected or rejected every fact. Only confirmed facts, in the
// corrected wording, are here. Transit times are the typical figures those sources give (a carrier's
// schedule, government or news reports), not quotes: schedules change, so the page tells sellers to
// confirm with a forwarder. Company-level facts only.
//
// `cities`: the GBA cities an item applies to (empty = all of them). `markets`: vn / my (empty = both).
export const GBA_META = { checkedOn: '2026-12-05' };

const GD = ['shenzhen', 'guangzhou', 'dongguan', 'foshan', 'huizhou', 'zhongshan', 'zhuhai', 'jiangmen', 'zhaoqing'];

// Where goods from each city usually leave from.
export const GBA_HUBS = {
  shenzhen: { zh: '蛇口、盐田等本地港口', en: 'local ports such as Shekou and Yantian', es: 'puertos locales como Shekou y Yantian' },
  guangzhou: { zh: '南沙港', en: 'Nansha port', es: 'el puerto de Nansha' },
  hongkong: { zh: '本地的货柜码头和机场', en: 'its container terminals and airport', es: 'sus terminales de contenedores y su aeropuerto' },
  default: { zh: '就近的深圳、广州南沙或香港的港口', en: 'the nearest of the Shenzhen, Guangzhou Nansha or Hong Kong ports', es: 'el puerto más cercano de Shenzhen, Nansha (Cantón) o Hong Kong' },
};

const ONE_SCHEDULE = { publisher: { zh: 'Ocean Network Express（ONE）香港/华南出口船期表', en: 'ONE Hong Kong / South China export schedule', es: 'Calendario de exportación de ONE (Hong Kong / sur de China)' }, date: '2026-11-12', url: 'https://cms-resources-hk.one-line.com/sites/hongkong/files/schedules/2026-11/Asia_8.pdf' };
const VN_BRIEFING = { publisher: 'Vietnam Briefing', date: '2026-11-19', url: 'https://www.vietnam-briefing.com/news/vietnam-china-at-apec-2026-opportunities-in-the-greater-bay-area-and-beyond.html/' };
const DAYS = { zh: '天', en: 'days', es: 'días' };

export const GBA_ROUTES = [
  /* ───── Vietnam ───── */
  {
    id: 'sea-shekou-haiphong', market: 'vn', mode: 'sea', headline: true,
    from: { zh: '深圳蛇口', en: 'Shekou, Shenzhen', es: 'Shekou (Shenzhen)' },
    to: { zh: '海防', en: 'Haiphong', es: 'Haiphong' },
    days: '1', unit: { zh: '天（直航）', en: 'day, direct', es: 'día, directo' },
    note: { zh: '船公司 2026 年 12 月船期表上的直航航线，每周一班；航程从最后一个香港或广东港口算起，船期会变。', en: 'A weekly direct service on the carrier\'s December 2026 schedule, counted from the last Hong Kong or Guangdong port; schedules change.', es: 'Servicio directo semanal del calendario de la naviera de diciembre de 2026, contado desde el último puerto de Hong Kong o Guangdong; los horarios cambian.' },
    source: ONE_SCHEDULE,
  },
  {
    id: 'sea-gba-vn', market: 'vn', mode: 'sea',
    from: { zh: '深圳、广州', en: 'Shenzhen, Guangzhou', es: 'Shenzhen, Cantón' },
    to: { zh: '海防、岘港、胡志明市', en: 'Haiphong, Da Nang, Ho Chi Minh City', es: 'Haiphong, Da Nang, Ciudad Ho Chi Minh' },
    days: '2–4', unit: DAYS,
    note: { zh: '媒体报道：最快 2–4 天，不是船期表上的数字。', en: 'As little as 2–4 days, per a news report (not a carrier schedule).', es: 'Desde solo 2–4 días, según una noticia (no es un calendario de naviera).' },
    source: VN_BRIEFING,
  },
  {
    id: 'truck-youyiguan-hanoi', market: 'vn', mode: 'truck', headline: true,
    from: { zh: '南宁（经友谊关）', en: 'Nanning (via Youyiguan)', es: 'Nanning (por Youyiguan)' },
    to: { zh: '北宁、河内', en: 'Bac Ninh, Hanoi', es: 'Bac Ninh, Hanói' },
    days: '≈2', unit: DAYS,
    note: { zh: '2025 年开通的国际道路运输线路，全程约 400 公里。大湾区的货要先运到广西。', en: 'An international road route opened in 2025, about 400 km. Bay Area cargo first has to reach Guangxi.', es: 'Ruta internacional por carretera abierta en 2025, unos 400 km. La carga de la Gran Bahía primero tiene que llegar a Guangxi.' },
    source: { publisher: { zh: '新华社（科技日报转载）', en: 'Xinhua (via Science and Technology Daily)', es: 'Xinhua (vía Science and Technology Daily)' }, date: '2025-05-14', url: 'https://www.stdaily.com/web/gdxw/2025-05/14/content_339553.html' },
  },
  {
    id: 'rail-guangzhou-hanoi', market: 'vn', mode: 'rail', headline: true,
    from: { zh: '广州增城', en: 'Zengcheng, Guangzhou', es: 'Zengcheng (Cantón)' },
    to: { zh: '河内', en: 'Hanoi', es: 'Hanói' },
    days: '≈4', unit: DAYS,
    note: { zh: '大湾区首趟到东盟的国际货运班列，2021 年 5 月 25 日开出，载 41 个标准箱，计划约 4 天到河内。', en: 'The Bay Area\'s first international freight train to ASEAN left on 25 May 2021 with 41 TEU, due in Hanoi about 4 days later.', es: 'El primer tren de mercancías de la Gran Bahía a la ASEAN salió el 25 de mayo de 2021 con 41 TEU, con llegada prevista a Hanói unos 4 días después.' },
    source: { publisher: { zh: '中国日报网（来自新华社）', en: 'China Daily (from Xinhua)', es: 'China Daily (de Xinhua)' }, date: '2021-05-26', url: 'https://cn.chinadaily.com.cn/a/202105/26/WS60ad89a7a3101e7ce97519fd.html' },
  },
  {
    id: 'rail-nanning-hanoi', market: 'vn', mode: 'rail',
    from: { zh: '广州—南宁南', en: 'Guangzhou – Nanning South', es: 'Cantón – Nanning Sur' },
    to: { zh: '越南安员站', en: 'Yen Vien, Vietnam', es: 'Yen Vien (Vietnam)' },
    days: '14', unit: { zh: '小时（南宁起，最快）', en: 'hours from Nanning, fastest', es: 'horas desde Nanning, lo más rápido' },
    note: { zh: '“广州—南宁—越南”铁路接续班列：南宁南到安员最快 14 小时，过去要 40 多个小时。', en: 'Guangzhou–Nanning–Vietnam connecting trains: Nanning South to Yen Vien in as little as 14 hours, down from more than 40.', es: 'Trenes de enlace Cantón–Nanning–Vietnam: de Nanning Sur a Yen Vien en solo 14 horas, antes más de 40.' },
    source: { publisher: { zh: '人民日报海外版（来自新华社）', en: 'People\'s Daily Overseas Edition (from Xinhua)', es: 'People\'s Daily, edición exterior (de Xinhua)' }, date: '2024-10-17', url: 'https://paper.people.com.cn/hwbwap/html/2024-10/17/content_26085927.htm' },
  },
  {
    id: 'air-shenzhen-hanoi', market: 'vn', mode: 'air', headline: true,
    from: { zh: '深圳', en: 'Shenzhen', es: 'Shenzhen' },
    to: { zh: '河内', en: 'Hanoi', es: 'Hanói' },
    days: { zh: '每日', en: 'Daily', es: 'Vuelos' }, unit: { zh: '航班', en: 'flights', es: 'diarios' },
    note: { zh: '2026 年 11 月 14 日起每天有航班，寄样品方便；报道没说货运舱位和时效。', en: 'Daily flights since 14 November 2026, handy for samples; the report gives no cargo capacity or transit time.', es: 'Vuelos diarios desde el 14 de noviembre de 2026, útiles para muestras; la fuente no da capacidad de carga ni plazos.' },
    source: VN_BRIEFING,
  },
  /* ───── Malaysia ───── */
  {
    id: 'sea-shekou-klang', market: 'my', mode: 'sea', headline: true,
    from: { zh: '深圳蛇口', en: 'Shekou, Shenzhen', es: 'Shekou (Shenzhen)' },
    to: { zh: '巴生港（北港）', en: 'Port Klang (North Port)', es: 'Port Klang (North Port)' },
    days: '5', unit: { zh: '天（直航）', en: 'days, direct', es: 'días, directo' },
    note: { zh: '船公司 2026 年 12 月船期表上新开的直航航线，每周一班，途经新加坡（第 4 天）；另一条航线到巴生西港要 9 天左右。船期会变。', en: 'A new weekly direct service on the carrier\'s December 2026 schedule, calling at Singapore on day 4; another service reaches Westport in about 9 days. Schedules change.', es: 'Nuevo servicio directo semanal del calendario de diciembre de 2026, con escala en Singapur el día 4; otro servicio llega a Westport en unos 9 días. Los horarios cambian.' },
    source: ONE_SCHEDULE,
  },
  {
    id: 'sea-nansha-kk', market: 'my', mode: 'sea', headline: true,
    from: { zh: '广州南沙', en: 'Nansha, Guangzhou', es: 'Nansha (Cantón)' },
    to: { zh: '哥打基纳巴卢（东马）', en: 'Kota Kinabalu (East Malaysia)', es: 'Kota Kinabalu (Malasia Oriental)' },
    days: '4', unit: { zh: '天（直航）', en: 'days, direct', es: 'días, directo' },
    note: { zh: '2024 年 6 月新开的直航航线，每周两班。', en: 'A direct line opened in June 2024, twice a week.', es: 'Línea directa abierta en junio de 2024, dos veces por semana.' },
    source: { publisher: { zh: '中国交通新闻网（新浪财经转载）', en: 'China Transport News (via Sina Finance)', es: 'China Transport News (vía Sina Finance)' }, date: '2024-06-07', url: 'https://finance.sina.cn/2024-06-07/detail-inaxwnui5368995.d.html' },
  },
  {
    id: 'sea-gba-penang', market: 'my', mode: 'sea', headline: true,
    from: { zh: '香港', en: 'Hong Kong', es: 'Hong Kong' },
    to: { zh: '槟城', en: 'Penang', es: 'Penang' },
    days: '≈17', unit: { zh: '天（新加坡中转）', en: 'days, via Singapore', es: 'días, vía Singapur' },
    note: { zh: '这份船期表上没有到槟城的直航：香港开船，约第 7 天到新加坡转船，约第 17 天到槟城。', en: 'No direct service to Penang on this schedule: from Hong Kong to Singapore in about 7 days, then on to Penang, about 17 days in all.', es: 'Sin servicio directo a Penang en este calendario: de Hong Kong a Singapur en unos 7 días y transbordo hasta Penang, unos 17 días en total.' },
    source: ONE_SCHEDULE,
  },
];

export const GBA_PROGRAMS = [
  {
    id: 'sz-estation', cities: GD,
    name: { zh: '深圳出海e站通', en: 'Shenzhen Going-Global e-Station', es: 'Shenzhen Going-Global e-Station' },
    where: { zh: '深圳 · 前海', en: 'Qianhai, Shenzhen', es: 'Qianhai, Shenzhen' },
    what: {
      zh: '深圳市商务局和前海管理局办的出海综合服务平台，线上线下都能办：境外投资备案、技术进出口备案、原产地证签发等 70 类服务，已服务 2000 多家出海企业。2025 年 10 月成为广东省首批、也是唯一的“粤企出海综合服务港”试点。',
      en: 'A one-stop going-overseas service run by Shenzhen\'s commerce bureau and the Qianhai authority, online and in person: 70 kinds of service, from outbound-investment filing and technology import–export filing to certificates of origin. It has served more than 2,000 companies and in October 2025 became Guangdong\'s first and only pilot "service port" for firms going overseas.',
      es: 'Servicio integral para salir al exterior de la oficina de comercio de Shenzhen y la autoridad de Qianhai, en línea y presencial: 70 tipos de trámite, del registro de inversión exterior y de comercio de tecnología a los certificados de origen. Ha atendido a más de 2.000 empresas y en octubre de 2025 fue el primer y único piloto de la provincia de Guangdong como «puerto de servicios» para empresas que salen al exterior.',
    },
    url: 'https://www.chinanews.com/dwq/2026/09-02/10688837.shtml',
    source: { publisher: { zh: '中新网（来自南方日报）', en: 'China News Service (from Nanfang Daily)', es: 'China News Service (de Nanfang Daily)' }, date: '2026-09-02', url: 'https://www.chinanews.com/dwq/2026/09-02/10688837.shtml' },
  },
  {
    id: 'nansha-base', cities: GD,
    name: { zh: '南沙中国企业“走出去”综合服务基地', en: 'Nansha "Going Global" service base', es: 'Base de servicios «Going Global» de Nansha' },
    where: { zh: '广州 · 南沙', en: 'Nansha, Guangzhou', es: 'Nansha, Cantón' },
    what: {
      zh: '国家级基地，提供涉外法律、财税咨询、跨境金融、国别风控等十大类服务，已服务全国 2700 多家企业。南沙港有 180 多条外贸航线；“湾区一港通”下一次申报、一次查验、一次放行，通关时间缩短 2–3 天。',
      en: 'A national-level base offering ten kinds of service, including foreign-related legal advice, tax, cross-border finance and country risk, used by more than 2,700 companies. Nansha port has 180+ foreign-trade routes, and under "one port for the Bay Area" cargo is declared, inspected and released once, saving 2–3 days in clearance.',
      es: 'Base de nivel nacional con diez tipos de servicio, como asesoría jurídica internacional, fiscalidad, finanzas transfronterizas y riesgo país, usada por más de 2.700 empresas. El puerto de Nansha tiene más de 180 rutas de comercio exterior y, con «un puerto para la Bahía», la carga se declara, inspecciona y libera una sola vez, con 2–3 días menos de despacho.',
    },
    url: 'https://www.gz.gov.cn/zt/nsygahzfa/gzxd/content/post_10946383.html',
    source: { publisher: { zh: '广州市人民政府门户网站（来自广州日报）', en: 'Guangzhou Government portal (from Guangzhou Daily)', es: 'Portal del Gobierno de Cantón (de Guangzhou Daily)' }, date: '2026-07-31', url: 'https://www.gz.gov.cn/zt/nsygahzfa/gzxd/content/post_10946383.html' },
  },
  {
    id: 'gz-asean', cities: ['guangzhou'],
    name: { zh: '广州优品进东盟', en: 'Guangzhou Quality Products into ASEAN', es: 'Productos de Cantón a la ASEAN' },
    where: { zh: '广州市商务局 · 2026 年行动', en: 'Guangzhou commerce bureau · 2026 plan', es: 'Oficina de comercio de Cantón · plan 2026' },
    what: {
      zh: '组织企业到东南亚参加近百场“粤贸全球”专业展会，展位费最高补助 80%；在越南、马来西亚等国办 40 场经贸对接活动。这是 2026 年的计划，报名前先问商务局还有没有名额。',
      en: 'Takes companies to nearly 100 "Yuemao Global" trade fairs in Southeast Asia with up to 80% of the booth fee subsidised, and runs 40 business-matching events in Vietnam, Malaysia and other countries. It is a 2026 plan, so ask the bureau what is still open.',
      es: 'Lleva empresas a casi 100 ferias «Yuemao Global» en el Sudeste Asiático con hasta el 80% del stand subvencionado, y organiza 40 encuentros de negocio en Vietnam, Malasia y otros países. Es un plan de 2026: pregunta a la oficina qué sigue abierto.',
    },
    url: 'https://www.gz.gov.cn/ysgz/xwdt/ysdt/content/post_10831132.html',
    source: { publisher: { zh: '广州市人民政府门户网站（来自广州日报）', en: 'Guangzhou Government portal (from Guangzhou Daily)', es: 'Portal del Gobierno de Cantón (de Guangzhou Daily)' }, date: '2026-05-28', url: 'https://www.gz.gov.cn/ysgz/xwdt/ysdt/content/post_10831132.html' },
  },
  {
    id: 'yuemao', cities: GD,
    name: { zh: '粤贸全球', en: 'Yuemao Global (Guangdong trade fairs abroad)', es: 'Yuemao Global (ferias de Guangdong en el exterior)' },
    where: { zh: '广东省商务厅', en: 'Guangdong Department of Commerce', es: 'Departamento de Comercio de Guangdong' },
    what: {
      zh: '广东省商务厅的境外展览平台，入选的展会有政策支持。2026 年 4 月发通知，计划再遴选 35 场东盟市场的展会纳入平台。',
      en: 'The Guangdong Department of Commerce\'s platform for trade fairs abroad; fairs on it get policy support. In April 2026 it announced plans to add 35 more fairs in ASEAN markets.',
      es: 'La plataforma de ferias en el exterior del Departamento de Comercio de Guangdong; las ferias incluidas reciben apoyo. En abril de 2026 anunció que prevé sumar 35 ferias más en mercados de la ASEAN.',
    },
    url: 'https://com.gd.gov.cn/zwgk/ywtz/content/post_4886653.html',
    source: { publisher: { zh: '广东省商务厅', en: 'Guangdong Department of Commerce', es: 'Departamento de Comercio de Guangdong' }, date: '2026-04-20', url: 'https://com.gd.gov.cn/zwgk/ywtz/content/post_4886653.html' },
  },
  {
    id: 'goglobal', cities: GD,
    name: { zh: 'GoGlobal Task Force（香港特区政府）', en: 'GoGlobal Task Force (Hong Kong SAR Government)', es: 'GoGlobal Task Force (Gobierno de Hong Kong)' },
    where: { zh: '经香港出海', en: 'Going overseas via Hong Kong', es: 'Salir al exterior vía Hong Kong' },
    what: {
      zh: '帮内地企业经香港出海：专业服务平台“GoGlobal Connect”、在港设立公司的支援、海外考察团，以及 2026 年 3 月成立、100 多家机构参与的“粤港澳企业出海专业服务联盟”（法律、会计、金融、IT、营销）。2026 年 4 月在广州办了面向广东企业的推广活动，提倡“广东制造 + 港澳服务 + 国际市场”。',
      en: 'Helps Mainland companies go overseas via Hong Kong: the GoGlobal Connect professional-services platform, help setting up in Hong Kong, overseas missions, and an alliance of 100+ firms in law, accounting, finance, IT and marketing set up in March 2026. Its April 2026 event in Guangzhou pitched "Guangdong manufacturing + Hong Kong and Macao services + international markets".',
      es: 'Ayuda a empresas del continente a salir al exterior vía Hong Kong: la plataforma GoGlobal Connect de servicios profesionales, apoyo para establecerse en Hong Kong, misiones al exterior y una alianza de más de 100 firmas de derecho, contabilidad, finanzas, TI y marketing creada en marzo de 2026. Su evento de abril de 2026 en Cantón propuso «fabricación de Guangdong + servicios de Hong Kong y Macao + mercados internacionales».',
    },
    url: 'https://www.goglobal.gov.hk',
    source: { publisher: { zh: 'InvestHK（香港投资推广署）', en: 'InvestHK', es: 'InvestHK' }, date: '2026-04-28', url: 'https://www.investhk.gov.hk/en/news/first-goglobal-task-force-large-scale-promotional-event-in-guangdong-encourages-local-enterprises-to-leverage-hong-kongs-advantages-to-go-global/' },
  },
  {
    id: 'ahkfta', cities: ['hongkong'],
    name: { zh: '东盟—香港自由贸易协定（AHKFTA）', en: 'ASEAN–Hong Kong Free Trade Agreement (AHKFTA)', es: 'Tratado de Libre Comercio ASEAN–Hong Kong (AHKFTA)' },
    where: { zh: '香港原产货物', en: 'Goods of Hong Kong origin', es: 'Mercancías de origen hongkonés' },
    what: {
      zh: '香港原产的货物出口到越南、马来西亚可享优惠关税：协定 2019 年 6 月 11 日对越南、10 月 13 日对马来西亚生效。按承诺，马来西亚 10 年内取消约 85% 税目的关税，越南约 75%。工厂先在工贸署登记，每批货出口前申请产地来源证（Form AHK），FOB 不超过 200 美元的货物免证。另外，香港 2022 年 1 月申请加入 RCEP，2026 年 9 月 21 日 RCEP 成立了加入工作组。',
      en: 'Goods of Hong Kong origin get preferential duty in Vietnam and Malaysia: the agreement took effect for Vietnam on 11 June 2019 and for Malaysia on 13 October 2019. Malaysia committed to scrapping duty on about 85% of tariff lines within 10 years, Vietnam about 75%. Register the factory with the Trade and Industry Department, then apply for a certificate of origin (Form AHK) before each shipment; goods up to US$200 FOB need none. Hong Kong applied to join RCEP in January 2022, and RCEP set up an accession working group on 21 September 2026.',
      es: 'Las mercancías de origen hongkonés tienen arancel preferente en Vietnam y Malasia: el acuerdo entró en vigor para Vietnam el 11 de junio de 2019 y para Malasia el 13 de octubre de 2019. Malasia se comprometió a eliminar el arancel de cerca del 85% de las líneas en 10 años, Vietnam de cerca del 75%. Registra la fábrica en el Departamento de Comercio e Industria y pide un certificado de origen (Form AHK) antes de cada envío; hasta 200 US$ FOB no hace falta. Hong Kong pidió entrar en el RCEP en enero de 2022 y el RCEP creó un grupo de trabajo de adhesión el 21 de septiembre de 2026.',
    },
    url: 'https://www.tid.gov.hk/en/our_work/trade_and_investment_agreements/ftas/hkasean.html',
    source: { publisher: { zh: '香港特区政府工业贸易署', en: 'HKSAR Trade and Industry Department', es: 'Departamento de Comercio e Industria de Hong Kong' }, date: '2026-09', url: 'https://www.tid.gov.hk/en/our_work/trade_and_investment_agreements/ftas/hkasean.html' },
    source2: { publisher: { zh: '香港特区政府商务及经济发展局', en: 'HKSAR Commerce and Economic Development Bureau', es: 'Oficina de Comercio y Desarrollo Económico de Hong Kong' }, date: '2026-09-21', url: 'https://www.cedb.gov.hk/en/news/press_release/2026/pr21092026a.html' },
  },
  {
    id: 'hketo-kl', cities: ['hongkong'], markets: ['my'],
    name: { zh: '香港驻吉隆坡经济贸易办事处', en: 'Hong Kong Economic and Trade Office, Kuala Lumpur', es: 'Oficina Económica y Comercial de Hong Kong en Kuala Lumpur' },
    where: { zh: '吉隆坡', en: 'Kuala Lumpur', es: 'Kuala Lumpur' },
    what: {
      zh: '2026 年 8 月 11 日开幕，负责马来西亚、文莱、老挝和巴基斯坦，深化香港和当地的经贸、投资联系。',
      en: 'Opened on 11 August 2026; covers Malaysia, Brunei, Laos and Pakistan, and works on Hong Kong\'s trade and investment ties there.',
      es: 'Inaugurada el 11 de agosto de 2026; cubre Malasia, Brunéi, Laos y Pakistán y trabaja los lazos comerciales y de inversión de Hong Kong allí.',
    },
    url: 'https://www.news.gov.hk/eng/2026/08/20260811/20260811_194132_505.html',
    source: { publisher: { zh: '香港政府新闻网', en: 'news.gov.hk', es: 'news.gov.hk' }, date: '2026-08-11', url: 'https://www.news.gov.hk/eng/2026/08/20260811/20260811_194132_505.html' },
  },
  {
    id: 'hktdc-ecom', cities: ['hongkong'], markets: ['my'],
    name: { zh: '香港贸发局“电子商务快线”', en: 'HKTDC E-Commerce Express', es: 'HKTDC E-Commerce Express' },
    where: { zh: '跨境电商', en: 'Cross-border e-commerce', es: 'Comercio electrónico transfronterizo' },
    what: {
      zh: '帮香港企业做跨境电商：和电商平台合作、直播推广。2026 年 9 月 21–27 日第一次办“香港好物节（东盟）”，首站马来西亚，100 个品牌、350 多款产品在 Shopee、Lazada 和官网上卖。',
      en: 'Helps Hong Kong companies sell across borders online through platform partnerships and livestream promotion. Its first Hong Kong Shopping Festival (ASEAN), 21–27 September 2026, started in Malaysia with 100 brands and 350+ products on Shopee, Lazada and its own site.',
      es: 'Ayuda a las empresas de Hong Kong a vender en línea en el exterior con acuerdos con plataformas y promoción en directo. Su primer Hong Kong Shopping Festival (ASEAN), del 21 al 27 de septiembre de 2026, empezó en Malasia con 100 marcas y más de 350 productos en Shopee, Lazada y su web.',
    },
    url: 'https://technode.global/prnasia/hong-kong-shopping-festival-marks-malaysia-debut-with-100-brands-and-over-350-products-to-discover/',
    source: { publisher: { zh: '香港贸发局新闻稿（PR Newswire）', en: 'HKTDC press release (PR Newswire)', es: 'Nota de prensa del HKTDC (PR Newswire)' }, date: '2026-09-21', url: 'https://technode.global/prnasia/hong-kong-shopping-festival-marks-malaysia-debut-with-100-brands-and-over-350-products-to-discover/' },
  },
  {
    id: 'canton-fair',
    name: { zh: '广交会（中国进出口商品交易会）', en: 'Canton Fair (China Import and Export Fair)', es: 'Feria de Cantón' },
    where: { zh: '广州 · 每年春秋两届', en: 'Guangzhou · spring and autumn', es: 'Cantón · primavera y otoño' },
    what: {
      zh: '第 140 届（2026 年 10 月 15 日—11 月 4 日）有 219 个国家和地区的 35.2 万名境外采购商到会，比上届多 12.2%，现场意向出口成交 267.5 亿美元。不出国也能见到世界各地的采购商。',
      en: 'The 140th session (15 October – 4 November 2026) drew 352,000 overseas buyers from 219 countries and regions, 12.2% more than the last, with US$26.75bn of intended export deals. A way to meet buyers from around the world without travelling.',
      es: 'La 140.ª edición (15 de octubre – 4 de noviembre de 2026) reunió a 352.000 compradores extranjeros de 219 países y regiones, un 12,2% más, con 26.750 millones de US$ en intenciones de exportación. Una forma de ver a compradores de todo el mundo sin viajar.',
    },
    url: 'https://www.news.cn/fortune/20261105/33e45938c2a444fc94e7d8eaf7227436/c.html',
    source: { publisher: { zh: '新华社', en: 'Xinhua', es: 'Xinhua' }, date: '2026-11-05', url: 'https://www.news.cn/fortune/20261105/33e45938c2a444fc94e7d8eaf7227436/c.html' },
  },
];

// Headline figures, most specific first (the plan shows the first three that fit the seller's city
// and market). `home`: also on the home page.
export const GBA_FIGURES = [
  {
    id: 'sz-asean-2025', cities: ['shenzhen'],
    value: { zh: '3825.82 亿元', en: 'RMB 382.6bn', es: '382.600 M de yuanes' },
    label: { zh: '2025 年深圳对东盟的出口（下降 2.3%）', en: 'Shenzhen\'s exports to ASEAN in 2025 (down 2.3%)', es: 'exportaciones de Shenzhen a la ASEAN en 2025 (−2,3%)' },
    source: { publisher: { zh: '深圳市统计局', en: 'Shenzhen Statistics Bureau', es: 'Oficina de Estadística de Shenzhen' }, date: '2026-05-25', url: 'https://www.sz.gov.cn/zfgb/2026/gb1416/content/post_12848555.html' },
  },
  {
    id: 'gz-vn-2025', cities: ['guangzhou'], markets: ['vn'],
    value: { zh: '近 450 亿元', en: '≈RMB 45bn', es: '≈45.000 M de yuanes' },
    label: { zh: '2025 年广州和越南的进出口额（增长 18.5%）', en: 'Guangzhou–Vietnam trade in 2025 (up 18.5%)', es: 'comercio Cantón–Vietnam en 2025 (+18,5%)' },
    source: { publisher: { zh: '新快报（新浪财经转载）', en: 'New Express (via Sina Finance)', es: 'New Express (vía Sina Finance)' }, date: '2026-06-25', url: 'https://finance.sina.cn/tech/2026-06-25/detail-iniepvfq2801941.d.html' },
  },
  {
    id: 'hk-vn-2025', cities: ['hongkong'], markets: ['vn'],
    value: { zh: '693 亿美元', en: 'US$69.3bn', es: '69.300 M US$' },
    label: { zh: '2025 年香港和越南的进出口额（增长 75.3%），越南是香港第三大贸易伙伴', en: 'Hong Kong–Vietnam trade in 2025 (up 75.3%); Vietnam is Hong Kong\'s third-largest trading partner', es: 'comercio Hong Kong–Vietnam en 2025 (+75,3%); Vietnam es su tercer socio comercial' },
    source: { publisher: 'VietnamPlus', date: '2026-02-13', url: 'https://en.vietnamplus.vn/hong-kong-experience-offers-insights-for-vietnamhong-kong-trade-cooperation-post337844.vnp' },
  },
  {
    id: 'hk-invest-my', cities: ['hongkong'], markets: ['my'], home: true,
    value: { zh: '348 亿美元', en: 'US$34.8bn', es: '34.800 M US$' },
    label: { zh: '香港企业在马来西亚的累计投资，排第二，仅次于新加坡', en: 'Hong Kong companies\' cumulative investment in Malaysia, second only to Singapore', es: 'inversión acumulada de empresas de Hong Kong en Malasia, segunda tras Singapur' },
    source: { publisher: { zh: '香港贸发局', en: 'HKTDC', es: 'HKTDC' }, date: '2026-08', url: 'https://hkmb.hktdc.com/en/sCsyLN9s' },
  },
  {
    id: 'gd-vn-2025', cities: GD, markets: ['vn'], home: true,
    value: { zh: '631 亿美元', en: 'US$63.1bn', es: '63.100 M US$' },
    label: { zh: '2025 年广东和越南的贸易额（增长 12.3%），越南是广东在东盟的第一大贸易伙伴', en: 'Guangdong–Vietnam trade in 2025 (up 12.3%); Vietnam is Guangdong\'s largest ASEAN trading partner', es: 'comercio Guangdong–Vietnam en 2025 (+12,3%); Vietnam es su mayor socio de la ASEAN' },
    source: { publisher: { zh: '南方 / newsgd.com', en: 'South / newsgd.com', es: 'South / newsgd.com' }, date: '2026-06-17', url: 'https://www.newsgd.com/node_99363c4f3b/ba72a7e82a.shtml' },
  },
  {
    id: 'gd-my-q1-2025', cities: GD, markets: ['my'],
    value: { zh: '777.8 亿元', en: 'RMB 77.8bn', es: '77.800 M de yuanes' },
    label: { zh: '2025 年一季度广东和马来西亚的进出口额（增长 9.4%），马来西亚是广东在东盟的第二大贸易国', en: 'Guangdong–Malaysia trade in Q1 2025 (up 9.4%); Malaysia is Guangdong\'s second-largest ASEAN trading partner', es: 'comercio Guangdong–Malasia en el 1.er trimestre de 2025 (+9,4%); Malasia es su segundo socio de la ASEAN' },
    source: { publisher: { zh: '南方日报（中山网转载）', en: 'Nanfang Daily (via zsnews.cn)', es: 'Nanfang Daily (vía zsnews.cn)' }, date: '2025-04-19', url: 'https://www.zsnews.cn/news/index/view/cateid/37/id/750687.html' },
  },
  {
    id: 'gd-asean-2026', home: true,
    value: { zh: '1.55 万亿元', en: 'RMB 1.55trn', es: '1,55 billones de yuanes' },
    label: { zh: '2026 年前 10 个月广东和东盟的进出口额（增长 23.1%），东盟是广东第一大贸易伙伴', en: 'Guangdong–ASEAN trade, January–October 2026 (up 23.1%); ASEAN is Guangdong\'s largest trading partner', es: 'comercio Guangdong–ASEAN de enero a octubre de 2026 (+23,1%); la ASEAN es su mayor socio' },
    source: { publisher: { zh: '南方财经网（海关总署广东分署数据）', en: 'Southern Finance (GACC Guangdong data)', es: 'Southern Finance (datos de aduanas de Guangdong)' }, date: '2026-11-13', url: 'https://m.sfccn.com/2026/11-13/zMMDE1MTNfMjMwMzkzMw.html' },
  },
  {
    id: 'canton-buyers', home: true,
    value: { zh: '35.2 万', en: '352,000', es: '352.000' },
    label: { zh: '第 140 届广交会到会的境外采购商（2026 年秋）', en: 'overseas buyers at the 140th Canton Fair (autumn 2026)', es: 'compradores extranjeros en la 140.ª Feria de Cantón (otoño de 2026)' },
    source: { publisher: { zh: '新华社', en: 'Xinhua', es: 'Xinhua' }, date: '2026-11-05', url: 'https://www.news.cn/fortune/20261105/33e45938c2a444fc94e7d8eaf7227436/c.html' },
  },
  {
    id: 'nansha-routes',
    value: { zh: '180+', en: '180+', es: '180+' },
    label: { zh: '广州南沙港的外贸航线', en: 'foreign-trade routes from Guangzhou\'s Nansha port', es: 'rutas de comercio exterior desde el puerto de Nansha' },
    source: { publisher: { zh: '广州市人民政府门户网站', en: 'Guangzhou Government portal', es: 'Portal del Gobierno de Cantón' }, date: '2026-07-31', url: 'https://www.gz.gov.cn/zt/nsygahzfa/gzxd/content/post_10946383.html' },
  },
];

// Bay Area companies and industry clusters already in each market (checked 2026-12-05; figures are
// the sources' own, company-reported ones are marked so). Company-level facts only.
const PAULTAN_JPJ_2025 = { publisher: { zh: 'Paul Tan Automotif（JPJ 数据）', en: 'Paul Tan Automotif (JPJ data)', es: 'Paul Tan Automotif (datos de JPJ)' }, date: '2026-01-12', url: 'https://paultan.org/2026/01/12/20-jenama-ev-terlaris-2025-byd-pertama-dengan-14k-unit/' };
const NEW_EXPRESS = { publisher: { zh: '新快报（新浪财经转载）', en: 'New Express (via Sina Finance)', es: 'New Express (vía Sina Finance)' }, date: '2026-06-25', url: 'https://finance.sina.cn/tech/2026-06-25/detail-iniepvfq2801941.d.html' };

export const GBA_COMPANIES = [
  /* ───── Vietnam ───── */
  {
    id: 'byd-vn', market: 'vn', city: 'shenzhen',
    company: { zh: '比亚迪', en: 'BYD', es: 'BYD' },
    what: {
      zh: '2024 年 7 月 18 日在越南推出电动车，靠经销商网络进入市场；一个月后已有 36 家经销商，当时定的目标是 2024 年底 50 家、2026 年 100 家。',
      en: 'Launched its EVs in Vietnam on 18 July 2024 through a dealer network; a month later it had 36 dealers, with targets of 50 by the end of 2024 and 100 by 2026.',
      es: 'Lanzó sus vehículos eléctricos en Vietnam el 18 de julio de 2024 con una red de concesionarios; un mes después tenía 36, con objetivos de 50 a finales de 2024 y 100 en 2026.',
    },
    figure: { value: '36', label: { zh: '上市约一个月时的经销商数（2024 年 8 月）', en: 'dealers about a month after launch (August 2024)', es: 'concesionarios un mes después del lanzamiento (agosto de 2024)' } },
    source: { publisher: 'The Investor', date: '2024-08-19', url: 'https://theinvestor.vn/worlds-top-ev-seller-byd-considers-vietnam-a-unique-high-potential-market-exec-d11850.html' },
  },
  {
    id: 'byd-electronics-vn', market: 'vn', city: 'shenzhen',
    company: { zh: '比亚迪电子', en: 'BYD Electronics', es: 'BYD Electronics' },
    what: {
      zh: '2021 年起在富寿省投资建厂，生产平板电脑及配件、光学元件等，很多产品供应苹果；2026 年 4 月拿到新投资证书，注册投资额从 2022 年 7 月的 2.69 亿美元增加到 4.798 亿美元。',
      en: 'Has invested in Phu Tho province since 2021, making tablets and accessories, optical parts and more, much of it for Apple; in April 2026 a new certificate raised its registered investment to US$479.8M, from US$269M in July 2022.',
      es: 'Invierte en la provincia de Phu Tho desde 2021, con tabletas y accesorios, componentes ópticos y más, en gran parte para Apple; en abril de 2026 un nuevo certificado elevó su inversión registrada a 479,8 M US$, desde 269 M US$ en julio de 2022.',
    },
    figure: { value: { zh: '4.798 亿美元', en: 'US$479.8M', es: '479,8 M US$' }, label: { zh: '注册投资额（2026 年 4 月）', en: 'registered investment (April 2026)', es: 'inversión registrada (abril de 2026)' } },
    source: { publisher: 'TNGlobal', date: '2026-04-20', url: 'https://technode.global/2026/04/20/chinas-byd-increases-investment-in-vietnams-northern-province-to-480m/' },
  },
  {
    id: 'luxshare-vn', market: 'vn', city: 'dongguan',
    company: { zh: '立讯精密', en: 'Luxshare-ICT', es: 'Luxshare-ICT' },
    what: {
      zh: '在北宁省的光州、云中和南山—合灵三个工业园有投资项目，越南子公司是苹果的重要供应商；2026 年 1 月提出追加投资，想要约 100 公顷扩产用地。',
      en: 'Has three projects in Bac Ninh (Quang Chau, Van Trung and Nam Son–Hap Linh industrial parks), and its Vietnam arm is a key Apple supplier; in January 2026 it proposed more investment and sought about 100 hectares to expand.',
      es: 'Tiene tres proyectos en Bac Ninh (parques industriales de Quang Chau, Van Trung y Nam Son–Hap Linh) y su filial vietnamita es proveedora clave de Apple; en enero de 2026 propuso invertir más y pidió unas 100 hectáreas para ampliar.',
    },
    figure: { value: { zh: '13.2 亿美元以上', en: 'US$1.32bn+', es: '1.320 M US$+' }, label: { zh: '在越南的总投资，雇员约 5 万人（2026 年 1 月）', en: 'invested in Vietnam, about 50,000 workers (January 2026)', es: 'invertidos en Vietnam, unos 50.000 empleados (enero de 2026)' } },
    source: { publisher: 'The Investor', date: '2026-01-28', url: 'https://theinvestor.vn/luxshare-ict-plans-to-make-extra-investment-in-vietnam-seeks-land-workforce-support-d18249.html' },
  },
  {
    id: 'tcl-vn', market: 'vn', city: 'huizhou',
    company: { zh: 'TCL', en: 'TCL', es: 'TCL' },
    what: {
      zh: '1999 年把越南作为国际化的第一站。2019 年在平阳省（2025 年 7 月起并入胡志明市）为电视工厂奠基，工厂占地 72,900 平方米，产品供应越南，也出口东南亚、美国和欧洲。2026 年 11 月表示会继续扩大在越投资、培训人才，并吸纳越南企业进入供应链。',
      en: 'Made Vietnam the first stop of its international expansion in 1999. In 2019 it broke ground on a 72,900 m² TV factory in Binh Duong (part of Ho Chi Minh City since July 2025) that supplies Vietnam and exports to Southeast Asia, the US and Europe. In November 2026 it said it would keep expanding investment, train staff and bring Vietnamese firms into its supply chain.',
      es: 'Hizo de Vietnam la primera parada de su expansión internacional en 1999. En 2019 inició una fábrica de televisores de 72.900 m² en Binh Duong (parte de Ciudad Ho Chi Minh desde julio de 2025) que abastece a Vietnam y exporta al Sudeste Asiático, EE. UU. y Europa. En noviembre de 2026 dijo que seguirá ampliando la inversión, formando personal e incorporando empresas vietnamitas a su cadena de suministro.',
    },
    figure: { value: '1999', label: { zh: '进入越南，TCL 海外第一站', en: 'entered Vietnam, its first market abroad', es: 'entró en Vietnam, su primer mercado exterior' } },
    source: { publisher: 'TCL Vietnam', date: '2024-08-01', url: 'https://www.tcl.com/vn/vi/news/toan-canh-su-kien-tcl-25-nam-dong-hanh-vietnam' },
    source2: { publisher: { zh: 'VnEconomy（引越南通讯社）', en: 'VnEconomy (citing VNA)', es: 'VnEconomy (cita a VNA)' }, date: '2026-11-17', url: 'https://en.vneconomy.vn/top-vietnamese-leader-meets-executives-of-chinese-groups-in-shenzhen.htm' },
    source3: { publisher: 'VnEconomy', date: '2025-06-30', url: 'https://en.vneconomy.vn/resolutions-and-decisions-on-merger-of-local-administrative-units-nationwide-announced.htm' },
  },
  {
    id: 'bear-vn', market: 'vn', city: 'foshan',
    company: { zh: '小熊电器', en: 'Bear Electric', es: 'Bear Electric' },
    what: {
      zh: '2020 年起以东南亚为起点做跨境业务。据公司官网，2025 年东南亚成为它的第一大海外市场，越南线下合作门店超过 1500 家；针对当地小家庭推出小饭煲，电饭煲在越南线上的市占率进入前五。',
      en: 'Started cross-border sales in Southeast Asia in 2020. According to its website, Southeast Asia became its largest overseas market in 2025, with more than 1,500 partner stores in Vietnam; it made a small rice cooker for local small households, and its rice cookers rank in the top five online in Vietnam.',
      es: 'Empezó a vender en el exterior por el Sudeste Asiático en 2020. Según su web, en 2025 la región fue su mayor mercado exterior, con más de 1.500 tiendas asociadas en Vietnam; creó una arrocera pequeña para hogares pequeños y sus arroceras están entre las cinco primeras en línea en Vietnam.',
    },
    figure: { value: { zh: '1,500+', en: '1,500+', es: '1.500+' }, label: { zh: '越南线下合作门店（公司数据）', en: 'partner stores in Vietnam (company figure)', es: 'tiendas asociadas en Vietnam (dato de la empresa)' } },
    source: { publisher: { zh: '小熊电器官网', en: 'Bear Electric website', es: 'Web de Bear Electric' }, date: '2026-09-08', url: 'https://www.bears.com.cn/news/newsinfo/25/648.html' },
  },
  {
    id: 'swire-coke-vn', market: 'vn', city: 'hongkong',
    company: { zh: '太古可口可乐', en: 'Swire Coca-Cola', es: 'Swire Coca-Cola' },
    what: {
      zh: '总部在香港的太古集团旗下企业，2023 年 1 月收购越南可口可乐饮料有限公司；在越南有 3 座饮料工厂、18 条生产线和 6 个配送中心。',
      en: 'Part of Hong Kong-based Swire; acquired Coca-Cola Beverages Vietnam in January 2023 and runs 3 bottling plants, 18 lines and 6 distribution centres there.',
      es: 'Parte del grupo Swire, con sede en Hong Kong; compró Coca-Cola Beverages Vietnam en enero de 2023 y opera allí 3 plantas, 18 líneas y 6 centros de distribución.',
    },
    figure: { value: { zh: '3,500+', en: '3,500+', es: '3.500+' }, label: { zh: '在越南的直接和间接员工', en: 'direct and indirect workforce in Vietnam', es: 'empleo directo e indirecto en Vietnam' } },
    source: { publisher: 'Swire Pacific', date: '2026-12-05', url: 'https://www.swirepacific.com/en/about-us/our-businesses/beverages' },
  },
  {
    id: 'shahe-vn', market: 'vn', city: 'guangzhou',
    company: { zh: '广州沙河服装商圈', en: 'Guangzhou Shahe apparel market', es: 'Mercado de ropa de Shahe (Cantón)' },
    what: {
      zh: '主打平价中老年服饰的批发商圈。2025 年通过拼柜、一件代发卖到越南的服装货值近 42 亿元，跨境电商订单增长 149%；七成商户在做 TikTok 越南本土直播。',
      en: 'A wholesale market for affordable clothing for middle-aged and older shoppers. In 2025 it sold nearly RMB 4.2bn of clothing to Vietnam through shared containers and drop-shipping, with cross-border e-commerce orders up 149%; 70% of its merchants run local TikTok livestreams in Vietnam.',
      es: 'Un mercado mayorista de ropa asequible para público de mediana y tercera edad. En 2025 vendió a Vietnam ropa por casi 4.200 M de yuanes con contenedores compartidos y envío directo, con pedidos transfronterizos un 149% más; el 70% de sus comerciantes hace directos locales en TikTok Vietnam.',
    },
    figure: { value: { zh: '近 42 亿元', en: '≈RMB 4.2bn', es: '≈4.200 M de yuanes' }, label: { zh: '2025 年卖到越南的服装货值', en: 'clothing sold to Vietnam in 2025', es: 'ropa vendida a Vietnam en 2025' } },
    source: NEW_EXPRESS,
  },
  {
    id: 'shiling-vn', market: 'vn', city: 'guangzhou',
    company: { zh: '广州花都狮岭皮具产业集群', en: 'Shiling leather-goods cluster, Huadu, Guangzhou', es: 'Clúster de marroquinería de Shiling (Huadu, Cantón)' },
    what: {
      zh: '依托完整的皮具供应链，2025 年通过市场采购贸易出口越南的箱包货值近 4 亿美元。',
      en: 'Built on a complete leather-goods supply chain, it exported nearly US$400M of bags to Vietnam in 2025 under the market-procurement trade scheme.',
      es: 'Con una cadena completa de marroquinería, exportó a Vietnam casi 400 M US$ en bolsos en 2025 por el régimen de comercio de compras en mercado.',
    },
    figure: { value: { zh: '近 4 亿美元', en: '≈US$400M', es: '≈400 M US$' }, label: { zh: '2025 年出口越南的箱包', en: 'bags exported to Vietnam in 2025', es: 'bolsos exportados a Vietnam en 2025' } },
    source: NEW_EXPRESS,
  },
  /* ───── Malaysia ───── */
  {
    id: 'byd-my', market: 'my', city: 'shenzhen',
    company: { zh: '比亚迪', en: 'BYD', es: 'BYD' },
    what: {
      zh: '2022 年 12 月以 Atto 3 进入马来西亚，官方经销商是 BYD Sime Motors；到 2025 年 12 月累计卖出 2.5 万辆以上，有 39 家销售网点和 24 家售后中心。2026 年 9 月放弃在丹绒马林建组装厂的选址，表示会和一家本地组装伙伴推进本地组装。',
      en: 'Entered Malaysia in December 2022 with the Atto 3 through its official distributor BYD Sime Motors; by December 2025 it had sold 25,000+ cars through 39 sales outlets and 24 service centres. In September 2026 it dropped its planned Tanjong Malim plant site, saying it will assemble locally with an established local partner.',
      es: 'Entró en Malasia en diciembre de 2022 con el Atto 3 a través de su distribuidor oficial BYD Sime Motors; a diciembre de 2025 había vendido más de 25.000 coches con 39 puntos de venta y 24 de posventa. En septiembre de 2026 descartó el emplazamiento previsto en Tanjong Malim y dijo que ensamblará localmente con un socio local.',
    },
    figure: { value: { zh: '14,407', en: '14,407', es: '14.407' }, label: { zh: '2025 年在马来西亚登记的电动车，排第一（JPJ 数据）', en: 'EVs registered in Malaysia in 2025, No. 1 (JPJ data)', es: 'vehículos eléctricos matriculados en Malasia en 2025, n.º 1 (datos de JPJ)' }, source: PAULTAN_JPJ_2025 },
    source: { publisher: "Paul Tan's Automotive News", date: '2025-12-09', url: 'https://paultan.org/2025/12/09/byd-sime-motors-celebrates-3-years-in-malaysia-over-25k-cars-otr-malaysias-no-1-ev-brand-ckd-in-2026/' },
    source2: { publisher: "Paul Tan's Automotive News", date: '2026-10-01', url: 'https://paultan.org/2026/10/01/now-that-byd-is-out-several-auto-companies-looking-to-invest-in-klk-techpark-in-tanjong-malim-perak-mb/' },
  },
  {
    id: 'xpeng-my', market: 'my', city: 'guangzhou',
    company: { zh: '小鹏汽车', en: 'XPeng', es: 'XPeng' },
    what: {
      zh: '2024 年 8 月 27 日在马来西亚推出 G6，由 Bermaz Auto 独家经销，整车从中国进口。',
      en: 'Launched the G6 in Malaysia on 27 August 2024 with Bermaz Auto as sole distributor, fully imported from China.',
      es: 'Lanzó el G6 en Malasia el 27 de agosto de 2024 con Bermaz Auto como distribuidor exclusivo, importado completo desde China.',
    },
    figure: { value: { zh: '1,536', en: '1,536', es: '1.536' }, label: { zh: '2025 年在马来西亚登记的电动车，排第五（JPJ 数据）', en: 'EVs registered in Malaysia in 2025, No. 5 (JPJ data)', es: 'vehículos eléctricos matriculados en Malasia en 2025, n.º 5 (datos de JPJ)' }, source: PAULTAN_JPJ_2025 },
    source: { publisher: "Paul Tan's Automotive News", date: '2024-08-27', url: 'https://paultan.org/2024/08/27/2024-xpeng-g6-launched-in-malaysia/' },
  },
  {
    id: 'eve-my', market: 'my', city: 'huizhou',
    company: { zh: '亿纬锂能', en: 'EVE Energy', es: 'EVE Energy' },
    what: {
      zh: '在吉打州居林新建圆柱锂电池工厂，是公司第一座海外工厂；2022 年 10 月宣布投资最高 4.223 亿美元，2025 年 2 月 16 日第一颗电池下线。',
      en: 'Built a cylindrical lithium-battery plant in Kulim, Kedah, its first factory abroad; it announced up to US$422.3M of investment in October 2022 and made its first cell there on 16 February 2025.',
      es: 'Construyó una planta de baterías de litio cilíndricas en Kulim (Kedah), su primera fábrica en el exterior; anunció hasta 422,3 M US$ en octubre de 2022 y produjo su primera celda el 16 de febrero de 2025.',
    },
    figure: { value: { zh: '6.8 亿颗', en: '680M cells', es: '680 M de celdas' }, label: { zh: '年产能', en: 'a year of capacity', es: 'de capacidad anual' } },
    source: { publisher: 'CnEVPost', date: '2025-02-17', url: 'https://cnevpost.com/2025/02/17/eve-energy-plant-malaysia-1st-battery-off-line/' },
  },
];
