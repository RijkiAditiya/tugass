// ========== COUNTER ANIMASI ==========
const counters = document.querySelectorAll('.counter-number');
const speed = 200;

const animateCounters = () => {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / speed;
    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(animateCounters, 20);
    } else {
      counter.innerText = target;
    }
  });
};

const observerOptions = { threshold: 0.5 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const counterSection = document.querySelector('.counter-section');
if (counterSection) observer.observe(counterSection);

// ========== TESTIMONI SWIPER ==========
new Swiper('.testimoni-swiper', {
  loop: true,
  autoplay: { delay: 4500, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  slidesPerView: 1,
  spaceBetween: 20,
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 25 },
    1024: { slidesPerView: 3, spaceBetween: 30 }
  }
});

// ========== MOBILE NAVBAR ==========
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (navLinks.classList.contains('show')) navLinks.classList.remove('show');
    }
  });
});

// ========== ACTIVE LINK ON SCROLL ==========
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('#home, #hewan, #supplies, #gallery, #testimoni, #tips, #kontak');
  const navLi = document.querySelectorAll('.nav-links li a');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) current = section.getAttribute('id');
  });
  navLi.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// ========== MUSIC TOGGLE ==========
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let musicPlaying = false;

if (musicToggle && bgMusic) {
  musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
      bgMusic.pause();
      musicToggle.innerHTML = '<i class="fas fa-music"></i><span class="music-text">Musik</span>';
    } else {
      bgMusic.play().catch(e => console.log('Autoplay diblokir browser'));
      musicToggle.innerHTML = '<i class="fas fa-stop"></i><span class="music-text">Stop</span>';
    }
    musicPlaying = !musicPlaying;
  });
}

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll('.pet-card, .gallery-item, .supply-item, .testimoni-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  revealObserver.observe(el);
});
// ========== MODAL ADOPSI ==========
const modal = document.getElementById('adopsiModal');
const closeModal = document.getElementById('closeModal');
const modalHewanName = document.getElementById('modalHewanName');
const adopsiForm = document.getElementById('adopsiForm');
const toastNotif = document.getElementById('toastNotif');

let selectedPet = '';

function openAdopsiModal(petName) {
  selectedPet = petName;
  modalHewanName.innerHTML = `<i class="fas fa-heart" style="color:#FF6B6B;"></i> Anda akan mengadopsi: <strong style="color:#F9A26C;">${petName}</strong>`;
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function closeAdopsiModal() {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  adopsiForm.reset();
}

// Hubungkan tombol adopsi dengan modal
document.querySelectorAll('.adopt-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const petCard = btn.closest('.pet-card');
    const petNameElement = petCard.querySelector('.pet-name');
    let petName = '';
    if (petNameElement) {
      petName = petNameElement.childNodes[petNameElement.childNodes.length - 1].textContent.trim();
    }
    openAdopsiModal(petName);
  });
});

closeModal.addEventListener('click', closeAdopsiModal);

window.addEventListener('click', (e) => {
  if (e.target === modal) closeAdopsiModal();
});

// Submit form
adopsiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const nama = document.getElementById('namaLengkap').value;
  
  // Simpan data (bisa dikirim ke server nanti)
  console.log('Data Adopsi:', { hewan: selectedPet, nama });
  
  toastNotif.classList.add('show');
  closeAdopsiModal();
  
  setTimeout(() => {
    toastNotif.classList.remove('show');
  }, 3000);
});