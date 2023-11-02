export default interface IFieldConfig {
  key: string;
  type: string;
  subType?: string;
  fieldName: string;
  required: boolean;
  disabled?: boolean;
}
