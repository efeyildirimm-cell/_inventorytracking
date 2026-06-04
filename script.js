/* ════════════════════════════════════════
   StokPro — Envanter Takip Sistemi
   Tüm JavaScript kodları
   ════════════════════════════════════════ */

/* ══════════════ VERİ ══════════════ */

// Yazıcı - Toner / Drum uyumluluk veritabanı
let products = [
  {
    id: 1,
    name: 'CF217A Toner',
    code: 'CF217A',
    type: 'Toner',
    marka: 'HP',
    qty: 0,
    min: 5,
    price: 420,
    printers: ['HP LaserJet Pro M102a', 'HP LaserJet Pro M102w', 'HP MFP M130a', 'HP MFP M130fn', 'HP MFP M130fw', 'HP MFP M130nw'],
    notes: 'Siyah toner, ~1600 sayfa'
  },
  {
    id: 2,
    name: 'CF219A Drum',
    code: 'CF219A',
    type: 'Drum',
    marka: 'HP',
    qty: 3,
    min: 3,
    price: 680,
    printers: ['HP LaserJet Pro M102a', 'HP LaserJet Pro M102w', 'HP MFP M130a', 'HP MFP M130fn', 'HP MFP M130fw', 'HP MFP M130nw'],
    notes: 'Drum ünitesi, ~12000 sayfa'
  },
  {
    id: 3,
    name: 'CF230A Toner',
    code: 'CF230A',
    type: 'Toner',
    marka: 'HP',
    qty: 12,
    min: 5,
    price: 490,
    printers: ['HP LaserJet Pro M203d', 'HP LaserJet Pro M203dn', 'HP LaserJet Pro M203dw', 'HP MFP M227d', 'HP MFP M227fdn', 'HP MFP M227fdw'],
    notes: 'Siyah toner, ~1600 sayfa'
  },
  {
    id: 4,
    name: 'CF232A Drum',
    code: 'CF232A',
    type: 'Drum',
    marka: 'HP',
    qty: 8,
    min: 3,
    price: 750,
    printers: ['HP LaserJet Pro M203d', 'HP LaserJet Pro M203dn', 'HP MFP M227d', 'HP MFP M227fdn', 'HP MFP M227fdw'],
    notes: 'Drum ünitesi, ~23000 sayfa'
  },
  {
    id: 5,
    name: 'TN-2370 Toner',
    code: 'TN-2370',
    type: 'Toner',
    marka: 'Brother',
    qty: 4,
    min: 5,
    price: 385,
    printers: ['Brother HL-L2300D', 'Brother HL-L2340DW', 'Brother HL-L2360DW', 'Brother MFC-L2700DW', 'Brother MFC-L2720DW', 'Brother DCP-L2520D'],
    notes: 'Siyah toner, ~2600 sayfa'
  },
  {
    id: 6,
    name: 'DR-2300 Drum',
    code: 'DR-2300',
    type: 'Drum',
    marka: 'Brother',
    qty: 6,
    min: 3,
    price: 620,
    printers: ['Brother HL-L2300D', 'Brother HL-L2340DW', 'Brother HL-L2360DW', 'Brother MFC-L2700DW', 'Brother MFC-L2720DW', 'Brother DCP-L2520D'],
    notes: 'Drum ünitesi, ~12000 sayfa'
  },
  {
    id: 7,
    name: 'MLT-D111S Toner',
    code: 'MLT-D111S',
    type: 'Toner',
    marka: 'Samsung',
    qty: 9,
    min: 4,
    price: 355,
    printers: ['Samsung Xpress M2020', 'Samsung Xpress M2020W', 'Samsung Xpress M2022', 'Samsung Xpress M2022W', 'Samsung Xpress M2070', 'Samsung Xpress M2070W', 'Samsung Xpress M2070F', 'Samsung Xpress M2070FW'],
    notes: 'Siyah toner, ~1000 sayfa'
  },
  {
    id: 8,
    name: 'MLT-R111 Drum',
    code: 'MLT-R111',
    type: 'Drum',
    marka: 'Samsung',
    qty: 2,
    min: 3,
    price: 580,
    printers: ['Samsung Xpress M2020', 'Samsung Xpress M2020W', 'Samsung Xpress M2022', 'Samsung Xpress M2070', 'Samsung Xpress M2070W', 'Samsung Xpress M2070FW'],
    notes: 'Drum ünitesi, ~16000 sayfa'
  },
  {
    id: 9,
    name: 'TK-1170 Toner',
    code: 'TK-1170',
    type: 'Toner',
    marka: 'Kyocera',
    qty: 15,
    min: 5,
    price: 520,
    printers: ['Kyocera ECOSYS M2040dn', 'Kyocera ECOSYS M2540dn', 'Kyocera ECOSYS M2540dw', 'Kyocera ECOSYS M2640idw'],
    notes: 'Siyah toner, ~7200 sayfa'
  },
  {
    id: 10,
    name: 'DK-1150 Drum',
    code: 'DK-1150',
    type: 'Drum',
    marka: 'Kyocera',
    qty: 0,
    min: 2,
    price: 890,
    printers: ['Kyocera ECOSYS M2040dn', 'Kyocera ECOSYS M2540dn', 'Kyocera ECOSYS M2540dw', 'Kyocera ECOSYS P2235dn', 'Kyocera ECOSYS P2235dw'],
    notes: 'Drum ünitesi, ~100000 sayfa'
  },
  {
    id: 11,
    name: 'CF248A Toner',
    code: 'CF248A',
    type: 'Toner',
    marka: 'HP',
    qty: 7,
    min: 5,
    price: 445,
    printers: ['HP LaserJet Pro M15a', 'HP LaserJet Pro M15w', 'HP MFP M28a', 'HP MFP M28w'],
    notes: 'Siyah toner, ~1000 sayfa'
  },
  {
    id: 12,
    name: 'TN-1030 Toner',
    code: 'TN-1030',
    type: 'Toner',
    marka: 'Brother',
    qty: 1,
    min: 4,
    price: 310,
    printers: ['Brother HL-1110', 'Brother HL-1112', 'Brother DCP-1510', 'Brother DCP-1512', 'Brother MFC-1810', 'Brother MFC-1815'],
    notes: 'Siyah toner, ~1000 sayfa'
  }
];

/* ══════════════ SABITLER ══════════════ */

const MARKA_EMOJI = { HP: '🖨', Brother: '🖨', Samsung: '🖨', Kyocera: '🖨' };
const MARKA_COLOR = { HP: 'blue', Brother: 'orange', Samsung: 'cyan', Kyocera: 'green' };
const TYPE_COLOR  = { Toner: 'pink', Drum: 'purple' };

let currentFilter  = 'all';
let currentTypeFilter = 'all';
let dashInited     = false;

/* ══════════════ LOGIN ══════════════ */

function togglePass() {
  const inp = document.getElementById('loginPass');
  const btn = document.getElementById('showPassBtn');
  if (inp.type === 'password') { inp.type = 'text';     btn.textContent = '🙈'; }
  else                         { inp.type = 'password'; btn.textContent = '👁'; }
}

function doLogin() {
  const email  = document.getElementById('loginEmail').value.trim();
  const pass   = document.getElementById('loginPass').value;
  const err    = document.getElementById('loginError');
  const btn    = document.getElementById('loginBtn');
  const loader = document.getElementById('loginLoader');
  const btnTxt = document.getElementById('loginBtnText');

  if (!email || !pass) {
    err.style.display = 'block';
    err.textContent = '❌ Lütfen e-posta ve şifrenizi girin.';
    return;
  }

  err.style.display = 'none';
  btnTxt.style.display = 'none';
  loader.style.display = 'block';
  btn.style.pointerEvents = 'none';

  setTimeout(() => {
    loader.style.display = 'none';
    btnTxt.style.display = 'block';
    btn.style.pointerEvents = 'auto';

    const name = email.includes('@') ? email.split('@')[0] : email;
    const display = (email.toLowerCase().includes('efe') || email === 'efe@stokpro.com')
      ? 'Efe Yıldırım'
      : name.charAt(0).toUpperCase() + name.slice(1);

    document.getElementById('sidebarName').textContent = display;
    const initials = display.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    document.querySelector('.avatar').textContent = initials;

    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('dashboardScreen').classList.add('visible');

    initDashboard();
    showToast('🎉 Hoş geldiniz, ' + display + '!', 'var(--green)');
  }, 1400);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('loginPass').addEventListener('keydown',  e => { if (e.key === 'Enter') doLogin(); });
  document.getElementById('loginEmail').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('loginPass').focus(); });
  document.getElementById('searchInput').addEventListener('input', renderTable);
});

function doLogout() {
  document.getElementById('dashboardScreen').classList.remove('visible');
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPass').value  = '';
  showToast('👋 Çıkış yapıldı', 'var(--muted)');
}

/* ══════════════ DASHBOARD ══════════════ */

function initDashboard() {
  if (dashInited) return;
  dashInited = true;
  renderTable();
  updateKpis();
  updateAlerts();
  updateDonut();
  renderBars('bars1', [6, 9, 5, 12, 8, 14, 7],  'var(--green)');
  renderBars('bars2', [4, 7, 3,  9, 6, 11, 5],  'var(--orange)');
  renderBars('bars3', [2, 2, 2,  3, 2,  3, 2],  'var(--cyan)');
}

/* ── STATUS ── */
function getStatus(p) {
  if (p.qty === 0)       return 'out';
  if (p.qty <= p.min)    return 'low';
  return 'ok';
}

function getStatusLabel(s) {
  if (s === 'out') return 'Tükendi';
  if (s === 'low') return 'Kritik';
  return 'Normal';
}

function getBarColor(qty, min) {
  if (qty === 0)    return 'var(--red)';
  if (qty <= min)   return 'var(--yellow)';
  return 'var(--green)';
}

/* ── TABLE ── */
function renderTable() {
  const q = (document.getElementById('searchInput').value || '').toLowerCase();

  const rows = products.filter(p => {
    const ms = !q
      || p.name.toLowerCase().includes(q)
      || p.code.toLowerCase().includes(q)
      || p.marka.toLowerCase().includes(q)
      || p.type.toLowerCase().includes(q)
      || p.printers.some(pr => pr.toLowerCase().includes(q));
    const s  = getStatus(p);
    const mf = currentFilter === 'all' || currentFilter === s;
    const tf = currentTypeFilter === 'all' || p.type === currentTypeFilter;
    return ms && mf && tf;
  });

  const tbody = document.getElementById('productTable');
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--muted)">Sonuç bulunamadı 🔍</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(p => {
    const s        = getStatus(p);
    const pct      = p.qty === 0 ? 0 : Math.min(100, (p.qty / (p.min * 4)) * 100);
    const barColor = getBarColor(p.qty, p.min);
    const typeColor  = TYPE_COLOR[p.type]  || 'gray';
    const markaColor = MARKA_COLOR[p.marka] || 'gray';

    // Yazıcıları kısalt — max 2 göster
    const shown  = p.printers.slice(0, 2);
    const more   = p.printers.length > 2 ? `<span class="printer-tag">+${p.printers.length - 2}</span>` : '';
    const printerHtml = shown.map(pr => `<span class="printer-tag">${pr}</span>`).join('') + more;

    return `<tr onclick="openDetail(${p.id})">
      <td>
        <div class="product-cell">
          <div class="product-thumb" style="background:rgba(255,60,172,0.12);font-size:12px;color:var(--pink)">${p.marka}</div>
          <div>
            <div class="product-name">${p.name}</div>
            <div class="product-sku">${p.code}</div>
          </div>
        </div>
      </td>
      <td>
        <span class="tag tag-${typeColor}">${p.type === 'Toner' ? '🖤 Toner' : '⭕ Drum'}</span>
      </td>
      <td>
        <div class="printer-list">${printerHtml}</div>
      </td>
      <td>
        <div style="font-weight:600;font-size:14px;margin-bottom:4px">${p.qty}</div>
        <div class="stock-bar-wrap"><div class="stock-bar" style="width:${Math.round(pct)}%;background:${barColor}"></div></div>
      </td>
      <td>
        <span class="status-dot status-${s}"></span>
        <span style="font-size:12px">${getStatusLabel(s)}</span>
      </td>
      <td style="font-weight:500;color:var(--cyan)">₺${(p.qty * p.price).toLocaleString('tr')}</td>
      <td onclick="event.stopPropagation()">
        <button class="action-btn" onclick="editQty(${p.id}, -1)" title="Stok Çıkışı">−</button>
        <button class="action-btn" onclick="editQty(${p.id},  1)" title="Stok Girişi">+</button>
        <button class="action-btn" onclick="confirmDelete(${p.id})" title="Sil" style="color:var(--red)">🗑</button>
      </td>
    </tr>`;
  }).join('');
}

/* ── FILTERS ── */
function filterTable(f, btn) {
  currentFilter = f;
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTable();
}

function filterType(t, btn) {
  currentTypeFilter = t;
  document.querySelectorAll('.type-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTable();
}

/* ── STOK GİRİŞ / ÇIKIŞ ── */
function editQty(id, delta) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  p.qty = Math.max(0, p.qty + delta);
  renderTable();
  updateKpis();
  updateAlerts();
  updateDonut();
  showToast(
    delta > 0 ? `✅ ${p.code} — stok girişi` : `📤 ${p.code} — stok çıkışı`,
    delta > 0 ? 'var(--green)' : 'var(--orange)'
  );
}

/* ── SİL ── */
function confirmDelete(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  if (!confirm(`"${p.name}" ürününü silmek istediğinize emin misiniz?`)) return;
  deleteProduct(id);
}

function deleteProduct(id) {
  products = products.filter(x => x.id !== id);
  renderTable();
  updateKpis();
  updateAlerts();
  updateDonut();
  showToast('🗑️ Ürün silindi', 'var(--red)');
}

/* ── KPI ── */
function updateKpis() {
  document.getElementById('kpiTotal').textContent = products.length;

  const total = products.reduce((s, p) => s + p.qty * p.price, 0);
  document.getElementById('kpiValue').textContent =
    total >= 1000 ? '₺' + Math.round(total / 1000) + 'K' : '₺' + total.toLocaleString('tr');

  const critCount = products.filter(p => getStatus(p) !== 'ok').length;
  document.getElementById('kpiLow').textContent = critCount;

  const tonerCount = products.filter(p => p.type === 'Toner').length;
  const drumCount  = products.filter(p => p.type === 'Drum').length;
  document.getElementById('kpiMove').textContent = tonerCount + '/' + drumCount;
}

/* ── ALERTS ── */
function updateAlerts() {
  const alertList = document.getElementById('alertList');
  const critical  = products
    .filter(p => getStatus(p) !== 'ok')
    .sort((a, b) => a.qty - b.qty)
    .slice(0, 4);

  document.getElementById('alertBadge').textContent = critical.length + ' aktif';

  if (!critical.length) {
    alertList.innerHTML = `<div class="alert-item"><div style="padding:8px 0;color:var(--muted);font-size:13px">✅ Kritik stok uyarısı yok</div></div>`;
    return;
  }

  alertList.innerHTML = critical.map(p => {
    const s = getStatus(p);
    const cls  = s === 'out' ? 'alert-red' : 'alert-yellow';
    const icon = s === 'out' ? '🚫' : '⚠️';
    const label = s === 'out' ? 'Tükendi' : `${p.qty} adet kaldı (min: ${p.min})`;
    return `<div class="alert-item" onclick="openDetail(${p.id})">
      <div class="alert-icon ${cls}">${icon}</div>
      <div>
        <div class="alert-title">${p.name} — ${label}</div>
        <div class="alert-desc">${p.code} • ${p.marka} • ${p.printers[0]}${p.printers.length > 1 ? ' +' + (p.printers.length - 1) : ''}</div>
      </div>
    </div>`;
  }).join('');
}

/* ── DONUT GÜNCELLE ── */
function updateDonut() {
  const hp       = products.filter(p => p.marka === 'HP').length;
  const brother  = products.filter(p => p.marka === 'Brother').length;
  const samsung  = products.filter(p => p.marka === 'Samsung').length;
  const kyocera  = products.filter(p => p.marka === 'Kyocera').length;
  const total    = products.length || 1;
  const circ     = 301.6; // 2 * PI * 48

  function pct(n) { return Math.round((n / total) * circ); }

  let offset = 0;
  const circles = document.querySelectorAll('.donut-seg');
  const data    = [hp, brother, samsung, kyocera];

  circles.forEach((c, i) => {
    const len = pct(data[i]);
    c.setAttribute('stroke-dasharray', len + ' ' + circ);
    c.setAttribute('stroke-dashoffset', -offset);
    offset += len;
  });

  document.getElementById('donutTotal').textContent  = products.length;
  document.getElementById('legendHP').textContent      = hp;
  document.getElementById('legendBrother').textContent = brother;
  document.getElementById('legendSamsung').textContent = samsung;
  document.getElementById('legendKyocera').textContent = kyocera;
}

/* ══════════════ ÜRÜN DETAY MODALİ ══════════════ */

function openDetail(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const s = getStatus(p);

  document.getElementById('detailBody').innerHTML = `
    <div class="detail-section">
      <div class="detail-section-title">Ürün Bilgileri</div>
      <div class="detail-row"><span class="detail-label">Ürün Adı</span><span class="detail-value">${p.name}</span></div>
      <div class="detail-row"><span class="detail-label">Ürün Kodu</span><span class="detail-value" style="font-family:monospace;color:var(--cyan)">${p.code}</span></div>
      <div class="detail-row"><span class="detail-label">Tür</span><span class="detail-value"><span class="tag tag-${TYPE_COLOR[p.type]}">${p.type === 'Toner' ? '🖤 Toner' : '⭕ Drum'}</span></span></div>
      <div class="detail-row"><span class="detail-label">Marka</span><span class="detail-value"><span class="tag tag-${MARKA_COLOR[p.marka]}">${p.marka}</span></span></div>
      <div class="detail-row"><span class="detail-label">Not</span><span class="detail-value" style="color:var(--muted)">${p.notes}</span></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-title">Stok & Fiyat</div>
      <div class="detail-row"><span class="detail-label">Mevcut Stok</span><span class="detail-value" style="font-size:18px;font-family:'Syne',sans-serif;color:${s==='out'?'var(--red)':s==='low'?'var(--yellow)':'var(--green)'}">${p.qty}</span></div>
      <div class="detail-row"><span class="detail-label">Kritik Seviye</span><span class="detail-value">${p.min} adet</span></div>
      <div class="detail-row"><span class="detail-label">Durum</span><span class="detail-value"><span class="status-dot status-${s}"></span>${getStatusLabel(s)}</span></div>
      <div class="detail-row"><span class="detail-label">Birim Fiyat</span><span class="detail-value">₺${p.price.toLocaleString('tr')}</span></div>
      <div class="detail-row"><span class="detail-label">Toplam Değer</span><span class="detail-value" style="color:var(--cyan);font-weight:600">₺${(p.qty * p.price).toLocaleString('tr')}</span></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-title">Uyumlu Yazıcı Modelleri (${p.printers.length})</div>
      <div class="printer-grid">
        ${p.printers.map(pr => `<span class="printer-badge">🖨 ${pr}</span>`).join('')}
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn btn-ghost" onclick="closeDetail()">Kapat</button>
      <button class="btn btn-ghost" style="color:var(--orange)" onclick="closeDetail();openEditModal(${p.id})">✏️ Düzenle</button>
      <button class="btn btn-primary" onclick="closeDetail();editQty(${p.id},1)">+ Stok Girişi</button>
    </div>`;

  document.getElementById('detailTitle').textContent = p.name + ' — ' + p.code;
  document.getElementById('detailOverlay').classList.add('open');
}

function closeDetail() {
  document.getElementById('detailOverlay').classList.remove('open');
}

/* ══════════════ ÜRÜN EKLE MODALİ ══════════════ */

function openModal() {
  document.getElementById('editId').value = '';
  document.getElementById('modalTitle').textContent = '✨ Yeni Ürün Ekle';
  ['fName','fCode','fQty','fPrice','fMin','fNotes','fPrinters'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('fType').value  = 'Toner';
  document.getElementById('fMarka').value = 'HP';
  document.getElementById('modalOverlay').classList.add('open');
}

function openEditModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  document.getElementById('editId').value    = p.id;
  document.getElementById('modalTitle').textContent = '✏️ Ürün Düzenle';
  document.getElementById('fName').value     = p.name;
  document.getElementById('fCode').value     = p.code;
  document.getElementById('fType').value     = p.type;
  document.getElementById('fMarka').value    = p.marka;
  document.getElementById('fQty').value      = p.qty;
  document.getElementById('fPrice').value    = p.price;
  document.getElementById('fMin').value      = p.min;
  document.getElementById('fNotes').value    = p.notes;
  document.getElementById('fPrinters').value = p.printers.join('\n');
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function closeModalOnBg(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

function closeDetailOnBg(e) {
  if (e.target === document.getElementById('detailOverlay')) closeDetail();
}

function saveProduct() {
  const editId   = document.getElementById('editId').value;
  const name     = document.getElementById('fName').value.trim();
  const code     = document.getElementById('fCode').value.trim();
  const type     = document.getElementById('fType').value;
  const marka    = document.getElementById('fMarka').value;
  const qty      = parseInt(document.getElementById('fQty').value)   || 0;
  const price    = parseFloat(document.getElementById('fPrice').value) || 0;
  const min      = parseInt(document.getElementById('fMin').value)    || 5;
  const notes    = document.getElementById('fNotes').value.trim();
  const printersRaw = document.getElementById('fPrinters').value;
  const printers = printersRaw.split('\n').map(s => s.trim()).filter(Boolean);

  if (!name) { showToast('❗ Ürün adı zorunlu', 'var(--red)'); return; }
  if (!code) { showToast('❗ Ürün kodu zorunlu', 'var(--red)'); return; }
  if (!printers.length) { showToast('❗ En az 1 yazıcı modeli girin', 'var(--red)'); return; }

  if (editId) {
    // Güncelle
    const p = products.find(x => x.id === parseInt(editId));
    if (p) { Object.assign(p, { name, code, type, marka, qty, price, min, notes, printers }); }
    showToast('✅ Ürün güncellendi', 'var(--green)');
  } else {
    // Ekle
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, code, type, marka, qty, price, min, notes, printers });
    showToast('✨ Ürün eklendi!', 'var(--green)');
  }

  closeModal();
  renderTable();
  updateKpis();
  updateAlerts();
  updateDonut();
}

/* ══════════════ CSV DIŞA AKTARMA ══════════════ */

function exportData() {
  const header = 'Ürün Adı,Kod,Tür,Marka,Stok,Min Stok,Birim Fiyat,Toplam Değer,Durum,Uyumlu Yazıcılar';
  const lines  = [header];
  products.forEach(p => {
    lines.push(
      `"${p.name}","${p.code}","${p.type}","${p.marka}",${p.qty},${p.min},${p.price},${p.qty * p.price},"${getStatusLabel(getStatus(p))}","${p.printers.join(' | ')}"`
    );
  });
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = 'stokpro_toner_envanter_' + new Date().toISOString().slice(0, 10) + '.csv';
  a.click();
  showToast('📁 CSV dışa aktarıldı', 'var(--cyan)');
}

/* ══════════════ YARDIMCILAR ══════════════ */

let toastTimer;
function showToast(msg, color) {
  clearTimeout(toastTimer);
  document.getElementById('toastMsg').textContent         = msg;
  document.getElementById('toastDot').style.background    = color || 'var(--green)';
  const t = document.getElementById('toast');
  t.classList.add('show');
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

function renderBars(id, vals, color) {
  const max = Math.max(...vals);
  document.getElementById(id).innerHTML = vals.map(v =>
    `<div class="mini-bar" style="height:${Math.round((v / max) * 100)}%;background:${color};opacity:${(0.4 + 0.6 * (v / max)).toFixed(2)}"></div>`
  ).join('');
}
