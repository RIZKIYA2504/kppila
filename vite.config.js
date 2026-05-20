import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa'; // <-- Import ini

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
        VitePWA({ // <-- Tambahkan konfigurasi manifest aplikasi di sini
            registerType: 'autoUpdate',
            manifest: {
                name: 'Dashboard KPPILA Mobile',
                short_name: 'KPPILA',
                description: 'Aplikasi Dashboard KPPILA',
                theme_color: '#FFC107', // Warna tema box kuning kamu
                icons: [
                    {
                        src: '/images/icon-192x192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: '/images/icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            }
        })
    ],
});