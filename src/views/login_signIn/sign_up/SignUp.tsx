import cn from 'classnames';
import Title from '@douyinfe/semi-ui/lib/es/typography/title';
import { Button, Form } from '@douyinfe/semi-ui';
import { IconLock, IconUser } from '@douyinfe/semi-icons';
import Text from '@douyinfe/semi-ui/lib/es/typography/text';
import { useNavigate } from 'react-router-dom';

import signUpStyle from './sign_in.module.scss';

const {
    signUpWrapper,
    signUpContent,
    signUpTitle,
    inputBox,
    confirmButton,
    switchSignUpPrompt,
    signUpPrompt,
    logoTitle,
} = signUpStyle;

const SignUp = () => {
    const navigate = useNavigate();

    return (
        <div className={cn('login_wrapper', signUpWrapper)}>
            <div className={cn('login_content', signUpContent)}>
                <div className={cn('login_title', signUpTitle)}>
                    <div className={cn('logo_title', logoTitle)}>
                        <div className='logo' />
                        <Title heading={4}>WebBiger</Title>
                    </div>
                    <div className={cn('login_prompt', signUpPrompt)}>
                        <Title heading={2}>Sign up at WebBiger</Title>
                        <Title heading={6} weight={'medium'}>
              Enter your info below
                        </Title>
                    </div>
                </div>
                <Form>
                    <div className={cn('input_box', inputBox)}>
                        <div className={cn('user_input')}>
                            <Form.Input
                                field='username'
                                label='Username'
                                prefix={<IconUser />}
                                size='large'
                            />
                        </div>
                        <div className={cn('user_input')}>
                            <Form.Input
                                field='email'
                                label='Email (Students Enter The Education Email)'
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
                        <div className={cn('password_input')}>
                            <Form.Input
                                field='confirmPassword'
                                mode='password'
                                label='Confirm Password'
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
                            <Text link underline onClick={() => navigate('/login')}>
                Sign up
                            </Text>
                        </div>
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default SignUp;
