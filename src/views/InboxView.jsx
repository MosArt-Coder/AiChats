import React, { useState, useRef } from 'react';
import { useStore } from '../hooks/useStore';
import { Inbox, FileText, FileUp, CheckCircle, ChevronUp, ChevronDown, Archive, Folder } from 'lucide-react';
import { ModelBadge } from '../components/ui/ModelBadge';

export const InboxView = () => {
    // Store Selectors
    const items = useStore(state => state.inbox || []);
    const moveToProcessed = useStore(state => state.moveToProcessed);
    const archiveChat = useStore(state => state.archiveChat);
    const importChats = useStore(state => state.importChats);

    // Local State
    const [expandedId, setExpandedId] = useState(null);
    const [isImporting, setIsImporting] = useState(false);

    // Refs
    const fileInputRef = useRef(null);

    // Handlers
    const handleAction = (id, action) => {
        if (action === 'archive') {
            archiveChat(id);
        } else if (action === 'keep') {
            moveToProcessed(id);
        }
        setExpandedId(null);
    };

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileUpload = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsImporting(true);
        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const result = e.target?.result;
                if (typeof result !== 'string') throw new Error("Invalid file content");

                const json = JSON.parse(result);

                // Flexible parsing logic
                let chatsToImport = [];
                if (Array.isArray(json)) {
                    chatsToImport = json; // Direct array
                } else if (json.inbox && Array.isArray(json.inbox)) {
                    chatsToImport = json.inbox; // { inbox: [...] } format
                } else if (json.id && (json.messages || json.content)) {
                    chatsToImport = [json]; // Single chat object
                } else {
                    throw new Error("Formato JSON non riconosciuto");
                }

                // Simulate processing delay
                setTimeout(() => {
                    importChats(chatsToImport);
                    setIsImporting(false);
                }, 800);

            } catch (err) {
                console.error("Import Error", err);
                alert("Errore nell'importazione: " + err.message);
                setIsImporting(false);
            }
        };

        reader.onerror = () => {
            alert("Errore nella lettura del file");
            setIsImporting(false);
        };

        reader.readAsText(file);
    };

    // Render: Loading State
    if (isImporting) {
        return (
            <div className="flex flex-col items-center justify-center h-full bg-slate-950">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="text-xl font-bold text-white">Importazione in corso...</h2>
                <p className="text-slate-400 mt-2 text-sm">Elaborazione dei dati...</p>
            </div>
        );
    }

    // Render: Empty State
    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 animate-fade-in">
                <input
                    type="file"
                    accept=".json"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                />

                <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mb-6 shadow-inner shadow-black/50">
                    <CheckCircle size={40} className="text-green-500/50" />
                </div>
                <h2 className="text-xl font-medium text-slate-300">Tutto pulito!</h2>
                <p className="text-sm mb-6">Non ci sono nuove conversazioni da importare.</p>
                <div className="flex gap-4">
                    <button onClick={() => window.location.reload()} className="text-xs text-slate-400 hover:text-slate-200 underline">Reset Demo</button>
                    <button onClick={triggerFileUpload} className="text-xs bg-slate-800 hover:bg-slate-700 text-blue-400 px-3 py-2 rounded border border-slate-700 transition-colors">Importa JSON</button>
                </div>
            </div>
        );
    }

    // Render: Main List
    return (
        <div className="h-full flex flex-col bg-slate-950">
            {/* Hidden Input for Header Button */}
            <input
                type="file"
                accept=".json"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
            />

            <div className="p-8 pb-4">
                <div className="flex justify-between items-end mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                            <Inbox className="text-blue-500" /> Inbox
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="bg-slate-800 text-xs px-2 py-0.5 rounded text-slate-300 border border-slate-700 flex items-center gap-1">
                                <FileText size={10} /> Dati Caricati
                            </span>
                            <p className="text-slate-400 text-sm">contains <b>{items.length}</b> chat parseable.</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={triggerFileUpload}
                            className="text-xs flex items-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded shadow transition-colors"
                        >
                            <FileUp size={14} /> Importa JSON
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-8 pb-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map(item => {
                        const isExpanded = expandedId === item.id;

                        // Calculate badges/tags safely
                        const tags = Array.isArray(item.tags) ? item.tags : [];

                        return (
                            <div
                                key={item.id}
                                className={`bg-slate-900 border transition-all duration-300 rounded-lg overflow-hidden flex flex-col
                                    ${isExpanded
                                        ? 'border-blue-500/50 shadow-lg shadow-blue-900/10 col-span-1 lg:col-span-2 xl:col-span-2 row-span-2'
                                        : 'border-slate-800 hover:border-slate-600 hover:bg-slate-800/30'
                                    }`}
                            >
                                {/* Header Card */}
                                <div
                                    className="p-4 cursor-pointer flex justify-between items-start gap-4"
                                    onClick={() => toggleExpand(item.id)}
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-2">
                                            <ModelBadge model={item.model} provider={item.provider} />
                                            {item.suggestedProject && (
                                                <span className="text-[10px] bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-slate-400 flex items-center gap-1">
                                                    <Folder size={10} /> {item.suggestedProject}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className={`font-semibold text-slate-200 truncate ${isExpanded ? 'text-lg' : 'text-base'}`}>{item.title}</h3>
                                        {!isExpanded && <p className="text-sm text-slate-400 mt-1 truncate">{item.preview}</p>}
                                        <div className="flex gap-2 mt-2">
                                            {tags.map(t => (
                                                <span key={t} className="text-[10px] text-slate-500">#{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="text-slate-600 hover:text-slate-300 transition-colors">
                                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                    </div>
                                </div>

                                {/* Expanded Content */}
                                {isExpanded && (
                                    <div className="flex-1 flex flex-col border-t border-slate-800 animate-in fade-in slide-in-from-top-2 duration-200">
                                        <div className="p-5 bg-slate-950/30 overflow-y-auto max-h-[300px] font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                                            {item.fullText || "Nessun contenuto testuale."}
                                        </div>
                                        <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-between items-center gap-3">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleAction(item.id, 'archive'); }}
                                                className="flex-1 py-2 px-4 rounded border border-slate-700 text-slate-400 hover:bg-red-900/20 hover:text-red-400 hover:border-red-900/50 transition-colors flex items-center justify-center gap-2 text-sm"
                                            >
                                                <Archive size={16} /> Archivia
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleAction(item.id, 'keep'); }}
                                                className="flex-1 py-2 px-4 rounded bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                                            >
                                                <CheckCircle size={16} /> Salva & Processa
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
