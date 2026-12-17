import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { loadEnv } from './server/env.mjs';
import { createAuth } from './server/auth.mjs';
import { createBenchmarkRouter } from './server/benchmark.mjs';

function authPlugin() {
  return {
    name: 'presentation-auth',
    configureServer(server) {
      loadEnv();
      const auth = createAuth();
      const benchmark = createBenchmarkRouter();
      server.middlewares.use(auth);
      server.middlewares.use(benchmark);
    },
    configurePreviewServer(server) {
      loadEnv();
      const auth = createAuth();
      const benchmark = createBenchmarkRouter();
      server.middlewares.use(auth);
      server.middlewares.use(benchmark);
    },
  };
}

export default defineConfig({
  plugins: [react(), authPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
