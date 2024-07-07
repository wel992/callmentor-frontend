import FormBuilder from '@/components/formBuilder';
import useCurrentUserStore from '@/store/currentUserStore';
import { Avatar, Button, Card, Modal, Skeleton, Space, TabPane, Tag, Toast, Typography, Divider, Tabs, Col, Row } from '@douyinfe/semi-ui';
import React, { useState } from 'react';
import changePasswordFormMetadata from '@/views/auth/account/changePassword.form';
import { changePassword } from '@/api/models/auth';



import { IconMail } from '@douyinfe/semi-icons';
import { current } from 'immer';
import { maxHeaderSize } from 'http';
import { kMaxLength } from 'buffer';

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

    function ifConnectLinkedin(login1way) {
        if (login1way == 'linkedin') {
            return (<Text className='subtitle-light'> connect </Text>);
        } else {
            return (<Text className='subtitle-light'> not connect </Text>);
        }
    }

    // const loginway : string;
    function ifConnectGmail(login2way) {
        if (login2way == 'google') {
            return (<Text className='subtitle-light'> connect </Text>);
        } else {
            return (<Text className='subtitle-light'> not connect </Text>);
        }
    }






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
                    <br />



                    <Title heading={3}>Account</Title>
                    {/* <Space className='w-100'> */}

                    <Tabs
                        type='line'
                        style={{ height: '100%', width: '100%', overflow: 'auto', marginRight: '7vw' }}
                    >
                        <TabPane tab='Login & Security' itemKey='1'>
                            <br />
                            <br />
                            <Row >

                                <Col lg={{ span: 11 }} md={{ span: 24 }} >
                                    {/* <Row gutter={[ 24, 24 ]}> */}
                                    <Space vertical align='start' className='account-space'>
                                        <Text className='subtitle'>Login preferences</Text>
                                        <Divider margin='12px' />

                                        <Space>
                                            <Text className='subtitle-semi'>
                                   Email address: </Text>

                                            <Tag
                                                size='large'
                                                color='light-blue'
                                                prefixIcon={<IconMail />}
                                                shape='circle'
                                                type='light'
                                            >
                                                <Text className='subtitle-light'>{currentUser?.email}</Text>

                                            </Tag >

                                        </Space>

                                        <div className='flex-space-between'>
                                            <Text className='subtitle-semi'>Password:   *************</Text>

                                            {currentUser && !currentUser.externalLogin && (

                                                <Button
                                                    type='primary'
                                                    theme='borderless'
                                                    size='small'
                                                    className='account-button'
                                                    onClick={() => setChangePasswordVisible(true)}
                                                >
                      Change
                                                </Button>
                                            )}</div>


                                        <br />
                                        <br />


                                        <Text className='subtitle'>Social accounts</Text>
                                        <Divider margin='12px' />
                                        <Text className='subtitle-semi'>
                                    Linkedin
                                        </Text>

                                        {ifConnectLinkedin(currentUser?.externalLogin?.toLowerCase()) }


                                        <br />



                                        <Text className='subtitle-semi'>
                                    Google
                                        </Text>

                                        {ifConnectGmail(currentUser?.externalLogin?.toLowerCase()) }


                                    </Space>
                                </Col>


                                <Col lg={{ span: 10, offset: 3 }} md={{ span: 24, offset: 0 }} >
                                    <Space vertical style={{ width: '100%' }}>

                                        <Space style={{ border: '1px solid #6a6969', borderRadius: 15, overflow: 'auto' }}>


                                            <Space vertical style={{ overflow: 'auto', margin: '45px' }}>
                                                <Space align='center'>
                                                    <img src='https://cdn-icons-png.flaticon.com/128/6865/6865349.png' alt='' style={{ height: '25px', width: '25px' }} />
                                                    <Title heading={6} style={{ color: 'rgb(67, 66, 66)' }}>Security Overview</Title>
                                                </Space>

                                                <Space vertical align='end'>

                                                    <li>
                                                        <Text className='info-prompt-bold'>Regularly Update Your Passwords: </Text>
                                                        <Text className='info-prompt' >
           Make sure your passwords are strong and unique.Aviod using easily guessable information like your name or birthday.
                                                        </Text>
                                                    </li>

                                                    <li>
                                                        <Text className='info-prompt-bold'> Monitor Your Account activity: </Text>
                                                        <Text className='info-prompt' >
                 Keep an eye out for any unfamiliar activity.If you notice anything suspeicious,please contact us immediately.
                                                        </Text>
                                                    </li>

                                                    <li>
                                                        <Text className='info-prompt-bold'> Keep your Personal Information Private:</Text>
                                                        <Text className='info-prompt' >
                 Never share your login datails with anyone and be cautious of phishing attempts asking for your credentials.
                                                        </Text>
                                                    </li>

                                                </Space>
                                            </Space>
                                        </Space>
                                    </Space>
                                </Col>
                            </Row>
                        </TabPane>
                    </Tabs>


                    {/* </Col> */}
                    {/* </Space> */}




                    {/* <Card shadows='always' className='unclickable'>
                        <Space vertical className='w-100'>
                            <Text strong>Email: {currentUser?.email}</Text>
                        </Space>
                    </Card> */}
                    {/* {currentUser && currentUser.externalLogin && (
                        <Avatar
                            src={`/${currentUser.externalLogin.toLowerCase()}.jpg`}
                            shape='square'
                            size='small'
                        />
                    )} */}
                    {/* {currentUser && !currentUser.externalLogin && (
                        <Button
                            type='primary'
                            theme='solid'
                            size='large'
                            onClick={() => setChangePasswordVisible(true)}
                        >
                      Change Password
                        </Button>
                    )} */}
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