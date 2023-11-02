import { RouteObject } from 'react-router-dom';

import Index from '@/views/index/Index';
import AdminGeneralEntity from '@/views/admin/generalEntity';

import Layout from '../views/layout/Layout';

const routeInfo: RouteObject[] = [
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <Index />,
            },
            {
                path: '/admin/general',
                element: <AdminGeneralEntity />,
            },
        ],
    },
];

export default routeInfo;
