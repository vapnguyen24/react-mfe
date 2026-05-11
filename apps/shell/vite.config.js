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
    const AUTH_URL = env.VITE_AUTH_REMOTE_URL || 'http://localhost:3001';
    const PRODUCT_URL = env.VITE_PRODUCT_REMOTE_URL || 'http://localhost:3002';
    const CART_URL = env.VITE_CART_REMOTE_URL || 'http://localhost:3003';
    return {
        plugins: [
            react(),
            federation({
                name: 'shell',
                // Remotes must always be run via `vite preview` (built artifacts).
                // `vite dev` on a remote serves index.html for unknown paths → browser
                // receives HTML instead of JS and throws "Failed to load module".
                remotes: {
                    auth: `${AUTH_URL}/assets/remoteEntry.js`,
                    product: `${PRODUCT_URL}/assets/remoteEntry.js`,
                    cart: `${CART_URL}/assets/remoteEntry.js`,
                },
                shared: sharedDeps,
            }),
        ],
        resolve: {
            alias: { '@': resolve(__dirname, 'src') },
        },
        server: {
            port: 3000,
            cors: true,
        },
        preview: {
            port: 3000,
            cors: true,
        },
        build: {
            target: 'esnext',
            minify: mode === 'production',
            cssCodeSplit: false,
        },
        define: {
            __REMOTE_URLS__: JSON.stringify({ auth: AUTH_URL, product: PRODUCT_URL, cart: CART_URL }),
        },
    };
});
