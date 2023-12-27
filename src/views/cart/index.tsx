import { generateCart } from '@/api/modal/cart';
import { List, Space, Typography, Checkbox, Row, Col } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useCartStore, { loadCart, checkOrUncheckCartItem } from '@/store/cartStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { CartItem } from '@/models/CartItem';


const Cart = () => {
    const { Title, Text, Paragraph } = Typography;
    const cartItems = useCartStore(state => state.cartItems);
    const total = useCartStore(state => state.total);

    const onCheck = (e, mentorId, serviceId, timeslotId) => {
        checkOrUncheckCartItem(mentorId, serviceId, timeslotId, e.target.checked);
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
        <Row className={'w-100'}>
            <Col xs={24} sm={20}>
                <Space vertical align='start' className='w-100'>
                    <Title heading={3}>Cart</Title>
                    <List
                        bordered
                        className='w-100'
                        dataSource={cartItems}
                        renderItem={item => (<List.Item>
                            <Space vertical align='start' className='w-100'>
                                <MentorCard {...mentorToMentorCardData(item.mentor, true)} />
                                <div>
                                    <List
                                        dataSource={item.items}
                                        renderItem={i => (
                                            <List.Item>
                                                <Checkbox
                                                    defaultChecked={i.checked}
                                                    onChange={e =>
                                                        onCheck(e, item.mentor.id, i.service.id, i.timeslot.id)}
                                                >
                                                    <Space align='center'>
                                                        <Text strong>
                                                            {i.service.serviceType?.name}
                                                        </Text>
                                                        <Text>
                                                            {isoStringToLocale(i.timeslot.start)} -
                                                            {isoStringToLocale(i.timeslot.end)}
                                                        </Text>
                                                        <Text strong className='color-primary'>${i.service.price}</Text>

                                                    </Space>
                                                </Checkbox>

                                            </List.Item>
                                        )}
                                    />
                                </div>
                            </Space>


                        </List.Item>)}
                    />
                </Space>
            </Col>
            <Col xs={24} sm={4}>
                ${total.toFixed(2)}
            </Col>

        </Row>
    );
};

export default Cart;