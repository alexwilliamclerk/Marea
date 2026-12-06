"""Pull Vietnam's 63 pre-2025 provinces out of Natural Earth's admin-1 GeoJSON.
Usage: python3 extract_vietnam.py ne_10m_admin_1_states_provinces.geojson vn63.geojson"""
import json, sys
src = sys.argv[1]
d = json.load(open(src, encoding='utf-8'))
vn = [f for f in d['features'] if f['properties'].get('adm0_a3') == 'VNM']
print(len(vn))
for f in sorted(vn, key=lambda f: f['properties'].get('iso_3166_2') or ''):
    p = f['properties']; g = f['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    npts = sum(len(r) for poly in polys for r in poly)
    print(p.get('iso_3166_2'), '|', p.get('name'), '|', p.get('name_en'), '|', g['type'], len(polys), npts)
json.dump({'type': 'FeatureCollection', 'features': vn}, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False)
