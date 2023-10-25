import { TypeOf, z } from 'zod';

export const listPostsIDResSchema = z
    .object({
        avatar: z.string(),
        favourites: z.number(),
        imageId: z.string(),
        likes: z.number(),
        nickname: z.string(),
        title: z.string(),
    })
    .partial();

export type listPostsByCityIDType = TypeOf<typeof listPostsIDResSchema>;
export type listHotPostsIDType = TypeOf<typeof listPostsIDResSchema>;
