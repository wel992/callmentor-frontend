import {
    $createGet,
    $createPost,
    $createPut,
    $createDelete,
} from '@/api/config';

import { EntityMetadata } from '@/models/generalEntity';

export const getEntityMetadata = (entityType: string) =>
    $createGet<undefined, EntityMetadata>(`/general/metadata/${entityType}`);

export const getEntity = (entityType: string, id: number) =>
    $createGet<undefined, any>(`/general/${entityType}/${id}`);

export const getEntityPage = (entityType: string) =>
    $createGet<any, any>(`/general/${entityType}`);

export const createEntity = (entityType: string) =>
    $createPost<any, any>(`/general/${entityType}`);

export const updateEntity = (entityType: string) =>
    $createPut<any, any>(`/general/${entityType}`);

export const deleteEntity = (entityType: string, id: number) =>
    $createDelete<any, any>(`/general/${entityType}/${id}`);
