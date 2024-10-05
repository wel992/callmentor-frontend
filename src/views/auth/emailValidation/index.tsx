import { Button, Card, Col, Form, Modal, Radio, RadioGroup, Row, Skeleton, Space, Spin, Typography } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { sendOneTimePassword, signupExternal } from '@/api/models/auth';
import useSignUpStore from '@/store/signUpStore';
import Cookies from 'js-cookie';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';
import ErrorMessage from '@/components/errorMessage';
import { useEffect, useState } from 'react';
import { IconMailStroked1 } from '@douyinfe/semi-icons';

const EmailValidation = () => {
    const navigate = useNavigate();

    const { Title, Paragraph, Text } = Typography;

    const [ searchParams, setSearchParams ] = useSearchParams();

    const { wait, waitSeconds, errorMessage, loading } = useSignUpStore();

    const DISABLE_OPT_SECONDS = 60;

    const [ signupAsModalVisible, setSignupAsModalVisible ] = useState(false);
    const [ isMentor, setIsMentor ] = useState(1);
    const [ showSpamMessage, setShowSpamMessage ] = useState(false);

    const [ redirecting, setRedirecting ] = useState(false);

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

    const handleSubmit = (values) => {
        useSignUpStore.setState((state) => {
            state.loading = true;
        });
        values.externalLoginId = searchParams.get('externalLoginId');
        values.identityProvider = searchParams.get('identityProvider');
        values.isMentor = isMentor;
        if (!isMentor) {
            values.eduEmail = values.email;
            values.email = searchParams.get('email');
        }

        signupExternal(values).send().then((result) => {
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
            setRedirecting(false);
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

    const onSignupAsChange = (e) => {
        setIsMentor(e.target.value);
    };

    const signupAsConfirm = () => {
        setSignupAsModalVisible(false);
        if (isMentor === 1) {
            setRedirecting(true);
            handleSubmit({ email: searchParams.get('email') });
        }
    };

    useEffect(() => {
        const signupIsmentor = Cookies.get('signup_ismentor');
        setIsMentor(signupIsmentor === '1' ? 1 : 0);
        setSignupAsModalVisible(!signupIsmentor);
        if (signupIsmentor === '1') {
            setRedirecting(true);
            handleSubmit({ email: searchParams.get('email') });
        }
    }, []);

    const placeholder = (
        <Space className='w-100' vertical align='center'>
            <Spin size='large' />
        </Space>
    );

    return (
        <Skeleton placeholder={placeholder} loading={redirecting} className='w-100'>
            <div className='auth-container'>
                <div className='content-container'>
                    <br /><br />
                    <Card bordered={false} style={{ backgroundColor: 'transparent' }}>
                        <Row className='auth-row' type='flex' justify='space-around' align='middle'>
                            <Col sm={24} md={12}>
                                <Card className='auth-card' bodyStyle={{ padding: '40px', minHeight: '50vh' }}>
                                    <Space vertical align='start' className='w-100'>
                                        <Title heading={3}>Sign Up as {isMentor ? 'Mentor' : 'Mentee'}</Title>


                                        <Form onSubmit={values => handleSubmit(values)} labelPosition='inset' className='w-100'>
                                            {({ values }) => (
                                                <>
                                                    <Form.Input
                                                        field='email'
                                                        placeholder={isMentor ? 'Email' : 'Please use your educational email'}
                                                        label={<IconMailStroked1 />}
                                                        size='large'
                                                        rules={[
                                                            { required: true, message: 'Email cannot be empty' },
                                                            { validator: (rule, value) => validateEmail(value), message: 'Email format is incorrect' },
                                                        ]}
                                                    />
                                                    <Space
                                                        vertical
                                                        className='w-100'
                                                        align='start'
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
                                                            <ErrorMessage errorMessage={errorMessage} />
                                                        )}
                                                    </Space>
                                                </>
                                            )}

                                        </Form>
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
                    <Modal
                        title='Sign Up as?'
                        visible={signupAsModalVisible}
                        closable={false}
                        centered
                        onOk={signupAsConfirm}
                        cancelButtonProps={{ style: { display: 'none' } }}
                        style={{ textAlign: 'center' }}
                    >
                        <RadioGroup
                            type='pureCard'
                            value={isMentor}
                            onChange={onSignupAsChange}
                            style={{ justifyContent: 'center' }}
                        >
                            <Radio value={0}>
                            Mentee
                            </Radio>
                            <Radio value={1}>
                            Mentor
                            </Radio>
                        </RadioGroup>

                    </Modal>
                </div>
            </div>
        </Skeleton>
    );
};

export default EmailValidation;
