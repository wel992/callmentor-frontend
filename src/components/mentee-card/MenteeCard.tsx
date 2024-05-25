import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Card, Col, Row, Space, Tag, Typography, Image, Avatar } from '@douyinfe/semi-ui';
import { FC, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MenteeCardData } from '@/models/mentee';
import UserCard from '@/components/user-card/UserCard';

const { Text, Title } = Typography;

const MenteeCard: FC<MenteeCardData> = ({
    id,
    coverSrc,
    coverAlt = 'example',
    name = 'Mentee Loading...',
    school,
    degree,
    isHorizontal = false,
    hasLink = true,
}) => {
    const navigate = useNavigate();

    const handleClickCard = () => {
        !!id && id > 0 && navigate(`/mentee-profile/${id}`);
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
            </Space>
        </Space>
    ), [ name, isHorizontal ]);

    const contentAreaContentElement = useMemo(() => (
        <Space
            vertical
            align={isHorizontal ? 'start' : 'center'}
            spacing={15}
            className='w-100'
        >
            <Title heading={6}>{degree} <Text type='tertiary'>at</Text> {school}</Title>
        </Space>
    ), [ degree, school, isHorizontal ]);

    return (
        <UserCard
            hasLink={hasLink}
            handleClickCard={handleClickCard}
            isHorizontal={isHorizontal}
            coverSrc={coverSrc}
            coverAlt={coverAlt}
            contentAreaHeaderElement={contentAreaHeaderElement}
            contentAreaContentElement={contentAreaContentElement}
            avatarCoverElement={null}
        />
    );
};

export default MenteeCard;