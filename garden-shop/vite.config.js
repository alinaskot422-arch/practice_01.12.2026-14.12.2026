import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Настройки Vite. Плагин react нужен, чтобы Vite понимал JSX (HTML-разметку внутри JavaScript).
export default defineConfig({
  plugins: [react()],
});
