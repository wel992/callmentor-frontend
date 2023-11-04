import { $createGet, $createPost } from '@/api/config';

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
