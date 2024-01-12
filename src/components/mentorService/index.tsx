import { useCallback, useEffect } from 'react';
import { Col, Row, Typography, Calendar, RadioGroup, Radio, Button, Toast, Modal } from '@douyinfe/semi-ui';
import { IconCart } from '@douyinfe/semi-icons';
import useMentorServiceStore from '@/store/components/mentorServiceStore';
import useCurrentUserStore from '@/store/currentUserStore';
import { serviceFormMetadata, timeslotFormMetadata } from '@/components/mentorService/mentorService.form';
import FormBuilder from '@/components/formBuilder';
import { addItemToCart } from '@/store/cartStore';
import { getServices, saveService, getTimeslots, saveTimeslot } from '@/api/models/mentor';
import { getEntityPage } from '@/api/models/generalEntity';
import WrappedCalendar from '@/components/wrappedCalendar';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';
import useWrappedCalendarStore from '@/store/components/wrappedCalendarStore';
import { debounce } from 'lodash-es';

const MentorService = ({ mentorId, editable = false }) => {
    const { Title, Text, Paragraph } = Typography;
    const services = useMentorServiceStore(state => state.services);
    const timeslots = useMentorServiceStore(state => state.timeslots);
    const events = useMentorServiceStore(state => state.events);
    const serviceSelected = useMentorServiceStore(state => state.serviceSelected);
    const timeslotSelected = useMentorServiceStore(state => state.timeslotSelected);
    const serviceModalVisible = useMentorServiceStore(state => state.serviceModalVisible);
    const timeslotModalVisible = useMentorServiceStore(state => state.timeslotModalVisible);
    const saving = useMentorServiceStore(state => state.saving);
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { start, end } = useWrappedCalendarStore();

    // console.log(events);

    const timeslotsToEvents = (timeslots) => {
        const timeStamp = new Date().getMilliseconds();
        return timeslots.map(t => ({
            key: `${t.id.toString()}-${timeStamp}`,
            start: new Date(t.start),
            end: new Date(t.end),
            // children: (<div
            //     style={t.servicesAccepted.some(s =>
            //         !serviceSelected || s.id === serviceSelected.id)
            //         ? eventStyle : eventDisabledStyle}
            // />),
            children: <Button
                theme='solid'
                style={{ width: '100%', height: '100%' }}
                disabled={!editable && serviceSelected && !t.servicesAccepted.some(s => s.id === serviceSelected.id)}
                onClick={() => selectTimeslot(t)}
                type={timeslotSelected && timeslotSelected.id === t.id ? 'danger' : 'primary'}
            />,
        }));
    };

    const fetchServices = () => {
        getEntityPage('Service')({
            'page': 1,
            'limit': 1000,
            'filter.mentorId': `$eq:${mentorId}`,
        }).send().then((result) => {
            useMentorServiceStore.setState((state) => {
                state.services = result.data as Service[];
            });
        });
    };

    const fetchTimeslots = (mentorId, start, end) => {
        console.log(start, end);
        getEntityPage('Timeslot')({
            'page': 1,
            'limit': 1000,
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.start': `$btw:${start},${end}`,
        }).send().then((result) => {
            useMentorServiceStore.setState((state) => {
                state.timeslots = result.data as Timeslot[];
            });
        });
    };
    const debounceFetchTimeslots = useCallback(debounce(fetchTimeslots, 1000), []);

    useEffect(() => {
        if (mentorId) {
            fetchServices();
        }
    }, [mentorId]);

    useEffect(() => {
        if (mentorId) {
            debounceFetchTimeslots(mentorId, start, end);
        }
    }, [ mentorId, start, end ]);

    useEffect(() => {
        useMentorServiceStore.setState((state) => {
            state.events = timeslotsToEvents(timeslots);
            // console.log(timeslots, state.events);
        });
    }, [ timeslots, serviceSelected, timeslotSelected ]);

    const renderServiceRadio = service => (
        <>
            <Paragraph>{service?.description}</Paragraph>
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    <Text strong>{service?.duration} mins</Text>
                </div>
                <div className='flex-left-right-right-container'>
                    <Text strong className='color-primary'>${service?.price}</Text>
                </div>
            </div>
        </>
    );

    const selectService = (e) => {
        console.log(e);
        useMentorServiceStore.setState((state) => {
            state.serviceSelected = services.find(s => s.id === e?.target?.value);
        });

        if (editable) openOrCloseModal('service', true);
    };

    const selectTimeslot = (timeslot) => {
        console.log(timeslot);
        const ifSameTimeslot = timeslot && timeslotSelected && timeslot.id === timeslotSelected.id;
        useMentorServiceStore.setState((state) => {
            state.timeslotSelected = ifSameTimeslot ? undefined : timeslot;
        });
        if (editable) openOrCloseModal('timeslot', true);
    };

    const addToCart = () => {
        console.log(serviceSelected, timeslotSelected);
        addItemToCart(mentorId, serviceSelected.id, timeslotSelected.id);
        useMentorServiceStore.setState((state) => {
            state.serviceSelected = undefined;
            state.timeslotSelected = undefined;
        });
    };

    const openOrCloseModal = (name, visible) => {
        useMentorServiceStore.setState((state) => {
            state[`${name}ModalVisible`] = visible;
        });
    };

    const calendarClick = (e, date) => {
        const timeslot = {
            start: date,
        };
        selectTimeslot(timeslot);
    };

    const handleSubmit = (name, values) => {
        values.mentorId = mentorId;
        console.log(values);
        useMentorServiceStore.setState((state) => {
            state.saving = true;
        });
        const saveMethod = name === 'Service' ? saveService : saveTimeslot;
        saveMethod(values).send().then((_) => {
            useMentorServiceStore.setState((state) => {
                state.saving = false;
                state[`${name.toLowerCase()}ModalVisible`] = false;
            });
            Toast.success(`${name} Saved Successfully!`);
            name === 'Service' ? fetchServices() : fetchTimeslots(mentorId, start, end);
        });
    };

    return (
        <>
            <Row className={'w-100'}>
                <Col xs={24} sm={24} md={6} lg={6} xl={6} style={{ height: '100%', overflow: 'auto' }}>
                    {editable ? (<Button
                        theme='solid'
                        className='w-100'
                        onClick={() => selectService(undefined)}
                    >
                      Add Service
                    </Button>) : undefined}
                    <RadioGroup
                        type='pureCard'
                        direction='vertical'
                        name='service'
                        onChange={selectService}
                        mode='advanced'
                    >
                        {services.map(s => (
                            <Radio
                                key={s.id}
                                value={s.id}
                                extra={renderServiceRadio(s)}
                                disabled={!editable && timeslotSelected &&
                                                timeslotSelected.servicesAccepted &&
                                                !timeslotSelected.servicesAccepted.some(sa => sa.id === s.id)}
                            >
                                {s.serviceType?.name}
                            </Radio>
                        ))}
                    </RadioGroup>
                </Col>
                <Col xs={24} sm={24} md={18} lg={18} xl={18}>
                    {/* <Calendar
                        style={{ height: '50vh', overflow: 'auto' }}
                        events={events}
                        mode='week'
                        displayValue={new Date()}
                        onClick={calendarClick}
                    /> */}
                    <WrappedCalendar
                        onClick={calendarClick}
                        events={events}
                    />
                </Col>
            </Row>
            {editable ? undefined : (
                <Row gutter={[ 50, 50 ]}>
                    <Col span={24} style={{ textAlign: 'center' }}>
                        <Button
                            icon={<IconCart />}
                            disabled={!serviceSelected || !timeslotSelected}
                            onClick={addToCart}
                        >
                                Add to Cart
                        </Button>
                    </Col>
                </Row>)}

            <Modal
                title='Service'
                fullScreen
                visible={serviceModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal('service', false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={serviceFormMetadata}
                        initEntity={serviceSelected}
                        handleSubmit={values => handleSubmit('Service', values)}
                        saving={saving}
                    />
                </div>

            </Modal>
            <Modal
                title='Timeslot'
                fullScreen
                visible={timeslotModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal('timeslot', false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={timeslotFormMetadata(mentorId)}
                        initEntity={timeslotSelected}
                        handleSubmit={values => handleSubmit('Timeslot', values)}
                        saving={saving}
                    />
                </div>

            </Modal>
        </>
    );
};

export default MentorService;