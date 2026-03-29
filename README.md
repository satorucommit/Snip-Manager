# Snip Manager

A fast, keyboard-friendly code snippet manager built on Monaco Editor. Store, search, format, and version your snippets — all locally in the browser.

![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-10b981?style=flat-square)

## Features

- **Monaco Editor** — the same editor that powers VS Code, with syntax highlighting, IntelliSense, and ligature support
- **18+ languages** — JavaScript, TypeScript, Python, Java, C++, C#, Go, Rust, HTML, CSS, JSON, SQL, YAML, and more
- **Prettier formatting** — one-click auto-format for JS/TS/HTML/CSS/JSON/Markdown/YAML
- **Version history** — every save creates a snapshot; restore any previous version instantly
- **Persistent storage** — snippets survive page refreshes via `localStorage`
- **Smart search** — filter by title, code content, tags, or language
- **Sort & filter** — sort by last modified, date created, or title A–Z; filter to starred only
- **Tag system** — inline tag editor with keyboard-driven input
- **Favorites** — star snippets for quick access
- **Export** — download a snippet as a source file, or export your entire library as JSON

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS 3 |
| Editor | Monaco Editor (`@monaco-editor/react`) |
| Formatting | Prettier 3 (standalone, browser) |
| Icons | Lucide React |
| Toasts | React Hot Toast |
| Date formatting | date-fns |
| IDs | uuid |

## Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── index.tsx          # Layout composition
│   │   └── SnippetDetail.tsx  # Editor + toolbar + version history
│   ├── Editor/
│   │   └── CodeEditor.tsx     # Monaco wrapper
│   ├── SnippetList/
│   │   └── SnippetList.tsx    # Sidebar: search, sort, filter, cards
│   ├── Layout.tsx             # App shell + top bar
│   └── SnipLogo.tsx           # SVG logo component
├── context/
│   └── SnippetContext.tsx     # Global state + localStorage persistence
├── types/
│   └── index.ts               # Snippet, SnippetVersion, SortOption
└── utils/
    ├── cn.ts                  # clsx + tailwind-merge helper
    └── languageColors.ts      # Language → color map
public/
├── logo.svg                   # Favicon
└── splash.css                 # Pre-render loading screen styles
```

## Usage

1. **New snippet** — click `+` in the sidebar or use the button in the empty state
2. **Edit** — type in the Monaco editor; an "Unsaved changes" badge appears
3. **Format** — click **Format** in the toolbar to run Prettier
4. **Save** — click **Save*** to commit; a new version snapshot is created if the code changed
5. **Version history** — click **History** to see all versions; click **Restore** on any past version
6. **Search** — type in the search box to filter by title, content, tags, or language
7. **Star** — click the star icon on any card or in the detail toolbar
8. **Export** — **Export** in the toolbar downloads the current snippet as a source file; **Export All** in the top bar downloads your full library as JSON

## Roadmap

- [x] Monaco Editor with syntax highlighting
- [x] Prettier auto-formatting
- [x] Version history with restore
- [x] localStorage persistence
- [x] Search, sort, and filter
- [x] Favorites / starring
- [x] Per-snippet file export + full JSON export
- [x] Custom app logo + loading screen
- [ ] Import JSON backup
- [ ] Snippet sharing via URL
- [ ] Cloud sync
- [ ] Keyboard shortcuts panel
- [ ] Code execution preview

## License

MIT
