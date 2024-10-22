import { IconCheckboxTick, IconUser } from '@douyinfe/semi-icons';
import { Card, Col, Row, Avatar, Tag, Space } from '@douyinfe/semi-ui';

const UserCard = ({
    hasLink,
    handleClickCard,
    isHorizontal,
    coverSrc,
    coverAlt,
    contentAreaHeaderElement,
    contentAreaContentElement,
    avatarCoverElement,
}) => {
    return (
        <div className='w-100 h-100' onClick={hasLink ? handleClickCard : undefined}>
            <Card
                className={`w-100 h-100 ${hasLink ? 'clickable' : 'unclickable'}`}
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
                            cover={isHorizontal ? undefined : avatarCoverElement}
                        >
                            <Avatar
                                alt={coverAlt}
                                src={coverSrc}
                                style={{ width: '152px', height: '152px' }}
                                className='unclickable'
                            >
                                { !coverSrc && <IconUser style={{ fontSize: '100px' }} /> }
                            </Avatar>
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
                            <Space align='center' className='w-100'>
                                {contentAreaContentElement}
                                {isHorizontal ? avatarCoverElement : undefined}
                            </Space>
                        </Card>
                    </Col>
                </Row>
            </Card>
        </div>
    );
};

export default UserCard;