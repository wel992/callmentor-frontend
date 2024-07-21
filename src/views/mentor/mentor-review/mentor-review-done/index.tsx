import { Banner, Button, Space, Spin, Typography } from '@douyinfe/semi-ui';
import { useNavigate } from 'react-router-dom';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { useEffect, useState } from 'react';

const MentorReviewDone = () => {
    const navigate = useNavigate();
    const { Text } = Typography;

    // const [ going, setGoing ] = useState(false);

    const goToServices = () => {
        // setGoing(true);
        fetchCurrentUser().then((user) => {
            navigate('/mentor/services');
            // setGoing(false);
        });
    };

    useEffect(() => {
        // fetchCurrentUser().then((user) => {
        //     console.log(user);
        // });
        goToServices();
    }, []);
    return (
        // <Space vertical align='center' className='w-100'>
        //     <Banner
        //         className='w-100'
        //         closeIcon={null}
        //         type='success'
        //         description={'Congratulations! You\'ve officially become a mentor. Now, you can start offering your services to mentees!'}
        //     />
        //     <Button
        //         theme='solid'
        //         type='primary'
        //         loading={going}
        //         onClick={goToServices}
        //     >
        //         Go to My Services
        //     </Button>
        // </Space>
        <div className='content-container'>
            <Space vertical align='center' className='w-100'>
                <br />
                <br />
                <Spin />
                <Text>Going to My Services...</Text>
            </Space>
        </div>
    );
};

export default MentorReviewDone;