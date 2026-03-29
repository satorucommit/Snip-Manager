import React, { useEffect, useState } from 'react';
import { cn } from '../utils/cn';
import { Moon, Sun, Download } from 'lucide-react';
import { useSnippetContext } from '../context/SnippetContext';
import { SnipLogo } from './SnipLogo';
import toast from 'react-hot-toast';

interface LayoutProps {
    children: React.ReactNode;
    className?: string;
    sidebar: React.ReactNode;
}

const THEME_KEY = 'snip-manager-theme';

export const Layout: React.FC<LayoutProps> = ({ children, sidebar, className }) => {
    const [isDark, setIsDark] = useState<boolean>(() => {
        // Read persisted preference; default to dark
        const saved = localStorage.getItem(THEME_KEY);
        return saved ? saved === 'dark' : true;
    });

    const { snippets } = useSnippetContext();

    // Apply class to <html> and persist whenever isDark changes
    useEffect(() => {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    }, [isDark]);

    const handleExportAll = () => {
        if (snippets.length === 0) { toast.error('No snippets to export'); return; }
        const blob = new Blob([JSON.stringify(snippets, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'snippets-backup.json';
        a.click();
        URL.revokeObjectURL(url);
        toast.success(`Exported ${snippets.length} snippets`);
    };

    return (
        <div className={cn('flex flex-col h-screen bg-background text-foreground overflow-hidden', className)}>
            {/* Top App Bar */}
            <header className="flex items-center justify-between px-5 h-14 border-b border-border/50 bg-card/80 backdrop-blur-xl shrink-0 z-20">
                <div className="flex items-center gap-3">
                    <SnipLogo size={32} />
                    <span className="font-bold text-base bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent tracking-tight select-none">
                        Snip Manager
                    </span>
                    <span className="text-xs text-muted-foreground bg-secondary/60 px-2 py-0.5 rounded-full border border-border/40">
                        {snippets.length} {snippets.length === 1 ? 'snippet' : 'snippets'}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleExportAll}
                        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-secondary/60 border border-transparent hover:border-border/40 transition-all"
                        title="Export all snippets as JSON"
                    >
                        <Download size={14} />
                        Export All
                    </button>
                    <button
                        onClick={() => setIsDark(prev => !prev)}
                        className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60 border border-transparent hover:border-border/40 transition-all"
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDark ? <Sun size={16} /> : <Moon size={16} />}
                    </button>
                </div>
            </header>

            {/* Body */}
            <div className="flex flex-1 min-h-0">
                <aside className="w-80 border-r border-border/50 bg-card flex flex-col shrink-0">
                    {sidebar}
                </aside>
                <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                    {children}
                </main>
            </div>
        </div>
    );
};
