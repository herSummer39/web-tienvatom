// Dự án: đọc từ content/du-an/*.md và tạo trang /du-an + /du-an/<ten-du-an>.
//
// Thêm dự án / mẫu giao diện mới:
//   1. Tạo file content/du-an/ten-du-an.md (tên file = đường dẫn: /du-an/ten-du-an)
//   2. Đầu file ghi thông tin giữa 2 dòng ---  (xem các file có sẵn)
//        title:    Tên dự án
//        short:    Tên ngắn (hiện ở chân trang)
//        type:     thuc-te (dự án đã làm cho khách)  |  mau (mẫu giao diện có sẵn)
//        industry: Ngành, ví dụ: Sự kiện, Bán hàng, Nội dung & Giáo dục
//        client:   (dự án thực tế) tên khách hàng
//        summary:  Mô tả ngắn 1–2 câu (hiện trên thẻ và Google)
//        tags:     Các tính năng, cách nhau bằng dấu phẩy
//        color:    yellow | orange | blue | pink | green
//        cover:    ảnh bìa, ví dụ /images/du-an/ten-anh.jpg  (tỉ lệ 16:10, rộng ~1200px)
//        url:      (không bắt buộc) link website thật
//        demo:     (không bắt buộc, cho mẫu) link bản demo
//        order:    số thứ tự hiển thị (nhỏ đứng trước)
//        draft:    true nếu chưa muốn hiện
//   3. Viết nội dung chi tiết bằng Markdown (## Khách cần gì, ## Tiệm Code đã làm, ## Kết quả ...)
//   4. Chạy: npm run build (hoặc npm run dev để xem ngay)
import fs from 'fs';
import path from 'path';
import { helpers } from './pages.js';
import { markdown, esc } from './blog.js';
const { lead, btn, arrow, industriesHtml, ZALO, PHONE } = helpers;

const DIR = path.join(process.cwd(), 'content', 'du-an');
const TYPES = {
  'san-pham': { label: 'Giá: Liên hệ', badge: 'blue', filter: 'Extension & Phần mềm' },
  'thuc-te': { label: 'Đã triển khai', badge: 'green', filter: 'Dự án thực tế' },
  mau: { label: 'Mẫu có sẵn', badge: 'yellow', filter: 'Mẫu giao diện' },
};

// ảnh bìa vẽ sẵn (không cần ảnh chụp): cover: art:ticket
const ART = {
  ticket: `<svg viewBox="0 0 640 400" role="img" aria-label="Vé sự kiện có mã QR" xmlns="http://www.w3.org/2000/svg">
    <rect width="640" height="400" fill="#25D572"/>
    <g transform="rotate(-6 320 200)">
      <path d="M110 110h300a22 22 0 0 0 44 0h76v180h-76a22 22 0 0 0-44 0H110z" fill="#F4F0EC" stroke="#252122" stroke-width="5"/>
      <path d="M432 130v140" stroke="#252122" stroke-width="4" stroke-dasharray="10 9"/>
      <text x="140" y="160" font-family="Anton, Impact, sans-serif" font-size="40" fill="#252122">VÉ SỰ KIỆN</text>
      <text x="140" y="196" font-family="Montserrat, sans-serif" font-size="18" font-weight="700" fill="#252122">THE TOWER · READING CIRCLE</text>
      <rect x="140" y="214" width="150" height="40" rx="20" fill="#F1E044" stroke="#252122" stroke-width="3"/>
      <text x="215" y="241" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="17" font-weight="800" fill="#252122">ĐÃ ĐẶT</text>
      <g fill="#252122" transform="translate(452 152)">
        <rect width="22" height="22"/><rect x="40" width="22" height="22"/><rect y="40" width="22" height="22"/>
        <rect x="4" y="4" width="14" height="14" fill="#F4F0EC"/><rect x="44" y="4" width="14" height="14" fill="#F4F0EC"/><rect x="4" y="44" width="14" height="14" fill="#F4F0EC"/>
        <rect x="8" y="8" width="6" height="6"/><rect x="48" y="8" width="6" height="6"/><rect x="8" y="48" width="6" height="6"/>
        <rect x="28" y="4" width="6" height="10"/><rect x="28" y="28" width="10" height="6"/><rect x="44" y="30" width="6" height="12"/>
        <rect x="30" y="46" width="12" height="6"/><rect x="50" y="50" width="12" height="12"/><rect x="26" y="56" width="6" height="6"/>
      </g>
    </g>
    <g transform="rotate(12 500 300)">
      <circle cx="500" cy="300" r="62" fill="#FC5702" stroke="#252122" stroke-width="5"/>
      <path d="m470 300 20 20 40-42" fill="none" stroke="#252122" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <text x="500" y="392" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="#252122" transform="rotate(12 500 300)">CHECK-IN</text>
  </svg>`,
  maps: `<svg viewBox="0 0 640 400" role="img" aria-label="Maps Lead Finder – Quét SĐT và Website từ Google Maps" xmlns="http://www.w3.org/2000/svg">
    <rect width="640" height="400" fill="#5CB8FF"/>
    <g stroke="#252122" stroke-opacity="0.16" stroke-width="2" fill="none">
      <path d="M0 80h640M0 160h640M0 240h640M0 320h640M128 0v400M256 0v400M384 0v400M512 0v400"/>
    </g>
    <polygon points="88,78 214,42 332,96 306,248 164,312 68,218" fill="#25D572" fill-opacity="0.38" stroke="#252122" stroke-width="4" stroke-dasharray="10 7"/>
    <g transform="rotate(-3 370 198)">
      <rect x="176" y="72" width="404" height="248" rx="18" fill="#F4F0EC" stroke="#252122" stroke-width="5"/>
      <rect x="176" y="72" width="404" height="52" rx="18" fill="#252122"/>
      <circle cx="204" cy="98" r="7" fill="#FC5702"/><circle cx="226" cy="98" r="7" fill="#F1E044"/><circle cx="248" cy="98" r="7" fill="#25D572"/>
      <text x="274" y="105" font-family="Montserrat, sans-serif" font-size="16" font-weight="800" fill="#F4F0EC">MAPS LEAD FINDER PRO</text>
      <rect x="198" y="142" width="170" height="34" rx="10" fill="#25D572" stroke="#252122" stroke-width="3"/>
      <text x="283" y="164" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="14" font-weight="800" fill="#252122">0908 xxx xxx ✓</text>
      <rect x="380" y="142" width="180" height="34" rx="10" fill="#F1E044" stroke="#252122" stroke-width="3"/>
      <text x="470" y="164" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="14" font-weight="800" fill="#252122">tenshop.vn ↗</text>
      <rect x="198" y="190" width="170" height="34" rx="10" fill="#25D572" stroke="#252122" stroke-width="3"/>
      <text x="283" y="212" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="14" font-weight="800" fill="#252122">0983 xxx xxx ✓</text>
      <rect x="380" y="190" width="180" height="34" rx="10" fill="#FF8AD4" stroke="#252122" stroke-width="3"/>
      <text x="470" y="212" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="14" font-weight="800" fill="#252122">CHƯA CÓ WEB</text>
      <rect x="198" y="244" width="362" height="50" rx="14" fill="#FC5702" stroke="#252122" stroke-width="3.5"/>
      <text x="379" y="276" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" fill="#F4F0EC">LIỆT KÊ WEB · XUẤT EXCEL</text>
    </g>
    <g transform="translate(132 182) rotate(-8)">
      <path d="M0-68c-32 0-58 25-58 57 0 43 58 97 58 97s58-54 58-97c0-32-26-57-58-57z" fill="#FC5702" stroke="#252122" stroke-width="5"/>
      <circle cx="0" cy="-12" r="21" fill="#F4F0EC" stroke="#252122" stroke-width="4"/>
    </g>
  </svg>`,
};

function readProjects() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/^﻿/, '');
      const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      if (!fm) throw new Error(`${f}: thiếu phần thông tin giữa 2 dòng ---`);
      const m = {};
      fm[1].split(/\r?\n/).forEach((l) => { const x = l.match(/^(\w+):\s*(.*)$/); if (x) m[x[1]] = x[2].trim().replace(/^["']|["']$/g, ''); });
      if (!m.title) throw new Error(`${f}: thiếu title`);
      if (!TYPES[m.type]) throw new Error(`${f}: type phải là "san-pham", "thuc-te" hoặc "mau"`);
      return {
        slug: f.replace(/\.md$/, ''),
        title: m.title,
        short: m.short || m.title,
        type: m.type,
        industry: m.industry || 'Khác',
        client: m.client || '',
        summary: m.summary || '',
        tags: (m.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
        color: m.color || 'yellow',
        cover: m.cover || '',
        url: m.url || '',
        demo: m.demo || '',
        order: Number(m.order || 99),
        draft: m.draft === 'true',
        body: fm[2],
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => a.order - b.order);
}

const coverHtml = (p, cls) => {
  if (p.cover.startsWith('art:') && ART[p.cover.slice(4)]) return `<div class="${cls} tcp-bg-${p.color}">${ART[p.cover.slice(4)]}</div>`;
  if (p.cover) return `<div class="${cls} tcp-bg-${p.color}"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy"></div>`;
  return `<div class="${cls} tcp-bg-${p.color}"><b>${esc(p.industry)}</b></div>`;
};
const badge = (p) => `<span class="tcp-badge tcp-bg-${TYPES[p.type].badge}">${TYPES[p.type].label}</span>`;

function projectCard(p) {
  return `
  <a class="tcp-post-card tcp-project-card" href="/du-an/${p.slug}" data-type="${p.type}" data-ind="${esc(p.industry)}">
    ${coverHtml(p, 'tcp-post-cover')}
    <div class="tcp-post-body">
      <div class="tcp-post-meta">${badge(p)}<span>${esc(p.industry)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="tcp-tags">${p.tags.slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <span class="tcp-more">${p.type === 'mau' ? 'Xem mẫu' : p.type === 'san-pham' ? 'Xem Extension' : 'Xem dự án'} ${arrow}</span>
    </div>
  </a>`;
}

// trang chủ: thẻ dự án nổi bật (ảnh lớn trong khung nghiêng trên nền màu của dự án)
function showcaseMain(p) {
  return `
  <a class="tcp-show-main" href="${p.type === 'san-pham' && p.url ? esc(p.url) : '/du-an/' + p.slug}">
    <div class="tcp-show-stage tcp-bg-${p.color}">${coverHtml(p, 'tcp-show-cover')}</div>
    <div class="tcp-show-info">
      <div class="tcp-show-meta">${badge(p)}<span>${esc(p.industry)}</span></div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="tcp-show-foot">
        <div class="tcp-tags">${p.tags.slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
        <span class="tcp-more">${p.type === 'mau' ? 'Xem mẫu' : p.type === 'san-pham' ? 'Giá: Liên hệ · Xem ngay' : 'Xem dự án'} ${arrow}</span>
      </div>
    </div>
  </a>`;
}

// trang chủ: dòng dự án gọn (ảnh nhỏ + tên + nút mũi tên)
function showcaseRow(p) {
  return `
  <a class="tcp-show-row" href="/du-an/${p.slug}">
    ${coverHtml(p, 'tcp-show-thumb')}
    <div class="tcp-show-text">
      <div class="tcp-show-meta">${badge(p)}<span>${esc(p.industry)}</span></div>
      <h3>${esc(p.title)}</h3>
    </div>
    <span class="tcp-show-go" aria-hidden="true">${arrow}</span>
  </a>`;
}

const FILTER_JS = ""; // bộ lọc chạy trong public/site.js

function projectPages() {
  const projects = readProjects();
  const types = Object.keys(TYPES).filter((t) => projects.some((p) => p.type === t));
  const inds = [...new Set(projects.map((p) => p.industry))];

  const listing = {
    slug: 'du-an',
    title: 'Dự án & mẫu giao diện | Tiệm Code',
    description: 'Các dự án website, phần mềm Tiệm Code đã triển khai cho khách hàng và kho mẫu giao diện có sẵn để bạn chọn phong cách cho website của mình.',
    show: [],
    content: `
  <section class="tcp-wrap">
    <header class="tcp-hero">
      <span class="tcp-sticker tcp-bg-pink">Dự án</span>
      <h1 class="tcp-title">Xem tận mắt<br>rồi hẵng tin</h1>
      <p class="tcp-lead">Dự án Tiệm Code đã làm cho khách hàng và kho mẫu giao diện có sẵn. Thích mẫu nào, chúng mình làm theo phong cách đó cho bạn.</p>
      <div class="tcp-actions">${lead('Đăng ký tư vấn')}${btn('Xem bảng giá', '/bao-gia', 'ghost')}</div>
    </header>
    <div class="tcp-cats" role="group" aria-label="Lọc dự án">
      <button type="button" aria-pressed="true" data-k="type" data-v="">Tất cả (${projects.length})</button>
      ${types.map((t) => `<button type="button" aria-pressed="false" data-k="type" data-v="${t}">${TYPES[t].filter}</button>`).join('')}
      ${inds.length > 1 ? inds.map((i) => `<button type="button" aria-pressed="false" data-k="ind" data-v="${esc(i)}">${esc(i)}</button>`).join('') : ''}
    </div>
    <div class="tcp-posts">${projects.map(projectCard).join('')}</div>
  </section>${FILTER_JS}`,
    after: `<section class="tcp-wrap">${industriesHtml}</section>`,
  };

  const detail = projects.map((p) => {
    const { html } = markdown(p.body);
    const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
    const isMau = p.type === 'mau';
    const isSanPham = p.type === 'san-pham';
    const actions = isSanPham
      ? btn(`Giá: Liên hệ · Zalo ${PHONE}`, ZALO) + (p.url ? btn('Xem trang tính năng', p.url, 'ghost') : '')
      : isMau
      ? (p.demo ? btn('Xem demo', p.demo) : '') + `<a class="tcp-btn" href="/lien-he#dang-ky" data-tc-lead="website" data-tc-note="${esc('Mình muốn làm website theo mẫu: ' + p.title)}" data-variant="ghost"><span>Làm theo mẫu này</span>${arrow}</a>`
      : (p.url ? btn('Xem website', p.url) : '') + `<a class="tcp-btn" href="/lien-he#dang-ky" data-tc-lead="tuvan" data-tc-note="${esc('Mình muốn làm dự án tương tự: ' + p.title)}" data-variant="ghost"><span>Làm dự án tương tự</span>${arrow}</a>`;
    return {
      slug: `du-an/${p.slug}`,
      title: `${p.title} | Dự án Tiệm Code`,
      description: p.summary,
      ogImage: p.cover.startsWith('/') ? p.cover : '',
      show: [],
      content: `
  <section class="tcp-wrap">
    <header class="tcp-article-head">
      <div class="tcp-crumbs"><a href="/du-an">Dự án</a> / ${esc(p.industry)}</div>
      ${badge(p)}
      <h1 class="tcp-title">${esc(p.title)}</h1>
      <p class="tcp-lead">${esc(p.summary)}</p>
      <div class="tcp-actions">${actions}</div>
    </header>
    ${coverHtml(p, 'tcp-article-cover')}
    <dl class="tcp-facts">
      ${p.client ? `<div><dt>Khách hàng</dt><dd>${esc(p.client)}</dd></div>` : ''}
      <div><dt>Ngành</dt><dd>${esc(p.industry)}</dd></div>
      <div><dt>Loại</dt><dd>${TYPES[p.type].filter}</dd></div>
      <div><dt>Tính năng</dt><dd class="tcp-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</dd></div>
    </dl>
    <article class="tcp-article">${html}</article>
    <aside class="tcp-article-cta tcp-bg-${isMau ? 'yellow' : isSanPham ? 'blue' : 'green'}">
      <div><h2>${isMau ? 'Thích mẫu này?' : isSanPham ? 'Giá: Liên hệ qua Zalo' : 'Cần làm tương tự?'}</h2><p>${isMau ? 'Chúng mình làm theo phong cách này với nội dung của bạn.' : isSanPham ? `Nhắn trực tiếp Zalo ${PHONE} để xem video demo thực tế, nhận báo giá và cài đặt ngay trên trình duyệt.` : 'Kể chúng mình nghe về dự án của bạn, tư vấn miễn phí.'}</p></div>
      <div class="tcp-actions">${isSanPham ? btn(`Nhắn Zalo ${PHONE}`, ZALO, 'dark') : lead('Đăng ký tư vấn', isMau ? 'website' : 'tuvan', 'dark')}</div>
    </aside>
    ${others.length ? `<div class="tcp-related"><div class="tcp-sec-head"><h2 class="tcp-h2">Xem thêm</h2>${btn('Tất cả dự án', '/du-an', 'ghost')}</div><div class="tcp-posts">${others.map(projectCard).join('')}</div></div>` : ''}
  </section>`,
    };
  });

  // khối "Dự án & mẫu mới nhất" ở trang chủ: 1 thẻ nổi bật lớn bên trái + tối đa 3 dòng gọn bên phải
  const [main, ...rest] = projects.slice(0, 4);
  const homeStrip = main ? `
  <section class="tcp-wrap">
    <div class="tcp-sec tcp-showcase" style="margin-bottom:10px">
      <div class="tcp-sec-head">
        <div><span class="tcp-sticker tcp-bg-pink">Dự án thật · Mẫu có sẵn</span><h2 class="tcp-h2">Dự án &amp;<br>mẫu mới nhất</h2></div>
        ${btn('Xem tất cả', '/du-an', 'ghost')}
      </div>
      <div class="tcp-showcase-grid${rest.length ? '' : ' tcp-showcase-solo'}">
        ${showcaseMain(main)}
        ${rest.length ? `<div class="tcp-show-list">${rest.map(showcaseRow).join('')}</div>` : ''}
      </div>
    </div>
  </section>` : '';

  return { listing, detail, projects, homeStrip };
}

export { projectPages };
