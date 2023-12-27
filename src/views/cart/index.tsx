import { generateCart } from '@/api/modal/cart';
import { List, Space, Typography, Checkbox } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useCartStore, { loadCart, checkOrUncheckCartItem } from '@/store/cartStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';


const Cart = () => {
    const { Title, Text, Paragraph } = Typography;
    const cartItems = useCartStore(state => state.cartItems);

    const onCheck = (e, mentorId, serviceId, timeslotId) => {
        checkOrUncheckCartItem(mentorId, serviceId, timeslotId, e.target.checked);
    };

    useEffect(() => {
        const baseCart = loadCart();
        generateCart(baseCart).send().then((cart) => {
            console.log(cart);
            useCartStore.setState((state) => {
                state.cartItems = cart;
            });
        });
    }, []);

    return (
        <div className='content-container'>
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

        </div>
    );
};

export default Cart;