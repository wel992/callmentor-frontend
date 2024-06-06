import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { Avatar, Banner, Button, Card, Col, Form, Row, Space } from '@douyinfe/semi-ui';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { sendOneTimePassword, signupExternal } from '@/api/models/auth';
import useSignUpStore from '@/store/signUpStore';
import Cookies from 'js-cookie';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';

const EmailValidation = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const { wait, waitSeconds, errorMessage, loading } = useSignUpStore();

    const DISABLE_OPT_SECONDS = 60;

    const sendVerificationCode = (values) => {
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
            console.log(result);
        });
    };

    const isMentor = () => {
        return Cookies.get('signup_ismentor') === '1';
    };

    const handleSubmit = (values) => {
        useSignUpStore.setState((state) => {
            state.loading = true;
        });
        console.log(values);
        values.externalLoginId = searchParams.get('externalLoginId');
        values.identityProvider = searchParams.get('identityProvider');
        values.isMentor = isMentor();
        if (!isMentor()) {
            values.eduEmail = values.email;
            values.email = searchParams.get('email');
        }

        signupExternal(values).send().then((result) => {
            console.log(result);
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

    return (
        <div className='content-container'>
            <Card
                style={{ marginTop: '5%' }}
                className='primary-secondary-color-background'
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
                            <img
                                src='/logo.jpg'
                                height={'30px'}
                            />
                            <Title heading={2}>
                            Sign Up as {isMentor() ? 'Mentor' : 'Mentee'}
                            </Title>
                            <Text>Find the mentor you need. </Text>
                        </Space>
                    </Col>
                    <Col
                        sm={24}
                        md={12}
                        style={{ textAlign: 'center' }}
                    >
                        <Card>
                            <Form onSubmit={values => handleSubmit(values)}>
                                {({ values }) => (
                                    <>
                                        <Form.Input
                                            field='email'
                                            label={isMentor() ? 'Email' : 'Please use your educational email'}
                                            placeholder='Email'
                                            size='large'
                                            rules={[
                                                { required: true, message: 'Email cannot be empty' },
                                                { validator: (rule, value) => validateEmail(value), message: 'Email format is incorrect' },
                                            ]}
                                        />
                                        <div
                                            className='w-100'
                                            style={{ textAlign: 'left' }}
                                        >
                                            <Button
                                                theme='solid'
                                                type='primary'
                                                size='large'
                                                onClick={() => sendVerificationCode(values)}
                                                disabled={wait}
                                            >
                                                {wait ? `You can resent after ${waitSeconds} seconds` : 'Send Code'}
                                            </Button>

                                        </div>

                                        <Form.Input
                                            field='oneTimePassword'
                                            label='Verification Code'
                                            placeholder='Verification Code'
                                            size='large'
                                            rules={[
                                                { required: true, message: 'One time password cannot be empty' },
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
                                            Confirm
                                            </Button>
                                            {errorMessage && (
                                                <Banner
                                                    type='danger'
                                                    description={<Text type='danger'>{errorMessage}</Text>}
                                                    closeIcon={null}
                                                    fullMode={false}
                                                    className='bg-color-transparent'
                                                />
                                            )}
                                        </Space>
                                    </>
                                )}

                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Card>
        </div>
    );
};

export default EmailValidation;
