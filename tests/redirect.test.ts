// @vitest-environment node
// Intent: the retired site sends visitors, including those on old addresses, to
// korabeland.com/lab (decision D6).
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { describe, expect, it } from 'vitest';
import NotFound from '../src/pages/404.astro';
import Home from '../src/pages/index.astro';

describe('retired site redirect', () => {
  it.each([
    ['home page', Home],
    ['not-found page', NotFound],
  ])('sends the %s to korabeland.com/lab at once', async (_name, page) => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(page);
    const document = new Window().document;
    document.write(html);

    expect(document.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content')).toBe(
      '0; url=https://korabeland.com/lab',
    );
  });
});
