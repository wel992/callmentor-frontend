import { RouteObject } from 'react-router-dom';

import Home from '@/views/home';
import AdminGeneralEntity from '@/views/admin/generalEntity';

import Layout from '../views/layout/Layout';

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
                path: '/admin/general',
                element: <AdminGeneralEntity />,
            },
        ],
    },
];

export default routeInfo;
