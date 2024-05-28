import { Avatar, Carousel, List, Space, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import moment from 'moment';
import { getEntityPage } from '@/api/models/generalEntity';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';

const Home = () => {
    const { Title, Paragraph, Text } = Typography;
    const [ mentors, setMentors ] = useState([]);

    useEffect(() => {
        const startDate = moment().add(2, 'd').format('YYYY-MM-DD');
        const endDate = moment().add(2, 'd').add(1, 'M').format('YYYY-MM-DD');
        const startIso = moment(startDate).toISOString();
        const endIso = moment(endDate).add(1, 'd').toISOString();
        getEntityPage('Mentor')({
            'page': 1,
            'limit': 5,
            'filter.service.timeslotsAvailable.start': `$btw:${startIso},${endIso}`,
            'filter.serviceForSearch.timeslotsAvailable.start': `$btw:${startIso},${endIso}`,
            'filter.service.isAvailable': true,
            'filter.serviceForSearch.isAvailable': true,
        }).send().then((result) => {
            return setMentors(result.data);
        });
    }, []);
    const carousels = [
        (
            <iframe
                loading='lazy'
                key={1}
                src='https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGZZCxtWc&#x2F;UT9ujp3Q60Fm-bzy9WGx6w&#x2F;view?embed'
                allowFullScreen
                allow='fullscreen'
            />
        ),
        (
            <iframe
                loading='lazy'
                key={2}
                src='https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGZdid5go&#x2F;P3L--GNgQkTYlDzQhWn_4Q&#x2F;view?embed'
                allowFullScreen
                allow='fullscreen'
            />
        ),
        (
            <iframe
                loading='lazy'
                key={3}
                src='https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGXvAUw0w&#x2F;x7zDg9vDwME2J4UnMp8sOg&#x2F;view?embed'
                allowFullScreen
                allow='fullscreen'
            />
        ),
    ];

    const renderItem = mentor => (
        <MentorCard {...mentorToMentorCardData(mentor)} />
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
                    <List.Item className='h-100'>
                        {renderItem(item)}
                    </List.Item>
                )}
            />
        </Space>
    );
};
export default Home;

