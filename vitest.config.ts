import { getViteConfig } from 'astro/config';
import { defineConfig } from 'vitest/config';

export default getViteConfig(defineConfig({
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.test.{js,ts}'],
  },
}));
