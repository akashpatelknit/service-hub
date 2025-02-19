import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    optimizeDeps: {
        include: ['antd'] // Ensure Ant Design is included in the optimized dependencies
    },
    server: {
        hmr: {
            overlay: false
        }
    },
})
