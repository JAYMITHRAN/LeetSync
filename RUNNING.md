# How to Run LeetSync Desktop

This document provides step-by-step instructions on setting up, running, building, and troubleshooting the **LeetSync Desktop** application.

---

## 📋 Quick Start Guide

### Step 1: Open Terminal / Shell
Navigate to the root project directory:
```bash
cd d:\LeetSync
```

### Step 2: Install Node Dependencies
If you haven't installed dependencies yet, run:
```bash
npm install
```

### Step 3: Run the Application (Development Mode)
Execute the following command to launch the local Vite development server:
```bash
npm run dev
```

You will see output in the terminal similar to:
```text
  VITE v8.2.0  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open your browser and visit: **[http://localhost:5173/](http://localhost:5173/)**

---

## 🛠️ Build & Verification Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts dev server with instant Hot-Reloading |
| `npm run build` | Compiles TypeScript & creates production build in `dist/` |
| `npm run preview` | Locally serves the compiled production build from `dist/` |
| `npm run lint` | Runs oxlint linter to check code quality |

---

## 💡 Interacting with Key Features

1. **Live Solution Syncing**: Click **Sync Now** in the top navigation bar to simulate syncing pending submissions from the local queue to your GitHub repository.
2. **Monaco Code Editor**: Click on any problem in the **Dashboard** or **Solutions** tab to open the read-only Monaco Editor view with syntax highlighting, README previews, and AI explanations.
3. **Simulating New Solution Capture**: Go to the **Sync Queue** tab or **Empty State Demo View** and click **Simulate Solution (+1)** to test receiving a new accepted solution payload from the browser extension bridge.
4. **GitHub & Service Settings**: Go to **Settings** to test Personal Access Token (PAT) validation, change branches (`main`, `master`, `dev`), or toggle auto-push features.

---

## ❓ Troubleshooting

- **Port 5173 in use**: If port `5173` is occupied, Vite will automatically use the next available port (e.g. `http://localhost:5174/`). Check your terminal for the exact URL.
- **Node.js Version**: Ensure Node.js version is `18.0.0` or higher (`node -v`).
