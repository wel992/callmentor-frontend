import {
    $createGet,
    $createPost,
    $createPut,
    $createDelete,
} from '@/api/config';

import { EntityMetadata } from '@/models/generalEntity';

export interface EntityPage {
  page: number;
  limit: number;
  search: string;
}

export const getEntityMetadata = (entityType: string) =>
    $createGet<undefined, EntityMetadata>(`/formBuilder/metadata/${entityType}`);

export const getEntity = (entityType: string, id: number) =>
    $createGet<undefined, any>(`/formBuilder/general/${entityType}/${id}`);

export const getEntityPage = (entityType: string) =>
    $createGet<EntityPage, any>(`/formBuilder/general/${entityType}`);

export const createEntity = (entityType: string) =>
    $createPost<any, any>(`/formBuilder/general/${entityType}`);

export const updateEntity = (entityType: string) =>
    $createPut<any, any>(`/formBuilder/general/${entityType}`);

export const deleteEntity = (entityType: string, id: number) =>
    $createDelete<any, any>(`/formBuilder/general/${entityType}/${id}`);
