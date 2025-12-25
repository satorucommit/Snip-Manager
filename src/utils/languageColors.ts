// Language color mappings inspired by VS Code
export const LANGUAGE_COLORS: Record<string, string> = {
    javascript: '#f7df1e',
    typescript: '#3178c6',
    python: '#3776ab',
    java: '#f89820',
    cpp: '#00599c',
    html: '#e34c26',
    css: '#264de4',
    json: '#292929',
    markdown: '#083fa1',
    sql: '#e38c00',
    yaml: '#cb171e',
    php: '#777bb4',
    ruby: '#cc342d',
    go: '#00add8',
    rust: '#dea584',
    swift: '#f05138',
    kotlin: '#7f52ff',
    csharp: '#239120',
};

export const getLanguageColor = (language: string): string => {
    return LANGUAGE_COLORS[language.toLowerCase()] || '#6b7280';
};
