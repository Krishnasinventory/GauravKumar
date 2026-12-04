/* =========================================================
   Gaurav Kumar Portfolio - Interactive Scripts
   Handles theme toggle, sticky/tab navigation, research filters,
   artifact modals, typing animation, 3D tilt, & particle canvas.
   ========================================================= */

if (window.lucide) {
  lucide.createIcons();
}

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });
}

// Tab & Header Nav Switching
function switchTab(tabId) {
  document.querySelectorAll('.panel-view').forEach((panel) => {
    panel.classList.remove('active');
  });
  const target = document.getElementById('panel-' + tabId);
  if (target) {
    target.classList.add('active');
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.tab === tabId);
  });

  if (mobileNav && !mobileNav.classList.contains('hidden')) {
    mobileNav.classList.add('hidden');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Filter Research Items
function filterResearch(category) {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    const isActive = btn.dataset.filter === category;
    btn.classList.toggle('bg-accent', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('bg-slate-100', !isActive);
    btn.classList.toggle('dark:bg-[#323442]', !isActive);
    btn.classList.toggle('text-slate-700', !isActive);
    btn.classList.toggle('dark:text-slate-300', !isActive);
  });

  const pubBlock = document.getElementById('publications-block');
  const projBlock = document.getElementById('projects-block');
  if (!pubBlock || !projBlock) return;

  if (category === 'all') {
    pubBlock.style.display = 'block';
    projBlock.style.display = 'block';
  } else if (category === 'publication') {
    pubBlock.style.display = 'block';
    projBlock.style.display = 'none';
  } else {
    pubBlock.style.display = 'none';
    projBlock.style.display = 'block';
  }
}

// Artifact Modal Controls
function openModal(title, imgSrc, desc, tags) {
  const modalTitle = document.getElementById('modal-title');
  const modalImg = document.getElementById('modal-img');
  const modalDesc = document.getElementById('modal-desc');
  const tagsEl = document.getElementById('modal-tags');
  const modal = document.getElementById('artifact-modal');

  if (!modal || !modalTitle || !modalImg || !modalDesc || !tagsEl) return;

  modalTitle.textContent = title;
  modalImg.src = imgSrc;
  modalImg.alt = title;
  modalDesc.textContent = desc;
  tagsEl.innerHTML = '';

  tags.forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'px-3 py-1 rounded-lg bg-accent/15 text-accent text-xs font-semibold';
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('artifact-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

const modalBackdrop = document.getElementById('artifact-modal');
if (modalBackdrop) {
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target.id === 'artifact-modal') closeModal();
  });
}

// Contact Form Handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('c-name');
    const name = nameInput ? nameInput.value.trim() : '';
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    if (toast && toastMsg) {
      toastMsg.textContent = `Thanks ${name || 'there'}! Your message is ready to send to gaurav22@iiserb.ac.in.`;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 4200);
    }
    contactForm.reset();
  });
}

// Typing Animation
const words = ['Fact-Checking.', 'Multimodal NLP.', 'LLM Reasoning.', 'Agentic AI.'];
let wordIdx = 0;
let charIdx = 0;
let deleting = false;
const typedEl = document.getElementById('typed-role');

function typeLoop() {
  if (!typedEl) return;
  const current = words[wordIdx];
  if (!deleting) {
    charIdx++;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIdx--;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      wordIdx = (wordIdx + 1) % words.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
setTimeout(typeLoop, 900);

// Subtle 3D Tilt on Hero Portrait
const tiltEl = document.getElementById('hero-tilt');
if (tiltEl) {
  tiltEl.addEventListener('mousemove', (e) => {
    const rect = tiltEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    tiltEl.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
  });
  tiltEl.addEventListener('mouseleave', () => {
    tiltEl.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
  });
}

// Connected-Dots Particle Background
const canvas = document.getElementById('particles-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let dots = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(55, Math.floor((canvas.width * canvas.height) / 24000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 1
    }));
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = document.documentElement.classList.contains('dark');
    const dotColor = isDark ? 'rgba(242, 102, 65, 0.35)' : 'rgba(242, 102, 65, 0.25)';
    const lineColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(47, 52, 62, 0.06)';

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
      if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < dots.length; j++) {
        const d2 = dots[j];
        const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d2.x, d2.y);
          ctx.strokeStyle = lineColor;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('load', () => {
    resizeCanvas();
    drawParticles();
  });
}
