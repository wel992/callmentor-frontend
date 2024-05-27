import { RouteObject } from 'react-router-dom';

import Home from '@/views/home';
import AdminGeneralEntity from '@/views/admin/generalEntity';
import AdminGeneralEntityDetails from '@/views/admin/generalEntity/details';
import AdminUserRoleDetails from '@/views/admin/generalEntity/userRoleDetails';
import Login from '@/views/auth/login';
import Layout from '../views/layout/Layout';
import AuthLayout from '@/views/layout/authLayout';
import SignUp from '@/views/auth/sign_up';
import SearchResult from '@/views/search-result';
import Preparation from '@/views/preparation';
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
                path: '/emailValidation',
                element: <EmailValidation />,
            },
            {
                path: '/externalCallback',
                element: <ExternalCallback />,
            },
            {
                path: '/mentor-profile/:id',
                element: <MentorProfile />,
            },
            {
                path: '/mentee-profile/:id',
                element: <MenteeProfile />,
            },
            {
                path: '/search-result',
                element: <SearchResult />,
            },
            {
                path: '/preparation/:id',
                element: <Preparation />,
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
                path: 'review',
                element: <MentorReview />,
            },
            {
                path: 'preparation/:id',
                element: <Preparation />,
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
                path: 'mentor-profile/:id',
                element: <MentorProfile />,
            },
            {
                path: 'mentee-profile/:id',
                element: <MenteeProfile />,
            },
            {
                path: 'order-details/:id',
                element: <OrderDetails />,
            },
            {
                path: 'stripe/:action',
                element: <StripeCallbackRefresh />,
            },
        ],
    },
    {
        path: '/auth',
        element: <AuthLayout />,
        children: [
            {
                path: 'login',
                element: <Login />,
            },
            {
                path: 'sign_up',
                element: <SignUp />,
            },
        ],
    },
];

export default routeInfo;
