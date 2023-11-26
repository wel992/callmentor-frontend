import { Button, Form, Typography } from '@douyinfe/semi-ui';
import cn from 'classnames';

import { IconLock, IconUser } from '@douyinfe/semi-icons';

import loginStyle from './login.module.scss';
import { useNavigate } from 'react-router-dom';
import { login } from '@/api/modal/auth';
import Cookies from 'js-cookie';

const {
    loginWrapper,
    loginContent,
    loginTitle,
    inputBox,
    confirmButton,
    switchSignUpPrompt,
    loginPrompt,
    logoTitle,
} = loginStyle;

const { Title, Text } = Typography;

const Login = () => {
    const navigate = useNavigate();

    const handleSubmit = (values) => {
        console.log(values);
        login(values).send().then((result) => {
            console.log(result);
            Cookies.set('token', result.token, { expires: new Date('2100-01-01T00:00Z') });
        });
    };

    return (
        <div className={cn('login_wrapper', loginWrapper)}>
            <div className={cn('login_content', loginContent)}>
                <div className={cn('login_title', loginTitle)}>
                    <div className={cn('logo_title', logoTitle)}>
                        <div className='logo' />
                        <Title heading={4}>CallMentor</Title>
                    </div>
                    <div className={cn('login_prompt', loginPrompt)}>
                        <Title heading={2}>Log In to CallMentor</Title>
                        <Title heading={6} weight={'medium'}>
                            Enter your email and password
                        </Title>
                    </div>
                </div>
                <Form onSubmit={values => handleSubmit(values)}>
                    <div className={cn('input_box', inputBox)}>
                        <div className={cn('user_input')}>
                            <Form.Input
                                field='username'
                                label='UserName (Email)'
                                prefix={<IconUser />}
                                size='large'
                            />
                        </div>
                        <div className={cn('password_input')}>
                            <Form.Input
                                field='password'
                                mode='password'
                                label='Password'
                                prefix={<IconLock />}
                                size='large'
                            />
                        </div>

                        <div className={cn('confirm_button', confirmButton)}>
                            <Button
                                theme='solid'
                                type='primary'
                                size='large'
                                htmlType='submit'
                            >
                                Log In
                            </Button>
                        </div>

                        <div className={cn('switch_sign_up_prompt', switchSignUpPrompt)}>
                            <Text>Don’t have an account? </Text>
                            <Text link underline onClick={() => navigate('/sign_up')}>
                                Sign up
                            </Text>
                        </div>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default Login;
