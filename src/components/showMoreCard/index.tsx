import { Button, Card } from '@douyinfe/semi-ui';
import { useState } from 'react';

const ShowMoreCard = ({ content }) => {
    const [ showMore, setShowMore ] = useState(false);

    const showMoreStyle = {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderTop: '1px solid var(--semi-color-border)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem',
    } as any;

    const showLessStyle = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderTop: '1px solid var(--semi-color-border)',
        paddingTop: '1rem',
    } as any;

    return (
        <Card style={{ maxHeight: showMore ? '100%' : '20vh', overflow: 'hidden', position: 'relative' }}>
            {content}
            <br />
            <div
                style={showMore ? showLessStyle : showMoreStyle}
            >
                <Button
                    onClick={() => setShowMore(!showMore)}
                    theme='borderless'
                >
                    {showMore ? 'Show Less' : 'Show More'}
                </Button>
            </div>
        </Card>
    );
};

export default ShowMoreCard;