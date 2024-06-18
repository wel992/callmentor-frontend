import {
    IconCalendar,
    IconFavoriteList,
    IconHome,
    IconHorn,
    IconSize,
    IconUser,
    IconUserGroup,
} from '@douyinfe/semi-icons';
import {
    Avatar,
    Divider,
    Layout as SemiLayout,
    Nav,
    Typography,
    Dropdown,
    Button,
    LocaleProvider,
    Space,
    Toast,
    Tooltip,
    Badge } from '@douyinfe/semi-ui';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useEffect, useMemo, useState, type FC } from 'react';
// import MobileNavigation from './parts/navigation/MobileNavigation';
import useCurrentUserStore, { fetchCurrentUser } from '@/store/currentUserStore';
import { useLayoutStateStore } from '@/store/layout-store';
import en_US from '@douyinfe/semi-ui/lib/es/locale/source/en_US';
import SearchBar from '@/components/searchBar';
import Cookies from 'js-cookie';
import { setSocketStore } from '@/store/socketStore';

const { Header, Footer, Content } = SemiLayout;

const { Title, Text } = Typography;

const currentYear = new Date().getFullYear();

const desktopNavigations = (role: 'Admin' | 'Mentor' | 'Mentee') => {
    const iconClassName = 'color-primary';
    const iconSize: IconSize = 'large' as const;

    switch (role) {
    case 'Mentee':
        return [
            {
                itemKey: 'cospace',
                text: 'Booking & Cospace',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/cospace',
            },
            {
                itemKey: 'Wishlist',
                text: 'Wishlist',
                icon: <IconFavoriteList className={iconClassName} size={iconSize} />,
                path: '/wishlist',
            },
        ];
    case 'Mentor':
        return [
            {
                itemKey: 'dashboard',
                text: 'Dashboard',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/mentor',
            },
            {
                itemKey: 'myServices',
                text: 'My Services',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/mentor/services',
            },
            {
                itemKey: 'cospace',
                text: 'Booking & Cospace',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/mentor/cospace',
            },
        ];
    case 'Admin':
        return [
            {
                itemKey: 'user',
                text: 'Users',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/User',
            },
            {
                itemKey: 'userRole',
                text: 'User Roles',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/UserRole',
            },
            {
                itemKey: 'field',
                text: 'Fields',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/Field',
            },
            {
                itemKey: 'company',
                text: 'Companies',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/Company',
            },
            {
                itemKey: 'jobTitle',
                text: 'Job Titles',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/JobTitle',
            },
            {
                itemKey: 'location',
                text: 'Locations',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/Location',
            },
            {
                itemKey: 'serviceType',
                text: 'Service Types',
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/admin/ServiceType',
            },
        ];
    default:
        return [];
    }
};

const mobileNavigations = (role: 'Admin' | 'Mentor' | 'Mentee') => {
    const iconClassName = 'color-primary' as const;
    const iconSize = 'extra-large' as const;

    switch (role) {
    case 'Mentee':
        return [
            {
                itemKey: 'home',
                text: <Title heading={6}>Home</Title>,
                icon: <IconHome className={iconClassName} size={iconSize} />,
                path: '/',
            },
            {
                itemKey: 'events',
                text: <Title heading={6}>Bookings</Title>,
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/events',
            },
            {
                itemKey: 'profile',
                // text: <Title heading={6}>Me</Title>,
                text: <Title heading={6}>Me</Title>,
                icon: <IconUser className={iconClassName} size={iconSize} />,
                path: '/profile',
            },
        ];
    case 'Mentor':
        return [
            {
                itemKey: 'home',
                text: <Title heading={6}>Home</Title>,
                icon: <IconHome className={iconClassName} size={iconSize} />,
                path: '/',
            },
            {
                itemKey: 'events',
                text: <Title heading={6}>Bookings</Title>,
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/events',
            },
            {
                itemKey: 'profile',
                // text: <Title heading={6}>Me</Title>,
                text: <Title heading={6}>Me</Title>,
                icon: <IconUser className={iconClassName} size={iconSize} />,
                path: '/profile',
            },
        ];
    case 'Admin':
        return [
            {
                itemKey: 'home',
                text: <Title heading={6}>Home</Title>,
                icon: <IconHome className={iconClassName} size={iconSize} />,
                path: '/',
            },
            {
                itemKey: 'events',
                text: <Title heading={6}>Bookings</Title>,
                icon: <IconCalendar className={iconClassName} size={iconSize} />,
                path: '/events',
            },
            {
                itemKey: 'profile',
                // text: <Title heading={6}>Me</Title>,
                text: <Title heading={6}>Me</Title>,
                icon: <IconUser className={iconClassName} size={iconSize} />,
                path: '/profile',
            },
        ];
    default:
        return [];
    }
};

const Layout: FC<{role: 'Admin' | 'Mentor' | 'Mentee'}> = ({ role }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const { currentUser, unReadMessages } = useCurrentUserStore();

    const checkIfMentorNotActive = (user) => {
        return user && user.mentorId && !user.mentorActive;
    };

    const checkIfMenteeNotReady = (user) => {
        return user && user.menteeId && (!user.firstName || !user.lastName);
    };

    const logout = () => {
        Cookies.remove('token');
        setSocketStore();
        Toast.success('Log Out Successfully!');
        fetchCurrentUser().then(() => {
            navigate('/');
        });
    };

    const goToFeedback = () => {
        window.open('https://forms.gle/UTfZVGCDLZnrT5eDA', '_blank');
    };

    const avatarComponent = useMemo(() => {
        return currentUser && currentUser.avatarId ? (
            <Avatar
                size='default'
                src={`${import.meta.env.VITE_APP_BASE_API}/file/azure/${currentUser?.avatarId}`}
            />
        ) : (
            <Avatar size='default'>
                {currentUser?.firstName?.charAt(0)}
            </Avatar>
        );
    }, [currentUser]);

    const userMenuComponent = useMemo(() => {
        if (currentUser &&
            currentUser.id > 0 &&
            (currentUser.mentorId && // is mentor
            currentUser.mentorActive && // is active
            role === 'Mentor' ||
            currentUser.menteeId &&
            role === 'Mentee')
        ) {
            return (
                <Dropdown
                    position={'bottomRight'}
                    render={<Dropdown.Menu>
                        <Dropdown.Item onClick={() => navigate(currentUser.mentorId ? '/mentor/profile' : '/profile')}>
                            Profile
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => navigate(currentUser.mentorId ? '/mentor/account' : '/account')}>
                            Account
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => navigate(currentUser.mentorId ? '/mentor/notification' : '/notification')}>
                            <Space align='center'>
                                <span>Notification</span>
                                {unReadMessages && unReadMessages > 0 ? (
                                    <Badge count={unReadMessages} overflowCount={10} type='danger' />
                                ) : undefined}

                            </Space>
                        </Dropdown.Item>
                        <Dropdown.Item onClick={goToFeedback}>
                            Feedback
                        </Dropdown.Item>
                        <Dropdown.Item onClick={logout}>Sign Out</Dropdown.Item>
                    </Dropdown.Menu>}
                >
                    {
                        unReadMessages && unReadMessages > 0 ? (
                            <Badge type='danger' dot>
                                {avatarComponent}
                            </Badge>
                        ) : avatarComponent
                    }
                </Dropdown>
            );
        } else {
            return (
                <Button
                    theme='solid'
                    type='primary'
                    onClick={() => navigate('/login')}
                >
                Log In
                </Button>
            );
        }
    }, [ currentUser, role, unReadMessages ]);

    const becomeMentor = (user) => {
        if (user &&
            user.id > 0 &&
            user.mentorId
        ) {
            navigate('/mentor');
        } else {
            navigate('/sign_up?isMentor=1');
        }
    };

    useEffect(() => {
        fetchCurrentUser();
    }, []);

    useEffect(() => {
        // console.log('location', location);
        window.scrollTo({ top: 0 });
        Cookies.set('redirectUrl', location.pathname, { expires: new Date('2100-01-01T00:00Z') });
        if (
            checkIfMentorNotActive(currentUser) &&
            (location.pathname === '/mentor' ||
            location.pathname.startsWith('/mentor/')) &&
            !location.pathname.startsWith('/mentor/review')
        ) {
            // console.log('check /mentor/review', location);
            navigate('/mentor/review');
        } else if (checkIfMenteeNotReady(currentUser) && !location.pathname.startsWith('/profile')) {
            navigate('/profile?openEdit=1');
        }
    }, [ currentUser, location ]);

    return (
        <LocaleProvider locale={en_US}>
            <SemiLayout>
                <Header className='show-only-desktop'>
                    <Nav mode='horizontal' className='header-nav'>
                        <Nav.Header>
                            <Space align='center' spacing='loose' className='w-100'>
                                {/* <Title heading={5} onClick={() => navigate('/')}>CallMentor</Title> */}
                                <img
                                    src='/logo.jpg'
                                    height={'30px'}
                                    onClick={() => navigate(currentUser?.mentorId ? '/mentor' : '/')}
                                    className='clickable'
                                />
                                { role === 'Mentee' ? (<SearchBar />) : undefined }
                            </Space>
                        </Nav.Header>
                        <Nav.Footer style={{ padding: '0 0' }}>
                            <Nav
                                mode='horizontal'
                                style={{ height: '100%', border: 'none' }}
                                defaultOpenKeys={['home']}
                            >
                                <Tooltip content='Give feedback and win a $200 Amazon Gift Card!'>
                                    <img
                                        src='/surprise.gif'
                                        height='50px'
                                        className='clickable'
                                        onClick={goToFeedback}
                                    />
                                </Tooltip>

                                {desktopNavigations(role).map(item => (
                                    <Nav.Item
                                        // style={{
                                        //     flexDirection: 'column',
                                        //     height: '100%',
                                        //     alignItems: 'center',
                                        // }}
                                        className={location.pathname === item.path ? 'nav-selected' : ''}
                                        key={item.itemKey}
                                        // icon={item.icon}
                                        itemKey={item.itemKey}
                                        text={item.text}
                                        onClick={() => navigate(item.path)}
                                    />
                                ))}
                                {role === 'Mentee' && (
                                    <Nav.Item
                                        key='becomeMentor'
                                        itemKey='becomeMentor'
                                        text='Mentor Center'
                                        onClick={() => becomeMentor(currentUser)}
                                    />
                                )}
                            </Nav>
                            {userMenuComponent}
                        </Nav.Footer>
                    </Nav>
                </Header>
                <Content>
                    <div className='show-only-mobile'>
                        <Nav mode='horizontal' className='header-nav'>
                            <Nav.Header>
                                <Space align='center' spacing='loose' className='w-100'>
                                    {/* <Title heading={5} onClick={() => navigate('/')}>CallMentor</Title> */}
                                    <img
                                        src='/logo.jpg'
                                        height={'30px'}
                                        onClick={() => navigate(currentUser?.mentorId ? '/mentor' : '/')}
                                        className='clickable'
                                    />
                                </Space>
                            </Nav.Header>
                            <Nav.Footer style={{ padding: '0 0' }}>
                                {userMenuComponent}
                            </Nav.Footer>
                        </Nav>
                    </div>
                    <div className='main-container'>
                        <Outlet />
                    </div>
                    <div className='show-only-desktop'>
                        <Divider />
                        <Space align='center'>
                            <Text size='small'>
                                &nbsp;&nbsp;© {currentYear} Callmentor.
                            </Text>
                            <Text
                                link={{ href: import.meta.env.VITE_APP_PRIVACY_POLICY, target: '_blank' }}
                                size='small'
                            >
                                Privacy Policy
                            </Text>
                            <Text
                                link={{ href: import.meta.env.VITE_APP_TERMS, target: '_blank' }}
                                size='small'
                            >
                                Terms of Use
                            </Text>
                        </Space>
                    </div>
                </Content>
                {/* <Footer className='show-only-mobile'>
                    <Nav mode='horizontal' className='w-100'>
                        <Nav.Header className='w-100'>
                            <MobileNavigation navigations={mobileNavigations(role)} />
                        </Nav.Header>
                    </Nav>
                </Footer> */}
            </SemiLayout>
        </LocaleProvider>

    );
};


export default Layout;
