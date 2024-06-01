// create component for resumes
import { useEffect } from 'react';
import useResumesStore from '@/store/components/resumesStore';
import { resumesFormMetadata } from '@/views/cart/checkout/resumes/resumes.form';
import FormBuilder from '@/components/formBuilder';
import { Banner, Space, Spin, Typography } from '@douyinfe/semi-ui';


const Resumes = ({ required = true, minWordCount = 0 }) => {
    const { Title, Text } = Typography;
    const { uploading, initEntity, resumeSelected } = useResumesStore();

    const onChange = (values) => {
        console.log('resume on change', values);
        if (values.resumeId && values.resumeId.length > 0) {
            const newResumeFileItem = values.resumeId[0];
            if (newResumeFileItem.status === 'success') {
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

        if (values.resumeId && values.resumeId.length === 0) {
            useResumesStore.setState((state) => {
                state.resumeSelected = undefined;
            });
        }
    };

    useEffect(() => {
        console.log('resumeselected', resumeSelected);
        if (resumeSelected) {
            useResumesStore.setState((state) => {
                state.initEntity.resumeId = resumeSelected.id;
                state.initEntity.resume = resumeSelected;
            });
        } else {
            useResumesStore.setState((state) => {
                state.initEntity.resumeId = undefined;
                state.initEntity.resume = undefined;
            });
        }
    }, []);

    return (
        <Space vertical align='start' className='w-100'>
            <Title heading={4}>
                Submit your resume{required ? '' : ' (optional)'}:
            </Title>
            <FormBuilder
                fieldConfigs={resumesFormMetadata}
                initEntity={initEntity}
                onChange={onChange}
                saving={false}
            />
            { uploading ? <Spin /> : undefined }
            { resumeSelected && resumeSelected.wordCount && (
                <Banner
                    type='info'
                    description={`Word Count: ${resumeSelected.wordCount}`}
                    closeIcon={null}
                />
            )}
            { resumeSelected && resumeSelected.wordCount < minWordCount && (
                <Banner
                    type='danger'
                    description={`Sorry, resumes must be at least ${minWordCount} words. Please upload a longer resume.`}
                    closeIcon={null}
                />
            )}

        </Space>
    );
};

export default Resumes;