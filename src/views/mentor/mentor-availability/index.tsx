import React, { useEffect, useState } from 'react';
import { Typography, Space, Spin, Skeleton, Tabs, TabPane, Button } from '@douyinfe/semi-ui';
import { getEntitySelfPage } from '@/api/models/generalEntity';
import TableList from '@/components/tableList';
import { useNavigate } from 'react-router-dom';
import MentorAvailabilityDetails from '@/views/mentor/mentor-current-availability';
const MentorAvailability = () => {
    const { Text } = Typography;
    const [loading, setLoading] = useState(true);
    const [showAvailability, setShowAvailability] = useState(false);

    const getMentorAvailabilityPageConst = (page = 1) => {
        return getEntitySelfPage('Availability')({
            'page': page,
            'limit': 10,
            // 'filter.mentorId': '$in:$currentUserId'
        }).send().then((res) => {
            console.log("Fetched Data: ", res.data); 
            return res;
        });
    };
    const navigate = useNavigate();  // 使用 navigate 而不是 navigator

    const handleButtonClick = () => {
       
        navigate('/mentor/availability/create')    
    };
    const [getMentorAvailabilityPage, setGetMentorAvailabilityPage] = useState(() => getMentorAvailabilityPageConst);

    const [fieldConfigsAvailability, setFieldConfigsAvailability] = useState([
        {
            key: 'start',
            type: 'select',
            subType: 'datetime-local',
            fieldName: 'Start Date',
            required: true,
        },
        {
            key: 'end',
            type: 'select',
            subType: 'datetime-local',
            fieldName: 'End Date',
            required: true,
        },
        {
            key: 'timezone',
            type: 'select',
            subType: 'text',
            fieldName: 'Timezone',
            required: true,
        },
    ]);

    const placeholder = (
        <Space className='w-100' vertical align='center'>
            <Spin size='large' />
        </Space>
    );

    useEffect(() => {
        setLoading(true);
        getMentorAvailabilityPageConst().then((res) => {
            console.log("Mentor Availability Data:", res);
            setLoading(false);
        }).catch(() => {
            setLoading(false); // Ensure loading state is reset even if there's an error
        });
    }, []);

    const toggleAvailability = () => {
        setShowAvailability(prev => !prev); 
    };
  

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
           
            <Space vertical className='w-100' align='start'>
                <Tabs type='line' className={'w-100'} keepDOM={false}>
                    <TabPane tab='Availability' itemKey='1'>
                    <Button onClick={handleButtonClick}>
                               Create new
                            </Button>
                        <Space vertical align='start' className='w-100'>
                          
                            <TableList
                                fieldConfigs={fieldConfigsAvailability}
                                getPage={getMentorAvailabilityPage}
                            />
                        </Space>

                       
                    </TabPane>
                </Tabs>
            </Space>
        </Skeleton>
    );
};

export default MentorAvailability;
