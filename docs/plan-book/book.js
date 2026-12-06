/* Marea plan book — paginator.
 *
 * Input  : <div id="book"> (holds the static cover page) and <main id="flow"> with one
 *          <section class="chapter" data-num data-title> per top-level section, each a flat run of blocks.
 * Output : .page elements (794 x 1123) appended to #book: contents, then every chapter; #flow is removed.
 *
 * Break rules
 *   - a block is never cut, except: table.t (by row, thead repeated, "（续）" mark), ul/ol (by item)
 *   - h2/h3 and anything with [data-keep-next] stay with the block that follows them
 *   - figure.fig floats: when it does not fit, the text after it fills the page and the figure opens
 *     the next page (never across a later heading or a [data-after-fig] block; data-float="no" pins it;
 *     figures never overtake each other, so their numbers stay in order)
 *   - a chapter's last page should not hold only a few lines: the previous page is shortened to rebalance
 *   - a figure taller than a page is scaled down; anything else that cannot fit is flagged (.overflow)
 * After layout: contents page numbers, running heads, folios.  window.__book holds a report.
 */
(function () {
  'use strict';
  const MARK = '<svg viewBox="3 3 22 22" fill="none" aria-hidden="true"><path d="M14.4 4c3.6 4.4 5.8 9 6.3 14.4h-6.3V4Z" fill="C1"/><path d="M12.4 7.6c-1.1 4-2.9 7.6-5.4 10.8h5.4V7.6Z" fill="C2" opacity=".6"/><path d="M5 22c2 1.4 4 1.4 6 0 2 1.4 4 1.4 6 0 2 1.4 4 1.4 6 0" stroke="C2" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const mark = (c1, c2) => MARK.replace(/C1/g, c1).replace(/C2/g, c2);
  const BOOK_TITLE = 'Marea 产品说明计划书';
  const FOOT_LEFT = '知乎黑客松 S3 · 湾区共创季 ｜ AI × 出海';
  const SPARSE = 0.38;         // a chapter's last page filled less than this is "nearly empty" → squeeze or rebalance
  const BALANCED = 0.45;       // ... and rebalancing must leave both of the last two pages at least this full
  const SQUEEZE = [0.95, 0.9]; // figure scales tried to save a nearly empty last page (never below 90%)
  const MIN_ROWS = 2;          // list items that must stay together at either side of a split
  const MIN_ROWS_TABLE = 2;    // same for table rows
  const SPLIT_TABLE = 4;       // tables with fewer rows are never split (they move whole)
  const SPLIT_LIST = 4;        // same for lists
  const MIN_FIG = 0.92;        // a floating figure may be drawn down to this scale to stay where it is written
  const SHORT = 84;            // px (~3 lines): a heading may not be left with less than this below it
  const CLOSE_GAP = 56;         // px of air a chapter-closing statement needs above it
  const EPS = 0.5;
  let STD_TOP = 92;            // top of a normal page's content box, measured from the contents page

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const pad2 = n => String(n).padStart(2, '0');
  const report = { pages: 0, overflow: [], scaled: [], ms: 0, chapters: [] };

  /* ---------------------------------------------------------------- pages */
  function newPage(ch, opener) {
    const p = el('section', 'page' + (opener ? ' opener' : '') + (ch.cls ? ' ' + ch.cls : ''));
    const num = ch.num, title = ch.title;
    if (opener && ch.kind !== 'toc') {
      const band = el('div', 'band');
      const numHtml = /^\d+$/.test(num) ? `<div class="num">${pad2(num)}</div>` : `<div class="num zh">${num || BOOK_TITLE}</div>`;   // 附录: same slot, set in the heading face
      band.innerHTML = `<div class="mark">${mark('#fff', '#fff')}</div>` +
        `<div class="foot">${mark('#fff', '#fff')}<b>Marea</b><span>产品说明计划书</span></div>` +
        numHtml + `<h1>${title}</h1><div class="rule"></div>` + (ch.lead ? `<p class="lead">${ch.lead}</p>` : '');
      p.appendChild(band);
    } else {
      const label = ch.kind === 'toc' ? '目录' : (num ? `<i${/^\d+$/.test(num) ? '' : ' class="zh"'}>${/^\d+$/.test(num) ? pad2(num) : num}</i>${title}` : title);
      p.appendChild(el('header', 'rh', `<span class="rh-l">${mark('#14233a', '#1d5b86')}<b>Marea</b><span>产品说明计划书</span></span><span class="rh-r">${label}</span>`));
    }
    const body = el('div', 'body'); const flow = el('div', 'flowbox'); body.appendChild(flow); p.appendChild(body);
    p.appendChild(el('footer', 'rf', `<span class="rf-l">${FOOT_LEFT}</span><span class="rf-r"></span>`));
    document.getElementById('book').appendChild(p);
    if (opener && ch.kind !== 'toc') {
      const bh = p.querySelector('.band').getBoundingClientRect().height;
      body.style.top = Math.ceil(bh + 34) + 'px';
    }
    return { el: p, body, flow, shrink: 0 };
  }
  const cap = pg => pg.body.clientHeight - pg.shrink;
  const used = pg => pg.flow.getBoundingClientRect().height;
  const fits = pg => used(pg) <= cap(pg) + EPS;

  /* ---------------------------------------------------------------- block helpers */
  const isHeading = b => /^H[23]$/.test(b.tagName);
  const keepNext = b => isHeading(b) || b.hasAttribute('data-keep-next');
  const isTable = b => b.tagName === 'TABLE' && b.tBodies.length > 0;
  const isList = b => (b.tagName === 'UL' || b.tagName === 'OL') && !b.hasAttribute('data-nosplit');
  const isFloat = b => b.tagName === 'FIGURE' && b.classList.contains('fig') && b.getAttribute('data-float') !== 'no';

  // Split a table/list that is already the last child of pg.flow and overflows. Returns the remainder
  // (to open the next page) or null when not even MIN_ROWS fit (caller then moves the whole block).
  function split(b, pg) {
    const table = isTable(b);
    const src = table ? b.tBodies[0] : b;
    const items = [...src.children];
    if (items.length < (table ? SPLIT_TABLE : SPLIT_LIST)) return null;
    const rest = b.cloneNode(false);
    let restBox = rest;
    if (table) {
      for (const c of b.children) if (c.tagName !== 'TBODY' && c.tagName !== 'CAPTION') rest.appendChild(c.cloneNode(true));
      restBox = el('tbody'); rest.appendChild(restBox);
    }
    // move items from the end into the remainder until the page fits
    let moved = 0;
    while (src.children.length > 0 && !fits(pg)) { restBox.insertBefore(src.lastElementChild, restBox.firstChild); moved++; }
    // keep at least `min` rows/items on both sides
    const min = table ? MIN_ROWS_TABLE : MIN_ROWS;
    while (restBox.children.length < min && src.children.length > 0) restBox.insertBefore(src.lastElementChild, restBox.firstChild);
    if (src.children.length < min) { while (restBox.firstChild) src.appendChild(restBox.firstChild); return null; }
    if (table) {
      const cap = b.querySelector(':scope > caption.tcap');
      let c;
      if (cap) { c = cap.cloneNode(true); const n = c.querySelector('.fig-n'); if (n && !/续/.test(n.textContent)) n.textContent += '（续）'; }
      else c = el('caption', 'cont', '（续）');
      rest.insertBefore(c, rest.firstChild); rest.classList.add('cont');
    } else {
      rest.classList.add('cont');
      if (b.tagName === 'OL') {
        const start = (parseInt(b.getAttribute('data-start') || '1', 10)) + src.children.length;
        rest.setAttribute('data-start', start); rest.style.counterReset = 'item ' + (start - 1);
      }
    }
    rest._i = b._i;
    return rest;
  }

  function scaleToFit(b, pg) {
    const svg = b.querySelector(':scope > svg, :scope > .ph');
    if (!svg) return false;
    const over = used(pg) - cap(pg);
    const h = svg.getBoundingClientRect().height;
    if (h - over < 120) return false;
    const w = svg.getBoundingClientRect().width;
    const nh = Math.floor(h - over - 1);
    svg.style.height = nh + 'px'; svg.style.width = Math.floor(w * nh / h) + 'px';
    report.scaled.push((b.id || 'figure') + ' → ' + Math.round(100 * nh / h) + '%');
    return fits(pg);
  }

  function shrinkToFit(b, pg) {
    const svg = b.querySelector(':scope > svg');
    if (!svg) return false;
    const over = used(pg) - cap(pg), r = svg.getBoundingClientRect();
    if (over <= 0 || over > r.height * (1 - MIN_FIG)) return false;
    const w0 = svg.style.width, h0 = svg.style.height, nh = Math.floor(r.height - over - 1);
    svg.style.height = nh + 'px'; svg.style.width = Math.floor(r.width * nh / r.height) + 'px';
    if (fits(pg)) { report.scaled.push((b.id || 'figure') + ' → ' + Math.round(100 * nh / r.height) + '% to stay in place'); return true; }
    svg.style.width = w0; svg.style.height = h0;
    return false;
  }

  /* ---------------------------------------------------------------- one chapter */
  function layoutChapter(ch, opt) {
    const shrinkAt = opt.shrinkAt == null ? -1 : opt.shrinkAt, shrinkBy = opt.shrinkBy || 0;
    const src = ch.node.cloneNode(true);
    if (opt.figScale) src.querySelectorAll('figure.fig > svg, figure.fig > .ph').forEach(g => {
      const w = parseFloat(g.getAttribute('data-w')) || 658; g.style.width = Math.round(Math.min(w, 658) * opt.figScale) + 'px';
    });
    const queue = [...src.children].filter(b => !b.classList.contains('lead-src'));
    queue.forEach((b, i) => { b._i = i; });
    const pages = []; pages.overflow = [];
    let pg = newPage(ch, true); pages.push(pg);
    if (shrinkAt === 0) pg.shrink = shrinkBy;
    let deferred = [];
    const nextPage = (carry) => {
      const head = carry.concat(deferred).sort((a, b) => a._i - b._i);
      deferred = [];
      queue.unshift(...head);
      pg = newPage(ch, false); pages.push(pg);
      if (shrinkAt === pages.length - 1) pg.shrink = shrinkBy;
    };
    let guard = 0;
    while (queue.length || deferred.length) {
      if (++guard > 5000) { pages.overflow.push('loop guard in ' + ch.title); break; }
      // a heading (or lead-in) whose figure floated away and that got no text of its own goes with the figure
      const pullHead = () => { const c = []; while (pg.flow.children.length > 1 && keepNext(pg.flow.lastElementChild)) { const k = pg.flow.lastElementChild; k.remove(); c.unshift(k); } return c; };
      if (!queue.length) { nextPage(pullHead()); continue; }
      const b = queue.shift();
      // a heading closes the float window: pending figures must come out before it. So does a block that
      // talks about the figure before it ([data-after-fig]).
      if (deferred.length && (isHeading(b) || b.hasAttribute('data-after-fig'))) { nextPage(pullHead().concat([b])); continue; }
      // figures keep their order (and their numbers): nothing overtakes a pending figure
      if (deferred.length && isFloat(b)) { deferred.push(b); continue; }
      // a screenshot row that opens a page gets the gallery's title again, marked （续）
      if (!pg.flow.children.length && b.classList.contains('shot-row')) {
        const gt = src.querySelector('.gallery-title') || ch.node.querySelector('.gallery-title');
        if (gt) { const t = gt.cloneNode(true); t.classList.add('cont'); t.querySelector('.fig-n').textContent += '（续）'; const nt = t.querySelector('.gallery-note'); if (nt) nt.remove(); pg.flow.appendChild(t); }
      }
      pg.flow.appendChild(b);
      if (fits(pg)) continue;
      const alone = pg.flow.children.length === 1 || (pg.flow.children.length === 2 && pg.flow.firstElementChild.classList.contains('cont') && pg.flow.firstElementChild.classList.contains('gallery-title'));
      // (no split while a figure is pending: its remainder would land after the figure, cut in two by it)
      if ((isTable(b) || isList(b)) && !deferred.length) {
        const rest = split(b, pg);
        if (rest) { nextPage([rest]); continue; }
      }
      // a figure that misses the space left by a few percent is drawn slightly smaller instead of floating away
      if (isFloat(b) && !alone && shrinkToFit(b, pg)) continue;
      if (alone) {                       // nothing else on the page: it has to stay here
        if (!(b.tagName === 'FIGURE' && scaleToFit(b, pg)) && !fits(pg)) {
          pg.el.classList.add('overflow'); pages.overflow.push(ch.title + ': ' + b.tagName + ' ' + (b.id || b.className || ''));
        }
        continue;
      }
      b.remove();
      // a figure that does not fit floats to the top of the next page and the text after it moves up. It may
      // float away from under its heading too (the heading then keeps the text or table that follows), but
      // never from a lead-in sentence that introduces it ([data-keep-next]).
      const last = pg.flow.lastElementChild;
      if (isFloat(b) && (!keepNext(last) || isHeading(last)) && cap(pg) - used(pg) > 60) { deferred.push(b); continue; }
      const carry = [b];
      while (pg.flow.children.length > 1 && keepNext(pg.flow.lastElementChild)) { const k = pg.flow.lastElementChild; k.remove(); carry.unshift(k); }
      // a heading needs about three lines under it: [heading, one short block] at the foot of a page moves on too
      const n = pg.flow.children.length;
      if (n > 2 && isHeading(pg.flow.children[n - 2]) && pg.flow.lastElementChild.getBoundingClientRect().height < SHORT) {
        const x = pg.flow.lastElementChild, h = pg.flow.children[n - 2];
        x.remove(); h.remove(); carry.unshift(h, x);
        while (pg.flow.children.length > 1 && keepNext(pg.flow.lastElementChild)) { const k = pg.flow.lastElementChild; k.remove(); carry.unshift(k); }
      }
      nextPage(carry);
    }
    return pages;
  }

  function paginateChapter(ch) {
    let pages = layoutChapter(ch, {});
    const drop = ps => ps.forEach(p => p.el.remove());
    // share of a standard content box that is taken (an opener's band counts as filled)
    const fill = pg => (pg.body.offsetTop - STD_TOP + used(pg)) / (pg.body.offsetTop - STD_TOP + pg.body.clientHeight);
    const lastFill = ps => fill(ps[ps.length - 1]);
    if (pages.length > 1 && lastFill(pages) < SPARSE && ch.node.dataset.balance !== 'no') {
      let figScale = 0;
      // 1) slightly smaller figures, if that saves the page altogether
      if (ch.node.querySelector('figure.fig')) {
        for (const s of SQUEEZE) {
          const trial = layoutChapter(ch, { figScale: s });
          if (trial.length < pages.length && !trial.overflow.length) {
            drop(pages); pages = trial; figScale = s; report.scaled.push(ch.title + ': figures at ' + Math.round(s * 100) + '% to save a page'); break;
          }
          drop(trial);
        }
      }
      // 2) otherwise end the page before earlier, so the last two pages share the content
      if (pages.length > 1 && lastFill(pages) < SPARSE) {
        const n = pages.length;
        let fallback = 0, chosen = 0;
        // candidate break points: only before a heading on the page before the last (a figure is never parted
        // from its table or text just to even out two pages), from the bottom up
        const pen = pages[n - 2], top0 = pen.flow.getBoundingClientRect().top;
        const cands = [...pen.flow.children].slice(1).filter(isHeading).reverse().map(c => Math.ceil(cap(pen) - (c.getBoundingClientRect().top - top0) + 2));
        for (const s of cands) {
          if (chosen) break;
          const trial = layoutChapter(ch, { figScale, shrinkAt: n - 2, shrinkBy: s });
          if (trial.length === n && !trial.overflow.length && lastFill(trial) >= BALANCED && fill(trial[n - 2]) >= BALANCED) {
            // prefer a break that does not cut a table or list in two
            const first = trial[n - 1].flow.firstElementChild;
            if (first && first.classList.contains('cont')) { if (!fallback) fallback = s; } else chosen = s;
          }
          drop(trial);
        }
        if (chosen || fallback) {
          drop(pages); pages = layoutChapter(ch, { figScale, shrinkAt: n - 2, shrinkBy: chosen || fallback });
          report.scaled.push(ch.title + ': last two pages rebalanced');
        }
      }
    }
    report.overflow.push(...pages.overflow);
    addCloser(ch, pages[pages.length - 1]);
    return pages;
  }

  // Chapter-closing statement, anchored to the foot of the chapter's last page when that page has room for it.
  // Its text is either the chapter's own last paragraph (p.keyline, which then moves down) or one sentence
  // quoted verbatim from the chapter (data-close on the section).
  function addCloser(ch, pg) {
    const last = pg.flow.lastElementChild;
    const own = last && last.classList.contains('keyline') ? last : null;
    const text = own ? own.innerHTML : ch.node.dataset.close;
    if (!text) return;
    const c = el('div', 'closer', `<span class="closer-l">本章要点</span><p>${text}</p>`);
    if (own) own.remove();
    pg.body.appendChild(c);
    if (used(pg) + c.getBoundingClientRect().height + CLOSE_GAP > cap(pg)) {
      c.remove();
      if (own) pg.flow.appendChild(own);
      return;
    }
    pg.closer = c;
  }

  /* ---------------------------------------------------------------- contents */
  function buildToc(chapters) {
    const ch = { kind: 'toc', num: '', title: '目录' };
    const pg = newPage(ch, false);
    pg.flow.appendChild(el('div', 'toc-head', '<p class="eyebrow">Contents</p><h1>目录</h1><div class="rule"></div>'));
    const cols = el('div', 'toc-cols', '<div class="toc-col"></div><div class="toc-col"></div>');
    pg.flow.appendChild(cols);
    const groups = chapters.map(c => {
      const g = el('div', 'toc-g');
      g.appendChild(el('a', 'toc-1', `<span class="tn">${/^\d+$/.test(c.num) ? pad2(c.num) : ''}</span><span class="tt">${/^\d+$/.test(c.num) || !c.num ? c.title : c.num + '　' + c.title}</span><span class="tp" data-for="${c.id}"></span>`));
      c.node.querySelectorAll('h2[id]').forEach(h => {
        const n = h.querySelector('.n'); const t = h.cloneNode(true); if (t.querySelector('.n')) t.querySelector('.n').remove();
        g.appendChild(el('a', 'toc-2', `<span class="tn">${n ? n.textContent : '·'}</span><span class="tt">${t.textContent}</span><span class="dots"></span><span class="tp" data-for="${h.id}"></span>`));
      });
      g.querySelectorAll('a').forEach(a => { a.href = '#' + a.querySelector('.tp').dataset.for; });
      return g;
    });
    // balance the two columns by height
    const [c1, c2] = cols.children;
    groups.forEach(g => c1.appendChild(g));
    const top0 = c1.getBoundingClientRect().top, total = c1.getBoundingClientRect().height;
    let cut = groups.length;
    for (let i = 1; i < groups.length; i++) {
      const r = groups[i].getBoundingClientRect();
      if (r.top - top0 + r.height / 2 > total / 2) { cut = i; break; }
    }
    groups.slice(cut).forEach(g => c2.appendChild(g));
    // an entry too long for one line breaks after its last comma; the leader and page number follow the second line
    cols.querySelectorAll('.toc-2').forEach(a => {
      const tt = a.querySelector('.tt'), lh = parseFloat(getComputedStyle(a).lineHeight) || 20;
      if (tt.getBoundingClientRect().height < lh * 1.5) return;
      const s = tt.textContent, k = s.lastIndexOf('，');
      if (k < 0) return;
      const wrap = el('span', 'tt2'), l2 = el('span', 'l2');
      wrap.appendChild(el('span', 'l1', s.slice(0, k + 1)));
      tt.textContent = s.slice(k + 1);
      a.insertBefore(wrap, tt);
      l2.append(tt, a.querySelector('.dots'), a.querySelector('.tp'));
      wrap.appendChild(l2);
      a.classList.add('two');
    });
    if (!fits(pg)) { pg.el.classList.add('overflow'); report.overflow.push('contents page'); }
    return [pg];
  }

  /* ---------------------------------------------------------------- run */
  async function loadFonts() {
    if (!document.fonts) return;
    const text = document.body.textContent + BOOK_TITLE + FOOT_LEFT + '目录（续）0123456789';
    try {
      await Promise.all([
        document.fonts.load('600 20px "Noto Serif SC"', text),
        document.fonts.load('400 20px "Baskervville"', 'Marea Contents 0123456789 / . A B C'),
        document.fonts.load('600 20px "Baskervville"', 'Marea'),
      ]);
      await document.fonts.ready;
    } catch (e) { report.fontError = String(e); }
  }

  // 标点挤压. WebKit here has no text-spacing-trim and PingFang's `halt` feature is not applied, so two full-width
  // marks in a row ("）。" "），" "。（") would show a half-em hole. The first of such a pair is wrapped in a span
  // that takes the empty half back (.pc-r), an opening mark after another opening mark gives up its left half (.pc-l).
  function compressPunct(root) {
    const re = /([）】》」』，。、；：！？])(?=[）】》」』，。、；：！？（【《「『])|(?<=[（【《「『])([（【《「『])/g;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (w.nextNode()) { const n = w.currentNode; if (!n.parentElement.closest('svg, .mono, script, style')) nodes.push(n); }
    for (const n of nodes) {
      const t = n.nodeValue; re.lastIndex = 0;
      if (!re.test(t)) continue;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment(); let i = 0, m;
      while ((m = re.exec(t))) {
        if (m.index > i) frag.appendChild(document.createTextNode(t.slice(i, m.index)));
        const sp = el('span', m[1] ? 'pc-r' : 'pc-l'); sp.textContent = m[0]; frag.appendChild(sp);
        i = m.index + 1;
      }
      if (i < t.length) frag.appendChild(document.createTextNode(t.slice(i)));
      n.parentNode.replaceChild(frag, n);
    }
  }

  // Alpha gradients come out opaque in WebKit's PDF, so fades are stacks of flat strips.
  function buildFades() {
    document.querySelectorAll('.fade[data-steps]').forEach(f => {
      const n = parseInt(f.dataset.steps, 10) || 60, h = f.getBoundingClientRect().height, step = h / n;
      let html = '';
      for (let i = 0; i < n; i++) {
        const t = (i + 1) / n, a = t * t * (3 - 2 * t);            // smoothstep 0 → 1
        html += `<i style="top:${(i * step).toFixed(2)}px;height:${(step + 0.6).toFixed(2)}px;opacity:${a.toFixed(3)}"></i>`;
      }
      f.innerHTML = html;
    });
  }

  // WebKit writes one rectangular link area per <a>: a link that wraps over two lines would make everything
  // between its ends clickable. Such a link is cut into one <a> per line (same href, nothing visible changes).
  function splitLinks() {
    document.querySelectorAll('#book a[href^="http"]').forEach(a => {
      const tops = new Set([...a.getClientRects()].map(r => Math.round(r.top / 4)));
      if (tops.size < 2) return;
      const pieces = [], r = document.createRange();
      [...a.childNodes].forEach(k => {
        if (k.nodeType === 3) {
          const t = k.nodeValue; let start = 0, top = null;
          for (let i = 0; i < t.length; i++) {
            r.setStart(k, i); r.setEnd(k, i + 1);
            const rc = r.getClientRects()[0]; if (!rc || !rc.width) continue;
            if (top === null) top = rc.top;
            else if (Math.abs(rc.top - top) > 4) { pieces.push([t.slice(start, i), top]); start = i; top = rc.top; }
          }
          pieces.push([t.slice(start), top === null ? (pieces.length ? pieces[pieces.length - 1][1] : 0) : top]);
        } else { const rc = k.getClientRects ? k.getClientRects()[0] : null; pieces.push([k, rc ? rc.top : (pieces.length ? pieces[pieces.length - 1][1] : 0)]); }
      });
      const frag = document.createDocumentFragment(); let cur = null, curTop = null;
      pieces.forEach(([x, top]) => {
        if (cur === null || Math.abs(top - curTop) > 4) { cur = a.cloneNode(false); frag.appendChild(cur); curTop = top; }
        cur.appendChild(typeof x === 'string' ? document.createTextNode(x) : x);
      });
      a.replaceWith(frag);
      report.linksSplit = (report.linksSplit || 0) + 1;
    });
  }

  async function run() {
    const t0 = performance.now();
    buildFades();
    await loadFonts();
    const t1 = performance.now();
    const flow = document.getElementById('flow');
    compressPunct(flow);
    const chapters = [...flow.querySelectorAll(':scope > section.chapter')].map(node => {
      const lead = node.querySelector(':scope > p.lead');
      if (lead) lead.classList.add('lead-src');
      return { node, id: node.id, num: node.dataset.num || '', title: node.dataset.title || '', lead: lead ? lead.innerHTML : '', kind: 'chapter', cls: node.dataset.class || '' };
    });
    const tocPages = buildToc(chapters);
    STD_TOP = tocPages[0].body.offsetTop;
    const all = [];
    for (const ch of chapters) {
      const pages = paginateChapter(ch);
      pages[0].el.id = ch.id;
      report.chapters.push(ch.title + ':' + pages.length);
      all.push(...pages);
    }
    flow.remove();
    // folios: the cover counts as page 1 but shows no number, so printed numbers equal PDF page indexes
    const pageEls = [...document.querySelectorAll('#book > .page')];
    pageEls.forEach((p, i) => { p.dataset.no = i + 1; const f = p.querySelector('.rf-r'); if (f) f.textContent = pad2(i + 1); });
    // back cover (content/_back.html): appended after the last numbered page, carries no folio
    const backSrc = document.getElementById('back-src');
    if (backSrc) { [...backSrc.querySelectorAll(':scope > .page')].forEach(c => document.getElementById('book').appendChild(c)); backSrc.remove(); }
    document.querySelectorAll('.tp[data-for]').forEach(tp => {
      const t = document.getElementById(tp.dataset.for);
      const p = t && t.closest('.page');
      tp.textContent = p ? pad2(p.dataset.no) : '';
    });
    splitLinks();
    // final assertion: nothing may stick out of its content box
    await document.fonts.ready;
    [...tocPages, ...all].forEach(pg => {
      if (pg.flow.getBoundingClientRect().height > pg.body.clientHeight + EPS + 0.5) {
        pg.el.classList.add('overflow');
        const msg = 'page ' + pg.el.dataset.no; if (!report.overflow.includes(msg)) report.overflow.push(msg);
      }
      pg.flow.querySelectorAll('table, figure, .shot-row, p, .cards, .tiles').forEach(x => {
        if (x.getBoundingClientRect().right > pg.body.getBoundingClientRect().right + 1.5) { pg.el.classList.add('overflow'); report.overflow.push('wide ' + x.tagName + ' on page ' + pg.el.dataset.no); }
      });
    });
    report.fill = all.map(pg => pg.el.dataset.no + ':' + Math.round(100 * (pg.body.offsetTop - STD_TOP + pg.flow.getBoundingClientRect().height + (pg.closer ? pg.closer.getBoundingClientRect().height : 0)) / (pg.body.offsetTop - STD_TOP + pg.body.clientHeight)) + '%' + (pg.closer ? '+c' : '')).join(' ');
    report.pages = document.querySelectorAll('#book > .page').length;
    report.fontMs = Math.round(t1 - t0);
    report.ms = Math.round(performance.now() - t0);
    report.toc = [...document.querySelectorAll('.toc-1, .toc-2')].map(a => (a.querySelector('.tn').textContent + ' ' + a.querySelector('.tt').textContent).trim() + ' → ' + a.querySelector('.tp').textContent);
    // for tools/pdfmeta: bookmarks and clickable contents entries (WebKit's per-page PDF keeps neither)
    const meta = { title: BOOK_TITLE, author: 'Marea 团队', subject: '知乎黑客松 S3 · 湾区共创季 · AI × 出海',
      outline: [{ t: '封面', level: 1, page: 1 }, { t: '目录', level: 1, page: 2 }], links: [] };
    document.querySelectorAll('.toc-1, .toc-2').forEach(a => {
      const to = parseInt(a.querySelector('.tp').textContent, 10); if (!to) return;
      const label = (a.querySelector('.tn').textContent.replace(/^0/, '') + ' ' + a.querySelector('.tt').textContent).replace(/\s+/g, ' ').trim();
      meta.outline.push({ t: label, level: a.classList.contains('toc-1') ? 1 : 2, page: to });
      const pr = a.closest('.page').getBoundingClientRect(), r = a.getBoundingClientRect();
      meta.links.push({ page: parseInt(a.closest('.page').dataset.no, 10), x: +(r.left - pr.left).toFixed(1), y: +(r.top - pr.top).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), to });
    });
    window.__bookMeta = meta;
    if (report.overflow.length) console.error('[book] overflow:', report.overflow);
    window.__book = report;
    document.documentElement.setAttribute('data-book', 'ready');   // tools/topdf waits for this when the page declares data-book="pending"
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
