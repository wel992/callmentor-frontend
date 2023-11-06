import {
    $createGet,
    $createPost,
    $createPut,
    $createDelete,
} from '@/api/config';

export interface IResColumnMetadata {
  key: string;
  type: string;
  subType?: string;
  fieldName: string;
  required: boolean;
  disabled?: boolean;
}

export interface IResEntityConfig {
  reportableColumns?: string[];
  noneditableColumns?: string[];
}

export interface IResEntityMetadata {
  columnMetadata: IResColumnMetadata[];
  entityConfig: IResEntityConfig;
}

export const getEntityMetadata = (entityType: string) =>
    $createGet<undefined, IResEntityMetadata>(
        `/formBuilder/metadata/${entityType}`,
    );

export const getEntity = (entityType: string, id: number) =>
    $createGet<undefined, IResEntityMetadata>(
        `/formBuilder/general/${entityType}/${id}`,
    );

export const createEntity = (entityType: string) =>
    $createPost<any, any>(`/formBuilder/general/${entityType}`);

export const updateEntity = (entityType: string) =>
    $createPut<any, any>(`/formBuilder/general/${entityType}`);

export const deleteEntity = (entityType: string, id: number) =>
    $createDelete<any, any>(`/formBuilder/general/${entityType}/${id}`);
