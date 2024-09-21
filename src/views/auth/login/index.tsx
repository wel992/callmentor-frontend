import { Avatar, Banner, Button, Card, Col, Form, Row, Space, Typography, Divider, Image } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { login } from '@/api/models/auth';
import Cookies from 'js-cookie';
import useLogInStore from '@/store/logInStore';
import Icon, { IconLock, IconMailStroked1 } from '@douyinfe/semi-icons';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';
import { useEffect } from 'react';
import ErrorMessage from '@/components/errorMessage';

const { Title, Text } = Typography;

const Login = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const { errorMessage, loading } = useLogInStore();

    const handleSubmit = (values) => {
        // console.log(values);
        useLogInStore.setState((state) => {
            state.loading = true;
        });
        login(values).send().then((result) => {
            // console.log(result);
            Cookies.set('token', result.token, { expires: new Date('2100-01-01T00:00Z') });
            setSocketStore();
            fetchCurrentUser().then((user) => {
                useLogInStore.setState((state) => {
                    state.loading = false;
                });
                if (user.mentorId) {
                    if (user.mentorActive) {
                        navigate(Cookies.get('redirectUrl') || '/mentor');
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
                <Card bordered={false} style={{ backgroundColor: 'transparent' }}>
                    <Row className='auth-row' type='flex' justify='space-around' align='middle'>
                        <Col sm={24} md={12}>
                            <Card className='auth-card' bodyStyle={{ padding: '40px' }}>
                                <Space vertical align='start' className='w-100' spacing='loose'>
                                    <br />
                                    <Title heading={3}>Accelerate your career</Title>
                                    <Text size='normal'>
                                    Get access to our expert community of Mentors in Design, Product, AI, Tech, and more worldwide.
                                    </Text>
                                    <Row className='w-100'>
                                        <Col span={11}>
                                            <Button
                                                className='google-login'
                                                type='primary'
                                                size='large'
                                                theme='solid'
                                                block
                                                disabled={loading}
                                                icon={<Avatar
                                                    src={'/google.jpg'}
                                                    shape='square'
                                                    size='small'
                                                    style={{ width: '23px', height: '23px' }}
                                                />}
                                                onClick={() => loginWithExternal('google')}
                                            >
                                            Google
                                            </Button>
                                        </Col>
                                        <Col span={2} />
                                        <Col span={11}>
                                            <Button
                                                className='linkedin-login'
                                                type='primary'
                                                size='large'
                                                theme='solid'
                                                block
                                                disabled={loading}
                                                icon={<Avatar
                                                    src={'/linkedin.png'}
                                                    shape='square'
                                                    size='small'
                                                />}
                                                onClick={() => loginWithExternal('linkedin')}
                                            >
                                        LinkedIn
                                            </Button>
                                        </Col>
                                    </Row>
                                    <Divider className='dividercontext' dashed margin='12px' align='center'>
                                or continue with email
                                    </Divider>
                                    <Form onSubmit={values => handleSubmit(values)} labelPosition='inset' className='w-100'>
                                        <Form.Input
                                            field='username'
                                            label={<IconMailStroked1 />}
                                            trigger='blur'
                                            placeholder={'Email'}
                                            size='large'
                                            rules={[
                                                { required: true, message: 'Email cannot be empty' },
                                            ]}

                                        />
                                        <Form.Input
                                            field='password'
                                            mode='password'
                                            label={<IconLock />}
                                            placeholder={'Password'}
                                            size='large'
                                            rules={[
                                                { required: true, message: 'Password cannot be empty' },
                                            ]}
                                        />
                                        <Space
                                            align='center'
                                            className='w-100'
                                            spacing={16}
                                            vertical
                                        >
                                            <div className='w-100' style={{ textAlign: 'end' }}>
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
                                                    <ErrorMessage errorMessage={errorMessage} />
                                                )}
                                            </div>
                                        </Space>
                                    </Form>
                                    <div className='w-100' style={{ textAlign: 'center' }}>
                                        <Text>Don’t have an account? </Text>
                                    </div>
                                    <div className='w-100' style={{ textAlign: 'center' }} >
                                        <Row className='w-100'>
                                            <Col span={12} style={{ textAlign: 'left' }}>
                                                <Text link underline size='small' onClick={() => navigate('/sign_up')}>
                                                Sign up as Mentee
                                                </Text>
                                            </Col>

                                            <Col span={12} style={{ textAlign: 'right' }}>
                                                <Text link underline size='small' onClick={() => navigate('/sign_up?isMentor=1')}>
                                                Sign up as Mentor
                                                </Text>
                                            </Col>
                                        </Row>
                                    </div>
                                </Space>
                            </Card>

                        </Col>

                        <Col sm={0} md={12}>
                            <div className='auth-banner'>
                                <img src='/loginImage.png' style={{ height: '50vh' }} />
                            </div>
                        </Col>
                    </Row>
                </Card>
            </div>
        </div>
    );
};

export default Login;
