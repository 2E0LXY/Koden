(() => {
  if (window.top !== window.self) return;
  const allowed = new Set(['/']);
  if (!allowed.has(location.pathname)) return;
  const id = 'G-EJS9JXTZL9';
  const key = 'koden-analytics-v1';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Optional analytics');
  const info = document.createElement('p');
  info.textContent = 'Optional Google Analytics cookies help us count visits. We send only the public page path and keep advertising off. Use Analytics settings to change your choice.';
  panel.append(info);
  const settings = document.createElement('button');
  settings.type = 'button';
  settings.textContent = 'Analytics settings';
  settings.onclick = () => { panel.hidden = !panel.hidden; };
  function start() {
    window.dataLayer = window.dataLayer || [];
    const tag = (...args) => window.dataLayer.push(args);
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,ignore_referrer:true,page_referrer:'',page_location:location.origin+location.pathname,page_title:'Koden Radio'});
    tag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:'',page_title:'Koden Radio'});
    const script=document.createElement('script');
    script.async=true;
    script.referrerPolicy='no-referrer';
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  }
  for (const [value,label] of [['yes','Accept analytics'],['no','Reject analytics']]) {
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.onclick=() => {
      if (choice === value) { panel.hidden = true; return; }
      try { localStorage.setItem(key,value); } catch { return; }
      if(value==='no') {
        window['ga-disable-'+id]=true;
        for(const cookie of document.cookie.split(';')) {
          const name=cookie.split('=')[0].trim();
          if(/^_ga(?:_|$)/.test(name)) {
            document.cookie=name+'=; Max-Age=0; path=/';
            document.cookie=name+'=; Max-Age=0; path=/; domain=kodenradio.uk';
          }
        }
      }
      location.reload();
    };
    panel.append(button);
  }
  panel.hidden = Boolean(choice);
  const controls = document.createElement('aside');
  controls.style.cssText = 'position:fixed;bottom:1rem;right:1rem;z-index:9999;max-width:min(26rem,90vw);background:#20252c;color:white;padding:.65rem;border-radius:.4rem';
  controls.append(settings,panel);
  document.body.append(controls);
  if(choice==='yes') start();
})();