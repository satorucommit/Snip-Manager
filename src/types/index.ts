export interface SnippetVersion {
    id: string;
    code: string;
    createdAt: number;
    label?: string;
}

export interface Snippet {
    id: string;
    title: string;
    description: string;
    language: string;
    code: string;
    tags: string[];
    createdAt: number;
    updatedAt: number;
    versions: SnippetVersion[];
    isFavorite: boolean;
}

export type SortOption = 'date-created' | 'date-modified' | 'title';
