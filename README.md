# LeetSync Desktop Application 🚀

**LeetSync** is a modern, developer-centric desktop productivity application inspired by VS Code. It automatically captures accepted LeetCode solutions via a browser extension bridge and local daemon service, generating GitHub-ready markdown documentation and syncing commits to your target repository.

---

## 🛠️ Tech Stack & Key Technologies

- **Frontend**: React 19, TypeScript, Vite 8
- **Styling**: Tailwind CSS v4, Custom Glassmorphism System, VS Code Dark Theme (`#0F172A`)
- **Code Editor**: Monaco Editor (`@monaco-editor/react`)
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Inter & JetBrains Mono (via Google Fonts)

---

## ⚡ Prerequisites

Before running the application, ensure you have the following installed on your machine:

- **Node.js**: `v18.0.0` or higher (Recommended: `v20.x`)
- **npm**: `v9.0.0` or higher (comes bundled with Node.js)

---

## 🚀 How to Run the Project Locally

### 1. Clone the Repository
```bash
git clone https://github.com/JAYMITHRAN/LeetSync.git
cd LeetSync
```

### 2. Install Dependencies
Install all required Node.js packages:
```bash
npm install
```

### 3. Start Development Server
Run the Vite development server:
```bash
npm run dev
```

After running the command, open your browser and navigate to:
```text
http://localhost:5173/
```

---

## 📦 Building for Production

To compile TypeScript and build the optimized production assets:

```bash
npm run build
```

The output bundle will be generated inside the `dist/` directory.

### Preview Production Build
To test the generated production build locally:
```bash
npm run preview
```

---

## 🖥️ Application Features & Navigation

| Navigation View | Description |
| :--- | :--- |
| **Dashboard** | Overview of daily solved metrics, personal streak counter, commit count, weekly submission bar charts, 52-week GitHub contribution heatmap matrix, and recent activity log. |
| **Sync Queue** | Real-time status tracker for pending, syncing, or failed background pushes with manual retry/delete capabilities and solution payload simulation. |
| **Repository** | Git metadata manager, custom commit message template editor (`feat(leetcode): solve #{id}`), interactive recursive folder tree, and commit history stream. |
| **Solutions** | Synchronized solution library with multi-filter search (by ID, title, tags, difficulty, or language). |
| **Monaco Solution Detail** | Full Monaco Code Editor integration with read-only syntax highlighting, 3 tabbed views (`Solution`, `README.md`, `AI Explanation`), runtime/memory percentiles, and re-push actions. |
| **Statistics** | Historical analytics dashboard with difficulty distribution bars, monthly trends, and platform usage metrics. |
| **AI Insights Engine** | AI-driven sandbox with tools for step-by-step code explanation, markdown README generation, bottleneck optimization, top 1% benchmarking, and custom prompts. |
| **Settings** | Configuration panel for GitHub PAT token validation, target repository/branch selection, browser extension WebSocket port, theme options, and automation switches. |

---

## 📜 Available Scripts

In the project directory, you can run:

- `npm run dev`: Starts the dev server with Hot Module Replacement (HMR).
- `npm run build`: Type-checks and builds the production app to `dist/`.
- `npm run preview`: Previews the built production app locally.
- `npm run lint`: Runs Oxlint code diagnostics.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
