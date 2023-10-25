import { TypeOf, z } from 'zod';

import { $fetchPost } from '@/api';

const listPostsIDResSchema = z
    .object({
        avatar: z.string(),
        favourites: z.number(),
        imageId: z.string(),
        likes: z.number(),
        nickname: z.string(),
        title: z.string(),
    })
    .partial();

type listPostsByCityIDType = TypeOf<typeof listPostsIDResSchema>;
type listHotPostsIDType = TypeOf<typeof listPostsIDResSchema>;

export const listPostsByCityID = $fetchPost<any, listPostsByCityIDType>('/api/v1.0.0/post/city');
export const listHotPostDTOs = () => $fetchPost<any, listHotPostsIDType>('/api/v1.0.0/post/hot');
