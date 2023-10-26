import { RouteObject } from 'react-router-dom';

import Index from '@/views/index/Index';

import Layout from '../views/layout';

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
