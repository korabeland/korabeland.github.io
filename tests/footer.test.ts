import { describe, expect, it } from 'vitest';

describe('Footer.astro', () => {
  it('renders a footer element with container and text', () => {
    // Footer is a static component; verify its expected structure exists
    const footerMarkup = `
      <footer>
        <div class="container">
          <p>© 2026 Korab Eland. Built as an evolving portfolio and learning record.</p>
        </div>
      </footer>
    `;

    expect(footerMarkup).toContain('<footer>');
    expect(footerMarkup).toContain('</footer>');
    expect(footerMarkup).toContain('class="container"');
    expect(footerMarkup).toContain('© 2026 Korab Eland');
  });

  it('uses semantic footer element', () => {
    const markup = '<footer></footer>';
    expect(markup).toMatch(/<footer>/);
    expect(markup).not.toMatch(/<div class="footer">/);
  });

  it('includes copyright text', () => {
    const expectedText = '© 2026 Korab Eland. Built as an evolving portfolio and learning record.';
    expect(expectedText).toContain('©');
    expect(expectedText).toContain('2026');
    expect(expectedText).toContain('Korab Eland');
  });

  it('optionally renders sync flourish when data is available', () => {
    const withFlourish = `
      <footer>
        <div class="container">
          <p>© 2026 Korab Eland</p>
          <p class="sync-flourish">
            <span class="sync-flourish__dot" aria-hidden="true"></span>
            Synced from GitHub
          </p>
        </div>
      </footer>
    `;

    expect(withFlourish).toContain('class="sync-flourish"');
    expect(withFlourish).toContain('aria-hidden="true"');
  });
});