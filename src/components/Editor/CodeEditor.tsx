import React, { useRef, useEffect, useState } from 'react';
import Editor, { type OnMount } from '@monaco-editor/react';
import { Loader2 } from 'lucide-react';

interface CodeEditorProps {
    code: string;
    language: string;
    onChange: (value: string | undefined) => void;
    readOnly?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ code, language, onChange, readOnly = false }) => {
    const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
    const [theme, setTheme] = useState<'vs-dark' | 'light'>('vs-dark');

    useEffect(() => {
        const update = () => {
            setTheme(document.documentElement.classList.contains('dark') ? 'vs-dark' : 'light');
        };
        update();
        const observer = new MutationObserver(update);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    return (
        <div className="h-full w-full relative">
            <Editor
                height="100%"
                language={language.toLowerCase()}
                value={code}
                theme={theme}
                onChange={onChange}
                onMount={(editor) => { editorRef.current = editor; }}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineHeight: 22,
                    wordWrap: 'on',
                    readOnly,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    fontFamily: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
                    fontLigatures: true,
                    padding: { top: 16, bottom: 16 },
                    renderLineHighlight: 'gutter',
                    smoothScrolling: true,
                    cursorBlinking: 'smooth',
                    cursorSmoothCaretAnimation: 'on',
                }}
                loading={
                    <div className="flex items-center justify-center h-full text-muted-foreground gap-2">
                        <Loader2 className="animate-spin" size={18} />
                        <span className="text-sm">Loading editor…</span>
                    </div>
                }
            />
        </div>
    );
};
