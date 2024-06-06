import { Banner, Button, Card, Col, Form, Row, Space, Toast, Typography } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { forgotPassword } from '@/api/models/auth';
import { useState } from 'react';

const { Title, Text } = Typography;

const ResetPasswordRequest = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const [ errorMessage, setErrorMessage ] = useState('');
    const [ loading, setLoading ] = useState(false);

    const handleSubmit = (values) => {
        // console.log(values);
        setLoading(true);
        forgotPassword(values).send().then((result) => {
            Toast.success(result.result);
            navigate('/login');
        }).catch((error) => {
            setErrorMessage(error.message);
        }).finally(() => {
            setLoading(false);
        });
    };

    const isMentor = () => {
        return searchParams.get('isMentor') === '1';
    };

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
                                &nbsp;Forgot Password?
                                </Title>
                                <Title heading={6}>
                                &nbsp;&nbsp;We will send a password reset link to your email.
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
                                        field='email'
                                        label='Email'
                                        placeholder={'Email'}
                                        size='large'
                                        rules={[
                                            { required: true, message: 'Email cannot be empty' },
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
                                            Send Link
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
                                        <Button
                                            type='primary'
                                            size='large'
                                            block
                                            onClick={() => navigate('/login')}
                                        >
                                            Back
                                        </Button>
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

export default ResetPasswordRequest;
