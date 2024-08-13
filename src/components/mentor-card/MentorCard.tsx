import { IconCheckboxTick, IconMapPinStroked, IconMore, IconTickCircle } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Typography, Image, Avatar, Tooltip } from '@douyinfe/semi-ui';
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

    const avatarCoverElement = useMemo(() => (!isHorizontal && (
        <div style={{ textAlign: 'right', opacity: ifProvideReferral ? '1' : '0' }}>
            <Tag
                // prefixIcon={<Avatar size='extra-extra-small' color='green'>
                //     <IconCheckboxTick />
                // </Avatar>}
                size='large'
                shape='circle'
                type='ghost'
            >
                Referral
            </Tag>
        </div>))
    , [ isHorizontal, ifProvideReferral ]);

    const contentAreaHeaderElement = useMemo(() => (
        <Space vertical align={isHorizontal ? 'start' : 'center'} className='w-100'>
            <Space
                spacing={10}
                align={isHorizontal ? 'baseline' : 'center'}
            >
                <Title
                    heading={3}
                    style={isHorizontal ? {} : { fontSize: '16px' }}
                    ellipsis={isHorizontal ? {} : { rows: 2 }}
                >
                    {name}
                </Title>
                <Space spacing={1} style={{ color: 'var(--semi-color-fill-3)' }}>
                    <IconMapPinStroked size='small' />
                    <Text style={isHorizontal ? {} : { fontSize: '10px' }}>
                        {location}
                    </Text>
                </Space>
            </Space>
        </Space>
    ), [ name, location, isHorizontal ]);

    const renderService = (s, index) => (
        <Space
            align='center'
            className='w-100'
            key={`${s}-${index}`}
        >
            <IconTickCircle style={{ color: 'var(--semi-color-success)' }} />
            <Text style={{ color: 'var(--semi-color-fill-3)', fontSize: '12px' }} size='small'>{s}</Text>
        </Space>
    );

    const renderExpertise = (e, index) => (
        <Tag
            key={`${e}-${index}`}
            className='w-100 expertise-tag'
            type='ghost'
            shape='circle'
        >
            <Text size='small' ellipsis={{ rows: 1 }}>{e}</Text>
        </Tag>
    );

    const contentAreaContentElement = useMemo(() => (
        <Space
            vertical
            align={isHorizontal ? 'start' : 'center'}
            spacing={15}
            className='w-100'
        >
            {isHorizontal ? (
                <Title
                    heading={6}
                >
                    {jobTitle} <Text type='tertiary'>at</Text > {company}
                </Title>
            ) : (
                <Title
                    heading={6}
                    style={{ fontSize: '14px' }}
                    ellipsis={{
                        rows: 2,
                    }}
                >
                    {jobTitle} <Text type='tertiary' style={{ fontSize: '12px' }}>at</Text > {company}
                </Title>
            )}
            {!isHorizontal &&
            services && services.length > 0 &&
            expertises && expertises.length > 0 && (
                <Row className='w-100'>
                    <Col span={12} style={{ padding: '0.5rem', borderRight: '1px solid var(--semi-color-border)' }}>
                        <Space vertical className='w-100' align='start'>
                            {services.slice(0, 3).map((s, index) =>
                                renderService(s, index))}
                            {services.length > 3 && (
                                <Space
                                    align='center'
                                    className='w-100'
                                >
                                    <IconTickCircle style={{ color: 'var(--semi-color-success)' }} />
                                    <Tooltip
                                        content={(
                                            <Space
                                                vertical
                                                className='w-100'
                                                align='start'
                                            >
                                                {services.slice(3).map((s, index) =>
                                                    renderService(s, index))}
                                            </Space>
                                        )}
                                        className='mentor-mentee-card-tooltip'
                                        showArrow={false}
                                    >
                                        <IconMore />
                                    </Tooltip>
                                </Space>
                            )}
                        </Space>

                    </Col>
                    <Col span={12} style={{ padding: '0.5rem', borderLeft: '1px solid var(--semi-color-border)' }}>
                        <Space vertical align='start' className='w-100'>
                            {expertises.slice(0, 3).map((e, index) => renderExpertise(e, index))}
                            {expertises.length > 3 && (
                                <Tooltip
                                    content={(
                                        <Space vertical className='w-100' align='start'>
                                            {expertises.slice(3).map((e, index) =>
                                                renderExpertise(e, index))}
                                        </Space>
                                    )}
                                    className='mentor-mentee-card-tooltip'
                                    showArrow={false}
                                >
                                    <Tag
                                        className='w-100 expertise-tag'
                                        type='ghost'
                                        shape='circle'
                                    >
                                        <IconMore />
                                    </Tag>
                                </Tooltip>
                            )}
                        </Space>
                    </Col>

                </Row>
            )}
        </Space>
    ), [ jobTitle, services.length, expertises.length, isHorizontal, company ]);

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