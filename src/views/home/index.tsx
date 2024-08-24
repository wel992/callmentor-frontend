import { Carousel, List, Space, Typography, Skeleton } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import moment from 'moment';
import { mentorSearch } from '@/api/models/mentor';
import MentorCard from '@/components/mentor-card/MentorCard';
import MentorCardV2 from '@/components/mentorCardV2';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';

const Home = () => {
    const { Title, Paragraph, Text } = Typography;
    const [ mentors, setMentors ] = useState([]);
    const [ loading, setLoading ] = useState(false);

    useEffect(() => {
        setLoading(true);
        const startDate = moment().add(2, 'd').format('YYYY-MM-DD');
        const endDate = moment().add(2, 'd').add(1, 'M').format('YYYY-MM-DD');
        const startIso = moment(startDate).toISOString();
        const endIso = moment(endDate).add(1, 'd').toISOString();
        mentorSearch({
            startTimeRange: [ startIso, endIso ],
        }).send().then((result) => {
            setMentors(result.data);
            setLoading(false);
        });
    }, []);

    const carousels = [
        (
            <img src='/banner1.jpg' alt='banner1' />
        ),
        (
            <img src='/banner2.jpg' alt='banner2' />
        ),
        (
            <img src='/banner3.jpg' alt='banner3' />
        ),
    ];

    const renderItem = mentor => (
        <MentorCardV2 {...mentorToMentorCardData(mentor)} />
    );

    const placeholder = (
        <div className='flex-center'>
            <Skeleton.Image style={{ width: '32%', height: '40vh' }} />
            <Skeleton.Image style={{ width: '32%', height: '40vh', marginLeft: '2%' }} />
            <Skeleton.Image style={{ width: '32%', height: '40vh', marginLeft: '2%' }} />
        </div>
    );

    return (
        <Space vertical align='start' className='w-100'>
            <Carousel
                className='carousel-container'
                showArrow={false}
                indicatorPosition={'center'}
                indicatorSize={'small'}
                theme='dark'
                arrowType={'hover'}
                speed={1500}
                animation='fade'
                autoPlay={{ interval: 2100, hoverToPause: true }}
            >
                {carousels.map(carousel => carousel)}
            </Carousel>
            <br />
            <Skeleton loading={loading} placeholder={placeholder} className='w-100' active>
                <List
                    grid={{
                        gutter: [ 24, 24 ],
                        xxl: { span: 6 },
                        xl: { span: 8 },
                        lg: { span: 8 },
                        md: { span: 12 },
                        sm: { span: 24 },
                    }}
                    className='w-100'
                    dataSource={mentors}
                    renderItem={item => (
                        <List.Item className='flex-center'>
                            {renderItem(item)}
                        </List.Item>
                    )}
                />
                {/* <div className='w-100' style={{ overflowX: 'auto' }}>
                    <List
                        layout='horizontal'
                        className='w-100'
                        dataSource={mentors}
                        renderItem={item => (
                            <List.Item className='h-100'>
                                {renderItem(item)}
                            </List.Item>
                        )}
                    />
                </div> */}
            </Skeleton>
        </Space>
    );
};
export default Home;

