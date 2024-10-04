import { Card, Col, Row, Space, Typography } from '@douyinfe/semi-ui';
import { useNavigate, useParams } from 'react-router-dom';
import { resetPassword } from '@/api/models/auth';
import resetPasswordFormMetadata from '@/views/auth/resetPassword/resetPassword.form';
import FormBuilder from '@/components/formBuilder';
import { useState } from 'react';

const { Title, Text } = Typography;

const ResetPassword = () => {
    const navigate = useNavigate();

    const { token } = useParams();

    const [ saving, setSaving ] = useState(false);

    const handleSubmit = (values) => {
        setSaving(true);
        resetPassword({ otp: token || '', password: values.newPassword }).send().then((result) => {
            navigate('/login');
        }).finally(() => {
            setSaving(false);
        });
    };

    const validate = (values) => {
        const error = {
            newPassword: !values.newPassword ? 'New password is required' : undefined,
            confirmPassword: !values.confirmPassword ? 'Confirm password is required' : undefined,
        };
        if (values.newPassword !== values.confirmPassword) {
            error['confirmPassword'] = 'Passwords do not match';
        }

        return error.confirmPassword || error.newPassword ? error : null;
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
                                    <Title heading={3}>Reset Password</Title>
                                    <Text size='normal'>
                                        Please enter your new password.
                                    </Text>

                                    <FormBuilder
                                        fieldConfigs={resetPasswordFormMetadata}
                                        initEntity={undefined}
                                        handleSubmit={handleSubmit}
                                        validateFields={validate}
                                        saving={saving}
                                        labelPosition='inset'
                                        saveButtonText='Reset Password'
                                    />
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

export default ResetPassword;
