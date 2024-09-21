import {
    Layout as SemiLayout,
    Nav,
    Typography,
    LocaleProvider,
    Space } from '@douyinfe/semi-ui';
import { Outlet, useNavigate } from 'react-router-dom';
import en_US from '@douyinfe/semi-ui/lib/es/locale/source/en_US';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { useEffect } from 'react';

const { Header, Content } = SemiLayout;

const BaseLayout = () => {
    const navigate = useNavigate();

    useEffect(() => {
        fetchCurrentUser();
    }, []);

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
                <Content>
                    <div className='show-only-mobile'>
                        <Nav mode='horizontal' className='header-nav'>
                            <Nav.Header>
                                <Space align='center' spacing='loose' className='w-100'>
                                    {/* <Title heading={5} onClick={() => navigate('/')}>CallMentor</Title> */}
                                    <img
                                        src='/logo.jpg'
                                        height={'30px'}
                                        className='clickable'
                                    />
                                </Space>
                            </Nav.Header>
                        </Nav>
                    </div>
                    <Outlet />
                </Content>
            </SemiLayout>
        </LocaleProvider>

    );
};


export default BaseLayout;
