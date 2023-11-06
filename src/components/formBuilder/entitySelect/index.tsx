import React, { FC, useState, useEffect } from 'react';
import { Form } from '@douyinfe/semi-ui';
import { debounce } from 'lodash-es';

import IFieldConfig from '@/components/formBuilder/IFieldConfig';

interface IEntitySelectConfig extends IFieldConfig {
  multiple?: boolean;
  field: string;
}

const EntitySelect: FC<IEntitySelectConfig> = ({
    key,
    type,
    subType,
    fieldName,
    required,
    disabled = false,
    multiple = false,
    field,
}) => {
    const [ list, setList ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);

    const handleSearch = async (inputValue) => {
        setLoading(true);
        if (!inputValue) inputValue = '';
        const result: any[] = [];
        setList(
            result.map(d => ({
                value: d.id,
                label: d.name || d.userName || d.title,
            })),
        );
        setLoading(false);
    };

    // hard code for now
    const rules = [{ required: required, message: 'Required!' }];

    return (
        <Form.Select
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

export default EntitySelect;
