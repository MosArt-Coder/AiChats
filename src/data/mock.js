export const IMPORTED_CHATS_FROM_PDF = [
    {
        id: 't1',
        title: 'Sito Web: Mostro Artigiano',
        date: 'Importato oggi',
        time: '10:30',
        preview: 'Benvenuti nel sito di Mostro Artigiano, l\'impresa "diversa"...',
        model: 'ChatGPT',
        provider: 'OpenAI',
        fullText: 'User: Scrivi un intro testuale per un sito originale... Mostro Artigiano... rispetto per l\'ambiente, onestà intellettuale.\n\nChatGPT: Benvenuti nel sito di Mostro Artigiano, l\'azienda che sfida il conformismo e la produzione di massa...',
        tags: ['Business', 'Copywriting'],
        suggestedProject: 'Mostro Artigiano'
    },
    {
        id: 't2',
        title: 'Codice HTML Cerchi Cosmici',
        date: 'Importato oggi',
        time: '10:25',
        preview: 'Scrivi una semplice pagina in html, con sfondo nero, cerchio giallo...',
        model: 'ChatGPT',
        provider: 'OpenAI',
        fullText: 'User: Scrivi una semplice pagina in html... rappresentante il sole, terra, luna.\n\nChatGPT: Ciao! Ecco un esempio di codice HTML...\n\nUser: correggilo in maniera tale che nessun cerchio si sovrapponga...',
        tags: ['Coding', 'HTML/CSS'],
        suggestedProject: 'Sviluppo Web'
    },
    {
        id: 't3',
        title: 'Zar Strogoff & Corriere',
        date: 'Importato oggi',
        time: '10:20',
        preview: 'Chi era lo zar di michelle strogoff faceva di corrieri',
        model: 'ChatGPT',
        provider: 'OpenAI',
        fullText: 'User: Chi era lo zar di michelle strogoff...\n\nChatGPT: Michelle Strogoff è un personaggio letterario del romanzo "Michael Strogoff"... Alessandro II non appare come personaggio...',
        tags: ['Letteratura', 'Curiosità'],
        suggestedProject: 'Cultura Generale'
    },
    {
        id: 't4',
        title: 'Barzelletta Superman',
        date: 'Importato oggi',
        time: '10:15',
        preview: 'Com\'è quella vecchissima barzelletta di superman...',
        model: 'ChatGPT',
        provider: 'OpenAI',
        fullText: 'User: Com\'è quella vecchissima barzelletta di superman...\n\nChatGPT: La barzelletta si chiama "Chi è Superman?"... "Non è un fulmine, non è un aereo... è Superman!"',
        tags: ['Svago'],
        suggestedProject: null
    }
];

export const PROCESSED_CHATS = [
    {
        id: 'c1',
        title: 'Concetto "Mostro Artigiano"',
        model: 'ChatGPT',
        provider: 'OpenAI',
        date: '2023-05-12',
        preview: 'Il nome è fondamentale per il concept padre...',
        project: 'Mostro Artigiano',
        tags: ['Branding', 'Filosofia'],
        rating: 5,
        status: 'processed',
        messages: [
            { id: 'm1', role: 'user', content: 'Il nome di "Mostro Artigiano" è piuttosto fondamentale per il concept padre attorno cui ruota lo spirito di questa mia attività. Primo fra tutti è la definizione di "mostro" (un estratto dalla treccani: "[...] Con caratteristiche estranee al consueto...).' },
            {
                id: 'm2',
                role: 'assistant',
                model: 'ChatGPT',
                content: 'Capisco meglio adesso il significato dietro il nome "Mostro Artigiano". Effettivamente, l\'idea di un mostro con membra eterogenee e abilità diverse può essere un modo originale ed efficace per rappresentare la varietà dei servizi offerti.',
                highlights: [
                    { text: 'modo originale ed efficace per rappresentare la varietà dei servizi', color: 'bg-green-500/20 text-green-200 border-b border-green-500/50', note: 'Validazione del concept' }
                ]
            },
            { id: 'm3', role: 'user', content: 'C\'è un aspetto in particolare (dell\'essere mostro) che è il più profondo e al tempo stesso oscuro, ovvero il portare alla luce verità spesso scomode.' },
            {
                id: 'm4',
                role: 'assistant',
                model: 'ChatGPT',
                content: 'Questo può essere un equilibrio difficile da trovare, ma può essere fatto attraverso l\'uso di toni e parole evocative. Ad esempio, puoi utilizzare frasi come "Scopriamo insieme la verità dietro i materiali che usiamo".',
                highlights: [
                    { text: 'uso di toni e parole evocative', color: 'bg-yellow-500/20 text-yellow-200 border-b border-yellow-500/50', note: 'Strategia comunicativa' }
                ]
            }
        ]
    }
];

export const MOCK_ATOMS = [
    { id: 'a1', title: 'Definizione "Mostro"', type: 'concept', content: 'Essere che si presenta con caratteristiche estranee al consueto ordine naturale. Formato di membra eterogenee.', sourceChat: 'c1', project: 'Mostro Artigiano' },
    { id: 'a2', title: 'Strategia Verità Scomode', type: 'strategy', content: 'Non mostrare le verità scomode direttamente, ma evocarle. Usare la pagina "Concept" per l\'approfondimento oscuro.', sourceChat: 'c1', project: 'Mostro Artigiano' },
    { id: 'a3', title: 'Animazione CSS Solare', type: 'snippet', content: '@keyframes rotate-sun { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }', sourceChat: 't2', project: 'Sviluppo Web' },
];
