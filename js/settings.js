// 自分好みの設定
const DEFAULTS = {
  name: 'konnichiha', left: '聞く人', right: '答える人', max5: 30, maxW: 200,
  msg5: '5時間の上限です。{time} にまた話しましょう。',
  msgW: '今週の上限です。{time} まで休憩します。',
  bg: '', cl: '', cr: '', img: ''
};
const settings = { ...DEFAULTS, ...store.get('konnichiha-settings', {}) };

const inkFor = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 140 ? '#111111' : '#ffffff';
};
function saveSettings() {
  return store.set('konnichiha-settings', settings);
}
function applyLook() {
  document.getElementById('title').textContent = settings.name;
  document.title = settings.name;
  document.body.style.backgroundColor = settings.bg;
  document.body.style.backgroundImage = settings.img ? `url("${settings.img}")` : '';
}
