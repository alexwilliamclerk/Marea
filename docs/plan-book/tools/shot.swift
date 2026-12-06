import Foundation
import WebKit
// usage: shot <url> <out.png> [--w 1440] [--h 900] [--scale 2] [--init <js at document start>]
//             [--wait <s>] [--js <js>] ... (steps run in order after load; each --js prints its result)
// Saves a PNG of the viewport. Uses a non-persistent data store: nothing is kept between runs.
var a = Array(CommandLine.arguments.dropFirst())
let url = URL(string: a.removeFirst())!; let outURL = URL(fileURLWithPath: a.removeFirst())
var W = 1440.0, H = 900.0, scale = 2.0, initJS = ""
enum Step { case wait(Double), js(String) }
var steps: [Step] = []
while !a.isEmpty {
    let k = a.removeFirst(); let v = a.removeFirst()
    switch k {
    case "--w": W = Double(v)!
    case "--h": H = Double(v)!
    case "--scale": scale = Double(v)!
    case "--init": initJS = v
    case "--wait": steps.append(.wait(Double(v)!))
    case "--js": steps.append(.js(v))
    default: print("unknown", k); exit(64)
    }
}
class Runner: NSObject, WKNavigationDelegate {
    let web: WKWebView; let win: NSWindow; var started = false
    override init() {
        let cfg = WKWebViewConfiguration()
        cfg.websiteDataStore = .nonPersistent()
        if !initJS.isEmpty {
            cfg.userContentController.addUserScript(WKUserScript(source: initJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H), configuration: cfg)
        win = NSWindow(contentRect: NSRect(x: 0, y: 0, width: W, height: H), styleMask: [.borderless], backing: .buffered, defer: false)
        win.contentView = web
        // On screen but fully transparent and click-through: WebKit then treats the page as visible, so CSS
        // transitions, IntersectionObserver and requestAnimationFrame run as in a browser.
        win.alphaValue = 0; win.ignoresMouseEvents = true; win.level = .normal
        win.orderBack(nil)
        super.init(); web.navigationDelegate = self
    }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) { if !started { started = true; run(0) } }
    func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { print("load failed", e); exit(1) }
    func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { print("load failed", e); exit(1) }
    func run(_ i: Int) {
        if i >= steps.count { snap(); return }
        switch steps[i] {
        case .wait(let s): DispatchQueue.main.asyncAfter(deadline: .now() + s) { self.run(i + 1) }
        case .js(let src):
            web.evaluateJavaScript(src) { v, e in
                if let e = e { print("js error:", e.localizedDescription) } else if let v = v { print("js:", v) }
                self.run(i + 1)
            }
        }
    }
    func snap() {
        let c = WKSnapshotConfiguration()
        c.rect = CGRect(x: 0, y: 0, width: W, height: H)
        c.snapshotWidth = NSNumber(value: W * scale)
        web.takeSnapshot(with: c) { img, e in
            guard let img = img, let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("snapshot failed", e as Any); exit(1) }
            let rep = NSBitmapImageRep(cgImage: cg)
            try! rep.representation(using: .png, properties: [:])!.write(to: outURL)
            print("wrote", outURL.path, cg.width, "x", cg.height); exit(0)
        }
    }
}
let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let r = Runner(); r.web.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 90) { print("timeout"); exit(2) }
app.run()
