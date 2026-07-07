const WHATSAPP_NUMBER = '27800123456';
const WHATSAPP_MESSAGE = 'Hi FlowPro! I need a plumbing quote.';

function openQuoteModal() {
  document.getElementById('quoteModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuoteModal() {
  document.getElementById('quoteModal').classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => {
    document.getElementById('quoteForm').style.display = 'block';
    document.getElementById('quoteSuccess').style.display = 'none';
    document.getElementById('quoteForm').reset();
    resetPhotoPreviews();
  }, 300);
}

function openWhatsApp() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  window.open(url, '_blank');
}

function toggleMobileNav() {
  const links = document.getElementById('navLinks');
  const btn = document.getElementById('hamburgerBtn');
  const isOpen = links.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

function closeMobileNav() {
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('hamburgerBtn').classList.remove('open');
  document.getElementById('hamburgerBtn').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

// ── PHOTO UPLOAD PREVIEW ──────────────────────────────────
let quotePhotos = [];

function renderPhotoPreviews() {
  const preview = document.getElementById('photoPreview');
  preview.innerHTML = '';
  quotePhotos.forEach((file, i) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const thumb = document.createElement('div');
      thumb.className = 'photo-thumb';
      thumb.innerHTML = `<img src="${e.target.result}" alt="${file.name}"><button type="button" class="photo-thumb-remove" aria-label="Remove photo">✕</button>`;
      thumb.querySelector('.photo-thumb-remove').addEventListener('click', (ev) => {
        ev.preventDefault();
        quotePhotos.splice(i, 1);
        renderPhotoPreviews();
      });
      preview.appendChild(thumb);
    };
    reader.readAsDataURL(file);
  });
}

function resetPhotoPreviews() {
  quotePhotos = [];
  document.getElementById('photoPreview').innerHTML = '';
}

function setupPhotoUpload() {
  const drop = document.getElementById('photoDrop');
  const input = document.getElementById('photo');
  if (!drop || !input) return;

  input.addEventListener('change', () => {
    quotePhotos = quotePhotos.concat(Array.from(input.files));
    renderPhotoPreviews();
    input.value = '';
  });

  ['dragover', 'dragleave', 'drop'].forEach((evt) => {
    drop.addEventListener(evt, (e) => {
      e.preventDefault();
      drop.classList.toggle('drag', evt === 'dragover');
      if (evt === 'drop' && e.dataTransfer.files.length) {
        quotePhotos = quotePhotos.concat(Array.from(e.dataTransfer.files));
        renderPhotoPreviews();
      }
    });
  });
}

function buildQuoteWhatsAppMessage() {
  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const area = document.getElementById('area').value.trim();
  const service = document.getElementById('service').value;
  const details = document.getElementById('details').value.trim();

  let msg = `Hi FlowPro! I'd like a quote.\n\n`;
  msg += `Name: ${fname} ${lname}\n`;
  msg += `Phone: ${phone}\n`;
  if (area) msg += `Area: ${area}\n`;
  msg += `Job type: ${service}\n`;
  if (details) msg += `Details: ${details}\n`;
  if (quotePhotos.length) {
    msg += `\n📷 I have ${quotePhotos.length} photo${quotePhotos.length > 1 ? 's' : ''} of the problem — attaching ${quotePhotos.length > 1 ? 'them' : 'it'} here in the chat.\n`;
  }
  return msg;
}

function handleQuoteSubmit(e) {
  e.preventDefault();

  // Send the captured details to FlowPro's WhatsApp — this is what actually
  // gets the lead to a real person, since there's no backend on this site.
  const message = buildQuoteWhatsAppMessage();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');

  document.getElementById('successPhotoNote').style.display = quotePhotos.length ? 'inline' : 'none';
  document.getElementById('quoteForm').style.display = 'none';
  document.getElementById('quoteSuccess').style.display = 'block';
  setTimeout(closeQuoteModal, 3500);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('quoteModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('quoteModal')) closeQuoteModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuoteModal();
      closeMobileNav();
    }
  });

  document.getElementById('quoteForm').addEventListener('submit', handleQuoteSubmit);
  setupPhotoUpload();
});
