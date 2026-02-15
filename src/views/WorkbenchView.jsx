import React, { useState, useEffect } from 'react';
import { useStore } from '../hooks/useStore';
import { ModelBadge } from '../components/ui/ModelBadge';
import {
    Search, PanelLeftClose, Folder, PanelLeftOpen, PanelRightOpen, PanelRightClose,
    Star, Tag, FileText, PenTool, Cpu, Highlighter
} from 'lucide-react';

export const WorkbenchView = () => {
    // Global Store
    const processedChats = useStore(state => state.processed);
    const selectedChatId = useStore(state => state.activeChatId);
    const setSelectedChatId = useStore(state => state.setActiveChatId);

    // Actions
    const addNote = useStore(state => state.addNote);
    const addAtom = useStore(state => state.addAtom);
    const setChatRating = useStore(state => state.setChatRating);
    const addChatTag = useStore(state => state.addChatTag);
    const removeChatTag = useStore(state => state.removeChatTag);

    // Local UI State
    const [leftPanelOpen, setLeftPanelOpen] = useState(true);
    const [rightPanelOpen, setRightPanelOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [projectFilter, setProjectFilter] = useState(null); // null = all
    const [newTagInput, setNewTagInput] = useState('');
    const [showTagInput, setShowTagInput] = useState(false);

    // Initial Selection Logic
    useEffect(() => {
        if (processedChats.length > 0 && !selectedChatId) {
            setSelectedChatId(processedChats[0].id);
        }
    }, [processedChats, selectedChatId, setSelectedChatId]);

    const selectedChat = processedChats.find(c => c.id === selectedChatId);

    // Filtering Logic
    const filteredChats = processedChats.filter(chat => {
        const matchesSearch = chat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            chat.preview.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesProject = projectFilter ? chat.project === projectFilter : true;
        return matchesSearch && matchesProject;
    });

    const activeProjects = [...new Set(processedChats.map(c => c.project || 'Uncategorized'))];

    // Helper handlers
    const handleAddNote = (msgId, text) => {
        if (!selectedChatId) return;
        addNote(selectedChatId, msgId, {
            text: text.substring(0, 20) + "...",
            color: 'bg-yellow-500/20 text-yellow-200 border-b border-yellow-500/50',
            note: 'Nota manuale'
        });
    };

    const handleAddHighlight = (msgId, text) => {
        if (!selectedChatId) return;
        addNote(selectedChatId, msgId, {
            text: text.substring(0, 15) + "...",
            color: 'bg-green-500/20 text-green-200 border-b border-green-500/50',
            note: 'Highlighter'
        });
    }

    const handleExtractAtom = (msgId = null, content = null) => {
        if (!selectedChat) return;
        addAtom({
            id: Math.random().toString(36).substr(2, 9),
            title: `Concetto da ${selectedChat.title}`,
            type: 'concept',
            content: content || 'Contenuto estratto automaticamente...',
            sourceChat: selectedChat.id,
            project: selectedChat.project
        });
        console.log("Atom extracted");
    };

    const handleAddTag = (e) => {
        if (e.key === 'Enter' && newTagInput.trim()) {
            addChatTag(selectedChatId, newTagInput.trim());
            setNewTagInput('');
            setShowTagInput(false);
        }
    };

    const renderMessageContent = (content, highlights, msgId) => {
        if (!highlights || highlights.length === 0) return content;

        return (
            <>
                {content}
                <div className="mt-2 flex flex-wrap gap-2">
                    {highlights.map((h, idx) => (
                        <span key={idx} className={`textxs inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-white/5 ${h.color}`}>
                            <span className="opacity-50 text-[10px]">REF:</span> {h.text}
                            {h.note && h.note !== 'Highlighter' && <span className="text-[10px] italic opacity-75">- {h.note}</span>}
                        </span>
                    ))}
                </div>
            </>
        )
    };

    if (!selectedChat) {
        return (
            <div className="flex h-full w-full items-center justify-center bg-slate-950 text-slate-500">
                <p>Nessuna chat selezionata o disponibile.</p>
            </div>
        )
    }

    return (
        <div className="flex h-full w-full overflow-hidden bg-slate-950">

            {/* 3.1 LEFT PANEL: NAVIGATION */}
            <div className={`${leftPanelOpen ? 'w-64 opacity-100' : 'w-0 opacity-0'} transition-all duration-300 border-r border-slate-800 bg-slate-900 flex flex-col whitespace-nowrap overflow-hidden`}>
                <div className="p-3 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Esplora</span>
                    <button onClick={() => setLeftPanelOpen(false)} className="text-slate-500 hover:text-slate-200"><PanelLeftClose size={16} /></button>
                </div>

                <div className="p-3">
                    <div className="relative mb-4">
                        <Search className="absolute left-2.5 top-2 text-slate-500" size={14} />
                        <input
                            type="text"
                            placeholder="Filtra..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-slate-800 text-slate-200 text-xs rounded pl-8 pr-2 py-1.5 border border-slate-700 focus:outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h4 className="text-[10px] font-bold text-slate-600 uppercase mb-2 px-2 flex justify-between">
                                Progetti Attivi
                                {projectFilter && <span onClick={() => setProjectFilter(null)} className="cursor-pointer text-blue-400 hover:text-blue-300 text-[10px] lowercase font-normal">(clear)</span>}
                            </h4>
                            {activeProjects.map(proj => (
                                <div
                                    key={proj}
                                    onClick={() => setProjectFilter(proj === projectFilter ? null : proj)}
                                    className={`group flex items-center justify-between px-2 py-1.5 rounded text-sm cursor-pointer transition-colors
                                        ${projectFilter === proj ? 'bg-blue-900/20 text-blue-300' : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'}`}
                                >
                                    <span className="flex items-center gap-2"><Folder size={14} className={projectFilter === proj ? "text-blue-400" : "group-hover:text-blue-400 transition-colors"} /> {proj}</span>
                                    <span className="text-[10px] bg-slate-800 group-hover:bg-slate-700 px-1.5 rounded text-slate-500">
                                        {processedChats.filter(c => c.project === proj).length}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div>
                            <h4 className="text-[10px] font-bold text-slate-600 uppercase mb-2 px-2">Risultati ({filteredChats.length})</h4>
                            {filteredChats.map(chat => (
                                <div
                                    key={chat.id}
                                    onClick={() => setSelectedChatId(chat.id)}
                                    className={`group px-2 py-2 rounded mb-1 cursor-pointer flex flex-col gap-0.5 border border-transparent transition-all
                            ${selectedChatId === chat.id
                                            ? 'bg-blue-900/20 border-blue-500/30 text-blue-100'
                                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
                                >
                                    <div className="font-medium text-xs truncate w-full">{chat.title}</div>
                                    <div className="flex justify-between items-center mt-1">
                                        <span className="text-[10px] opacity-60">{chat.date}</span>
                                        <ModelBadge model={chat.model} provider={chat.provider} minimal={true} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 3.2 CENTER PANEL: CHAT */}
            <div className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
                {/* Header */}
                <div className="h-14 border-b border-slate-800 flex items-center px-4 bg-slate-900/50 backdrop-blur justify-between shrink-0">
                    <div className="flex items-center gap-3 overflow-hidden">
                        {!leftPanelOpen && (
                            <button onClick={() => setLeftPanelOpen(true)} className="mr-2 text-slate-500 hover:text-blue-400 transition-colors"><PanelLeftOpen size={18} /></button>
                        )}
                        <div className="flex flex-col overflow-hidden">
                            <h2 className="font-bold text-slate-200 text-sm truncate flex items-center gap-2">
                                {selectedChat.title}
                                <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-normal text-slate-400 border border-slate-700">{selectedChat.project}</span>
                            </h2>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                <span>{selectedChat.date}</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">{selectedChat.model}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {!rightPanelOpen && (
                            <button onClick={() => setRightPanelOpen(true)} className="ml-2 text-slate-500 hover:text-blue-400 transition-colors"><PanelRightOpen size={18} /></button>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-10 space-y-8 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                    {selectedChat.messages.map((msg, idx) => (
                        <div key={msg.id} className={`group flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            {/* Avatar */}
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold shadow-lg
                        ${msg.role === 'user' ? 'bg-slate-700 text-slate-300' : 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white'}`}>
                                {msg.role === 'user' ? 'ME' : 'AI'}
                            </div>

                            {/* Bubble */}
                            <div className={`relative max-w-[85%] lg:max-w-[75%] rounded-2xl p-5 shadow-sm transition-all
                         ${msg.role === 'user'
                                    ? 'bg-slate-800/80 border border-slate-700 text-slate-200 rounded-tr-sm'
                                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 rounded-tl-sm'}`}>

                                <div className="text-sm leading-7 font-light whitespace-pre-wrap">
                                    {renderMessageContent(msg.content, msg.highlights, msg.id)}
                                </div>

                                {/* Floating Action Bar (On Hover) */}
                                <div className={`absolute -bottom-3 ${msg.role === 'user' ? 'right-0' : 'left-0'} 
                                        opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0
                                        bg-slate-800 border border-slate-600 rounded-full px-2 py-1 shadow-xl flex gap-1 z-20`}>
                                    <button
                                        onClick={() => handleAddHighlight(msg.id, msg.content)}
                                        className="p-1.5 hover:bg-slate-700 rounded-full text-slate-400 hover:text-green-400 transition-colors" title="Evidenzia (Verde)"
                                    >
                                        <Highlighter size={12} />
                                    </button>
                                    <button
                                        onClick={() => handleAddNote(msg.id, msg.content)}
                                        className="p-1.5 hover:bg-slate-700 rounded-full text-slate-400 hover:text-yellow-400 transition-colors" title="Nota (Giallo)"
                                    >
                                        <PenTool size={12} />
                                    </button>
                                    <div className="w-px h-3 bg-slate-600 mx-1 self-center"></div>
                                    <button
                                        onClick={() => handleExtractAtom(msg.id, msg.content.substring(0, 100))}
                                        className="p-1.5 hover:bg-slate-700 rounded-full text-slate-400 hover:text-purple-400 transition-colors" title="Estrai Atomo"
                                    >
                                        <Cpu size={12} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="h-20"></div> {/* Spacer */}
                </div>
            </div>

            {/* 3.3 RIGHT PANEL: INSPECTOR */}
            <div className={`${rightPanelOpen ? 'w-80 opacity-100' : 'w-0 opacity-0'} transition-all duration-300 border-l border-slate-800 bg-slate-900 flex flex-col overflow-hidden`}>
                <div className="p-3 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Inspector</span>
                    <button onClick={() => setRightPanelOpen(false)} className="text-slate-500 hover:text-slate-200"><PanelRightClose size={16} /></button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
                    {/* Metadata Section - Cleaned up */}
                    <div className="mb-6 bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex gap-1 cursor-pointer">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <Star
                                        key={star}
                                        size={14}
                                        onClick={() => setChatRating(selectedChatId, star)}
                                        className={`transition-colors hover:text-yellow-300 ${star <= selectedChat.rating ? "fill-yellow-500 text-yellow-500" : "text-slate-600"}`}
                                    />
                                ))}
                            </div>
                            <span className="text-[10px] bg-green-900/30 text-green-400 px-2 py-0.5 rounded border border-green-900/50">PROCESSED</span>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-2">
                            {(selectedChat.tags || []).map(tag => (
                                <span key={tag} className="group/tag text-[10px] flex items-center gap-1 px-2 py-1 bg-slate-800 rounded border border-slate-600 text-slate-300 hover:border-red-900/50 hover:bg-red-900/10 hover:text-red-400 cursor-pointer transition-colors"
                                    onClick={() => removeChatTag(selectedChatId, tag)} title="Clicca per rimuovere">
                                    <Tag size={10} /> {tag}
                                </span>
                            ))}

                            {!showTagInput ? (
                                <button
                                    onClick={() => setShowTagInput(true)}
                                    className="text-[10px] px-2 py-1 border border-dashed border-slate-600 rounded text-slate-500 hover:text-slate-300 hover:border-slate-400 transition-colors"
                                >
                                    + Tag
                                </button>
                            ) : (
                                <input
                                    type="text"
                                    autoFocus
                                    className="text-[10px] bg-slate-800 text-white rounded px-2 py-1 border border-blue-500 outline-none w-20"
                                    placeholder="Enter..."
                                    value={newTagInput}
                                    onChange={(e) => setNewTagInput(e.target.value)}
                                    onKeyDown={handleAddTag}
                                    onBlur={() => setShowTagInput(false)}
                                />
                            )}
                        </div>
                    </div>

                    {/* Annotations Section - Redesigned as Cards */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-3 px-1">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <FileText size={12} /> Annotazioni
                            </h3>
                            <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-500">{(selectedChat.messages.flatMap(m => m.highlights || [])).length}</span>
                        </div>

                        <div className="space-y-3">
                            {selectedChat.messages.flatMap(m => m.highlights || []).map((h, i) => (
                                <div key={i} className="group relative bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-md transition-all shadow-sm">
                                    {/* Color Indicator Strip */}
                                    <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-md ${h.color ? h.color.split(' ')[0].replace('/20', '') : 'bg-slate-600'}`}></div>

                                    <div className="p-3 pl-4">
                                        <p className="text-xs text-slate-300 font-medium mb-2">{h.note}</p>
                                        <div className="text-[10px] font-mono text-slate-500 bg-slate-900/50 p-2 rounded border border-slate-800/50 italic truncate">
                                            "{h.text}"
                                        </div>
                                    </div>

                                    {/* Quick Edit Actions */}
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                        <button className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white"><PenTool size={10} /></button>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={() => {
                                    if (selectedChat.messages.length > 0) handleAddNote(selectedChat.messages[0].id, "Nota Libera");
                                }}
                                className="w-full py-2 border border-dashed border-slate-700 rounded text-xs text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 transition-colors flex items-center justify-center gap-2"
                            >
                                <PenTool size={12} /> Aggiungi Nota Libera
                            </button>
                        </div>
                    </div>

                    {/* Atoms Section */}
                    <div>
                        <div className="flex items-center justify-between mb-3 px-1">
                            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <Cpu size={12} /> Atomi estratti
                            </h3>
                        </div>

                        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-4 border border-slate-700 text-center">
                            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                                <Cpu size={20} className="text-slate-600" />
                            </div>
                            <p className="text-xs text-slate-400 mb-3">Estrazione rapida disponibile.</p>
                            <button
                                onClick={() => handleExtractAtom()}
                                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded shadow transition-colors w-full"
                            >
                                Inizia Estrazione
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
