import { useEffect } from 'react';
import { Col, Row, Image, Typography, Space, Tabs, TabPane, List, Calendar, RadioGroup, Radio, Button, Toast, Modal } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import { IconMapPinStroked, IconCart } from '@douyinfe/semi-icons';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getMentor, saveMentor } from '@/api/modal/mentorProfile';

const MentorProfile = () => {
    // https://www.zaih.com/falcon/mentors/2bgykn8tsvm?from=tag_list&from_category=%E4%BA%92%E8%81%94%E7%BD%91%2B&from_content=%E5%90%8E%E7%AB%AF%E5%BC%80%E5%8F%91&from_order=default
    const { Title, Text, Paragraph } = Typography;
    const mentor = useMentorProfileStore(state => state.mentor);
    const services = useMentorProfileStore(state => state.services);
    const timeSlots = useMentorProfileStore(state => state.timeSlots);
    const events = useMentorProfileStore(state => state.events);
    const serviceSelected = useMentorProfileStore(state => state.serviceSelected);
    const timeSlotSelected = useMentorProfileStore(state => state.timeSlotSelected);
    const mentorInfoModalVisible = useMentorProfileStore(state => state.mentorInfoModalVisible);
    const saving = useMentorProfileStore(state => state.saving);
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();
    // console.log(events);

    const timeSlotsToEvents = (timeSlots) => {
        return timeSlots.map(t => ({
            key: t.id.toString(),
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
                disabled={serviceSelected && !t.servicesAccepted.some(s => s.id === serviceSelected.id)}
                onClick={() => selectTimeSlot(t)}
                type={timeSlotSelected && timeSlotSelected.id === t.id ? 'danger' : 'primary'}
            />,
        }));
    };

    useEffect(() => {
        useMentorProfileStore.setState((state) => {
            state.events = timeSlotsToEvents(timeSlots);
        });
    }, [ timeSlots, serviceSelected, timeSlotSelected ]);

    useEffect(() => {
        let mentorId: number | undefined;
        if (id) mentorId = parseInt(id, 10);
        else mentorId = currentUser?.mentorId;
        if (mentorId) {
            getMentor(mentorId)().send().then((mentor) => {
                useMentorProfileStore.setState((state) => {
                    state.mentor = mentor;
                });
            });
        }
    }, [ currentUser, id ]);

    const renderServiceRadio = service => (
        <><Paragraph>{service?.description}</Paragraph><div className='flex-left-right-container'>
            <div className='flex-left-right-left-container'>
                <Text strong>{service?.duration} mins</Text>
            </div>
            <div className='flex-left-right-right-container'>
                <Text strong className='color-primary'>${service?.price?.toFixed(2)}</Text>
            </div>
        </div></>
    );

    const selectService = (e) => {
        console.log(e, e.target.value);
        useMentorProfileStore.setState((state) => {
            state.serviceSelected = services.find(s => s.id === e.target.value);
        });
    };

    const selectTimeSlot = (timeSlot) => {
        console.log(timeSlot);
        useMentorProfileStore.setState((state) => {
            state.timeSlotSelected = timeSlot;
        });
    };

    const addToCart = () => {
        console.log(serviceSelected, timeSlotSelected);
        useMentorProfileStore.setState((state) => {
            state.serviceSelected = undefined;
            state.timeSlotSelected = undefined;
        });
        Toast.success('Added to cart!');
    };

    const openOrCloseMentorInfoModal = (visible) => {
        useMentorProfileStore.setState((state) => {
            state.mentorInfoModalVisible = visible;
        });
    };

    const handleSubmit = (values) => {
        console.log(values);
        useMentorProfileStore.setState((state) => {
            state.saving = true;
        });
        saveMentor(values).send().then((mentor) => {
            useMentorProfileStore.setState((state) => {
                state.mentor = mentor;
                state.saving = false;
                state.mentorInfoModalVisible = false;
            });
            Toast.success('Profile Saved Successfully!');
        });
    };

    return (
        <div>
            <Space vertical align='start' className={'w-100'}>
                <Row className={'w-100'}>
                    <Col xs={24} sm={24} md={8} lg={8} xl={8}>
                        <Image
                            width={200}
                            height={200}
                            src={mentor?.user?.avatar?.location}
                        />
                    </Col>
                    <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                        <Space spacing={15} align='baseline' vertical>
                            <Title heading={3}>
                                {mentor?.user?.firstName} {mentor?.user?.lastName}</Title>
                            <Space spacing={1}>
                                <IconMapPinStroked color='tertiary' />
                                <Text size='small' type='tertiary'>{mentor?.location?.city}</Text>
                            </Space>
                            <Text>{mentor?.jobTitle?.name} at {mentor?.company?.name}</Text>
                            <Button
                                theme='solid'
                                type='primary'
                                onClick={() => openOrCloseMentorInfoModal(true)}
                            >
                                Edit
                            </Button>
                        </Space>

                    </Col>
                </Row>
                <Tabs type='button' className={'w-100'} keepDOM={false}>
                    <TabPane tab='Info' itemKey='1'>
                        <Space spacing='loose' vertical align='start'>
                            <Space vertical align='start'>
                                <Text strong>Location</Text>
                                <Text>{mentor?.location?.city}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Field</Text>
                                <Text>{mentor?.field?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Company</Text>
                                <Text>{mentor?.company?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Job Title</Text>
                                <Text>{mentor?.jobTitle?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>From</Text>
                                <Text>{isoStringToLocale(mentor?.entryDate, false)}</Text>
                            </Space>
                        </Space>
                    </TabPane>
                    <TabPane tab='Service' itemKey='2' className={'w-100'}>
                        <Row className={'w-100'}>
                            <Col xs={24} sm={24} md={6} lg={6} xl={6} style={{ height: '50vh', overflow: 'auto' }}>
                                {/* <List
                                    dataSource={services}
                                    renderItem={item => (
                                        <List.Item>
                                            <Space vertical align='start'>
                                                <Title heading={4}>{item?.serviceType?.name}</Title>
                                                <Paragraph>{item?.description}</Paragraph>
                                                <div className='flex-left-right-container'>
                                                    <div className='flex-left-right-left-container' />
                                                    <div className='flex-left-right-right-container'>
                                                        <Text strong className='color-primary'>${item?.price?.toFixed(2)}</Text>
                                                    </div>
                                                </div>

                                            </Space>

                                        </List.Item>
                                    )}
                                /> */}
                                <RadioGroup type='pureCard' direction='vertical' name='service' onChange={selectService}>
                                    {services.map(s => (
                                        <Radio
                                            value={s.id}
                                            extra={renderServiceRadio(s)}
                                            disabled={timeSlotSelected &&
                                                !timeSlotSelected.servicesAccepted.some(sa => sa.id === s.id)}
                                        >
                                            {s.serviceType?.name}
                                        </Radio>
                                    ))}
                                </RadioGroup>
                            </Col>
                            <Col xs={24} sm={24} md={18} lg={18} xl={18}>
                                <Calendar
                                    style={{ height: '50vh', overflow: 'auto' }}
                                    events={events}
                                    mode='week'
                                    displayValue={new Date()}
                                />
                            </Col>
                        </Row>
                        <Row gutter={[ 50, 50 ]}>
                            <Col span={24} style={{ textAlign: 'center' }}>
                                <Button
                                    icon={<IconCart />}
                                    disabled={!serviceSelected || !timeSlotSelected}
                                    onClick={addToCart}
                                >
                                Add to Cart
                                </Button>
                            </Col>
                        </Row>

                    </TabPane>
                </Tabs>
            </Space>
            <Modal
                title='Mentor Info'
                fullScreen
                visible={mentorInfoModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseMentorInfoModal(false)}
            >
                <FormBuilder
                    fieldConfigs={mentorFormMetadata}
                    initEntity={mentor}
                    handleSubmit={handleSubmit}
                    saving={saving}
                />
            </Modal>
        </div>
    );
};
export default MentorProfile;