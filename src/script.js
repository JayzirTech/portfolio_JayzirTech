/* ==========================================================================
   Translations Dictionary (ES / EN)
   ========================================================================== */
const TRANSLATIONS = {
    es: {
        meta: {
            title: 'Jayzir Martinez | Desarrollador Full Stack en formación'
        },
        hero: {
            greeting: 'Hola, mi nombre es',
            role: 'Ingeniero Mecatrónico | Desarrollador Full Stack en formación',
            tagline: 'Construyo aplicaciones web con Angular y Python, con especial interés en backend y datos.',
            ctaProjects: 'Ver proyectos',
            ctaContact: 'Contactar'
        },
        nav: {
            services: 'Servicios',
            about: 'Sobre mí',
            projects: 'Proyectos',
            tech: 'Tecnologías',
            contact: 'Contacto'
        },
        about: {
            title: 'Sobre mí',
            bio: '¡Hola! Soy <span>Jayzir Martinez</span>, <span>Ingeniero Mecatrónico</span> graduado de la Institución Universitaria de Barranquilla (IUB) y <span>desarrollador Full Stack en formación</span>, interesado en backend y datos. Me formo en RIWI y SENA, y uno mi base en sistemas físicos con el desarrollo de aplicaciones web.'
        },
        projects: {
            title: 'Proyectos Destacados',
            sourceTitle: 'Ver código fuente',
            ctaDetail: 'Ver documentación técnica',
            backToList: 'Volver a Proyectos',
            viewRepo: 'Ver Repositorio',
            viewLive: 'Probar Demo en Vivo',
            notFoundTitle: 'Documentación no encontrada',
            notFoundDesc: 'El proyecto solicitado no existe o no se encuentra en el índice.',
            prevProject: 'Anterior',
            nextProject: 'Siguiente',
            allProjects: 'Índice de Proyectos',
            statusWip: 'En desarrollo',
            statusCompleted: 'Concluido',
            docs: {
                badge: 'DOCUMENTACIÓN TÉCNICA',
                suiteBadge: 'SUITE EN DESARROLLO',
                suiteOverview: 'Visión General de la Suite',
                module1: 'Módulo 1: Simulador Visual de Patologías',
                module2: 'Módulo 2: Simulador de Filtros Ópticos',
                module3: 'Módulo 3: Lentes Fotosensibles Transitions®',
                module4: 'Módulo 4: Simulador de Diseños de Lente y Campos Visuales',
                tocTitle: 'En esta página',
                secOverview: '01. Visión General & Propósito',
                secProblem: '02. El Problema & Dolor de Negocio',
                secVideo: 'Demostración en Video',
                secGallery: 'Capturas de la Experiencia',
                secModules: '03. Módulos Integrados en la Suite',
                secSuiteSpecs: '04. Especificaciones Técnicas',
                secSuiteArch: '05. Arquitectura Global de la Suite',
                secSuiteDecisions: '06. Decisiones de Diseño & Trade-offs',
                secSuiteChallenges: '07. Retos Técnicos & Solución',
                secSuiteImpact: '08. Impacto & Conclusiones',
                secSpecs: '03. Especificaciones Técnicas',
                secCode: '04. Implementación & Código Clave',
                secArch: '05. Arquitectura & Flujo de Datos',
                secDecisions: '06. Decisiones de Diseño & Trade-offs',
                secChallenges: '07. Retos Técnicos & Solución',
                secImpact: '08. Impacto & Conclusiones',
                painCallout: 'Dolor del Usuario / Negocio',
                copyCode: 'Copiar',
                copied: '¡Copiado!',
                specKey: 'Parámetro',
                specValue: 'Especificación',
                exploreDoc: 'Ver documentación técnica del módulo'
            },
            p1: {
                category: 'Simulación Física / Óptica Visual & 3D',
                title: 'Visiometric Labs — Suite de Simulación Óptica',
                desc: 'Resuelve la brecha de comprensión en la salud visual entre el especialista y el paciente mediante una suite interactiva de simulación física, óptica clínica y gráficos 3D en tiempo real para optimizar la consulta y prescripción oftálmica.'
            },
            p4: {
                category: 'Aplicación Web Full Stack',
                title: 'MontuLens',
                desc: 'Catálogo mayorista de monturas donde las ópticas consultan las referencias disponibles y piden su cotización, que se envía en PDF por WhatsApp.'
            },
            p2: {
                category: 'Ingeniería de Datos / Orquestación',
                title: 'DataMart Analytical ETL Pipeline',
                desc: 'Evita el colapso de bases de datos operacionales cuando finanzas y analistas saturan el sistema con reportes pesados. Centraliza y procesa ventas automáticamente sin interrumpir la operación del negocio.'
            },
            p3: {
                category: 'Arquitectura de Datos / BI',
                title: 'Mercado Nube Analytics Engine',
                desc: 'Resuelve la pérdida de trazabilidad en ventas online cuando productos y precios cambian o las transacciones llegan con días de retraso, garantizando reportes financieros exactos e inmutables.'
            }
        },
        tech: {
            title: 'Lenguajes y Tecnologías',
            subtitle: 'Pasa el mouse o toca una tecnología para ver en qué proyectos la usé.'
        },
        contact: {
            title: 'Contacto',
            subtitle: '¿Tienes un proyecto en mente, una vacante o deseas conversar sobre desarrollo web, backend y datos? Envíame un mensaje directo.',
            nameLabel: 'Nombre',
            namePlaceholder: 'Tu nombre completo',
            emailInputLabel: 'Correo Electrónico',
            emailPlaceholder: 'tu@correo.com',
            subjectLabel: 'Asunto',
            subjectPlaceholder: 'Motivo del contacto',
            messageLabel: 'Mensaje',
            messagePlaceholder: 'Escribe tu mensaje aquí...',
            submitBtn: 'Enviar Mensaje',
            sendingBtn: 'Enviando mensaje...',
            connectDirectly: 'O contáctame directamente en:',
            validationName: 'Por favor ingresa tu nombre.',
            validationEmail: 'Por favor ingresa un correo electrónico válido.',
            validationSubject: 'Por favor ingresa el asunto del mensaje.',
            validationMessage: 'El mensaje debe tener al menos 10 caracteres.',
            successTitle: '¡Mensaje Enviado!',
            successText: 'Gracias por ponerte en contacto. Tu mensaje ha sido enviado con éxito y te responderé lo antes posible.',
            errorTitle: 'Error al enviar',
            errorText: 'Hubo un inconveniente al enviar tu mensaje. Por favor intenta nuevamente o escríbeme por LinkedIn.',
            acceptBtn: 'Aceptar'
        },
        ui: {
            backToTop: 'Volver arriba',
            switchToLight: 'Cambiar a modo claro',
            switchToDark: 'Cambiar a modo oscuro'
        },
        footer: {
            credit: `< Construido por Jayzir Martinez / ${new Date().getFullYear()} >`
        }
    },
    en: {
        meta: {
            title: 'Jayzir Martinez | Full Stack Developer in training'
        },
        hero: {
            greeting: 'Hi, my name is',
            role: 'Mechatronics Engineer | Full Stack Developer in training',
            tagline: 'I build web applications with Angular and Python, with a special interest in backend and data.',
            ctaProjects: 'View Projects',
            ctaContact: 'Get in Touch'
        },
        nav: {
            services: 'Services',
            about: 'About Me',
            projects: 'Projects',
            tech: 'Tech Stack',
            contact: 'Contact'
        },
        about: {
            title: 'About Me',
            bio: "Hi! I'm <span>Jayzir Martinez</span>, a <span>Mechatronics Engineer</span> graduated from the Institución Universitaria de Barranquilla (IUB) and a <span>Full Stack Developer in training</span>, interested in backend and data. I am training at RIWI and SENA, bringing my physical systems background into web application development."
        },
        projects: {
            title: 'Featured Projects',
            sourceTitle: 'View Source Code',
            ctaDetail: 'View Technical Docs',
            backToList: 'Back to Projects',
            viewRepo: 'View Repository',
            viewLive: 'Try Live Demo',
            notFoundTitle: 'Documentation Not Found',
            notFoundDesc: 'The requested project was not found in the documentation index.',
            prevProject: 'Previous',
            nextProject: 'Next',
            allProjects: 'All Projects Index',
            statusWip: 'In Development',
            statusCompleted: 'Completed',
            docs: {
                badge: 'TECHNICAL DOCUMENTATION',
                suiteBadge: 'SUITE IN DEVELOPMENT',
                suiteOverview: 'Suite Overview',
                module1: 'Module 1: Visual Pathology Simulator',
                module2: 'Module 2: Optical Filters Simulator',
                module3: 'Module 3: Transitions® Photochromic Lenses',
                module4: 'Module 4: Lens Designs & Visual Fields Simulator',
                tocTitle: 'On this page',
                secOverview: '01. Overview & Purpose',
                secProblem: '02. Problem & Business Impact',
                secVideo: 'Video Demonstration',
                secGallery: 'Experience Screenshots',
                secModules: '03. Integrated Suite Modules',
                secSuiteSpecs: '04. Technical Specifications',
                secSuiteArch: '05. Global Suite Architecture',
                secSuiteDecisions: '06. Design Decisions & Trade-offs',
                secSuiteChallenges: '07. Technical Challenges & Fixes',
                secSuiteImpact: '08. Impact & Takeaways',
                secSpecs: '03. Technical Specifications',
                secCode: '04. Implementation & Key Code',
                secArch: '05. Architecture & Data Flow',
                secDecisions: '06. Design Decisions & Trade-offs',
                secChallenges: '07. Technical Challenges & Fixes',
                secImpact: '08. Impact & Takeaways',
                painCallout: 'User & Business Pain Point',
                copyCode: 'Copy',
                copied: 'Copied!',
                specKey: 'Parameter',
                specValue: 'Specification',
                exploreDoc: 'View module technical documentation'
            },
            p1: {
                category: 'Physics Simulation / Visual Optics & 3D',
                title: 'Visiometric Labs — Optical Simulation Suite',
                desc: 'Bridges the clinical communication gap in vision health between specialists and patients through an interactive physics simulation and real-time 3D optical suite engineered to elevate optometric consultations.'
            },
            p4: {
                category: 'Full Stack Web Application',
                title: 'MontuLens',
                desc: 'Wholesale eyeglass-frame catalogue where opticians browse the available references and request a quote, delivered as a PDF over WhatsApp.'
            },
            p2: {
                category: 'Data Engineering / Orchestration',
                title: 'DataMart Analytical ETL Pipeline',
                desc: 'Prevents operational database crashes when finance and analytics teams run heavy reports on production systems. Automatically centralizes and transforms sales data without business disruption.'
            },
            p3: {
                category: 'Data Architecture / BI',
                title: 'Mercado Nube Analytics Engine',
                desc: 'Eliminates metric corruption in e-commerce when product prices change or order data arrives late, guaranteeing 100% accurate, tamper-proof financial reporting.'
            }
        },
        tech: {
            title: 'Languages & Technologies',
            subtitle: 'Hover over or tap a technology to see which projects I used it in.'
        },
        contact: {
            title: 'Contact',
            subtitle: 'Have a project in mind, a job opportunity, or want to talk web development, backend and data? Send me a direct message.',
            nameLabel: 'Name',
            namePlaceholder: 'Your full name',
            emailInputLabel: 'Email Address',
            emailPlaceholder: 'you@email.com',
            subjectLabel: 'Subject',
            subjectPlaceholder: 'Purpose of contact',
            messageLabel: 'Message',
            messagePlaceholder: 'Write your message here...',
            submitBtn: 'Send Message',
            sendingBtn: 'Sending message...',
            connectDirectly: 'Or connect directly via:',
            validationName: 'Please enter your name.',
            validationEmail: 'Please enter a valid email address.',
            validationSubject: 'Please enter a subject.',
            validationMessage: 'Message must be at least 10 characters long.',
            successTitle: 'Message Sent!',
            successText: 'Thank you for reaching out. Your message has been sent successfully and I will get back to you shortly.',
            errorTitle: 'Delivery Error',
            errorText: 'Something went wrong while sending your message. Please try again or reach out on LinkedIn.',
            acceptBtn: 'OK'
        },
        ui: {
            backToTop: 'Back to top',
            switchToLight: 'Switch to light mode',
            switchToDark: 'Switch to dark mode'
        },
        footer: {
            credit: `< Built by Jayzir Martinez / ${new Date().getFullYear()} >`
        }
    }
};

function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
}

/* ==========================================================================
   Language (ES / EN) & Theme (Dark / Light) State Management
   ========================================================================== */
let currentLang = 'es';
let currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';

function updateThemeButtonLabel() {
    const dict = TRANSLATIONS[currentLang];
    const label = currentTheme === 'dark' ? dict.ui.switchToLight : dict.ui.switchToDark;
    document.querySelectorAll('#themeToggle, .doc-theme-toggle').forEach((themeToggle) => {
        themeToggle.setAttribute('aria-label', label);
        themeToggle.setAttribute('title', label);
    });
}

function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = 'es';
    currentLang = lang;
    const dict = TRANSLATIONS[lang];

    document.documentElement.setAttribute('lang', lang);
    document.title = dict.meta.title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const value = getNestedValue(dict, el.getAttribute('data-i18n'));
        if (value !== null) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const value = getNestedValue(dict, el.getAttribute('data-i18n-html'));
        if (value !== null) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const value = getNestedValue(dict, el.getAttribute('data-i18n-title'));
        if (value !== null) {
            el.setAttribute('title', value);
            el.setAttribute('aria-label', value);
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const value = getNestedValue(dict, el.getAttribute('data-i18n-placeholder'));
        if (value !== null) {
            el.setAttribute('placeholder', value);
        }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
        const isActive = btn.getAttribute('data-lang') === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('#currentYear').forEach((el) => {
        el.textContent = new Date().getFullYear();
    });

    updateThemeButtonLabel();

    // If currently on a project detail page, re-render in selected language
    if (typeof currentRoute !== 'undefined' && currentRoute.view === 'project') {
        renderProjectDetail(currentRoute.projectId, currentRoute.subProjectId);
    } else {
        document.title = dict.meta.title;
    }

    try {
        localStorage.setItem('portfolio_lang', lang);
    } catch (e) {}
}

function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
        metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0a192f' : '#f4f7fb');
    }

    updateThemeButtonLabel();

    try {
        localStorage.setItem('portfolio_theme', currentTheme);
    } catch (e) {}
}

function initPreferences() {
    let savedLang = null;
    let savedTheme = null;
    try {
        savedLang = localStorage.getItem('portfolio_lang');
        savedTheme = localStorage.getItem('portfolio_theme');
    } catch (e) {}

    const initialLang = savedLang || (navigator.language && navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es');
    const initialTheme = savedTheme || 'dark';

    applyTheme(initialTheme);
    applyLanguage(initialLang);

    // Dynamic delegation for language and theme toggles across all views
    document.addEventListener('click', (e) => {
        const langBtn = e.target.closest('.lang-btn');
        if (langBtn) {
            applyLanguage(langBtn.getAttribute('data-lang'));
            return;
        }
        const themeBtn = e.target.closest('#themeToggle, .doc-theme-toggle');
        if (themeBtn) {
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
            return;
        }
    });
}

/* ==========================================================================
   Smooth Navigation & Floating Scroll Controls
   ========================================================================== */
function initNavigation() {
    const backToTopButton = document.getElementById('GoToTop');

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        const href = link.getAttribute('href');
        // Skip SPA route hashes like #/proyecto/... or #/
        if (!href || href.startsWith('#/')) return;

        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            // If on project detail view, route to home and let hash handle section
            if (typeof currentRoute !== 'undefined' && currentRoute.view === 'project') {
                e.preventDefault();
                document.documentElement.classList.add('no-smooth-scroll');
                document.documentElement.style.scrollBehavior = 'auto';
                window.location.hash = targetId;
                return;
            }

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                try {
                    history.pushState(null, '', targetId);
                } catch (err) {}
            }
        });
    });

    window.addEventListener('scroll', () => {
        const scrolled = document.body.scrollTop > 300 || document.documentElement.scrollTop > 300;
        if (backToTopButton) backToTopButton.classList.toggle('visible', scrolled);
    }, { passive: true });

    if (backToTopButton) {
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/* ==========================================================================
   Interactive 3D Tilt / Parallax on Orbital Portrait
   ========================================================================== */
function initPortraitTilt() {
    const stage = document.getElementById('portraitStage');
    const hero = document.querySelector('header');
    if (!stage || !hero) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    hero.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = Math.max(-1, Math.min(1, (e.clientX - centerX) / (window.innerWidth * 0.45)));
        const deltaY = Math.max(-1, Math.min(1, (e.clientY - centerY) / (window.innerHeight * 0.45)));

        const rotateY = deltaX * 12;
        const rotateX = -deltaY * 10;
        stage.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
        stage.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
}

/* ==========================================================================
   Antigravity Interactive Stars Canvas (Theme-Aware)
   ========================================================================== */
function initAntigravityStars() {
    const canvas = document.getElementById('antigravity-stars');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
        x: null,
        y: null,
        radius: 140
    };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
    });

    function getCanvasPalette() {
        if (currentTheme === 'light') {
            return {
                accentRgb: '13, 148, 136',
                neutralRgb: '100, 116, 139',
                shadowHex: '#0d9488',
                lineMultiplier: 0.22,
                cursorMultiplier: 0.35
            };
        }
        return {
            accentRgb: '100, 255, 218',
            neutralRgb: '204, 214, 246',
            shadowHex: '#64ffda',
            lineMultiplier: 0.16,
            cursorMultiplier: 0.35
        };
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.8;
            this.vx = (Math.random() - 0.5) * 0.45;
            this.vy = (Math.random() - 0.5) * 0.45;
            this.alpha = Math.random() * 0.6 + 0.3;
            this.alphaSpeed = (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1);
            this.isAccent = Math.random() > 0.68;
        }

        draw(palette) {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            if (this.isAccent) {
                ctx.fillStyle = `rgba(${palette.accentRgb}, ${this.alpha})`;
                ctx.shadowColor = palette.shadowHex;
                ctx.shadowBlur = currentTheme === 'light' ? 3 : 6;
            } else {
                const neutralAlpha = currentTheme === 'light' ? this.alpha * 0.55 : this.alpha;
                ctx.fillStyle = `rgba(${palette.neutralRgb}, ${neutralAlpha})`;
                ctx.shadowBlur = 0;
            }
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        update() {
            this.alpha += this.alphaSpeed;
            if (this.alpha > 0.95 || this.alpha < 0.2) {
                this.alphaSpeed = -this.alphaSpeed;
            }

            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.hypot(dx, dy);

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const angle = Math.atan2(dy, dx);
                    this.x -= Math.cos(angle) * force * 4.5;
                    this.y -= Math.sin(angle) * force * 4.5;
                }
            }
        }
    }

    let particles = [];
    function initParticles() {
        particles = [];
        const count = Math.min(Math.floor((width * height) / 9500), 140);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles(palette) {
        const maxDistance = 105;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const dist = Math.hypot(dx, dy);

                if (dist < maxDistance) {
                    const opacity = (1 - dist / maxDistance) * palette.lineMultiplier;
                    ctx.strokeStyle = `rgba(${palette.accentRgb}, ${opacity})`;
                    ctx.lineWidth = 0.65;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }

            if (mouse.x !== null && mouse.y !== null) {
                const mdx = particles[a].x - mouse.x;
                const mdy = particles[a].y - mouse.y;
                const mdist = Math.hypot(mdx, mdy);
                if (mdist < mouse.radius) {
                    const mOpacity = (1 - mdist / mouse.radius) * palette.cursorMultiplier;
                    ctx.strokeStyle = `rgba(${palette.accentRgb}, ${mOpacity})`;
                    ctx.lineWidth = 0.85;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        const palette = getCanvasPalette();
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].draw(palette);
            particles[i].update();
        }
        connectParticles(palette);
        requestAnimationFrame(animate);
    }

    initParticles();
    animate();
}

/* ==========================================================================
   Single Page Application (SPA) Router & Technical Documentation View
   ========================================================================== */
let currentRoute = {
    view: 'home',
    projectId: null,
    section: null
};

let lastHomeScrollY = 0;

function parseHash(hash) {
    if (!hash || hash === '#' || hash === '#/' || hash === '#Top') {
        return { view: 'home', projectId: null, subProjectId: null, section: hash === '#Top' ? 'Top' : null };
    }

    // Match #/proyecto/:id/:subId or #/project/:id/:subId or #/proyecto/:id
    const projectMatch = hash.match(/^#\/(?:proyecto|project)\/([a-zA-Z0-9_-]+)(?:\/([a-zA-Z0-9_-]+))?/);
    if (projectMatch) {
        let projectId = projectMatch[1];
        let subProjectId = projectMatch[2] || null;

        // Aliases for optical projects
        if (projectId === 'ocularis' || projectId === 'refraction-simulator') {
            projectId = 'visiometric-suite';
            subProjectId = 'refraction-simulator';
        } else if (projectId === 'filters-simulator' || projectId === 'filtros' || projectId === 'filtros-simulator') {
            projectId = 'visiometric-suite';
            subProjectId = 'filters-simulator';
        } else if (projectId === 'transitions-simulator' || projectId === 'transitions' || projectId === 'luminix') {
            projectId = 'visiometric-suite';
            subProjectId = 'transitions-simulator';
        } else if (projectId === 'focal_lengths-simulator' || projectId === 'focal-lengths-simulator' || projectId === 'focal-lengths' || projectId === 'distancias-focales' || projectId === 'optix') {
            projectId = 'visiometric-suite';
            subProjectId = 'focal_lengths-simulator';
        }

        if (projectId === 'visiometric-suite') {
            if (subProjectId === 'ocularis') subProjectId = 'refraction-simulator';
            if (subProjectId === 'luminix' || subProjectId === 'transitions') subProjectId = 'transitions-simulator';
            if (subProjectId === 'focal-lengths-simulator' || subProjectId === 'focal-lengths' || subProjectId === 'distancias-focales' || subProjectId === 'optix') subProjectId = 'focal_lengths-simulator';
        }

        return { view: 'project', projectId, subProjectId, section: null };
    }

    // Match in-page section jump on home (e.g. #PersonalProjects, #AboutMe)
    if (hash.startsWith('#')) {
        const sectionId = hash.replace(/^#\/?/, '');
        return { view: 'home', projectId: null, subProjectId: null, section: sectionId };
    }

    return { view: 'home', projectId: null, subProjectId: null, section: null };
}

function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function applyProjectTheme(theme) {
    if (!theme) {
        resetThemeColors();
        return;
    }
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--accent-contrast', theme.accentContrast || '#0a192f');
    document.documentElement.style.setProperty('--accent-soft', theme.accentSoft);
    document.documentElement.style.setProperty('--accent-glow', theme.accentGlow);
    document.documentElement.style.setProperty('--accent-border', theme.accentBorder);
}

function resetThemeColors() {
    document.documentElement.style.removeProperty('--accent');
    document.documentElement.style.removeProperty('--accent-contrast');
    document.documentElement.style.removeProperty('--accent-soft');
    document.documentElement.style.removeProperty('--accent-glow');
    document.documentElement.style.removeProperty('--accent-border');
}

function renderProjectDetail(projectId, subProjectId) {
    const detailContainer = document.getElementById('projectDetailView');
    if (!detailContainer) return;

    const projects = window.PROJECTS_DATA || [];
    let projectIndex = projects.findIndex((p) => p.id === projectId);
    let project = projects[projectIndex];
    let parentSuite = null;
    let activeSubId = null;

    // Handle suite resolution and submodules
    if (project && (project.isSuite || project.subModules)) {
        parentSuite = project;
        if (subProjectId && project.subModules && project.subModules[subProjectId]) {
            project = project.subModules[subProjectId];
            activeSubId = subProjectId;
        } else {
            activeSubId = null;
        }
    }

    // Apply project theme palette dynamically
    const themeColors = (project && project.theme) || (parentSuite && parentSuite.theme) || null;
    applyProjectTheme(themeColors);

    const lang = currentLang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    const docsDict = dict.projects.docs;

    if (!project) {
        detailContainer.innerHTML = `
            <div class="doc-wrapper">
                <div class="doc-section" style="text-align: center; padding: 60px 20px;">
                    <h2 style="color: var(--accent); font-size: 2.5rem; margin-bottom: 12px; font-family: 'JetBrains Mono', monospace;">404</h2>
                    <h3 style="color: var(--text-heading); margin-bottom: 14px; font-size: 1.4rem;">${dict.projects.notFoundTitle}</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 24px;">${dict.projects.notFoundDesc}</p>
                    <a href="#PersonalProjects" class="doc-btn doc-btn-primary">← ${dict.projects.backToList}</a>
                </div>
            </div>
        `;
        return;
    }

    document.title = `${project.title[lang]} | Docs — Jayzir Martinez`;

    let prevNav = null;
    let nextNav = null;

    if (parentSuite) {
        const suiteMods = parentSuite.suiteModules || [];
        const activeModIdx = suiteMods.findIndex((m) => m.id === activeSubId || (m.id === 'refraction-simulator' && activeSubId === 'ocularis'));

        if (!activeSubId || activeModIdx === -1) {
            // Suite Overview
            if (projectIndex > 0) {
                prevNav = { href: `#/proyecto/${projects[projectIndex - 1].id}`, name: projects[projectIndex - 1].title[lang] };
            }
            if (suiteMods.length > 0) {
                nextNav = { href: suiteMods[0].route, name: suiteMods[0].title[lang] };
            }
        } else {
            // Inside a submodule
            if (activeModIdx === 0) {
                prevNav = { href: `#/proyecto/${parentSuite.id}`, name: `${docsDict.suiteOverview || 'Visión General'} (${parentSuite.shortTitle ? parentSuite.shortTitle[lang] : parentSuite.title[lang]})` };
            } else {
                prevNav = { href: suiteMods[activeModIdx - 1].route, name: suiteMods[activeModIdx - 1].title[lang] };
            }

            if (activeModIdx < suiteMods.length - 1) {
                nextNav = { href: suiteMods[activeModIdx + 1].route, name: suiteMods[activeModIdx + 1].title[lang] };
            } else if (projectIndex < projects.length - 1) {
                nextNav = { href: `#/proyecto/${projects[projectIndex + 1].id}`, name: projects[projectIndex + 1].title[lang] };
            }
        }
    } else {
        if (projectIndex > 0) {
            prevNav = { href: `#/proyecto/${projects[projectIndex - 1].id}`, name: projects[projectIndex - 1].title[lang] };
        }
        if (projectIndex < projects.length - 1) {
            nextNav = { href: `#/proyecto/${projects[projectIndex + 1].id}`, name: projects[projectIndex + 1].title[lang] };
        }
    }

    // Build dynamic sequential sections list
    const isSuiteOverview = !activeSubId && !!(project && (project.isSuite || project.suiteModules));
    const docSections = [
        { id: 'doc-overview', title: lang === 'es' ? 'Visión General & Propósito' : 'Overview & Purpose' },
        { id: 'doc-problem', title: lang === 'es' ? 'El Problema & Dolor de Negocio' : 'Problem & Business Impact' }
    ];

    if (project.videoEmbed) {
        docSections.push({
            id: 'doc-video',
            title: lang === 'es' ? 'Demostración en Video' : 'Video Demonstration'
        });
    }

    if (project.gallery && project.gallery.length > 0) {
        docSections.push({
            id: 'doc-gallery',
            title: lang === 'es' ? 'Capturas de la Experiencia' : 'Experience Screenshots'
        });
    }

    if (project.suiteModules) {
        docSections.push({
            id: 'doc-modules',
            title: lang === 'es' ? 'Módulos Integrados en la Suite' : 'Integrated Suite Modules'
        });
    }

    if (project.specs) {
        docSections.push({
            id: 'doc-specs',
            title: lang === 'es' ? 'Especificaciones Técnicas' : 'Technical Specifications'
        });
    }

    if (project.codeSnippet) {
        docSections.push({
            id: 'doc-code',
            title: lang === 'es' ? 'Implementación & Código Clave' : 'Implementation & Key Code'
        });
    }

    docSections.push({
        id: 'doc-architecture',
        title: isSuiteOverview
            ? (lang === 'es' ? 'Arquitectura Global de la Suite' : 'Global Suite Architecture')
            : (lang === 'es' ? 'Arquitectura & Flujo de Datos' : 'Architecture & Data Flow')
    });

    docSections.push({
        id: 'doc-decisions',
        title: lang === 'es' ? 'Decisiones de Diseño & Trade-offs' : 'Design Decisions & Trade-offs'
    });

    docSections.push({
        id: 'doc-challenges',
        title: lang === 'es' ? 'Retos Técnicos & Solución' : 'Technical Challenges & Fixes'
    });

    docSections.push({
        id: 'doc-impact',
        title: lang === 'es' ? 'Impacto & Conclusiones' : 'Impact & Takeaways'
    });

    docSections.forEach((sec, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        sec.fullTitle = `${num}. ${sec.title}`;
    });

    const getSecTitle = (id) => {
        const s = docSections.find((x) => x.id === id);
        return s ? s.fullTitle : '';
    };

    const tocListHtml = docSections.map((s) => `<li><a href="#${s.id}">${s.fullTitle}</a></li>`).join('');

    detailContainer.innerHTML = `
        <div class="doc-wrapper">
            <!-- Top Back Navigation & Controls -->
            <div class="doc-top-nav">
                <a href="#PersonalProjects" class="doc-back-link">
                    <span class="doc-back-arrow" aria-hidden="true">←</span>
                    <span>${dict.projects.backToList}</span>
                </a>
                <div class="doc-top-controls">
                    <div class="lang-toggle" role="group" aria-label="Language switcher">
                        <button type="button" class="lang-btn ${lang === 'es' ? 'active' : ''}" data-lang="es" aria-pressed="${lang === 'es'}">ES</button>
                        <button type="button" class="lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en" aria-pressed="${lang === 'en'}">EN</button>
                    </div>
                    <button type="button" class="theme-toggle doc-theme-toggle" aria-label="${currentTheme === 'dark' ? dict.ui.switchToLight : dict.ui.switchToDark}" title="${currentTheme === 'dark' ? dict.ui.switchToLight : dict.ui.switchToDark}">
                        <svg class="icon-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="5"></circle>
                            <line x1="12" y1="1" x2="12" y2="3"></line>
                            <line x1="12" y1="21" x2="12" y2="23"></line>
                            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                            <line x1="1" y1="12" x2="3" y2="12"></line>
                            <line x1="21" y1="12" x2="23" y2="12"></line>
                            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                        </svg>
                        <svg class="icon-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Suite Subnav Tabs (if part of a suite) -->
            ${parentSuite ? `
            <div class="doc-suite-nav">
                <div class="doc-suite-nav-header">
                    <span class="doc-suite-tag">${docsDict.suiteBadge || 'SUITE EN DESARROLLO'}</span>
                    <span class="doc-suite-title">${parentSuite.title[lang]}</span>
                </div>
                <nav class="doc-suite-tabs" aria-label="Navegación de módulos de la Suite">
                    <a href="#/proyecto/${parentSuite.id}" class="doc-suite-tab ${!activeSubId ? 'active' : ''}">
                        <span class="tab-icon">⊞</span>
                        <span>${docsDict.suiteOverview || 'Visión General de la Suite'}</span>
                    </a>
                    ${(parentSuite.suiteModules || []).map((sm) => `
                        <a href="${sm.route}" class="doc-suite-tab ${activeSubId === sm.id || (sm.id === 'refraction-simulator' && activeSubId === 'ocularis') ? 'active' : ''}">
                            <span class="tab-icon">${sm.icon || '🔹'}</span>
                            <span>${sm.shortTitle ? sm.shortTitle[lang] : sm.title[lang]}</span>
                        </a>
                    `).join('')}
                </nav>
            </div>
            ` : ''}

            <!-- Technical Document Header -->
            <header class="doc-header">
                <div class="doc-header-top">
                    <div class="doc-title-group">
                        <div class="doc-status-row">
                            <span class="doc-status-badge ${project.status === 'in-development' ? 'status-wip' : 'status-completed'}">
                                <span class="status-dot ${project.status === 'in-development' ? 'pulse' : ''}" aria-hidden="true"></span>
                                <span>${project.status === 'in-development' ? dict.projects.statusWip : dict.projects.statusCompleted}</span>
                            </span>
                            ${project.category ? `<span class="doc-category-badge">${project.category[lang]}</span>` : ''}
                        </div>
                        <h1 class="doc-main-title">${project.title[lang]}</h1>
                    </div>
                    <div class="doc-header-actions">
                        ${project.github ? `
                        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="doc-btn doc-btn-secondary" title="GitHub Repository">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                            <span>${dict.projects.viewRepo}</span>
                            <span aria-hidden="true">↗</span>
                        </a>` : ''}
                        ${project.demo ? `
                        <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="doc-btn doc-btn-primary" title="${project.demoLabel ? project.demoLabel[lang] : 'Live Demo Application'}">
                            <span>${project.demoLabel ? '🌐' : '⚡'} ${project.demoLabel ? project.demoLabel[lang] : dict.projects.viewLive}</span>
                            <span aria-hidden="true">↗</span>
                        </a>` : ''}
                    </div>
                </div>
                <p class="doc-lead-desc">${project.painSummary[lang]}</p>
            </header>

            <!-- Mobile Table of Contents Hamburger Trigger -->
            <div class="doc-mobile-toc-bar">
                <button type="button" class="doc-mobile-toc-trigger" id="docMobileTocTrigger" aria-label="Abrir menú de índice">
                    <span class="toc-hamburger-icon" aria-hidden="true">☰</span>
                    <span>${docsDict.tocTitle}</span>
                </button>
            </div>

            <!-- Mobile Table of Contents Drawer / Overlay -->
            <div class="doc-mobile-toc-drawer" id="docMobileTocDrawer" hidden>
                <div class="doc-mobile-toc-backdrop" id="docMobileTocBackdrop"></div>
                <div class="doc-mobile-toc-panel">
                    <div class="doc-mobile-toc-header">
                        <span class="doc-mobile-toc-header-title">
                            <span class="toc-hamburger-icon" aria-hidden="true">☰</span> ${docsDict.tocTitle}
                        </span>
                        <button type="button" class="doc-mobile-toc-close" id="docMobileTocClose" aria-label="Cerrar índice">✕</button>
                    </div>
                    <ul class="doc-mobile-toc-links">
                        ${tocListHtml}
                    </ul>
                </div>
            </div>

            <!-- Documentation Grid: Desktop Sticky Sidebar (Left) + Content (Right) -->
            <div class="doc-grid">
                <!-- Sticky Table of Contents (TOC) Desktop Only - Left Column -->
                <aside class="doc-toc-sidebar" aria-label="Table of Contents">
                    <div class="doc-toc-title">${docsDict.tocTitle}</div>
                    <ul class="doc-toc-links">
                        ${tocListHtml}
                    </ul>
                </aside>

                <!-- Main Documentation Area -->
                <div class="doc-main">
                    
                    <!-- Overview Section -->
                    <section id="doc-overview" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-overview')}
                        </h2>
                        <p class="doc-p">${project.overview[lang]}</p>
                    </section>

                    <!-- Problem & Pain Points -->
                    <section id="doc-problem" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-problem')}
                        </h2>
                        <p class="doc-p">${project.problem.description[lang]}</p>

                        <!-- User & Business Pain Callout -->
                        <div class="doc-callout doc-callout-problem">
                            <div class="doc-callout-header">
                                <span aria-hidden="true">⚠️</span>
                                <span>${docsDict.painCallout}</span>
                            </div>
                            <ul class="doc-pain-list">
                                ${project.problem.painPoints[lang].map((point) => `<li>${point}</li>`).join('')}
                            </ul>
                        </div>
                    </section>

                    <!-- Video Demonstration (if present) -->
                    ${project.videoEmbed ? `
                    <section id="doc-video" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-video')}
                        </h2>
                        <div class="doc-video-wrapper">
                            ${project.videoEmbed}
                        </div>
                    </section>
                    ` : ''}

                    <!-- Experience Screenshots Gallery (if present) -->
                    ${project.gallery && project.gallery.length > 0 ? `
                    <section id="doc-gallery" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-gallery')}
                        </h2>
                        <div class="doc-gallery-grid">
                            ${project.gallery.map((item) => `
                                <figure class="doc-gallery-card">
                                    <img src="${item.src}" alt="${item.caption[lang]}" loading="lazy">
                                    <figcaption>${item.caption[lang]}</figcaption>
                                </figure>
                            `).join('')}
                        </div>
                    </section>
                    ` : ''}

                    <!-- Suite Modules Exploration Grid (Only on Suite Overview) -->
                    ${project.suiteModules ? `
                    <section id="doc-modules" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-modules')}
                        </h2>
                        <div class="doc-suite-modules-grid">
                            ${project.suiteModules.map((mod) => `
                                <div class="doc-module-card">
                                    <div class="doc-module-card-header">
                                        <span class="doc-module-badge">${mod.shortTitle[lang]}</span>
                                        <span class="doc-status-badge ${mod.status === 'in-development' ? 'status-wip' : 'status-completed'}">
                                            <span class="status-dot ${mod.status === 'in-development' ? 'pulse' : ''}" aria-hidden="true"></span>
                                            <span>${mod.status === 'in-development' ? dict.projects.statusWip : dict.projects.statusCompleted}</span>
                                        </span>
                                    </div>
                                    <h3 class="doc-module-title">${mod.title[lang]}</h3>
                                    <p class="doc-module-desc">${mod.desc[lang]}</p>
                                    <div class="doc-module-tags">
                                        ${mod.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
                                    </div>
                                    <div class="doc-module-actions">
                                        <a href="${mod.route}" class="doc-btn doc-btn-primary">
                                            <span>${docsDict.exploreDoc || 'Ver documentación técnica'}</span>
                                            <span aria-hidden="true">→</span>
                                        </a>
                                        ${mod.demo ? `
                                        <a href="${mod.demo}" target="_blank" rel="noopener noreferrer" class="doc-btn doc-btn-secondary" title="Live Demo">
                                            <span>⚡ ${dict.projects.viewLive}</span>
                                            <span aria-hidden="true">↗</span>
                                        </a>` : ''}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>` : ''}

                    <!-- Technical Specifications Table -->
                    ${project.specs ? `
                    <section id="doc-specs" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-specs')}
                        </h2>
                        <div class="doc-table-wrapper">
                            <table class="doc-table">
                                <thead>
                                    <tr>
                                        <th>${docsDict.specKey}</th>
                                        <th>${docsDict.specValue}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${project.specs.map((item) => `
                                        <tr>
                                            <td class="col-key">${item.key[lang]}</td>
                                            <td class="col-val">${item.value}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </section>` : ''}

                    <!-- Core Implementation & Code -->
                    ${project.codeSnippet ? `
                    <section id="doc-code" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-code')}
                        </h2>
                        <div class="doc-code-window">
                            <div class="doc-code-topbar">
                                <div class="doc-code-dots" aria-hidden="true">
                                    <span class="dot-red"></span>
                                    <span class="dot-yellow"></span>
                                    <span class="dot-green"></span>
                                </div>
                                <span class="doc-code-filename">${project.codeSnippet.filename}</span>
                                <button type="button" class="doc-code-copy-btn" data-code="${escapeHtml(project.codeSnippet.code)}">
                                    ${docsDict.copyCode}
                                </button>
                            </div>
                            <pre class="doc-code-pre"><code>${escapeHtml(project.codeSnippet.code)}</code></pre>
                        </div>
                    </section>` : ''}

                    <!-- Architecture & Data Pipeline -->
                    <section id="doc-architecture" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-architecture')}
                        </h2>
                        <p class="doc-p">${project.architecture.description[lang]}</p>

                        <div class="doc-pipeline-flow">
                            ${project.architecture.flow.map((stage) => `
                                <div class="doc-pipeline-card">
                                    <span class="doc-pipeline-badge">${stage.step}</span>
                                    <p class="doc-pipeline-text">${stage.desc}</p>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Engineering Decisions & Trade-offs -->
                    <section id="doc-decisions" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-decisions')}
                        </h2>
                        <div class="doc-decisions-grid">
                            ${project.architecture.keyDecisions.map((item) => `
                                <div class="doc-decision-card">
                                    <div class="doc-decision-name">⚡ ${item.title}</div>
                                    <div class="doc-decision-reason">${item.reason}</div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Troubleshooting & Challenges -->
                    <section id="doc-challenges" class="doc-section">
                        <h2 class="doc-section-h2">
                            <span class="doc-anchor-hash">#</span> ${getSecTitle('doc-challenges')}
                        </h2>
                        <div class="doc-troubleshoot-list">
                            ${project.challenges.map((c, idx) => `
                                <div class="doc-troubleshoot-box">
                                    <div class="doc-troubleshoot-head">
                                        <span class="doc-troubleshoot-idx">ISSUE #${idx + 1}</span>
                                        <h4 class="doc-troubleshoot-title">${c.title}</h4>
                                    </div>
                                    <div class="doc-troubleshoot-body">
                                        <div class="doc-troubleshoot-row">
                                            <span class="doc-troubleshoot-label label-issue">${lang === 'es' ? 'Síntoma / Desafío' : 'Symptom / Challenge'}</span>
                                            <p>${c.challenge}</p>
                                        </div>
                                        <div class="doc-troubleshoot-row">
                                            <span class="doc-troubleshoot-label label-fix">${lang === 'es' ? 'Resolución Técnica' : 'Engineered Fix'}</span>
                                            <p>${c.solution}</p>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Impact & Conclusion -->
                    <section id="doc-impact" class="doc-impact-box">
                        <div class="doc-impact-icon" aria-hidden="true">🚀</div>
                        <div>
                            <h4>${getSecTitle('doc-impact')}</h4>
                            <p>${project.impact[lang]}</p>
                        </div>
                    </section>

                    <!-- Documentation Footer Navigation -->
                    <nav class="doc-footer-nav" aria-label="Documentation pagination">
                        ${prevNav ? `
                            <a href="${prevNav.href}" class="doc-nav-card card-prev">
                                <span class="doc-nav-sub">← ${dict.projects.prevProject}</span>
                                <span class="doc-nav-name">${prevNav.name}</span>
                            </a>
                        ` : `<div></div>`}

                        <a href="#PersonalProjects" class="doc-nav-card card-index">
                            <span>⊞ ${dict.projects.allProjects}</span>
                        </a>

                        ${nextNav ? `
                            <a href="${nextNav.href}" class="doc-nav-card card-next">
                                <span class="doc-nav-sub">${dict.projects.nextProject} →</span>
                                <span class="doc-nav-name">${nextNav.name}</span>
                            </a>
                        ` : `<div></div>`}
                    </nav>

                </div>
            </div>
        </div>
    `;

    // Initialize Copy Code buttons
    detailContainer.querySelectorAll('.doc-code-copy-btn').forEach((btn) => {
        btn.addEventListener('click', function () {
            const codeToCopy = this.getAttribute('data-code');
            if (!codeToCopy) return;
            navigator.clipboard.writeText(codeToCopy).then(() => {
                const originalText = this.textContent;
                this.textContent = docsDict.copied;
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            }).catch(() => {});
        });
    });

    // Mobile Hamburger TOC Drawer controls
    const mobileTocTrigger = detailContainer.querySelector('#docMobileTocTrigger');
    const mobileTocDrawer = detailContainer.querySelector('#docMobileTocDrawer');
    const mobileTocClose = detailContainer.querySelector('#docMobileTocClose');
    const mobileTocBackdrop = detailContainer.querySelector('#docMobileTocBackdrop');

    function openMobileToc() {
        if (mobileTocDrawer) {
            mobileTocDrawer.removeAttribute('hidden');
            document.body.classList.add('mobile-toc-open');
        }
    }

    function closeMobileToc() {
        if (mobileTocDrawer) {
            mobileTocDrawer.setAttribute('hidden', '');
            document.body.classList.remove('mobile-toc-open');
        }
    }

    if (mobileTocTrigger) mobileTocTrigger.addEventListener('click', openMobileToc);
    if (mobileTocClose) mobileTocClose.addEventListener('click', closeMobileToc);
    if (mobileTocBackdrop) mobileTocBackdrop.addEventListener('click', closeMobileToc);

    // When tapping a link in the mobile TOC: closes drawer immediately and smoothly scrolls
    detailContainer.querySelectorAll('.doc-mobile-toc-links a').forEach((link) => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            closeMobileToc();
            if (!targetId) return;
            const targetEl = detailContainer.querySelector(targetId);
            if (targetEl) {
                setTimeout(() => {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        });
    });

    // Desktop TOC smooth scrolling
    detailContainer.querySelectorAll('.doc-toc-links a').forEach((link) => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId) return;
            const targetEl = detailContainer.querySelector(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function handleRouting() {
    const hash = window.location.hash || '';
    const route = parseHash(hash);
    const prevRoute = currentRoute;
    currentRoute = route;

    const homeView = document.getElementById('homeView');
    const projectDetailView = document.getElementById('projectDetailView');

    if (!homeView || !projectDetailView) return;

    // Suppress global smooth scrolling during view transitions to eliminate slow animations
    document.documentElement.classList.add('no-smooth-scroll');
    document.documentElement.style.scrollBehavior = 'auto';

    if (route.view === 'project') {
        document.body.classList.add('in-doc-view');
        const siteNavbar = document.querySelector('.site-navbar');
        const mobileNav = document.getElementById('mobileNav');
        if (siteNavbar) siteNavbar.setAttribute('hidden', '');
        if (mobileNav) mobileNav.setAttribute('hidden', '');

        if (prevRoute.view === 'home') {
            lastHomeScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        }

        homeView.setAttribute('hidden', '');
        projectDetailView.removeAttribute('hidden');
        renderProjectDetail(route.projectId, route.subProjectId);

        // Instant jump to top
        window.scrollTo(0, 0);

        setTimeout(() => {
            document.documentElement.classList.remove('no-smooth-scroll');
            document.documentElement.style.scrollBehavior = '';
        }, 60);
    } else {
        resetThemeColors();
        document.body.classList.remove('in-doc-view');
        const siteNavbar = document.querySelector('.site-navbar');
        const mobileNav = document.getElementById('mobileNav');
        if (siteNavbar) siteNavbar.removeAttribute('hidden');
        if (mobileNav) mobileNav.removeAttribute('hidden');

        projectDetailView.setAttribute('hidden', '');
        homeView.removeAttribute('hidden');
        document.title = TRANSLATIONS[currentLang].meta.title;

        if (prevRoute.view === 'project') {
            if (route.section) {
                const targetEl = document.getElementById(route.section);
                if (targetEl) {
                    const top = targetEl.getBoundingClientRect().top + window.pageYOffset - parseFloat(getComputedStyle(targetEl).scrollMarginTop);
                    window.scrollTo(0, top);
                } else {
                    window.scrollTo(0, lastHomeScrollY || 0);
                }
            } else {
                window.scrollTo(0, lastHomeScrollY || 0);
            }
        } else if (route.section) {
            const targetEl = document.getElementById(route.section);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        setTimeout(() => {
            document.documentElement.classList.remove('no-smooth-scroll');
            document.documentElement.style.scrollBehavior = '';
        }, 60);
    }
}

function initSpaRouter() {
    window.addEventListener('hashchange', handleRouting);

    // Global click interceptor to ensure instant transitions without browser native smooth scroll interference
    document.addEventListener('click', (e) => {
        const detailBtn = e.target.closest('a[href^="#/proyecto/"], a[href^="#/project/"]');
        if (detailBtn) {
            e.preventDefault();
            if (currentRoute.view === 'home') {
                lastHomeScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
            }
            document.documentElement.classList.add('no-smooth-scroll');
            document.documentElement.style.scrollBehavior = 'auto';
            window.location.hash = detailBtn.getAttribute('href');
            return;
        }

        const backBtn = e.target.closest('.doc-back-link, .card-index');
        if (backBtn) {
            e.preventDefault();
            document.documentElement.classList.add('no-smooth-scroll');
            document.documentElement.style.scrollBehavior = 'auto';
            window.location.hash = '#PersonalProjects';
            return;
        }
    });

    handleRouting();
}

/* ==========================================================================
   Contact Form with Web3Forms & SweetAlert2
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');
    const submitBtn = document.getElementById('contactSubmitBtn');
    const botcheckInput = form.querySelector('input[name="botcheck"]');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    const clearError = (input, errorEl) => {
        if (!input) return;
        input.classList.remove('input-error');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.remove('visible');
        }
    };

    const setError = (input, errorEl, message) => {
        if (!input) return;
        input.classList.add('input-error');
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.add('visible');
        }
    };

    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
        if (!input) return;
        input.addEventListener('input', () => {
            if (input === nameInput) clearError(nameInput, nameError);
            if (input === emailInput) clearError(emailInput, emailError);
            if (input === subjectInput) clearError(subjectInput, subjectError);
            if (input === messageInput) clearError(messageInput, messageError);
        });
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(subjectInput, subjectError);
        clearError(messageInput, messageError);

        let isValid = true;
        let firstInvalid = null;

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const emailVal = emailInput ? emailInput.value.trim() : '';
        const subjectVal = subjectInput ? subjectInput.value.trim() : '';
        const messageVal = messageInput ? messageInput.value.trim() : '';

        if (!nameVal) {
            setError(nameInput, nameError, dict.contact.validationName);
            isValid = false;
            if (!firstInvalid) firstInvalid = nameInput;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal || !emailRegex.test(emailVal)) {
            setError(emailInput, emailError, dict.contact.validationEmail);
            isValid = false;
            if (!firstInvalid) firstInvalid = emailInput;
        }

        if (!subjectVal) {
            setError(subjectInput, subjectError, dict.contact.validationSubject);
            isValid = false;
            if (!firstInvalid) firstInvalid = subjectInput;
        }

        if (!messageVal || messageVal.length < 10) {
            setError(messageInput, messageError, dict.contact.validationMessage);
            isValid = false;
            if (!firstInvalid) firstInvalid = messageInput;
        }

        if (!isValid) {
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        // Honeypot check
        if (botcheckInput && botcheckInput.checked) {
            return;
        }

        // Disable submit button and show loading state
        submitBtn.disabled = true;
        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>${dict.contact.sendingBtn}</span> <span class="spinner-icon" aria-hidden="true">⏳</span>`;

        const payload = {
            access_key: '09ac978c-3deb-412a-a330-2d58f924f6cc',
            from_name: 'JayzirTech Portfolio',
            subject: `[JayzirTech Portfolio] ${subjectVal}`,
            name: nameVal,
            email: emailVal,
            message: messageVal
        };

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (response.status === 200 && result.success) {
                form.reset();
                if (typeof Swal !== 'undefined') {
                    Swal.fire({
                        icon: 'success',
                        title: dict.contact.successTitle,
                        text: dict.contact.successText,
                        confirmButtonText: dict.contact.acceptBtn,
                        buttonsStyling: false,
                        customClass: {
                            popup: 'portfolio-swal-popup',
                            title: 'portfolio-swal-title',
                            htmlContainer: 'portfolio-swal-html',
                            confirmButton: 'portfolio-swal-btn'
                        }
                    });
                } else {
                    alert(dict.contact.successText);
                }
            } else {
                throw new Error(result.message || 'Submission failed');
            }
        } catch (error) {
            console.error('Contact form submission error:', error);
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'error',
                    title: dict.contact.errorTitle,
                    text: dict.contact.errorText,
                    confirmButtonText: dict.contact.acceptBtn,
                    buttonsStyling: false,
                    customClass: {
                        popup: 'portfolio-swal-popup',
                        title: 'portfolio-swal-title',
                        htmlContainer: 'portfolio-swal-html',
                        confirmButton: 'portfolio-swal-btn'
                    }
                });
            } else {
                alert(dict.contact.errorText);
            }
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
        }
    });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
function bootstrapPortfolio() {
    initPreferences();
    initNavigation();
    initPortraitTilt();
    initAntigravityStars();
    initSpaRouter();
    initContactForm();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapPortfolio);
} else {
    bootstrapPortfolio();
}
