import React, { useRef, useEffect } from 'react';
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
    // Ideally, track theme from context. defaulting to vs-dark for "professional" look
    // or dynamic based on class 'dark' on html.
    const [theme, setTheme] = React.useState<'vs-dark' | 'light'>('vs-dark');

    useEffect(() => {
        // Simple observer for dark mode class
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    const isDark = document.documentElement.classList.contains('dark');
                    setTheme(isDark ? 'vs-dark' : 'light');
                }
            });
        });

        observer.observe(document.documentElement, { attributes: true });
        // Initial check - default to dark for better aesthetics
        const isDark = document.documentElement.classList.contains('dark');
        setTheme(isDark ? 'vs-dark' : 'vs-dark'); // Default to vs-dark

        return () => observer.disconnect();
    }, []);

    const handleEditorDidMount: OnMount = (editor) => {
        editorRef.current = editor;
    };

    return (
        <div className="h-full w-full relative">
            <Editor
                height="100%"
                language={language.toLowerCase()}
                value={code}
                theme={theme}
                onChange={onChange}
                onMount={handleEditorDidMount}
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    wordWrap: 'on',
                    readOnly: readOnly,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    fontFamily: "'Fira Code', 'JetBrains Mono', 'Consolas', monospace",
                    fontLigatures: true,
                }}
                loading={<div className="flex items-center justify-center h-full text-muted-foreground"><Loader2 className="animate-spin mr-2" /> Loading Editor...</div>}
            />
        </div>
    );
};
