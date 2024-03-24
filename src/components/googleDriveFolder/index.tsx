import { listFilesInGoogleDriveFolder, uploadFilesToGoogleDriveFolder } from '@/api/models/order';
import FormBuilder from '@/components/formBuilder';
import useGoogleDriveFolderStore from '@/store/components/googleDriveFolderStore';
import { IconExternalOpen, IconUpload } from '@douyinfe/semi-icons';
import { Button, Modal, Skeleton, Space, Table, Toast } from '@douyinfe/semi-ui';
import { useEffect } from 'react';

const GoogleDriveFolder = ({ googleDriveFiles }) => {
    const { Column } = Table;

    // const fileFormMetadata = [
    //     {
    //         key: 'files',
    //         type: 'multiselect',
    //         subType: 'File',
    //         fieldName: 'Files',
    //         required: false,
    //     },
    // ];

    // const handleSubmit = (values) => {
    //     console.log(values);
    //     useGoogleDriveFolderStore.setState((state) => {
    //         state.saving = true;
    //     });
    //     uploadFilesToGoogleDriveFolder(orderId)(values.files).send().then(() => {
    //         Toast.success('Files Uploaded!');
    //         init();
    //     });
    // };

    const renderOpenButton = (text, record, index) => {
        return (
            <Button
                theme='solid'
                onClick={() => window.open(`https://drive.google.com/file/d/${record.id}`, '_blank')}
            >
            Open
            </Button>
        );
    };

    return (
        <Space vertical align='start' className='w-100'>
            <Table dataSource={googleDriveFiles} pagination={false}>
                <Column title='Name' dataIndex='name' key='name' />
                <Column title='' dataIndex='open' render={renderOpenButton} />
            </Table>
        </Space>

    );
};

export default GoogleDriveFolder;