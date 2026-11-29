import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
const entry=(file:string)=>decodeURIComponent(new URL(file,import.meta.url).pathname).replace(/^\/(?=[A-Za-z]:)/,'')
export default defineConfig({plugins:[react()],build:{modulePreload:{polyfill:false},rollupOptions:{input:{app:entry('./index.html'),compare:entry('./verification/compare.html'),reference:entry('./verification/condition-a/index.html')}}}})