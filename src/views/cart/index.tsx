import { generateCart } from '@/api/models/cart';
import { List, Space, Typography } from '@douyinfe/semi-ui';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import useCartStore from '@/store/cartStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';


const Cart = () => {
    const { Title, Text, Paragraph } = Typography;
    const cartItems = useCartStore(state => state.cartItems);
    useEffect(() => {
        const cartStr = Cookies.get('cart');
        const baseCart = cartStr ? JSON.parse(Cookies.get('cart')) : [];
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
                        <Space vertical align='start'>
                            <Title heading={4}>
                                {item.mentor.user?.firstName} {item.mentor.user?.lastName}
                            </Title>
                            <div>
                                <List
                                    dataSource={item.items}
                                    renderItem={i => (
                                        <List.Item>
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