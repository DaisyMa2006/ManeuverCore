// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage-istanbul-reporter'),
      require('@angular-devkit/build-angular/plugins/karma'),
      require('karma-mocha-reporter'),

    ],
    files: [
      {pattern: 'jquery/dist/jquery.min.js', requirejs: {
        name: 'jquery',
        shim: {
          'jquery': {
            deps: ['lodash', 'merge']
          }
        },
      }},
      {pattern: 'lodash/dist/lodash.min.js', requirejs: {
        name: 'lodash'
      }},
      {pattern: 'requirejs-text/text.js', requirejs: {
        name: 'text'
      }},
      {pattern: 'chai/chai.js', requirejs: {
        name: 'chai'
      }},
      {pattern: 'merge.min.js', requirejs: {
        name: 'merge'
      }}
    ],
    client: {
      clearContext: false, // leave Jasmine Spec Runner output visible in browser
      jasmine: {
        random: false,
      }
    },
    coverageIstanbulReporter: {
      dir: require('path').join(__dirname, '../coverage/Xm-Sio-Web'),
      reports: ['html', 'lcovonly', 'text-summary'],
      fixWebpackSourcePaths: true
    },
    browsers: ['Chrome'],
    customLaunchers: {
      ChromeHeadlessCI: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox']
      }
    },
    reporters: ['progress', 'kjhtml', 'mocha'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    singleRun: false,
    restartOnFileChange: true
  });
  exports.config = config;
};
