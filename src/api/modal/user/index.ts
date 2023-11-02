import { $createPost } from '@/api/config';

export interface ResPost {
  /**
   * base64
   */
  avatar: string;
  favourites: number;
  imageId: string;
  likes: number;
  nickname: string;
  title: string;
}

export const listHotPostDTOs = $createPost<{ id: number }, ResPost[]>(
    '/api/v1.0.0/post/city',
);
