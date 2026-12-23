/* Optional app installation, no analytics, cloud database, or network calls outside this project. */
(() => {
  'use strict';
  let deferredPrompt = null;
  const button = document.getElementById('installApp');
  const inApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function showInstallHelp() {
    const dialog=document.getElementById('pwaHelp');
    const msg=document.getElementById('pwaHelpMessage');
    if (!dialog||!msg) return;
    if (location.protocol==='file:') msg.textContent='Öffne Ballwerk über deine HTTPS-Adresse bei GitHub Pages. Dort kannst du die Web-App zum Startbildschirm hinzufügen.';
    else if (/iPad|iPhone|iPod/i.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1)) msg.textContent='Öffne diese Seite in Safari, tippe auf Teilen und dann auf „Zum Home-Bildschirm“.';
    else msg.textContent='Öffne das Menü deines Browsers (oft die drei Punkte) und wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“, wenn angeboten.';
    if (typeof dialog.showModal==='function') { if(!dialog.open) dialog.showModal(); }
    else alert(msg.textContent);
  }
  if (button) {
    button.hidden=inApp;
    button.addEventListener('click', async () => {
      if (!deferredPrompt) { showInstallHelp(); return; }
      const prompt=deferredPrompt; deferredPrompt=null;
      try { await prompt.prompt(); await prompt.userChoice; }
      catch (_) { showInstallHelp(); }
    });
  }
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt=event; if(button)button.hidden=false; });
  window.addEventListener('appinstalled', () => { deferredPrompt=null; if(button)button.hidden=true; });
  document.getElementById('pwaClose')?.addEventListener('click',()=>document.getElementById('pwaHelp')?.close());
  if ('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost')) {
    // Scope is this repository folder, not the entire github.io host.
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js', {scope:'./'}).catch(error => console.warn('Ballwerk Offline-Cache nicht verfügbar',error)), {once:true});
  }
})();
