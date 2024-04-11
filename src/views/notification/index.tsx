import { getEntitySelfPage } from '@/api/models/generalEntity';
import InfiniteScrollList from '@/components/infiniteScrollList';
import useCurrentUserStore from '@/store/currentUserStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { Card, Space, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';

const Notification = () => {
    const { Title, Text } = Typography;
    const { Meta } = Card;
    const getPageDefault = (page = 1) =>
        new Promise((resolve, reject) => {
            resolve([]);
        });
    const [ getPage, setGetPage ] = useState(() => getPageDefault);

    const currentUser = useCurrentUserStore(state => state.currentUser);

    const renderNotification = (notification) => {
        // return (
        //     <div className='w-100'>{notification.notificationContent}</div>
        // );
        return (
            <Card className='w-100'>
                <Meta
                    title={notification.notificationContent}
                    description={isoStringToLocale(notification.createdAt)}
                />
            </Card>
        );
    };

    useEffect(() => {
        console.log(currentUser);
        if (!currentUser) {
            return;
        }
        const newGetPage = (page = 1) => {
            return getEntitySelfPage('Notification')({
                page: page,
                limit: 10,
            }).send();
        };
        setGetPage(() => newGetPage);
    }, [currentUser]);

    return (
        <div className='content-container'>
            <Space vertical align='start' className='w-100'>
                <Title heading={3}>Notification</Title>
                <InfiniteScrollList
                    getPage={getPage}
                    renderItem={renderNotification}
                    emptyContent='No Notifications'
                />
            </Space>
        </div>

    );
};

export default Notification;