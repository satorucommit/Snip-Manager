import React from 'react';
import { cn } from '../utils/cn';

interface LayoutProps {
    children: React.ReactNode;
    className?: string;
    sidebar: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children, sidebar, className }) => {
    return (
        <div className={cn("flex h-screen bg-background text-foreground overflow-hidden", className)}>
            <aside className="w-80 border-r border-border bg-card flex flex-col">
                {sidebar}
            </aside>
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {children}
            </main>
        </div>
    );
};
