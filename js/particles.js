/**
 * Interactive Neural Particle & Cyber Constellation Engine
 */

class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: -1000, y: -1000, radius: 150 };
    this.matrixMode = false;
    this.matrixDrops = [];
    this.matrixChars = '01010101XYZ0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノ';
    this.animId = null;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    this.createParticles();
    this.initMatrix();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    const count = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 12000), 90);

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 2.5 + 1,
        color: Math.random() > 0.3 ? '#00f0ff' : '#ff0055',
        pulse: Math.random() * Math.PI,
        pulseSpeed: 0.02 + Math.random() * 0.03
      });
    }
  }

  initMatrix() {
    const columns = Math.floor(this.canvas.width / 20);
    this.matrixDrops = [];
    for (let i = 0; i < columns; i++) {
      this.matrixDrops[i] = Math.floor(Math.random() * -50);
    }
  }

  toggleMatrixMode() {
    this.matrixMode = !this.matrixMode;
    if (this.matrixMode) {
      this.initMatrix();
    }
    return this.matrixMode;
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    if (this.matrixMode) {
      // Digital Matrix Rain Mode
      this.ctx.fillStyle = 'rgba(5, 8, 17, 0.2)';
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      this.ctx.fillStyle = '#00ff66';
      this.ctx.font = '14px Share Tech Mono, monospace';

      for (let i = 0; i < this.matrixDrops.length; i++) {
        const char = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
        const x = i * 20;
        const y = this.matrixDrops[i] * 20;

        // Glowing white head
        if (Math.random() > 0.8) {
          this.ctx.fillStyle = '#ffffff';
        } else {
          this.ctx.fillStyle = '#00ff66';
        }

        this.ctx.fillText(char, x, y);

        if (y > this.canvas.height && Math.random() > 0.975) {
          this.matrixDrops[i] = 0;
        }
        this.matrixDrops[i]++;
      }
    } else {
      // Futuristic Neural Particle Constellation
      const pLen = this.particles.length;

      for (let i = 0; i < pLen; i++) {
        const p = this.particles[i];

        // Movement
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around bounds
        if (p.x < 0) p.x = this.canvas.width;
        if (p.x > this.canvas.width) p.x = 0;
        if (p.y < 0) p.y = this.canvas.height;
        if (p.y > this.canvas.height) p.y = 0;

        // Mouse interaction (Repulsion / Attraction field)
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.mouse.radius) {
          const force = (1 - dist / this.mouse.radius) * 1.5;
          p.x -= (dx / dist) * force;
          p.y -= (dy / dist) * force;
        }

        // Pulsing size
        p.pulse += p.pulseSpeed;
        const currentSize = p.size + Math.sin(p.pulse) * 0.6;

        // Render Particle
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, Math.max(0.5, currentSize), 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = p.color;
        this.ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < pLen; j++) {
          const p2 = this.particles[j];
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (cdist < 120) {
            const alpha = (1 - cdist / 120) * 0.25;
            this.ctx.beginPath();
            this.ctx.moveTo(p.x, p.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            this.ctx.lineWidth = 0.75;
            this.ctx.shadowBlur = 0;
            this.ctx.stroke();
          }
        }

        // Connect to mouse pointer
        if (dist < this.mouse.radius) {
          const mAlpha = (1 - dist / this.mouse.radius) * 0.45;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(this.mouse.x, this.mouse.y);
          this.ctx.strokeStyle = `rgba(255, 0, 85, ${mAlpha})`;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      }
    }

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.particleEngine = new ParticleEngine('particle-canvas');
});
