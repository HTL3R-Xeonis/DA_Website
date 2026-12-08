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
   erst nach 5 Sekunden ohne Eingabe weiter. Mit "reduzierte Bewegung" läuft sie nie von selbst. */
document.querySelectorAll('.shots').forEach((strip) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;

    const STEP = 2640;
    const IDLE = 5000;
    let timer = null;
    let busyTimer = null;
    let busy = false;
    let lastUser = 0;
    let visible = false;
    let hovering = false;
    let focused = false;

    const items = () => Array.from(strip.querySelectorAll('.shot'));
    const padLeft = () => parseFloat(getComputedStyle(strip).scrollPaddingLeft) || 0;
    const canRun = () => visible && !document.hidden && !hovering && !focused;

    function schedule(delay) {
        clearTimeout(timer);
        if (canRun()) timer = setTimeout(tick, delay);
    }

    function tick() {
        if (!canRun()) return;
        const wait = IDLE - (Date.now() - lastUser);
        if (wait > 0) { schedule(wait + 50); return; }
        const list = items();
        const base = list.length ? list[0].offsetLeft : padLeft();
        const lefts = list.map((item) => item.offsetLeft - base);
        const max = strip.scrollWidth - strip.clientWidth;
        // nächstes Bild rechts von der aktuellen Stelle; am Ende geht es von vorn los
        let next = lefts.findIndex((left) => left > strip.scrollLeft + 8);
        if (strip.scrollLeft >= max - 4 || next === -1) next = 0;
        if (next !== 0 && Math.min(lefts[next], max) - strip.scrollLeft < 8) next = 0;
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
    document.addEventListener('visibilitychange', () => schedule(STEP));
    new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible) schedule(STEP); else clearTimeout(timer);
    }, { threshold: 0.3 }).observe(strip);
});

/* Architekturdiagramm: schon beim Darüberfahren mit der Maus auswählen (Klick, Touch und Tastatur
   funktionieren weiter über die Radio-Buttons). Kurze Verzögerung, damit die Auswahl nicht
   flackert, wenn die Maus nur quer über das Diagramm zum Text darunter fährt. */
document.querySelectorAll('.arch-box').forEach((box) => {
    box.querySelectorAll('.arch label[for]').forEach((label) => {
        let timer = null;
        label.addEventListener('mouseenter', () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                const radio = document.getElementById(label.getAttribute('for'));
                if (radio && !radio.checked) radio.checked = true;
            }, 140);
        });
        label.addEventListener('mouseleave', () => clearTimeout(timer));
    });
});
