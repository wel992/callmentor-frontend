import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { Avatar, Button, Card, Modal, Skeleton, Space, Tag, Toast, Typography } from '@douyinfe/semi-ui';
import { useState } from 'react';
import changePasswordFormMetadata from '@/views/auth/account/changePassword.form';
import { changePassword } from '@/api/models/auth';

const Account = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);

    const [ changePasswordVisible, setChangePasswordVisible ] = useState(false);

    const [ saving, setSaving ] = useState(false);

    const { Title, Text, Paragraph } = Typography;

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    const handleSubmit = async (values: any) => {
        setSaving(true);
        try {
            await changePassword({ oldPassword: values.oldPassword, newPassword: values.newPassword });
            setChangePasswordVisible(false);
            Toast.success('Password changed successfully');
        } catch (e) {
            console.error(e);
        } finally {
            setSaving(false);
        }
    };

    const validate = (values) => {
        const error = {
            oldPassword: !values.oldPassword ? 'Old password is required' : undefined,
            newPassword: !values.newPassword ? 'New password is required' : undefined,
            confirmPassword: !values.confirmPassword ? 'Confirm password is required' : undefined,
        };
        if (values.newPassword !== values.confirmPassword) {
            error['confirmPassword'] = 'Passwords do not match';
        }

        return error.confirmPassword || error.newPassword || error.oldPassword ? error : null;
    };

    return (
        <div className='content-container'>
            <Skeleton placeholder={placeholder} loading={!currentUser} className='w-100'>
                <Space vertical align='start' className='w-100' spacing={16}>
                    <br />
                    <Title heading={3}>Account</Title>
                    <Card shadows='always' className='unclickable'>
                        <Space vertical className='w-100'>
                            <Text strong>Email: {currentUser?.email}</Text>
                        </Space>
                    </Card>
                    {currentUser && currentUser.externalLogin && (
                        <Avatar
                            src={`/${currentUser.externalLogin.toLowerCase()}.jpg`}
                            shape='square'
                            size='small'
                        />
                    )}
                    {currentUser && !currentUser.externalLogin && (
                        <Button
                            type='primary'
                            theme='solid'
                            size='large'
                            onClick={() => setChangePasswordVisible(true)}
                        >
                      Change Password
                        </Button>
                    )}
                </Space>
            </Skeleton>
            <Modal
                title='Change Password'
                fullScreen
                visible={changePasswordVisible}
                footer={<></>}
                onCancel={() => setChangePasswordVisible(false)}
            >
                <div style={{ height: '85vh', overflow: 'auto' }}>
                    <div className='content-container'>
                        <FormBuilder
                            fieldConfigs={changePasswordFormMetadata}
                            initEntity={undefined}
                            handleSubmit={handleSubmit}
                            validateFields={validate}
                            saving={saving}
                        />
                    </div>
                </div>

            </Modal>
        </div>
    );
};

export default Account;