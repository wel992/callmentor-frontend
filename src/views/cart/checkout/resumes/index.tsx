// create component for resumes
import React, { useEffect } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { resumesFormMetadata } from '@/views/cart/checkout/resumes/resumes.form';
import FormBuilder from '@/components/formBuilder';
import { getEntitySelf, updateEntitySelf } from '@/api/models/generalEntity';
import { Button, Space, Spin, Table, Toast, Typography } from '@douyinfe/semi-ui';
import Column from '@douyinfe/semi-ui/lib/es/table/Column';
import useCurrentUserStore from '@/store/currentUserStore';
import { IconUpload } from '@douyinfe/semi-icons';


const Resumes = ({ selectable = false }) => {
    const { Title, Text } = Typography;
    const { uploading, resumes, initEntity, resumeSelected } = useResumesStore();
    const currentUser = useCurrentUserStore(state => state.currentUser);

    const onChange = (values) => {
        if (values.resumes && values.resumes.length > 0) {
            const newResumeFileItem = values.resumes[0];
            if (newResumeFileItem.status === 'success') {
                // const newResumes = [ ...resumes, newResumeFileItem.response ];
                // const menteeDto = {
                //     id: currentUser?.menteeId,
                //     resumes: newResumes,
                // };
                // updateEntitySelf('Mentee')(menteeDto).send().then(() => {
                //     Toast.success('Resumes Uploaded!');
                //     useResumesStore.setState((state) => {
                //         state.resumes = newResumes;
                //         state.uploading = false;
                //         state.initEntity = {
                //             resumes: undefined,
                //         };
                //         state.resumeSelected = newResumeFileItem.response;
                //     });
                // });
                useResumesStore.setState((state) => {
                    state.uploading = false;
                    state.resumeSelected = newResumeFileItem.response;
                });
            } else if (newResumeFileItem.status === 'uploading') {
                useResumesStore.setState((state) => {
                    state.uploading = true;
                });
            }
        }
    };

    const renderSelectButton = (text, record, index) => {
        return (
            <Button
                theme={resumeSelected && resumeSelected.id === record.id ? 'solid' : 'light'}
                icon={<IconUpload />}
                onClick={() => {
                    useResumesStore.setState((state) => {
                        state.resumeSelected = record;
                    });
                }}
            >
                Upload
            </Button>
        );
    };

    useEffect(() => {
        // getEntitySelf('Mentee', -1)().send().then((m) => {
        //     useResumesStore.setState((state) => {
        //         state.resumes = m.resumes;
        //         console.log(m.resumes);
        //     });
        // });
    }, []);

    return (
        <Space vertical align='start' className='w-100'>
            <Title heading={4}>
                Submit a new resume:
            </Title>
            <FormBuilder
                fieldConfigs={resumesFormMetadata}
                initEntity={initEntity}
                onChange={onChange}
                saving={false}
            />
            { uploading ? <Spin /> : undefined }
            {/* <Title heading={4}>
                Or choose your existing resume:
            </Title>
            <Table dataSource={resumes} pagination={false}>
                {selectable && <Column title='' dataIndex='select' render={renderSelectButton} />}
                <Column title='Name' dataIndex='name' key='name' />
                <Column title='Size' dataIndex='size' key='size' />
                <Column title='Word Count' dataIndex='wordCount' key='wordCount' />
            </Table> */}
        </Space>
    );
};

export default Resumes;