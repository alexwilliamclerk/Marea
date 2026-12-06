"""Build js/data/vn-map.js from Natural Earth (public domain) data.

- merges the 63 pre-2025 provinces into the 34 units in force since 1 July 2025
- keeps the former borders, former-province centroids, and the cities, roads, railways and
  rivers that fall inside Vietnam, for the zoomed-in province view
Projection: equirectangular, longitude scaled by cos(mid-latitude). 1000 units tall.
"""
import json, math, sys
from collections import defaultdict

ne_dir, vn63, out = sys.argv[1], sys.argv[2], sys.argv[3]
GROUPS = {
    'hanoi': ['HN'], 'hue': ['26'], 'laichau': ['01'], 'dienbien': ['71'], 'sonla': ['05'],
    'langson': ['09'], 'quangninh': ['13'], 'thanhhoa': ['21'], 'nghean': ['22'], 'hatinh': ['23'],
    'caobang': ['04'],
    'tuyenquang': ['07', '03'], 'laocai': ['02', '06'], 'thainguyen': ['69', '53'],
    'phutho': ['68', '70', '14'], 'bacninh': ['56', '54'], 'hungyen': ['66', '20'],
    'haiphong': ['HP', '61'], 'ninhbinh': ['18', '63', '67'], 'quangtri': ['25', '24'],
    'danang': ['DN', '27'], 'quangngai': ['29', '28'], 'gialai': ['30', '31'],
    'khanhhoa': ['34', '36'], 'lamdong': ['35', '72', '40'], 'daklak': ['33', '32'],
    'hcmc': ['SG', '57', '43'], 'dongnai': ['39', '58'], 'tayninh': ['37', '41'],
    'cantho': ['CT', '52', '73'], 'vinhlong': ['49', '50', '51'], 'dongthap': ['45', '46'],
    'camau': ['59', '55'], 'angiang': ['44', '47'],
}
feats = {f['properties']['iso_3166_2'].split('-')[1]: f for f in json.load(open(vn63, encoding='utf-8'))['features']}
assert sorted(c for cs in GROUPS.values() for c in cs) == sorted(feats) and len(GROUPS) == 34

R = 5
def key(p): return (round(p[0], R), round(p[1], R))
def rings_of(code):
    g = feats[code]['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    return [[key(p) for p in ring] for poly in polys for ring in poly]
def area(r): return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))) / 2

def chain(edges, closed):
    """Stitch undirected edges into rings (closed) or polylines (open)."""
    adj = defaultdict(list)
    for a, b in edges: adj[a].append(b); adj[b].append(a)
    lines = []
    def take(a):
        b = adj[a].pop(); adj[b].remove(a)
        for k in (a, b):
            if k in adj and not adj[k]: del adj[k]
        return b
    while adj:
        start = next(iter(adj)) if closed else next((k for k, v in adj.items() if len(v) == 1), next(iter(adj)))
        line, cur = [start], start
        while cur in adj:
            cur = take(cur)
            if closed and cur == start: break
            line.append(cur)
        lines.append(line)
    return lines

def union(codes):
    count = defaultdict(int)
    for c in codes:
        for ring in rings_of(c):
            for a, b in zip(ring, ring[1:]):
                if a != b: count[(a, b) if a < b else (b, a)] += 1
    outer = chain([e for e, n in count.items() if n == 1], True)
    inner = chain([e for e, n in count.items() if n > 1], False)
    return sorted(outer, key=area, reverse=True), inner

merged, inner = {}, {}
for name, codes in GROUPS.items(): merged[name], inner[name] = union(codes)

lons = [p[0] for rs in merged.values() for r in rs for p in r]
lats = [p[1] for rs in merged.values() for r in rs for p in r]
LON0, LAT1 = min(lons), max(lats)
H, PAD = 1000, 12
KX = math.cos(math.radians((min(lats) + max(lats)) / 2))
SC = (H - 2 * PAD) / (max(lats) - min(lats))
W = round((max(lons) - LON0) * KX * SC + 2 * PAD)
def proj(p): return ((p[0] - LON0) * KX * SC + PAD, (LAT1 - p[1]) * SC + PAD)
def fmt(v): return f'{round(v, 2):g}'
def path(pts, close=False):
    out, last = [], None
    for p in pts:
        q = (fmt(p[0]), fmt(p[1]))
        if q != last: out.append(q); last = q
    if len(out) < (3 if close else 2): return ''
    return 'M' + 'L'.join(f'{x},{y}' for x, y in out) + ('Z' if close else '')

def centroid(r):
    a = cx = cy = 0
    for (x0, y0), (x1, y1) in zip(r, r[1:] + r[:1]):
        c = x0 * y1 - x1 * y0; a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    return (cx / (3 * a), cy / (3 * a))

MIN_AREA = 0.0004
kept = {n: [r for i, r in enumerate(rs) if i == 0 or area(r) >= MIN_AREA] for n, rs in merged.items()}
bbox_ll = {n: (min(p[0] for r in rs for p in r), min(p[1] for r in rs for p in r), max(p[0] for r in rs for p in r), max(p[1] for r in rs for p in r)) for n, rs in kept.items()}

def in_ring(x, y, r):
    inside, j = False, len(r) - 1
    for i in range(len(r)):
        xi, yi = r[i]; xj, yj = r[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi: inside = not inside
        j = i
    return inside
def province_at(x, y):
    for n, rs in kept.items():
        b = bbox_ll[n]
        if b[0] <= x <= b[2] and b[1] <= y <= b[3] and any(in_ring(x, y, r) for r in rs): return n
    return None

def simplify(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        (x0, y0), (x1, y1) = pts[a], pts[b]
        dx, dy = x1 - x0, y1 - y0; L = math.hypot(dx, dy) or 1e-12
        best, idx = 0, None
        for i in range(a + 1, b):
            d = abs(dy * (pts[i][0] - x0) - dx * (pts[i][1] - y0)) / L
            if d > best: best, idx = d, i
        if idx is not None and best > tol:
            keep[idx] = True; stack += [(a, idx), (idx, b)]
    return [p for p, k in zip(pts, keep) if k]

def load(n): return json.load(open(f'{ne_dir}/{n}.geojson', encoding='utf-8'))['features']
def lines_in_vietnam(features, tol, pick=lambda p: 'all'):
    out = defaultdict(list); npts = 0
    for f in features:
        g = f['geometry']
        if not g: continue
        parts = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates'] if g['type'] == 'MultiLineString' else []
        for part in parts:
            if not any(LON0 - 0.2 <= p[0] <= max(lons) + 0.2 and min(lats) - 0.2 <= p[1] <= LAT1 + 0.2 for p in part): continue
            run = []
            for p in part + [None]:
                if p is not None and province_at(p[0], p[1]): run.append(proj(p)); continue
                if len(run) > 1:
                    s = simplify(run, tol); d = path(s)
                    if d: out[pick(f['properties'])].append(d); npts += len(s)
                run = []
    return {k: ''.join(v) for k, v in out.items()}, npts

roads, n1 = lines_in_vietnam(load('ne_10m_roads'), 0.08, lambda p: 'major' if p.get('type') == 'Major Highway' or (p.get('scalerank') or 9) <= 4 else 'minor')
rails, n2 = lines_in_vietnam(load('ne_10m_railroads'), 0.08)
rivers, n3 = lines_in_vietnam(load('ne_10m_rivers_lake_centerlines'), 0.06)
print('road pts', n1, 'rail pts', n2, 'river pts', n3)

ZH = {'Hồ Chí Minh': '胡志明市', 'Hà Nội': '河内', 'Hải Phòng': '海防', 'Cần Thơ': '芹苴', 'Đà Nẵng': '岘港', 'Huế': '顺化', 'Quy Nhơn': '归仁', 'Biên Hòa': '边和', 'Vinh': '荣市', 'Thái Nguyên': '太原', 'Nha Trang': '芽庄', 'Cà Mau': '金瓯', 'Việt Trì': '越池', 'Long Xuyên': '龙川', 'Buôn Ma Thuột': '邦美蜀', 'Phan Thiết': '藩切', 'Rạch Giá': '迪石', 'Sóc Trăng': '朔庄', 'Đà Lạt': '大叻', 'Quảng Ngãi': '广义', 'Vũng Tàu': '头顿', 'Thủ Dầu Một': '土龙木', 'Nam Định': '南定', 'Bạc Liêu': '薄辽', 'Thái Bình': '太平', 'Thanh Hóa': '清化', 'Sơn Tây': '山西', 'Đồng Hới': '洞海', 'Phan Rang': '藩朗', 'Hạ Long': '下龙', 'Hà Tĩnh': '河静', 'Cao Lãnh': '高岭', 'Lạng Sơn': '谅山', 'Cam Ranh': '金兰', 'Pleiku': '波来古', 'Tân An': '新安', 'Cẩm Phả': '锦普', 'Trà Vinh': '茶荣', 'Ninh Bình': '宁平', 'Tây Ninh': '西宁', 'Mỹ Tho': '美湫', 'Kon Tum': '昆嵩', 'Hòa Bình': '和平', 'Vĩnh Long': '永隆', 'Yên Bái': '安沛', 'Quảng Trị': '广治', 'Châu Đốc': '朱笃', 'Tuy Hòa': '绥和', 'Lào Cai': '老街', 'Bến Tre': '槟椥', 'Hải Dương': '海阳', 'Bắc Giang': '北江', 'Cao Bằng': '高平', 'Hà Giang': '河江', 'Tuyên Quang': '宣光', 'Bắc Kạn': '北干', 'Sơn La': '山罗', 'Đông Hà': '东河'}
places = []
for f in load('ne_10m_populated_places'):
    pr = f['properties']
    if pr.get('ADM0_A3') != 'VNM': continue
    vi = (pr.get('NAME_VI') or pr['NAME']).replace('Thành phố ', '').replace(' - Tháp Chàm', '')
    if vi not in ZH: print('skip place', vi); continue
    lon, lat = f['geometry']['coordinates'][:2]
    p = province_at(lon, lat)
    if not p: print('outside', vi); continue
    x, y = proj((lon, lat))
    places.append({'name': vi, 'zh': ZH[vi], 'x': round(x, 2), 'y': round(y, 2), 'pop': pr.get('POP_MAX') or 0, 'p': p})
places.sort(key=lambda d: -d['pop'])
print('places', len(places))

# Major seaports and airports. Positions are approximate (to a few km): markers, not survey points.
PORTS = [('Hải Phòng (Lạch Huyện)', '海防港（沥县）', 106.90, 20.80), ('Cái Lân', '该邻港', 107.05, 20.97), ('Nghi Sơn', '宜山港', 105.82, 19.32), ('Vũng Áng', '永昂港', 106.40, 18.10), ('Đà Nẵng (Tiên Sa)', '岘港港（仙沙）', 108.21, 16.12), ('Dung Quất', '容桔港', 108.80, 15.40), ('Quy Nhơn', '归仁港', 109.24, 13.77), ('Cái Mép – Thị Vải', '盖梅—施威港', 107.03, 10.53), ('Cát Lái', '吉莱港', 106.79, 10.76), ('Cần Thơ', '芹苴港', 105.79, 10.05)]
AIRPORTS = [('Nội Bài', '内排', 'HAN', 105.804, 21.215), ('Tân Sơn Nhất', '新山一', 'SGN', 106.664, 10.816), ('Đà Nẵng', '岘港', 'DAD', 108.203, 16.053), ('Cam Ranh', '金兰', 'CXR', 109.219, 11.998), ('Phú Quốc', '富国', 'PQC', 103.993, 10.170), ('Cát Bi', '吉碑', 'HPH', 106.725, 20.819), ('Vân Đồn', '云屯', 'VDO', 107.414, 21.118), ('Vinh', '荣市', 'VII', 105.671, 18.737), ('Phú Bài', '富牌', 'HUI', 107.703, 16.401), ('Cần Thơ', '芹苴', 'VCA', 105.712, 10.085), ('Liên Khương', '莲姜', 'DLI', 108.367, 11.750)]
def nearest_province(lon, lat):
    if (lon, lat) == (106.90, 20.80): return 'haiphong'  # Lạch Huyện sits on Cát Hải island, which this coarse outline leaves in the sea
    p = province_at(lon, lat)
    if p: return p
    best = min(((x - lon) ** 2 + (y - lat) ** 2, n) for n, rs in kept.items() for r in rs for x, y in r)
    return best[1]
ports = [{'name': vi, 'zh': zh, 'x': round(proj((lo, la))[0], 2), 'y': round(proj((lo, la))[1], 2), 'p': nearest_province(lo, la)} for vi, zh, lo, la in PORTS]
airports = [{'name': vi, 'zh': zh, 'iata': code, 'x': round(proj((lo, la))[0], 2), 'y': round(proj((lo, la))[1], 2), 'p': nearest_province(lo, la)} for vi, zh, code, lo, la in AIRPORTS]
for d in ports + airports: print(' ', d['name'], '->', d['p'])

provinces, former, total = {}, [], 0
for name, rs in kept.items():
    proj_rings = [[proj(p) for p in r] for r in rs]
    xs = [p[0] for r in proj_rings for p in r]; ys = [p[1] for r in proj_rings for p in r]
    c = centroid(proj_rings[0])
    provinces[name] = {
        'd': ''.join(path(r, True) for r in proj_rings),
        'c': [round(c[0], 1), round(c[1], 1)],
        'b': [round(min(xs), 1), round(min(ys), 1), round(max(xs), 1), round(max(ys), 1)],
        'inner': ''.join(path([proj(p) for p in line]) for line in inner[name]),
    }
    total += sum(len(r) for r in proj_rings)
    if len(GROUPS[name]) > 1:
        for code in GROUPS[name]:
            big = max(rings_of(code), key=area)
            fc = centroid([proj(p) for p in big])
            former.append({'code': code, 'x': round(fc[0], 1), 'y': round(fc[1], 1), 'p': name})

js = ('// Generated by tools/build_vn_map.py from Natural Earth 1:10m data (public domain, naturalearthdata.com).\n'
      '// 34 province-level units in force since 1 July 2025, merged from the 63 earlier provinces.\n'
      '// Projection: equirectangular, longitude scaled by cos(mid-latitude). Do not edit by hand.\n'
      f'export const VIEWBOX = [0, 0, {W}, {H}];\n'
      f'export const PROJECTION = {json.dumps({"lon0": LON0, "lat1": LAT1, "kx": round(KX, 6), "scale": round(SC, 6), "pad": PAD})};\n'
      f'export const PROVINCES = {json.dumps(provinces, separators=(",", ":"))};\n'
      f'export const FORMER = {json.dumps(former, separators=(",", ":"))};\n'
      f'export const ROADS = {json.dumps(roads, separators=(",", ":"))};\n'
      f'export const RAILS = {json.dumps(rails.get("all", ""))};\n'
      f'export const RIVERS = {json.dumps(rivers.get("all", ""))};\n'
      f'export const PLACES = {json.dumps(places, ensure_ascii=False, separators=(",", ":"))};\n'
      f'export const PORTS = {json.dumps(ports, ensure_ascii=False, separators=(",", ":"))};\n'
      f'export const AIRPORTS = {json.dumps(airports, ensure_ascii=False, separators=(",", ":"))};\n')
open(out, 'w', encoding='utf-8').write(js)
print('viewBox', W, H, 'province pts', total, 'bytes', len(js.encode()))
