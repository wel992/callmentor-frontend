import { listFilesInGoogleDriveFolder, uploadFilesToGoogleDriveFolder } from '@/api/models/meeting';
import FormBuilder from '@/components/formBuilder';
import useGoogleDriveFolderStore from '@/store/components/googleDriveFolderStore';
import { IconExternalOpen, IconUpload } from '@douyinfe/semi-icons';
import { Button, Modal, Skeleton, Space, Table, Toast } from '@douyinfe/semi-ui';
import { useEffect } from 'react';

const GoogleDriveFolder = ({ meetingId, folderId }) => {
    const { Column } = Table;

    const { googleDriveFiles, uploadFileModalVisible, saving, loading } = useGoogleDriveFolderStore();

    useEffect(() => {
        init();
    }, [folderId]);

    const init = async () => {
        if (folderId) {
            console.log(folderId);
            useGoogleDriveFolderStore.setState((state) => {
                state.loading = true;
            });
            const googleDriveFilesResult = await listFilesInGoogleDriveFolder(folderId)().send();
            useGoogleDriveFolderStore.setState((state) => {
                state.googleDriveFiles = googleDriveFilesResult;
                state.loading = false;
            });
        }
    };

    const openOrCloseUploadFileModal = (open) => {
        useGoogleDriveFolderStore.setState((state) => {
            state.uploadFileModalVisible = open;
        });
    };

    const fileFormMetadata = [
        {
            key: 'files',
            type: 'multiselect',
            subType: 'File',
            fieldName: 'Files',
            required: false,
        },
    ];

    const handleSubmit = (values) => {
        console.log(values);
        useGoogleDriveFolderStore.setState((state) => {
            state.saving = true;
        });
        uploadFilesToGoogleDriveFolder(meetingId)(values.files).send().then(() => {
            Toast.success('Files Uploaded!');
            init();
        });
    };

    const placeholder = (
        <div>
            <Skeleton.Image style={{ width: '100%', height: '10vh' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
            <Skeleton.Image style={{ width: '100%', height: '10vh', marginTop: '2%' }} />
        </div>
    );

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
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            <Space vertical align='start' className='w-100'>
                <Space align='start'>
                    <Button
                        theme='solid'
                        type='primary'
                        icon={<IconUpload />}
                        onClick={() => openOrCloseUploadFileModal(true)}
                    >
                Upload File
                    </Button>
                    <Button
                        theme='solid'
                        type='primary'
                        icon={<IconExternalOpen />}
                        onClick={() => window.open(`https://drive.google.com/drive/folders/${folderId}`, '_blank')}
                    >
                        Open in Google Drive
                    </Button>
                </Space>

                <Table dataSource={googleDriveFiles} pagination={false}>
                    <Column title='Name' dataIndex='name' key='name' />
                    <Column title='' dataIndex='open' render={renderOpenButton} />
                </Table>
                <Modal
                    title='Upload Shared File'
                    fullScreen
                    visible={uploadFileModalVisible}
                    footer={<></>}
                    onCancel={() => openOrCloseUploadFileModal(false)}
                >
                    <div style={{ height: '85vh', overflow: 'auto' }}>
                        <FormBuilder
                            fieldConfigs={fileFormMetadata}
                            initEntity={undefined}
                            handleSubmit={handleSubmit}
                            saving={saving}
                        />
                    </div>

                </Modal>
            </Space>
        </Skeleton>

    );
};

export default GoogleDriveFolder;