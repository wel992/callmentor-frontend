import React, { useCallback, useEffect, useState } from 'react';
import { DatePicker, Space, Row, Col, Button, Skeleton, Radio, RadioGroup, Card, Typography, Banner } from '@douyinfe/semi-ui';
import { getEntityPage } from '@/api/models/generalEntity';
import { Timeslot, TimeslotStep } from '@/models/timeslot';
import moment from 'moment';
import { debounce } from 'lodash-es';
import useTimeslotPickerStore from '@/store/components/timeslotPickerStore';

const TimeslotPicker = ({ mentorId, serviceId, duration, initTimeslot, from, zIndex = 900, startChecking = false }) => {
    const { Text } = Typography;
    const { timeslotPicked } = useTimeslotPickerStore();
    const [ date, setDate ] = useState(new Date());
    const [ selectedTimeslotId, setSelectedTimeslotId ] = useState(0);
    const [ timeslots, setTimeslots ] = useState<Timeslot[]>([]);
    const [ dailyTimeslots, setDailyTimeslots ] = useState<Timeslot[]>([]);
    const [ availableDates, setAvailableDates ] = useState<string[]>([]);
    const [ timeslotsLoading, setTimeslotsLoading ] = useState<boolean>(false);
    const [ period, setPeriod ] = useState<string>('');

    const disabledDate = (current) => {
        return !availableDates.includes(moment(current).format('YYYY-MM-DD'));
    };

    const onChange = (dateValue, localTimeslots = timeslots) => {
        // console.log('on date change', dateValue);
        setDate(dateValue);
        generateDailyTimeslots(dateValue, localTimeslots);
    };

    const generateDailyTimeslots = (dateValue, localTimeslots) => {
        if (!dateValue) {
            setDailyTimeslots([]);
            return;
        }
        const start = moment(dateValue).startOf('day').toISOString();
        const end = moment(dateValue).endOf('day').toISOString();
        const timeslotsOfDate = localTimeslots.filter(timeslot =>
            moment(timeslot.start).isBetween(start, end, 'minute', '[]'));
        timeslotsOfDate.sort((a, b) =>
            new Date(a.start).getTime() - new Date(b.start).getTime());
        setDailyTimeslots(timeslotsOfDate.filter(t => checkIfCanBeStart(t, localTimeslots)));
    };

    const checkIfCanBeStart = (timeslot, localTimeslots) => {
        let start = moment(timeslot.start);
        const num = duration / TimeslotStep;
        for (let i = 0; i < num - 1; i++) {
            start = start.add(TimeslotStep, 'minutes');
            if (!localTimeslots.find(t => moment(t.start).isSame(start))) {
                return false;
            }
        }
        return true;
    };

    const onTimeslotChange = (e) => {
        const timeslotId = e.target.value;
        setSelectedTimeslotId(timeslotId);
        useTimeslotPickerStore.setState((state) => {
            state.timeslotPicked = timeslots.find(timeslot => timeslot.id === timeslotId);
        });
    };

    const onPanelChange = (dateValue, manual = false) => {
        // console.log('on panel change', dateValue);
        const fromMoment = moment(from).startOf('day');
        const dateValueStartMoment = moment(dateValue).startOf('month');
        const startMoment = fromMoment.isAfter(dateValueStartMoment) ? fromMoment : dateValueStartMoment;
        const start = startMoment.toISOString();
        const end = moment(dateValue).endOf('month').toISOString();
        if (manual) {
            fetchTimeslots(mentorId, serviceId, start, end, dateValue);
        } else {
            debounceFetchTimeslots(mentorId, serviceId, start, end, dateValue);
        }
    };

    const fetchTimeslots = (mentorId, serviceId, start, end, dateValue) => {
        // console.log(start, end);
        const newPeriod = `${start} - ${end}`;
        if (period === newPeriod) {
            initDate(timeslots, availableDates, dateValue);
            return;
        }
        setPeriod(newPeriod);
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
            setTimeslots(result.data);
            const newAvailableDates = Array.from<string>(
                new Set(
                    result.data.map(timeslot =>
                        moment(timeslot.start).format('YYYY-MM-DD'),
                    )),
            ).sort();
            setAvailableDates(newAvailableDates);
            initDate(result.data, newAvailableDates, dateValue);
            setTimeslotsLoading(false);
        });
    };

    const initDate = (newTimeslots, newAvailableDates, dateValue) => {
        if (newAvailableDates.length > 0) {
            if (newAvailableDates.includes(moment(dateValue).format('YYYY-MM-DD'))) {
                onChange(dateValue, newTimeslots);
            } else {
                onChange(moment(newAvailableDates[0]).toDate(), newTimeslots);
            }
        } else {
            onChange(null, newTimeslots);
        }
    };

    const debounceFetchTimeslots = useCallback(debounce(fetchTimeslots, 1000), []);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    useEffect(() => {
        if (!mentorId) {
            return;
        }
        console.log('init timeslot', initTimeslot);
        useTimeslotPickerStore.setState((state) => {
            state.timeslotPicked = initTimeslot?.data;
        });
        if (initTimeslot?.data) {
            setSelectedTimeslotId(initTimeslot?.data?.id || 0);
            const dateOfTs = moment(initTimeslot?.data.start).toDate();
            // onChange(dateOfTs);
            onPanelChange(dateOfTs, true);
            return;
        }
        // const today = new Date();
        // onChange(today);
        onPanelChange(date, true);
    }, [ mentorId, serviceId, initTimeslot ]);

    return (
        <Space vertical className='w-100'>
            <Row className='w-100'>
                <Col span={12} style={{ minHeight: '50vh' }}>
                    <DatePicker
                        open
                        insetInput
                        autoAdjustOverflow
                        size='large'
                        // dropdownStyle={{ position: 'fixed' }}
                        zIndex={zIndex}
                        value={date}
                        disabledDate={disabledDate}
                        dropdownClassName='timeslot-datepicker'
                        onChange={(date, dateString) => onChange(date)}
                        onPanelChange={(date, dateString) => onPanelChange(date)}
                    />
                </Col>
                <Col span={12}>
                    <Skeleton placeholder={placeholder} loading={timeslotsLoading}>
                        <Card
                            className='w-100'
                            shadows='always'
                            style={{
                                height: '50vh',
                                overflowY: 'auto',
                            }}
                        >
                            <div>
                                {dailyTimeslots.length > 0 ? (
                                    <RadioGroup
                                        type='pureCard'
                                        direction='vertical'
                                        value={selectedTimeslotId}
                                        onChange={value => onTimeslotChange(value)}
                                    >
                                        <Row className='w-100'>
                                            {dailyTimeslots.map((timeslot, i) => (
                                                <Col key={i} span={8} style={{ padding: '2%' }}>
                                                    <Radio
                                                        className='timeslot-radio'
                                                        value={timeslot.id}
                                                    >
                                                        {moment(timeslot.start).format('HH:mm')}
                                                    </Radio>
                                                </Col>
                                            ))}
                                        </Row>
                                    </RadioGroup>
                                ) : (
                                    <Text>
                                        No available timeslots
                                    </Text>

                                )}
                            </div>
                        </Card>

                    </Skeleton>
                </Col>
            </Row>
            { startChecking && !timeslotPicked && (
                <div className='w-100'>
                    <Banner
                        type='danger'
                        description='Please select a meeting time'
                        closeIcon={null}
                        fullMode={false}
                        className='bg-color-transparent'
                    />
                </div>
            )}
        </Space>
    );
};

export default TimeslotPicker;