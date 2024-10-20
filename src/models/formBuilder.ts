export default interface FieldConfig {
  key: string;
  type: string;
  subType?: string;
  fieldName: React.ReactNode | string;
  extraText?: string;
  required: boolean;
  disabled?: boolean;
  extraRules?: Array<{ validator: (rule, value) => boolean; message: string }>;
  condition?: (currentValues: any) => boolean;
}

export interface IInputNumberConfig extends FieldConfig {
  formatter?: ((value: any) => any);
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
}

export interface ITimePickerConfig extends FieldConfig {
  hourStep?: number;
  minuteStep?: number;
  secondStep?: number;
}

export interface IRangeConfig extends FieldConfig {
  marks?: any;
  tipFormatter?: ((value: any) => any);
  minValue: number;
  maxValue: number;
  step?: number;
}

export interface IEntityCheckboxConfig extends FieldConfig {
  field: string;
  direction?: 'horizontal' | 'vertical';
  extraFilter?: any;
  showOptional?: boolean;
}

export interface IEntitySelectConfig extends FieldConfig {
  multiple?: boolean;
  field: string;
  extraFilter?: any;
  valueField?: string;
  initEntity?: any;
  max?: number;
  showOptional?: boolean;
}

export interface IFileConfig extends FieldConfig {
  accept?: string;
  maxSize?: number;
  isPrivate?: boolean;
}

export interface ICustomSelectConfig extends FieldConfig {
  options: Array<{ label: string; value: string }>;
  direction?: 'horizontal' | 'vertical';
}
