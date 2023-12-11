import wretch from 'wretch';
import FormDataAddon from 'wretch/addons/formData';
import QueryStringAddon from 'wretch/addons/queryString';
import PerfsAddon from 'wretch/addons/perfs';

import Cookies from 'js-cookie';

const wretchInstance = wretch()
    // Addons
    .addon(FormDataAddon)
    .addon(QueryStringAddon)
    .addon(PerfsAddon())
    // Native Fetch API options
    .options({ mode: 'cors' })
    // Base url
    .url(import.meta.env.VITE_APP_BASE_API || 'localhost:3000')
    // Authorization header
    .auth(`Bearer ${Cookies.get('token')}`)
    // Add content type
    .content('application/json;charset=UTF-8')
    // Handle errors with chaining resolver
    // .resolve(resolver => resolver
    //     .json<{a: string}>(),
    // )
    // Fallback catcher
    .catcherFallback((error) => {
        throw new Error(error.message);
    });

export default wretchInstance;
