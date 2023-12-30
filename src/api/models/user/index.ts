import { $createPost } from '@/api/config';

export interface ResData {
  avatar: string;
  favourites: number;
  imageId: string;
  likes: number;
  nickname: string;
  title: string;
}

export const listHotPostDTOs = $createPost<{ id: number }, ResData[]>(
    '/api/v1.0.0/post/cityyy',
);
