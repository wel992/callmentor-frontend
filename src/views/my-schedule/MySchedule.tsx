import { Calendar, Layout, TabPane, Tabs, Typography } from '@douyinfe/semi-ui';
import myScheduleStyle from './my-schedule.module.scss';
import { useMenteeDataListStore, useMentorDataListStore, useRoleTypeStore } from '@/store/my-schedule/myScheduleStore';
import UpcomingScheduleCard from '@/views/my-schedule/parts/UpcomingScheduleCard';
import PastScheduleCard from './parts/PastScheduleCard';
import cn from 'classnames';


const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const {
    myScheduleTabs,
} = myScheduleStyle;

const MySchedule = () => {
    const { renderRole } = useRoleTypeStore();

    const actualRenderTabPineElementsMap = {
        upcoming: () => ({
            mentor: Object.values(useMentorDataListStore.getState()).map(
                ({ mentorID }, index: number) =>
                    <UpcomingScheduleCard key={`upcoming-${mentorID}-${index}`} id={mentorID} />),
            mentee: Object.values(useMenteeDataListStore.getState()).map(
                ({ menteeID }, index: number) =>
                    <UpcomingScheduleCard key={`upcoming-${menteeID}-${index}`} id={menteeID} />),
        }[renderRole]),

        past: () => ({
            mentor: Object.values(useMentorDataListStore.getState()).map(
                ({ mentorID }, index: number) =>
                    <PastScheduleCard key={`past-${mentorID}-${index}`} id={mentorID} />),
            mentee: Object.values(useMenteeDataListStore.getState()).map(
                ({ menteeID }, index: number) =>
                    <PastScheduleCard key={`past-${menteeID}-${index}`} id={menteeID} />),
        }[renderRole]),
    };

    return (
        <Layout style={{ maxWidth: 1440, padding: 40, margin: '0 auto' }}>
            <Header>
                <Title heading={2}>My Schedule</Title>
            </Header>
            <Content style={{ paddingTop: 20 }}>
                <Layout>
                    <Content>
                        <Tabs
                            type='line'
                            className={cn(myScheduleTabs)}
                            keepDOM={false}
                            contentStyle={{
                                maxHeight: 'calc(100vh - 260px)',
                                overflowY: 'auto',
                            }}
                            // onChange={(activeKey) => {}}
                        >
                            <TabPane tab='Upcoming' itemKey='MySchedule-Upcoming'>
                                <div style={{ display: 'flex', flexDirection: 'column', rowGap: 10 }}>
                                    {actualRenderTabPineElementsMap['upcoming']()}
                                </div>
                            </TabPane>
                            <TabPane tab='Past' itemKey='MySchedule-Past'>
                                <div style={{ display: 'flex', flexDirection: 'column', rowGap: 10 }}>
                                    {actualRenderTabPineElementsMap['past']()}
                                </div>
                            </TabPane>
                        </Tabs>
                    </Content>
                    <Sider style={{ marginLeft: 20 }}>
                        <Calendar mode='month' style={{ width: 500 }} />
                    </Sider>
                </Layout>
            </Content>
        </Layout>
    );
};

export default MySchedule;