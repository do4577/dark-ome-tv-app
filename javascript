const { app, BrowserWindow } = require('electron');
const { exec } = require('child_process');
const path = require('path');

// Jalankan server internal otomatis saat aplikasi dibuka!!! 😈
const server = require('./server.js'); 

function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 800,
    icon: path.join(__dirname, 'icon.ico'), // Pakai icon serammu!
    webPreferences: { nodeIntegration: true }
  });
  win.loadURL('http://localhost:3000'); // Langsung tembak ke mesin Ome-TV kita!
}

app.whenReady().then(createWindow);
