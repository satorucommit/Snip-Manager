import React from 'react';
import { cn } from '../utils/cn';
import { Download } from 'lucide-react';
import { useSnippetContext } from '../context/SnippetContext';
import { SnipLogo } from './SnipLogo';
import toast from 'react-hot-toast';

interface LayoutProps {
    children: React.ReactNode;
    className?: string;
    sidebar: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children, sidebar, className }) => {
    const { snippets } = useSnippetContext();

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
            <header className="flex items-center justify-between px-5 h-13 border-b border-border/60 bg-card/70 backdrop-blur-xl shrink-0 z-20">
                <div className="flex items-center gap-3">
                    <SnipLogo size={30} />
                    <span className="font-bold text-[15px] bg-gradient-to-r from-primary to-[hsl(190_90%_52%)] bg-clip-text text-transparent tracking-tight select-none">
                        Snip Manager
                    </span>
                    <span className="text-[11px] text-muted-foreground bg-secondary/80 px-2 py-0.5 rounded-full border border-border/50 tabular-nums">
                        {snippets.length} {snippets.length === 1 ? 'snippet' : 'snippets'}
                    </span>
                </div>
                <button
                    onClick={handleExportAll}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-secondary/70 border border-transparent hover:border-border/50 transition-all"
                    title="Export all snippets as JSON"
                >
                    <Download size={13} />
                    Export All
                </button>
            </header>

            {/* Body */}
            <div className="flex flex-1 min-h-0">
                <aside className="w-72 border-r border-border/60 bg-card flex flex-col shrink-0">
                    {sidebar}
                </aside>
                <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                    {children}
                </main>
            </div>
        </div>
    );
};
