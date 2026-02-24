import { VideoPlayer } from './models/VideoPlayer';
import { VideoChunk } from './models/VideoChunk';

// Creates a video player with a queue capacity of 3 chunks.
const videoPlayer = new VideoPlayer(3);

// Simulates incoming video chunks and enqueues them.
for (let i = 1; i <= 5; i++) {
  const chunk = new VideoChunk(i, `Parte del video ${i}`);
  videoPlayer.enqueuePart(chunk);
}

// Starts playback.
videoPlayer.play();

// Pauses playback after a simulated delay.
setTimeout(() => {
  videoPlayer.pause();
}, 5000);