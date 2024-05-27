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
            <div
                key={1}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: 0,
                    paddingTop: '56.2225%',
                    paddingBottom: 0,
                    marginTop: '1.6em',
                    marginBottom: '0.9em',
                    overflow: 'hidden',
                    willChange: 'transform',
                }}
            >
                <iframe
                    loading='lazy'
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        top: 0,
                        left: 0,
                        border: 'none',
                        padding: 0,
                        margin: 0,
                        zIndex: '-1 !important',
                    }}
                    src='https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGZZCxtWc&#x2F;UT9ujp3Q60Fm-bzy9WGx6w&#x2F;view?embed'
                    allowfullscreen='allowfullscreen'
                    allow='fullscreen'
                />
            </div>


        ),
        (
            <div
                key={2}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: 0,
                    paddingTop: '56.2225%',
                    paddingBottom: 0,
                    boxShadow: '0 2px 8px 0 rgba(63,69,81,0.16)',
                    marginTop: '1.6em',
                    marginBottom: '0.9em',
                    overflow: 'hidden',
                    borderRadius: '8px',
                    willChange: 'transform',
                }}
            >
                <iframe
                    loading='lazy'
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        top: 0,
                        left: 0,
                        border: 'none',
                        padding: 0,
                        margin: 0,
                        zIndex: '-1 !important',
                    }}
                    src='https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGZdid5go&#x2F;P3L--GNgQkTYlDzQhWn_4Q&#x2F;view?embed'
                    allowfullscreen='allowfullscreen'
                    allow='fullscreen'
                />
            </div>


        ),
        (
            <div
                key={3}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: 0,
                    paddingTop: '56.2225%',
                    paddingBottom: 0,
                    boxShadow: '0 2px 8px 0 rgba(63,69,81,0.16)',
                    marginTop: '1.6em',
                    marginBottom: '0.9em',
                    overflow: 'hidden',
                    borderRadius: '8px',
                    willChange: 'transform',
                }}
            >
                <iframe
                    loading='lazy'
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        top: 0,
                        left: 0,
                        border: 'none',
                        padding: 0,
                        margin: 0,
                        zIndex: '-1 !important',
                    }}
                    src='https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGXvAUw0w&#x2F;x7zDg9vDwME2J4UnMp8sOg&#x2F;view?embed'
                    allowfullscreen='allowfullscreen'
                    allow='fullscreen'
                />
            </div>


        ),
        // (
        //     <div key={1} className={'flex-center'} style={{ height: '100%', backgroundColor: 'var(--semi-color-primary)' }}>
        //         <Space
        //             vertical
        //             align='start'
        //             style={{ maxWidth: 768, padding: '5%' }}
        //         >
        //             <Title heading={2} style={{ color: 'white' }}>Welcome</Title>
        //             <Title heading={1} style={{ color: 'white' }}>CallMentor</Title>
        //         </Space>
        //     </div>
        // ),
        // (
        //     <div
        //         key={2}
        //         className={'flex-center primary-secondary-color-background h-100'}
        //     >
        //         <Space
        //             vertical
        //             align='start'
        //             style={{ maxWidth: 768, padding: '5%' }}
        //         >
        //             <Title heading={2} style={{ color: 'white' }}>CallMentor</Title>
        //             <Paragraph style={{ color: 'white' }}>
        //                 Find the Mentor You Need.
        //             </Paragraph>
        //         </Space>
        //     </div>
        // ),
    ];

    const carouselLinks = [
        'https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGZZCxtWc&#x2F;UT9ujp3Q60Fm-bzy9WGx6w&#x2F;view?embed',
        'https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGZdid5go&#x2F;P3L--GNgQkTYlDzQhWn_4Q&#x2F;view?embed',
        'https:&#x2F;&#x2F;www.canva.com&#x2F;design&#x2F;DAGGXvAUw0w&#x2F;x7zDg9vDwME2J4UnMp8sOg&#x2F;view?embed',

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
                // speed={1500}
                // animation='fade'
                // autoPlay={{ interval: 2100, hoverToPause: true }}
                autoPlay={false}
            >
                {/* {carousels.map(carousel => carousel)} */}
                {carouselLinks.map((link, index) => (
                    <div
                        key={3}
                        style={{
                            position: 'relative',
                            width: '100%',
                            height: 0,
                            paddingTop: '56.2225%',
                            paddingBottom: 0,
                            boxShadow: '0 2px 8px 0 rgba(63,69,81,0.16)',
                            marginTop: '1.6em',
                            marginBottom: '0.9em',
                            overflow: 'hidden',
                            borderRadius: '8px',
                            willChange: 'transform',
                        }}
                    >
                        <iframe
                            loading='lazy'
                            style={{
                                position: 'absolute',
                                width: '100%',
                                height: '100%',
                                top: 0,
                                left: 0,
                                border: 'none',
                                padding: 0,
                                margin: 0,
                                zIndex: '-1 !important',
                            }}
                            src={link}
                            allowfullscreen='allowfullscreen'
                            allow='fullscreen'
                        />
                    </div>))}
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

