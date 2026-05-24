export interface GenerateSongRequest {
  recipientName: string;
  occasion: string;
  mood: string;
}

export interface Song {
  id: string;
  title: string;
  recipientName: string;
  occasion: string;
  mood: string;
  lyrics: string;
  audioUrl: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
}
