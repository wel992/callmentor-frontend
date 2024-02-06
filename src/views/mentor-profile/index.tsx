import { useEffect } from 'react';
import { Col, Row, Image, Typography, Space, Tabs, TabPane, Button, Toast, Modal } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import { IconMapPinStroked, IconCart } from '@douyinfe/semi-icons';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getMentor, saveMentor } from '@/api/models/mentor';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import MentorService from '@/components/mentorService';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';

const MentorProfile = () => {
    const { Title, Text, Paragraph } = Typography;
    const { mentor, mentorInfoModalVisible, saving, initEntity } = useMentorProfileStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();

    useEffect(() => {
        let mentorId: number | undefined;
        if (id) mentorId = parseInt(id, 10);
        else mentorId = currentUser?.mentorId;
        if (mentorId) {
            getMentor(mentorId)().send().then((m) => {
                useMentorProfileStore.setState((state) => {
                    state.mentor = m;
                    state.initEntity = generateInitEntity(m);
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
            companyId: mentorEntity.companyId,
            locationId: mentorEntity.locationId,
            entryDate: mentorEntity.entryDate,
            linkedinUrl: mentorEntity.linkedinUrl,
        };
    }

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
            companyId: values.companyId,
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
                <Tabs type='button' className={'w-100'} keepDOM={false}>
                    <TabPane tab={<Title heading={4}>Info</Title>} itemKey='1'>
                        <Space spacing='loose' vertical align='start'>
                            <Space vertical align='start'>
                                <Text strong>Description</Text>
                                <Paragraph
                                    style={{ whiteSpace: 'pre-line' }}
                                >
                                    {mentor?.description}
                                </Paragraph>
                            </Space>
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
                    {editable() ? undefined : (
                        <TabPane
                            tab={<Title heading={4}>Service</Title>}
                            itemKey='2'
                            className={'w-100'}
                        >
                            <MentorService
                                mentorId={mentor?.id}
                                editable={editable()}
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