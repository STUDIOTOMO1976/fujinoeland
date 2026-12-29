/* ふじのえランド | 日ごとの件数だけを記録します。名前・端末ID・回答・URLは送りません。 */
(() => {
  'use strict';
  if (location.origin !== 'https://studiotomo1976.github.io' ||
      !/^\/fujinoeland\/(?:index\.html|recipes\.html|shokuiku\.html)?$/.test(location.pathname) ||
      window.landStat || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  const key = 'fl-anonymous-use-v1';
  const endpoint = 'https://fujinoe-recruit-count.toom00.chatgpt.site/events';
  const allowed = new Set(['quiz', 'monthly', 'lesson', 'recipe']);
  const waiting = new Set();
  const timeout = 30 * 60 * 1000;
  let lastTouch = 0;

  function count(action) {
    if (document.visibilityState !== 'visible' || document.prerendering || navigator.onLine === false) {
      if (action) waiting.add(action);
      return;
    }
    try {
      const now = Date.now();
      let previous;
      try { previous = JSON.parse(localStorage.getItem(key)); } catch {}
      const prior = Number.isSafeInteger(previous?.last) && previous.last > 0 && previous.last <= now;
      const fresh = !prior || now - previous.last >= timeout;
      const flags = new Set(fresh || !Array.isArray(previous.used) ? [] : previous.used);
      const messages = [];
      if (fresh) {
        messages.push('land_session');
        if (prior) messages.push('land_return');
      }
      const once = tag => {
        if (!flags.has(tag)) {
          messages.push('land_' + tag);
          flags.add(tag);
        }
      };
      let month = Number.isSafeInteger(previous?.month) ? previous.month : 0;
      if (action) waiting.add(action);
      for (const name of waiting) {
        if (name === 'monthly') {
          const date = new Date(now + 9 * 3600000);
          const current = date.getUTCFullYear() * 12 + date.getUTCMonth();
          if (month !== current) {
            messages.push('land_monthly');
            if (month === current - 1) messages.push('land_monthly_return');
            month = current;
          }
        }
        once('material');
        once(name === 'monthly' ? 'quiz' : name);
      }
      localStorage.setItem(key, JSON.stringify({ last: now, used: [...flags], month }));
      waiting.clear();
      lastTouch = now;
      for (const body of messages) {
        fetch(endpoint, {
          method: 'POST', body, credentials: 'omit', redirect: 'error',
          referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true
        }).catch(() => {});
      }
    } catch {} // 保存が制限される環境では集計を省き、教材はそのまま使えます。
  }
  window.landStat = name => { if (allowed.has(name)) count(name); };
  const resume = () => count();
  const activity = () => { if (Date.now() - lastTouch >= 15000) count(); };
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('pageshow', resume);
  window.addEventListener('online', resume);
  for (const type of ['pointerdown', 'keydown', 'scroll']) {
    document.addEventListener(type, activity, {passive: true});
  }
  resume();
})();
