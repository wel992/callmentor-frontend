import {
    $createGet,
    $createPost,
    $createPut,
    $createDelete,
} from '@/api/config';
import { User } from '@/models/user';

interface SignupReq {
  email: string;
  password: string;
  oneTimePassword: string;
}

interface LoginReq {
  username: string;
  password: string;
}

export const sendOneTimePassword = $createPost<{email: string}, string>('/auth/sendOneTimePassword');

export const signup = $createPost<SignupReq, {token: string}>('/auth/signup');

export const login = $createPost<LoginReq, {token: string}>('/auth/login');

export const getCurrentUser = $createGet<undefined, User>('/auth/self');
