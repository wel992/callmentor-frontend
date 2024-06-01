import { Banner, Button, Card, Skeleton, Space, Typography } from '@douyinfe/semi-ui';
import { useParams, useNavigate } from 'react-router-dom';
import { getPaymentSessionStatus } from '@/api/models/order';
import { useEffect, useState } from 'react';
import MenteePrep from '@/components/docs/menteePrep';

const OrderPlaced = () => {
    const navigate = useNavigate();
    const { Text } = Typography;
    const { paymentSessionId } = useParams();
    const [ status, setStatus ] = useState('');
    const [ loading, setLoading ] = useState(false);

    useEffect(() => {
        if (paymentSessionId) {
            setLoading(true);
            getPaymentSessionStatus(paymentSessionId)().send().then((result) => {
                console.log(result);
                setStatus(result.status);
                setLoading(false);
            });
        } else {
            setStatus('complete');
        }
    }, [paymentSessionId]);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
        </div>
    );

    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            {status === 'complete' ? (
                <Space vertical align='center' className='w-100' spacing={16}>
                    <Banner
                        closeIcon={null}
                        type='success'
                        description='Your order is placed successfully!'
                        className='w-100'
                    />
                    <Text>
                        You can check your order in Cospace:
                    </Text>
                    {/* <Button
                        style={{ height: '100px' }}
                        onClick={() => navigate('/cospace')}
                    >
                        <img
                            src='/cospace.jpg'
                            alt='Co-space'
                            className='clickable'
                            style={{ height: '80px' }}
                        />
                    </Button> */}
                    <Button
                        onClick={() => navigate('/cospace')}
                        type='primary'
                        size='large'
                        className='no-bg-button'
                    >
                        Go to Cospace
                    </Button>
                    <Card shadows='always' className='unclickable'>
                        <MenteePrep />
                    </Card>
                </Space>

            ) : (
                <Banner
                    closeIcon={null}
                    type='danger'
                    description='Your payment is not completed!'
                />
            )}
        </Skeleton>

    );
};

export default OrderPlaced;