const { still } = require('remotion');

still({
  serveUrl: '.',
  compositionId: 'QuoteVideo',
  output: 'still.png',
}).then(() => console.log('Done')).catch(console.error);
