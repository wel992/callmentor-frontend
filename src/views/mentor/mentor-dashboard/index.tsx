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
            <Text>
            Powered by 
            
            <a href="https://stripe.com/en-ca"> 
                        <img src="https://cdn-icons-png.flaticon.com/128/5968/5968382.png" 
                  style={{width:'50px',height:'50px', verticalAlign:'middle', marginInline:'8px'
              }}>
                        </img>
                       </a>
            </Text>
           
        </Space>

        
    );
};

export default MentorDashboard;