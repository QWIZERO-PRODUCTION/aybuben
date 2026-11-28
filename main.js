const { app, BrowserWindow, Notification, Tray, Menu, nativeImage, ipcMain, shell } = require('electron');
const path = require('path');
app.setAppUserModelId('com.aybuben.app');
if (!app.requestSingleInstanceLock()) app.quit();
const hidden = process.argv.includes('--hidden');
const icon = nativeImage.createFromPath(path.join(__dirname, 'assets', 'icon.png'));
let win, tray, quitting = false, first = true, sent = {};
let st = { on: false, time: '19:00', date: '', done: false, streak: 0 };
const today = () => new Date().toLocaleDateString('sv');
function showWin() { if (!win) return; win.show(); win.focus(); }
function createWindow() {
  win = new BrowserWindow({
    width: 1240, height: 800, minWidth: 940, minHeight: 660, show: !hidden,
    backgroundColor: '#0b0b0d', autoHideMenuBar: true, title: 'Այբուբեն', icon,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.setMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.on('close', e => { if (!quitting && st.on) { e.preventDefault(); win.hide(); } });
}
function makeTray() {
  if (tray) return;
  tray = new Tray(icon.resize({ width: 16 }));
  tray.setToolTip('Այբուբեն');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Открыть', click: showWin },
    { label: 'Выход', click: () => { quitting = true; app.quit(); } }
  ]));
  tray.on('click', showWin);
}
const MSG = [
  () => 'Время армянского: 15 минут, и вы ближе к Новому году.',
  () => `Серия из ${st.streak} дн. под угрозой. Хватит одной короткой сессии.`,
  () => 'Последний шанс на сегодня: 15 минут до полуночи.'
];
function notify(k) {
  const n = new Notification({ title: 'Այբուբեն', body: MSG[k](), icon });
  n.on('click', showWin);
  n.show();
}
setInterval(() => {
  if (!st.on) return;
  const d = today();
  if (st.date === d && st.done) return;
  const [h, m] = st.time.split(':').map(Number), t1 = h * 60 + m, now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
  [t1, t1 + 120, t1 + 240].forEach((s, k) => {
    const key = d + k;
    if (s < 1440 && cur >= s && cur < s + 30 && !sent[key]) { sent[key] = 1; notify(k); }
  });
}, 30000);
ipcMain.on('sync', (e, s) => {
  st = Object.assign(st, s);
  if (first) { first = false; if (hidden && !st.on) { app.quit(); return; } }
  if (st.on) makeTray();
});
ipcMain.on('test', () => notify(0));
ipcMain.on('auto', (e, v) => app.setLoginItemSettings({ openAtLogin: !!v, args: ['--hidden'] }));
app.on('second-instance', showWin);
app.on('before-quit', () => { quitting = true; });
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (!st.on) app.quit(); });
