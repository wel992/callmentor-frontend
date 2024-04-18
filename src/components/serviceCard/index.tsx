import { addItemToCart, checkItemInCart, removeItemFromCart } from '@/store/cartStore';
import { servicePriceDisplay, getServiceDuration } from '@/store/components/mentorServiceStore';
import Icon, { IconClose, IconLikeHeart } from '@douyinfe/semi-icons';
import { Button, Card, Space, Typography, Tag } from '@douyinfe/semi-ui';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ServiceCard = ({ service, showHeart = true, bordered = true, showDelete = false, onDelete = () => {} }) => {
    const navigate = useNavigate();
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
                            <IconLikeHeart
                                size='extra-large'
                                className={`clickable ${heartColorClass}`}
                                onClick={() => onHeartClick(service.id)}
                            />)}
                        {/* <img
                            src='/heart.jpg'
                            style={{ width: '1rem', height: '1rem' }}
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