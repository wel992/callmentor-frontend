import useHomeStore from '@/store/homeStore';
import { useEffect, type FC, memo } from 'react';

const Home: FC = () => {
    const MemoedRenderedComp = memo(RenderedComp);
    const loading = useHomeStore(state => state.loadings?.postDataLoading);
    useEffect(() => {
        console.log('home rendered');
    });
    return (
        <div>
            {loading ? <div>loading...</div> : <RenderedComp /> }
        </div>
    );
};

const RenderedComp: FC = () => {
    const posts = useHomeStore(state => state.posts);
    useEffect(() => {
        console.log('child rendered');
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

export default Home;
