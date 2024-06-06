// create component for resumes
import { useEffect } from 'react';
import useCommentsStore from '@/store/components/commentsStore';
import { commentFormMetadata } from '@/views/cart/checkout/comments/comment.form';
import FormBuilder from '@/components/formBuilder';
import { Banner, Space, Typography } from '@douyinfe/semi-ui';


const Comments = ({ required = true, startChecking = false }) => {
    const { Title, Text } = Typography;
    const { initEntity, comment } = useCommentsStore();

    const onChange = (values) => {
        // console.log('comment on change', values);
        useCommentsStore.setState((state) => {
            state.comment = values.comment;
        });
    };

    useEffect(() => {
        // console.log('comment', comment);
        useCommentsStore.setState((state) => {
            state.initEntity.comment = comment;
        });
    }, []);

    return (
        <Space vertical align='start' className='w-100'>
            <Title heading={4}>
                Pre Meeting Comment:
            </Title>
            <FormBuilder
                fieldConfigs={commentFormMetadata}
                initEntity={initEntity}
                onChange={onChange}
                saving={false}
            />
            { startChecking && !comment && (
                <div className='w-100'>
                    <Banner
                        type='danger'
                        description='Please enter a comment'
                        closeIcon={null}
                        fullMode={false}
                        className='bg-color-transparent'
                    />
                </div>
            )}
        </Space>
    );
};

export default Comments;