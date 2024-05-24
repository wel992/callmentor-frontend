import { useEffect } from 'react';
import { checkStripeAccountLink, refreshStripeAccountLink } from '@/api/models/stripe';
import { Spin } from '@douyinfe/semi-ui';
import { useParams } from 'react-router-dom';

const StripeCallbackRefresh = () => {
    const { action } = useParams();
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
        <div className='w-100' style={{ textAlign: 'center' }}>
            <Spin />
        </div>
    );
};

export default StripeCallbackRefresh;