import { nama, foto, translations, metaData, skillsData, experiencesData, projectsData, educationData, certificationsData } from "./data.js";

// ============================================================
// 8. FUNGSI BAHASA
// ============================================================
let currentLang = localStorage.getItem('portfolio-lang') || 'id';

function t(field) {
    if (field && typeof field === 'object' && !Array.isArray(field)) {
    return field[currentLang] || field.id || '';
    }
    return field;
}

function applyTranslations() {
    const dict = translations[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    const backTop = document.getElementById('backToTop');
    if (backTop) backTop.title = dict.back_top;
    document.documentElement.lang = currentLang;
    document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}

function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('portfolio-lang', lang);
    document.body.classList.add('lang-changing');
    setTimeout(() => document.body.classList.remove('lang-changing'), 400);
    applyTranslations();
    renderAll();
}

// ============================================================
// 9. RENDER FUNCTIONS
// ============================================================
function staggerDelay(index) {
    return `style="animation: bounce-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.06}s both;"`;
}

function renderMeta() {
    const container = document.getElementById('hero-meta');
    container.innerHTML = metaData.map(m => {
    const text = typeof m.text === 'object' ? t(m.text) : m.text;
    if (m.link) {
        return `<a href="${m.link}" target="_blank" class="meta-badge"><span>${m.icon}</span><span>${text}</span></a>`;
    }
    return `<span class="meta-badge"><span>${m.icon}</span><span>${text}</span></span>`;
    }).join('');
}

function renderSkills() {
    const container = document.getElementById('skill-container');
    const list = skillsData[currentLang] || skillsData.id;
    container.innerHTML = list.map((skill, i) => `
    <div class="col-6 col-md-4 col-lg-3" ${staggerDelay(i)}>
        <div class="skill-item">${skill}</div>
    </div>
    `).join('');
}

function renderExperiences() {
    const container = document.getElementById('experience-container');
    container.innerHTML = experiencesData.map((exp, i) => {
    const points = (exp.points[currentLang] || exp.points.id);
    return `
    <div class="timeline-item" ${staggerDelay(i)}>
        <span class="dot-pulse"></span>
        <div class="timeline-card">
        <span class="timeline-period">${t(exp.period)}</span>
        <h4 class="fw-bold mb-1">${t(exp.title)}</h4>
        <p class="fw-semibold mb-3" style="font-family: var(--font-mono); color: var(--accent); font-size: 0.9rem;">${exp.company}</p>
        <ul class="mb-0 ps-3" style="font-size: 0.95rem;">
            ${points.map(p => `<li class="mb-2">${p}</li>`).join('')}
        </ul>
        </div>
    </div>`;
    }).join('');
}

// ============================================================
// RENDER PROJEK (BARU)
// ============================================================
function renderProjects() {
    const container = document.getElementById('project-container');
    const dict = translations[currentLang];

    if (!projectsData.length) {
    container.innerHTML = `<div class="col-12 text-center"><p class="text-muted">Belum ada projek.</p></div>`;
    return;
    }

    container.innerHTML = projectsData.map((proj, i) => {
    const statusLabel = proj.status === 'ongoing'
        ? dict.status_ongoing
        : dict.status_completed;
    const statusClass = proj.status === 'ongoing' ? 'ongoing' : 'completed';

    return `
    <div class="col-md-6 col-lg-4" ${staggerDelay(i)}>
        <div class="project-card">
        <div class="project-thumb" style="background: ${proj.status === 'ongoing' ? 'var(--soft)' : 'var(--soft)'};">
            <span class="project-status ${statusClass}">${statusLabel}</span>
            <span class="emoji">${proj.emoji}</span>
        </div>
        <div class="p-4 d-flex flex-column flex-grow-1">
            <h4 class="fw-bold mb-2">${t(proj.title)}</h4>
            <p class="mb-3 flex-grow-1" style="font-size: 0.92rem; color: var(--muted);">${t(proj.desc)}</p>
            <div class="mb-3">
            ${proj.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
            </div>
            ${proj.link && proj.link !== '#' ? `
            <a href="${proj.link}" target="_blank" class="project-link">
                ${dict.view_detail} <span>→</span>
            </a>` : `
            <span class="project-link" style="opacity: 0.4; cursor: not-allowed;">
                ${dict.view_detail} <span>→</span>
            </span>`}
        </div>
        </div>
    </div>`;
    }).join('');
}

function renderEducation() {
    const container = document.getElementById('education-container');
    const dict = translations[currentLang];
    container.innerHTML = `
    <div class="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
        <div>
        <h4 class="fw-bold mb-2">${t(educationData.degree)}</h4>
        <p class="mb-1 fw-semibold" style="font-family: var(--font-mono); color: var(--accent);">${educationData.university}</p>
        <p class="mb-0 text-muted">${t(educationData.period)}</p>
        </div>
        <div class="text-md-end">
        <span class="timeline-period" style="background: var(--gold);">${dict.ipk}: ${educationData.ipk}</span>
        </div>
    </div>
    `;
}

function renderCertifications() {
    const container = document.getElementById('cert-container');
    container.innerHTML = certificationsData.map((cert, i) => `
    <div class="col-md-6" ${staggerDelay(i)}>
        <div class="skill-item" style="justify-content: flex-start; text-align: left; gap: 0.75rem;">
        <span style="background: var(--accent); color: var(--cream); padding: 0.15rem 0.5rem; font-size: 0.75rem; border: 2px solid var(--ink);">${cert.year}</span>
        <span>${cert.name}</span>
        </div>
    </div>
    `).join('');
}

function renderSocial() {
    const container = document.getElementById('social-container');
    const socials = [
    { icon: "✉", link: "mailto:dirosah.ilmahdi@gmail.com", title: "Email" },
    { icon: "in", link: "https://www.linkedin.com/in/ahmadhabib-a58285205", title: "LinkedIn" },
    { icon: "🌐", link: "https://dicobian.github.io", title: "Portfolio" },
    { icon: "📱", link: "tel:+6285773802545", title: "Phone" },
    ];
    container.innerHTML = socials.map(s => `
    <a href="${s.link}" target="_blank" class="social-btn" title="${s.title}">${s.icon}</a>
    `).join('');
}

function renderFoto() {
    const fotoProfile = document.querySelector('#profile-photo')
    fotoProfile.setAttribute('src',foto)
}

function renderAll() {
    renderMeta();
    renderSkills();
    renderExperiences();
    renderProjects();
    renderEducation();
    renderCertifications();
    renderSocial();
    renderFoto();
}

// ============================================================
// 10. INISIALISASI
// ============================================================
applyTranslations();
renderAll();

document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

// ============================================================
// 11. ANIMASI & INTERAKSI
// ============================================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
revealElements.forEach(el => revealObserver.observe(el));

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 400);
});
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const progressBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollTop / docHeight * 100) + '%';
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
    link.style.background = '';
    link.style.border = '2px solid transparent';
    link.style.boxShadow = 'none';
    if (link.getAttribute('href') === '#' + current) {
        link.style.background = 'var(--gold)';
        link.style.border = '2px solid var(--ink)';
        link.style.boxShadow = '3px 3px 0 var(--ink)';
    }
    });
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
    const navbarCollapse = document.getElementById('navMenu');
    if (navbarCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navbarCollapse).hide();
    }
    });
});

const heroSection = document.querySelector('.hero-section');
if (heroSection) {
    heroSection.addEventListener('mousemove', (e) => {
    const decos = heroSection.querySelectorAll('.deco');
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 18;
    decos.forEach((deco, i) => {
        const factor = (i + 1) * 0.4;
        deco.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
    });
}