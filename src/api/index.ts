import { Alova, AlovaMethodCreateConfig, Arg, RequestBody } from 'alova';

import { generalAlovaInstance } from './config/config';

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
        preconfig?: GetConfigType<typeof generalAlovaInstance, APIReturn<ResD>>,
    ) =>
        (
            data?: ReqD extends RequestBody ? ReqD : undefined,
            config?: GetConfigType<typeof generalAlovaInstance, APIReturn<ResD>>,
        ) =>
            generalAlovaInstance.Post<APIReturn<ResD>, APIReturn<ResD>>(url, data, {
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
        preconfig: GetConfigType<typeof generalAlovaInstance, APIReturn<ResD>>,
    ) =>
        (
            params?: ReqP extends Arg | undefined ? ReqP : undefined,
            config?: GetConfigType<typeof generalAlovaInstance, APIReturn<ResD>>,
        ) =>
            generalAlovaInstance.Get<APIReturn<ResD>, APIReturn<ResD>>(url, {
                ...preconfig,
                ...config,
                params,
            });

export interface APIReturn<T> {
  code: string;
  msg: string;
  data: T;
}
