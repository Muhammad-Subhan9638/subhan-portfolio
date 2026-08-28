/**
 * Muhammad Subhan — WordPress & Shopify Developer Portfolio Controller
 * Real resume data integration
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Typing effect for roles
  initTypingEffect();

  // 2. Project Filter & Modal
  initProjectModals();

  // 3. Contact Form & Toast
  initContactForm();

  // 4. Mobile Menu Toggle
  initMobileMenu();
});

/* ==========================================================================
   1. TYPING EFFECT
   ========================================================================== */
function initTypingEffect() {
  const typedEl = document.getElementById('typed-text');
  if (!typedEl) return;

  const roles = [
    'WordPress Theme & Plugin Development',
    'Shopify Storefronts & Third-Party APIs',
    'Website Speed & Performance Optimization',
    'Pixel-Perfect High-Converting Landing Pages',
    'PHP Backend Scripting & Database Tuning'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typedEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 40;
    } else {
      typedEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 70;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 300;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   2. PROJECT DATA & MODAL SYSTEM (FROM CV WORK HISTORY)
   ========================================================================== */
const projectData = {
  1: {
    title: 'E-Commerce Shopify Store & API Automation',
    category: 'Shopify // Custom Theme & APIs',
    stats: 'Third-Party API Integration',
    desc: 'Engineered custom Shopify storefronts with seamless third-party API integrations for automated inventory synchronization and order processing accuracy. Configured secure payment gateways complying with international data privacy standards.',
    tech: ['Shopify', 'Liquid', 'JavaScript (ES6+)', 'REST APIs', 'Payment Gateways'],
    features: [
      'Automated real-time inventory and order processing API workflows',
      'Developed custom Shopify plugins to enhance checkout transaction reliability',
      'Configured secure multi-currency payment gateways',
      'Optimized loading speeds to reduce bounce rates and increase customer retention'
    ],
    liveUrl: '#',
    githubUrl: '#'
  },
  2: {
    title: 'Custom WordPress Theme & Plugin Suite',
    category: 'WordPress // Custom PHP Theme',
    stats: 'Custom Themes & Plugins',
    desc: 'Developed custom WordPress themes and bespoke plugins to improve website functionality and ensure a seamless, responsive user experience across all devices.',
    tech: ['WordPress', 'PHP 8.x', 'MySQL', 'JavaScript', 'CSS3 / HTML5'],
    features: [
      '100% bespoke WordPress themes tailored to client brand requirements',
      'Custom PHP plugins built for specific business logic and automation',
      'Optimized database queries to ensure sub-second response times',
      'Backend troubleshooting and operational uptime maintenance'
    ],
    liveUrl: '#',
    githubUrl: '#'
  },
  3: {
    title: 'High-Converting Lead Landing Pages',
    category: 'Landing Pages // CRO',
    stats: 'Pixel-Perfect UI',
    desc: 'Designed and developed pixel-perfect, eye-catching landing pages built with HTML5, CSS3, and JavaScript, focused on driving high user engagement and lead generation.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'CRO Principles'],
    features: [
      'Pixel-perfect translation from design mockups into responsive code',
      'Fast-loading assets and optimized script execution',
      'Interactive form validation with frictionless conversion flows',
      'Flawless cross-browser and mobile device compatibility'
    ],
    liveUrl: '#',
    githubUrl: '#'
  },
  4: {
    title: 'PHP Backend Scripts & Query Optimization',
    category: 'PHP // Database Tuning',
    stats: 'Fast Server Response',
    desc: 'Developed and maintained robust PHP scripts to improve website navigation and service capabilities. Integrated third-party APIs and streamlined database queries within PHP applications to significantly reduce load times.',
    tech: ['PHP', 'MySQL Query Tuning', 'REST APIs', 'Backend Debugging'],
    features: [
      'Optimized complex SQL queries reducing server overhead',
      'Integrated external REST APIs to extend application functionality',
      'Promptly resolved PHP code errors to maintain platform uptime',
      'Collaborated with frontend teams for seamless data binding'
    ],
    liveUrl: '#',
    githubUrl: '#'
  }
};

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-body');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-indigo-600', 'text-white');
        b.classList.add('bg-white/5', 'text-gray-300');
      });
      btn.classList.remove('bg-white/5', 'text-gray-300');
      btn.classList.add('bg-indigo-600', 'text-white');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Modal Open
  window.openProjectModal = function(id) {
    const data = projectData[id];
    if (!data || !modal || !modalContent) return;

    modalContent.innerHTML = `
      <div class="border-b border-white/10 pb-4 mb-4">
        <div class="flex items-center justify-between mb-2">
          <span class="badge-pill">${data.category}</span>
          <span class="text-xs font-mono text-emerald-400 font-semibold">${data.stats}</span>
        </div>
        <h2 class="text-2xl font-bold font-heading text-white">${data.title}</h2>
      </div>

      <p class="text-gray-300 mb-6 leading-relaxed text-sm md:text-base">${data.desc}</p>

      <div class="mb-6">
        <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Key Highlights:</h4>
        <ul class="space-y-2 text-sm text-gray-300">
          ${data.features.map(f => `<li class="flex items-center gap-2"><span class="text-indigo-400">✓</span> ${f}</li>`).join('')}
        </ul>
      </div>

      <div class="mb-6">
        <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Technologies Used:</h4>
        <div class="flex flex-wrap gap-2">
          ${data.tech.map(t => `<span class="bg-white/5 border border-white/10 text-gray-300 px-3 py-1 text-xs rounded-lg font-mono">${t}</span>`).join('')}
        </div>
      </div>

      <div class="flex flex-wrap gap-3 pt-4 border-t border-white/10">
        <a href="https://wa.me/923227835716" target="_blank" class="btn-whatsapp text-xs py-2 px-4">
          <i class="fab fa-whatsapp mr-1.5"></i> Discuss Project with Subhan
        </a>
      </div>
    `;

    modal.classList.add('active');
  };

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });
  }
}

/* ==========================================================================
   3. CONTACT FORM & TOAST
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const msg = document.getElementById('contact-msg').value;

    if (!name || !email || !msg) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    showToast('Message sent! Subhan will reply to your email shortly.');
    form.reset();
  });
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-xl border text-sm font-medium shadow-2xl flex items-center gap-3 backdrop-blur-xl transition-all duration-300 ${
    type === 'error' 
      ? 'bg-red-950/90 border-red-500/50 text-red-200' 
      : 'bg-gray-900/95 border-indigo-500/40 text-white'
  }`;
  
  toast.innerHTML = `
    <span class="${type === 'error' ? 'text-red-400' : 'text-indigo-400'}">
      <i class="fas ${type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i>
    </span>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

window.copyToClipboard = function(text, label) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} copied to clipboard!`);
  });
};

/* ==========================================================================
   4. MOBILE MENU
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    const links = menu.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
      });
    });
  }
}
