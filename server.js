const App = require('./app');
const config = require('./config/config');

// Start the server
App.listen(config.port, () => {
  console.log(`server running at http://localhost:${config.port}`)
});