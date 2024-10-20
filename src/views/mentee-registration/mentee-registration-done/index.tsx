import { Banner, Button, Space, Spin, Typography } from '@douyinfe/semi-ui';
import { useNavigate } from 'react-router-dom';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { useEffect, useState } from 'react';
import { IconTickCircle } from '@douyinfe/semi-icons';

const MenteeRegistrationDone = () => {
    const navigate = useNavigate();
    const { Title, Text } = Typography;

    const [ going, setGoing ] = useState(false);

    const goToHome = () => {
        setGoing(true);
        fetchCurrentUser().then((user) => {
            navigate('/');
            setGoing(false);
        });
    };

    return (
        <Space vertical align='center' spacing='loose' className='w-100'>
            <br />
            <span
                style={{
                    fontSize: '90px',
                    color: 'var(--semi-color-success)',
                }}
            >
                <IconTickCircle size='inherit' />
            </span>
            <Title heading={2}>Congratulations!</Title>
            <Text style={{ fontSize: '25px' }}>You have successfully signed up as a mentee!</Text>
            <br />
            <Button
                theme='solid'
                type='primary'
                loading={going}
                onClick={goToHome}
                size='large'
                className='wide-button'
            >
                Start Mentee Journey
            </Button>
        </Space>
        // <div className='content-container'>
        //     <Space vertical align='center' className='w-100'>
        //         <br />
        //         <br />
        //         <Spin />
        //         <Text>Going to My Services...</Text>
        //     </Space>
        // </div>
    );
};

export default MenteeRegistrationDone;