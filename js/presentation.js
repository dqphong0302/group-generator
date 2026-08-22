/**
 * Group Generator Pro - Classroom Presentation Mode Controller (presentation.js)
 * Fullscreen overlay & projector mirror display.
 */
(function (window, document) {
  'use strict';

  const PresentationMode = {
    overlay: null,
    onReshuffle: null,

    init(options = {}) {
      this.overlay = document.getElementById('presentation-overlay');
      this.onReshuffle = options.onReshuffle || null;

      const btnToggle = document.getElementById('btn-presentation');
      const btnToggleTop = document.getElementById('btn-presentation-top');
      const btnExit = document.getElementById('btn-pres-exit');
      const btnReshuffle = document.getElementById('btn-pres-reshuffle');

      if (btnToggle) btnToggle.addEventListener('click', () => this.toggle());
      if (btnToggleTop) btnToggleTop.addEventListener('click', () => this.toggle());
      if (btnExit) btnExit.addEventListener('click', () => this.exit());
      if (btnReshuffle) {
        btnReshuffle.addEventListener('click', () => {
          if (typeof this.onReshuffle === 'function') {
            this.onReshuffle();
          }
        });
      }

      document.addEventListener('fullscreenchange', () => {
        if (!document.fullscreenElement && this.overlay && this.overlay.classList.contains('active')) {
          this.exit(false);
        }
      });
    },

    toggle() {
      if (!this.overlay) return;
      if (this.overlay.classList.contains('active')) {
        this.exit();
      } else {
        this.enter();
      }
    },

    async enter() {
      if (!this.overlay) return;
      this.overlay.classList.add('active');
      if (window.App && typeof window.App.renderGroups === 'function') {
        window.App.renderGroups();
      }
      try {
        if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        }
      } catch (e) {
        console.warn('Fullscreen request denied', e);
      }
    },

    async exit(exitNativeFullscreen = true) {
      if (!this.overlay) return;
      this.overlay.classList.remove('active');
      if (exitNativeFullscreen && document.fullscreenElement) {
        try {
          await document.exitFullscreen();
        } catch (e) {}
      }
    }
  };

  window.PresentationMode = PresentationMode;
})(window, document);
