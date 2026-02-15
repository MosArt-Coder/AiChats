import React, { useState } from 'react';
import { useStore } from '../hooks/useStore';
import { Cpu, Search, Filter, Folder, Tag, MoreHorizontal, PenTool, ChevronRight } from 'lucide-react';

export const LibraryView = () => {
    const atoms = useStore(state => state.atoms);
    const navigateToChat = useStore(state => state.navigateToChat);

    const [groupBy, setGroupBy] = useState('project'); // 'project' | 'type' | 'none'
    const [selectedAtom, setSelectedAtom] = useState(null);

    // Grouping Logic
    const groupedAtoms = atoms.reduce((acc, atom) => {
        const key = groupBy === 'project' ? atom.project : groupBy === 'type' ? atom.type : 'Tutti';
        if (!acc[key]) acc[key] = [];
        acc[key].push(atom);
        return acc;
    }, {});

    const handleGoToChat = (chatId) => {
        if (!chatId) return;
        navigateToChat(chatId);
    };

    return (
        <div className="h-full flex flex-col bg-slate-950">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Cpu className="text-purple-400" /> Knowledge Library
                    </h2>
                    <p className="text-slate-400 text-xs mt-1">Conoscenza estratta e consolidata</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Raggruppa per:</span>
                    <div className="flex bg-slate-900 rounded p-1 border border-slate-700">
                        <button onClick={() => setGroupBy('project')} className={`px-3 py-1 text-xs rounded transition-colors ${groupBy === 'project' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}>Progetto</button>
                        <button onClick={() => setGroupBy('type')} className={`px-3 py-1 text-xs rounded transition-colors ${groupBy === 'type' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}>Tipo</button>
                    </div>
                    <div className="w-px h-6 bg-slate-700 mx-1"></div>
                    <button className="p-2 text-slate-400 hover:text-white"><Search size={16} /></button>
                    <button className="p-2 text-slate-400 hover:text-white"><Filter size={16} /></button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
                {Object.entries(groupedAtoms).map(([group, atoms]) => (
                    <div key={group} className="mb-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                            {groupBy === 'project' ? <Folder size={14} /> : <Tag size={14} />}
                            {group}
                            <span className="text-xs font-normal opacity-50 ml-auto bg-slate-800 px-2 py-0.5 rounded-full">{atoms.length}</span>
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {atoms.map(atom => (
                                <div
                                    key={atom.id}
                                    onClick={() => setSelectedAtom(atom.id === selectedAtom ? null : atom.id)}
                                    className={`bg-slate-900 border rounded-lg p-4 cursor-pointer transition-all group relative overflow-hidden
                            ${selectedAtom === atom.id ? 'border-purple-500 ring-1 ring-purple-500/50' : 'border-slate-800 hover:border-slate-600 hover:bg-slate-800/80'}
                        `}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded tracking-wide
                                ${atom.type === 'concept' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                                atom.type === 'warning' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                                    'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                                            {atom.type}
                                        </span>
                                        <MoreHorizontal size={14} className="text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>

                                    <h4 className="text-slate-200 font-semibold text-sm mb-2 leading-tight">{atom.title}</h4>

                                    <div className="text-xs text-slate-400 font-mono bg-slate-950/50 p-2 rounded border border-slate-800/50 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                                        {atom.content}
                                    </div>

                                    {selectedAtom === atom.id && (
                                        <div className="mt-3 pt-3 border-t border-slate-800 flex justify-end gap-2 animate-in fade-in">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); alert("Edit Simulation"); }}
                                                className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                                            >
                                                <PenTool size={10} /> Edit
                                            </button>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleGoToChat(atom.sourceChat); }}
                                                className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                                            >
                                                <ChevronRight size={10} /> Go to Chat
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
