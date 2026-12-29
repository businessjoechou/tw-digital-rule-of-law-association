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
  const list = document.getElementById('works-list');
  if (!list) return;
  const items =
    filter === 'all' ? PUBLIC_WORKS : PUBLIC_WORKS.filter((item) => item.category === filter);

  list.innerHTML = items
    .map(
      (item) => `
      <article class="work-row">
        <div class="work-row__meta">
          <span class="work-row__cat">${escapeHtml(item.categoryLabel)}</span>
          <span class="work-row__domain">${escapeHtml(item.domain)}</span>
        </div>
        <div class="work-row__main">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <p class="work-row__note">${escapeHtml(item.note)}</p>
        </div>
        <div class="work-row__action">
          <a
            class="text-link"
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${escapeHtml(item.title)}：${escapeHtml(item.cta)}（另開新視窗）"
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
    <a class="subportal-item" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
      <div>
        <div class="subportal-item__name">${escapeHtml(s.title)}</div>
        <div class="subportal-item__desc">${escapeHtml(s.desc)}</div>
      </div>
      <span class="subportal-item__arrow" aria-hidden="true">↗</span>
    </a>
  `
  ).join('');
}

function renderRoadmap() {
  const container = document.getElementById('roadmap-grid');
  if (!container) return;
  container.innerHTML = FORMATION_ROADMAP.map(
    (step) => `
    <article class="timeline-step timeline-step--${escapeHtml(step.status)}">
      <span class="timeline-step__dot" aria-hidden="true"></span>
      <div class="timeline-step__phase">${escapeHtml(step.phase)}</div>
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
    setOpen(!nav.classList.contains('is-open'));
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
    const role = document.getElementById('inquiry-role')?.value || '合作與參與洽詢';
    const name = (document.getElementById('inquiry-name')?.value || '').trim() || '（請填寫稱呼）';
    const org = (document.getElementById('inquiry-org')?.value || '').trim() || '（選填）';
    const note =
      (document.getElementById('inquiry-note')?.value || '').trim() ||
      '您好，想進一步了解協會籌備與教材合作事宜。';

    const subject = `【${ASSOCIATION_META.fullName}】${role} — ${name}`;
    const body = [
      `${ASSOCIATION_META.teamName} 您好：`,
      '',
      `洽詢類別：${role}`,
      `聯絡人：${name}`,
      `所屬單位／身分：${org}`,
      '',
      `說明：`,
      note,
    ].join('\n');

    return { subject, body };
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, body } = buildMessage();
    const mailto = `mailto:${ASSOCIATION_META.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    statusEl.textContent = '已開啟預設電子郵件軟體並帶入草稿內容。';
    window.location.href = mailto;
  });

  copyBtn.addEventListener('click', async () => {
    const { subject, body } = buildMessage();
    const fullText = `收件人：${ASSOCIATION_META.contactEmail}\n主旨：${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      statusEl.textContent = '已複製完整信件內容（含收件信箱）。';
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
