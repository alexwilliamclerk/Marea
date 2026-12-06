"""Copy the team knowledge base into the frontend, so the on-device model can search it without a backend.

Usage (from the frontend folder):
    python3 tools/export_kb.py <backend/data/kb_index.json> [<marea-skill/data>]

Reads the backend's index (built from backend/kb_source by its scripts/build_kb.py) and writes
assets/kb/kb.json with just the passages and where each comes from. Run it again whenever the
backend rebuilds its index. Internal team documents listed in SKIP are left out.

With the skill service's data folder as a second argument, its structured knowledge packs are
added too: Vietnam's legal checklist, failure cases and red lines, the regional policy map, and the
Malaysia case studies. Each list item becomes one short passage, which ranks better than a long
report paragraph. Its sheets.json is the same Vietnam workbook the backend already indexes, so it
is skipped.
"""
import html
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

SKIP = {'产品定位建议.docx'}          # the team's own product notes, not research for sellers
OUT = Path(__file__).resolve().parent.parent / 'assets' / 'kb' / 'kb.json'


# skill data file → (market, label shown as the source). Sections not listed here are skipped.
SKILL_PACKS = {
    'vn_compliance.json': ('vn', 'Skill · 越南合规与失败案例', {
        'stages': '法律清单', 'cases': '失败案例', 'redlines': '九条红线'}),
    'vn_region_policy.json': ('vn', 'Skill · 越南政策全图', {
        'national': '全国政策', 'nationalContext': '全国背景', 'regions': '地方政策', 'trends': '趋势', 'routes': '产业路线'}),
    'my_cases.json': ('my', 'Skill · 马来西亚出海案例', {
        'overview': '市场速览', 'cases': '案例', 'laws': '规律', 'states': '州属对比', 'paths': '进入路径',
        'pitfalls': '避坑', 'checklist': '合规清单', 'rules': '运营规则', 'resources': '官方机构'}),
}


def _flat(value) -> str:
    if isinstance(value, dict):
        return '；'.join(_flat(v) for v in value.values() if v not in (None, '', [], {}))
    if isinstance(value, list):
        return '；'.join(_flat(v) for v in value)
    return str(value).strip()


def _name(item: dict) -> str:
    for key in ('title', 'company', 'policy', 'law', 'rule', 'trend', 'route', 'state', 'region', 'stage',
                'case', 'item', 'indicator', 'who', 'type', 'where'):
        if isinstance(item.get(key), str) and item[key].strip():
            return item[key].strip()
    return ''


def skill_chunks(folder: Path) -> list:
    chunks = []
    for file, (market, label, sections) in SKILL_PACKS.items():
        path = folder / file
        if not path.exists():
            print(f'  (no {file} in {folder})')
            continue
        data = json.loads(path.read_text(encoding='utf-8'))
        for key, section in sections.items():
            items = data.get(key) or []
            for i, item in enumerate(items, 1):
                if isinstance(item, dict):
                    # A stage or a region carries its own list of laws / policies: one passage each.
                    nested = next((v for v in item.values() if isinstance(v, list) and v and isinstance(v[0], dict)), None)
                    head = _name(item)
                    if nested is not None:
                        rest = {k: v for k, v in item.items() if v is not nested}
                        for sub in nested:
                            chunks.append({'f': label, 'loc': f'{section} · {head} · {_name(sub)}'.strip(' ·'),
                                           'r': market, 't': f'{head}：{_flat(sub)}（{_flat(rest)}）'})
                        continue
                    chunks.append({'f': label, 'loc': f'{section} · {head or i}', 'r': market, 't': _flat(item)})
                else:
                    chunks.append({'f': label, 'loc': f'{section} · {i}', 'r': market, 't': _flat(item)})
    return chunks


def main(src: str, skill: Optional[str] = None) -> None:
    index = json.loads(Path(src).read_text(encoding='utf-8'))
    chunks = []
    for c in index['chunks']:
        if c['file'] in SKIP or c.get('region') not in ('vn', 'my'):
            continue
        if c.get('loc', '').startswith('00_'):   # a workbook's own 'how to use this table' sheet
            continue
        text = re.sub(r'[ \t]+', ' ', html.unescape(c['text'])).strip()
        text = re.sub(r'\n{2,}', '\n', text)
        chunks.append({
            'f': re.sub(r'\.(docx|xlsx|md|txt)$', '', c['file']),
            'loc': c.get('loc', ''),
            'r': c['region'],
            't': text,
        })
    if skill:
        extra = skill_chunks(Path(skill))
        chunks.extend(extra)
        print(f'  + {len(extra)} passages from the skill packs in {skill}')
    OUT.parent.mkdir(parents=True, exist_ok=True)
    data = {
        'built_at': index.get('built_at', ''),
        'exported_at': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'chunks': chunks,
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    by = {}
    for c in chunks:
        by[c['r']] = by.get(c['r'], 0) + 1
    print(f'{len(chunks)} passages → {OUT} ({OUT.stat().st_size // 1024} KB): {by}')


if __name__ == '__main__':
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    main(*sys.argv[1:])
