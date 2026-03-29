import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Snippet, SnippetVersion } from '../types';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

const STORAGE_KEY = 'snip-manager-snippets';

interface SnippetContextType {
    snippets: Snippet[];
    selectedSnippet: Snippet | null;
    addSnippet: (snippet: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt' | 'versions'>) => void;
    updateSnippet: (id: string, updates: Partial<Snippet>) => void;
    deleteSnippet: (id: string) => void;
    selectSnippet: (id: string | null) => void;
    toggleFavorite: (id: string) => void;
}

const SnippetContext = createContext<SnippetContextType | undefined>(undefined);

function loadSnippets(): Snippet[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export const SnippetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [snippets, setSnippets] = useState<Snippet[]>(loadSnippets);
    const [selectedSnippetId, setSelectedSnippetId] = useState<string | null>(null);

    // Persist to localStorage on every change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets));
    }, [snippets]);

    const addSnippet = useCallback((newSnippetData: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt' | 'versions'>) => {
        const id = uuidv4();
        const now = Date.now();
        const initialVersion: SnippetVersion = {
            id: uuidv4(),
            code: newSnippetData.code,
            createdAt: now,
            label: 'Initial Version',
        };
        const newSnippet: Snippet = {
            ...newSnippetData,
            id,
            createdAt: now,
            updatedAt: now,
            versions: [initialVersion],
        };
        setSnippets((prev) => [newSnippet, ...prev]);
        setSelectedSnippetId(id);
        toast.success('Snippet created');
    }, []);

    const updateSnippet = useCallback((id: string, updates: Partial<Snippet>) => {
        setSnippets((prev) =>
            prev.map((snippet) => {
                if (snippet.id !== id) return snippet;
                const updatedSnippet = { ...snippet, ...updates, updatedAt: Date.now() };
                if (updates.code && updates.code !== snippet.code) {
                    const newVersion: SnippetVersion = {
                        id: uuidv4(),
                        code: updates.code,
                        createdAt: Date.now(),
                        label: `v${snippet.versions.length + 1}`,
                    };
                    updatedSnippet.versions = [newVersion, ...snippet.versions];
                }
                return updatedSnippet;
            })
        );
        toast.success('Snippet saved');
    }, []);

    const deleteSnippet = useCallback((id: string) => {
        setSnippets((prev) => prev.filter((s) => s.id !== id));
        // Use functional update to avoid stale closure on selectedSnippetId
        setSelectedSnippetId((prev) => (prev === id ? null : prev));
        toast.success('Snippet deleted');
    }, []);

    const selectSnippet = useCallback((id: string | null) => {
        setSelectedSnippetId(id);
    }, []);

    const toggleFavorite = useCallback((id: string) => {
        setSnippets((prev) =>
            prev.map((s) => (s.id === id ? { ...s, isFavorite: !s.isFavorite } : s))
        );
    }, []);

    const selectedSnippet = snippets.find((s) => s.id === selectedSnippetId) || null;

    return (
        <SnippetContext.Provider
            value={{
                snippets,
                selectedSnippet,
                addSnippet,
                updateSnippet,
                deleteSnippet,
                selectSnippet,
                toggleFavorite,
            }}
        >
            {children}
        </SnippetContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSnippetContext = () => {
    const context = useContext(SnippetContext);
    if (!context) {
        throw new Error('useSnippetContext must be used within a SnippetProvider');
    }
    return context;
};
