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

/* Screenshot-Leiste: mit der Maus ziehen (Touch und Trackpad scrollen von selbst) */
document.querySelectorAll('.shots').forEach((strip) => {
    let startX = 0;
    let startLeft = 0;
    let dragging = false;

    strip.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        dragging = true;
        startX = event.clientX;
        startLeft = strip.scrollLeft;
        strip.classList.add('is-dragging');
        strip.setPointerCapture(event.pointerId);
    });

    strip.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        strip.scrollLeft = startLeft - (event.clientX - startX);
    });

    const stop = (event) => {
        if (!dragging) return;
        dragging = false;
        strip.classList.remove('is-dragging');
        if (strip.hasPointerCapture(event.pointerId)) strip.releasePointerCapture(event.pointerId);
    };
    strip.addEventListener('pointerup', stop);
    strip.addEventListener('pointercancel', stop);
});
