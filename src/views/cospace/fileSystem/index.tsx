import { listFilesInGoogleDriveFolder } from '@/api/models/order';
import GoogleDriveFolder from '@/components/googleDriveFolder';
import { Skeleton } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';


const CospaceFileSystem = ({ orderId }) => {
    const [ googleDriveFiles, setGoogleDriveFiles ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);

    const init = async () => {
        if (orderId) {
            console.log(orderId);
            setLoading(true);
            const googleDriveFilesResult = await listFilesInGoogleDriveFolder(orderId)().send();
            setGoogleDriveFiles(googleDriveFilesResult);
            setLoading(false);
        }
    };

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

    useEffect(() => {
        init();
    }, [orderId]);


    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            <GoogleDriveFolder googleDriveFiles={googleDriveFiles} />
        </Skeleton>
    );
};

export default CospaceFileSystem;