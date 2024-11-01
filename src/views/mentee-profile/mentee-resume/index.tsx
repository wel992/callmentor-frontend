// export default ResumeComponent;

import { IconArticle, IconDelete, IconEdit, IconPlus } from '@douyinfe/semi-icons';
import { Space, Typography, Card, Avatar, Modal, Button, Toast } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import { createEntitySelf, getEntitySelfPage, updateEntitySelf, deleteEntitySelf } from '@/api/models/generalEntity';
import FormBuilder from '@/components/formBuilder';
import { MenteeresumesFormMetadata } from '@/views/mentee-profile/mentee-resume/menteeresume.form';
import useCurrentUserStore from '@/store/currentUserStore';
import InfiniteScrollList from '@/components/infiniteScrollList';

const ResumeComponent = ({
    mentee,
    editable,
}) => {
    const { Meta } = Card;
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { Title, Paragraph } = Typography;
    const [ resumeModalVisible, setresumeModalVisible ] = useState(false);
    const [ saving, setSaving ] = useState(false);
    const [ resumeSelected, setresumeSelected ] = useState({});

    const getMenteeResumesPageConst = (page = 1) => {
        return getEntitySelfPage('Resume')({
            page: page,
            limit: 10,
        }).send();
    };

    const [ getMenteeResumesPage, setGetMenteeResumesPage ] = useState(() => getMenteeResumesPageConst);


    const edit = (resume) => {
        setresumeSelected(resume);
        setresumeModalVisible(true);
    };
    const deleteResume = (fileId: number) => {
        Modal.confirm({
            title: 'Delete Resume',
            content: 'Are you sure you want to delete this resume?',
            onOk: async () => {
                try {
                    if (!fileId) {
                        throw new Error('File ID not found');
                    }
                    await deleteEntitySelf('Resume', fileId)().send();
                    Toast.success('Resume deleted successfully!');
                    setGetMenteeResumesPage(() => getMenteeResumesPageConst);
                } catch (error) {
                    Toast.error('Failed to delete resume');
                }
            },
            okText: 'OK',
            cancelText: 'Cancel',
        });
    };


    // Render resume details
    const renderResume = (resume) => {
        const { jobTitle } = resume;
        const fileName = resume.file?.name;
        const currentResumeID = resume.id;
        if (!jobTitle || !fileName) {
            return null;
        }
        return (
            <Card
                className='w-100'
                bordered={false}
                bodyStyle={{ paddingLeft: '0', paddingRight: '0' }}
            >
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Meta
                            title={jobTitle}
                            description={fileName}
                            avatar={
                                <Avatar
                                    size='default'
                                    shape='square'
                                    color='orange'
                                >

                                    <IconArticle size='large' />

                                </Avatar>
                            }
                        />
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Space align='center' className='w-100'>
                            {editable ? (
                                <Button
                                    theme='solid'
                                    type='primary'
                                    onClick={() => edit(resume)}
                                    icon={<IconEdit />}
                                />
                            ) : undefined}
                            {editable ? (
                                <Button
                                    type='tertiary'
                                    className='no-bg-button'
                                    onClick={() => deleteResume(currentResumeID)}
                                    icon={<IconDelete />}
                                />
                            ) : undefined}
                        </Space>
                    </div>
                </div>



            </Card>
        );
    };


    const createNew = () => {
        setresumeSelected({});
        setresumeModalVisible(true);
    };

    const handleSubmit = (values) => {
        values.menteeId = currentUser?.menteeId;
        setSaving(true);
        const request =
            values.id && values.id > 0

                ? updateEntitySelf('Resume')(values)
                : createEntitySelf('Resume')(values);
        request.send().then(() => {
            Toast.success('Resume Saved Successfully!');
            setSaving(false);
            setresumeModalVisible(false);
            setGetMenteeResumesPage(() => getMenteeResumesPageConst);
        }).catch(() => {
            Toast.error('Failed to save resume');
            setSaving(false);
        });
    };


    // Cancel modal and reset state
    const handleCancel = () => {
        setresumeModalVisible(false);
        setresumeSelected({});
    };

    useEffect(() => {
        setGetMenteeResumesPage(() => getMenteeResumesPageConst);
    }, [mentee]);

    return (
        <>
            <Space vertical align='start' className='w-100'>
                <div className='flex-space-between'>
                    <Title heading={4}>Resumes</Title>
                    {editable ? (
                        <Button
                            theme='solid'
                            type='primary'
                            onClick={createNew}
                            icon={<IconPlus />}
                        />
                    ) : undefined}
                </div>
                <Card className='w-100'>
                    <InfiniteScrollList
                        getPage={getMenteeResumesPage}
                        renderItem={renderResume}
                        emptyContent='No Resume Found'
                    />
                </Card>

            </Space>
            <Modal
                title='Resume'
                fullScreen
                visible={resumeModalVisible}
                footer={null}
                onCancel={handleCancel}
            >
                <div style={{ height: '78vh', overflow: 'auto' }}>
                    <div className='content-container'>
                        <FormBuilder
                            fieldConfigs={MenteeresumesFormMetadata}
                            initEntity={resumeSelected}
                            handleSubmit={handleSubmit}
                            // validateFields={validate}
                            saving={saving}
                        />
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default ResumeComponent;
