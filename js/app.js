const $ = id => document.getElementById(id);
const log = $('log'), input = $('in');
let msgs = store.get('konnichiha', []);
if (!Array.isArray(msgs)) msgs = [];

function el(tag, cls, text) {
  const e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  return e;
}
function render() {
  log.textContent = '';
  msgs.forEach((t, i) => {
    const right = i % 2 === 1;
    const row = el('div', right ? 'msg r' : 'msg', '');
    const body = el('div', 'text', t);
    const color = right ? settings.cr : settings.cl;
    if (color) { body.style.background = color; body.style.color = inkFor(color); }
    row.append(el('span', 'who', right ? settings.right : settings.left), body);
    log.append(row);
  });
  if (!msgs.length) log.append(el('p', 'empty', 'こんにちは。何か聞いてみてください。'));
  log.scrollTop = log.scrollHeight;
  store.set('konnichiha', msgs);
  update();
}
function update() {
  const max = { h5: +settings.max5, week: +settings.maxW };
  const stop = blocked(max);
  input.disabled = $('send').disabled = !!stop;
  $('notice').hidden = !stop;
  if (stop) {
    const time = new Date(stop.until).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    $('notice').textContent = (stop.key === 'h5' ? settings.msg5 : settings.msgW).replaceAll('{time}', time);
  }
  const parts = [];
  if (max.h5 > 0) parts.push(`5時間 残り${remaining('h5', max.h5)}回`);
  if (max.week > 0) parts.push(`週間 残り${remaining('week', max.week)}回`);
  $('status').textContent = parts.join('　');
  input.placeholder = `${msgs.length % 2 ? settings.right : settings.left}として書く`;
}
function fit() {
  input.style.height = 'auto';
  input.style.height = input.scrollHeight + 2 + 'px';
}
function send() {
  const text = input.value.trim();
  if (!text || blocked({ h5: +settings.max5, week: +settings.maxW })) return update();
  msgs.push(text);
  countUse();
  input.value = '';
  fit();
  render();
  input.focus();
}
$('send').onclick = send;
input.oninput = fit;
input.onkeydown = e => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229 && matchMedia('(pointer:fine)').matches) {
    e.preventDefault();
    send();
  }
};
$('undo').onclick = () => {
  if (!msgs.length) return;
  input.value = msgs.pop();
  render();
  fit();
};
let armed;
$('clear').onclick = () => {
  const b = $('clear');
  if (!armed) {
    b.textContent = '本当に消す';
    armed = setTimeout(() => { armed = 0; b.textContent = '最初から'; }, 3000);
    return;
  }
  clearTimeout(armed);
  armed = 0;
  b.textContent = '最初から';
  msgs = [];
  render();
};

const FIELDS = ['name', 'left', 'right', 'max5', 'maxW', 'msg5', 'msgW', 'bg', 'cl', 'cr'];
const PICKER = { bg: '#f4f4f2', cl: '#ffffff', cr: '#ffffff' };
function fill() {
  FIELDS.forEach(k => $(k).value = settings[k] || PICKER[k] || '');
}
function changed() {
  applyLook();
  $('err').textContent = saveSettings() ? '' : '保存できませんでした。画像が大きいか、保存が使えない環境です。';
  render();
}
FIELDS.forEach(k => $(k).oninput = () => { settings[k] = $(k).value; changed(); });
$('open').onclick = () => { fill(); $('dlg').showModal(); };
$('close').onclick = () => $('dlg').close();
$('reset').onclick = () => { resetUse(); update(); };
$('noimg').onclick = () => { settings.img = ''; $('img').value = ''; changed(); };
$('defaults').onclick = () => { Object.assign(settings, DEFAULTS); fill(); changed(); };
$('img').onchange = () => {
  const file = $('img').files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1280 / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = image.width * scale;
      canvas.height = image.height * scale;
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      settings.img = canvas.toDataURL('image/jpeg', 0.75);
      changed();
    };
    image.onerror = () => $('err').textContent = 'この画像は読み込めませんでした。';
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
};

applyLook();
render();
setInterval(update, 30000);
