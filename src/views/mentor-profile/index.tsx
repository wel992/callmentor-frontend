import { useEffect } from 'react';
import { Typography, Space, Tabs, TabPane, Button, Toast, Modal, Col, Row, Card, List, Tag, Avatar } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useNavigate, useParams } from 'react-router-dom';
import { getEntity, getEntityPage, getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { IconCart, IconLikeHeart } from '@douyinfe/semi-icons';
import { addItemToCart } from '@/store/cartStore';
import { displayServicePrice, getServiceDuration } from '@/store/components/serviceStore';
import { displayMonthYear } from '@/utils/dateTimeHelper';

const MentorProfile = () => {
    const navigate = useNavigate();
    const { Meta } = Card;
    const { Title, Text, Paragraph } = Typography;
    const { mentor,
        mentorBackgrounds,
        mentorExperiences,
        mentorInfoModalVisible,
        saving,
        initEntity,
        getServicePage,
    } = useMentorProfileStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();

    useEffect(() => {
        let mentorId: number | undefined;
        if (id) mentorId = parseInt(id, 10);
        else mentorId = currentUser?.mentorId;
        if (mentorId) {
            getEntity('Mentor', mentorId)().send().then((m) => {
                useMentorProfileStore.setState((state) => {
                    state.mentor = m;
                    state.initEntity = generateInitEntity(m);
                    state.getServicePage = (page = 1) => {
                        return getEntityPage('Service')({
                            'page': page,
                            'limit': 10,
                            'filter.mentorId': `$eq:${mentorId}`,
                            'filter.isAvailable': 'true',
                        }).send();
                    };
                    state.mentorBackgrounds = [
                        {
                            title: 'Field',
                            description: (
                                <Tag size='large' color='cyan'>
                                    <Title heading={6}>{m.field?.name}</Title>
                                </Tag>
                            ),
                        },
                        {
                            title: 'LinkedIn',
                            description: (
                                <Avatar
                                    src={'/LI-In-Bug.png'}
                                    shape='square'
                                    size='small'
                                    alt={m.user?.firstName}
                                    onClick={() => window.open(m.linkedinUrl, '_blank')}
                                />
                            ),
                        },
                    ];
                    state.mentorExperiences = [
                        {
                            company: m.company,
                            title: m.jobTitle?.name,
                            entryDate: m.entryDate,
                        },
                    ];
                });
            });
        }
    }, [ currentUser, id ]);

    const generateInitEntity = (mentorEntity) => {
        return {
            mentorId: mentorEntity.id,
            userId: mentorEntity.user?.id,
            firstName: mentorEntity.user?.firstName,
            lastName: mentorEntity.user?.lastName,
            avatarId: mentorEntity.user?.avatarId,
            avatar: mentorEntity.user?.avatar,
            description: mentorEntity.description,
            jobTitleId: mentorEntity.jobTitleId,
            fieldId: mentorEntity.fieldId,
            company: mentorEntity.company,
            locationId: mentorEntity.locationId,
            entryDate: mentorEntity.entryDate,
            linkedinUrl: mentorEntity.linkedinUrl,
        };
    };

    const openOrCloseMentorInfoModal = (visible) => {
        useMentorProfileStore.setState((state) => {
            state.mentorInfoModalVisible = visible;
        });
    };

    const handleSubmit = (values) => {
        save(values);
    };

    const save = async (values) => {
        useMentorProfileStore.setState((state) => {
            state.saving = true;
        });
        const userEntity = {
            id: values.userId,
            firstName: values.firstName,
            lastName: values.lastName,
            avatarId: values.avatarId,
        };
        const mentorEntity = {
            id: values.mentorId,
            description: values.description,
            jobTitleId: values.jobTitleId,
            fieldId: values.fieldId,
            company: values.company,
            locationId: values.locationId,
            entryDate: values.entryDate,
            linkedinUrl: values.linkedinUrl,
        };

        await updateEntitySelf('User')(userEntity).send();
        await updateEntitySelf('Mentor')(mentorEntity).send();

        const newMentorEntity = await getEntitySelf('Mentor', -1)().send();

        useMentorProfileStore.setState((state) => {
            state.mentor = newMentorEntity;
            state.initEntity = generateInitEntity(newMentorEntity);
            state.saving = false;
            state.mentorInfoModalVisible = false;
        });
        Toast.success('Profile Saved Successfully!');
    };

    const editable = () => {
        return currentUser && mentor && currentUser.mentorId === mentor.id;
    };

    const addToCart = (serviceId) => {
        addItemToCart(serviceId);
    };

    const checkout = (serviceId) => {
        navigate(`/checkout/${serviceId}`);
    };

    const renderServiceOld = (service) => {
        return (
            <Space vertical align='start' className='w-100'>
                <Title heading={4}>{service.serviceType?.name}</Title>
                <Paragraph
                    ellipsis={{ rows: 3, expandable: true, collapsible: true }}
                    style={{ width: '100%', whiteSpace: 'pre-line' }}
                >
                    {service?.description}
                </Paragraph>
                {/* <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Text
                            strong
                        >
                            {service?.duration} mins
                        </Text>
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Text
                            strong
                            className={'color-primary'}
                        >
                                ${service?.price}
                        </Text>
                    </div>
                </div> */}
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Text
                            strong
                            className={'color-primary'}
                        >
                            {displayServicePrice(service, mentor?.hourlySalary)}
                        </Text>
                        {getServiceDuration(service) > 0 ? (
                            <>
                                <br />
                                <Text
                                    strong
                                    className={'color-primary'}
                                >
                                    {getServiceDuration(service)} mins
                                </Text>
                            </>
                        ) : undefined}
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Button
                            icon={<IconCart />}
                            onClick={() => addToCart(service.id)}
                            theme='solid'
                        >
                                Add to Wishlist
                        </Button>
                    </div>
                </div>

            </Space>
        );
    };

    const renderService = (service) => {
        return (
            <Card className='w-100'>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Meta
                            title={service.serviceType?.name}
                            description={(
                                <Paragraph
                                    ellipsis={{ rows: 3, expandable: true, collapsible: true }}
                                    style={{ width: '100%', whiteSpace: 'pre-line' }}
                                >
                                    {service?.description}
                                </Paragraph>
                            )}
                        />
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Space vertical align='center' className='w-100'>
                            <IconLikeHeart
                                onClick={() => addToCart(service.id)}
                            />
                            <Button
                                onClick={() => checkout(service.id)}
                                theme='solid'
                            >
                                Book
                            </Button>
                        </Space>
                    </div>
                </div>
            </Card>
        );
    };

    const renderBackground = background => (
        <Card className='w-100' bordered={false}>
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    <Title heading={5}>{background.title}</Title>
                </div>
                <div className='flex-left-right-right-container'>
                    {background.description}
                </div>
            </div>
        </Card>
    );

    const renderExperience = experience => (
        <Card className='w-100' bordered={false}>
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    <Meta
                        title={experience.company}
                        description={experience.title}
                    />
                </div>
                <div className='flex-left-right-right-container'>
                    <Space vertical align='center' className='w-100'>
                        <Tag size='large' color='indigo'>
                            {displayMonthYear(experience.entryDate)} - present
                        </Tag>
                    </Space>
                </div>
            </div>
        </Card>
    );

    return (
        <>
            <Space vertical align='start' className={'w-100'}>
                <MentorCard {...mentorToMentorCardData(mentor, true)} />
                {editable()
                    ? (<Button
                        theme='solid'
                        type='primary'
                        onClick={() => openOrCloseMentorInfoModal(true)}
                    >
                    Edit
                    </Button>) : undefined}
                <Tabs type='line' className={'w-100'} keepDOM={false}>
                    <TabPane tab={<Title heading={5}>Overview</Title>} itemKey='1'>
                        <Row className='w-100'>
                            <Col sm={24} md={12}>
                                <Space vertical align='start' className='w-100' spacing='loose'>
                                    <br />
                                    <Paragraph
                                        ellipsis={{ rows: 3, expandable: true, collapsible: true }}
                                        style={{ width: '100%', whiteSpace: 'pre-line' }}
                                    >
                                        {mentor?.description}
                                    </Paragraph>
                                    <br />
                                    <Title heading={4}>Background</Title>
                                    <Card className='w-100'>
                                        <List
                                            className='w-100'
                                            dataSource={mentorBackgrounds}
                                            renderItem={item => (
                                                <List.Item>
                                                    {renderBackground(item)}
                                                </List.Item>
                                            )}
                                        />
                                    </Card>
                                    <br />
                                    <Title heading={4}>Experience</Title>
                                    <Card className='w-100'>
                                        <List
                                            className='w-100'
                                            dataSource={mentorExperiences}
                                            renderItem={item => (
                                                <List.Item>
                                                    {renderExperience(item)}
                                                </List.Item>
                                            )}
                                        />
                                    </Card>
                                </Space>
                            </Col>
                            <Col sm={0} md={2} />
                            <Col sm={24} md={10} style={{ paddingLeft: '5%' }}>
                                {editable() ? undefined : (
                                    <Space vertical align='start' className='w-100'>
                                        <br />
                                        <Card
                                            className='w-100'
                                            shadows='always'
                                        >
                                            <Meta
                                                title='Available Services'
                                                description='Book a service from the options below.'
                                            />
                                            <InfiniteScrollList
                                                getPage={getServicePage}
                                                renderItem={renderService}
                                            />
                                        </Card>
                                    </Space>
                                )}
                            </Col>
                        </Row>

                    </TabPane>
                    <TabPane
                        tab={<Title heading={5}>Reviews</Title>}
                        itemKey='3'
                    >
                        <div>test</div>
                    </TabPane>
                </Tabs>
            </Space><Modal
                title='Mentor Info'
                fullScreen
                visible={mentorInfoModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseMentorInfoModal(false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={mentorFormMetadata}
                        initEntity={initEntity}
                        handleSubmit={handleSubmit}
                        saving={saving}
                    />
                </div>

            </Modal>
        </>
    );
};
export default MentorProfile;