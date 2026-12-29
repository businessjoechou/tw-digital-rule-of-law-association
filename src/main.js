import {
  ASSOCIATION_META,
  FAQS,
  FORMATION_ROADMAP,
  PUBLIC_WORKS,
  SUB_PORTALS,
} from './data/works.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderWorks(filter = 'all') {
  const grid = document.getElementById('works-grid');
  if (!grid) return;
  const items =
    filter === 'all' ? PUBLIC_WORKS : PUBLIC_WORKS.filter((item) => item.category === filter);

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="work-card ${item.featured ? 'work-card--featured' : ''}">
        <div>
          <div class="work-card__top">
            <span class="work-card__cat">${escapeHtml(item.categoryLabel)}</span>
            <span class="work-card__badge">${escapeHtml(item.badge)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <ul class="work-card__highlights">
            ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
          </ul>
        </div>
        <div class="work-card__foot">
          <span class="work-card__domain">${escapeHtml(item.domain)}</span>
          <a
            class="work-card__link"
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${escapeHtml(item.cta)}（另開新視窗）"
          >
            <span>${escapeHtml(item.cta)}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    `
    )
    .join('');
}

function renderSubPortals() {
  const container = document.getElementById('subportals-links');
  if (!container) return;
  container.innerHTML = SUB_PORTALS.map(
    (s) => `
    <a class="subportal-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
      <strong>${escapeHtml(s.title)} ↗</strong>
      <span>${escapeHtml(s.desc)}</span>
    </a>
  `
  ).join('');
}

function renderRoadmap() {
  const container = document.getElementById('roadmap-grid');
  if (!container) return;
  container.innerHTML = FORMATION_ROADMAP.map(
    (step) => `
    <article class="roadmap-step roadmap-step--${escapeHtml(step.status)}">
      <span class="roadmap-step__tag">${escapeHtml(step.stage)}</span>
      <h3>${escapeHtml(step.title)}</h3>
      <p>${escapeHtml(step.detail)}</p>
    </article>
  `
  ).join('');
}

function renderFaqs() {
  const container = document.getElementById('faq-list');
  if (!container) return;
  container.innerHTML = FAQS.map(
    (item, idx) => `
    <details class="faq-item"${idx === 0 ? ' open' : ''}>
      <summary>${escapeHtml(item.q)}</summary>
      <div class="faq-item__body">${escapeHtml(item.a)}</div>
    </details>
  `
  ).join('');
}

function setupWorkFilters() {
  const buttons = document.querySelectorAll('[data-work-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-work-filter') || 'all';
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderWorks(value);
    });
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('mobile-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.contains('is-open');
    setOpen(!isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function setupInquiryComposer() {
  const form = document.getElementById('inquiry-form');
  const copyBtn = document.getElementById('copy-inquiry-btn');
  const statusEl = document.getElementById('composer-status');
  if (!form || !copyBtn || !statusEl) return;

  const buildMessage = () => {
    const role = document.getElementById('inquiry-role')?.value || '公益合作與志工參與';
    const name = (document.getElementById('inquiry-name')?.value || '').trim() || '（請填寫您的稱呼）';
    const org = (document.getElementById('inquiry-org')?.value || '').trim() || '（選填：學校／團體／事務所／個人）';
    const note =
      (document.getElementById('inquiry-note')?.value || '').trim() ||
      '您好，希望能與台灣數位法治與AI教育推廣協會專案團隊（籌備中）進一步交流公益合作事宜。';

    const subject = `【${ASSOCIATION_META.teamName}】${role} — ${name}`;
    const body = [
      `台灣數位法治與AI教育推廣協會專案團隊（籌備中）您好：`,
      '',
      `參與類型：${role}`,
      `聯絡人稱呼：${name}`,
      `所屬單位／身分：${org}`,
      '',
      `說明與需求：`,
      note,
      '',
      '（本信件係由協會官網純本機草稿產生器整理，未經伺服器儲存；本協會目前籌備中，所有公益合作皆不收費亦不涉商業營利。）',
    ].join('\n');

    return { subject, body };
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, body } = buildMessage();
    const mailto = `mailto:${ASSOCIATION_META.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    statusEl.textContent = '已為您開啟預設電子郵件軟體並帶入草稿內容。';
    window.location.href = mailto;
  });

  copyBtn.addEventListener('click', async () => {
    const { subject, body } = buildMessage();
    const fullText = `收件人：${ASSOCIATION_META.contactEmail}\n主旨：${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      statusEl.textContent = '已複製完整信件草稿（含收件信箱），可直接貼上寄出。';
    } catch {
      statusEl.textContent = `請直接寄信至 ${ASSOCIATION_META.contactEmail}。`;
    }
  });
}

function setupYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderWorks('all');
  renderSubPortals();
  renderRoadmap();
  renderFaqs();
  setupWorkFilters();
  setupMobileMenu();
  setupInquiryComposer();
  setupYear();
});
