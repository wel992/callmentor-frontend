import React, { FC, useState, useEffect } from 'react';
import { Form } from '@douyinfe/semi-ui';
import FieldConfig from '@/models/formBuilder';
import { getEntityDisplayName } from '@/store/components/formBuilderStore';
import { getEntityPage } from '@/api/models/generalEntity';

export interface IEntityCheckboxConfig extends FieldConfig {
  field: string;
  direction?: 'horizontal' | 'vertical';
  extraFilter?: any;
}

export const EntityCheckbox: FC<IEntityCheckboxConfig> = ({
    type,
    subType,
    fieldName,
    required,
    disabled = false,
    field,
    direction = 'vertical',
    extraFilter = {},
}) => {
    const [ list, setList ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);

    const fetchOptions = async () => {
        setLoading(true);
        const result = await getEntityPage(subType as string)({
            page: 1,
            limit: 1000,
            ...extraFilter,
        }).send();
        setList(
            result.data.map(d => ({
                value: d.id,
                label: getEntityDisplayName(subType, d),
            })),
        );
        setLoading(false);
    };

    useEffect(() => {
        fetchOptions();
    }, []);

    // hard code for now
    const rules = [{ required: required, message: 'Required!' }];

    return (
        <Form.CheckboxGroup
            key={field}
            field={field}
            direction={direction}
            label={fieldName}
            rules={rules}
            disabled={disabled}
        >
            {list.map(option => (
                <Form.Checkbox
                    key={option.value}
                    value={option.value}
                >
                    {option.label}
                </Form.Checkbox>
            ))}
        </Form.CheckboxGroup>
    );
};
