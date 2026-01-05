# Architecture & Technical Documentation - Hand Juggle Chaos

Understanding how the Hand Juggle Chaos game works under the hood.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture Diagram](#architecture-diagram)
3. [File Structure](#file-structure)
4. [Core Components](#core-components)
5. [Data Flow](#data-flow)
6. [Game Physics](#game-physics)
7. [Hand Detection System](#hand-detection-system)
8. [Collision Detection](#collision-detection)
9. [Performance Considerations](#performance-considerations)
10. [Future Enhancements](#future-enhancements)

## Project Overview

Hand Juggle Chaos is a browser-based gesture game that combines:
- **Real-time hand detection** using MediaPipe AI
- **Physics simulation** for interactive ball bouncing
- **Canvas-based rendering** for smooth graphics
- **Web-based deployment** for easy access

The game runs entirely in the browser with no backend server needed (only for serving static files).

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser Environment                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐         ┌────────────────┐              │
│  │ index.html   │         │  style.css     │              │
│  │ (UI Layout)  │         │  (Styling)     │              │
│  └──────────────┘         └────────────────┘              │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                    game.js                           │ │
│  │  ┌─────────────────────────────────────────────┐    │ │
│  │  │ Game Loop (requestAnimationFrame)          │    │ │
│  │  │  • updateBalls() - Physics                 │    │ │
│  │  │  • checkCollisions() - Hand/ball interaction│    │ │
│  │  │  • render() - Canvas drawing               │    │ │
│  │  │  • updateScore() - Score tracking          │    │ │
│  │  └─────────────────────────────────────────────┘    │ │
│  │                                                       │ │
│  │  Game State Management                              │ │
│  │  • balls array - Star objects                       │ │
│  │  • hands array - Hand positions                     │ │
│  │  • score tracking - Time and high score             │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                handTracking.js                       │ │
│  │  ┌─────────────────────────────────────────────┐    │ │
│  │  │ Hand Detection Loop (async)                 │    │ │
│  │  │  • detectHands() - MediaPipe inference     │    │ │
│  │  │  • Hand filtering - Duplicate removal      │    │ │
│  │  │  • Position transformation - Canvas coords │    │ │
│  │  └─────────────────────────────────────────────┘    │ │
│  │                                                       │ │
│  │  Webcam Interface                                   │ │
│  │  • getUserMedia() - Camera access                  │ │
│  │  • Video element - Feed source                     │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │        External Libraries (CDN)                      │ │
│  │  • TensorFlow.js                                     │ │
│  │  • MediaPipe Hands Model                            │ │
│  │  • Google Fonts                                     │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐
│  HTML5 Canvas    │
│  (Rendering)     │
└──────────────────┘

┌──────────────────┐
│  Webcam Feed     │
│  (Input)         │
└──────────────────┘
```

## File Structure

### index.html (61 lines)
- HTML document structure
- Canvas element for game rendering
- Video element (hidden) for webcam feed
- UI overlays and score display
- Script references to game libraries
- External font and favicon links

**Key Elements**:
- `<canvas id="gameCanvas">` - Main game rendering surface
- `<video id="webcam">` - Webcam input (hidden)
- `<div id="overlay">` - Start button and game over screens
- `<div id="loadingOverlay">` - Loading indicator

### style.css
- Responsive design styling
- Canvas and container layout
- Overlay styling (start screen, game over)
- Hand zone visual styling
- Loading animation CSS
- Font loading and colors

### game.js (~370 lines)
Main game logic and state management.

**Key Functions**:
```javascript
// Initialization
initBalls()           // Create initial stars
addNewBall()          // Add star during game
startGame()           // Initialize game state
endGame()             // Handle game over

// Game Loop
gameLoop()            // Main update/render cycle
updateBalls()         // Apply gravity and movement
checkCollisions()     // Handle hand-ball interaction
checkGameOver()       // Detect loss condition
render()              // Draw game elements
updateScore()         // Update time score

// Utilities
drawStar()            // Render star shape
```

**Game State Structure**:
```javascript
gameState = {
  balls: [],            // Array of ball objects
  hands: [],            // Array of hand positions
  score: 0,             // Current game time in seconds
  highScore: 0,         // Best time (localStorage)
  gameOver: false,      // Game active flag
  startTime: null,      // Timestamp when game started
  countdown: 3,         // Countdown display
  isCountingDown: true, // Countdown active flag
  lastBallTime: null    // Timestamp of last star spawn
}
```

**Ball Object Structure**:
```javascript
{
  x: number,            // X position on canvas
  y: number,            // Y position on canvas
  vx: number,           // Horizontal velocity
  vy: number,           // Vertical velocity
  radius: number,       // Star size
  color: string         // CSS color (random hsl)
}
```

### handTracking.js (~130 lines)
Hand detection and position tracking.

**Key Functions**:
```javascript
setupHandTracking()    // Initialize MediaPipe + camera
startDetection()       // Begin hand detection loop
stopDetection()        // End detection loop
detectHands()          // Main detection function
```

**Hand Tracking State**:
```javascript
detector              // MediaPipe hand detector instance
video                 // HTML5 video element
isDetecting           // Detection loop active flag
lastDetectedHands     // Previous frame hand positions
framesSinceLastHand   // Frame counter for hand history
```

**Hand Object Structure**:
```javascript
{
  x: number,           // X position (mirrored)
  y: number            // Y position
}
```

## Core Components

### 1. Game Loop (game.js)

Runs ~60 times per second using `requestAnimationFrame`:

```
Start Game
    ↓
Countdown (3-2-1)
    ↓
While not game over:
    ├─ updateBalls() → Apply gravity, collision with walls
    ├─ checkCollisions() → Hand-ball interactions
    ├─ updateScore() → Increment timer
    ├─ Add new balls every 15 seconds
    ├─ Check if any ball fell (game over condition)
    └─ render() → Draw everything
    ↓
Game Over
    └─ Save high score to localStorage
```

### 2. Hand Detection (handTracking.js)

Runs in parallel (~30 FPS) independent of game loop:

```
Initialize:
    ├─ Request camera permission
    ├─ Load MediaPipe Hands model
    └─ Create hand detector instance
    
Detection Loop:
    ├─ Get webcam frame
    ├─ Run inference (AI detection)
    ├─ Extract hand keypoints
    ├─ Calculate palm center position
    ├─ Filter duplicates (hands too close)
    ├─ Use hand history for stability
    ├─ Call callback with hand positions
    └─ Schedule next detection
```

### 3. Collision Detection (game.js)

For each ball and hand pair:
```
Calculate distance from ball center to hand center
If distance < ball.radius + hand.radius:
    ├─ Bounce ball upward
    ├─ Add horizontal velocity
    ├─ Reposition ball to prevent overlap
    └─ No change to hand position
```

## Data Flow

### Initial Load
```
Browser loads index.html
    ↓
JS libraries load (TensorFlow, MediaPipe)
    ↓
setupHandTracking() called
    ↓
Request camera permission
    ↓
Load MediaPipe model from CDN
    ↓
detectHands() starts in background
```

### Game Running
```
User clicks "Start Game"
    ↓
Initialize game state (balls, score, etc.)
    ↓
Game loop begins
    ↓
Game Loop (60 FPS)           Hand Detection (30 FPS)
├─ Read hand positions  ←    ← Update hand positions
├─ Update ball physics
├─ Detect collisions
├─ Render canvas
└─ Loop

Meanwhile, hand detection independently:
    ├─ Gets webcam frame
    ├─ Runs MediaPipe inference
    ├─ Sends positions to callback
    └─ Loop
```

### Game Over
```
Any ball falls below screen
    ↓
Game loop ends
    ↓
Calculate final score
    ↓
Compare to high score
    ↓
Save high score to localStorage
    ↓
Show game over screen
    ↓
Wait for user to click "Play Again"
```

## Game Physics

### Gravity System

Balls fall with constant acceleration:
```javascript
ball.vy += config.gravity;      // ~0.2 px/frame²
ball.y += ball.vy;              // Update position
```

This creates realistic falling motion.

### Bouncing

When ball hits a surface:
```javascript
// Bottom bounce (hand zone)
if (distanceToHand < ballRadius + handRadius) {
    ball.vy = config.bounceVelocity;  // ~-8 px/frame
}

// Top bounce (ceiling)
if (ball.y - ball.radius < 0) {
    ball.vy *= -1;  // Reverse direction
}

// Wall bounces (left/right)
if (ball.x < ballRadius || ball.x > canvasWidth - ballRadius) {
    ball.vx *= -1;  // Reverse horizontal direction
}
```

### Velocity Transfer

When hand hits ball, it gains horizontal momentum:
```javascript
dx = ball.x - hand.x;           // Direction vector
ball.vx += dx * 0.1;            // Transfer momentum
```

This allows skilled players to control ball direction.

## Hand Detection System

### MediaPipe Hands

Uses TensorFlow.js + MediaPipe Hands model:

```
Webcam frame (640x480)
    ↓
[MediaPipe Hands Model]
    ↓
21 hand keypoints per hand
(palm, fingers, knuckles, etc.)
    ↓
Extract palm position (average of key points)
    ↓
Transform to canvas coordinates
    ↓
Filter duplicates
    ↓
Use history for stability
    ↓
Return hand positions to game
```

### Duplicate Filtering

Two hands detected at distance < 150 pixels = likely the same hand:
```javascript
hands.forEach((hand) => {
    isDuplicate = false;
    for (filtered in filteredHands) {
        distance = distance(hand, filtered);
        if (distance < 150) {
            isDuplicate = true;
        }
    }
    if (!isDuplicate) {
        filteredHands.push(hand);
    }
})
```

### Hand History Tracking

Maintains previous hand positions for up to 3 frames:
- If detection momentarily fails during fast movement, uses last known position
- Prevents sudden hand disappearance
- Smooths jittery detection

```javascript
if (hands detected this frame) {
    lastDetectedHands = newHands;
    framesSinceLastHand = [0, 0];
} else if (framesSinceLastHand < 3) {
    use lastDetectedHands;
    framesSinceLastHand++;
} else {
    no hands detected;
}
```

### Coordinate System

Webcam frame is mirrored (mirror effect like a mirror):
```javascript
canvasX = 640 - webcamX;  // Flip horizontal
canvasY = webcamY;         // Keep vertical
```

This creates intuitive control (move hand right → hand circle moves right).

## Collision Detection

### Ball-Wall Collisions

Simple boundary checking:
```javascript
// Left/right walls
if (ball.x < radius || ball.x > canvasWidth - radius) {
    ball.vx *= -1;  // Bounce
    clamp(ball.x);  // Prevent overlap
}

// Top wall
if (ball.y < radius) {
    ball.vy *= -1;  // Bounce
}

// Bottom (game over)
if (ball.y > canvasHeight) {
    gameOver = true;
}
```

### Ball-Hand Collisions

Distance-based circle collision:
```javascript
dx = ball.x - hand.x;
dy = ball.y - hand.y;
distance = sqrt(dx² + dy²);

if (distance < ball.radius + hand.radius) {
    // Collision detected
    ball.vy = bounceVelocity;           // Bounce up
    ball.vx += (dx * 0.1);              // Momentum
    
    // Reposition to prevent overlap
    angle = atan2(dy, dx);
    ball.x = hand.x + cos(angle) * (ball.radius + hand.radius);
    ball.y = hand.y + sin(angle) * (ball.radius + hand.radius);
}
```

This is checked every frame for all ball-hand pairs: O(n*m) complexity.

## Performance Considerations

### Optimization Strategies

1. **Parallel Processing**:
   - Hand detection runs separately from game loop
   - Independent timing (30 FPS for hands, 60 FPS for game)
   - No blocking operations

2. **Efficient Rendering**:
   - Canvas cleared and redrawn each frame
   - Minimal DOM manipulation
   - WebGL acceleration available

3. **Resource Management**:
   - Models loaded once on startup
   - Video stream reused for all frames
   - No memory leaks (objects properly cleaned up)

4. **Collision Detection**:
   - O(n*m) algorithm (acceptable for small n,m)
   - Each frame checks ~3 balls × 2 hands = 6 checks
   - Could optimize with spatial partitioning if needed

### Performance Metrics

- **Game Loop**: 60 FPS target (16.67ms per frame)
- **Hand Detection**: 30 FPS (33ms per detection)
- **Model Inference**: 20-50ms depending on hardware
- **Rendering**: <10ms for typical frame
- **Memory**: ~150-200MB (mostly models)

### Browser Compatibility

- **Chrome 70+**: Best performance
- **Firefox 60+**: Good performance
- **Edge 15+**: Good performance
- **Safari 12+**: Good performance

## Future Enhancements

### Potential Features

1. **Offline Support**:
   - Cache models locally
   - Service workers for offline play
   - Eliminate CDN dependency

2. **Enhanced Gameplay**:
   - Multiple game modes (time limit, target stars, etc.)
   - Difficulty levels with adjustable spawn rates
   - Power-ups and special effects
   - Sound effects and music

3. **Social Features**:
   - Leaderboard (local storage or server)
   - Score sharing
   - Replay system

4. **Mobile Support**:
   - Touch controls as fallback
   - Optimized UI for phones
   - Native app version

5. **Graphics Improvements**:
   - Particle effects
   - Trail effects on balls
   - Animated hand detection indicators
   - Background themes

6. **AI Features**:
   - Gesture recognition (peace sign, thumbs up, etc.)
   - Hand gesture commands
   - AI coaching/tips

### Technical Improvements

1. **Code Organization**:
   - Modularize with ES6 modules
   - Separate concerns better
   - Add unit tests

2. **Browser APIs**:
   - Service Workers for offline
   - IndexedDB for scores
   - WebWorkers for detection

3. **Performance**:
   - Spatial partitioning for collisions
   - Object pooling for balls
   - Rendering optimization with dirty rects

4. **Testing**:
   - Unit tests for physics
   - Integration tests for hand tracking
   - E2E tests with mock camera

## Debugging

### Console Debugging

Enable logging:
```javascript
// In handTracking.js
console.log(`Detected ${hands.length} hands, after filtering: ${finalHands.length}`);
```

Check performance:
```javascript
console.time('handDetection');
detectHands();
console.timeEnd('handDetection');
```

### Browser DevTools

1. **Open DevTools**: F12 or Cmd+Option+I
2. **Console Tab**: View logs and errors
3. **Debugger Tab**: Set breakpoints
4. **Network Tab**: Check external resource loading
5. **Performance Tab**: Profile frame rate and timing

### Common Debug Scenarios

**Hand detection not working**:
- Check `lastDetectedHands` variable
- Log `hands` array from MediaPipe
- Verify camera is returning frames

**Collision not happening**:
- Log `dx`, `dy`, `distance` values
- Check collision threshold
- Verify ball and hand positions match

**Performance issues**:
- Check frame time in Performance tab
- Profile with DevTools
- Check if detection is blocking game loop

---

**For more information, see [README.md](README.md), [SETUP.md](SETUP.md), and [TROUBLESHOOTING.md](TROUBLESHOOTING.md).**
