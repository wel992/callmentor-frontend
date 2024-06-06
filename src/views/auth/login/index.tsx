import { Avatar, Banner, Button, Card, Col, Form, Row, Space, Typography } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { login } from '@/api/models/auth';
import Cookies from 'js-cookie';
import useLogInStore from '@/store/logInStore';

import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';
import { useEffect } from 'react';

const { Title, Text } = Typography;

const Login = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const { errorMessage, loading } = useLogInStore();

    const handleSubmit = (values) => {
        console.log(values);
        useLogInStore.setState((state) => {
            state.loading = true;
        });
        login(values).send().then((result) => {
            console.log(result);
            Cookies.set('token', result.token, { expires: new Date('2100-01-01T00:00Z') });
            setSocketStore();
            fetchCurrentUser().then((user) => {
                useLogInStore.setState((state) => {
                    state.loading = false;
                });
                if (user.mentorId) {
                    if (user.mentorActive) {
                        navigate('/mentor');
                    } else {
                        navigate('/mentor/review');
                    }
                } else {
                    navigate(Cookies.get('redirectUrl') || '/');
                }
            });
        }).catch((error) => {
            console.log(error);
            useLogInStore.setState((state) => {
                state.errorMessage = error.message;
                state.loading = false;
            });
        });
    };

    const isMentor = () => {
        return searchParams.get('isMentor') === '1';
    };

    const loginWithExternal = (provider) => {
        window.location.href = `${import.meta.env.VITE_APP_BASE_API}/auth/${provider}`;
    };

    useEffect(() => {
        useLogInStore.setState((state) => {
            state.errorMessage = '';
        });
    }, []);

    return (
        <div className='auth-container'>
            <div className='content-container'>
                <br /><br />
                <Card
                // style={{ marginTop: '5%' }}
                // className='secondary-white-color-background'
                    style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                    }}
                >
                    <Row>
                        <Col
                            sm={24}
                            md={12}
                            style={{ textAlign: 'center' }}
                        >
                            <Space
                                vertical
                                align='start'
                                className='w-100 h-100'
                                spacing={26}
                            >
                                <br />
                                {/* <img
                                src='/logo.jpg'
                                height={'30px'}
                            /> */}
                                <Title heading={2}>
                                &nbsp;Log In as Mentor/Mentee
                                </Title>
                                <Title heading={6}>
                                &nbsp;&nbsp;Find the mentor you need.
                                </Title>
                            </Space>
                        </Col>
                        <Col
                            sm={24}
                            md={12}
                        >
                            <Card shadows='always' className='round-border unclickable'>
                                <Form onSubmit={values => handleSubmit(values)}>
                                    <Form.Input
                                        field='username'
                                        label='Email'
                                        placeholder={'Email'}
                                        size='large'
                                        rules={[
                                            { required: true, message: 'Email cannot be empty' },
                                        ]}
                                    />
                                    <Form.Input
                                        field='password'
                                        mode='password'
                                        label='Password'
                                        placeholder={'Password'}
                                        size='large'
                                        rules={[
                                            { required: true, message: 'Password cannot be empty' },
                                        ]}
                                    />
                                    <Space
                                        vertical
                                        align='center'
                                        className='w-100'
                                        spacing={16}
                                    >
                                        <div className='w-100'>
                                            <Text link underline size='small' onClick={() => navigate('/forgot-password')}>
                                            Forgot password?
                                            </Text>
                                        </div>
                                        <Button
                                            theme='solid'
                                            type='primary'
                                            size='large'
                                            block
                                            htmlType='submit'
                                            loading={loading}
                                        >
                                Log In
                                        </Button>
                                        <div className='w-100'>
                                            {errorMessage && (
                                                <Banner
                                                    type='danger'
                                                    description={<Text type='danger'>{errorMessage}</Text>}
                                                    closeIcon={null}
                                                    fullMode={false}
                                                    className='bg-color-transparent'
                                                />
                                            )}
                                        </div>
                                        <Button
                                            type='primary'
                                            size='large'
                                            block
                                            disabled={loading}
                                            icon={<Avatar
                                                src={'/google.jpg'}
                                                shape='square'
                                                size='small'
                                            />}
                                            onClick={() => loginWithExternal('google')}
                                        >
                                Log In with Google
                                        </Button>
                                        <Button
                                            type='primary'
                                            size='large'
                                            block
                                            disabled={loading}
                                            icon={<Avatar
                                                src={'/linkedin.jpg'}
                                                shape='square'
                                                size='small'
                                            />}
                                            onClick={() => loginWithExternal('linkedin')}
                                        >
                                Log In with LinkedIn
                                        </Button>

                                        <div style={{ textAlign: 'center' }}>
                                            <Text>Don’t have an account? </Text>
                                            <br />
                                            <Text link underline size='small' onClick={() => navigate('/sign_up')}>
                                Sign up as Mentee
                                            </Text>
                                            <br />
                                            <Text link underline size='small' onClick={() => navigate('/sign_up?isMentor=1')}>
                                Sign up as Mentor
                                            </Text>
                                        </div>
                                    </Space>
                                </Form>
                            </Card>
                        </Col>
                    </Row>






                </Card>
            </div>
        </div>
    );
};

export default Login;
