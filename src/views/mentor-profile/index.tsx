import { useEffect } from 'react';
import { Col, Row, Image, Typography, Space, Tabs, TabPane, Button, Toast, Modal } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import { IconMapPinStroked, IconCart } from '@douyinfe/semi-icons';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getMentor, saveMentor } from '@/api/models/mentorProfile';
import MentorService from '@/components/mentorService';
import mentorProfileStyle from './mentor-profile.module.scss';
import cn from 'classnames';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';

const {
    mentorProfileTab,
} = mentorProfileStyle;

const MentorProfile = () => {
    const { Title, Text, Paragraph } = Typography;
    // const mentor = useMentorProfileStore(state => state.mentor);
    const mentor = useMentorProfileStore(state => state.mentor);
    const mentorInfoModalVisible = useMentorProfileStore(state => state.mentorInfoModalVisible);
    const saving = useMentorProfileStore(state => state.saving);
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();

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

    const editable = () => {
        return currentUser && mentor && currentUser.mentorId === mentor.id;
    };

    return (
        <div className='content-container'>
            <Space vertical align='start' className={'w-100'}>
                {/* <MentorCard {...mentorToMentorCardData(mentor, true)} /> */}
                <MentorCard isHorizontal />
                {editable()
                    ? (<Button
                        theme='solid'
                        type='primary'
                        onClick={() => openOrCloseMentorInfoModal(true)}
                    >
                            Edit
                    </Button>) : undefined}
                <Tabs type='button' className={'w-100'} keepDOM={false}>
                    <TabPane tab='Info' itemKey='1' className={cn(mentorProfileTab)}>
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
                        <MentorService mentorId={mentor?.id} editable={editable()} />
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
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <FormBuilder
                        fieldConfigs={mentorFormMetadata}
                        initEntity={mentor ? { ...mentor, ...mentor?.user } : undefined}
                        handleSubmit={handleSubmit}
                        saving={saving}
                    />
                </div>

            </Modal>
        </div>
    );
};
export default MentorProfile;