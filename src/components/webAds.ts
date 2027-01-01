export function homeUnit(host: string, enabled?: string, client?: string, slot?: string) {
  if (enabled !== 'true' || host !== 'tallyho.gventureshq.com') return null;
  if (!client || !/^ca-pub-\d{16}$/.test(client) || !slot || !/^\d{10}$/.test(slot)) return null;
  return { client, slot };
}

let pending: Promise<void> | undefined;

export function loadAdSense(client: string) {
  if (pending) return pending;
  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  pending = new Promise<void>((resolve, reject) => {
    const timer = setTimeout(fail, 10000);
    function fail() {
      clearTimeout(timer);
      script.onload = script.onerror = null;
      script.remove();
      pending = undefined;
      reject(new Error('AdSense unavailable'));
    }
    script.onerror = fail;
    script.onload = () => {
      clearTimeout(timer);
      script.onload = script.onerror = null;
      resolve();
    };
    document.head.appendChild(script);
  });
  return pending;
}
