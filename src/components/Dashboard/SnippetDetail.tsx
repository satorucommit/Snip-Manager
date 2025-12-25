import React, { useState, useEffect } from 'react';
import { useSnippetContext } from '../../context/SnippetContext';
import { CodeEditor } from '../Editor/CodeEditor';
import { Save, Trash2, Copy, X, FileCode, Download, Sparkles } from 'lucide-react';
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

const LANGUAGES = [
    'javascript', 'typescript', 'html', 'css', 'json', 'markdown', 'python', 'java', 'cpp', 'sql', 'yaml'
];

export const SnippetDetail: React.FC = () => {
    const { selectedSnippet, updateSnippet, deleteSnippet } = useSnippetContext();

    // Local state for editing
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [language, setLanguage] = useState('javascript');
    const [code, setCode] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState('');
    const [isDirty, setIsDirty] = useState(false);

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
        updateSnippet(selectedSnippet.id, {
            title,
            description,
            language,
            code,
            tags,
        });
        setIsDirty(false);
    };

    const handleFormat = async () => {
        try {
            let parser = 'babel';
            const plugins = [parserBabel, parserEstree, parserHtml, parserCss, parserMarkdown, parserTypeScript, parserYaml];

            switch (language) {
                case 'javascript': parser = 'babel'; break;
                case 'typescript': parser = 'typescript'; break;
                case 'json': parser = 'json'; break;
                case 'css': parser = 'css'; break;
                case 'html': parser = 'html'; break;
                case 'markdown': parser = 'markdown'; break;
                case 'yaml': parser = 'yaml'; break;
                default: return;
            }

            const formatted = await prettier.format(code, {
                parser,
                plugins,
                useTabs: false,
                tabWidth: 2,
            });

            setCode(formatted);
            setIsDirty(true);
            toast.success('Code formatted');
        } catch (error) {
            console.error(error);
            toast.error('Formatting failed: ' + (error as Error).message);
        }
    };

    const handleExport = () => {
        if (!selectedSnippet) return;
        const extensionMap: Record<string, string> = {
            javascript: 'js', typescript: 'ts', python: 'py', java: 'java', cpp: 'cpp',
            html: 'html', css: 'css', json: 'json', markdown: 'md', sql: 'sql', yaml: 'yaml'
        };
        const ext = extensionMap[language] || 'txt';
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
        toast.success('Code copied to clipboard');
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this snippet?')) {
            if (selectedSnippet) deleteSnippet(selectedSnippet.id);
        }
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

    const removeTag = (tag: string) => {
        setTags(tags.filter(t => t !== tag));
        setIsDirty(true);
    };

    if (!selectedSnippet) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.1),transparent_50%)]" />
                <div className="text-center relative z-10 animate-fade-in">
                    <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-card/50 to-secondary/50 backdrop-blur-xl border border-border/30 mb-6 shadow-glow">
                        <FileCode size={56} className="text-primary opacity-80" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">No Snippet Selected</h3>
                    <p className="text-muted-foreground">Select a snippet or create a new one to get started</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-background via-background to-secondary/20 relative">
            {/* Decorative background elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,51,234,0.05),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(192,38,211,0.05),transparent_50%)]" />

            {/* Header / Toolbar */}
            <div className="relative z-10 flex items-center justify-between p-5 border-b border-border/50 bg-gradient-to-r from-card/80 via-card/60 to-card/80 backdrop-blur-xl">
                <div className="flex-1 mr-4">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => { setTitle(e.target.value); setIsDirty(true); }}
                        className="w-full bg-transparent text-2xl font-bold outline-none placeholder:text-muted-foreground text-foreground"
                        placeholder="Snippet Title"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={handleFormat}
                        className="group relative p-2.5 text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 transition-all duration-200"
                        title="Format Code"
                    >
                        <Sparkles size={18} className="relative z-10" />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <button
                        onClick={handleCopy}
                        className="group relative p-2.5 text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 transition-all duration-200"
                        title="Copy to Clipboard"
                    >
                        <Copy size={18} className="relative z-10" />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <button
                        onClick={handleExport}
                        className="group relative p-2.5 text-muted-foreground hover:text-primary rounded-lg hover:bg-primary/10 transition-all duration-200"
                        title="Export File"
                    >
                        <Download size={18} className="relative z-10" />
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <div className="w-px h-6 bg-border/50 mx-1" />
                    <button
                        onClick={handleSave}
                        disabled={!isDirty}
                        className="group relative flex items-center gap-2.5 px-5 py-2.5 bg-gradient-to-br from-primary to-accent text-primary-foreground rounded-xl font-medium hover:shadow-glow-accent transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
                    >
                        <Save size={16} className="relative z-10" />
                        <span className="relative z-10">Save</span>
                        <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <button
                        onClick={handleDelete}
                        className="group relative p-2.5 text-destructive hover:bg-destructive/10 rounded-lg transition-all duration-200"
                        title="Delete"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            {/* Metadata & Description */}
            <div className="relative z-10 p-5 border-b border-border/50 grid grid-cols-2 gap-5 bg-gradient-to-br from-card/50 to-transparent backdrop-blur-sm">
                <div className="space-y-4">
                    <div className="relative group">
                        <label className="text-xs font-medium text-muted-foreground mb-2 block uppercase tracking-wide">Language</label>
                        <div className="relative">
                            <span
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: getLanguageColor(language) }}
                            />
                            <select
                                value={language}
                                onChange={(e) => { setLanguage(e.target.value); setIsDirty(true); }}
                                className="w-full bg-secondary/50 backdrop-blur-sm border border-border/50 pl-9 pr-4 py-3 rounded-xl text-sm outline-none cursor-pointer hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                            >
                                {LANGUAGES.map(lang => (
                                    <option key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-medium text-muted-foreground mb-2 block uppercase tracking-wide">Tags</label>
                        <div className="flex flex-wrap gap-2 mb-3 min-h-[24px]">
                            {tags.map(tag => (
                                <span
                                    key={tag}
                                    className="group bg-gradient-to-br from-accent/20 to-primary/20 text-accent-foreground px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 border border-accent/30 hover:border-accent/50 transition-all backdrop-blur-sm"
                                >
                                    {tag}
                                    <button
                                        onClick={() => removeTag(tag)}
                                        className="hover:text-destructive transition-colors"
                                    >
                                        <X size={12} />
                                    </button>
                                </span>
                            ))}
                        </div>
                        <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={handleAddTag}
                            placeholder="Add tags (press Enter)..."
                            className="w-full bg-secondary/30 backdrop-blur-sm border border-border/50 px-4 py-2.5 rounded-xl text-sm outline-none placeholder:text-muted-foreground/60 hover:border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                        />
                    </div>
                </div>
                <div>
                    <label className="text-xs font-medium text-muted-foreground mb-2 block uppercase tracking-wide">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => { setDescription(e.target.value); setIsDirty(true); }}
                        className="w-full h-full min-h-[120px] bg-secondary/30 backdrop-blur-sm border border-border/50 rounded-xl p-4 text-sm outline-none resize-none placeholder:text-muted-foreground/60 hover:border-primary/30 focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                        placeholder="Add a description..."
                    />
                </div>
            </div>

            {/* Editor Area */}
            <div className="relative flex-1 overflow-hidden z-10">
                <CodeEditor
                    code={code}
                    language={language}
                    onChange={(val) => { setCode(val || ''); setIsDirty(true); }}
                />
                {isDirty && (
                    <div className="absolute top-4 right-6 animate-fade-in">
                        <div className="flex items-center gap-2 text-xs bg-gradient-to-br from-warning/90 to-warning text-white px-4 py-2 rounded-xl border border-warning/30 shadow-lg backdrop-blur-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            <span className="font-medium">Unsaved changes</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
