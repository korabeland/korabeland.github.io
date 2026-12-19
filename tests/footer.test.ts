/// <reference types="astro/client" />
// @vitest-environment node
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { describe, expect, it } from 'vitest';
import Footer from '../src/components/Footer.astro';

describe('Footer', () => {
  it('renders the copyright in a semantic footer without links', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Footer);
    const document = new Window().document;
    document.body.innerHTML = html;
    const footer = document.querySelector('footer');

    expect(footer).not.toBeNull();
    expect(footer?.querySelector('.container > p')?.textContent?.trim()).toBe(
      '© 2026 Korab Eland. Built as an evolving portfolio and learning record.',
    );
    expect(footer?.querySelectorAll('a')).toHaveLength(0);
  });
});
