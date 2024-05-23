import { Avatar, Button, Card, Col, Form, Row, Space, Typography } from '@douyinfe/semi-ui';

import { IconLock, IconUser } from '@douyinfe/semi-icons';

import { useNavigate, useSearchParams } from 'react-router-dom';
import { login } from '@/api/models/auth';
import Cookies from 'js-cookie';
import useLogInStore from '@/store/logInStore';

import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';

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
                    navigate('/');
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

    return (
        <Card
            style={{ marginTop: '5%' }}
            className='primary-white-color-background'
            shadows='always'
        >
            <Row>
                <Col
                    sm={24}
                    md={12}
                    lg={16}
                    style={{ textAlign: 'center' }}
                >
                    <Space
                        vertical
                        align='center'
                        className='w-100 h-100'
                    >
                        <Title heading={2}>
                            Log In as {isMentor() ? 'Mentor' : 'Mentee'}
                        </Title>
                    </Space>
                </Col>
                <Col sm={24} md={12} lg={8}>
                    <Card shadows='always'>
                        <Form onSubmit={values => handleSubmit(values)}>
                            <Form.Input
                                field='username'
                                label='UserName (Email)'
                                prefix={<IconUser />}
                                size='large'
                                rules={[
                                    { required: true, message: 'Email cannot be empty' },
                                ]}
                            />
                            <Form.Input
                                field='password'
                                mode='password'
                                label='Password'
                                prefix={<IconLock />}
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
                                <p>{errorMessage}</p>
                                <Button
                                    type='primary'
                                    size='large'
                                    block
                                    loading={loading}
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
                                    loading={loading}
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
                                    <Text link underline onClick={() => navigate('/sign_up')}>
                                Sign up as Mentee
                                    </Text>
                                    <br />
                                    <Text link underline onClick={() => navigate('/sign_up?isMentor=1')}>
                                Sign up as Mentor
                                    </Text>
                                </div>
                            </Space>
                        </Form>
                    </Card>
                </Col>
            </Row>






        </Card>
    );
};

export default Login;
