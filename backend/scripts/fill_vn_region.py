"""
把《越南经济与土地底表》《越南政策全图》《越南合规：法律条例与失败案例》整理成结构化内容，
填进后端的越南地区页接口（对应 README「给前端同学 · 1」的急需项）。

用法（backend 目录下，先启动后端）：
    copy 到 backend/scripts/ 后运行：
    .venv\\Scripts\\python scripts\\fill_vn_region.py [后端地址]
默认后端地址 http://127.0.0.1:8000

内容原则与 fill_my_region.py 一致：每条都标出处；报告/底表里没有的数字不写。
verified=true 表示给出了明确口径（GSO、C&W、国会决议文号等）；verified=false 表示引用综合报道。
运行后前端 /vietnam 页顶部的「示例内容」提示会自动消失（status=published）。

安全约定（SSRF 防护）：仅 http/https；默认只允许回环地址，写远程后端须显式加 --allow-host；
目标主机先做 DNS 解析复核，拒绝链路本地/元数据地址；不跟随重定向。
"""
import argparse
import ipaddress
import json
import socket
import sys
import urllib.parse
import urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SHEET = "《越南经济与土地数据底表》2026Q4"
POLICY = "《越南政策全图：按地区与趋势》2026Q4"
COMP = "《越南合规：法律条例与失败案例》2026Q4"


def item(label, value, source, verified=False):
    return {"label": label, "value": value, "source": source, "verified": verified}


PAYLOAD = {
    "name": "越南",
    "slug": "vietnam",
    "status": "published",
    "tagline": "增长在加速的 34 省新越南：GDP 三条曲线同向向上、电子一枝独秀、土地「北松南紧」——机会要拆到行业和省份才有意义。",
    "notes": [
        "行政区划为 2025-07-01 合并后的 34 省（旧省名对照见底表）。",
        "工业用地租金为「50 年租期一次性总价」，不是年租——绝大多数公开报道的口径，写成年租结论会偏差几十倍。",
        "FDI 注册额是意向、到位额才是真金白银；「注册 503.6 亿 vs 到位 210.7 亿」的落差就是落地服务的机会。",
        "紧张度 1–5 为产品化评分，不作为投资建议。数据截止 2026-11-27（底表）/ 2026-11-30（政策与合规报告）。",
    ],
    "sections": [
        {
            "key": "basics", "title": "基本信息",
            "items": [
                item("三次产业", "10.65 / 38.35 / 51.0（2026 年 1–9 月：农林渔 / 工业建筑 / 服务）", SHEET + " 01（GSO）", True),
                item("货币与汇率", "越南盾（VND）；2026-11-27 中间价 25,687 越盾/美元，波动区间 ±5%——所有美元折算基准", SHEET + " 01（越南国家银行）", True),
                item("官方语言", "越南语", "通用常识", False),
                item("行政区划", "63 省合并为 34 省、撤销县级（2025-07-01）——所有旧地图、地址库、园区名录已过期", POLICY + " 全国底盘", True),
            ],
        },
        {
            "key": "market", "title": "经济大盘：三条曲线同向向上",
            "items": [
                item("GDP", "2025 全年 +8.02%；2026 年 1–9 月 +9.01%、Q3 单季 +9.95%；国会 2026 目标 ≥10%——目标本身说明政策取向是「要增长」", SHEET + " 01（GSO / 国会决议）", True),
                item("工业", "IIP 同比 +12.3%（2019 年以来最高），加工制造 +12.9%、拉动 10.0 个百分点——实体扩张，不是资产泡沫", SHEET + " 01（GSO）", True),
                item("外资", "2026 年 1–9 月 FDI 注册 503.6 亿美元（+76.4%）、到位 210.7 亿（+12.1%）；制造业占新增 45.8%", SHEET + " 01（GSO / FIA）", True),
                item("出口分化", "电子/计算机及零部件 1,494.1 亿美元（+71%）第一大类；纺织/鞋/木材增速仅 1–2%——「制造业景气」对电子成立，对轻工不成立", SHEET + " 01/02（越南海关）", True),
                item("内需", "零售与消费服务 5,925.7 万亿越盾（+13.4%）；4 平台电商 GMV 264.8 万亿越盾（+19%）", SHEET + " 01（GSO / Metric）", True),
            ],
        },
        {
            "key": "north_south", "title": "南北再平衡（去北还是去南）",
            "items": [
                item("20 年交叉", "东南部 GDP 占比 37.6%（2001）→ 31.1%（2025）；红河三角洲 25.2% → 33.7%——两条曲线在 2019–2025 之间交叉", SHEET + " 04（Saigon Times / GSO）", True),
                item("财政换手", "2025 年红河三角洲预算收入占全国 47.0%、东南部 33.5%；人均预算收入北方首次反超", SHEET + " 04", True),
                item("北方怎么选", "电子/半导体配套 → 北宁（24 小时绿色通道）、海防（全国首个自贸区 6,292 公顷）、太原（三星封测）；成本敏感 → 兴安/宁平/富寿", POLICY + " 地区政策", True),
                item("南方怎么选", "品牌/电商/金融 → 胡志明（98 号机制 + IFC）；工厂 → 西宁（地最多价最低）、同奈（隆城机场红利）", POLICY + " 地区政策", True),
            ],
        },
        {
            "key": "land", "title": "土地与园区：北松南紧",
            "items": [
                item("口径纠偏", "「工业地租 137 美元/㎡」是 50 年租期一次性总价，不是年租：北方均价约 140 美元、南方约 190 美元/㎡/租期", SHEET + " 07（C&W Q3/2026）", True),
                item("北方", "存量 25,455 公顷、入住率 65%（C&W 全市场口径；VCCI 优质园区 >80%），2026–2028 再放 8,577 公顷（≈存量 34%）", SHEET + " 07", True),
                item("南方", "存量约 35,800 公顷、入住率 75.8% 且在涨；三年新增仅 5,254 公顷（≈存量 15%）；胡志明租金同比 +7.5% 全国最快", SHEET + " 07", True),
                item("紧张度速查", "河内 100%（只谈现成厂房）· 胡志明 85.1%（先锁后谈）· 北宁 >70% · 海防约 55%（能拿大片地）· 西宁 60.9%（租金 -7.2%）", SHEET + " 08", True),
                item("拿地规则", "外资只有 50 年使用权、无所有权；转租/分割受限；卡项目的三件事：规划 + 拆迁补偿 + 环评", COMP + " 阶段二", True),
            ],
        },
        {
            "key": "cost", "title": "要素成本",
            "items": [
                item("最低工资", "2026-01-01 起四区 370–531 万越盾/月；2027 计划 +7.8%——人力测算要留空间", SHEET + " 09（293/2025/NĐ-CP）", True),
                item("平均收入", "2026 年 1–9 月劳动者平均 910 万越盾/月（+9.1%）；雇主社保综合约 21.5%", SHEET + " 09（GSO）", True),
                item("电", "平均零售电价 2,159.9 越盾/kWh（2026-11-01 起，未含 VAT）；修订版 PDP8 仅约 5% 规划容量投运——对储能/光伏是订单，对高耗能是风险", SHEET + " 09（EVN / 工贸部）", True),
            ],
        },
        {
            "key": "compliance", "title": "合规红线（真实败局反推）",
            "items": [
                item("九条红线", "先 EIA 后动工；不碰代持（年均爆雷 120+ 件、法院只认债权）；原产地要能自证（456%/271%/40% 三档税率都因「说不清」）；环保按达标运行；电商税务按 17% 预留（无限追溯）；商标先行；劳动程序合规；生效日表常看；不做影子转口", COMP + " 九条红线", True),
                item("标志性罚单", "台塑河静钢厂环境赔偿约 5 亿美元（越南史上最大）；美对越钢铁最高 456% 关税（2019 转口认定）；美国取消 800 美元小包免税 → 寄美小包量 -70%", COMP + " 失败案例库", True),
                item("生效日雷区", "2027-03-01 环境法 + 跨境海关、2027-03-31 投资法、2027-07-01 土地法——2026 年做的方案 2027 年要复核；通过日 ≠ 生效日（普遍相隔 3–15 个月）", POLICY + " 趋势七", True),
                item("数字合规四件套", "AI 法（2026-03-01，境外提供方须设法定联系人）、电商法（2026-07-01，直播主体登记）、PDP 法（2026-01-01）、跨境小包海关（2027-03-01，单票 100 万越盾以下免税）", POLICY + " 全国底盘", True),
            ],
        },
        {
            "key": "incentives", "title": "激励与机会（优惠从普惠变对赌）",
            "items": [
                item("特别优惠名单", "投资法修正案（2027-03-31 生效）扩围：半导体/AI 数据中心/云/5G/储能/国际物流——但绑定承诺、未履约追回", POLICY + " 全国底盘", True),
                item("绿色快车道", "绿色目录项目机器设备可按不超 2 倍加速折旧；园区内配套项目 2027-03-01 起满足条件免 EIA", POLICY + " 全国底盘", True),
                item("中小企业", "年营收 ≤100 亿越盾（约 39 万美元）2026/2027 减免 30% 企业所得税", POLICY + " 全国底盘（43/2026/QH16）", True),
            ],
        },
    ],
    "provinces": [
        {"name": "河内", "growth": "8.16%（2025 GRDP）", "industries": ["总部与研发", "金融"], "policy": "工业用地入住率 100%，无新增工业用地；Hòa Lạc 高科园 2026 年底目标入驻率约 60%", "source": "底表 05 / 政策全图·红河三角洲"},
        {"name": "北宁（含北江）", "growth": "10.27%", "industries": ["电子", "半导体"], "policy": "重点项目「24 小时绿色通道」；三星/Amkor 集群；好地块入住率 >70%，拿不到外溢兴安", "source": "底表 05 / 政策全图"},
        {"name": "海防（含海阳）", "growth": "11.81%", "industries": ["电子", "港口物流"], "policy": "全国首个自贸区 6,292 公顷（2026-07 启动）；入住率约 55%——北方还能拿大片地的地方", "source": "底表 05 / 政策全图"},
        {"name": "太原", "growth": "6.33%", "industries": ["电子封测"], "policy": "三星 40 亿美元封测项目（报道）；2026Q1 FDI 全国第一；「投资热、产出慢」——别只看签约额", "source": "底表 05 / 政策全图"},
        {"name": "广宁", "growth": "11.89%", "industries": ["口岸经济", "制造"], "policy": "Quảng Yên 沿海经济区规划至 2050（828/QĐ-TTg）；Vân Đồn 新一代特区；2026-08 启动 7 个新园区", "source": "底表 05 / 政策全图"},
        {"name": "兴安 / 宁平 / 富寿", "growth": "8.78% / 10.65% / 10.52%", "industries": ["承接溢出制造"], "policy": "入住率 60–70% 档、成本更低——北宁溢出的「第二选择」", "source": "底表 05/08 / 政策全图"},
        {"name": "胡志明市（含平阳/巴地头顿）", "growth": "—", "industries": ["金融", "消费", "电商"], "policy": "98 号特殊机制 + IFC；工业地入住率 85.1%、租金 +7.5% 全国最快——先锁后谈", "source": "底表 07/08 / 政策全图"},
        {"name": "同奈", "growth": "—", "industries": ["制造", "航空物流"], "policy": "16-NQ/TW 至 2035；隆城机场 2026 年底商业运营（首阶段 6–10% 产能）；入住率 72.9%、租金高位横盘", "source": "底表 07/08 / 政策全图"},
        {"name": "西宁（含隆安）", "growth": "—", "industries": ["搬迁型制造"], "policy": "南方地最多价最低（468 万越盾/㎡，-7.2%）；招工需提前约 12 个月布局", "source": "底表 07/08 / 政策全图"},
        {"name": "岘港", "growth": "9.18%", "industries": ["金融（IFC）", "服务业"], "policy": "IFC 特殊税优 + 外籍员工免个税至 2030 年底；工业地不多，适合服务型而非制造型", "source": "底表 03/08 / 政策全图"},
    ],
}


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """禁跟随重定向，防绕过主机校验。"""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def guard_url(base: str, allow_remote: bool) -> str:
    """SSRF 防护：仅 http(s)；默认仅回环；非回环须 --allow-host；解析 IP 复核，拒绝链路本地/元数据地址。"""
    parsed = urllib.parse.urlsplit(base)
    if parsed.scheme not in ("http", "https"):
        raise SystemExit(f"只允许 http/https，收到：{parsed.scheme!r}")
    host = parsed.hostname or ""
    loopback = host in ("127.0.0.1", "localhost", "::1")
    if not loopback and not allow_remote:
        raise SystemExit(f"目标不是回环地址（{host}）。如确认要写远程后端，请加 --allow-host。")
    for info in socket.getaddrinfo(host, None):
        ip = ipaddress.ip_address(info[4][0])
        if ip.is_link_local or ip.is_reserved or str(ip) == "169.254.169.254":
            raise SystemExit(f"目标解析到受限地址 {ip}，已阻止。")
        if not allow_remote and not (ip.is_loopback and loopback):
            raise SystemExit(f"目标解析到非回环地址 {ip}，已阻止（如确认请加 --allow-host）。")
    return f"{parsed.scheme}://{parsed.netloc}{parsed.path.rstrip('/')}"


def main():
    parser = argparse.ArgumentParser(description="填写越南地区页正式内容")
    parser.add_argument("base", nargs="?", default="http://127.0.0.1:8000", help="后端地址（默认本机 8000）")
    parser.add_argument("--allow-host", action="store_true", help="允许写入非回环地址（远程后端）")
    parser.add_argument("--token", default="dev-admin-token", help="X-Admin-Token（生产环境必换）")
    args = parser.parse_args()

    base = guard_url(args.base, args.allow_host)
    url = f"{base}/api/admin/regions/vn"
    data = json.dumps(PAYLOAD, ensure_ascii=False).encode("utf-8")
    opener = urllib.request.build_opener(_NoRedirect)
    req = urllib.request.Request(url, data=data, method="PUT", headers={
        "Content-Type": "application/json",
        "X-Admin-Token": args.token,
    })
    with opener.open(req, timeout=15) as resp:
        out = json.loads(resp.read().decode("utf-8"))
    items = sum(len(s["items"]) for s in PAYLOAD["sections"])
    print(f"越南地区页已写入：status={out.get('status')}，{len(PAYLOAD['sections'])} 个板块 / {items} 条内容 / {len(PAYLOAD['provinces'])} 个省市")


if __name__ == "__main__":
    main()
