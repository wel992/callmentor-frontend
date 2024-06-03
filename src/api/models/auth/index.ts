import {
    $createGet,
    $createPost,
} from '@/api/config';
import { User } from '@/models/user';
import { Permission } from '@/models/permission';

interface SignupReq {
  email: string;
  password: string;
  oneTimePassword: string;
}

interface LoginReq {
  username: string;
  password: string;
}

interface ChangePasswordReq {
  oldPassword: string;
  newPassword: string;
}

interface ResetPasswordReq {
  otp: string;
  password: string;
}

export const sendOneTimePassword = $createPost<{email: string}, string>('/auth/sendOneTimePassword');

export const signup = $createPost<SignupReq, {token: string}>('/auth/signup');

export const login = $createPost<LoginReq, {token: string}>('/auth/login');

export const getCurrentUser = $createGet<undefined, User>('/auth/self');

export const getPermissionsByUserRoleId = (userRoleId: number) => $createGet<undefined, Permission[]>(`/auth/permissions/${userRoleId}`);

export const savePermissions = $createPost<Permission[], Permission[]>('/auth/permissions');

export const signupExternal = $createPost<{email: string; eduEmail: string; externalLoginId: string; oneTimePassword: string;isMentor: boolean; identityProvider: string}, {token: string}>('/auth/signupExternal');

export const changePassword = $createPost<ChangePasswordReq, any>('/auth/changePassword');

export const forgotPassword = $createPost<{ email: string }, any>('/auth/forgotPassword');

export const resetPassword = $createPost<ResetPasswordReq, any>('/auth/resetPassword');
