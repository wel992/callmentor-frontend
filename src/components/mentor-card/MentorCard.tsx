import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Typography, Image, Avatar } from '@douyinfe/semi-ui';
import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MentorCardData } from '@/models/mentor';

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
    isHorizontal = false,
    description = '',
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
                <Title
                    heading={1}
                    className='clickable'
                    onClick={handleClickCard}
                >
                    {name}
                </Title>
                <Space spacing={1} style={{ color: 'var(--semi-color-fill-3)' }}>
                    <IconMapPinStroked />
                    <Text size='small' style={{ color: 'var(--semi-color-fill-3)' }}>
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
            <Title heading={5}>{jobTitle} <Text type='tertiary'>at</Text> {company}</Title>
            {/* <Space wrap>
                {tags.map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
            </Space> */}
            <Row gutter={[ 12, 12 ]}>
                {tags.map((tagStr, index) => (
                    <Col span={12}>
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
            {/* <Paragraph
                ellipsis={{ rows: 3, showTooltip: true }}
                style={{ width: '100%', whiteSpace: 'pre-line' }}
            >
                {description}
            </Paragraph> */}
        </Space>
    ), [ jobTitle, tags.length, isHorizontal ]);

    return (
        <div className='w-100 h-100' onClick={isHorizontal ? undefined : handleClickCard}>
            <Card
                className={`w-100 h-100 ${isHorizontal ? 'unclickable' : 'clickable'}`}
                shadows={isHorizontal ? undefined : 'always'}
                bodyStyle={{ padding: '1px' }}
                bordered={!isHorizontal}
            >
                <Row
                    className={`w-100 ${isHorizontal ? 'mentor-mentee-card-content-horizontal' : ''}`}
                    type='flex'
                    align='bottom'
                >
                    <Col
                        xs={24}
                        sm={isHorizontal ? 6 : 24}
                        style={{ textAlign: 'center' }}
                    >
                        {/* <Image
                        alt={coverAlt}
                        src={coverSrc}
                        width={'100%'}
                        height={isHorizontal ? 250 : 300}
                    /> */}
                        <Card
                            headerLine={false}
                            bordered={false}
                            bodyStyle={{ padding: 0 }}
                            headerStyle={{ padding: '10px 0' }}
                            className='mentor-mentee-card-avatar-card'
                        >
                            <Avatar
                                alt={coverAlt}
                                src={coverSrc}
                                style={{ width: '152px', height: '152px' }}
                            />
                        </Card>

                    </Col>
                    <Col xs={24} sm={isHorizontal ? 18 : 24}>
                        <Card
                            headerLine={false}
                            header={contentAreaHeaderElement}
                            bordered={false}
                            bodyStyle={{ padding: 0 }}
                            headerStyle={{ padding: '10px 0' }}
                            style={{
                                padding: '5px 20px',
                                backgroundColor: 'transparent',
                            }}
                        >
                            {contentAreaContentElement}
                        </Card>
                    </Col>
                </Row>
            </Card>
        </div>
    );
};

export default MentorCard;