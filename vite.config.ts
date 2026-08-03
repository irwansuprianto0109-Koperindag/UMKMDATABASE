// @ts-nocheck
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Simple plugin to simulate Vercel serverless function locally during Vite dev
const vercelApiMockPlugin = () => {
  return {
    name: 'vercel-api-mock',
    configureServer(server) {
      server.middlewares.use('/api/umkm', async (req, res) => {
        try {
          // Dinamically import the vercel API module
          const { default: handler } = await import('./api/umkm.js');
          
          // Mock minimal Vercel response object
          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (data) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
          };
          
          await handler(req, res);
        } catch (error) {
          res.statusCode = 500;
          res.end('Error loading API mock');
        }
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), vercelApiMockPlugin()],
})
