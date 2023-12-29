import { generateCart, createOrder } from '@/api/modal/cart';
import { List, Space, Typography, Checkbox, Row, Col, Card, Button, Popconfirm } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useCartStore, { loadCart, checkOrUncheckCartItem, removeCartItem } from '@/store/cartStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { CartItem } from '@/models/CartItem';
import { IconClose } from '@douyinfe/semi-icons';

const Cart = () => {
    const { Title, Text, Paragraph } = Typography;
    const { Meta } = Card;
    const cartItems = useCartStore(state => state.cartItems);
    const total = useCartStore(state => state.total);

    const onCheck = (e, mentorId, serviceId, timeslotId) => {
        checkOrUncheckCartItem(mentorId, serviceId, timeslotId, e.target.checked);
        calculateTotal(cartItems);
    };

    const onDelete = (mentorId, serviceId, timeslotId) => {
        const newCartItems: CartItem[] = [];
        for (const mentorCart of cartItems) {
            if (mentorCart.mentor.id === mentorId) {
                newCartItems.push({
                    mentor: mentorCart.mentor,
                    items: mentorCart.items.filter(i =>
                        i.service.id !== serviceId || i.timeslot.id !== timeslotId),
                });
            } else {
                newCartItems.push(mentorCart);
            }
        }
        useCartStore.setState((state) => {
            state.cartItems = newCartItems;
        });
        removeCartItem(mentorId, serviceId, timeslotId);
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
        createOrder(basicCart).send().then((result) => {
            console.log(result);
        });
    };

    useEffect(() => {
        const basicCart = loadCart();
        generateCart(basicCart).send().then((cart) => {
            console.log(cart);
            useCartStore.setState((state) => {
                state.cartItems = cart;
            });
            calculateTotal(cart);
        });
    }, []);

    return (
        <Space vertical align='start' className='w-100'>
            <Title heading={3}>Cart</Title>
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
                                                            description={`${isoStringToLocale(i.timeslot.start)} -
                                                                ${isoStringToLocale(i.timeslot.end)}`}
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
                                                                )}
                                                                onCancel={() => {}}
                                                            >
                                                                <IconClose />
                                                            </Popconfirm>
                                                        </Space>

                                                    }
                                                    bodyStyle={{ padding: '0' }}
                                                    // footerStyle={{ display: 'flex', justifyContent: 'flex-end' }}
                                                    // footer={
                                                    //     <Space>
                                                    //         <Button theme='borderless' type='primary'>精选案例</Button>
                                                    //         <Button theme='solid' type='primary'>开始使用</Button>
                                                    //     </Space>
                                                    // }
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
                        >
                      Place Order
                        </Button>
                    </Card>
                </Col>

            </Row>
        </Space>
    );
};

export default Cart;