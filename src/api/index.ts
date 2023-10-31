import { Alova, AlovaMethodCreateConfig, Arg, RequestBody } from 'alova';

import { generalAlovaInstance } from './config/config';
import { APIReturn } from './apiAdapter/commonReturnST';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GetConfigType<AI, T> = AI extends Alova<any, any, infer RC, any, infer RH>
  ? AlovaMethodCreateConfig<T, T, RC, RH>
  : undefined;

/**
 * @param url Url for post request
 * @param config Config object for request
 * @param data Request Data for the Post request
 * @template ReqD Request object type
 * @template ResD Response object type
 * @return Main alova request instance
 */

export const $fetchPost =
  <ReqD, ResD = undefined>(
        url: string,
        config?: GetConfigType<typeof generalAlovaInstance, APIReturn<ResD>>,
    ) =>
        (data?: ReqD extends RequestBody ? ReqD : undefined) =>
            generalAlovaInstance.Post<APIReturn<ResD>, APIReturn<ResD>>(
                url,
                data,
                config,
            );

/**
 * @param config Config object for axios request
 * @param params Request params for the Get request
 * @template ReqP Request object type
 * @template ResD Response object type
 * @return Main axios request instance
 */
export const $fetchGet =
  <ReqP, ResD = undefined>(
        url: string,
        config: GetConfigType<typeof generalAlovaInstance, APIReturn<ResD>>,
    ) =>
        (params?: ReqP extends Arg | undefined ? ReqP : undefined) =>
            generalAlovaInstance.Get<APIReturn<ResD>, APIReturn<ResD>>(url, {
                ...config,
                params,
            });

export const getCCC = $fetchPost<
  { id: string; id2: string; id3: string },
  { d1: 'ccc'; d2: 'ccc'; d3: 'ccc'; d4: 'ccc' }
>('/api/v1.0.0/post/city', { mode: 'same-origin' });
