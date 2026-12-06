// "Who to contact next": public business leads (partner companies and trade fairs) matched to the
// seller's product profile, on the plan page after the advice.
//
// The companies and fairs come from js/data/leads-vn.js: public, company-level facts only (legal
// name, registration number, what they sell, where, official contact channels), each with its
// sources and the date it was checked. This file decides how well each lead fits the profile,
// says why and through which channel to approach it, and writes the first email in Chinese or
// Vietnamese from the profile.
import { getState } from './store.js';
import { t } from './i18n.js';
import { icons } from './icons.js';
import { el, toast } from './ui.js';
import { LEADS_META, PARTNERS, FAIRS } from './data/leads-vn.js';

const tl = (key, vars) => t(`plan.leads.${key}`, vars);
const pick = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[getState().lang] || v.en || v.zh || '' : v || '');

/* ───────── Fit ───────── */

// → { score, reasons[], cautions[] } for one partner and this profile.
function fitOf(partner, profile, picked) {
  const reasons = [];
  const cautions = [];
  let score = 0;
  if (partner.categories.includes(profile.category)) {
    score += 3;
    reasons.push(tl('why.category', { cat: t(`profile.cat.${profile.category}`) }));
  }
  if (partner.modes.includes(profile.mode)) {
    score += 2;
    reasons.push(tl(`why.mode.${profile.mode}.${partner.kind}`));
  }
  if (picked.includes(partner.region)) {
    score += 1;
    reasons.push(tl('why.region', { region: tl(`region.${partner.region}`) }));
  }
  // What the product actually is, against what this partner is known to sell (or not), from the
  // seller's own words: name, description and notes.
  const said = `${profile.name} ${profile.desc || ''} ${profile.extra || ''}`.toLowerCase();
  const hits = (words) => (words || []).some((w) => said.includes(w.toLowerCase()));
  // A known mismatch wins over a match (a rechargeable coffee machine is still a kitchen appliance).
  const offLine = Boolean(partner.mismatch && hits(partner.mismatch.words));
  const matched = !offLine && Boolean(partner.match && hits(partner.match.words));
  if (offLine) score -= 3;
  else if (matched) {
    score += 2;
    reasons.unshift(pick(partner.match.reason));
  }
  if (partner.kind === 'distributor' && profile.experience === 'new') {
    score += 1;
    reasons.push(tl('why.firstExport'));
  }
  // What this kind of partner will ask for, against what the seller said they have.
  if (profile.materials !== 'local') cautions.push(tl('caution.materials'));
  if (partner.kind === 'retail' && profile.service !== 'local') cautions.push(tl('caution.service'));
  if (partner.kind === 'retail' && profile.supply === 'small') cautions.push(tl('caution.supply'));
  if (profile.category === 'electronics') cautions.push(tl('caution.rules'));
  if (offLine) cautions.unshift(pick(partner.mismatch.caution));
  // "Strong fit" needs evidence about this product, not just the broad category.
  const level = offLine ? 'low' : matched ? 'high' : 'mid';
  return { score, level, reasons, cautions: cautions.slice(0, 2) };
}

/* ───────── Outreach letters ───────── */

const VI = {
  origin: { cn: 'Trung Quốc', us: 'Hoa Kỳ', eu: 'châu Âu' },
  cat: {
    food: 'thực phẩm và đồ uống', beauty: 'mỹ phẩm và chăm sóc cá nhân', electronics: 'điện tử tiêu dùng và đồ gia dụng',
    machinery: 'máy móc và thiết bị công nghiệp', apparel: 'thời trang, giày dép và túi xách', home: 'đồ gia dụng và vật liệu xây dựng',
    medical: 'thiết bị y tế và chăm sóc sức khỏe', auto: 'phụ tùng ô tô, xe máy', baby: 'sản phẩm mẹ và bé, đồ chơi', other: 'hàng tiêu dùng',
  },
  basis: { exw: 'giá xuất xưởng (EXW)', fob: 'giá FOB', cif: 'giá CIF', retail: 'giá bán lẻ đề xuất tại Việt Nam' },
  cert: { halal: 'Halal', ce: 'CE', fda: 'FDA', iso: 'ISO 9001', organic: 'chứng nhận hữu cơ' },
};
// The unit as typed by the seller, put into Vietnamese when it is one of the usual ones.
const UNIT_VI = { 台: 'chiếc', 件: 'chiếc', 个: 'chiếc', 只: 'chiếc', 套: 'bộ', 箱: 'thùng', 盒: 'hộp', 包: 'gói', 瓶: 'chai', piece: 'chiếc', pcs: 'chiếc', unit: 'chiếc', set: 'bộ', box: 'hộp', carton: 'thùng' };

function sender() {
  const { user } = getState();
  return {
    name: user?.name || '',
    company: user?.company || '',
    email: user?.email || '',
  };
}

function letterZh(partner, profile) {
  const me = sender();
  const cat = t('profile.cat.' + profile.category);
  const origin = t(`ctx.${profile.origin}`);
  const price = profile.priceAmount
    ? `${profile.priceAmount} ${profile.priceCurrency}${profile.priceUnit ? ` / ${profile.priceUnit}` : ''}（${t(`profile.basis.${profile.priceBasis}`)}）`
    : '[请填写报价]';
  const certs = profile.certs.length ? profile.certs.map((c) => t(`profile.cert.${c}`)).join('、') : '[如有认证请填写]';
  const ask = profile.mode === 'b2b' ? '在越南的进口与分销合作（按区域代理或经销均可商量）' : '进入贵司的门店与线上渠道销售';
  return [
    `主题：${profile.name} 越南${profile.mode === 'b2b' ? '分销' : '上架'}合作洽询`,
    '',
    `${partner.dept.zh}，您好：`,
    '',
    `我是${me.company || '[公司名称]'}的${me.name || '[姓名]'}。我们来自${origin}，经营${cat}，主力产品是 ${profile.name}${profile.desc ? `（${profile.desc}）` : ''}。`,
    `了解到 ${partner.short} ${partner.pitch.zh}，我们希望洽谈${ask}。`,
    '',
    '简要信息：',
    `· 报价：${price}`,
    `· 现有认证：${certs}`,
    `· 计划：${profile.months} 个月内启动首批订单`,
    '',
    '如方便，我们可以先寄送产品目录、价格表和样品。请问能否在下周安排一次 20 分钟的电话或视频沟通？',
    '',
    '此致',
    me.name || '[姓名]',
    me.company || '[公司名称]',
    me.email || '[邮箱]',
  ].join('\n');
}

const hasCjk = (s) => /[\u3400-\u9fff]/.test(s || '');

function letterVi(partner, profile) {
  const me = sender();
  // A product name in Chinese means nothing to a Vietnamese buyer: leave a gap to fill instead.
  const product = hasCjk(profile.name) ? '[tên sản phẩm bằng tiếng Việt hoặc tiếng Anh]' : profile.name;
  const rawUnit = profile.priceUnit.trim();
  const unit = rawUnit ? ` / ${UNIT_VI[rawUnit.toLowerCase()] || (hasCjk(rawUnit) ? 'sản phẩm' : rawUnit)}` : '';
  const price = profile.priceAmount
    ? `${profile.priceAmount} ${profile.priceCurrency}${unit} (${VI.basis[profile.priceBasis]})`
    : '[vui lòng điền giá]';
  const certs = profile.certs.length ? profile.certs.map((c) => VI.cert[c]).join(', ') : '[điền chứng nhận nếu có]';
  const ask = profile.mode === 'b2b'
    ? 'hợp tác nhập khẩu và phân phối tại Việt Nam (theo khu vực hoặc toàn quốc, có thể trao đổi thêm)'
    : 'đưa sản phẩm vào hệ thống cửa hàng và kênh bán hàng trực tuyến của Quý Công ty';
  return [
    `Tiêu đề: Đề xuất hợp tác ${profile.mode === 'b2b' ? 'phân phối' : 'cung cấp'} sản phẩm ${product} tại Việt Nam`,
    '',
    `Kính gửi ${partner.dept.vi} – ${partner.legalName},`,
    '',
    `Tôi là ${me.name || '[Họ tên]'}, đại diện ${me.company || '[Tên công ty]'} – doanh nghiệp ${VI.cat[profile.category]} đến từ ${VI.origin[profile.origin]}. Sản phẩm chủ lực của chúng tôi là ${product}.`,
    `Chúng tôi được biết ${partner.short} ${partner.pitch.vi}, và mong muốn được trao đổi về việc ${ask}.`,
    '',
    'Thông tin tóm tắt:',
    `• Giá tham khảo: ${price}`,
    `• Chứng nhận hiện có: ${certs}`,
    `• Kế hoạch: bắt đầu đơn hàng đầu tiên trong ${profile.months} tháng tới`,
    '',
    'Chúng tôi sẵn sàng gửi catalogue, bảng giá và hàng mẫu. Quý Công ty có thể sắp xếp một cuộc gọi hoặc họp trực tuyến khoảng 20 phút trong tuần tới không ạ?',
    '',
    'Trân trọng,',
    me.name || '[Họ tên]',
    me.company || '[Tên công ty]',
    me.email || '[Email]',
  ].join('\n');
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Older browsers, or a page without clipboard permission.
    const area = el('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

/* ───────── Rendering ───────── */

function sourceLinks(sources, checkedOn) {
  const foot = el('p', 'lead__sources');
  foot.append(el('span', '', tl('sources')));
  sources.forEach((s, i) => {
    const a = el('a', '', s.label);
    a.href = s.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    if (i) foot.append(document.createTextNode(' · '));
    foot.append(a);
  });
  return foot;
}

function contactLine(contact) {
  const line = el('p', 'lead__contact');
  if (contact.page) {
    const a = el('a', 'link', contact.pageLabel ? pick(contact.pageLabel) : tl('contactPage'));
    a.href = contact.page; a.target = '_blank'; a.rel = 'noopener noreferrer';
    line.append(a);
  }
  if (contact.email) {
    const a = el('a', 'link', contact.email);
    a.href = `mailto:${contact.email}`;
    line.append(a);
  }
  if (contact.phone) {
    const a = el('a', 'link', contact.phone);
    a.href = `tel:${contact.phone.replace(/[^\d+]/g, '')}`;
    line.append(a);
  }
  return line;
}

function row(label, value, badge) {
  const item = el('div');
  const dd = el('dd', '', value);
  if (badge) dd.append(el('span', `lead__badge lead__badge--${badge}`, tl(`basis.${badge}`)));
  item.append(el('dt', '', label), dd);
  return item;
}

function partnerCard(partner, fit, profile) {
  const card = el('article', 'lead panel');
  const top = el('div', 'lead__top');
  top.append(el('span', 'tag', tl(`region.${partner.region}`)), el('span', 'tag', tl(`kind.${partner.kind}`)));
  top.append(el('span', `lead__fit lead__fit--${fit.level}`, tl(`fit.${fit.level}`)));

  const title = el('h3', 'lead__name', partner.brand);
  const legal = el('p', 'lead__legal', partner.legalName);

  const facts = el('dl', 'lead__facts');
  facts.append(
    row(tl('regNo'), partner.regNo || pick(partner.regNoNote), partner.regNoBasis),
    row(tl('categories'), pick(partner.categoriesText)),
    row(tl('coverage'), pick(partner.coverage)),
    row(tl('hq'), partner.hq),
  );

  const why = el('div', 'lead__why');
  why.append(el('p', 'label', tl('whyYou')));
  const list = el('ul');
  fit.reasons.forEach((r) => list.append(el('li', '', r)));
  fit.cautions.forEach((r) => list.append(el('li', 'is-caution', r)));
  why.append(list, el('p', 'lead__suits', `${tl('suits')}${pick(partner.suits)}`));

  const next = el('div', 'lead__next');
  next.append(el('p', 'label', tl('whoNext')), el('p', '', pick(partner.approach)), contactLine(partner.contact));

  const actions = el('div', 'lead__actions');
  for (const lang of ['zh', 'vi']) {
    const btn = el('button', 'btn btn--ghost btn--sm');
    btn.type = 'button';
    btn.innerHTML = `${icons.copy}<span></span>`;
    btn.lastChild.textContent = tl(`copy.${lang}`);
    btn.addEventListener('click', async () => {
      await copy(lang === 'zh' ? letterZh(partner, profile) : letterVi(partner, profile));
      toast(tl('copied', { lang: tl(`langName.${lang}`) }));
    });
    actions.append(btn);
  }
  const preview = el('details', 'lead__preview');
  const summary = el('summary', '', tl('preview'));
  const body = el('pre');
  preview.addEventListener('toggle', () => {
    if (preview.open && !body.textContent) body.textContent = `${letterVi(partner, profile)}\n\n— — —\n\n${letterZh(partner, profile)}`;
  });
  preview.append(summary, body);
  actions.append(preview);

  card.append(top, title, legal, facts, why, next, actions, sourceLinks(partner.sources, partner.checkedOn));
  return card;
}

function fairCard(fair) {
  const card = el('article', 'fair panel');
  const top = el('div', 'lead__top');
  top.append(el('span', 'tag', tl(`region.${fair.region}`)), el('span', 'tag', tl(`kind.${fair.kind}`)));
  const when = el('p', 'fair__when', pick(fair.when));
  card.append(top, el('h3', 'lead__name', pick(fair.name)), when);
  const facts = el('dl', 'lead__facts');
  facts.append(row(tl('venue'), pick(fair.venue)), row(tl('organiser'), pick(fair.organiser)), row(tl('relevance'), pick(fair.relevance)));
  const next = el('div', 'lead__next');
  next.append(el('p', 'label', tl('howJoin')), el('p', '', pick(fair.howToJoin)), contactLine(fair.contact));
  card.append(facts, next, sourceLinks(fair.sources, fair.checkedOn));
  return card;
}

// The whole section. `regionKeys` (a promise) is the regions suggested above on the plan page;
// the list is drawn at once and re-ranked when they arrive.
export function renderLeads(profile, regionKeys = Promise.resolve([])) {
  let picked = [];
  let shown = false;
  const covered = profile.market === LEADS_META.market && LEADS_META.categories.includes(profile.category);
  const section = el('section', 'leads');
  section.id = 'leads';
  section.dataset.toc = 'plan.toc.leads';
  const head = el('header', 'where__head');
  head.append(
    el('p', 'label', tl('label')),
    el('h2', '', tl('title')),
    el('p', 'where__lead', tl('lead', { cat: t(`profile.cat.${LEADS_META.categories[0]}`), checked: LEADS_META.checkedOn })),
  );
  section.append(head);

  const body = el('div', 'leads__body');
  const draw = () => {
    shown = true;
    const ranked = PARTNERS.map((p) => ({ p, fit: fitOf(p, profile, picked) }))
      .sort((a, b) => b.fit.score - a.fit.score);
    const grid = el('div', 'leads__grid');
    ranked.forEach(({ p, fit }) => grid.append(partnerCard(p, fit, profile)));
    const fairs = el('div', 'leads__grid leads__grid--fairs');
    FAIRS.forEach((f) => fairs.append(fairCard(f)));
    body.replaceChildren(
      grid,
      el('h3', 'leads__sub', tl('fairsTitle')),
      fairs,
    );
  };

  if (covered) {
    draw();
  } else {
    // Only one category in one market is collected so far: say so, and offer the sample.
    const note = el('div', 'leads__scope panel');
    note.append(el('p', '', tl('notCovered', { cat: t(`profile.cat.${LEADS_META.categories[0]}`), market: t(`ctx.${LEADS_META.market}`) })));
    const show = el('button', 'link', tl('showSample'));
    show.type = 'button';
    show.addEventListener('click', () => { note.remove(); draw(); });
    note.append(show);
    body.append(note);
  }
  section.append(body);
  Promise.resolve(regionKeys).then((keys) => {
    picked = keys || [];
    if (shown && picked.length) draw();
  });
  return section;
}

