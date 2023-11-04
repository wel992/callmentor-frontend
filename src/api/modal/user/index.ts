import { $createPost } from '@/api/config';

export interface ResData {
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

export interface ResPost {
  data: ResData[];
}

export const listHotPostDTOs = $createPost<{ id: number }, ResPost>(
    '/api/v1.0.0/post/city',
);
