# Troubleshooting Guide - Hand Juggle Chaos

Solutions for common issues and problems.

## Table of Contents

1. [Setup Issues](#setup-issues)
2. [Camera & Permission Issues](#camera--permission-issues)
3. [Game Performance Issues](#game-performance-issues)
4. [Hand Detection Issues](#hand-detection-issues)
5. [Browser Compatibility](#browser-compatibility)
6. [Network Issues](#network-issues)
7. [Getting More Help](#getting-more-help)

## Setup Issues

### Problem: "python: command not found" or "python is not recognized"

**Cause**: Python is not installed or not in system PATH

**Solutions**:
1. **Install Python**:
   - Download from https://www.python.org/downloads/
   - **Windows**: Check "Add Python to PATH" during installation
   - Restart Command Prompt/Terminal after installation

2. **Try alternative commands**:
   ```bash
   python3 -m http.server 8000
   # or
   python2 -m SimpleHTTPServer 8000
   ```

3. **Use Node.js instead**:
   ```bash
   npx http-server -p 8000
   ```

### Problem: "Port 8000 is already in use"

**Cause**: Another application is using port 8000

**Solutions**:
1. **Use a different port**:
   ```bash
   python3 -m http.server 8080
   # Then go to http://localhost:8080
   ```

2. **Find what's using the port**:
   - **Windows**: `netstat -ano | findstr :8000`
   - **macOS/Linux**: `lsof -i :8000`
   - Then close that application

3. **Kill the process** (macOS/Linux):
   ```bash
   kill -9 <PID>
   ```

### Problem: Page doesn't load at `http://localhost:8000`

**Cause**: Server not running or incorrect URL

**Solutions**:
1. **Check server is running**: Look for confirmation message in terminal
2. **Try different URL**: `http://127.0.0.1:8000`
3. **Clear browser cache**: Ctrl+Shift+Del (or Cmd+Shift+Del on Mac)
4. **Try a different browser**
5. **Check firewall**: Allow browser to access localhost
6. **Ensure files exist**: Check that `index.html` is in the project folder

### Problem: Server starts but shows errors

**Error example**: `FileNotFoundError: [Errno 2] No such file or directory`

**Solutions**:
1. **Navigate to correct folder**:
   ```bash
   # Make sure you're in the Hand Juggle Chaos directory
   cd "path/to/Hand Juggle Chaos"
   ```

2. **Verify files exist**:
   ```bash
   # List files to confirm
   ls -la  # macOS/Linux
   # or
   dir     # Windows
   ```

## Camera & Permission Issues

### Problem: "Camera access denied" or "Permission denied"

**Cause**: Browser or system doesn't have camera permissions

**Solutions**:

**Chrome/Edge (Windows/Mac/Linux)**:
1. Click the camera icon or lock icon in the URL bar
2. Check "Camera" permissions
3. Change setting to "Allow"
4. Refresh the page
5. If still not working, go to Settings > Privacy > Camera, and add localhost

**Firefox**:
1. Go to Preferences > Privacy & Security
2. Scroll to "Permissions" > "Camera"
3. Make sure localhost:8000 is allowed
4. Refresh the page

**Safari (Mac)**:
1. Go to Safari > Preferences > Websites
2. Click "Camera" in left sidebar
3. Set localhost to "Allow"
4. Refresh page

**General**:
- Restart browser completely
- Restart computer
- Try a different browser
- Check system camera settings (Windows/Mac/Linux privacy settings)

### Problem: "No camera found" or "No camera available"

**Cause**: Camera is not connected, not recognized, or in use

**Solutions**:
1. **Check camera is connected**: 
   - Webcam should be physically connected
   - Built-in camera should be enabled

2. **Check camera is not in use**:
   - Close Zoom, Skype, Discord, video calls
   - Close other browser tabs that use camera

3. **Restart camera detection**:
   - Disconnect USB webcam, wait 5 seconds, reconnect
   - Or restart computer

4. **Update camera drivers** (Windows):
   - Device Manager > Cameras
   - Right-click camera > Update driver

5. **Test camera in other app**:
   - Try Zoom, Skype, or webcam app
   - If it works there, issue is with the game
   - If it doesn't work anywhere, issue is camera/drivers

### Problem: Camera shows dark or blurry image

**Cause**: Poor lighting, camera dirty, or camera positioning

**Solutions**:
1. **Improve lighting**:
   - Use natural window light or lamp
   - Avoid backlighting
   - Bright, even lighting is best

2. **Clean camera lens**:
   - Use soft cloth to gently clean lens
   - Remove any obstructions

3. **Reposition camera**:
   - Place at eye level
   - 1-2 feet away from face
   - Angle slightly downward to see hands

4. **Adjust camera settings** (Windows/Mac):
   - Go to camera app or system settings
   - Adjust brightness, contrast, exposure
   - Some cameras have physical focus rings

## Game Performance Issues

### Problem: Game is slow or laggy

**Cause**: Low available resources, old hardware, or browser issues

**Solutions**:
1. **Close other applications**:
   - Close Zoom, Discord, other heavy apps
   - Close other browser tabs
   - Save and close unnecessary programs

2. **Free up memory**:
   - Restart browser
   - Restart computer
   - Close background apps

3. **Disable browser extensions**:
   - AdBlock and other extensions can slow things down
   - Disable extensions and reload page

4. **Check browser hardware acceleration**:
   - **Chrome**: Settings > Advanced > System > Toggle "Use hardware acceleration"
   - Try both on and off to see which is faster

5. **Use a lighter browser**:
   - Try Chrome or Firefox instead of Edge
   - Close other browser windows

6. **Reduce graphics quality** (if available in game settings)

7. **Restart computer**: Often the fastest fix

### Problem: Game freezes or crashes

**Cause**: Browser ran out of memory or JavaScript error

**Solutions**:
1. **Close and reopen browser tab**:
   - Close tab with game
   - Wait 10 seconds
   - Reopen http://localhost:8000

2. **Restart browser**:
   - Close browser completely
   - Reopen
   - Go back to game

3. **Clear browser cache**:
   - Chrome: Ctrl+Shift+Del
   - Firefox: Ctrl+Shift+Del
   - Safari: Develop > Empty Caches
   - Select "All time" and clear

4. **Try different browser**: Chrome, Firefox, Safari

5. **Check console for errors** (see [Console Errors](#console-errors) below)

## Hand Detection Issues

### Problem: Only one hand detected when both hands are visible

**Cause**: Hands too close together, poor lighting, or detection threshold

**Solutions**:
1. **Separate your hands more**:
   - Move hands farther apart (at least 12 inches)
   - The game needs to distinguish between two hands

2. **Improve lighting**:
   - Bright, even lighting helps detection
   - Avoid shadows on hands

3. **Position hands clearly**:
   - Keep hands fully visible in camera
   - Avoid overlapping hands
   - Point palms toward camera

4. **Refresh the game**: Reload page and try again

### Problem: Hands not detected at all

**Cause**: Poor hand visibility, bad lighting, or camera issues

**Solutions**:
1. **Improve lighting**:
   - Increase room lighting
   - Use lamp or window light
   - Avoid backlighting

2. **Position hands in camera**:
   - Make sure hands are visible in the camera frame
   - Center hands in the video
   - Keep hands at a good distance (1-2 feet from camera)

3. **Wear contrasting clothing**:
   - Light skin tone needs darker background
   - Dark skin tone needs lighter background
   - Avoid wearing same color as background

4. **Try different hand positions**:
   - Spread fingers apart
   - Keep palms toward camera
   - Move hands closer to camera (but not too close)

5. **Restart detection**:
   - Reload page
   - Move hands around for a few seconds while loading
   - Wait for detection to initialize

### Problem: Hand detection jittery or jumping around

**Cause**: Unstable detection, poor camera quality, or fast movement

**Solutions**:
1. **Improve lighting**: Better lighting = more stable detection

2. **Keep hands steady**:
   - Slower, smooth movements
   - Avoid sudden jerky motions while detecting

3. **Stay at consistent distance**:
   - Don't move closer/farther from camera rapidly
   - Stay about 1-2 feet away

4. **Clean camera lens**: Dirt can cause detection issues

5. **Update browser**: Newer versions have better detection

6. **Try different browser**: Chrome and Firefox have best hand detection

### Problem: Hand detection detection stops during fast movement

**Cause**: Detection temporarily fails on rapid motion

**Solutions**:
1. **Move smoothly**:
   - Gradual movements are more reliable than sudden jerks
   - Let the detection track your movement

2. **Keep hands visible**:
   - Don't swing hands out of camera view
   - Avoid blocking one hand with the other

3. **Improve lighting**:
   - Better lighting helps with motion stability

4. **Update browser**: Newest versions have better tracking

5. **Reduce hand speed gradually**: Start slow, build up speed

## Console Errors

### Problem: Errors in browser console (F12 to open)

**Common errors and solutions**:

**"Failed to load MediaPipe model"**
- Check internet connection
- Refresh page
- Try again in a few seconds

**"Camera initialization failed"**
- Grant camera permissions
- See [Camera & Permission Issues](#camera--permission-issues)

**"WebGL error" warnings**
- **These are NORMAL** and don't affect gameplay
- Ignore these messages
- They're from TensorFlow.js GPU initialization

**"404 favicon.ico"**
- This is normal and doesn't affect gameplay
- Appears when browser looks for browser tab icon

**Any other JavaScript error**:
- Try refreshing the page
- Clear browser cache
- Try a different browser

## Browser Compatibility

### Game not working in my browser

**Supported browsers**:
- ✅ Chrome 70+
- ✅ Firefox 60+
- ✅ Edge 15+
- ✅ Safari 12+

**If using an unsupported browser**:
1. **Update your browser** to latest version
2. **Try a different browser**:
   - Download Chrome, Firefox, or Edge
   - Run game there

**If game works in one browser but not another**:
1. **Clear cache** in the non-working browser
2. **Disable extensions** in the non-working browser
3. **Update** the non-working browser

## Network Issues

### Problem: "Failed to fetch MediaPipe models" or loading takes forever

**Cause**: Internet connection issues

**Solutions**:
1. **Check internet connection**:
   - Try opening other websites
   - Check if speeds are normal

2. **Restart router**:
   - Unplug router for 30 seconds
   - Plug back in
   - Wait for connection

3. **Try wired connection**:
   - Use Ethernet cable if possible
   - More stable than WiFi

4. **Move closer to router**:
   - WiFi range might be limited
   - Try sitting closer to router

5. **Reduce other network usage**:
   - Pause downloads/streaming
   - Close other apps using internet
   - Pause cloud syncing

6. **Try different network**:
   - If WiFi doesn't work, try hotspot
   - Or try different WiFi network

## Getting More Help

### If none of these solutions work:

1. **Check the setup process**:
   - Go through [SETUP.md](SETUP.md) step by step

2. **Check system requirements**:
   - Ensure your computer meets minimum requirements
   - Browser must be modern and updated

3. **Test with basics**:
   - Test camera in other apps first (Zoom, Skype)
   - Test internet connection
   - Test in different browser

4. **Provide diagnostic info**:
   - Your browser and version
   - Your operating system
   - Your exact error message
   - What you've already tried

### Important Information to Gather:

When troubleshooting, useful to know:
- Browser name and version: Check "About [Browser]"
- Operating system: Windows 10? macOS Monterey? Ubuntu 20.04?
- Exact error message: Screenshot or copy-paste
- Console errors: Press F12, click Console tab
- Does camera work in other apps?
- Is internet connection stable?

---

**Still having issues? Try the [ARCHITECTURE.md](ARCHITECTURE.md) to understand the code better, or go back to basics with [SETUP.md](SETUP.md).** 

Good luck! 🍀
