import {
    IconCalendar,
    IconFavoriteList,
    IconHome,
    IconHorn,
    IconSize,
    IconUser,
    IconUserGroup,
    IconMenu,
    IconClose,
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
    Badge, Modal } from '@douyinfe/semi-ui';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useEffect, useMemo, useState, type FC } from 'react';
// import MobileNavigation from './parts/navigation/MobileNavigation';
import useCurrentUserStore, { fetchCurrentUser } from '@/store/currentUserStore';
import { useLayoutStateStore } from '@/store/layout-store';
import en_US from '@douyinfe/semi-ui/lib/es/locale/source/en_US';
import SearchBar from '@/components/searchBar';
import Cookies from 'js-cookie';
import { setSocketStore } from '@/store/socketStore';
import { IconYoutube } from '@douyinfe/semi-icons';
const { Header, Footer, Content } = SemiLayout;

const { Title, Text } = Typography;

const currentYear = new Date().getFullYear();

const Layout: FC<{role: 'Admin' | 'Mentor' | 'Mentee'}> = ({ role }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const { currentUser, unReadMessages } = useCurrentUserStore();

    const [ isMenuOpen, setIsMenuOpen ] = useState(false);
    const checkIfMentorNotActive = (user) => {
        return user && user.mentorId && !user.mentorActive;
    };

    const checkIfMenteeNotReady = (user) => {
        return user && user.menteeId && (!user.firstName || !user.lastName);
    };
    const [isModalVisible, setIsModalVisible] = useState(false);
   
    const mentorVideoUrl = 'https://www.youtube.com/embed/S4EvCw2DHV8';
    const menteeVideoUrl = 'https://www.youtube.com/embed/RgfBEzUOd0c';
    const [videoUrl, setVideoUrl] = useState('');
    const openModal = () => {
        const url = role === 'Mentee' ? menteeVideoUrl: mentorVideoUrl;
        setVideoUrl(url);
        setIsModalVisible(true);
    };


    const closeModal = () => {
        setIsModalVisible(false);
        setVideoUrl(''); 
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
        if (currentUser && currentUser.id > 0) {
            return (
                <Dropdown
                    position={'bottomRight'}
                    mouseLeaveDelay={500}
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
                        <Dropdown.Item onClick={() => becomeMentor(currentUser)}>
                            Become Mentor
                        </Dropdown.Item>
                        <Dropdown.Item onClick={goToFeedback}>
                            Feedback
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => window.location.href = 'mailto:info@call-mentor.com'}>
                            Email Us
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
            window.open('/#/mentor', '_blank');
        } else {
            navigate('/sign_up?isMentor=1');
        }
    };

    const desktopNavigations = (role: 'Admin' | 'Mentor' | 'Mentee', user) => {
        switch (role) {
        case 'Mentee':
            const menteeNavs = [
                {
                    itemKey: 'Youtebue',
                    text:"",
                    icon:<IconYoutube  size="extra-large" style={{color:"red"}}/>,
                    onClick: openModal,
                    
                },
                {
                    itemKey: 'home',
                    text: 'Home',
                    path: user && user.mentorId ? '/mentor' : '/',
                    onClick: () => navigate(user && user.mentorId ? '/mentor' : '/'),
                },
                {
                    itemKey: 'cospace',
                    text: 'Booking & Cospace',
                    path: '/cospace',
                    onClick: () => navigate('/cospace'),
                },
                {
                    itemKey: 'Wishlist',
                    text: 'Wishlist',
                    path: '/wishlist',
                    onClick: () => navigate('/wishlist'),
                },
                
                // {
                //     itemKey: 'becomeMentor',
                //     text: 'Become Mentor',
                //     path: '/becomeMentor',
                //     onClick: () => becomeMentor(currentUser),
                // },
            ];
            if (user && user.mentorId) {
                return menteeNavs.filter(n => ![ 'cospace', 'Wishlist',"Youtebue" ].includes(n.itemKey));
            } else if (user && user.menteeId) {
                return menteeNavs;
            } {
                return menteeNavs.filter(n => !['cospace'].includes(n.itemKey));
            }
        case 'Mentor':
            return [
                {
                    itemKey: 'Youtebue',
                    text:"",
                    icon:<IconYoutube  size="extra-large" style={{color:"red"}}/>,
                    onClick: openModal,
                    
                },
                {
                    itemKey: 'dashboard',
                    text: 'Dashboard',
                    path: '/mentor',
                    onClick: () => navigate('/mentor'),
                },
                {
                    itemKey: 'myServices',
                    text: 'My Services',
                    path: '/mentor/services',
                    onClick: () => navigate('/mentor/services'),
                },
                {
                    itemKey: 'cospace',
                    text: 'Booking & Cospace',
                    path: '/mentor/cospace',
                    onClick: () => navigate('/mentor/cospace'),
                },
                {
                    itemKey: 'marketSpace',
                    text: 'Market Space',
                    path: '/marketSpace',
                    onClick: () => window.open('/', '_blank'),
                },
            ];
        default:
            return [];
        }
    };

    useEffect(() => {
        fetchCurrentUser();
    }, []);

    useEffect(() => {
        // console.log('location', location);
        window.scrollTo({ top: 0 });
        Cookies.set('redirectUrl', location.pathname, { expires: new Date('2100-01-01T00:00Z') });

        // rewrite rules
        if (
            checkIfMentorNotActive(currentUser) &&
            (location.pathname === '/mentor' ||
            location.pathname.startsWith('/mentor/')) &&
            !location.pathname.startsWith('/mentor/review')
        ) {
            // console.log('check /mentor/review', location);
            navigate('/mentor/review');
        } else if (checkIfMenteeNotReady(currentUser) && !location.pathname.startsWith('/registration')) {
            navigate('/registration');
        } else if (currentUser && currentUser.mentorId && currentUser.mentorActive && location.pathname === '/cospace') {
            navigate('/mentor/cospace');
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
                                { role === 'Mentee' && !location.pathname.startsWith('/search-result') ? (<SearchBar />) : undefined }
                            </Space>
                        </Nav.Header>
                        <Nav.Footer style={{ padding: '0 0' }}>
                            <Nav
                                mode='horizontal'
                                style={{ height: '100%', border: 'none' }}
                                defaultOpenKeys={['home']}
                            >
                                {/* <Tooltip content='Give feedback and win a $200 Amazon Gift Card!'>
                                    <img
                                        src='/video.jpg'
                                        height='50px'
                                        className='clickable'
                                        onClick={goToFeedback}
                                    />
                                </Tooltip> */}
                                   
                                {desktopNavigations(role, currentUser).map(item => (
                                    <Nav.Item style={{ padding: '0 10px', height:'100%'}}
                                        className={location.pathname === item.path ? 'nav-selected' : ''}
                                        key={item.itemKey}
                                        // icon={item.icon}
                                        itemKey={item.itemKey}
                                        text={item.text}
                                        icon={item.icon}
                                        onClick={item.onClick}
                                    />
                                ))}
                                <Nav.Item className='avatar-navigation-item'>
                                    {userMenuComponent}
                                </Nav.Item>
                            </Nav>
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
                                    <Button icon={isMenuOpen ? <IconClose /> : <IconMenu />} onClick={() => setIsMenuOpen(!isMenuOpen)} />
                                </Space>
                            </Nav.Header>
                            <Nav.Footer style={{ padding: '0 0' }}>
                                {userMenuComponent}
                            </Nav.Footer>
                        </Nav>

                        {isMenuOpen && (
                            <Nav mode='vertical' className='mobile-nav-menu' >
                                {desktopNavigations(role, currentUser).map(item => (
                                    <Nav.Item
                                        key={item.itemKey}
                                        itemKey={item.itemKey}
                                        text={item.text}
                                        icon={item.icon}
                                        onClick={item.onClick}
                                    />
                                ))}
                            </Nav>
                        )}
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

                <Modal
                    title={role === 'Mentor' ? 'Callmentor Guide' : 'Callmentor Guide'}
                    visible={isModalVisible}
                    onCancel={closeModal}
                    footer={null}
                    width="55%"
                    height="75%"
                    
                >
                    <iframe
                        width="100%"    
                        height="440"
                        src={videoUrl}
                        title={role === 'Mentor' ? 'Mentor Video' : 'Mentee Video'}
                        style={{marginBottom: '60px'}}
                        allowFullScreen
                    ></iframe>
                </Modal>
                
            </SemiLayout>
        </LocaleProvider>

    );
};


export default Layout;
