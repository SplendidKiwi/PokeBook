// src/setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://api.pokemontcg.io/v2',
      changeOrigin: true,
      pathRewrite: { '^/api': '' },
    })
  );
};
