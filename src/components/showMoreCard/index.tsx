import { Button, Card, Space } from '@douyinfe/semi-ui';
import { useState } from 'react';

const ShowMoreCard = ({ content }) => {
    const [ showMore, setShowMore ] = useState(false);

    const showMoreStyle = {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0.5rem',
    } as any;

    const showLessStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderTop: '1px solid var(--semi-color-border)',
        paddingTop: '0.5rem',
    } as any;

    return (
        <Space vertical align='center' className='w-100'>
            <Card
                style={{ maxHeight: showMore ? '100%' : '20vh', overflow: 'hidden', position: 'relative' }}
            >
                {content}
                <br />
                {/* <div
                    style={showMore ? showLessStyle : showMoreStyle}
                >
                    <Button
                        onClick={() => setShowMore(!showMore)}
                        theme='borderless'
                    >
                        {showMore ? 'Show Less' : 'Show More'}
                    </Button>
                </div> */}
            </Card>
            <Button
                onClick={() => setShowMore(!showMore)}
                theme='borderless'
            >
                {showMore ? 'Show Less' : 'Show More'}
            </Button>
        </Space>
    );
};

export default ShowMoreCard;