"""Build js/data/my-map.js from Natural Earth (public domain) data: Malaysia's 13 states and
3 federal territories, plus the cities, roads, railways and rivers inside them.
Same output shape and projection as build_vn_map.py (equirectangular, longitude scaled by
cos(mid-latitude)), 1000 units wide because the country is much wider than it is tall.

Usage: python3 build_my_map.py <dir with Natural Earth geojson> js/data/my-map.js
"""
import json, math, sys
from collections import defaultdict

ne_dir, out = sys.argv[1], sys.argv[2]
KEYS = {'01': 'johor', '02': 'kedah', '03': 'kelantan', '04': 'melaka', '05': 'negerisembilan', '06': 'pahang',
        '07': 'penang', '08': 'perak', '09': 'perlis', '10': 'selangor', '11': 'terengganu', '12': 'sabah',
        '13': 'sarawak', '14': 'kualalumpur', '15': 'labuan', '16': 'putrajaya'}

def load(n): return json.load(open(f'{ne_dir}/{n}.geojson', encoding='utf-8'))['features']
admin = 'ne_10m_admin_1_states_provinces'
try: feats = load(admin)
except FileNotFoundError: feats = load('ne_admin1')
feats = {f['properties']['iso_3166_2'].split('-')[1]: f for f in feats if f['properties'].get('adm0_a3') == 'MYS'}
assert sorted(feats) == sorted(KEYS), sorted(feats)

def area(r): return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))) / 2
def rings_of(code):
    g = feats[code]['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    # Outer rings only: enclaves (Kuala Lumpur, Putrajaya inside Selangor) are drawn on top.
    return sorted(([tuple(p[:2]) for p in poly[0]] for poly in polys), key=area, reverse=True)

MIN_AREA = 0.0004
kept = {}
for code, name in KEYS.items():
    rs = rings_of(code)
    kept[name] = [r for i, r in enumerate(rs) if i == 0 or area(r) >= MIN_AREA]
# Smallest last, so enclaves sit above the state that surrounds them.
ORDER = sorted(kept, key=lambda n: -area(kept[n][0]))

lons = [p[0] for rs in kept.values() for r in rs for p in r]
lats = [p[1] for rs in kept.values() for r in rs for p in r]
LON0, LAT1 = min(lons), max(lats)
W, PAD = 1000, 12
KX = math.cos(math.radians((min(lats) + max(lats)) / 2))
SC = (W - 2 * PAD) / ((max(lons) - LON0) * KX)
H = round((LAT1 - min(lats)) * SC + 2 * PAD)
def proj(p): return ((p[0] - LON0) * KX * SC + PAD, (LAT1 - p[1]) * SC + PAD)
def fmt(v): return f'{round(v, 2):g}'
def path(pts, close=False):
    o, last = [], None
    for p in pts:
        q = (fmt(p[0]), fmt(p[1]))
        if q != last: o.append(q); last = q
    if len(o) < (3 if close else 2): return ''
    return 'M' + 'L'.join(f'{x},{y}' for x, y in o) + ('Z' if close else '')
def centroid(r):
    a = cx = cy = 0
    for (x0, y0), (x1, y1) in zip(r, r[1:] + r[:1]):
        c = x0 * y1 - x1 * y0; a += c; cx += (x0 + x1) * c; cy += (y0 + y1) * c
    return (cx / (3 * a), cy / (3 * a))

bbox_ll = {n: (min(p[0] for r in rs for p in r), min(p[1] for r in rs for p in r), max(p[0] for r in rs for p in r), max(p[1] for r in rs for p in r)) for n, rs in kept.items()}
def in_ring(x, y, r):
    inside, j = False, len(r) - 1
    for i in range(len(r)):
        xi, yi = r[i]; xj, yj = r[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi: inside = not inside
        j = i
    return inside
def province_at(x, y):
    # Smallest first, so a point in Kuala Lumpur is not claimed by Selangor.
    for n in reversed(ORDER):
        b = bbox_ll[n]
        if b[0] <= x <= b[2] and b[1] <= y <= b[3] and any(in_ring(x, y, r) for r in kept[n]): return n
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

def lines_inside(features, tol, pick=lambda p: 'all'):
    res = defaultdict(list); npts = 0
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
                    if d: res[pick(f['properties'])].append(d); npts += len(s)
                run = []
    return {k: ''.join(v) for k, v in res.items()}, npts

roads, n1 = lines_inside(load('ne_10m_roads'), 0.08, lambda p: 'major' if p.get('type') == 'Major Highway' or (p.get('scalerank') or 9) <= 4 else 'minor')
rails, n2 = lines_inside(load('ne_10m_railroads'), 0.08)
rivers, n3 = lines_inside(load('ne_10m_rivers_lake_centerlines'), 0.06)
print('road pts', n1, 'rail pts', n2, 'river pts', n3)

# Natural Earth's own spellings and Chinese names are uneven; these are the ones shown.
NAMES = {'George Town': ('George Town', '乔治市'), 'Kuala Lumpur': ('Kuala Lumpur', '吉隆坡'), 'Kelang': ('Klang', '巴生'), 'Johor Bahru': ('Johor Bahru', '新山'), 'Butterworth': ('Butterworth', '北海'), 'Malacca': ('Melaka', '马六甲市'), 'Ipoh': ('Ipoh', '怡保'), 'Kuching': ('Kuching', '古晋'), 'Kota Kinabalu': ('Kota Kinabalu', '亚庇'), 'Kota Baharu': ('Kota Bharu', '哥打巴鲁'), 'Shah Alam': ('Shah Alam', '莎阿南'), 'Sandakan': ('Sandakan', '山打根'), 'Seremban': ('Seremban', '芙蓉'), 'Kuantan': ('Kuantan', '关丹'), 'Sungai Petani': ('Sungai Petani', '双溪大年'), 'Kuala Terengganu': ('Kuala Terengganu', '瓜拉登嘉楼'), 'Alor Setar': ('Alor Setar', '亚罗士打'), 'Tawau': ('Tawau', '斗湖'), 'Taiping': ('Taiping', '太平'), 'Miri': ('Miri', '美里'), 'Sibu': ('Sibu', '诗巫'), 'Batu Pahat': ('Batu Pahat', '峇株巴辖'), 'Muar': ('Muar', '麻坡'), 'Keluang': ('Kluang', '居銮'), 'Bintulu': ('Bintulu', '民都鲁'), 'Lahad Datu': ('Lahad Datu', '拿笃'), 'Teluk Intan': ('Teluk Intan', '安顺'), 'Chukai': ('Chukai', '朱盖'), 'Putrajaya': ('Putrajaya', '布城'), 'Kangar': ('Kangar', '加央'), 'Raub': ('Raub', '劳勿'), 'Kuala Lipis': ('Kuala Lipis', '瓜拉立卑')}
places = []
for f in load('ne_10m_populated_places'):
    pr = f['properties']
    if pr.get('ADM0_A3') != 'MYS' or pr['NAME'] not in NAMES: continue
    lon, lat = f['geometry']['coordinates'][:2]
    p = province_at(lon, lat)
    if not p:  # coastal towns can fall just outside this coarse outline
        p = min(((x - lon) ** 2 + (y - lat) ** 2, n) for n, rs in kept.items() for r in rs for x, y in r)[1]
    x, y = proj((lon, lat)); name, zh = NAMES[pr['NAME']]
    places.append({'name': name, 'zh': zh, 'x': round(x, 2), 'y': round(y, 2), 'pop': pr.get('POP_MAX') or 0, 'p': p})
places.sort(key=lambda d: -d['pop'])
for d in places: print(' ', d['name'], '->', d['p'])

# Major seaports and airports. Positions are approximate (to a few km): markers, not survey points.
PORTS = [('Port Klang', '巴生港', 101.36, 3.00, 'selangor'), ('Tanjung Pelepas', '丹绒柏勒巴斯港', 103.55, 1.36, 'johor'), ('Johor Port (Pasir Gudang)', '柔佛港（巴西古当）', 103.91, 1.44, 'johor'), ('Penang Port', '槟城港', 100.36, 5.41, 'penang'), ('Kuantan Port', '关丹港', 103.43, 3.97, 'pahang'), ('Bintulu Port', '民都鲁港', 113.07, 3.26, 'sarawak'), ('Kuching Port', '古晋港', 110.42, 1.59, 'sarawak'), ('Sepanggar Port', '实邦加港', 116.12, 6.08, 'sabah')]
AIRPORTS = [('KLIA', '吉隆坡国际机场', 'KUL', 101.71, 2.745, 'selangor'), ('Penang', '槟城', 'PEN', 100.277, 5.297, 'penang'), ('Kota Kinabalu', '亚庇', 'BKI', 116.051, 5.937, 'sabah'), ('Kuching', '古晋', 'KCH', 110.347, 1.485, 'sarawak'), ('Senai', '士乃', 'JHB', 103.670, 1.641, 'johor'), ('Langkawi', '浮罗交怡', 'LGK', 99.729, 6.330, 'kedah'), ('Subang', '梳邦', 'SZB', 101.549, 3.131, 'selangor')]
ports = [{'name': n, 'zh': zh, 'x': round(proj((lo, la))[0], 2), 'y': round(proj((lo, la))[1], 2), 'p': p} for n, zh, lo, la, p in PORTS]
airports = [{'name': n, 'zh': zh, 'iata': c, 'x': round(proj((lo, la))[0], 2), 'y': round(proj((lo, la))[1], 2), 'p': p} for n, zh, c, lo, la, p in AIRPORTS]

provinces, total = {}, 0
for name in ORDER:
    pr = [[proj(p) for p in r] for r in kept[name]]
    xs = [p[0] for r in pr for p in r]; ys = [p[1] for r in pr for p in r]
    c = centroid(pr[0])
    provinces[name] = {'d': ''.join(path(r, True) for r in pr), 'c': [round(c[0], 1), round(c[1], 1)],
                       'b': [round(min(xs), 1), round(min(ys), 1), round(max(xs), 1), round(max(ys), 1)], 'inner': ''}
    total += sum(len(r) for r in pr)

js = ('// Generated by tools/build_my_map.py from Natural Earth 1:10m data (public domain, naturalearthdata.com).\n'
      '// Malaysia: 13 states and 3 federal territories. Projection: equirectangular, longitude scaled by\n'
      '// cos(mid-latitude). Do not edit by hand.\n'
      f'export const VIEWBOX = [0, 0, {W}, {H}];\n'
      f'export const PROJECTION = {json.dumps({"lon0": LON0, "lat1": LAT1, "kx": round(KX, 6), "scale": round(SC, 6), "pad": PAD})};\n'
      f'export const PROVINCES = {json.dumps(provinces, separators=(",", ":"))};\n'
      'export const FORMER = [];\n'
      f'export const ROADS = {json.dumps(roads, separators=(",", ":"))};\n'
      f'export const RAILS = {json.dumps(rails.get("all", ""))};\n'
      f'export const RIVERS = {json.dumps(rivers.get("all", ""))};\n'
      f'export const PLACES = {json.dumps(places, ensure_ascii=False, separators=(",", ":"))};\n'
      f'export const PORTS = {json.dumps(ports, ensure_ascii=False, separators=(",", ":"))};\n'
      f'export const AIRPORTS = {json.dumps(airports, ensure_ascii=False, separators=(",", ":"))};\n')
open(out, 'w', encoding='utf-8').write(js)
print('viewBox', W, H, 'outline pts', total, 'bytes', len(js.encode()))
print({n: provinces[n]['b'] for n in ('kualalumpur', 'putrajaya', 'labuan', 'perlis', 'penang')})
