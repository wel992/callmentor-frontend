import { Button, Form, Typography } from '@douyinfe/semi-ui';
import cn from 'classnames';

import { IconLock, IconUser } from '@douyinfe/semi-icons';

import { useNavigate } from 'react-router-dom';
import { login } from '@/api/models/auth';
import Cookies from 'js-cookie';
import useLogInStore from '@/store/logInStore';

import loginStyle from './login.module.scss';
import { fetchCurrentUser } from '@/store/currentUserStore';

const {
    loginWrapper,
    loginContent,
    loginTitle,
    inputBox,
    confirmButton,
    switchSignUpPrompt,
    loginPrompt,
    logoTitle,
    errorMessageContainer,
} = loginStyle;

const { Title, Text } = Typography;

const Login = () => {
    const navigate = useNavigate();

    const errorMessage = useLogInStore(state => state.errorMessage);

    const handleSubmit = (values) => {
        console.log(values);
        login(values).send().then((result) => {
            console.log(result);
            Cookies.set('token', result.token, { expires: new Date('2100-01-01T00:00Z') });
            fetchCurrentUser().then((user) => {
                if (user.mentorId) {
                    if (user.mentorActive) {
                        navigate('/mentor');
                    }
                } else {
                    navigate('/');
                }
            });
        }).catch((error) => {
            console.log(error);
            useLogInStore.setState((state) => {
                state.errorMessage = error.message;
            });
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
                                rules={[
                                    { required: true, message: 'Email cannot be empty' },
                                ]}
                            />
                        </div>
                        <div className={cn('password_input')}>
                            <Form.Input
                                field='password'
                                mode='password'
                                label='Password'
                                prefix={<IconLock />}
                                size='large'
                                rules={[
                                    { required: true, message: 'Password cannot be empty' },
                                ]}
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
                            <div className={cn('error_message_container', errorMessageContainer)}>
                                <p>{errorMessage}</p>
                            </div>
                        </div>

                        <div className={cn('switch_sign_up_prompt', switchSignUpPrompt)}>
                            <Text>Don’t have an account? </Text>
                            <br />
                            <Text link underline onClick={() => navigate('/sign_up')}>
                                Sign up as Mentee
                            </Text>
                            <br />
                            <Text link underline onClick={() => navigate('/sign_up?isMentor=1')}>
                                Sign up as Mentor
                            </Text>
                        </div>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default Login;
