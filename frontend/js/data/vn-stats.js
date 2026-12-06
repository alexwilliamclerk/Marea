// Figures for the 34 province-level units, collected from public sources on 27 Nov 2026.
// growth:     real GRDP growth in 2025, % (National Statistics Office estimate)
// perCapita:  GRDP per capita in 2025, million VND, current prices (NSO Statistical Yearbook 2025)
// population: average population in 2025, thousand (same yearbook)
// grdp:       GRDP in 2025, trillion VND, current prices. DERIVED as perCapita x population,
//             because NSO publishes no province-level total; it agrees with provincial reports
//             to within about 0.5%.
// STATS_META declares the units (gdpUnit, perCapitaUnit), what one GDP unit is in the local
// currency (gdpBase) and the rate used for the approximate USD figure (perUsd).
// All 2025 figures are official estimates and may be revised. Replace this file, or serve the
// same shape from the API, when the knowledge base has newer numbers.
export const STATS_META = {
  "year": 2025,
  "gdpUnit": "vndTrn",
  "gdpBase": 1000000000000,
  "perCapitaUnit": "vndMn",
  "perUsd": 26000,
  "sources": [
    {
      "label": "NSO, GRDP growth of the 34 provinces and cities in 2025 (5 Jan 2026)",
      "url": "https://www.nso.gov.vn/tin-tuc-thong-ke/2026/01/thong-cao-bao-chi-ve-ket-qua-tang-truong-tong-san-pham-tren-dia-ban-grdp-cua-34-tinh-thanh-pho-nam-2025/"
    },
    {
      "label": "NSO, Statistical Yearbook of Viet Nam 2025",
      "url": "https://www.nso.gov.vn/wp-content/uploads/2026/07/NG-TOAN-QUOC-2025-1.pdf"
    }
  ]
};

export const STATS = {
  hanoi: {"grdp": 1588, "growth": 8.16, "perCapita": 179.3, "population": 8857.5},
  hue: {"grdp": 89.6, "growth": 8.5, "perCapita": 75.3, "population": 1190.3},
  laichau: {"grdp": 39.8, "growth": 7.52, "perCapita": 79.4, "population": 501.2},
  dienbien: {"grdp": 35.6, "growth": 7.34, "perCapita": 53.4, "population": 667.4},
  sonla: {"grdp": 95.8, "growth": 8.03, "perCapita": 71.4, "population": 1341.2},
  langson: {"grdp": 58.2, "growth": 8.06, "perCapita": 70.9, "population": 820.6},
  quangninh: {"grdp": 369, "growth": 11.89, "perCapita": 261.2, "population": 1411.6},
  thanhhoa: {"grdp": 334, "growth": 8.27, "perCapita": 88.5, "population": 3771.8},
  nghean: {"grdp": 236, "growth": 8.44, "perCapita": 67.6, "population": 3497.8},
  hatinh: {"grdp": 121, "growth": 8.78, "perCapita": 90.5, "population": 1335.1},
  caobang: {"grdp": 27.9, "growth": 7.22, "perCapita": 49.6, "population": 562.9},
  tuyenquang: {"grdp": 95.5, "growth": 6.4, "perCapita": 54.6, "population": 1748.2},
  laocai: {"grdp": 142, "growth": 8.14, "perCapita": 84.7, "population": 1675.7},
  thainguyen: {"grdp": 192, "growth": 6.33, "perCapita": 112.4, "population": 1711.6},
  phutho: {"grdp": 412, "growth": 10.52, "perCapita": 111.3, "population": 3701.5},
  bacninh: {"grdp": 522, "growth": 10.27, "perCapita": 146.2, "population": 3572.4},
  hungyen: {"grdp": 320, "growth": 8.78, "perCapita": 98.9, "population": 3235.2},
  haiphong: {"grdp": 735, "growth": 11.81, "perCapita": 177.0, "population": 4149.9},
  ninhbinh: {"grdp": 343, "growth": 10.65, "perCapita": 89.2, "population": 3843.8},
  quangtri: {"grdp": 123, "growth": 8.0, "perCapita": 77.4, "population": 1594.1},
  danang: {"grdp": 316, "growth": 9.18, "perCapita": 110.6, "population": 2856.4},
  quangngai: {"grdp": 192, "growth": 10.02, "perCapita": 101.9, "population": 1881.2},
  gialai: {"grdp": 271, "growth": 7.2, "perCapita": 85.0, "population": 3182.7},
  khanhhoa: {"grdp": 209, "growth": 7.11, "perCapita": 110.3, "population": 1898.5},
  lamdong: {"grdp": 353, "growth": 6.42, "perCapita": 105.2, "population": 3356.4},
  daklak: {"grdp": 230, "growth": 6.68, "perCapita": 80.6, "population": 2849.2},
  hcmc: {"grdp": 2972, "growth": 7.53, "perCapita": 215.3, "population": 13803.8},
  dongnai: {"grdp": 678, "growth": 9.63, "perCapita": 150.8, "population": 4493.7},
  tayninh: {"grdp": 345, "growth": 9.52, "perCapita": 115.6, "population": 2980.3},
  cantho: {"grdp": 306, "growth": 7.23, "perCapita": 94.9, "population": 3224.9},
  vinhlong: {"grdp": 278, "growth": 5.84, "perCapita": 82.4, "population": 3379.6},
  dongthap: {"grdp": 286, "growth": 7.38, "perCapita": 84.0, "population": 3403.8},
  camau: {"grdp": 169, "growth": 7.23, "perCapita": 78.6, "population": 2150.4},
  angiang: {"grdp": 296, "growth": 8.39, "perCapita": 80.2, "population": 3694.6},
};

// Nationwide changes that matter to merchants selling into Vietnam, oldest first.
export const NATIONAL_POLICIES = [
  {
    "date": "2025-02-18",
    "title": {
      "en": "Low-value parcels lose their VAT exemption",
      "zh": "小额进口包裹不再免增值税",
      "es": "Los paquetes de bajo valor pierden la exención de IVA"
    },
    "text": {
      "en": "Express imports worth up to 1 million VND are no longer exempt from VAT (Decision 01/2025/QĐ-TTg). Cross-border To C sellers should price VAT in.",
      "zh": "通过快递进口、价值不超过 100 万越南盾的货物不再免征增值税（第 01/2025/QĐ-TTg 号决定）。做跨境 To C 需要把增值税算进定价。",
      "es": "Las importaciones por mensajería de hasta 1 millón de VND dejan de estar exentas de IVA (Decisión 01/2025/QĐ-TTg). Quien venda To C transfronterizo debe incluir el IVA en el precio."
    },
    "url": "https://thoibaotaichinhvietnam.vn/tu-1822025-bai-bo-quy-dinh-mien-thue-hang-nhap-khau-duoi-1-trieu-dong-gui-qua-chuyen-phat-nhanh-170600.html"
  },
  {
    "date": "2025-06-13",
    "title": {
      "en": "First free trade zones: Đà Nẵng and Hải Phòng",
      "zh": "首批自由贸易区：岘港与海防",
      "es": "Primeras zonas de libre comercio: Đà Nẵng y Hải Phòng"
    },
    "text": {
      "en": "The Đà Nẵng free trade zone was established in June 2025 and the Hải Phòng zone, which includes the Lạch Huyện port area, in October 2025, with special customs and investment rules.",
      "zh": "岘港自由贸易区于 2025 年 6 月设立，海防自由贸易区（含沥县港区）于 2025 年 10 月设立，实行特殊的海关与投资政策。",
      "es": "La zona de libre comercio de Đà Nẵng se creó en junio de 2025 y la de Hải Phòng, que incluye el área portuaria de Lạch Huyện, en octubre de 2025, con reglas aduaneras y de inversión especiales."
    },
    "url": "https://en.vneconomy.vn/da-nang-free-trade-zone-officially-announced.htm"
  },
  {
    "date": "2025-07-01",
    "title": {
      "en": "63 provinces become 34",
      "zh": "63 个省市合并为 34 个",
      "es": "De 63 provincias a 34"
    },
    "text": {
      "en": "Province-level units were cut from 63 to 34 and local government moved to two tiers, province and commune; the district level was abolished. Addresses, licensing bodies and local contacts changed with it.",
      "zh": "省级行政单位由 63 个减为 34 个，地方政府改为省、乡两级，取消县级。企业地址、审批机关和对口联系人都随之变化。",
      "es": "Las unidades de nivel provincial pasaron de 63 a 34 y la administración local quedó en dos niveles, provincia y comuna; se suprimió el distrito. Cambiaron direcciones, organismos de licencias y contactos locales."
    },
    "url": "https://nhandan.vn/quoc-hoi-thong-qua-nghi-quyet-ve-sap-xep-don-vi-hanh-chinh-cap-tinh-ca-nuoc-con-34-tinh-thanh-post886206.html"
  },
  {
    "date": "2025-07-01",
    "title": {
      "en": "New VAT law names foreign online sellers",
      "zh": "新《增值税法》点名境外线上卖家",
      "es": "La nueva ley del IVA incluye a los vendedores extranjeros en línea"
    },
    "text": {
      "en": "The VAT Law No. 48/2024/QH15 replaced the 2008 law. It names foreign suppliers without a permanent establishment in Vietnam that sell through e-commerce or digital platforms as VAT taxpayers.",
      "zh": "第 48/2024/QH15 号《增值税法》取代 2008 年旧法，明确把在越南没有常设机构、通过电商或数字平台销售的境外供应商列为增值税纳税人。",
      "es": "La Ley del IVA n.º 48/2024/QH15 sustituyó a la de 2008. Considera contribuyentes del IVA a los proveedores extranjeros sin establecimiento permanente en Vietnam que venden mediante plataformas digitales o de comercio electrónico."
    },
    "url": "https://thuvienphapluat.vn/van-ban/Thue-Phi-Le-Phi/Law-48-2024-QH15-on-Value-added-Tax-637020.aspx"
  },
  {
    "date": "2025-07-01",
    "title": {
      "en": "Platforms withhold tax for individual sellers",
      "zh": "电商平台为个人卖家代扣代缴税款",
      "es": "Las plataformas retienen impuestos a los vendedores particulares"
    },
    "text": {
      "en": "Under Decree 117/2025/NĐ-CP, e-commerce platforms with a payment function, domestic or foreign, withhold VAT and personal income tax on each sale by household and individual sellers. Company sellers are not covered.",
      "zh": "根据第 117/2025/NĐ-CP 号议定，具备支付功能的境内外电商平台，须对个体户和个人卖家的每笔成交代扣增值税和个人所得税。企业卖家不在此列。",
      "es": "Según el Decreto 117/2025/NĐ-CP, las plataformas de comercio electrónico con función de pago, nacionales o extranjeras, retienen el IVA y el impuesto sobre la renta en cada venta de hogares y particulares. No afecta a los vendedores que son empresas."
    },
    "url": "https://www.ey.com/vi_vn/technical/tax/tax-and-law-updates/tin-nhanh-tu-van-thue-nhan-su-thang-6-nam-2025-nghi-dinh-117-ve-quan-ly-thue-doi-voi-hoat-dong-kinh-doanh-tren-nen-tang-thuong-mai-dien-tu-nen-tang-so"
  },
  {
    "date": "2025-07-01",
    "title": {
      "en": "VAT stays at 8% until the end of 2026",
      "zh": "增值税 8% 的优惠延至 2026 年底",
      "es": "El IVA sigue en el 8 % hasta finales de 2026"
    },
    "text": {
      "en": "The two-point VAT cut, from 10% to 8%, applies to most goods and services until 31 December 2026 (Resolution 204/2025/QH15). Some sectors, such as telecoms, finance and real estate, are excluded.",
      "zh": "大部分商品和服务的增值税税率由 10% 降至 8%，执行至 2026 年 12 月 31 日（第 204/2025/QH15 号决议）。电信、金融、房地产等行业不适用。",
      "es": "La rebaja de dos puntos del IVA, del 10 % al 8 %, se aplica a la mayoría de bienes y servicios hasta el 31 de diciembre de 2026 (Resolución 204/2025/QH15). Quedan fuera sectores como telecomunicaciones, finanzas e inmobiliario."
    },
    "url": "https://www.pwc.com/vn/vn/publications/news-brief/250618-approval-for-extending-vat-cut.html"
  },
  {
    "date": "2025-09-01",
    "title": {
      "en": "International financial centre in two cities",
      "zh": "国际金融中心落户两座城市",
      "es": "Centro financiero internacional en dos ciudades"
    },
    "text": {
      "en": "Resolution 222/2025/QH15 created an international financial centre located in Ho Chi Minh City and Đà Nẵng, with special rules on foreign exchange, banking, tax and dispute resolution.",
      "zh": "第 222/2025/QH15 号决议在胡志明市和岘港设立国际金融中心，在外汇、银行、税收和争议解决方面实行特殊机制。",
      "es": "La Resolución 222/2025/QH15 creó un centro financiero internacional con sede en Ciudad Ho Chi Minh y Đà Nẵng, con reglas especiales de divisas, banca, fiscalidad y resolución de disputas."
    },
    "url": "https://luatvietnam.vn/tai-chinh/nghi-quyet-222-2025-qh15-ve-trung-tam-tai-chinh-quoc-te-tai-viet-nam-co-hieu-luc-404566-d1.html"
  },
  {
    "date": "2026-07-01",
    "title": {
      "en": "E-commerce Law reaches foreign platforms and sellers",
      "zh": "《电子商务法》覆盖境外平台与卖家",
      "es": "La Ley de Comercio Electrónico alcanza a plataformas y vendedores extranjeros"
    },
    "text": {
      "en": "The Law on E-commerce No. 122/2025/QH15 requires foreign platforms that target Vietnamese buyers to register and to set up or appoint a legal entity in Vietnam. Sellers, foreign ones included, must have their identity verified electronically.",
      "zh": "第 122/2025/QH15 号《电子商务法》要求面向越南买家的境外平台办理登记，并在越南设立或指定法人实体。包括境外卖家在内的所有卖家都须完成电子身份认证。",
      "es": "La Ley de Comercio Electrónico n.º 122/2025/QH15 obliga a las plataformas extranjeras dirigidas a compradores vietnamitas a registrarse y a constituir o designar una entidad jurídica en Vietnam. Los vendedores, también los extranjeros, deben verificar su identidad por vía electrónica."
    },
    "url": "https://baochinhphu.vn/luat-thuong-mai-dien-tu-hoan-thien-khung-phap-ly-cho-xuat-nhap-khau-truc-tuyen-102251218123516936.htm"
  },
  {
    "date": "2027-03-01",
    "title": {
      "en": "Customs rules for e-commerce imports",
      "zh": "跨境电商进口货物的海关新规",
      "es": "Normas aduaneras para importaciones de comercio electrónico"
    },
    "text": {
      "en": "Decree 417/2026/NĐ-CP, issued in November 2026, exempts import duty on e-commerce orders up to 1 million VND, capped at 48 million VND per buyer per year. VAT still applies.",
      "zh": "2026 年 11 月发布的第 417/2026/NĐ-CP 号议定，对单笔不超过 100 万越南盾的电商进口订单免征进口关税，每位买家每年上限 4800 万越南盾，增值税仍需缴纳。",
      "es": "El Decreto 417/2026/NĐ-CP, publicado en noviembre de 2026, exime de arancel los pedidos de comercio electrónico de hasta 1 millón de VND, con un tope de 48 millones de VND por comprador y año. El IVA se sigue aplicando."
    },
    "url": "https://baochinhphu.vn/thu-tuc-hai-quan-va-chinh-sach-thue-doi-voi-hang-hoa-xuat-nhap-khau-qua-nen-tang-thuong-mai-dien-tu-102261123175641173.htm"
  }
];
