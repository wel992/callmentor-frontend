import { IconCheckboxTick, IconMapPinStroked } from '@douyinfe/semi-icons';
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
    services = [],
    expertises = [],
    isHorizontal = false,
    hasLink = true,
    ifProvideReferral = false,
}) => {
    const navigate = useNavigate();

    const handleClickCard = () => {
        !!id && id > 0 && navigate(`/mentor-profile/${id}`);
    };

    const avatarCoverElement = useMemo(() => (
        <div style={{ textAlign: 'right', opacity: ifProvideReferral ? '1' : '0' }}>
            <Tag
                prefixIcon={<Avatar size='extra-extra-small' color='green'>
                    <IconCheckboxTick />
                </Avatar>}
                size='large'
            >
                Refer
            </Tag>
        </div>)
    , [ifProvideReferral]);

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
                <Row className='w-100'>
                    <Col span={12} style={{ padding: '0.5rem', borderRight: '1px solid var(--semi-color-border)' }}>
                        {services.map((s, index) => (
                            <Space align='center'>
                                <Avatar size='extra-extra-small' color='green'>
                                    <IconCheckboxTick />
                                </Avatar>
                                <Text>{s}</Text>
                            </Space>
                        ))}
                    </Col>
                    <Col span={12} style={{ padding: '0.5rem', borderLeft: '1px solid var(--semi-color-border)' }}>
                        {/* <ul style={{ listStyle: 'circle', listStylePosition: 'inside' }}>
                            {expertises.map((e, index) => (
                                <li key={`${e}-${index}`}>
                                    <Text>{e}</Text>
                                </li>
                            ))}
                        </ul> */}
                        <Space vertical align='start'>
                            {expertises.map((e, index) => (
                                <Tag
                                    key={`${e}-${index}`}
                                    style={{ textAlign: 'left' }}
                                    className='w-100'
                                >
                                    {e}
                                </Tag>
                            ))}
                        </Space>
                    </Col>

                </Row>
            )}
        </Space>
    ), [ jobTitle, services.length, expertises.length, isHorizontal ]);

    return (
        <UserCard
            hasLink={hasLink}
            handleClickCard={handleClickCard}
            isHorizontal={isHorizontal}
            coverSrc={coverSrc}
            coverAlt={coverAlt}
            contentAreaHeaderElement={contentAreaHeaderElement}
            contentAreaContentElement={contentAreaContentElement}
            avatarCoverElement={avatarCoverElement}
        />
    );
};

export default MentorCard;