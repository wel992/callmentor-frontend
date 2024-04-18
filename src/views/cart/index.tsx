import { generateCart, createOrder } from '@/api/models/order';
import { List, Space, Typography, Card, Popconfirm, Skeleton, Toast } from '@douyinfe/semi-ui';
import { useEffect } from 'react';
import useCartStore, { loadCart, clearCart, cartToBasicCart, setCart } from '@/store/cartStore';
import MentorCard from '@/components/mentor-card/MentorCard';
import { mentorToMentorCardData } from '@/store/components/mentorCardStore';
import { CartItem } from '@/models/CartItem';
import { IconClose } from '@douyinfe/semi-icons';
import { useNavigate } from 'react-router-dom';
import ServiceCard from '@/components/serviceCard';
import moment from 'moment';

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

    useEffect(() => {
        const basicCart = loadCart();
        useCartStore.setState((state) => {
            state.loading = true;
        });
        const from = moment().add(2, 'd').startOf('day').toISOString();
        generateCart({ from, cart: basicCart }).send().then((cart) => {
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
                                                    <ServiceCard
                                                        service={i}
                                                        showHeart={false}
                                                        bordered={false}
                                                        showDelete
                                                        onDelete={() => onDelete(item.mentor.id, i.id)}
                                                    />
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