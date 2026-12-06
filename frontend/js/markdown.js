// Minimal, safe Markdown → DOM for AI replies.
// Builds nodes directly (never innerHTML), so model output cannot inject markup.

const INLINE = /\*\*(.+?)\*\*|__(.+?)__|`([^`\n]+)`|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|\*(?!\s)([^*\n]+?)\*|\n/g;

function inline(parent, text) {
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) parent.append(text.slice(last, m.index));
    last = m.index + m[0].length;
    if (m[0] === '\n') {
      parent.append(document.createElement('br'));
    } else if (m[1] != null || m[2] != null) {
      const el = document.createElement('strong');
      inline(el, m[1] ?? m[2]);
      parent.append(el);
    } else if (m[3] != null) {
      const el = document.createElement('code');
      el.textContent = m[3];
      parent.append(el);
    } else if (m[4] != null) {
      const el = document.createElement('a');
      el.href = m[5];
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      el.textContent = m[4];
      parent.append(el);
    } else if (m[6] != null) {
      const el = document.createElement('em');
      inline(el, m[6]);
      parent.append(el);
    }
  }
  if (last < text.length) parent.append(text.slice(last));
}

export function renderMarkdown(source) {
  const frag = document.createDocumentFragment();
  const lines = String(source ?? '').replace(/\r\n?/g, '\n').split('\n');
  let para = [];
  let list = null;

  const flushPara = () => {
    if (!para.length) return;
    const p = document.createElement('p');
    inline(p, para.join('\n'));
    frag.append(p);
    para = [];
  };
  const flushList = () => { if (list) { frag.append(list.el); list = null; } };
  const item = (type, text, start) => {
    flushPara();
    if (!list || list.type !== type) {
      flushList();
      list = { type, el: document.createElement(type) };
      if (type === 'ol' && start > 1) list.el.start = start;
    }
    const li = document.createElement('li');
    inline(li, text);
    list.el.append(li);
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    let m;
    if (/^\s*```/.test(line)) {
      flushPara(); flushList();
      const buf = [];
      while (++i < lines.length && !/^\s*```/.test(lines[i])) buf.push(lines[i]);
      const pre = document.createElement('pre');
      const code = document.createElement('code');
      code.textContent = buf.join('\n');
      pre.append(code);
      frag.append(pre);
    } else if ((m = /^\s{0,3}(#{1,6})\s+(.*)$/.exec(line))) {
      flushPara(); flushList();
      const h = document.createElement(m[1].length <= 2 ? 'h4' : 'h5');
      inline(h, m[2].replace(/\s+#+\s*$/, ''));
      frag.append(h);
    } else if ((m = /^\s*[-*•]\s+(.*)$/.exec(line))) {
      item('ul', m[1]);
    } else if ((m = /^\s*(\d{1,3})[.)]\s+(.*)$/.exec(line))) {
      item('ol', m[2], Number(m[1]));
    } else if ((m = /^\s*>\s?(.*)$/.exec(line))) {
      flushPara(); flushList();
      const q = document.createElement('blockquote');
      inline(q, m[1]);
      frag.append(q);
    } else if (!line.trim()) {
      flushPara(); flushList();
    } else if (list && /^\s{2,}\S/.test(line)) {
      // Indented continuation of the previous list item.
      const li = list.el.lastElementChild;
      li.append(document.createElement('br'));
      inline(li, line.trim());
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara(); flushList();
  return frag;
}
