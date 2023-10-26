import { RouteObject } from 'react-router-dom';

import Index from '@/views/index/Index';

import Layout from '../views/layout_fixed/Layout';

const routeInfo: RouteObject[] = [
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <Index />,
            },
        ],
    },
];

export default routeInfo;
