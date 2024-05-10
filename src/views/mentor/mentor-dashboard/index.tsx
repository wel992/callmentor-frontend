import { getExpressDashboard } from '@/api/models/stripe';
import { Button, Space, Spin, Typography } from '@douyinfe/semi-ui';
import { useState } from 'react';
const MentorDashboard = () => {
    const { Text } = Typography;
    const [ loading, setLoading ] = useState(false);

    const openDashboard = () => {
        setLoading(true);
        getExpressDashboard().send().then((result) => {
            window.open(result.url, '_blank');
            setLoading(false);
        });
    };

    return (
        <Space vertical className='w-100' align='center'>
            <Text>
                Open the dashboard to view your earnings and balance:
            </Text>
            <Button
                onClick={openDashboard}
                theme='solid'
                loading={loading}
            >
                Open Dashboard
            </Button>
        </Space>
    );
};

export default MentorDashboard;