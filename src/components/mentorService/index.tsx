import { useCallback, useEffect } from 'react';
import { Col, Row, Typography, RadioGroup, Radio, Button, Toast, Modal, Skeleton } from '@douyinfe/semi-ui';
import { IconCart } from '@douyinfe/semi-icons';
import useMentorServiceStore from '@/store/components/mentorServiceStore';
import { serviceFormMetadata, timeslotFormMetadata, meetingFormMetadata } from '@/components/mentorService/mentorService.form';
import FormBuilder from '@/components/formBuilder';
import { addItemToCart } from '@/store/cartStore';
import { getEntityPage, createEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import WrappedCalendar from '@/components/wrappedCalendar';
import { Service } from '@/models/service';
import { Timeslot } from '@/models/timeslot';
import useWrappedCalendarStore from '@/store/components/wrappedCalendarStore';
import { debounce } from 'lodash-es';
import moment from 'moment';

const MentorService = ({ mentorId, editable = false }) => {
    const { Text, Paragraph } = Typography;
    const {
        services,
        timeslots,
        events,
        serviceSelected,
        timeslotSelected,
        serviceModalVisible,
        timeslotModalVisible,
        meetingModalVisible,
        saving,
        servicesLoading,
        timeslotsLoading,
    } = useMentorServiceStore();
    const { start, end } = useWrappedCalendarStore();

    // console.log(events);

    const timeslotsToEvents = (timeslots) => {
        const timeStamp = new Date().getTime();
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
                className={`w-100 h-100 ${timeslotSelected && timeslotSelected.id ? 'bg-color-dark-primary' : 'bg-color-primary'}`}
                disabled={!editable && serviceSelected && !t.servicesAccepted.some(s => s.id === serviceSelected.id)}
                onClick={() => selectTimeslot(t)}
                // type={timeslotSelected && timeslotSelected.id === t.id ? 'danger' : 'primary'}
            />,
        }));
    };

    const fetchServices = () => {
        useMentorServiceStore.setState((state) => {
            state.servicesLoading = true;
        });
        getEntityPage('Service')({
            'page': 1,
            'limit': 1000,
            'filter.mentorId': `$eq:${mentorId}`,
        }).send().then((result) => {
            useMentorServiceStore.setState((state) => {
                state.services = result.data as Service[];
                state.servicesLoading = false;
            });
        });
    };

    const fetchTimeslots = (mentorId, start, end) => {
        console.log(start, end);
        useMentorServiceStore.setState((state) => {
            state.timeslotsLoading = true;
        });
        getEntityPage('Timeslot')({
            'page': 1,
            'limit': 1000,
            'filter.mentorId': `$eq:${mentorId}`,
            'filter.start': `$btw:${start},${end}`,
        }).send().then((result) => {
            useMentorServiceStore.setState((state) => {
                state.timeslots = result.data as Timeslot[];
                state.timeslotsLoading = false;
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

    const serviceDisabled = (service) => {
        return !editable && timeslotSelected &&
        timeslotSelected.servicesAccepted &&
        !timeslotSelected.servicesAccepted.some(sa => sa.id === service.id);
    };

    const renderServiceRadio = (service) => {
        const disabled = serviceDisabled(service);
        return (
            <>
                <Paragraph
                    ellipsis={{ rows: 3, showTooltip: true }}
                    style={{ width: '100%', whiteSpace: 'pre-line' }}
                    className={disabled ? 'color-disabled' : ''}
                >
                    {service?.description}
                </Paragraph>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Text
                            strong
                            className={disabled ? 'color-disabled' : ''}
                        >
                            {service?.duration} mins
                        </Text>
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Text
                            strong
                            className={disabled ? 'color-disabled' : 'color-primary'}
                        >
                                ${service?.price}
                        </Text>
                    </div>
                </div>
            </>
        );
    };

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
            state.timeslotSelected = !editable && ifSameTimeslot
                ? undefined : {
                    ...timeslot,
                    date: timeslot.start,
                };
        });
        if (editable) openOrCloseModal('timeslot', true);
    };

    const addToCart = (values) => {
        console.log(values, serviceSelected, timeslotSelected);
        if (serviceSelected && timeslotSelected) {
            addItemToCart(mentorId, serviceSelected.id, timeslotSelected.id, values.start);
            useMentorServiceStore.setState((state) => {
                state.serviceSelected = undefined;
                state.timeslotSelected = undefined;
            });
        }
        openOrCloseModal('meeting', false);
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
        // presave
        values.mentorId = mentorId;
        if (name === 'Timeslot') {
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
        }
        console.log(values);
        useMentorServiceStore.setState((state) => {
            state.saving = true;
        });

        const saveMethod = values.id && values.id > 0 ? updateEntitySelf : createEntitySelf;
        saveMethod(name)(values).send().then((_) => {
            useMentorServiceStore.setState((state) => {
                state.saving = false;
                state[`${name.toLowerCase()}ModalVisible`] = false;
            });
            Toast.success(`${name} Saved Successfully!`);
            name === 'Service' ? fetchServices() : fetchTimeslots(mentorId, start, end);
        });
    };

    const servicesPlaceholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <>
            <Row className={'w-100'}>
                <Col xs={24} sm={24} md={8} lg={8} xl={8} style={{ height: '100%', overflow: 'auto' }}>
                    <Skeleton placeholder={servicesPlaceholder} loading={servicesLoading}>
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
                                    className='service-radio'
                                    extra={renderServiceRadio(s)}
                                    disabled={serviceDisabled(s)}
                                >
                                    {s.serviceType?.name}
                                </Radio>
                            ))}
                        </RadioGroup>
                    </Skeleton>
                </Col>
                <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                    <WrappedCalendar
                        defaultMode='week'
                        onClick={calendarClick}
                        events={events}
                        loading={timeslotsLoading}
                    />
                </Col>
            </Row>
            {editable ? undefined : (
                <Row gutter={[ 50, 50 ]}>
                    <Col span={24} style={{ textAlign: 'center' }}>
                        <Button
                            icon={<IconCart />}
                            disabled={!serviceSelected || !timeslotSelected}
                            onClick={() => openOrCloseModal('meeting', true)}
                            block
                            theme='solid'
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
            <Modal
                title={`When Meeting Start? (${serviceSelected?.duration} min, ${moment(timeslotSelected?.start).format('HH:mm')} - ${moment(timeslotSelected?.end).format('HH:mm')})`}
                fullScreen
                visible={meetingModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal('meeting', false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={meetingFormMetadata(serviceSelected, timeslotSelected)}
                        initEntity={undefined}
                        handleSubmit={values => addToCart(values)}
                        saving={false}
                    />
                </div>

            </Modal>
        </>
    );
};

export default MentorService;