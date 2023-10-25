import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import routeInfo from './router';

const router = createBrowserRouter(routeInfo);

function App() {
    /* <BrowserRouter>
        <Routes>
            {routeInfo.map((item, index) => (
                <Route key={index} {...item} />
            ))}
            <Route path='*' element={<div>Not Found</div>} />
        </Routes>
    </BrowserRouter> */

    return <RouterProvider router={router} />;
}

export default App;
