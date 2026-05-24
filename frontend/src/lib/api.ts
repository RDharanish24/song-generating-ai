import axios from 'axios';
import type { GenerateSongRequest, Song } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_URL,
});

export async function generateSong(data: GenerateSongRequest): Promise<Song> {
  const response = await apiClient.post('/api/generate', data);
  return response.data;
}

export async function getSongById(id: string): Promise<Song> {
  const response = await apiClient.get(`/api/songs/${id}`);
  return response.data;
}

export async function pollSongStatus(id: string): Promise<Song> {
  const response = await apiClient.get(`/api/songs/${id}/status`);
  return response.data;
}
