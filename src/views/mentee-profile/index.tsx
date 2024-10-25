import { useEffect, useState } from 'react';
import { Typography, Space, Tabs, TabPane, Button, Toast, Modal, Skeleton } from '@douyinfe/semi-ui';
import useMenteeProfileStore from '@/store/menteeProfileStore';
import menteeFormMetadata from '@/views/mentee-profile/mentee.form';
import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore, { fetchCurrentUser } from '@/store/currentUserStore';
import { getEntity, updateEntitySelf } from '@/api/models/generalEntity';
import MenteeCard from '@/components/mentee-card/MenteeCard';
import { menteeToMenteeCardData } from '@/store/components/menteeCardStore';
import ExperienceComponent from '@/components/experience';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ResumeComponent from '@/views/mentee-profile/mentee-resume/index';
const MenteeProfile = () => {
    const navigate = useNavigate();
    const { Title } = Typography;
    const { mentee, menteeInfoModalVisible, saving, initEntity } = useMenteeProfileStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { id } = useParams();
    const [ searchParams, setSearchParams ] = useSearchParams();
    const [ editable, setEditable ] = useState(false);
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        // console.log('mentee profile useEffect', currentUser);
        let menteeId: number | undefined;
        if (id) menteeId = parseInt(id, 10);
        else menteeId = currentUser?.menteeId;
        if (menteeId) {
            setLoading(true);
            getEntity('Mentee', menteeId)().send().then((m) => {
                useMenteeProfileStore.setState((state) => {
                    state.mentee = m;
                    state.initEntity = generateInitEntity(m);
                    state.menteeInfoModalVisible = searchParams.get('openEdit') === '1' && currentUser?.menteeId === m.id;
                });
                setLoading(false);
            });
        }
    }, [ id, currentUser ]);

    useEffect(() => {
        setEditable((currentUser && mentee && currentUser.menteeId === mentee.id) || false);
    }, [ currentUser, mentee ]);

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
            major: menteeEntity.major,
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
        // fill in empty values
        if (!values.graduateAt) {
            values.graduateAt = null;
        }
        if (!values.linkedinUrl) {
            values.linkedinUrl = null;
        }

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
            major: values.major,
            graduateAt: values.graduateAt,
            linkedinUrl: values.linkedinUrl,
        };

        await updateEntitySelf('User')(userEntity).send();
        await updateEntitySelf('Mentee')(menteeEntity).send();

        if (searchParams.get('openEdit') === '1') {
            navigate('/profile');
        }

        await fetchCurrentUser();

        useMenteeProfileStore.setState((state) => {
            state.saving = false;
            state.menteeInfoModalVisible = false;
        });

        Toast.success('Profile Saved Successfully!');
    };

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            <div className='content-container'>
                <Space vertical align='start' className={'w-100'}>
                    <MenteeCard {...menteeToMenteeCardData(mentee, true, false)} />
                    {editable && (
                        <Button
                            theme='solid'
                            type='primary'
                            onClick={() => openOrCloseMenteeInfoModal(true)}
                        >
                            Edit
                        </Button>
                    )}

                    <Tabs type='line' className={'w-100'} keepDOM={false}>
                        <TabPane tab={<Title heading={5}>Overview</Title>} itemKey='1'>
                            <Space
                                spacing='loose'
                                vertical
                                align='start'
                                className='w-100'
                            >
                                <br />
                                <ExperienceComponent
                                    type='Experience'
                                    userId={mentee?.userId}
                                    mentor={undefined}
                                    mentee={mentee}
                                    editable={editable}
                                />
                                <ExperienceComponent
                                    type='Education'
                                    userId={mentee?.userId}
                                    mentor={undefined}
                                    mentee={mentee}
                                    editable={editable}
                                />
                            </Space>
                        </TabPane>
                        {editable && <TabPane tab={<Title heading={5}>Resumes</Title>} itemKey='2'>
                            <Space
                                spacing='loose'
                                vertical
                                align='start'
                                className='w-100'
                            >
                                <br />
                                <ResumeComponent
                                    mentee={mentee}
                                    editable={editable}
                                />
                            </Space>
                        </TabPane>}
                    </Tabs>
                </Space>
                <Modal
                    title='Mentee Info'
                    fullScreen
                    visible={menteeInfoModalVisible}
                    footer={<></>}
                    onCancel={() => openOrCloseMenteeInfoModal(false)}
                >
                    <div style={{ height: '78vh', overflow: 'auto' }}>
                        <div className='content-container' >
                            <FormBuilder
                                fieldConfigs={menteeFormMetadata}
                                initEntity={initEntity}
                                handleSubmit={handleSubmit}
                                saving={saving}
                            />
                        </div>
                    </div>


                </Modal>
            </div>
        </Skeleton>
    );
};
export default MenteeProfile;