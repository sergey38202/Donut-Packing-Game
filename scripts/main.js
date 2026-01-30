(function () {
  'use strict';

  /**
   * DOM Ready handler
   * @param {Function} callback
   */
  function domReady(callback) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback);
    } else {
      callback();
    }
  }

  function initApp() {
    try {
      Game.init();
      console.log('Donut Packing Game initialized successfully');
    } catch (error) {
      console.error('Failed to initialize game:', error);
    }
  }

  domReady(initApp);
})();
