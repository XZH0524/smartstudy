(() => {
  if (!window.isSecureContext || !/^https?:$/.test(location.protocol) ||
      document.querySelector('meta[name="eachveya-preview-account"]') ||
      !('serviceWorker' in navigator)) return;
  const chinese = () => document.documentElement.lang.startsWith('zh');
  const button = document.getElementById('install-app');
  const help = document.getElementById('install-help');
  let offer, installed=false;
  function instructions() {
    const ua = navigator.userAgent;
    const zh = chinese();
    if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints>1))
      return zh ? '用 Safari 打开本站，轻点「分享」→「添加到主屏幕」→「添加」。' : 'Open in Safari. Tap Share → Add to Home Screen → Add.';
    if (/Android/.test(ua))
      return zh ? '用 Chrome 打开本站，点右上角 ⋮，选择「安装应用」或「添加到主屏幕」。' : 'Open in Chrome. Tap ⋮ → Install app or Add to Home screen.';
    if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Edg|Firefox/.test(ua))
      return zh ? '在支持的 Safari 版本中，选择「文件」→「添加到程序坞」。' : 'In supported Safari versions, choose File → Add to Dock.';
    return zh ? '在电脑上用 Chrome 或 Edge 打开本站，在浏览器菜单中选择「将网页安装为应用」或「安装」。' : 'In Chrome or Edge, open the browser menu and choose Install page as app or Install.';
  }
  function update() {
    const standalone = installed || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    button.hidden = Boolean(standalone);
    if (standalone) help.hidden = true;
    button.textContent = chinese() ? '安装 EachVeya' : 'Install EachVeya';
    help.textContent = instructions();
    button.setAttribute('aria-expanded', String(!help.hidden));
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    offer = event;
  });
  window.addEventListener('appinstalled', () => {
    offer = null;
    installed=true;
    update();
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
