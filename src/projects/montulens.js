/**
 * ==========================================================================
 * Project: MontuLens
 * ==========================================================================
 */
(function () {
    const t = (es, en) => ({ es, en });
    const project = {
        id: 'montulens',
        version: 'v1.0.0-mvp',
        status: 'in-development',
        title: t('MontuLens', 'MontuLens'),
        category: t('Aplicación Web Full Stack', 'Full Stack Web Application'),
        badge: t('Catálogo y Cotizaciones', 'Catalogue & Quotes'),
        theme: {
            accent: '#4cc2f1',
            accentContrast: '#06202c',
            accentSoft: 'rgba(76, 194, 241, 0.08)',
            accentGlow: 'rgba(76, 194, 241, 0.25)',
            accentBorder: 'rgba(76, 194, 241, 0.3)'
        },
        painSummary: t(
            'Catálogo mayorista de monturas donde las ópticas consultan las referencias disponibles y piden su cotización, que se envía en PDF por WhatsApp.',
            'Wholesale eyeglass-frame catalogue where opticians browse the available references and request a quote, delivered as a PDF over WhatsApp.'
        ),
        demo: 'https://montulens.jayzirtech.com',
        demoLabel: t('Visitar Sitio Web', 'Visit Website'),
        specs: [
            { key: t('Frontend', 'Frontend'), value: 'Angular + Tailwind CSS' },
            { key: t('Backend', 'Backend'), value: 'Python (FastAPI) + WebSockets' },
            { key: t('Datos', 'Data'), value: 'Supabase (PostgreSQL, Auth, Storage)' },
            { key: t('Mensajería', 'Messaging'), value: 'Evolution API (WhatsApp)' },
            { key: t('Despliegue', 'Deployment'), value: 'Cloudflare Workers + Railway' }
        ],
        tags: ['Angular', 'Tailwind CSS', 'FastAPI', 'WebSockets', 'Supabase', 'PostgreSQL', 'Cloudflare', 'Railway'],
        gallery: [
            {
                src: './index_styles/assets/imgs/projects/montulens-preview.jpg',
                caption: t('Catálogo público con categorías, buscador y cotización.', 'Public catalogue with categories, search and quoting.')
            },
            {
                src: './index_styles/assets/imgs/projects/montulens-inventario.jpg',
                caption: t('Panel de inventario con variantes y stock (datos de prueba).', 'Inventory panel with variants and stock (test data).')
            },
            {
                src: './index_styles/assets/imgs/projects/montulens-cotizaciones.jpg',
                caption: t('Bandeja de cotizaciones por estado (datos de prueba).', 'Quote inbox by status (test data).')
            }
        ],
        overview: t(
            'MontuLens es una aplicación web para la venta mayorista de monturas: catálogo público, cotizaciones, inventario con fotos por color y una cámara de celular vinculada por código QR para tomar las fotos de los productos.',
            'MontuLens is a web application for wholesale eyeglass frames: a public catalogue, quotes, inventory with photos per colour, and a phone camera linked by QR code to photograph products.'
        ),
        problem: {
            title: t('Problema & Necesidad', 'Problem & Need'),
            description: t(
                'La venta mayorista necesita mostrar qué referencias y colores hay disponibles, y responder cada pedido con una cotización clara y con vigencia.',
                'Wholesale sales need to show which references and colours are available, and answer each request with a clear quote that expires.'
            ),
            painPoints: t(
                ['Mostrar solo lo disponible, con foto por color.', 'Enviar cotizaciones en PDF sin armarlas a mano.', 'Controlar la vigencia y el estado de cada cotización.', 'Fotografiar el inventario con el celular y verlo en el computador.'],
                ['Show only what is available, with a photo per colour.', 'Send PDF quotes without building them by hand.', 'Track the validity and status of each quote.', 'Photograph inventory with a phone and see it on the computer.']
            )
        },
        architecture: {
            title: t('Arquitectura & Flujo', 'Architecture & Flow'),
            description: t(
                'Frontend en Angular, API REST y WebSockets en FastAPI, y Supabase para datos, autenticación y archivos.',
                'Angular front end, a FastAPI REST and WebSocket API, and Supabase for data, authentication and files.'
            ),
            flow: [
                { step: '01. Catálogo', desc: 'El cliente busca por marca o referencia y arma su cotización.' },
                { step: '02. Cotización', desc: 'Pasa de pendiente a en proceso cuando un asesor la toma.' },
                { step: '03. WhatsApp + PDF', desc: 'La API genera el PDF y lo envía con Evolution API.' },
                { step: '04. Cierre', desc: 'Se confirma, se vende o se cancela; a las 24 horas vence sola.' }
            ],
            keyDecisions: [
                { title: 'Roles sin registro público', reason: 'Administrador, vendedor e inventario se definen en Supabase Auth.' },
                { title: 'Seguridad en la base de datos', reason: 'Políticas RLS y funciones transaccionales en PostgreSQL.' },
                { title: 'Vencimiento automático', reason: 'pg_cron cancela las cotizaciones que cumplen 24 horas sin cerrarse.' }
            ]
        },
        challenges: [
            {
                title: 'Límites por dirección IP detrás de Cloudflare',
                challenge: 'Los límites de cotización e inicio de sesión contaban la IP de Cloudflare y no la del visitante.',
                solution: 'La API toma la dirección real del visitante para aplicar los límites.'
            }
        ],
        impact: t(
            'En desarrollo. El MVP 1.0 ya cuenta con catálogo, cotizaciones, inventario y manuales por rol.',
            'In development. MVP 1.0 already includes the catalogue, quotes, inventory and role-based manuals.'
        )
    };

    if (typeof window !== 'undefined') {
        window.PROJECTS_DATA = window.PROJECTS_DATA || [];
        window.PROJECTS_DATA.push(project);
    }
    if (typeof module !== 'undefined') {
        module.exports = project;
    }
})();
