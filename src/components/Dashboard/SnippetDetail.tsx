import React, { useState, useEffect } from 'react';
import { useSnippetContext } from '../../context/SnippetContext';
import { CodeEditor } from '../Editor/CodeEditor';
import { Save, Trash2, Copy, X, FileCode, Download, Sparkles, History, Star, RotateCcw } from 'lucide-react';
import toast from 'react-hot-toast';
import prettier from 'prettier/standalone';
import parserBabel from 'prettier/plugins/babel';
import parserEstree from 'prettier/plugins/estree';
import parserHtml from 'prettier/plugins/html';
import parserCss from 'prettier/plugins/postcss';
import parserMarkdown from 'prettier/plugins/markdown';
import parserTypeScript from 'prettier/plugins/typescript';
import parserYaml from 'prettier/plugins/yaml';
import { getLanguageColor } from '../../utils/languageColors';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../../utils/cn';

const LANGUAGES = [
    'javascript', 'typescript', 'python', 'java', 'cpp', 'csharp', 'go', 'rust',
    'html', 'css', 'json', 'markdown', 'sql', 'yaml', 'php', 'ruby', 'swift', 'kotlin',
];

export const SnippetDetail: React.FC = () => {
    const { selectedSnippet, updateSnippet, deleteSnippet, toggleFavorite } = useSnippetContext();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState('');
    const [isDirty, setIsDirty] = useState(false);
    const [showHistory, setShowHistory] = useState(false);
    const [isFormatting, setIsFormatting] = useState(false);

    useEffect(() => {
        if (selectedSnippet) {
            setTitle(selectedSnippet.title);
            setDescription(selectedSnippet.description);
            setLanguage(selectedSnippet.language);
            setCode(selectedSnippet.code);
            setTags(selectedSnippet.tags);
            setIsDirty(false);
        }
    }, [selectedSnippet?.id]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleSave = () => {
        if (!selectedSnippet) return;
        updateSnippet(selectedSnippet.id, { title, description, language, code, tags });
        setIsDirty(false);
    };

    const handleFormat = async () => {
        setIsFormatting(true);
        try {
            const parserMap: Record<string, string> = {
                javascript: 'babel', typescript: 'typescript', json: 'json',
                css: 'css', html: 'html', markdown: 'markdown', yaml: 'yaml',
            };
            const parser = parserMap[language];
            if (!parser) { toast.error(`Formatting not supported for ${language}`); return; }
            const formatted = await prettier.format(code, {
                parser,
                plugins: [parserBabel, parserEstree, parserHtml, parserCss, parserMarkdown, parserTypeScript, parserYaml],
                useTabs: false,
                tabWidth: 2,
            });
            setCode(formatted);
            setIsDirty(true);
            toast.success('Code formatted');
        } catch (error) {
            toast.error('Format failed: ' + (error as Error).message.split('\n')[0]);
        } finally {
            setIsFormatting(false);
        }
    };

    const handleExport = () => {
        if (!selectedSnippet) return;
        const extMap: Record<string, string> = {
            javascript: 'js', typescript: 'ts', python: 'py', java: 'java', cpp: 'cpp',
            csharp: 'cs', go: 'go', rust: 'rs', html: 'html', css: 'css', json: 'json',
            markdown: 'md', sql: 'sql', yaml: 'yaml', php: 'php', ruby: 'rb', swift: 'swift', kotlin: 'kt',
        };
        const ext = extMap[language] || 'txt';
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title.replace(/[^a-z0-9]/gi, '_') || 'snippet'}.${ext}`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Snippet exported');
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        toast.success('Copied to clipboard');
    };

    const handleDelete = () => {
        if (confirm('Delete this snippet?')) {
            if (selectedSnippet) deleteSnippet(selectedSnippet.id);
        }
    };

    const handleRestoreVersion = (versionCode: string) => {
        setCode(versionCode);
        setIsDirty(true);
        setShowHistory(false);
        toast.success('Version restored — save to apply');
    };

    const handleAddTag = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
                setIsDirty(true);
            }
            setTagInput('');
        }
    };

    if (!selectedSnippet) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.08),transparent_60%)]" />
                <div className="text-center relative z-10 animate-fade-in">
                    <div className="inline-flex p-5 rounded-2xl bg-card/60 backdrop-blur-xl border border-border/30 mb-5 shadow-glow">
                        <FileCode size={44} className="text-primary opacity-70" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1.5">No snippet selected</h3>
                    <p className="text-sm text-muted-foreground">Pick a snippet from the sidebar or create a new one</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-background relative">
            {/* Toolbar */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-border/50 bg-card/60 backdrop-blur-xl shrink-0">
                {/* Title */}
                <input
                    type="text"
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setIsDirty(true); }}
                    className="flex-1 bg-transparent text-lg font-semibold outline-none placeholder:text-muted-foreground/50 text-foreground min-w-0"
                    placeholder="Snippet title…"
                />

                {/* Favorite */}
                <button
                    onClick={() => toggleFavorite(selectedSnippet.id)}
                    className="p-2 rounded-lg hover:bg-secondary/60 transition-all"
                    title={selectedSnippet.isFavorite ? 'Unstar' : 'Star'}
                >
                    <Star size={16} className={selectedSnippet.isFavorite ? 'fill-accent text-accent' : 'text-muted-foreground hover:text-accent'} />
                </button>

                <div className="w-px h-5 bg-border/50" />

                {/* Format */}
                <button
                    onClick={handleFormat}
                    disabled={isFormatting}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all disabled:opacity-50"
                    title="Format with Prettier"
                >
                    <Sparkles size={14} className={isFormatting ? 'animate-spin' : ''} />
                    Format
                </button>

                {/* Copy */}
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all"
                    title="Copy code"
                >
                    <Copy size={14} />
                    Copy
                </button>

                {/* Export */}
                <button
                    onClick={handleExport}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all"
                    title="Export as file"
                >
                    <Download size={14} />
                    Export
                </button>

                {/* History toggle */}
                <button
                    onClick={() => setShowHistory(!showHistory)}
                    className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border transition-all',
                        showHistory
                            ? 'text-primary bg-primary/10 border-primary/25'
                            : 'text-muted-foreground hover:text-primary hover:bg-primary/10 border-transparent hover:border-primary/20'
                    )}
                    title="Version history"
                >
                    <History size={14} />
                    History
                    {selectedSnippet.versions.length > 1 && (
                        <span className="bg-primary/20 text-primary text-[10px] px-1.5 py-0.5 rounded-full font-medium">
                            {selectedSnippet.versions.length}
                        </span>
                    )}
                </button>

                <div className="w-px h-5 bg-border/50" />

                {/* Save */}
                <button
                    onClick={handleSave}
                    disabled={!isDirty}
                    className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-br from-primary to-accent text-white text-xs font-medium rounded-lg hover:shadow-glow-accent transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                    <Save size={14} />
                    {isDirty ? 'Save*' : 'Saved'}
                </button>

                {/* Delete */}
                <button
                    onClick={handleDelete}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                    title="Delete snippet"
                >
                    <Trash2 size={15} />
                </button>
            </div>

            {/* Metadata row */}
            <div className="flex items-start gap-4 px-5 py-3 border-b border-border/50 bg-card/30 shrink-0">
                {/* Language */}
                <div className="flex flex-col gap-1 min-w-[140px]">
                    <label className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Language</label>
                    <div className="relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full" style={{ backgroundColor: getLanguageColor(language) }} />
                        <select
                            value={language}
                            onChange={(e) => { setLanguage(e.target.value); setIsDirty(true); }}
                            className="w-full bg-secondary/40 border border-border/50 pl-7 pr-3 py-2 rounded-lg text-xs outline-none cursor-pointer hover:border-primary/40 focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
                        >
                            {LANGUAGES.map(lang => (
                                <option key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Description */}
                <div className="flex flex-col gap-1 flex-1">
                    <label className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Description</label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => { setDescription(e.target.value); setIsDirty(true); }}
                        className="w-full bg-secondary/40 border border-border/50 px-3 py-2 rounded-lg text-xs outline-none placeholder:text-muted-foreground/40 hover:border-primary/40 focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all"
                        placeholder="Short description…"
                    />
                </div>

                {/* Tags */}
                <div className="flex flex-col gap-1 flex-1">
                    <label className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Tags</label>
                    <div className="flex flex-wrap items-center gap-1.5 bg-secondary/40 border border-border/50 px-2.5 py-1.5 rounded-lg min-h-[34px] hover:border-primary/40 focus-within:border-primary/60 focus-within:ring-1 focus-within:ring-primary/30 transition-all">
                        {tags.map(tag => (
                            <span key={tag} className="flex items-center gap-1 bg-accent/15 text-accent text-[10px] px-2 py-0.5 rounded border border-accent/25">
                                {tag}
                                <button onClick={() => { setTags(tags.filter(t => t !== tag)); setIsDirty(true); }} className="hover:text-destructive transition-colors">
                                    <X size={10} />
                                </button>
                            </span>
                        ))}
                        <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={handleAddTag}
                            placeholder={tags.length === 0 ? 'Add tags (Enter)…' : ''}
                            className="flex-1 min-w-[80px] bg-transparent text-xs outline-none placeholder:text-muted-foreground/40"
                        />
                    </div>
                </div>
            </div>

            {/* Version History Panel */}
            {showHistory && (
                <div className="border-b border-border/50 bg-card/40 backdrop-blur-sm shrink-0 animate-slide-up">
                    <div className="flex items-center justify-between px-5 py-2.5 border-b border-border/30">
                        <span className="text-xs font-medium text-foreground flex items-center gap-2">
                            <History size={13} className="text-primary" />
                            Version History
                        </span>
                        <button onClick={() => setShowHistory(false)} className="text-muted-foreground hover:text-foreground transition-colors">
                            <X size={14} />
                        </button>
                    </div>
                    <div className="flex gap-2 px-5 py-3 overflow-x-auto scrollbar-thin scrollbar-thumb-primary/20">
                        {selectedSnippet.versions.map((v, i) => (
                            <div
                                key={v.id}
                                className={cn(
                                    'shrink-0 flex flex-col gap-1.5 p-3 rounded-xl border text-xs w-44 transition-all',
                                    i === 0
                                        ? 'bg-primary/10 border-primary/30 text-primary'
                                        : 'bg-secondary/40 border-border/30 text-muted-foreground hover:border-primary/25'
                                )}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-medium">{v.label || `Version ${selectedSnippet.versions.length - i}`}</span>
                                    {i === 0 && <span className="text-[9px] bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">current</span>}
                                </div>
                                <span className="text-[10px] opacity-70">{formatDistanceToNow(v.createdAt, { addSuffix: true })}</span>
                                <span className="text-[10px] opacity-60 font-mono truncate">{v.code.slice(0, 40)}…</span>
                                {i !== 0 && (
                                    <button
                                        onClick={() => handleRestoreVersion(v.code)}
                                        className="flex items-center gap-1 mt-1 text-[10px] text-primary hover:text-accent transition-colors"
                                    >
                                        <RotateCcw size={10} /> Restore
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Editor */}
            <div className="flex-1 overflow-hidden relative">
                <CodeEditor
                    code={code}
                    language={language}
                    onChange={(val) => { setCode(val || ''); setIsDirty(true); }}
                />
                {isDirty && (
                    <div className="absolute top-3 right-4 animate-fade-in pointer-events-none">
                        <div className="flex items-center gap-1.5 text-[11px] bg-warning/90 text-white px-3 py-1.5 rounded-lg shadow-lg">
                            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            Unsaved changes
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
