const App = require('./app');
const config = require('./config/config');

App.listen(config.port, () => {
  console.log(`server running at http://localhost:${config.port}`)
});