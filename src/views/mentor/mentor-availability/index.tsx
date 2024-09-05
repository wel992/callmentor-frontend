import { useState } from 'react';
import { Space, Tabs, TabPane, Button, Toast } from '@douyinfe/semi-ui';
import { deleteEntitySelf, getEntitySelfPage } from '@/api/models/generalEntity';
import TableList from '@/components/tableList';
import { useNavigate } from 'react-router-dom';

const MentorAvailability = () => {
    const getMentorAvailabilityPageConst = (page = 1) => {
        return getEntitySelfPage('Availability')({
            page: page,
            limit: 10,
            // 'filter.mentorId': '$in:$currentUserId'
        }).send().then((res) => {
            // console.log('Fetched Data: ', res.data);
            return res;
        });
    };
    const navigate = useNavigate(); // 使用 navigate 而不是 navigator

    const [ getMentorAvailabilityPage, setGetMentorAvailabilityPage ] = useState(() => getMentorAvailabilityPageConst);
    const [ fieldConfigsAvailability, setFieldConfigsAvailability ] = useState([
        {
            key: 'start',
            type: 'timepicker',
            fieldName: 'Start',
            required: true,
        },
        {
            key: 'end',
            type: 'timepicker',
            fieldName: 'End',
            required: true,
        },
        {
            key: 'daysOfWeek',
            type: 'multiselect',
            subType: 'DayofWeek',
            fieldName: 'Days of Week',
            direction: 'horizontal',
            required: true,
        },
        {
            key: 'servicesAccepted',
            type: 'multiselect',
            subType: 'Service',
            fieldName: 'Services',
            required: true,
        },
    ]);
    const [ tableKey, setTableKey ] = useState(0);

    const deleteFunc = (id: number) => {
        return deleteEntitySelf('Availability', id)()
            .send()
            .then(() => {
                Toast.success('Deleted Successfully!');
                setTableKey(tableKey + 1);
            });
    };

    return (

        <Space vertical className='w-100' align='start'>
            <Tabs type='line' className={'w-100'} keepDOM={false}>
                <TabPane tab='Availability' itemKey='1'>
                    <br />
                    <br />
                    <Space vertical align='start' className='w-100'>
                        <TableList
                            key={tableKey}
                            fieldConfigs={fieldConfigsAvailability}
                            getPage={getMentorAvailabilityPage}
                            createFunc={() => navigate('/mentor/availability/-1')}
                            editFunc={id => navigate(`/mentor/availability/${id}`)}
                            deleteFunc={deleteFunc}
                        />
                    </Space>


                </TabPane>
            </Tabs>
        </Space>
    );
};

export default MentorAvailability;
