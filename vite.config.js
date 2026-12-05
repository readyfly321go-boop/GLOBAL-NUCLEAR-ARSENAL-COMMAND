import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function copyRootStaticAssets() {
  return {
    name: 'copy-root-static-assets',
    closeBundle() {
      const root = process.cwd();
      const dist = path.join(root, 'dist');
      const copyRecursive = (src, dest) => {
        if (!fs.existsSync(src)) return;
        const stat = fs.statSync(src);
        if (stat.isDirectory()) {
          fs.mkdirSync(dest, { recursive: true });
          for (const entry of fs.readdirSync(src)) {
            if (entry === '.DS_Store') continue;
            copyRecursive(path.join(src, entry), path.join(dest, entry));
          }
        } else {
          fs.mkdirSync(path.dirname(dest), { recursive: true });
          fs.copyFileSync(src, dest);
        }
      };
      copyRecursive(path.join(root, 'assets'), path.join(dist, 'assets'));
      for (const f of ['favicon.png', 'og-image.png', 'manifest.webmanifest', 'sw.js']) {
        copyRecursive(path.join(root, f), path.join(dist, f));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyRootStaticAssets()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets-bundle',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
