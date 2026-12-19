// @vitest-environment node
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { describe, expect, it } from 'vitest';
import SkipLink from '../src/components/SkipLink.astro';

describe('SkipLink', () => {
  it('renders a keyboard-focusable link to main content with a descriptive name', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SkipLink);
    const document = new Window().document;
    document.body.innerHTML = html;
    const link = document.querySelector('a');

    expect(link).not.toBeNull();
    expect(link?.getAttribute('href')).toBe('#main');
    expect(link?.textContent?.trim()).toBe('Skip to main content');
    expect(link?.tabIndex).toBe(0);
    expect(link?.getAttribute('aria-hidden')).not.toBe('true');
  });
});
