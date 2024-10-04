import { Banner, Button, Card, Col, Form, Row, Space, Toast, Typography } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { forgotPassword } from '@/api/models/auth';
import { useState } from 'react';
import ErrorMessage from '@/components/errorMessage';
import { IconMailStroked1 } from '@douyinfe/semi-icons';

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
                <Card bordered={false} style={{ backgroundColor: 'transparent' }}>
                    <Row className='auth-row' type='flex' justify='space-around' align='middle'>
                        <Col sm={24} md={12}>
                            <Card className='auth-card' bodyStyle={{ padding: '40px', minHeight: '50vh' }}>
                                <Space vertical align='start' className='w-100'>
                                    <Title heading={3}>Forgot Password?</Title>
                                    <Text size='normal'>
                                        We will send a password reset link to your email.
                                    </Text>

                                    <Form onSubmit={values => handleSubmit(values)} labelPosition='inset' className='w-100'>
                                        <Form.Input
                                            field='email'
                                            label={<IconMailStroked1 />}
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
                                                <ErrorMessage errorMessage={errorMessage} />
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

export default ResetPasswordRequest;
