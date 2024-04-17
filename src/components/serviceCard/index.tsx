import { addItemToCart, checkItemInCart, removeItemFromCart } from '@/store/cartStore';
import { servicePriceDisplay, getServiceDuration } from '@/store/components/mentorServiceStore';
import Icon, { IconLikeHeart } from '@douyinfe/semi-icons';
import { Button, Card, Space, Typography } from '@douyinfe/semi-ui';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceCard = ({ service, showHeart = true, bordered = true }) => {
    const navigate = useNavigate();
    const { Meta } = Card;
    const { Title, Text, Paragraph } = Typography;

    const [ heartColorClass, setHeartColorClass ] = useState('');

    const checkout = (serviceId) => {
        navigate(`/checkout/${serviceId}`);
    };

    const onHeartClick = (serviceId) => {
        if (checkItemInCart(serviceId)) {
            removeItemFromCart(serviceId);
            setHeartColorClass('color-primary');
        } else {
            addItemToCart(serviceId);
            setHeartColorClass('color-danger');
        }
    };

    useEffect(() => {
        if (checkItemInCart(service.id)) {
            setHeartColorClass('color-danger');
        } else {
            setHeartColorClass('color-primary');
        }
    }, [service]);

    return (
        <Card className='w-100 unclickable' bordered={bordered}>
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    <Meta
                        title={service.serviceType?.name}
                        description={(
                            <Space vertical align='start' className='w-100'>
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
                                <Space>
                                    {servicePriceDisplay(service)}
                                    <Text>{getServiceDuration(service)} mins</Text>
                                </Space>
                            </Space>

                        )}
                    />
                </div>
                <div className='flex-left-right-right-container'>
                    <Space align='center'>
                        {showHeart && (
                            <IconLikeHeart
                                size='extra-large'
                                className={`clickable ${heartColorClass}`}
                                onClick={() => onHeartClick(service.id)}
                            />)}
                        <img
                            src='/heart.jpg'
                            style={{ width: '1rem', height: '1rem' }}
                        />

                        <Button
                            onClick={() => checkout(service.id)}
                            theme='solid'
                            style={{ padding: '1rem 3rem' }}
                        >
                          Book
                        </Button>
                    </Space>
                </div>
            </div>
        </Card>
    );
};

export default ServiceCard;