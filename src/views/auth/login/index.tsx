import { Avatar, Banner, Button, Card, Col, Form, Row, Space, Typography,Divider,Image } from '@douyinfe/semi-ui';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { login } from '@/api/models/auth';
import Cookies from 'js-cookie';
import useLogInStore from '@/store/logInStore';
import { IconMailStroked1  } from '@douyinfe/semi-icons';
import { fetchCurrentUser } from '@/store/currentUserStore';
import { setSocketStore } from '@/store/socketStore';
import { useEffect } from 'react';
import ErrorMessage from '@/components/errorMessage';

const { Title, Text } = Typography;

const Login = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const { errorMessage, loading } = useLogInStore();

    const handleSubmit = (values) => {
        // console.log(values);
        useLogInStore.setState((state) => {
            state.loading = true;
        });
        login(values).send().then((result) => {
            // console.log(result);
            Cookies.set('token', result.token, { expires: new Date('2100-01-01T00:00Z') });
            setSocketStore();
            fetchCurrentUser().then((user) => {
                useLogInStore.setState((state) => {
                    state.loading = false;
                });
                if (user.mentorId) {
                    if (user.mentorActive) {
                        navigate(Cookies.get('redirectUrl') || '/mentor');
                    } else {
                        navigate('/mentor/review');
                    }
                } else {
                    navigate(Cookies.get('redirectUrl') || '/');
                }
            });
        }).catch((error) => {
            console.log(error);
            useLogInStore.setState((state) => {
                state.errorMessage = error.message;
                state.loading = false;
            });
        });
    };

    const isMentor = () => {
        return searchParams.get('isMentor') === '1';
    };

    const loginWithExternal = (provider) => {
        window.location.href = `${import.meta.env.VITE_APP_BASE_API}/auth/${provider}`;
    };

    useEffect(() => {
        useLogInStore.setState((state) => {
            state.errorMessage = '';
        });
    }, []);

    return (
        <div className='auth-container  '>
            <div className='content-container grid '>
                <br /><br />
               
                <Row type="flex" justify="center" >
                

                    <Col
                        sm={24}
                        md={12}
                    
                    
                    >   
                        <div>
                            <Card className='unclickable righticon '
                                    loading={ loading }
                                    bordered={false}
                                    headerLine={false}
                            >
                        <br/> 
                        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                                        <Title  heading={3}>Accelerate your career</Title>
                                        <br/>
                                        <Text size='normal'>
                                            Get access to our expert community of Mentors in Design, Product, AI, Tech, and more worldwide.
                                        </Text>
                                        <br/> 
                                    </div>

                            <div>
                      
                                <Space className='buttonPostion' wrap >
                                    <Button
                                            className='btn'
                                            type='primary'
                                            size='large'
                                            block
                                            disabled={loading}
                                            icon={<Avatar
                                                src={'/google.jpg'}
                                                shape='square'
                                                size='small'
                                            />}
                                            onClick={() => loginWithExternal('google')}
                                        >
                                            Google
                                        </Button>

                               
                         

                         
                                <Button
                                        className='btn'
                                        type='primary'
                                        size='large'
                                        block
                                        disabled={loading}
                                        icon={<Avatar
                                            src={'/linkedin.jpg'}
                                            shape='square'
                                            size='small'
                                        />}
                                        onClick={() => loginWithExternal('linkedin')}
                                    >
                                        LinkedIn
                                        </Button>
                                </Space>
                        
                        <br/>                         
                        <Divider className='dividercontext' dashed={true} margin='12px' align='center'>
                                or continue with email
                        </Divider>
                    
                        <br></br>                   
                

                        </div>        
                                            
                        <div>
                        
                            <Form onSubmit={values => handleSubmit(values)} labelPosition='inset'>
                                                <Form.Input
                                                    field='username'
                                                    label='Email'
                                                className='Emalicon'
                                                    trigger='blur'
                                                    placeholder={'Email'}
                                                    size='large'
                                                    
                                                    rules={[
                                                        { required: true, message: 'Email cannot be empty' },
                                                    ]}
                                                    
                                                />
                                            
                                                <Form.Input
                                                    field='password'
                                                    mode='password'
                                                    label='Password'
                                                    placeholder={'Password'}
                                                    size='large'
                                                    rules={[
                                                        { required: true, message: 'Password cannot be empty' },
                                                    ]}
                                                />
                                                <Space
                                                    
                                                    align='center'
                                                    className='w-100'
                                                    spacing={16}
                                                    vertical
                                                >
                                                    <div className='w-100 ForgotPassword' >
                                                        <Text link underline size='small' onClick={() => navigate('/forgot-password')} style={{alignSelf:"end"}}>
                                                        Forgot password?
                                                        </Text>
                                                    </div>
                                                    <Button
                                                        theme='solid'
                                                        type='primary'
                                                        size='large'
                                                        block
                                                        htmlType='submit'
                                                        loading={loading}
                                                    >
                                            Log In
                                                    </Button>
                                                    <div className='w-100'>
                                                        {errorMessage && (
                                                            <ErrorMessage errorMessage={errorMessage} />
                                                        )}
                                                    </div>
                                </Space>
                            </Form>
                                    
                            <br/>   
                            <div style={{ textAlign: 'center' }}>
                                            <Text>Don’t have an account? </Text>
                                            <br />
                                                
                                            
                            </div>

                            <div style={{ textAlign: 'center' }} >
                            <br/>
                            <br/>
                            <Row type="flex" justify="space-around" align="middle"  >
                                <Col  sm={24}
                                        md={12}
                                        span={12}>
                                    <Text link underline size='small' onClick={() => navigate('/sign_up')}>
                                    Sign up as Mentee
                                                </Text>
                                </Col>

                                <Col sm={24}
                                md={12}
                                span={12}>
                                <Text link underline size='small' onClick={() => navigate('/sign_up?isMentor=1')}>
                                Sign up as Mentor
                                            </Text>
                                </Col>
                            </Row>
                        
                                                
                                    </div>
                                
                                
                        </div>
                        <br/> 
                    
                        <br/> 
                    </Card>   
                </div>
                                                                
                    </Col>
                    
                    <Col  sm={0}
                        md={12}
                        span={0}
                        className='testing'


                        >
                        <div className='column'>
                            <Card bordered={false}
                                className=" lefticon"
                                cover={<img src='/public/lefticon-removebg-preview.png'/>}>
                        
                            
                                                
                    
                
                    <br/>
                    </Card>
                                
                        </div>
        
                    </Col>                               
                    

                </Row>




























                      {/* <Row type="flex" className='round-border unclickable'>
                     
                        <Col
                            sm={24}
                            md={12}
                        >
                            <Card shadows='always' >
                            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                                <h1>Accelerate your career</h1>
                                <Text size='small'>
                                    Get access to our expert community of Mentors in Design, Product, AI, Tech, and more worldwide.
                                </Text>
                            </div>
                            <div className='fitButton'>
                            <Row  type="flex" justify="start" align='middle'r>
                                <Col span={11}>
                                    <Button className='googleandlinkedin'
                                            
                                            style={{ borderBlockEnd: '10px' }}

                                            type='primary'
                                            size='large'
                                            block
                                            disabled={loading}
                                            icon={<Avatar
                                                src={'/google.jpg'}
                                                shape='square'
                                                size='small'
                                            />}
                                            onClick={() => loginWithExternal('google')}
                                        >
                                Google
                                        </Button>
                                
                                </Col>
                                <Col span={11}>
                                    <Button
                                                className='googleandlinkedin'
                                                style={{ marginRight: 10 }}
                                                    type='primary'
                                                    size='large'
                                                    block
                                                    disabled={loading}
                                                    icon={<Avatar
                                                        src={'/linkedin.jpg'}
                                                        shape='square'
                                                        size='small'
                                                    />}
                                                    onClick={() => loginWithExternal('linkedin')}
                                                >
                                    LinkedIn
                                    </Button>

                                </Col>
                                
                                       


                                </Row>
                            <Divider className='dividercontext' dashed={true} margin='12px' align='center'>
                                or continue with email
                            </Divider>
                            </div>
                          
                                <Form onSubmit={values => handleSubmit(values)}>
                                    <Form.Input
                                        field='username'
                                        label='Email'
                                        placeholder={'Email'}
                                        size='large'
                                        rules={[
                                            { required: true, message: 'Email cannot be empty' },
                                        ]}
                                    />
                                    <Form.Input
                                        field='password'
                                        mode='password'
                                        label='Password'
                                        placeholder={'Password'}
                                        size='large'
                                        rules={[
                                            { required: true, message: 'Password cannot be empty' },
                                        ]}
                                    />
                                    <Space
                                        vertical
                                        align='center'
                                        className='w-100'
                                        spacing={16}
                                    >
                                        <div className='w-100'>
                                            <Text link underline size='small' onClick={() => navigate('/forgot-password')}>
                                            Forgot password?
                                            </Text>
                                        </div>
                                        <Button
                                            theme='solid'
                                            type='primary'
                                            size='large'
                                            block
                                            htmlType='submit'
                                            loading={loading}
                                        >
                                Log In
                                        </Button>
                                        <div className='w-100'>
                                            {errorMessage && (
                                                <ErrorMessage errorMessage={errorMessage} />
                                            )}
                                        </div>
                                      

                                        <div style={{ textAlign: 'center' }}>
                                            <Text>Don’t have an account? </Text>
                                            <br />
                                            <Text link underline size='small' onClick={() => navigate('/sign_up')}>
                                Sign up as Mentee
                                            </Text>
                                            <br />
                                            <Text link underline size='small' onClick={() => navigate('/sign_up?isMentor=1')}>
                                Sign up as Mentor
                                            </Text>
                                        </div>
                                    </Space>
                                </Form>
                            </Card>
                        </Col>
                        <Col
                            sm={24}
                            md={12}

                        >
                           <Card  className='round-border lefticon' >
                            <img src="/public/lefticon.jpg" alt="" style={{width:'50%', height:'50%'}}/>
                           </Card>
                        </Col>

                    </Row>




 */}

               
            </div>
        </div>
    );
};

export default Login;
