import { RouteObject } from 'react-router-dom';

import Home from '@/views/home';
import AdminGeneralEntity from '@/views/admin/generalEntity';
import AdminGeneralEntityDetails from '@/views/admin/generalEntity/details';
import AdminUserRoleDetails from '@/views/admin/generalEntity/userRoleDetails';
import Login from '@/views/auth/login';
import Layout from '../views/layout/Layout';
import SignUp from '@/views/auth/sign_up';
import SearchResult from '@/views/search-result';
import Detail from '@/views/detail';
import MyAppointment from '@/views/my-appointment';
import MyOrder from '@/views/my-order';
import MentorProfile from '@/views/mentor-profile';
import MentorDashboard from '@/views/mentor-dashboard';
import Cart from '@/views/cart';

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
                path: '/login',
                element: <Login />,
            },
            {
                path: '/sign_up',
                element: <SignUp />,
            },
            {
                path: '/mentor-profile/:id',
                element: <MentorProfile />,
            },
            {
                path: '/search-result',
                element: <SearchResult />,
            },
            {
                path: '/detail',
                element: <Detail />,
            },
            {
                path: '/my-appointment',
                element: <MyAppointment />,
            },
            {
                path: '/my-order',
                element: <MyOrder />,
            },
            {
                path: '/cart',
                element: <Cart />,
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
        ],
    },
];

export default routeInfo;
