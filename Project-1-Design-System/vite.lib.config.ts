import { defineConfig } from 'vite'; import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],build:{lib:{entry:'src/index.ts',name:'EnterpriseDesignSystem',formats:['es','cjs'],fileName:(f)=>f==='cjs'?'index.cjs':'index.js'},rollupOptions:{external:['react','react-dom'],output:{globals:{react:'React','react-dom':'ReactDOM'}}},cssCodeSplit:false}});
