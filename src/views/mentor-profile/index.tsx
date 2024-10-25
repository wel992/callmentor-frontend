import { useEffect, useState } from 'react';
import { Typography, Space, Tabs, TabPane, Button, Toast, Modal, Col, Row, Card, List, Tag, Avatar, Switch, Skeleton } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getEntity, getEntityPage, getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import InfiniteScrollList from '@/components/infiniteScrollList';
import ExperienceComponent from '@/components/experience';
import ServiceCard from '@/components/serviceCard';
import UserAvatar from '@/components/userAvatar';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { getAvailableServices } from '@/api/models/service';
import ReviewComponent from '@/components/review';
import { Helmet } from 'react-helmet';

const MentorProfile = () => {
    const selfLinkedinPostContent = 'Hey students, I’m here to support you with any job-related questions on Callmentor. Let’s connect—book a session with me and start unlocking your career potential!';
    const { Meta } = Card;
    const { Title, Paragraph, Text } = Typography;
    const { mentor,
        mentorBackgrounds,
        mentorInfoModalVisible,
        saving,
        initEntity,
        getServicePage,
        getReviewPage,
    } = useMentorProfileStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();
    const [ editable, setEditable ] = useState(false);
    const [ loading, setLoading ] = useState(false);

    const generateBackground = mentorEntity => [
        {
            title: 'LinkedIn',
            description: (
                <Avatar
                    src={'/linkedin2.png'}
                    shape='square'
                    alt={mentorEntity.user?.firstName}
                    onClick={() => window.open(mentorEntity.linkedinUrl, '_blank')}
                />
            ),
        },
        {
            title: 'Expertise',
            description: (
                <Space
                    wrap
                    align='end'
                    style={{ justifyContent: 'right' }}
                >
                    {mentorEntity.expertise?.map(e => (
                        <Tag size='large' shape='circle' color='indigo'>
                            {e.name}
                        </Tag>
                    ))}
                </Space>
            ),
        },
        {
            title: 'Industry',
            description: (
                <Space
                    wrap
                    align='end'
                    style={{ justifyContent: 'right' }}
                >
                    {mentorEntity.field?.map(f => (
                        <Tag size='large' shape='circle' color='indigo'>
                            {f.name}
                        </Tag>
                    ))}
                </Space>
            ),
        },
        {
            title: 'Fluent in',
            description: (
                <Space
                    wrap
                    align='end'
                    style={{ justifyContent: 'right' }}
                >
                    {mentorEntity.language?.map(f => (
                        <Tag size='large' shape='circle' color='indigo'>
                            {f.name}
                        </Tag>
                    ))}
                </Space>
            ),
        },
    ];

    useEffect(() => {
        let mentorId: number | undefined;
        if (id) mentorId = parseInt(id, 10);
        else mentorId = currentUser?.mentorId;
        if (mentorId) {
            setLoading(true);
            getEntity('Mentor', mentorId)().send().then((m) => {
                useMentorProfileStore.setState((state) => {
                    state.mentor = m;
                    state.initEntity = generateInitEntity(m);
                    state.getServicePage = (page = 1) => {
                        return getAvailableServices(mentorId)().send();
                    };
                    state.getReviewPage = (page = 1) => {
                        return getEntityPage('Order')({
                            'page': page,
                            'limit': 10,
                            'filter.mentorId': `$eq:${mentorId}`,
                            'filter.review': '$not:$null',
                        }).send();
                    };
                    state.mentorBackgrounds = generateBackground(m);
                });
            }).finally(() => {
                setLoading(false);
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
            jobTypeId: mentorEntity.jobTypeId,
            entryDate: mentorEntity.entryDate,
            language: mentorEntity.language,
            linkedinUrl: mentorEntity.linkedinUrl,
            ifProvideReferral: mentorEntity.ifProvideReferral,
            hourlySalary: mentorEntity.hourlySalary,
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
            jobTypeId: values.jobTypeId,
            ifProvideReferral: values.ifProvideReferral,
            hourlySalary: values.hourlySalary,
        };

        await updateEntitySelf('User')(userEntity).send();
        await updateEntitySelf('Mentor')(mentorEntity).send();

        const newMentorEntity = await getEntitySelf('Mentor', -1)().send();

        useMentorProfileStore.setState((state) => {
            state.mentor = newMentorEntity;
            state.initEntity = generateInitEntity(newMentorEntity);
            state.mentorBackgrounds = generateBackground(newMentorEntity);
            state.saving = false;
            state.mentorInfoModalVisible = false;
        });
        Toast.success('Profile Saved Successfully!');
    };

    const referralSwitchOnChange = async (checked) => {
        useMentorProfileStore.setState((state) => {
            state.saving = true;
        });
        const newMentorDto = {
            id: mentor?.id,
            ifProvideReferral: checked,
            userId: currentUser?.id,
        };
        await updateEntitySelf('Mentor')(newMentorDto).send();

        useMentorProfileStore.setState((state) => {
            if (mentor) state.mentor = { ...mentor, ifProvideReferral: checked };
            state.saving = false;
        });
    };

    useEffect(() => {
        setEditable((currentUser && mentor && currentUser.mentorId === mentor.id) || false);
    }, [ currentUser, mentor ]);

    const renderService = (service) => {
        return <ServiceCard service={service} />;
    };

    const renderReview = (order) => {
        return (
            <Card className='w-100 unclickable' bordered>
                <Space vertical className='w-100' align='start'>
                    <Space align='center'>
                        <UserAvatar user={order.mentee?.user} />
                        <Text strong>{order.mentee?.user?.firstName} {order.mentee?.user?.lastName}</Text>
                        <Text type='tertiary' size='small'>{isoStringToLocale(order.reviewAt)}</Text>
                        <Tag color='indigo'>
                            {order.service?.serviceType?.name}
                        </Tag>
                    </Space>
                    <ReviewComponent
                        review={order.review}
                        response={order.mentorReviewResponse}
                        responseAt={order.responseAt}
                    />
                </Space>
            </Card>
        );
    };

    const renderBackground = background => (
        <Card
            className='w-100'
            bordered={false}
            bodyStyle={{ paddingLeft: '0', paddingRight: '0' }}
        >
            <div className='flex-space-between'>
                <Title heading={5}>{background.title}</Title>
                {background.description}
            </div>
        </Card>
    );

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            {/* <Helmet>
                <title>{mentor?.user ? `${mentor.user.firstName} ${mentor.user.lastName}` : ''}</title>
            </Helmet> */}
            <Space vertical align='start' className={'w-100'}>
                <MentorCard {...mentorToMentorCardData(mentor, true, false)} />
                <div className='flex-space-between'>
                    {editable ? (
                        <Button
                            theme='solid'
                            type='primary'
                            onClick={() => openOrCloseMentorInfoModal(true)}
                        >
                            Edit
                        </Button>
                    ) : (<div />)}

                    <Space align='center'>
                        {editable ? (
                            <>
                                <Text>Provide Referral</Text>
                                <Switch
                                    size='large'
                                    checked={mentor?.ifProvideReferral}
                                    loading={saving}
                                    onChange={referralSwitchOnChange}
                                />
                            </>
                        ) : (mentor?.ifProvideReferral && (
                            <Text strong>Provide Referral&nbsp;&nbsp;&nbsp;&nbsp;</Text>
                        ))}
                    </Space>
                </div>
                <br />
                <div className='flex-space-between'>
                    <div />
                    <Button
                        type='primary'
                        size='large'
                        theme='solid'
                        icon={<Avatar
                            src={'/linkedin.png'}
                            shape='square'
                            size='small'
                        />}
                        onClick={() => window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`${import.meta.env.VITE_APP_BASE_API || `https://${window.location.host}`}/mentor/profile/${id}`)}&text=${encodeURIComponent(editable ? selfLinkedinPostContent : '')}`, '_blank')}
                    >
                            Share on LinkedIn
                    </Button>
                </div>
                <br />
                <Tabs type='line' className={'w-100'} keepDOM={false}>
                    <TabPane tab={<Title heading={5}>Summary</Title>} itemKey='1'>
                        <Row className='w-100'>
                            <Col sm={24} md={editable ? 24 : 12}>
                                <Space vertical align='start' className='w-100' spacing='loose'>
                                    <br />
                                    <Paragraph
                                        ellipsis={{
                                            rows: 4,
                                            expandable: true,
                                            collapsible: true,
                                            expandText: '\nShow more',
                                            collapseText: '\nShow less',
                                        }}
                                        style={{
                                            width: '100%',
                                            whiteSpace: 'pre-line',
                                            fontSize: '1rem',
                                        }}
                                    >
                                        {mentor?.description}
                                    </Paragraph>
                                    <br />
                                    <Title heading={4}>Background</Title>
                                    <Card className='w-100'>
                                        <List
                                            className='w-100'
                                            dataSource={mentorBackgrounds}
                                            emptyContent='No background information yet.'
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
                                    <ExperienceComponent
                                        type='Experience'
                                        userId={mentor?.userId}
                                        mentor={mentor}
                                        mentee={undefined}
                                        editable={editable}
                                    />
                                    <ExperienceComponent
                                        type='Education'
                                        userId={mentor?.userId}
                                        mentor={mentor}
                                        mentee={undefined}
                                        editable={editable}
                                    />
                                </Space>
                            </Col>
                            <Col sm={0} md={2} />
                            <Col sm={24} md={10}>
                                {editable ? undefined : (
                                    <Space vertical align='start' className='w-100'>
                                        <br />
                                        <Card
                                            className='w-100 unclickable'
                                            shadows='always'
                                        >
                                            <Meta
                                                title={<Title heading={4}>Available Services</Title>}
                                            />
                                            <InfiniteScrollList
                                                getPage={getServicePage}
                                                renderItem={renderService}
                                                emptyContent='No services yet.'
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
                        <InfiniteScrollList
                            getPage={getReviewPage}
                            renderItem={renderReview}
                            emptyContent='No reviews yet.'
                        />
                    </TabPane>
                </Tabs>
            </Space><Modal
                title='Mentor Info'
                fullScreen
                visible={mentorInfoModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseMentorInfoModal(false)}
            >
                <div style={{ height: '78vh', overflow: 'auto' }}>
                    <div className='content-container'>
                        <FormBuilder
                            fieldConfigs={mentorFormMetadata}
                            initEntity={initEntity}
                            handleSubmit={handleSubmit}
                            saving={saving}
                        />
                    </div>
                </div>

            </Modal>
        </Skeleton>
    );
};
export default MentorProfile;