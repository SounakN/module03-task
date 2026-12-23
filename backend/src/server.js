const { createApp } = require('./app');

const port = process.env.PORT || 3001;
createApp().listen(port, '127.0.0.1', () => {
  console.log(`Jira launcher listening at http://127.0.0.1:${port}`);
});
