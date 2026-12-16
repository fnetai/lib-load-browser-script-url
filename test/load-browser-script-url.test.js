import { test, expect, describe, beforeEach, afterEach } from 'bun:test';
import loadScriptSrc from '../src/index.js';
import loadScriptDist from '../.workspace/dist/default/esm/index.js';

function createMockDocument() {
  const headChildren = [];

  function makeElement(tagName) {
    return {
      tagName: tagName.toUpperCase(),
      id: '',
      type: '',
      src: '',
      async: false,
      defer: false,
      onload: null,
      onerror: null,
    };
  }

  return {
    head: {
      children: headChildren,
      appendChild(el) {
        headChildren.push(el);
        return el;
      },
    },
    createElement(tag) {
      return makeElement(tag);
    },
    querySelector(selector) {
      const m = /^script\[id="([^"]*)"\]$/.exec(selector);
      if (!m) return null;
      return headChildren.find((el) => el.tagName === 'SCRIPT' && el.id === m[1]) || null;
    },
  };
}

for (const [label, loadScriptUrl] of [
  ['src', loadScriptSrc],
  ['dist', loadScriptDist],
]) {
  describe(`@fnet/load-browser-script-url (${label})`, () => {
    let prevDocument;
    let doc;

    beforeEach(() => {
      prevDocument = globalThis.document;
      doc = createMockDocument();
      globalThis.document = doc;
    });

    afterEach(() => {
      if (prevDocument === undefined) delete globalThis.document;
      else globalThis.document = prevDocument;
    });

    test('validates src, id, and attrs parameters', async () => {
      await expect(loadScriptUrl({ src: 123 })).rejects.toThrow('Invalid src provided.');
      await expect(loadScriptUrl({ src: 'https://example.com/a.js', id: 42 })).rejects.toThrow('Invalid id provided.');
      await expect(loadScriptUrl({ src: 'https://example.com/a.js', attrs: 'bad' })).rejects.toThrow('Invalid attrs provided.');
      expect(doc.head.children).toHaveLength(0);
    });

    test('resolves early when exists() returns truthy', async () => {
      await expect(
        loadScriptUrl({ src: 'https://example.com/a.js', exists: () => true })
      ).resolves.toEqual({ message: 'Script already exists' });
      expect(doc.head.children).toHaveLength(0);
    });

    test('creates script tag with type, defer, async, attrs, src and resolves on onload', async () => {
      const p = loadScriptUrl({
        src: 'https://example.com/sdk.js',
        id: 'sdk-1',
        async: true,
        defer: true,
        attrs: { crossOrigin: 'anonymous', nonce: 'abc123' },
      });

      expect(doc.head.children).toHaveLength(1);
      const tag = doc.head.children[0];
      expect(tag.id).toBe('sdk-1');
      expect(tag.type).toBe('text/javascript');
      expect(tag.src).toBe('https://example.com/sdk.js');
      expect(tag.async).toBe(true);
      expect(tag.defer).toBe(true);
      expect(tag.crossOrigin).toBe('anonymous');
      expect(tag.nonce).toBe('abc123');

      tag.onload({ type: 'load' });
      const result = await p;
      expect(result).toEqual({ scriptTag: tag });
    });

    test('resolves immediately when script tag with same id already has src', async () => {
      const existing = doc.createElement('script');
      existing.id = 'loaded-sdk';
      existing.src = 'https://example.com/sdk.js';
      doc.head.appendChild(existing);

      const result = await loadScriptUrl({
        src: 'https://example.com/sdk.js',
        id: 'loaded-sdk',
      });
      expect(result).toEqual({ scriptTag: existing });
      expect(doc.head.children).toHaveLength(1);
    });

    test('rejects on onerror and chains existing onerror/onload handlers', async () => {
      const existing = doc.createElement('script');
      existing.id = 'pending-sdk';
      let prevErrorCalled = false;
      existing.onerror = () => { prevErrorCalled = true; };
      doc.head.appendChild(existing);

      const p = loadScriptUrl({ src: 'https://example.com/bad.js', id: 'pending-sdk' });
      existing.onerror({ type: 'error' });

      await expect(p).rejects.toThrow('Failed to load script at https://example.com/bad.js');
      expect(prevErrorCalled).toBe(true);
    });
  });
}
