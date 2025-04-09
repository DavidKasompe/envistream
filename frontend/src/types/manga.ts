export interface Manga {
  id: number;
  title: string;
  description: string;
  cover_image: string;
  rating: number;
  chapters_count: number;
  latest_chapter?: number;
  updated_at?: string;
  views?: number;
  is_new?: boolean;
  is_hot?: boolean;
}