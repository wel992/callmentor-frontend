import { IconMapPinStroked } from '@douyinfe/semi-icons';
import { Button, Card, Space, Tag } from '@douyinfe/semi-ui';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import cn from 'classnames';
import { FC, MouseEvent, PropsWithChildren, useMemo } from 'react';

import mentorCardStyle from './mentor-card.module.scss';
import { useNavigate } from 'react-router-dom';

const {
    coverLayout,
    coverWrapper,
} = mentorCardStyle;

export interface MentorCardData extends PropsWithChildren {
    id?: number;
    coverSrc?: string;
    coverAlt?: string;
    name?: string;
    location?: string;
    jobTitle?: string;
    introduction?: string;
    tags?: string[];
    price?: string;
}

const MentorCard: FC<MentorCardData> = ({
    id,
    coverSrc = 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ptlz_zlp/ljhwZthlaukjlkulzlp/root-web-sites/card-cover-docs-demo.jpeg',
    coverAlt = 'example',
    name = 'Mentor',
    location = 'Toronto',
    jobTitle = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis',
    introduction = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque saepe aut sed, ipsa perspiciatis, magni repellendus, aliquam eos facere iste earum! Consectetur, omnis perferendis quasi in aliquid tempore hic excepturi.',
    tags = [ 'Internal Referral', 'Mock Interview', 'Consulting' ],
    price = '99',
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
            <Text ellipsis={{ rows: 3 }}>{introduction}</Text>
            <Space className={cn('tags')} wrap>
                {tags.map((tagStr, index) => <Tag key={`${tagStr}-${index}`}>{tagStr}</Tag>)}
            </Space>
            <Title heading={5} className={cn('price')}>{`CA $${price}`}</Title>
            <Button theme='solid' size='large' type='primary' style={{ margin: '0 auto', marginTop: '10px', width: '100%' }}>Add to Booking List</Button>
        </Space>
    ), [ jobTitle, introduction, price, tags.length ]);



    return (
        <div className={cn('mentorCardWrapper')} onClick={handleClickCard}>
            <Card
                cover={
                    <div className={cn(coverLayout)}>
                        <div className={cn(coverWrapper)}>
                            <img
                                alt={coverAlt}
                                src={coverSrc}
                            />
                        </div>
                    </div>
                }
                bodyStyle={{ padding: 5 }}
            >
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
            </Card>
        </div>
    );
};

export default MentorCard;