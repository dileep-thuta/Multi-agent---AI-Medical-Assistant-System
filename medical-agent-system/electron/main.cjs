const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');

let mainWindow;
let backendProcess;
const BACKEND_PORT = 8000;
const FRONTEND_PORT = 5173; // Vite default

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        icon: path.join(__dirname, '../public/vite.svg'), // Placeholder icon
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });

    const startUrl = process.env.ELECTRON_START_URL || `http://localhost:${FRONTEND_PORT}`;

    // Use app.isPackaged to detect if we are in development (running via electron binary)
    // or production (running via packaged executable)
    if (!app.isPackaged) {
        mainWindow.loadURL(startUrl);
        mainWindow.webContents.openDevTools();
        console.log('Loading URL:', startUrl);
    } else {
        // In production, load the built files
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
        console.log('Loading file:', path.join(__dirname, '../dist/index.html'));
    }

    mainWindow.on('closed', function () {
        mainWindow = null;
    });
}

function startBackend() {
    // Python executable selector
    const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';

    console.log('Starting backend...');
    backendProcess = spawn(pythonCmd, ['-m', 'uvicorn', 'backend.main:app', '--host', '127.0.0.1', '--port', String(BACKEND_PORT)], {
        cwd: path.join(__dirname, '..'),
        shell: true, // Helpful for windows to find python in path
    });

    backendProcess.stdout.on('data', (data) => {
        console.log(`Backend stdout: ${data}`);
    });

    backendProcess.stderr.on('data', (data) => {
        console.error(`Backend stderr: ${data}`);
    });

    backendProcess.on('close', (code) => {
        console.log(`Backend process exited with code ${code}`);
    });
}

function killBackend() {
    if (backendProcess) {
        if (process.platform === 'win32') {
            spawn('taskkill', ['/pid', backendProcess.pid, '/f', '/t']);
        } else {
            backendProcess.kill();
        }
    }
}

app.on('ready', () => {
    startBackend();
    // Wait a moment for backend? Or just start window.
    setTimeout(createWindow, 1000);
});

app.on('window-all-closed', function () {
    killBackend();
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', function () {
    if (mainWindow === null) {
        createWindow();
    }
});

app.on('will-quit', () => {
    killBackend();
});
