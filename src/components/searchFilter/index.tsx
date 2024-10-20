import FormBuilder from '@/components/formBuilder';
import { useNavigate, useSearchParams } from 'react-router-dom';
import useSearchFilterStore, { filterVisibleChange, setUrlSearchParams } from '@/store/components/searchFilterStore';
import { useState } from 'react';
import { SideSheet } from '@douyinfe/semi-ui';

const SearchFilter = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { filterParams, filterVisible } = useSearchFilterStore();
    const [searchFilterMetadata] = useState([
        {
            key: 'serviceType',
            type: 'checkbox',
            subType: 'ServiceType',
            fieldName: 'Service Type',
            required: false,
        },
        {
            key: 'location',
            type: 'multiselect',
            subType: 'Location',
            fieldName: 'Location',
            required: false,
        },
        {
            key: 'expertise',
            type: 'multiselect',
            subType: 'Expertise',
            fieldName: 'Expertise',
            required: false,
        },
        // {
        //     key: 'company',
        //     type: 'multiselect',
        //     subType: 'Company',
        //     fieldName: 'Company',
        //     valueField: 'name',
        //     required: false,
        // },
        {
            key: 'price',
            type: 'range',
            fieldName: 'Price',
            required: false,
            marks: { 5: '$0', 95: '$500' },
            tipFormatter: v => (`$${(v * 5).toLocaleString()}`),
            min: 0,
            max: 500,
            step: 10,
        },
    ]);

    const handleChange = (values) => {
        if (values.serviceType) {
            values.serviceType = values.serviceType.map(st => st.id);
        }
        setUrlSearchParams(navigate, searchParams, undefined, values);
        filterVisibleChange();
    };

    return (
        <SideSheet title='Filter' visible={filterVisible} onCancel={filterVisibleChange} keepDOM>
            <FormBuilder
                fieldConfigs={searchFilterMetadata}
                initEntity={filterParams}
                handleSubmit={handleChange}
                saving={false}
                saveButtonText='Apply'
                showOptional={false}
            />
        </SideSheet>

    );
};

export default SearchFilter;