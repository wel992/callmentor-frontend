import { getEntitySelfPage } from '@/api/models/generalEntity';
import { Banner, Button, Card, Col, Radio, RadioGroup, Row, Space, Typography } from '@douyinfe/semi-ui';
import { useCallback, useEffect, useState } from 'react';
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
import { Meeting } from '@/models/meeting';
import { debounce } from 'lodash-es';
import useWrappedCalendarStore from '@/store/components/wrappedCalendarStore';

const MySchedule = () => {
    const navigate = useNavigate();
    const { Title, Text } = Typography;
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { tab, meetings, events, getPage,
        calendarLoading, meetingSelectedId,
    } = useMyScheduleStore();
    const { start, end } = useWrappedCalendarStore();
    const [ scrollParentRef, setScrollParentRef ] = useState<HTMLElement | undefined>(undefined);

    const meetingsToEvents = (meetings) => {
        const timeStamp = new Date().getTime();
        return meetings.map(m => ({
            key: `${m.id.toString()}-${timeStamp}`,
            start: new Date(m.start),
            end: new Date(m.end),
            children: <Button
                theme='solid'
                className={`w-100 h-100 ${meetingSelectedId === m.id ? 'bg-color-dark-primary' : 'bg-color-primary'}`}
            />,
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
    }, [tab]);

    const fetchMeetingsForCalendar = (start, end) => {
        console.log(start, end);
        useMyScheduleStore.setState((state) => {
            state.calendarLoading = true;
        });
        getEntitySelfPage('Meeting')({
            'page': 1,
            'limit': 1000,
            'filter.start': `$btw:${start},${end}`,
        }).send().then((result) => {
            useMyScheduleStore.setState((state) => {
                state.meetings = result.data as Meeting[];
                state.calendarLoading = false;
            });
        });
    };
    const debounceFetchMeetingsForCalendar = useCallback(debounce(fetchMeetingsForCalendar, 1000), []);

    useEffect(() => {
        debounceFetchMeetingsForCalendar(start, end);
    }, [ start, end ]);

    useEffect(() => {
        useMyScheduleStore.setState((state) => {
            state.events = meetingsToEvents(meetings);
        });
    }, [ meetings, meetingSelectedId ]);

    const upcomingOrPastSelect = (e) => {
        console.log(e);
        useMyScheduleStore.setState((state) => {
            state.tab = e?.target?.value || 'Upcoming';
        });
    };

    const meetingSelectOrUnselect = (id) => {
        useMyScheduleStore.setState((state) => {
            state.meetingSelectedId = id === meetingSelectedId ? -1 : id;
        });
    };

    const renderMeeting = (meeting) => {
        return (
            <div
                className='w-100'
                onClick={() => meetingSelectOrUnselect(meeting.id)}
            >
                <Card
                    shadows='hover'
                    className={meetingSelectedId === meeting.id ? 'w-100 border-color-primary' : 'w-100'}
                >
                    <Space vertical align='start' className='w-100'>
                        {currentUser && currentUser.menteeId ? (
                            <MentorCard {...mentorToMentorCardData(meeting.mentor, true)} />
                        ) : undefined}
                        {currentUser && currentUser.mentorId ? (
                            <MenteeCard {...menteeToMenteeCardData(meeting.mentee, true)} />
                        ) : undefined}
                        <MeetingCard meeting={meeting} />
                        <Row gutter={[ 12, 12 ]} className='w-100'>
                            {meeting.meetingStatus?.name === 'Upcoming' ? (
                                <Col xs={24} sm={8} md={24} lg={8} xxl={6}>
                                    <Button
                                        size='large'
                                        theme='solid'
                                        block
                                        onClick={() => window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/zoom-meeting/${meeting.id}`, '_blank')}
                                    >
                                        Join Meeting
                                    </Button>
                                </Col>
                            ) : undefined }

                            {meeting.meetingStatus?.name === 'Cancelled' ? undefined : (
                                <Col xs={24} sm={8} md={24} lg={8} xxl={6}>
                                    <Button
                                        size='large'
                                        theme='solid'
                                        block
                                        onClick={() => window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/preparation/${meeting.id}`, '_blank')}
                                    >
                                        {meeting.meetingStatus?.name === 'Upcoming' ? 'Prepare Meeting' : 'View Record'}
                                    </Button>
                                </Col>
                            ) }
                            <Col xs={24} sm={8} md={24} lg={8} xxl={6}>
                                <Button
                                    size='large'
                                    theme='light'
                                    block
                                    onClick={() => window.open(`/#${currentUser?.mentorId ? '/mentor' : ''}/meeting-details/${meeting.id}`, '_blank')}
                                >
                                    {meeting.meetingStatus?.name === 'Upcoming' ? 'View & Edit Booking' : 'View Bill'}
                                </Button>
                            </Col>
                        </Row>
                    </Space>
                </Card>
            </div>
        );
    };

    return currentUser && currentUser.id > 0 ? (
        <Space vertical align='start' className='w-100'>
            <Title heading={3}>My Schedule</Title>
            <Row gutter={[ 12, 12 ]} className='w-100'>
                <Col sm={24} md={12} >
                    <div style={{ textAlign: 'center' }}>
                        <RadioGroup type='pureCard' value={tab} onChange={upcomingOrPastSelect}>
                            <Radio value={'Upcoming'}>Upcoming</Radio>
                            <Radio value={'Past'}>Past</Radio>
                        </RadioGroup>
                    </div>

                    <br />
                    <div
                        style={{ height: '90vh', overflow: 'auto' }}
                        ref={ref => setScrollParentRef(ref || undefined)}
                    >
                        <InfiniteScrollList
                            getPage={getPage}
                            renderItem={renderMeeting}
                            scrollParentRef={scrollParentRef}
                        />
                    </div>
                </Col>
                <Col sm={24} md={12}>
                    <WrappedCalendar
                        defaultMode='week'
                        events={events}
                        loading={calendarLoading}
                    />
                </Col>
            </Row>
        </Space>
    ) : (
        <Banner
            closeIcon={null}
            type='info'
            description='Please login first!'
        />
    );
};

export default MySchedule;