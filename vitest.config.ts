import { defineConfig } from 'vitest/config';

// Configuration des tests unitaires des moteurs chimiques.
// Séparée de vite.config.ts : Vitest embarque sa propre version de Vite et les
// plugins React n'ont pas besoin d'être chargés pour des tests en environnement Node.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    reporters: ['default'],
  },
});
