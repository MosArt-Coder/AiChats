import React from 'react';

export const IconWrapper = ({ icon: Icon, size = 16, className = '' }) => {
    if (!Icon) return null;
    return <Icon size={size} className={className} />;
};
