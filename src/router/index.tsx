import { RouteObject } from 'react-router-dom';

import Home from '@/views/home';
import AdminGeneralEntity from '@/views/admin/generalEntity';
import AdminGeneralEntityDetails from '@/views/admin/generalEntity/details';
import Login from '@/views/login_signIn/login';
import Layout from '@/views/layout/Layout';
import SignUp from '@/views/login_signIn/sign_up';
import SearchResult from '@/views/search-result';
import Detail from '@/views/detail';
import MyAppointment from '@/views/my-appointment';
import MyOrder from '@/views/my-order';

const routeInfo: RouteObject[] = [
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/admin/:entityType',
                element: <AdminGeneralEntity />,
            },
            {
                path: '/admin/:entityType/:id',
                element: <AdminGeneralEntityDetails />,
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
        ],
    },
];

export default routeInfo;
