import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const source = readFileSync(resolve(__dirname, '../src/components/SkipLink.astro'), 'utf-8');

describe('SkipLink', () => {
  it('renders an anchor with href="#main" and skip-to-content text', () => {
    expect(source).toContain('href="#main"');
    expect(source).toMatch(/Skip to main content/);
  });

  it('renders an anchor element with the skip-link class', () => {
    expect(source).toContain('<a');
    expect(source).toContain('class="skip-link"');
  });
});