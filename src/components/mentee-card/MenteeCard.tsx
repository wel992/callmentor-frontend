import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Typography, Image, Avatar } from '@douyinfe/semi-ui';
import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenteeCardData } from '@/models/mentee';

const { Text, Title } = Typography;

const MenteeCard: FC<MenteeCardData> = ({
    id,
    coverSrc,
    coverAlt = 'example',
    name = 'Mentee Loading...',
    school,
    degree,
    isHorizontal = false,
}) => {
    const navigate = useNavigate();

    const contentAreaHeaderElement = useMemo(() => (
        <Space spacing={15} align='baseline'>
            <Title heading={1}>{name}</Title>
        </Space>
    ), [name]);

    const contentAreaContentElement = useMemo(() => (
        <Space vertical align='start' spacing={15}>
            <Title heading={5}>{degree} <Text type='tertiary'>at</Text> {school}</Title>
        </Space>
    ), [ degree, school ]);

    return (
        <Card className={'w-100'} shadows='always'>
            <Row className={'w-100'}>
                <Col xs={24} sm={isHorizontal ? 8 : 24}>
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
                        style={{ padding: '5px 20px' }}
                    >
                        <Avatar
                            alt={coverAlt}
                            src={coverSrc}
                            style={{ width: '200px', height: '200px' }}
                        />
                    </Card>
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
        </Card>
    );
};

export default MenteeCard;