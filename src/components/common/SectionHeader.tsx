import React from 'react';

interface SectionHeaderProps {
    tag: string;
    title: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({tag, title}) => {
    return (
        <div className="mb-6">
            <div className="flex items-center gap-4 mb-5">
                <div className="w-5 h-10 bg-yellow rounded"></div>
                <span className="text-yellow font-semibold">{tag}</span>
            </div>
            <h2 className="text-4xl font-semibold tracking-wider">{title}</h2>
        </div>
    );
};

export default SectionHeader;