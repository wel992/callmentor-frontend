import { Calendar, Layout, TabPane, Tabs, Typography } from '@douyinfe/semi-ui';
import myScheduleStyle from './my-schedule.module.scss';
import { initializationPastScheduleContent, initializationUpcomingScheduleContent, setRenderRole, setRoleID, useMenteeDataListStore, useMentorDataListStore, useRoleInfoStore } from '@/store/my-schedule/myScheduleStore';
import UpcomingScheduleCard from '@/views/my-schedule/parts/UpcomingScheduleCard';
import PastScheduleCard from './parts/PastScheduleCard';
import cn from 'classnames';
import { CSSProperties, useEffect, useState } from 'react';
import dayjs from '@/utils/dayjs';
import useCurrentUserStore from '@/store/currentUserStore';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const {
    myScheduleTabs,
} = myScheduleStyle;

const MySchedule = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { renderRoleForNow } = useRoleInfoStore();
    const mentorDataList = useMentorDataListStore();
    const menteeDataList = useMenteeDataListStore();

    const [ activeKey, setActiveKey ] = useState<string>('MySchedule-Upcoming');

    const initialization = activeKey === 'MySchedule-Upcoming'
        ? initializationUpcomingScheduleContent
        : initializationPastScheduleContent;
    useEffect(() => {
        initialization();
    }, [activeKey]);

    useEffect(() => {
        setRoleID(currentUser?.mentorId?.toString() || currentUser?.menteeId?.toString() || '');
        setRenderRole(currentUser?.mentorId ? 'mentee' : 'mentor');
        initialization();
    }, [currentUser]);


    const actualRenderTabPineElementsMap = {
        upcoming: () => ({
            mentor: Object.values(menteeDataList).map(
                ({ menteeID }, index: number) =>
                    <UpcomingScheduleCard key={`upcoming-${menteeID}-${index}`} id={menteeID} />,
            ),
            mentee: Object.values(mentorDataList).map(
                ({ mentorID }, index: number) =>
                    <UpcomingScheduleCard key={`upcoming-${mentorID}-${index}`} id={mentorID} />,
            ),
        }[renderRoleForNow]),

        past: () => ({
            mentor: Object.values(menteeDataList).map(
                ({ menteeID }, index: number) =>
                    <PastScheduleCard key={`past-${menteeID}-${index}`} id={menteeID} />,
            ),
            mentee: Object.values(mentorDataList).map(
                ({ mentorID }, index: number) =>
                    <PastScheduleCard key={`past-${mentorID}-${index}`} id={mentorID} />,
            ),
        }[renderRoleForNow]),
    };


    const dailyEventStyle = {
        borderRadius: '3px',
        boxSizing: 'border-box',
        border: 'var(--semi-color-primary) 1px solid',
        padding: '10px',
        backgroundColor: 'var(--semi-color-primary-light-default)',
        height: '100%',
        overflow: 'hidden',
        fontSize: '12px',
    } as CSSProperties;

    const actualCalendarEventsByRoleMap = {
        mentor: () => Object.values(menteeDataList).map(
            ({ name, menteeID, startDate, endDate }, index) => ({
                key: `${name}-${menteeID}-${index}-${Date.now()}`,
                start: new Date(startDate),
                end: new Date(endDate),
                children: <div style={dailyEventStyle}>{`${name} ${dayjs(startDate).format('lll')} ~ ${dayjs(endDate).format('lll')}`}</div>,
            }),
        ),
        mentee: () => Object.values(mentorDataList).map(
            ({ name, mentorID, startDate, endDate }, index) => ({
                key: `${name}-${mentorID}-${index}-${Date.now()}`,
                start: new Date(startDate),
                end: new Date(endDate),
                children: <div style={dailyEventStyle}>{`${name} ${dayjs(startDate).format('lll')} ~ ${dayjs(endDate).format('lll')}`}</div>,
            }),
        ),
    };
    const newEvents = actualCalendarEventsByRoleMap[renderRoleForNow]();
    const minMaxRange = [
        newEvents.length === 0
            ? new Date(Date.now() - 1000 * 86400)
            : dayjs(Math.min(...newEvents.map(({ start }) => dayjs(start).valueOf())) - 1000 * 86400).toDate(),
        newEvents.length === 0
            ? new Date(Date.now() + 1000 * 86400)
            : dayjs(Math.max(...newEvents.map(({ end }) => dayjs(end).valueOf())) + 1000 * 86400).toDate(),
    ];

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
                            lazyRender
                            contentStyle={{
                                maxHeight: 'calc(100vh - 260px)',
                                overflowY: 'auto',
                            }}
                            activeKey={activeKey}
                            onChange={activeKey => setActiveKey(activeKey)}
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
                        <Calendar
                            showCurrTime={false}
                            mode='range'
                            style={{ minWidth: 500 }}
                            range={minMaxRange}
                            events={newEvents}
                        />
                    </Sider>
                </Layout>
            </Content>
        </Layout>
    );
};

export default MySchedule;