import Foundation
import PDFKit
import AppKit
// usage: pdf2jpg in.pdf outdir [scale=1.0] [first] [last]   -> outdir/pNN.jpg
let a = CommandLine.arguments
let doc = PDFDocument(url: URL(fileURLWithPath: a[1]))!
let scale = a.count > 3 ? CGFloat(Double(a[3])!) : 1.0
let first = a.count > 4 ? Int(a[4])! : 1
let last = a.count > 5 ? Int(a[5])! : doc.pageCount
print("pages", doc.pageCount)
for i in (first-1)..<min(last, doc.pageCount) {
    let page = doc.page(at: i)!
    let b = page.bounds(for: .mediaBox)
    let w = Int(b.width*scale), h = Int(b.height*scale)
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    let ctx = NSGraphicsContext(bitmapImageRep: rep)!
    NSGraphicsContext.current = ctx
    let cg = ctx.cgContext
    cg.setFillColor(NSColor.white.cgColor); cg.fill(CGRect(x: 0, y: 0, width: w, height: h))
    cg.scaleBy(x: scale, y: scale)
    page.draw(with: .mediaBox, to: cg)
    ctx.flushGraphics()
    let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.85])!
    try! data.write(to: URL(fileURLWithPath: String(format: "%@/p%02d.jpg", a[2], i+1)))
}
