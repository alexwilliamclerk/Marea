// Figures for Malaysia's 13 states and 3 federal territories, collected from public sources on 28 Nov 2026.
// All from the Department of Statistics Malaysia (DOSM), "GDP by State 2025", released 1 Jul 2026;
// DOSM marks 2025 as preliminary.
// grdp:        GDP in 2025, RM billion, CURRENT prices (the page shows this one)
// gdpConstant: the same at constant 2015 prices, RM billion. This is the figure the press usually
//              quotes (e.g. Selangor RM460.1bn); kept here for reference, not shown.
// growth:      real GDP growth in 2025, %
// perCapita:   GDP per capita in 2025, RM, current prices
// STATS_META declares the units (gdpUnit, perCapitaUnit), what one GDP unit is in the local
// currency (gdpBase) and the rate used for the approximate USD figure (perUsd: the 2025 average
// of Bank Negara Malaysia's daily rates, 4.28).
export const STATS_META = {
  "year": 2025,
  "gdpUnit": "myrBn",
  "gdpBase": 1000000000,
  "perCapitaUnit": "myr",
  "perUsd": 4.28,
  "growthDigits": 1,
  "sources": [
    {
      "label": "DOSM, Gross Domestic Product (GDP) by State, 2025 (1 Jul 2026)",
      "url": "https://www.dosm.gov.my/portal-main/release-content/gross-domestic-product-gdp-by-state-2025"
    },
    {
      "label": "Bank Negara Malaysia exchange rates (data.gov.my)",
      "url": "https://storage.data.gov.my/finsector/exr/daily_1200.csv"
    }
  ]
};

export const STATS = {
  johor: {"grdp": 202.0, "growth": 8.0, "perCapita": 48031, "gdpConstant": 170.9},
  kedah: {"grdp": 63.6, "growth": 4.1, "perCapita": 28537, "gdpConstant": 56.3},
  kelantan: {"grdp": 34.5, "growth": 4.1, "perCapita": 18085, "gdpConstant": 29.8},
  melaka: {"grdp": 58.5, "growth": 3.0, "perCapita": 55580, "gdpConstant": 50.3},
  negerisembilan: {"grdp": 69.0, "growth": 2.6, "perCapita": 55406, "gdpConstant": 55.8},
  pahang: {"grdp": 87.3, "growth": 3.2, "perCapita": 52014, "gdpConstant": 71.0},
  penang: {"grdp": 145.3, "growth": 7.3, "perCapita": 80584, "gdpConstant": 130.3},
  perak: {"grdp": 108.0, "growth": 5.7, "perCapita": 41960, "gdpConstant": 91.5},
  perlis: {"grdp": 7.5, "growth": 2.0, "perCapita": 25089, "gdpConstant": 6.7},
  selangor: {"grdp": 521.2, "growth": 6.3, "perCapita": 70362, "gdpConstant": 460.1},
  terengganu: {"grdp": 40.7, "growth": 1.6, "perCapita": 32657, "gdpConstant": 40.6},
  sabah: {"grdp": 117.0, "growth": 5.1, "perCapita": 31125, "gdpConstant": 88.8},
  sarawak: {"grdp": 186.6, "growth": 3.6, "perCapita": 73757, "gdpConstant": 153.5},
  kualalumpur: {"grdp": 300.5, "growth": 5.2, "perCapita": 144898, "gdpConstant": 265.1},
  labuan: {"grdp": 9.0, "growth": 1.7, "perCapita": 88764, "gdpConstant": 8.7},
  putrajaya: {"grdp": 15.3, "growth": 4.8, "perCapita": 126359, "gdpConstant": 14.4},
};

// Nationwide changes that matter to merchants selling into Malaysia, oldest first.
export const NATIONAL_POLICIES = [
  {
    "date": "2024-01-01",
    "title": {
      "en": "10% sales tax on low-value online imports",
      "zh": "小额进口网购商品征收 10% 销售税",
      "es": "Impuesto del 10 % a las importaciones en línea de bajo valor"
    },
    "text": {
      "en": "Imported goods priced at RM500 or less and sold online carry a 10% sales tax, charged by the seller or marketplace. Sellers, foreign ones included, must register with Malaysian customs once such sales exceed RM500,000 in 12 months.",
      "zh": "在线销售、单价不超过 500 令吉的进口商品须缴纳 10% 销售税，由卖家或平台代收。此类销售额 12 个月内超过 50 万令吉的卖家（包括境外卖家）须向马来西亚海关登记。",
      "es": "Los bienes importados de hasta 500 RM vendidos en línea pagan un impuesto sobre ventas del 10 %, que cobra el vendedor o la plataforma. Los vendedores, también los extranjeros, deben registrarse en la aduana malasia cuando estas ventas superan 500.000 RM en 12 meses."
    },
    "url": "https://mof.gov.my/portal/en/news/press-release/sales-tax-on-imported-low-value-goods-sold-online"
  },
  {
    "date": "2024-03-01",
    "title": {
      "en": "Service tax rises from 6% to 8%",
      "zh": "服务税由 6% 上调至 8%",
      "es": "El impuesto sobre servicios sube del 6 % al 8 %"
    },
    "text": {
      "en": "The service tax rate went from 6% to 8% on most taxable services. Food and beverage, telecommunications, parking and logistics stayed at 6%.",
      "zh": "大部分应税服务的服务税税率由 6% 上调至 8%。餐饮、电信、停车和物流服务维持 6%。",
      "es": "El tipo del impuesto sobre servicios pasó del 6 % al 8 % para la mayoría de servicios gravados. Restauración, telecomunicaciones, aparcamiento y logística siguen al 6 %."
    },
    "url": "https://mof.gov.my/portal/en/news/press-citations/service-tax-increase-only-affects-discretionary-services-b2b-activities-mof"
  },
  {
    "date": "2024-08-01",
    "title": {
      "en": "E-invoicing becomes mandatory, in phases",
      "zh": "电子发票分阶段强制推行",
      "es": "La factura electrónica pasa a ser obligatoria, por fases"
    },
    "text": {
      "en": "Businesses in Malaysia must issue invoices through the tax authority’s MyInvois system, phased in by turnover between August 2024 and January 2026. Small businesses are exempt; the threshold has been raised several times and stands at RM3 million from September 2026. Expect your Malaysian importer or distributor to ask for the details an e-invoice needs.",
      "zh": "马来西亚企业须通过税务局的 MyInvois 系统开具发票，按营业额自 2024 年 8 月至 2026 年 1 月分阶段实施。小型企业可豁免，豁免门槛已多次上调，自 2026 年 9 月起为 300 万令吉。你的马来西亚进口商或经销商会向你索取开具电子发票所需的资料。",
      "es": "Las empresas en Malasia deben facturar a través del sistema MyInvois de la autoridad fiscal, por fases según facturación entre agosto de 2024 y enero de 2026. Las pequeñas empresas están exentas; el umbral se ha elevado varias veces y es de 3 millones de RM desde septiembre de 2026. Tu importador o distribuidor malasio te pedirá los datos que exige una factura electrónica."
    },
    "url": "https://www.hasil.gov.my/en/e-invois/pelaksanaan-e-invois-di-malaysia/garis-masa-pelaksanaan-e-invois/"
  },
  {
    "date": "2024-12-15",
    "title": {
      "en": "CPTPP now links Malaysia and the United Kingdom",
      "zh": "CPTPP 在马来西亚与英国之间生效",
      "es": "El CPTPP une ahora a Malasia y el Reino Unido"
    },
    "text": {
      "en": "The UK’s accession to the CPTPP took effect for Malaysia, the first preferential tariff arrangement between the two. It applies only to goods of UK origin that meet the agreement’s rules of origin.",
      "zh": "英国加入 CPTPP 的议定书对马来西亚生效，这是两国之间首个优惠关税安排。仅适用于符合协定原产地规则的英国原产货物。",
      "es": "La adhesión del Reino Unido al CPTPP entró en vigor para Malasia: es el primer acuerdo arancelario preferente entre ambos. Solo se aplica a bienes de origen británico que cumplan las reglas de origen del acuerdo."
    },
    "url": "https://www.miti.gov.my/miti/resources/Preferential%20Certificate%20of%20Origin/Announcement/Announcement_5_-_CPTPP_For_UK_15_December_2024.pdf"
  },
  {
    "date": "2024-12-25",
    "title": {
      "en": "New rules for online sellers and marketplaces",
      "zh": "网络卖家与电商平台的新规",
      "es": "Nuevas normas para vendedores en línea y plataformas"
    },
    "text": {
      "en": "The Consumer Protection (Electronic Trade Transactions) Regulations 2024 require online sellers to show their business identity, contact details, full price and payment terms, and require marketplaces to check that sellers comply and to keep seller records. A requirement to give this information in Malay was postponed.",
      "zh": "《2024 年消费者保护（电子商务交易）条例》要求网络卖家公示经营者身份、联系方式、完整价格和付款条件，并要求平台核查卖家合规情况、保存卖家记录。其中须以马来文提供上述信息的要求已推迟实施。",
      "es": "El reglamento de protección del consumidor en transacciones electrónicas de 2024 obliga a los vendedores en línea a mostrar su identidad comercial, datos de contacto, precio completo y condiciones de pago, y a las plataformas a comprobar que los vendedores cumplen y a conservar sus registros. Se aplazó la exigencia de dar esa información en malayo."
    },
    "url": "https://dnh.com.my/legal-updates-on-e-commerce-in-malaysia/"
  },
  {
    "date": "2025-01-01",
    "title": {
      "en": "Johor–Singapore Special Economic Zone incentives",
      "zh": "柔佛—新加坡经济特区优惠政策",
      "es": "Incentivos de la Zona Económica Especial Johor–Singapur"
    },
    "text": {
      "en": "Malaysia and Singapore exchanged the zone agreement on 7 January 2025. Malaysia offers a 5% corporate tax rate for up to 15 years to new investment in qualifying activities. These are incentives for companies that set up in the zone; import duties and taxes on goods sold into Johor are unchanged.",
      "zh": "马来西亚与新加坡于 2025 年 1 月 7 日交换了特区协议。马来西亚对符合条件的新投资给予最长 15 年、5% 的企业所得税优惠税率。这是面向在特区内设立企业的投资优惠，销往柔佛的货物的进口税费没有变化。",
      "es": "Malasia y Singapur intercambiaron el acuerdo de la zona el 7 de enero de 2025. Malasia ofrece un tipo del impuesto de sociedades del 5 % durante hasta 15 años a nuevas inversiones en actividades admisibles. Son incentivos para empresas que se instalan en la zona; los aranceles e impuestos sobre los bienes vendidos a Johor no cambian."
    },
    "url": "https://www.mof.gov.my/portal/en/news/press-release/js-sez-incentive-package-to-drive-high-value-investments-into-johor"
  },
  {
    "date": "2025-07-01",
    "title": {
      "en": "Sales and Service Tax widened",
      "zh": "销售与服务税（SST）扩大征收范围",
      "es": "Se amplía el impuesto sobre ventas y servicios (SST)"
    },
    "text": {
      "en": "Sales tax of 5% or 10% now covers a range of previously exempt non-essential goods, and service tax was extended to leasing, fee-based financial services, construction, private healthcare for non-citizens and some private education. Essential goods remain exempt. Check the rate for your product before quoting a landed price.",
      "zh": "5% 或 10% 的销售税扩大至一批原先免税的非必需品；服务税扩大至租赁、收费类金融服务、建筑、面向非公民的私立医疗和部分私立教育。生活必需品仍然免税。报到岸价之前，请先确认你的产品适用的税率。",
      "es": "El impuesto sobre ventas del 5 % o el 10 % alcanza ahora a una serie de bienes no esenciales antes exentos, y el impuesto sobre servicios se extendió al arrendamiento, los servicios financieros con comisión, la construcción, la sanidad privada para no ciudadanos y parte de la educación privada. Los bienes esenciales siguen exentos. Comprueba el tipo de tu producto antes de cotizar un precio puesto en destino."
    },
    "url": "https://www.roedl.com/en/insights/malaysia-amendments-expanded-sst-scope/"
  }
];
