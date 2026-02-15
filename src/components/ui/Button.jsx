import React from 'react';

export const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "flex items-center justify-center gap-2 rounded transition-colors text-sm font-medium";

    const variants = {
        primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20",
        secondary: "border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white",
        ghost: "text-slate-400 hover:text-white hover:bg-slate-800/50",
        danger: "border border-slate-700 text-slate-400 hover:bg-red-900/20 hover:text-red-400 hover:border-red-900/50"
    };

    const variantStyles = variants[variant] || variants.primary;

    return (
        <button
            onClick={onClick}
            className={`${baseStyles} ${variantStyles} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};
