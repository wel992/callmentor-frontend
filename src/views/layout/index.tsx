import './index.scss';

import {
    IconCalendar,
    IconHome,
    IconUser,
    IconUserGroup,
} from '@douyinfe/semi-icons';
import { Avatar, Divider, Layout, Nav, Typography } from '@douyinfe/semi-ui';
import { Outlet } from 'react-router-dom';

import Navigation from '../../components/navigation';

const { Header, Footer, Content } = Layout;

const { Title } = Typography;

const currentYear = new Date().getFullYear();

const desktopNavigations = [
    {
        itemKey: 'home',
        text: <Title heading={3}>Home</Title>,
        icon: <IconHome className={'color-primary'} />,
        path: '/',
        className: 'flex-vertical-center',
    },
    {
        itemKey: 'bookings',
        text: <Title heading={3}>Bookings</Title>,
        icon: <IconCalendar className={'color-primary'} />,
        path: '/events',
        className: 'flex-vertical-center',
    },
    {
        itemKey: 'aboutUs',
        text: <Title heading={3}>About Us</Title>,
        icon: <IconUserGroup className={'color-primary'} />,
        path: '/aboutUs',
        className: 'flex-vertical-center',
    },
];

const mobileNavigations = [
    {
        itemKey: 'home',
        text: <Title heading={6}>Home</Title>,
        icon: <IconHome className={'color-primary'} size={'extra-large'} />,
        path: '/',
    },
    {
        itemKey: 'events',
        text: <Title heading={6}>Bookings</Title>,
        icon: <IconCalendar className={'color-primary'} size={'extra-large'} />,
        path: '/events',
    },
    {
        itemKey: 'profile',
        text: <Title heading={6}>Me</Title>,
        icon: <IconUser className={'color-primary'} size={'extra-large'} />,
        path: '/profile',
    },
];

const Root = () => {
    return (
        <Layout>
            <Header className={'show-only-desktop'}>
                <Nav mode='horizontal'>
                    <Nav.Header>
                        <Title heading={1}>Mock Interview</Title>
                    </Nav.Header>
                    <Navigation navigations={desktopNavigations} />
                    <Nav.Footer></Nav.Footer>
                    <Nav.Footer>
                        <Avatar size='small'>A</Avatar>
                    </Nav.Footer>
                </Nav>
            </Header>
            <Content>
                <div id='main-container'>
                    <Outlet />
                </div>
                <div className='show-only-desktop'>
                    <Divider style={{ marginTop: '2rem', marginBottom: '1rem' }} />
                    <div>
            &nbsp;&nbsp; Copyright © 2023-
                        {currentYear}
                        {' '}
Werbiger. All Rights Reserved.
                    </div>
                </div>
            </Content>
            <Footer className={'show-only-mobile'}>
                <Nav mode='horizontal'>
                    <Navigation mode='mobile' navigations={mobileNavigations} />
                </Nav>
            </Footer>
        </Layout>
    );
};

export default Root;
