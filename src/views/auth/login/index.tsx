import { Button, Card, Form, Space, Typography } from '@douyinfe/semi-ui';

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

    return (
        <div style={{ maxWidth: '460px', margin: 'auto', marginTop: '5%' }}>
            <Card
                cover={
                    <Space
                        vertical
                        align='center'
                        style={{ width: '100%', marginTop: '5%', marginBottom: '5%' }}
                    >
                        <Title heading={2}>
                            Log In as {isMentor() ? 'Mentor' : 'Mentee'}
                        </Title>
                    </Space>
                }
            >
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
                </Form>


            </Card>
        </div>
    );
};

export default Login;
