export class VideoChunk {
  public id: number;
  public data: string; // Stores raw video data for this chunk

  constructor(id: number, data: string) {
    this.id = id;
    this.data = data;
  }
}