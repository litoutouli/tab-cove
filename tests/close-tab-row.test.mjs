import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

test('row close removes every copy while deduplicate keeps one', async () => {
  const clickHandlers = [];
  const removedIds = [];
  let tabs = [
    { id: 1, url: 'https://flova.ai/video', title: 'Flova AI' },
    { id: 2, url: 'https://flova.ai/video', title: 'Flova AI' },
    { id: 3, url: 'https://flova.ai/other', title: 'Another Flova page' },
    { id: 4, url: 'https://flova.ai/template', title: 'Flova template' },
    { id: 5, url: 'https://flova.ai/template', title: 'Flova template' },
  ];

  const classList = { add() {}, remove() {} };
  const elements = {
    toast: { classList },
    toastText: { textContent: '' },
    toastUndoBtn: { style: {} },
  };

  const context = {
    URL,
    clearTimeout() {},
    console,
    document: {
      addEventListener(type, handler) {
        if (type === 'click') clickHandlers.push(handler);
      },
      getElementById(id) {
        return elements[id] || null;
      },
      querySelectorAll() {
        return [];
      },
    },
    initSearch() {},
    initSettings() {
      return { then() {} };
    },
    initTodoInput() {},
    setTimeout(callback) {
      callback();
      return 1;
    },
    window: {},
    chrome: {
      runtime: {
        id: 'test-extension',
        onMessage: { addListener() {} },
      },
      tabs: {
        async query() {
          return tabs;
        },
        async remove(ids) {
          const idsToRemove = Array.isArray(ids) ? ids : [ids];
          removedIds.push(...idsToRemove);
          tabs = tabs.filter(tab => !idsToRemove.includes(tab.id));
        },
      },
    },
  };

  const appSource = fs.readFileSync(
    new URL('../extension/app.js', import.meta.url),
    'utf8',
  );
  vm.runInNewContext(appSource, context);

  let actionEl = {
    dataset: {
      action: 'close-tab-row',
      tabUrl: 'https://flova.ai/video',
    },
    closest() {
      return null;
    },
  };

  await clickHandlers[0]({
    stopPropagation() {},
    target: {
      closest(selector) {
        return selector === '[data-action]' ? actionEl : null;
      },
    },
  });

  assert.deepEqual(removedIds, [1, 2]);
  assert.deepEqual(tabs.map(tab => tab.id), [3, 4, 5]);

  actionEl = {
    dataset: {
      action: 'dedup-keep-one',
      dupeUrls: encodeURIComponent('https://flova.ai/template'),
    },
    closest() {
      return null;
    },
    remove() {},
    style: {},
  };

  await clickHandlers[0]({
    target: {
      closest(selector) {
        return selector === '[data-action]' ? actionEl : null;
      },
    },
  });

  assert.deepEqual(removedIds, [1, 2, 5]);
  assert.deepEqual(tabs.map(tab => tab.id), [3, 4]);
});
