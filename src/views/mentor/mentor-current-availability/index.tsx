import React, { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormBuilder from '@/components/formBuilder';
import { createEntity } from '@/api/models/generalEntity';
import useGeneralEntityDetailsStore from '@/store/generalEntityDetailsStore';
import { Skeleton, Toast } from '@douyinfe/semi-ui';
import useCurrentUserStore from '@/store/currentUserStore';

const MentorAvailabilityDetails: FC = () => {
    const navigate = useNavigate();
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const [saving, setSaving] = useState(false);
    const { loading, fieldConfigs, initEntity } = useGeneralEntityDetailsStore();

    const customFieldConfigs = [
  
        {
            key: 'startTime',
            type: 'timepicker',
            subType: 'time',
            fieldName: 'Start Time',
            required: true,
            format: 'HH:mm', 
        },
        {
            key: 'endTime',
            type: 'timepicker',
            subType: 'time',
            fieldName: 'End Time',
            required: true,
            format: 'HH:mm',  
        },
        {
            key: 'timezone',
            type: 'input',
            subType: 'text',
            fieldName: 'Timezone',
            required: true,
        
        },
        {
            key: 'mentor',
            type: 'input',
            subType: 'text',
            fieldName: 'Mentor ID',
            required: true,
            disabled: true, 
            initValue: currentUser?.mentorId, 
        },
        {
            key: 'daysOfWeek',
            type: 'custom-checkbox',
            subType: 'DayOfWeek',
            fieldName: 'Days of Week',
             direction: 'horizontal',
            required: false,
            options: [
                { label: 'Sun', value: 0 },
                { label: 'Mon', value: 1 },
                { label: 'Tue', value: 2 },
                { label: 'Wed', value: 3 },
                { label: 'Thu', value: 4 },
                { label: 'Fri', value: 5 },
                { label: 'Sat', value: 6 },
            ],
        },
        
    ];

    useEffect(() => {
     
        useGeneralEntityDetailsStore.setState((state) => {
            state.loading = false; 
            state.initEntity = { mentor: currentUser?.mentorId }; 
        });
    }, [currentUser]);

    const handleSubmit = (values: any) => {
    
    };

    const placeholder = (
        <div>
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
            <Skeleton.Paragraph />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={loading} active>
                <FormBuilder
                
                    fieldConfigs={fieldConfigs}
                    initEntity={initEntity}
                    handleSubmit={handleSubmit}
                    saving={saving}
                />
            </Skeleton>
        </div>
    );
};

export default MentorAvailabilityDetails;
