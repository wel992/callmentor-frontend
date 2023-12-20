import { useEffect } from 'react';
import { Col, Row, Image, Typography, Space, Tabs, TabPane, Button, Toast, Modal } from '@douyinfe/semi-ui';
import useMentorProfileStore from '@/store/mentorProfileStore';
import { IconMapPinStroked, IconCart } from '@douyinfe/semi-icons';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import mentorFormMetadata from '@/views/mentor-profile/mentor.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { useParams } from 'react-router-dom';
import { getMentor, saveMentor } from '@/api/modal/mentorProfile';
import MentorService from '@/components/mentorService';
import mentorProfileStyle from './mentor-profile.module.scss';
import cn from 'classnames';

const {
    mentorProfileTab,
} = mentorProfileStyle;

const MentorProfile = () => {
    // https://www.zaih.com/falcon/mentors/2bgykn8tsvm?from=tag_list&from_category=%E4%BA%92%E8%81%94%E7%BD%91%2B&from_content=%E5%90%8E%E7%AB%AF%E5%BC%80%E5%8F%91&from_order=default
    const { Title, Text, Paragraph } = Typography;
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
                <Row className={'w-100'}>
                    <Col xs={24} sm={24} md={8} lg={8} xl={8}>
                        <Image
                            width={200}
                            height={200}
                            src={mentor?.user?.avatar?.location}
                        />
                    </Col>
                    <Col xs={24} sm={24} md={16} lg={16} xl={16}>
                        <Space spacing={15} align='baseline' vertical>
                            <Title heading={3}>
                                {mentor?.user?.firstName} {mentor?.user?.lastName}</Title>
                            <Space spacing={1}>
                                <IconMapPinStroked color='tertiary' />
                                <Text size='small' type='tertiary'>{mentor?.location?.city}</Text>
                            </Space>
                            <Text>{mentor?.jobTitle?.name} at {mentor?.company?.name}</Text>
                            {editable()
                                ? (<Button
                                    theme='solid'
                                    type='primary'
                                    onClick={() => openOrCloseMentorInfoModal(true)}
                                >
                            Edit
                                </Button>) : undefined}

                        </Space>

                    </Col>
                </Row>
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