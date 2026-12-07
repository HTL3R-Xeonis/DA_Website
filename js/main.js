const THEME_KEY = 'xeonis-theme';
const themeToggle = document.querySelector('.theme-toggle');
const heroLogo = document.getElementById('heroLogo');

function applyLogoForTheme(theme) {
    if (!heroLogo) return;
    const src = theme === 'light' ? heroLogo.dataset.logoLight : heroLogo.dataset.logoDark;
    if (src) heroLogo.setAttribute('src', src);
}

applyLogoForTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const next = isLight ? 'dark' : 'light';

        if (next === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        localStorage.setItem(THEME_KEY, next);
        applyLogoForTheme(next);
    });
}

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.14
});

revealElements.forEach((element) => revealObserver.observe(element));

/* Screenshot-Leiste: wandert von rechts nach links von Bild zu Bild. Sobald jemand die Leiste
   selbst bedient (Maus, Finger, Rad, Tastatur, Bildlaufleiste), bleibt sie stehen und läuft
   erst nach 10 Sekunden ohne Eingabe weiter. Mit "reduzierte Bewegung" läuft sie nie von selbst. */
document.querySelectorAll('.shots').forEach((strip) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    const STEP = 5000;
    const IDLE = 10000;
    const en = document.documentElement.lang === 'en';
    let timer = null;
    let busyTimer = null;
    let busy = false;
    let lastUser = 0;
    let visible = false;
    let hovering = false;
    let focused = false;
    let off = false;

    const wrap = document.createElement('div');
    wrap.className = 'shots-controls';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'shots-toggle';
    toggle.setAttribute('aria-pressed', 'false');
    const label = () => {
        toggle.textContent = off ? (en ? 'Play' : 'Abspielen') : 'Pause';
        toggle.setAttribute('aria-pressed', String(off));
    };
    label();
    wrap.appendChild(toggle);
    strip.insertAdjacentElement('afterend', wrap);

    const items = () => Array.from(strip.querySelectorAll('.shot'));
    const padLeft = () => parseFloat(getComputedStyle(strip).scrollPaddingLeft) || 0;
    const canRun = () => !off && visible && !document.hidden && !hovering && !focused;

    function schedule(delay) {
        clearTimeout(timer);
        if (canRun()) timer = setTimeout(tick, delay);
    }

    function tick() {
        if (!canRun()) return;
        const wait = IDLE - (Date.now() - lastUser);
        if (wait > 0) { schedule(wait + 50); return; }
        const base = padLeft();
        const lefts = items().map((item) => item.offsetLeft - base);
        const here = lefts.reduce((best, left, i) => (Math.abs(left - strip.scrollLeft) < Math.abs(lefts[best] - strip.scrollLeft) ? i : best), 0);
        const next = (here + 1) % lefts.length;
        const max = strip.scrollWidth - strip.clientWidth;
        busy = true;
        clearTimeout(busyTimer);
        busyTimer = setTimeout(() => { busy = false; }, next === 0 ? 2000 : 1100);
        strip.scrollTo({ left: Math.max(0, Math.min(lefts[next], max)), behavior: 'smooth' });
        schedule(STEP);
    }

    function user() {
        lastUser = Date.now();
        schedule(IDLE + 50);
    }

    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((name) => strip.addEventListener(name, user, { passive: true }));
    strip.addEventListener('scroll', () => { if (!busy) user(); }, { passive: true });
    strip.addEventListener('mouseenter', () => { hovering = true; clearTimeout(timer); });
    strip.addEventListener('mouseleave', () => { hovering = false; user(); });
    strip.addEventListener('focusin', () => { focused = true; clearTimeout(timer); });
    strip.addEventListener('focusout', () => { focused = false; user(); });
    toggle.addEventListener('click', () => {
        off = !off;
        label();
        if (off) clearTimeout(timer); else { lastUser = 0; schedule(STEP); }
    });
    document.addEventListener('visibilitychange', () => schedule(STEP));
    new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) schedule(STEP); else clearTimeout(timer);
    }, { threshold: 0.3 }).observe(strip);
});
