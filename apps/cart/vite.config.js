import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import { resolve } from 'path';
const sharedDeps = {
    react: { singleton: true, requiredVersion: '^19.0.0' },
    'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
    'react-router-dom': { singleton: true, requiredVersion: '^6.0.0' },
    zustand: { singleton: true, requiredVersion: '^5.0.0' },
};
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    return {
        plugins: [
            react(),
            federation({
                name: 'cart',
                filename: 'remoteEntry.js',
                exposes: {
                    './CartRoutes': './src/routes/CartRoutes.tsx',
                    './cartStore': './src/features/cart/store.ts',
                },
                shared: sharedDeps,
            }),
        ],
        resolve: {
            alias: { '@': resolve(__dirname, 'src') },
        },
        server: {
            port: 3003,
            cors: true,
            headers: { 'Access-Control-Allow-Origin': '*' },
        },
        preview: {
            port: 3003,
            cors: true,
            headers: { 'Access-Control-Allow-Origin': '*' },
        },
        build: {
            target: 'esnext',
            minify: mode === 'production',
            cssCodeSplit: false,
        },
        define: {
            __APP_VERSION__: JSON.stringify(env.npm_package_version || '1.0.0'),
        },
    };
});
