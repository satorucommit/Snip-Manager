import React, { useState, useMemo } from 'react';
import { useSnippetContext } from '../../context/SnippetContext';
import { Search, Plus, Tag as TagIcon, Code2, Star } from 'lucide-react';
import { cn } from '../../utils/cn';
import { formatDistanceToNow } from 'date-fns';
import { getLanguageColor } from '../../utils/languageColors';

export const SnippetList: React.FC = () => {
    const { snippets, selectedSnippet, selectSnippet, addSnippet } = useSnippetContext();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredSnippets = useMemo(() => {
        if (!searchQuery) return snippets;
        const lowerQuery = searchQuery.toLowerCase();
        return snippets.filter(s =>
            s.title.toLowerCase().includes(lowerQuery) ||
            s.code.toLowerCase().includes(lowerQuery) ||
            s.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
        );
    }, [searchQuery, snippets]);

    const handleCreateNew = () => {
        addSnippet({
            title: 'Untitled Snippet',
            description: '',
            language: 'javascript',
            code: '// Write your code here...',
            tags: [],
            isFavorite: false,
        });
    };

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-card via-card to-secondary text-card-foreground border-r border-border/50 backdrop-blur-xl">
            {/* Header */}
            <div className="p-6 border-b border-border/50 space-y-4 bg-gradient-to-br from-card/50 to-transparent">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl gradient-primary shadow-glow">
                            <Code2 size={24} className="text-white" />
                        </div>
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                            Snippets
                        </h2>
                    </div>
                    <button
                        onClick={handleCreateNew}
                        className="group relative p-3 bg-gradient-to-br from-primary to-accent text-primary-foreground rounded-xl hover:shadow-glow-accent transition-all duration-300 hover:scale-105 active:scale-95"
                        title="New Snippet"
                    >
                        <Plus size={20} className="relative z-10" />
                        <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                </div>

                {/* Search */}
                <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search snippets..."
                        className="w-full pl-12 pr-4 py-3 bg-secondary/50 backdrop-blur-sm border border-border/50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Stats */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="px-3 py-1.5 rounded-lg bg-secondary/50 backdrop-blur-sm border border-border/30">
                        {filteredSnippets.length} {filteredSnippets.length === 1 ? 'snippet' : 'snippets'}
                    </div>
                </div>
            </div>

            {/* Snippet List */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                {filteredSnippets.length === 0 ? (
                    <div className="p-8 text-center">
                        <div className="inline-flex p-4 rounded-2xl bg-secondary/50 border border-border/30 mb-4">
                            <Code2 className="text-muted-foreground/50" size={32} />
                        </div>
                        <p className="text-muted-foreground text-sm">No snippets found.</p>
                    </div>
                ) : (
                    <div className="p-3 space-y-2">
                        {filteredSnippets.map((snippet, index) => (
                            <div
                                key={snippet.id}
                                onClick={() => selectSnippet(snippet.id)}
                                style={{ animationDelay: `${index * 30}ms` }}
                                className={cn(
                                    "group relative p-4 rounded-xl cursor-pointer transition-all duration-300 animate-fade-in",
                                    "hover:scale-[1.02] hover:shadow-lg",
                                    selectedSnippet?.id === snippet.id
                                        ? "bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 border-2 border-primary/50 shadow-glow"
                                        : "bg-secondary/30 backdrop-blur-sm border border-border/30 hover:bg-secondary/50 hover:border-primary/30"
                                )}
                            >
                                {/* Favorite Star */}
                                {snippet.isFavorite && (
                                    <div className="absolute top-2 right-2">
                                        <Star size={14} className="fill-accent text-accent" />
                                    </div>
                                )}

                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={cn(
                                        "font-semibold truncate pr-2 transition-colors",
                                        selectedSnippet?.id === snippet.id ? "text-primary" : "text-foreground group-hover:text-primary"
                                    )}>
                                        {snippet.title}
                                    </h3>
                                    <span className="text-[10px] text-muted-foreground whitespace-nowrap bg-muted/30 px-2 py-0.5 rounded-md">
                                        {formatDistanceToNow(snippet.updatedAt, { addSuffix: true })}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 mb-2">
                                    <span
                                        className={cn(
                                            "text-xs px-2.5 py-1 rounded-md font-mono font-medium transition-all flex items-center gap-1.5",
                                            selectedSnippet?.id === snippet.id
                                                ? "bg-primary/20 text-primary border border-primary/30"
                                                : "bg-muted/50 text-muted-foreground border border-border/30 group-hover:bg-primary/10 group-hover:text-primary"
                                        )}
                                    >
                                        <span
                                            className="w-2 h-2 rounded-full"
                                            style={{ backgroundColor: getLanguageColor(snippet.language) }}
                                        />
                                        {snippet.language}
                                    </span>
                                    {snippet.versions.length > 1 && (
                                        <span className="text-[10px] text-muted-foreground bg-muted/30 px-2 py-0.5 rounded-md">
                                            {snippet.versions.length} versions
                                        </span>
                                    )}
                                </div>

                                {snippet.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 mt-2">
                                        {snippet.tags.slice(0, 3).map(tag => (
                                            <span key={tag} className="flex items-center text-[10px] text-muted-foreground bg-muted/30 px-2 py-1 rounded-md border border-border/20">
                                                <TagIcon size={9} className="mr-1" /> {tag}
                                            </span>
                                        ))}
                                        {snippet.tags.length > 3 && (
                                            <span className="text-[10px] text-muted-foreground">+{snippet.tags.length - 3}</span>
                                        )}
                                    </div>
                                )}

                                {/* Hover gradient effect */}
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
