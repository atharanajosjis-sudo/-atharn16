// ===== Tahun =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Elemen =====
const openSheetBtn  = document.getElementById('openSheetBtn');
const closeSheetBtn = document.getElementById('closeSheetBtn');
const bottomSheet   = document.getElementById('bottomSheet');
const overlay       = document.getElementById('overlay');
const sheetTitle    = document.getElementById('sheetTitle');

const views    = document.querySelectorAll('.view');
const navLinks = document.querySelectorAll('.nav-link');
const navBtns  = document.querySelectorAll('[data-nav]');

const titles = {
  home:      'Home',
  layanan:   'Layanan',
  harga:     'Harga',
  portfolio: 'Portfolio',
  faq:       'FAQ',
  booking:   'Booking',
  tentang:   'Tentang Saya',
  kontak:    'Kontak',
};

// ===== Navigasi view =====
function navigate(page) {
  views.forEach((v) => v.classList.toggle('active', v.dataset.view === page));
  navLinks.forEach((l) => l.classList.toggle('active', l.dataset.nav === page));
  sheetTitle.textContent = titles[page] || 'Menu';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Buka / Tutup Sheet =====
function openSheet() {
  bottomSheet.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => closeSheetBtn.focus(), 300);
}
function closeSheet() {
  bottomSheet.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

openSheetBtn.addEventListener('click', openSheet);
closeSheetBtn.addEventListener('click', closeSheet);
overlay.addEventListener('click', closeSheet);

// ===== Semua tombol data-nav =====
navBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    navigate(btn.dataset.nav);
    closeSheet();
  });
});

// ===== ESC =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && bottomSheet.classList.contains('active')) closeSheet();
});

// ===== Swipe down =====
let startY = 0, currentY = 0, isDragging = false;
bottomSheet.addEventListener('touchstart', (e) => {
  startY = e.touches[0].clientY;
  isDragging = true;
}, { passive: true });
bottomSheet.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  currentY = e.touches[0].clientY;
  const delta = currentY - startY;
  if (delta > 0) bottomSheet.style.transform = `translateY(${delta}px)`;
}, { passive: true });
bottomSheet.addEventListener('touchend', () => {
  if (!isDragging) return;
  isDragging = false;
  const delta = currentY - startY;
  bottomSheet.style.transform = '';
  if (delta > 120) closeSheet();
  startY = 0;
  currentY = 0;
});

// ===== Form kontak =====
const form     = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama  = form.nama.value.trim();
  const email = form.email.value.trim();
  const pesan = form.pesan.value.trim();
  if (!nama || !email || !pesan) {
    formNote.style.color = '#ff6b6b';
    formNote.textContent = 'Mohon isi semua field ya!';
    return;
  }
  formNote.style.color = '#7ee787';
  formNote.textContent = `Terima kasih, ${nama}! Pesan kamu sudah terkirim. 🚀`;
  form.reset();
  setTimeout(() => { formNote.textContent = ''; }, 4000);
});

// ===== Form booking =====
const bookingForm = document.getElementById('bookingForm');
const bookingNote = document.getElementById('bookingNote');
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = bookingForm.nama.value.trim();
  const wa   = bookingForm.wa.value.trim();
  const tgl  = bookingForm.tanggal.value;
  const jam  = bookingForm.jam.value;
  const topik = bookingForm.topik.value;

  if (!nama || !wa || !tgl || !jam || !topik) {
    bookingNote.style.color = '#ff6b6b';
    bookingNote.textContent = 'Mohon lengkapi semua data ya!';
    return;
  }
  bookingNote.style.color = '#7ee787';
  bookingNote.textContent = `Booking berhasil! ${nama}, ${tgl} jam ${jam} (${topik}). Saya akan hubungi via WA. ✅`;
  bookingForm.reset();
  setTimeout(() => { bookingNote.textContent = ''; }, 5000);
});

// ===== Kalkulator harga =====
const calcType  = document.getElementById('calcType');
const calcPages = document.getElementById('calcPages');
const calcAnim  = document.getElementById('calcAnim');
const calcSEO   = document.getElementById('calcSEO');
const calcAdmin = document.getElementById('calcAdmin');
const calcPay   = document.getElementById('calcPay');
const calcResult = document.getElementById('calcResult');

function formatRupiah(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

function hitungHarga() {
  let total = parseInt(calcType.value) || 0;
  const pages = parseInt(calcPages.value) || 1;
  if (pages > 1) total += (pages - 1) * 150000;

  if (calcAnim.checked)  total += parseInt(calcAnim.value);
  if (calcSEO.checked)   total += parseInt(calcSEO.value);
  if (calcAdmin.checked) total += parseInt(calcAdmin.value);
  if (calcPay.checked)   total += parseInt(calcPay.value);

  calcResult.textContent = formatRupiah(total);
}

[calcType, calcPages, calcAnim, calcSEO, calcAdmin, calcPay].forEach((el) => {
  el.addEventListener('input', hitungHarga);
  el.addEventListener('change', hitungHarga);
});
hitungHarga();