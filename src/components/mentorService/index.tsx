import { useEffect, useState } from 'react';
import { Typography, RadioGroup, Radio, Toast, Modal, Skeleton, Space, Tag } from '@douyinfe/semi-ui';
import { serviceFormMetadata } from '@/components/mentorService/mentorService.form';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf, getEntitySelf } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import { getServices } from '@/api/models/service';
import useMentorServiceStore, { servicePriceDisplay } from '@/store/components/mentorServiceStore';
import { Mentor } from '@/models/mentor';

const MentorService = ({ mentorId }) => {
    const { Paragraph, Title, Text } = Typography;

    const [ services, setServices ] = useState<Service[]>([]);
    const { serviceSelected } = useMentorServiceStore();
    const [ serviceModalVisible, setServiceModalVisible ] = useState<boolean>(false);
    const [ saving, setSaving ] = useState<boolean>(false);
    const [ servicesLoading, setServicesLoading ] = useState<boolean>(false);
    const [ mentor, setMentor ] = useState<Mentor | undefined>(undefined);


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
            getEntitySelf('Mentor', mentorId)().send().then((result) => {
                setMentor(result);
            });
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
                            <Tag color='green' size='large'>
                                Available
                            </Tag>
                        ) : (
                            <Tag size='large'>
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
                { service.isAvailable ? (
                    <div className='flex-left-right-container'>
                        <div className='flex-left-right-left-container'>
                            <div />
                        </div>
                        <div className='flex-left-right-right-container'>
                            {servicePriceDisplay(service)}
                        </div>
                    </div>
                ) : undefined }
            </Space>
        );
    };

    const selectService = (e) => {
        console.log(e);
        useMentorServiceStore.setState((state) => {
            const serviceSelecting = services.find(s => s.id === e?.target?.value);
            state.serviceSelected = serviceSelecting;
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
                        fieldConfigs={serviceFormMetadata(serviceSelected, mentor)}
                        initEntity={serviceSelected}
                        handleSubmit={values => handleSubmit(values)}
                        saving={saving}
                    />
                </div>

            </Modal>
        </>
    );
};

export default MentorService;