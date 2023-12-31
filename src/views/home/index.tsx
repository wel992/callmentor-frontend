// import { useRequest } from 'alova';
// import { listHotPostDTOs } from '@/api/models/user';
// import { actionDelegationMiddleware as adm } from '@alova/scene-react';
// import { FC, useEffect } from 'react';
// import { MentorCardData, setLoadings, setStoreData } from '@/store/homeStore';
import Home from './Home';

// const LoginIndex: FC = () => {
//     // const { loading, onSuccess: onFetchDataSuccess } = useRequest(listHotPostDTOs({ id: 1 }), {
//     //     middleware: adm('getData1'),
//     // });
//     // onFetchDataSuccess(({ data }) => {
//     //     // console.log(data);
//     //     const newData = data.map<Post>(
//     //         ({ avatar, favourites, imageId, likes, nickname, title }) => {
//     //             return {
//     //                 avatar,
//     //                 favourites,
//     //                 imageId,
//     //                 likes,
//     //                 nickname,
//     //                 title,
//     //             };
//     //         },
//     //     );
//     //     setStoreData(newData);
//     // });

//     // useEffect(() => {
//     //     // console.log('loading', loading);
//     //     setLoadings({ postDataLoading: loading });
//     // }, [loading]);

//     return <Home />;
// };

export default Home;

