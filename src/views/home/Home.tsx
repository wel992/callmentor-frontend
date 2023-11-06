import { listHotPostDTOs } from '@/api/modal/user';
import useHomeStore, { type Post, setStoreData } from '@/store/homeStore';
import { useRequest } from 'alova';
import { useEffect, type FC, memo } from 'react';

const Index: FC = () => {
    const { onSuccess } = useRequest(listHotPostDTOs({ id: 1 }));
    onSuccess(({ data }) => {
        console.log(data);

        const newData = data.map<Post>(
            ({ avatar, favourites, imageId, likes, nickname, title }) => {
                return {
                    avatar,
                    favourites,
                    imageId,
                    likes,
                    nickname,
                    title,
                };
            },
        );
        setStoreData(newData);
    });

    useEffect(() => {
        console.log('lalala');
    });

    const MemoedRenderedComp = memo(RenderedComp);

    return (
        <div>
            <MemoedRenderedComp />
        </div>
    );
};

const RenderedComp: FC = () => {
    const posts = useHomeStore(state => state.posts);
    useEffect(() => {
        console.log('xixixi');
    });
    return posts.map((postItem, key) => {
        return (
            <ul key={key}>
                <li>{postItem.nickname}</li>
                <li>{postItem.title}</li>
                <li>{postItem.favourites}</li>
                <li>{postItem.imageId}</li>
                <li>{postItem.likes}</li>
            </ul>
        );
    });
};

export default Index;
