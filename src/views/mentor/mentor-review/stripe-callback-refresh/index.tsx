import { useEffect } from 'react';
import { checkStripeAccountLink, refreshStripeAccountLink } from '@/api/models/stripe';
import { Space, Spin, Typography } from '@douyinfe/semi-ui';
import { useParams } from 'react-router-dom';

const StripeCallbackRefresh = () => {
    const { action } = useParams();
    const { Text } = Typography;
    useEffect(() => {
        let actionFunc;
        if (action === 'refresh') {
            actionFunc = refreshStripeAccountLink;
        } else if (action === 'callback') {
            actionFunc = checkStripeAccountLink;
        }
        if (actionFunc) {
            actionFunc().send().then((result) => {
                window.location.href = result.url;
            });
        }
    }, [action]);
    return (
        <div className='content-container'>
            <Space vertical align='center' className='w-100'>
                <br />
                <br />
                <Spin />
                <Text>Processing may take some time, please be patient.</Text>
            </Space>
        </div>
    );
};

export default StripeCallbackRefresh;