import { Banner, Button, Space } from '@douyinfe/semi-ui';
import { useNavigate } from 'react-router-dom';

const MentorReviewDone = () => {
    const navigate = useNavigate();
    return (
        <Space vertical align='center' className='w-100'>
            <Banner
                className='w-100'
                closeIcon={null}
                type='success'
                description='Congratulations! You have successfully become a mentor. You can start using Callmentor!'
            />
            <Button
                theme='solid'
                type='primary'
                onClick={() => navigate('/mentor')}
            >
                Start
            </Button>
        </Space>
    );
};

export default MentorReviewDone;