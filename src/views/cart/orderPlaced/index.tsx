import { Banner } from '@douyinfe/semi-ui';
import { useParams } from 'react-router-dom';
import { getPaymentSessionStatus } from '@/api/models/order';
import { useEffect, useState } from 'react';

const OrderPlaced = () => {
    const { paymentSessionId } = useParams();
    const [ status, setStatus ] = useState('');

    useEffect(() => {
        if (paymentSessionId) {
            getPaymentSessionStatus(paymentSessionId)().send().then((result) => {
                console.log(result);
                setStatus(result.status);
            });
        }
    }, [paymentSessionId]);
    return (
        <>
            <Banner
                closeIcon={null}
                type='success'
                description='Your order is placed successfully!'
            />
        </>

    );
};

export default OrderPlaced;