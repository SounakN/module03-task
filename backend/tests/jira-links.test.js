const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { createApp } = require('../src/app');

let server;
let endpoint;

before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  endpoint = `http://127.0.0.1:${server.address().port}/api/jira/links`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

test('returns Jira create and issue-search links for a Cloud site', async () => {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ siteUrl: 'https://example.atlassian.net/' }),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    createUrl: 'https://example.atlassian.net/secure/CreateIssue!default.jspa',
    trackUrl: 'https://example.atlassian.net/issues/',
  });
});

test('rejects invalid or unsafe Jira site URLs', async () => {
  const invalidSites = [
    '', 'not-a-url', 'http://example.atlassian.net', 'https://evil.example',
    'https://example.atlassian.net.evil.example', 'https://user:pass@example.atlassian.net',
    'https://example.atlassian.net/path', 'https://example.atlassian.net?next=evil',
    'https://example.atlassian.net:8443', null,
  ];

  for (const siteUrl of invalidSites) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ siteUrl }),
    });
    assert.equal(response.status, 400, `Expected rejection for ${siteUrl}`);
    assert.match((await response.json()).error, /Jira Cloud site URL/);
  }
});

test('reports malformed JSON explicitly', async () => {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{',
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /valid JSON/);
});
