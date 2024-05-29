import { getEntityPage } from '@/api/models/generalEntity';
import { ServiceType } from '@/models/serviceType';
import { Skeleton, Space, Typography } from '@douyinfe/semi-ui';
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
    // const html = `
    // <ul>
    //     <li>Goal: The mentor helps the mentee polish their resume for job applications and teaches them how to write an outstanding resume in the future.</li>
    //     <li>Time: 60 minutes</li>
    //     <li>
    //         Mentee Provides:
    //         <ul>
    //             <li>Resume and comments for the meeting</li>
    //         </ul>
    //     </li>
    //     <li>
    //         Mentor Tasks:
    //         <ul>
    //             <li>
    //                 Before the Meeting:
    //                 <ul>
    //                     <li>Review and polish the mentee’s resume.</li>
    //                     <li>Upload the reviewed resume into Cospace.</li>
    //                 </ul>
    //             </li>
    //             <li>
    //                 During the Meeting:
    //                 <ul>
    //                     <li>Walk through the resume with the mentee and make final adjustments.</li>
    //                 </ul>
    //             </li>
    //         </ul>
    //     </li>
    // </ul>
    // `;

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
                    <Title heading={2}>Service Details</Title>
                    {serviceTypes.map(serviceType => (
                        <Space vertical align='start' spacing={16}>
                            <Title heading={3}>{serviceType.name}</Title>
                            <div
                                className='service-container'
                                dangerouslySetInnerHTML={{ __html: serviceType.descriptionHtml }}
                            />
                        </Space>
                    ))}
                </Space>

            </Skeleton>
        </div>
    );
};

export default ServiceDetails;