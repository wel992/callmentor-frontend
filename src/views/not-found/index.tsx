import { Space, Typography, Button } from '@douyinfe/semi-ui';
import { IconClear } from '@douyinfe/semi-icons';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
    const navigate = useNavigate();
    const { Title, Text } = Typography;

    return (
        <div className='content-container'>
            <Space vertical align='center' spacing='loose' className='w-100'>
                <br />
                <span
                    style={{
                        fontSize: '90px',
                        color: 'var(--semi-color-danger)',
                    }}
                >
                    <IconClear size='inherit' />
                </span>
                <Title heading={2}>404</Title>
                <Text style={{ fontSize: '25px' }}>OOPS...PAGE NOT FOUND </Text>
                <br />
                <Button
                    theme='solid'
                    type='primary'
                    onClick={() => navigate('/')}
                    size='large'
                    className='wide-button'
                >
                    Back to Home
                </Button>
            </Space>
        </div>
    );
};

export default NotFound;