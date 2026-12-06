"""Build data/sheets.json knowledge packs from the 底表 xlsx.

The 11-sheet workbook is the single source of truth. This script converts every
sheet into {notes, columns, records} so the skill service never hardcodes numbers —
quarterly updates only require re-running this script with the new workbook.

Usage:
    zcode-python tools/build_data.py "<底表>.xlsx"
    zcode-python tools/build_data.py "<底表>.xlsx" --out data/sheets.json

Heuristics (they survive quarterly layout-stable updates):
- header row = first row with >=3 short non-empty cells; rows above become notes
- data rows = rows with >=2 non-empty cells below the header
- single-cell rows below the header become footer notes
- meta (data cutoff, FX rate, quarter) is regex-extracted from sheet 00 and the filename
"""
import argparse
import json
import re
import sys
from datetime import date
from pathlib import Path

from openpyxl import load_workbook

SHORT = 30  # max chars for a cell to count as "header-like"


def cell_text(value):
    if value is None:
        return ""
    text = str(value).strip()
    text = " ".join(text.split())  # collapse internal newlines/spacing
    return text


def is_header_like(row):
    cells = [c for c in row if c]
    if len(cells) < 3 or len(cells) < len(row) * 0.4:
        return False
    # Year-column headers (指标 | 2001 | 2010 | ...) are numeric — allow them.
    # Safe because banners above real headers are always single-cell text rows.
    return all(len(c) <= SHORT for c in cells)


def parse_sheet(ws):
    rows = [[cell_text(v) for v in row] for row in ws.iter_rows(values_only=True)]
    while rows and not any(rows[-1]):
        rows.pop()

    header_idx = None
    for i, row in enumerate(rows):
        if is_header_like(row):
            header_idx = i
            break

    notes, records, columns = [], [], []
    if header_idx is None:
        notes = [" ".join(r) for r in rows if any(r)]
        return {"notes": notes, "columns": [], "records": records}

    columns = rows[header_idx]
    for row in rows[header_idx + 1:]:
        filled = [c for c in row if c]
        if not filled:
            continue
        if len(filled) == 1:
            notes.append(filled[0])
        else:
            record = {}
            for i, col in enumerate(columns):
                if col:
                    record[col] = row[i] if i < len(row) else ""
            records.append(record)

    notes += [" ".join(r) for r in rows[:header_idx]]
    return {"notes": notes, "columns": columns, "records": records}


def extract_meta(wb, source_file):
    sheet00 = next((ws for ws in wb.worksheets if ws.title.startswith("00")), None)
    notes = " ".join(
        " ".join(str(c) for c in row if c is not None)
        for row in sheet00.iter_rows(values_only=True)
    ) if sheet00 else ""
    cutoff = re.search(r"(数据截止|数据截至)\s*([0-9]{4}[-/.][0-9]{1,2}[-/.][0-9]{1,2})", notes)
    fx = re.search(r"([0-9][0-9,]{3,})\s*越盾/美元", notes)
    quarter = re.search(r"(20\d{2})Q([1-4])", source_file)
    return {
        "dataCutoff": cutoff.group(2) if cutoff else None,
        "fxVndPerUsd": fx.group(1).replace(",", "") if fx else None,
        "quarter": f"{quarter.group(1)}Q{quarter.group(2)}" if quarter else None,
        "sourceFile": Path(source_file).name,
        "builtAt": date.today().isoformat(),
    }


def main():
    parser = argparse.ArgumentParser(description="Build data/sheets.json from the 底表")
    parser.add_argument("workbook", help="path to 越南_经济与土地数据底表_<季度>.xlsx")
    parser.add_argument("--out", default="data/sheets.json")
    args = parser.parse_args()

    wb = load_workbook(args.workbook, read_only=True, data_only=True)
    sheets = []
    for ws in wb.worksheets:
        m = re.match(r"(\d{2})", ws.title)
        if not m:
            continue  # skip 00_使用说明 here; meta comes from extract_meta
        parsed = parse_sheet(ws)
        parsed.update(id=m.group(1), title=re.sub(r"^\d{2}\s*", "", ws.title).strip())
        sheets.append(parsed)
    sheets.sort(key=lambda s: s["id"])

    payload = {"meta": extract_meta(wb, args.workbook), "sheets": sheets}
    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(len(s["records"]) for s in sheets)
    print(f"wrote {out} · {len(sheets)} sheets · {total} records · "
          f"cutoff={payload['meta']['dataCutoff']} fx={payload['meta']['fxVndPerUsd']} quarter={payload['meta']['quarter']}")


if __name__ == "__main__":
    main()
