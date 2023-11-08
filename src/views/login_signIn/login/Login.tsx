import { Button, Form, Typography } from '@douyinfe/semi-ui';
import cn from 'classnames';

import { IconLock, IconUser } from '@douyinfe/semi-icons';

import loginStyle from './login.module.scss';
import { useNavigate } from 'react-router-dom';
import { LoginFormStore, setLoginField, useLoginFormStore, validateLoginStateKey } from '@/store/loginSignInStore';
import { useEffect } from 'react';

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

const LoginForm = Form<LoginFormStore>;

const Login = () => {
    const { Title, Text } = Typography;
    const navigate = useNavigate();
    const formValues = useLoginFormStore(state => state);
    const handleFormValuesChange = (vals: LoginFormStore) => {
        setLoginField(vals);
    };

    useEffect(() => {
        console.log(formValues);
    }, [formValues]);

    return (
        <div className={cn('login_wrapper', loginWrapper)}>
            <div className={cn('login_content', loginContent)}>
                <div className={cn('login_title', loginTitle)}>
                    <div className={cn('logo_title', logoTitle)}>
                        <div className='logo' />
                        <Title heading={4}>WebBiger</Title>
                    </div>
                    <div className={cn('login_prompt', loginPrompt)}>
                        <Title heading={2}>Log In to WebBiger</Title>
                        <Title heading={6} weight={'medium'}>
                            Enter your email and password
                        </Title>
                    </div>
                </div>
                <LoginForm onValueChange={handleFormValuesChange} >
                    <div className={cn('input_box', inputBox)}>
                        <div className={cn('user_input')}>
                            <LoginForm.Input
                                field={validateLoginStateKey('username')}
                                label='UserName (Email)'
                                prefix={<IconUser />}
                                size='large'
                            />
                        </div>
                        <div className={cn('password_input')}>
                            <LoginForm.Input
                                field={validateLoginStateKey('password')}
                                mode='password'
                                label='Password'
                                prefix={<IconLock />}
                                size='large'
                            />
                        </div>

                        <div className={cn('confirm_button', confirmButton)}>
                            <Button theme='solid' type='primary' size='large'>
                                Confirm
                            </Button>
                        </div>

                        <div className={cn('switch_sign_up_prompt', switchSignUpPrompt)}>
                            <Text>Don’t have an account? </Text>
                            <Text link underline onClick={() => navigate('/sign_up')}>
                                Sign up
                            </Text>
                        </div>
                    </div>
                </LoginForm>
            </div>
        </div>
    );
};

export default Login;
