import { useEffect, useState } from 'react';
import { Typography, RadioGroup, Radio, Toast, Modal, Skeleton, Space, Tag, List, Card, Collapse } from '@douyinfe/semi-ui';
import { serviceFormMetadata } from '@/components/mentorService/mentorService.form';
import FormBuilder from '@/components/formBuilder';
import { createEntitySelf, updateEntitySelf, getEntitySelf } from '@/api/models/generalEntity';
import { Service } from '@/models/service';
import { getServices } from '@/api/models/service';
import useMentorServiceStore, { calculateRecommandServicePrice, getServiceDuration, servicePriceDisplay } from '@/store/components/mentorServiceStore';
import { Mentor } from '@/models/mentor';
import ShowMoreCard from '@/components/showMoreCard';

const MentorService = ({ mentorId }) => {
    const { Paragraph, Title, Text } = Typography;

    const [ servicesAvail, setServicesAvail ] = useState<Service[]>([]);
    const [ servicesNot, setServicesNot ] = useState<Service[]>([]);
    const { serviceSelected } = useMentorServiceStore();
    const [ serviceModalVisible, setServiceModalVisible ] = useState<boolean>(false);
    const [ saving, setSaving ] = useState<boolean>(false);
    const [ servicesLoading, setServicesLoading ] = useState<boolean>(false);
    const [ mentor, setMentor ] = useState<Mentor | undefined>(undefined);


    const fetchServices = () => {
        setServicesLoading(true);
        getServices().send().then((result) => {
            setServicesAvail(result.filter(service => service.isAvailable));
            setServicesNot(result.filter(service => !service.isAvailable));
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

    const renderService = (service) => {
        return (
            <div className='w-100' onClick={() => selectService(service)}>
                <Card
                    className={`w-100 service-card ${serviceSelected && serviceSelected.id === service.id ? 'border-color-primary' : ''}`}
                >
                    <Space vertical align='start' className='w-100'>
                        <div className='flex-left-right-container'>
                            <div className='flex-left-right-left-container'>
                                <Title heading={5}>{service.serviceType?.name}</Title>
                            </div>
                            <div className='flex-left-right-right-container'>
                                {/* {service.isAvailable ? (
                                    <Tag color='green' size='large'>
                                Available
                                    </Tag>
                                ) : (
                                    <Tag size='large'>
                                Not Available
                                    </Tag>
                                )} */}
                                <Tag size='default' shape='circle' color='indigo'>
                                    {getServiceDuration(service)} mins
                                </Tag>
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
                </Card>
            </div>
        );
    };

    const selectService = (service) => {
        if (!service.isAvailable && service.serviceType?.name !== 'Free Session') {
            service.price = calculateRecommandServicePrice(service, mentor?.hourlySalary || 0, 500);
        }
        useMentorServiceStore.setState((state) => {
            state.serviceSelected = service;
        });
        openOrCloseModal(true);
    };

    const openOrCloseModal = (visible) => {
        setServiceModalVisible(visible);
    };

    const handleSubmit = (values) => {
        // presave
        values.mentorId = mentorId;
        values.isAvailable = true;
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
                <Collapse defaultActiveKey={[ '1', '2' ]}>
                    <Collapse.Panel
                        header={'The services you\'ve prepared'}
                        itemKey='1'
                    >
                        <List
                            className='w-100'
                            dataSource={servicesAvail}
                            renderItem={item => renderService(item)}
                            emptyContent={<Text>No services available</Text>}
                        />
                    </Collapse.Panel>
                    <Collapse.Panel
                        header='Add More Services'
                        itemKey='2'
                    >
                        <List
                            className='w-100'
                            dataSource={servicesNot}
                            renderItem={item => renderService(item)}
                            emptyContent={<Text>No services to be added</Text>}
                        />
                    </Collapse.Panel>
                </Collapse>
            </Skeleton>
            <Modal
                title=''
                fullScreen
                visible={serviceModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseModal(false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <div className='content-container'>
                        <Space vertical className='w-100' align='start' spacing={16}>
                            <Title heading={4}>{serviceSelected?.serviceType?.name}</Title>
                            <ShowMoreCard
                                content={(
                                    <div
                                        className='service-container semi-typography semi-typography-primary semi-typography-normal'
                                        dangerouslySetInnerHTML={{ __html: serviceSelected?.serviceType?.descriptionHtml || '' }}
                                    />
                                )}
                            />
                            <FormBuilder
                                fieldConfigs={serviceFormMetadata(serviceSelected, mentor)}
                                initEntity={serviceSelected}
                                handleSubmit={values => handleSubmit(values)}
                                saving={saving}
                            />
                        </Space>
                    </div>
                </div>

            </Modal>
        </>
    );
};

export default MentorService;