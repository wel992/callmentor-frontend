import { getEntityPage } from '@/api/models/generalEntity';
import { ServiceType } from '@/models/serviceType';
import { Skeleton, Space, TabPane, Tabs, Typography } from '@douyinfe/semi-ui';
import { useState, useEffect } from 'react';

const ServiceDetails = () => {
    const { Title, Text, Paragraph } = Typography;
    const [ serviceTypes, setServiceTypes ] = useState<ServiceType[]>([]);
    const [ loading, setLoading ] = useState(false);

    useEffect(() => {
        setLoading(true);
        getEntityPage('ServiceType')({
            page: 1,
            limit: 100,
        }).then((res) => {
            setServiceTypes(res.data);
            setLoading(false);
        });
    }, []);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <div className='content-container'>
            <Skeleton loading={loading} placeholder={placeholder} active>
                <Space vertical className='w-100' align='start' spacing={20}>
                    <br />
                    <Title heading={2}>Service Details</Title>
                    <Tabs tabPosition='left' type='button'>
                        {serviceTypes.map((serviceType, index) => (
                            <TabPane
                                tab={serviceType.name}
                                itemKey={index.toString()}
                            >
                                <div
                                    className='service-container semi-typography semi-typography-primary semi-typography-normal'
                                    dangerouslySetInnerHTML={{ __html: serviceType.descriptionHtml }}
                                    style={{ paddingLeft: '2rem' }}
                                />
                            </TabPane>
                        ))}
                    </Tabs>

                </Space>

            </Skeleton>
        </div>
    );
};

export default ServiceDetails;