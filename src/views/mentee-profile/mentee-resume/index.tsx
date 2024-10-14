// export default ResumeComponent;

import { IconArticle, IconPlusCircle } from '@douyinfe/semi-icons';
import { Space, Typography, Card, List, Avatar, Tag, Modal, Button, Toast } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import { createEntitySelf, getEntitySelfPage, getEntity, getEntityPage, updateEntitySelf,deleteEntity, deleteEntitySelf } from '@/api/models/generalEntity';
import FormBuilder from '@/components/formBuilder';
import { MenteeresumesFormMetadata } from "@/views/mentee-profile/mentee-resume/menteeresume.form";
import useCurrentUserStore from '@/store/currentUserStore';
import useMenteeResumeStore  from '@/store/menteeResumeStore';
const ResumeComponent = ({
    type,
    userId,
    mentor,
    mentee,
    editable,
}) => {
    const { Meta } = Card;
    const currentUser = useCurrentUserStore(state => state.currentUser);
    const { Title, Paragraph } = Typography;
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [formMetadata, setFormMetadata] = useState<any[]>([]);
    const [resumeModalVisible, setresumeModalVisible] = useState(false);
    const [saving, setSaving] = useState(false);
    const [resumeSelected, setresumeSelected] = useState({});

 
    // const resumeValidate = (values) => {
    //     if (!values) return { jobTitle: 'Job title is required', file: 'File is required', menteeId: 'Mentee is required' };
    //     const error = {
    //         jobTitle: !values?.jobTitle ? 'Job title is required' : undefined,
    //         file: !values?.file ? 'File is required' : undefined,
    //         menteeId: !values?.menteeId ? 'Mentee is required' : undefined,
    //     } as any;

    //     return error.jobTitle || error.file || error.menteeId ? error : null;
    // };

    const edit = (resume) => {

        if(resume.fromParent){
            useMenteeResumeStore.setState((state)=>{
                state.resumeModalVisible=true;
            })
            
        }
        else{
            setresumeSelected(resume);  
            setresumeModalVisible(true); 
        }

       
    };
    const deleteResume = (fileId: number) => {
        console.log('Deleting resume with fileId:', fileId);
        console.log(fileId)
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
                    init();  
                } catch (error) {
                    Toast.error('Failed to delete resume');
                }
            },
        });
    };
    

    // Render resume details
    const renderResume = (resume) => {
        const jobTitle = resume.jobTitle ;
        const fileName = resume.file?.name ;
        const currentResumeID  = resume.id;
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
                                    
                                    <IconArticle size='large'/>
                                   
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
                                >
                                    Edit
                                </Button>
                            ) : undefined}
                        </Space>
                </div>
                <div className='flex-left-right-right-container'>
                        <Space align='center' className='w-100'>
                          
                            {editable ? (
                                <Button
                                    theme='solid'
                                    type='primary'
                                    onClick={() => deleteResume(currentResumeID)}
                                >
                                    Delete
                                </Button>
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

    const init = async () => {
        try {
            if (userId) {
                setFormMetadata(MenteeresumesFormMetadata);
                setLoading(true);
                const resumeResult = await getEntitySelfPage('Resume')({
                    page: 1,
                }).send();

                let resume = resumeResult?.data ?? [];

                if (mentee) {
                    const menteeresume = {
                        jobTitle: mentee.jobTitle,
                        file: mentee.file,
                    };
                    resume = [menteeresume, ...resume];
                }

                setData(resume);
            }
        } catch (error) {
            Toast.error('Failed to load resumes');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (values) => {
        values.menteeId = currentUser?.menteeId;
        setSaving(true);
        const request =
            values.id && values.id > 0

                ? updateEntitySelf('Resume')(values)
                : createEntitySelf('Resume')(values);
        request.send().then(() => {
            Toast.success(`${type} Saved Successfully!`);
            setSaving(false);
            setresumeModalVisible(false);
            init();
        }).catch(() => {
            Toast.error('Failed to save resume');
            setSaving(false);
        });
        console.log(values)
    };


    // Cancel modal and reset state
    const handleCancel = () => {
        setresumeModalVisible(false);
        setresumeSelected({});
    };

    useEffect(() => {
        init();
    }, [type, userId, mentor, mentee]);

    return (
        <>
            <Space vertical align='start' className='w-100'>
                <Space>
                    <Title heading={4}>{type}</Title>
                    {editable ? (
                        <Button
                            theme='solid'
                            type='primary'
                            onClick={createNew}
                            icon={<IconPlusCircle />}
                        >
                            Add
                        </Button>
                    ) : undefined}
                </Space>
                <Card className='w-100'>
                    <List
                        className='w-100'
                        dataSource={data}
                        loading={loading}
                        renderItem={item => (
                            <List.Item
                                style={{ paddingLeft: '0', paddingRight: '0' }}
                            >
                                {type === 'Resume' ? renderResume(item) : undefined}
                            </List.Item>
                        )}
                    />
                </Card>
            </Space>
            <Modal
                title={type}
                fullScreen
                visible={resumeModalVisible}
                footer={null}
                onCancel={handleCancel}
            >
                <div style={{ height: '78vh', overflow: 'auto' }}>
                    <div className='content-container'>
                        <FormBuilder
                            fieldConfigs={formMetadata}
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
