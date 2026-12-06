// Curated Zhihu (知乎) discussions, shown when the backend has no Zhihu Access Secret (offline demo).
//
// How this was built (2026-12-05, see README「知乎」): a researcher searched Zhihu content on selling
// into Vietnam and Malaysia; an independent checker confirmed each title and link in the search
// index and compared the published extract with our summary. Zhihu pages need a login to read, so
// only items whose title was confirmed and whose extract supports the summary are kept, and each
// summary says no more than the checker could confirm. Topic pages were opened on 2026-12-05 (their
// counts are from that day). `date` is approximate where Zhihu does not show one (≈).
// `summary` is Marea's own wording; the views are the authors'.
const COLUMN = { zh: '知乎专栏', en: 'Zhihu column', es: 'Columna de Zhihu' };
const TOPIC = { zh: '知乎话题', en: 'Zhihu topic', es: 'Tema de Zhihu' };

export const ZHIHU_PICKS = [
  /* ───── Vietnam ───── */
  {
    title: '第一次去越南谈生意，被骗了两万！', url: 'https://zhuanlan.zhihu.com/p/668082694',
    kind: 'article', byline: COLUMN, date: '≈2023', markets: ['vn'], mode: 'b2b', categories: [],
    summary: {
      zh: '作者先付了两万元，对方随即失联；文中说不少公司都被同样的定金骗局骗过。我们的提醒：签合同前不付钱，先核实对方是谁。',
      en: 'The author paid 20,000 yuan up front and the other side vanished; the piece says many firms fell for the same deposit scam. Our takeaway: verify who you are dealing with and pay nothing before a contract.',
      es: 'El autor pagó 20.000 yuanes por adelantado y la otra parte desapareció; el texto dice que muchas empresas cayeron en la misma estafa del depósito. Nuestra conclusión: verifica con quién tratas y no pagues nada antes del contrato.',
    },
  },
  {
    title: '中国产品在越南如何落地？', url: 'https://zhuanlan.zhihu.com/p/546349936',
    kind: 'article', byline: COLUMN, date: '≈2022', markets: ['vn'], mode: 'b2c', categories: ['beauty', 'food'],
    summary: {
      zh: '一个中国面膜品牌改用越南文和英文包装、调低精华浓度、把定价从中高端降到中端之后，才进了越南的超市、便利店和专卖店；另一家食品企业在越南做二次加工后再销售。',
      en: 'A Chinese face-mask brand got into Vietnamese supermarkets, convenience stores and specialty shops only after switching to Vietnamese and English packaging, lowering the essence concentration and moving from mid-high to mid-range prices; a food firm did secondary processing in Vietnam before selling.',
      es: 'Una marca china de mascarillas entró en supermercados, tiendas de conveniencia y tiendas especializadas de Vietnam solo tras pasar a envases en vietnamita e inglés, rebajar la concentración de esencia y bajar de gama media-alta a media; una empresa alimentaria hizo un procesado secundario en Vietnam antes de vender.',
    },
  },
  {
    title: '越南电商“九假一真”惊天内幕！国货美妆出海如何“避坑”求生？', url: 'https://zhuanlan.zhihu.com/p/1966546153425330656',
    kind: 'article', byline: COLUMN, date: '≈2025', markets: ['vn'], mode: 'b2c', categories: ['beauty'],
    summary: {
      zh: '文章引用越南电商协会负责人的说法：越南平台上只有 2% 的商品是正规货，平台要承担连带责任。建议国货美妆尽早注册商标、走官方渠道、仔细挑选合作达人。',
      en: 'Cites the head of Vietnam\'s e-commerce association as saying only 2% of goods on Vietnamese platforms are legitimate, with platforms jointly liable. Advises Chinese beauty brands to register trademarks early, sell through official channels and vet the creators they work with.',
      es: 'Cita al presidente de la asociación vietnamita de comercio electrónico: solo el 2% de los productos en las plataformas vietnamitas es legítimo y las plataformas responden solidariamente. Recomienda a las marcas chinas de belleza registrar pronto la marca, vender por canales oficiales y elegir bien a los creadores.',
    },
  },
  {
    title: '越南化妆品备案新规8.18生效：联合生产、成分标注、语言要求等关键细节解析', url: 'https://zhuanlan.zhihu.com/p/1931307507176945341',
    kind: 'article', byline: COLUMN, date: '≈2025', markets: ['vn'], mode: 'any', categories: ['beauty'],
    summary: {
      zh: '越南第 34/2025/TT-BYT 号通知 2025 年 8 月 18 日生效：成分要用 INCI 名称，联合生产的产品用同一份备案，表格里几项关键内容要用越南文填写。',
      en: 'Vietnam\'s Circular 34/2025/TT-BYT took effect on 18 August 2025: ingredients must use INCI names, co-manufactured products share one notification, and several key fields of the form must be in Vietnamese.',
      es: 'La Circular 34/2025/TT-BYT de Vietnam entró en vigor el 18 de agosto de 2025: los ingredientes deben usar nombres INCI, los productos fabricados en conjunto comparten una notificación y varios campos clave del formulario van en vietnamita.',
    },
  },
  {
    title: '山海图：从“热销”到“下架”只差一步，外企进口食品到越南需要注意这4大合规重点', url: 'https://zhuanlan.zhihu.com/p/1947226319227168552',
    kind: 'article', byline: COLUMN, date: '≈2025', markets: ['vn'], mode: 'any', categories: ['food', 'baby'],
    summary: {
      zh: '进口食品在越南要守住四点：产品分类和申报要准，宣传内容和申报一致，记录保存完整，从生产到标签全程质量一致。电商平台上的商品也会被查。',
      en: 'Four things imported food in Vietnam must get right: product classification and declaration, claims that match what was declared, complete records, and consistent quality from production to label. Online listings are checked too.',
      es: 'Cuatro puntos para los alimentos importados en Vietnam: clasificación y declaración correctas, alegaciones coherentes con lo declarado, registros completos y calidad constante de la producción a la etiqueta. Los anuncios en línea también se revisan.',
    },
  },
  {
    title: '从线上到线下：外资企业在越南做零售需要哪些许可证？', url: 'https://zhuanlan.zhihu.com/p/1972344548060557346',
    kind: 'article', byline: COLUMN, date: '≈2025', markets: ['vn'], mode: 'b2c', categories: [],
    summary: {
      zh: '外资在越南做零售要有零售经营许可，每开一家门店还要单独的门店设立许可；只在线上卖的只需零售许可。大米、糖、书报等商品另有限制。',
      en: 'A foreign-invested retailer in Vietnam needs a retail business licence, plus a separate establishment licence for each store; online-only retail needs just the retail licence. Goods such as rice, sugar and publications are restricted.',
      es: 'Un minorista con capital extranjero en Vietnam necesita licencia de venta minorista y una licencia aparte por cada tienda; para vender solo en línea basta con la primera. Productos como arroz, azúcar y publicaciones tienen restricciones.',
    },
  },
  {
    title: '警惕越南公司合规陷阱：VNeID账户如何影响外资企业落地运营？', url: 'https://zhuanlan.zhihu.com/p/2058213306482144125',
    kind: 'article', byline: COLUMN, date: '≈2026', markets: ['vn'], mode: 'any', categories: [],
    summary: {
      zh: '根据第 69 号议定，越南公司从 2025 年 7 月 1 日起必须用电子身份，而且和法定代表人的二级 VNeID 绑定；外国人要有临时居留卡才能办，居留卡又要先有工作许可，所以谁当法定代表人要提前想好。',
      en: 'Under Decree 69, Vietnamese companies must use an e-identity from 1 July 2025, tied to the legal representative\'s level-2 VNeID. A foreigner needs a temporary residence card for that, which needs a work permit first, so decide early who the legal representative is.',
      es: 'Según el Decreto 69, las empresas vietnamitas deben usar una identidad electrónica desde el 1 de julio de 2025, ligada al VNeID de nivel 2 del representante legal. Un extranjero necesita tarjeta de residencia temporal, que a su vez exige permiso de trabajo, así que decide pronto quién será el representante legal.',
    },
  },
  {
    title: '越南布局tiktok怎么做', url: 'https://zhuanlan.zhihu.com/p/583543896',
    kind: 'article', byline: COLUMN, date: '≈2022', markets: ['vn'], mode: 'b2c', categories: [],
    summary: {
      zh: '作者认为当时的 TikTok Shop 越南还在“教育期”：要把国内直播电商的经验带过去，培养卖家和市场，并找本地或会小语种的主播。',
      en: 'The author saw TikTok Shop Vietnam as still in an "education period": bring China\'s livestream-commerce experience to grow sellers and the market, and find local or minor-language hosts.',
      es: 'El autor veía TikTok Shop Vietnam aún en un «periodo de educación»: llevar la experiencia china de venta en directo para formar vendedores y mercado, y buscar presentadores locales o que hablen el idioma.',
    },
  },
  {
    title: '中国小电驴迎来越南时刻', url: 'https://zhuanlan.zhihu.com/p/2059925839521767452',
    kind: 'article', byline: COLUMN, date: '≈2026', markets: ['vn'], mode: 'b2c', categories: ['auto', 'electronics'],
    summary: {
      zh: '河内从 2026 年 7 月 1 日起在一环路内禁行燃油摩托车，中国电动两轮车品牌加快布局：雅迪越南工厂已过 40 万辆，台铃也建了基地。文章也提醒，品牌溢价空间有限。',
      en: 'Hanoi bans petrol motorbikes inside Ring Road 1 from 1 July 2026, and Chinese e-scooter brands are moving fast: Yadea\'s Vietnam plant has passed 400,000 units and Tailg has a base. The piece warns that brand premiums are limited.',
      es: 'Hanói prohíbe las motos de gasolina dentro del Anillo 1 desde el 1 de julio de 2026 y las marcas chinas de motos eléctricas aceleran: la planta de Yadea en Vietnam supera las 400.000 unidades y Tailg tiene una base. El texto advierte que el margen de marca es limitado.',
    },
  },
  {
    title: '蜜雪冰城关闭428家海外门店，“水土不服”是主要原因', url: 'https://zhuanlan.zhihu.com/p/2076224746325282922',
    kind: 'article', byline: COLUMN, date: '≈2026', markets: ['vn'], mode: 'b2c', categories: ['food'],
    summary: {
      zh: '2025 年蜜雪冰城海外门店净减少 428 家，主要在印尼和越南，是 2018 年以来第一次净减少；文章把原因归于扩张太快、本地化不够。',
      en: 'Mixue\'s overseas store count fell by a net 428 in 2025, mostly in Indonesia and Vietnam, its first net decline since 2018; the article blames over-fast expansion and poor local fit.',
      es: 'Mixue cerró en neto 428 tiendas en el extranjero en 2025, sobre todo en Indonesia y Vietnam, su primera caída neta desde 2018; el artículo lo atribuye a una expansión demasiado rápida y poca adaptación local.',
    },
  },
  {
    title: '我们在越南开厂，被欺骗、被恐吓、被举报......跟各路人马斗了大半年！', url: 'https://zhuanlan.zhihu.com/p/127290714',
    kind: 'article', byline: { zh: '知乎专栏 · 转载自虎嗅', en: 'Zhihu column · from Huxiu', es: 'Columna de Zhihu · de Huxiu' }, date: '2018',
    markets: ['vn'], mode: 'b2b', categories: ['electronics', 'machinery'],
    summary: {
      zh: '一家手机充电器代工厂 2013 年在越南建厂的经历：通电一拖再拖，报关行的员工远程撤销了报关单……原文 2018 年 4 月发在虎嗅。',
      en: 'A phone-charger contract maker\'s account of setting up a plant in Vietnam in 2013: power hook-up delays, and a customs broker\'s employee remotely cancelling a declaration, among other trouble. First published on Huxiu in April 2018.',
      es: 'Relato de un fabricante por contrato de cargadores que montó planta en Vietnam en 2013: retrasos en la conexión eléctrica y un empleado del agente de aduanas que anuló a distancia una declaración, entre otros problemas. Publicado en Huxiu en abril de 2018.',
    },
  },
  {
    title: '美的生活电器越南工厂建设记事——我的永恒记忆', url: 'https://zhuanlan.zhihu.com/p/410335526',
    kind: 'article', byline: COLUMN, date: '≈2021', markets: ['vn'], mode: 'b2b', categories: ['home', 'electronics'],
    summary: {
      zh: '一位自称做了 30 年家电的工程师回忆 2005 年起参与建设美的越南小家电工厂：在同奈和平阳之间选址、拿执照、开工，到第一台电磁炉下线，前后 500 多天。',
      en: 'A self-described 30-year appliance engineer recalls building Midea\'s small-appliance plant in Vietnam from 2005: choosing between Dong Nai and Binh Duong, the licence, groundbreaking and the first induction cooker off the line, over 500 days.',
      es: 'Un ingeniero que dice llevar 30 años en electrodomésticos recuerda la construcción de la planta de pequeños electrodomésticos de Midea en Vietnam desde 2005: la elección entre Dong Nai y Binh Duong, la licencia, el inicio de obras y la primera placa de inducción, en más de 500 días.',
    },
  },
  {
    title: '中企出海越南，电动工具产业链盈利情况实录', url: 'https://zhuanlan.zhihu.com/p/711528846',
    kind: 'article', byline: COLUMN, date: '≈2024', markets: ['vn'], mode: 'b2b', categories: ['machinery', 'electronics'],
    summary: {
      zh: '汇总格力博、康平等上市公司越南子公司 2023 年的收入和利润，也提到拓邦、和而泰等零部件企业，可以看到在越南做制造的大致利润水平。',
      en: 'Gathers 2023 revenue and profit of the Vietnam subsidiaries of listed firms such as Greenworks and Kangping, and mentions component makers such as Topband and H&T: a rough view of manufacturing margins in Vietnam.',
      es: 'Reúne los ingresos y beneficios de 2023 de las filiales vietnamitas de empresas cotizadas como Greenworks y Kangping, y menciona proveedores como Topband y H&T: una idea aproximada de los márgenes de fabricar en Vietnam.',
    },
  },
  {
    title: '越南建厂与工业区洞察：一条龙落地实务经验分享', url: 'https://zhuanlan.zhihu.com/p/10447980164',
    kind: 'article', byline: COLUMN, date: '≈2024', markets: ['vn'], mode: 'b2b', categories: ['machinery', 'electronics', 'home'],
    summary: {
      zh: '一场线上分享的整理：工业园开发商比较租现成厂房和定制建厂；北部工业用地约每平方米 138 美元，平阳约 170–180 美元。',
      en: 'Notes from a webinar: industrial-park developers compare leasing a ready-built factory with build-to-suit; industrial land is about US$138/m² in the north and about US$170–180 in Binh Duong.',
      es: 'Resumen de un seminario web: promotores de parques industriales comparan alquilar una nave lista con construir a medida; el suelo industrial ronda 138 US$/m² en el norte y 170–180 US$ en Binh Duong.',
    },
  },
  {
    title: '越南', url: 'https://www.zhihu.com/topic/19581775',
    kind: 'topic', byline: TOPIC, date: '2026-12-05', markets: ['vn'], mode: 'any', categories: [],
    summary: {
      zh: '知乎「越南」话题：231 万条讨论、43.1 亿次浏览。',
      en: 'Zhihu\'s "Vietnam" topic: 2.31 million discussions and 4.31 billion views.',
      es: 'El tema «Vietnam» de Zhihu: 2,31 millones de debates y 4.310 millones de visitas.',
    },
  },
  /* ───── Both markets ───── */
  {
    title: '制造业下南洋，请注意避坑', url: 'https://zhuanlan.zhihu.com/p/24909777437',
    kind: 'article', byline: COLUMN, date: '≈2025', markets: ['vn', 'my'], mode: 'b2b', categories: ['machinery', 'electronics', 'home', 'apparel'],
    summary: {
      zh: '访谈：原产地证有本地增值门槛（越南 30% 以上，马来西亚和泰国 40% 以上）；当地工会力量强；找人代持股份的安排容易被认定无效；还有反规避调查的风险。',
      en: 'Interview: certificates of origin have local-value thresholds (30%+ in Vietnam, 40%+ in Malaysia and Thailand); unions are strong; nominee-shareholder set-ups are easily held void; and there is anti-circumvention risk.',
      es: 'Entrevista: los certificados de origen exigen valor local mínimo (30%+ en Vietnam, 40%+ en Malasia y Tailandia); los sindicatos son fuertes; los testaferros en el accionariado se anulan con facilidad; y hay riesgo de investigaciones antielusión.',
    },
  },
  {
    title: '外贸东南亚市场怎么做？', url: 'https://www.zhihu.com/question/587046493',
    kind: 'question', byline: { zh: '知乎问答', en: 'Zhihu Q&A', es: 'Preguntas de Zhihu' }, date: '', markets: ['vn', 'my'], mode: 'b2b', categories: [],
    summary: {
      zh: '知乎上关于怎么开发东南亚外贸客户的问答。',
      en: 'A Zhihu question on how to win foreign-trade buyers in Southeast Asia.',
      es: 'Una pregunta de Zhihu sobre cómo conseguir compradores de comercio exterior en el Sudeste Asiático.',
    },
  },
  {
    title: '东南亚', url: 'https://www.zhihu.com/topic/19657374',
    kind: 'topic', byline: TOPIC, date: '2026-12-05', markets: ['vn', 'my'], mode: 'any', categories: [],
    summary: {
      zh: '知乎「东南亚」话题：153 万条讨论。',
      en: 'Zhihu\'s "Southeast Asia" topic: 1.53 million discussions.',
      es: 'El tema «Sudeste Asiático» de Zhihu: 1,53 millones de debates.',
    },
  },
  {
    title: '跨境电商平台', url: 'https://www.zhihu.com/topic/20180905',
    kind: 'topic', byline: TOPIC, date: '2026-12-05', markets: ['vn', 'my'], mode: 'b2c', categories: [],
    summary: {
      zh: '知乎「跨境电商平台」话题：55.7 万条讨论。',
      en: 'Zhihu\'s "cross-border e-commerce platforms" topic: 557,000 discussions.',
      es: 'El tema «plataformas de comercio electrónico transfronterizo» de Zhihu: 557.000 debates.',
    },
  },
  {
    title: '外贸电子商务', url: 'https://www.zhihu.com/topic/19627795',
    kind: 'topic', byline: TOPIC, date: '2026-12-05', markets: ['vn', 'my'], mode: 'b2b', categories: [],
    summary: {
      zh: '知乎「外贸电子商务」话题：14.5 万条讨论。',
      en: 'Zhihu\'s "foreign-trade e-commerce" topic: 145,000 discussions.',
      es: 'El tema «comercio electrónico exterior» de Zhihu: 145.000 debates.',
    },
  },
  /* ───── Malaysia ───── */
  {
    title: '马来西亚市场', url: 'https://www.zhihu.com/topic/19875126',
    kind: 'topic', byline: TOPIC, date: '2026-12-05', markets: ['my'], mode: 'any', categories: [],
    summary: {
      zh: '知乎「马来西亚市场」话题：4.8 万条讨论、4715 万次浏览。',
      en: 'Zhihu\'s "Malaysian market" topic: 48,000 discussions and 47.15 million views.',
      es: 'El tema «mercado malasio» de Zhihu: 48.000 debates y 47,15 millones de visitas.',
    },
  },
  {
    title: '税负连涨！马来西亚将征收10%低价商品税', url: 'https://zhuanlan.zhihu.com/p/679920707',
    kind: 'article', byline: COLUMN, date: '≈2024', markets: ['my'], mode: 'b2c', categories: [],
    summary: {
      zh: '讲马来西亚对网购进口的低价商品征收 10% 销售税（LVG）后，跨境卖家要怎么应对。',
      en: 'On Malaysia\'s 10% sales tax on low-value imported goods bought online (LVG), and what it means for cross-border sellers.',
      es: 'Sobre el impuesto del 10% de Malasia a los bienes importados de bajo valor comprados en línea (LVG) y lo que supone para los vendedores transfronterizos.',
    },
  },
];
