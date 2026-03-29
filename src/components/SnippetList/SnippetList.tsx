import React, { useState, useMemo } from 'react';
import { useSnippetContext } from '../../context/SnippetContext';
import { Search, Plus, Tag as TagIcon, Code2, Star, ArrowUpDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { formatDistanceToNow } from 'date-fns';
import { getLanguageColor } from '../../utils/languageColors';
import type { SortOption } from '../../types';

export const SnippetList: React.FC = () => {
    const { snippets, selectedSnippet, selectSnippet, addSnippet, toggleFavorite } = useSnippetContext();
    const [searchQuery, setSearchQuery] = useState('');
    const [sort, setSort] = useState<SortOption>('date-modified');
    const [filterFavorites, setFilterFavorites] = useState(false);

    const filteredSnippets = useMemo(() => {
        let list = snippets;
        if (filterFavorites) list = list.filter(s => s.isFavorite);
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            list = list.filter(s =>
                s.title.toLowerCase().includes(q) ||
                s.code.toLowerCase().includes(q) ||
                s.tags.some(t => t.toLowerCase().includes(q)) ||
                s.language.toLowerCase().includes(q)
            );
        }
        return [...list].sort((a, b) => {
            if (sort === 'title') return a.title.localeCompare(b.title);
            if (sort === 'date-created') return b.createdAt - a.createdAt;
            return b.updatedAt - a.updatedAt;
        });
    }, [searchQuery, snippets, sort, filterFavorites]);

    const handleCreateNew = () => {
        addSnippet({
            title: 'Untitled Snippet',
            description: '',
            language: 'javascript',
            code: '// Write your code here...\n',
            tags: [],
            isFavorite: false,
        });
    };

    return (
        <div className="flex flex-col h-full text-card-foreground">
            {/* Search + Controls */}
            <div className="p-4 border-b border-border/50 space-y-3">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={15} />
                    <input
                        type="text"
                        placeholder="Search snippets…"
                        className="w-full pl-9 pr-4 py-2.5 bg-secondary/50 border border-border/50 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all placeholder:text-muted-foreground/50"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2">
                    {/* Sort */}
                    <div className="relative flex-1">
                        <ArrowUpDown size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value as SortOption)}
                            className="w-full pl-7 pr-2 py-1.5 bg-secondary/50 border border-border/50 rounded-lg text-xs outline-none cursor-pointer hover:border-primary/40 focus:border-primary/50 transition-all appearance-none"
                        >
                            <option value="date-modified">Last modified</option>
                            <option value="date-created">Date created</option>
                            <option value="title">Title A–Z</option>
                        </select>
                    </div>
                    {/* Favorites filter */}
                    <button
                        onClick={() => setFilterFavorites(!filterFavorites)}
                        className={cn(
                            'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-all',
                            filterFavorites
                                ? 'bg-accent/20 border-accent/40 text-accent'
                                : 'bg-secondary/50 border-border/50 text-muted-foreground hover:border-primary/40'
                        )}
                    >
                        <Star size={11} className={filterFavorites ? 'fill-accent' : ''} />
                        Starred
                    </button>
                    {/* New snippet */}
                    <button
                        onClick={handleCreateNew}
                        className="p-1.5 bg-gradient-to-br from-primary to-accent text-white rounded-lg hover:shadow-glow-accent transition-all hover:scale-105 active:scale-95"
                        title="New Snippet"
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            {/* Count */}
            <div className="px-4 py-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                    {filteredSnippets.length} {filteredSnippets.length === 1 ? 'snippet' : 'snippets'}
                </span>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent px-3 pb-3 space-y-1.5">
                {filteredSnippets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="p-4 rounded-2xl bg-secondary/50 border border-border/30 mb-3">
                            <Code2 className="text-muted-foreground/40" size={28} />
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {searchQuery ? 'No results found' : 'No snippets yet'}
                        </p>
                        {!searchQuery && (
                            <button onClick={handleCreateNew} className="mt-3 text-xs text-primary hover:underline">
                                Create your first snippet
                            </button>
                        )}
                    </div>
                ) : (
                    filteredSnippets.map((snippet, index) => (
                        <div
                            key={snippet.id}
                            onClick={() => selectSnippet(snippet.id)}
                            style={{ animationDelay: `${index * 25}ms` }}
                            className={cn(
                                'group relative p-3.5 rounded-xl cursor-pointer transition-all duration-200 animate-fade-in',
                                selectedSnippet?.id === snippet.id
                                    ? 'bg-gradient-to-br from-primary/15 via-accent/8 to-primary/15 border border-primary/40 shadow-glow'
                                    : 'bg-secondary/20 border border-border/30 hover:bg-secondary/40 hover:border-primary/25'
                            )}
                        >
                            {/* Title row */}
                            <div className="flex items-start justify-between gap-2 mb-2">
                                <h3 className={cn(
                                    'font-medium text-sm truncate leading-tight transition-colors',
                                    selectedSnippet?.id === snippet.id ? 'text-primary' : 'text-foreground group-hover:text-primary'
                                )}>
                                    {snippet.title}
                                </h3>
                                <button
                                    onClick={(e) => { e.stopPropagation(); toggleFavorite(snippet.id); }}
                                    className="shrink-0 p-0.5 rounded hover:scale-110 transition-transform"
                                    title={snippet.isFavorite ? 'Unstar' : 'Star'}
                                >
                                    <Star
                                        size={13}
                                        className={snippet.isFavorite ? 'fill-accent text-accent' : 'text-muted-foreground/40 hover:text-accent'}
                                    />
                                </button>
                            </div>

                            {/* Language + time */}
                            <div className="flex items-center justify-between gap-2 mb-2">
                                <span className={cn(
                                    'flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-md font-mono font-medium border transition-all',
                                    selectedSnippet?.id === snippet.id
                                        ? 'bg-primary/15 text-primary border-primary/25'
                                        : 'bg-muted/40 text-muted-foreground border-border/25 group-hover:bg-primary/8 group-hover:text-primary/80'
                                )}>
                                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: getLanguageColor(snippet.language) }} />
                                    {snippet.language}
                                </span>
                                <span className="text-[10px] text-muted-foreground/60 whitespace-nowrap">
                                    {formatDistanceToNow(snippet.updatedAt, { addSuffix: true })}
                                </span>
                            </div>

                            {/* Tags */}
                            {snippet.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1">
                                    {snippet.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="flex items-center gap-0.5 text-[10px] text-muted-foreground/70 bg-muted/25 px-1.5 py-0.5 rounded border border-border/20">
                                            <TagIcon size={8} /> {tag}
                                        </span>
                                    ))}
                                    {snippet.tags.length > 3 && (
                                        <span className="text-[10px] text-muted-foreground/50">+{snippet.tags.length - 3}</span>
                                    )}
                                </div>
                            )}

                            {/* Version badge */}
                            {snippet.versions.length > 1 && (
                                <div className="absolute top-2.5 right-8">
                                    <span className="text-[9px] text-muted-foreground/50 bg-muted/20 px-1.5 py-0.5 rounded border border-border/20">
                                        {snippet.versions.length}v
                                    </span>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
