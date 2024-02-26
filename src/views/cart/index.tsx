import { generateCart, createOrder } from '@/api/models/order';
import { List, Space, Typography, Checkbox, Row, Col, Card, Button, Popconfirm, Skeleton, Toast } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useCartStore, { loadCart, checkOrUncheckCartItem, removeCartItem, clearCart } from '@/store/cartStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { CartItem } from '@/models/CartItem';
import { IconClose } from '@douyinfe/semi-icons';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const navigate = useNavigate();
    const { Title, Text } = Typography;
    const { Meta } = Card;

    const { cartItems, total, saving, loading } = useCartStore();

    const onCheck = (e, mentorId, serviceId, timeslotId) => {
        checkOrUncheckCartItem(mentorId, serviceId, timeslotId, e.target.checked);
        calculateTotal(cartItems);
    };

    const onDelete = (mentorId, serviceId, timeslotId, start) => {
        const newCartItems: CartItem[] = [];
        for (const mentorCart of cartItems) {
            if (mentorCart.mentor.id === mentorId) {
                const newItems = mentorCart.items.filter(i =>
                    i.service.id !== serviceId ||
                    i.timeslot.id !== timeslotId ||
                    i.start !== start,
                );
                if (newItems.length > 0) {
                    newCartItems.push({
                        mentor: mentorCart.mentor,
                        items: newItems,
                    });
                }
            } else {
                newCartItems.push(mentorCart);
            }
        }
        useCartStore.setState((state) => {
            state.cartItems = newCartItems;
        });
        removeCartItem(mentorId, serviceId, timeslotId);
        calculateTotal(cartItems);
    };

    const calculateTotal = (cartItems: CartItem[]) => {
        let retVal = 0;
        const basicCart = loadCart();
        for (const mentorCart of cartItems) {
            const basicMentorCart = basicCart.find(c => c.mentorId === mentorCart.mentor.id);
            if (!basicMentorCart) continue;
            for (const item of mentorCart.items) {
                const basicItem = basicMentorCart.items.find(i =>
                    i.serviceId === item.service.id && i.timeslotId === item.timeslot.id);
                if (basicItem && basicItem.checked) {
                    retVal += parseFloat(item.service.price.toString());
                }
            }
        }
        useCartStore.setState((state) => {
            state.total = retVal;
        });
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
            calculateTotal(cart);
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
        <Space vertical align='start' className='w-100'>
            <Title heading={3}>Booking Cart</Title>
            <Skeleton placeholder={placeholder} className={'w-100'} loading={loading}>
                <Row className={'w-100'} gutter={16}>
                    <Col xs={24} sm={18}>
                        <List
                            bordered
                            className='w-100'
                            dataSource={cartItems}
                            renderItem={item => (<List.Item>
                                <Space vertical align='start' className='w-100'>
                                    <MentorCard {...mentorToMentorCardData(item.mentor, true)} />
                                    <List
                                        className='w-100'
                                        dataSource={item.items}
                                        renderItem={i => (
                                            <List.Item>
                                                <Space className='w-100' align='center'>
                                                    <Checkbox
                                                        defaultChecked={i.checked}
                                                        onChange={e =>
                                                            onCheck(e, item.mentor.id, i.service.id, i.timeslot.id)}
                                                    />
                                                    <Card
                                                        className='w-100'
                                                        title={
                                                            <Meta
                                                                title={i.service.serviceType?.name}
                                                                description={`${isoStringToLocale(i.start)} -
                                                                ${isoStringToLocale(i.end)}`}
                                                            />
                                                        }
                                                        headerExtraContent={
                                                            <Space vertical align='end'>
                                                                <Text strong className='color-primary'>${i.service.price}</Text>
                                                                <Popconfirm
                                                                    title='Are you sure to remove this from cart?'
                                                                    onConfirm={() => onDelete(
                                                                        item.mentor.id,
                                                                        i.service.id,
                                                                        i.timeslot.id,
                                                                        i.start,
                                                                    )}
                                                                    onCancel={() => {}}
                                                                >
                                                                    <IconClose
                                                                        className='clickable'
                                                                    />
                                                                </Popconfirm>
                                                            </Space>

                                                        }
                                                        bodyStyle={{ padding: '0' }}
                                                    />
                                                </Space>




                                            </List.Item>
                                        )}
                                    />
                                </Space>


                            </List.Item>)}
                        />

                    </Col>
                    <Col xs={24} sm={6}>
                        <Card
                            title={`Subtotal: $${total.toFixed(2)}`}
                        >
                            <Button
                                theme='solid'
                                className='w-100'
                                onClick={() => placeOrder()}
                                loading={saving}
                            >
                      Place Order
                            </Button>
                        </Card>
                    </Col>

                </Row>
            </Skeleton>
        </Space>
    );
};

export default Cart;