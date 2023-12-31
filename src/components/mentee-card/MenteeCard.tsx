import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Typography, Image } from '@douyinfe/semi-ui';
import cn from 'classnames';
import { FC, useMemo } from 'react';
import menteeCardStyle from './mentee-card.module.scss';
import { useNavigate } from 'react-router-dom';
import { MenteeCardData } from '@/models/mentee';

const { Text, Title } = Typography;

const {
    coverLayout,
    coverWrapper,
    mentorCardWrapper,
    coverImage,
} = menteeCardStyle;

const MenteeCard: FC<MenteeCardData> = ({
    id,
    coverSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
    coverAlt = 'example',
    name = 'Mentor',
    school = 'University of Calgary',
    degree = 'Bachelor',
    isHorizontal = false,
}) => {
    const navigate = useNavigate();

    const handleClickCard = () => {
        !!id && id > 0 && navigate(`/mentee-profile/${id}`);
    };

    const contentAreaHeaderElement = useMemo(() => (
        <div className={cn('headerWrapper')}>
            <Space spacing={15} align='baseline'>
                <Title heading={3}>{name}</Title>
            </Space>
        </div>
    ), [name]);

    const contentAreaContentElement = useMemo(() => (
        <Space vertical align='start' spacing={15}>
            <Text strong ellipsis={{ rows: 2 }}>{degree} @ {school}</Text>
        </Space>
    ), [ degree, school ]);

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
                                height={isHorizontal ? 250 : 300}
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

export default MenteeCard;