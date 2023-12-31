/* eslint-disable @typescript-eslint/no-unused-vars */
import {
    Alova,
    AlovaMethodCreateConfig,
    Arg,
    RequestBody,
    createAlova,
} from 'alova';
import GlobalFetch from 'alova/GlobalFetch';
import ReactHook from 'alova/react';
import Cookies from 'js-cookie';

export const generalAlovaInstance = createAlova({
    localCache: null,
    baseURL: import.meta.env.VITE_APP_BASE_API || 'http://localhost:3000',
    // timeout: 5000,
    statesHook: ReactHook,
    requestAdapter: GlobalFetch(),
    beforeRequest(method) {
    // 假设我们需要添加token到请求头
        const token = Cookies.get('token');
        method.config.headers['Authorization'] = `Bearer ${token}`;
        method.config.headers['Content-Type'] = 'application/json;charset=UTF-8';
    },
    responded: {
    // 请求成功的拦截器
    // 当使用GlobalFetch请求适配器时，第一个参数接收Response对象
    // 第二个参数为当前请求的method实例，你可以用它同步请求前后的配置信息
        onSuccess: async (response, method) => {
            const json = await response.json();
            if (response.status >= 400) {
                // global error handler should be here
                // will not go to onError
                throw new Error(json.message);
            }
            // 解析的响应数据将传给method实例的transformData钩子函数，这些函数将在后续讲解
            return json.data;
        },

        // 请求失败的拦截器
        // 请求错误时将会进入该拦截器。
        // 第二个参数为当前请求的method实例，你可以用它同步请求前后的配置信息
        onError: (error, method) => {
            throw new Error(error);
        },
    },
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GetConfigType<AI, T> = AI extends Alova<any, any, infer RC, any, infer RH>
  ? AlovaMethodCreateConfig<T, T, RC, RH>
  : undefined;

/**
 * @param url Url for post request
 * @param config Config object for request
 * @param data Request Data for the Post request
 * @template ReqD The First Generic Param, Request object type
 * @template ResD The Second Generic Param, Response object type
 * @return Main alova request instance
 */

export const $createPost =
  <ReqD = undefined, ResD = undefined>(
        url: string,
        preconfig?: GetConfigType<typeof generalAlovaInstance, ResD>,
    ) =>
        (
            data?: ReqD extends RequestBody ? ReqD : undefined,
            config?: GetConfigType<typeof generalAlovaInstance, ResD>,
        ) =>
            generalAlovaInstance.Post<ResD, ResD>(url, data, {
                ...preconfig,
                ...config,
            });

/**
 * @param url Url for put request
 * @param config Config object for request
 * @param data Request Data for the put request
 * @template ReqD The First Generic Param, Request object type
 * @template ResD The Second Generic Param, Response object type
 * @return Main alova request instance
 */
export const $createPut =
  <ReqD = undefined, ResD = undefined>(
        url: string,
        preconfig?: GetConfigType<typeof generalAlovaInstance, ResD>,
    ) =>
        (
            data?: ReqD extends RequestBody ? ReqD : undefined,
            config?: GetConfigType<typeof generalAlovaInstance, ResD>,
        ) =>
            generalAlovaInstance.Put<ResD, ResD>(url, data, {
                ...preconfig,
                ...config,
            });

/**
 * @param config Config object for axios request
 * @param params Request params for the Get request
 * @template ReqP The First Generic Param, Request object type
 * @template ResD The Second Generic Param, Response object type
 * @return Main axios request instance
 */
export const $createGet =
  <ReqP = undefined, ResD = undefined>(
        url: string,
        preconfig?: GetConfigType<typeof generalAlovaInstance, ResD>,
    ) =>
        (
            params?: ReqP extends Arg | undefined ? ReqP : undefined,
            config?: GetConfigType<typeof generalAlovaInstance, ResD>,
        ) =>
            generalAlovaInstance.Get<ResD, ResD>(url, {
                ...preconfig,
                ...config,
                params,
            });

/**
 * @param url Url for delete request
 * @param config Config object for request
 * @param data Request Data for the delete request
 * @template ReqD The First Generic Param, Request object type
 * @template ResD The Second Generic Param, Response object type
 * @return Main alova request instance
 */
export const $createDelete =
  <ReqD = undefined, ResD = undefined>(
        url: string,
        preconfig?: GetConfigType<typeof generalAlovaInstance, ResD>,
    ) =>
        (
            data?: ReqD extends RequestBody ? ReqD : undefined,
            config?: GetConfigType<typeof generalAlovaInstance, ResD>,
        ) =>
            generalAlovaInstance.Delete<ResD, ResD>(url, data, {
                ...preconfig,
                ...config,
            });

export interface APIReturn<T> {
    code: string;
    msg: string;
    data: T;
}
