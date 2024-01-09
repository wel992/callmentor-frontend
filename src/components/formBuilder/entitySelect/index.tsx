import React, { FC, useState, useEffect } from 'react';
import { Form } from '@douyinfe/semi-ui';
import { debounce } from 'lodash-es';
import FieldConfig from '@/models/formBuilder';
import { getEntityDisplayName } from '@/store/components/formBuilderStore';
import { getEntityPage } from '@/api/models/generalEntity';

export interface IEntitySelectConfig extends FieldConfig {
  multiple?: boolean;
  field: string;
  extraFilter?: any;
}

export const EntitySelect: FC<IEntitySelectConfig> = ({
    type,
    subType,
    fieldName,
    required,
    disabled = false,
    multiple = false,
    field,
    extraFilter = {},
}) => {
    const [ list, setList ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);

    const handleSearch = async (inputValue) => {
        setLoading(true);
        if (!inputValue) inputValue = '';
        const result = await getEntityPage(subType as string)({
            page: 1,
            limit: 1000,
            search: inputValue,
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
        handleSearch('');
        console.log(extraFilter);
    }, []);

    // hard code for now
    const rules = [{ required: required, message: 'Required!' }];

    return (
        <Form.Select
            key={field}
            style={{ width: '100%' }}
            field={field}
            label={fieldName}
            multiple={multiple}
            disabled={disabled}
            filter
            remote
            onSearch={debounce(handleSearch, 1000)}
            optionList={list}
            loading={loading}
            emptyContent='No Results'
            rules={rules}
        />
    );
};
