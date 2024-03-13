import { useEffect } from 'react';
import { Typography, Space, Tabs, TabPane, Button, Toast, Modal } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getEntity, getEntityPage, getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import InfiniteScrollList from '@/components/infiniteScrollList';
import { IconCart } from '@douyinfe/semi-icons';
import { addItemToCart } from '@/store/cartStore';
import { displayServicePrice, getServiceDuration } from '@/store/components/serviceStore';

const MentorProfile = () => {
    const { Title, Text, Paragraph } = Typography;
    const { mentor, mentorInfoModalVisible, saving, initEntity, getServicePage } = useMentorProfileStore();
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

    const renderService = (service) => {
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

    return (
        <div className='content-container'>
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
                    <TabPane tab={<Title heading={4}>Description</Title>} itemKey='1'>
                        <Paragraph
                            style={{ whiteSpace: 'pre-line' }}
                        >
                            {mentor?.description}
                        </Paragraph>
                    </TabPane>
                    {editable() ? undefined : (
                        <TabPane
                            tab={<Title heading={4}>Services</Title>}
                            itemKey='2'
                            className={'w-100'}
                        >
                            <InfiniteScrollList
                                getPage={getServicePage}
                                renderItem={renderService}
                            />
                        </TabPane>
                    )}
                </Tabs>
            </Space>
            <Modal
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
        </div>
    );
};
export default MentorProfile;