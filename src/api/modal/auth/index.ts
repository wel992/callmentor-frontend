import {
    $createGet,
    $createPost,
    $createPut,
    $createDelete,
} from '@/api/config';
import { User } from '@/models/user';

interface signupReq {
  email: string;
  password: string;
  oneTimePassword: string;
}

export const sendOneTimePassword = $createPost<{email: string}, string>('/auth/sendOneTimePassword');

export const signup = $createPost<signupReq, {token: string}>('/auth/signup');
