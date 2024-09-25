import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { Avatar, Button, Card, Col, Divider, Form, Row, Space } from '@douyinfe/semi-ui';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { sendOneTimePassword, signup } from '@/api/models/auth';
import useSignUpStore from '@/store/signUpStore';
import Cookies from 'js-cookie';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';
import { useEffect, useState } from 'react';
import ErrorMessage from '@/components/errorMessage';
import { IconLock, IconMailStroked1 } from '@douyinfe/semi-icons';

const SignUp = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const { wait, waitSeconds, errorMessage, loading } = useSignUpStore();

    const [ showSpamMessage, setShowSpamMessage ] = useState(false);

    const DISABLE_OPT_SECONDS = 60;

    const sendVerificationCode = (values) => {
        setShowSpamMessage(true);
        // console.log(values);
        if (!values.email) {
            return;
        }
        useSignUpStore.setState((state) => {
            state.wait = true;
            state.waitSeconds = DISABLE_OPT_SECONDS;
        });
        const myInterval = setInterval(() => {
            return useSignUpStore.setState((state) => {
                state.waitSeconds = state.waitSeconds - 1;
            });
        }, 1000);

        setTimeout(() => {
            useSignUpStore.setState((state) => {
                state.wait = false;
                state.waitSeconds = DISABLE_OPT_SECONDS;
            });
            clearInterval(myInterval);
        }, DISABLE_OPT_SECONDS * 1000);
        sendOneTimePassword({ email: values.email }).send().then((result) => {
            // console.log(result);
        });
    };

    const isMentor = () => {
        return searchParams.get('isMentor') === '1';
    };

    const handleSubmit = (values) => {
        useSignUpStore.setState((state) => {
            state.loading = true;
        });
        // console.log(values);
        values.isMentor = isMentor();
        signup(values).send().then((result) => {
            // console.log(result);
            Cookies.set('token', result.token, { expires: new Date('2100-01-01T00:00Z') });
            setSocketStore();
            fetchCurrentUser().then((user) => {
                useSignUpStore.setState((state) => {
                    state.loading = false;
                });
                if (user.mentorId) {
                    if (user.mentorActive) {
                        navigate('/mentor');
                    } else {
                        navigate('/mentor/review');
                    }
                } else {
                    navigate('/profile?openEdit=1');
                }
            });
        }).catch((error) => {
            console.log(error);
            useSignUpStore.setState((state) => {
                state.errorMessage = error.message;
                state.loading = false;
            });
        });
    };

    const validateEmail = (email) => {
        // only check if the format is xxxx@xxx
        if (!email) {
            return false;
        }
        const emailArr = email.split('@');

        return emailArr.length == 2 && emailArr[0].length > 0 && emailArr[1].length > 0;
    };

    const validateConfirmPassword = (values) => {
        return values.password === values.confirmPassword;
    };

    const signupWithExternal = (provider) => {
        Cookies.set('signup_ismentor', isMentor() ? '1' : '0', { expires: new Date('2100-01-01T00:00Z') });
        window.location.href = `${import.meta.env.VITE_APP_BASE_API}/auth/${provider}`;
    };

    useEffect(() => {
        useSignUpStore.setState((state) => {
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
                                <Space vertical align='start' className='w-100'>
                                    <Title heading={3}>Sign Up as {isMentor() ? 'Mentor' : 'Mentee'}</Title>
                                    <Text size='normal'>
                                        Sign up with your social account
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
                                                onClick={() => signupWithExternal('google')}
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
                                                onClick={() => signupWithExternal('linkedin')}
                                            >
                                        LinkedIn
                                            </Button>
                                        </Col>
                                    </Row>
                                    <Divider className='dividercontext' dashed margin='12px' align='center'>
                                        or sign up with email
                                    </Divider>
                                    <Form onSubmit={values => handleSubmit(values)} labelPosition='inset' className='w-100'>
                                        {({ values }) => (
                                            <>
                                                <Form.Input
                                                    field='email'
                                                    placeholder={isMentor() ? 'Email' : 'Please use your educational email'}
                                                    label={<IconMailStroked1 />}
                                                    size='large'
                                                    rules={[
                                                        { required: true, message: 'Email cannot be empty' },
                                                        { validator: (rule, value) => validateEmail(value), message: 'Email format is incorrect' },
                                                    ]}
                                                />
                                                <Space
                                                    vertical
                                                    align='start'
                                                    className='w-100'
                                                >
                                                    <Button
                                                        theme='solid'
                                                        type='primary'
                                                        size='large'
                                                        onClick={() => sendVerificationCode(values)}
                                                        disabled={wait}
                                                    >
                                                        {wait ? `You can resend after ${waitSeconds} seconds` : 'Send Code'}
                                                    </Button>
                                                    {showSpamMessage && (
                                                        <Text size='small' type='tertiary' style={{ textAlign: 'left' }}>
                                                Please check your spam folder and mark it as safe if you didn't receive the verification code.
                                                        </Text>
                                                    )}
                                                </Space>
                                                <Form.Input
                                                    field='oneTimePassword'
                                                    label={' '}
                                                    placeholder='Verification Code'
                                                    size='large'
                                                    rules={[
                                                        { required: true, message: 'One time password cannot be empty' },
                                                    ]}
                                                />
                                                <Form.Input
                                                    field='password'
                                                    mode='password'
                                                    label={<IconLock />}
                                                    placeholder='Password'
                                                    size='large'
                                                    rules={[
                                                        { required: true, message: 'Password cannot be empty' },
                                                    ]}
                                                />
                                                <Form.Input
                                                    field='confirmPassword'
                                                    mode='password'
                                                    label={<IconLock />}
                                                    placeholder='Confirm Password'
                                                    size='large'
                                                    rules={[
                                                        { required: true, message: 'Password cannot be empty' },
                                                        { validator: (rule, value) => validateConfirmPassword(values), message: 'Password does not match' },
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
                                                        htmlType='submit'
                                                        loading={loading}
                                                        block
                                                    >
                                                        Sign Up
                                                    </Button>
                                                    {errorMessage && (
                                                        <ErrorMessage errorMessage={errorMessage} />
                                                    )}
                                                </Space>
                                            </>
                                        )}
                                    </Form>
                                    <div style={{ textAlign: 'center' }} className='w-100'>
                                        <Text size='small'>Already have an account? </Text>
                                        <Text link underline size='small' onClick={() => navigate('/login')}>
                                                            Log in
                                        </Text>
                                    </div>
                                    <div style={{ textAlign: 'center' }} className='w-100'>
                                        <Text size='small'>By continuing, you agree to our <Text link={{ href: import.meta.env.VITE_APP_PRIVACY_POLICY, target: '_blank' }} size='small'>Privacy Policy</Text> and<br /><Text link={{ href: import.meta.env.VITE_APP_TERMS, target: '_blank' }} size='small'>Terms of Use</Text>.</Text>
                                    </div>
                                    <div style={{ textAlign: 'center' }} className='w-100'>
                                        {!isMentor() && (
                                            <Text size='small'>
                                                     If you don’t have a student email, complete this <Text link size='small' underline onClick={() => window.open('https://forms.gle/N1KspZ1qZLst36xX6', '_blank')}>form</Text> to register.
                                            </Text>
                                        )}
                                    </div>
                                </Space>
                            </Card>

                        </Col>

                        <Col sm={0} md={12}>
                            <Space vertical spacing='loose' className='auth-banner'>
                                <img src='/login.jpg' style={{ height: '30vh' }} />
                                <Text className='auth-banner-text'>The Solution For Students’<br /> First Job</Text>
                            </Space>
                        </Col>
                    </Row>
                </Card>
            </div>
        </div>
    );
};

export default SignUp;
