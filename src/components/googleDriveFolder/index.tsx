import { listFilesInGoogleDriveFolder, uploadFilesToGoogleDriveFolder } from '@/api/models/order';
import FormBuilder from '@/components/formBuilder';
import useGoogleDriveFolderStore from '@/store/components/googleDriveFolderStore';
import { IconExternalOpen, IconPlusCircle, IconUpload } from '@douyinfe/semi-icons';
import { Breadcrumb, Button, Modal, Skeleton, Space, Table, Toast } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';
import { googleDriveFileUploadFormData } from '@/components/googleDriveFolder/googleDriveFileUpload.form';

const GoogleDriveFolder = ({ googleDriveFiles }) => {
    const { Column } = Table;
    const [ currentParentFolder, setCurrentParentFolder ] = useState<any>(null);
    // const [ breadcrumb, setBreadcrumb ] = useState<any[]>([]);
    const [ fileVisible, setFileVisible ] = useState<boolean>(false);
    const [ fileSelected, setFileSelected ] = useState<any>(null);
    const [ fileUploadInitEntity, setFileUploadInitEntity ] = useState<any>(undefined);

    const onChange = (values) => {
        console.log(values);
        if (values.files &&
            values.files.length > 0 &&
            !values.files.find(f => f.status !== 'success')
        ) {
            // uploadFilesToGoogleDriveFolder(orderId)(values.files).send().then(() => {
            //     Toast.success('Files Uploaded!');
            //     init();
            // });
        }
    };

    const fileSelect = (file) => {
        setFileSelected(file);
        setFileVisible(true);
    };

    const renderOpenButton = (text, record, index) => {
        return record.mimeType === 'application/vnd.google-apps.folder'
            ? undefined
            // (
            //     <Button
            //         theme='solid'
            //         onClick={() => {
            //             setCurrentParentFolder(record);
            //         }}
            //     >
            //     Open
            //     </Button>
            // )
            : (
                <Button
                    theme='solid'
                    onClick={() => fileSelect(record)}
                >
                    Open
                </Button>
            );
    };

    useEffect(() => {
        if (googleDriveFiles) {
            setCurrentParentFolder({
                name: 'root',
                children: googleDriveFiles,
            });
        }
    }, [googleDriveFiles]);

    return (
        <Space vertical align='start' className='w-100'>
            {/* <Breadcrumb separator={'>'}>
                <Breadcrumb.Item>Semi-ui</Breadcrumb.Item>
                <Breadcrumb.Item>Breadcrumb</Breadcrumb.Item>
                <Breadcrumb.Item>Default</Breadcrumb.Item>
            </Breadcrumb> */}
            <Space align='baseline'>
                <FormBuilder
                    fieldConfigs={googleDriveFileUploadFormData}
                    initEntity={fileUploadInitEntity}
                    onChange={onChange}
                    saving={false}
                />
                <Button
                    theme='solid'
                    icon={<IconPlusCircle />}
                    onClick={() => console.log('create new')}
                >
                    New
                </Button>
            </Space>

            {currentParentFolder && (
                <Table
                    dataSource={currentParentFolder.children}
                    pagination={false}
                    rowKey='id'
                    // childrenRecordName=''
                >
                    <Column title='Name' dataIndex='name' key='name' />
                    <Column title='' dataIndex='open' render={renderOpenButton} />
                </Table>
            )}
            <Modal
                title={fileSelected?.name}
                fullScreen
                visible={fileVisible}
                footer={<></>}
                onCancel={() => setFileVisible(false)}
            >
                <div style={{ height: '85vh' }}>
                    <iframe
                        className='w-100 h-100'
                        src={`https://docs.google.com/document/d/${fileSelected?.id}/edit?embedded=true`}
                    >
                        Loading…
                    </iframe>
                </div>

            </Modal>

        </Space>

    );
};

export default GoogleDriveFolder;