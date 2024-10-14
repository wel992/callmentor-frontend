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
    extraFilter,
    initEntity,
    max = undefined,
    showOptional = true,
}) => {
    const [ list, setList ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);

    const generateList = async (inputValue) => {
        setLoading(true);
        const result = await getEntityPage(subType as string)({
            page: 1,
            limit: 100,
            search: inputValue,
            ...(extraFilter || {}),
        }).send();
        const options = result.data;
        const fieldValue = initEntity ? initEntity[field] : null;
        // console.log('fieldValue', initEntity, field, fieldValue);
        if (fieldValue && type !== 'autocomplete') {
            let initValueStr = '';
            if (multiple) {
                initValueStr = fieldValue.filter(v => !options.find(o => o.id === v.id)).map(v => v.id).join(',');
            } else {
                initValueStr = options.find(o => o.id === fieldValue) ? '' : fieldValue;
            }
            // console.log('initValueStr', field, multiple, fieldValue, initValueStr);
            if (initValueStr) {
                const resultForInit = await getEntityPage(subType as string)({
                    'page': 1,
                    'limit': 100,
                    'filter.id': `$in:${initValueStr}`,
                }).send();
                options.push(...resultForInit.data);
            }
        }
        setList(
            options.map(d => ({
                value: type === 'autocomplete' ? getEntityDisplayName(subType, d) : d[valueField],
                label: getEntityDisplayName(subType, d),
            })),
        );
        setLoading(false);
    };

    const handleSearch = (inputValue) => {
        if (!inputValue) return;
        generateList(inputValue);
    };

    useEffect(() => {
        if (type !== 'autocomplete') generateList('');
        // console.log(initEntity, extraFilter);
    }, [initEntity]);

    // hard code for now
    const rules = [{ required: required, message: 'Required!' }];

    switch (type) {
    case 'autocomplete':
        return (
            <Form.AutoComplete
                key={field}
                className='w-100'
                field={field}
                label={{ text: fieldName, optional: showOptional && !required, required: false }}
                disabled={disabled}
                onSearch={debounce(handleSearch, 1000)}
                data={list}
                loading={loading}
                rules={rules}
                extraText={extraText}
                placeholder='Type to search...'
            />
        );
    case 'radio':
        return (
            <Form.RadioGroup
                key={field}
                type='card'
                className='w-100'
                field={field}
                label={{ text: fieldName, optional: showOptional && !required, required: false }}
                disabled={disabled}
                options={list}
                rules={rules}
                extraText={extraText}
            />
        );
    default:
        return (
            <Form.Select
                key={field}
                className='w-100'
                field={field}
                label={{ text: fieldName, optional: showOptional && !required, required: false }}
                multiple={multiple}
                disabled={disabled}
                placeholder='Type to search...'
                filter
                remote
                onSearch={debounce(handleSearch, 1000)}
                optionList={list}
                loading={loading}
                emptyContent='No Results'
                rules={rules}
                extraText={extraText}
                max={max}
            />
        );
    }
};
