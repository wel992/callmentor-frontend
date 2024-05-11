import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Typography, Image, Avatar } from '@douyinfe/semi-ui';
import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MentorCardData } from '@/models/mentor';
import UserCard from '@/components/user-card/UserCard';

const { Text, Title, Paragraph } = Typography;

const MentorCard: FC<MentorCardData> = ({
    id,
    coverSrc,
    coverAlt = 'example',
    name = 'Mentor Loading...',
    location,
    jobTitle,
    company,
    tags = [],
    tags2 = [],
    isHorizontal = false,
    hasLink = true,
}) => {
    const navigate = useNavigate();

    const handleClickCard = () => {
        !!id && id > 0 && navigate(`/mentor-profile/${id}`);
    };

    const contentAreaHeaderElement = useMemo(() => (
        <Space vertical align={isHorizontal ? 'start' : 'center'} className='w-100'>
            <Space
                spacing={10}
                align={isHorizontal ? 'baseline' : 'center'}
            >
                <Title heading={3}>
                    {name}
                </Title>
                <Space spacing={1} style={{ color: 'var(--semi-color-fill-3)' }}>
                    <IconMapPinStroked size='large' />
                    <Text style={{ color: 'var(--semi-color-fill-3)' }}>
                        {location}
                    </Text>
                </Space>
            </Space>
        </Space>
    ), [ name, location, isHorizontal ]);

    const contentAreaContentElement = useMemo(() => (
        <Space
            vertical
            align={isHorizontal ? 'start' : 'center'}
            spacing={15}
            className='w-100'
        >
            <Title heading={6}>{jobTitle} <Text type='tertiary'>at</Text> {company}</Title>
            {/* <Space wrap>
                {tags.map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
            </Space> */}
            {!isHorizontal && (
                <><Row className='w-100'>
                    {tags.map((tagStr, index) => (
                        <Col span={12} style={{ padding: '0.2rem' }}>
                            <Tag
                                key={`${tagStr}-${index}`}
                                className='w-100'
                                style={{ textAlign: 'center' }}
                            >
                                {tagStr}
                            </Tag>
                        </Col>
                    ))}
                </Row>
                <Space wrap>
                    {tags2.map((tagStr, index) =>
                        (<Tag key={`${tagStr}-${index}`} color='indigo'>
                            {tagStr}
                        </Tag>),
                    )}
                </Space></>
            )}
        </Space>
    ), [ jobTitle, tags.length, isHorizontal ]);

    return (
        <UserCard
            hasLink={hasLink}
            handleClickCard={handleClickCard}
            isHorizontal={isHorizontal}
            coverSrc={coverSrc}
            coverAlt={coverAlt}
            contentAreaHeaderElement={contentAreaHeaderElement}
            contentAreaContentElement={contentAreaContentElement}
        />
    );
};

export default MentorCard;