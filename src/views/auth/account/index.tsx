import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { Button, Card, Modal, Skeleton, Space, Tag, Typography } from '@douyinfe/semi-ui';
import { useState } from 'react';
import changePasswordFormMetadata from '@/views/auth/account/changePassword.form';

const Account = () => {
    const currentUser = useCurrentUserStore(state => state.currentUser);

    const [ changePasswordVisible, setChangePasswordVisible ] = useState(false);

    const [saving, setSaving] = useState(false);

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
            // await changePassword(values.oldPassword, values.newPassword);
            setChangePasswordVisible(false);
        } catch (e) {
            console.error(e);
        } finally {
            setSaving(false);
        }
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
                    <Button
                        type='primary'
                        theme='solid'
                        size='large'
                        onClick={() => setChangePasswordVisible(true)}
                    >
                      Change Password
                    </Button>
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
                            saving={saving}
                        />
                    </div>
                </div>

            </Modal>
        </div>
    );
};

export default Account;