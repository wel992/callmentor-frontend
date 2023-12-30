import {
    $createGet,
    $createPost,
} from '@/api/config';

export const getFileById = (id: number) => $createGet<undefined, any>(`/file/${id}`);