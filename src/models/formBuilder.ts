export default interface FieldConfig {
  key: string;
  type: string;
  subType?: string;
  fieldName: string;
  required: boolean;
  disabled?: boolean;
}
