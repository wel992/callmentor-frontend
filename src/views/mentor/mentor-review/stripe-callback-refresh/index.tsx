import { useEffect } from 'react';
import { checkStripeAccountLink, refreshStripeAccountLink } from '@/api/models/stripe';
import { Spin } from '@douyinfe/semi-ui';
import { useParams } from 'react-router-dom';

const StripeCallbackRefresh = () => {
    const { entityType } = useParams();
    useEffect(() => {
        let action;
        if (entityType === 'refresh') {
            action = refreshStripeAccountLink;
        } else if (entityType === 'callback') {
            action = checkStripeAccountLink;
        }
        if (action) {
            action().send().then((result) => {
                window.location.href = result.url;
            });
        }
    }, [entityType]);
    return (
        <div className='w-100' style={{ textAlign: 'center' }}>
            <Spin />
        </div>
    );
};

export default StripeCallbackRefresh;