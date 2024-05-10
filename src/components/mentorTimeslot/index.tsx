import { useCallback, useEffect, useState } from 'react';
import { Button, Toast, Modal } from '@douyinfe/semi-ui';
import { timeslotFormMetadata } from '@/components/mentorTimeslot/mentorTimeslot.form';
import FormBuilder from '@/components/formBuilder';
import { getEntityPage, createEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import WrappedCalendar from '@/components/wrappedCalendar';
import { Timeslot } from '@/models/timeslot';
import useWrappedCalendarStore from '@/store/components/wrappedCalendarStore';
import { debounce } from 'lodash-es';
import useMentorTimeslotStore from '@/store/components/mentorTimeslotStore';
import moment from 'moment';

const MentorTimeslot = ({ mentorId, serviceId = -1, editable = true }) => {
    const [ timeslots, setTimeslots ] = useState<Timeslot[]>([]);
    const [ events, setEvents ] = useState<any[]>([]);
    const [ timeslotsLoading, setTimeslotsLoading ] = useState<boolean>(false);
    const { timeslotSelected } = useMentorTimeslotStore();
    const [ timeslotModalVisible, setTimeslotModalVisible ] = useState<boolean>(false);
    const [ saving, setSaving ] = useState<boolean>(false);
    const { start, end } = useWrappedCalendarStore();

    // console.log(events);

    const timeslotsToEvents = (timeslots) => {
        const timeStamp = new Date().getTime();
        return timeslots.map(t => ({
            key: `${t.id.toString()}-${timeStamp}`,
            start: new Date(t.start),
            end: moment(t.start).add(30, 'minutes').toDate(),
            children: <Button
                theme='solid'
                className={`w-100 h-100 border-color-border square-border ${timeslotSelected && t.id === timeslotSelected.id ? 'bg-color-dark-primary' : 'bg-color-primary'}`}
                onClick={() => selectTimeslot(t)}
            />,
        }));
    };

    const fetchTimeslots = (mentorId, serviceId, start, end) => {
        console.log(start, end);
        setTimeslotsLoading(true);
        const params = {
            'page': 1,
            'limit': 1000,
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
    }, [ timeslots, timeslotSelected ]);

    const selectTimeslot = (timeslot) => {
        console.log(timeslot);
        useMentorTimeslotStore.setState((state) => {
            state.timeslotSelected = {
                ...timeslot,
                date: timeslot.start,
            };
        });
        if (editable) openOrCloseModal(true);
    };

    const openOrCloseModal = (visible) => {
        setTimeslotModalVisible(visible);
    };

    const calendarClick = (e, date) => {
        if (editable) {
            const timeslot = {
                start: date,
            };
            selectTimeslot(timeslot);
        }
    };

    const handleSubmit = (values) => {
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

        console.log(values);

        setSaving(true);

        const saveMethod = values.id && values.id > 0 ? updateEntitySelf : createEntitySelf;
        saveMethod('Timeslot')(values).send().then((_) => {
            setSaving(false);
            setTimeslotModalVisible(false);
            Toast.success('Timeslot Saved Successfully!');
            fetchTimeslots(mentorId, serviceId, start, end);
        });
    };

    return (
        <>
            <WrappedCalendar
                defaultMode='week'
                onClick={calendarClick}
                events={events}
                loading={timeslotsLoading}
            />
            <Modal
                title='Timeslot'
                fullScreen
                visible={timeslotModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal(false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={timeslotFormMetadata(mentorId)}
                        initEntity={timeslotSelected}
                        handleSubmit={values => handleSubmit(values)}
                        saving={saving}
                    />
                </div>

            </Modal>
        </>
    );
};

export default MentorTimeslot;