import { generateCart, createOrder } from '@/api/models/order';
import { List, Space, Typography, Checkbox, Row, Col, Card, Button, Popconfirm, Skeleton, Toast } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useCartStore, { loadCart, clearCart, cartToBasicCart, setCart } from '@/store/cartStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { CartItem } from '@/models/CartItem';
import { IconClose, IconIdCard } from '@douyinfe/semi-icons';
import { useNavigate } from 'react-router-dom';
import { displayServicePrice } from '@/store/components/serviceStore';

const Cart = () => {
    const navigate = useNavigate();
    const { Title, Text } = Typography;
    const { Meta } = Card;

    const { cartItems, total, saving, loading } = useCartStore();

    const onDelete = (mentorId, serviceId) => {
        const newCartItems: CartItem[] = [];
        for (const mentorCart of cartItems) {
            if (mentorCart.mentor.id === mentorId) {
                const newServices = mentorCart
                    .services
                    .filter(i => i.id !== serviceId);
                if (newServices.length > 0) {
                    newCartItems.push({
                        mentor: mentorCart.mentor,
                        services: newServices,
                    });
                }
            } else {
                newCartItems.push(mentorCart);
            }
        }
        useCartStore.setState((state) => {
            state.cartItems = newCartItems;
        });
        setCart(cartToBasicCart(newCartItems));
    };

    const placeOrder = () => {
        const basicCart = loadCart();
        useCartStore.setState((state) => {
            state.saving = true;
        });
        createOrder(basicCart).send().then((result) => {
            console.log(result);
            clearCart();
            useCartStore.setState((state) => {
                state.cartItems = [];
                state.total = 0;
                state.saving = false;
            });
            navigate(`/payment/${result.payment_session_id}`);
        }).catch((error) => {
            if (error.message.includes('Forbidden')) {
                Toast.error('Please Login First!');
            }
            useCartStore.setState((state) => {
                state.saving = false;
            });
        });
    };

    const checkout = (serviceId) => {
        navigate(`/checkout/${serviceId}`);
    };

    useEffect(() => {
        const basicCart = loadCart();
        useCartStore.setState((state) => {
            state.loading = true;
        });
        generateCart(basicCart).send().then((cart) => {
            console.log(cart);
            useCartStore.setState((state) => {
                state.cartItems = cart;
                state.loading = false;
            });
        });
    }, []);

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    return (
        <div className='content-container'>
            <Space vertical align='start' className='w-100'>
                <Title heading={3}>Wishlist</Title>
                <Skeleton placeholder={placeholder} className={'w-100'} loading={loading}>
                    <List
                        bordered
                        className='w-100'
                        dataSource={cartItems}
                        renderItem={item => (<List.Item>
                            <Space vertical align='start' className='w-100'>
                                <MentorCard {...mentorToMentorCardData(item.mentor, true)} />
                                <List
                                    className='w-100'
                                    dataSource={item.services}
                                    renderItem={i => (
                                        <List.Item>
                                            <Card
                                                className='w-100'
                                                title={
                                                    <Meta
                                                        title={i.serviceType?.name}
                                                        description={
                                                            <Text strong className='color-primary'>
                                                                {displayServicePrice(i, item.mentor?.hourlySalary)}
                                                            </Text>
                                                        }
                                                    />
                                                }
                                                headerExtraContent={
                                                    <Space vertical align='end'>
                                                        <Popconfirm
                                                            title='Are you sure to remove this from cart?'
                                                            onConfirm={() => onDelete(
                                                                item.mentor.id,
                                                                i.id,
                                                            )}
                                                            onCancel={() => {}}
                                                        >
                                                            <IconClose
                                                                className='clickable'
                                                            />
                                                        </Popconfirm>
                                                        {/* <Button
                                                            icon={<IconIdCard />}
                                                            onClick={() => checkout(i.id)}
                                                            theme='solid'
                                                        >
                                                            Checkout
                                                        </Button> */}
                                                    </Space>

                                                }
                                                bodyStyle={{ padding: '0' }}
                                            />




                                        </List.Item>
                                    )}
                                />
                            </Space>


                        </List.Item>)}
                    />
                </Skeleton>
            </Space>
        </div>
    );
};

export default Cart;