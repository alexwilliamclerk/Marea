// 同路人 / Peer stories: real companies from the US, the EU and China that went into Vietnam or
// Malaysia, shown by js/peers.js on the plan page, the home page, the profile preview and peers.html.
//
// How this was built (2026-12-04, see README「同路人」):
//   1. Six researchers (one per origin → market) collected public cases from company sites,
//      government trade agencies and news, opening every page they cite.
//   2. Six independent fact-checkers re-opened every source and checked each claim (374 claims:
//      13 unsupported claims were removed, 43 were corrected).
//   3. Writers turned the checked facts into Chinese, English and Spanish; a second reviewer per
//      group compared the copy with the checked facts again.
// Company-level facts only: no named individuals, no quotes. `lesson` is Marea's own reading and is
// labelled as such on the page. `outcome`: growing / steady / mixed (shrank or struggled) / exited.
// `hq` (2026-12-05): for companies based in the Greater Bay Area (粤港澳大湾区), the city and a page that
// says so (js/gba.js lists them; peers.html can show only them).
export const PEERS_META = { checkedOn: '2026-12-04' };

export const PEERS = [
  {
    "id": "mixue-vn",
    "company": "Mixue",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "vn",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 2018,
    "route": "franchise",
    "partner": null,
    "outcome": "mixed",
    "title": {
      "zh": "加盟扩张至约 1,300 家，2025 年起关店迁址，约 1,000 家有效运营",
      "en": "Grew by franchising to a peak of about 1,300 stores; after closures and relocations from 2025, about 1,000 operate effectively",
      "es": "Creció con franquicias hasta unas 1.300 tiendas; tras cierres y traslados desde 2025, unas 1.000 operan con eficacia"
    },
    "story": {
      "zh": "Mixue 于 2018 年在越南开出首家门店，此后靠加盟扩张，门店数达到约 1,304 家，越南由此成为其两大海外市场之一。2025 年，Mixue 首次关闭越南业绩不佳的门店，并把部分门店迁到新址；公司称，125 家迁址门店的日销售额提高了 50% 以上。同年 11 月，它在胡志明市和河内举办加盟商大会，近 700 名意向加盟者到场，现场签下 93 家新店合同。据 The Leader 2026 年 9 月报道，Mixue 代表称约 1,000 家门店在有效运营，高峰时约为 1,300 家。",
      "en": "Mixue opened its first store in Vietnam in 2018 and grew through franchising to about 1,304 stores, making Vietnam one of its two largest foreign markets. In 2025 it closed underperforming stores in Vietnam for the first time and moved some to new locations; the company said 125 relocated stores raised their daily sales by more than 50%. At franchisee conferences in Ho Chi Minh City and Hanoi in November 2025, nearly 700 candidates attended and 93 new store contracts were signed. In September 2026 The Leader reported a Mixue representative as saying that about 1,000 stores were operating effectively, down from a peak of about 1,300.",
      "es": "Mixue abrió su primera tienda en Vietnam en 2018 y creció mediante franquicias hasta unas 1.304 tiendas, con lo que Vietnam pasó a ser uno de sus dos mayores mercados en el extranjero. En 2025 cerró por primera vez tiendas con bajo rendimiento en Vietnam y trasladó algunas a nuevas ubicaciones; la empresa afirmó que 125 tiendas trasladadas aumentaron sus ventas diarias en más del 50%. En los encuentros con franquiciados de Ciudad Ho Chi Minh y Hanói, en noviembre de 2025, participaron casi 700 candidatos y se firmaron 93 contratos de nuevas tiendas. En septiembre de 2026, The Leader citó a un representante de Mixue según el cual unas 1.000 tiendas operaban con eficacia, frente a un máximo de unas 1.300."
    },
    "steps": [
      {
        "year": 2018,
        "text": {
          "zh": "在越南开出首家门店",
          "en": "Opens its first store in Vietnam",
          "es": "Abre su primera tienda en Vietnam"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "首次关闭越南业绩不佳的门店，并将部分门店迁址",
          "en": "Closes underperforming stores for the first time and relocates some",
          "es": "Cierra por primera vez tiendas con bajo rendimiento y traslada algunas"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "11 月在胡志明市和河内举办加盟商大会，近 700 名意向加盟者到场，现场签下 93 家新店合同",
          "en": "Franchisee conferences in Ho Chi Minh City and Hanoi in November draw nearly 700 candidates; 93 new store contracts signed on site",
          "es": "Los encuentros con franquiciados de noviembre en Ciudad Ho Chi Minh y Hanói reúnen a casi 700 candidatos; se firman allí 93 contratos de nuevas tiendas"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "9 月报道：Mixue 代表称约 1,000 家门店有效运营，高峰时约 1,300 家",
          "en": "Reported in September: a Mixue representative says about 1,000 stores operate effectively, against a peak of about 1,300",
          "es": "Informe de septiembre: un representante de Mixue afirma que unas 1.000 tiendas operan con eficacia, frente a un máximo de unas 1.300"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "约 1,000",
        "en": "about 1,000",
        "es": "unas 1.000"
      },
      "label": {
        "zh": "越南有效运营的门店数（据 Mixue 代表；高峰时约 1,300 家）",
        "en": "stores operating effectively in Vietnam, per a Mixue representative (peak: about 1,300)",
        "es": "tiendas que operan con eficacia en Vietnam, según un representante de Mixue (máximo: unas 1.300)"
      },
      "asOf": "2026-09"
    },
    "hard": {
      "zh": "加盟扩张过快，部分区域门店过密：1 公里范围内多达 4 至 6 家 Mixue 门店相互竞争，分摊了加盟商的利润，加盟的吸引力随之下降。2025 年起，Mixue 关闭并迁移门店，改开数量更少、面积更大、位置更好的门店，并在越南建立冷链供应。",
      "en": "Fast franchising saturated some areas: up to 4 to 6 Mixue stores within 1 km competed with each other, split franchisee profits and made franchising less attractive. From 2025 Mixue closed and relocated stores, moved to fewer, larger, better-located stores and set up a cold supply chain in Vietnam.",
      "es": "La rápida expansión por franquicias saturó algunas zonas: hasta entre 4 y 6 tiendas Mixue en un radio de 1 km competían entre sí, se repartían los beneficios de los franquiciados y restaban atractivo a la franquicia. Desde 2025 Mixue cerró y trasladó tiendas, pasó a menos tiendas, más grandes y mejor ubicadas, y montó una cadena de frío en Vietnam."
    },
    "lesson": {
      "zh": "如果通过加盟商或多家经销商扩张，最好在大量签约之前先划定各自的区域。这个案例中，1 公里内多达 4 至 6 家门店分摊了加盟商的利润；公司称，迁址后的 125 家门店日销售额提高了 50% 以上。",
      "en": "If you expand through franchisees or several resellers, set territories before signing many of them. Here up to 4 to 6 stores within 1 km split franchisee profits, and the company said 125 relocated stores raised daily sales by more than 50%.",
      "es": "Si se expande con franquiciados o con varios revendedores, defina los territorios antes de firmar muchos contratos. Aquí, hasta entre 4 y 6 tiendas en un radio de 1 km se repartían los beneficios de los franquiciados, y la empresa afirmó que 125 tiendas trasladadas aumentaron sus ventas diarias en más del 50%."
    },
    "status": {
      "zh": "仍在经营。经过关店和迁址，约 1,000 家门店在有效运营（2026 年 9 月报道）。",
      "en": "Still operating, with about 1,000 stores operating effectively after closures and relocations (reported September 2026).",
      "es": "Sigue operando, con unas 1.000 tiendas que funcionan con eficacia tras los cierres y traslados (informe de septiembre de 2026)."
    },
    "sources": [
      {
        "publisher": "Tuoi Tre",
        "title": "Các thương hiệu trà sữa Trung Quốc thống trị thị trường tỉ USD",
        "url": "https://tuoitre.vn/cac-thuong-hieu-tra-sua-trung-quoc-thong-tri-thi-truong-ti-usd-20250818162955643.htm",
        "date": "2025-08-18"
      },
      {
        "publisher": "VnExpress International",
        "title": "World's largest food and beverage chain Mixue closes underperforming stores in Vietnam for the first time",
        "url": "https://e.vnexpress.net/news/business/companies/world-s-largest-food-and-beverage-chain-mixue-closes-underperforming-stores-in-vietnam-for-the-first-time-4968736.html",
        "date": "2025-11-19"
      },
      {
        "publisher": "PR Newswire (company release)",
        "title": "MIXUE Vietnam Continues Steady Growth with Record Franchise Signings",
        "url": "https://www.prnewswire.com/apac/news-releases/mixue-vietnam-continues-steady-growth-with-record-franchise-signings-302626523.html",
        "date": "2025-11-26"
      },
      {
        "publisher": "The Leader",
        "title": "Mixue thu hẹp chuỗi cửa hàng tại Việt Nam sau giai đoạn tăng trưởng nóng",
        "url": "https://theleader.vn/mixue-thu-hep-chuoi-cua-hang-tai-viet-nam-sau-giai-doan-tang-truong-nong-d47573.html",
        "date": "2026-09-09"
      }
    ]
  },
  {
    "id": "xiaomi-vn",
    "company": "Xiaomi",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "vn",
    "category": "electronics",
    "mode": "b2b",
    "size": "large",
    "year": null,
    "route": "distributor",
    "partner": "Digiworld (Digital World Corporation, DGW)",
    "outcome": "growing",
    "title": {
      "zh": "由 Digiworld 独家分销，后设本地公司，2025 年一季度手机份额第二",
      "en": "Sold through exclusive distributor Digiworld, later set up its own local company; No. 2 in smartphones in Q1 2025",
      "es": "Vendió mediante el distribuidor exclusivo Digiworld y luego creó su propia empresa local; N.º 2 en smartphones en el primer trimestre de 2025"
    },
    "story": {
      "zh": "2017 年初，Digiworld 成为 Xiaomi 全线产品在越南的独家分销商，同时负责市场拓展和官方保修服务。2018 年上半年，Digiworld 的手机业务收入增长 360%，达到 12,040 亿越南盾，已超过 12,000 亿越南盾的全年目标，这部分收入主要来自 Xiaomi。2019 年 1 月，本地公司 Xiaomi Vietnam Co., Ltd. 在胡志明市注册；2022 年 1 月，Digiworld 在胡志明市 Van Hanh Mall 开设第五家 Xiaomi 官方门店。据 Canalys 数据，2025 年一季度 Xiaomi 以 19% 的份额居越南智能手机市场第二。2025 年 12 月 29 日至 2026 年 1 月 3 日，Xiaomi Vietnam 为其在胡志明市和河内的官方保修中心举办开业周活动。",
      "en": "In early 2017 Digiworld became the exclusive distributor of all Xiaomi product lines in Vietnam, also handling market expansion and official warranty service. In the first half of 2018 Digiworld's mobile phone revenue, which came largely from Xiaomi, rose 360% to 1,204 billion VND, above its full-year target of 1,200 billion VND. Xiaomi Vietnam Co., Ltd. was registered in Ho Chi Minh City in January 2019, and in January 2022 Digiworld opened the fifth official Xiaomi store, at Van Hanh Mall in Ho Chi Minh City. In Q1 2025 Xiaomi ranked second in Vietnam's smartphone market with a 19% share (Canalys). From 29 December 2025 to 3 January 2026 Xiaomi Vietnam held an opening week for its official warranty centres in Ho Chi Minh City and Hanoi.",
      "es": "A principios de 2017, Digiworld pasó a ser el distribuidor exclusivo de todas las líneas de productos de Xiaomi en Vietnam y se encargó también de la expansión en el mercado y del servicio oficial de garantía. En el primer semestre de 2018, sus ingresos por teléfonos móviles, en gran parte de Xiaomi, crecieron un 360% hasta 1.204.000 millones de VND, por encima de su objetivo anual de 1.200.000 millones de VND. Xiaomi Vietnam Co., Ltd. se registró en Ciudad Ho Chi Minh en enero de 2019, y en enero de 2022 Digiworld abrió la quinta tienda oficial de Xiaomi, en Van Hanh Mall (Ciudad Ho Chi Minh). En el primer trimestre de 2025, Xiaomi ocupó el segundo puesto del mercado vietnamita de smartphones con una cuota del 19% (Canalys). Del 29 de diciembre de 2025 al 3 de enero de 2026, Xiaomi Vietnam celebró una semana de inauguración de sus centros oficiales de garantía en Ciudad Ho Chi Minh y Hanói."
    },
    "steps": [
      {
        "year": 2017,
        "text": {
          "zh": "年初，Digiworld 成为 Xiaomi 全线产品在越南的独家分销商",
          "en": "Early in the year, Digiworld becomes the exclusive distributor of all Xiaomi product lines in Vietnam",
          "es": "A principios de año, Digiworld pasa a ser el distribuidor exclusivo de todas las líneas de Xiaomi en Vietnam"
        }
      },
      {
        "year": 2018,
        "text": {
          "zh": "Digiworld 上半年手机业务收入（主要来自 Xiaomi）增长 360%，达 12,040 亿越南盾，超过全年目标",
          "en": "Digiworld's first-half mobile phone revenue, largely from Xiaomi, rises 360% to 1,204 billion VND, above its full-year target",
          "es": "Los ingresos de Digiworld por teléfonos móviles en el primer semestre, en gran parte de Xiaomi, suben un 360% hasta 1.204.000 millones de VND y superan su objetivo anual"
        }
      },
      {
        "year": 2019,
        "text": {
          "zh": "1 月，本地公司 Xiaomi Vietnam Co., Ltd. 在胡志明市注册",
          "en": "Xiaomi Vietnam Co., Ltd. is registered in Ho Chi Minh City in January",
          "es": "En enero se registra Xiaomi Vietnam Co., Ltd. en Ciudad Ho Chi Minh"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "1 月，Digiworld 在胡志明市 Van Hanh Mall 开设第五家 Xiaomi 官方门店",
          "en": "In January Digiworld opens the fifth official Xiaomi store, at Van Hanh Mall, Ho Chi Minh City",
          "es": "En enero, Digiworld abre la quinta tienda oficial de Xiaomi, en Van Hanh Mall (Ciudad Ho Chi Minh)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "一季度以 19% 的份额居越南智能手机市场第二（Canalys）",
          "en": "No. 2 in Vietnam's smartphone market with a 19% share in Q1 (Canalys)",
          "es": "N.º 2 del mercado vietnamita de smartphones con una cuota del 19% en el primer trimestre (Canalys)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "12 月 29 日起，Xiaomi Vietnam 为胡志明市和河内的官方保修中心举办开业周",
          "en": "From 29 December, Xiaomi Vietnam holds an opening week for its official warranty centres in Ho Chi Minh City and Hanoi",
          "es": "Desde el 29 de diciembre, Xiaomi Vietnam celebra una semana de inauguración de sus centros oficiales de garantía en Ciudad Ho Chi Minh y Hanói"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "19%",
        "en": "19%",
        "es": "19%"
      },
      "label": {
        "zh": "越南智能手机出货量份额，排名第二（Canalys 数据）",
        "en": "share of Vietnam smartphone shipments, No. 2 brand (Canalys data)",
        "es": "cuota de envíos de smartphones en Vietnam, segunda marca (datos de Canalys)"
      },
      "asOf": "2025-Q1"
    },
    "hard": null,
    "lesson": {
      "zh": "独家分销商可以替外国品牌承担销售、品牌门店和保修服务。之后自己设立本地公司，也不一定要结束这种合作：Xiaomi 在 2019 年注册越南公司，2022 年 Digiworld 仍在开设 Xiaomi 官方门店。",
      "en": "An exclusive distributor can handle sales, branded stores and warranty service for a foreign brand. Setting up your own local company later does not have to end that arrangement: Xiaomi registered its Vietnamese company in 2019, and Digiworld was still opening official Xiaomi stores in 2022.",
      "es": "Un distribuidor exclusivo puede encargarse de las ventas, las tiendas de marca y la garantía de una marca extranjera. Crear después una empresa local propia no obliga a terminar esa relación: Xiaomi registró su empresa vietnamita en 2019 y Digiworld seguía abriendo tiendas oficiales de Xiaomi en 2022."
    },
    "status": {
      "zh": "仍在经营。2025 年一季度以 19% 的份额居越南智能手机市场第二；2025 年 12 月底，Xiaomi Vietnam 为胡志明市和河内的官方保修中心举办开业周。",
      "en": "Still operating. No. 2 smartphone brand in Vietnam with a 19% share (Q1 2025); Xiaomi Vietnam held an opening week for official warranty centres in Ho Chi Minh City and Hanoi from 29 December 2025.",
      "es": "Sigue operando. Segunda marca de smartphones en Vietnam con una cuota del 19% (primer trimestre de 2025); desde el 29 de diciembre de 2025, Xiaomi Vietnam celebró una semana de inauguración de sus centros oficiales de garantía en Ciudad Ho Chi Minh y Hanói."
    },
    "sources": [
      {
        "publisher": "Sai Gon Giai Phong (SGGP)",
        "title": "Digiworld khai trương Xiaomi Zone tại Vạn Hạnh Mall",
        "url": "https://www.sggp.org.vn/digiworld-khai-truong-xiaomi-zone-tai-van-hanh-mall-post623484.html",
        "date": "2022-01-09"
      },
      {
        "publisher": "VietNamNet",
        "title": "Mới 6 tháng, công ty phân phối Xiaomi tại Việt Nam đạt doanh thu bằng kế hoạch cả năm",
        "url": "https://vietnamnet.vn/moi-6-thang-cong-ty-phan-phoi-xiaomi-tai-viet-nam-dat-doanh-thu-bang-ke-hoach-ca-nam-i379262.html",
        "date": "2018-07-29"
      },
      {
        "publisher": "Xiaomi Vietnam (company page)",
        "title": "Thông báo chương trình tuần lễ khai trương trung tâm bảo hành chính hãng Xiaomi tại TP. Hồ Chí Minh",
        "url": "https://www.mi.com/vn/support/policy/openingweek-2025dec/",
        "date": "2025-12"
      },
      {
        "publisher": "CellphoneS Sforum (retailer news site)",
        "title": "Xiaomi trở lại Top 2 thị phần smartphone Việt Nam",
        "url": "https://cellphones.com.vn/sforum/xiaomi-tro-lai-top-2-thi-phan-smartphone-viet-nam",
        "date": "2025-05-11"
      }
    ]
  },
  {
    "id": "wuling-vn",
    "company": "Wuling",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "vn",
    "category": "auto",
    "mode": "b2b",
    "size": "large",
    "year": 2023,
    "route": "distributor",
    "partner": "TMT Motors",
    "outcome": "mixed",
    "title": {
      "zh": "由 TMT Motors 组装销售，首年销量约为目标十分之一，2026 年下架",
      "en": "Assembled and sold by TMT Motors; first-year sales were about a tenth of target, and the model was dropped in 2026",
      "es": "Ensamblado y vendido por TMT Motors; las ventas del primer año rondaron una décima parte del objetivo y el modelo se retiró en 2026"
    },
    "story": {
      "zh": "2023 年 2 月，越南车企 TMT Motors 获得 GM-SAIC-Wuling 合资公司授权，在越南独家生产、组装和分销 Wuling 迷你电动车，零部件由合资公司供应；TMT 计划在兴安省（Hung Yen）工厂年产 30,000 辆。HongGuang MiniEV 于 2023 年 6 月下旬上市，售价 2.39 亿至 2.79 亿越南盾，当年只售出 591 辆，而目标是 5,525 辆。2024 年 1 月，该车更名为 Mini EV，降价最多 4,000 万越南盾，当年交付超过 1,300 辆，2025 年降至 1,000 辆出头。2026 年 3 月初开始有停产传闻；到 2026 年 7 月下旬，该车型已不在 Wuling 越南的产品线中，TMT 表示暂时专注于其他新产品。",
      "en": "In February 2023 Vietnamese automaker TMT Motors won exclusive rights from the GM-SAIC-Wuling joint venture to make, assemble and distribute Wuling mini EVs in Vietnam, with the joint venture supplying components and TMT planning output of 30,000 vehicles a year at its Hung Yen plant. The HongGuang MiniEV launched in late June 2023 at 239 to 279 million VND, but only 591 sold that year against a target of 5,525. In January 2024 it was renamed Mini EV and its price cut by up to 40 million VND; deliveries passed 1,300 in 2024 and fell to just over 1,000 in 2025. Reports of its discontinuation began in early March 2026, and by late July 2026 it no longer appeared in Wuling Vietnam's lineup; TMT said it was focusing on other new products for now.",
      "es": "En febrero de 2023, el fabricante vietnamita TMT Motors obtuvo de la empresa conjunta GM-SAIC-Wuling los derechos exclusivos para fabricar, ensamblar y distribuir en Vietnam los vehículos eléctricos pequeños de Wuling; la empresa conjunta suministraría los componentes y TMT planeaba producir 30.000 vehículos al año en su planta de Hung Yen. El HongGuang MiniEV salió a la venta a finales de junio de 2023 por entre 239 y 279 millones de VND, pero ese año solo se vendieron 591 unidades frente a un objetivo de 5.525. En enero de 2024 pasó a llamarse Mini EV y su precio bajó hasta 40 millones de VND; las entregas superaron las 1.300 en 2024 y bajaron a poco más de 1.000 en 2025. Los rumores sobre su retirada empezaron a principios de marzo de 2026 y, a finales de julio de 2026, ya no figuraba en la gama de Wuling Vietnam; TMT dijo que por ahora se centraba en otros productos nuevos."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "2 月，TMT Motors 与 GM-SAIC-Wuling 签约，获得在越南独家生产、组装和分销 Wuling 迷你电动车的权利",
          "en": "In February TMT Motors signs an exclusive deal with GM-SAIC-Wuling to make, assemble and distribute Wuling mini EVs in Vietnam",
          "es": "En febrero, TMT Motors firma con GM-SAIC-Wuling un acuerdo exclusivo para fabricar, ensamblar y distribuir en Vietnam los vehículos eléctricos pequeños de Wuling"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "HongGuang MiniEV 于 6 月下旬上市，全年售出 591 辆，目标为 5,525 辆",
          "en": "HongGuang MiniEV launches in late June; 591 sold in the year against a target of 5,525",
          "es": "El HongGuang MiniEV sale a la venta a finales de junio; se venden 591 en el año frente a un objetivo de 5.525"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "1 月更名为 Mini EV，降价最多 4,000 万越南盾；全年交付超过 1,300 辆",
          "en": "Renamed Mini EV in January and price cut by up to 40 million VND; over 1,300 delivered in the year",
          "es": "En enero pasa a llamarse Mini EV y su precio baja hasta 40 millones de VND; se entregan más de 1.300 en el año"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "全年交付量降至 1,000 辆出头",
          "en": "Deliveries fall to just over 1,000",
          "es": "Las entregas bajan a poco más de 1.000"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "3 月初开始有停产传闻；7 月下旬已不在 Wuling 越南的产品线中，TMT 称暂时专注于其他新产品",
          "en": "Discontinuation reports begin in early March; by late July the model is no longer in Wuling Vietnam's lineup, and TMT says it is focusing on other new products for now",
          "es": "A principios de marzo empiezan los rumores de retirada; a finales de julio el modelo ya no figura en la gama de Wuling Vietnam y TMT dice que por ahora se centra en otros productos nuevos"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "591",
        "en": "591",
        "es": "591"
      },
      "label": {
        "zh": "2023 年在越南售出的 Wuling 迷你电动车数量，目标为 5,525 辆",
        "en": "Wuling mini EVs sold in Vietnam in 2023, against a target of 5,525",
        "es": "vehículos eléctricos pequeños de Wuling vendidos en Vietnam en 2023, frente a un objetivo de 5.525"
      },
      "asOf": "2023"
    },
    "hard": {
      "zh": "需求疲弱。报道认为原因在于安全配置有限、充电基础设施不足，以及买家对中国制造的汽车有顾虑。首年销量约为目标的十分之一；2024 年更名降价后，交付量升至 1,300 辆以上，2025 年又降到 1,000 辆出头。",
      "en": "Demand was weak. Reports blamed limited safety equipment, insufficient charging infrastructure and buyer reluctance toward Chinese-made cars. First-year sales were about a tenth of the target; after the 2024 renaming and price cut, deliveries rose to over 1,300, then fell to just over 1,000 in 2025.",
      "es": "La demanda fue débil. Los informes lo atribuyeron al equipamiento de seguridad limitado, a la falta de infraestructura de carga y a las reticencias de los compradores hacia los automóviles fabricados en China. Las ventas del primer año fueron alrededor de una décima parte del objetivo; tras el cambio de nombre y la rebaja de precio de 2024, las entregas subieron a más de 1.300 y luego bajaron a poco más de 1.000 en 2025."
    },
    "lesson": {
      "zh": "有工厂的本地伙伴可以在几个月内让产品上市，这里从 2 月签约到 6 月下旬上市。首年目标最好以试销结果为依据：报道把 2023 年只售出 591 辆（目标 5,525 辆）归因于安全配置、充电条件和买家对中国制造汽车的顾虑；2024 年降价后交付量回升，2025 年又回落。",
      "en": "A local partner with its own plant can bring a product to market within months; here it took from February to late June 2023. Base first-year targets on tested demand: reports blamed safety equipment, charging and doubts about Chinese-made cars for 2023 sales of 591 against a target of 5,525, and deliveries rose after the 2024 price cut, then fell again in 2025.",
      "es": "Un socio local con planta propia puede lanzar un producto en pocos meses; aquí pasaron de febrero a finales de junio de 2023. Conviene fijar los objetivos del primer año a partir de una demanda comprobada: los informes atribuyeron las ventas de 591 unidades en 2023, frente a un objetivo de 5.525, al equipamiento de seguridad, la carga y las dudas sobre los automóviles fabricados en China, y las entregas subieron tras la rebaja de precio de 2024 para volver a bajar en 2025."
    },
    "status": {
      "zh": "截至 2026 年 7 月下旬，Mini EV 已不在 Wuling 越南的产品线中；TMT 表示暂时专注于其他新产品。",
      "en": "As of late July 2026 the Mini EV no longer appears in Wuling Vietnam's lineup; TMT says it is focusing on other new products for now.",
      "es": "A finales de julio de 2026, el Mini EV ya no figura en la gama de Wuling Vietnam; TMT afirma que por ahora se centra en otros productos nuevos."
    },
    "sources": [
      {
        "publisher": "The Investor",
        "title": "Vietnam firm to manufacture mini electric vehicles for Chinese brand",
        "url": "https://theinvestor.vn/vietnam-firm-to-manufacture-mini-electric-vehicles-for-chinese-brand-d3780.html",
        "date": "2023-02-20"
      },
      {
        "publisher": "VietnamFinance",
        "title": "Ô tô điện mini tại Việt Nam: Wuling Mini EV, từ người 'khai phá' đến mất hút",
        "url": "https://vietnamfinance.vn/o-to-dien-mini-tai-viet-nam-wuling-mini-ev-tu-nguoi-khai-pha-den-mat-hut-d148088.html",
        "date": "2026-07-26"
      }
    ]
  },
  {
    "id": "ecovacs-vn",
    "company": "Ecovacs",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "vn",
    "category": "electronics",
    "mode": "b2b",
    "size": "large",
    "year": null,
    "route": "distributor",
    "partner": "Hop Long Technology JSC (Công ty Cổ phần Công nghệ Hợp Long)",
    "outcome": "steady",
    "title": {
      "zh": "经独家分销商和 2,000 多个网点销售，扫地机器人销售额份额 34% 居首",
      "en": "Sold through an exclusive distributor and over 2,000 points of sale; No. 1 in robot vacuums with 34% of value",
      "es": "Vende con un distribuidor exclusivo en más de 2.000 puntos de venta; N.º 1 en robots aspiradores con el 34% del valor"
    },
    "story": {
      "zh": "2023 年 7 月，Ecovacs 与越南分销商 Vietnamrobovac 合作，在胡志明市第七郡开设越南首家门店，报道称这标志着双方合作满五年。2024 年 1 月的报道称，Hop Long Technology JSC 已是 Ecovacs 在越南的独家分销商；这家公司成立于 2010 年，最初从事工业自动化。来源没有说明两家分销商之间的关系。NIQ GfK 数据显示，在截至 2026 年 6 月的 12 个月里，Ecovacs 居越南扫地机器人市场第一，销售额份额 34%，销量份额 31.8%；同期该品类规模为 2.4 万亿越南盾（9,250 万美元），中国厂商合计占比超过 90%。据 2026 年 8 月报道，Ecovacs 在越南有 2,000 多个销售网点，其中约 1,500 家是 Dien May Xanh 门店。",
      "en": "In July 2023 Ecovacs opened its first store in Vietnam, in District 7 of Ho Chi Minh City, together with its Vietnamese distributor Vietnamrobovac; the report said this marked five years of cooperation between the two. In January 2024 Hop Long Technology JSC, founded in 2010 as an industrial automation provider, was reported to be Ecovacs' exclusive distributor in Vietnam. The sources do not explain how the two distributors relate. NIQ GfK data for the 12 months to June 2026 put Ecovacs first in Vietnam's robot vacuum market with 34% of value and 31.8% of units, in a category worth VND 2.4 trillion (US$92.5 million) in which Chinese makers held more than 90%. It sold through more than 2,000 points of sale, including about 1,500 Dien May Xanh stores (reported August 2026).",
      "es": "En julio de 2023, Ecovacs abrió su primera tienda en Vietnam, en el Distrito 7 de Ciudad Ho Chi Minh, junto con su distribuidor vietnamita Vietnamrobovac; según el informe, con ello se cumplían cinco años de cooperación entre ambos. En enero de 2024 se informó de que Hop Long Technology JSC, fundada en 2010 como proveedora de automatización industrial, era el distribuidor exclusivo de Ecovacs en Vietnam. Las fuentes no explican la relación entre los dos distribuidores. Según datos de NIQ GfK para los 12 meses hasta junio de 2026, Ecovacs fue la primera marca del mercado vietnamita de robots aspiradores, con el 34% del valor y el 31,8% de las unidades, en una categoría de 2,4 billones de VND (92,5 millones de USD) en la que los fabricantes chinos tenían más del 90%. Se vendía en más de 2.000 puntos de venta, entre ellos unas 1.500 tiendas Dien May Xanh (informe de agosto de 2026)."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "7 月，与分销商 Vietnamrobovac 在胡志明市第七郡开设越南首家门店",
          "en": "In July opens its first store in Vietnam, in District 7 of Ho Chi Minh City, with distributor Vietnamrobovac",
          "es": "En julio abre su primera tienda en Vietnam, en el Distrito 7 de Ciudad Ho Chi Minh, con el distribuidor Vietnamrobovac"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "1 月，据报道 Hop Long Technology 为其越南独家分销商",
          "en": "In January Hop Long Technology is reported as its exclusive distributor in Vietnam",
          "es": "En enero se informa de que Hop Long Technology es su distribuidor exclusivo en Vietnam"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "在截至 6 月的 12 个月里，以 34% 的销售额份额和 31.8% 的销量份额居扫地机器人市场第一（NIQ GfK）",
          "en": "No. 1 in robot vacuums with 34% of value and 31.8% of units in the 12 months to June (NIQ GfK)",
          "es": "N.º 1 en robots aspiradores con el 34% del valor y el 31,8% de las unidades en los 12 meses hasta junio (NIQ GfK)"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "8 月报道：销售网点超过 2,000 个；分销商预计全年销量约 120,000 台",
          "en": "Reported in August: over 2,000 points of sale; the distributor forecasts about 120,000 units for the year",
          "es": "Informe de agosto: más de 2.000 puntos de venta; el distribuidor prevé unas 120.000 unidades en el año"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "34%",
        "en": "34%",
        "es": "34%"
      },
      "label": {
        "zh": "越南扫地机器人市场销售额份额，排名第一（NIQ GfK，截至 2026 年 6 月的 12 个月）",
        "en": "share of Vietnam robot vacuum market by value, No. 1 brand (NIQ GfK, 12 months to June 2026)",
        "es": "cuota del mercado vietnamita de robots aspiradores en valor, primera marca (NIQ GfK, 12 meses hasta junio de 2026)"
      },
      "asOf": "2026-06"
    },
    "hard": {
      "zh": "从中国流入的水货和走私机与正规渠道产品同时在售；Ecovacs 封锁了这类设备的软件（2024 年 1 月报道）。",
      "en": "Grey-market and smuggled units imported from China were sold alongside official stock; Ecovacs blocked the software on such devices (reported January 2024).",
      "es": "Se vendían unidades del mercado gris y de contrabando importadas de China junto a los productos oficiales; Ecovacs bloqueó el software de esos aparatos (según un informe de enero de 2024)."
    },
    "lesson": {
      "zh": "大范围的零售覆盖可以主要依靠一家大型连锁：Ecovacs 的 2,000 多个网点中，约 1,500 家是 Dien May Xanh 门店。选分销商时，可以问清它已经在给哪些连锁供货。如果产品可能经水货渠道流入，应尽早决定如何对待这些设备；Ecovacs 的做法是封锁其软件。",
      "en": "Wide retail coverage can rest largely on one big chain: about 1,500 of Ecovacs' 2,000-plus points of sale are Dien May Xanh stores. When choosing a distributor, ask which chains it already supplies. If your product can also arrive through grey imports, decide early how you will treat those units; Ecovacs blocked their software.",
      "es": "Una amplia presencia minorista puede apoyarse sobre todo en una gran cadena: unos 1.500 de los más de 2.000 puntos de venta de Ecovacs son tiendas Dien May Xanh. Al elegir distribuidor, pregunte a qué cadenas abastece ya. Si su producto también puede llegar por importaciones paralelas, decida pronto qué hará con esas unidades; Ecovacs bloqueó su software."
    },
    "status": {
      "zh": "仍在经营，在截至 2026 年 6 月的 12 个月里以 34% 的销售额份额居首；分销商预计 2026 年销量约 120,000 台（2026 年 8 月报道）。",
      "en": "Still operating and No. 1 by value with 34% (12 months to June 2026); the distributor forecasts about 120,000 units in 2026 (reported August 2026).",
      "es": "Sigue operando y es N.º 1 en valor con el 34% (12 meses hasta junio de 2026); el distribuidor prevé unas 120.000 unidades en 2026 (informe de agosto de 2026)."
    },
    "sources": [
      {
        "publisher": "VnEconomy",
        "title": "Ecovacs Robotics opens first robotic vacuum cleaner store in Vietnam",
        "url": "https://en.vneconomy.vn/ecovacs-robotics-opens-first-robotic-vacuum-cleaner-store-in-vietnam.htm",
        "date": "2023-07-27"
      },
      {
        "publisher": "VnReview",
        "title": "Công ty Hợp Long trở thành nhà phân phối độc quyền Ecovacs ở Việt Nam",
        "url": "https://vnreview.vn/threads/cong-ty-hop-long-tro-thanh-nha-phan-phoi-doc-quyen-ecovacs-o-viet-nam.14515",
        "date": "2024-01-04"
      },
      {
        "publisher": "VnReview",
        "title": "Ecovacs dẫn đầu thị phần robot hút bụi ở Việt Nam theo GfK",
        "url": "https://www.vnreview.vn/threads/ecovacs-dung-dau-thi-phan-robot-hut-bui-o-viet-nam-theo-gfk.90275/",
        "date": "2026-08-20"
      },
      {
        "publisher": "Viet Nam News",
        "title": "Robot vacuum market reaches $92 million as Chinese brands dominate",
        "url": "https://vietnamnews.vn/economy/1798593/robot-vacuum-market-reaches-92-million-as-chinese-brands-dominate.html",
        "date": "2026-08-29"
      }
    ]
  },
  {
    "id": "sungrow-vn",
    "company": "Sungrow",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "vn",
    "category": "machinery",
    "mode": "b2b",
    "size": "large",
    "year": null,
    "route": "distributor",
    "partner": "DAT Technology Co",
    "outcome": "steady",
    "title": {
      "zh": "2020 年与分销商 DAT 签约 100 MW，当年为越南屋顶供货 2 GW",
      "en": "Signed a 100 MW deal with distributor DAT in 2020 and shipped 2 GW for Vietnamese rooftop projects that year",
      "es": "Firmó en 2020 un acuerdo de 100 MW con el distribuidor DAT y ese año envió 2 GW para proyectos en techos de Vietnam"
    },
    "story": {
      "zh": "2020 年 6 月，Sungrow 与越南分销商 DAT Technology 签署双方首份供货协议，在 12 个月内供应 100 MW 的 50 至 110 kW 工商业屋顶逆变器。2020 年 12 月，Sungrow 称当年已为越南屋顶光伏项目供货 2 GW 的 110 kW 逆变器 SG110CX，当时越南正处于光伏热潮。公司当时称其在越南屋顶领域的份额约 45%，集中式电站约 25%；同年 6 月，它给出的数字是屋顶约 30%、集中式电站约 35%。这些份额都是公司自己的说法。公司还表示，正在扩充本地的销售、技术支持和售后团队。",
      "en": "In June 2020 Sungrow signed its first supply agreement with Vietnamese distributor DAT Technology, covering 100 MW of 50-110 kW inverters for commercial and industrial rooftops over 12 months. In December 2020 it said it had shipped 2 GW of its 110 kW SG110CX inverter for Vietnamese rooftop projects that year, during Vietnam's solar boom. It then claimed about 45% of Vietnam's rooftop segment and 25% of utility-scale; in June it had claimed about 30% of rooftop and 35% of utility-scale. All these shares are company figures. It also said it was expanding its local sales, technical support and after-sales teams.",
      "es": "En junio de 2020, Sungrow firmó su primer acuerdo de suministro con el distribuidor vietnamita DAT Technology, que cubría 100 MW de inversores de 50-110 kW para techos comerciales e industriales durante 12 meses. En diciembre de 2020 afirmó haber enviado ese año 2 GW de su inversor SG110CX de 110 kW para proyectos en techos de Vietnam, en pleno auge solar del país. Entonces declaró tener alrededor del 45% del segmento de techos y el 25% del de gran escala; en junio había declarado alrededor del 30% en techos y el 35% en gran escala. Todas estas cuotas son cifras de la propia empresa. También dijo que estaba ampliando sus equipos locales de ventas, soporte técnico y posventa."
    },
    "steps": [
      {
        "year": 2020,
        "text": {
          "zh": "6 月，与 DAT Technology 签署双方首份供货协议：12 个月内供应 100 MW 工商业屋顶逆变器",
          "en": "In June signs its first supply deal with DAT Technology: 100 MW of commercial and industrial rooftop inverters over 12 months",
          "es": "En junio firma su primer acuerdo de suministro con DAT Technology: 100 MW de inversores para techos comerciales e industriales en 12 meses"
        }
      },
      {
        "year": 2020,
        "text": {
          "zh": "全年为越南屋顶项目供货 2 GW SG110CX 逆变器",
          "en": "Ships 2 GW of SG110CX inverters for Vietnamese rooftop projects during the year",
          "es": "Envía 2 GW de inversores SG110CX para proyectos en techos de Vietnam durante el año"
        }
      },
      {
        "year": 2020,
        "text": {
          "zh": "12 月，自称占越南屋顶逆变器市场约 45%、集中式电站约 25%，并在扩充本地团队",
          "en": "In December claims about 45% of Vietnam's rooftop and 25% of its utility-scale inverter market, and says it is expanding its local team",
          "es": "En diciembre afirma tener alrededor del 45% del mercado vietnamita de inversores para techos y el 25% del de gran escala, y dice que amplía su equipo local"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "2 GW",
        "en": "2 GW",
        "es": "2 GW"
      },
      "label": {
        "zh": "2020 年为越南屋顶项目供货的 SG110CX 逆变器",
        "en": "SG110CX inverters shipped for Vietnamese rooftop projects in 2020",
        "es": "inversores SG110CX enviados para proyectos en techos de Vietnam en 2020"
      },
      "asOf": "2020-12"
    },
    "hard": null,
    "lesson": {
      "zh": "项目设备与分销商签约时，可以写明数量和期限，这里是 12 个月 100 MW。需求像越南 2020 年光伏热潮时那样快速上升时，本地技术支持和售后人员要与销售一起增加；Sungrow 当时称正在扩充这些团队。",
      "en": "For project equipment, a distributor contract can set a volume and a term, here 100 MW over 12 months. When demand climbs fast, as in Vietnam's 2020 solar boom, add local technical support and after-sales staff along with sales; Sungrow said it was expanding those teams.",
      "es": "Para equipos destinados a proyectos, el contrato con un distribuidor puede fijar un volumen y un plazo, aquí 100 MW en 12 meses. Si la demanda sube con rapidez, como en el auge solar de Vietnam en 2020, amplíe el personal local de soporte técnico y posventa junto con las ventas; Sungrow dijo que estaba ampliando esos equipos."
    },
    "status": {
      "zh": "有记录的最新情况（2020 年 12 月）：Sungrow 称其在越南屋顶逆变器领域领先，并在扩充本地团队。所引来源没有更晚的越南数据。",
      "en": "Latest documented status (December 2020): Sungrow said it led Vietnam's rooftop inverter segment and was expanding its local team. The sources give no later Vietnam figures.",
      "es": "Último estado documentado (diciembre de 2020): Sungrow afirmó liderar el segmento de inversores para techos en Vietnam y estar ampliando su equipo local. Las fuentes no dan cifras posteriores sobre Vietnam."
    },
    "sources": [
      {
        "publisher": "PV Tech",
        "title": "Sungrow signs 100MW C&I solar distribution deal with DAT in Vietnam",
        "url": "https://www.pv-tech.org/news/sungrow-signs-100mw-ci-distribution-deal-with-dat-in-vietnam",
        "date": "2020-06-12"
      },
      {
        "publisher": "PV Tech",
        "title": "Sungrow supplies 2GW of SG110CX inverters for Vietnamese rooftop PV projects",
        "url": "https://www.pv-tech.org/news/sungrow-supplies-2gw-of-inverters-for-vietnamese-rooftop-pv-projects",
        "date": "2020-12-08"
      },
      {
        "publisher": "pv magazine (company press release)",
        "title": "Sungrow Hit 2 GW Shipment of SG110CX for Vietnam Rooftops",
        "url": "https://www.pv-magazine.com/press-releases/sungrow-hit-2-gw-shipment-of-sg110cx-for-vietnam-rooftops/",
        "date": "2020-12-08"
      }
    ]
  },
  {
    "id": "colorkey-vn",
    "company": "Colorkey",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "hq": {
      "city": "guangzhou",
      "source": "https://www.stcn.com/article/detail/1836863.html"
    },
    "market": "vn",
    "category": "beauty",
    "mode": "b2c",
    "size": "mid",
    "year": 2022,
    "route": "marketplace",
    "partner": null,
    "outcome": "growing",
    "title": {
      "zh": "靠 TikTok 直播起步，后转本地仓和线下连锁，月 GMV 超 100 万美元",
      "en": "Started with TikTok Shop livestreams, then moved to a local warehouse and offline chains; monthly GMV above US$1 million",
      "es": "Empezó con transmisiones en vivo en TikTok Shop y pasó a un almacén local y a cadenas físicas; GMV mensual superior a 1 millón de USD"
    },
    "story": {
      "zh": "Colorkey 最初通过跨境电商销往海外，2022 年底因越南的跨境销售数据最好，把重心放到越南。2022 年 11.11 大促期间，它与一位越南达人在 TikTok Shop 直播 3.5 小时，售出近 3,000 单，成为 TikTok Shop 越南站全品类排名第一的店铺。此后，它从跨境小包改为本地仓备货，产品也进入了越南排名前 20 的美妆零售连锁。到 2025 年，其越南月 GMV 超过 100 万美元，在 TikTok Shop 越南站的唇部产品（份额超过 7%）和面膜（份额超过 9%）类目排名第一。",
      "en": "Colorkey first sold abroad through cross-border e-commerce and made Vietnam its focus at the end of 2022, because Vietnam showed its best cross-border sales data. During the 11.11 sales that year, a 3.5-hour TikTok Shop livestream with a Vietnamese creator sold nearly 3,000 orders and made it the top shop across all categories on TikTok Shop Vietnam. It later switched from small cross-border parcels to stocking a local warehouse, and its products entered Vietnam's top 20 beauty retail chains. By 2025 its monthly GMV in Vietnam was above US$1 million, and it ranked first on TikTok Shop Vietnam in lip products (over 7% share) and face masks (over 9%).",
      "es": "Colorkey vendió primero en el exterior mediante comercio electrónico transfronterizo y a finales de 2022 se centró en Vietnam, porque allí obtenía sus mejores datos de ventas transfronterizas. Durante la campaña de ventas del 11.11 de ese año, una transmisión en vivo de 3,5 horas en TikTok Shop con un creador de contenido vietnamita vendió casi 3.000 pedidos y situó a la marca como la primera tienda de todas las categorías en TikTok Shop Vietnam. Después pasó de los pequeños envíos transfronterizos a tener existencias en un almacén local, y sus productos entraron en las 20 principales cadenas de belleza de Vietnam. En 2025 su GMV mensual en Vietnam superaba 1 millón de USD y era la primera en TikTok Shop Vietnam en productos para labios (más del 7% de cuota) y mascarillas faciales (más del 9%)."
    },
    "steps": [
      {
        "year": 2022,
        "text": {
          "zh": "11.11 期间与越南达人在 TikTok Shop 直播 3.5 小时，售出近 3,000 单，成为全品类第一的店铺",
          "en": "An 11.11 livestream on TikTok Shop with a Vietnamese creator sells nearly 3,000 orders in 3.5 hours; top shop across all categories",
          "es": "Una transmisión en vivo de 3,5 horas en TikTok Shop con un creador vietnamita durante el 11.11 vende casi 3.000 pedidos; primera tienda de todas las categorías"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "年底因越南跨境销售数据最好，把海外重心转向越南",
          "en": "At year end makes Vietnam its overseas focus, after its best cross-border sales data",
          "es": "A finales de año centra su actividad exterior en Vietnam, donde tenía sus mejores datos de ventas transfronterizas"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "据报道已从跨境小包改为本地仓备货，产品进入越南排名前 20 的美妆零售连锁",
          "en": "Reported to have moved from cross-border parcels to a local warehouse, with products in Vietnam's top 20 beauty retail chains",
          "es": "Según los informes, ha pasado de los envíos transfronterizos a un almacén local y sus productos están en las 20 principales cadenas de belleza de Vietnam"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "月 GMV 超过 100 万美元；在 TikTok Shop 越南站唇部产品和面膜类目排名第一",
          "en": "Monthly GMV above US$1 million; No. 1 on TikTok Shop Vietnam in lip products and face masks",
          "es": "GMV mensual superior a 1 millón de USD; N.º 1 en TikTok Shop Vietnam en productos para labios y mascarillas faciales"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "超 100 万美元",
        "en": "over US$1M",
        "es": "más de 1 M USD"
      },
      "label": {
        "zh": "越南月 GMV",
        "en": "monthly GMV in Vietnam",
        "es": "GMV mensual en Vietnam"
      },
      "asOf": "2025-05"
    },
    "hard": {
      "zh": "上市后，公司发现越南消费者偏好更亮、更饱和的色号和适合炎热气候的轻薄质地，对香味也更敏感；每逢大促前，它会请当地消费者试用产品并调整配方。公司表示，TikTok 上的广告流量成本使利润空间有限。它正通过区域经理和传统经销商逐步建立线下渠道，而 L'Oréal、Maybelline 等老牌企业在线下占有较大份额。",
      "en": "After launch it found that Vietnamese buyers prefer brighter, more saturated shades and lighter textures suited to the hot climate, and are more sensitive to fragrance; before major campaigns it has local consumers test products and adjusts formulas. It said ad traffic costs on TikTok leave limited margins. It is building offline distribution gradually through regional managers and traditional distributors, in a market where incumbents such as L'Oréal and Maybelline hold large offline shares.",
      "es": "Tras el lanzamiento comprobó que los compradores vietnamitas prefieren tonos más vivos y saturados y texturas más ligeras, adecuadas al clima cálido, y que son más sensibles al perfume; antes de las grandes campañas hace que consumidores locales prueben los productos y ajusta las fórmulas. Según la empresa, el costo del tráfico publicitario en TikTok deja márgenes limitados. Está construyendo poco a poco su distribución física con gerentes regionales y distribuidores tradicionales, en un mercado donde marcas establecidas como L'Oréal y Maybelline tienen grandes cuotas en tiendas físicas."
    },
    "lesson": {
      "zh": "可以用跨境销售数据来选重点市场：Colorkey 正是因为越南的跨境数据最好，才把重心放到越南。与当地达人直播能较早带来销量，但公司称广告流量成本使利润有限；它后来改为本地仓备货，并进入线下连锁。大促前，可以请当地消费者试用色号、质地和香味。",
      "en": "Let cross-border sales data show you where to focus: Colorkey chose Vietnam because its cross-border numbers were best there. Livestreams with a local creator brought early volume, but the company said ad costs leave limited margins; it later moved to a local warehouse and offline chains. Have local consumers test shades, textures and scents before big campaigns.",
      "es": "Use los datos de ventas transfronterizas para decidir dónde concentrarse: Colorkey eligió Vietnam porque allí tenía sus mejores cifras. Las transmisiones en vivo con un creador local dieron volumen pronto, pero la empresa dijo que el costo publicitario deja márgenes limitados; después pasó a un almacén local y a cadenas físicas. Pida a consumidores locales que prueben tonos, texturas y aromas antes de las grandes campañas."
    },
    "status": {
      "zh": "仍在经营。在 TikTok Shop 越南站唇部产品和面膜类目排名第一，并通过本地连锁和经销商建立线下渠道（2025 年 5 月报道）；2025 年 8 月，Tuoi Tre 仍以它为 TikTok Shop 上中国品牌的例子。",
      "en": "Still operating. No. 1 on TikTok Shop Vietnam in lip products and face masks, and building offline distribution through local chains and distributors (reported May 2025); Tuoi Tre still cited it as an example of the Chinese brands on TikTok Shop in August 2025.",
      "es": "Sigue operando. N.º 1 en TikTok Shop Vietnam en productos para labios y mascarillas faciales, y construye su distribución física con cadenas y distribuidores locales (informe de mayo de 2025); en agosto de 2025, Tuoi Tre aún la citaba como ejemplo de las marcas chinas en TikTok Shop."
    },
    "sources": [
      {
        "publisher": "Securities Times (from 21st Century Business Herald)",
        "title": "广州品牌Colorkey越南爆单 美妆出海东南亚如何打赢新\"中场战事\"?",
        "url": "https://www.stcn.com/article/detail/1836863.html",
        "date": "2025-05-20"
      },
      {
        "publisher": "Baijing Chuhai (白鲸出海)",
        "title": "美妆出海新顶流!Colorkey走红东南亚的高销量秘笈",
        "url": "https://www.baijing.cn/article/43955",
        "date": "2023-04-26"
      },
      {
        "publisher": "Tuoi Tre",
        "title": "Nhãn hàng Trung Quốc tràn vào TikTok Shop, doanh số áp đảo",
        "url": "https://tuoitre.vn/hang-trung-quoc-ap-dao-doanh-so-hoa-hau-va-tiktoker-thi-nhau-quang-ba-20250830133229099.htm",
        "date": "2025-08-30"
      }
    ]
  },
  {
    "id": "bear-vn",
    "company": "Bear",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "hq": {
      "city": "foshan",
      "source": "https://static.cninfo.com.cn/finalpage/enpage/002959_2.pdf"
    },
    "market": "vn",
    "category": "home",
    "mode": "b2b",
    "size": "mid",
    "year": null,
    "route": "distributor",
    "partner": "Di Dong Viet (Công ty cổ phần Công nghệ Di Động Việt)",
    "outcome": "growing",
    "title": {
      "zh": "由 Di Dong Viet 分销，2025 年开首家官方店，线上空气炸锅排第二",
      "en": "Distributed by retail chain Di Dong Viet, which opened Bear's first official store in 2025; No. 2 in online air fryer sales",
      "es": "Distribuida por la cadena Di Dong Viet, que abrió su primera tienda oficial en 2025; N.º 2 en ventas en línea de freidoras de aire"
    },
    "story": {
      "zh": "Bear 针对越南人蒸、炖的烹饪习惯，设计了相应的电炖锅和空气炸锅。2025 年 8 月 12 日，越南零售连锁、Bear 正品分销商 Di Dong Viet 在胡志明市 3 Thang 2 街 318 号开设 Bear 在越南的首家官方品牌店，提供厂商授权的保修服务；公司称越南是其东南亚重点市场之一。据 2026 年 7 月报道，Bear 在越南线上空气炸锅销售中份额排名第二。从整个集团看，2024 年出口收入增长 26.66%，2025 年海外销售占集团收入的 18.19%。",
      "en": "Bear designed electric stew pots and air fryers for Vietnamese steaming and stewing habits. On 12 August 2025 Di Dong Viet, a Vietnamese retail chain and the distributor of genuine Bear products, opened Bear's first official brand store in Vietnam, at 318 3 Thang 2 Street in Ho Chi Minh City, with manufacturer-authorized warranty; the company called Vietnam one of its key markets in Southeast Asia. In July 2026 Bear was reported to hold the No. 2 share of online air fryer sales in Vietnam. At group level, total export revenue rose 26.66% in 2024, and overseas sales made up 18.19% of group revenue in 2025.",
      "es": "Bear diseñó ollas eléctricas para guisos y freidoras de aire pensando en la costumbre vietnamita de cocinar al vapor y guisar. El 12 de agosto de 2025, Di Dong Viet, cadena minorista vietnamita y distribuidora de los productos originales de Bear, abrió la primera tienda oficial de la marca en Vietnam, en el número 318 de la calle 3 Thang 2 de Ciudad Ho Chi Minh, con garantía autorizada por el fabricante; la empresa calificó a Vietnam como uno de sus mercados clave en el Sudeste Asiático. En julio de 2026 se informó de que Bear ocupaba el segundo puesto en cuota de ventas en línea de freidoras de aire en Vietnam. A nivel de grupo, los ingresos totales por exportación crecieron un 26,66% en 2024 y las ventas en el exterior supusieron el 18,19% de los ingresos del grupo en 2025."
    },
    "steps": [
      {
        "year": 2025,
        "text": {
          "zh": "8 月 12 日，分销商 Di Dong Viet 在胡志明市开设 Bear 在越南的首家官方品牌店",
          "en": "On 12 August distributor Di Dong Viet opens Bear's first official brand store in Vietnam, in Ho Chi Minh City",
          "es": "El 12 de agosto, el distribuidor Di Dong Viet abre la primera tienda oficial de Bear en Vietnam, en Ciudad Ho Chi Minh"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "海外销售占集团收入 18.19%（集团整体数据）",
          "en": "Overseas sales reach 18.19% of group revenue (group-wide figure)",
          "es": "Las ventas en el exterior alcanzan el 18,19% de los ingresos del grupo (cifra de todo el grupo)"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "7 月报道称其越南线上空气炸锅销售份额排名第二",
          "en": "Reported in July as No. 2 in Vietnam's online air fryer sales",
          "es": "En julio se informa de que es N.º 2 en ventas en línea de freidoras de aire en Vietnam"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "第 2",
        "en": "No. 2",
        "es": "N.º 2"
      },
      "label": {
        "zh": "越南线上空气炸锅销售份额排名",
        "en": "rank by share of online air fryer sales in Vietnam",
        "es": "puesto por cuota de ventas en línea de freidoras de aire en Vietnam"
      },
      "asOf": "2026-07"
    },
    "hard": {
      "zh": "产品要适应当地的烹饪方式：Bear 针对越南人蒸、炖的习惯设计了电炖锅和空气炸锅。",
      "en": "Products had to fit local cooking: Bear designed electric stew pots and air fryers for Vietnamese steaming and stewing habits.",
      "es": "Los productos tenían que adaptarse a la cocina local: Bear diseñó ollas eléctricas para guisos y freidoras de aire pensando en la costumbre vietnamita de cocinar al vapor y guisar."
    },
    "lesson": {
      "zh": "由越南零售连锁担任分销商，可以同时承担品牌门店运营和授权保修。选定出口型号之前，先了解当地的烹饪方式与国内有何不同；Bear 就针对越南人蒸、炖的习惯设计了电炖锅和空气炸锅。",
      "en": "A Vietnamese retail chain acting as your distributor can also run a brand store and handle authorized warranty. Before choosing which models to send, check how local cooking differs from your home market; Bear designed its stew pots and air fryers for Vietnamese steaming and stewing.",
      "es": "Una cadena minorista vietnamita que actúe como distribuidor también puede gestionar una tienda de marca y la garantía autorizada. Antes de elegir qué modelos enviar, compruebe en qué se diferencia la cocina local de la de su mercado de origen; Bear diseñó sus ollas y freidoras para la cocción al vapor y los guisos vietnamitas."
    },
    "status": {
      "zh": "仍在经营：2025 年 8 月起在胡志明市设有首家官方品牌店，线上空气炸锅销售份额排名第二（2026 年 7 月报道）。",
      "en": "Still operating, with its first official brand store in Ho Chi Minh City since August 2025 and No. 2 in online air fryer sales (reported July 2026).",
      "es": "Sigue operando, con su primera tienda oficial en Ciudad Ho Chi Minh desde agosto de 2025 y el N.º 2 en ventas en línea de freidoras de aire (informe de julio de 2026)."
    },
    "sources": [
      {
        "publisher": "Sai Gon Giai Phong (SGGP)",
        "title": "Bear khai trương brandshop chính hãng đầu tiên tại Việt Nam",
        "url": "https://www.sggp.org.vn/bear-khai-truong-brandshop-chinh-hang-dau-tien-tai-viet-nam-post808013.html",
        "date": "2025-08-12"
      },
      {
        "publisher": "Di Dong Viet (distributor's site)",
        "title": "Cửa hàng gia dụng Bear chính hãng đầu tiên và duy nhất Việt Nam sắp khai trương tại TP.HCM",
        "url": "https://didongviet.vn/dchannel/cua-hang-gia-dung-bear-chinh-hang-dau-tien-va-duy-nhat-viet-nam-sap-khai-truong-tai-tp-hcm/",
        "date": "2025-08-11"
      },
      {
        "publisher": "36Kr (republished from Xinshang)",
        "title": "一场\"错维竞争\",小家电如何攻占东南亚?",
        "url": "https://www.36kr.com/p/3876913638043657",
        "date": "2026-07-01"
      },
      {
        "publisher": "Eastmoney",
        "title": "拆解小熊电器2025年报:净利润同比增长36% 海外收入占总营收比重近20%",
        "url": "https://finance.eastmoney.com/a/202604093700043526.html",
        "date": "2026-04-09"
      }
    ]
  },
  {
    "id": "gaabor-vn",
    "company": "Gaabor",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "vn",
    "category": "home",
    "mode": "b2c",
    "size": "mid",
    "year": 2021,
    "route": "marketplace",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "2021 年在五国同时开网店，TikTok 越南累计销售约 3,800 万元",
      "en": "Opened online stores in five Southeast Asian markets at once in 2021; about RMB 38 million in cumulative TikTok Shop Vietnam sales",
      "es": "Abrió tiendas en línea en cinco mercados del Sudeste Asiático a la vez en 2021; unos 38 millones de RMB en ventas acumuladas en TikTok Shop Vietnam"
    },
    "story": {
      "zh": "Gaabor 是电商服务商 Jet Commerce 于 2021 年推出的小家电品牌。2021 年秋，它在越南、菲律宾、泰国、印度尼西亚和马来西亚同时开设网店，当年双十一进入 Shopee 东南亚小型厨房电器销量前五；首年在东南亚的销售额超过 2.3 亿元人民币，销量 182 万台。Jet Commerce 在越南采用中国核心团队加本地员工的运营方式，Gaabor 开设了专门的越南 TikTok 账号，并针对小户型销售 3 至 4.5 升的小容量空气炸锅。白鲸出海引用的 FastMoss 数据显示，截至 2025 年 6 月，Gaabor 在 TikTok Shop 越南站的累计销售额约 1,386 亿越南盾（约 3,800 万元人民币）。",
      "en": "Gaabor is a small-appliance brand launched in 2021 by e-commerce service firm Jet Commerce. In autumn 2021 it opened online stores in Vietnam, the Philippines, Thailand, Indonesia and Malaysia at the same time, and in that year's Double Eleven sales it ranked in Shopee's Southeast Asia top 5 for small kitchen appliances; in its first year it sold over RMB 230 million and 1.82 million units across Southeast Asia. Jet Commerce runs its Vietnam operations with a Chinese core team plus local staff, and Gaabor has a dedicated Vietnamese TikTok account and sells compact 3-4.5 L air fryers aimed at small homes. FastMoss data cited by Baijing put its cumulative TikTok Shop Vietnam sales at about 138.6 billion VND (about RMB 38 million) as of June 2025.",
      "es": "Gaabor es una marca de pequeños electrodomésticos lanzada en 2021 por la empresa de servicios de comercio electrónico Jet Commerce. En otoño de 2021 abrió tiendas en línea en Vietnam, Filipinas, Tailandia, Indonesia y Malasia a la vez, y en la campaña de ventas del Double Eleven de ese año entró en el top 5 de Shopee en el Sudeste Asiático en pequeños electrodomésticos de cocina; en su primer año vendió más de 230 millones de RMB y 1,82 millones de unidades en el Sudeste Asiático. Jet Commerce gestiona su actividad en Vietnam con un equipo central chino y personal local, y Gaabor tiene una cuenta de TikTok propia para Vietnam y vende freidoras de aire compactas de 3-4,5 L pensadas para viviendas pequeñas. Según datos de FastMoss citados por Baijing, sus ventas acumuladas en TikTok Shop Vietnam rondaban los 138.600 millones de VND (unos 38 millones de RMB) a junio de 2025."
    },
    "steps": [
      {
        "year": 2021,
        "text": {
          "zh": "秋季在越南及另外四个东南亚市场同时开设网店",
          "en": "In autumn opens online stores in Vietnam and four other Southeast Asian markets at the same time",
          "es": "En otoño abre tiendas en línea en Vietnam y otros cuatro mercados del Sudeste Asiático a la vez"
        }
      },
      {
        "year": 2021,
        "text": {
          "zh": "双十一期间进入 Shopee 东南亚小型厨房电器销量前五",
          "en": "Ranks in Shopee's Southeast Asia top 5 for small kitchen appliances in the Double Eleven sales",
          "es": "Entra en el top 5 de Shopee en el Sudeste Asiático en pequeños electrodomésticos de cocina durante el Double Eleven"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "截至 6 月，TikTok Shop 越南站累计销售额约 1,386 亿越南盾，约合 3,800 万元人民币（FastMoss）",
          "en": "Cumulative TikTok Shop Vietnam sales reach about 138.6 billion VND, about RMB 38 million, by June (FastMoss)",
          "es": "Las ventas acumuladas en TikTok Shop Vietnam llegan a unos 138.600 millones de VND, unos 38 millones de RMB, a junio (FastMoss)"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "7 月报道称其在越南销售面向小户型的 3 至 4.5 升小容量空气炸锅，并设有本地化社交账号",
          "en": "Reported in July selling a compact 3-4.5 L air fryer for small Vietnamese households, with a dedicated Vietnamese social account",
          "es": "En julio se informa de que vende en Vietnam una freidora de aire compacta de 3-4,5 L para hogares pequeños y tiene una cuenta social propia para el país"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "约 3,800 万元",
        "en": "about RMB 38M",
        "es": "unos 38 M RMB"
      },
      "label": {
        "zh": "TikTok Shop 越南站累计销售额（人民币），约 1,386 亿越南盾（白鲸出海引用的 FastMoss 数据）",
        "en": "cumulative TikTok Shop Vietnam sales, about 138.6 billion VND (FastMoss data cited by Baijing)",
        "es": "ventas acumuladas en TikTok Shop Vietnam, unos 138.600 millones de VND (datos de FastMoss citados por Baijing)"
      },
      "asOf": "2025-06"
    },
    "hard": {
      "zh": "针对越南做了本地化：开设专门的越南社交媒体账号，并推出适合小户型的 3 至 4.5 升小容量空气炸锅。",
      "en": "Localized for Vietnam with a dedicated Vietnamese social media account and a smaller 3-4.5 L air fryer sized for small households.",
      "es": "Se adaptó a Vietnam con una cuenta propia en redes sociales para el país y una freidora de aire más pequeña, de 3-4,5 L, pensada para hogares pequeños."
    },
    "lesson": {
      "zh": "有经验的电商运营方可以同时在多个东南亚国家开设平台店铺，但每个市场仍可能需要单独的内容和产品规格。在越南，Gaabor 用的是专门的本地账号和适合小户型的小容量空气炸锅。",
      "en": "An experienced e-commerce operator can open marketplace stores in several Southeast Asian countries at once, but each market may still need its own content and product sizes. For Vietnam, Gaabor used a dedicated local account and a smaller air fryer for small homes.",
      "es": "Un operador de comercio electrónico con experiencia puede abrir tiendas en marketplaces de varios países del Sudeste Asiático a la vez, pero cada mercado puede necesitar contenidos y tamaños de producto propios. En Vietnam, Gaabor usó una cuenta local propia y una freidora de aire más pequeña para viviendas reducidas."
    },
    "status": {
      "zh": "仍通过 TikTok Shop 等电商平台在越南销售（销售数据截至 2025 年 6 月；2026 年 7 月的报道仍提及其在售）。",
      "en": "Still selling in Vietnam through TikTok Shop and other marketplaces (sales data as of June 2025; still cited as active in July 2026).",
      "es": "Sigue vendiendo en Vietnam a través de TikTok Shop y otros marketplaces (datos de ventas a junio de 2025; aún citada como activa en julio de 2026)."
    },
    "sources": [
      {
        "publisher": "PR Newswire Asia (company release)",
        "title": "Gaabor made a hit on Double Eleven Shopping Festival",
        "url": "https://en.prnasia.com/releases/apac/gaabor-made-a-hit-on-double-eleven-shopping-festival-ranked-top-5-bestselling-small-kitchen-appliances-and-top-2-bestselling-cook-ware-dining-in-southeast-asia-341524.shtml",
        "date": "2021-11-17"
      },
      {
        "publisher": "36Kr (republished from Xinshang)",
        "title": "一场\"错维竞争\",小家电如何攻占东南亚?",
        "url": "https://www.36kr.com/p/3876913638043657",
        "date": "2026-07-01"
      },
      {
        "publisher": "Baijing Chuhai (白鲸出海)",
        "title": "国产小家电横扫东南亚年销2亿,幕后推手曾为大疆'造东风'?",
        "url": "https://www.baijing.cn/article/53223",
        "date": "2025-07-03"
      }
    ]
  },
  {
    "id": "byd-my",
    "company": "BYD",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "hq": {
      "city": "shenzhen",
      "source": "https://static.cninfo.com.cn/finalpage/enpage/002594_2.pdf"
    },
    "market": "my",
    "category": "auto",
    "mode": "b2b",
    "size": "large",
    "year": 2022,
    "route": "distributor",
    "partner": "Sime Darby Motors (now BYD Sime Motors)",
    "outcome": "growing",
    "title": {
      "zh": "经 Sime Darby Motors 独家经销，2025 年交车 14,407 辆",
      "en": "Entered through exclusive distributor Sime Darby Motors, which delivered 14,407 BYD cars in Malaysia in 2025",
      "es": "Entró con Sime Darby Motors como distribuidor exclusivo, que en 2025 entregó 14.407 vehículos BYD en Malasia"
    },
    "story": {
      "zh": "Sime Darby Motors 于 2022 年 9 月与比亚迪签订经销协议，成为比亚迪在马来西亚的官方独家经销商，双方合作规模为 5 亿令吉。同年 12 月，它在吉隆坡推出 Atto 3 SUV，起售价 149,800 令吉。部分展厅由获委任的经销商集团经营，例如 BE Group 于 2022 年 11 月开出第一家比亚迪门店，2026 年 10 月开出第三家。这家总经销商现名 BYD Sime Motors，2025 年交车 14,407 辆，比 2024 年增长 68%；到 2026 年 10 月，它共有 45 个销售网点、33 个售后服务点和 16 个钣喷中心。",
      "en": "Sime Darby Motors signed a distributorship agreement with BYD in September 2022 and, as its official exclusive distributor in a RM500 million partnership, launched the Atto 3 SUV in Kuala Lumpur that December from RM149,800. Some showrooms are run by appointed dealer groups such as BE Group, which opened its first BYD outlet in November 2022 and its third in October 2026. The distributor, now BYD Sime Motors, delivered 14,407 cars in 2025, up 68% on 2024, and by October 2026 ran 45 sales outlets, 33 aftersales facilities and 16 body and paint centres.",
      "es": "Sime Darby Motors firmó un acuerdo de distribución con BYD en septiembre de 2022 y, como su distribuidor exclusivo oficial en una alianza de 500 millones de ringgit, lanzó el SUV Atto 3 en Kuala Lumpur en diciembre de ese año desde 149.800 ringgit. Algunas salas de exhibición las gestionan grupos concesionarios designados, como BE Group, que abrió su primer local de BYD en noviembre de 2022 y el tercero en octubre de 2026. El distribuidor, hoy BYD Sime Motors, entregó 14.407 vehículos en 2025, un 68% más que en 2024, y en octubre de 2026 tenía 45 puntos de venta, 33 centros de posventa y 16 talleres de carrocería y pintura."
    },
    "steps": [
      {
        "year": 2022,
        "text": {
          "zh": "Sime Darby Motors 与比亚迪签订经销协议，首批车型为 Atto 3 和 e6",
          "en": "Sime Darby Motors signs a distributorship agreement; Atto 3 and e6 confirmed as first models",
          "es": "Sime Darby Motors firma un acuerdo de distribución; el Atto 3 y el e6 se confirman como primeros modelos"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "Atto 3 在吉隆坡上市，起售价 149,800 令吉；首家展厅设在 TREC KL",
          "en": "Atto 3 launched in Kuala Lumpur from RM149,800; first showroom at TREC KL",
          "es": "Lanzamiento del Atto 3 en Kuala Lumpur desde 149.800 ringgit; primera sala de exhibición en TREC KL"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "全年交车 14,407 辆，比 2024 年增长 68%；连续第三年位居马来西亚电动车品牌首位",
          "en": "14,407 cars delivered, up 68% on 2024; top EV brand in Malaysia for a third year",
          "es": "14.407 vehículos entregados, un 68% más que en 2024; primera marca de vehículos eléctricos en Malasia por tercer año"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "网络达到 45 个销售网点、33 个售后服务点和 16 个钣喷中心（10 月）",
          "en": "Network reaches 45 sales outlets, 33 aftersales facilities and 16 body and paint centres (October)",
          "es": "La red llega a 45 puntos de venta, 33 centros de posventa y 16 talleres de carrocería y pintura (octubre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "14,407",
        "en": "14,407",
        "es": "14.407"
      },
      "label": {
        "zh": "2025 年在马来西亚交付的汽车，比 2024 年增长 68%",
        "en": "cars delivered in Malaysia in 2025, up 68% on 2024",
        "es": "vehículos entregados en Malasia en 2025, un 68% más que en 2024"
      },
      "asOf": "2025"
    },
    "hard": null,
    "lesson": {
      "zh": "独家经销商可以一并负责上市、展厅和售后：比亚迪的经销商 2022 年 9 月签约，同年 12 月推出首款车型，部分展厅交给经销商集团经营，到 2026 年 10 月建起 33 个售后服务点和 16 个钣喷中心。挑选合作方时，除了销售网点，也要问清售后网络由谁投资、由谁运营。",
      "en": "An exclusive distributor can handle launch, showrooms and after-sales together: BYD's distributor signed in September 2022, launched the first model that December, had dealer groups run some showrooms, and by October 2026 ran 33 aftersales facilities and 16 body and paint centres. When choosing a partner, ask who will invest in and run the after-sales network as well as the sales outlets.",
      "es": "Un distribuidor exclusivo puede encargarse a la vez del lanzamiento, las salas de exhibición y la posventa: el distribuidor de BYD firmó en septiembre de 2022, lanzó el primer modelo en diciembre de ese año, dejó algunas salas en manos de grupos concesionarios y en octubre de 2026 tenía 33 centros de posventa y 16 talleres de carrocería y pintura. Al elegir socio, conviene preguntar quién invertirá en la red de posventa y quién la gestionará, además de los puntos de venta."
    },
    "status": {
      "zh": "仍在运营并扩张：总经销商 BYD Sime Motors 经营 45 个销售网点、33 个售后服务点和 16 个钣喷中心（2026 年 10 月）。",
      "en": "Operating and expanding: distributor BYD Sime Motors runs 45 sales outlets, 33 aftersales facilities and 16 body and paint centres (October 2026).",
      "es": "En operación y en expansión: el distribuidor BYD Sime Motors gestiona 45 puntos de venta, 33 centros de posventa y 16 talleres de carrocería y pintura (octubre de 2026)."
    },
    "sources": [
      {
        "publisher": "Paul Tan's Automotive News",
        "title": "BYD officially coming to Malaysia with Sime Darby Motors as distributor – Atto 3 SUV, e6 MPV EVs first",
        "url": "https://paultan.org/2022/09/28/byd-officially-coming-to-malaysia-with-sime-darby-motors-as-distributor",
        "date": "2022-09-28"
      },
      {
        "publisher": "Malay Mail (via Yahoo News)",
        "title": "Sime Darby Motors launches BYD Atto 3 fully electric SUV in Malaysia",
        "url": "https://malaysia.news.yahoo.com/sime-darby-motors-launches-byd-070804909.html",
        "date": "2022-12-08"
      },
      {
        "publisher": "Paul Tan's Automotive News",
        "title": "BYD Sime Motors plans network expansion in 2026, opening flagship BYD Mansion outlet in Penang",
        "url": "https://paultan.org/2026/03/09/byd-sime-motors-plans-network-expansion-in-2026-opening-flagship-byd-mansion-outlet-in-penang/",
        "date": "2026-03-09"
      },
      {
        "publisher": "The Star",
        "title": "BYD Sime Motors expands Klang Valley network with new Rawang showroom",
        "url": "https://www.thestar.com.my/business/business-news/2026/10/20/byd-sime-motors-expands-klang-valley-network-with-new-rawang-showroom",
        "date": "2026-10-20"
      }
    ]
  },
  {
    "id": "chery-my",
    "company": "Chery",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "auto",
    "mode": "b2b",
    "size": "large",
    "year": 2005,
    "route": "subsidiary",
    "partner": "Inokom Corporation (Sime Darby) as contract assembler",
    "outcome": "growing",
    "title": {
      "zh": "首次进入仅售 137 辆，2023 年由子公司重返后售出 30,073 辆",
      "en": "An early distributor-led entry sold only 137 units; Chery returned in 2023 through its own subsidiary and had sold 30,073 cars by January 2026",
      "es": "Una primera etapa con distribuidor vendió solo 137 unidades; Chery volvió en 2023 con filial propia y en enero de 2026 sumaba 30.073 vehículos vendidos"
    },
    "story": {
      "zh": "奇瑞于 2005 年通过授权经销商 Chery Alado 首次进入马来西亚，这段业务止于 2017 年，总销量仅 137 辆。重返时，由奇瑞全资持有的子公司 Chery Corporate Malaysia 持有特许经营权。2023 年 5 月，奇瑞与 Sime Darby 合作，在吉打州居林的 Inokom 工厂组装汽车；同年 7 月推出 Omoda 和 Tiggo 车型。2024 年 6 月，奇瑞投资 1.25 亿令吉的沙阿南自有组装厂投产，年产能 35,000 辆，本地化率达到 57%。到 2026 年 1 月，奇瑞马来西亚有 59 家经销店，自 2023 年 7 月上市以来累计售出 30,073 辆。",
      "en": "Chery first came to Malaysia in 2005 through authorised distributor Chery Alado; that earlier operation, last active in 2017, struggled with overall sales of only 137 units. On its return a wholly owned subsidiary, Chery Corporate Malaysia, became franchise holder; Chery partnered with Sime Darby in May 2023 to assemble cars at the Inokom plant in Kulim, Kedah, launched the Omoda and Tiggo models in July 2023, and in June 2024 opened its own RM125 million assembly plant in Shah Alam, with capacity for 35,000 cars a year and 57% local content. By January 2026 Chery Malaysia had 59 dealerships and had sold 30,073 cars since the July 2023 launch.",
      "es": "Chery llegó a Malasia en 2005 a través del distribuidor autorizado Chery Alado; esa primera operación, activa por última vez en 2017, tuvo ventas totales de solo 137 unidades. A su regreso, una filial de propiedad total, Chery Corporate Malaysia, asumió la franquicia; en mayo de 2023 Chery se asoció con Sime Darby para ensamblar sus vehículos en la planta de Inokom en Kulim (Kedah), en julio de 2023 lanzó los modelos Omoda y Tiggo y en junio de 2024 abrió en Shah Alam su propia planta de ensamblaje, de 125 millones de ringgit, con capacidad para 35.000 vehículos al año y un 57% de contenido local. En enero de 2026 Chery Malaysia tenía 59 concesionarios y había vendido 30.073 vehículos desde el lanzamiento de julio de 2023."
    },
    "steps": [
      {
        "year": 2005,
        "text": {
          "zh": "通过授权经销商 Chery Alado 首次进入",
          "en": "First entry, through authorised distributor Chery Alado",
          "es": "Primera entrada, a través del distribuidor autorizado Chery Alado"
        }
      },
      {
        "year": 2017,
        "text": {
          "zh": "早期业务止于这一年，总销量仅 137 辆",
          "en": "Last year of the earlier operation, which had overall sales of only 137 units",
          "es": "Último año de la primera operación, que tuvo ventas totales de solo 137 unidades"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "由全资子公司持有特许经营权，重新进入；Inokom（Sime Darby）在居林组装；7 月推出 Omoda 和 Tiggo",
          "en": "Returns with its own franchise holder; Inokom (Sime Darby) assembles its cars in Kulim; Omoda and Tiggo launched in July",
          "es": "Regresa con su propia filial como titular de la franquicia; Inokom (Sime Darby) ensambla sus vehículos en Kulim; lanzamiento de Omoda y Tiggo en julio"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "投资 1.25 亿令吉的沙阿南自有工厂投产（年产能 35,000 辆，本地化率 57%）",
          "en": "Own RM125 million plant in Shah Alam opens (35,000 cars a year, 57% local content)",
          "es": "Abre su propia planta de 125 millones de ringgit en Shah Alam (35.000 vehículos al año, 57% de contenido local)"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "59 家经销店；2023 年 7 月以来售出 30,073 辆（1 月）",
          "en": "59 dealerships; 30,073 cars sold since July 2023 (January)",
          "es": "59 concesionarios; 30.073 vehículos vendidos desde julio de 2023 (enero)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "30,073",
        "en": "30,073",
        "es": "30.073"
      },
      "label": {
        "zh": "2023 年 7 月重新上市以来在马来西亚售出的汽车",
        "en": "cars sold in Malaysia since the July 2023 relaunch",
        "es": "vehículos vendidos en Malasia desde el relanzamiento de julio de 2023"
      },
      "asOf": "2026-01"
    },
    "hard": {
      "zh": "早期的马来西亚业务从 2005 年开始，通过授权经销商经营，止于 2017 年，总销量仅 137 辆。重返时，奇瑞设立全资本地子公司持有特许经营权，并在当地组装汽车：先委托 Inokom 代工，再转到自有的沙阿南工厂。",
      "en": "Its earlier Malaysian operation, which began in 2005 through an authorised distributor and was last active in 2017, struggled with overall sales of only 137 units. On its return Chery set up a wholly owned local franchise holder and assembled cars locally, first under contract at Inokom and then in its own Shah Alam plant.",
      "es": "Su primera operación en Malasia, iniciada en 2005 con un distribuidor autorizado y activa por última vez en 2017, tuvo ventas totales de solo 137 unidades. A su regreso, Chery creó una filial local de propiedad total como titular de la franquicia y ensambló vehículos en el país, primero por contrato en Inokom y después en su propia planta de Shah Alam."
    },
    "lesson": {
      "zh": "第一次进入成绩不好，可以换一种安排再来：奇瑞重返时由自己的全资子公司持有特许经营权。也可以先委托当地组装厂代工，再建自己的工厂；奇瑞从 2023 年 5 月委托 Inokom 组装，到 2024 年 6 月自有的沙阿南工厂投产，用了约一年。",
      "en": "A weak first entry can be followed by a second attempt on different terms: Chery came back with its own wholly owned franchise holder. A local contract assembler lets you start producing in the market before you build your own plant; Chery went from assembly at Inokom (May 2023) to its own Shah Alam plant (June 2024) in about a year.",
      "es": "Una primera entrada débil puede ir seguida de un segundo intento en otras condiciones: Chery volvió con su propia filial de propiedad total como titular de la franquicia. Un ensamblador local por contrato permite empezar a producir en el mercado antes de abrir una planta propia; Chery pasó del ensamblaje en Inokom (mayo de 2023) a su planta de Shah Alam (junio de 2024) en alrededor de un año."
    },
    "status": {
      "zh": "仍在运营：59 家经销店、54 个售后网点和 25 个钣喷网点（2026 年 1 月）。",
      "en": "Operating: 59 dealerships, 54 aftersales and 25 body and paint outlets (January 2026).",
      "es": "En operación: 59 concesionarios, 54 puntos de posventa y 25 talleres de carrocería y pintura (enero de 2026)."
    },
    "sources": [
      {
        "publisher": "Sime Darby Berhad",
        "title": "Chery Automobile Partners with Sime Darby for Local Assembly in Malaysia",
        "url": "https://www.sime.com/media/news-release/2023/05/chery-automobile-partners-with-sime-darby-for-local-assembly-in-malaysia/",
        "date": "2023-05-03"
      },
      {
        "publisher": "MIDA (Malaysian Investment Development Authority), citing New Straits Times",
        "title": "Chery embarks on ambitious plan",
        "url": "https://www.mida.gov.my/mida-news/chery-embarks-on-ambitious-plan/",
        "date": "2024-07-29"
      },
      {
        "publisher": "Paul Tan's Automotive News",
        "title": "Chery Malaysia has 59 dealerships in its network – 54 aftersales, 25 B&P outlets; Gen 4 design in 2026",
        "url": "https://paultan.org/2026/01/30/chery-malaysia-has-59-dealerships-in-its-network/",
        "date": "2026-01-30"
      }
    ]
  },
  {
    "id": "neta-my",
    "company": "Neta",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "auto",
    "mode": "b2b",
    "size": "mid",
    "year": 2023,
    "route": "distributor",
    "partner": "Intro Synergy (subsidiary of GoAuto Group)",
    "outcome": "mixed",
    "title": {
      "zh": "2023 年经 Intro Synergy 进入，母公司重组后改为直销并收缩",
      "en": "Entered in 2023 through distributor Intro Synergy; after the parent's restructuring it shrank and switched to direct sales",
      "es": "Entró en 2023 con el distribuidor Intro Synergy; tras la reestructuración de la matriz se redujo y pasó a la venta directa"
    },
    "story": {
      "zh": "2023 年 4 月，哪吒汽车委任 GoAuto Group 的全资子公司 Intro Synergy 为马来西亚总经销商，为期五年，双方计划投入约 3 亿令吉，用于组装、销售和售后。哪吒 V 于 2023 年 10 月以整车进口方式正式上市，售价 10 万令吉，是当时马来西亚最便宜的电动车，并计划在 2024 年底前于森美兰州本地组装。2025 年 6 月，总经销商以原厂财务重组为由，改用直销取代经销商网络，并承诺零配件无法供应时回购车辆；母公司合众新能源自当月起进入破产程序。同年 8 月，公司关闭 Glenmarie 设施并搬迁服务中心，表示仍在运营。",
      "en": "In April 2023 Neta appointed Intro Synergy, a wholly owned subsidiary of GoAuto Group, as its distributor in Malaysia for five years, with about RM300 million planned for assembly, sales and after-sales. The Neta V launched in October 2023 as a fully imported car at RM100,000, then the cheapest EV on sale in Malaysia, with local assembly in Negeri Sembilan planned by the end of 2024. In June 2025, citing its principal's financial restructuring, the distributor replaced its dealer network with direct sales and promised to buy back cars if spare parts became unavailable; parent Hozon has been in bankruptcy proceedings since that month. In August 2025 it closed its Glenmarie facility and relocated its service centre, saying it was still operating.",
      "es": "En abril de 2023 Neta nombró a Intro Synergy, filial de propiedad total de GoAuto Group, su distribuidor en Malasia por cinco años, con unos 300 millones de ringgit previstos para ensamblaje, ventas y posventa. El Neta V se lanzó en octubre de 2023 como vehículo importado a 100.000 ringgit, entonces el eléctrico más barato a la venta en Malasia, con ensamblaje local en Negeri Sembilan previsto para finales de 2024. En junio de 2025, alegando la reestructuración financiera de la marca matriz, el distribuidor sustituyó su red de concesionarios por la venta directa y prometió recomprar los vehículos si faltaban repuestos; la matriz Hozon está en proceso de quiebra desde ese mes. En agosto de 2025 cerró sus instalaciones de Glenmarie y trasladó su centro de servicio, y afirmó que seguía operando."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "委任 Intro Synergy（GoAuto Group 旗下）为五年期总经销商，计划投资约 3 亿令吉",
          "en": "Intro Synergy (GoAuto Group) appointed five-year distributor; about RM300 million investment planned",
          "es": "Intro Synergy (GoAuto Group) nombrado distribuidor por cinco años; inversión prevista de unos 300 millones de ringgit"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "哪吒 V 以进口车上市，售价 10 万令吉；计划 2024 年底前本地组装",
          "en": "Neta V launched as an imported car at RM100,000; local assembly planned by end-2024",
          "es": "Lanzamiento del Neta V como vehículo importado a 100.000 ringgit; ensamblaje local previsto para finales de 2024"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "母公司合众新能源自 6 月起进入破产程序；总经销商改用直销取代经销商，并承诺零配件断供时回购车辆",
          "en": "Parent Hozon in bankruptcy proceedings from June; distributor replaces dealers with direct sales and promises buybacks if spare parts run out",
          "es": "La matriz Hozon, en proceso de quiebra desde junio; el distribuidor sustituye a los concesionarios por venta directa y promete recompras si faltan repuestos"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "关闭 Glenmarie 设施，搬迁服务中心（8 月）",
          "en": "Glenmarie facility closed and service centre relocated (August)",
          "es": "Cierre de las instalaciones de Glenmarie y traslado del centro de servicio (agosto)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "10 万令吉",
        "en": "RM100,000",
        "es": "100.000 ringgit"
      },
      "label": {
        "zh": "哪吒 V 上市售价，当时是马来西亚最便宜的电动车",
        "en": "launch price of the Neta V, then the cheapest EV on sale in Malaysia",
        "es": "precio de lanzamiento del Neta V, entonces el eléctrico más barato a la venta en Malasia"
      },
      "asOf": "2023-10"
    },
    "hard": {
      "zh": "马来西亚业务取决于母公司的状况：2025 年，总经销商以合众新能源财务重组为由，放弃经销商网络、改为直销，关闭 Glenmarie 设施，并承诺零配件断供时回购车辆。",
      "en": "The Malaysian business depended on the parent: citing Hozon's financial restructuring in 2025, the distributor dropped its dealer network, moved to direct sales, closed its Glenmarie facility and promised buybacks if parts ran out.",
      "es": "El negocio en Malasia dependía de la matriz: en 2025, alegando la reestructuración financiera de Hozon, el distribuidor abandonó su red de concesionarios, pasó a la venta directa, cerró sus instalaciones de Glenmarie y prometió recompras si faltaban repuestos."
    },
    "lesson": {
      "zh": "通过经销商销售耐用品，要事先和对方约定零配件和售后如何长期保障，包括原厂自身出问题时怎么办。哪吒的马来西亚总经销商在原厂重组后改为直销，并承诺零配件断供就回购车辆。",
      "en": "If you sell durable goods through a distributor, agree up front how spare parts and after-sales will be supplied for years, including if your own company runs into trouble. After its principal's restructuring, Neta's Malaysian distributor switched to direct sales and promised to buy back cars if parts ran out.",
      "es": "Si vende bienes duraderos a través de un distribuidor, acuerde desde el inicio cómo se garantizarán los repuestos y la posventa durante años, también si su propia empresa atraviesa dificultades. Tras la reestructuración de la marca matriz, el distribuidor de Neta en Malasia pasó a la venta directa y prometió recomprar los vehículos si faltaban repuestos."
    },
    "status": {
      "zh": "截至 2025 年 8 月以收缩、重组后的形式运营（直销，服务中心已搬迁）；之后的情况未核实。",
      "en": "Operating in reduced, restructured form as of August 2025 (direct sales, relocated service centre); no later update was checked.",
      "es": "En operación de forma reducida y reestructurada a agosto de 2025 (venta directa, centro de servicio trasladado); no se verificó información posterior."
    },
    "sources": [
      {
        "publisher": "Zigwheels Malaysia",
        "title": "Neta set to launch first EV in Malaysia next month; partners with Intro Synergy",
        "url": "https://zigwheels.my/car-news/neta-set-to-launch-first-ev-in-malaysia-next-month-partners-with-intro-synergy?amp=1",
        "date": "2023-04-21"
      },
      {
        "publisher": "Paul Tan's Automotive News",
        "title": "2023 Neta V launched in Malaysia – 95 PS, 160 Nm, 380 km EV range; from RM100k; cheapest EV in Malaysia",
        "url": "https://paultan.org/2023/10/25/2023-neta-v-officially-launched-in-malaysia/",
        "date": "2023-10-25"
      },
      {
        "publisher": "Paul Tan's Automotive News",
        "title": "Neta restructuring operations in Malaysia – aftersales to continue, direct sales to replace dealer network",
        "url": "https://paultan.org/2025/06/06/neta-restructuring-operations-in-malaysia-aftersales-to-continue-direct-sales-to-replace-dealer-network/",
        "date": "2025-06-06"
      },
      {
        "publisher": "Paul Tan's Automotive News",
        "title": "Neta Malaysia closes Glenmarie facility and relocates service centre in restructuring, but still up and running",
        "url": "https://paultan.org/2025/08/21/neta-malaysia-closes-glenmarie-facility-and-relocates-service-centre-in-restructuring-but-still-up-and-running/",
        "date": "2025-08-21"
      }
    ]
  },
  {
    "id": "mixue-my",
    "company": "Mixue",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 2022,
    "route": "franchise",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "2022 年进入，门店超过 700 家，2025 年 12 月有 100 多家获清真认证",
      "en": "Entered in 2022 and passed 700 outlets; more than 100 received halal certification in December 2025",
      "es": "Entró en 2022 y superó los 700 locales; más de 100 obtuvieron la certificación halal en diciembre de 2025"
    },
    "story": {
      "zh": "蜜雪冰城于 2022 年正式进入马来西亚，2025 年门店超过 700 家。它与本地加盟伙伴合作：截至 2026 年 2 月，当地门店店主超过 300 名，93.19% 的加盟合作伙伴是马来西亚人，本地员工约 2,900 人。公司建立了覆盖从原料采购到门店操作的清真保证体系，2025 年 12 月，分布在十个州和直辖区的 100 多家门店获得 JAKIM 清真认证，并计划扩大认证范围。2026 年 9 月，蜜雪冰城马来西亚表示经营重点由快速扩张转向产品质量、安全和门店运营，加大对冷链物流和加盟商培训的投入。",
      "en": "Mixue officially entered Malaysia in 2022 and passed 700 outlets in 2025. It works with local franchise partners: as of February 2026 it had more than 300 local store owners, 93.19% of its franchise partners were Malaysian and it employed about 2,900 people locally. It set up a Halal Assurance System covering everything from buying raw materials to outlet procedures, and in December 2025 more than 100 outlets across ten states and territories received JAKIM halal certification, with more planned. In September 2026 Mixue Malaysia said it was shifting its focus from rapid expansion to product quality, safety and store operations, with more investment in cold-chain logistics and franchisee training.",
      "es": "Mixue entró oficialmente en Malasia en 2022 y superó los 700 locales en 2025. Trabaja con socios franquiciados locales: en febrero de 2026 tenía más de 300 propietarios de tiendas locales, el 93,19% de sus socios franquiciados eran malasios y empleaba a unas 2.900 personas en el país. Creó un Sistema de Garantía Halal que abarca desde la compra de materias primas hasta los procedimientos de cada local, y en diciembre de 2025 más de 100 locales en diez estados y territorios obtuvieron la certificación halal de JAKIM, con más previstos. En septiembre de 2026 Mixue Malaysia anunció que pasaba de la expansión rápida a priorizar la calidad del producto, la seguridad y la operación de las tiendas, con más inversión en logística de cadena de frío y formación de franquiciados."
    },
    "steps": [
      {
        "year": 2022,
        "text": {
          "zh": "正式进入马来西亚",
          "en": "Officially enters Malaysia",
          "es": "Entrada oficial en Malasia"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "门店超过 700 家；12 月有 100 多家门店获得 JAKIM 清真认证",
          "en": "Passes 700 outlets; more than 100 receive JAKIM halal certification in December",
          "es": "Supera los 700 locales; más de 100 obtienen la certificación halal de JAKIM en diciembre"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "本地店主超过 300 名，本地员工约 2,900 人（2 月）；重点由扩张转向质量（9 月）",
          "en": "300+ local store owners and about 2,900 local staff (February); focus shifts from expansion to quality (September)",
          "es": "Más de 300 propietarios locales y unos 2.900 empleados en el país (febrero); el foco pasa de la expansión a la calidad (septiembre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "700+",
        "en": "700+",
        "es": "700+"
      },
      "label": {
        "zh": "马来西亚门店数",
        "en": "outlets in Malaysia",
        "es": "locales en Malasia"
      },
      "asOf": "2025"
    },
    "hard": {
      "zh": "清真合规要专门建立：蜜雪冰城设立了覆盖从原料采购到门店操作的清真保证体系，其 JAKIM 认证涵盖所用的全部原料。到 2025 年 12 月，700 多家门店中获得认证的有 100 多家。",
      "en": "Halal compliance had to be built: Mixue set up a Halal Assurance System covering everything from buying raw materials to outlet procedures, and its JAKIM certification covers all ingredients used. By December 2025 more than 100 of its 700+ outlets were certified.",
      "es": "El cumplimiento halal tuvo que construirse: Mixue creó un Sistema de Garantía Halal que abarca desde la compra de materias primas hasta los procedimientos de cada local, y su certificación de JAKIM cubre todos los ingredientes utilizados. En diciembre de 2025 más de 100 de sus más de 700 locales estaban certificados."
    },
    "lesson": {
      "zh": "在马来西亚卖食品饮料，最好在扩张之前就规划清真认证：蜜雪冰城为此建立了从原料采购到门店操作的整套体系，到 2025 年 12 月也只有部分门店完成认证。加盟商培训和冷链物流同样要尽早列入预算，这是蜜雪冰城 2026 年提出的重点。",
      "en": "If you sell food or drink in Malaysia, plan halal certification before you scale: Mixue built a system covering everything from raw-material purchasing to outlet procedures, and by December 2025 only part of its network was certified. Budget early for franchisee training and cold-chain logistics as well, which Mixue named as priorities in 2026.",
      "es": "Si vende alimentos o bebidas en Malasia, planifique la certificación halal antes de crecer: Mixue creó un sistema que va desde la compra de materias primas hasta los procedimientos de cada local, y en diciembre de 2025 solo una parte de su red estaba certificada. Conviene presupuestar pronto la formación de franquiciados y la logística de frío, que Mixue señaló como prioridades en 2026."
    },
    "status": {
      "zh": "仍在运营：门店 700 多家（2025 年），100 多家获 JAKIM 清真认证（2025 年 12 月），本地加盟店主 300 多名（2026 年 2 月）；2026 年 9 月起重点由扩张转向质量。",
      "en": "Operating: 700+ outlets (2025), 100+ JAKIM halal-certified (December 2025), 300+ local franchise store owners (February 2026); focus shifted from expansion to quality (September 2026).",
      "es": "En operación: más de 700 locales (2025), más de 100 con certificación halal de JAKIM (diciembre de 2025) y más de 300 propietarios franquiciados locales (febrero de 2026); el foco pasó de la expansión a la calidad (septiembre de 2026)."
    },
    "sources": [
      {
        "publisher": "Free Malaysia Today",
        "title": "MIXUE Malaysia secures halal certification for over 100 outlets",
        "url": "https://www.freemalaysiatoday.com/category/leisure/2025/12/11/mixue-malaysia-secures-halal-certification-for-over-100-outlets",
        "date": "2025-12-11"
      },
      {
        "publisher": "The Vibes",
        "title": "Mixue Malaysia shifts focus from rapid expansion to quality",
        "url": "https://www.thevibes.com/articles/lifestyles/127074/mixue-malaysia-shifts-focus-from-rapid-expansion-to-quality",
        "date": "2026-09-08"
      }
    ]
  },
  {
    "id": "chagee-my",
    "company": "Chagee",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 2019,
    "route": "other",
    "partner": "Magma (listed Malaysian hotel and resort group), strategic partner from May 2025",
    "outcome": "growing",
    "title": {
      "zh": "创立两年后进入马来西亚，2025 年门店达 196 家，为其最大海外市场",
      "en": "Opened in Kuala Lumpur in 2019, two years after its founding, and had 196 stores by September 2025; Malaysia is its largest overseas market",
      "es": "Abrió en Kuala Lumpur en 2019, dos años después de su fundación, y en septiembre de 2025 tenía 196 tiendas; Malasia es su mayor mercado en el extranjero"
    },
    "story": {
      "zh": "霸王茶姬 2017 年创立于云南，2019 年进入马来西亚，以吉隆坡作为拓展东南亚市场的起点；2023 年 3 月在马来西亚有 50 家门店，2024 年 5 月达到 100 家。2025 年 5 月，它与马来西亚上市酒店及度假村集团 Magma 建立战略合作，扩展门店网络；截至 2025 年 9 月 30 日，马来西亚门店达 196 家，是其最大的海外市场，海外门店共 262 家。它在本地化上也做了调整：2025 年 8 月与马来西亚国家纺织博物馆合作，推出设计取材于传统 telepuk 织物的奶茶；2025 年 12 月成为马来西亚首个获卫生部“健康餐饮计划”认证的现制茶饮品牌。",
      "en": "Chagee, founded in Yunnan in 2017, entered Malaysia in 2019 with Kuala Lumpur as its way into Southeast Asia, and had 50 Malaysian stores by March 2023 and 100 by May 2024. In May 2025 it formed a strategic partnership with Magma, a listed Malaysian hotel and resort group, to build out its store network, and at 30 September 2025 it had 196 stores in Malaysia, its largest overseas market, out of 262 overseas. It adapted locally with a milk tea whose design drew on the traditional telepuk textile, made with Malaysia's National Textile Museum in August 2025, and in December 2025 became the first freshly made tea brand in Malaysia certified under the health ministry's Healthier Dining Programme.",
      "es": "Chagee, fundada en Yunnan en 2017, entró en Malasia en 2019 con Kuala Lumpur como puerta al Sudeste Asiático, y tenía 50 tiendas en el país en marzo de 2023 y 100 en mayo de 2024. En mayo de 2025 firmó una alianza estratégica con Magma, grupo malasio de hoteles y resorts que cotiza en bolsa, para ampliar su red de tiendas, y al 30 de septiembre de 2025 tenía 196 tiendas en Malasia, su mayor mercado en el extranjero, de 262 fuera de su país. Se adaptó al mercado con un té con leche cuyo diseño se inspira en el tejido tradicional telepuk, creado con el Museo Nacional Textil de Malasia en agosto de 2025, y en diciembre de 2025 fue la primera marca de té recién preparado en Malasia certificada en el Programa de Comidas más Saludables del Ministerio de Salud."
    },
    "steps": [
      {
        "year": 2019,
        "text": {
          "zh": "在吉隆坡开店，拓展东南亚市场",
          "en": "Opens in Kuala Lumpur to expand into Southeast Asia",
          "es": "Abre en Kuala Lumpur para expandirse al Sudeste Asiático"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "马来西亚门店 50 家（3 月）",
          "en": "50 stores in Malaysia (March)",
          "es": "50 tiendas en Malasia (marzo)"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "马来西亚门店达到 100 家（5 月）",
          "en": "100 stores in Malaysia (May)",
          "es": "100 tiendas en Malasia (mayo)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "与 Magma 建立战略合作（5 月）；9 月 30 日门店 196 家",
          "en": "Strategic partnership with Magma (May); 196 stores at 30 September",
          "es": "Alianza estratégica con Magma (mayo); 196 tiendas al 30 de septiembre"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "成为首个获“健康餐饮计划”认证的现制茶饮品牌（12 月）",
          "en": "First freshly made tea brand certified under the Healthier Dining Programme (December)",
          "es": "Primera marca de té recién preparado certificada en el Programa de Comidas más Saludables (diciembre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "196",
        "en": "196",
        "es": "196"
      },
      "label": {
        "zh": "马来西亚门店数（海外共 262 家）",
        "en": "stores in Malaysia, out of 262 overseas",
        "es": "tiendas en Malasia, de 262 en el extranjero"
      },
      "asOf": "2025-09"
    },
    "hard": {
      "zh": "为适应本地需求，它与国家纺织博物馆合作推出取材于马来西亚 telepuk 织物的奶茶（2025 年 8 月），并取得卫生部“健康餐饮计划”认证，该计划要求饮品每 100 毫升含糖不超过 5 克（2025 年 12 月）。",
      "en": "Adapted to local expectations with a milk tea inspired by the Malaysian telepuk textile, made with the National Textile Museum (August 2025), and with certification under the health ministry's Healthier Dining Programme, which caps drinks at 5 g of sugar per 100 ml (December 2025).",
      "es": "Se adaptó a las expectativas locales con un té con leche inspirado en el tejido malasio telepuk, creado con el Museo Nacional Textil (agosto de 2025), y con la certificación del Programa de Comidas más Saludables del Ministerio de Salud, que limita las bebidas a 5 g de azúcar por cada 100 ml (diciembre de 2025)."
    },
    "lesson": {
      "zh": "成立不久的品牌也可以进入马来西亚：霸王茶姬在吉隆坡开店时成立约两年，后来马来西亚成为它最大的海外市场。融入本地元素的产品设计，以及“健康餐饮计划”这类官方健康认证（每 100 毫升含糖不超过 5 克），是饮品品牌适应当地的具体做法。",
      "en": "A young brand can go to Malaysia early: Chagee was about two years old when it opened in Kuala Lumpur, and Malaysia became its largest overseas market. Local design touches and official health certifications, such as the Healthier Dining Programme's limit of 5 g of sugar per 100 ml, are concrete ways for a drinks brand to adapt.",
      "es": "Una marca joven puede llegar pronto a Malasia: Chagee tenía unos dos años cuando abrió en Kuala Lumpur, y Malasia pasó a ser su mayor mercado en el extranjero. Los guiños de diseño local y las certificaciones sanitarias oficiales, como el límite de 5 g de azúcar por cada 100 ml del Programa de Comidas más Saludables, son formas concretas de adaptarse para una marca de bebidas."
    },
    "status": {
      "zh": "仍在运营：截至 2025 年 9 月 30 日在马来西亚有 196 家门店，马来西亚是其最大海外市场。",
      "en": "Operating: 196 stores in Malaysia at 30 September 2025; Malaysia is its largest overseas market.",
      "es": "En operación: 196 tiendas en Malasia al 30 de septiembre de 2025; Malasia es su mayor mercado en el extranjero."
    },
    "sources": [
      {
        "publisher": "China Daily",
        "title": "Tea brands widen their reach, placing Southeast Asia high on the agenda",
        "url": "https://www.chinadaily.com.cn/a/202303/16/WS64126e63a31057c47ebb4c42.html",
        "date": "2023-03-16"
      },
      {
        "publisher": "TMTPost (钛媒体)",
        "title": "霸王茶姬马来西亚迎200店里程碑,北美市场再落一子",
        "url": "https://www.tmtpost.com/7698662.html",
        "date": "2025-09-18"
      },
      {
        "publisher": "KrASIA",
        "title": "Chagee looks to regain momentum as post-IPO cooldown deepens in Q3",
        "url": "https://kr-asia.com/chagee-looks-to-regain-momentum-as-post-ipo-cooldown-deepens-in-q3",
        "date": "2025-12-09"
      },
      {
        "publisher": "The Star (China Daily/ANN)",
        "title": "Tea brands push fresh brews toward stronger global presence",
        "url": "https://www.thestar.com.my/business/business-news/2026/03/16/tea-brands-push-fresh-brews-toward-stronger-global-presence",
        "date": "2026-03-16"
      }
    ]
  },
  {
    "id": "pop-mart-my",
    "company": "Pop Mart",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "other",
    "mode": "b2c",
    "size": "large",
    "year": 2021,
    "route": "own-stores",
    "partner": null,
    "outcome": "growing",
    "title": {
      "zh": "先经电商平台销售，2023 年在吉隆坡开首店，2026 年 5 月有 9 家商场门店",
      "en": "Sold online first, opened its first store in Kuala Lumpur in 2023 and had nine mall stores in Malaysia by May 2026",
      "es": "Vendió primero por internet, abrió su primera tienda en Kuala Lumpur en 2023 y en mayo de 2026 tenía nueve tiendas en centros comerciales de Malasia"
    },
    "story": {
      "zh": "泡泡玛特最初通过电商平台进入马来西亚，大约两年后才开设实体店。2023 年 5 月，首家门店在吉隆坡 Pavilion 商场五楼开业，面积 146 平方米，公司当时称马来西亚是区域内仅次于新加坡的第二大市场。2025 年 4 月，它在 The Exchange TRX 开店，到 2026 年 5 月在马来西亚商场共有 9 家门店。",
      "en": "Pop Mart first sold into Malaysia through an e-commerce platform, about two years before it opened a physical store. Its first store, 146 sqm on the fifth floor of Pavilion Kuala Lumpur, opened in May 2023, when the company described Malaysia as the region's second-largest market after Singapore. It opened a store at The Exchange TRX in April 2025 and had nine mall stores in Malaysia by May 2026.",
      "es": "Pop Mart vendió primero en Malasia a través de una plataforma de comercio electrónico, unos dos años antes de abrir una tienda física. Su primera tienda, de 146 m² en el quinto piso de Pavilion Kuala Lumpur, abrió en mayo de 2023, cuando la empresa describió a Malasia como el segundo mercado de la región después de Singapur. En abril de 2025 abrió una tienda en The Exchange TRX y en mayo de 2026 tenía nueve tiendas en centros comerciales de Malasia."
    },
    "steps": [
      {
        "year": 2021,
        "text": {
          "zh": "通过电商平台进入马来西亚，比首家门店早约两年",
          "en": "Sells into Malaysia through an e-commerce platform, about two years before its first store",
          "es": "Vende en Malasia a través de una plataforma de comercio electrónico, unos dos años antes de su primera tienda"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "首家门店在吉隆坡 Pavilion 开业（146 平方米，5 月）",
          "en": "First store opens at Pavilion Kuala Lumpur (146 sqm, May)",
          "es": "Abre su primera tienda en Pavilion Kuala Lumpur (146 m², mayo)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "The Exchange TRX 门店开业（4 月）",
          "en": "Store at The Exchange TRX opens (April)",
          "es": "Abre la tienda de The Exchange TRX (abril)"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "马来西亚商场门店共 9 家（5 月）",
          "en": "Nine stores in Malaysian shopping malls (May)",
          "es": "Nueve tiendas en centros comerciales de Malasia (mayo)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "9",
        "en": "9",
        "es": "9"
      },
      "label": {
        "zh": "马来西亚商场门店数",
        "en": "stores in Malaysian shopping malls",
        "es": "tiendas en centros comerciales de Malasia"
      },
      "asOf": "2026-05"
    },
    "hard": null,
    "lesson": {
      "zh": "先在电商平台销售，可以在承担门店租金之前看清需求：泡泡玛特在线上卖了大约两年才开出第一家商场店，开店时公司称马来西亚已是区域内仅次于新加坡的第二大市场；此后三年，门店增至 9 家。",
      "en": "Selling through an e-commerce platform first lets you gauge demand before you pay for shop space: Pop Mart sold online for about two years before opening its first mall store, when it already called Malaysia the region's second-largest market after Singapore; three years later it had nine stores.",
      "es": "Vender primero en una plataforma de comercio electrónico permite medir la demanda antes de pagar un local: Pop Mart vendió en línea unos dos años antes de abrir su primera tienda en un centro comercial, cuando ya describía a Malasia como el segundo mercado de la región después de Singapur; tres años después tenía nueve tiendas."
    },
    "status": {
      "zh": "仍在运营：在马来西亚商场有 9 家门店（2026 年 5 月）。",
      "en": "Operating: nine stores in Malaysian shopping malls (May 2026).",
      "es": "En operación: nueve tiendas en centros comerciales de Malasia (mayo de 2026)."
    },
    "sources": [
      {
        "publisher": "Inside Retail Asia",
        "title": "Pop Mart opens its first physical store in Malaysia",
        "url": "https://insideretail.asia/2023/05/23/pop-mart-opens-its-first-physical-store-in-malaysia/",
        "date": "2023-05-23"
      },
      {
        "publisher": "Marketing-Interactive",
        "title": "Is Malaysia becoming Pop Mart's next big playground for character IP?",
        "url": "https://www.marketing-interactive.com/is-malaysia-becoming-pop-mart-s-next-big-playground-for-character-ip",
        "date": "2026-05-18"
      }
    ]
  },
  {
    "id": "chiq-my",
    "company": "CHiQ",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "electronics",
    "mode": "b2b",
    "size": "large",
    "year": 2022,
    "route": "distributor",
    "partner": "TP Audio Sdn Bhd (TPA)",
    "outcome": "steady",
    "title": {
      "zh": "先在电商平台销售，2023 年起经总经销商 TPA 进入 150 多家门店",
      "en": "Sold on marketplaces first, then from 2023 reached more than 150 stores through general distributor TPA",
      "es": "Vendió primero en plataformas en línea y desde 2023 llegó a más de 150 tiendas con el distribuidor general TPA"
    },
    "story": {
      "zh": "长虹旗下的家电和电视品牌 CHiQ 于 2022 年进入马来西亚，先在 Shopee、Lazada 和 TikTok 上销售。2023 年，它委任 TP Audio Sdn Bhd（TPA）为马来西亚总经销商，进入实体零售；到 2023 年 12 月，其空调、双门冰柜、洗衣机和智能电视已进入 150 多家门店，经销商超过 100 家，公司称销售收入比 2022 年增长 400% 以上。2024 年 1 月在八打灵再也举行的经销商大会有 260 家合作伙伴参加。",
      "en": "CHiQ, an appliance and TV brand whose parent company is China's Changhong, entered Malaysia in 2022 by selling online through Shopee, Lazada and TikTok. In 2023 it appointed TP Audio Sdn Bhd (TPA) as general distributor and moved into physical retail; by December 2023 its air conditioners, double-door freezers, washing machines and smart TVs were in more than 150 stores through more than 100 dealers, and the company reported sales revenue up more than 400% on 2022. Its January 2024 dealer conference in Petaling Jaya drew 260 partners.",
      "es": "CHiQ, marca de electrodomésticos y televisores cuya matriz es la china Changhong, entró en Malasia en 2022 vendiendo en línea a través de Shopee, Lazada y TikTok. En 2023 nombró a TP Audio Sdn Bhd (TPA) distribuidor general y pasó al comercio físico; en diciembre de 2023 sus aires acondicionados, congeladores de dos puertas, lavadoras y televisores inteligentes estaban en más de 150 tiendas a través de más de 100 revendedores, y la empresa informó un aumento de las ventas de más del 400% frente a 2022. Su conferencia de revendedores de enero de 2024 en Petaling Jaya reunió a 260 socios."
    },
    "steps": [
      {
        "year": 2022,
        "text": {
          "zh": "通过 Shopee、Lazada 和 TikTok 在线上进入马来西亚",
          "en": "Enters Malaysia online via Shopee, Lazada and TikTok",
          "es": "Entra en Malasia en línea a través de Shopee, Lazada y TikTok"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "TPA 成为总经销商，进入实体零售；12 月时覆盖 150 多家门店、100 多家经销商",
          "en": "TPA becomes general distributor; move into physical retail; 150+ stores and 100+ dealers by December",
          "es": "TPA pasa a ser distribuidor general; paso al comercio físico; más de 150 tiendas y más de 100 revendedores en diciembre"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "在八打灵再也举行经销商大会，260 家合作伙伴参加（1 月）",
          "en": "Dealer conference in Petaling Jaya with 260 partners (January)",
          "es": "Conferencia de revendedores en Petaling Jaya con 260 socios (enero)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "150+",
        "en": "150+",
        "es": "150+"
      },
      "label": {
        "zh": "销售 CHiQ 产品的零售门店，通过 100 多家经销商（公司自报）",
        "en": "retail stores carrying CHiQ, through 100+ dealers (company-reported)",
        "es": "tiendas que venden CHiQ, a través de más de 100 revendedores (datos de la empresa)"
      },
      "asOf": "2023-12"
    },
    "hard": {
      "zh": "起初只在电商平台销售，2023 年通过委任本地总经销商、发展经销商网络进入实体零售。",
      "en": "It started online-only on marketplaces, then in 2023 moved into physical retail by appointing a local general distributor and building a dealer network.",
      "es": "Empezó solo en línea, en plataformas de comercio electrónico, y en 2023 pasó al comercio físico nombrando a un distribuidor general local y creando una red de revendedores."
    },
    "lesson": {
      "zh": "先在 Shopee、Lazada 和 TikTok 上销售，可以在找经销商之前看清有没有需求。CHiQ 随后依靠一家总经销商，到 2023 年底进入 150 多家门店，经销商超过 100 家。",
      "en": "Selling on Shopee, Lazada and TikTok first can show whether there is demand before you look for a distributor. CHiQ then used one general distributor to reach more than 150 stores through more than 100 dealers by the end of 2023.",
      "es": "Vender primero en Shopee, Lazada y TikTok puede mostrar si hay demanda antes de buscar un distribuidor. CHiQ se apoyó después en un único distribuidor general para llegar a más de 150 tiendas con más de 100 revendedores a finales de 2023."
    },
    "status": {
      "zh": "仍在运营；找到的最新马来西亚数据是 150 多家零售门店和 100 多家经销商（2023 年 12 月，公司自报）。",
      "en": "Operating; the latest Malaysia figures found are 150+ retail stores and 100+ dealers (December 2023, company-reported).",
      "es": "En operación; los datos más recientes encontrados para Malasia son más de 150 tiendas y más de 100 revendedores (diciembre de 2023, según la empresa)."
    },
    "sources": [
      {
        "publisher": "PR Newswire (CHiQ press release)",
        "title": "CHiQ Electric (Malaysia) and TPA Host 2024 Spring Dealer Conference",
        "url": "https://prnewswire.com/apac/news-releases/chiq-electric-malaysia-and-tpa-host-2024-spring-dealer-conference-302038144.html",
        "date": "2024-01-18"
      },
      {
        "publisher": "PR Newswire (CHiQ press release)",
        "title": "CHiQ pada IFA 2026: daripada pengembangan global kepada penglibatan tempatan lebih mendalam",
        "url": "https://www.prnewswire.com/apac/news-releases/chiq-pada-ifa-2026-daripada-pengembangan-global-kepada-penglibatan-tempatan-lebih-mendalam-302870679.html",
        "date": "2026-09-05"
      }
    ]
  },
  {
    "id": "samyou-my",
    "company": "Samyou",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "hq": {
      "city": "zhuhai",
      "source": "https://www.mida.gov.my/mida-news/zhuhai-samyou-to-open-first-overseas-plant-in-malaysia-with-local-firm-fiamma/"
    },
    "market": "my",
    "category": "home",
    "mode": "b2b",
    "size": "sme",
    "year": 2025,
    "route": "jv",
    "partner": "Fiamma Holdings Bhd (Chin Hin Group)",
    "outcome": "steady",
    "title": {
      "zh": "与 Fiamma 合资分销 VINO 空调，2025 年 7 月起运营",
      "en": "A VINO air-conditioner distribution joint venture with listed Malaysian partner Fiamma Holdings has operated since July 2025",
      "es": "Una empresa conjunta con la malasia cotizada Fiamma Holdings distribuye aires acondicionados VINO desde julio de 2025"
    },
    "story": {
      "zh": "2024 年 9 月，Samyou 宣布与马来西亚上市公司 Fiamma Holdings 合作，计划在马来西亚设立空调工厂，并把 Samyou 的 VINO 品牌纳入 Fiamma 的产品线；Fiamma 从事消费电子业务 40 多年，有 2,000 多个分销触点，工厂目标在 2025 年年中投产，将是 Samyou 在中国以外的第一家工厂。2025 年 7 月开始运营的是 VINO 品牌的分销合资公司：Fiamma 负责渠道开发、安装工培训、售后和工程项目，Samyou 负责工程技术、产品开发和制造。2026 年 9 月，Samyou 和 VINO 在吉隆坡 Engineer and Marvex 2026 展会上展出住宅和商用制冷产品。",
      "en": "In September 2024 Samyou announced a partnership with Fiamma Holdings, a listed Malaysian company with more than 40 years in consumer electronics and over 2,000 distribution touchpoints, to set up an air-conditioner facility in Malaysia, targeted for mid-2025 and to be Samyou's first outside China, and to add Samyou's VINO brand to Fiamma's range. What began operating in July 2025 was a distribution joint venture under the VINO brand, with Fiamma handling channel development, installer training, after-sales and project work, and Samyou providing engineering, product development and manufacturing. In September 2026 Samyou and VINO showed residential and commercial cooling products at the Engineer and Marvex 2026 exhibition in Kuala Lumpur.",
      "es": "En septiembre de 2024 Samyou anunció una alianza con Fiamma Holdings, empresa malasia que cotiza en bolsa, con más de 40 años en electrónica de consumo y más de 2.000 puntos de distribución, para instalar en Malasia una planta de aires acondicionados, prevista para mediados de 2025 y que sería la primera de Samyou fuera de China, y para sumar su marca VINO a la oferta de Fiamma. Lo que empezó a operar en julio de 2025 fue una empresa conjunta de distribución con la marca VINO, en la que Fiamma se ocupa del desarrollo de canales, la formación de instaladores, la posventa y los proyectos, y Samyou aporta ingeniería, desarrollo de producto y fabricación. En septiembre de 2026 Samyou y VINO presentaron productos de climatización residencial y comercial en la feria Engineer and Marvex 2026 de Kuala Lumpur."
    },
    "steps": [
      {
        "year": 2024,
        "text": {
          "zh": "与 Fiamma Holdings 合作，计划设立空调工厂（目标 2025 年年中）并把 VINO 纳入 Fiamma 产品线",
          "en": "Partnership with Fiamma Holdings to set up an air-conditioner facility, targeted for mid-2025, and add VINO to Fiamma's range",
          "es": "Alianza con Fiamma Holdings para instalar una planta de aires acondicionados, prevista para mediados de 2025, y sumar VINO a la oferta de Fiamma"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "与 Fiamma 的 VINO 分销合资公司开始运营（7 月）",
          "en": "VINO distribution joint venture with Fiamma starts operating (July)",
          "es": "Empieza a operar la empresa conjunta de distribución de VINO con Fiamma (julio)"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "Samyou 和 VINO 参加吉隆坡 Engineer and Marvex 2026 展会（9 月）",
          "en": "Samyou and VINO exhibit at Engineer and Marvex 2026 in Kuala Lumpur (September)",
          "es": "Samyou y VINO exponen en Engineer and Marvex 2026, en Kuala Lumpur (septiembre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "2,000+",
        "en": "2,000+",
        "es": "2.000+"
      },
      "label": {
        "zh": "合作方 Fiamma 全国网络中的分销触点",
        "en": "distribution touchpoints in partner Fiamma's nationwide network",
        "es": "puntos de distribución de la red nacional del socio Fiamma"
      },
      "asOf": "2026-09"
    },
    "hard": {
      "zh": "2024 年的计划是在 2025 年年中前在马来西亚建成空调工厂；2025 年 7 月开始运营的是销售和分销合资公司。到 2026 年 9 月，Samyou 仍称马来西亚是其在中国以外第一家工厂的所在地，但没有说明工厂进展。Fiamma 表示，最初几年的重点是建立信心，主要放在安装工培训和售后准备上。",
      "en": "The 2024 plan targeted a Malaysian air-conditioner plant by mid-2025; what began operating in July 2025 was a sales and distribution joint venture, and in September 2026 Samyou still described Malaysia as the site of its first plant outside China without giving its status. Fiamma said the early years are about building confidence, with a focus on installer training and after-sales readiness.",
      "es": "El plan de 2024 preveía una planta de aires acondicionados en Malasia para mediados de 2025; lo que empezó a operar en julio de 2025 fue una empresa conjunta de ventas y distribución, y en septiembre de 2026 Samyou seguía describiendo a Malasia como la sede de su primera planta fuera de China, sin indicar en qué estado estaba. Fiamma señaló que los primeros años consisten en generar confianza, con foco en la formación de instaladores y la preparación de la posventa."
    },
    "lesson": {
      "zh": "制造商初入一个市场，可以和成熟的本地伙伴分工：Fiamma 负责渠道、安装工培训和售后，Samyou 负责工程技术和产品。需要安装的产品，上市之前就要定好由谁培训安装工、由谁做售后。",
      "en": "A manufacturer new to a market can split the work with an established local partner: here Fiamma runs channels, installer training and after-sales, and Samyou supplies engineering and product. For products that need installation, settle who trains installers and handles service before launch.",
      "es": "Un fabricante que llega a un mercado nuevo puede repartir el trabajo con un socio local ya establecido: aquí Fiamma se encarga de los canales, la formación de instaladores y la posventa, y Samyou aporta la ingeniería y el producto. Si el producto requiere instalación, conviene definir antes del lanzamiento quién forma a los instaladores y quién presta el servicio."
    },
    "status": {
      "zh": "2025 年 7 月起通过与 Fiamma 的 VINO 分销合资公司运营；2026 年 9 月在吉隆坡参展；计划中的马来西亚工厂进展未见说明。",
      "en": "Operating since July 2025 through the VINO distribution joint venture with Fiamma; exhibited in Kuala Lumpur in September 2026; status of the planned Malaysian plant not stated.",
      "es": "En operación desde julio de 2025 mediante la empresa conjunta de distribución VINO con Fiamma; expuso en Kuala Lumpur en septiembre de 2026; no se ha informado del estado de la planta prevista en Malasia."
    },
    "sources": [
      {
        "publisher": "MIDA (Malaysian Investment Development Authority), citing New Straits Times",
        "title": "Zhuhai Samyou to open first overseas plant in Malaysia with local firm Fiamma",
        "url": "https://www.mida.gov.my/mida-news/zhuhai-samyou-to-open-first-overseas-plant-in-malaysia-with-local-firm-fiamma/",
        "date": "2024-09-12"
      },
      {
        "publisher": "Bernama (MREM)",
        "title": "Fiamma Sharpens Product Development Strategy to Capture Malaysia's Evolving Home Appliance Market",
        "url": "https://mrem.bernama.com/viewsm.php?idm=54519",
        "date": "2026-06-08"
      },
      {
        "publisher": "The Star",
        "title": "Samyou showcases HVAC technologies and Vino Air Conditioner solutions",
        "url": "https://www.thestar.com.my/news/nation/2026/09/24/samyou-showcases-hvac-technologies-and-vino-air-conditioner-solutions",
        "date": "2026-09-24"
      }
    ]
  },
  {
    "id": "sinoboom-my",
    "company": "Sinoboom",
    "origin": "cn",
    "from": {
      "zh": "中国",
      "en": "China",
      "es": "China"
    },
    "market": "my",
    "category": "machinery",
    "mode": "b2b",
    "size": "mid",
    "year": 2018,
    "route": "distributor",
    "partner": "Schmetterling Rental (exclusive dealer by 2021); earlier KNE Malaysia (2018)",
    "outcome": "growing",
    "title": {
      "zh": "2018 年起由租赁公司经销，2026 年一家马来西亚租赁公司订购约 500 台",
      "en": "Sold through rental-company dealers from 2018; in 2026 one Malaysian rental firm ordered about 500 machines",
      "es": "Vende a través de empresas de alquiler como distribuidores desde 2018; en 2026 una empresa de alquiler malasia encargó unas 500 máquinas"
    },
    "story": {
      "zh": "2018 年，Sinoboom 与新加坡租赁合资企业 KNE 签订经销协议并结成战略联盟；KNE 当时在吉隆坡新设场地，将担任 Sinoboom 在马来西亚提供全套服务的经销商，其新租赁设备大部分由 Sinoboom 供应。成立于 2015 年的吉隆坡销售和租赁公司 Schmetterling Rental 后来成为 Sinoboom 的马来西亚独家经销商，2021 年首次为 Sinoboom 电动曲臂式高空作业平台举办发布活动，全国各地的租赁公司到场。2026 年 5 月，拥有约 3,300 台高空作业设备的马来西亚租赁公司 Ban Ngai 订购约 500 台 Sinoboom 设备，行业杂志 Vertikal 估计价值 2,500 万至 3,000 万美元。",
      "en": "In 2018 Sinoboom signed a dealer agreement and strategic alliance with KNE, a Singapore rental joint venture opening a new Kuala Lumpur yard, which was to act as its full-service distributor in Malaysia, with Sinoboom supplying most of its new rental fleet. Schmetterling Rental, a Kuala Lumpur sales and rental company founded in 2015, later became the exclusive Malaysia dealer and in 2021 held its first launch event for Sinoboom battery-powered articulated boom lifts, attended by rental companies from across the country. In May 2026 Malaysian rental company Ban Ngai, which runs about 3,300 aerial lifts, ordered about 500 Sinoboom machines, which trade magazine Vertikal estimated at US$25-30 million.",
      "es": "En 2018 Sinoboom firmó un acuerdo de distribución y una alianza estratégica con KNE, empresa conjunta de alquiler de Singapur que abría un nuevo depósito en Kuala Lumpur y que iba a actuar como su distribuidor con servicio completo en Malasia, con Sinoboom como proveedor de la mayor parte de su nueva flota de alquiler. Schmetterling Rental, empresa de venta y alquiler de Kuala Lumpur fundada en 2015, pasó después a ser su distribuidor exclusivo en Malasia y en 2021 organizó su primer evento de lanzamiento de plataformas articuladas eléctricas de Sinoboom, al que asistieron empresas de alquiler de todo el país. En mayo de 2026 la empresa de alquiler malasia Ban Ngai, que opera unas 3.300 plataformas elevadoras, encargó unas 500 máquinas de Sinoboom, que la revista especializada Vertikal valoró en 25-30 millones de dólares estadounidenses."
    },
    "steps": [
      {
        "year": 2018,
        "text": {
          "zh": "与 KNE 签订经销协议并结成战略联盟，配合其吉隆坡新业务",
          "en": "Dealer agreement and strategic alliance with KNE for its new Kuala Lumpur operation",
          "es": "Acuerdo de distribución y alianza estratégica con KNE para su nueva operación en Kuala Lumpur"
        }
      },
      {
        "year": 2021,
        "text": {
          "zh": "独家经销商 Schmetterling Rental 首次举办发布活动，推出电动曲臂式高空作业平台",
          "en": "Exclusive dealer Schmetterling Rental holds its first launch event, for battery-powered articulated boom lifts",
          "es": "El distribuidor exclusivo Schmetterling Rental celebra su primer evento de lanzamiento, de plataformas articuladas eléctricas"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "租赁公司 Ban Ngai 订购约 500 台高空作业平台（5 月）",
          "en": "Rental company Ban Ngai orders about 500 aerial work platforms (May)",
          "es": "La empresa de alquiler Ban Ngai encarga unas 500 plataformas elevadoras (mayo)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "约 500",
        "en": "~500",
        "es": "~500"
      },
      "label": {
        "zh": "一家马来西亚租赁公司订购的高空作业平台（Vertikal 估计价值 2,500 万至 3,000 万美元）",
        "en": "aerial work platforms ordered by one Malaysian rental company (Vertikal estimate: US$25-30 million)",
        "es": "plataformas elevadoras encargadas por una empresa de alquiler malasia (estimación de Vertikal: 25-30 millones de dólares)"
      },
      "asOf": "2026-05"
    },
    "hard": null,
    "lesson": {
      "zh": "卖给租赁市场的设备，可以请租赁公司做经销商，它本身也是买家：2018 年 KNE 担任 Sinoboom 的经销商，新租赁设备大部分由 Sinoboom 供应。后来的独家经销商 Schmetterling Rental 也从事销售和租赁，它的首场发布活动吸引了全国各地的租赁公司；2026 年，另一家租赁公司 Ban Ngai 订购了约 500 台。",
      "en": "For machinery sold into rental fleets, a rental company can be your dealer and a buyer at the same time: KNE became Sinoboom's dealer in 2018, with Sinoboom supplying most of its new rental fleet. The later exclusive dealer, Schmetterling Rental, is also a sales and rental company, and its first launch event drew rental firms from across the country; in 2026 another rental company, Ban Ngai, ordered about 500 machines.",
      "es": "En maquinaria destinada a flotas de alquiler, una empresa de alquiler puede ser a la vez distribuidor y comprador: KNE pasó a ser distribuidor de Sinoboom en 2018, y Sinoboom le suministró la mayor parte de su nueva flota de alquiler. El distribuidor exclusivo posterior, Schmetterling Rental, también se dedica a la venta y el alquiler, y su primer evento de lanzamiento atrajo a empresas de alquiler de todo el país; en 2026 otra empresa de alquiler, Ban Ngai, encargó unas 500 máquinas."
    },
    "status": {
      "zh": "仍活跃：2026 年 5 月马来西亚租赁公司 Ban Ngai 订购约 500 台；2021 年之后的经销商安排未经确认。",
      "en": "Active: Malaysian rental company Ban Ngai ordered about 500 machines in May 2026; the current dealer line-up after 2021 is not confirmed.",
      "es": "Activa: la empresa de alquiler malasia Ban Ngai encargó unas 500 máquinas en mayo de 2026; no se ha confirmado qué distribuidores tiene después de 2021."
    },
    "sources": [
      {
        "publisher": "Vertikal.net",
        "title": "KNE moves into Malaysia with Sinoboom",
        "url": "https://vertikal.net/en/news/story/31733/kne-moves-into-malaysia-with-sinoboom",
        "date": "2018-11-07"
      },
      {
        "publisher": "Vertikal.net",
        "title": "Sinoboom electric booms for Malaysia",
        "url": "https://vertikal.net/en/news/story/37648/sinoboom-electric-booms-for-malaysia",
        "date": "2021-05-05"
      },
      {
        "publisher": "Vertikal.net",
        "title": "500 Sinobooms for Ban Ngai",
        "url": "https://vertikal.net/en/news/story/48571/500-sinobooms-for-ban-ngai",
        "date": "2026-05-19"
      }
    ]
  },
  {
    "id": "mighty-cricket-vn",
    "company": "Mighty Cricket",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "food",
    "mode": "b2b",
    "size": "sme",
    "year": 2022,
    "route": "distributor",
    "partner": null,
    "outcome": "mixed",
    "title": {
      "zh": "越南企业主动找上门，核实后签下经销协议，2022 年起在越南销售",
      "en": "A first-time exporter had the Vietnamese firm that approached it vetted, signed a distributor deal and began selling in Vietnam in 2022",
      "es": "Sin experiencia exportadora, hizo verificar a la empresa vietnamita que la contactó, firmó un acuerdo de distribución y empezó a vender en Vietnam en 2022"
    },
    "story": {
      "zh": "Mighty Cricket 是 2018 年在圣路易斯成立的初创企业，从蟋蟀粉起步，产品有高蛋白燕麦片、巧克力棒和蛋白粉。一家越南公司找上门时，它从未做过出口。美国商务服务处（U.S. Commercial Service）圣路易斯办公室就单证、尽职调查、出口管制和收款提供咨询，胡志明市办公室确认这家越南公司根基稳固、合法经营，Mighty Cricket 随后签下覆盖越南和东南亚的经销协议。自 2022 年起，它通过一家越南本土电商平台向越南客户销售。到 2024 年 12 月，公司有 2.5 名员工，并把自己定位为专注蟋蟀养殖和加工的农业科技企业。",
      "en": "Mighty Cricket, a St. Louis startup founded in 2018, began with cricket powder and sells high-protein oatmeal, chocolate bars and protein powder. It had never exported when a Vietnamese company approached it. The U.S. Commercial Service office in St. Louis advised it on documentation, due diligence, export controls and getting paid, the Ho Chi Minh City office confirmed the Vietnamese firm was well established and legitimate, and Mighty Cricket signed a distributor agreement covering Vietnam and Southeast Asia. It has sold to customers in Vietnam through a Vietnam-based e-commerce platform since 2022. By December 2024 it had 2.5 employees and described itself as an ag-tech firm focused on cricket farming and processing.",
      "es": "Mighty Cricket, una startup de St. Louis fundada en 2018, empezó con polvo de grillo y vende avena alta en proteína, barras de chocolate y proteína en polvo. Nunca había exportado cuando una empresa vietnamita la contactó. La oficina del U.S. Commercial Service en St. Louis la asesoró sobre documentación, diligencia debida, controles de exportación y cobro, la oficina de Ciudad Ho Chi Minh confirmó que la firma vietnamita estaba bien establecida y era legítima, y Mighty Cricket firmó un acuerdo de distribución para Vietnam y el Sudeste Asiático. Desde 2022 vende a clientes en Vietnam a través de una plataforma de comercio electrónico con sede en Vietnam. En diciembre de 2024 tenía 2,5 empleados y se describía como una empresa agrotecnológica centrada en la cría y el procesamiento de grillos."
    },
    "steps": [
      {
        "year": 2018,
        "text": {
          "zh": "在圣路易斯成立，从蟋蟀粉起步",
          "en": "Founded in St. Louis, starting with cricket powder",
          "es": "Fundada en St. Louis, con el polvo de grillo como primer producto"
        }
      },
      {
        "year": null,
        "text": {
          "zh": "越南公司主动接洽；美国商务服务处胡志明市办公室核实对方后，签下覆盖越南和东南亚的经销协议（来源未注明年份）",
          "en": "Approached by a Vietnamese company; after the U.S. Commercial Service in Ho Chi Minh City vetted it, signed a distributor agreement for Vietnam and Southeast Asia (year not stated)",
          "es": "Una empresa vietnamita la contactó; tras la verificación del U.S. Commercial Service en Ciudad Ho Chi Minh, firmó un acuerdo de distribución para Vietnam y el Sudeste Asiático (año no indicado)"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "开始通过一家越南本土电商平台向越南客户销售",
          "en": "Began selling to customers in Vietnam through a Vietnam-based e-commerce platform",
          "es": "Empezó a vender a clientes en Vietnam a través de una plataforma de comercio electrónico con sede en Vietnam"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "12 月，公司定位转为专注蟋蟀养殖和加工的农业科技企业",
          "en": "By December, described itself as an ag-tech firm focused on cricket farming and processing",
          "es": "En diciembre se describía como empresa agrotecnológica centrada en la cría y el procesamiento de grillos"
        }
      }
    ],
    "figure": null,
    "hard": {
      "zh": "作为第一次出口的企业，它需要先确认主动接洽的越南公司是否合法可靠。签经销协议之前，美国商务服务处胡志明市办公室对这家公司做了核查。",
      "en": "As a first-time exporter, it had to check that the Vietnamese company that approached it was legitimate. The U.S. Commercial Service in Ho Chi Minh City vetted the firm before the distributor agreement was signed.",
      "es": "Como exportadora primeriza, tenía que comprobar que la empresa vietnamita que la había contactado era legítima. El U.S. Commercial Service en Ciudad Ho Chi Minh verificó a la firma antes de que se firmara el acuerdo de distribución."
    },
    "lesson": {
      "zh": "如果越南买家主动找上门，签约前可以请本国驻越南的商务机构核查对方，并先就单证、出口管制和收款方式问清楚。",
      "en": "If a Vietnamese buyer approaches you first, ask your country’s trade office in Vietnam to vet the firm before you sign, and get advice on documents, export controls and getting paid.",
      "es": "Si un comprador vietnamita lo contacta primero, pida a la oficina comercial de su país en Vietnam que verifique a la empresa antes de firmar, y asesórese sobre documentos, controles de exportación y cobro."
    },
    "status": {
      "zh": "据 trade.gov（页面未注明日期），自 2022 年起通过越南本土电商平台向越南客户销售。到 2024 年 12 月公司已转向农业科技，未见目前在越南销售的报道。",
      "en": "Has sold to customers in Vietnam through a Vietnam-based e-commerce platform since 2022 (trade.gov, undated). By December 2024 the company had shifted to ag-tech; no current Vietnam sales are reported.",
      "es": "Vende a clientes en Vietnam a través de una plataforma de comercio electrónico con sede en Vietnam desde 2022 (trade.gov, sin fecha). En diciembre de 2024 la empresa se había reorientado a la agrotecnología; no se informan ventas actuales en Vietnam."
    },
    "sources": [
      {
        "publisher": "International Trade Administration (trade.gov)",
        "title": "Mighty Cricket Makes Its Way to Vietnam",
        "url": "https://www.trade.gov/success-story/mighty-cricket-makes-its-way-vietnam",
        "date": "undated"
      },
      {
        "publisher": "St. Louis Magazine",
        "title": "Mighty Cricket's new goal: Build a resilient cricket supply chain",
        "url": "https://www.stlmag.com/business/mighty-crickets-new-goal-build-a-resilient-cricket-supply-c",
        "date": "2024-12-09"
      }
    ]
  },
  {
    "id": "cytosorbents-vn",
    "company": "CytoSorbents",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "medical",
    "mode": "b2b",
    "size": "sme",
    "year": 2015,
    "route": "distributor",
    "partner": "Hoang Long Pharma",
    "outcome": "steady",
    "title": {
      "zh": "2015 年签下越南独家经销商，2024 财年年报仍将越南列为分销国家",
      "en": "Signed Hoang Long Pharma as exclusive Vietnam distributor in 2015; its FY2024 annual report still lists Vietnam among distribution countries",
      "es": "En 2015 nombró a Hoang Long Pharma distribuidor exclusivo en Vietnam; su informe anual del ejercicio 2024 aún incluye a Vietnam entre sus países de distribución"
    },
    "story": {
      "zh": "CytoSorbents 总部位于新泽西州普林斯顿，生产 CytoSorb 血液净化设备。2015 年 12 月，它与 Hoang Long Pharma 签订越南多年期独家经销协议，覆盖 CytoSorb 在重症监护领域的全部用途。Hoang Long 向越南重症和急症医院经销国际药品、生物制品和医疗器械已有 20 年，须完成年度最低采购量才能保留独家权。当时 CytoSorb 已获欧盟批准，在 32 个国家分销。据 2024 财年年报，CytoSorb 已在超过 76 个国家销售和分销，越南仍在欧盟以外的分销国家之列。",
      "en": "CytoSorbents, a Princeton, New Jersey maker of the CytoSorb blood-purification device, signed an exclusive multi-year distribution agreement for Vietnam with Hoang Long Pharma in December 2015, covering all critical-care uses of CytoSorb. Hoang Long had spent 20 years distributing international pharmaceuticals, biologics and devices to critical-care and acute-care hospitals in Vietnam, and it had to meet annual minimum purchases to keep exclusivity. CytoSorb was then approved in the EU and distributed in 32 countries. According to the FY2024 annual report, it is marketed and distributed in more than 76 countries, and Vietnam is still listed among its distribution countries outside the EU.",
      "es": "CytoSorbents, fabricante del dispositivo de purificación sanguínea CytoSorb con sede en Princeton (Nueva Jersey), firmó en diciembre de 2015 un acuerdo de distribución exclusivo y plurianual para Vietnam con Hoang Long Pharma, que cubría todos los usos de CytoSorb en cuidados críticos. Hoang Long llevaba 20 años distribuyendo fármacos, productos biológicos y dispositivos internacionales a hospitales de cuidados críticos y agudos en Vietnam, y debía cumplir compras mínimas anuales para conservar la exclusividad. CytoSorb estaba entonces aprobado en la UE y se distribuía en 32 países. Según el informe anual del ejercicio 2024, se comercializa y distribuye en más de 76 países, y Vietnam sigue figurando entre sus países de distribución fuera de la UE."
    },
    "steps": [
      {
        "year": 2015,
        "text": {
          "zh": "与 Hoang Long Pharma 签订越南多年期独家经销协议，覆盖重症监护全部用途，独家权以年度最低采购量为条件",
          "en": "Exclusive multi-year distribution agreement with Hoang Long Pharma for all critical-care uses in Vietnam, with exclusivity tied to annual minimum purchases",
          "es": "Acuerdo de distribución exclusivo y plurianual con Hoang Long Pharma para todos los usos en cuidados críticos en Vietnam, con la exclusividad sujeta a compras mínimas anuales"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "2024 财年年报（2025 年 3 月提交）将越南列为欧盟以外的分销国家之一",
          "en": "FY2024 annual report (filed March 2025) lists Vietnam among distribution countries outside the EU",
          "es": "El informe anual del ejercicio 2024 (presentado en marzo de 2025) incluye a Vietnam entre los países de distribución fuera de la UE"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "76+",
        "en": "76+",
        "es": "76+"
      },
      "label": {
        "zh": "CytoSorb 销售和分销的国家数，越南在内；2015 年签越南协议时为 32 个",
        "en": "Countries where CytoSorb is marketed and distributed, Vietnam among them; 32 when the Vietnam deal was signed in 2015",
        "es": "Países donde se comercializa y distribuye CytoSorb, Vietnam entre ellos; eran 32 cuando se firmó el acuerdo para Vietnam en 2015"
      },
      "asOf": "2025-03"
    },
    "hard": null,
    "lesson": {
      "zh": "把独家权和年度最低采购量挂钩，可以让独家经销商对销量负责。选经销商时，优先找已经在向目标医院科室供货的公司。",
      "en": "Tying exclusivity to annual minimum purchases, as here, keeps a sole distributor accountable for volume. Look for one that already sells to the hospital departments that will use your device.",
      "es": "Vincular la exclusividad a compras mínimas anuales, como en este caso, hace que el distribuidor exclusivo responda por el volumen. Busque uno que ya venda a los servicios hospitalarios que usarán su dispositivo."
    },
    "status": {
      "zh": "2024 财年年报（2025 年 3 月提交）仍将越南列为 CytoSorb 的分销国家之一，但未写明目前的越南经销商。",
      "en": "Vietnam is still listed among CytoSorb’s distribution countries in the FY2024 annual report (filed March 2025). The report does not name the current Vietnam distributor.",
      "es": "Vietnam sigue figurando entre los países de distribución de CytoSorb en el informe anual del ejercicio 2024 (presentado en marzo de 2025). El informe no nombra al distribuidor actual en Vietnam."
    },
    "sources": [
      {
        "publisher": "PR Newswire (CytoSorbents)",
        "title": "CytoSorbents Expands Distribution of CytoSorb to Vietnam",
        "url": "https://www.prnewswire.com/news-releases/cytosorbents-expands-distribution-of-cytosorb-to-vietnam-300192934.html",
        "date": "2015-12-15"
      },
      {
        "publisher": "U.S. SEC (CytoSorbents Form 10-K)",
        "title": "CytoSorbents Corp Form 10-K for fiscal year 2024",
        "url": "https://www.sec.gov/Archives/edgar/data/1175151/000141057825000591/ctso-20241231x10k.htm",
        "date": "2025-03"
      }
    ]
  },
  {
    "id": "elevai-labs-vn",
    "company": "ELEVAI Labs",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "beauty",
    "mode": "b2b",
    "size": "sme",
    "year": 2023,
    "route": "distributor",
    "partner": "COSBEAUTY Ltd. (subsidiary of Viet Can Trading and Service Co., Ltd.)",
    "outcome": "exited",
    "title": {
      "zh": "2023 年由 COSBEAUTY 在越南独家经销，2025 年护肤业务被出售",
      "en": "Entered Vietnam in 2023 through exclusive distributor COSBEAUTY, selling to dermatologists; the skincare business was sold in January 2025",
      "es": "Entró en Vietnam en 2023 con el distribuidor exclusivo COSBEAUTY, que vendía a dermatólogos; el negocio de cuidado de la piel se vendió en enero de 2025"
    },
    "story": {
      "zh": "ELEVAI Labs 总部位于加州纽波特比奇，生产经医生渠道销售的外泌体护肤品。2023 年 5 月，它指定 COSBEAUTY 为越南独家经销商，产品面向皮肤科医生、整形外科医生及其患者，公司称这是扩大东南亚市场份额的第一步。COSBEAUTY 隶属于 Viet Can Trading and Service Co.，这家医疗设备公司 2001 年成立，已在越南全国经销 Nidek、Leica、Fotona 等品牌。2025 年 1 月，母公司（前一个月已更名为 PMGC Holdings，员工 18 人）把护肤子公司出售给 Carmell Corp.，并称这项业务处于亏损状态。",
      "en": "ELEVAI Labs, a Newport Beach, California maker of physician-dispensed exosome skincare, appointed COSBEAUTY as its exclusive distributor in Vietnam in May 2023, selling to dermatologists, plastic surgeons and their patients. It called the deal its first step in growing market share in Southeast Asia. COSBEAUTY belongs to Viet Can Trading and Service Co., a medical-equipment company founded in 2001 that already distributed brands such as Nidek, Leica and Fotona nationwide. In January 2025 the parent company, renamed PMGC Holdings the month before and with 18 employees, sold its skincare subsidiary, which it described as loss-generating, to Carmell Corp.",
      "es": "ELEVAI Labs, fabricante de cosmética con exosomas de venta a través de médicos con sede en Newport Beach (California), nombró en mayo de 2023 a COSBEAUTY distribuidor exclusivo en Vietnam, con ventas a dermatólogos, cirujanos plásticos y sus pacientes. Presentó el acuerdo como su primer paso para ganar cuota de mercado en el Sudeste Asiático. COSBEAUTY pertenece a Viet Can Trading and Service Co., empresa de equipos médicos fundada en 2001 que ya distribuía en todo el país marcas como Nidek, Leica y Fotona. En enero de 2025 la empresa matriz, rebautizada PMGC Holdings el mes anterior y con 18 empleados, vendió a Carmell Corp. su filial de cuidado de la piel, que describía como deficitaria."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "指定 COSBEAUTY（Viet Can 旗下）为越南独家经销商，面向皮肤科和整形外科医生销售",
          "en": "Appointed COSBEAUTY (Viet Can group) exclusive distributor in Vietnam, selling to dermatologists and plastic surgeons",
          "es": "Nombró a COSBEAUTY (grupo Viet Can) distribuidor exclusivo en Vietnam, con ventas a dermatólogos y cirujanos plásticos"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "公司更名为 PMGC Holdings（12 月）",
          "en": "Company renamed PMGC Holdings (December)",
          "es": "La empresa pasó a llamarse PMGC Holdings (diciembre)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "护肤子公司出售给 Carmell Corp.（1 月）",
          "en": "Skincare subsidiary sold to Carmell Corp. (January)",
          "es": "Vendió su filial de cuidado de la piel a Carmell Corp. (enero)"
        }
      }
    ],
    "figure": null,
    "hard": null,
    "lesson": {
      "zh": "经医生渠道销售的产品，可以找已在全国经销国际医疗设备品牌的公司做经销商，借它接触皮肤科和整形外科医生。签独家协议时，也要写明品牌出售后经销权如何处理：这家企业出售护肤业务后，越南经销是否延续，来源没有交代。",
      "en": "For a product sold through doctors, a distributor that already carries international medical-equipment brands nationwide can give you access to dermatologists and plastic surgeons. An exclusive contract should also say what happens to distribution rights if the brand is sold; the sources do not say whether this Vietnam deal continued after the sale.",
      "es": "Para un producto que se vende a través de médicos, un distribuidor que ya lleva marcas internacionales de equipos médicos en todo el país puede darle acceso a dermatólogos y cirujanos plásticos. Un contrato de exclusividad también debería prever qué pasa con los derechos de distribución si se vende la marca; las fuentes no dicen si este acuerdo en Vietnam siguió tras la venta."
    },
    "status": {
      "zh": "护肤业务已于 2025 年 1 月出售给 Carmell Corp.，越南经销是否延续未见报道。",
      "en": "Skincare business sold to Carmell Corp. in January 2025. Whether the Vietnam distribution continued is not reported.",
      "es": "El negocio de cuidado de la piel se vendió a Carmell Corp. en enero de 2025. No se informa si la distribución en Vietnam continuó."
    },
    "sources": [
      {
        "publisher": "PR Newswire (ELEVAI Labs)",
        "title": "ELEVAI Labs Amplifies International Reach Through Viet Can Trading and Service Co., Ltd with Distribution in Vietnam",
        "url": "https://prnewswire.com/news-releases/elevai-labs-amplifies-international-reach-through-viet-can-trading-and-service-co-ltd-with-distribution-in-vietnam-301828062.html",
        "date": "2023-05-18"
      },
      {
        "publisher": "Orange County Business Journal",
        "title": "Carmell Acquires Elevai Labs' Skincare Business",
        "url": "https://www.ocbj.com/healthcare/carmell-acquires-elevai-labs-skincare-business/",
        "date": "2025-01-27"
      }
    ]
  },
  {
    "id": "banks-hardwoods-vn",
    "company": "Banks Hardwoods",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "other",
    "mode": "b2b",
    "size": "sme",
    "year": 2025,
    "route": "distributor",
    "partner": null,
    "outcome": "growing",
    "title": {
      "zh": "2025 年在越南投放定向广告，带来 30 万美元销售和两家新经销商",
      "en": "Targeted advertising to Vietnamese buyers through a USDA-funded export program brought $300,000 in sales and two new distributorships in 2025",
      "es": "Una campaña dirigida a compradores vietnamitas, hecha con un programa de exportación financiado por el USDA, generó USD 300.000 en ventas y dos nuevos distribuidores en 2025"
    },
    "story": {
      "zh": "Banks Hardwoods 1985 年在密歇根州成立，在密歇根州和威斯康星州设有经营场所，生产用于橱柜、地板和家具的硬木木材。它 2014 年开始出口，2023 年加入 Food Export-Midwest 的出口项目。2025 年，它借助美国农业部 MAP 资金支持的 Branded Program，面向越南买家投放定向广告。这次推广带来 30 万美元对越出口、五个新买家联系人和两家新经销商，公司预计此后 12 个月对越出口还将超过 35 万美元。",
      "en": "Banks Hardwoods, founded in Michigan in 1985 with facilities in Michigan and Wisconsin, produces hardwood lumber for cabinetry, flooring and furniture. It began exporting in 2014 and joined Food Export-Midwest programs in 2023. In 2025 it used the USDA MAP-funded Branded Program to run targeted advertising aimed at buyers in Vietnam. The effort brought $300,000 in export sales to Vietnam, five new buyer contacts and two new distributorships, and the company projected more than $350,000 in further export sales to Vietnam over the following 12 months.",
      "es": "Banks Hardwoods, fundada en Michigan en 1985 y con instalaciones en Michigan y Wisconsin, produce madera dura aserrada para ebanistería, suelos y muebles. Empezó a exportar en 2014 y se sumó a los programas de Food Export-Midwest en 2023. En 2025 usó el Branded Program, financiado con fondos MAP del USDA, para lanzar publicidad dirigida a compradores en Vietnam. La campaña generó USD 300.000 en exportaciones a Vietnam, cinco nuevos contactos de compradores y dos nuevos distribuidores, y la empresa proyectó más de USD 350.000 en exportaciones adicionales a Vietnam en los 12 meses siguientes."
    },
    "steps": [
      {
        "year": 2014,
        "text": {
          "zh": "开始出口",
          "en": "Began exporting",
          "es": "Empezó a exportar"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "加入 Food Export-Midwest 的出口项目",
          "en": "Joined Food Export-Midwest export programs",
          "es": "Se sumó a los programas de exportación de Food Export-Midwest"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "在越南投放 MAP 资助的定向广告，带来 30 万美元销售和两家新经销商",
          "en": "MAP-funded targeted advertising in Vietnam brought $300,000 in sales and two new distributorships",
          "es": "La publicidad dirigida en Vietnam, financiada por MAP, trajo USD 300.000 en ventas y dos nuevos distribuidores"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "30 万美元",
        "en": "$300,000",
        "es": "USD 300.000"
      },
      "label": {
        "zh": "2025 年定向推广带来的对越出口额；预计此后 12 个月超过 35 万美元",
        "en": "Export sales to Vietnam from its 2025 advertising push; more than $350,000 projected for the next 12 months",
        "es": "Exportaciones a Vietnam generadas por su campaña de 2025; se proyectan más de USD 350.000 para los 12 meses siguientes"
      },
      "asOf": "2025"
    },
    "hard": null,
    "lesson": {
      "zh": "政府资助的出口推广项目可以用于面向单一市场买家的广告。这家企业 2025 年在越南的一轮推广带来了销售、五个买家联系人和两家经销商。自己出钱做推广之前，先查一查本国有没有类似项目。",
      "en": "Government-funded export promotion programs can be used for advertising aimed at buyers in a single market. This company’s 2025 campaign in Vietnam brought sales, five buyer contacts and two distributors. Before paying for promotion on your own, check what programs your home country offers.",
      "es": "Los programas públicos de promoción de exportaciones pueden servir para financiar publicidad dirigida a compradores de un solo mercado. La campaña de esta empresa en Vietnam en 2025 le trajo ventas, cinco contactos de compradores y dos distribuidores. Antes de pagar la promoción por su cuenta, revise qué programas ofrece su país."
    },
    "status": {
      "zh": "2025 年对越出口 30 万美元，预计此后 12 个月超过 35 万美元（Food Export 页面，未注明日期）。",
      "en": "$300,000 in Vietnam export sales in 2025, with more than $350,000 projected for the following 12 months (Food Export, undated page).",
      "es": "USD 300.000 en exportaciones a Vietnam en 2025 y más de USD 350.000 proyectados para los 12 meses siguientes (Food Export, página sin fecha)."
    },
    "sources": [
      {
        "publisher": "Food Export Association of the Midwest USA",
        "title": "Michigan Hardwood Supplier Finds Export Success",
        "url": "https://www.foodexport.org/success-stories/michigan-hardwood-supplier-finds-export-success/",
        "date": "undated"
      },
      {
        "publisher": "Food Export Association of the Midwest USA",
        "title": "Branded Program",
        "url": "https://www.foodexport.org/programs-services/branded-program/",
        "date": "undated"
      }
    ]
  },
  {
    "id": "starbucks-vn",
    "company": "Starbucks",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 2013,
    "route": "franchise",
    "partner": "Maxim's Group (Hong Kong licensee)",
    "outcome": "growing",
    "title": {
      "zh": "2013 年进入，香港 Maxim’s 获授权经营，2026 年达 150 家",
      "en": "Entered Vietnam in 2013; its stores, run by Hong Kong licensee Maxim’s Group, reached 150 in January 2026",
      "es": "Entró en Vietnam en 2013; sus tiendas, operadas por el licenciatario hongkonés Maxim’s Group, llegaron a 150 en enero de 2026"
    },
    "story": {
      "zh": "Starbucks 2013 年在胡志明市开出越南第一家店。越南门店由香港 Maxim’s Group 获授权经营，该集团也在泰国、新加坡、柬埔寨、澳门和老挝经营 Starbucks。2023 年 1 月，Starbucks 在越南七个省市有 87 家门店，其中 50 家在胡志明市，远少于本土龙头 Highlands Coffee；2024 年 9 月增至 115 家，2024 年底为 125 家，2026 年 1 月 1 日开出第 150 家。目前它正在进入二线城市，并调整菜单以适应本地口味。",
      "en": "Starbucks entered Vietnam in 2013 with a first store in Ho Chi Minh City. Its stores there are run under licence by Hong Kong’s Maxim’s Group, which also operates Starbucks in Thailand, Singapore, Cambodia, Macau and Laos. In January 2023 it had 87 outlets in seven localities, 50 of them in Ho Chi Minh City, far fewer than local leader Highlands Coffee. It reached 115 stores by September 2024 and 125 by the end of 2024, and opened its 150th on 1 January 2026. It is now moving into second-tier cities and localizing its menu.",
      "es": "Starbucks entró en Vietnam en 2013 con una primera tienda en Ciudad Ho Chi Minh. Sus tiendas en el país las opera bajo licencia el hongkonés Maxim’s Group, que también gestiona Starbucks en Tailandia, Singapur, Camboya, Macao y Laos. En enero de 2023 tenía 87 locales en siete localidades, 50 de ellos en Ciudad Ho Chi Minh, muchos menos que el líder local Highlands Coffee. Llegó a 115 tiendas en septiembre de 2024 y a 125 a finales de 2024, y abrió la número 150 el 1 de enero de 2026. Ahora se expande a ciudades de segundo nivel y adapta su menú al gusto local."
    },
    "steps": [
      {
        "year": 2013,
        "text": {
          "zh": "在胡志明市开出越南第一家店",
          "en": "Entered Vietnam with a first store in Ho Chi Minh City",
          "es": "Entró en Vietnam con una primera tienda en Ciudad Ho Chi Minh"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "1 月在七个省市共有 87 家门店，计划第二季度开出第 100 家",
          "en": "87 outlets in seven localities (January), with the 100th store planned for the second quarter",
          "es": "87 locales en siete localidades (enero), con la tienda número 100 prevista para el segundo trimestre"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "9 月达到 115 家；获授权经营的 Maxim’s 在河内开出其在东亚的第 1,000 家 Starbucks",
          "en": "115 stores (September), as licensee Maxim’s opened its 1,000th Starbucks in East Asia, in Hanoi",
          "es": "115 tiendas (septiembre), cuando el licenciatario Maxim’s abrió en Hanói su Starbucks número 1.000 en Asia Oriental"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "1 月 1 日开出越南第 150 家店",
          "en": "Opened its 150th Vietnam store on 1 January",
          "es": "Abrió su tienda número 150 en Vietnam el 1 de enero"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "150",
        "en": "150",
        "es": "150"
      },
      "label": {
        "zh": "Starbucks 在越南的门店数",
        "en": "Starbucks stores in Vietnam",
        "es": "Tiendas de Starbucks en Vietnam"
      },
      "asOf": "2026-01"
    },
    "hard": {
      "zh": "选址不容易：与泰国不同，越南开发商在建商场前通常不会先锁定大品牌租户。随着本土连锁不断升级，Starbucks 还要让顾客接受比本地精品咖啡更高的价格；它也遭遇过与地缘政治冲突相关的消费者抵制。",
      "en": "Finding good locations was hard: unlike in Thailand, Vietnamese property developers usually do not line up major-brand tenants before building malls. Starbucks also has to justify a price premium over local craft coffee as domestic chains upgrade, and it has faced consumer boycotts linked to geopolitical conflicts.",
      "es": "Encontrar buenas ubicaciones fue difícil: a diferencia de Tailandia, en Vietnam los promotores inmobiliarios no suelen asegurar inquilinos de grandes marcas antes de construir centros comerciales. Starbucks además debe justificar un precio superior al del café artesanal local mientras las cadenas nacionales mejoran, y ha sufrido boicots de consumidores ligados a conflictos geopolíticos."
    },
    "lesson": {
      "zh": "在越南开实体店，要给选址留足时间：与泰国不同，越南开发商通常不会在商场建成前先锁定大品牌租户。本土连锁也在升级，定价高于本地同类产品时，要准备好向顾客说明贵在哪里。",
      "en": "If you plan physical stores in Vietnam, allow extra time for site search: unlike in Thailand, developers there usually do not sign up major-brand tenants before malls are built. Local chains keep upgrading, so if you charge more than local alternatives, be ready to show customers why.",
      "es": "Si planea abrir tiendas físicas en Vietnam, reserve tiempo para buscar locales: a diferencia de Tailandia, allí los promotores no suelen cerrar inquilinos de grandes marcas antes de construir los centros comerciales. Las cadenas locales siguen mejorando, así que, si cobra más que las opciones locales, prepárese para explicar a sus clientes por qué."
    },
    "status": {
      "zh": "仍在扩张：2026 年 1 月在越南有 150 家门店，正向二线城市延伸。",
      "en": "Still expanding: 150 stores in Vietnam (January 2026), moving into second-tier cities.",
      "es": "Sigue creciendo: 150 tiendas en Vietnam (enero de 2026) y expansión a ciudades de segundo nivel."
    },
    "sources": [
      {
        "publisher": "Tuoi Tre News",
        "title": "Starbucks hits 150-store milestone in Vietnam",
        "url": "https://news.tuoitre.vn/starbucks-hits-150-store-milestone-in-vietnam-103260102133116485.htm",
        "date": "2026-01-02"
      },
      {
        "publisher": "VnExpress International",
        "title": "Starbucks set to open 100th store in Vietnam",
        "url": "https://e.vnexpress.net/news/companies/starbucks-set-to-open-100th-store-in-vietnam-4556084.html",
        "date": "2023-01-03"
      },
      {
        "publisher": "World Coffee Portal",
        "title": "Maxim's Group opens 1,000th licensed Starbucks store in East Asia",
        "url": "https://www.worldcoffeeportal.com/news/maxims-group-opens-1-000th-licensed-starbucks-store-in-east-asia/",
        "date": "2024-09-03"
      },
      {
        "publisher": "Vietcetera",
        "title": "The $1.3B Paradox: Why Global Beverage Chains Keep Struggling In Vietnam",
        "url": "https://vietcetera.com/en/the-13b-paradox-why-global-beverage-chains-keep-struggling-in-vietnam",
        "date": "2026-09-01 (year inferred from content)"
      }
    ]
  },
  {
    "id": "burger-king-vn",
    "company": "Burger King",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 2012,
    "route": "franchise",
    "partner": "Imex Pan Pacific Group (IPP) unit, reported as BKV / Blue Kite Food & Beverage Services Co. / Vietnam Food and Beverage Services Co.",
    "outcome": "mixed",
    "title": {
      "zh": "2012 年经 IPP 特许进入，原计划开 60 家，2026 年仅剩 4 家",
      "en": "Entered in 2012 through a franchise run by an IPP unit, planning 60 stores by 2017; by April 2026 four remained, all in Ho Chi Minh City",
      "es": "Entró en 2012 con una franquicia de una filial de IPP y un plan de 60 locales para 2017; en abril de 2026 quedaban cuatro, todos en Ciudad Ho Chi Minh"
    },
    "story": {
      "zh": "Burger King 2012 年通过 Imex Pan Pacific Group（IPP）旗下公司的特许经营进入越南，计划投资 4000 万美元，到 2017 年开 60 家餐厅。到 2016 年 1 月只开出 16 家，并已关闭岘港、胡志明市和河内的部分门店。2024 年 10 月，胡志明市 Pham Ngu Lao 街的旗舰店关闭，剩 10 家。2026 年 4 月，它关闭了河内全部门店，只剩胡志明市 4 家。",
      "en": "Burger King entered Vietnam in 2012 through a franchise run by a unit of Imex Pan Pacific Group (IPP), with a plan to invest US$40 million and open 60 restaurants by 2017. By January 2016 it had opened only 16 and had closed outlets in Da Nang, Ho Chi Minh City and Hanoi. In October 2024 its Pham Ngu Lao flagship in Ho Chi Minh City closed, leaving 10 stores. In April 2026 it closed all its Hanoi locations, leaving four outlets in Ho Chi Minh City.",
      "es": "Burger King entró en Vietnam en 2012 mediante una franquicia operada por una filial de Imex Pan Pacific Group (IPP), con un plan de invertir USD 40 millones y abrir 60 restaurantes hasta 2017. En enero de 2016 solo había abierto 16 y ya había cerrado locales en Da Nang, Ciudad Ho Chi Minh y Hanói. En octubre de 2024 cerró su local insignia de Pham Ngu Lao, en Ciudad Ho Chi Minh, y quedaron 10. En abril de 2026 cerró todos sus locales de Hanói y le quedaron cuatro en Ciudad Ho Chi Minh."
    },
    "steps": [
      {
        "year": 2012,
        "text": {
          "zh": "经 IPP 特许经营进入，计划投资 4000 万美元，2017 年前开 60 家",
          "en": "Entered through an IPP franchise, planning US$40 million of investment and 60 stores by 2017",
          "es": "Entró mediante una franquicia de IPP, con un plan de USD 40 millones de inversión y 60 locales hasta 2017"
        }
      },
      {
        "year": 2016,
        "text": {
          "zh": "截至 1 月只开出 16 家；岘港（2014 年）、胡志明市和河内（2015—2016 年）已有门店关闭",
          "en": "Only 16 stores opened by January; closures in Da Nang (2014), Ho Chi Minh City and Hanoi (2015-2016)",
          "es": "Solo 16 locales abiertos en enero; cierres en Da Nang (2014), Ciudad Ho Chi Minh y Hanói (2015-2016)"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "10 月关闭 2013 年开业的 Pham Ngu Lao 旗舰店，剩 10 家",
          "en": "Pham Ngu Lao flagship, opened in 2013, closed in October; 10 stores remained",
          "es": "En octubre cerró el local insignia de Pham Ngu Lao, abierto en 2013; quedaron 10"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "4 月关闭河内全部门店，只剩胡志明市 4 家",
          "en": "Closed all Hanoi stores in April; four outlets remained in Ho Chi Minh City",
          "es": "En abril cerró todos sus locales de Hanói; quedaron cuatro en Ciudad Ho Chi Minh"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "4",
        "en": "4",
        "es": "4"
      },
      "label": {
        "zh": "越南剩余门店数，全部在胡志明市；2012 年的计划是 2017 年前开 60 家",
        "en": "Stores left in Vietnam, all in Ho Chi Minh City, against a 2012 plan of 60 by 2017",
        "es": "Locales que quedan en Vietnam, todos en Ciudad Ho Chi Minh, frente al plan de 2012 de tener 60 en 2017"
      },
      "asOf": "2026-04"
    },
    "hard": {
      "zh": "它从机场、商场和中心街道等黄金地段起步，租金高、客流不稳定，拖累了利润；对许多越南人来说，汉堡也并非日常餐食。加入米饭和炸鸡帮助不大，因为消费者已经在 KFC 和 Lotteria 买这些；严格的全球采购和制作标准，也让它的成本高于更灵活的本土连锁。",
      "en": "It started in premium sites such as airports, malls and central streets, where high rents and uneven foot traffic hurt profits, and burgers are not an everyday meal for many Vietnamese. Adding rice and fried chicken did not help much because consumers already bought those at KFC and Lotteria, and strict global sourcing and preparation standards raised costs compared with more flexible local chains.",
      "es": "Empezó en ubicaciones premium como aeropuertos, centros comerciales y calles céntricas, donde los alquileres altos y el flujo irregular de clientes afectaron la rentabilidad, y para muchos vietnamitas la hamburguesa no es una comida diaria. Añadir arroz y pollo frito ayudó poco porque los consumidores ya los compraban en KFC y Lotteria, y las estrictas normas globales de abastecimiento y preparación elevaron los costos frente a cadenas locales más flexibles."
    },
    "lesson": {
      "zh": "进入时定的开店目标（这里是 2017 年前开 60 家）能否实现，取决于产品能否成为当地人的日常消费。先在少数几个点位摸清需求和租金，再决定是否进驻黄金地段。",
      "en": "A store target set at entry, 60 by 2017 here, means little if the product is not an everyday purchase locally. Test demand and rent levels in a few sites before committing to premium locations.",
      "es": "Una meta de locales fijada al entrar, aquí 60 para 2017, significa poco si el producto no es una compra cotidiana en el mercado local. Pruebe la demanda y el nivel de alquileres en pocos puntos antes de comprometerse con ubicaciones premium."
    },
    "status": {
      "zh": "持续收缩：2026 年 4 月退出河内，只剩胡志明市 4 家门店；2026 年 5 月的报道称胡志明市只剩寥寥几家。",
      "en": "Shrinking: it left Hanoi in April 2026, leaving four outlets in Ho Chi Minh City; a May 2026 report described only a handful remaining there.",
      "es": "En retroceso: salió de Hanói en abril de 2026 y le quedan cuatro locales en Ciudad Ho Chi Minh; un informe de mayo de 2026 hablaba de apenas unos pocos allí."
    },
    "sources": [
      {
        "publisher": "VietNamNet",
        "title": "Is Burger King leaving Vietnam after closing several restaurants?",
        "url": "https://vietnamnet.vn/en/is-burger-king-leaving-vietnam-after-closing-several-restaurants-E150647.html",
        "date": "2016-01-29"
      },
      {
        "publisher": "Vietnam Investment Review",
        "title": "Burger King shutters flagship in Ho Chi Minh City",
        "url": "https://vir.com.vn/burger-king-shutters-flagship-in-ho-chi-minh-city-115591.html",
        "date": "2024-10-08"
      },
      {
        "publisher": "The Investor",
        "title": "Burger King exits Hanoi amid intense competition in Vietnam",
        "url": "https://theinvestor.vn/burger-king-exits-hanoi-amid-intense-competition-in-vietnam-d18803.html",
        "date": "2026-04-08"
      },
      {
        "publisher": "Viet Nam News (Bizhub)",
        "title": "American burger chains struggle to adapt in Viet Nam's price-sensitive market",
        "url": "https://bizhub.vietnamnews.vn/american-burger-chains-struggle-to-adapt-in-viet-nam39s-price-sensitive-market-post403248.html",
        "date": "2026-05-16"
      }
    ]
  },
  {
    "id": "gap-vn",
    "company": "Gap Inc.",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "apparel",
    "mode": "b2c",
    "size": "large",
    "year": 2011,
    "route": "franchise",
    "partner": "Imex Pan Pacific Group (IPP) / its fashion unit ACFC",
    "outcome": "steady",
    "title": {
      "zh": "2011 年经 IPP 特许进入越南，2026 年仍由其旗下 ACFC 销售",
      "en": "Entered through a 2011 franchise deal with IPP; in 2026 Gap and Banana Republic are still sold by IPP’s fashion unit ACFC",
      "es": "Entró con un acuerdo de franquicia con IPP en 2011; en 2026 Gap y Banana Republic siguen a la venta a través de ACFC, la filial de moda de IPP"
    },
    "story": {
      "zh": "2011 年 8 月，Gap Inc. 宣布通过特许经营渠道与 Imex Pan Pacific（IPP）合作进入越南，称 IPP 是越南最大的企业集团之一；计划 2011 年 10 月起在胡志明市开两家 Gap 店，2012 年进入河内，2012 年底引入 Banana Republic。2017 年 6 月，IPP 旗下时装公司 ACFC 在胡志明市 Vincom Center 开出越南第一家 Old Navy，越南由此成为 Old Navy 第八个海外特许经营市场。2026 年 11 月，Gap 和 Banana Republic 出现在 ACFC 的黑色星期五促销中；ACFC 通过 250 多家门店经营 25 个以上的国际品牌。",
      "en": "In August 2011 Gap Inc. announced it would enter Vietnam through its franchise channel with Imex Pan Pacific (IPP), which it described as one of Vietnam’s largest conglomerates, with two Gap stores in Ho Chi Minh City from October 2011, Hanoi stores in 2012 and Banana Republic in late 2012. In June 2017 IPP’s fashion subsidiary ACFC opened Vietnam’s first Old Navy store at Vincom Center in Ho Chi Minh City, making Vietnam Old Navy’s eighth overseas franchised market. In November 2026 Gap and Banana Republic were among the brands in ACFC’s Black Friday campaign; ACFC distributes more than 25 international brands through more than 250 stores.",
      "es": "En agosto de 2011 Gap Inc. anunció su entrada en Vietnam mediante su canal de franquicias con Imex Pan Pacific (IPP), a la que describió como uno de los mayores conglomerados del país, con dos tiendas Gap en Ciudad Ho Chi Minh a partir de octubre de 2011, tiendas en Hanói en 2012 y Banana Republic a finales de 2012. En junio de 2017 ACFC, la filial de moda de IPP, abrió la primera tienda Old Navy de Vietnam en el Vincom Center de Ciudad Ho Chi Minh, con lo que Vietnam pasó a ser el octavo mercado internacional franquiciado de Old Navy. En noviembre de 2026 Gap y Banana Republic figuraban entre las marcas de la campaña de Black Friday de ACFC, que distribuye más de 25 marcas internacionales en más de 250 tiendas."
    },
    "steps": [
      {
        "year": 2011,
        "text": {
          "zh": "宣布与 IPP 的特许经营合作：10 月起在胡志明市开两家 Gap 店，2012 年进入河内，2012 年底引入 Banana Republic",
          "en": "Franchise deal with IPP announced: two Gap stores in Ho Chi Minh City from October, Hanoi in 2012, Banana Republic in late 2012",
          "es": "Anuncio de la franquicia con IPP: dos tiendas Gap en Ciudad Ho Chi Minh desde octubre, Hanói en 2012 y Banana Republic a finales de 2012"
        }
      },
      {
        "year": 2017,
        "text": {
          "zh": "IPP 旗下特许经营商 ACFC 在胡志明市开出第一家 Old Navy",
          "en": "Franchisee ACFC, an IPP subsidiary, opened the first Old Navy store in Ho Chi Minh City",
          "es": "ACFC, filial franquiciada de IPP, abrió la primera tienda Old Navy en Ciudad Ho Chi Minh"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "Gap 和 Banana Republic 参加 ACFC 的黑色星期五促销（11 月）",
          "en": "Gap and Banana Republic included in ACFC’s Black Friday campaign (November)",
          "es": "Gap y Banana Republic, incluidas en la campaña de Black Friday de ACFC (noviembre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "250+",
        "en": "250+",
        "es": "250+"
      },
      "label": {
        "zh": "特许经营伙伴 ACFC 经营的门店数，涵盖 25 个以上国际品牌，并非都是 Gap 门店",
        "en": "Stores run by franchise partner ACFC across more than 25 international brands, not Gap stores alone",
        "es": "Tiendas que opera el socio franquiciado ACFC con más de 25 marcas internacionales, no solo de Gap"
      },
      "asOf": "2026-11"
    },
    "hard": null,
    "lesson": {
      "zh": "经营多个国际品牌的特许经营商，可以陆续引入你旗下的更多品牌，ACFC 在 2017 年开出 Old Navy 就是一例。一开始就要谈清楚特许经营覆盖哪些品牌和城市。",
      "en": "A multi-brand franchisee can carry more of your labels over time, as ACFC did when it opened Old Navy in 2017. Agree at the start which brands and cities the franchise covers.",
      "es": "Un franquiciado multimarca puede llevar más de sus marcas con el tiempo, como hizo ACFC al abrir Old Navy en 2017. Acuerde desde el principio qué marcas y ciudades cubre la franquicia."
    },
    "status": {
      "zh": "Gap 和 Banana Republic 仍由特许经营伙伴 ACFC（IPP 集团）销售，并参加了 2026 年 11 月的黑色星期五促销；未找到 Gap 单独的门店数，也未找到 Old Navy 的现状。",
      "en": "Gap and Banana Republic are still sold through franchise partner ACFC (IPP Group), which included them in its November 2026 Black Friday campaign. No Gap-only store count or current Old Navy status was found.",
      "es": "Gap y Banana Republic se siguen vendiendo a través del socio franquiciado ACFC (IPP Group), que las incluyó en su campaña de Black Friday de noviembre de 2026. No se encontró un recuento de tiendas solo de Gap ni la situación actual de Old Navy."
    },
    "sources": [
      {
        "publisher": "Gap Inc.",
        "title": "Gap Inc. Expands in Asia Pacific with First Stores in Vietnam and Guam",
        "url": "https://www.gapinc.com/en-us/articles/2011/08/gap-inc-expands-in-asia-pacific-with-first-stores-",
        "date": "2011-08-22"
      },
      {
        "publisher": "Inside Retail Asia",
        "title": "Old Navy Vietnam opens first store",
        "url": "https://insideretail.asia/2017/06/12/old-navy-vietnam-opens-first-store/",
        "date": "2017-06-12"
      },
      {
        "publisher": "Vietbao",
        "title": "16 thuong hieu quoc te giam den 80% dip Black Friday",
        "url": "https://vietbao.vn/16-thuong-hieu-quoc-te-giam-den-80-dip-black-friday-616816.html",
        "date": "2026-11-23"
      }
    ]
  },
  {
    "id": "ford-vn",
    "company": "Ford",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "auto",
    "mode": "b2b",
    "size": "large",
    "year": 1995,
    "route": "jv",
    "partner": "Song Cong Diesel Company",
    "outcome": "growing",
    "title": {
      "zh": "1995 年合资进入，2025 年在越南交付 50,450 辆，创纪录",
      "en": "Entered in 1995 through a 75/25 joint venture with Song Cong Diesel and delivered a record 50,450 vehicles in Vietnam in 2025",
      "es": "Entró en 1995 con una empresa conjunta 75/25 con Song Cong Diesel y en 2025 entregó un récord de 50.450 vehículos en Vietnam"
    },
    "story": {
      "zh": "Ford 1995 年通过合资进入越南，Ford 持股 75%，越南企业 Song Cong Diesel 持股 25%。海阳组装厂 1997 年底投产，设计产能每年 14,000 辆，当时 Ford 只有 3 家经销商。2020 年一项 8200 万美元的扩建把产能提高到每年 40,000 辆，到 2025 年经销商和分支机构增至 56 家。Ford 越南 2024 年销量创纪录，达 42,175 辆；2025 年交付 50,450 辆，增长 20%，再创纪录，市场份额 8.6%。",
      "en": "Ford entered Vietnam in 1995 through a joint venture in which it holds 75% and Vietnamese firm Song Cong Diesel 25%. Its Hai Duong assembly plant began operating in late 1997 with a design capacity of 14,000 vehicles a year, when Ford had three dealers. An $82 million expansion in 2020 raised capacity to 40,000 vehicles a year, and by 2025 the network had 56 dealers and branches. Ford Vietnam sold a record 42,175 vehicles in 2024 and delivered a record 50,450 in 2025, up 20%, for an 8.6% market share.",
      "es": "Ford entró en Vietnam en 1995 con una empresa conjunta en la que tiene el 75 % y la vietnamita Song Cong Diesel el 25 %. Su planta de ensamblaje de Hai Duong empezó a operar a finales de 1997 con una capacidad de diseño de 14.000 vehículos al año, cuando Ford contaba con tres concesionarios. Una ampliación de USD 82 millones en 2020 elevó la capacidad a 40.000 vehículos al año, y en 2025 la red sumaba 56 concesionarios y sucursales. Ford Vietnam vendió un récord de 42.175 vehículos en 2024 y entregó un nuevo récord de 50.450 en 2025, un 20 % más, con una cuota de mercado del 8,6 %."
    },
    "steps": [
      {
        "year": 1995,
        "text": {
          "zh": "成立合资公司：Ford 持股 75%，Song Cong Diesel 持股 25%",
          "en": "Joint venture formed: Ford 75%, Song Cong Diesel 25%",
          "es": "Se creó la empresa conjunta: Ford 75 %, Song Cong Diesel 25 %"
        }
      },
      {
        "year": 1997,
        "text": {
          "zh": "海阳工厂投产，设计产能每年 14,000 辆",
          "en": "Hai Duong plant began operating, with a design capacity of 14,000 vehicles a year",
          "es": "La planta de Hai Duong empezó a operar, con una capacidad de diseño de 14.000 vehículos al año"
        }
      },
      {
        "year": 2020,
        "text": {
          "zh": "8200 万美元扩建，产能提高到每年 40,000 辆",
          "en": "$82 million expansion raised capacity to 40,000 vehicles a year",
          "es": "Una ampliación de USD 82 millones elevó la capacidad a 40.000 vehículos al año"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "进入越南 30 年，经销商从 1997 年的 3 家增至 56 家",
          "en": "30 years in Vietnam, with 56 dealers, up from three in 1997",
          "es": "30 años en Vietnam, con 56 concesionarios frente a tres en 1997"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "交付 50,450 辆，创纪录，市场份额 8.6%",
          "en": "Record 50,450 vehicles delivered, an 8.6% market share",
          "es": "Récord de 50.450 vehículos entregados y cuota de mercado del 8,6 %"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "50,450",
        "en": "50,450",
        "es": "50.450"
      },
      "label": {
        "zh": "2025 年在越南交付的汽车数量，创纪录，同比增长 20%",
        "en": "Vehicles delivered in Vietnam in 2025, a record and up 20%",
        "es": "Vehículos entregados en Vietnam en 2025, un récord y un 20 % más"
      },
      "asOf": "2026-02"
    },
    "hard": null,
    "lesson": {
      "zh": "合资建厂投入很大，小卖家可以借鉴的是逐步扩大经销网络：Ford 在越南的经销商从 1997 年的 3 家增加到 2025 年的 56 家。",
      "en": "A joint venture with its own factory is a large commitment. What a smaller seller can copy is building the dealer network step by step: Ford went from three dealers in Vietnam in 1997 to 56 by 2025.",
      "es": "Una empresa conjunta con fábrica propia es un compromiso grande. Lo que una empresa más pequeña puede imitar es ampliar la red de concesionarios paso a paso: Ford pasó de tres concesionarios en Vietnam en 1997 a 56 en 2025."
    },
    "status": {
      "zh": "持续运营并在增长：2025 年交付 50,450 辆，创纪录，市场份额 8.6%（2026 年 2 月公布）。",
      "en": "Operating and growing: record 50,450 vehicles delivered and 8.6% market share in 2025 (reported February 2026).",
      "es": "En operación y en crecimiento: récord de 50.450 vehículos entregados y cuota de mercado del 8,6 % en 2025 (informado en febrero de 2026)."
    },
    "sources": [
      {
        "publisher": "The Investor",
        "title": "Ford lauded for $208 mln Vietnam investment, urged to do more",
        "url": "https://theinvestor.vn/ford-lauded-for-208-mln-vietnam-investment-urged-to-do-more-d8259.html",
        "date": "2024-01-17"
      },
      {
        "publisher": "The World and Vietnam Report (Baoquocte)",
        "title": "Ford Vietnam: A symbol of success in US-Vietnam cooperation",
        "url": "https://en.baoquocte.vn/ford-vietnam-a-symbol-of-success-in-us-vietnam-cooperation-331256.html",
        "date": "2025-10-17"
      },
      {
        "publisher": "Ford Motor Company",
        "title": "Vietnam Celebrates 30 Years",
        "url": "https://www.at.ford.com/us/en/home/news-media/news/2025/8/vietnam-celebrates-30-years.html",
        "date": "2025-08-18"
      },
      {
        "publisher": "Ford Motor Company",
        "title": "Record Year for Ford Vietnam: 50,450 Vehicles Delivered in 2025",
        "url": "https://www.at.ford.com/us/en/home/news-media/news/2026/2/record-year-for-ford-vietnam--50-450-vehicles-delivered-in-2025-.html",
        "date": "2026-02-06"
      }
    ]
  },
  {
    "id": "apple-vn",
    "company": "Apple",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "vn",
    "category": "electronics",
    "mode": "b2c",
    "size": "large",
    "year": null,
    "route": "distributor",
    "partner": "Authorized resellers incl. FPT Shop and The Gioi Di Dong (Mobile World); eDiGi (IPP-backed, closed 2023)",
    "outcome": "steady",
    "title": {
      "zh": "经 FPT Shop 等授权经销商销售，2023 年 5 月开通越南官方网店",
      "en": "Sold through authorized resellers such as FPT Shop and Mobile World, then opened its own Apple Store online in Vietnam in May 2023",
      "es": "Vendía a través de revendedores autorizados como FPT Shop y Mobile World, y en mayo de 2023 abrió su propia Apple Store en línea en Vietnam"
    },
    "story": {
      "zh": "Apple 在越南通过 FPT Shop、The Gioi Di Dong（Mobile World）等授权经销商销售。2018 年，由 Imex Pan Pacific Group 投资的 eDiGi 开业，是越南第一家达到 Apple 优质经销商和授权服务商标准的门店。2023 年 5 月 17 日，Apple 宣布在越南开通 Apple Store 在线商店，提供越南语服务、以旧换新，以及通过 MoMo 电子钱包最长 24 个月的分期付款。同一天 eDiGi 宣布关闭，VietNamNet 将此与手机销量大幅下滑联系起来。开通之初，Apple 官网价格高于几家大型经销商。",
      "en": "Apple sold in Vietnam through authorized resellers such as FPT Shop and The Gioi Di Dong (Mobile World). In 2018 eDiGi, backed by Imex Pan Pacific Group, opened as Vietnam’s first store built to Apple’s premium-reseller and service-provider standards. On 17 May 2023 Apple announced its own Apple Store online in Vietnam, with Vietnamese-language help, trade-in and up to 24 months of financing through the MoMo e-wallet. eDiGi announced its closure the same day, which VietNamNet linked to a sharp fall in phone sales. At launch, Apple’s own online prices were higher than those of the big resellers.",
      "es": "Apple vendía en Vietnam a través de revendedores autorizados como FPT Shop y The Gioi Di Dong (Mobile World). En 2018 eDiGi, respaldada por Imex Pan Pacific Group, abrió como la primera tienda de Vietnam que cumplía los estándares de Apple para revendedores premium y proveedores de servicio. El 17 de mayo de 2023 Apple anunció su propia Apple Store en línea en Vietnam, con ayuda en vietnamita, programa de entrega de equipos usados y financiación de hasta 24 meses con la billetera electrónica MoMo. Ese mismo día eDiGi anunció su cierre, que VietNamNet relacionó con una fuerte caída de las ventas de teléfonos. En el lanzamiento, los precios de la tienda en línea de Apple eran más altos que los de los grandes revendedores."
    },
    "steps": [
      {
        "year": 2018,
        "text": {
          "zh": "IPP 投资的 eDiGi 开业，是越南第一家达到 Apple 优质经销商标准的门店",
          "en": "eDiGi, Vietnam’s first store built to Apple’s premium-reseller standard, opened with IPP investment",
          "es": "Abrió eDiGi, la primera tienda de Vietnam con el estándar de revendedor premium de Apple, con inversión de IPP"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "5 月 17 日 eDiGi 宣布关闭，比在线商店开通早一天",
          "en": "eDiGi announced its closure on 17 May, one day before the online store opened",
          "es": "eDiGi anunció su cierre el 17 de mayo, un día antes de que abriera la tienda en línea"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "Apple Store 在线商店在越南开通，提供越南语服务、以旧换新和 MoMo 最长 24 个月分期",
          "en": "Apple Store online opened in Vietnam with Vietnamese-language support, trade-in and up to 24 months of MoMo financing",
          "es": "Abrió la Apple Store en línea en Vietnam, con atención en vietnamita, entrega de equipos usados y financiación de hasta 24 meses con MoMo"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "2799 万 vs 2479 万越南盾",
        "en": "VND27.99m vs 24.79m",
        "es": "27,99 vs 24,79 millones de VND"
      },
      "label": {
        "zh": "开通时 iPhone 14 Pro 128GB 在 Apple 官网与经销商 The Gioi Di Dong 的售价",
        "en": "Price of an iPhone 14 Pro 128GB on Apple’s own online store vs at reseller The Gioi Di Dong, at launch",
        "es": "Precio del iPhone 14 Pro de 128 GB en la tienda en línea de Apple frente al revendedor The Gioi Di Dong, en el lanzamiento"
      },
      "asOf": "2023-05"
    },
    "hard": {
      "zh": "第一家达到优质标准的经销商 eDiGi 在手机销量大幅下滑中于 2023 年 5 月关闭，VietNamNet 也质疑单一品牌门店模式在越南是否行得通。Apple 开通自己的网店时，大型经销商卖同款手机的价格更低。",
      "en": "Its first premium-standard reseller, eDiGi, closed in May 2023 amid a sharp fall in phone sales, and VietNamNet questioned whether a single-brand store model works in Vietnam. When Apple launched its own online store, the big resellers were selling the same phones for less.",
      "es": "Su primer revendedor con estándar premium, eDiGi, cerró en mayo de 2023 en medio de una fuerte caída de las ventas de teléfonos, y VietNamNet cuestionó que el modelo de tienda monomarca funcione en Vietnam. Cuando Apple lanzó su tienda en línea, los grandes revendedores vendían los mismos teléfonos más baratos."
    },
    "lesson": {
      "zh": "在已有成熟经销商的市场开自营网店，要预料到经销商可能卖得更便宜：开通时，同一款 iPhone 在 Apple 官网的价格高于大型经销商。单一品牌门店也要算清销量风险，eDiGi 就是在手机销量大幅下滑时关闭的。",
      "en": "If you open your own online store where established resellers already sell your product, expect them to undercut you: at launch, Apple’s own price for one iPhone model was higher than the big resellers’. A single-brand store also needs enough volume to survive; eDiGi closed during a sharp fall in phone sales.",
      "es": "Si abre su propia tienda en línea donde ya venden revendedores consolidados, cuente con que vendan más barato: en el lanzamiento, el precio de Apple para un modelo de iPhone era más alto que el de los grandes revendedores. Una tienda monomarca también necesita volumen suficiente; eDiGi cerró durante una fuerte caída de las ventas de teléfonos."
    },
    "status": {
      "zh": "截至 2023 年 5 月，通过授权经销商和自营的 Apple Store 在线商店销售；此后的变化不在所查来源范围内。",
      "en": "As of May 2023, sold through authorized resellers and its own Apple Store online. Later changes were not covered by the sources reviewed.",
      "es": "A mayo de 2023, vendía a través de revendedores autorizados y de su propia Apple Store en línea. Las fuentes revisadas no cubren cambios posteriores."
    },
    "sources": [
      {
        "publisher": "Apple Newsroom",
        "title": "Apple launches Apple Store online in Vietnam",
        "url": "https://www.apple.com/newsroom/2023/05/apple-launches-apple-store-online-in-vietnam/",
        "date": "2023-05-17"
      },
      {
        "publisher": "VietNamNet",
        "title": "Online Apple Store opens in Vietnam, one Apple reseller shuts down on slow sales",
        "url": "https://vietnamnet.vn/en/online-apple-store-opens-in-vietnam-one-apple-reseller-shuts-down-on-slow-sales-2145365.html",
        "date": "2023-05-21"
      }
    ]
  },
  {
    "id": "medi-dyne-my",
    "company": "Medi-Dyne",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "medical",
    "mode": "b2b",
    "size": "sme",
    "year": 2023,
    "route": "distributor",
    "partner": "SH Global Marketing",
    "outcome": "steady",
    "title": {
      "zh": "确定合作前先请美国商务部核查马来西亚经销商，2023 年 6 月发出首单",
      "en": "Had the U.S. Commercial Service vet a Malaysian distributor before committing, then shipped its first order in June 2023",
      "es": "Pidió al U.S. Commercial Service verificar a un distribuidor malasio antes de comprometerse y envió su primer pedido en junio de 2023"
    },
    "story": {
      "zh": "Medi-Dyne 是美国得克萨斯州北部的护具、压缩袖套和足部支撑产品制造商。一家马来西亚公司希望在东南亚各地经销 Medi-Dyne 的产品，Medi-Dyne 想在确定合作前先核实对方。美国商务部商业服务处（U.S. Commercial Service）达拉斯—沃思堡办公室和驻马来西亚办公室对这家公司做了尽职调查，出具“国际企业档案”（International Company Profile）报告，认为 SH Global Marketing 与 Medi-Dyne 高度匹配。2023 年 6 月，Medi-Dyne 向马来西亚发出首批订单。",
      "en": "Medi-Dyne, a North Texas maker of braces, compression sleeves and foot supports, wanted to vet a Malaysian firm that hoped to distribute its products across Southeast Asia before committing to a partnership. The U.S. Commercial Service offices in Dallas-Fort Worth and Malaysia prepared a due diligence report on the firm (an International Company Profile), which identified SH Global Marketing as a strong match. Medi-Dyne shipped its first order to Malaysia in June 2023.",
      "es": "Medi-Dyne, fabricante del norte de Texas de órtesis, mangas de compresión y soportes para el pie, quiso evaluar a una empresa malasia que quería distribuir sus productos en todo el Sudeste Asiático antes de comprometerse. Las oficinas del U.S. Commercial Service en Dallas-Fort Worth y en Malasia elaboraron un informe de diligencia debida sobre la empresa (un International Company Profile), que identificó a SH Global Marketing como un socio muy adecuado. Medi-Dyne envió su primer pedido a Malasia en junio de 2023."
    },
    "steps": [
      {
        "year": null,
        "text": {
          "zh": "美国商务部商业服务处出具尽职调查报告，认为经销商 SH Global Marketing 高度匹配",
          "en": "U.S. Commercial Service due diligence report identifies SH Global Marketing as a strong distributor match",
          "es": "Un informe de diligencia debida del U.S. Commercial Service identifica a SH Global Marketing como distribuidor muy adecuado"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "6 月向马来西亚发出首批订单",
          "en": "First order shipped to Malaysia (June)",
          "es": "Primer pedido enviado a Malasia (junio)"
        }
      }
    ],
    "figure": null,
    "hard": null,
    "lesson": {
      "zh": "外国公司提出在整个区域经销你的产品时，可以先请本国的官方贸易服务机构对其做尽职调查，核实之后再确定合作。",
      "en": "When a foreign firm asks to distribute your products across a region, a due diligence report from your home government’s trade office is one way to check it before you commit.",
      "es": "Si una empresa extranjera propone distribuir sus productos en toda una región, un informe de diligencia debida de la oficina comercial de su propio gobierno permite verificarla antes de comprometerse."
    },
    "status": {
      "zh": "通过经销商 SH Global Marketing 销售，2023 年 6 月发出首单；此后未见公开更新（trade.gov 的报道未注明日期）。",
      "en": "Sells through distributor SH Global Marketing; first order shipped June 2023. No later public update found (the trade.gov story is undated).",
      "es": "Vende a través del distribuidor SH Global Marketing; primer pedido enviado en junio de 2023. No se encontró información pública posterior (la nota de trade.gov no tiene fecha)."
    },
    "sources": [
      {
        "publisher": "International Trade Administration (trade.gov)",
        "title": "Texas Business Brings Pain Relief to Malaysia",
        "url": "https://www.trade.gov/success-story/texas-business-brings-pain-relief-malaysia",
        "date": "undated"
      },
      {
        "publisher": "Medi-Dyne",
        "title": "Medi-Dyne Acquires Cho-Pat",
        "url": "https://medi-dyne.com/blogs/posts/medi-dyne-acquires-cho-pat-support-products",
        "date": "2012-09-22"
      }
    ]
  },
  {
    "id": "ramper-innovations-my",
    "company": "Ramper Innovations",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "machinery",
    "mode": "b2b",
    "size": "sme",
    "year": 2023,
    "route": "distributor",
    "partner": "HEE Group",
    "outcome": "steady",
    "title": {
      "zh": "借助美国商务部进入马来西亚，经销商先行买下两套设备向航空公司推销",
      "en": "Entered Malaysia with U.S. Commercial Service help; its distributor bought two units on speculation to pitch to an airline",
      "es": "Entró en Malasia con apoyo del U.S. Commercial Service; su distribuidor compró dos unidades por anticipado para ofrecerlas a una aerolínea"
    },
    "story": {
      "zh": "Ramper Innovations 位于阿拉斯加州乡村地区的锡特卡（Sitka），生产行李传送带坡道系统 TISABAS。2023 年 1 月，公司把国际销售列为增长重点，并与美国商务部商业服务处阿拉斯加办公室合作进入马来西亚。美国驻吉隆坡大使馆的商务团队就当地市场、经销商和法规为公司提供咨询，还给出马来西亚海关与监管指引，以及接触马来西亚标准与工业研究院（SIRIM）的渠道。马来西亚经销商 HEE Group 先行买下两套 TISABAS 备货，准备向 Malaysian Airlines 推销，演示也已排定。为应对增加的销售和行政工作，Ramper 新设了两个岗位。",
      "en": "Ramper Innovations, a rural business in Sitka, Alaska, makes TISABAS, a luggage belt ramp system. In January 2023 it made international sales a growth priority and worked with U.S. Commercial Service Alaska to enter Malaysia. The commercial team at the U.S. Embassy in Kuala Lumpur advised it on the market, distributors and regulations and gave it Malaysian customs and regulatory guidelines and access to SIRIM, Malaysia’s standards and industrial research institute. Malaysian distributor HEE Group bought two TISABAS units on speculation for potential sales to Malaysian Airlines, and a demonstration was scheduled. Ramper created two new positions to support its growing sales and administrative work.",
      "es": "Ramper Innovations, una empresa rural de Sitka (Alaska), fabrica TISABAS, un sistema de rampa con cinta para equipaje. En enero de 2023 convirtió las ventas internacionales en prioridad de crecimiento y trabajó con el U.S. Commercial Service en Alaska para entrar en Malasia. El equipo comercial de la Embajada de EE. UU. en Kuala Lumpur la asesoró sobre el mercado, los distribuidores y la normativa, y le dio pautas aduaneras y regulatorias malasias y acceso a SIRIM, el instituto malasio de normalización e investigación industrial. El distribuidor malasio HEE Group compró dos unidades de TISABAS por anticipado para posibles ventas a Malaysian Airlines, y se programó una demostración. Ramper creó dos puestos nuevos para atender el aumento de ventas y de trabajo administrativo."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "1 月把国际销售列为增长重点，开始与美国商务部商业服务处合作开拓马来西亚",
          "en": "Makes international sales a growth priority and starts working with the U.S. Commercial Service on Malaysia (January)",
          "es": "Convierte las ventas internacionales en prioridad y empieza a trabajar con el U.S. Commercial Service para Malasia (enero)"
        }
      },
      {
        "year": null,
        "text": {
          "zh": "美国驻吉隆坡大使馆商务团队提供咨询、海关与监管指引，以及接触 SIRIM 的渠道",
          "en": "Consultation with the U.S. Embassy commercial team in Kuala Lumpur; receives customs and regulatory guidelines and access to SIRIM",
          "es": "Asesoría del equipo comercial de la Embajada de EE. UU. en Kuala Lumpur; recibe pautas aduaneras y regulatorias y acceso a SIRIM"
        }
      },
      {
        "year": null,
        "text": {
          "zh": "经销商 HEE Group 先行买下两套 TISABAS 备货，演示已排定",
          "en": "Distributor HEE Group buys two TISABAS units on speculation; a demonstration is scheduled",
          "es": "El distribuidor HEE Group compra dos unidades de TISABAS por anticipado; se programa una demostración"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "2 套",
        "en": "2 units",
        "es": "2 unidades"
      },
      "label": {
        "zh": "经销商 HEE Group 先行买下、准备转售的 TISABAS 坡道系统",
        "en": "TISABAS ramp systems bought on speculation by distributor HEE Group",
        "es": "Rampas TISABAS compradas por anticipado por el distribuidor HEE Group"
      },
      "asOf": ""
    },
    "hard": {
      "zh": "海关检查和审批造成延误。美国商务部商业服务处为公司提供了马来西亚海关与监管指引，以及接触马来西亚标准与工业研究院（SIRIM）的渠道。",
      "en": "Customs inspections and approvals caused delays. The U.S. Commercial Service gave the company Malaysian customs and regulatory guidelines and access to SIRIM, Malaysia’s standards and industrial research institute.",
      "es": "Las inspecciones y aprobaciones aduaneras causaron retrasos. El U.S. Commercial Service le dio pautas aduaneras y regulatorias malasias y acceso a SIRIM, el instituto malasio de normalización e investigación industrial."
    },
    "lesson": {
      "zh": "出口设备要为海关检查和审批预留时间，尽早拿到当地的海关与监管指引，并了解标准机构（马来西亚为 SIRIM）的要求。经销商自己先买下设备再向客户推销，等于分担了一部分市场风险。",
      "en": "For equipment, allow time for customs inspections and approvals, get the local customs and regulatory guidelines early, and find out what the standards body (in Malaysia, SIRIM) requires. A distributor that buys units on speculation to pitch to its own customers takes on part of the market risk.",
      "es": "En equipos, conviene prever tiempo para las inspecciones y aprobaciones aduaneras, conseguir pronto las pautas aduaneras y regulatorias locales y averiguar qué exige el organismo de normalización (en Malasia, SIRIM). Un distribuidor que compra unidades por anticipado para ofrecerlas a sus clientes asume parte del riesgo comercial."
    },
    "status": {
      "zh": "与经销商 HEE Group 合作，已排定演示（trade.gov 报道，未注明日期）；此后未见公开更新。",
      "en": "Partnered with distributor HEE Group; a demonstration was scheduled (trade.gov story, undated). No later public update found.",
      "es": "Trabaja con el distribuidor HEE Group; se había programado una demostración (nota de trade.gov sin fecha). No se encontró información pública posterior."
    },
    "sources": [
      {
        "publisher": "International Trade Administration (trade.gov)",
        "title": "Alaska Business Expands Internationally with Support from the U.S. Commercial Service",
        "url": "https://www.trade.gov/success-story/alaska-business-expands-internationally-support-us-commercial-service",
        "date": "undated"
      }
    ]
  },
  {
    "id": "gssi-my",
    "company": "GSSI",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "electronics",
    "mode": "b2b",
    "size": "mid",
    "year": 2023,
    "route": "agent",
    "partner": "GPS Lands",
    "outcome": "steady",
    "title": {
      "zh": "经美国商务部配对签下代理 GPS Lands，首批订单超 36,000 美元",
      "en": "Signed Malaysian representative GPS Lands after U.S. Commercial Service matchmaking; initial orders topped $36,000",
      "es": "Firmó con el representante malasio GPS Lands tras reuniones organizadas por el U.S. Commercial Service; primeros pedidos de más de US$36.000"
    },
    "story": {
      "zh": "GSSI（Geophysical Survey Systems）是美国新罕布什尔州的探地雷达制造商，自 1990 年起为日本 OYO Corporation 旗下企业。2023 年 6 月，GSSI 联系美国商务部商业服务处新罕布什尔州办公室，希望在几个东南亚市场寻找新的代理。同年 9 月，商业服务处驻马来西亚办公室为其提供“金钥匙服务”（Gold Key Service），安排与七家合格潜在伙伴的配对会谈，并协助安排住宿和交通。2023 年 12 月，GSSI 与马来西亚公司 GPS Lands 签署代理协议（Representative Agreement）。双方合作的首批订单合计超过 36,000 美元，并计划在约三个月内在当地再办一场活动。",
      "en": "GSSI (Geophysical Survey Systems), a New Hampshire maker of ground penetrating radar owned by Japan’s OYO Corporation since 1990, contacted the U.S. Commercial Service New Hampshire office in June 2023 to find a new representative in several Southeast Asian markets. In September 2023 the Commercial Service office in Malaysia ran a Gold Key Service for GSSI, with matchmaking meetings with seven qualified potential partners and help with lodging and transport. In December 2023 GSSI signed a Representative Agreement with Malaysian firm GPS Lands. Initial orders from the relationship totaled more than $36,000, and the partners planned another event in the market within about three months.",
      "es": "GSSI (Geophysical Survey Systems), fabricante de radar de penetración terrestre de New Hampshire que pertenece a la japonesa OYO Corporation desde 1990, contactó en junio de 2023 con la oficina del U.S. Commercial Service en New Hampshire para encontrar un nuevo representante en varios mercados del Sudeste Asiático. En septiembre de 2023 la oficina del Commercial Service en Malasia le organizó un Gold Key Service, con reuniones con siete posibles socios calificados y apoyo con alojamiento y transporte. En diciembre de 2023 GSSI firmó un acuerdo de representación (Representative Agreement) con la empresa malasia GPS Lands. Los primeros pedidos de esa relación superaron los US$36.000, y los socios planearon otro evento en el mercado en unos tres meses."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "6 月请美国商务部商业服务处帮助寻找东南亚代理",
          "en": "Asks the U.S. Commercial Service to help find a Southeast Asian representative (June)",
          "es": "Pide ayuda al U.S. Commercial Service para encontrar un representante en el Sudeste Asiático (junio)"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "9 月在马来西亚使用金钥匙服务，与七家合格潜在伙伴会谈",
          "en": "Gold Key Service in Malaysia: meetings with seven qualified potential partners (September)",
          "es": "Gold Key Service en Malasia: reuniones con siete posibles socios calificados (septiembre)"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "12 月与 GPS Lands 签署代理协议",
          "en": "Signs a Representative Agreement with GPS Lands (December)",
          "es": "Firma un acuerdo de representación con GPS Lands (diciembre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "36,000+ 美元",
        "en": "$36,000+",
        "es": "US$36.000+"
      },
      "label": {
        "zh": "与 GPS Lands 于 2023 年 12 月签约后的首批订单",
        "en": "Initial orders from the GPS Lands relationship, after the December 2023 agreement",
        "es": "Primeros pedidos de la relación con GPS Lands, tras el acuerdo de diciembre de 2023"
      },
      "asOf": ""
    },
    "hard": null,
    "lesson": {
      "zh": "本国贸易服务机构组织的配对会谈，可以在一次行程中让你见到几家经过筛选的潜在伙伴，比较之后再选定代理。GSSI 在 2023 年 9 月见了七家合格的潜在伙伴，12 月签下代理。",
      "en": "A matchmaking programme run by your home government’s trade office can put several screened candidates in front of you on one trip, so you can compare them before choosing a representative. GSSI met seven qualified potential partners in September 2023 and signed a representative in December.",
      "es": "Un programa de reuniones de negocios de la oficina comercial de su propio gobierno puede presentarle varios candidatos ya evaluados en un solo viaje, para compararlos antes de elegir representante. GSSI se reunió con siete posibles socios calificados en septiembre de 2023 y firmó con un representante en diciembre."
    },
    "status": {
      "zh": "自 2023 年 12 月起由 GPS Lands 在马来西亚代理，首批订单超过 36,000 美元，并计划再办一场市场活动（trade.gov 报道，未注明日期）；此后未见公开更新。",
      "en": "Represented in Malaysia by GPS Lands since December 2023; initial orders over $36,000, with another market event planned (trade.gov story, undated). No later public update found.",
      "es": "Representada en Malasia por GPS Lands desde diciembre de 2023; primeros pedidos por más de US$36.000 y otro evento previsto en el mercado (nota de trade.gov sin fecha). No se encontró información pública posterior."
    },
    "sources": [
      {
        "publisher": "International Trade Administration (trade.gov)",
        "title": "Scanning for Success in Southeast Asia: GSSI Finds a New Partner",
        "url": "https://www.trade.gov/success-story/scanning-success-southeast-asia-gssi-finds-new-partner",
        "date": "undated"
      },
      {
        "publisher": "GSSI",
        "title": "About GSSI",
        "url": "https://geophysical.com/about-gssi",
        "date": "undated"
      }
    ]
  },
  {
    "id": "dermalogica-my",
    "company": "Dermalogica",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "beauty",
    "mode": "b2b",
    "size": "large",
    "year": 1989,
    "route": "distributor",
    "partner": "Esthetics International Group Bhd (EIG)",
    "outcome": "steady",
    "title": {
      "zh": "自 1989 年起由 EIG 独家经销，2025 年 1 月起再续约五年",
      "en": "Has sold in Malaysia through one exclusive distributor, EIG, since 1989; the agreement was renewed for five years from January 2025",
      "es": "Vende en Malasia a través de un único distribuidor exclusivo, EIG, desde 1989; el contrato se renovó por cinco años desde enero de 2025"
    },
    "story": {
      "zh": "Dermalogica 是美国专业护肤品牌，Unilever 于 2015 年同意将其收购。自 1989 年起，Esthetics International Group（EIG）一直是它在马来西亚的独家经销商。2020 年，EIG 通过自有的 94 家 AsterSpring 专业护肤沙龙、零售亭和百货专柜销售该品牌，另为 1,000 多家独立专业美容院供货，并把经销协议延长至 2024 年底。2024 年 12 月，EIG 签下新的马来西亚五年经销协议，自 2025 年 1 月 1 日生效；新加坡、印度尼西亚和文莱同样续约五年，泰国和香港续约两年。",
      "en": "Dermalogica, a US-based professional skin care brand that Unilever agreed to acquire in 2015, has had Esthetics International Group (EIG) as its exclusive distributor in Malaysia since 1989. In 2020 EIG sold the brand through 94 of its own AsterSpring salons, retail kiosks and department-store counters, also served over 1,000 independent professional salons, and extended the distributorship to the end of 2024. In December 2024 EIG signed a new five-year distributorship for Malaysia from January 1, 2025, with matching renewals for Singapore, Indonesia and Brunei and two-year renewals for Thailand and Hong Kong.",
      "es": "Dermalogica, marca estadounidense de cuidado profesional de la piel que Unilever acordó adquirir en 2015, tiene desde 1989 a Esthetics International Group (EIG) como distribuidor exclusivo en Malasia. En 2020 EIG vendía la marca en 94 salones, quioscos y mostradores en grandes almacenes de su propia red AsterSpring, atendía además a más de 1.000 salones profesionales independientes y prorrogó la distribución hasta finales de 2024. En diciembre de 2024 EIG firmó un nuevo contrato de distribución de cinco años para Malasia, vigente desde el 1 de enero de 2025, con renovaciones iguales para Singapur, Indonesia y Brunéi y de dos años para Tailandia y Hong Kong."
    },
    "steps": [
      {
        "year": 1989,
        "text": {
          "zh": "EIG 成为 Dermalogica 独家经销商",
          "en": "EIG becomes Dermalogica’s exclusive distributor",
          "es": "EIG pasa a ser distribuidor exclusivo de Dermalogica"
        }
      },
      {
        "year": 2020,
        "text": {
          "zh": "经销协议延长至 2024 年 12 月 31 日；EIG 有 94 个自有 AsterSpring 网点，另为 1,000 多家独立美容院供货",
          "en": "Distributorship extended to December 31, 2024; EIG has 94 own AsterSpring outlets and serves over 1,000 independent salons",
          "es": "Distribución prorrogada hasta el 31 de diciembre de 2024; EIG tiene 94 puntos propios AsterSpring y atiende a más de 1.000 salones independientes"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "签下马来西亚五年新经销协议，2025 年 1 月 1 日生效",
          "en": "New five-year distributorship for Malaysia signed, effective January 1, 2025",
          "es": "Firma de un nuevo contrato de cinco años para Malasia, vigente desde el 1 de enero de 2025"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "1,000+",
        "en": "1,000+",
        "es": "1.000+"
      },
      "label": {
        "zh": "经销商 EIG 在 94 个自有网点之外供货的独立专业美容院",
        "en": "Independent professional salons served by distributor EIG, besides its 94 own outlets",
        "es": "Salones profesionales independientes atendidos por el distribuidor EIG, además de sus 94 puntos propios"
      },
      "asOf": "2020-03"
    },
    "hard": null,
    "lesson": {
      "zh": "一家既开自营沙龙、又给独立美容院供货的独家经销商，可以通过定期续约长期代理同一个专业品牌。每次续约时，应查看对方自营网点数量的变化。",
      "en": "An exclusive distributor that runs its own salons and also supplies independent ones can carry a professional brand for decades on fixed-term renewals. At each renewal, check how the distributor’s own outlet count has changed.",
      "es": "Un distribuidor exclusivo con salones propios que además abastece a salones independientes puede llevar una marca profesional durante décadas con renovaciones a plazo fijo. En cada renovación conviene revisar cómo ha cambiado el número de puntos propios del distribuidor."
    },
    "status": {
      "zh": "仍由 EIG 独家经销，五年协议自 2025 年 1 月 1 日生效。2024 年 12 月，EIG 自有的 AsterSpring 网络在马来西亚、新加坡、香港和泰国共有 59 家沙龙和零售亭；2020 年 3 月为 94 个网点。",
      "en": "Still distributed exclusively by EIG under a five-year agreement effective January 1, 2025. EIG’s own AsterSpring network had 59 salons and kiosks across Malaysia, Singapore, Hong Kong and Thailand in December 2024, against 94 outlets in March 2020.",
      "es": "Sigue distribuida en exclusiva por EIG con un contrato de cinco años vigente desde el 1 de enero de 2025. En diciembre de 2024 la red propia AsterSpring de EIG tenía 59 salones y quioscos entre Malasia, Singapur, Hong Kong y Tailandia, frente a 94 puntos en marzo de 2020."
    },
    "sources": [
      {
        "publisher": "The Edge Malaysia",
        "title": "Esthetics International extends distributorship with US-based Dermalogica",
        "url": "https://theedgemalaysia.com/node/738753",
        "date": "2024-12-23"
      },
      {
        "publisher": "The Star",
        "title": "EIG extends distributorship with Dermalogica",
        "url": "https://www.thestar.com.my/business/2020/03/17/eig-extends-distributorship-with-dermalogica",
        "date": "2020-03-17"
      },
      {
        "publisher": "Cravath, Swaine & Moore",
        "title": "Unilever's Acquisition of Dermalogica",
        "url": "https://cravath.com/news-insights/unilever-s-acquisition-of-dermalogica.html",
        "date": "2015-06-24"
      }
    ]
  },
  {
    "id": "starbucks-my",
    "company": "Starbucks",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 1998,
    "route": "franchise",
    "partner": "Berjaya Food Berhad (operator: Berjaya Starbucks Coffee Company Sdn Bhd)",
    "outcome": "mixed",
    "title": {
      "zh": "Berjaya Food 开到 408 家店，后因抵制录得历来最大亏损",
      "en": "Franchise holder Berjaya Food reached 408 Malaysian cafes, then a boycott led to its largest-ever loss",
      "es": "El franquiciado Berjaya Food llegó a 408 cafeterías en Malasia y luego un boicot le causó la mayor pérdida de su historia"
    },
    "story": {
      "zh": "Starbucks 于 1998 年 12 月 17 日在吉隆坡开出马来西亚首店。运营方 Berjaya Starbucks Coffee Company 于 2008 年 2 月开出第 100 家门店，并计划五年内增至约 200 家；第 300 家门店 Starbucks Reserve Bukit Bintang Junction 在 2019 年 12 月前开业。截至 2024 年 6 月 30 日，持有马来西亚 Starbucks 特许经营权的 Berjaya Food 共有 408 家 Starbucks 门店。与加沙战争相关的消费者抵制拖累了销售：截至 2025 年 6 月的财年，Berjaya Food 集团营收下降 36.5%，至 4.768 亿令吉，净亏损 2.919 亿令吉，为历来最大；其间公司关闭部分门店，并对业绩不佳的门店计提减值。",
      "en": "Starbucks opened its first Malaysian store in Kuala Lumpur on 17 December 1998. Operator Berjaya Starbucks Coffee Company opened the 100th outlet in February 2008 and aimed for about 200 within five years; the 300th, Starbucks Reserve Bukit Bintang Junction, had opened by December 2019. Berjaya Food, which holds the Starbucks franchise in Malaysia, had 408 Starbucks cafes as of June 30, 2024. A consumer boycott tied to the Gaza war cut sales: in the year to June 2025 Berjaya Food’s group revenue fell 36.5% to RM476.8 million and it posted its largest-ever net loss, RM291.9 million, with store closures and impairments on underperforming outlets.",
      "es": "Starbucks abrió su primera tienda en Malasia en Kuala Lumpur el 17 de diciembre de 1998. El operador Berjaya Starbucks Coffee Company abrió el local número 100 en febrero de 2008 y se propuso llegar a unos 200 en cinco años; el número 300, Starbucks Reserve Bukit Bintang Junction, ya había abierto en diciembre de 2019. Berjaya Food, titular de la franquicia de Starbucks en Malasia, tenía 408 cafeterías Starbucks al 30 de junio de 2024. Un boicot de consumidores ligado a la guerra de Gaza redujo las ventas: en el ejercicio a junio de 2025 los ingresos del grupo Berjaya Food cayeron un 36,5 % hasta RM476,8 millones y registró la mayor pérdida neta de su historia, RM291,9 millones, con cierres de tiendas y deterioros en locales de bajo rendimiento."
    },
    "steps": [
      {
        "year": 1998,
        "text": {
          "zh": "12 月 17 日在吉隆坡开出马来西亚首店",
          "en": "First Malaysian store opens in Kuala Lumpur (17 December)",
          "es": "Abre la primera tienda en Malasia, en Kuala Lumpur (17 de diciembre)"
        }
      },
      {
        "year": 2008,
        "text": {
          "zh": "开出第 100 家门店，运营方计划五年内增至约 200 家",
          "en": "100th outlet opens; the operator aims for about 200 within five years",
          "es": "Abre el local número 100; el operador apunta a unos 200 en cinco años"
        }
      },
      {
        "year": 2019,
        "text": {
          "zh": "第 300 家门店 Starbucks Reserve Bukit Bintang Junction 开业",
          "en": "300th store opens: Starbucks Reserve Bukit Bintang Junction",
          "es": "Abre la tienda número 300: Starbucks Reserve Bukit Bintang Junction"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "截至 6 月 30 日，马来西亚共有 408 家 Starbucks 门店",
          "en": "408 Starbucks cafes in Malaysia (June 30)",
          "es": "408 cafeterías Starbucks en Malasia (30 de junio)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "截至 6 月的财年，Berjaya Food 净亏损 2.919 亿令吉，为历来最大；受抵制影响，公司关闭部分门店并计提减值",
          "en": "Berjaya Food posts its largest-ever net loss, RM291.9 million, for the year to June, amid the boycott, store closures and impairments",
          "es": "Berjaya Food registra la mayor pérdida neta de su historia, RM291,9 millones, en el ejercicio a junio, con boicot, cierres y deterioros"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "408",
        "en": "408",
        "es": "408"
      },
      "label": {
        "zh": "马来西亚 Starbucks 门店数",
        "en": "Starbucks cafes in Malaysia",
        "es": "Cafeterías Starbucks en Malasia"
      },
      "asOf": "2024-06-30"
    },
    "hard": {
      "zh": "与加沙战争相关的消费者抵制拖累销售。截至 2025 年 6 月的财年，Berjaya Food 集团营收下降 36.5%，公司关闭部分门店，并对业绩不佳的门店计提减值。",
      "en": "A consumer boycott tied to the Gaza war cut sales. Berjaya Food’s group revenue fell 36.5% in the year to June 2025, and it closed stores and booked impairments on underperforming outlets.",
      "es": "Un boicot de consumidores ligado a la guerra de Gaza redujo las ventas. Los ingresos del grupo Berjaya Food cayeron un 36,5 % en el ejercicio a junio de 2025, y la empresa cerró tiendas y registró deterioros en locales de bajo rendimiento."
    },
    "lesson": {
      "zh": "本地特许经营方能把一个消费品牌开到数百家门店，但销售也可能因与战争相关的抵制大幅下滑：一个财年内，Berjaya Food 集团营收下降 36.5%，并关闭部分门店。签约时可以与伙伴事先商定，遇到抵制或舆论急转时双方如何应对。",
      "en": "A local franchise holder can take a consumer brand to hundreds of outlets, but a boycott tied to a war can cut sales sharply: in one financial year Berjaya Food’s group revenue fell 36.5% and it closed stores. When signing, agree with the partner how you would both respond to a boycott or a sudden turn in public sentiment.",
      "es": "Un franquiciado local puede llevar una marca de consumo a cientos de locales, pero un boicot ligado a una guerra puede hundir las ventas: en un solo ejercicio los ingresos del grupo Berjaya Food cayeron un 36,5 % y la empresa cerró tiendas. Al firmar, conviene acordar con el socio cómo responderían ambos ante un boicot o un giro brusco de la opinión pública."
    },
    "status": {
      "zh": "仍由 Berjaya Food 经营。截至 2025 年 6 月 30 日的财年净亏损 2.919 亿令吉，为历来最大，营业门店减少（2025 年 8 月报道）。",
      "en": "Still operating through Berjaya Food. Largest-ever net loss of RM291.9 million for the year ended June 30, 2025, with fewer stores in operation (reported August 2025).",
      "es": "Sigue operando a través de Berjaya Food. Mayor pérdida neta de su historia, RM291,9 millones, en el ejercicio cerrado el 30 de junio de 2025, con menos tiendas en funcionamiento (informado en agosto de 2025)."
    },
    "sources": [
      {
        "publisher": "Malaysian Foodie",
        "title": "Starbucks Malaysia celebrates 300th store opening at Bukit Bintang Junction",
        "url": "https://www.malaysianfoodie.com/2019/12/starbucks-malaysia-celebrates-300th-store-opening-at-bukit-bintang-junction.html",
        "date": "2019-12-02"
      },
      {
        "publisher": "FastCasual",
        "title": "Starbucks opens 100th Malaysian outlet",
        "url": "https://www.fastcasual.com/news/starbucks-opens-100th-malaysian-outlet/",
        "date": "2008-02-18"
      },
      {
        "publisher": "Fortune (Bloomberg)",
        "title": "Malaysia Starbucks franchise holder triples loss on boycotts",
        "url": "https://fortune.com/asia/2025/02/21/malaysia-starbucks-franchise-holder-triples-loss-on-boycotts/",
        "date": "2025-02-21"
      },
      {
        "publisher": "Sinar Daily",
        "title": "Berjaya Food slips deeper into red, records RM291.9 million loss in FY25",
        "url": "https://www.sinardaily.my/ampArticle/729822",
        "date": "2025-08-28"
      }
    ]
  },
  {
    "id": "slim-chickens-my",
    "company": "Slim Chickens",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "food",
    "mode": "b2c",
    "size": "mid",
    "year": 2025,
    "route": "franchise",
    "partner": null,
    "outcome": "growing",
    "title": {
      "zh": "东南亚主加盟商 2025 年开首店，2026 年 4 月正式亮相时增至 2 家",
      "en": "A master franchisee for Southeast Asia opened the first Malaysian outlet in 2025 and a second at the April 2026 launch",
      "es": "Un franquiciado maestro para el Sudeste Asiático abrió el primer local en Malasia en 2025 y el segundo en el lanzamiento de abril de 2026"
    },
    "story": {
      "zh": "Slim Chickens 是 2003 年在阿肯色州费耶特维尔（Fayetteville）创立的炸鸡柳连锁品牌，通过主加盟（master franchising）方式拓展海外，全球门店超过 300 家。在马来西亚，一家东南亚主加盟商 2025 年在梳邦再也（Subang Jaya）SS15 开出首店。2026 年 4 月 8 日品牌正式亮相，同时在吉隆坡 NU Sentral 开出第二家店，媒体称这是该品牌首次进入亚洲。运营方计划两到三年内再开 9 至 12 家，10 年内达到 30 家，并在 2027 年底或 2028 年初进入新加坡和文莱。",
      "en": "Slim Chickens, a chicken-tenders chain founded in 2003 in Fayetteville, Arkansas, expands abroad through master franchising and has more than 300 outlets worldwide. In Malaysia a master franchisee for Southeast Asia opened the first outlet in SS15, Subang Jaya, in 2025. The official launch on 8 April 2026 added a second outlet at NU Sentral, Kuala Lumpur, and was reported as the brand’s Asian debut. The operator plans 9 to 12 more outlets in two to three years, 30 within 10 years, and Singapore and Brunei by late 2027 or early 2028.",
      "es": "Slim Chickens, cadena de tiras de pollo fundada en 2003 en Fayetteville (Arkansas), se expande en el exterior mediante franquicias maestras y tiene más de 300 locales en el mundo. En Malasia, un franquiciado maestro para el Sudeste Asiático abrió el primer local en SS15, Subang Jaya, en 2025. El lanzamiento oficial del 8 de abril de 2026 sumó un segundo local en NU Sentral, Kuala Lumpur, y la prensa lo presentó como el debut de la marca en Asia. El operador prevé abrir de 9 a 12 locales más en dos o tres años, llegar a 30 en 10 años y entrar en Singapur y Brunéi a finales de 2027 o principios de 2028."
    },
    "steps": [
      {
        "year": 2003,
        "text": {
          "zh": "Slim Chickens 在阿肯色州费耶特维尔创立",
          "en": "Slim Chickens founded in Fayetteville, Arkansas",
          "es": "Se funda Slim Chickens en Fayetteville (Arkansas)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "主加盟商在梳邦再也 SS15 开出马来西亚首店",
          "en": "Master franchisee opens the first Malaysian outlet in SS15, Subang Jaya",
          "es": "El franquiciado maestro abre el primer local en Malasia, en SS15, Subang Jaya"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "4 月 8 日正式亮相，吉隆坡 NU Sentral 第二家店开业",
          "en": "Official launch with a second outlet at NU Sentral, Kuala Lumpur (8 April)",
          "es": "Lanzamiento oficial con un segundo local en NU Sentral, Kuala Lumpur (8 de abril)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "2 家",
        "en": "2 outlets",
        "es": "2 locales"
      },
      "label": {
        "zh": "正式亮相时在马来西亚营业的门店，目标是 10 年内 30 家",
        "en": "Open in Malaysia at the official launch; the target is 30 within 10 years",
        "es": "Abiertos en Malasia en el lanzamiento oficial; la meta es 30 en 10 años"
      },
      "asOf": "2026-04-08"
    },
    "hard": {
      "zh": "马来西亚门店取得清真（halal）场所认证，并在整条供应链上管控清真合规；菜单还会推出迎合本地口味的限时产品。",
      "en": "The Malaysian operation got halal certification for its premises and controls halal compliance across its supply chain. It also adds time-limited menu items for local tastes.",
      "es": "La operación en Malasia obtuvo la certificación halal de sus locales y controla el cumplimiento halal en toda su cadena de suministro. También ofrece productos de menú por tiempo limitado adaptados a los gustos locales."
    },
    "lesson": {
      "zh": "餐饮品牌进入马来西亚，要把门店清真认证和供应链清真管控列入计划。主加盟商的授权如果覆盖整个区域，同一伙伴可以从马来西亚继续进入周边市场；这家主加盟商计划在 2027 年底或 2028 年初进入新加坡和文莱。",
      "en": "A food brand entering Malaysia should plan for halal certification of its outlets and halal control across the supply chain. If the master franchise covers the wider region, the same partner can take the brand from Malaysia into neighbouring markets; this one plans Singapore and Brunei by late 2027 or early 2028.",
      "es": "Una marca de alimentación que entra en Malasia debe prever la certificación halal de sus locales y el control halal de toda la cadena de suministro. Si la franquicia maestra cubre toda la región, el mismo socio puede llevar la marca desde Malasia a los mercados vecinos; este prevé entrar en Singapur y Brunéi a finales de 2027 o principios de 2028."
    },
    "status": {
      "zh": "截至 2026 年 4 月在马来西亚有 2 家门店，计划两到三年内再开 9 至 12 家。",
      "en": "Operating 2 outlets in Malaysia as of April 2026, with 9 to 12 more planned over two to three years.",
      "es": "Opera 2 locales en Malasia a abril de 2026 y prevé abrir de 9 a 12 más en dos o tres años."
    },
    "sources": [
      {
        "publisher": "The Star",
        "title": "Slim Chickens makes Asian debut with launch in Malaysia",
        "url": "https://www.thestar.com.my/business/business-news/2026/04/08/slim-chickens-makes-asian-debut-with-launch-in-malaysia",
        "date": "2026-04-08"
      },
      {
        "publisher": "Juniper's Journal",
        "title": "Slim Chickens Makes Asia Debut In Malaysia, Targeting Growing Fast-Casual Dining Industry",
        "url": "https://www.junipersjournal.com/slim-chickens-makes-asia-debut-in-malaysiatargeting-growing-fast-casual-dining-industry/",
        "date": "2026-04-08"
      },
      {
        "publisher": "Global Franchise",
        "title": "Franchise watch: Slim Chickens' global appeal is spurred on by staying true to its roots",
        "url": "https://www.global-franchise.com/news/franchise-watch-slim-chickens-global-appeal-is-spurred-on-by-staying-true-to-its-roots",
        "date": "2021-02-11"
      }
    ]
  },
  {
    "id": "tesla-my",
    "company": "Tesla",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "auto",
    "mode": "b2c",
    "size": "large",
    "year": 2023,
    "route": "subsidiary",
    "partner": null,
    "outcome": "mixed",
    "title": {
      "zh": "借政府专项计划直接进入，无需本地持证伙伴；2025 年交付逾 7,200 辆",
      "en": "Entered under a government programme that let it import without a local permit-holding partner; it delivered over 7,200 vehicles in 2025",
      "es": "Entró con un programa del gobierno que le permitió importar sin un socio local con permisos; entregó más de 7.200 vehículos en 2025"
    },
    "story": {
      "zh": "2023 年 3 月，Tesla 被宣布为马来西亚贸工部（MITI）BEV Global Leaders 计划的首个获批申请者，可以在没有持特许经营进口准证（franchise AP）的本地伙伴的情况下进口电动车。2023 年 7 月 20 日，Tesla 在吉隆坡 Pavilion 商场发布 Model Y；同年 10 月 2 日，首个 Tesla Centre 在赛城（Cyberjaya）开业，先作展厅，首批车辆交付后再增加维修、交付和售后服务。Tesla Malaysia 称 2025 年交付超过 7,200 辆，是其在马来西亚最好的一年；2026 年上半年注册量同比下降 18%，为 1,962 辆。",
      "en": "In March 2023 Tesla was announced as the first successful applicant to the trade ministry’s (MITI) BEV Global Leaders programme, which let it import EVs without a local partner holding franchise approved permits. It launched the Model Y at Pavilion Kuala Lumpur on 20 July 2023 and opened its first Tesla Centre in Cyberjaya on 2 October 2023, first as a showroom, adding service, delivery and after-sales support once the first cars were delivered. Tesla Malaysia said it delivered over 7,200 vehicles in 2025, its best year in the market, and first-half 2026 registrations fell 18% year on year to 1,962 units.",
      "es": "En marzo de 2023 Tesla fue anunciada como la primera solicitante aprobada del programa BEV Global Leaders del ministerio de comercio (MITI), que le permitió importar vehículos eléctricos sin un socio local titular de permisos de importación de franquicia (franchise approved permits). Lanzó el Model Y en Pavilion Kuala Lumpur el 20 de julio de 2023 y abrió su primer Tesla Centre en Cyberjaya el 2 de octubre de 2023, primero como sala de exposición, a la que sumó servicio técnico, entregas y posventa tras las primeras entregas. Tesla Malaysia informó más de 7.200 vehículos entregados en 2025, su mejor año en el mercado, y las matriculaciones del primer semestre de 2026 cayeron un 18 % interanual, a 1.962 unidades."
    },
    "steps": [
      {
        "year": 2023,
        "text": {
          "zh": "3 月被宣布为 MITI 的 BEV Global Leaders 计划首个获批申请者",
          "en": "Named first successful applicant under MITI’s BEV Global Leaders programme (March)",
          "es": "Primera solicitante aprobada del programa BEV Global Leaders del MITI (marzo)"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "7 月 20 日在吉隆坡 Pavilion 发布 Model Y",
          "en": "Model Y launched at Pavilion Kuala Lumpur (20 July)",
          "es": "Lanzamiento del Model Y en Pavilion Kuala Lumpur (20 de julio)"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "10 月 2 日首个 Tesla Centre 在赛城开业",
          "en": "First Tesla Centre opens in Cyberjaya (2 October)",
          "es": "Abre el primer Tesla Centre en Cyberjaya (2 de octubre)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "交付超过 7,200 辆，为在马来西亚最好的一年",
          "en": "Over 7,200 vehicles delivered, its best year in Malaysia",
          "es": "Más de 7.200 vehículos entregados, su mejor año en Malasia"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "上半年注册量 1,962 辆，同比下降 18%",
          "en": "First-half registrations of 1,962 units, down 18% year on year",
          "es": "1.962 matriculaciones en el primer semestre, un 18 % menos que un año antes"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "7,200+",
        "en": "7,200+",
        "es": "7.200+"
      },
      "label": {
        "zh": "2025 年在马来西亚交付的车辆（公司数据）",
        "en": "Vehicles delivered in Malaysia in 2025 (company figure)",
        "es": "Vehículos entregados en Malasia en 2025 (dato de la empresa)"
      },
      "asOf": "2025"
    },
    "hard": {
      "zh": "能否进入取决于政府的 BEV Global Leaders 计划，该计划允许 Tesla 在没有持特许经营进口准证的本地伙伴的情况下进口电动车。首个超级充电站在发布时已建好，但要等能源委员会（Energy Commission）批准。此后销售转弱，2026 年上半年注册量下降 18%。",
      "en": "Entry depended on a government programme (BEV Global Leaders) that let Tesla import EVs without a local partner holding franchise approved permits. Its first Supercharger station was ready at launch but had to wait for Energy Commission approval. Sales later softened: first-half 2026 registrations fell 18%.",
      "es": "La entrada dependió de un programa del gobierno (BEV Global Leaders) que le permitió importar vehículos eléctricos sin un socio local con permisos de importación de franquicia. Su primera estación Supercharger estaba lista en el lanzamiento, pero tuvo que esperar la aprobación de la Energy Commission. Después las ventas se debilitaron: las matriculaciones del primer semestre de 2026 cayeron un 18 %."
    },
    "lesson": {
      "zh": "计划不经本地经销商直接销售之前，先查清目标市场是否要求由本地伙伴持有进口准证。Tesla 在马来西亚直销依靠的是政府专项计划，首个充电站还要另外等能源委员会批准。",
      "en": "Before planning to sell without a local dealer, check whether the market requires import permits held by a local partner. Tesla’s direct entry into Malaysia depended on a special government programme, and its first charging station still had to wait for Energy Commission approval.",
      "es": "Antes de planear la venta sin un concesionario local, compruebe si el mercado exige permisos de importación en manos de un socio local. La entrada directa de Tesla en Malasia dependió de un programa especial del gobierno, y su primera estación de carga aún tuvo que esperar la aprobación de la Energy Commission."
    },
    "status": {
      "zh": "仍以直营方式经营。2026 年上半年注册量 1,962 辆，同比下降 18%（2026 年 7 月报道）。",
      "en": "Still operating directly. First-half 2026 registrations of 1,962 units, down 18% year on year (reported July 2026).",
      "es": "Sigue operando de forma directa. 1.962 matriculaciones en el primer semestre de 2026, un 18 % menos interanual (informado en julio de 2026)."
    },
    "sources": [
      {
        "publisher": "paultan.org",
        "title": "Tesla to invest in Malaysia, outlines development plans",
        "url": "https://paultan.org/2023/07/20/tesla-to-invest-in-malaysia-outlines-development-plans/",
        "date": "2023-07-20"
      },
      {
        "publisher": "The Star",
        "title": "Tesla's Cyberjaya centre opens",
        "url": "https://www.thestar.com.my/news/nation/2023/10/02/tesla039s-cyberjaya-centre-opens",
        "date": "2023-10-02"
      },
      {
        "publisher": "Drive Tesla Canada",
        "title": "Tesla posts breakout year in Southeast Asia as Malaysia and Singapore deliver record growth",
        "url": "https://driveteslacanada.ca/news/tesla-posts-breakout-year-in-southeast-asia-as-malaysia-and-singapore-deliver-record-growth/",
        "date": "2026-01-02"
      },
      {
        "publisher": "paultan.org",
        "title": "EV sales in Malaysia first half of 2026: 31,738 units, up 85% on last year, Proton drives growth",
        "url": "https://paultan.org/2026/07/13/ev-sales-in-malaysia-first-half-of-2026-31738-units-up-85-on-last-year-proton-drives-growth/",
        "date": "2026-07-13"
      }
    ]
  },
  {
    "id": "bath-body-works-my",
    "company": "Bath & Body Works",
    "origin": "us",
    "from": {
      "zh": "美国",
      "en": "United States",
      "es": "Estados Unidos"
    },
    "market": "my",
    "category": "beauty",
    "mode": "b2c",
    "size": "large",
    "year": 2015,
    "route": "franchise",
    "partner": "Valiram Group",
    "outcome": "steady",
    "title": {
      "zh": "经加盟伙伴 Valiram 进入，2015 年 6 月已开出 6 家店",
      "en": "Entered through franchise partner Valiram, which had six Malaysian stores open by June 2015",
      "es": "Entró con el franquiciado Valiram, que tenía seis tiendas abiertas en Malasia en junio de 2015"
    },
    "story": {
      "zh": "Bath & Body Works 是美国身体护理和家居香氛零售商，在北美以外通过特许加盟扩张，到 2026 年 7 月在 45 个国家有超过 550 家国际门店。2014 年 10 月，马来西亚媒体报道，该品牌的马来西亚门店正在筹备，将由 Valiram Group 开设。到 2015 年 6 月，Valiram 已开出 6 家：首店在槟城 Gurney Paragon Mall，随后是 NU Sentral、The Curve、Komtar JBCC 和 Mid Valley Megamall，第 6 家在亚庇（Kota Kinabalu）Imago Shopping Mall，是品牌在沙巴的首店。2025 年 9 月，品牌在吉隆坡 The Exchange TRX 举办展览，纪念进入马来西亚 10 周年和创立 35 周年。",
      "en": "Bath & Body Works, a US retailer of body care and home fragrance, expands outside North America through franchising and had over 550 international locations in 45 countries by July 2026. In October 2014 Malaysian press reported that a Malaysian store was in the works through the Valiram Group. By June 2015 Valiram had opened six: the first at Gurney Paragon Mall in Penang, then NU Sentral, The Curve, Komtar JBCC and Mid Valley Megamall, and the sixth at Imago Shopping Mall in Kota Kinabalu, the brand’s first in Sabah. In September 2025 the brand marked 10 years in Malaysia, and 35 years worldwide, with a showcase at The Exchange TRX in Kuala Lumpur.",
      "es": "Bath & Body Works, minorista estadounidense de cuidado corporal y fragancias para el hogar, crece fuera de Norteamérica mediante franquicias y tenía más de 550 locales internacionales en 45 países en julio de 2026. En octubre de 2014 la prensa malasia informó que se preparaba una tienda en Malasia a través de Valiram Group. En junio de 2015 Valiram ya había abierto seis: la primera en Gurney Paragon Mall (Penang), después NU Sentral, The Curve, Komtar JBCC y Mid Valley Megamall, y la sexta en Imago Shopping Mall, en Kota Kinabalu, la primera de la marca en Sabah. En septiembre de 2025 la marca celebró 10 años en Malasia y 35 en el mundo con una exposición en The Exchange TRX, en Kuala Lumpur."
    },
    "steps": [
      {
        "year": 2014,
        "text": {
          "zh": "10 月马来西亚媒体报道，品牌将通过 Valiram Group 在马来西亚开店",
          "en": "Malaysian press reports a first store is in the works through the Valiram Group (October)",
          "es": "La prensa malasia informa que se prepara una primera tienda a través de Valiram Group (octubre)"
        }
      },
      {
        "year": 2015,
        "text": {
          "zh": "第 6 家店在亚庇 Imago Shopping Mall 开业，为沙巴首店（6 月报道）",
          "en": "Sixth store opens, at Imago Shopping Mall in Kota Kinabalu, the first in Sabah (reported June)",
          "es": "Abre la sexta tienda, en Imago Shopping Mall (Kota Kinabalu), la primera en Sabah (informado en junio)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "9 月 3 日至 14 日在 The Exchange TRX 举办展览，纪念进入马来西亚 10 周年",
          "en": "10 years in Malaysia marked with a showcase at The Exchange TRX (3 to 14 September)",
          "es": "Celebra 10 años en Malasia con una exposición en The Exchange TRX (del 3 al 14 de septiembre)"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "6 家",
        "en": "6 stores",
        "es": "6 tiendas"
      },
      "label": {
        "zh": "2015 年 6 月时在马来西亚营业的门店",
        "en": "Malaysian stores open by June 2015",
        "es": "Tiendas abiertas en Malasia a junio de 2015"
      },
      "asOf": "2015-06"
    },
    "hard": null,
    "lesson": {
      "zh": "能在多个城市商场开店的加盟伙伴，可以让零售品牌较快铺开：到 2015 年 6 月，Valiram 已从槟城开到沙巴亚庇，共 6 家店。洽谈时可以问清对方第一年能开几家店、开在哪些城市。",
      "en": "A franchise partner that can open mall stores in several cities lets a retail brand spread quickly: by June 2015 Valiram had six stores, from Penang to Kota Kinabalu in Sabah. Ask a prospective partner how many stores it can open in year one, and in which cities.",
      "es": "Un franquiciado capaz de abrir tiendas en centros comerciales de varias ciudades permite a una marca minorista extenderse rápido: en junio de 2015 Valiram tenía seis tiendas, de Penang a Kota Kinabalu (Sabah). Pregunte a un posible socio cuántas tiendas puede abrir el primer año y en qué ciudades."
    },
    "status": {
      "zh": "仍在经营，2025 年 9 月纪念进入马来西亚 10 周年（2025 年的报道未提合作方）。目前马来西亚门店数未查到。",
      "en": "Still operating; marked 10 years in Malaysia in September 2025 (the 2025 report does not name the partner). Current Malaysian store count not found.",
      "es": "Sigue operando; celebró 10 años en Malasia en septiembre de 2025 (la nota de 2025 no menciona al socio). No se encontró el número actual de tiendas en Malasia."
    },
    "sources": [
      {
        "publisher": "The Star",
        "title": "Now we can all smell lovely: Bath & Body Works is now in Asia",
        "url": "https://www.thestar.com.my/lifestyle/women/beauty/2014/10/27/now-we-can-all-smell-lovely-bath-body-works-is-now-in-asia",
        "date": "2014-10-27"
      },
      {
        "publisher": "Pamper.my",
        "title": "New Bath & Body Works fragrance store in Imago Shopping Mall, Kota Kinabalu",
        "url": "https://pamper.my/news/lifestyle/fashion/new-bath-body-works-fragrance-store-in-imago-shopping-mall-kota-kinabalu",
        "date": "2015-06-23"
      },
      {
        "publisher": "Pamper.my",
        "title": "Bath & Body Works Marks 35 Scent-Sational Years with Immersive Anniversary Showcase in The Exchange TRX",
        "url": "https://www.pamper.my/news/lifestyle/bath-body-works-35th-anniversary-malaysia",
        "date": "2025-09-04"
      },
      {
        "publisher": "Retail Dive",
        "title": "Bath & Body Works launches in Brazil",
        "url": "https://www.retaildive.com/news/bath-body-works-launches-brazil-international-expansion/825238/",
        "date": "2026-07-15"
      }
    ]
  },
  {
    "id": "skiold-vn",
    "company": "SKIOLD",
    "origin": "eu",
    "from": {
      "zh": "丹麦",
      "en": "Denmark",
      "es": "Dinamarca"
    },
    "market": "vn",
    "category": "machinery",
    "mode": "b2b",
    "size": "mid",
    "year": 2015,
    "route": "direct-sales",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "直接向越南饲料厂和牧场销售设备，2025 年任河内附近新厂主要设备供应商",
      "en": "Sells feed-mill equipment directly to Vietnamese feed makers and farms; main equipment supplier to a new mill near Hanoi in 2025",
      "es": "Vende equipos para plantas de alimento animal directamente a fabricantes y granjas de Vietnam; en 2025 fue el proveedor principal de equipos de una nueva planta cerca de Hanói"
    },
    "story": {
      "zh": "SKIOLD 是丹麦的饲料厂、谷物加工和养猪场设备制造商。约 2015 年，它以越南为起点开始进入亚洲；到 2017 年 3 月，它已把越南称为其在东南亚的主要市场。早期的越南合同包括为 Viet Duc Int Nutrition 提供盘式粉碎机、输送设备和控制系统，以及为 TH Milk 在义安省的奶牛场提供一座每小时 25 吨的饲料厂。SKIOLD 称，TH Milk 饲料厂于 2018 年 8 月投产，两个月内达到满负荷，饲料成本降到此前外购饲料的约 60%。2025 年 9 月，河内附近的 NamViet Pilmico 饲料厂落成，SKIOLD 从规划到调试提供了主要设备和技术。公司在胡志明市设有越南办事处。",
      "en": "SKIOLD, a Danish maker of feed-mill, grain-processing and pig-farm equipment, began its expansion into Asia in Vietnam around 2015, and by March 2017 called Vietnam its main Southeast Asian market. Early Vietnamese contracts included a disc mill, conveying equipment and a control system for Viet Duc Int Nutrition, and a 25 t/h feed plant for TH Milk's dairy farm in Nghe An. SKIOLD says the TH Milk mill started production in August 2018, reached full capacity within two months and brought feed costs down to about 60% of what the farm had paid for bought-in feed. In September 2025 the NamViet Pilmico feed mill near Hanoi was inaugurated, with SKIOLD supplying the main equipment and technology from planning through commissioning. The company has a Vietnam office in Ho Chi Minh City.",
      "es": "SKIOLD, fabricante danés de equipos para plantas de alimento animal, procesamiento de granos y granjas porcinas, comenzó su expansión en Asia por Vietnam hacia 2015, y en marzo de 2017 ya llamaba a Vietnam su principal mercado del Sudeste Asiático. Entre sus primeros contratos en el país figuraban un molino de discos, equipos de transporte y un sistema de control para Viet Duc Int Nutrition, y una planta de alimento de 25 t/h para la granja lechera de TH Milk en Nghe An. Según SKIOLD, la planta de TH Milk empezó a producir en agosto de 2018, alcanzó plena capacidad en dos meses y redujo el costo del alimento a cerca del 60% de lo que la granja pagaba por alimento comprado. En septiembre de 2025 se inauguró la planta de NamViet Pilmico cerca de Hanói, para la que SKIOLD suministró los equipos principales y la tecnología, desde la planificación hasta la puesta en marcha. La empresa tiene una oficina en Ciudad Ho Chi Minh."
    },
    "steps": [
      {
        "year": 2015,
        "text": {
          "zh": "以越南为起点开始进入亚洲（年份为约数）",
          "en": "Began its expansion into Asia with Vietnam (approximate year)",
          "es": "Comenzó su expansión en Asia por Vietnam (año aproximado)"
        }
      },
      {
        "year": 2017,
        "text": {
          "zh": "截至 3 月，已有 Viet Duc Int Nutrition 的盘式粉碎机合同和 TH Milk 在义安省每小时 25 吨的饲料厂合同",
          "en": "By March, had contracts for a disc mill at Viet Duc Int Nutrition and a 25 t/h feed plant for TH Milk in Nghe An",
          "es": "En marzo ya tenía contratos para un molino de discos en Viet Duc Int Nutrition y una planta de 25 t/h para TH Milk en Nghe An"
        }
      },
      {
        "year": 2018,
        "text": {
          "zh": "TH Milk 饲料厂 8 月投产，两个月内达到满负荷，四个月后精饲料完全自给（据 SKIOLD）",
          "en": "TH Milk feed mill started production in August, reached full capacity within two months and was fully self-sufficient in concentrate feed after four months (SKIOLD)",
          "es": "La planta de TH Milk arrancó en agosto, alcanzó plena capacidad en dos meses y a los cuatro meses cubría el 100% del concentrado que necesitaba (según SKIOLD)"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "9 月 26 日，河内附近的 NamViet Pilmico 饲料厂落成，SKIOLD 为主要设备供应商",
          "en": "NamViet Pilmico feed mill near Hanoi inaugurated on 26 September, with SKIOLD as main equipment supplier",
          "es": "El 26 de septiembre se inauguró la planta de NamViet Pilmico cerca de Hanói, con SKIOLD como proveedor principal de equipos"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "约 40%",
        "en": "about 40%",
        "es": "cerca del 40%"
      },
      "label": {
        "zh": "TH Milk 饲料厂满负荷后，饲料成本比外购饲料降低的幅度（SKIOLD 自报）",
        "en": "Feed-cost cut at TH Milk against bought-in feed once its mill reached full production (reported by SKIOLD)",
        "es": "Reducción del costo de alimento en TH Milk frente al alimento comprado, con la planta a plena producción (según SKIOLD)"
      },
      "asOf": "2018"
    },
    "hard": {
      "zh": "NamViet Pilmico 项目在新冠疫情期间启动，当时供应链和国际物流都面临困难（据 SKIOLD）。",
      "en": "The NamViet Pilmico project began during the COVID-19 pandemic, amid supply-chain and international logistics difficulties (SKIOLD).",
      "es": "El proyecto de NamViet Pilmico comenzó durante la pandemia de COVID-19, con dificultades en la cadena de suministro y la logística internacional (según SKIOLD)."
    },
    "lesson": {
      "zh": "设备可以按项目直接卖给越南的饲料厂和乳企。第一个有成效数据的项目（这里是 TH Milk）可以作为参考案例，拿给下一个买家看。项目计划里要为物流中断留出时间。",
      "en": "Equipment can be sold project by project, directly to Vietnamese feed and dairy producers. A first project with documented results, TH Milk here, can serve as a reference for the next buyer. Leave time in project plans for logistics disruption.",
      "es": "Los equipos pueden venderse proyecto a proyecto, directamente a productores vietnamitas de alimento animal y lácteos. Un primer proyecto con resultados documentados, aquí TH Milk, puede servir de referencia para el siguiente comprador. Conviene dejar margen en el plan del proyecto para problemas logísticos."
    },
    "status": {
      "zh": "仍在越南经营：NamViet Pilmico 饲料厂于 2025 年 9 月落成；在胡志明市设有办事处",
      "en": "Active in Vietnam: NamViet Pilmico feed mill inaugurated September 2025; office in Ho Chi Minh City",
      "es": "Activa en Vietnam: planta de NamViet Pilmico inaugurada en septiembre de 2025; oficina en Ciudad Ho Chi Minh"
    },
    "sources": [
      {
        "publisher": "Far Eastern Agriculture",
        "title": "Bringing cutting edge technology to the Asian market",
        "url": "https://fareasternagriculture.com/viv-asia-2017/bringing-cutting-edge-technology-to-the-asian-market",
        "date": "2017-03-24"
      },
      {
        "publisher": "SKIOLD",
        "title": "SKIOLD feed mill for large dairy farm and milk producer in Vietnam",
        "url": "https://skiold.com/installations/th-true-milk",
        "date": "undated"
      },
      {
        "publisher": "SKIOLD",
        "title": "New NamViet Pilmico feed mill in Vietnam",
        "url": "https://skiold.com/installations/new-namviet-pilmico-feed-mill-in-vietnam",
        "date": "undated (covers September 2025 inauguration)"
      },
      {
        "publisher": "SKIOLD",
        "title": "About SKIOLD",
        "url": "https://skiold.com/about",
        "date": "undated"
      },
      {
        "publisher": "SKIOLD",
        "title": "SKIOLD Vietnam (Vietnamese site)",
        "url": "https://skiold.vn/",
        "date": "undated"
      }
    ]
  },
  {
    "id": "bertazzoni-vn",
    "company": "Bertazzoni",
    "origin": "eu",
    "from": {
      "zh": "意大利",
      "en": "Italy",
      "es": "Italia"
    },
    "market": "vn",
    "category": "home",
    "mode": "b2c",
    "size": "mid",
    "year": 2024,
    "route": "distributor",
    "partner": "Capital Marketing",
    "outcome": "steady",
    "title": {
      "zh": "2024 年与经销商 Capital Marketing 在胡志明市开出首家展厅",
      "en": "Entered Vietnam with distributor Capital Marketing; the brand's first showroom opened in Ho Chi Minh City in March 2024",
      "es": "Entró en Vietnam con el distribuidor Capital Marketing; la primera sala de exposición de la marca abrió en Ciudad Ho Chi Minh en marzo de 2024"
    },
    "story": {
      "zh": "Bertazzoni 是意大利的家族企业，生产高端厨房电器，1882 年创立，2025 年约有 250 名员工，产品销往 60 多个国家。它通过经销商 Capital Marketing 进入越南，没有设立自己的子公司。2024 年 3 月 21 日，双方在胡志明市第三郡开出该品牌在越南的首家展厅，标志着正式进入越南；越南是该品牌进入的第 60 个国家。产品包括意大利制造的嵌入式烤箱、电磁炉和抽油烟机，面向高端市场。Capital Marketing 称，选择这个时间进入是因为家庭收入在上升。",
      "en": "Bertazzoni is a family-run Italian maker of premium kitchen appliances, founded in 1882, with about 250 employees in 2025 and sales in more than 60 countries. It entered Vietnam through distribution partner Capital Marketing, without a subsidiary of its own. On 21 March 2024 the two opened the brand's first Vietnamese showroom in District 3, Ho Chi Minh City, marking its official entry; Vietnam was described as the brand's 60th country. The Italian-made range of built-in ovens, induction cooktops and range hoods is aimed at the premium segment. Capital Marketing said rising household incomes were the reason for the timing.",
      "es": "Bertazzoni es un fabricante italiano y familiar de electrodomésticos de cocina de gama alta, fundado en 1882, con unos 250 empleados en 2025 y ventas en más de 60 países. Entró en Vietnam a través del distribuidor Capital Marketing, sin una filial propia. El 21 de marzo de 2024 ambos abrieron la primera sala de exposición de la marca en Vietnam, en el Distrito 3 de Ciudad Ho Chi Minh, lo que marcó su entrada oficial; Vietnam se presentó como su país número 60. La gama, fabricada en Italia, incluye hornos empotrados, placas de inducción y campanas extractoras para el segmento alto. Capital Marketing atribuyó el momento de la entrada al aumento de los ingresos de los hogares."
    },
    "steps": [
      {
        "year": 1882,
        "text": {
          "zh": "在意大利 Guastalla 创立",
          "en": "Founded in Guastalla, Italy",
          "es": "Fundada en Guastalla (Italia)"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "3 月 21 日与经销商 Capital Marketing 在胡志明市开出越南首家展厅，越南成为其第 60 个国家市场",
          "en": "Opened its first Vietnam showroom in Ho Chi Minh City with distributor Capital Marketing on 21 March; Vietnam became its 60th country",
          "es": "Abrió su primera sala de exposición en Vietnam, en Ciudad Ho Chi Minh, con el distribuidor Capital Marketing el 21 de marzo; Vietnam pasó a ser su país número 60"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "第 60 个",
        "en": "60th",
        "es": "60.º"
      },
      "label": {
        "zh": "开业时越南在该品牌所进入国家中的排位",
        "en": "Vietnam's place among the brand's country markets at launch",
        "es": "Lugar de Vietnam entre los países de la marca en el lanzamiento"
      },
      "asOf": "2024-03"
    },
    "hard": null,
    "lesson": {
      "zh": "高端家电品牌可以通过本地经销商开设展厅进入越南，不必先设立自己的公司。可以请经销商说明判断进入时机的依据；Capital Marketing 给出的依据是家庭收入上升。",
      "en": "A premium appliance brand can enter Vietnam through a local distributor that opens a showroom with it, without first setting up its own company. Ask the distributor what its timing is based on; Capital Marketing pointed to rising household incomes.",
      "es": "Una marca de electrodomésticos de gama alta puede entrar en Vietnam con un distribuidor local que abra una sala de exposición junto con ella, sin crear antes su propia empresa. Conviene preguntar al distribuidor en qué basa el momento de entrada; Capital Marketing citó el aumento de los ingresos de los hogares."
    },
    "status": {
      "zh": "2024 年 3 月在胡志明市开出首家展厅；之后的越南动态未经核实",
      "en": "First Ho Chi Minh City showroom opened March 2024; no later Vietnam-specific update verified",
      "es": "Primera sala de exposición abierta en Ciudad Ho Chi Minh en marzo de 2024; sin actualización posterior verificada sobre Vietnam"
    },
    "sources": [
      {
        "publisher": "Báo Đầu tư (Vietnam Investment Review, Vietnamese edition)",
        "title": "Capital Marketing đưa thương hiệu Bertazzoni vào Việt Nam",
        "url": "https://baodautu.vn/capital-marketing-dua-thuong-hieu-bertazzoni-vao-viet-nam-d211247.html",
        "date": "2024-03-21"
      },
      {
        "publisher": "Milano Finanza",
        "title": "Bertazzoni, 140 anni in equilibrio tra heritage e avanguardia",
        "url": "https://www.milanofinanza.it/news/bertazzoni-140-anni-in-equilibrio-tra-heritage-e-avanguardia-202512101540234406",
        "date": "2025-12-11"
      }
    ]
  },
  {
    "id": "adamed-vn",
    "company": "Adamed",
    "origin": "eu",
    "from": {
      "zh": "波兰",
      "en": "Poland",
      "es": "Polonia"
    },
    "market": "vn",
    "category": "medical",
    "mode": "b2b",
    "size": "large",
    "year": 2017,
    "route": "subsidiary",
    "partner": "Davipharm",
    "outcome": "growing",
    "title": {
      "zh": "先授权经销商卖药，再收购药厂 Davipharm，销售年增 30-40%",
      "en": "Licensed its medicines to local distributors, then bought generic maker Davipharm from 2017; it reported 30-40% yearly sales growth in 2024",
      "es": "Cedió licencias de venta a distribuidores locales y desde 2017 compró el fabricante de genéricos Davipharm; en 2024 reportó un alza anual de ventas del 30-40%"
    },
    "story": {
      "zh": "Adamed 是波兰的家族制药企业。它最初以授权模式在越南销售，把药品的销售权授予本地经销商，销售随之增长。2017 年底，它收购越南仿制药企业 Davipharm 70% 的股份，总投资 5,000 万美元，其中 1,000 万美元用于升级平阳省的工厂；2023 年 4 月又买下其余 30%。据公司 2024 年 7 月的介绍，Davipharm 销售额每年增长 30-40%，在本地处方药企业中排名第 7；平阳工厂获得了包括抗肿瘤生产线在内的新 EU-GMP 认证，Davipharm 也首次从越南向波兰销售了产品。",
      "en": "Adamed, a family-owned Polish drug maker, first sold in Vietnam by licensing local distributors to sell its medicines, and sales grew. At the end of 2017 it bought 70% of generic-drug maker Davipharm, a total investment of US$50 million that included US$10 million to upgrade the factory in Binh Duong province, and in April 2023 it bought the remaining 30%. In July 2024 the company said Davipharm's sales were growing 30-40% a year and that it ranked 7th among local companies in prescription drugs; the Binh Duong plant had received a new EU-GMP certificate that includes its oncology line, and Davipharm had made its first sale from Vietnam to Poland.",
      "es": "Adamed, farmacéutica polaca de propiedad familiar, empezó a vender en Vietnam cediendo a distribuidores locales los derechos de venta de sus medicamentos, y las ventas crecieron. A finales de 2017 compró el 70% del fabricante de genéricos Davipharm, con una inversión total de US$50 millones que incluía US$10 millones para modernizar la fábrica de la provincia de Binh Duong, y en abril de 2023 compró el 30% restante. En julio de 2024 la empresa señaló que las ventas de Davipharm crecían un 30-40% al año y que ocupaba el 7.º puesto entre las empresas locales de medicamentos con receta; la planta de Binh Duong había obtenido un nuevo certificado EU-GMP que incluye su línea oncológica, y Davipharm había hecho su primera venta de Vietnam a Polonia."
    },
    "steps": [
      {
        "year": null,
        "text": {
          "zh": "投资之前，先把药品授权给本地经销商销售，销售随之增长（年份未说明）",
          "en": "Before investing, licensed local distributors to sell its medicines, and sales grew (year not stated)",
          "es": "Antes de invertir, cedió a distribuidores locales la venta de sus medicamentos y las ventas crecieron (año no indicado)"
        }
      },
      {
        "year": 2017,
        "text": {
          "zh": "年底收购 Davipharm 70% 股份，总投资 5,000 万美元，其中 1,000 万美元用于工厂升级",
          "en": "Bought 70% of Davipharm at the end of the year; total investment US$50 million, including a US$10 million factory upgrade",
          "es": "Compró a finales de año el 70% de Davipharm; inversión total de US$50 millones, con US$10 millones para modernizar la fábrica"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "4 月买下其余 30%，成为 Davipharm 唯一股东",
          "en": "Bought the remaining 30% in April and became sole owner of Davipharm",
          "es": "Compró el 30% restante en abril y quedó como único propietario de Davipharm"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "平阳工厂获得含抗肿瘤生产线的新 EU-GMP 认证，并首次从越南向波兰销售",
          "en": "Binh Duong plant received a new EU-GMP certificate including its oncology line; first sale from Vietnam to Poland",
          "es": "La planta de Binh Duong obtuvo un nuevo certificado EU-GMP que incluye la línea oncológica; primera venta de Vietnam a Polonia"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "30-40%",
        "en": "30-40%",
        "es": "30-40%"
      },
      "label": {
        "zh": "Davipharm 销售额年增速（公司自述）",
        "en": "Annual sales growth at Davipharm, as reported by the company",
        "es": "Crecimiento anual de las ventas de Davipharm, según la empresa"
      },
      "asOf": "2024-07"
    },
    "hard": {
      "zh": "Davipharm 管理层表示，越南法规变化快，有时不清楚甚至相互矛盾；行政流程慢，基层尤其如此；药品注册须经河内的卫生部药品管理局办理（Rzeczpospolita，2024）。",
      "en": "Davipharm's management says Vietnamese regulations change quickly and can be unclear or contradictory, administration is slow, especially at lower levels, and drug registration goes through the Ministry of Health's Drug Administration in Hanoi (Rzeczpospolita, 2024).",
      "es": "La dirección de Davipharm afirma que la normativa vietnamita cambia rápido y puede ser poco clara o contradictoria, que la administración es lenta, sobre todo en los niveles inferiores, y que el registro de medicamentos pasa por la Administración de Medicamentos del Ministerio de Salud en Hanói (Rzeczpospolita, 2024)."
    },
    "lesson": {
      "zh": "可以分阶段投入：先把产品授权给本地经销商销售，销售增长后再考虑收购本地生产商的多数股权，之后再买下其余股份。药品等受监管品类，要为在河内办理的注册和变化快的法规留出时间。",
      "en": "You can commit in stages: license products to local distributors first, consider buying a majority stake in a local producer once sales grow, and buy the rest later. In regulated categories such as medicines, allow time for registration in Hanoi and for rules that change quickly.",
      "es": "Se puede invertir por etapas: primero ceder la venta a distribuidores locales, plantearse comprar una participación mayoritaria en un productor local cuando crezcan las ventas y adquirir el resto más tarde. En categorías reguladas como los medicamentos, hay que prever tiempo para el registro en Hanói y para normas que cambian rápido."
    },
    "status": {
      "zh": "经营中；2023 年 4 月起为 Davipharm 唯一股东，2024 年 7 月报告销售年增 30-40%",
      "en": "Operating; sole owner of Davipharm since April 2023; 30-40% yearly sales growth reported (July 2024)",
      "es": "En operación; único propietario de Davipharm desde abril de 2023; crecimiento de ventas del 30-40% anual reportado (julio de 2024)"
    },
    "sources": [
      {
        "publisher": "Rzeczpospolita",
        "title": "Jak zaczęła się przygoda Adamed w Wietnamie?",
        "url": "https://www.rp.pl/eksport/art40813061-wietnam-jak-robic-tam-biznes-polski-producent-lekow-podbija-wietnamski-rynek",
        "date": "2024-07-15"
      },
      {
        "publisher": "The Investor",
        "title": "Polish pharma giant Adamed takes over Vietnam Davipharm",
        "url": "https://theinvestor.vn/polish-pharma-giant-adamed-takes-over-vietnam-davipharm-d5015.html",
        "date": "2023-05-19"
      },
      {
        "publisher": "Adamed",
        "title": "Adamed Pharma Becomes Sole Shareholder in Davipharm",
        "url": "https://www.adamed.com/en/news/details/Adamed_Pharma_Becomes_Sole_Shareholder_in_Davipharm",
        "date": "2023-06-13"
      },
      {
        "publisher": "Adamed",
        "title": "About Adamed",
        "url": "https://adamed.com/en/about-adamed",
        "date": "undated"
      }
    ]
  },
  {
    "id": "de-heus-vn",
    "company": "De Heus",
    "origin": "eu",
    "from": {
      "zh": "荷兰",
      "en": "Netherlands",
      "es": "Países Bajos"
    },
    "market": "vn",
    "category": "other",
    "mode": "b2b",
    "size": "large",
    "year": 2008,
    "route": "subsidiary",
    "partner": "Hung Nhon Group",
    "outcome": "growing",
    "title": {
      "zh": "收购两家本地饲料企业起步，2021 年同意接手 Masan 近 400 万吨产能",
      "en": "Bought two local feed makers early on, then agreed in 2021 to take over Masan's feed business with nearly 4 million tonnes of capacity",
      "es": "Compró dos fabricantes locales de alimento animal y en 2021 acordó adquirir el negocio de alimento de Masan, con casi 4 millones de toneladas de capacidad"
    },
    "story": {
      "zh": "荷兰动物饲料企业 De Heus 于 2008 年进入越南。2009 年 3 月的报道称，它收购了两家本地饲料企业，即胡志明市以北约 60 公里的 Indochine Feeds 和海防的 PG Richfarm，两家将合并为 De Heus Vietnam LLC，合计年产能约 12 万吨猪、肉鸡和鸭饲料。2021 年 11 月，它同意接手 Masan 的饲料业务 MNS Feed，包括 13 家饲料厂和一家预混料厂，合计产能近 400 万吨，同时签订了向 Masan 长期供应饲料和生猪的协议。2024 年 3 月，它在永隆省开设一座年产 5 万吨的虾饲料厂，并与合作方 Hung Nhon Group 提出到 2030 年实现年营收 20 亿美元的目标。",
      "en": "De Heus, a Dutch animal-feed company, entered Vietnam in 2008. In March 2009 it was reported to have bought two local feed makers, Indochine Feeds (about 60 km north of Ho Chi Minh City) and PG Richfarm (Haiphong), to be merged into De Heus Vietnam LLC with combined capacity of about 120,000 tonnes a year of pig, broiler and duck feed. In November 2021 it agreed to take over Masan's feed business MNS Feed, with 13 feed mills and a premix plant of nearly 4 million tonnes combined capacity, plus long-term agreements to supply feed and pigs to Masan. In March 2024 it opened a 50,000-tonne-a-year shrimp feed mill in Vinh Long province, and with partner Hung Nhon Group it targets US$2 billion in annual revenue by 2030.",
      "es": "De Heus, empresa neerlandesa de alimento animal, entró en Vietnam en 2008. En marzo de 2009 se informó que había comprado dos fabricantes locales, Indochine Feeds (a unos 60 km al norte de Ciudad Ho Chi Minh) y PG Richfarm (Haiphong), que se fusionarían en De Heus Vietnam LLC con una capacidad conjunta de unas 120.000 toneladas anuales de alimento para cerdos, pollos de engorde y patos. En noviembre de 2021 acordó adquirir el negocio de alimento de Masan, MNS Feed, con 13 plantas de alimento y una planta de premezclas que suman casi 4 millones de toneladas de capacidad, además de acuerdos a largo plazo para suministrar alimento y cerdos a Masan. En marzo de 2024 abrió una planta de alimento para camarón de 50.000 toneladas anuales en la provincia de Vinh Long y, con su socio Hung Nhon Group, se ha fijado como meta ingresos anuales de US$2.000 millones para 2030."
    },
    "steps": [
      {
        "year": 2008,
        "text": {
          "zh": "进入越南",
          "en": "Entered Vietnam",
          "es": "Entró en Vietnam"
        }
      },
      {
        "year": 2009,
        "text": {
          "zh": "报道称收购 Indochine Feeds 和 PG Richfarm，两家将合并为 De Heus Vietnam LLC（年产能约 12 万吨）",
          "en": "Reported to have bought Indochine Feeds and PG Richfarm, to be merged into De Heus Vietnam LLC (about 120,000 t a year)",
          "es": "Se informó la compra de Indochine Feeds y PG Richfarm, que se fusionarían en De Heus Vietnam LLC (unas 120.000 t al año)"
        }
      },
      {
        "year": 2021,
        "text": {
          "zh": "同意接手 Masan 的 MNS Feed（13 家饲料厂和一家预混料厂，合计产能近 400 万吨），并签订长期供应协议",
          "en": "Agreed to take over Masan's MNS Feed (13 mills and a premix plant, nearly 4 million t combined) with long-term supply agreements",
          "es": "Acordó adquirir MNS Feed de Masan (13 plantas y una de premezclas, casi 4 millones de t en total) con acuerdos de suministro a largo plazo"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "3 月在永隆省开设年产 5 万吨的虾饲料厂",
          "en": "Opened a 50,000-tonne-a-year shrimp feed mill in Vinh Long province in March",
          "es": "Abrió en marzo una planta de alimento para camarón de 50.000 toneladas anuales en la provincia de Vinh Long"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "近 400 万吨",
        "en": "nearly 4 million t",
        "es": "casi 4 millones de t"
      },
      "label": {
        "zh": "2021 年同意接手的 Masan 饲料厂合计产能；进入初期收购的产能约为每年 12 万吨",
        "en": "Capacity of the Masan feed mills De Heus agreed to take over in 2021, against about 120,000 t a year bought early on",
        "es": "Capacidad de las plantas de Masan que De Heus acordó adquirir en 2021, frente a unas 120.000 t anuales compradas al inicio"
      },
      "asOf": "2021-11"
    },
    "hard": null,
    "lesson": {
      "zh": "进入时的规模可以很小，之后再扩大：De Heus 初期收购的产能约为每年 12 万吨，2021 年同意接手的产能近 400 万吨。与本地大集团交易时，可以同时签长期供货协议，让对方也成为客户。",
      "en": "Entry can start small and grow later: De Heus first bought about 120,000 t a year of capacity, and in 2021 agreed to take over nearly 4 million t. A deal with a large local group can come with long-term supply agreements that also make that group a customer.",
      "es": "La entrada puede empezar en pequeño y crecer después: De Heus compró al inicio unas 120.000 t anuales de capacidad y en 2021 acordó adquirir casi 4 millones de t. Un acuerdo con un gran grupo local puede incluir contratos de suministro a largo plazo que conviertan a ese grupo también en cliente."
    },
    "status": {
      "zh": "经营并在扩张；2024 年 3 月在永隆省新开年产 5 万吨的虾饲料厂",
      "en": "Operating and expanding; new 50,000-tonne-a-year shrimp feed mill opened in Vinh Long in March 2024",
      "es": "En operación y en expansión; nueva planta de alimento para camarón de 50.000 toneladas anuales abierta en Vinh Long en marzo de 2024"
    },
    "sources": [
      {
        "publisher": "Food & Agribusiness World (formerly Poultry World)",
        "title": "De Heus acquires Vietnamese feed firms",
        "url": "https://www.foodagribusiness.world/poultry/de-heus-acquires-vietnamese-feed-firms",
        "date": "2009-03-02"
      },
      {
        "publisher": "VietnamPlus (VNA)",
        "title": "De Heus acquires Masan's feed business, strengthens strategic position in Vietnam",
        "url": "https://en.vietnamplus.vn/de-heus-acquires-masans-feed-business-strengthens-strategic-position-in-vietnam-post213957.vnp",
        "date": "2021-11-05"
      },
      {
        "publisher": "The Investor",
        "title": "Dutch agribusiness De Heus opens 50,000-ton shrimp feed mill in southern Vietnam",
        "url": "https://theinvestor.vn/dutch-agribusiness-de-heus-opens-50000-ton-shrimp-feed-mill-in-southern-vietnam-d8943.html",
        "date": "2024-03-08"
      }
    ]
  },
  {
    "id": "sephora-vn",
    "company": "Sephora",
    "origin": "eu",
    "from": {
      "zh": "法国",
      "en": "France",
      "es": "Francia"
    },
    "market": "vn",
    "category": "beauty",
    "mode": "b2c",
    "size": "large",
    "year": 2022,
    "route": "other",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "2022 年试运营五个月后开出越南线上商店，从新加坡仓库跨境发货",
      "en": "Opened an online store for Vietnam in 2022 after a five-month trial, shipping cross-border from its Singapore warehouse",
      "es": "Abrió en 2022 una tienda en línea para Vietnam tras cinco meses de prueba, con envíos transfronterizos desde su almacén de Singapur"
    },
    "story": {
      "zh": "法国美妆零售商 Sephora 自 1997 年起归 LVMH 所有。2022 年，它在五个月试运营后为越南消费者开设了专门的线上商店。订单直接从 Sephora 的新加坡仓库跨境发货，不经本地中间商，可选品牌超过 300 个。开业时，Sephora 没有宣布在越南开实体店的计划。",
      "en": "Sephora, the French beauty retailer owned by LVMH since 1997, entered Vietnam in 2022 with an online store built for Vietnamese shoppers, opened after a five-month trial. Orders ship cross-border straight from Sephora's warehouse in Singapore with no local middleman, and the range covers more than 300 brands. At launch Sephora had not announced any plan for a physical store in Vietnam.",
      "es": "Sephora, la cadena francesa de belleza propiedad de LVMH desde 1997, entró en Vietnam en 2022 con una tienda en línea pensada para los compradores vietnamitas, abierta tras un periodo de prueba de cinco meses. Los pedidos se envían directamente desde su almacén en Singapur, sin intermediarios locales, y la oferta abarca más de 300 marcas. En el lanzamiento, Sephora no había anunciado planes de abrir una tienda física en Vietnam."
    },
    "steps": [
      {
        "year": 2022,
        "text": {
          "zh": "经过五个月试运营，开出面向越南消费者的线上商店；订单从新加坡仓库跨境发货，不经本地中间商，未宣布实体店计划",
          "en": "Launched an online store for Vietnamese shoppers after a five-month trial; orders ship cross-border from its Singapore warehouse with no local middleman, and no physical store was announced",
          "es": "Lanzó una tienda en línea para compradores vietnamitas tras cinco meses de prueba; los pedidos salen de su almacén de Singapur sin intermediarios locales y no anunció tiendas físicas"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "5 个月",
        "en": "5 months",
        "es": "5 meses"
      },
      "label": {
        "zh": "越南线上商店正式开业前的试运营期",
        "en": "Trial period before the Vietnam online store launched",
        "es": "Periodo de prueba antes del lanzamiento de la tienda en línea para Vietnam"
      },
      "asOf": "2022-03"
    },
    "hard": null,
    "lesson": {
      "zh": "可以先开一个从区域仓库跨境发货的线上商店，看越南的需求，再决定是否设本地公司或开店。Sephora 在正式上线前先试运营了五个月。",
      "en": "An online store shipping cross-border from a regional warehouse lets you see Vietnamese demand before deciding on a local company or shops. Sephora ran a five-month trial before the official launch.",
      "es": "Una tienda en línea con envíos transfronterizos desde un almacén regional permite ver la demanda vietnamita antes de decidir si crear una empresa local o abrir tiendas. Sephora hizo una prueba de cinco meses antes del lanzamiento oficial."
    },
    "status": {
      "zh": "最近一次报道（2022 年 4 月）时仅有跨境线上商店；之后情况未经核实",
      "en": "Online-only cross-border store at last report (April 2022); later status not verified",
      "es": "Solo tienda en línea transfronteriza según el último reporte (abril de 2022); situación posterior no verificada"
    },
    "sources": [
      {
        "publisher": "Vietnam Investment Review",
        "title": "French cosmetics retailer Sephora enters Vietnam",
        "url": "https://vir.com.vn/french-cosmetics-retailer-sephora-enters-vietnam-92492.html",
        "date": "2022-04-06"
      },
      {
        "publisher": "VOV",
        "title": "Beauty giant Sephora enters Vietnamese market",
        "url": "https://english.vov.vn/en/economy/beauty-giant-sephora-enters-vietnamese-market-post934155.vov",
        "date": "2022-03-31"
      }
    ]
  },
  {
    "id": "zara-vn",
    "company": "Zara",
    "origin": "eu",
    "from": {
      "zh": "西班牙",
      "en": "Spain",
      "es": "España"
    },
    "market": "vn",
    "category": "apparel",
    "mode": "b2c",
    "size": "large",
    "year": 2016,
    "route": "distributor",
    "partner": "Mitra Adiperkasa",
    "outcome": "growing",
    "title": {
      "zh": "由印尼零售商 Mitra Adiperkasa 开店经营，越南成其第二大市场",
      "en": "Zara's Vietnam stores are run by Indonesian retailer Mitra Adiperkasa; by 2018 Vietnam was the partner's second-largest market",
      "es": "Las tiendas de Zara en Vietnam las opera el minorista indonesio Mitra Adiperkasa; en 2018 Vietnam ya era el segundo mercado del socio"
    },
    "story": {
      "zh": "西班牙 Inditex 集团于 2016 年 9 月把 Zara 带到越南，在胡志明市 Vincom Center 开出一家约 2,400 平方米的两层门店。门店由印尼零售商 Mitra Adiperkasa 经营，它是 Inditex 在印尼的合作方，也是 Zara 在越南的经销商。2017 年 11 月 8 日，河内 Vincom Center Ba Trieu 门店开业。2018 年上半年 Zara 越南营收约 4,100 万美元，越南已是该合作方仅次于印尼的第二大市场。Zara 取得成功后，合作方又把 Massimo Dutti、Pull & Bear 和 Stradivarius 引入越南。2026 年 2 月有报道称，面积超过 1,800 平方米的概念店 Zara Hanoi Centre 新近开业。",
      "en": "Spain's Inditex brought Zara to Vietnam in September 2016 with a two-storey store of about 2,400 m² at Vincom Center in Ho Chi Minh City. The stores are run by Indonesian retailer Mitra Adiperkasa, Inditex's partner in Indonesia and Zara's distributor in Vietnam. A Hanoi store opened at Vincom Center Ba Trieu on 8 November 2017. In the first half of 2018 Zara Vietnam's revenue was about US$41 million, and Vietnam had become the partner's second-largest market after Indonesia. After Zara's success the partner also brought Massimo Dutti, Pull & Bear and Stradivarius to Vietnam, and in February 2026 a concept store of more than 1,800 m², Zara Hanoi Centre, was reported as newly opened.",
      "es": "La española Inditex llevó Zara a Vietnam en septiembre de 2016 con una tienda de dos plantas y unos 2.400 m² en Vincom Center, en Ciudad Ho Chi Minh. Las tiendas las opera el minorista indonesio Mitra Adiperkasa, socio de Inditex en Indonesia y distribuidor de Zara en Vietnam. El 8 de noviembre de 2017 abrió una tienda en Vincom Center Ba Trieu, en Hanói. En el primer semestre de 2018 los ingresos de Zara Vietnam fueron de unos US$41 millones, y Vietnam ya era el segundo mercado del socio después de Indonesia. Tras el éxito de Zara, el socio llevó también a Vietnam Massimo Dutti, Pull & Bear y Stradivarius, y en febrero de 2026 se informó la reciente apertura de Zara Hanoi Centre, una tienda concepto de más de 1.800 m²."
    },
    "steps": [
      {
        "year": 2016,
        "text": {
          "zh": "9 月在胡志明市 Vincom Center 开出首店",
          "en": "First store opened at Vincom Center, Ho Chi Minh City, in September",
          "es": "Abrió su primera tienda en Vincom Center, Ciudad Ho Chi Minh, en septiembre"
        }
      },
      {
        "year": 2017,
        "text": {
          "zh": "11 月 8 日河内 Vincom Center Ba Trieu 门店开业",
          "en": "Hanoi store opened at Vincom Center Ba Trieu on 8 November",
          "es": "Abrió la tienda de Hanói en Vincom Center Ba Trieu el 8 de noviembre"
        }
      },
      {
        "year": 2018,
        "text": {
          "zh": "上半年营收约 4,100 万美元；越南是合作方第二大市场",
          "en": "First-half revenue of about US$41 million; Vietnam was the partner's second-largest market",
          "es": "Ingresos de unos US$41 millones en el primer semestre; Vietnam era el segundo mercado del socio"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "报道称合作方在 Zara 之后已引入 Massimo Dutti、Pull & Bear 和 Stradivarius",
          "en": "Reported that the partner had added Massimo Dutti, Pull & Bear and Stradivarius after Zara's success",
          "es": "Se informó que el socio ya había sumado Massimo Dutti, Pull & Bear y Stradivarius tras el éxito de Zara"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "2 月报道称，面积超过 1,800 平方米的概念店 Zara Hanoi Centre 新近开业",
          "en": "Concept store of more than 1,800 m², Zara Hanoi Centre, reported as newly opened in February",
          "es": "En febrero se informó la reciente apertura de Zara Hanoi Centre, tienda concepto de más de 1.800 m²"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "约 4,100 万美元",
        "en": "about US$41 million",
        "es": "unos US$41 millones"
      },
      "label": {
        "zh": "Zara 越南 2018 年上半年营收",
        "en": "Zara Vietnam revenue in the first half of 2018",
        "es": "Ingresos de Zara Vietnam en el primer semestre de 2018"
      },
      "asOf": "2018"
    },
    "hard": null,
    "lesson": {
      "zh": "已在邻近市场经营你品牌的区域零售集团，可以在越南替你开设并经营单一品牌门店；第一个品牌卖得好，同一合作方还可能引入你的其他产品线。",
      "en": "A regional retail group that already runs your brand in a neighbouring market can open and operate single-brand stores for you in Vietnam; if the first brand sells well, the same partner may add your other lines.",
      "es": "Un grupo minorista regional que ya opera tu marca en un mercado vecino puede abrir y gestionar tiendas monomarca en Vietnam; si la primera marca se vende bien, el mismo socio puede sumar tus otras líneas."
    },
    "status": {
      "zh": "仍在经营；2026 年 2 月报道新概念店 Zara Hanoi Centre 开业",
      "en": "Still operating; new Zara Hanoi Centre concept store reported February 2026",
      "es": "Sigue operando; nueva tienda concepto Zara Hanoi Centre reportada en febrero de 2026"
    },
    "sources": [
      {
        "publisher": "TheLEADER",
        "title": "Earning millions of dollars, H&M and Zara set firm foothold in Vietnam",
        "url": "https://e.theleader.vn/earning-millions-of-dollars-hm-and-zara-set-firm-foothold-in-vietnam-d2087.html",
        "date": "2018-08-21"
      },
      {
        "publisher": "Vietnam Investment Review",
        "title": "Zara welcomes first customers in Hanoi",
        "url": "https://vir.com.vn/zara-welcomes-first-customers-in-hanoi-53674.html",
        "date": "2017-11-09"
      },
      {
        "publisher": "VietNamNet",
        "title": "Fast fashion brands scale up for growth",
        "url": "https://vietnamnet.vn/en/fast-fashion-brands-scale-up-for-growth-2065382.html",
        "date": "2022-09-30"
      },
      {
        "publisher": "Viet Nam News",
        "title": "Fashion, architecture and technology in harmony at Zara Hanoi Centre",
        "url": "https://vietnamnews.vn/life-style/1765813/fashion-architecture-and-technology-in-harmony-at-zara-hanoi-centre.html",
        "date": "2026-02-13"
      },
      {
        "publisher": "Wikipedia",
        "title": "Inditex",
        "url": "https://en.wikipedia.org/wiki/Inditex",
        "date": "undated"
      }
    ]
  },
  {
    "id": "piaggio-vn",
    "company": "Piaggio",
    "origin": "eu",
    "from": {
      "zh": "意大利",
      "en": "Italy",
      "es": "Italia"
    },
    "market": "vn",
    "category": "auto",
    "mode": "b2c",
    "size": "large",
    "year": 2007,
    "route": "subsidiary",
    "partner": null,
    "outcome": "growing",
    "title": {
      "zh": "设立意大利独资公司并在越南建厂，2025 年 12 月累计产量达 200 万辆",
      "en": "Set up a fully Italian-invested company and a factory in Vietnam; the plant made its two-millionth vehicle in December 2025",
      "es": "Creó una empresa de capital totalmente italiano y una fábrica en Vietnam; la planta produjo su vehículo dos millones en diciembre de 2025"
    },
    "story": {
      "zh": "意大利 Piaggio 集团于 2007 年 10 月成立意大利独资的 Piaggio Vietnam。2009 年 6 月，永福省的新工厂投产，本地生产的 Vespa LX 踏板车上市；这笔投资超过 3,000 万美元，年产能 10 万辆。工厂在 2019 年生产了第 100 万辆车，2025 年 12 月生产了第 200 万辆，年产能正从 25 万辆提高到 40 万辆。这座工厂现在是 Piaggio 的亚洲区域总部，员工超过 1,000 人，产品出口到亚太、欧洲和美洲。",
      "en": "Italy's Piaggio Group set up Piaggio Vietnam in October 2007 as a fully Italian-invested company, and in June 2009 launched locally built Vespa LX scooters from a new factory in Vinh Phuc province, an investment of over US$30 million with capacity of 100,000 vehicles a year. The plant made its one-millionth vehicle in 2019 and its two-millionth in December 2025, and capacity is being raised from 250,000 to 400,000 units a year. It now serves as Piaggio's regional headquarters in Asia, with more than 1,000 employees and exports to Asia-Pacific, Europe and the Americas.",
      "es": "El grupo italiano Piaggio creó Piaggio Vietnam en octubre de 2007 como empresa de capital totalmente italiano, y en junio de 2009 lanzó scooters Vespa LX fabricados en una nueva planta en la provincia de Vinh Phuc, con una inversión de más de US$30 millones y capacidad para 100.000 vehículos al año. La planta produjo su vehículo un millón en 2019 y el dos millones en diciembre de 2025, y su capacidad se está ampliando de 250.000 a 400.000 unidades al año. Hoy funciona como sede regional de Piaggio en Asia, con más de 1.000 empleados y exportaciones a Asia-Pacífico, Europa y América."
    },
    "steps": [
      {
        "year": 2007,
        "text": {
          "zh": "10 月成立意大利独资的 Piaggio Vietnam",
          "en": "Piaggio Vietnam set up in October as a fully Italian-invested company",
          "es": "Se creó Piaggio Vietnam en octubre, con capital totalmente italiano"
        }
      },
      {
        "year": 2009,
        "text": {
          "zh": "永福省工厂（投资超过 3,000 万美元）投产，本地生产的 Vespa LX 上市",
          "en": "Vinh Phuc factory (over US$30 million) started; locally made Vespa LX launched in Vietnam",
          "es": "Arrancó la fábrica de Vinh Phuc (más de US$30 millones); salió al mercado la Vespa LX fabricada en el país"
        }
      },
      {
        "year": 2019,
        "text": {
          "zh": "在越南生产第 100 万辆车",
          "en": "One-millionth vehicle produced in Vietnam",
          "es": "Produjo su vehículo un millón en Vietnam"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "12 月生产第 200 万辆车；年产能正从 25 万辆扩大到 40 万辆",
          "en": "Two-millionth vehicle produced in December; capacity being raised from 250,000 to 400,000 units a year",
          "es": "Produjo su vehículo dos millones en diciembre; amplía la capacidad de 250.000 a 400.000 unidades al año"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "200 万辆",
        "en": "2 million",
        "es": "2 millones"
      },
      "label": {
        "zh": "Piaggio 越南工厂累计生产的车辆",
        "en": "Vehicles produced at Piaggio's Vietnam factory to date",
        "es": "Vehículos producidos en la fábrica de Piaggio en Vietnam hasta la fecha"
      },
      "asOf": "2025-12"
    },
    "hard": null,
    "lesson": {
      "zh": "本地设厂是长期投入：Piaggio 从 2009 年首批本地生产的 Vespa 到 2019 年第 100 万辆车用了十年。越南工厂也可以成为出口基地，这座工厂的产品已出口到亚太、欧洲和美洲。",
      "en": "A local plant is a long commitment: Piaggio took ten years from its first locally made Vespa in 2009 to its one-millionth vehicle in 2019. A plant in Vietnam can also become an export base; this one exports to Asia-Pacific, Europe and the Americas.",
      "es": "Una planta local es un compromiso a largo plazo: Piaggio tardó diez años desde su primera Vespa fabricada en el país en 2009 hasta su vehículo un millón en 2019. Una planta en Vietnam también puede servir de base exportadora; esta exporta a Asia-Pacífico, Europa y América."
    },
    "status": {
      "zh": "经营中；为亚洲区域总部，2025 年 12 月生产第 200 万辆车",
      "en": "Operating; regional headquarters in Asia; two-millionth vehicle produced December 2025",
      "es": "En operación; sede regional en Asia; vehículo dos millones producido en diciembre de 2025"
    },
    "sources": [
      {
        "publisher": "Piaggio Group",
        "title": "Piaggio Group: beginning today Vespa production in Vietnam for Asia",
        "url": "https://www.piaggiogroup.com/en/archive/press-releases/piaggio-group-beginning-today-vespa-production-vietnam-asia",
        "date": "2009-06-24"
      },
      {
        "publisher": "Vietnam Investment Review",
        "title": "Piaggio Vietnam celebrates milestone of two million vehicles produced at Phu Tho factory",
        "url": "https://vir.com.vn/piaggio-vietnam-celebrates-milestone-of-two-million-vehicles-produced-at-phu-tho-factory-142475.html",
        "date": "2025-12-09"
      },
      {
        "publisher": "VnEconomy",
        "title": "Vietnam is a second home for Piaggio in APAC",
        "url": "https://en.vneconomy.vn/vietnam-is-a-second-home-for-piaggio-in-apac.htm",
        "date": "2025-05-16"
      }
    ]
  },
  {
    "id": "auchan-vn",
    "company": "Auchan",
    "origin": "eu",
    "from": {
      "zh": "法国",
      "en": "France",
      "es": "Francia"
    },
    "market": "vn",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 2015,
    "route": "own-stores",
    "partner": null,
    "outcome": "exited",
    "title": {
      "zh": "计划开 300 家只开到 18 家，2019 年出售给 Saigon Co.op",
      "en": "Opened its own supermarkets from 2015 with a plan for 300 outlets, stopped at 18 and sold the business to Saigon Co.op in 2019",
      "es": "Abrió supermercados propios desde 2015 con un plan de 300 tiendas, se detuvo en 18 y vendió el negocio a Saigon Co.op en 2019"
    },
    "story": {
      "zh": "法国零售商 Auchan 于 2015 年在越南开设超市，原计划投资 5 亿美元、开 300 家门店。由于经营不及预期，最终停在 18 家（胡志明市 13 家、河内 4 家、西宁省 1 家），员工约 1,000 人。2018 年越南业务营收约 4,500 万欧元，但处于亏损。2019 年 5 月，Auchan 在评估各个亏损市场后宣布退出越南。2019 年 6 月，Saigon Co.op 以未披露的价格买下这项业务，包括当月早些时候关闭的 15 家门店、仍在营业的 3 家门店和电商业务。",
      "en": "French retailer Auchan opened supermarkets in Vietnam in 2015, planning to invest US$500 million and open 300 outlets. Because business did not meet expectations, it stopped at 18 stores (13 in Ho Chi Minh City, four in Hanoi, one in Tay Ninh) with about 1,000 staff. In 2018 the Vietnam business took about EUR 45 million in revenue but lost money, and in May 2019 Auchan said it would leave as part of a review of its loss-making markets. In June 2019 Saigon Co.op bought the business for an undisclosed price, covering 15 stores closed earlier that month, three stores still open and the e-commerce operation.",
      "es": "El minorista francés Auchan abrió supermercados en Vietnam en 2015 con el plan de invertir US$500 millones y abrir 300 tiendas. Como el negocio no cumplió las expectativas, se detuvo en 18 (13 en Ciudad Ho Chi Minh, cuatro en Hanói y una en Tay Ninh), con unos 1.000 empleados. En 2018 el negocio en Vietnam ingresó unos 45 millones de euros pero tuvo pérdidas, y en mayo de 2019 Auchan anunció su salida dentro de una revisión de sus mercados con pérdidas. En junio de 2019 Saigon Co.op compró el negocio por un precio no revelado, incluidas 15 tiendas cerradas a comienzos de ese mes, tres tiendas aún abiertas y la operación de comercio electrónico."
    },
    "steps": [
      {
        "year": 2015,
        "text": {
          "zh": "在越南开出首批超市",
          "en": "Opened its first supermarkets in Vietnam",
          "es": "Abrió sus primeros supermercados en Vietnam"
        }
      },
      {
        "year": 2019,
        "text": {
          "zh": "5 月宣布因亏损退出越南",
          "en": "Announced in May that it would leave Vietnam, after losses",
          "es": "Anunció en mayo su salida de Vietnam tras registrar pérdidas"
        }
      },
      {
        "year": 2019,
        "text": {
          "zh": "6 月将越南业务出售给 Saigon Co.op，价格未披露",
          "en": "Sold the Vietnam business to Saigon Co.op in June; price undisclosed",
          "es": "Vendió el negocio en Vietnam a Saigon Co.op en junio; precio no revelado"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "18 / 300",
        "en": "18 of 300",
        "es": "18 de 300"
      },
      "label": {
        "zh": "实际开出的门店数与原计划的 300 家",
        "en": "Stores opened against the 300 outlets originally planned",
        "es": "Tiendas abiertas frente a las 300 previstas inicialmente"
      },
      "asOf": "2019-06"
    },
    "hard": {
      "zh": "2018 年营收约 4,500 万欧元，仍然亏损；扩张停在原计划 300 家中的 18 家，出售前关闭了 15 家（VnExpress，2019）。",
      "en": "Loss-making despite about EUR 45 million in revenue in 2018; the rollout stopped at 18 of a planned 300 stores, and 15 stores were closed before the sale (VnExpress, 2019).",
      "es": "Con pérdidas pese a unos 45 millones de euros de ingresos en 2018; la expansión se detuvo en 18 de las 300 tiendas previstas y 15 tiendas cerraron antes de la venta (VnExpress, 2019)."
    },
    "lesson": {
      "zh": "自营门店扩张前，先定好开到第几家、经营到什么时候要复盘一次。Auchan 计划开 300 家，开到 18 家时仍在亏损，进入四年后出售。需要退出时，本地零售商可能愿意接手门店。",
      "en": "Before an own-store rollout, decide at what store count and by what date you will review results. Auchan planned 300 stores, was still losing money at 18 and sold four years after entry. If you need to leave, a local retailer may take over the stores.",
      "es": "Antes de expandirte con tiendas propias, decide con cuántas tiendas y en qué fecha revisarás los resultados. Auchan planeaba 300 tiendas, seguía con pérdidas con 18 y vendió cuatro años después de entrar. Si necesitas salir, un minorista local puede quedarse con las tiendas."
    },
    "status": {
      "zh": "已于 2019 年 6 月退出（业务出售给 Saigon Co.op）",
      "en": "Exited in June 2019; business sold to Saigon Co.op",
      "es": "Salió en junio de 2019; negocio vendido a Saigon Co.op"
    },
    "sources": [
      {
        "publisher": "VnExpress International",
        "title": "French retail group Auchan to exit Vietnam",
        "url": "https://e.vnexpress.net/news/business/companies/french-retail-group-auchan-to-exit-vietnam-3924394.html",
        "date": "2019-05-16"
      },
      {
        "publisher": "VnExpress International",
        "title": "French retailer Auchan sells Vietnam operations to Saigon Co.op",
        "url": "https://e.vnexpress.net/news/business/companies/french-retailer-auchan-sells-vietnam-operations-to-saigon-co-op-3944998.html",
        "date": "2019-06-27"
      }
    ]
  },
  {
    "id": "llaollao-my",
    "company": "llaollao",
    "origin": "eu",
    "from": {
      "zh": "西班牙",
      "en": "Spain",
      "es": "España"
    },
    "market": "my",
    "category": "food",
    "mode": "b2c",
    "size": "mid",
    "year": 2015,
    "route": "franchise",
    "partner": "Woodpeckers Group (master franchisee)",
    "outcome": "growing",
    "title": {
      "zh": "2015 年经马来西亚总加盟商进入，2024 年 8 月已有 121 家店",
      "en": "Entered in 2015 through a Malaysian master franchisee and had 121 outlets by August 2024",
      "es": "Entró en 2015 con un franquiciado máster malasio y en agosto de 2024 tenía 121 locales"
    },
    "story": {
      "zh": "llaollao 是 2009 年在西班牙德尼亚（Denia）创立的冻酸奶加盟品牌，2013 年在新加坡开出亚洲第一家加盟店。2015 年，马来西亚总加盟商 Woodpeckers Group 在吉隆坡 Pavilion 商场开出马来西亚首店。2023 年 6 月，品牌宣布马来西亚第 100 家店在加影（Kajang）开业；到 2024 年 8 月，门店已有 121 家，75% 的加盟商经营不止一家店。据总加盟商估算，开一家店约需 60 万至 65 万令吉，约 1.5 年回本。",
      "en": "llaollao, a frozen-yogurt franchise founded in Denia, Spain, in 2009, reached Asia with a franchise in Singapore in 2013. Its first Malaysian outlet opened at Pavilion Kuala Lumpur in 2015, run by the Malaysian master franchisee Woodpeckers Group. In June 2023 the brand announced its 100th Malaysian store, in Kajang, and by August 2024 it had 121 outlets, with 75% of franchisees running more than one. The master franchisee put the cost of one outlet at about RM600,000 to RM650,000, with about 1.5 years to break even.",
      "es": "llaollao, una franquicia de yogur helado fundada en Denia (España) en 2009, llegó a Asia con una franquicia en Singapur en 2013. Su primer local en Malasia abrió en Pavilion Kuala Lumpur en 2015, operado por el franquiciado máster malasio Woodpeckers Group. En junio de 2023 la marca anunció su tienda número 100 en Malasia, en Kajang, y en agosto de 2024 tenía 121 locales; el 75% de los franquiciados gestionaba más de uno. El franquiciado máster calculó la inversión por local en unos 600.000 a 650.000 ringgit, con cerca de 1,5 años para recuperarla."
    },
    "steps": [
      {
        "year": 2013,
        "text": {
          "zh": "亚洲第一家加盟店在新加坡开业",
          "en": "First Asian franchise opens in Singapore",
          "es": "Abre en Singapur su primera franquicia en Asia"
        }
      },
      {
        "year": 2015,
        "text": {
          "zh": "马来西亚首店在吉隆坡 Pavilion 商场开业，由总加盟商 Woodpeckers Group 经营",
          "en": "First Malaysian outlet opens at Pavilion Kuala Lumpur, run by master franchisee Woodpeckers Group",
          "es": "Abre su primer local en Malasia, en Pavilion Kuala Lumpur, operado por el franquiciado máster Woodpeckers Group"
        }
      },
      {
        "year": 2023,
        "text": {
          "zh": "宣布马来西亚第 100 家店（加影）；网点数比 2022 年增加 55.7%",
          "en": "100th Malaysian store announced, in Kajang; points of sale up 55.7% since 2022",
          "es": "Anuncia su tienda número 100 en Malasia, en Kajang; los puntos de venta crecen un 55,7% desde 2022"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "马来西亚门店达 121 家，计划年底前再开 14 家",
          "en": "121 outlets in Malaysia, with 14 more planned by year end",
          "es": "121 locales en Malasia y 14 más previstos antes de fin de año"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "121",
        "en": "121",
        "es": "121"
      },
      "label": {
        "zh": "llaollao 在马来西亚的门店数",
        "en": "llaollao outlets in Malaysia",
        "es": "locales de llaollao en Malasia"
      },
      "asOf": "2024-08"
    },
    "hard": {
      "zh": "总加盟商在 2019 和 2020 财年录得净亏损，2021 财年转为盈利 900 万令吉，2022 财年盈利 2,730 万令吉。它还表示，招募新加盟商是经营加盟业务的一个难点。",
      "en": "The master franchisee made net losses in FY2019 and FY2020, then profits of RM9 million in FY2021 and RM27.3 million in FY2022. It also called onboarding new franchisees a pain point of franchising.",
      "es": "El franquiciado máster tuvo pérdidas netas en los ejercicios 2019 y 2020 y después beneficios de 9 millones de ringgit en el ejercicio 2021 y de 27,3 millones en el de 2022. También señaló que incorporar nuevos franquiciados es uno de los puntos difíciles de la franquicia."
    },
    "lesson": {
      "zh": "当地总加盟商可以替你扩展门店网络，所以除了扩张计划，也要看它的财务状况：这家总加盟商在 2019 和 2020 财年亏损，之后才转为盈利。它把招募新加盟商列为难点，而 75% 的加盟商经营不止一家店，因此值得让现有加盟商方便地开第二家店。",
      "en": "A master franchisee can build the network for you, so look at its finances as well as its plans: this one lost money in FY2019 and FY2020 before turning a profit. It named signing new franchisees as a pain point, and 75% of franchisees run more than one outlet, so make it easy for existing operators to open a second one.",
      "es": "Un franquiciado máster puede desarrollar la red por ti, así que revisa sus finanzas además de sus planes: este tuvo pérdidas en los ejercicios 2019 y 2020 antes de obtener beneficios. Señaló la captación de nuevos franquiciados como un punto difícil, y el 75% de los franquiciados tiene más de un local, así que conviene facilitar que los actuales abran un segundo."
    },
    "status": {
      "zh": "仍在经营：2024 年 8 月有 121 家店，计划 2024 年底前再开 14 家。llaollao 官网仍把马来西亚列为市场之一（2026 年 12 月核查），未找到更新的门店数。",
      "en": "Operating: 121 outlets in August 2024, with 14 more planned by end-2024. Malaysia is still listed among llaollao’s markets on its website (checked December 2026); no later outlet count found.",
      "es": "En funcionamiento: 121 locales en agosto de 2024 y 14 más previstos para finales de 2024. La web de llaollao sigue incluyendo Malasia entre sus mercados (revisado en diciembre de 2026); no se encontró un recuento posterior."
    },
    "sources": [
      {
        "url": "https://hype.my/2015/83654/llaollao-cray-cray-yogurt-froyo-franchise-opens-first-outlet-in-pavilion",
        "publisher": "Hype Malaysia",
        "title": "llaollao froyo franchise opens first outlet in Pavilion",
        "date": "2015-10-19"
      },
      {
        "url": "https://prnewswire.co.uk/news-releases/llaollao-the-spanish-frozen-yoghurt-brand-that-is-a-huge-hit-in-malaysia-301851022.html",
        "publisher": "PR Newswire (llaollao press release)",
        "title": "llaollao, the Spanish frozen yoghurt brand that is a huge hit in Malaysia",
        "date": "2023-06-15"
      },
      {
        "url": "https://www.foodswinesfromspain.com/en/food/news/2023/july/frozen-yogurt-llaollao",
        "publisher": "Foods & Wines from Spain (ICEX)",
        "title": "Frozen yogurt llaollao",
        "date": "2023-07-28"
      },
      {
        "url": "https://theedgemalaysia.com/node/724234",
        "publisher": "The Edge Malaysia",
        "title": "Profile of Woodpeckers Group, master franchisee of Llao Llao Malaysia",
        "date": "2024-08-26"
      },
      {
        "url": "https://www.llaollaoweb.com/en/",
        "publisher": "llaollao",
        "title": "llaollao official website (country list)",
        "date": "undated (checked 2026-12-04)"
      }
    ]
  },
  {
    "id": "uroda-polska-my",
    "company": "Uroda Polska (BI-ES)",
    "origin": "eu",
    "from": {
      "zh": "波兰",
      "en": "Poland",
      "es": "Polonia"
    },
    "market": "my",
    "category": "beauty",
    "mode": "b2b",
    "size": "mid",
    "year": 2020,
    "route": "tradefair",
    "partner": "Shins (Malaysian beauty retail chain)",
    "outcome": "steady",
    "title": {
      "zh": "2019 年随波兰考察团参展，2020 年签约进入 Shins 50 家门店",
      "en": "A Polish trade mission and the Cosmobeaute Malaysia 2019 fair led to a 2020 deal for BI-ES fragrances in 50 Shins stores",
      "es": "Una misión comercial polaca y la feria Cosmobeaute Malaysia 2019 llevaron en 2020 a un acuerdo para vender las fragancias BI-ES en 50 tiendas Shins"
    },
    "story": {
      "zh": "Uroda Polska 是波兰的香水和除臭剂制造商，品牌为 BI-ES。2019 年夏天，它参加了波兰投资贸易局（PAIH）组织的化妆品商务考察团，前往马来西亚、缅甸和新加坡，并在 Cosmobeaute Malaysia 2019 展会上参展。参展促成了与马来西亚美妆零售连锁 Shins 的经销合同，2020 年 1 月对外宣布：BI-ES 女士和男士淡香精进入 Shins 的 50 家门店和网店。马来西亚由此成为该公司的第 45 个出口国，也是它在远东的第 6 个出口国。",
      "en": "Uroda Polska is a Polish maker of perfumes and deodorants sold under the BI-ES brand. In summer 2019 it joined a cosmetics business mission to Malaysia, Myanmar and Singapore organised by the Polish Investment and Trade Agency (PAIH) and exhibited at the Cosmobeaute Malaysia 2019 fair. That led to a distribution contract with the Malaysian beauty retail chain Shins, announced in January 2020, for BI-ES eau de parfum for women and men in its 50 stores and online shop. Malaysia became the company’s 45th export country and its 6th in the Far East.",
      "es": "Uroda Polska es un fabricante polaco de perfumes y desodorantes que vende con la marca BI-ES. En el verano de 2019 participó en una misión comercial de cosmética a Malasia, Myanmar y Singapur organizada por la Agencia Polaca de Inversiones y Comercio (PAIH) y expuso en la feria Cosmobeaute Malaysia 2019. De ahí salió un contrato de distribución con la cadena malasia de belleza Shins, anunciado en enero de 2020, para vender el eau de parfum BI-ES de mujer y de hombre en sus 50 tiendas y en su tienda online. Malasia pasó a ser el 45.º país de exportación de la empresa y el 6.º en Extremo Oriente."
    },
    "steps": [
      {
        "year": 2019,
        "text": {
          "zh": "参加 PAIH 化妆品考察团，并在 Cosmobeaute Malaysia 2019 参展",
          "en": "Joins a PAIH cosmetics mission and exhibits at Cosmobeaute Malaysia 2019",
          "es": "Se suma a una misión de cosmética de PAIH y expone en Cosmobeaute Malaysia 2019"
        }
      },
      {
        "year": 2020,
        "text": {
          "zh": "与 Shins 签订经销合同：BI-ES 香水进入 50 家门店和网店",
          "en": "Distribution contract with Shins: BI-ES fragrances in 50 stores plus the online shop",
          "es": "Contrato de distribución con Shins: fragancias BI-ES en 50 tiendas y en la tienda online"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "50",
        "en": "50",
        "es": "50"
      },
      "label": {
        "zh": "经销合同覆盖的 Shins 门店数（另有网店）",
        "en": "Shins stores covered by the distribution deal, plus its online shop",
        "es": "tiendas Shins incluidas en el acuerdo de distribución, además de su tienda online"
      },
      "asOf": "2020-01"
    },
    "hard": null,
    "lesson": {
      "zh": "参加本国贸易机构组织的考察团，同时在当地行业展会上参展，有可能结识一家能凭一份合同把产品放进多家门店的零售连锁。这个案例中，一份经销合同覆盖了 Shins 的 50 家门店和网店。",
      "en": "Joining a mission run by your home country’s trade agency and exhibiting at a local trade fair can put you in touch with a retail chain that places your product in many stores under one contract. Here a single distribution deal covered 50 Shins stores and its online shop.",
      "es": "Sumarte a una misión de la agencia de comercio de tu país y exponer en una feria local puede ponerte en contacto con una cadena minorista que coloque tu producto en muchas tiendas con un solo contrato. Aquí un único acuerdo de distribución cubrió 50 tiendas Shins y su tienda online."
    },
    "status": {
      "zh": "与 Shins 的合同于 2020 年 1 月宣布，Shins 目前是否仍在销售未能确认。2026 年 12 月核查时，Maybank 在马来西亚的 myTREATS 网店上架有一款 BI-ES 男士香水，库存状态不明。",
      "en": "Shins deal announced in January 2020; current stocking at Shins not confirmed. A BI-ES men’s fragrance was listed on Maybank’s myTREATS online store in Malaysia when checked in December 2026, with stock status unclear.",
      "es": "El acuerdo con Shins se anunció en enero de 2020; no se ha confirmado si Shins sigue vendiendo la marca. En diciembre de 2026 una fragancia masculina BI-ES figuraba en la tienda online myTREATS de Maybank en Malasia, sin que estuviera clara su disponibilidad."
    },
    "sources": [
      {
        "url": "https://www.money.pl/gielda/paih-uroda-polska-ma-kontrakt-na-dystrybucje-kosmetykow-w-malezji-6468288450389633a.html",
        "publisher": "Money.pl (ISBnews)",
        "title": "PAIH: Uroda Polska ma kontrakt na dystrybucję kosmetyków w Malezji",
        "date": "2020-01-16"
      },
      {
        "url": "https://www.wiadomoscikosmetyczne.pl/artykuly/uroda-polska-bedzie-sprzedawac-zapachy-bi-es-w-mal,60200",
        "publisher": "Wiadomości Kosmetyczne",
        "title": "Uroda Polska będzie sprzedawać zapachy Bi-es w Malezji",
        "date": "2020-01-20"
      },
      {
        "url": "https://mytreats.maybank.com/my/bies-into-the-blue-ph-edt-100ml-5904413311928/p/328346",
        "publisher": "Maybank myTREATS",
        "title": "Bi'es Into the Blue EDT 100ml (product listing)",
        "date": "undated (checked 2026-12-04)"
      }
    ]
  },
  {
    "id": "sternmaid-my",
    "company": "SternMaid",
    "origin": "eu",
    "from": {
      "zh": "德国",
      "en": "Germany",
      "es": "Alemania"
    },
    "market": "my",
    "category": "food",
    "mode": "b2b",
    "size": "mid",
    "year": 2017,
    "route": "subsidiary",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "2017 年在柔佛设厂，2022 年 85% 以上产量出口至 30 多个国家",
      "en": "Set up a food-ingredient plant in Johor in 2017 that, as of 2022, exported more than 85% of its output to over 30 countries",
      "es": "Instaló en 2017 una planta de ingredientes alimentarios en Johor que, en 2022, exportaba más del 85% de su producción a más de 30 países"
    },
    "story": {
      "zh": "SternMaid 是德国的食品粉剂代工企业，隶属汉堡的 Stern-Wywiol Gruppe，这家集团由所有者直接管理。2017 年，SternMaid 在柔佛依斯干达（Iskandar）经济区设立 SternMaid Asia Pacific。选址柔佛，是为了靠近集团在新加坡的销售和产品开发团队以及丹戎帕拉帕斯港（Tanjung Pelepas），设厂期间得到马来西亚投资发展局（MIDA）等机构的指导。工厂有三条生产线，年产能最高 5,000 吨，生产微量营养素预混料、酶制剂、面粉改良剂和烘焙原料，持有 JAKIM 清真、卫生部 HACCP、OU 犹太洁食和 FSSC 22000 认证。截至 2022 年 1 月，85% 以上的产量出口到 30 多个国家。",
      "en": "SternMaid, a German contract manufacturer of food powders, belongs to the owner-managed Stern-Wywiol Gruppe of Hamburg. In 2017 it set up SternMaid Asia Pacific in the Iskandar economic zone of Johor, choosing the site to be close to the group’s Singapore sales and product-development team and to Tanjung Pelepas port, with advice from MIDA and other authorities. The plant has three production lines and can make up to 5,000 tonnes a year of micronutrient premixes, enzyme systems, flour improvers and baking ingredients. It holds JAKIM halal, MOH HACCP, OU Kosher and FSSC 22000 certification and, as of January 2022, exported more than 85% of its output to over 30 countries.",
      "es": "SternMaid, fabricante alemán de alimentos en polvo por encargo, pertenece al grupo Stern-Wywiol Gruppe de Hamburgo, gestionado por sus propietarios. En 2017 creó SternMaid Asia Pacific en la zona económica de Iskandar (Johor); eligió el lugar por su cercanía al equipo de ventas y desarrollo de producto del grupo en Singapur y al puerto de Tanjung Pelepas, y contó con el asesoramiento de MIDA y otras autoridades. La planta tiene tres líneas de producción y capacidad para hasta 5.000 toneladas al año de premezclas de micronutrientes, sistemas enzimáticos, mejorantes de harina e ingredientes de panadería. Cuenta con las certificaciones halal de JAKIM, HACCP del Ministerio de Salud, OU Kosher y FSSC 22000 y, en enero de 2022, exportaba más del 85% de su producción a más de 30 países."
    },
    "steps": [
      {
        "year": 2017,
        "text": {
          "zh": "在柔佛依斯干达设立 SternMaid Asia Pacific",
          "en": "SternMaid Asia Pacific set up in Iskandar, Johor",
          "es": "Crea SternMaid Asia Pacific en Iskandar (Johor)"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "MIDA 报道该厂：三条生产线、年产能最高 5,000 吨、持 JAKIM 清真认证、85% 以上产量出口",
          "en": "MIDA profiles the plant: three lines, up to 5,000 t a year, JAKIM halal certified, more than 85% exported",
          "es": "MIDA describe la planta: tres líneas, hasta 5.000 t al año, certificación halal de JAKIM y más del 85% exportado"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "SternMaid Asia Pacific Sdn Bhd 仍列为集团在马来西亚的子公司",
          "en": "SternMaid Asia Pacific Sdn Bhd still listed among the group’s subsidiaries in Malaysia",
          "es": "SternMaid Asia Pacific Sdn Bhd sigue figurando entre las filiales del grupo en Malasia"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "5,000 吨",
        "en": "5,000 t",
        "es": "5.000 t"
      },
      "label": {
        "zh": "柔佛工厂的最高年产能",
        "en": "maximum annual production capacity of the Johor plant",
        "es": "capacidad máxima de producción anual de la planta de Johor"
      },
      "asOf": "2022-01"
    },
    "hard": {
      "zh": "公司表示没有遇到大的法律障碍，但发现各州清真主管部门的做法可能与 JAKIM 略有不同，因此建议尽早与州一级机构（柔佛为 JAINJ）沟通。",
      "en": "It reported no major legal obstacles, but found that state halal authorities can take a somewhat different approach from JAKIM, and advises talking to the state body (JAINJ in Johor) early.",
      "es": "No encontró grandes obstáculos legales, pero comprobó que las autoridades halal de cada estado pueden actuar de forma algo distinta a JAKIM, y aconseja hablar pronto con el organismo estatal (JAINJ en Johor)."
    },
    "lesson": {
      "zh": "如果打算在马来西亚生产食品，设厂前除了 JAKIM，也要尽早联系所在州的清真主管部门，两者的做法可能不同。这家公司设厂时得到 MIDA 的指导，MIDA 可以作为第一个咨询对象。",
      "en": "If you plan to make food in Malaysia, talk to the state halal authority as well as JAKIM before you set up, since their approaches can differ. MIDA advised this company during setup and can be a first contact.",
      "es": "Si piensas producir alimentos en Malasia, habla con la autoridad halal del estado además de con JAKIM antes de instalarte, porque sus criterios pueden diferir. MIDA asesoró a esta empresa durante la instalación y puede ser un primer contacto."
    },
    "status": {
      "zh": "仍在经营：SternMaid Asia Pacific Sdn Bhd 仍列为集团在马来西亚的子公司（2026 年 12 月核查）。",
      "en": "Operating: SternMaid Asia Pacific Sdn Bhd is listed as a group subsidiary in Malaysia (checked December 2026).",
      "es": "En funcionamiento: SternMaid Asia Pacific Sdn Bhd figura como filial del grupo en Malasia (revisado en diciembre de 2026)."
    },
    "sources": [
      {
        "url": "https://www.mida.gov.my/?p=78459",
        "publisher": "MIDA (Malaysian Investment Development Authority)",
        "title": "SternMaid Makes Malaysia Its Strategic Manufacturing Base in ASEAN",
        "date": "2022-01-26"
      },
      {
        "url": "https://www.stern-wywiol-gruppe.de/en/worldwide/",
        "publisher": "Stern-Wywiol Gruppe",
        "title": "Worldwide",
        "date": "undated (checked 2026-12-04)"
      },
      {
        "url": "https://www.stern-wywiol-gruppe.de/en/",
        "publisher": "Stern-Wywiol Gruppe",
        "title": "Stern-Wywiol Gruppe home page",
        "date": "undated (checked 2026-12-04)"
      }
    ]
  },
  {
    "id": "schmidt-clemens-my",
    "company": "Schmidt + Clemens",
    "origin": "eu",
    "from": {
      "zh": "德国",
      "en": "Germany",
      "es": "Alemania"
    },
    "market": "my",
    "category": "machinery",
    "mode": "b2b",
    "size": "mid",
    "year": 2001,
    "route": "subsidiary",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "2001 年进入马来西亚，2015 年启用投资逾 1,400 万欧元的自建工厂",
      "en": "Opened near Kuala Lumpur in 2001, outgrew two sites and invested over €14 million in its own Seremban foundry, opened in 2015",
      "es": "Abrió cerca de Kuala Lumpur en 2001 y, tras llenar dos sedes, invirtió más de 14 millones de euros en su fundición de Seremban, abierta en 2015"
    },
    "story": {
      "zh": "Schmidt + Clemens 是 1879 年创立的德国家族企业，为石化行业生产管道系统。它在 2000 年选定马来西亚，主要看重当地的政治稳定；2001 年在吉隆坡附近设立第一个厂址，2005 年迁到莎阿南（Shah Alam）更大的厂房。两处厂址先后不够用后，它投资逾 1,400 万欧元在芙蓉（Seremban）兴建离心铸造厂，2015 年启用。2016 年，它又在新山（Johor Bahru）设立服务处，为东南亚各地客户安装和拆除管道系统。到 2020 年，它在马来西亚约有 100 名员工。",
      "en": "Schmidt + Clemens, a family-owned German maker of tube systems for the petrochemical industry founded in 1879, chose Malaysia in 2000 mainly for its political stability, opened its first site near Kuala Lumpur in 2001 and moved to larger premises in Shah Alam in 2005. When both sites ran out of space, it invested over €14 million in a spun-casting foundry in Seremban that opened in 2015. In 2016 it added a service bureau in Johor Bahru to install and dismantle tube systems for customers across Southeast Asia, and by 2020 it employed about 100 people in Malaysia.",
      "es": "Schmidt + Clemens, empresa familiar alemana fundada en 1879 que fabrica sistemas de tubos para la industria petroquímica, eligió Malasia en 2000 sobre todo por su estabilidad política, abrió su primera sede cerca de Kuala Lumpur en 2001 y en 2005 se trasladó a unas instalaciones más grandes en Shah Alam. Cuando ambas sedes se quedaron sin espacio, invirtió más de 14 millones de euros en una fundición por centrifugación en Seremban que abrió en 2015. En 2016 añadió una oficina de servicio en Johor Bahru para instalar y desmontar sistemas de tubos para clientes de todo el Sudeste Asiático, y en 2020 empleaba a unas 100 personas en Malasia."
    },
    "steps": [
      {
        "year": 2001,
        "text": {
          "zh": "在吉隆坡附近设立马来西亚第一个厂址",
          "en": "First Malaysian site opens near Kuala Lumpur",
          "es": "Abre su primera sede en Malasia, cerca de Kuala Lumpur"
        }
      },
      {
        "year": 2005,
        "text": {
          "zh": "迁到莎阿南工业园更大的厂房",
          "en": "Moves to larger premises in Shah Alam Industrial Park",
          "es": "Se traslada a instalaciones más grandes en el parque industrial de Shah Alam"
        }
      },
      {
        "year": 2015,
        "text": {
          "zh": "投资逾 1,400 万欧元的芙蓉铸造厂启用",
          "en": "Seremban foundry opens after an investment of over €14 million",
          "es": "Abre la fundición de Seremban, con una inversión de más de 14 millones de euros"
        }
      },
      {
        "year": 2016,
        "text": {
          "zh": "在新山设立服务处，服务东南亚各地客户",
          "en": "Service bureau opens in Johor Bahru for customers across Southeast Asia",
          "es": "Abre una oficina de servicio en Johor Bahru para clientes de todo el Sudeste Asiático"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "公司官网列出马来西亚的生产公司和工程服务公司",
          "en": "Company site lists a Malaysian production company and an engineering services company",
          "es": "La web de la empresa recoge una sociedad de producción y otra de servicios de ingeniería en Malasia"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "约 100",
        "en": "about 100",
        "es": "unas 100"
      },
      "label": {
        "zh": "马来西亚员工人数",
        "en": "staff in Malaysia",
        "es": "empleados en Malasia"
      },
      "asOf": "2020-07"
    },
    "hard": {
      "zh": "早期两处厂址的产能都不够用，租约到期也迫使公司重新规划。解决办法是在芙蓉自建工厂，2014 年奠基。",
      "en": "Both early sites ran out of capacity, and expiring tenancy agreements forced new planning. The answer was its own plant in Seremban, where the foundation stone was laid in 2014.",
      "es": "Las dos primeras sedes se quedaron sin capacidad y el vencimiento de los contratos de alquiler obligó a replantear. La solución fue una planta propia en Seremban, cuya primera piedra se colocó en 2014."
    },
    "lesson": {
      "zh": "先租用场地、之后再自建工厂是可行的做法，但业务增长时要留意租约到期时间：这家公司两处厂址都不够用、租约又到期，于是自建工厂，2014 年奠基，2015 年启用。",
      "en": "Renting first and building later can work, but keep track of lease end dates as you grow: here two outgrown sites and expiring leases led the company to build its own plant, with the foundation stone laid in 2014 and the opening in 2015.",
      "es": "Alquilar primero y construir después puede funcionar, pero vigila cuándo vencen los alquileres a medida que creces: aquí dos sedes que se quedaron pequeñas y el fin de los contratos llevaron a la empresa a levantar su propia planta, cuya primera piedra se colocó en 2014 y que abrió en 2015."
    },
    "status": {
      "zh": "仍在经营：公司官网列出 Schmidt + Clemens (Asia) Sdn Bhd（生产）和 Schmidt & Clemens Engineering Services Sdn Bhd 两家马来西亚公司（2026 年 12 月核查）。",
      "en": "Operating: the company site lists Schmidt + Clemens (Asia) Sdn Bhd (production) and Schmidt & Clemens Engineering Services Sdn Bhd in Malaysia (checked December 2026).",
      "es": "En funcionamiento: la web de la empresa recoge Schmidt + Clemens (Asia) Sdn Bhd (producción) y Schmidt & Clemens Engineering Services Sdn Bhd en Malasia (revisado en diciembre de 2026)."
    },
    "sources": [
      {
        "url": "https://www.mida.gov.my/our-journey-in-malaysia-schmidt-clemens-sc/",
        "publisher": "MIDA (Malaysian Investment Development Authority)",
        "title": "Our Journey in Malaysia: Schmidt + Clemens (S+C)",
        "date": "2020-07-08"
      },
      {
        "url": "https://www.schmidt-clemens.com/",
        "publisher": "Schmidt + Clemens",
        "title": "Schmidt + Clemens home page",
        "date": "undated (checked 2026-12-04)"
      }
    ]
  },
  {
    "id": "mv-agusta-my",
    "company": "MV Agusta",
    "origin": "eu",
    "from": {
      "zh": "意大利",
      "en": "Italy",
      "es": "Italia"
    },
    "market": "my",
    "category": "auto",
    "mode": "b2b",
    "size": "mid",
    "year": null,
    "route": "distributor",
    "partner": "DNC Asiatic Holdings (2016); MV Agusta Malaysia Sdn Bhd, a subsidiary of AFY Mobility Sdn Bhd (from 2022)",
    "outcome": "mixed",
    "title": {
      "zh": "2016 年和 2022 年两次更换经销商，中断五年后于 2024 年重新上市",
      "en": "Changed distributors in 2016 and 2022, and relaunched in Malaysia in 2024 after a five-year absence",
      "es": "Cambió de distribuidor en 2016 y en 2022, y se relanzó en Malasia en 2024 tras cinco años de ausencia"
    },
    "story": {
      "zh": "2016 年 12 月，MV Agusta 指定 DNC Asiatic Holdings 为马来西亚新的独家经销商，由 DNC 旗下一家子公司在本地组装，并计划在 2017 年底前开设三家集销售、维修和配件于一体的展厅。2017 年 7 月，这家经销商在黑风洞（Batu Caves）开设生活馆，内设展厅和维修中心。2022 年 9 月，MV Agusta 改由 AFY Mobility 旗下的 MV Agusta Malaysia Sdn Bhd 独家经销，所有车型在莎阿南以 CKD 方式本地组装。2024 年 3 月，品牌在中断五年后重新上市，推出 10 款车型，售价 96,800 令吉起，展厅设在八打灵再也（Petaling Jaya）。",
      "en": "In December 2016 MV Agusta signed DNC Asiatic Holdings as its new sole distributor in Malaysia, with a DNC subsidiary to assemble the bikes locally and three showrooms with sales, service and parts planned by end-2017. In July 2017 the distributor opened a lifestyle centre with a showroom and service centre in Batu Caves. In September 2022 MV Agusta named a new exclusive distributor, MV Agusta Malaysia Sdn Bhd, a subsidiary of AFY Mobility, with all bikes to be assembled locally (CKD) in Shah Alam. The brand relaunched in March 2024 after a five-year absence, with 10 models from RM96,800 and a showroom in Petaling Jaya.",
      "es": "En diciembre de 2016 MV Agusta nombró a DNC Asiatic Holdings su nuevo distribuidor exclusivo en Malasia, con una filial de DNC encargada del montaje local y tres salas de exposición con venta, servicio y recambios previstas para finales de 2017. En julio de 2017 el distribuidor abrió en Batu Caves un centro con sala de exposición y taller. En septiembre de 2022 MV Agusta designó un nuevo distribuidor exclusivo, MV Agusta Malaysia Sdn Bhd, filial de AFY Mobility, con montaje local (CKD) de todas las motos en Shah Alam. La marca se relanzó en marzo de 2024 tras cinco años de ausencia, con 10 modelos desde 96.800 ringgit y una sala de exposición en Petaling Jaya."
    },
    "steps": [
      {
        "year": 2016,
        "text": {
          "zh": "指定 DNC Asiatic Holdings 为独家经销商，计划本地组装",
          "en": "Signs DNC Asiatic Holdings as sole distributor, with local assembly planned",
          "es": "Nombra a DNC Asiatic Holdings distribuidor exclusivo, con montaje local previsto"
        }
      },
      {
        "year": 2017,
        "text": {
          "zh": "经销商在黑风洞开设生活馆，内设展厅和维修中心",
          "en": "Distributor opens a lifestyle centre with showroom and service centre in Batu Caves",
          "es": "El distribuidor abre en Batu Caves un centro con sala de exposición y taller"
        }
      },
      {
        "year": 2022,
        "text": {
          "zh": "改由 MV Agusta Malaysia Sdn Bhd（AFY Mobility 旗下）独家经销，在莎阿南 CKD 组装",
          "en": "Appoints MV Agusta Malaysia Sdn Bhd (AFY Mobility) as exclusive distributor, with CKD assembly in Shah Alam",
          "es": "Designa a MV Agusta Malaysia Sdn Bhd (AFY Mobility) distribuidor exclusivo, con montaje CKD en Shah Alam"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "中断五年后重新上市，10 款车型，展厅设在八打灵再也",
          "en": "Relaunches after a five-year absence with 10 models and a Petaling Jaya showroom",
          "es": "Se relanza tras cinco años de ausencia con 10 modelos y una sala de exposición en Petaling Jaya"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "10",
        "en": "10",
        "es": "10"
      },
      "label": {
        "zh": "2024 年重新上市时在售车型数（96,800 令吉起）",
        "en": "models on sale at the 2024 relaunch, priced from RM96,800",
        "es": "modelos a la venta en el relanzamiento de 2024, desde 96.800 ringgit"
      },
      "asOf": "2024-03"
    },
    "hard": {
      "zh": "品牌在马来西亚的经销并不连续：2024 年由新经销商重新推出时，它已离开市场约五年。",
      "en": "Distribution in Malaysia was not continuous: when the brand relaunched in 2024 under a new distributor, it had been absent from the market for about five years.",
      "es": "La distribución en Malasia no fue continua: cuando la marca se relanzó en 2024 con un nuevo distribuidor, llevaba unos cinco años fuera del mercado."
    },
    "lesson": {
      "zh": "依靠一家独家经销商，你在当地市场的存在就取决于这家伙伴，所以签约前要讲清楚将来换经销商时如何交接。这个品牌在 2016 年和 2022 年两次更换经销商，曾离开马来西亚市场约五年；2022 年 9 月指定新经销商后，到 2024 年 3 月才重新上市。",
      "en": "With one exclusive distributor, your presence in the market depends on that partner, so agree before signing how a handover to a new distributor would work. This brand changed distributors in 2016 and 2022 and was off the Malaysian market for about five years; after the new distributor was named in September 2022, the relaunch came in March 2024.",
      "es": "Con un único distribuidor exclusivo, tu presencia en el mercado depende de ese socio, así que acuerda antes de firmar cómo sería el traspaso a un nuevo distribuidor. Esta marca cambió de distribuidor en 2016 y en 2022 y estuvo unos cinco años fuera del mercado malasio; tras nombrar al nuevo distribuidor en septiembre de 2022, el relanzamiento llegó en marzo de 2024."
    },
    "status": {
      "zh": "通过独家经销商 MV Agusta Malaysia Sdn Bhd（AFY Mobility 旗下）经营，展厅在八打灵再也（2024 年 3 月）。未找到更新的信息。",
      "en": "Operating through exclusive distributor MV Agusta Malaysia Sdn Bhd (AFY Mobility), with a showroom in Petaling Jaya (March 2024). No later update found.",
      "es": "Opera a través del distribuidor exclusivo MV Agusta Malaysia Sdn Bhd (AFY Mobility), con sala de exposición en Petaling Jaya (marzo de 2024). No se encontró información posterior."
    },
    "sources": [
      {
        "url": "https://www.nst.com.my/amp/news/2016/12/196811/new-malaysian-distributor-mv-agusta",
        "publisher": "New Straits Times",
        "title": "New Malaysian distributor for MV Agusta",
        "date": "2016-12-14"
      },
      {
        "url": "https://paultan.org/2017/07/17/mv-agusta-opens-lifestyle-centre-in-batu-caves",
        "publisher": "paultan.org",
        "title": "MV Agusta M'sia opens Lifestyle Centre in Batu Caves",
        "date": "2017-07-17"
      },
      {
        "url": "https://www.totalmotorcycle.com/mv-agusta-motor-appoints-mv-agusta-malaysia-sdn-bhd-exclusive-distributor",
        "publisher": "Total Motorcycle (MV Agusta press release)",
        "title": "MV Agusta Motor appoints MV Agusta Malaysia Sdn Bhd exclusive distributor",
        "date": "2022-09-20"
      },
      {
        "url": "https://paultan.org/2024/03/04/mv-agusta-returns-to-malaysia-under-afy-mobility-industries-pricing-starts-from-rm96800/",
        "publisher": "paultan.org",
        "title": "MV Agusta returns to Malaysia under AFY Mobility Industries, pricing starts from RM96,800",
        "date": "2024-03-04"
      }
    ]
  },
  {
    "id": "radiometer-my",
    "company": "Radiometer",
    "origin": "eu",
    "from": {
      "zh": "丹麦",
      "en": "Denmark",
      "es": "Dinamarca"
    },
    "market": "my",
    "category": "medical",
    "mode": "b2b",
    "size": "large",
    "year": 2015,
    "route": "subsidiary",
    "partner": null,
    "outcome": "steady",
    "title": {
      "zh": "先通过经销商销售，2015 年改为自设机构，现于八打灵再也设销售办公室",
      "en": "Sold through a distributor first, then set up its own presence in Malaysia in 2015; it now has a sales office in Petaling Jaya",
      "es": "Primero vendió a través de un distribuidor y en 2015 pasó a tener presencia propia en Malasia; hoy tiene una oficina de ventas en Petaling Jaya"
    },
    "story": {
      "zh": "Radiometer 是总部位于哥本哈根的医疗器械公司，主要做血气分析，隶属 Danaher。它最初通过经销商服务马来西亚市场，2015 年改为在当地自设机构；ScandAsia 在 2016 年初一篇关于丹麦驻吉隆坡大使馆的文章中提到了这个例子。公司官网把本地公司 Radiometer Malaysia Sdn Bhd 列为雪兰莪州八打灵再也的销售办公室。",
      "en": "Radiometer, a Copenhagen-based medical device company in blood gas testing and part of Danaher, first served Malaysia through a distributor. In 2015 it moved to its own presence in the market, an example given in an early-2016 ScandAsia article about the Danish embassy in Kuala Lumpur. Its local company, Radiometer Malaysia Sdn Bhd, is listed as a sales office in Petaling Jaya, Selangor.",
      "es": "Radiometer, empresa de dispositivos médicos con sede en Copenhague, especializada en gasometría y parte de Danaher, atendió primero el mercado malasio a través de un distribuidor. En 2015 pasó a tener presencia propia, un ejemplo citado en un artículo de ScandAsia de principios de 2016 sobre la embajada danesa en Kuala Lumpur. Su empresa local, Radiometer Malaysia Sdn Bhd, figura como oficina de ventas en Petaling Jaya (Selangor)."
    },
    "steps": [
      {
        "year": 2015,
        "text": {
          "zh": "从经销商销售转为在马来西亚自设机构",
          "en": "Moves from a distributor to its own presence in Malaysia",
          "es": "Pasa de un distribuidor a tener presencia propia en Malasia"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "Radiometer Malaysia Sdn Bhd 列为八打灵再也的销售办公室",
          "en": "Radiometer Malaysia Sdn Bhd listed as a sales office in Petaling Jaya",
          "es": "Radiometer Malaysia Sdn Bhd figura como oficina de ventas en Petaling Jaya"
        }
      }
    ],
    "figure": null,
    "hard": null,
    "lesson": {
      "zh": "Radiometer 先通过经销商在马来西亚销售，2015 年改为自设机构。如果你将来也可能这样转换，签经销合同时就应写明退出和交接条款。",
      "en": "Radiometer sold in Malaysia through a distributor before setting up its own presence in 2015. If you may want to make the same switch later, put exit and handover terms in the distributor contract from the start.",
      "es": "Radiometer vendió en Malasia a través de un distribuidor antes de establecer su propia presencia en 2015. Si es posible que más adelante quieras hacer el mismo cambio, incluye desde el principio en el contrato de distribución las condiciones de salida y traspaso."
    },
    "status": {
      "zh": "仍在经营：Radiometer Malaysia Sdn Bhd 在八打灵再也设有销售办公室（2026 年 12 月核查）。",
      "en": "Operating: Radiometer Malaysia Sdn Bhd sales office in Petaling Jaya (checked December 2026).",
      "es": "En funcionamiento: oficina de ventas de Radiometer Malaysia Sdn Bhd en Petaling Jaya (revisado en diciembre de 2026)."
    },
    "sources": [
      {
        "url": "https://scandasia.com/danish-trade-council-promotes-the-region/",
        "publisher": "ScandAsia",
        "title": "Danish Trade Council promotes the region",
        "date": "undated (early 2016)"
      },
      {
        "url": "https://www.radiometer.com/en/about-radiometer/world-contacts/malaysia",
        "publisher": "Radiometer",
        "title": "World contacts: Malaysia",
        "date": "undated (checked 2026-12-04)"
      },
      {
        "url": "https://www.radiometer.com/en/about-radiometer",
        "publisher": "Radiometer",
        "title": "About Radiometer",
        "date": "undated (checked 2026-12-04)"
      }
    ]
  },
  {
    "id": "ikea-my",
    "company": "IKEA",
    "origin": "eu",
    "from": {
      "zh": "瑞典",
      "en": "Sweden",
      "es": "Suecia"
    },
    "market": "my",
    "category": "home",
    "mode": "b2c",
    "size": "large",
    "year": 1996,
    "route": "franchise",
    "partner": "Ikano Retail",
    "outcome": "growing",
    "title": {
      "zh": "现由加盟商 Ikano Retail 经营，2026 年在古晋开出首家小型门店",
      "en": "Now run by franchisee Ikano Retail, IKEA Malaysia opened its first small-format store, and its first in East Malaysia, in Kuching in 2026",
      "es": "Hoy gestionada por el franquiciado Ikano Retail, IKEA Malasia abrió en 2026 en Kuching su primera tienda pequeña, la primera en Malasia Oriental"
    },
    "story": {
      "zh": "IKEA 在马来西亚由 Ikano Retail 经营，它是 IKEA 的 12 家加盟商之一，也是唯一由 IKEA 创始人家族持有的加盟商。马来西亚首店 1996 年开在 1 Utama 购物中心，2003 年迁到 Mutiara Damansara 的独立门店，之后又在 Cheras、Tebrau 和 Batu Kawan 开店。2024 财年，马来西亚的 IKEA 门店和四座购物中心营业额为 3.11 亿欧元，员工 1,347 人。2026 年 11 月 27 日，IKEA 在古晋（Kuching）开出首家小型门店，也是东马首店，约有 5,000 种商品，价格与马来半岛相同。",
      "en": "IKEA in Malaysia is run by Ikano Retail, one of 12 IKEA franchisees and the only one owned by the IKEA founder’s family. The first store opened in 1 Utama Shopping Mall in 1996 and moved to a standalone store in Mutiara Damansara in 2003, followed by stores in Cheras, Tebrau and Batu Kawan. In FY2024 the Malaysian stores and four shopping centres had turnover of EUR 311 million and 1,347 co-workers. On 27 November 2026 IKEA opened its first small-format store, and its first in East Malaysia, in Kuching, with about 5,000 items at peninsular prices.",
      "es": "IKEA en Malasia está gestionada por Ikano Retail, uno de los 12 franquiciados de IKEA y el único propiedad de la familia del fundador. La primera tienda abrió en el centro comercial 1 Utama en 1996 y en 2003 se trasladó a una tienda independiente en Mutiara Damansara; después llegaron Cheras, Tebrau y Batu Kawan. En el ejercicio 2024 las tiendas malasias y cuatro centros comerciales facturaron 311 millones de euros, con 1.347 empleados. El 27 de noviembre de 2026 IKEA abrió en Kuching su primera tienda de formato pequeño, también la primera en Malasia Oriental, con unos 5.000 artículos a los mismos precios que en la península."
    },
    "steps": [
      {
        "year": 1996,
        "text": {
          "zh": "首店在 1 Utama 购物中心开业",
          "en": "First store opens in 1 Utama Shopping Mall",
          "es": "Abre la primera tienda en el centro comercial 1 Utama"
        }
      },
      {
        "year": 2003,
        "text": {
          "zh": "迁到 Mutiara Damansara 的独立门店",
          "en": "Moves to a standalone store in Mutiara Damansara",
          "es": "Se traslada a una tienda independiente en Mutiara Damansara"
        }
      },
      {
        "year": 2024,
        "text": {
          "zh": "2024 财年马来西亚门店和购物中心营业额 3.11 亿欧元，员工 1,347 人",
          "en": "FY2024: EUR 311 million turnover from Malaysian stores and shopping centres, 1,347 co-workers",
          "es": "Ejercicio 2024: 311 millones de euros de facturación de tiendas y centros comerciales en Malasia, 1.347 empleados"
        }
      },
      {
        "year": 2025,
        "text": {
          "zh": "马来西亚所有餐厅、咖啡厅和小餐馆获得 JAKIM 清真认证",
          "en": "All restaurants, cafés and bistros in Malaysia receive JAKIM halal certification",
          "es": "Todos los restaurantes, cafeterías y bistrós en Malasia obtienen la certificación halal de JAKIM"
        }
      },
      {
        "year": 2026,
        "text": {
          "zh": "首家小型门店、也是东马首店在古晋开业",
          "en": "First small-format store, and first in East Malaysia, opens in Kuching",
          "es": "Abre en Kuching su primera tienda de formato pequeño, también la primera en Malasia Oriental"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "3.11 亿欧元",
        "en": "EUR 311 million",
        "es": "311 M€"
      },
      "label": {
        "zh": "马来西亚 IKEA 门店和购物中心营业额（2024 财年，截至 2024 年 8 月 31 日）",
        "en": "turnover of IKEA stores and shopping centres in Malaysia, FY2024 (year to 31 August 2024)",
        "es": "facturación de las tiendas y centros comerciales de IKEA en Malasia, ejercicio 2024 (hasta el 31 de agosto de 2024)"
      },
      "asOf": "2024-08"
    },
    "hard": {
      "zh": "餐饮业务近三十年一直按清真做法经营，2025 年为所有餐厅、咖啡厅和小餐馆取得 JAKIM 正式认证。2024 财年，马来西亚营业额下降 4.2%。",
      "en": "Its food service had followed halal practice for almost three decades; in 2025 it obtained formal JAKIM certification for all restaurants, cafés and bistros. Malaysian turnover fell 4.2% in FY2024.",
      "es": "Su restauración siguió prácticas halal durante casi tres décadas; en 2025 obtuvo la certificación formal de JAKIM para todos sus restaurantes, cafeterías y bistrós. La facturación en Malasia cayó un 4,2% en el ejercicio 2024."
    },
    "lesson": {
      "zh": "如果你在马来西亚的业务涉及食品，从一开始就要考虑清真要求：IKEA 的餐饮近三十年按清真做法经营，2025 年取得 JAKIM 正式认证。进入新的地区，可以先开商品较少的小型店：IKEA 在古晋的门店约有 5,000 种商品，价格与马来半岛相同。",
      "en": "If your offer in Malaysia includes food, plan for halal from the start: IKEA’s food service followed halal practice for almost three decades and added formal JAKIM certification in 2025. To reach a new region, a smaller store with a narrower range is one option: IKEA’s Kuching store carries about 5,000 items at peninsular prices.",
      "es": "Si tu oferta en Malasia incluye alimentos, ten en cuenta el halal desde el inicio: la restauración de IKEA siguió prácticas halal durante casi tres décadas y obtuvo la certificación formal de JAKIM en 2025. Para llegar a una región nueva, una tienda más pequeña con menos surtido es una opción: la tienda de IKEA en Kuching ofrece unos 5.000 artículos a los mismos precios que en la península."
    },
    "status": {
      "zh": "仍在经营：四家大型门店（2021 年数据），另有 2026 年 11 月 27 日在古晋开业的首家小型门店。",
      "en": "Operating: four large stores (as of 2021) plus its first small-format store, in Kuching, which opened on 27 November 2026.",
      "es": "En funcionamiento: cuatro tiendas grandes (datos de 2021) y su primera tienda de formato pequeño, en Kuching, abierta el 27 de noviembre de 2026."
    },
    "sources": [
      {
        "url": "https://www.ikea.com/my/en/files/pdf/db/54/db547d08/press-release-ikea-celebrates-25-years-in-malaysia.pdf",
        "publisher": "IKEA Malaysia",
        "title": "IKEA celebrates 25 years in Malaysia!",
        "date": "2021-09-14"
      },
      {
        "url": "https://www.ikea.com/my/en/newsroom/corporate-news/ikano-retail-owner-of-ikea-malaysia-posts-eur-1-09-billion-in-total-turnover-pub038da060",
        "publisher": "IKEA Malaysia newsroom",
        "title": "Ikano Retail, owner of IKEA Malaysia, posts EUR 1.09 billion in total turnover",
        "date": "2024-10-22"
      },
      {
        "url": "https://www.ikea.com/my/en/newsroom/corporate-news/ikea-malaysia-achieves-jakim-halal-certification-for-all-restaurants-cafes-and-bistros-formalising-longstanding-halal-practices-pub0ce8cf40/",
        "publisher": "IKEA Malaysia newsroom",
        "title": "IKEA Malaysia achieves JAKIM halal certification for all restaurants, cafés and bistros",
        "date": "2025-10-08"
      },
      {
        "url": "https://www.businesstoday.com.my/2026/11/27/kuching-gets-its-first-ikea-store/",
        "publisher": "Business Today Malaysia",
        "title": "Kuching gets its first IKEA store",
        "date": "2026-11-27"
      }
    ]
  },
  {
    "id": "carrefour-my",
    "company": "Carrefour",
    "origin": "eu",
    "from": {
      "zh": "法国",
      "en": "France",
      "es": "Francia"
    },
    "market": "my",
    "category": "food",
    "mode": "b2c",
    "size": "large",
    "year": 1994,
    "route": "own-stores",
    "partner": null,
    "outcome": "exited",
    "title": {
      "zh": "1994 年起自营大卖场，2012 年以 2.5 亿欧元企业价值售予 AEON",
      "en": "Ran its own hypermarkets from 1994 and sold the business to AEON in 2012 for an enterprise value of €250 million",
      "es": "Gestionó sus propios hipermercados desde 1994 y en 2012 vendió el negocio a AEON por un valor de empresa de 250 millones de euros"
    },
    "story": {
      "zh": "法国零售商 Carrefour 于 1994 年进入马来西亚，自营大卖场。到 2012 年，它在马来西亚共有 26 家店，是第四大零售商，截至 2012 年 6 月的 12 个月净销售额为 4 亿欧元。2012 年 10 月，作为集中资源于核心市场的战略的一部分，它以 2.5 亿欧元的企业价值把马来西亚业务出售给日本 AEON。AEON 于 2012 年 11 月 1 日接手全部 26 家店（22 家大卖场和 4 家大型超市），之后以 AEON BiG 品牌经营这些大卖场。",
      "en": "French retailer Carrefour entered Malaysia in 1994 and ran its own hypermarkets; by 2012 it had 26 stores, was the country’s fourth-largest retailer and had net sales of €400 million for the 12 months to June 2012. In October 2012 it sold the business to Japan’s AEON for an enterprise value of €250 million, as part of a strategy to refocus on core markets. AEON took over all 26 stores (22 hypermarkets and four superstores) on 1 November 2012 and later ran the hypermarkets under the AEON BiG brand.",
      "es": "La cadena francesa Carrefour entró en Malasia en 1994 y gestionó sus propios hipermercados; en 2012 tenía 26 tiendas, era el cuarto minorista del país y sus ventas netas sumaban 400 millones de euros en los 12 meses hasta junio de 2012. En octubre de 2012 vendió el negocio a la japonesa AEON por un valor de empresa de 250 millones de euros, dentro de una estrategia para centrarse en sus mercados principales. AEON se hizo cargo de las 26 tiendas (22 hipermercados y cuatro supermercados grandes) el 1 de noviembre de 2012 y después operó los hipermercados con la marca AEON BiG."
    },
    "steps": [
      {
        "year": 1994,
        "text": {
          "zh": "设立马来西亚业务",
          "en": "Sets up Malaysian operations",
          "es": "Inicia sus operaciones en Malasia"
        }
      },
      {
        "year": 2012,
        "text": {
          "zh": "以 2.5 亿欧元企业价值把马来西亚业务出售给 AEON",
          "en": "Sells the Malaysian business to AEON for an enterprise value of €250 million",
          "es": "Vende el negocio en Malasia a AEON por un valor de empresa de 250 millones de euros"
        }
      },
      {
        "year": 2012,
        "text": {
          "zh": "AEON 接手全部 26 家店，之后以 AEON BiG 品牌经营",
          "en": "AEON takes over all 26 stores, later run as AEON BiG",
          "es": "AEON se hace cargo de las 26 tiendas, que después opera como AEON BiG"
        }
      }
    ],
    "figure": {
      "value": {
        "zh": "26",
        "en": "26",
        "es": "26"
      },
      "label": {
        "zh": "退出时 Carrefour 在马来西亚的门店数",
        "en": "Carrefour stores in Malaysia at exit",
        "es": "tiendas de Carrefour en Malasia en el momento de la salida"
      },
      "asOf": "2012-10"
    },
    "hard": {
      "zh": "马来西亚业务在 2012 财年营收 15.8 亿令吉，净亏损 1.26 亿令吉；Carrefour 正是在这一年将其出售。",
      "en": "The Malaysian business made a net loss of RM126 million in FY2012 on revenue of RM1.58 billion, the year Carrefour sold it.",
      "es": "El negocio en Malasia tuvo una pérdida neta de 126 millones de ringgit en el ejercicio 2012, con ingresos de 1.580 millones de ringgit, el año en que Carrefour lo vendió."
    },
    "lesson": {
      "zh": "规模本身没有带来盈利：这家公司在马来西亚有 26 家店、排名全国第四，2012 财年仍净亏损 1.26 亿令吉，Carrefour 在同一年出售了这项业务。如果自营门店，先确认每家店都能赚钱，再考虑加开。",
      "en": "Scale alone did not make this business profitable: with 26 stores and fourth place in the market, it lost RM126 million in FY2012, the year Carrefour sold it. If you run your own stores, check that each one makes money before opening more.",
      "es": "El tamaño por sí solo no hizo rentable este negocio: con 26 tiendas y el cuarto puesto del mercado, perdió 126 millones de ringgit en el ejercicio 2012, el año en que Carrefour lo vendió. Si gestionas tiendas propias, comprueba que cada una gana dinero antes de abrir más."
    },
    "status": {
      "zh": "2012 年退出马来西亚。门店出售给 AEON，之后以 AEON BiG 品牌经营。",
      "en": "Exited Malaysia in 2012. The stores were sold to AEON and later run under the AEON BiG brand.",
      "es": "Salió de Malasia en 2012. Las tiendas se vendieron a AEON y después operaron con la marca AEON BiG."
    },
    "sources": [
      {
        "url": "https://thestar.com.my/business/business-news/2012/11/01/carrefour-selling-malaysian-ops-to-aeon-for-rm990m-update",
        "publisher": "The Star",
        "title": "Carrefour selling Malaysian ops to Aeon for RM990m (update)",
        "date": "2012-11-01"
      },
      {
        "url": "https://www.esmmagazine.com/carrefour-finalises-250-million-sale-of-malaysian-operations/961",
        "publisher": "ESM Magazine",
        "title": "Carrefour finalises €250 million sale of Malaysian operations",
        "date": "2012-11-01"
      },
      {
        "url": "https://theedgemalaysia.com/article/aeon-big-gets-extension-find-partner-postpones-listing-plans",
        "publisher": "The Edge Malaysia",
        "title": "AEON BiG gets extension to find partner, postpones listing plans",
        "date": "2015-09-14"
      }
    ]
  }
];
