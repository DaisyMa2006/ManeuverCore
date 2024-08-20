const singleSpaAngularWebpack = require('single-spa-angular/lib/webpack').default;
const webpack = require('webpack');
module.exports = (config, options) => {
  const singleSpaWebpackConfig = singleSpaAngularWebpack(config, options);
  singleSpaWebpackConfig.stats.chunks = false;
  singleSpaWebpackConfig.plugins=[
      ...singleSpaWebpackConfig.plugins,
      new webpack.optimize.LimitChunkCountPlugin({
        maxChunks: 1,
      }),
    ]

  // Feel free to modify this webpack config however you'd like to
  return singleSpaWebpackConfig;
};
