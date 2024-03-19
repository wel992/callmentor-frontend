import { useEffect } from 'react';
import { Typography, Space, Tabs, TabPane, Button, Toast, Modal } from '@douyinfe/semi-ui';
import useMenteeProfileStore from '@/store/menteeProfileStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import menteeFormMetadata from '@/views/mentee-profile/mentee.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import MenteeCard from '@/components/mentee-card/MenteeCard';
import { menteeToMenteeCardData } from '@/store/components/menteeCardStore';
import Resumes from '@/views/cart/checkout/resumes';

const MenteeProfile = () => {
    const { Title, Text, Paragraph } = Typography;
    const { mentee, menteeInfoModalVisible, saving, initEntity } = useMenteeProfileStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);

    useEffect(() => {
        if (currentUser && currentUser.menteeId) {
            getEntitySelf('Mentee', currentUser.menteeId)().send().then((m) => {
                useMenteeProfileStore.setState((state) => {
                    state.mentee = m;
                    state.initEntity = generateInitEntity(m);
                });
            });
        }
    }, [currentUser]);

    const generateInitEntity = (menteeEntity) => {
        return {
            menteeId: menteeEntity.id,
            userId: menteeEntity.user?.id,
            firstName: menteeEntity.user?.firstName,
            lastName: menteeEntity.user?.lastName,
            avatarId: menteeEntity.user?.avatarId,
            avatar: menteeEntity.user?.avatar,
            schoolId: menteeEntity.schoolId,
            degreeId: menteeEntity.degreeId,
            fieldId: menteeEntity.fieldId,
            graduateAt: menteeEntity.graduateAt,
            linkedinUrl: menteeEntity.linkedinUrl,
        };
    };

    const openOrCloseMenteeInfoModal = (visible) => {
        useMenteeProfileStore.setState((state) => {
            state.menteeInfoModalVisible = visible;
        });
    };

    const handleSubmit = (values) => {
        save(values);
    };

    const save = async (values) => {
        useMenteeProfileStore.setState((state) => {
            state.saving = true;
        });
        const userEntity = {
            id: values.userId,
            firstName: values.firstName,
            lastName: values.lastName,
            avatarId: values.avatarId,
        };
        const menteeEntity = {
            id: values.menteeId,
            schoolId: values.schoolId,
            degreeId: values.degreeId,
            fieldId: values.fieldId,
            graduateAt: values.graduateAt,
            linkedinUrl: values.linkedinUrl,
        };

        await updateEntitySelf('User')(userEntity).send();
        await updateEntitySelf('Mentee')(menteeEntity).send();

        const newMenteeEntity = await getEntitySelf('Mentee', -1)().send();

        useMenteeProfileStore.setState((state) => {
            state.mentee = newMenteeEntity;
            state.initEntity = generateInitEntity(newMenteeEntity);
            state.saving = false;
            state.menteeInfoModalVisible = false;
        });
        Toast.success('Profile Saved Successfully!');
    };

    return (
        <div className='content-container'>
            <Space vertical align='start' className={'w-100'}>
                <MenteeCard {...menteeToMenteeCardData(mentee, true)} />
                <Button
                    theme='solid'
                    type='primary'
                    onClick={() => openOrCloseMenteeInfoModal(true)}
                >
                            Edit
                </Button>
                <Tabs type='line' className={'w-100'} keepDOM={false}>
                    <TabPane tab={<Title heading={4}>Info</Title>} itemKey='1'>
                        <Space spacing='loose' vertical align='start'>
                            <Space vertical align='start'>
                                <Text strong>School</Text>
                                <Text>{mentee?.school?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Degree</Text>
                                <Text>{mentee?.degree?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Field</Text>
                                <Text>{mentee?.field?.name}</Text>
                            </Space>
                            <Space vertical align='start'>
                                <Text strong>Graduate At</Text>
                                <Text>{isoStringToLocale(mentee?.graduateAt, false)}</Text>
                            </Space>
                        </Space>
                    </TabPane>
                    <TabPane tab={<Title heading={4}>Resumes</Title>} itemKey='2'>
                        <Resumes />
                    </TabPane>
                </Tabs>
            </Space>
            <Modal
                title='Mentee Info'
                fullScreen
                visible={menteeInfoModalVisible}
                footer={<></>}
                onCancel={() => openOrCloseMenteeInfoModal(false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={menteeFormMetadata}
                        initEntity={initEntity}
                        handleSubmit={handleSubmit}
                        saving={saving}
                    />
                </div>

            </Modal>
        </div>
    );
};
export default MenteeProfile;