"""
RAG 知识库：把 kb_source 里的调研资料抽取、分块、向量化（TF-IDF），提供检索。

设计说明：
- 向量化用的是本地 TF-IDF（中文用 jieba 分词，没装 jieba 就退化为字符二元组），不依赖任何外部 API。
  它能很好地支持"按词检索"，但不理解同义词。以后换成语义向量模型（或接入向量 API）时，
  只需要替换 tokenize 和 _vectorize 两个函数，检索接口不用动。
- 每个分块都带出处（文件、位置、地区），检索结果原样返回，这就是前端和 Agent 的"有依据的回答"。
- 索引存在 data/kb_index.json，用 scripts/build_kb.py 或管理员接口重建。
"""
from typing import Optional
import json
import os
import re
import threading
import zipfile
from datetime import datetime, timezone
from pathlib import Path

from ..config import BASE_DIR, DATA_DIR

# 调研原文放在整个项目的 knowledge/sources（前端、后端、skill 共用一份）。
# 也可以用环境变量 KB_SOURCE_DIR 指到别处；单独拿出后端时，退回 backend/kb_source。
_SHARED_SOURCES = BASE_DIR.parent / "knowledge" / "sources"
SOURCE_DIR = Path(os.environ.get("KB_SOURCE_DIR") or (_SHARED_SOURCES if _SHARED_SOURCES.exists() else BASE_DIR / "kb_source"))
INDEX_PATH = DATA_DIR / "kb_index.json"

MAX_CHUNK_CHARS = 500
HEADING_RE = re.compile(r"^(#{1,4}\s*)?([一二三四五六七八九十\d]+[、.．][^，。；]{2,24}|（?[一二三四五六七八九十]+、）?[^，。；，]{2,20})$")

_lock = threading.Lock()
_index: Optional[dict] = None


# ---------- 文本抽取 ----------

def _docx_paragraphs(path: Path) -> list[str]:
    with zipfile.ZipFile(path) as z:
        xml = z.read("word/document.xml").decode("utf-8", "replace")
    out = []
    for block in xml.split("</w:p>"):
        text = "".join(re.findall(r"<w:t[^>]*>([^<]*)</w:t>", block)).strip()
        if text:
            out.append(text)
    return out


def _xlsx_chunks(path: Path, file: str) -> list[dict]:
    """每一行数据做成一个分块，表格本身就适合按行引用。"""
    from xml.etree import ElementTree as ET
    ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

    def cell_text(cell, shared):
        value = cell.find("m:v", ns)
        if value is None:
            return "".join(node.text or "" for node in cell.iter("{%s}t" % ns["m"]))
        if cell.get("t") == "s":
            return shared[int(value.text)]
        return value.text

    chunks: list[dict] = []
    with zipfile.ZipFile(path) as z:
        shared: list[str] = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for item in root.findall("m:si", ns):
                shared.append("".join(t.text or "" for t in item.iter("{%s}t" % ns["m"])))
        sheet_names = [s.get("name") for s in ET.fromstring(z.read("xl/workbook.xml")).iter("{%s}sheet" % ns["m"])]
        sheet_files = sorted(
            (n for n in z.namelist() if n.startswith("xl/worksheets/sheet")),
            key=lambda name: int(re.search(r"(\d+)", name).group(1)) if re.search(r"(\d+)", name) else 0,
        )
        for pos, sheet_file in enumerate(sheet_files):
            sheet_name = sheet_names[pos] if pos < len(sheet_names) else sheet_file
            root = ET.fromstring(z.read(sheet_file))
            rows = root.findall(".//m:row", ns)
            parsed = []
            for row in rows:
                parsed.append([cell_text(c, shared).strip() for c in row.findall("m:c", ns)])
            parsed = [row for row in parsed if any(cell for cell in row)]
            if not parsed:
                continue
            title = parsed[0][0] if parsed[0] else sheet_name
            header_row = None
            for row in parsed[:4]:
                filled = [c for c in row if c]
                if len(filled) >= 3 and header_row is None:
                    header_row = row
            if header_row is None:
                header_row = parsed[1] if len(parsed) > 1 else parsed[0]
            start = parsed.index(header_row) + 1
            for offset, row in enumerate(parsed[start:]):
                pairs = []
                for i, cell in enumerate(row):
                    if not cell:
                        continue
                    header = header_row[i] if i < len(header_row) and header_row[i] else f"列{i+1}"
                    pairs.append(f"{header}：{cell}")
                if not pairs:
                    continue
                chunks.append({
                    "text": f"【{file}·{sheet_name}】{title}\n" + "；".join(pairs),
                    "meta_loc": f"{sheet_name} 第{start + offset + 1}行",
                })
    return chunks


def extract_file(path: Path) -> list[dict]:
    """返回 [{text, meta_loc}]，不含地区和文件名（由调用方统一补）。"""
    name = path.name
    if name.lower().endswith(".docx"):
        return [{"text": text, "meta_loc": ""} for text in _docx_paragraphs(path)]
    if name.lower().endswith(".xlsx"):
        return _xlsx_chunks(path, name)
    if name.lower().endswith((".txt", ".md")):
        return [{"text": line.strip(), "meta_loc": ""} for line in path.read_text(encoding="utf-8", errors="replace").splitlines() if line.strip()]
    return []


def _paragraph_chunks(paragraphs: list[dict]) -> list[dict]:
    """把段落按 ~500 字合并成分块，分块记得当前所在的小节标题。"""
    chunks, buffer, section = [], [], ""
    for item in paragraphs:
        text = item["text"]
        if HEADING_RE.match(text) and len(text) <= 26:
            section = text.lstrip("# ").strip()
        buffer.append(text)
        if sum(len(t) for t in buffer) >= MAX_CHUNK_CHARS:
            chunks.append({"text": "\n".join(buffer), "meta_loc": section})
            buffer = []
    if buffer:
        chunks.append({"text": "\n".join(buffer), "meta_loc": section})
    return chunks


def _region_of(filename: str) -> str:
    if "马来西亚" in filename or filename.lower().startswith(("my_", "my-")):
        return "my"
    if "越南" in filename or filename.lower().startswith(("vn_", "vn-")):
        return "vn"
    return "通用"


# ---------- 分词与向量化 ----------

def tokenize(text: str) -> list[str]:
    text = text.lower()
    tokens = re.findall(r"[a-z0-9][a-z0-9+.]{1,}", text)
    han_segments = re.findall(r"[\u4e00-\u9fff]+", text)
    try:
        import jieba
        for segment in han_segments:
            tokens.extend(word.strip() for word in jieba.cut(segment) if len(word.strip()) >= 2)
    except ImportError:
        for segment in han_segments:
            if len(segment) == 1:
                tokens.append(segment)
                continue
            tokens.extend(segment[i:i + 2] for i in range(len(segment) - 1))
            tokens.extend(segment[i:i + 3] for i in range(0, max(1, len(segment) - 2), 2))
    return tokens


def _build_vectors(chunks: list[dict]) -> tuple[dict[str, float], list[dict]]:
    docs_tokens = [tokenize(chunk["text"]) for chunk in chunks]
    doc_freq: dict[str, int] = {}
    for tokens in docs_tokens:
        for token in set(tokens):
            doc_freq[token] = doc_freq.get(token, 0) + 1
    n_docs = len(chunks) or 1
    idf = {token: __import__("math").log((1 + n_docs) / (1 + count)) + 1 for token, count in doc_freq.items()}
    vectors = []
    for tokens in docs_tokens:
        tf: dict[str, int] = {}
        for token in tokens:
            tf[token] = tf.get(token, 0) + 1
        weights = {token: count * idf[token] for token, count in tf.items()}
        norm = __import__("math").sqrt(sum(w * w for w in weights.values())) or 1.0
        vectors.append({token: w / norm for token, w in weights.items()})
    return idf, vectors


def _vectorize_query(query: str, idf: dict[str, float]) -> dict[str, float]:
    tf: dict[str, int] = {}
    for token in tokenize(query):
        tf[token] = tf.get(token, 0) + 1
    weights = {token: count * idf[token] for token, count in tf.items() if token in idf}
    norm = __import__("math").sqrt(sum(w * w for w in weights.values())) or 1.0
    return {token: w / norm for token, w in weights.items()}


# ---------- 构建与检索 ----------

def build_index() -> dict:
    """扫描 kb_source，重建索引。返回统计信息。"""
    files = sorted(p for p in SOURCE_DIR.iterdir() if p.is_file() and p.suffix.lower() in (".docx", ".xlsx", ".txt", ".md")) if SOURCE_DIR.exists() else []
    chunks: list[dict] = []
    used_files = []
    for path in files:
        if path.suffix.lower() == ".docx":
            pieces = _paragraph_chunks(extract_file(path))
        else:
            pieces = extract_file(path)
        if not pieces:
            continue
        region = _region_of(path.name)
        for piece in pieces:
            chunks.append({
                "file": path.name,
                "loc": piece.get("meta_loc") or "正文",
                "region": region,
                "text": piece["text"][:2000],
            })
        used_files.append(path.name)
    idf, vectors = _build_vectors(chunks)
    index = {
        "built_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "n_chunks": len(chunks),
        "files": used_files,
        "chunks": chunks,
        "idf": idf,
        "vectors": vectors,
    }
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    INDEX_PATH.write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
    global _index
    with _lock:
        _index = index
    return {"n_chunks": len(chunks), "files": used_files, "built_at": index["built_at"]}


def _ensure_loaded() -> Optional[dict]:
    global _index
    if _index is not None:
        return _index
    if not INDEX_PATH.exists():
        return None
    with _lock:
        if _index is None:
            _index = json.loads(INDEX_PATH.read_text(encoding="utf-8"))
    return _index


def status() -> dict:
    index = _ensure_loaded()
    if index is None:
        return {"ready": False, "hint": f"索引不存在，请运行 scripts/build_kb.py 或管理员重建接口。源目录：{SOURCE_DIR}"}
    by_region: dict[str, int] = {}
    for chunk in index["chunks"]:
        by_region[chunk["region"]] = by_region.get(chunk["region"], 0) + 1
    return {"ready": True, "built_at": index["built_at"], "n_chunks": index["n_chunks"], "files": index["files"], "by_region": by_region}


def search(query: str, k: int = 5, region: Optional[str] = None) -> list[dict]:
    """返回 [{file, loc, region, text, score}]，按相关度排序。"""
    index = _ensure_loaded()
    if not index or not index["n_chunks"]:
        return []
    k = max(1, min(int(k), 10))
    query_vector = _vectorize_query(query, index["idf"])
    if not query_vector:
        return []
    scores = []
    for i, vector in enumerate(index["vectors"]):
        chunk = index["chunks"][i]
        if region and chunk["region"] != region and chunk["region"] != "通用":
            continue
        score = sum(weight * vector[token] for token, weight in vector.items() if token in query_vector)
        if score > 0:
            scores.append((score, i))
    scores.sort(reverse=True)
    out = []
    for score, i in scores[:k]:
        chunk = index["chunks"][i]
        out.append({"file": chunk["file"], "loc": chunk["loc"], "region": chunk["region"], "text": chunk["text"], "score": round(score, 4)})
    return out
