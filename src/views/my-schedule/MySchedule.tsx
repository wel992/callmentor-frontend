import { getEntitySelfPage } from '@/api/models/generalEntity';
import { Button, Card, Col, List, Popconfirm, Radio, RadioGroup, Row, Space, Typography, Calendar } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useMyScheduleStore from '@/store/myScheduleStore';
import useCurrentUserStore from '@/store/currentUserStore';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import MenteeCard from '@/components/mentee-card/MenteeCard';
import { menteeToMenteeCardData } from '@/store/components/menteeCardStore';
import MeetingCard from '@/components/meeting-card';
import { useNavigate } from 'react-router-dom';
import InfiniteScrollList from '@/components/infiniteScrollList';
import WrappedCalendar from '@/components/wrappedCalendar';


const MySchedule = () => {
    const navigate = useNavigate();
    const { Title, Text } = Typography;
    const tab = useMyScheduleStore(state => state.tab);
    const meetings = useMyScheduleStore(state => state.meetings);
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const events = useMyScheduleStore(state => state.events);
    const getPage = useMyScheduleStore(state => state.getPage);

    const meetingsToEvents = (meetings) => {
        return meetings.map(m => ({
            key: m.id.toString(),
            start: new Date(m.start),
            end: new Date(m.end),
            children: <Button
                theme='solid'
                style={{ width: '100%', height: '100%' }}
                type='primary'
            >
                <Space vertical align='start'>
                    {/* <Text strong>
                        {currentUser && currentUser.menteeId ? (
                            `${m.mentor?.user?.firstName} ${m.mentor?.user?.lastName}`) : undefined}
                        {currentUser && currentUser.mentorId ? (
                            `${m.mentee?.user?.firstName} ${m.mentee?.user?.lastName}`) : undefined}
                    </Text> */}
                    <Text>
                        {m.service?.serviceType?.name}
                    </Text>
                </Space>
            </Button>,
        }));
    };

    useEffect(() => {
        useMyScheduleStore.setState((state) => {
            state.getPage = (page = 1) => {
                return getEntitySelfPage('Meeting')({
                    'page': page,
                    'limit': 10,
                    'filter.meetingStatus.name': tab === 'Upcoming' ? '$eq:Upcoming' : '$in:Completed,Cancelled',
                }).send();
            };
        });
        // getEntitySelfPage('Meeting')({
        //     'page': 1,
        //     'limit': 10,
        //     'filter.meetingStatus.name': tab === 'Upcoming' ? '$eq:Upcoming' : '$in:Completed,Cancelled',
        // }).send().then((result) => {
        //     console.log(result.data);
        //     useMyScheduleStore.setState((state) => {
        //         state.meetings = result.data;
        //         state.events = meetingsToEvents(result.data);
        //     });
        // });
    }, [tab]);

    // useEffect(() => {
    //     useMyScheduleStore.setState((state) => {
    //         state.events = meetingsToEvents(meetings);
    //     });
    // }, [currentUser]);

    const upcomingOrPastSelect = (e) => {
        console.log(e);
        useMyScheduleStore.setState((state) => {
            state.tab = e?.target?.value || 'Upcoming';
        });
    };

    const renderMeeting = (meeting) => {
        return (
            <Card className='w-100'>
                <Space vertical align='start' className='w-100'>
                    {currentUser && currentUser.menteeId ? (
                        <MentorCard {...mentorToMentorCardData(meeting.mentor, true)} />
                    ) : undefined}
                    {currentUser && currentUser.mentorId ? (
                        <MenteeCard {...menteeToMenteeCardData(meeting.mentee, true)} />
                    ) : undefined}
                    <MeetingCard meeting={meeting} />
                    {tab === 'Upcoming' ? (
                        <Space spacing={15}>
                            <Button
                                size='large'
                                theme='solid'
                                onClick={() => window.open(`/zoom-meeting/${meeting.id}`, '_blank')}
                            >
    Join Meeting
                            </Button>
                            <Button size='large' theme='solid'>
    Prepare Meeting
                            </Button>
                            <Button
                                size='large'
                                theme='light'
                                onClick={() => navigate(`/meeting-details/${meeting.id}`)}
                            >
    View & Edit Booking
                            </Button>
                        </Space>
                    ) : (
                        <Space spacing={15}>
                            <Button size='large' theme='solid'>
    View Record
                            </Button>
                            <Button
                                size='large'
                                theme='light'
                                onClick={() => navigate(`/meeting-details/${meeting.id}`)}
                            >
    View Bill
                            </Button>
                        </Space>
                    )}
                    <br />
                </Space>
            </Card>
        );
    };

    return (
        <Space vertical align='start' className='w-100'>
            <Title heading={3}>My Schedule</Title>
            <Row className='w-100'>
                <Col xs={24} sm={12} >
                    <div style={{ textAlign: 'center' }}>
                        <RadioGroup type='pureCard' defaultValue={'Upcoming'} onChange={upcomingOrPastSelect}>
                            <Radio value={'Upcoming'}>Upcoming</Radio>
                            <Radio value={'Past'}>Past</Radio>
                        </RadioGroup>
                    </div>

                    <br />
                    <div style={{ height: '90vh', overflow: 'auto' }}>
                        <InfiniteScrollList
                            getPage={getPage}
                            renderItem={renderMeeting}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={12}>
                    <WrappedCalendar
                        defaultMode='week'
                        events={[]}
                    />
                </Col>
            </Row>
        </Space>
    );
};

export default MySchedule;