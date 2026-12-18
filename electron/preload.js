// Preload script for Electron (Windows & macOS)
window.addEventListener('DOMContentLoaded', () => {
  document.documentElement.dataset.platform = 'electron';
});
