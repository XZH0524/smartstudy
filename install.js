(() => {
  if (!window.isSecureContext || !/^https?:$/.test(location.protocol) ||
      document.querySelector('meta[name="eachveya-preview-account"]') ||
      !('serviceWorker' in navigator)) return;
  const chinese = () => document.documentElement.lang.startsWith('zh');
  const button = document.getElementById('install-app');
  const help = document.getElementById('install-help');
  let offer;
  function update() {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    button.hidden = Boolean(standalone);
    if (standalone) help.hidden = true;
    button.textContent = chinese() ? '安装 EachVeya' : 'Install EachVeya';
    help.textContent = chinese()
      ? '电脑 Chrome 或 Edge 可在浏览器菜单中安装应用。Mac 的 Safari 可在「文件」中选择「添加到程序坞」。iPhone 或 iPad 请在 Safari 的分享菜单选择「添加到主屏幕」。Android 请在浏览器菜单选择安装应用或添加到主屏幕。'
      : 'On desktop Chrome or Edge, install the app from the browser menu. In Safari on Mac, choose File → Add to Dock. On iPhone or iPad, choose Share → Add to Home Screen in Safari. On Android, use Install app or Add to Home screen in the browser menu.';
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    offer = event;
  });
  window.addEventListener('appinstalled', () => {
    offer = null;
    help.hidden = button.hidden = true;
  });
  button.addEventListener('click', async () => {
    if (offer) {
      const prompt = offer;
      offer = null;
      try {
        await prompt.prompt();
        await prompt.userChoice;
        return;
      } catch { /* Fall back to the browser menu instructions. */ }
    }
    help.hidden = !help.hidden;
    button.setAttribute('aria-expanded', String(!help.hidden));
  });
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  update();
  navigator.serviceWorker.register('./sw.js').catch(() => {});
})();
