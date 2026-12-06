import Foundation
import WebKit
import PDFKit
// usage: topdf in.html out.pdf  — one PDF page per element with class "page"
let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1]); let outURL = URL(fileURLWithPath: args[2])
class Runner: NSObject, WKNavigationDelegate {
    let web: WKWebView
    let out = PDFDocument()
    var rects: [CGRect] = []
    override init() {
        let cfg = WKWebViewConfiguration()
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: 794, height: 1123), configuration: cfg)
        super.init(); web.navigationDelegate = self
    }
    func start() { web.loadFileURL(inURL, allowingReadAccessTo: inURL.deletingLastPathComponent()) }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) { self.waitReady(0) }
    }
    // A page that declares <html data-book="pending"> (the plan book's paginator) is given up to 20 s more,
    // until its script sets data-book="ready". Any other page is measured after the 2 s above, as before.
    func waitReady(_ n: Int) {
        web.evaluateJavaScript("document.documentElement.getAttribute('data-book')") { v, _ in
            if (v as? String) == "pending" && n < 200 {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { self.waitReady(n + 1) }
            } else { self.measure() }
        }
    }
    func measure() {
        let js = "JSON.stringify([...document.querySelectorAll('.page')].map(p=>{const r=p.getBoundingClientRect();return [r.left+scrollX,r.top+scrollY,r.width,r.height]}))"
        web.evaluateJavaScript(js) { v, e in
            let arr = try! JSONSerialization.jsonObject(with: (v as! String).data(using: .utf8)!) as! [[Double]]
            self.rects = arr.map { CGRect(x: $0[0], y: $0[1], width: $0[2], height: $0[3]) }
            print("pages", self.rects.count); self.next(0)
        }
    }
    func next(_ i: Int) {
        if i >= rects.count { out.write(to: outURL); print("wrote", outURL.path); exit(0) }
        let c = WKPDFConfiguration(); c.rect = rects[i]
        web.createPDF(configuration: c) { r in
            switch r { case .success(let d):
                if let p = PDFDocument(data: d)?.page(at: 0) { self.out.insert(p, at: self.out.pageCount) }
            case .failure(let e): print("fail", e); exit(1) }
            self.next(i + 1)
        }
    }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let r = Runner(); r.start()
DispatchQueue.main.asyncAfter(deadline: .now() + 120) { print("timeout"); exit(2) }
app.run()
