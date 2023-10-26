import {
    IconCalendar,
    IconHome,
    IconUser,
    IconUserGroup,
} from '@douyinfe/semi-icons';
import {
    Avatar,
    Divider,
    Layout as SemiLayout,
    Nav,
    Typography,
} from '@douyinfe/semi-ui';
import cn from 'classnames';
import { Outlet } from 'react-router-dom';

import MobileNavigation from '@/components/navigation_fixed/MobileNavigation';

import layoutStyle from './layout.module.scss';
const {
    showOnlyDesktop,
    showOnlyMobile,
    mainContainer,
    mobileFooterNav,
    layoutContentSemi,
    desktopFooterContent,
    navItem,
    itemChildren,
    desktopFooter,
    desktopHeaderNav,
} = layoutStyle;

const { Header, Footer, Content } = SemiLayout;

const { Title } = Typography;

const currentYear = new Date().getFullYear();

const desktopNavigations = [
    {
        itemKey: 'home',
        text: <Title heading={3}>Home</Title>,
        icon: <IconHome className={'color-primary'} size={'extra-large'} />,
        path: '/',
    },
    {
        itemKey: 'bookings',
        text: <Title heading={3}>Bookings</Title>,
        icon: <IconCalendar className={'color-primary'} size={'extra-large'} />,
        path: '/events',
    },
    {
        itemKey: 'aboutUs',
        text: <Title heading={3}>About Us</Title>,
        icon: <IconUserGroup className={'color-primary'} size={'extra-large'} />,
        path: '/aboutUs',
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

const Layout = () => {
    return (
        <SemiLayout>
            <Header className={cn(showOnlyDesktop)}>
                <Nav mode='horizontal' className={desktopHeaderNav}>
                    <Nav.Header>
                        <Title heading={1}>Mock Interview</Title>
                    </Nav.Header>
                    {desktopNavigations.map(({ text, icon, itemKey, path }, index) => {
                        return (
                            <Nav.Item
                                key={index}
                                itemKey={itemKey}
                                className={navItem}
                                link={path}
                            >
                                <div className={itemChildren}>
                                    {icon}
                                    {text}
                                </div>
                            </Nav.Item>
                        );
                    })}
                    <Nav.Footer>
                        <Avatar size='small'>A</Avatar>
                    </Nav.Footer>
                </Nav>
            </Header>
            <Content className={cn(layoutContentSemi)}>
                <div className={mainContainer}>
                    <Outlet />
                </div>
            </Content>
            <Footer>
                <div className={cn(showOnlyMobile, mobileFooterNav)}>
                    <div>
                        <MobileNavigation navigations={mobileNavigations} />
                    </div>
                </div>

                <div className={cn(showOnlyDesktop, desktopFooter)}>
                    <Divider />
                    <div className={desktopFooterContent}>
            &nbsp;&nbsp; Copyright © 2023-
                        {currentYear}
                        {' '}
Werbiger. All Rights Reserved.
                    </div>
                </div>
            </Footer>
        </SemiLayout>
    );
};

export default Layout;
