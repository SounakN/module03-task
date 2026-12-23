const express = require('express');
const path = require('node:path');

function jiraSiteOrigin(value) {
  if (typeof value !== 'string' || value.length > 255) {
    return null;
  }

  let url;
  try {
    url = new URL(value);
  } catch (error) {
    if (error instanceof TypeError) return null;
    throw error;
  }

  const isJiraCloudHost = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.atlassian\.net$/.test(url.hostname);
  if (url.protocol !== 'https:' || !isJiraCloudHost || url.username || url.password ||
      url.port || url.pathname !== '/' || url.search || url.hash) {
    return null;
  }

  return url.origin;
}

function createApp() {
  const app = express();
  app.use(express.json({ limit: '4kb' }));

  app.post('/api/jira/links', (req, res) => {
    const origin = jiraSiteOrigin(req.body?.siteUrl);
    if (!origin) {
      return res.status(400).json({
        error: 'Enter a Jira Cloud site URL such as https://your-team.atlassian.net.',
      });
    }

    return res.json({
      createUrl: `${origin}/secure/CreateIssue!default.jspa`,
      trackUrl: `${origin}/issues/`,
    });
  });

  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: 'The request must contain valid JSON.' });
    }
    if (err.type === 'entity.too.large') {
      return res.status(413).json({ error: 'The request is too large.' });
    }
    return next(err);
  });

  app.use(express.static(path.resolve(__dirname, '..', '..', 'frontend', 'dist')));
  return app;
}

module.exports = { createApp };
