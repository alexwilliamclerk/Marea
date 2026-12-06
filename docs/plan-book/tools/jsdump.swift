import Foundation
import WebKit
// usage: jsdump in.html "<js expression returning a string>" [delaySeconds=2.0]
// Debug helper for the paginator: loads the page exactly like topdf (same 794x1123 view, same wait),
// evaluates the expression and prints the result. Does not write any file.
let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1])
let expr = args.count > 2 ? args[2] : "JSON.stringify(window.__book||null)"
let delay = args.count > 3 ? Double(args[3])! : 2.0
class Runner: NSObject, WKNavigationDelegate {
    let web: WKWebView
    override init() {
        web = WKWebView(frame: NSRect(x: 0, y: 0, width: 794, height: 1123), configuration: WKWebViewConfiguration())
        super.init(); web.navigationDelegate = self
    }
    func start() { web.loadFileURL(inURL, allowingReadAccessTo: inURL.deletingLastPathComponent()) }
    func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { self.waitReady(0) }
    }
    // like topdf: a page declaring <html data-book="pending"> gets up to 20 s more to finish paginating
    func waitReady(_ n: Int) {
        web.evaluateJavaScript("document.documentElement.getAttribute('data-book')") { v, _ in
            if (v as? String) == "pending" && n < 200 {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { self.waitReady(n + 1) }
            } else { self.run() }
        }
    }
    func run() {
        web.evaluateJavaScript(expr) { v, e in
            if let e = e { print("error", e) } else if let s = v as? String { print(s) } else { print(String(describing: v)) }
            exit(0)
        }
    }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let r = Runner(); r.start()
DispatchQueue.main.asyncAfter(deadline: .now() + 60) { print("timeout"); exit(2) }
app.run()
