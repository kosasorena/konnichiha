// 5時間制限と週間制限。最初の送信から数え始める
const PERIODS = { h5: 5 * 3600e3, week: 7 * 86400e3 };
const usage = store.get('konnichiha-usage', {});

function current(key) {
  const u = usage[key];
  return u && Date.now() < u.start + PERIODS[key] ? u : null;
}
function countUse() {
  for (const key in PERIODS) {
    const u = current(key) || { start: Date.now(), n: 0 };
    u.n++;
    usage[key] = u;
  }
  store.set('konnichiha-usage', usage);
}
function resetUse() {
  for (const key in PERIODS) delete usage[key];
  store.set('konnichiha-usage', usage);
}
// 制限にかかっていれば { key, until } を返す。週間を優先
function blocked(max) {
  for (const key of ['week', 'h5']) {
    const u = current(key);
    if (max[key] > 0 && u && u.n >= max[key]) return { key, until: u.start + PERIODS[key] };
  }
  return null;
}
function remaining(key, max) {
  return Math.max(0, max - (current(key)?.n || 0));
}
