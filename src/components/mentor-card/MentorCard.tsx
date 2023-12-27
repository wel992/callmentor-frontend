import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Image } from '@douyinfe/semi-ui';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import cn from 'classnames';
import { FC, useMemo } from 'react';

import mentorCardStyle from './mentor-card.module.scss';
import { useNavigate } from 'react-router-dom';

import { MentorCardData } from '@/models/mentor';

const {
    coverLayout,
    coverWrapper,
    mentorCardWrapper,
    coverImage,
} = mentorCardStyle;

const MentorCard: FC<MentorCardData> = ({
    id,
    coverSrc,
    coverAlt = 'example',
    name = 'Mentor',
    location,
    jobTitle,
    tags = [],
    isHorizontal = false,
}) => {
    const navigate = useNavigate();

    const handleClickCard = () => {
        !!id && id > 0 && navigate(`/mentor-profile/${id}`);
    };

    const contentAreaHeaderElement = useMemo(() => (
        <div className={cn('headerWrapper')}>
            <Space spacing={15} align='baseline'>
                <Title heading={3}>{name}</Title>
                <Space spacing={1} style={{ color: '#acacac' }}>
                    <IconMapPinStroked />
                    <Text size='small' style={{ color: '#acacac' }}>{location}</Text>
                </Space>
            </Space>
        </div>
    ), [ name, location ]);

    const contentAreaContentElement = useMemo(() => (
        <Space vertical align='start' spacing={15}>
            <Text strong ellipsis={{ rows: 2 }}>{jobTitle}</Text>
            <Space className={cn('tags')} wrap>
                {tags.map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
            </Space>
        </Space>
    ), [ jobTitle, tags.length ]);

    return (
        <div className={cn(mentorCardWrapper)} onClick={handleClickCard}>
            <Row className={'w-100'}>
                <Col xs={24} sm={isHorizontal ? 8 : 24}>
                    <div className={cn(coverLayout)}>
                        <div className={cn(coverWrapper)}>
                            <Image
                                alt={coverAlt}
                                src={coverSrc}
                                width={'100%'}
                                height={300}
                            />
                        </div>
                    </div>
                </Col>
                <Col xs={24} sm={isHorizontal ? 16 : 24}>

                    <Card
                        headerLine={false}
                        header={contentAreaHeaderElement}
                        bordered={false}
                        bodyStyle={{ padding: 0 }}
                        headerStyle={{ padding: '10px 0' }}
                        style={{ padding: '5px 20px' }}
                    >
                        {contentAreaContentElement}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default MentorCard;