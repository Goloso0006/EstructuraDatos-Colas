// models/VideoPlayer.ts
import { Buffer } from './Buffer';
import { VideoChunk } from './VideoChunk';

export class VideoPlayer {
  private buffer: Buffer;
  private isPlaying: boolean = false;

  constructor(bufferSize: number) {
    this.buffer = new Buffer(bufferSize);
  }

  enqueuePart(chunk: VideoChunk): void {
    // Adds a chunk to the playback queue.
    this.buffer.enqueue(chunk);
  }

  play(): void {
    // Starts playback and processes chunks in queue order.
    this.isPlaying = true;
    console.log("Reproducción iniciada.");

    while (!this.buffer.isEmpty()) {
      const chunk = this.buffer.dequeue();
      if (chunk) {
        this.reproduceChunk(chunk);
      }
    }
  }

  private reproduceChunk(chunk: VideoChunk): void {
    // Simulates rendering/playing a single video chunk.
    console.log(`Reproduciendo fragmento ${chunk.id}: ${chunk.data}`);
    // Simulates playback delay for each chunk.
    setTimeout(() => {
      console.log(`Fragmento ${chunk.id} reproducido.`);
    }, 1000);
  }

  pause(): void {
    // Pauses playback state.
    this.isPlaying = false;
    console.log("Reproducción pausada.");
  }
}