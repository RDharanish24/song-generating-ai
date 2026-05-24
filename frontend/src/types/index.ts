export interface SongFormData {
  recipientName: string;
  occasion: 'birthday' | 'anniversary' | 'apology' | 'just-because' | 'other';
  musicGenre: 'acoustic-pop' | 'lo-fi' | 'upbeat-rock' | 'r&b' | 'country';
  details: string;
}

export interface FormFieldError {
  field: keyof SongFormData;
  message: string;
}

export type LoadingStage =
  | 'idle'
  | 'writing-lyrics'
  | 'sending-to-suno'
  | 'composing-music'
  | 'done'
  | 'error';

export interface GenreOption {
  value: SongFormData['musicGenre'];
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export interface OccasionOption {
  value: SongFormData['occasion'];
  label: string;
  emoji: string;
}

export interface SongResult {
  lyrics: string;
  audioUrl: string;
  title?: string;
  imageUrl?: string;
}

export interface SunoStatusResponse {
  status: 'pending' | 'processing' | 'completed' | 'failed';
  audioUrl: string | null;
  title: string | null;
  imageUrl: string | null;
}
