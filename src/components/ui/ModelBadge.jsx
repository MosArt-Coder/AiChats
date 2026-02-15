import React from 'react';

export const ModelBadge = ({ model, provider, minimal = false }) => {
    const colors = {
        'OpenAI': 'border-green-500/50 text-green-400 bg-green-950/40',
        'Google': 'border-blue-500/50 text-blue-400 bg-blue-950/40',
        'Anthropic': 'border-purple-500/50 text-purple-400 bg-purple-950/40',
    };
    const style = colors[provider] || 'border-slate-500 text-slate-400';

    if (minimal) {
        return <div className={`w-2 h-2 rounded-full ${style.split(' ')[0].replace('border', 'bg').replace('/50', '')}`} title={model}></div>
    }

    return (
        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${style} whitespace-nowrap`}>
            {model}
        </span>
    );
};
