import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Snippet, SnippetVersion } from '../types';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

interface SnippetContextType {
    snippets: Snippet[];
    selectedSnippet: Snippet | null;
    addSnippet: (snippet: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt' | 'versions'>) => void;
    updateSnippet: (id: string, updates: Partial<Snippet>) => void;
    deleteSnippet: (id: string) => void;
    selectSnippet: (id: string | null) => void;
}

const SnippetContext = createContext<SnippetContextType | undefined>(undefined);

export const SnippetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [snippets, setSnippets] = useState<Snippet[]>([]);
    const [selectedSnippetId, setSelectedSnippetId] = useState<string | null>(null);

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

                // Check if code changed to create a new version
                if (updates.code && updates.code !== snippet.code) {
                    const newVersion: SnippetVersion = {
                        id: uuidv4(),
                        code: updates.code,
                        createdAt: Date.now(),
                        label: 'Update', // Could ask user for label, defaulting for now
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
        if (selectedSnippetId === id) setSelectedSnippetId(null);
        toast.success('Snippet deleted');
    }, [selectedSnippetId]);

    const selectSnippet = useCallback((id: string | null) => {
        setSelectedSnippetId(id);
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
