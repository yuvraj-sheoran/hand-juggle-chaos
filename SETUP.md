# Setup Guide - Hand Juggle Chaos

Detailed instructions for setting up and running the Hand Juggle Chaos game on your computer.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Prerequisites](#prerequisites)
3. [Installation Steps](#installation-steps)
4. [Running the Game](#running-the-game)
5. [Verifying Setup](#verifying-setup)
6. [Platform-Specific Guides](#platform-specific-guides)

## System Requirements

### Minimum Requirements
- **OS**: Windows 7+, macOS 10.12+, Linux (Ubuntu 18.04+)
- **RAM**: 4GB
- **Processor**: Dual-core
- **Webcam**: Any standard USB webcam
- **Browser**: Chrome 70+, Firefox 60+, Edge 15+, Safari 12+
- **Internet**: Required for initial setup (to load models)

### Recommended
- **OS**: Windows 10+, macOS 10.15+, or Ubuntu 20.04+
- **RAM**: 8GB+
- **Processor**: Quad-core or better
- **Webcam**: 720p or higher
- **Browser**: Latest version of Chrome or Firefox
- **Internet**: Stable broadband connection

## Prerequisites

You need one of the following to run a local web server:

### Option 1: Python (Recommended)
- **Python 3.6+** or **Python 2.7+**
- Download from: https://www.python.org/downloads/

To check if Python is installed:
```bash
python3 --version
# or
python --version
```

### Option 2: Node.js
- **Node.js 10+** with npm
- Download from: https://nodejs.org/

To check if installed:
```bash
node --version
npm --version
```

### Option 3: Web Server Software
- Apache, Nginx, or any HTTP server
- Local web server applications (like Live Server in VS Code)

## Installation Steps

### Step 1: Download the Project

1. Download the project files or clone from repository
2. Extract to your desired location (e.g., `~/Documents/Hand Juggle Chaos`)

### Step 2: Navigate to Project Folder

**Windows (Command Prompt):**
```cmd
cd "path\to\Hand Juggle Chaos"
```

**macOS/Linux (Terminal):**
```bash
cd ~/Documents/"Hand Juggle Chaos"
# or wherever you extracted it
```

### Step 3: Verify Files

Check that you have these files:
- `index.html`
- `game.js`
- `handTracking.js`
- `style.css`
- `favicon.svg`

```bash
# List files (macOS/Linux)
ls -la

# List files (Windows PowerShell)
Get-ChildItem
```

## Running the Game

### Method 1: Python (Easiest)

**Python 3 (Recommended):**
```bash
python3 -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

You should see:
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/)
```

### Method 2: Node.js with http-server

Install http-server (one time):
```bash
npm install -g http-server
```

Run the server:
```bash
http-server -p 8000
```

### Method 3: Node.js with Express

Create a simple server file or use a quick approach:
```bash
npx http-server -p 8000
```

### Method 4: VS Code Live Server

1. Install Live Server extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically

### Step 4: Open in Browser

Once the server is running:

1. Open your web browser
2. Go to: **http://localhost:8000**
3. The game should load

### Step 5: Grant Camera Permissions

When the page loads:
1. You'll see a loading screen
2. The browser will ask for camera access
3. Click **"Allow"** to grant camera permissions
4. Wait for models to load (takes 10-30 seconds)

### Step 6: Start Playing

1. Click the **"Start Game"** button
2. Wait for the 3-second countdown
3. Start juggling!

## Verifying Setup

### Check 1: Server is Running

After starting the server, you should see:
- A message indicating the server is running on port 8000
- No error messages

### Check 2: Page Loads

When you go to `http://localhost:8000`:
- ✅ Page loads with title "Hand Juggle Chaos"
- ✅ Game canvas appears
- ✅ Loading message appears while models load
- ✅ Start button appears after loading

### Check 3: Camera Access

Before clicking "Start Game":
- ✅ Browser permission dialog appears
- ✅ You can select your camera
- ✅ Preview shows your webcam feed

### Check 4: Game Works

After starting the game:
- ✅ 3-second countdown appears
- ✅ Blue hand detection circles appear on your hands
- ✅ Stars appear and bounce
- ✅ Hands affect star movement

## Platform-Specific Guides

### Windows Setup

1. **Install Python**:
   - Download from python.org
   - Run installer, **check "Add to PATH"**
   - Verify: Open Command Prompt, type `python --version`

2. **Navigate to Project**:
   ```cmd
   cd "C:\Users\YourName\Documents\Hand Juggle Chaos"
   ```

3. **Start Server**:
   ```cmd
   python -m http.server 8000
   ```

4. **Open Browser**:
   - Type `http://localhost:8000` in address bar
   - Press Enter

### macOS Setup

1. **Check Python**:
   ```bash
   python3 --version
   ```
   (Python 3 is pre-installed on most recent macOS)

2. **Navigate to Project**:
   ```bash
   cd ~/Documents/"Hand Juggle Chaos"
   ```

3. **Start Server**:
   ```bash
   python3 -m http.server 8000
   ```

4. **Open Browser**:
   - Safari, Chrome, or Firefox
   - Go to `http://localhost:8000`

### Linux Setup

1. **Install Python** (if not already installed):
   ```bash
   sudo apt-get install python3
   ```

2. **Navigate to Project**:
   ```bash
   cd ~/Documents/"Hand Juggle Chaos"
   ```

3. **Start Server**:
   ```bash
   python3 -m http.server 8000
   ```

4. **Open Browser**:
   - Firefox or Chrome
   - Go to `http://localhost:8000`

## Troubleshooting Setup

### "Port 8000 already in use"

Use a different port:
```bash
python3 -m http.server 8080
# Then go to http://localhost:8080
```

### "Python not found"

Ensure Python is installed and added to PATH:
- Reinstall Python and check "Add to PATH"
- Try `python3` instead of `python`

### "Server starts but page won't load"

1. Check you're using `http://` not `https://`
2. Try opening `http://127.0.0.1:8000` instead
3. Check firewall settings
4. Try a different browser

### "Camera permission denied"

1. Check browser settings for camera permissions
2. Go to system settings and ensure browser has camera access
3. Try a different browser

### See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for more solutions.

## Next Steps

Once setup is complete:
1. Read the main [README.md](README.md) for gameplay instructions
2. Check [ARCHITECTURE.md](ARCHITECTURE.md) to understand how the code works
3. Start playing and have fun! 🎮

## Getting Help

If you encounter issues:
1. Check the error message carefully
2. Review [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
3. Verify all files are present
4. Try a fresh browser tab or different browser
5. Check your internet connection (needed for model loading)

---

**Ready to play? Follow the steps above and enjoy Hand Juggle Chaos!** 🌟
