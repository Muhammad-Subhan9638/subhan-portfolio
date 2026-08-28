/**
 * Interactive Cyberpunk HUD Terminal (CLI Engine)
 * Custom tailored for Muhammad Subhan — WordPress & Shopify Specialist
 */

class CyberTerminal {
  constructor() {
    this.output = document.getElementById('terminal-output');
    this.input = document.getElementById('terminal-cmd-input');
    this.container = document.getElementById('cyber-terminal');
    this.history = [];
    this.historyIndex = -1;

    if (!this.input || !this.output) return;

    this.commands = {
      help: () => this.cmdHelp(),
      about: () => this.cmdAbout(),
      skills: () => this.cmdSkills(),
      shopify: () => this.cmdShopify(),
      wordpress: () => this.cmdWordpress(),
      projects: () => this.cmdProjects(),
      services: () => this.cmdServices(),
      contact: () => this.cmdContact(),
      matrix: () => this.cmdMatrix(),
      stats: () => this.cmdStats(),
      clear: () => this.cmdClear(),
      hire: () => this.cmdHire(),
      whoami: () => `<span class="text-cyan-400">client@subhan-network [ACCESS_LEVEL: CLIENT_VIP | STATUS: AUTHORIZED]</span>`,
      date: () => `<span class="text-yellow-400">TIMESTAMP: ${new Date().toISOString()} [TIMEZONE: PKT (UTC+5)]</span>`,
      quote: () => `<span class="italic text-pink-300">"A fast, conversion-optimized store doesn't just sell products; it builds an unstoppable brand." — Muhammad Subhan</span>`
    };

    this.init();
  }

  init() {
    this.input.addEventListener('keydown', (e) => {
      if (window.cyberAudio) window.cyberAudio.playTyping();

      if (e.key === 'Enter') {
        const command = this.input.value.trim().toLowerCase();
        this.executeCommand(command);
        if (command) {
          this.history.push(command);
          this.historyIndex = this.history.length;
        }
        this.input.value = '';
      } else if (e.key === 'ArrowUp') {
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      }
    });

    this.printInitialMessage();
  }

  printInitialMessage() {
    const banner = `
<div class="text-cyan-400 font-bold mb-1">SUBHAN_OS v4.0.0 [WORDPRESS & SHOPIFY ENGINE ONLINE]</div>
<div class="text-gray-400 text-xs mb-2">Welcome to <span class="text-white font-bold">Muhammad Subhan's</span> Cyber Deck. Type <span class="text-pink-400 font-bold">'help'</span>, <span class="text-cyan-300 font-bold">'shopify'</span>, or <span class="text-green-400 font-bold">'wordpress'</span> to inspect store capabilities.</div>
<div class="h-px bg-cyan-500/20 my-2"></div>`;
    this.output.innerHTML = banner;
  }

  executeCommand(cmd) {
    if (!cmd) return;

    if (window.cyberAudio) window.cyberAudio.playClick();

    const cmdRow = `<div class="flex items-center gap-2 mt-2 text-white/90">
      <span class="text-pink-500 font-bold">subhan@ecom-deck:~$</span>
      <span class="text-cyan-300">${this.escapeHtml(cmd)}</span>
    </div>`;

    this.output.innerHTML += cmdRow;

    if (this.commands[cmd]) {
      const response = this.commands[cmd]();
      if (response) {
        this.output.innerHTML += `<div class="mt-1 mb-2 text-gray-300">${response}</div>`;
      }
    } else {
      if (window.cyberAudio) window.cyberAudio.playError();
      this.output.innerHTML += `<div class="mt-1 mb-2 text-red-400">Directive not recognized: '<span class="text-white">${this.escapeHtml(cmd)}</span>'. Type <span class="text-cyan-300 font-bold">'help'</span> for directive list.</div>`;
    }

    this.output.scrollTop = this.output.scrollHeight;
  }

  cmdHelp() {
    return `
<div class="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs py-1">
  <div><span class="text-cyan-400 font-bold">help</span> - Command directory</div>
  <div><span class="text-cyan-400 font-bold">about</span> - Subhan bio & profile</div>
  <div><span class="text-cyan-400 font-bold">shopify</span> - Shopify & Liquid mastery</div>
  <div><span class="text-cyan-400 font-bold">wordpress</span> - WP & WooCommerce stack</div>
  <div><span class="text-cyan-400 font-bold">services</span> - E-Commerce services</div>
  <div><span class="text-cyan-400 font-bold">projects</span> - Deployed live stores</div>
  <div><span class="text-cyan-400 font-bold">skills</span> - Full technical matrix</div>
  <div><span class="text-cyan-400 font-bold">matrix</span> - Digital matrix rain</div>
  <div><span class="text-cyan-400 font-bold">hire</span> - Start store project</div>
  <div><span class="text-cyan-400 font-bold">clear</span> - Flush screen buffer</div>
</div>`;
  }

  cmdAbout() {
    return `
<div class="border-l-2 border-cyan-400 pl-3 my-1">
  <p class="text-cyan-300 font-bold">Name: Muhammad Subhan</p>
  <p class="text-pink-400 text-xs font-bold">Title: Elite WordPress & Shopify Developer // E-Commerce Architect</p>
  <p class="text-gray-300 text-xs mt-1">Specialized in developing custom Shopify 2.0 Liquid themes, WooCommerce bespoke architectures, speed optimization (95+ Google PageSpeed), and high-converting modern digital stores.</p>
</div>`;
  }

  cmdShopify() {
    return `
<div class="text-xs space-y-1 my-1">
  <div class="text-green-400 font-bold">[SHOPIFY 2.0 CAPABILITIES]</div>
  <div>- Custom Liquid Theme Development from Figma / Adobe XD / PSD</div>
  <div>- Custom Sections & JSON Schema with Dynamic Blocks</div>
  <div>- AJAX Slide-in Cart Drawers with Upsells & Cross-sell Mechanics</div>
  <div>- Shopify App Integrations (Klaviyo, Recharge, Judge.me, Loox)</div>
  <div>- Headless Shopify Storefronts with Next.js & GraphQL</div>
</div>`;
  }

  cmdWordpress() {
    return `
<div class="text-xs space-y-1 my-1">
  <div class="text-cyan-400 font-bold">[WORDPRESS & WOOCOMMERCE CAPABILITIES]</div>
  <div>- Custom WordPress Theme Development with PHP & Tailwind</div>
  <div>- Advanced WooCommerce Architecture & Custom Checkout Gateways</div>
  <div>- Advanced Custom Fields (ACF Pro) & Custom Post Types</div>
  <div>- Page Builders Mastery: Elementor Pro, Gutenberg Block Editor, Bricks</div>
  <div>- Speed Optimization (Redis, LiteSpeed Cache, Asset Minification)</div>
</div>`;
  }

  cmdServices() {
    return `
<div class="text-xs space-y-1 my-1">
  <div>1. <span class="text-cyan-300 font-bold">Full Shopify Store Creation</span> — From scratch to high-converting launch</div>
  <div>2. <span class="text-cyan-300 font-bold">Custom WordPress / WooCommerce Dev</span> — Bespoke design & functionality</div>
  <div>3. <span class="text-cyan-300 font-bold">Speed & Core Web Vitals Optimization</span> — Achieve 90-100 PageSpeed scores</div>
  <div>4. <span class="text-cyan-300 font-bold">Theme Customization & Bug Fixes</span> — Liquid, PHP, JS, and CSS tailoring</div>
  <div>5. <span class="text-cyan-300 font-bold">Store Migration</span> — Seamless transfer between Shopify, WooCommerce, or Custom</div>
</div>`;
  }

  cmdSkills() {
    return `
<div class="text-xs space-y-1 my-1">
  <div><span class="text-green-400 font-bold">[E-COMMERCE]</span> Shopify 2.0, Liquid, WooCommerce, Stripe, PayPal, Klaviyo</div>
  <div><span class="text-cyan-400 font-bold">[CMS & CORE]</span> WordPress, PHP 8.x, MySQL, ACF Pro, Elementor Pro, Gutenberg</div>
  <div><span class="text-purple-400 font-bold">[FRONTEND]</span> HTML5, CSS3/Tailwind, Modern JavaScript ES6+, AJAX, WebGL</div>
  <div><span class="text-yellow-400 font-bold">[OPTIMIZATION]</span> Core Web Vitals, SEO Structure, Cloudflare CDN, Redis Cache</div>
</div>`;
  }

  cmdProjects() {
    return `
<div class="text-xs space-y-1 my-1">
  <div>1. <span class="text-cyan-300 font-bold">Aura Luxe</span> - Luxury Shopify 2.0 Fashion Store <span class="text-green-400">[98 PageSpeed]</span></div>
  <div>2. <span class="text-cyan-300 font-bold">Apex Prime</span> - High-Conversion WooCommerce Powerhouse <span class="text-cyan-400">[LIVE]</span></div>
  <div>3. <span class="text-cyan-300 font-bold">Velox Headless</span> - Next.js + Shopify Storefront <span class="text-pink-400">[SUB-SECOND LOAD]</span></div>
  <div>4. <span class="text-cyan-300 font-bold">EstateVision</span> - Bespoke WordPress Real Estate Portal <span class="text-yellow-400">[DEPLOYED]</span></div>
</div>`;
  }

  cmdContact() {
    return `
<div class="text-xs space-y-1 my-1 text-cyan-200">
  <div><span class="text-pink-400 font-bold">Developer:</span> Muhammad Subhan</div>
  <div><span class="text-pink-400 font-bold">Direct Email:</span> subhan.developer@gmail.com</div>
  <div><span class="text-green-400 font-bold">WhatsApp / Phone:</span> +92 300 0000000</div>
  <div><span class="text-cyan-400 font-bold">Availability:</span> Open for high-impact Client Projects, Store Revamps & Retainers</div>
</div>`;
  }

  cmdStats() {
    return `
<div class="text-xs space-y-1 my-1 font-mono">
  <div>STORES LAUNCHED: <span class="text-green-400">150+ SUCCESSFUL BUILDS</span></div>
  <div>AVERAGE SPEED SCORE: <span class="text-yellow-400">96 / 100 GOOGLE PAGESPEED</span></div>
  <div>CLIENT REVENUE GENERATED: <span class="text-cyan-400">$10M+</span></div>
  <div>SYSTEM INTEGRITY: <span class="text-green-400">100% ONLINE</span></div>
</div>`;
  }

  cmdMatrix() {
    if (window.particleEngine) {
      const active = window.particleEngine.toggleMatrixMode();
      return `<span class="text-green-400 font-bold">Digital Matrix Stream: ${active ? 'ACTIVATED [MATRIX RUNNING]' : 'DEACTIVATED [PARTICLES RESTORED]'}</span>`;
    }
    return 'Matrix engine not found.';
  }

  cmdHire() {
    if (window.cyberAudio) window.cyberAudio.playSuccess();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    return `<span class="text-green-400 font-bold">Navigating to Muhammad Subhan's Direct Project Transmission Deck...</span>`;
  }

  cmdClear() {
    this.output.innerHTML = '';
    return '';
  }

  escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m]));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.cyberTerminal = new CyberTerminal();
});
