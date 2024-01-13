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

export const getEntitySelf = (entityType: string, id: number) =>
    $createGet<undefined, any>(`/general/self/${entityType}/${id}`);

export const getEntitySelfPage = (entityType: string) =>
    $createGet<any, any>(`/general/self/${entityType}`);

export const createEntitySelf = (entityType: string) =>
    $createPost<any, any>(`/general/self/${entityType}`);

export const updateEntitySelf = (entityType: string) =>
    $createPut<any, any>(`/general/self/${entityType}`);

export const deleteEntitySelf = (entityType: string, id: number) =>
    $createDelete<any, any>(`/general/self/${entityType}/${id}`);
