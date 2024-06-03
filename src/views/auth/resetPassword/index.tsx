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
                                &nbsp;Reset Password
                                </Title>
                                <Title heading={6}>
                                &nbsp;&nbsp;Please enter your new password.
                                </Title>
                            </Space>
                        </Col>
                        <Col
                            sm={24}
                            md={12}
                        >
                            <Card shadows='always' className='round-border unclickable'>
                                <FormBuilder
                                    fieldConfigs={resetPasswordFormMetadata}
                                    initEntity={undefined}
                                    handleSubmit={handleSubmit}
                                    validateFields={validate}
                                    saving={saving}
                                />
                            </Card>
                        </Col>
                    </Row>






                </Card>
            </div>
        </div>
    );
};

export default ResetPassword;
