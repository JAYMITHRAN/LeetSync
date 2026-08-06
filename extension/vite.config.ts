import { defineConfig, Plugin } from 'vite';
import { resolve } from 'path';
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, readdirSync } from 'fs';

function copyDirRecursive(src: string, dest: string): void {
  if (!existsSync(dest)) {
    mkdirSync(dest, { recursive: true });
  }
  const entries = readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = resolve(src, entry.name);
    const destPath = resolve(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      copyFileSync(srcPath, destPath);
    }
  }
}

function copyManifestPlugin(): Plugin {
  return {
    name: 'copy-manifest-and-assets',
    closeBundle() {
      try {
        const manifestPath = resolve(__dirname, 'manifest.json');
        const distDir = resolve(__dirname, 'dist');
        const distAssetsDir = resolve(distDir, 'assets');
        const srcAssetsDir = resolve(__dirname, 'src/assets');
        const distManifestPath = resolve(distDir, 'manifest.json');

        if (!existsSync(distDir)) {
          mkdirSync(distDir, { recursive: true });
        }
        if (!existsSync(distAssetsDir)) {
          mkdirSync(distAssetsDir, { recursive: true });
        }

        if (existsSync(srcAssetsDir)) {
          const assetFiles = readdirSync(srcAssetsDir);
          for (const file of assetFiles) {
            if (file.endsWith('.png')) {
              copyFileSync(resolve(srcAssetsDir, file), resolve(distAssetsDir, file));
            }
          }
        }

        const manifestRaw = readFileSync(manifestPath, 'utf-8');
        const updatedManifest = manifestRaw
          .replace(/"service_worker":\s*"src\/background\/index\.ts"/g, '"service_worker": "src/background/index.js"')
          .replace(/"src\/content\/index\.ts"/g, '"src/content/index.js"');

        writeFileSync(distManifestPath, updatedManifest);

        const rootExtensionDir = resolve(__dirname, '../leetsync-extension');
        copyDirRecursive(distDir, rootExtensionDir);
      } catch (err) {
        console.error('Failed to copy manifest and assets to dist', err);
      }
    },
  };
}

export default defineConfig({
  plugins: [copyManifestPlugin()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    sourcemap: false,
    rollupOptions: {
      input: resolve(__dirname, 'src/popup/popup.html'),
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
});
