// Descriptive data for Malaysia's 13 states and 3 federal territories: names, leading
// industries (keys into industries.js) and one local development worth knowing.
// Written by hand from general knowledge for the demo. Replace or extend freely, or serve
// the same shape from the knowledge-base API. Figures live separately in my-stats.js.

// name / zh: display names. type: 'territory' for a federal territory (default: state).
// An optional statsNote { en, zh, es } is shown where a region has no separate figure.
export const REGIONS = {
  selangor: { name: 'Selangor', zh: '雪兰莪', industries: ['ports', 'electronics', 'machinery', 'aerospace', 'retail'],
    note: { en: 'Malaysia’s largest state economy. Port Klang, the country’s busiest port, and Kuala Lumpur International Airport are both here.', zh: '马来西亚经济规模最大的州。全国最繁忙的巴生港和吉隆坡国际机场都在这里。', es: 'La mayor economía estatal de Malasia. Aquí están Port Klang, el puerto más activo del país, y el aeropuerto internacional de Kuala Lumpur.' } },
  kualalumpur: { name: 'Kuala Lumpur', zh: '吉隆坡', type: 'territory', industries: ['finance', 'retail', 'software', 'tourism'],
    note: { en: 'The capital and financial centre. Most national importers and distributors keep their head office in the surrounding Klang Valley.', zh: '首都和金融中心。全国性的进口商和经销商，总部大多设在周边的巴生谷。', es: 'Capital y centro financiero. La mayoría de importadores y distribuidores nacionales tiene su sede en el valle de Klang, que la rodea.' } },
  johor: { name: 'Johor', zh: '柔佛', industries: ['datacentres', 'electronics', 'petrochem', 'ports', 'palmoil'],
    note: { en: 'The Johor–Singapore Special Economic Zone agreement was signed in January 2025. The state has also become the country’s main data-centre hub.', zh: '柔佛—新加坡经济特区协议于 2025 年 1 月签署。该州也已成为全国最主要的数据中心聚集地。', es: 'El acuerdo de la Zona Económica Especial Johor–Singapur se firmó en enero de 2025. El estado es además el principal polo de centros de datos del país.' } },
  penang: { name: 'Penang', zh: '槟城', industries: ['semiconductors', 'electronics', 'medical', 'tourism'],
    note: { en: 'The centre of Malaysia’s semiconductor industry, concentrated in Bayan Lepas and Batu Kawan.', zh: '马来西亚半导体产业的中心，主要集中在峇六拜和峇都交湾。', es: 'El centro de la industria de semiconductores de Malasia, concentrada en Bayan Lepas y Batu Kawan.' } },
  sarawak: { name: 'Sarawak', zh: '砂拉越', industries: ['energy', 'hydropower', 'palmoil', 'forestry'],
    note: { en: 'Oil and gas, with LNG exported through Bintulu, and large hydropower dams make it one of the biggest state economies.', zh: '油气（液化天然气经民都鲁出口）和大型水电站，使它成为经济规模最大的州之一。', es: 'El petróleo y el gas, con GNL exportado por Bintulu, y las grandes presas hidroeléctricas lo sitúan entre las mayores economías estatales.' } },
  sabah: { name: 'Sabah', zh: '沙巴', industries: ['palmoil', 'energy', 'tourism', 'seafood'],
    note: { en: 'One of the two largest palm-oil-producing states, with offshore oil and gas and a strong tourism sector.', zh: '全国棕榈油产量最大的两个州之一，另有海上油气和发达的旅游业。', es: 'Uno de los dos mayores estados productores de aceite de palma, con petróleo y gas en alta mar y un turismo fuerte.' } },
  perak: { name: 'Perak', zh: '霹雳', industries: ['automotive', 'rubber', 'palmoil', 'tourism'],
    note: { en: 'Proton’s main car plant is at Tanjung Malim, in the south of the state.', zh: '宝腾（Proton）的主力整车厂位于该州南部的丹绒马林。', es: 'La principal planta de coches de Proton está en Tanjung Malim, al sur del estado.' } },
  pahang: { name: 'Pahang', zh: '彭亨', industries: ['palmoil', 'petrochem', 'ports', 'automotive', 'tourism'],
    note: { en: 'Kuantan Port and the Malaysia–China Kuantan Industrial Park face the South China Sea. The East Coast Rail Link through Kuantan opens from Kota Bharu to Gombak in December 2026; the extension to Port Klang is due in 2027–28.', zh: '关丹港和马中关丹产业园面向南海。途经关丹的东海岸铁路，哥打巴鲁至鹅唛段于 2026 年 12 月通车，延伸至巴生港的一段预计 2027–28 年完工。', es: 'El puerto de Kuantan y el parque industrial Malasia–China de Kuantan miran al mar de la China Meridional. El East Coast Rail Link, que pasa por Kuantan, abre de Kota Bharu a Gombak en diciembre de 2026; el tramo hasta Port Klang está previsto para 2027–28.' } },
  negerisembilan: { name: 'Negeri Sembilan', zh: '森美兰', industries: ['electronics', 'petrochem', 'palmoil', 'machinery'],
    note: { en: 'Industrial parks around Seremban and Nilai take spillover from the Klang Valley, about an hour to the north.', zh: '芙蓉和汝来一带的工业园，承接北面约一小时车程的巴生谷的产业外溢。', es: 'Los parques industriales en torno a Seremban y Nilai absorben el desbordamiento del valle de Klang, a una hora al norte.' } },
  kedah: { name: 'Kedah', zh: '吉打', industries: ['semiconductors', 'rice', 'tourism', 'rubber'],
    note: { en: 'Kulim Hi-Tech Park hosts semiconductor wafer fabs; the state is also the country’s main rice-growing area.', zh: '居林高科技园区设有半导体晶圆厂；该州也是全国最主要的稻米产区。', es: 'El Kulim Hi-Tech Park alberga fábricas de obleas de semiconductores; el estado es además la principal zona arrocera del país.' } },
  melaka: { name: 'Melaka', zh: '马六甲', industries: ['electronics', 'tourism', 'petrochem', 'retail'],
    note: { en: 'A historic port city on the Strait of Malacca, with electronics plants and tourism built around its World Heritage old town.', zh: '马六甲海峡上的历史港城，有电子工厂，旅游业围绕列入世界遗产的老城展开。', es: 'Ciudad portuaria histórica en el estrecho de Malaca, con plantas de electrónica y un turismo en torno a su casco antiguo, Patrimonio Mundial.' } },
  terengganu: { name: 'Terengganu', zh: '登嘉楼', industries: ['energy', 'petrochem', 'tourism', 'seafood'],
    note: { en: 'Kerteh is the base of the east coast’s oil, gas and petrochemical industry.', zh: '格底是东海岸油气和石化产业的基地。', es: 'Kerteh es la base de la industria de petróleo, gas y petroquímica de la costa este.' } },
  kelantan: { name: 'Kelantan', zh: '吉兰丹', industries: ['rice', 'bordertrade', 'retail', 'forestry'],
    note: { en: 'A largely rural, Malay-majority market on the Thai border; Rantau Panjang is the main crossing.', zh: '位于泰国边境、以乡村和马来人口为主的市场，兰斗班让是主要口岸。', es: 'Un mercado mayoritariamente rural y malayo en la frontera con Tailandia; Rantau Panjang es el paso principal.' } },
  perlis: { name: 'Perlis', zh: '玻璃市', industries: ['rice', 'bordertrade', 'cement', 'agri'],
    note: { en: 'The smallest state. Padang Besar is the main rail and road crossing into Thailand.', zh: '面积最小的州。巴东勿刹是通往泰国最主要的铁路和公路口岸。', es: 'El estado más pequeño. Padang Besar es el principal paso ferroviario y por carretera hacia Tailandia.' } },
  labuan: { name: 'Labuan', zh: '纳闽', type: 'territory', industries: ['finance', 'energy', 'ports'],
    note: { en: 'An offshore financial centre with its own tax regime, and a supply base for offshore oil and gas.', zh: '拥有独立税制的离岸金融中心，也是海上油气的补给基地。', es: 'Centro financiero extraterritorial con régimen fiscal propio y base de suministro para el petróleo y gas en alta mar.' } },
  putrajaya: { name: 'Putrajaya', zh: '布城', type: 'territory', industries: ['government', 'tourism'],
    note: { en: 'The federal administrative capital, where ministries and regulators sit.', zh: '联邦行政首都，各部委和监管机构都设在这里。', es: 'La capital administrativa federal, sede de ministerios y reguladores.' } },
};
