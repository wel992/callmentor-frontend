import { TypeOf, z } from 'zod';

import { $createPost, APIReturn } from '@/api';
import { useRequest } from 'alova';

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

export const listPostsByCityID = $createPost<
  { id: string },
  listPostsByCityIDType
>('/api/v1.0.0/post/city');

export const listHotPostDTOs = $createPost<undefined, listHotPostsIDType>(
    '/api/v1.0.0/post/hot',
);

type aaa = (data: {
  id: string;
}) => Promise<{ favourites?: number; nickname?: string }>;
export const getHotCity: aaa = async (data) => {
    const {
        data: { favourites, nickname },
    } = await listPostsByCityID(data).send();
    return { favourites, nickname };
};

export const getHotCity1: (data: { id: string }) => {
  favourites: string;
  nickname: string;
} = ({ id }) => {
    const { data, loading } = useRequest(listPostsByCityID({ id }));
    return {};
};
