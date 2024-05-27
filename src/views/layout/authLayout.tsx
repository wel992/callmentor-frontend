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
    Toast } from '@douyinfe/semi-ui';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { useEffect, useState, type FC } from 'react';
// import MobileNavigation from './parts/navigation/MobileNavigation';
import useCurrentUserStore, { fetchCurrentUser } from '@/store/currentUserStore';
import { useLayoutStateStore } from '@/store/layout-store';
import en_US from '@douyinfe/semi-ui/lib/es/locale/source/en_US';
import SearchBar from '@/components/searchBar';
import Cookies from 'js-cookie';
import { setSocketStore } from '@/store/socketStore';
import UserAvatar from '@/components/userAvatar';

const { Header, Footer, Content } = SemiLayout;

const { Title, Text } = Typography;

const currentYear = new Date().getFullYear();

const AuthLayout = () => {
    const navigate = useNavigate();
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
                                    onClick={() => navigate('/')}
                                    className='clickable'
                                />
                            </Space>
                        </Nav.Header>
                    </Nav>
                </Header>
                <Content className='auth-container'>
                    <Outlet />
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


export default AuthLayout;
