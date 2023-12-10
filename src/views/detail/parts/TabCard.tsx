import { IconInfoCircle } from '@douyinfe/semi-icons';
import { Card, Popover } from '@douyinfe/semi-ui';
import Meta from '@douyinfe/semi-ui/lib/es/card/meta';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { FC } from 'react';

interface ITabCard {
    title: string;
    duration: string;
    popOverDesc: string;
}

const TabCard: FC<Partial<ITabCard>> = (
    {
        title = 'Mock Interview',
        duration = '60 min',
        popOverDesc = `Lorem ipsum dolor sit amet consectetur.
                        Massa elit neque lobortis cras odio ullamcorper nibh sit ultricies.`,
    }) => (
    <Card
        style={{ width: 300 }}
        bodyStyle={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
        }}
    >
        <Meta
            title={<Title heading={6}>{title}</Title>}
            description={`${duration} Min`}
        />
        <Popover
            position='top'
            showArrow
            content={
                <article style={{ padding: 6, maxWidth: 300 }}>
                    {popOverDesc}
                </article>
            }
        >
            <IconInfoCircle size='extra-large' style={{ color: 'var(--semi-color-primary)', verticalAlign: 'middle', lineHeight: 'normal' }} />
        </Popover>
    </Card>
);

export default TabCard;