// Hand tracking state
let detector = null;
let video = null;
let isDetecting = false;
let sendHandsCallback = null;
let lastDetectedHands = []; // Track previous hand positions for stability
let framesSinceLastHand = [0, 0]; // Track frames since we last detected each hand

/**
 * Setup hand tracking with MediaPipe Hands
 * @param {HTMLVideoElement} videoElement - Video element for webcam
 * @param {Function} sendHands - Called with hand positions [{x, y}]
 */
async function setupHandTracking(videoElement, sendHands) {
  video = videoElement;
  sendHandsCallback = sendHands;

  try {
    // Request webcam access using getUserMedia
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: 640, height: 480 },
    });

    // Connect the stream to the video element
    video.srcObject = stream;
    await video.play();

    // Load MediaPipe Hands model
    const model = window.handPoseDetection.SupportedModels.MediaPipeHands;
    const detectorConfig = {
      runtime: "mediapipe",
      solutionPath: "https://cdn.jsdelivr.net/npm/@mediapipe/hands",
      maxHands: 2,
      modelType: "full",
    };

    // Create the detector
    detector = await window.handPoseDetection.createDetector(model, detectorConfig);

    console.log("Hand tracking initialized successfully");
    return true;
  } catch (error) {
    console.error("Error setting up hand tracking:", error);
    alert(
      "Could not access webcam. Please ensure you have granted camera permissions.",
    );
    return false;
  }
}

/**
 * Start hand detection loop
 */
function startDetection() {
  if (!detector || !video) {
    console.error("Hand tracking not initialized");
    return;
  }

  isDetecting = true;
  detectHands();
}

/**
 * Stop hand detection loop
 */
function stopDetection() {
  isDetecting = false;
}

/**
 * Detect hands and call sendHandsCallback with positions
 */
async function detectHands() {
  if (!isDetecting) return;

  try {
    // Run hand detection on current video frame
    const hands = await detector.estimateHands(video);

    if (hands && hands.length > 0) {
      // Transform hand landmarks to canvas coordinates
      let handPositions = hands.map((hand) => {
        // Get palm center (average of wrist and thumb base points)
        const palmBase = [0, 5, 9, 13, 17].map((i) => hand.keypoints[i]);
        const avgX = palmBase.reduce((sum, kp) => sum + kp.x, 0) / palmBase.length;
        const avgY = palmBase.reduce((sum, kp) => sum + kp.y, 0) / palmBase.length;

        return {
          x: 640 - avgX, // Mirror x coordinate
          y: avgY,
        };
      }).sort((a, b) => a.x - b.x); // Sort by X position for consistent hand ordering

      // Filter out duplicate hands that are too close together
      // Increased threshold to 150 pixels to handle fast movements better
      const filteredHands = [];
      handPositions.forEach((hand) => {
        const isDuplicate = filteredHands.some((filtered) => {
          const dx = hand.x - filtered.x;
          const dy = hand.y - filtered.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          return distance < 150;
        });
        if (!isDuplicate) {
          filteredHands.push(hand);
        }
      });

      // Cap at 2 hands maximum
      const finalHands = filteredHands.slice(0, 2);
      
      // Update tracking state
      lastDetectedHands = finalHands;
      framesSinceLastHand = [0, 0];

      // Call sendHandsCallback with new hand positions
      if (sendHandsCallback) {
        sendHandsCallback(finalHands);
      }
    } else {
      // No hands detected
      // Keep last known positions for up to 3 frames to handle detection flickers
      framesSinceLastHand = framesSinceLastHand.map(f => f + 1);
      
      if (framesSinceLastHand[0] <= 3 || framesSinceLastHand[1] <= 3) {
        // Use last known positions if recent enough
        const recentHands = lastDetectedHands.filter((_, i) => framesSinceLastHand[i] <= 3);
        if (sendHandsCallback && recentHands.length > 0) {
          sendHandsCallback(recentHands);
        }
      } else if (sendHandsCallback) {
        // No hands detected and no recent history, pass empty array
        sendHandsCallback([]);
      }
    }

  } catch (error) {
    console.error("Error detecting hands:", error);
  }

  // Continue detection loop (~30 FPS)
  setTimeout(() => detectHands(), 33);
}

// Export functions (if using modules, otherwise they're global)
window.handTracking = {
  setupHandTracking,
  startDetection,
  stopDetection,
};
