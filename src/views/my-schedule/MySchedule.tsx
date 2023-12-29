import { Calendar, Layout, TabPane, Tabs, Typography } from '@douyinfe/semi-ui';
import myScheduleStyle from './my-schedule.module.scss';
import { initializationPastScheduleContent, initializationUpcomingScheduleContent, useMenteeDataListStore, useMentorDataListStore, useRoleTypeStore } from '@/store/my-schedule/myScheduleStore';
import UpcomingScheduleCard from '@/views/my-schedule/parts/UpcomingScheduleCard';
import PastScheduleCard from './parts/PastScheduleCard';
import cn from 'classnames';
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react';
import dayjs from '@/utils/dayjs';


const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const {
    myScheduleTabs,
} = myScheduleStyle;

const MySchedule = () => {
    const { renderRole } = useRoleTypeStore();
    const mentorDataList = useMentorDataListStore(store => ({ ...store }));
    const menteeDataList = useMenteeDataListStore(store => ({ ...store }));


    const [ activeKey, setActiveKey ] = useState<string>('MySchedule-Upcoming');

    // const [ events, setEvents ] = useState<any[]>([]);

    useEffect(() => {
        activeKey === 'MySchedule-Upcoming'
            ? initializationUpcomingScheduleContent()
            : initializationPastScheduleContent();
        // if (activeKey === 'MySchedule-Upcoming') {
        //     setEvents([{
        //         key: `${1}-${2}`,
        //         start: new Date(Date.now() - 7200000),
        //         end: new Date(Date.now() - 3600000),
        //         children: <div style={dailyEventStyle}>{123456}</div>,
        //     }]);
        // } else {
        //     setEvents([{
        //         key: `${3}-${4}`,
        //         start: new Date(Date.now() + 3600000),
        //         end: new Date(Date.now() + 7200000),
        //         children: <div style={dailyEventStyle}>{789012}</div>,
        //     }]);
        // }
    }, [activeKey]);


    const actualRenderTabPineElementsMap = {
        upcoming: () => ({
            mentor: Object.values(mentorDataList).map(
                ({ mentorID }, index: number) =>
                    <UpcomingScheduleCard key={`upcoming-${mentorID}-${index}`} id={mentorID} />,
            ),
            mentee: Object.values(menteeDataList).map(
                ({ menteeID }, index: number) =>
                    <UpcomingScheduleCard key={`upcoming-${menteeID}-${index}`} id={menteeID} />,
            ),
        }[renderRole]),

        past: () => ({
            mentor: Object.values(useMentorDataListStore.getState()).map(
                ({ mentorID }, index: number) =>
                    <PastScheduleCard key={`past-${mentorID}-${index}`} id={mentorID} />,
            ),
            mentee: Object.values(useMenteeDataListStore.getState()).map(
                ({ menteeID }, index: number) =>
                    <PastScheduleCard key={`past-${menteeID}-${index}`} id={menteeID} />,
            ),
        }[renderRole]),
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


    const actualEventsByRoleMap = {
        mentor: () => Object.values(mentorDataList).map(
            ({ name, mentorID, startDate, endDate }, index) => ({
                key: `${name}-${mentorID}-${index}-${Date.now()}`,
                start: new Date(startDate),
                end: new Date(endDate),
                children: <div style={dailyEventStyle}>{`${name} ${dayjs(startDate).format('lll')} ~ ${dayjs(endDate).format('lll')}`}</div>,
            }),
        ),
        mentee: () => Object.values(menteeDataList).map(
            ({ name, menteeID, startDate, endDate }, index) => ({
                key: `${name}-${menteeID}-${index}-${Date.now()}`,
                start: new Date(startDate),
                end: new Date(endDate),
                children: <div style={dailyEventStyle}>{`${name} ${dayjs(startDate).format('lll')} ~ ${dayjs(endDate).format('lll')}`}</div>,
            }),
        ),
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
                            // lazyRender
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
                            style={{ width: 500 }}
                            range={[ new Date(2023, 11, 23), new Date(2024, 0, 2) ]}
                            events={actualEventsByRoleMap[renderRole]()}
                        />
                    </Sider>
                </Layout>
            </Content>
        </Layout>
    );
};

export default MySchedule;