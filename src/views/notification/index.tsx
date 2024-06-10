import { getEntitySelfPage, updateEntitySelf } from '@/api/models/generalEntity';
import InfiniteScrollList from '@/components/infiniteScrollList';
import useCurrentUserStore from '@/store/currentUserStore';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { Card, Space, Switch, Typography } from '@douyinfe/semi-ui';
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

    const [ unreadOnly, setUnreadOnly ] = useState(true);

    const renderNotification = (notification) => {
        // return (
        //     <div className='w-100'>{notification.notificationContent}</div>
        // );
        return (
            <Card className={`w-100 ${notification.isRead ? '' : 'notification-card--unread'}`}>
                <Meta
                    title={
                        <div dangerouslySetInnerHTML={{ __html: notification.notificationContent }} />
                    }
                    description={isoStringToLocale(notification.createdAt)}
                />
            </Card>
        );
    };

    const onUnreadOnlyChange = (checked) => {
        setUnreadOnly(checked);
        init(checked);
    };

    const init = (unreadOnlyChecked = true) => {
        const extrafilter = {
            limit: 10,
        } as any;
        if (unreadOnlyChecked) {
            extrafilter['limit'] = 100;
            extrafilter['filter.isRead'] = false;
        }
        const newGetPage = (page = 1) => {
            return getEntitySelfPage('Notification')({
                page: page,
                ...extrafilter,
            }).send().then((result) => {
                const { data } = result;
                if (data.length > 0) {
                    const body = data
                        .filter(item => !item.isRead)
                        .map(item => ({
                            id: item.id,
                            isRead: true,
                        }));
                    if (body.length > 0) {
                        useCurrentUserStore.setState((state) => {
                            state.unReadMessages = (state.unReadMessages || 0) - body.length >= 0 ? (state.unReadMessages || 0) - body.length : 0;
                        });
                        updateEntitySelf('Notification')(body).send().then(() => {
                            // console.log('set these notification read', body);
                        });
                    }
                }
                return result;
            });
        };
        setGetPage(() => newGetPage);
    };

    useEffect(() => {
        // console.log(currentUser);
        if (!currentUser) {
            return;
        }
        init();
    }, [currentUser]);

    return (
        <div className='content-container'>
            <Space vertical align='start' className='w-100'>
                <div className='flex-space-between'>
                    <Title heading={3}>Notification</Title>
                    <Space align='center'>
                        <Text>Unread</Text>
                        <Switch
                            size='large'
                            checked={unreadOnly}
                            onChange={onUnreadOnlyChange}
                        />
                    </Space>
                </div>
                <InfiniteScrollList
                    getPage={getPage}
                    renderItem={renderNotification}
                    emptyContent={unreadOnly ? 'No Unread Notifications' : 'No Notifications'}
                />
            </Space>
        </div>

    );
};

export default Notification;