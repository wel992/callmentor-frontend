export interface ColumnMetadata {
  key: string;
  type: string;
  subType?: string;
  fieldName: string;
  required: boolean;
  disabled?: boolean;
}

export interface EntityConfig {
  reportableColumns?: string[];
  noneditableColumns?: string[];
}

export interface EntityMetadata {
  columnMetadata: ColumnMetadata[];
  entityConfig: EntityConfig;
}
