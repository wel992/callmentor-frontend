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
import { IconApartment, IconLikeHeart } from '@douyinfe/semi-icons';
import { addItemToCart } from '@/store/cartStore';
import { displayMonthYear } from '@/utils/dateTimeHelper';
import { servicePriceDisplay } from '@/store/components/mentorServiceStore';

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
                        {
                            title: 'Expertise',
                            description: (
                                <Space wrap>
                                    {m.expertise?.map(e => (
                                        <Tag size='large' color='cyan'>
                                            <Title heading={6}>{e.name}</Title>
                                        </Tag>
                                    ))}
                                </Space>
                            ),
                        },
                        {
                            title: 'Industry',
                            description: (
                                <Space wrap>
                                    {m.field?.map(f => (
                                        <Tag size='large' color='cyan'>
                                            <Title heading={6}>{f.name}</Title>
                                        </Tag>
                                    ))}
                                </Space>
                            ),
                        },
                        {
                            title: 'Language',
                            description: (
                                <Space wrap>
                                    {m.language?.map(f => (
                                        <Tag size='large' color='cyan'>
                                            <Title heading={6}>{f.name}</Title>
                                        </Tag>
                                    ))}
                                </Space>
                            ),
                        },
                    ];
                    state.mentorExperiences = [
                        {
                            company: m.company,
                            title: m.jobTitle?.map(jobTitle => jobTitle.name).join(', '),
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
            jobTitle: mentorEntity.jobTitle,
            field: mentorEntity.field,
            expertise: mentorEntity.expertise,
            company: mentorEntity.company,
            locationId: mentorEntity.locationId,
            entryDate: mentorEntity.entryDate,
            language: mentorEntity.language,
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
            jobTitle: values.jobTitle,
            field: values.field,
            expertise: values.expertise,
            company: values.company,
            locationId: values.locationId,
            entryDate: values.entryDate,
            linkedinUrl: values.linkedinUrl,
            language: values.language,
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

    const renderService = (service) => {
        return (
            <Card className='w-100'>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Meta
                            title={service.serviceType?.name}
                            description={(
                                <Space vertical align='start' className='w-100'>
                                    <Paragraph
                                        ellipsis={{
                                            rows: 3,
                                            expandable: true,
                                            collapsible: true,
                                            expandText: ' Show more',
                                            collapseText: ' Show less',
                                        }}
                                        style={{ width: '100%', whiteSpace: 'pre-line' }}
                                    >
                                        {service?.description}
                                    </Paragraph>
                                    {servicePriceDisplay(service)}
                                </Space>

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
        <Card
            className='w-100'
            bordered={false}
            bodyStyle={{ paddingLeft: '0', paddingRight: '0' }}
        >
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
        <Card
            className='w-100'
            bordered={false}
            bodyStyle={{ paddingLeft: '0', paddingRight: '0' }}
        >
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    <Meta
                        title={experience.company}
                        description={experience.title}
                        avatar={
                            <Avatar
                                size='default'
                                shape='square'
                            >
                                <IconApartment />
                            </Avatar>
                        }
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
                            <Col sm={24} md={editable() ? 24 : 12}>
                                <Space vertical align='start' className='w-100' spacing='loose'>
                                    <br />
                                    <Paragraph
                                        ellipsis={{
                                            rows: 3,
                                            expandable: true,
                                            collapsible: true,
                                            expandText: ' Show more',
                                            collapseText: ' Show less',
                                        }}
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
                                                <List.Item
                                                    style={{ paddingLeft: '0', paddingRight: '0' }}
                                                >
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
                                                <List.Item
                                                    style={{ paddingLeft: '0', paddingRight: '0' }}
                                                >
                                                    {renderExperience(item)}
                                                </List.Item>
                                            )}
                                        />
                                    </Card>
                                </Space>
                            </Col>
                            <Col sm={0} md={2} />
                            <Col sm={24} md={10}>
                                {editable() ? undefined : (
                                    <Space vertical align='start' className='w-100'>
                                        <br />
                                        <Card
                                            className='w-100'
                                            shadows='always'
                                        >
                                            <Meta
                                                title='Available Services'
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