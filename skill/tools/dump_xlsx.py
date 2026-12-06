"""Dump the Vietnam data workbook (底表) to Markdown / JSON, one section per sheet.

The 11-sheet workbook is the project's single source of truth; this script turns it
into a form that reports, the marea frontend and a RAG knowledge base can consume,
without any numbers passing through memory.

Usage:
    zcode-python dump_xlsx.py "越南_经济与土地数据底表_2026Q4.xlsx"                  # print markdown
    zcode-python dump_xlsx.py "<底表>.xlsx" --out dump.md                          # write markdown file
    zcode-python dump_xlsx.py "<底表>.xlsx" --json dump.json                       # also write JSON
    zcode-python dump_xlsx.py "<底表>.xlsx" --sheet "07 土地与园区"                 # one sheet only

Requires openpyxl (available in zcode-python).
"""
import argparse
import json
import sys

from openpyxl import load_workbook


def cell_text(value):
    """Normalize one cell to markdown-safe text. Empty stays empty — never invent."""
    if value is None:
        return ""
    text = str(value).strip()
    text = text.replace("\\", "\\\\").replace("|", "\\|")
    text = text.replace("\r\n", "<br>").replace("\n", "<br>").replace("\r", "<br>")
    return text


def sheet_rows(ws, max_empty_tail=50):
    """Yield non-empty rows as lists of strings, dropping trailing all-empty rows."""
    rows = []
    for row in ws.iter_rows(values_only=True):
        rows.append([cell_text(v) for v in row])
    while rows and all(not c for c in rows[-1]):
        rows.pop()
    return rows


def sheet_to_markdown(name, rows):
    out = [f"## {name}", ""]
    if not rows:
        out.append("（空表）")
        return out
    width = max(len(r) for r in rows)
    padded = [r + [""] * (width - len(r)) for r in rows]
    header, body = padded[0], padded[1:]
    # Blank first row (title banner) is common in this workbook: keep it as text, not table.
    if not any(header):
        out.append(" ".join(padded[1][i] for i in range(width) if padded[1][i]))
        body = padded[2:]
        header = ["列" + str(i + 1) for i in range(width)]
    elif all(not c for c in header):
        header = ["列" + str(i + 1) for i in range(width)]
    out.append("| " + " | ".join(header) + " |")
    out.append("|" + "|".join(["---"] * width) + "|")
    for row in body:
        if any(row):
            out.append("| " + " | ".join(row) + " |")
    out.append("")
    return out


def workbook_to_json(wb):
    data = {}
    for ws in wb.worksheets:
        rows = [[("" if v is None else str(v).strip()) for v in row]
                for row in ws.iter_rows(values_only=True)]
        while rows and all(not c for c in rows[-1]):
            rows.pop()
        data[ws.title] = rows
    return data


def main():
    parser = argparse.ArgumentParser(description="Dump 底表 xlsx to markdown/json")
    parser.add_argument("workbook", help="path to the 底表 .xlsx file")
    parser.add_argument("--out", help="write markdown to this file instead of stdout")
    parser.add_argument("--json", dest="json_out", help="also write a JSON dump to this file")
    parser.add_argument("--sheet", help="dump only the sheet whose title contains this text")
    args = parser.parse_args()

    wb = load_workbook(args.workbook, read_only=True, data_only=True)
    sheets = wb.worksheets
    if args.sheet:
        sheets = [ws for ws in sheets if args.sheet in ws.title]
        if not sheets:
            sys.exit(f"no sheet matching {args.sheet!r}; have: {', '.join(w.title for w in wb.worksheets)}")

    md_lines = ["# 底表导出 · " + args.workbook, ""]
    for ws in sheets:
        md_lines += sheet_to_markdown(ws.title, sheet_rows(ws))

    markdown = "\n".join(md_lines)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(markdown)
        print(f"wrote {args.out} ({len(markdown)} chars, {len(sheets)} sheets)")
    else:
        print(markdown)

    if args.json_out:
        with open(args.json_out, "w", encoding="utf-8") as fh:
            json.dump(workbook_to_json(wb), fh, ensure_ascii=False, indent=1)
        print(f"wrote {args.json_out}")


if __name__ == "__main__":
    main()
