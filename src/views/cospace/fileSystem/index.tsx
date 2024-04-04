import { listFilesInGoogleDriveFolder, uploadFilesToGoogleDriveFolder, createGoogleDriveFolder } from '@/api/models/order';
import FormBuilder from '@/components/formBuilder';
import { googleDriveFileUploadFormData, googleDriveFolderFormData } from '@/views/cospace/fileSystem/googleDriveUpload.form';
import { IconClose, IconFile, IconFolder, IconMore, IconPlusCircle } from '@douyinfe/semi-icons';
import { Avatar, Breadcrumb, Button, Dropdown, Modal, Popover, Skeleton, Space, Spin, Table, Toast } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';

const CospaceFileSystem = ({ orderId }) => {
    const [ googleDriveFiles, setGoogleDriveFiles ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);
    const [ uploading, setUploading ] = useState(false);
    const { Column } = Table;
    const [ currentParentFolder, setCurrentParentFolder ] = useState<any>(null);
    const [ breadcrumb, setBreadcrumb ] = useState<any[]>([]);
    const [ fileVisible, setFileVisible ] = useState<boolean>(false);
    const [ fileSelected, setFileSelected ] = useState<any>(null);
    const [ fileUploadInitEntity, setFileUploadInitEntity ] = useState<any>(undefined);
    const [ folderInitEntity, setFolderInitEntity ] = useState<any>(undefined);
    const [ popoverVisible, setPopoverVisible ] = useState(false);
    const [ folderSaving, setFolderSaving ] = useState(false);

    const init = async () => {
        if (orderId) {
            console.log(orderId);
            setLoading(true);
            const googleDriveFilesResult = await listFilesInGoogleDriveFolder(orderId)().send();
            setGoogleDriveFiles(googleDriveFilesResult);
            parentFolderSelect(currentParentFolder, googleDriveFilesResult);
            setFileUploadInitEntity(undefined);
            setFolderInitEntity(undefined);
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

    const onChange = (values) => {
        console.log(values);
        if (values.files &&
            values.files.length > 0 &&
            !values.files.find(f => f.status !== 'success')
        ) {
            const fileIds = values.files.map(f => ({ id: f.response.id }));
            uploadFilesToGoogleDriveFolder(orderId, currentParentFolder?.id || '')(fileIds).send().then(() => {
                Toast.success('Files Uploaded!');
                setUploading(false);
                init();
            });
        } else if (values.files && values.files.length > 0) {
            setUploading(true);
        }
    };

    const fileSelect = (file) => {
        setFileSelected(file);
        setFileVisible(true);
    };

    const parentFolderSelect = (targetFolder, files: any[] | undefined = undefined) => {
        const rootFolder = {
            id: '',
            name: 'Root',
            children: files || googleDriveFiles,
        };
        if (!targetFolder) {
            targetFolder = rootFolder;
        }
        const newBreadcrumb = [];
        folderRecursive(rootFolder, targetFolder, newBreadcrumb);
        setBreadcrumb(newBreadcrumb);
    };

    const folderRecursive = (folder, targetFolder, breadcrumb) => {
        breadcrumb.push(folder);
        if (folder.id === targetFolder.id) {
            setCurrentParentFolder(folder);
            return true;
        } else {
            const subFolders = folder.children.filter(f => f.mimeType === 'application/vnd.google-apps.folder');
            for (const subFolder of subFolders) {
                if (folderRecursive(subFolder, targetFolder, breadcrumb)) {
                    return true;
                }
            }
        }
        breadcrumb.pop();
        return false;
    };

    const handleNewFolderSubmit = (values) => {
        console.log(values);
        setFolderSaving(true);
        createGoogleDriveFolder(orderId, currentParentFolder?.id || '')(values).send().then(() => {
            Toast.success('Folder Created!');
            setFolderSaving(false);
            setPopoverVisible(false);
            init();
        });
    };

    const getFileType = (mimeType) => {
        switch (mimeType) {
        case 'application/vnd.google-apps.folder':
            return 'folder';
        case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        case 'application/vnd.google-apps.document':
            return 'document';
        case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
        case 'application/vnd.google-apps.spreadsheet':
            return 'spreadsheets';
        case 'application/vnd.openxmlformats-officedocument.presentationml.presentation':
        case 'application/vnd.google-apps.presentation':
            return 'presentation';
        case 'application/pdf':
            return 'pdf';
        default:
            return 'file';
        }
    };

    const generateFileLink = (file) => {
        if (!file) {
            return '';
        }
        const type = getFileType(file.mimeType);
        switch (getFileType(file.mimeType)) {
        case 'folder':
            return '';
        case 'document':
        case 'spreadsheets':
        case 'presentation':
            return `https://docs.google.com/${type}/d/${file.id}/edit?embedded=true`;
        case 'pdf':
            return `https://drive.google.com/file/d/${file.id}/view`;
        default:
            return '';
        }
    };

    const renderIcon = (text, record, index) => {
        switch (getFileType(record.mimeType)) {
        case 'folder':
            return (
                <Avatar
                    size='small'
                    shape='square'
                >
                    <IconFolder />
                </Avatar>
            );
        case 'document':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='blue'
                >
                    <IconFile />
                </Avatar>
            );
        case 'spreadsheets':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='green'
                >
                    <IconFile />
                </Avatar>
            );
        case 'presentation':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='orange'
                >
                    <IconFile />
                </Avatar>
            );
        case 'pdf':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='red'
                >
                    <IconFile />
                </Avatar>
            );
        default:
            return (
                <Avatar
                    size='small'
                    shape='square'
                >
                    <IconFile />
                </Avatar>
            );
        }
    };

    const renderOpenButton = (text, record, index) => {
        return record.mimeType === 'application/vnd.google-apps.folder'
            ? (
                <Button
                    theme='solid'
                    onClick={() => {
                        parentFolderSelect(record);
                    }}
                >
                Open
                </Button>
            )
            : (
                <Dropdown
                    trigger={'click'}
                    position={'bottomRight'}
                    render={
                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => fileSelect(record)}>
                    Open
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    }
                >
                    <IconMore />
                </Dropdown>
            );
    };

    const renderPopoverContent = (
        <Space vertical align='start' className='w-100' style={{ padding: 12 }}>
            <div className='w-100' style={{ textAlign: 'right' }}>
                <IconClose
                    className='clickable'
                    onClick={() => setPopoverVisible(false)}
                />
            </div>
            <FormBuilder
                fieldConfigs={googleDriveFolderFormData}
                initEntity={folderInitEntity}
                saving={folderSaving}
                handleSubmit={handleNewFolderSubmit}
            />
        </Space>
    );

    useEffect(() => {
        init();
    }, [orderId]);


    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            <Space vertical align='start' className='w-100'>
                <Breadcrumb separator={'>'}>
                    {breadcrumb.map((b, i) => (
                        <Breadcrumb.Item key={b.id} onClick={() => parentFolderSelect(b, googleDriveFiles)}>
                            {b.name}
                        </Breadcrumb.Item>
                    ))}
                </Breadcrumb>
                <Space align='baseline'>
                    <FormBuilder
                        fieldConfigs={googleDriveFileUploadFormData}
                        initEntity={fileUploadInitEntity}
                        onChange={onChange}
                        saving={false}
                    />
                    { uploading ? (<><Spin />&nbsp;</>) : undefined }
                    <Popover
                        content={renderPopoverContent}
                        visible={popoverVisible}
                        trigger='custom'
                    >
                        <Button
                            theme='solid'
                            icon={<IconPlusCircle />}
                            onClick={() => setPopoverVisible(!popoverVisible)}
                        >
                            New Folder
                        </Button>
                    </Popover>

                </Space>

                {currentParentFolder && (
                    <Table
                        dataSource={currentParentFolder.children}
                        pagination={false}
                        rowKey='id'
                        childrenRecordName=''
                    >
                        <Column title='' dataIndex='icon' render={renderIcon} />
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
                            src={generateFileLink(fileSelected)}
                        >
                        Loading…
                        </iframe>
                    </div>

                </Modal>

            </Space>
        </Skeleton>
    );
};

export default CospaceFileSystem;