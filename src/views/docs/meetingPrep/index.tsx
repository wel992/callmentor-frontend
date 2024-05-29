import MentorPrep from '@/components/docs/mentorPrep';
import MenteePrep from '@/components/docs/menteePrep';
import { Space, TabPane, Tabs } from '@douyinfe/semi-ui';

const MeetingPrep = () => {
    return (
        <div className='content-container'>
            <Tabs tabPosition='left' type='button' style={{ margin: '5% 0' }}>
                <TabPane
                    tab='Mentor'
                    itemKey='1'
                >
                    <MentorPrep />
                </TabPane>
                <TabPane
                    tab='Mentee'
                    itemKey='2'
                >
                    <MenteePrep />
                </TabPane>
            </Tabs>
            {/* <Space vertical className='w-100' align='start' spacing={24}>
                <br />
                <MentorPrep />
                <br />
                <MenteePrep />
                <br />
                <br />
            </Space> */}
        </div>
    );
};

export default MeetingPrep;