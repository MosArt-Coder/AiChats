import { create } from 'zustand';

export const useStore = create((set) => ({
    // Navigation State
    activeView: 'triage', // triage | workbench | library
    activeChatId: null, // For workbench selection

    // Data State
    inbox: [],
    processed: [],
    atoms: [],

    // Actions
    setActiveView: (view) => set({ activeView: view }),
    setActiveChatId: (id) => set({ activeChatId: id }),
    navigateToChat: (chatId) => set({ activeView: 'workbench', activeChatId: chatId }),

    // Data Actions
    setInbox: (items) => set({ inbox: items }),

    loadInitialData: (data) => set({
        inbox: data.inbox || [],
        processed: data.processed || [],
        atoms: data.atoms || []
    }),

    // Helper: Simple parser for "User: ... \n\nChatGPT: ..." format
    _parseFullTextToMessages: (text, model) => {
        if (!text) return [];
        // Split by lines that look like "User:" or "ChatGPT:" or "Assistant:"
        // This is a naive regex parser for the mockup
        const chunks = text.split(/(User:|ChatGPT:|Assistant:)/g).filter(c => c.trim());
        const messages = [];
        let currentRole = 'user'; // Default start

        for (let i = 0; i < chunks.length; i++) {
            const chunk = chunks[i].trim();
            if (chunk === 'User:') currentRole = 'user';
            else if (['ChatGPT:', 'Assistant:'].includes(chunk)) currentRole = 'assistant';
            else {
                // Content
                messages.push({
                    id: Math.random().toString(36).substr(2, 9),
                    role: currentRole,
                    content: chunk,
                    model: currentRole === 'assistant' ? model : null
                });
            }
        }
        return messages;
    },

    moveToProcessed: (id) => set((state) => {
        const item = state.inbox.find(i => i.id === id);
        if (!item) return {};

        // Parse messages if not present
        let messages = item.messages;
        if (!messages || messages.length === 0) {
            // Self-reference the helper we just defined? No, can't easily access internal helpers in Zustand create this way without 'get'.
            // Let's inline the logic or use a static helper outside.
            // Using inline logic for safety here as 'this' context varies.
            const text = item.fullText || "";
            const chunks = text.split(/(User:|ChatGPT:|Assistant:)/g).filter(c => c.trim());
            const parsedMsgs = [];
            let currentRole = 'user';

            for (let i = 0; i < chunks.length; i++) {
                const chunk = chunks[i].trim();
                if (chunk === 'User:') currentRole = 'user';
                else if (['ChatGPT:', 'Assistant:'].includes(chunk)) currentRole = 'assistant';
                else {
                    parsedMsgs.push({
                        id: Math.random().toString(36).substr(2, 9),
                        role: currentRole,
                        content: chunk,
                        model: currentRole === 'assistant' ? item.model : null
                    });
                }
            }
            messages = parsedMsgs;
        }

        const processedItem = {
            ...item,
            status: 'processed',
            rating: 0,
            project: item.suggestedProject || 'Uncategorized',
            messages: messages
        };

        return {
            inbox: state.inbox.filter(i => i.id !== id),
            processed: [processedItem, ...state.processed] // Add to top
        };
    }),

    archiveChat: (id) => set((state) => ({
        inbox: state.inbox.filter(i => i.id !== id)
    })),

    addAtom: (atom) => set((state) => ({
        atoms: [atom, ...state.atoms]
    })),

    // --- NEW ACTIONS FOR MOCKUP INTERACTIVITY ---

    addMockChat: () => set((state) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newChat = {
            id: `mock-${id}`,
            title: `Nuova Importazione ${state.inbox.length + 1}`,
            date: 'Appena ora',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            preview: 'Contenuto importato automaticamente...',
            model: 'Claude 3.5',
            provider: 'Anthropic',
            fullText: "User: Analizziamo questo nuovo concetto.\n\nChatGPT: Certamente, ecco un'analisi approfondita basata sui dati forniti.",
            tags: ['Auto-Import'],
            suggestedProject: 'Nuovi Progetti'
        };
        return { inbox: [newChat, ...state.inbox] };
    }),

    addNote: (chatId, messageId, highlight) => set((state) => {
        return {
            processed: state.processed.map(chat => {
                if (chat.id !== chatId) return chat;
                return {
                    ...chat,
                    messages: chat.messages.map(msg => {
                        if (msg.id !== messageId) return msg;
                        return {
                            ...msg,
                            highlights: [...(msg.highlights || []), highlight]
                        };
                    })
                };
            })
        };
    }),

    // For simulation/mock loading
    initStoreWithMocks: (mocks) => set({
        inbox: mocks.inbox || [],
        processed: mocks.processed || [],
        atoms: mocks.atoms || []
    }),

    // Actual Import Action
    importChats: (newChats) => set((state) => {
        // Avoid duplicates by ID if possible, otherwise just append
        // For safety, we can regenerate IDs or trust the import.
        // Let's assume the import might have colliding IDs if generated poorly, so we ensure uniqueness or just append.
        return {
            inbox: [...newChats, ...state.inbox]
        };
    })
}));
