/* eslint-disable camelcase */
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import en_US from '@douyinfe/semi-ui/lib/es/locale/source/en_US';
import routeInfo from './router';
import { LocaleProvider } from '@douyinfe/semi-ui';

const router = createBrowserRouter(routeInfo);
const enUS = en_US;
function App() {
    /* <BrowserRouter>
        <Routes>
            {routeInfo.map((item, index) => (
                <Route key={index} {...item} />
            ))}
            <Route path='*' element={<div>Not Found</div>} />
        </Routes>
    </BrowserRouter> */

    return <LocaleProvider locale={enUS}><RouterProvider router={router} /></LocaleProvider>;
}

export default App;
