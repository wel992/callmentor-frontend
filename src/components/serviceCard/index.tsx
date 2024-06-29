import { addItemToCart, checkItemInCart, removeItemFromCart } from '@/store/cartStore';
import { servicePriceDisplay, getServiceDuration } from '@/store/components/mentorServiceStore';
import Icon, { IconClose, IconLikeHeart } from '@douyinfe/semi-icons';
import { Button, Card, Space, Typography, Tag, Toast } from '@douyinfe/semi-ui';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useCurrentUserStore from '@/store/currentUserStore';

const ServiceCard = ({ service, showHeart = true, bordered = true, showDelete = false, onDelete = () => {} }) => {
    const navigate = useNavigate();
    const currentUser = useCurrentUserStore(state => state.currentUser);

    const { Title, Text, Paragraph } = Typography;

    const [ heartChecked, setHeartChecked ] = useState(false);

    const checkout = (serviceId) => {
        if (currentUser && currentUser.menteeId) {
            navigate(`/checkout/${serviceId}`);
        } else if (currentUser && currentUser.mentorId) {
            Toast.warning('Mentors cannot book services');
        } else {
            navigate('/login');
        }
    };

    const onHeartClick = (serviceId) => {
        if (checkItemInCart(serviceId)) {
            removeItemFromCart(serviceId);
            setHeartChecked(false);
        } else {
            addItemToCart(serviceId);
            setHeartChecked(true);
        }
    };

    useEffect(() => {
        if (checkItemInCart(service.id)) {
            setHeartChecked(true);
        } else {
            setHeartChecked(false);
        }
    }, [service]);

    return (
        <Card className='w-100 unclickable' bordered={bordered}>
            <Space vertical align='start' className='w-100'>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        <Space>
                            <Title heading={6}>{service.serviceType?.name}</Title>
                            <Tag size='default' shape='circle' color='indigo'>
                                {getServiceDuration(service)} mins
                            </Tag>
                        </Space>
                    </div>
                    <div className='flex-left-right-right-container'>
                        {showHeart && (
                            <img
                                src={heartChecked ? '/heart-full.jpg' : '/heart.jpg'}
                                style={{
                                    width: '1.8rem',
                                    height: '1.8rem',
                                }}
                                onClick={() => onHeartClick(service.id)}
                                className='clickable'
                            />
                        )}

                        {/* <IconLikeHeart
                            size='extra-large'
                            className={`clickable ${heartColorClass}`}
                            onClick={() => onHeartClick(service.id)}
                        /> */}

                        {showDelete && (
                            <IconClose
                                onClick={onDelete}
                                className='clickable'
                            />
                        )}
                    </div>
                </div>
                <Paragraph
                    ellipsis={{
                        rows: 4,
                        expandable: true,
                        collapsible: true,
                        expandText: '\nShow more',
                        collapseText: '\nShow less',
                    }}
                    style={{
                        width: '100%',
                        whiteSpace: 'pre-line',
                    }}
                >
                    {service?.description}
                </Paragraph>
                <div className='flex-left-right-container'>
                    <div className='flex-left-right-left-container'>
                        {servicePriceDisplay(service)}
                    </div>
                    <div className='flex-left-right-right-container'>
                        <Button
                            onClick={() => checkout(service.id)}
                            theme='solid'
                            style={{ padding: '1rem 1.5rem' }}
                        >
                            Book
                        </Button>


                    </div>
                </div>
            </Space>
        </Card>
    );
};

export default ServiceCard;