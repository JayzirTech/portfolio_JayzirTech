/**
 * Lenguajes y tecnologías: agrupa las tarjetas y muestra en qué proyectos se usó cada una.
 * Para añadir un proyecto a una tecnología basta con sumar su clave en TECHS.
 */
(function () {
    const t = (es, en) => ({ es, en });

    const PROJECTS = {
        montulens: { name: t('MontuLens', 'MontuLens'), url: '#/proyecto/montulens' },
        visiometric: { name: t('Visiometric Labs', 'Visiometric Labs'), url: '#/proyecto/visiometric-suite' },
        iglesia: { name: t('Automatizaciones para una iglesia (detenido)', 'Church automations (paused)') },
        solar: { name: t('Tesis: control de paneles solares', 'Thesis: solar panel control') },
        datamart: { name: t('DataMart ETL', 'DataMart ETL'), url: '#/proyecto/datamart-pipeline' },
        mercado: { name: t('Mercado Nube', 'Mercado Nube'), url: '#/proyecto/mercado-nube' },
        mercaandes: { name: t('MercaAndes', 'MercaAndes'), url: 'https://github.com/MercaAndesRiwi' },
        bankos: { name: t('BankOS', 'BankOS'), url: 'https://github.com/BankOs-project' },
        analisis: { name: t('Análisis de datos (Riwi)', 'Data analysis (Riwi)'), url: 'https://github.com/JayzirTech-Riwi/analisis-de-datos' },
        spark: { name: t('Ejercicio de ventas con Spark', 'Spark sales exercise'), url: 'https://github.com/JayzirTech-Riwi/analisis-de-datos/tree/main/airflow_practical_exercise' }
    };
    const REAL = ['montulens', 'visiometric', 'iglesia', 'solar'];

    // El orden de esta lista es el orden en pantalla
    const TECHS = [
        ['Angular', 'real', ['montulens', 'visiometric'], 'https://angular.dev/', 'angular'],
        ['TypeScript', 'real', ['montulens', 'visiometric'], 'https://www.typescriptlang.org/', 'typescript'],
        ['JavaScript', 'real', ['visiometric']],
        ['HTML5', 'real', ['montulens', 'visiometric']],
        ['CSS3', 'real', ['montulens', 'visiometric']],
        ['Tailwind CSS', 'real', ['montulens', 'visiometric'], 'https://tailwindcss.com/', 'tailwindcss'],
        ['Three.js', 'real', ['visiometric'], 'https://threejs.org/', 'threejs'],
        ['Python', 'real', ['montulens', 'datamart', 'mercado', 'mercaandes', 'bankos', 'analisis']],
        ['FastAPI', 'real', ['montulens', 'datamart', 'mercado', 'mercaandes', 'bankos']],
        ['PostgreSQL', 'real', ['montulens', 'datamart', 'mercado', 'mercaandes', 'bankos']],
        ['SQL (ISO/IEC 9075)', 'real', ['montulens', 'datamart', 'mercado']],
        ['Supabase', 'real', ['montulens'], 'https://supabase.com/', 'supabase'],
        ['Git', 'real', ['montulens', 'visiometric']],
        ['n8n', 'real', ['iglesia']],
        ['Arduino', 'real', ['solar']],
        ['Pandas', 'learning', ['mercado', 'mercaandes', 'analisis']],
        ['Apache Airflow', 'learning', ['datamart', 'mercado', 'mercaandes']],
        ['RabbitMQ', 'learning', ['datamart', 'mercaandes']],
        ['Docker', 'learning', ['datamart', 'mercado', 'bankos', 'mercaandes']],
        ['Apache Spark', 'learning', ['spark', 'mercaandes']]
    ];

    const TEXT = {
        real: t('Usadas en proyectos reales', 'Used in real projects'),
        learning: t('En proyectos de aprendizaje', 'In learning projects'),
        realTag: t('Real', 'Real'),
        learningTag: t('Aprendizaje', 'Learning'),
        site: t('Sitio oficial ↗', 'Official site ↗')
    };

    const section = document.getElementById('Language');
    if (!section) return;

    const el = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text) node.textContent = text;
        return node;
    };
    const external = (a) => { a.target = '_blank'; a.rel = 'noopener noreferrer'; };

    const existing = {};
    section.querySelectorAll('a.tech-item').forEach((a) => { existing[a.title] = a; });
    section.querySelectorAll('.tech-grid').forEach((g) => g.remove());

    const grids = {};
    ['real', 'learning'].forEach((group) => {
        const title = el('h4', 'tech-group-title');
        title.dataset.group = group;
        grids[group] = el('div', 'tech-grid');
        section.append(title, grids[group]);
    });

    const cards = [];
    let openCard = null;
    let openedAt = 0;

    function close() {
        if (!openCard) return;
        openCard.classList.remove('is-open');
        openCard.querySelector('.tech-item').setAttribute('aria-expanded', 'false');
        openCard = null;
    }
    function open(card) {
        if (openCard === card) return;
        close();
        openCard = card;
        openedAt = Date.now();
        card.classList.add('is-open');
        card.querySelector('.tech-item').setAttribute('aria-expanded', 'true');
        // Evita que la lista se salga de la pantalla
        const pop = card.querySelector('.tech-popover');
        pop.style.setProperty('--shift', '0px');
        const box = pop.getBoundingClientRect();
        const max = document.documentElement.clientWidth - 8;
        const shift = box.left < 8 ? 8 - box.left : box.right > max ? max - box.right : 0;
        pop.style.setProperty('--shift', shift + 'px');
    }

    TECHS.forEach(([key, group, used, url, logo]) => {
        let item = existing[key];
        if (!item) {
            if (!url) return;
            item = el('a', 'tech-item');
            item.href = url;
            item.title = key;
            external(item);
            const icon = el('img', `language-img tech-logo-${logo}`);
            icon.src = `./index_styles/assets/imgs/tech/${logo}.svg`;
            icon.alt = key;
            icon.width = icon.height = 50;
            item.append(icon, el('span', 'tech-name', key));
        }
        const officialUrl = item.href;
        const label = item.title;
        item.removeAttribute('title');
        item.setAttribute('aria-expanded', 'false');

        const card = el('div', 'tech-card');
        const pop = el('div', 'tech-popover');
        const box = el('div', 'tech-popover-box');
        pop.append(box);
        card.append(item, pop);
        grids[group].append(card);
        cards.push({ box, used, officialUrl, label });

        item.addEventListener('click', (e) => {
            e.preventDefault();
            if (openCard === card && Date.now() - openedAt > 350) close();
            else open(card);
        });
        card.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(card); });
        card.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') close(); });
        card.addEventListener('focusin', () => open(card));
        card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget)) close(); });
    });

    function render() {
        const lang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'es';
        section.querySelectorAll('.tech-group-title').forEach((h) => { h.textContent = TEXT[h.dataset.group][lang]; });
        cards.forEach(({ box, used, officialUrl, label }) => {
            const list = el('ul', 'tech-projects');
            used.forEach((id) => {
                const project = PROJECTS[id];
                const li = el('li');
                const name = el(project.url ? 'a' : 'span', '', project.name[lang]);
                if (project.url) {
                    name.href = project.url;
                    if (project.url.startsWith('http')) external(name);
                    name.addEventListener('click', close);
                }
                const real = REAL.includes(id);
                li.append(name, el('em', real ? 'tag-real' : 'tag-learning', TEXT[real ? 'realTag' : 'learningTag'][lang]));
                list.append(li);
            });
            const site = el('a', 'tech-site', TEXT.site[lang]);
            site.href = officialUrl;
            external(site);
            box.replaceChildren(el('strong', '', label.replace(/ \(.*\)$/, '')), list, site);
        });
    }

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    document.addEventListener('pointerdown', (e) => { if (openCard && !openCard.contains(e.target)) close(); });
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    render();
})();
