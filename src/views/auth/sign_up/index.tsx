import cn from 'classnames';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { Button, Form } from '@douyinfe/semi-ui';
import { IconLock, IconUser } from '@douyinfe/semi-icons';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { sendOneTimePassword, signup } from '@/api/models/auth';
import useSignUpStore from '@/store/signUpStore';
import Cookies from 'js-cookie';
import signUpStyle from './sign_up.module.scss';
import { fetchCurrentUser } from '@/store/currentUserStore';

const {
    signUpWrapper,
    signUpContent,
    signUpTitle,
    inputBox,
    confirmButton,
    switchSignUpPrompt,
    signUpPrompt,
    logoTitle,
    errorMessageContainer,
} = signUpStyle;

const SignUp = () => {
    const navigate = useNavigate();

    const [ searchParams, setSearchParams ] = useSearchParams();

    const wait = useSignUpStore(state => state.wait);
    const waitSeconds = useSignUpStore(state => state.waitSeconds);
    const errorMessage = useSignUpStore(state => state.errorMessage);

    const DISABLE_OPT_SECONDS = 60;

    const sendVerificationCode = (values) => {
        // console.log(values);
        if (!values.email) {
            return;
        }
        useSignUpStore.setState((state) => {
            state.wait = true;
            state.waitSeconds = DISABLE_OPT_SECONDS;
        });
        const myInterval = setInterval(() => {
            return useSignUpStore.setState((state) => {
                state.waitSeconds = state.waitSeconds - 1;
            });
        }, 1000);

        setTimeout(() => {
            useSignUpStore.setState((state) => {
                state.wait = false;
                state.waitSeconds = DISABLE_OPT_SECONDS;
            });
            clearInterval(myInterval);
        }, DISABLE_OPT_SECONDS * 1000);
        sendOneTimePassword({ email: values.email }).send().then((result) => {
            console.log(result);
        });
    };

    const handleSubmit = (values) => {
        console.log(values);
        const isMentor = searchParams.get('isMentor') === '1';
        values.isMentor = isMentor;
        signup(values).send().then((result) => {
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
            useSignUpStore.setState((state) => {
                state.errorMessage = error.message;
            });
        });
    };

    const validateEmail = (email) => {
        // only check if the format is xxxx@xxx
        if (!email) {
            return false;
        }
        const emailArr = email.split('@');

        return emailArr.length == 2 && emailArr[0].length > 0 && emailArr[1].length > 0;
    };

    const validateConfirmPassword = (values) => {
        return values.password === values.confirmPassword;
    };

    return (
        <div className={cn('login_wrapper', signUpWrapper)}>
            <div className={cn('login_content', signUpContent)}>
                <div className={cn('login_title', signUpTitle)}>
                    <div className={cn('logo_title', logoTitle)}>
                        <div className='logo' />
                        <Title heading={4}>CallMentor</Title>
                    </div>
                    <div className={cn('login_prompt', signUpPrompt)}>
                        <Title heading={2}>Sign up at CallMentor</Title>
                        <Title heading={6} weight={'medium'}>
              Enter your info below
                        </Title>
                    </div>
                </div>
                <Form onSubmit={values => handleSubmit(values)}>
                    {({ values }) => (
                        <div className={cn('input_box', inputBox)}>
                            <div className={cn('user_input')}>
                                <Form.Input
                                    field='email'
                                    label='Email (Students Enter The Education Email)'
                                    prefix={<IconUser />}
                                    size='large'
                                    rules={[
                                        { required: true, message: 'Email cannot be empty' },
                                        { validator: (rule, value) => validateEmail(value), message: 'Email format is incorrect' },
                                    ]}
                                />
                            </div>
                            <div className={cn('one_time_password_button')}>
                                <Button
                                    theme='solid'
                                    type='primary'
                                    size='large'
                                    onClick={() => sendVerificationCode(values)}
                                    disabled={wait}
                                >
                                    {wait ? `You can resent after ${waitSeconds} seconds` : 'Send Code'}
                                </Button>
                            </div>
                            <div className={cn('one_time_password_input')}>
                                <Form.Input
                                    field='oneTimePassword'
                                    mode='password'
                                    label='Verification Code'
                                    prefix={<IconLock />}
                                    size='large'
                                    rules={[
                                        { required: true, message: 'One time password cannot be empty' },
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
                            <div className={cn('password_input')}>
                                <Form.Input
                                    field='confirmPassword'
                                    mode='password'
                                    label='Confirm Password'
                                    prefix={<IconLock />}
                                    size='large'
                                    rules={[
                                        { required: true, message: 'Password cannot be empty' },
                                        { validator: (rule, value) => validateConfirmPassword(values), message: 'Password does not match' },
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
                Sign Up
                                </Button>
                                <div className={cn('error_message_container', errorMessageContainer)}>
                                    <p>{errorMessage}</p>
                                </div>
                            </div>

                            <div className={cn('switch_sign_up_prompt', switchSignUpPrompt)}>
                                <Text>Already have an account? </Text>
                                <Text link underline onClick={() => navigate('/login')}>
                Log in
                                </Text>
                            </div>
                        </div>
                    )}

                </Form>
            </div>
        </div>
    );
};

export default SignUp;
