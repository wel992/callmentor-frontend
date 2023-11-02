import { listHotPostDTOs } from '@/api/modal/user';
// import { initializeData } from '@/store/home';
import { useRequest } from 'alova';
import { useEffect, type FC } from 'react';

const Index: FC = () => {
    const {
        data: resData,
        loading,
        onSuccess,
    } = useRequest(listHotPostDTOs({ id: 1 }));

    useEffect(() => {
        onSuccess(({ data }) => {
            console.log(data);
        });

    // initializeData();
    }, []);

    /**
   * loading为false的时候，也就是不loading的时候，才渲染页面
   */
    return <div>{loading || <RenderedComp data={resData.data} />}</div>;
};

const RenderedComp: FC<{
  data: {
    avatar: string;
    favourites: number;
    imageId: string;
    likes: number;
    nickname: string;
    title: string;
  }[];
}> = ({ data }) =>
    data.map((postItem, key) => {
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

export default Index;
