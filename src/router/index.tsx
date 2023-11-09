import { RouteObject } from 'react-router-dom';

import Home from '@/views/home';
import AdminGeneralEntity from '@/views/admin/generalEntity';
import AdminGeneralEntityDetails from '@/views/admin/generalEntity/details';
import Login from '@/views/login_signIn/login';

import Layout from '../views/layout/Layout';
import SignUp from '@/views/login_signIn/sign_up';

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
        ],
    },
];

export default routeInfo;
