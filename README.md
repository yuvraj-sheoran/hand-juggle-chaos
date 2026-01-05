# Hand Juggle Chaos 🌟

A fun, interactive web-based gesture game where you juggle bouncing stars using hand tracking! Use your hands as virtual paddles to keep the stars bouncing as long as possible.

## Features

- 🎮 **Real-time Hand Tracking** - Uses MediaPipe Hands for accurate dual-hand detection
- 🌟 **Dynamic Gameplay** - Stars spawn every 15 seconds, increasing difficulty
- 📱 **Responsive Design** - Works on any modern web browser with webcam
- 🎨 **Colorful Graphics** - Beautiful star animations with gradient colors
- 📊 **Score Tracking** - Time-based scoring with high score persistence
- 🖥️ **Cross-Platform** - Tested on Windows and Linux

## System Requirements

### Hardware
- **Webcam/Camera** - For hand tracking
- **Processor** - Dual-core or better (for smooth detection)
- **RAM** - 4GB minimum recommended

### Software
- **Web Browser** - Chrome, Firefox, Edge, or Safari (latest versions recommended)
- **Internet Connection** - Required for loading MediaPipe models and fonts
- **Operating System** - Windows, macOS, or Linux

## Installation & Setup

### Quick Start

1. **Clone or download** this project folder
2. **Navigate** to the project directory:
   ```bash
   cd "Hand Juggle Chaos"
   ```

3. **Start a local web server**:
   - **Python 3** (recommended):
     ```bash
     python3 -m http.server 8000
     ```
   - **Python 2**:
     ```bash
     python -m SimpleHTTPServer 8000
     ```
   - **Node.js** (if installed):
     ```bash
     npx http-server -p 8000
     ```

4. **Open in browser**:
   - Go to `http://localhost:8000`
   - Grant camera permissions when prompted
   - Click **"Start Game"** to begin!

For detailed setup instructions, see [SETUP.md](SETUP.md).

## How to Play

1. **Grant Permissions** - Allow the game to access your webcam
2. **Position Yourself** - Stand or sit in front of your camera with both hands visible
3. **Wait for Countdown** - The game will count down from 3
4. **Start Juggling** - Move your hands to catch the falling stars with the hand zones
5. **Survive Longer** - New stars appear every 15 seconds to increase difficulty
6. **Game Over** - The game ends when any star falls below the screen

### Controls
- **Move Hands** - Control hand position to position the blue hand zones
- **Catch Stars** - Keep stars bouncing within the hand detection zones
- **Fast Movements** - Quick hand movements are fully supported!

## Project Structure

```
Hand Juggle Chaos/
├── index.html           # Main HTML file with game layout
├── game.js             # Core game logic and rendering
├── handTracking.js     # Hand detection using MediaPipe
├── style.css           # Styling and animations
├── favicon.svg         # Browser tab icon
├── README.md           # This file
├── SETUP.md            # Detailed setup guide
├── TROUBLESHOOTING.md  # Common issues and solutions
└── ARCHITECTURE.md     # Technical documentation
```

## Technical Details

### Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **ML/AI**: TensorFlow.js, MediaPipe Hands
- **APIs**: getUserMedia (Webcam access), Canvas API
- **Architecture**: Vanilla JavaScript, no external frameworks

### Key Components

**game.js**
- Game loop and physics simulation
- Ball/star movement and collision detection
- Score management and UI updates
- Hand-ball interaction logic

**handTracking.js**
- Webcam initialization and access
- MediaPipe Hands model loading
- Real-time hand detection
- Hand position processing and filtering

**index.html & style.css**
- Game UI and styling
- Loading screens and overlays
- Responsive canvas setup

For technical architecture details, see [ARCHITECTURE.md](ARCHITECTURE.md).

## Troubleshooting

### Camera Not Working
- Check browser permissions for camera access
- Ensure camera is not in use by another application
- Try a different browser
- See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for more solutions

### Hands Not Detected
- Ensure you're in a well-lit area
- Keep hands fully visible in the camera frame
- Make sure hands are not obscured
- The game works best with both hands in frame

### Performance Issues
- Close other browser tabs to free up resources
- Reduce browser hardware acceleration if needed
- Check that your internet connection is stable
- See [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed fixes

### WebGL Warnings in Console
These are normal informational messages from TensorFlow.js and do not affect gameplay.

## Browser Compatibility

| Browser | Status | Notes |
|---------|--------|-------|
| Chrome | ✅ Supported | Best performance |
| Firefox | ✅ Supported | Good performance |
| Edge | ✅ Supported | Good performance |
| Safari | ✅ Supported | Works on macOS/iOS |
| Opera | ✅ Supported | Good performance |

## Network Requirements

The game requires internet connection for initial load to fetch:
- MediaPipe Hands model (~40MB)
- TensorFlow.js library (~2MB)
- Google Fonts (~100KB)

After initial load, the game runs locally in your browser.

## Performance Tips

1. **Clear Browser Cache** - Periodically clear cache to ensure latest versions
2. **Close Background Apps** - Free up system resources
3. **Good Lighting** - Better lighting = better hand detection
4. **Optimal Camera Position** - Place camera at eye level, 1-2 feet away
5. **Clear Hand View** - Avoid wearing very dark clothing that blends with background

## Known Limitations

- Requires continuous internet for loading external libraries
- Hand detection works best with visible hands in good lighting
- Game requires browser permissions for camera access
- Performance depends on device capabilities and network speed

## Future Improvements

- [ ] Offline mode (cache models locally)
- [ ] Mobile app version
- [ ] Multiplayer support
- [ ] Different game modes and difficulty levels
- [ ] Sound effects and music
- [ ] Gesture-based controls (peace sign, thumbs up, etc.)

## License

This project is open source and available for personal and educational use.

## Credits

- **Hand Detection** - [MediaPipe](https://mediapipe.dev/)
- **Machine Learning** - [TensorFlow.js](https://www.tensorflow.org/js)
- **Fonts** - [Google Fonts](https://fonts.google.com/)

## Support

For issues, questions, or suggestions:
1. Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for common problems
2. Review [SETUP.md](SETUP.md) for setup issues
3. See [ARCHITECTURE.md](ARCHITECTURE.md) for technical details

---

**Have fun juggling! 🎉**
