// Public business leads for one category in one market: consumer electronics & home appliances,
// Vietnam, Ho Chi Minh City and Hanoi. Shown on the plan page by js/leads.js.
//
// Only public, company-level information: legal name, enterprise code (mã số doanh nghiệp / MST),
// what they sell, where, and official business contact channels. No named individuals.
// Every entry lists the pages it came from and the date it was checked. regNoBasis is
// 'official' when the code appears on the company's own site, a filing or a regulator's page, and
// 'secondary' when it was found only on a third-party lookup site.
//
// To add a category or a market, copy this file's shape (see README, 「线索」).
export const LEADS_META = {
  market: 'vn',
  categories: ['electronics'],
  regions: ['hcmc', 'hanoi'],
  checkedOn: '2026-12-03',
};

export const PARTNERS = [
  {
    id: 'digiworld',
    region: 'hcmc',
    kind: 'distributor',
    categories: ['electronics', 'home'],
    modes: ['b2b'],
    brand: 'Digiworld（DGW）',
    short: 'Digiworld',   // in letters
    legalName: 'Công ty Cổ phần Thế Giới Số',
    regNo: '0302861742',
    regNoBasis: 'secondary',
    hq: 'Tầng 15, Tòa nhà Etown Central, 11 Đoàn Văn Bơ, P. Xóm Chiếu, TP. Hồ Chí Minh',
    categoriesText: {
      zh: '三块业务：数码（ICT）、消费品（含家电）、医疗健康。官网合作品牌包括九阳（Joyoung）、Versuni（飞利浦）、惠而浦、西屋，以及 Apple、小米、TP-Link 等',
      en: 'Three units: ICT, consumer goods (including appliances) and healthcare. Official partner list includes Joyoung, Versuni (Philips), Whirlpool, Westinghouse, plus Apple, Xiaomi, TP-Link and others',
      es: 'Tres unidades: TIC, bienes de consumo (incluidos electrodomésticos) y salud. Entre sus marcas oficiales: Joyoung, Versuni (Philips), Whirlpool, Westinghouse, además de Apple, Xiaomi, TP-Link y otras',
    },
    coverage: {
      zh: '16,000 家经销商，全国覆盖；数码渠道 6,000 个销售点；Shopee、Tiki、Lazada 等线上渠道（官网，2026-12-03）',
      en: '16,000 dealers nationwide; 6,000 points of sale in the tech channel; online on Shopee, Tiki, Lazada and others (official site, 2026-12-03)',
      es: '16.000 distribuidores en todo el país; 6.000 puntos de venta en el canal tecnológico; online en Shopee, Tiki, Lazada y otros (web oficial, 2026-12-03)',
    },
    match: {
      words: ['咖啡', 'coffee', 'cà phê', '厨房', 'kitchen', '小家电', '家电', 'appliance', 'gia dụng', '豆浆', '破壁', '电饭煲', '空气炸锅', '手机', 'phone', '电脑', 'laptop', '耳机', 'earbud', 'headphone', '智能', 'smart'],
      reason: {
        zh: '已在分销九阳、飞利浦（Versuni）、惠而浦等家电品牌，有现成的小家电分销线',
        en: 'Already distributes Joyoung, Philips (Versuni) and Whirlpool appliances, so there is a small-appliance line to join',
        es: 'Ya distribuye Joyoung, Philips (Versuni) y Whirlpool: hay una línea de pequeño electrodoméstico a la que sumarse',
      },
    },
    pitch: {
      zh: '有 16,000 家经销商，并且已经在分销九阳、飞利浦等家电品牌',
      vi: 'có mạng lưới 16.000 đại lý trên toàn quốc và đang phân phối các thương hiệu gia dụng như Joyoung, Philips (Versuni)',
    },
    suits: {
      zh: '想找一家全国性总代理、由对方负责进口、库存、营销和铺货的品牌。',
      en: 'Brands that want one national distributor to handle import, stock, marketing and placement.',
      es: 'Marcas que buscan un distribuidor nacional que se ocupe de importación, stock, marketing y colocación.',
    },
    approach: {
      zh: '发邮件到官网标注为「销售」（Kinh doanh）的邮箱，或打总部电话，提出分销合作（独家或非独家）。一般由 Digiworld 进口、备货，再卖给自己的经销商和 Điện Máy Xanh、FPT Shop 等大型连锁。',
      en: 'Write to the address the official site lists under “Sales” (Kinh doanh), or call head office, and propose a distribution agreement (exclusive or not). Digiworld typically imports and holds stock, then sells to its dealers and to chains such as Điện Máy Xanh and FPT Shop.',
      es: 'Escribe a la dirección que la web oficial indica como «Ventas» (Kinh doanh) o llama a la sede y propón un acuerdo de distribución (exclusivo o no). Digiworld suele importar y tener stock, y vende a sus distribuidores y a cadenas como Điện Máy Xanh y FPT Shop.',
    },
    dept: { zh: '销售部 / 新品牌引进负责人', vi: 'Phòng Kinh doanh' },
    contact: {
      email: 'info@dgw.com.vn',
      phone: '028 3929 0059',
      page: 'https://digiworld.com.vn/doi-tac',
      pageLabel: { zh: '官网合作伙伴页', en: 'Partners page', es: 'Página de socios' },
    },
    sources: [
      { label: 'digiworld.com.vn', url: 'https://digiworld.com.vn/' },
      { label: 'digiworld.com.vn · Đối tác', url: 'https://digiworld.com.vn/doi-tac' },
      { label: 'Vietstock · DGW（登记编号）', url: 'https://finance.vietstock.vn/DGW/ho-so-doanh-nghiep.htm' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'psd',
    region: 'hcmc',
    kind: 'distributor',
    categories: ['electronics', 'home'],
    modes: ['b2b'],
    brand: 'Petrosetco Distribution（PSD）',
    short: 'Petrosetco Distribution',   // in letters
    legalName: 'Công ty Cổ phần Dịch vụ Phân phối Tổng hợp Dầu khí',
    regNo: '0305482862',
    regNoBasis: 'secondary',
    hq: 'P.207, Tòa nhà PetroVietnam, 1-5 Lê Duẩn, TP. Hồ Chí Minh',
    categoriesText: {
      zh: '手机（三星）、电脑与办公设备、电子电器与小家电；官网列出格兰仕（Galanz）、Cuchen、Pensonic、SK Magic、Funiki、日立、惠而浦等品牌',
      en: 'Phones (Samsung), IT and office equipment, electronics and small appliances; the official site lists Galanz, Cuchen, Pensonic, SK Magic, Funiki, Hitachi, Whirlpool and others',
      es: 'Móviles (Samsung), informática y oficina, electrónica y pequeño electrodoméstico; la web oficial cita Galanz, Cuchen, Pensonic, SK Magic, Funiki, Hitachi, Whirlpool y otras',
    },
    coverage: {
      zh: '1,000 多家经销商和连锁，3,000 多个销售点，覆盖全部 34 个省市（官网，2026-12-03）',
      en: '1,000+ dealers and chains, 3,000+ points of sale in all 34 provinces (official site, 2026-12-03)',
      es: 'Más de 1.000 distribuidores y cadenas, más de 3.000 puntos de venta en las 34 provincias (web oficial, 2026-12-03)',
    },
    match: {
      words: ['咖啡', 'coffee', 'cà phê', '厨房', 'kitchen', '小家电', '家电', 'appliance', 'gia dụng', '电饭煲', '空气炸锅', '微波', '冰箱', '空调'],
      reason: {
        zh: '已在分销格兰仕、Cuchen、Pensonic 等小家电品牌，并铺到全部 34 个省市',
        en: 'Already distributes Galanz, Cuchen and Pensonic small appliances across all 34 provinces',
        es: 'Ya distribuye pequeño electrodoméstico de Galanz, Cuchen y Pensonic en las 34 provincias',
      },
    },
    pitch: {
      zh: '覆盖全部 34 个省市的 3,000 多个销售点，并在分销格兰仕、Cuchen 等小家电品牌',
      vi: 'có hơn 3.000 điểm bán trên 34/34 tỉnh thành và đang phân phối các thương hiệu điện gia dụng như Galanz, Cuchen',
    },
    suits: {
      zh: '需要分销商给经销商提供账期、并负责保修售后的家电品牌。',
      en: 'Appliance brands that need a distributor to give dealers credit terms and handle warranty and service.',
      es: 'Marcas de electrodomésticos que necesitan un distribuidor que dé crédito a los minoristas y gestione garantía y servicio.',
    },
    approach: {
      zh: '通过官网「联系」页的合作伙伴表单留言，或打总部电话，提出分销合作。PSD 负责物流、给经销商的账期、联合营销和保修售后。',
      en: 'Leave a message through the partner form on the official contact page, or call head office, and propose distribution. PSD covers logistics, dealer credit, joint trade marketing and warranty service.',
      es: 'Deja un mensaje en el formulario para socios de la página de contacto oficial o llama a la sede y propón la distribución. PSD se encarga de logística, crédito a minoristas, marketing conjunto y garantía.',
    },
    dept: { zh: '品牌合作 / 采购负责人', vi: 'Bộ phận Phát triển Ngành hàng' },
    contact: {
      phone: '028 3911 5578',
      page: 'https://www.psd.com.vn/lien-he/',
      pageLabel: { zh: '官网合作伙伴联系表单', en: 'Partner contact form', es: 'Formulario de contacto para socios' },
    },
    sources: [
      { label: 'psd.com.vn', url: 'https://www.psd.com.vn/' },
      { label: 'psd.com.vn · Liên hệ', url: 'https://www.psd.com.vn/lien-he/' },
      { label: 'Vietstock · PSD（法定名称、登记编号）', url: 'https://finance.vietstock.vn/PSD/ho-so-doanh-nghiep.htm' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'dmx',
    region: 'hcmc',
    kind: 'retail',
    categories: ['electronics', 'home'],
    modes: ['b2b', 'b2c'],
    brand: 'Điện Máy Xanh / Thế Giới Di Động（DMX）',
    short: 'Điện Máy Xanh',   // in letters
    legalName: 'Công ty Cổ phần Đầu tư Điện Máy Xanh',
    regNo: '0303217354',
    regNoBasis: 'secondary',
    hq: '128 Trần Quang Khải, P. Tân Định, TP. Hồ Chí Minh',
    categoriesText: {
      zh: '电器与家电（Điện Máy Xanh）、手机与电脑（Thế Giới Di Động、TopZone）',
      en: 'Electronics and home appliances (Điện Máy Xanh), phones and computers (Thế Giới Di Động, TopZone)',
      es: 'Electrónica y electrodomésticos (Điện Máy Xanh), móviles y ordenadores (Thế Giới Di Động, TopZone)',
    },
    coverage: {
      zh: '越南和印尼共 3,300 多个销售点（官网）；2025 年底 Điện Máy Xanh 2,008 家、Thế Giới Di Động 927 家（证券数据站）',
      en: '3,300+ points of sale in Vietnam and Indonesia (official site); at end-2025, 2,008 Điện Máy Xanh and 927 Thế Giới Di Động stores (exchange data)',
      es: 'Más de 3.300 puntos de venta en Vietnam e Indonesia (web oficial); a finales de 2025, 2.008 tiendas Điện Máy Xanh y 927 Thế Giới Di Động (datos bursátiles)',
    },
    match: {
      words: ['咖啡', 'coffee', '厨房', 'kitchen', '小家电', '家电', 'appliance', 'gia dụng', '电饭煲', '空气炸锅', '手机', 'phone', '电脑', 'laptop', '耳机', 'earbud', 'headphone', '平板', 'tablet'],
      reason: {
        zh: '越南最大的电器零售连锁之一，家电和数码都卖',
        en: 'One of Vietnam’s largest appliance and electronics retail chains, selling both appliances and devices',
        es: 'Una de las mayores cadenas de electrónica y electrodomésticos de Vietnam',
      },
    },
    pitch: {
      zh: '在越南有 2,000 多家 Điện Máy Xanh 电器门店',
      vi: 'có hơn 2.000 cửa hàng Điện Máy Xanh trên toàn quốc',
    },
    suits: {
      zh: '已经有越南分销商、想尽快大面积上架的成熟品牌。',
      en: 'Established brands that already have a Vietnamese distributor and want wide shelf presence quickly.',
      es: 'Marcas consolidadas que ya tienen distribuidor en Vietnam y quieren presencia amplia en tienda rápidamente.',
    },
    approach: {
      zh: '官网没有公开的供应商邮箱（官网上的邮箱是投资者关系和法务用的）。最实际的做法：先签一家越南分销商（比如本页的 Digiworld 或 PSD），再和分销商一起去谈 Điện Máy Xanh 的家电品类采购；也可以打总机请转采购部。',
      en: 'No public supplier email (the addresses on its site are for investors and legal). Most practical: sign a Vietnamese distributor first (for example Digiworld or PSD on this page), then pitch Điện Máy Xanh’s appliance buyers together; or call the switchboard and ask for purchasing.',
      es: 'Sin correo público para proveedores (los de su web son de inversores y legal). Lo más práctico: firmar primero con un distribuidor vietnamita (por ejemplo Digiworld o PSD de esta página) y presentar juntos la propuesta al equipo de compras de electrodomésticos; o llamar a la centralita y pedir compras.',
    },
    dept: { zh: '家电品类采购负责人', vi: 'Bộ phận Ngành hàng Gia dụng' },
    contact: {
      phone: '028 3812 5960',
      page: 'https://www.dmx.vn/',
      pageLabel: { zh: '公司官网（DMX）', en: 'Corporate site (DMX)', es: 'Web corporativa (DMX)' },
    },
    sources: [
      { label: 'dmx.vn', url: 'https://www.dmx.vn/' },
      { label: 'Vietstock · DMX（登记编号、门店数）', url: 'https://finance.vietstock.vn/DMX/ho-so-doanh-nghiep.htm' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'nguyenkim',
    region: 'hcmc',
    kind: 'retail',
    categories: ['electronics', 'home'],
    modes: ['b2b', 'b2c'],
    brand: 'Nguyễn Kim',
    short: 'Nguyễn Kim',   // in letters
    legalName: 'Công ty Cổ phần Thương mại Nguyễn Kim',
    regNo: '0302286281',
    regNoBasis: 'official',
    hq: '63-65-67 Trần Hưng Đạo, P. Bến Thành, TP. Hồ Chí Minh',
    categoriesText: {
      zh: '空调、电视、冰箱、洗衣机、手机、电脑；厨房小家电（电饭煲、空气炸锅、榨汁机等）',
      en: 'Air conditioners, TVs, fridges, washing machines, phones, laptops; small kitchen appliances (rice cookers, air fryers, juicers)',
      es: 'Aire acondicionado, televisores, frigoríficos, lavadoras, móviles, portátiles; pequeño electrodoméstico de cocina (arroceras, freidoras de aire, licuadoras)',
    },
    coverage: {
      zh: '37 家购物中心（官网）+ 官网电商；2026 年被 Pico Holdings 收购（新闻报道）',
      en: '37 shopping centres (official site) plus online store; acquired by Pico Holdings in 2026 (press)',
      es: '37 centros comerciales (web oficial) y tienda online; adquirida por Pico Holdings en 2026 (prensa)',
    },
    match: {
      words: ['咖啡', 'coffee', '厨房', 'kitchen', '小家电', 'gia dụng', '电饭煲', '空气炸锅', '榨汁', 'juicer', 'air fryer'],
      reason: {
        zh: '官网设有电饭煲、空气炸锅、榨汁机等厨房小家电品类',
        en: 'Its official store has rice cooker, air fryer and juicer categories',
        es: 'Su tienda oficial tiene categorías de arroceras, freidoras de aire y licuadoras',
      },
    },
    pitch: {
      zh: '在胡志明市等地有 37 家电器购物中心，并经营厨房小家电',
      vi: 'có hệ thống 37 trung tâm mua sắm điện máy và kinh doanh ngành hàng gia dụng nhà bếp',
    },
    suits: {
      zh: '想先在南方大城市的中高端卖场试销、量不大的品牌。',
      en: 'Brands that want a smaller trial in mid-to-upper-range stores in southern cities.',
      es: 'Marcas que quieren una prueba más pequeña en tiendas de gama media-alta de las ciudades del sur.',
    },
    approach: {
      zh: '没有公开的供应商入口，公开的是客服邮箱和热线：留言请转「家电采购」（ngành hàng gia dụng），最好和越南分销商一起谈。2026 年换了股东，采购流程可能在调整。',
      en: 'No public supplier channel; the published contacts are customer service. Ask to be passed to the appliance buyers (ngành hàng gia dụng), ideally together with a Vietnamese distributor. Ownership changed in 2026, so buying processes may be in flux.',
      es: 'Sin canal público de proveedores; los contactos publicados son de atención al cliente. Pide que te pasen con compras de electrodomésticos (ngành hàng gia dụng), mejor junto a un distribuidor vietnamita. Cambió de dueño en 2026: los procesos de compra pueden estar cambiando.',
    },
    dept: { zh: '家电品类采购负责人', vi: 'Bộ phận Ngành hàng Gia dụng' },
    contact: {
      email: 'NKare@nguyenkim.com',
      phone: '1900 6699',
      page: 'https://www.nguyenkim.com/gioi-thieu-cong-ty-NKPC1628.b',
      pageLabel: { zh: '官网公司介绍', en: 'About the company', es: 'Sobre la empresa' },
    },
    sources: [
      { label: 'nguyenkim.com · Giới thiệu công ty', url: 'https://www.nguyenkim.com/gioi-thieu-cong-ty-NKPC1628.b' },
      { label: 'nguyenkim.com', url: 'https://www.nguyenkim.com/' },
      { label: 'Viet Nam News（被 Pico 收购）', url: 'https://vietnamnews.vn/economy/1732573/pico-acquires-nguyen-kim-from-central-retail.html' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'mediamart',
    region: 'hanoi',
    kind: 'retail',
    categories: ['electronics', 'home'],
    modes: ['b2b', 'b2c'],
    brand: 'MediaMart',
    short: 'MediaMart',   // in letters
    legalName: 'Công ty Cổ phần MediaMart Việt Nam',
    regNo: '0102516308',
    regNoBasis: 'official',
    hq: '29F Hai Bà Trưng, P. Cửa Nam, TP. Hà Nội',
    categoriesText: {
      zh: '电视、冰箱、洗衣机、空调、净水器、厨房和生活小家电、手机、电脑；已设「咖啡机」品类',
      en: 'TVs, fridges, washing machines, air conditioners, water purifiers, kitchen and small home appliances, phones, laptops; has a coffee-machine category',
      es: 'Televisores, frigoríficos, lavadoras, aire acondicionado, purificadores de agua, pequeño electrodoméstico de cocina y hogar, móviles, portátiles; tiene categoría de cafeteras',
    },
    coverage: {
      zh: '334 家电器超市（官网，2026-12-03）+ 官网电商',
      en: '334 appliance stores (official site, 2026-12-03) plus online store',
      es: '334 tiendas de electrodomésticos (web oficial, 2026-12-03) y tienda online',
    },
    match: {
      words: ['咖啡', 'coffee', 'cà phê', 'espresso', '厨房', 'kitchen', '小家电', '电饭煲', '空气炸锅', '净水', '冰箱', '电视', 'tv'],
      reason: {
        zh: '官网已有「咖啡机」等厨房家电品类，和你的产品直接对口',
        en: 'Already sells coffee machines and other kitchen appliances on its official store, so your product fits an existing shelf',
        es: 'Ya vende cafeteras y otros electrodomésticos de cocina en su tienda oficial: tu producto encaja en una categoría existente',
      },
    },
    pitch: {
      zh: '目前有 334 家电器超市，并且已经在卖咖啡机',
      vi: 'hiện có hệ thống 334 siêu thị điện máy và đã kinh doanh ngành hàng máy pha cà phê',
    },
    suits: {
      zh: '已经有越南进口商或愿意找一家的家电品牌，想进北方的线下卖场。',
      en: 'Appliance brands that have, or will appoint, a Vietnamese importer and want floor space in the north.',
      es: 'Marcas de electrodomésticos con importador vietnamita (o dispuestas a tenerlo) que quieren estar en tiendas del norte.',
    },
    approach: {
      zh: '官网没有供应商入口：发邮件到公开的客服邮箱或打总机，请转「家电品类采购」（ngành hàng gia dụng）。大型连锁一般要求有越南的进口商负责清关、越南语标签和保修，可以先找分销商，再一起去谈。',
      en: 'No supplier portal: write to the public support email or call the switchboard and ask for the household-appliance buyers (ngành hàng gia dụng). Chains usually want a Vietnamese importer to handle clearance, Vietnamese labels and warranty, so you may approach them together with a distributor.',
      es: 'Sin portal de proveedores: escribe al correo público de atención o llama a la centralita y pide el equipo de compras de electrodomésticos (ngành hàng gia dụng). Las cadenas suelen exigir un importador vietnamita para aduanas, etiquetas en vietnamita y garantía; puedes ir junto con un distribuidor.',
    },
    dept: { zh: '家电品类采购负责人', vi: 'Bộ phận Ngành hàng Gia dụng' },
    contact: {
      email: 'hotro@mediamart.com.vn',
      phone: '024 3933 2099',
      page: 'https://mediamart.vn/chinh-sach-chung/chinh-sach-va-quy-dinh-chung',
      pageLabel: { zh: '官网公司信息页', en: 'Company information page', es: 'Página de datos de la empresa' },
    },
    sources: [
      { label: 'mediamart.vn · Chính sách và quy định chung', url: 'https://mediamart.vn/chinh-sach-chung/chinh-sach-va-quy-dinh-chung' },
      { label: 'mediamart.vn · Máy pha cà phê', url: 'https://mediamart.vn/may-pha-ca-phe' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'hc',
    region: 'hanoi',
    kind: 'retail',
    categories: ['electronics', 'home'],
    modes: ['b2b', 'b2c'],
    brand: 'HC（Siêu thị Điện máy HC）',
    short: 'Siêu thị Điện máy HC',   // in letters
    legalName: 'Công ty TNHH Thương mại VHC',
    regNo: '0105690657',
    regNoBasis: 'official',
    hq: 'VHC Tower, 399 Phạm Văn Đồng, Hà Nội',
    categoriesText: {
      zh: '五大品类：电子、制冷、家用电器（含生活小家电）、电脑、手机与数码娱乐',
      en: 'Five groups: electronics, cooling, household appliances (including small appliances), IT, phones and digital entertainment',
      es: 'Cinco grupos: electrónica, climatización, electrodomésticos (incluido pequeño electrodoméstico), informática, móviles y ocio digital',
    },
    coverage: {
      zh: '43 家以上分店，以北方为主（官网）+ 官网、Facebook、Zalo 和电商平台',
      en: '43+ branches, mostly in the north (official site) plus its website, Facebook, Zalo and marketplaces',
      es: 'Más de 43 sucursales, sobre todo en el norte (web oficial), además de web, Facebook, Zalo y marketplaces',
    },
    match: {
      words: ['厨房', 'kitchen', '小家电', '家电', 'appliance', 'gia dụng', '风扇', '电饭煲', '咖啡', 'coffee'],
      reason: {
        zh: '经营「生活小家电」品类，你的产品可以归到这个货架',
        en: 'Runs a small-appliance (điện gia dụng) category your product can sit in',
        es: 'Tiene una categoría de pequeño electrodoméstico (điện gia dụng) donde cabe tu producto',
      },
    },
    pitch: {
      zh: '在北方有 43 家以上电器超市，并经营生活小家电',
      vi: 'có hơn 43 chi nhánh siêu thị điện máy, tập trung ở miền Bắc, và kinh doanh ngành hàng điện gia dụng',
    },
    suits: {
      zh: '想在越南北部铺货、价格中档的小家电品牌。',
      en: 'Mid-priced small-appliance brands that want shelf space across northern Vietnam.',
      es: 'Marcas de pequeño electrodoméstico de gama media que buscan presencia en el norte de Vietnam.',
    },
    approach: {
      zh: '没有公开的供应商入口：发邮件到官网公布的邮箱或打销售热线，请转「生活小家电」（điện gia dụng）品类采购。同样通常需要越南进口商负责清关和保修。',
      en: 'No public supplier channel: email the address on the official site or call the sales line and ask for the small-appliance (điện gia dụng) buyers. A Vietnamese importer for clearance and warranty is usually needed here too.',
      es: 'Sin canal público de proveedores: escribe al correo de la web oficial o llama a la línea de ventas y pide el equipo de compras de pequeño electrodoméstico (điện gia dụng). También suele hacer falta un importador vietnamita para aduanas y garantía.',
    },
    dept: { zh: '生活小家电品类采购负责人', vi: 'Bộ phận Ngành hàng Điện gia dụng' },
    contact: {
      email: 'online@hc.com.vn',
      phone: '1800 1788',
      page: 'https://hc.com.vn/ords/info/gioi-thieu-he-thong-sieu-thi-dien-may-hc',
      pageLabel: { zh: '官网公司介绍', en: 'About the company', es: 'Sobre la empresa' },
    },
    sources: [
      { label: 'hc.com.vn · Giới thiệu hệ thống siêu thị điện máy HC', url: 'https://hc.com.vn/ords/info/gioi-thieu-he-thong-sieu-thi-dien-may-hc' },
      { label: 'hc.com.vn · Hệ thống siêu thị', url: 'https://hc.com.vn/ords/info/he-thong-sieu-thi-dien-may-hc' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'synnex-fpt',
    region: 'hanoi',
    kind: 'distributor',
    categories: ['electronics'],
    modes: ['b2b'],
    brand: 'Synnex FPT',
    short: 'Synnex FPT',   // in letters
    legalName: 'Công Ty CP Synnex FPT',
    regNo: '',
    regNoNote: {
      zh: '官网未公布。第三方税务查询显示分销业务登记在 Công ty TNHH Phân phối Synnex FPT（0104264818），与官网署名的公司关系未核实，联系时向对方确认签约主体。',
      en: 'Not published on its site. A third-party tax lookup lists the distribution business as Công ty TNHH Phân phối Synnex FPT (0104264818); how that entity relates to the one named on the site is unverified, so confirm the contracting entity with them.',
      es: 'No publicado en su web. Una consulta fiscal de terceros registra el negocio de distribución como Công ty TNHH Phân phối Synnex FPT (0104264818); no se ha verificado su relación con la empresa que figura en la web, confirma con ellos la entidad contratante.',
    },
    regNoBasis: 'notfound',
    hq: 'Tầng 2, toà nhà Zodiac, ngõ 19 Duy Tân, Cầu Giấy, Hà Nội（胡志明市分部：KCX Tân Thuận, Quận 7）',
    categoriesText: {
      zh: '电脑、配件与外设、手机与智能设备（含智能家居）；代理 Apple、小米、Dell、HP、联想、TP-Link 等品牌。厨房家电不是主力品类。',
      en: 'Computers, components and peripherals, phones and smart devices (including smart home); distributes Apple, Xiaomi, Dell, HP, Lenovo, TP-Link and others. Kitchen appliances are not a core line.',
      es: 'Ordenadores, componentes y periféricos, móviles y dispositivos inteligentes (incluido hogar inteligente); distribuye Apple, Xiaomi, Dell, HP, Lenovo, TP-Link y otras. La cocina no es su línea principal.',
    },
    coverage: {
      zh: '官网：3,800 多家经销商、约 8,000 个销售点，河内、岘港、胡志明市、芹苴自有配送（官网页脚年份为 2014–2022，数字可能偏旧）',
      en: 'Official site: 3,800+ dealers, about 8,000 points of sale, own delivery in Hanoi, Da Nang, HCMC and Can Tho (the page footer says 2014–2022, so figures may be dated)',
      es: 'Web oficial: más de 3.800 distribuidores minoristas, unos 8.000 puntos de venta, reparto propio en Hanói, Da Nang, HCMC y Can Tho (el pie de página indica 2014–2022: cifras posiblemente antiguas)',
    },
    match: {
      words: ['手机', 'phone', '电脑', 'laptop', '耳机', 'earbud', 'headphone', '智能', 'smart', '手表', 'watch', '路由', 'router', '平板', 'tablet', '音箱', 'speaker'],
      reason: {
        zh: '主营手机、电脑和智能设备，正是你这类产品的渠道',
        en: 'Phones, computers and smart devices are its core lines, the channel for your kind of product',
        es: 'Móviles, ordenadores y dispositivos inteligentes son su núcleo: el canal para tu tipo de producto',
      },
    },
    mismatch: {
      words: ['咖啡', 'coffee', 'cà phê', '厨房', 'kitchen', '电饭煲', '空气炸锅', 'air fryer', '烤箱', 'oven', '榨汁', 'juicer'],
      caution: {
        zh: '主营数码和智能设备，厨房家电不在它的主线里，可能被婉拒',
        en: 'Focused on digital and smart devices; kitchen appliances are outside its core range and may be turned down',
        es: 'Centrado en electrónica digital e inteligente; la cocina queda fuera de su gama principal y podrían rechazarlo',
      },
    },
    pitch: {
      zh: '有 3,800 多家经销商、约 8,000 个销售点，并为供应商提供进口、清关和仓储服务',
      vi: 'có mạng lưới hơn 3.800 đại lý, khoảng 8.000 điểm bán và cung cấp dịch vụ nhập khẩu, thông quan, kho vận cho nhà cung cấp',
    },
    suits: {
      zh: '数码、智能设备类品牌，想要一家负责进口、清关、仓储并铺到全国经销商的总代理。',
      en: 'Digital and smart-device brands that want one distributor to import, clear customs, warehouse and reach dealers nationwide.',
      es: 'Marcas de electrónica digital y dispositivos inteligentes que buscan un distribuidor que importe, despache, almacene y llegue a minoristas de todo el país.',
    },
    approach: {
      zh: '官网有「成为供应商」表单（填公司名、电话、邮箱、产品），也可以发邮件。把产品按「智能设备 / 数码」来介绍更容易对上口；纯厨房家电可能被认为不在主线。',
      en: 'Use the “become a supplier” form on the official site (company, phone, email, product), or email. Present the product as a smart / digital device; a pure kitchen appliance may be seen as outside their core range.',
      es: 'Usa el formulario «ser proveedor» de la web oficial (empresa, teléfono, correo, producto) o escribe. Presenta el producto como dispositivo inteligente o digital; un electrodoméstico de cocina puro puede quedar fuera de su gama principal.',
    },
    dept: { zh: '供应商合作 / 品牌引进负责人', vi: 'Bộ phận Phát triển Nhà cung cấp' },
    contact: {
      email: 'fdcmarketing@fpt.com.vn',
      phone: '024 7300 6666',
      page: 'https://synnexfpt.com/lien-he/lien-he-tro-thanh-nha-cung-cap/',
      pageLabel: { zh: '「成为供应商」表单', en: '“Become a supplier” form', es: 'Formulario «ser proveedor»' },
    },
    sources: [
      { label: 'synnexfpt.com · Liên hệ trở thành nhà cung cấp', url: 'https://synnexfpt.com/lien-he/lien-he-tro-thanh-nha-cung-cap/' },
      { label: 'synnexfpt.com · Dành cho nhà cung cấp', url: 'https://synnexfpt.com/doi-tac/danh-cho-nha-cung-cap/' },
      { label: 'chogia.vn（第三方）· 0104264818', url: 'https://chogia.vn/ma-so-thue/doanh-nghiep/0104264818' },
    ],
    checkedOn: '2026-12-03',
  },
];

export const FAIRS = [
  {
    id: 'vietnam-expo-2027',
    kind: 'fair',
    region: 'hanoi',
    name: {
      zh: '第 36 届越南国际贸易博览会（VIETNAM EXPO 2027）',
      en: '36th Vietnam International Trade Fair (VIETNAM EXPO 2027)',
      es: '36.ª Feria Internacional de Comercio de Vietnam (VIETNAM EXPO 2027)',
    },
    when: { zh: '2027 年 5 月 13–15 日', en: '13–15 May 2027', es: '13–15 de mayo de 2027' },
    venue: {
      zh: '河内东英，越南国家展览中心（VEC）',
      en: 'Vietnam Exhibition Center (VEC), Dong Anh, Hanoi',
      es: 'Vietnam Exhibition Center (VEC), Dong Anh, Hanói',
    },
    organiser: {
      zh: '越南工贸部主办，越南贸易促进局（VIETRADE）指导，Vinexad 股份公司（Công ty Cổ phần Quảng cáo và Hội chợ Thương mại Vinexad，MST 0100108007）承办',
      en: 'Hosted by the Ministry of Industry and Trade, directed by VIETRADE, organised by VINEXAD JSC (Công ty Cổ phần Quảng cáo và Hội chợ Thương mại Vinexad, MST 0100108007)',
      es: 'Anfitrión: Ministerio de Industria y Comercio; dirección: VIETRADE; organiza: VINEXAD JSC (Công ty Cổ phần Quảng cáo và Hội chợ Thương mại Vinexad, MST 0100108007)',
    },
    relevance: {
      zh: '设有「家用电子」（Household Electronics）专区；主办方预计到场的有采购团、分销商、进口商和投资人，规模约 420 家展商、500 个展位。',
      en: 'Has a “Household Electronics” zone; the organiser expects buyer delegations, distributors, importers and investors, with about 420 exhibitors and 500 booths.',
      es: 'Tiene una zona de «Household Electronics»; el organizador espera delegaciones de compradores, distribuidores, importadores e inversores, con unos 420 expositores y 500 stands.',
    },
    howToJoin: {
      zh: '在官网「展位登记」页在线申请（9 / 12 / 15 ㎡标准展位或 18 ㎡起的光地）。官网价目页写着光地每㎡ 330 美元、9 ㎡标准展位 3,100 美元，但没注明适用哪一届，报名前向主办方确认。只想看展找分销商，可免费登记为专业观众。',
      en: 'Apply online on the official booth-registration page (9 / 12 / 15 m² shell stands, or raw space from 18 m²). The price page lists USD 330/m² raw space and USD 3,100 for a 9 m² stand, without saying which edition; confirm with the organiser. To visit and meet distributors only, register free as a trade visitor.',
      es: 'Solicita online en la página oficial de reserva de stand (stands de 9 / 12 / 15 m² o espacio libre desde 18 m²). La página de precios indica 330 USD/m² de espacio libre y 3.100 USD por un stand de 9 m², sin decir para qué edición; confírmalo con el organizador. Para solo visitar y conocer distribuidores, inscríbete gratis como visitante profesional.',
    },
    contact: {
      email: 'expo@vinexad.com.vn',
      phone: '+84 24 3825 5546 (ext. 446)',
      page: 'https://vietnamexpo.com.vn/en/booth-registration/',
      pageLabel: { zh: '展位登记页', en: 'Booth registration', es: 'Reserva de stand' },
    },
    sources: [
      { label: 'vietnamexpo.com.vn · Overview', url: 'https://vietnamexpo.com.vn/en/overview/' },
      { label: 'vietnamexpo.com.vn · Cost of exhibiting', url: 'https://vietnamexpo.com.vn/en/cost-of-exhibiting/' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'ieae',
    kind: 'fair',
    region: 'hcmc',
    name: {
      zh: '越南国际电子与智能家电展（IEAE）',
      en: 'Vietnam International Electronics & Smart Appliances Expo (IEAE)',
      es: 'Feria Internacional de Electrónica y Electrodomésticos Inteligentes de Vietnam (IEAE)',
    },
    when: {
      zh: '2027 年日期尚未公布。2026 年办了两届：5 月 28–30 日（胡志明市）和 11 月 5–7 日（河内）',
      en: '2027 dates not announced yet. In 2026 it ran twice: 28–30 May (Ho Chi Minh City) and 5–7 November (Hanoi)',
      es: 'Fechas de 2027 aún sin anunciar. En 2026 hubo dos ediciones: 28–30 de mayo (Ciudad Ho Chi Minh) y 5–7 de noviembre (Hanói)',
    },
    venue: {
      zh: '胡志明市：西贡会展中心（SECC）；河内：越南国家展览中心（VEC）',
      en: 'HCMC: Saigon Exhibition & Convention Center (SECC); Hanoi: Vietnam Exhibition Center (VEC)',
      es: 'HCMC: Saigon Exhibition & Convention Center (SECC); Hanói: Vietnam Exhibition Center (VEC)',
    },
    organiser: {
      zh: 'Vinexad 股份公司为官网所列的协办方（MST 0100108007）；据越通社报道，主办方为 Chaoyu Expo',
      en: 'VINEXAD JSC is the co-organiser named on the official site (MST 0100108007); VietnamPlus reports Chaoyu Expo as the main organiser',
      es: 'VINEXAD JSC figura como coorganizador en la web oficial (MST 0100108007); según VietnamPlus, el organizador principal es Chaoyu Expo',
    },
    relevance: {
      zh: '和这个品类最对口的展会：展品包括厨房小家电（电磁炉、空气炸锅、榨汁机、电水壶等）、智能家居、个护电器和数码配件。2026 河内展设有 B2B 对接，连接制造商与进口商、分销商、零售商和电商。',
      en: 'The closest match for this category: small kitchen appliances (induction cookers, air fryers, juicers, kettles), smart home, personal-care devices and digital accessories. The 2026 Hanoi edition ran B2B matching between manufacturers and importers, distributors, retailers and e-commerce sellers.',
      es: 'La feria que mejor encaja con esta categoría: pequeño electrodoméstico de cocina (placas de inducción, freidoras de aire, licuadoras, hervidores), hogar inteligente, cuidado personal y accesorios digitales. La edición de Hanói 2026 tuvo encuentros B2B entre fabricantes e importadores, distribuidores, minoristas y vendedores online.',
    },
    howToJoin: {
      zh: '官网没有公开的参展报名表和价格：发邮件或打电话给 Vinexad，询问 2027 年两届的日期和展位。专业观众可在官网预登记。',
      en: 'The site has no public exhibitor form or prices: email or call Vinexad to ask for the 2027 dates and booths. Trade visitors can pre-register on the site.',
      es: 'La web no publica formulario ni precios para expositores: escribe o llama a Vinexad para pedir las fechas y stands de 2027. Los visitantes profesionales pueden preinscribirse en la web.',
    },
    contact: {
      email: 'expo@vinexad.com.vn',
      phone: '+84 24 3825 5546 (ext. 446)',
      page: 'https://ieae.com.vn/lien-he/',
      pageLabel: { zh: '官网联系页', en: 'Contact page', es: 'Página de contacto' },
    },
    sources: [
      { label: 'ieae.com.vn', url: 'https://ieae.com.vn/' },
      { label: 'ieae.com.vn · Liên hệ', url: 'https://ieae.com.vn/lien-he/' },
      { label: 'VietnamPlus (IEAE Hà Nội 2026)', url: 'https://www.vietnamplus.vn/ieae-hanoi-2026-du-kien-quy-tu-hon-550-gian-hang-dien-tu-thiet-bi-thong-minh-post1140453.vnp' },
    ],
    checkedOn: '2026-12-03',
  },
  {
    id: 'itpc',
    kind: 'program',
    region: 'hcmc',
    name: {
      zh: '胡志明市投资与贸易促进中心（ITPC）· 合作伙伴对接',
      en: 'Investment & Trade Promotion Centre of HCMC (ITPC) · partner matching',
      es: 'Centro de Promoción de Inversión y Comercio de HCMC (ITPC) · búsqueda de socios',
    },
    when: { zh: '常年服务，没有固定档期', en: 'Year-round service, no fixed dates', es: 'Servicio todo el año, sin fechas fijas' },
    venue: {
      zh: '胡志明市新定坊丁先皇街 51 号',
      en: '51 Dinh Tien Hoang Street, Tan Dinh Ward, Ho Chi Minh City',
      es: '51 Dinh Tien Hoang, barrio Tan Dinh, Ciudad Ho Chi Minh',
    },
    organiser: {
      zh: '胡志明市人民委员会下属的政府贸易投资促进机构',
      en: 'Government trade and investment promotion agency under the HCMC People’s Committee',
      es: 'Agencia pública de promoción de comercio e inversión, dependiente del Comité Popular de HCMC',
    },
    relevance: {
      zh: '官方职能之一是为越南企业和外国企业牵线（match-making），并可通过本地企业网络为外国企业介绍合作伙伴。不分行业，适合请它推荐分销商，不是专门的电子展。',
      en: 'One of its official functions is matching Vietnamese and foreign businesses, and it introduces foreign firms to partners through its local network. Not sector-specific: useful for asking for distributor introductions, not an electronics event.',
      es: 'Entre sus funciones oficiales está poner en contacto a empresas vietnamitas y extranjeras, y presenta socios a empresas extranjeras a través de su red local. No es sectorial: útil para pedir presentaciones de distribuidores, no es una feria de electrónica.',
    },
    howToJoin: {
      zh: '没有在线申请表：发邮件或打电话说明产品、目标客户类型（分销商 / 零售商）和城市，请其介绍合作伙伴。',
      en: 'No online form: email or call, describe your product, the kind of partner you want (distributor / retailer) and the city, and ask for introductions.',
      es: 'Sin formulario online: escribe o llama, describe tu producto, el tipo de socio que buscas (distribuidor / minorista) y la ciudad, y pide presentaciones.',
    },
    contact: {
      email: 'itpc@itpc.gov.vn',
      phone: '+84 28 3823 6738',
      page: 'https://itpc.hochiminhcity.gov.vn/web/en/about',
      pageLabel: { zh: 'ITPC 官网', en: 'ITPC website', es: 'Web de ITPC' },
    },
    sources: [
      { label: 'itpc.hochiminhcity.gov.vn · About ITPC', url: 'https://itpc.hochiminhcity.gov.vn/web/en/about' },
      { label: 'itpc.hochiminhcity.gov.vn · Assistance from ITPC', url: 'https://itpc.hochiminhcity.gov.vn/web/en/-/assistance-from-itpc' },
    ],
    checkedOn: '2026-12-03',
  },
];
