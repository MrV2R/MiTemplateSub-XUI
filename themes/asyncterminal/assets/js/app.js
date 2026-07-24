document.addEventListener('DOMContentLoaded', () => {
  renderConfigs();
  initTrafficStats();
  initDaysStats();
  initTypedLog();
});

function initTrafficStats() {
  const rawData = document.getElementById('raw-data');
  if (!rawData) return;
  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;

  const valEl = document.getElementById('bracket-val');
  const unitEl = document.getElementById('bracket-unit-val');
  const bar = document.getElementById('bracket-fill');

  if (totalBytes === 0) {
    if (valEl) valEl.innerText = 'INF';
    if (unitEl) unitEl.innerText = 'UNLIMITED';
    if (bar) bar.style.width = '100%';
    return;
  }

  const remBytes = Math.max(0, totalBytes - usedBytes);
  const parts = formatBytes(remBytes).split(' ');
  if (valEl) valEl.innerText = parts[0];
  if (unitEl) unitEl.innerText = (parts[1] || '').toUpperCase();

  let percentage = (usedBytes / totalBytes) * 100;
  if (percentage > 100) percentage = 100;
  if (percentage < 0) percentage = 0;

  if (bar) {
    setTimeout(() => {
      bar.style.width = percentage + '%';
      if (percentage > 90) bar.style.background = 'var(--danger)';
    }, 200);
  }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0.00 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function initDaysStats() {
  const rawData = document.getElementById('raw-data');
  const daysLeftEl = document.getElementById('days-left');
  const advExpiryEl = document.getElementById('adv-expiry');
  if (!rawData) return;
  const expireSeconds = parseInt(rawData.getAttribute('data-expire') || '0', 10);

  if (expireSeconds === 0) {
    if (daysLeftEl) daysLeftEl.innerText = 'INF';
    if (advExpiryEl) advExpiryEl.innerText = 'Unlimited';
    return;
  }
  const expiryDate = new Date(expireSeconds * 1000);
  const diffDays = Math.ceil((expiryDate - new Date()) / (1000 * 60 * 60 * 24));
  if (daysLeftEl) {
    if (diffDays < 0) { daysLeftEl.innerText = '0'; daysLeftEl.style.color = 'var(--danger)'; }
    else daysLeftEl.innerText = diffDays;
  }
  if (advExpiryEl) advExpiryEl.innerText = expiryDate.toLocaleDateString();
}

function initTypedLog() {
  const consoleBody = document.getElementById('console-body');
  const rawData = document.getElementById('raw-data');
  if (!consoleBody || !rawData) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    consoleBody.innerHTML = buildLogLines(rawData).map(l => '<div class="log-line">' + l.html + '</div>').join('');
    return;
  }

  const lines = buildLogLines(rawData);
  consoleBody.innerHTML = '';
  let li = 0;

  function typeLine() {
    if (li >= lines.length) return;
    const lineEl = document.createElement('div');
    lineEl.className = 'log-line';
    consoleBody.appendChild(lineEl);
    const text = lines[li].text;
    const cls = lines[li].cls;
    let ci = 0;
    const span = document.createElement('span');
    span.className = cls;
    lineEl.appendChild(span);
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    lineEl.appendChild(cursor);

    const timer = setInterval(() => {
      span.textContent += text[ci];
      ci++;
      if (ci >= text.length) {
        clearInterval(timer);
        cursor.remove();
        li++;
        setTimeout(typeLine, 220);
      }
    }, 16);
  }
  typeLine();
}

function buildLogLines(rawData) {
  const upBytes = parseInt(rawData.getAttribute('data-up') || '0', 10);
  const downBytes = parseInt(rawData.getAttribute('data-down') || '0', 10);
  const totalBytes = parseInt(rawData.getAttribute('data-total') || '0', 10);
  const usedBytes = upBytes + downBytes;
  const pct = totalBytes > 0 ? Math.min(100, Math.round((usedBytes / totalBytes) * 100)) : 0;
  return [
    { text: '[boot] initializing subscription session...', cls: 'tag' },
    { text: '[auth] credentials verified', cls: 'lvl-ok' },
    { text: '[fetch] pulling usage counters', cls: 'lvl-info' },
    { text: '[usage] ' + formatBytes(usedBytes) + ' consumed (' + pct + '%)', cls: pct > 85 ? 'lvl-warn' : 'lvl-info' },
    { text: '[ready] subscription data loaded', cls: 'lvl-ok' }
  ];
}

function copyToClipboard(text, msg) {
  if (!text) return;
  const showToast = () => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = msg || 'Copied';
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showToast).catch(() => fallbackCopy(text, showToast));
  } else fallbackCopy(text, showToast);
}

function fallbackCopy(text, callback) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.setAttribute('readonly', '');
  document.body.appendChild(ta); ta.focus(); ta.select();
  try { document.execCommand('copy'); callback(); } catch (e) { console.error(e); }
  document.body.removeChild(ta);
}

function showQR(link, name) {
  const modal = document.getElementById('qr-modal');
  const title = document.getElementById('qr-title');
  const canvas = document.getElementById('qr-canvas');
  if (!modal || !title || !canvas) return;
  title.innerText = name;
  new QRious({ element: canvas, value: link, size: 200, background: 'white', foreground: '#0C0E10' });
  modal.classList.add('open');
}

const PROTO_LABEL = { vless: 'VL', vmess: 'VM', trojan: 'TR', ss: 'SS', shadowsocks: 'SS', socks: 'SK' };

function renderConfigs() {
  const container = document.getElementById('configs-container');
  const rawLinksContainer = document.getElementById('raw-links-container');
  const countEl = document.getElementById('config-count');
  if (!container || !rawLinksContainer) return;

  const rawLinkEls = rawLinksContainer.querySelectorAll('.raw-link');
  const rawLinks = [];
  for (let i = 0; i < rawLinkEls.length; i++) {
    const t = rawLinkEls[i].innerText.trim();
    if (t.length > 0) rawLinks.push(t);
  }
  if (countEl) countEl.innerText = rawLinks.length;

  if (rawLinks.length === 0) {
    container.innerHTML = '<div style="text-align:center; padding:22px; border:1px solid var(--border); color:var(--text-faint); font-size:.78rem;">no configs available</div>';
    return;
  }

  let html = '';
  for (let j = 0; j < rawLinks.length; j++) {
    const link = rawLinks[j];
    let name = 'config_' + (j + 1);
    let protocol = 'vpn';
    try {
      const hashIndex = link.indexOf('#');
      if (hashIndex !== -1) name = decodeURIComponent(link.substring(hashIndex + 1));
      const protoIndex = link.indexOf('://');
      if (protoIndex !== -1) protocol = link.substring(0, protoIndex).toLowerCase();
    } catch (e) {}

    const safeName = name.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const safeLink = link.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const chip = PROTO_LABEL[protocol] || protocol.slice(0, 2).toUpperCase();

    html += '<div class="config-card">';
    html += '  <div class="config-id">';
    html += '    <div class="proto-chip">' + chip + '</div>';
    html += '    <div class="config-name">' + safeName + '</div>';
    html += '  </div>';
    html += '  <div class="config-actions">';
    html += '    <button class="btn btn-small" onclick="copyToClipboard(\'' + safeLink + '\', \'Config copied\')">copy</button>';
    html += '    <button class="btn btn-small btn-primary" onclick="showQR(\'' + safeLink + '\', \'' + safeName + '\')">qr</button>';
    html += '  </div>';
    html += '</div>';
  }
  container.innerHTML = html;
}

document.addEventListener('click', (e) => {
  ['action-modal', 'qr-modal'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && e.target === el) el.classList.remove('open');
  });
});

(function () {
  const isFa = (navigator.language || '').toLowerCase().startsWith('fa');
  if (!isFa) return;
  const dict = {
    'Session console': 'کنسول نشست', 'Active': 'فعال', 'Disabled': 'غیرفعال',
    'Used': 'مصرف‌شده', 'Days left': 'روز باقی‌مانده', 'Uploaded': 'آپلود', 'Downloaded': 'دانلود',
    'Verbose output': 'خروجی کامل', 'Status': 'وضعیت',
    'Max allowed': 'حجم مجاز', 'Total uploaded': 'کل آپلود', 'Total downloaded': 'کل دانلود',
    'Expiration date': 'تاریخ انقضا', 'Configurations': 'کانفیگ‌ها', 'Quick actions': 'عملیات سریع',
    'Copy subscription link': 'کپی لینک اشتراک', 'Import to V2RayNG / v2rayN': 'افزودن به V2RayNG / v2rayN',
    'Import to Shadowrocket / iOS': 'افزودن به Shadowrocket / iOS', 'Close': 'بستن',
    'Unlimited': 'نامحدود'
  };
  function applyLang() {
    document.documentElement.dir = 'rtl'; document.documentElement.lang = 'fa';
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentNode;
      if (!parent || parent.id === 'raw-links-container' || parent.classList.contains('raw-link') || parent.closest('#console-body')) continue;
      const text = node.nodeValue.trim();
      if (dict[text]) node.nodeValue = node.nodeValue.replace(text, dict[text]);
    }
  }
  document.addEventListener('DOMContentLoaded', applyLang);
})();
