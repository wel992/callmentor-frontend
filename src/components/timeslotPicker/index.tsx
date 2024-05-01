import React, { useCallback, useEffect, useState } from 'react';
import { DatePicker, Space, Row, Col, Button, Skeleton, Radio, RadioGroup, Card, Typography } from '@douyinfe/semi-ui';
import { getEntityPage } from '@/api/models/generalEntity';
import { Timeslot } from '@/models/timeslot';
import moment from 'moment';
import { debounce } from 'lodash-es';
import useTimeslotPickerStore from '@/store/components/timeslotPickerStore';

const TimeslotPicker = ({ mentorId, serviceId, duration, initTimeslot, from, zIndex = 900 }) => {
    const { Text } = Typography;
    const step = 30;
    const [ date, setDate ] = useState(new Date());
    const [ subTimeslot, setSubTimeslot ] = useState(0);
    const [ timeslots, setTimeslots ] = useState<Timeslot[]>([]);
    const [ subTimeslots, setSubTimeslots ] = useState<any[]>([]);
    const [ availableDates, setAvailableDates ] = useState<string[]>([]);
    const [ timeslotsLoading, setTimeslotsLoading ] = useState<boolean>(false);
    const [ period, setPeriod ] = useState<string>('');

    const disabledDate = (current) => {
        return !availableDates.includes(moment(current).format('YYYY-MM-DD'));
    };

    const onChange = (dateValue, localTimeslots = timeslots) => {
        // console.log('on date change', dateValue);
        setDate(dateValue);
        generateSubTimeslots(dateValue, localTimeslots);
    };

    const onTimeslotChange = (e) => {
        const timeslotIndex = e.target.value;
        // console.log('sub timeslot change', timeslotIndex);
        setSubTimeslot(timeslotIndex);
        useTimeslotPickerStore.setState((state) => {
            state.timeslotPicked = timeslotIndex >= 0 ? subTimeslots[timeslotIndex] : undefined;
        });
    };

    const generateSubTimeslots = (dateValue, localTimeslots) => {
        if (!dateValue) {
            setSubTimeslots([]);
            return;
        }
        const start = moment(dateValue).startOf('day').toISOString();
        const end = moment(dateValue).endOf('day').toISOString();
        const timeslotsOfDate = localTimeslots.filter(timeslot =>
            moment(timeslot.start).isBetween(start, end, 'minute', '[]'),
        );
        const newSubTimeslots = [] as any[];
        const fromMoment = moment(from);
        for (const timeslot of timeslotsOfDate) {
            const timeslotStart = moment(timeslot.start);
            const timeslotEnd = moment(timeslot.end);
            if (timeslotEnd.isSameOrBefore(fromMoment)) {
                continue;
            }
            const isBetween = fromMoment.isBetween(timeslotStart, timeslotEnd, 'minute', '[]');
            const realStart = isBetween ? fromMoment : timeslotStart;
            const subStart = realStart;
            const subEnd = realStart.clone().add(duration, 'm');
            while (subEnd.isSameOrBefore(timeslotEnd)) {
                newSubTimeslots.push({
                    timeslot,
                    start: subStart.toISOString(),
                });
                // console.log(timeslot.start, subStart.toISOString(), moment(subStart.toISOString()).format('HH:mm'));
                subStart.add(step, 'm');
                subEnd.add(step, 'm');
            }
        }
        setSubTimeslots(newSubTimeslots);
        // console.log('set sub timeslots:', newSubTimeslots, initTimeslot);
        setSubTimeslot(newSubTimeslots.findIndex(st => st.start === initTimeslot?.data?.start));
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
            'limit': 1000,
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.start': `$btw:${start},${end}`,
        };
        if (serviceId > 0) {
            params['filter.servicesAccepted.id'] = `$eq:${serviceId}`;
        }
        getEntityPage('Timeslot')(params).send().then((result) => {
            setTimeslots(result.data);
            const newAvailableDates = result.data.map(timeslot =>
                moment(timeslot.start).format('YYYY-MM-DD'),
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
        // console.log('init timeslot', initTimeslot);
        if (initTimeslot?.data) {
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
                    >
                        <div >
                            {subTimeslots.length > 0 ? (
                                <RadioGroup
                                    type='pureCard'
                                    direction='vertical'
                                    value={subTimeslot}
                                    onChange={value => onTimeslotChange(value)}
                                >
                                    <Row className='w-100'>
                                        {subTimeslots.map((subTimeslot, i) => (
                                            <Col key={i} span={8} style={{ padding: '2%' }}>
                                                <Radio
                                                    className='timeslot-radio'
                                                    value={i}
                                                >
                                                    {moment(subTimeslot.start).format('HH:mm')}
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
    );
};

export default TimeslotPicker;