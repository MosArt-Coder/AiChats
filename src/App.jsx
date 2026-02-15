import React, { useState, useEffect } from 'react';
import { Layers, Inbox, Layout, Library, MoreHorizontal } from 'lucide-react';
import { useStore } from './hooks/useStore';
import { InboxView } from './views/InboxView';
import { WorkbenchView } from './views/WorkbenchView';
import { LibraryView } from './views/LibraryView';
import { IMPORTED_CHATS_FROM_PDF, PROCESSED_CHATS, MOCK_ATOMS } from './data/mock';
import GENERATED_DATA from './data/chats.json';

// --- APP SHELL ---

const App = () => {
  const activeView = useStore(state => state.activeView);
  const setActiveView = useStore(state => state.setActiveView);
  const loadInitialData = useStore(state => state.loadInitialData);

  // Initialize store with data (Merged Real + Mock)
  useEffect(() => {
    loadInitialData({
      inbox: GENERATED_DATA.inbox && GENERATED_DATA.inbox.length > 0 ? GENERATED_DATA.inbox : IMPORTED_CHATS_FROM_PDF,
      processed: PROCESSED_CHATS,
      atoms: MOCK_ATOMS
    });
  }, []);

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">

      {/* MAIN SIDEBAR (Global Nav) */}
      <div className="w-16 flex flex-col items-center py-6 border-r border-slate-800 bg-slate-900 z-50 shadow-xl">
        <div className="mb-8 w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/50 hover:scale-105 transition-transform cursor-pointer">
          <Layers className="text-white" size={24} />
        </div>

        <nav className="flex flex-col gap-4 w-full items-center">
          <button
            onClick={() => setActiveView('triage')}
            title="Inbox / Triage"
            className={`relative p-3 rounded-xl transition-all duration-200 group
                ${activeView === 'triage' ? 'bg-slate-800 text-blue-400' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'}`}
          >
            <Inbox size={22} />
            <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-slate-700 shadow-xl">Inbox</span>
          </button>

          <button
            onClick={() => setActiveView('workbench')}
            title="Workbench"
            className={`relative p-3 rounded-xl transition-all duration-200 group
                ${activeView === 'workbench' ? 'bg-slate-800 text-blue-400' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'}`}
          >
            <Layout size={22} />
            <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-slate-700 shadow-xl">Workbench</span>
          </button>

          <button
            onClick={() => setActiveView('library')}
            title="Knowledge Library"
            className={`relative p-3 rounded-xl transition-all duration-200 group
                ${activeView === 'library' ? 'bg-slate-800 text-blue-400' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'}`}
          >
            <Library size={22} />
            <span className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-slate-700 shadow-xl">Library</span>
          </button>
        </nav>

        <div className="mt-auto flex flex-col gap-6 w-full items-center">
          <div className="w-8 h-px bg-slate-800"></div>
          <button
            onClick={() => alert("Impostazioni globali dell'applicazione (Tema, Lingua, LLM Keys...)")}
            title="Altro / Impostazioni"
            className="p-3 text-slate-600 hover:text-slate-400 transition-colors"
          >
            <MoreHorizontal size={22} />
          </button>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 h-full overflow-hidden bg-slate-950 relative">
        {activeView === 'triage' && <InboxView />}
        {activeView === 'workbench' && <WorkbenchView />}
        {activeView === 'library' && <LibraryView />}
      </div>

    </div>
  );
};

export default App;