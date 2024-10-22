import { Navigate, RouteObject } from 'react-router-dom';

import Home from '@/views/home';
import AdminGeneralEntity from '@/views/admin/generalEntity';
import AdminGeneralEntityDetails from '@/views/admin/generalEntity/details';
import AdminUserRoleDetails from '@/views/admin/generalEntity/userRoleDetails';
import Login from '@/views/auth/login';
import Layout from '../views/layout/Layout';
import BaseLayout from '@/views/layout/baseLayout';
import SignUp from '@/views/auth/sign_up';
import SearchResult from '@/views/search-result';
import MentorProfile from '@/views/mentor-profile';
import MentorDashboard from '@/views/mentor/mentor-dashboard';
import Cart from '@/views/cart';
import OrderPlaced from '@/views/cart/orderPlaced';
import MentorReview from '@/views/mentor/mentor-review';
import MentorServices from '@/views/mentor/mentor-services';
import ZoomMeeting from '@/views/zoomMeeting';
import MenteeProfile from '@/views/mentee-profile';
import Checkout from '@/views/cart/checkout';
import Cospace from '@/views/cospace';
import Notification from '@/views/notification';
import OrderDetails from '@/views/cospace/order';
import StripeCallbackRefresh from '@/views/mentor/mentor-review/stripe-callback-refresh';
import EmailValidation from '@/views/auth/emailValidation';
import ExternalCallback from '@/views/auth/externalCallback';
import MeetingPrep from '@/views/docs/meetingPrep';
import ServiceDetails from '@/views/docs/services';
import CancellationPolicy from '@/views/docs/cancellationPolicy';
import Account from '@/views/auth/account';
import ResetPasswordRequest from '@/views/auth/resetPasswordRequest';
import ResetPassword from '@/views/auth/resetPassword';
import AdminMentorReview from '@/views/admin/generalEntity/mentorReview';
import MenteeRegistration from '@/views/mentee-registration';
import NotFound from '@/views/not-found';

const routeInfo: RouteObject[] = [
    {
        path: '/',
        element: <Layout role='Mentee' />,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/mentor-profile/:id/:name?',
                element: <MentorProfile />,
            },
            {
                path: '/mentee-profile/:id/:name?',
                element: <MenteeProfile />,
            },
            {
                path: '/search-result',
                element: <SearchResult />,
            },
            {
                path: '/order-details/:id',
                element: <OrderDetails />,
            },
            {
                path: '/zoom-meeting/:id',
                element: <ZoomMeeting />,
            },
            {
                path: '/wishlist',
                element: <Cart />,
            },
            {
                path: '/order-placed/:paymentSessionId?',
                element: <OrderPlaced />,
            },
            {
                path: '/profile',
                element: <MenteeProfile />,
            },
            {
                path: '/checkout/:serviceId',
                element: <Checkout />,
            },
            {
                path: '/cospace',
                element: <Cospace />,
            },
            {
                path: '/notification',
                element: <Notification />,
            },
            {
                path: '/account',
                element: <Account />,
            },
        ],
    },
    {
        path: '/admin',
        element: <Layout role='Admin' />,
        children: [
            {
                path: ':entityType',
                element: <AdminGeneralEntity />,
            },
            {
                path: 'UserRole/:id',
                element: <AdminUserRoleDetails />,
            },
            {
                path: 'MentorReview/:id',
                element: <AdminMentorReview />,
            },
            {
                path: ':entityType/:id',
                element: <AdminGeneralEntityDetails />,
            },
        ],
    },
    {
        path: '/mentor',
        element: <Layout role='Mentor' />,
        children: [
            {
                path: '',
                element: <MentorDashboard />,
            },
            {
                path: 'profile',
                element: <MentorProfile />,
            },
            {
                path: 'services',
                element: <MentorServices />,
            },
            {
                path: 'zoom-meeting/:id',
                element: <ZoomMeeting />,
            },
            {
                path: 'cospace',
                element: <Cospace />,
            },
            {
                path: 'notification',
                element: <Notification />,
            },
            {
                path: 'mentor-profile/:id/:name?',
                element: <MentorProfile />,
            },
            {
                path: 'mentee-profile/:id/:name?',
                element: <MenteeProfile />,
            },
            {
                path: 'order-details/:id',
                element: <OrderDetails />,
            },
            {
                path: 'account',
                element: <Account />,
            },
        ],
    },
    {
        path: '/',
        element: <BaseLayout />,
        children: [
            {
                path: '/login',
                element: <Login />,
            },
            {
                path: '/sign_up',
                element: <SignUp />,
            },
            {
                path: '/forgot-password',
                element: <ResetPasswordRequest />,
            },
            {
                path: 'reset-password/:token',
                element: <ResetPassword />,
            },
            {
                path: '/emailValidation',
                element: <EmailValidation />,
            },
            {
                path: '/mentor/review',
                element: <MentorReview />,
            },
            {
                path: '/registration',
                element: <MenteeRegistration />,
            },
            {
                path: '/externalCallback',
                element: <ExternalCallback />,
            },
            {
                path: '/mentor/stripe/:action',
                element: <StripeCallbackRefresh />,
            },
            {
                path: '/meeting-prep',
                element: <MeetingPrep />,
            },
            {
                path: '/service-details',
                element: <ServiceDetails />,
            },
            {
                path: '/cancellation-policy',
                element: <CancellationPolicy />,
            },
            {
                path: '/not-found',
                element: <NotFound />,
            },
        ],
    },
    {
        path: '/',
        element: <BaseLayout />,
        children: [
            {
                path: '/*',
                element: <Navigate to='/not-found' />,
            },
        ],
    },
];

export default routeInfo;
