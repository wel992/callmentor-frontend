/* eslint-disable camelcase */
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import routeInfo from './router';

const router = createBrowserRouter(routeInfo);
function App() {
    return (
        <RouterProvider router={router} />
    );
}

export default App;
