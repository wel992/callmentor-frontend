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
                description={'Congratulations! You\'ve officially become a mentor. Now, you can start offering your services to mentees!'}
            />
            <Button
                theme='solid'
                type='primary'
                onClick={() => navigate('/mentor/services')}
            >
                Go to My Services
            </Button>
        </Space>
    );
};

export default MentorReviewDone;