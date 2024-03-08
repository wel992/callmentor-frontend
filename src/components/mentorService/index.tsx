import { useEffect, useState } from 'react';
import { Typography, RadioGroup, Radio, Toast, Modal, Skeleton, Space, Tag } from '@douyinfe/semi-ui';
import { serviceFormMetadata } from '@/components/mentorService/mentorService.form';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import { getServices } from '@/api/models/service';
import useMentorServiceStore from '@/store/components/mentorServiceStore';

const MentorService = ({ mentorId }) => {
    const { Paragraph, Title } = Typography;

    const [ services, setServices ] = useState<Service[]>([]);
    const { serviceSelected } = useMentorServiceStore();
    const [ serviceModalVisible, setServiceModalVisible ] = useState<boolean>(false);
    const [ saving, setSaving ] = useState<boolean>(false);
    const [ servicesLoading, setServicesLoading ] = useState<boolean>(false);

    const fetchServices = () => {
        setServicesLoading(true);
        getServices().send().then((result) => {
            setServices(result);
            setServicesLoading(false);
        });
    };

    useEffect(() => {
        if (mentorId) {
            fetchServices();
        }
    }, [mentorId]);

    const renderServiceRadio = (service) => {
        return (
            <Space vertical align='start' className='w-100'>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Title heading={4}>{service.serviceType?.name}</Title>
                    </div>
                    <div className='flex-left-right-right-container'>
                        {service.isAvailable ? (
                            <Tag color='green'>
                            Available
                            </Tag>
                        ) : (
                            <Tag color='red'>
                                Not Available
                            </Tag>
                        )}
                    </div>
                </div>
                <Paragraph
                    ellipsis={{ rows: 3, showTooltip: true }}
                    style={{ width: '100%', whiteSpace: 'pre-line' }}
                >
                    {service?.description}
                </Paragraph>
                {/* <div className='flex-left-right-container'>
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
                </div> */}
            </Space>
        );
    };

    const selectService = (e) => {
        console.log(e);
        useMentorServiceStore.setState((state) => {
            state.serviceSelected = services.find(s => s.id === e?.target?.value);
        });
        openOrCloseModal(true);
    };

    // const addToCart = (values) => {
    //     console.log(values, serviceSelected, timeslotSelected);
    //     if (serviceSelected && timeslotSelected) {
    //         addItemToCart(mentorId, serviceSelected.id, timeslotSelected.id, values.start);
    //         useMentorServiceStore.setState((state) => {
    //             state.serviceSelected = undefined;
    //             state.timeslotSelected = undefined;
    //         });
    //     }
    //     openOrCloseModal('meeting', false);
    // };

    const openOrCloseModal = (visible) => {
        setServiceModalVisible(visible);
    };

    const handleSubmit = (values) => {
        // presave
        values.mentorId = mentorId;
        console.log(values);
        setSaving(true);

        const saveMethod = values.id && values.id > 0 ? updateEntitySelf : createEntitySelf;
        saveMethod('Service')(values).send().then((_) => {
            setSaving(false);
            setServiceModalVisible(false);
            Toast.success('Service Saved Successfully!');
            fetchServices();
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
            <Skeleton placeholder={servicesPlaceholder} loading={servicesLoading}>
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
                        />
                    ))}
                </RadioGroup>
            </Skeleton>
            <Modal
                title='Service'
                fullScreen
                visible={serviceModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal(false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={serviceFormMetadata}
                        initEntity={serviceSelected}
                        handleSubmit={values => handleSubmit(values)}
                        saving={saving}
                    />
                </div>

            </Modal>
            {/* <Modal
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

            </Modal> */}
        </>
    );
};

export default MentorService;