import { describe, expect, it } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { parseFrontmatter, readProjectFiles } from '../src/lib/project-files';

describe('parseFrontmatter', () => {
  it('splits frontmatter data from the body on a well-formed block', () => {
    const raw = '---\nname: perian\nlanguage: Python\n---\nBody text here.\n';
    const { data, body } = parseFrontmatter(raw);

    expect(data).toEqual({ name: 'perian', language: 'Python' });
    expect(body).toBe('Body text here.\n');
  });

  it('throws when the opening --- delimiter is missing', () => {
    const raw = 'name: perian\n---\nBody text here.\n';

    expect(() => parseFrontmatter(raw)).toThrow('No frontmatter block found');
  });

  it('throws when the closing --- delimiter is missing', () => {
    const raw = '---\nname: perian\nBody text here.\n';

    expect(() => parseFrontmatter(raw)).toThrow('No frontmatter block found');
  });

  it('returns empty data for an empty frontmatter block', () => {
    const { data, body } = parseFrontmatter('---\n\n---\nBody only.\n');

    expect(data).toEqual({});
    expect(body).toBe('Body only.\n');
  });
});

describe('readProjectFiles', () => {
  it('returns [] when the directory does not exist', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'pf-test-'));
    try {
      expect(readProjectFiles(path.join(dir, 'no-such-dir'))).toEqual([]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('reads every .md file and skips non-.md files', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'pf-test-'));
    try {
      writeFileSync(
        path.join(dir, 'perian.md'),
        '---\nname: perian\nlanguage: Python\n---\nThe Perian card.\n',
      );
      writeFileSync(
        path.join(dir, 'notes.txt'),
        '---\nname: notes\n---\nNot a project card.\n',
      );

      const entries = readProjectFiles(dir);

      expect(entries).toEqual([
        { file: 'perian.md', data: { name: 'perian', language: 'Python' } },
      ]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});