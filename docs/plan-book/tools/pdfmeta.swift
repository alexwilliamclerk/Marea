import Foundation
import PDFKit
// usage: pdfmeta in.pdf meta.json out.pdf
// Adds what WebKit's page-by-page PDF cannot carry: clickable contents-page entries and document
// properties (the bookmark outline in the same meta.json is written by build.py).  meta.json comes from the paginator (window.__bookMeta in book.js):
//   { "title": "...", "author": "...", "subject": "...",
//     "outline": [ { "t": "1 问题与洞察", "level": 1, "page": 4 }, ... ],          // page: 1-based
//     "links":   [ { "page": 2, "x": 68, "y": 300, "w": 300, "h": 20, "to": 4 } ] } // CSS px from the page's top-left
let a = CommandLine.arguments
guard a.count >= 4, let doc = PDFDocument(url: URL(fileURLWithPath: a[1])),
      let data = FileManager.default.contents(atPath: a[2]),
      let meta = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
    print("pdfmeta: cannot read input"); exit(1)
}
func dest(_ n: Int) -> PDFDestination? {
    guard n >= 1, n <= doc.pageCount, let p = doc.page(at: n - 1) else { return nil }
    let b = p.bounds(for: .mediaBox)
    return PDFDestination(page: p, at: CGPoint(x: 0, y: b.height))
}
// (bookmarks are written by build.py: PDFKit on this macOS does not save an outline it is given)
// internal links
var n = 0
for l in (meta["links"] as? [[String: Any]] ?? []) {
    guard let pg = l["page"] as? Int, let to = l["to"] as? Int, pg >= 1, pg <= doc.pageCount,
          let p = doc.page(at: pg - 1), let d = dest(to),
          let x = (l["x"] as? NSNumber)?.doubleValue, let y = (l["y"] as? NSNumber)?.doubleValue,
          let w = (l["w"] as? NSNumber)?.doubleValue, let h = (l["h"] as? NSNumber)?.doubleValue else { continue }
    let ph = p.bounds(for: .mediaBox).height
    let an = PDFAnnotation(bounds: CGRect(x: x, y: Double(ph) - y - h, width: w, height: h), forType: .link, withProperties: nil)
    an.action = PDFActionGoTo(destination: d)
    an.border = { let b = PDFBorder(); b.lineWidth = 0; return b }()
    p.addAnnotation(an); n += 1
}
var attrs = doc.documentAttributes ?? [:]
if let t = meta["title"] as? String { attrs[PDFDocumentAttribute.titleAttribute] = t }
if let t = meta["author"] as? String { attrs[PDFDocumentAttribute.authorAttribute] = t }
if let t = meta["subject"] as? String { attrs[PDFDocumentAttribute.subjectAttribute] = t }
doc.documentAttributes = attrs
if doc.write(to: URL(fileURLWithPath: a[3])) { print("pdfmeta: \(n) internal links, document properties set") }
else { print("pdfmeta: write failed"); exit(1) }
