/* eslint-disable camelcase */
import { RouterProvider, createHashRouter } from 'react-router-dom';
import routeInfo from './router';
import './App.scss';

const router = createHashRouter(routeInfo, {
    basename: '/',
});
function App() {
    return (
        <RouterProvider router={router} />
    );
}

export default App;
