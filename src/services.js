/**
 * Sección de servicios: cada tarjeta parte de un problema del cliente y lleva al formulario de contacto.
 */
(function () {
    const root = document.getElementById('Services');
    if (!root) return;
    const t = (es, en) => ({ es, en });

    const TEXT = {
        title: t('¿Qué problema te quito de encima?', 'Which problem can I take off your plate?'),
        lead: t('Tareas que se repiten, datos regados, ventas que se escapan porque nadie alcanzó a responder. Si eso te está costando tiempo y dinero, yo soy tu solución.',
            'Repetitive tasks, scattered data, sales slipping away because nobody replied in time. If that is costing you time and money, I am your solution.'),
        cta: t('Cotiza tu solución gratis', 'Get a free quote'),
        card: t('Quiero solucionarlo', 'Fix this for me'),
        closingTitle: t('¿Cuánto te está costando no resolverlo?', 'What is it costing you to leave it unsolved?'),
        closing: t('Cada día sin automatizar es tiempo y dinero que se pierde. Tú te encargas de tu negocio, yo de lo que te frena.',
            'Every day without automation is time and money lost. You take care of your business, I take care of what holds it back.'),
        closingCta: t('Resolver mi problema', 'Solve my problem'),
        subject: t('Cotización', 'Quote request'),
        message: t('Hola Jayzir, necesito ayuda con: ', 'Hi Jayzir, I need help with: ')
    };

    const SERVICES = [
        ['🤖', t('Automatizaciones', 'Automation'), t('“Pierdo horas haciendo lo mismo todos los días”', '“I lose hours doing the same thing every day”'),
            t('Conecto WhatsApp, Telegram, hojas de cálculo y tus herramientas para que el trabajo repetitivo se haga solo.', 'I connect WhatsApp, Telegram, spreadsheets and your tools so repetitive work runs by itself.')],
        ['🛒', t('Catálogos y cotizadores online', 'Online catalogues and quoting'), t('“Se me escapan ventas por no responder a tiempo”', '“I lose sales because I can’t reply in time”'),
            t('Tus clientes ven productos disponibles y piden su cotización a cualquier hora, sin esperarte.', 'Your customers see what is available and request a quote at any hour, without waiting for you.')],
        ['💻', t('Aplicaciones web a la medida', 'Custom web applications'), t('“Mi negocio vive en cuadernos y hojas de cálculo”', '“My business lives in notebooks and spreadsheets”'),
            t('Un sistema propio para inventario, pedidos y usuarios: todo en un solo lugar y sin enredos.', 'Your own system for inventory, orders and users: everything in one place, no mess.')],
        ['📊', t('Datos y reportes automáticos', 'Automated data and reports'), t('“Tomo decisiones a ciegas”', '“I make decisions blind”'),
            t('Reúno y limpio tu información para que veas qué se vende, qué se pierde y dónde actuar.', 'I gather and clean your information so you see what sells, what leaks and where to act.')],
        ['🚀', t('Páginas web que venden', 'Websites that sell'), t('“No me encuentran en internet”', '“Nobody finds me online”'),
            t('Páginas rápidas y modernas, pensadas para convertir visitas en clientes.', 'Fast, modern pages designed to turn visitors into customers.')],
        ['⚙️', t('Control y prototipos con Arduino', 'Arduino control and prototypes'), t('“Alguien tiene que estar pendiente del equipo”', '“Someone has to keep an eye on the machine”'),
            t('Sensores y control para que tus procesos físicos se vigilen y ajusten solos.', 'Sensors and control so your physical processes monitor and adjust themselves.')]
    ];

    const el = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text) node.textContent = text;
        return node;
    };

    let autoSubject = '';
    let autoMessage = '';

    // Lleva al formulario y lo deja prellenado, sin pisar lo que el visitante haya escrito
    function contact(lang, service) {
        const subject = document.getElementById('contactSubject');
        const message = document.getElementById('contactMessage');
        const nextSubject = TEXT.subject[lang] + (service ? `: ${service}` : '');
        const nextMessage = TEXT.message[lang];
        if (!subject.value || subject.value === autoSubject) subject.value = autoSubject = nextSubject;
        if (!message.value || message.value === autoMessage) message.value = autoMessage = nextMessage;
        if (location.hash !== '#ContactMe') history.pushState(null, '', '#ContactMe');
        document.getElementById('ContactMe').scrollIntoView({ behavior: 'smooth' });
        document.getElementById('contactName').focus({ preventScroll: true });
    }

    function button(cls, label, onClick) {
        const b = el('button', cls, label);
        b.type = 'button';
        b.addEventListener('click', onClick);
        return b;
    }

    function render() {
        const lang = document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'es';
        const grid = el('div', 'services-grid');
        SERVICES.forEach(([icon, name, pain, solution]) => {
            const card = el('article', 'service-card');
            const badge = el('span', 'service-icon', icon);
            badge.setAttribute('aria-hidden', 'true');
            card.append(badge, el('h4', 'service-pain', pain[lang]), el('span', 'service-name', name[lang]), el('p', '', solution[lang]),
                button('service-link', `${TEXT.card[lang]} →`, () => contact(lang, name[lang])));
            grid.append(card);
        });
        const closing = el('div', 'services-closing');
        closing.append(el('h4', '', TEXT.closingTitle[lang]), el('p', '', TEXT.closing[lang]),
            button('btn btn-primary services-cta', TEXT.closingCta[lang], () => contact(lang)));
        root.replaceChildren(el('h3', '', TEXT.title[lang]), el('p', 'services-lead', TEXT.lead[lang]),
            button('btn btn-primary services-cta', TEXT.cta[lang], () => contact(lang)), grid, closing);
    }

    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    render();
})();
