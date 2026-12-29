import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Never use `define` or VITE_ variables for secrets: both are copied into the
  // public JavaScript bundle. API keys are read only inside api/ functions.
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        'thank-you': 'thank-you.html',
        'avanti-way': 'avanti-way.html',
        saaga: 'saaga.html',
        'saaga-phase-2': 'saaga-phase-2.html',
        realtors: 'realtors.html',
        medical: 'medical.html',
        brokers: 'brokers.html',
        'brokers-report': 'brokers-report.html',
        'prime-group': 'prime-group.html',
        'prime-group-proposal': 'prime-group-proposal.html',
        'prime-group-prepform': 'prime-group-prepform.html',
        'prime-group-story': 'prime-group-story.html',
        '2027-plan': '2027-plan.html',
        'miami-display-proposal': 'miami-display-proposal.html',
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: process.env.PORT ? parseInt(process.env.PORT) : 3000
  }
});