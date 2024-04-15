import React, { FC, useState, useEffect } from 'react';
import { Form } from '@douyinfe/semi-ui';
import { debounce } from 'lodash-es';
import FieldConfig, { IEntitySelectConfig } from '@/models/formBuilder';
import { getEntityDisplayName } from '@/store/components/formBuilderStore';
import { getEntityPage } from '@/api/models/generalEntity';

export const EntitySelect: FC<IEntitySelectConfig> = ({
    type,
    subType,
    fieldName,
    extraText = '',
    required,
    disabled = false,
    multiple = false,
    field,
    valueField = 'id',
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
                value: type === 'autocomplete' ? getEntityDisplayName(subType, d) : d[valueField],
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

    return type === 'autocomplete' ? (
        <Form.AutoComplete
            key={field}
            className='w-100'
            field={field}
            label={fieldName}
            disabled={disabled}
            onSearch={debounce(handleSearch, 1000)}
            data={list}
            loading={loading}
            emptyContent='No Results'
            rules={rules}
            extraText={extraText}
        />
    ) : (
        <Form.Select
            key={field}
            className='w-100'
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
            extraText={extraText}
        />
    );
};
