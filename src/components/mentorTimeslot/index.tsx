import { useCallback, useEffect, useState } from 'react';
import { Button, Toast, Modal, Space, Dropdown, Popconfirm, Typography } from '@douyinfe/semi-ui';
import { timeslotFormMetadata } from '@/components/mentorTimeslot/mentorTimeslot.form';
import FormBuilder from '@/components/formBuilder';
import { getEntityPage } from '@/api/models/generalEntity';
import { addTimeRange, updateTimeRange, removeTimeRange, checkIfHasResumeRewrite, batchDeleteTimeRange } from '@/api/models/service';
import WrappedCalendar from '@/components/wrappedCalendar';
import { CombinedTimeslot, Timeslot } from '@/models/timeslot';
import useWrappedCalendarStore from '@/store/components/wrappedCalendarStore';
import { debounce } from 'lodash-es';
import { combineTimeslots, useMentorTimeslotStore } from '@/store/components/mentorTimeslotStore';
import moment from 'moment';
import { clearTimeslotFormMetadata } from '@/components/mentorTimeslot/clearTimeslot.form';
import { IconCalendarClock, IconDelete } from '@douyinfe/semi-icons';
import MentorAvailability from '@/components/mentorTimeslot/mentor-availability';

const MentorTimeslot = ({
    mentorId,
    serviceId = -1,
    editable = true,
    openDefault = false,
    defaultServices = [] as number[],
    from = 'service',
}) => {
    const { Text } = Typography;
    const [ timeslots, setTimeslots ] = useState<Timeslot[]>([]);
    const [ events, setEvents ] = useState<any[]>([]);
    const [ timeslotsLoading, setTimeslotsLoading ] = useState<boolean>(false);
    const [ combinedTimeslotSelectd, setCombinedTimeslotSelectd ] = useState<CombinedTimeslot & { date: Date } | undefined>(undefined);
    const [ ifNewCombinedTimeslot, setIfNewCombinedTimeslot ] = useState(false);
    const [ timeslotModalVisible, setTimeslotModalVisible ] = useState<boolean>(false);
    const [ availabilityModalVisible, setAvailabilityModalVisible ] = useState<boolean>(false);
    const [ clearModalVisible, setClearModalVisible ] = useState<boolean>(false);
    const [ clearEntity, setClearEntity ] = useState<any>(undefined);
    const [ saving, setSaving ] = useState<boolean>(false);
    const [ deleting, setDeleting ] = useState<boolean>(false);
    const [ clearing, setClearing ] = useState<boolean>(false);
    const { start, end } = useWrappedCalendarStore();
    const { okToClose } = useMentorTimeslotStore();

    // console.log(events);

    const timeslotsToEvents = (timeslots) => {
        const combinedTimeslots = combineTimeslots(timeslots);
        const timeStamp = new Date().getTime();
        return combinedTimeslots.map((t, index) => ({
            key: `${index.toString()}-${timeStamp}`,
            start: t.start,
            end: t.end,
            children: <Button
                theme='solid'
                className='w-100 h-100 round-border'
                style={{ border: '3px solid white', backgroundColor: 'rgba(var(--semi-indigo-5), 0.15)' }}
                onClick={() => selectCombinedTimeslot(t, false)}
            />,
        }));
    };

    const fetchTimeslots = (mentorId, serviceId, start, end) => {
        // console.log(start, end);
        setTimeslotsLoading(true);
        const params = {
            'page': 1,
            'limit': 1500,
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.start': `$btw:${start},${end}`,
            'filter.isAvailable': true,
        };
        if (serviceId > 0) {
            params['filter.servicesAccepted.id'] = `$eq:${serviceId}`;
        }
        getEntityPage('Timeslot')(params).send().then((result) => {
            setTimeslots(result.data as Timeslot[]);
            setTimeslotsLoading(false);
        });
    };
    const debounceFetchTimeslots = useCallback(debounce(fetchTimeslots, 1000), []);

    useEffect(() => {
        if (mentorId) {
            debounceFetchTimeslots(mentorId, serviceId, start, end);
        }
    }, [ mentorId, serviceId, start, end ]);

    useEffect(() => {
        setEvents(timeslotsToEvents(timeslots));
    }, [timeslots]);

    useEffect(() => {
        if (openDefault) {
            const date = moment().add(2, 'd').startOf('day').hour(12).toDate();
            calendarClick(null, date, {
                recurring: 'weekly',
                repeatDays: [ 1, 2, 3, 4, 5 ],
                endDate: moment(date).add(1, 'M').toDate(),
            });
        }
    }, []);

    const selectCombinedTimeslot = (combinedTimeslot, ifNew) => {
        setIfNewCombinedTimeslot(ifNew);
        // console.log(combinedTimeslot);
        setCombinedTimeslotSelectd({
            ...combinedTimeslot,
            date: combinedTimeslot.start,
        });
        if (editable) openOrCloseModal(true);
    };

    const openOrCloseModal = (visible) => {
        setTimeslotModalVisible(visible);
    };

    const calendarClick = (e, date, defaultValues = { recurring: 'no-repeat' } as any) => {
        if (editable) {
            const startAllow = moment().add(36, 'h');
            if (moment(date).isBefore(startAllow)) {
                Toast.error('Cannot add timeslot before 2 days later!');
                return;
            }
            const combinedTimeslot = {
                ...defaultValues,
                start: date,
                servicesAccepted: defaultServices,
            };
            selectCombinedTimeslot(combinedTimeslot, true);
        }
    };

    const checkConflict = (start, end) => {
        const startMoment = moment(start);
        const endMoment = moment(end);
        return timeslots.some((t) => {
            return (moment(t.start).isSameOrAfter(startMoment) && moment(t.start).isBefore(endMoment));
        });
    };

    const handleSubmit = (values) => {
        const dates = [] as Date[];
        if (values.recurring === 'weekly') {
            const startDate = moment(values.date).startOf('day');
            const endDate = moment(values.endDate).add(1, 'd').startOf('day');
            if (startDate.isSameOrAfter(endDate)) {
                Toast.error('End date must be later than start date!');
                return;
            }
            if (endDate.diff(startDate, 'days') > 32) {
                Toast.error('Recurring timeslot cannot last more than 1 month!');
                return;
            }
            while (startDate.isBefore(endDate)) {
                if (values.repeatDays.includes(startDate.day())) {
                    dates.push(startDate.toDate());
                }
                startDate.add(1, 'd');
            }
        } else {
            dates.push(values.date);
        }

        const times = [] as { start: Date; end: Date }[];

        for (const date of dates) {
            times.push({
                start: moment(date).set('hour', values.start.getHours()).set('minute', values.start.getMinutes()).toDate(),
                end: moment(date).set('hour', values.end.getHours()).set('minute', values.end.getMinutes()).toDate(),
            });
        }

        values.times = times;

        // presave
        values.mentorId = mentorId;
        values.start.setFullYear(
            values.date.getFullYear(),
            values.date.getMonth(),
            values.date.getDate(),
        );
        values.end.setFullYear(
            values.date.getFullYear(),
            values.date.getMonth(),
            values.date.getDate(),
        );

        // console.log(values);

        // validation

        if (moment(values.start).isSameOrAfter(values.end)) {
            Toast.error('End time must be later than start time!');
            return;
        }

        if (ifNewCombinedTimeslot && checkConflict(values.start, values.end)) {
            Toast.error('Conflict with existing timeslot!');
            return;
        }

        setSaving(true);

        const saveMethod = ifNewCombinedTimeslot ? addTimeRange : updateTimeRange;
        saveMethod(values).send().then((_) => {
            checkIfHasResumeRewrite({ services: values.servicesAccepted.map(s => s.id) }).send().then((result) => {
                if (result.ifHasResumeRewrite) {
                    Toast.warning({
                        content: 'Please ensure you have at least two slots for the Resume Rewrite and enough time to write the resume.',
                        duration: 10,
                    });
                }
                setSaving(false);
                setTimeslotModalVisible(false);
                Toast.success('Timeslot Saved Successfully!');
                fetchTimeslots(mentorId, serviceId, start, end);
            });
        }).catch((error) => {
            setSaving(false);
        });
    };

    const removeTimeslot = () => {
        setDeleting(true);
        removeTimeRange(combinedTimeslotSelectd).send().then((_) => {
            setDeleting(false);
            setTimeslotModalVisible(false);
            Toast.success('Timeslot Removed Successfully!');
            fetchTimeslots(mentorId, serviceId, start, end);
        });
    };

    const afterPublish = () => {
        setAvailabilityModalVisible(false);
        fetchTimeslots(mentorId, serviceId, start, end);
    };

    const clearTimeslots = (values) => {
        const clearStart = moment(values.start).startOf('day');
        const clearEnd = moment(values.end).endOf('day');
        if (clearStart.isSameOrAfter(clearEnd)) {
            Toast.error('Please ensure the end date is not earlier than the start date.');
            return;
        }
        setClearing(true);
        batchDeleteTimeRange({
            start: clearStart.toDate(),
            end: clearEnd.toDate(),
        }).send().then((_) => {
            setClearModalVisible(false);
            Toast.success('Timeslots Cleared Successfully!');
            fetchTimeslots(mentorId, serviceId, start, end);
        }).finally(() => {
            setClearing(false);
        });
    };

    const clearCurrentWeek = () => {
        return new Promise<void>((resolve, reject) => {
            batchDeleteTimeRange({
                start: moment(start).toDate(),
                end: moment(end).toDate(),
            }).send().then((_) => {
                Toast.success('Timeslots Cleared Successfully!');
                fetchTimeslots(mentorId, serviceId, start, end);
            }).finally(() => {
                resolve();
            });
        });
    };

    const closeAvailabilityModal = () => {
        if (okToClose) {
            setAvailabilityModalVisible(false);
            return;
        }
        Modal.confirm({
            title: 'Not Published Yet',
            content: (
                <Space vertical align='start'>
                    <Text>
                        Are you sure you want to leave without publishing your changes?
                    </Text>
                </Space>
            ),
            onOk: () => setAvailabilityModalVisible(false),
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };


    return (
        <Space vertical align='start' className='w-100'>
            {from === 'service' && (
                <Space className='w-100' style={{ justifyContent: 'end' }}>
                    <Button
                        onClick={() => setAvailabilityModalVisible(true)}
                        icon={<IconCalendarClock />}
                        type='primary'
                        theme='solid'
                    >
                        Availability
                    </Button>
                    <Dropdown
                        render={
                            <Dropdown.Menu>
                                <Popconfirm
                                    title='Are you sure to remove all the timeslots in this week?'
                                    content='This action cannot be undone. '
                                    onConfirm={clearCurrentWeek}
                                    zIndex={10000}
                                >
                                    <Dropdown.Item>Clear Current Week</Dropdown.Item>
                                </Popconfirm>
                                {/* <Dropdown.Item
                                    onClick={clearCurrentWeek}
                                >
                                    Clear Current Week
                                </Dropdown.Item> */}
                                <Dropdown.Item
                                    onClick={() => setClearModalVisible(true)}
                                >
                                    Clear from Range
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        }
                    >
                        <Button icon={<IconDelete />}>Clear Timeslots</Button>
                    </Dropdown>
                </Space>
            )}
            <WrappedCalendar
                defaultMode='week'
                onClick={calendarClick}
                events={events}
                loading={timeslotsLoading}
            />
            <Modal
                title={from === 'review' ? 'Add Your First Timeslot' : 'Timeslot'}
                fullScreen
                visible={timeslotModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal(false)}
            >
                <div className='content-container' style={{ height: '78vh', overflow: 'auto' }}>
                    <Space
                        vertical
                        className='w-100'
                        align='start'

                    >
                        <FormBuilder
                            fieldConfigs={timeslotFormMetadata(mentorId, ifNewCombinedTimeslot, from)}
                            initEntity={combinedTimeslotSelectd}
                            handleSubmit={values => handleSubmit(values)}
                            saving={saving}
                            disabled={deleting}
                        />
                        {!ifNewCombinedTimeslot && (
                            <Button
                                type='primary'
                                loading={deleting}
                                disabled={saving}
                                onClick={removeTimeslot}
                            >
                            Delete
                            </Button>
                        )}
                    </Space>
                </div>
            </Modal>
            <Modal
                visible={availabilityModalVisible}
                title={'Availability'}
                fullScreen
                footer={<></>}
                onCancel={closeAvailabilityModal}
            >
                <div style={{ height: '78vh', overflow: 'auto' }}>
                    <MentorAvailability afterPublish={afterPublish} />
                </div>
            </Modal>
            <Modal
                visible={clearModalVisible}
                title={'Clear Timeslots'}
                footer={<></>}
                onCancel={() => setClearModalVisible(false)}
            >
                <FormBuilder
                    fieldConfigs={clearTimeslotFormMetadata}
                    initEntity={clearEntity}
                    handleSubmit={values => clearTimeslots(values)}
                    saving={clearing}
                    saveButtonText='Clear'
                />
            </Modal>
        </Space>
    );
};

export default MentorTimeslot;