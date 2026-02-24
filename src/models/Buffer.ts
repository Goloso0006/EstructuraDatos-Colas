// models/Buffer.ts
import { VideoChunk } from './VideoChunk';

export class Buffer {
  private buffer: VideoChunk[] = [];
  private bufferSize: number;

  constructor(bufferSize: number) {
    this.bufferSize = bufferSize;
  }

  enqueue(chunk: VideoChunk): void {
    // Adds a new chunk to the queue.
    if (this.buffer.length >= this.bufferSize) {
      // Removes the oldest chunk when the buffer is full.
      this.buffer.shift();
    }
    this.buffer.push(chunk);
  }

  dequeue(): VideoChunk | undefined {
    // Method that removes from the queue and returns the first chunk.
    return this.buffer.shift();
  }

  isEmpty(): boolean {
    // Checks whether the queue is empty.
    return this.buffer.length === 0;
  }

  size(): number {
    // Returns the current number of chunks in the queue.
    return this.buffer.length;
  }

  peek(): VideoChunk | undefined {
    // Returns the first chunk without removing it from the queue.
    return this.buffer[0];
  }
}