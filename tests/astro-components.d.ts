declare module '*.astro' {
  import type { experimental_AstroContainer } from 'astro/container';
  const component: Parameters<experimental_AstroContainer['renderToString']>[0];
  export default component;
}
