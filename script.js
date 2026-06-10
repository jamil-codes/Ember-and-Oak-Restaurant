/* ─── NAV ─── */
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── HAMBURGER ─── */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ─── MENU TABS ─── */
document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
        // re-trigger reveal on new items
        document.querySelectorAll('#tab-' + tab.dataset.tab + ' .reveal').forEach(el => {
            el.classList.remove('visible');
            setTimeout(() => observer.observe(el), 10);
        });
    });
});

/* ─── REVEAL ON SCROLL ─── */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 80);
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ─── GALLERY LIGHTBOX ─── */
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        lbImg.src = item.dataset.src;
        lightbox.classList.add('open');
    });
});
document.getElementById('lightbox-close').addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.classList.remove('open'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

/* ─── FORM SUBMIT ─── */
document.getElementById('form-submit').addEventListener('click', () => {
    const fname = document.getElementById('fname').value.trim();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    if (!fname || !date || !time) {
        alert('Please fill in your name, preferred date, and time.');
        return;
    }
    document.getElementById('form-submit').style.display = 'none';
    document.getElementById('form-success').style.display = 'block';
});

/* ─── EMBER PARTICLE CANVAS ─── */
const canvas = document.getElementById('ember-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
    constructor() { this.reset(true); }
    reset(initial) {
        this.x = Math.random() * W;
        this.y = initial ? Math.random() * H : H + 10;
        this.r = 0.8 + Math.random() * 2.2;
        this.vy = -(0.4 + Math.random() * 1.2);
        this.vx = (Math.random() - 0.5) * 0.5;
        this.life = 0;
        this.maxLife = 120 + Math.random() * 180;
        this.hue = 20 + Math.random() * 30;
    }
    update() {
        this.x += this.vx + Math.sin(this.life * 0.07) * 0.3;
        this.y += this.vy;
        this.life++;
        if (this.life > this.maxLife || this.y < -20) this.reset(false);
    }
    draw() {
        const progress = this.life / this.maxLife;
        const alpha = progress < 0.15 ? progress / 0.15 : 1 - ((progress - 0.15) / 0.85);
        const grd = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 2.5);
        grd.addColorStop(0, `hsla(${this.hue}, 100%, 80%, ${alpha})`);
        grd.addColorStop(0.5, `hsla(${this.hue - 10}, 90%, 55%, ${alpha * 0.6})`);
        grd.addColorStop(1, `hsla(${this.hue - 20}, 80%, 35%, 0)`);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
    }
}

for (let i = 0; i < 90; i++) particles.push(new Particle());

function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();
