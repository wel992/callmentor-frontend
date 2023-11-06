/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import useSWRMutation from 'swr/mutation';
import { useRequest } from 'alova';
import axios from 'axios';
import { listHotPostDTOs } from '@/api/modal/user';
import useSWR from 'swr';

export interface Post {
  avatar: string;
  favourites: number;
  imageId: string;
  likes: number;
  nickname: string;
  title: string;
}

export interface Store {
  posts: Post[];
}

const useHomeStore = create<Store>()(
    immer(
        devtools(set => ({
            posts: [],
        })),
    ),
);

/**
 * Alova官网力推的useRequest，是函数组件FC里面的钩子，我在考虑：
 * 1. 我们请求数据的过程，是放在这里还是放在组件的第一层（加一个委托性质（适配层）性质的tsx文件，里面return真正的page组件），在tsx文件里面声明组件的话，我们可以使用useRequest，非常好用且实用
 * 2. 如果放在这里做请求，是非常非常整洁的，但是我们要手动处理promise，倒不是不方便，只是不可以使用alova的useRequest钩子，只能用直接send的方式，
 *    否则react会报错（invalid hook call）（useRequest会拿组件节点的ref，如果不用闭包挂载在函数组件执行上下文内，可能会有提前被回收的可能），比较难受，这种使用方法和这里相似
 * @see https://alova.js.org/zh-CN/tutorial/next-step/send-request-directly
 *
 * 3. 钩子的方式，我放在Home组件里，可以去查看
 */
export const setStoreData = (posts: Post[]) => {
    useHomeStore.setState((state) => {
        state.posts = posts;
    });
};

export default useHomeStore;
