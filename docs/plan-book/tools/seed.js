try {
  localStorage.setItem('marea:state:v1', JSON.stringify({ lang: 'zh', market: 'vn', mode: 'b2b', origin: 'cn', user: null, token: null }));
  localStorage.setItem('marea:plan:v1', JSON.stringify({ guest: { profile: {
    name: 'LED 工矿灯', category: 'electronics', desc: '', extra: '', certs: ['ce'], origin: 'cn', city: 'shenzhen',
    market: 'vn', mode: 'b2b', experience: 'exporting', months: 6, focus: 'buyers',
    price: 'value', materials: 'english', supply: 'steady', proof: 'none', service: 'remote',
    priceAmount: '28', priceCurrency: 'USD', priceUnit: '个', priceBasis: 'fob' }, done: {}, updatedAt: Date.now() } }));
} catch (e) {}
// Capture harness only: a WKWebView snapshot cannot render the header's backdrop blur, so once the page has
// scrolled the frosted bar is made opaque instead of letting content show through sharply. Nothing else is changed.
document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '.header.is-stuck{background:rgb(251,252,253)!important}'; document.head.appendChild(s); });
