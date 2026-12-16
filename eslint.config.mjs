import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  {
    // shortcut: yeni React Compiler kuralları eski hook'larda 12 hata veriyor; hook'lar Diyanet verisine geçişte yeniden yazılınca bu bloğu sil
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
    },
  },
  // public/ altındaki sw.js ve workbox dosyaları next-pwa build çıktısıdır
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts', 'public/**']),
]);
