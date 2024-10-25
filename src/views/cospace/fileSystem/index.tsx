import { listFilesInGoogleDriveFolder, listFilesInGoogleDriveFolderInBin, uploadFilesToGoogleDriveFolder, createGoogleDriveFolder, createGoogleDriveFile, downloadGoogleDriveFile, renameGoogleDriveFile, moveGoogleDriveFileToBin, restoreGoogleDriveFileFromBin, deleteGoogleDriveFileFromBin } from '@/api/models/order';
import FormBuilder from '@/components/formBuilder';
import { googleDriveFileUploadFormData, googleDriveNewFormData } from '@/views/cospace/fileSystem/googleDriveUpload.form';
import { IconDelete, IconFile, IconFolder, IconMore, IconPlusCircle } from '@douyinfe/semi-icons';
import { Avatar, Breadcrumb, Button, Dropdown, Modal, Skeleton, Space, Spin, Table, Toast, Typography } from '@douyinfe/semi-ui';
import { useEffect, useState } from 'react';

const CospaceFileSystem = ({ orderId }) => {
    const { Title } = Typography;
    const [ isBin, setIsBin ] = useState(false);
    const [ googleDriveFiles, setGoogleDriveFiles ] = useState<any[]>([]);
    const [ loading, setLoading ] = useState(false);
    const [ uploading, setUploading ] = useState(false);
    const { Column } = Table;
    const [ currentParentFolder, setCurrentParentFolder ] = useState<any>(null);
    const [ breadcrumb, setBreadcrumb ] = useState<any[]>([]);
    const [ fileVisible, setFileVisible ] = useState<boolean>(false);
    const [ fileSelected, setFileSelected ] = useState<any>(null);
    const [ fileUploadInitEntity, setFileUploadInitEntity ] = useState<any>(undefined);
    const [ newInitEntity, setNewInitEntity ] = useState<any>(undefined);
    const [ type, setType ] = useState<string>('folder');
    const [ popoverVisible, setPopoverVisible ] = useState(false);
    const [ newSaving, setNewSaving ] = useState(false);

    const init = async (orderChanged = false) => {
        if (orderId) {
            // console.log(orderId);
            setLoading(true);
            const requestFuction = isBin ? listFilesInGoogleDriveFolderInBin : listFilesInGoogleDriveFolder;
            const googleDriveFilesResult = await requestFuction(orderId)().send();
            setGoogleDriveFiles(googleDriveFilesResult);
            parentFolderSelect(orderChanged ? null : currentParentFolder, googleDriveFilesResult);
            setFileUploadInitEntity(undefined);
            setNewInitEntity(undefined);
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
        // console.log(values);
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
        // setFileVisible(true);
        window.open(generateFileLink(file), '_blank');
    };

    const fileDownload = (file) => {
        downloadGoogleDriveFile(orderId)({ fileId: file.id }).send().then((result) => {
            window.open(result.downloadUrl, '_blank');
        });
    };

    const fileRename = (file) => {
        setFileSelected(file);
        setNewInitEntity({ name: file.name });
        setPopoverVisible(true);
    };

    const moveToBin = (file) => {
        // console.log('Move to Bin');
        setLoading(true);
        moveGoogleDriveFileToBin(orderId)({ fileId: file.id }).send().then(() => {
            Toast.success('File Moved to Bin!');
            init();
        });
    };

    const restoreFromBin = (file) => {
        // console.log('Restore from Bin');
        setLoading(true);
        restoreGoogleDriveFileFromBin(orderId)({ fileId: file.id }).send().then(() => {
            Toast.success('File Restored!');
            init();
        });
    };

    const deleteFromBin = (file) => {
        // console.log('Delete from Bin');
        setLoading(true);
        return deleteGoogleDriveFileFromBin(orderId)({ fileId: file.id }).send().then(() => {
            Toast.success('File Deleted!');
            init();
        });
    };

    const parentFolderSelect = (targetFolder, files: any[] | undefined = undefined) => {
        const rootFolder = {
            id: '',
            name: 'Home',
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

    const handleNewSubmit = (values) => {
        // console.log(values);
        setNewSaving(true);
        if (type !== 'folder') {
            values['type'] = type;
        }
        const requestFunction = type === 'folder' ? createGoogleDriveFolder : createGoogleDriveFile;
        requestFunction(orderId, currentParentFolder?.id || '')(values).send().then(() => {
            Toast.success(`${type} Created!`);
            setNewSaving(false);
            setPopoverVisible(false);
            init();
        });
    };

    const handleRenameSubmit = (values) => {
        setNewSaving(true);
        const body = {
            fileId: fileSelected.id,
            newName: values.name,
        };
        renameGoogleDriveFile(orderId)(body).send().then(() => {
            Toast.success('File Renamed!');
            setFileSelected(null);
            setNewSaving(false);
            setPopoverVisible(false);
            init();
        });
    };

    const handleSubmit = (values) => {
        if (fileSelected) {
            handleRenameSubmit(values);
        } else {
            handleNewSubmit(values);
        }
    };

    const getFileType = (mimeType) => {
        switch (mimeType) {
        case 'application/vnd.google-apps.folder':
        case 'folder':
            return 'folder';
        case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        case 'application/vnd.google-apps.document':
        case 'docs':
            return 'docs';
        case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
        case 'application/vnd.google-apps.spreadsheet':
        case 'sheets':
            return 'sheets';
        case 'application/vnd.openxmlformats-officedocument.presentationml.presentation':
        case 'application/vnd.google-apps.presentation':
        case 'slides':
            return 'slides';
        case 'application/pdf':
        case 'pdf':
            return 'pdf';
        default:
            return 'file';
        }
    };

    const getTypeDisplay = (type) => {
        return type.charAt(0).toUpperCase() + type.slice(1);
    };

    const getGoogleDriveType = (type) => {
        switch (type) {
        case 'docs':
            return 'document';
        case 'sheets':
            return 'spreadsheets';
        case 'slides':
            return 'presentation';
        case 'pdf':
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
        case 'docs':
        case 'sheets':
        case 'slides':
            return `https://docs.google.com/${getGoogleDriveType(type)}/d/${file.id}/edit`;
        default:
            // return `https://docs.google.com/viewer?srcid=${file.id}&pid=explorer&efh=false&a=v&chrome=false&embedded=true`;
            return `https://drive.google.com/file/d/${file.id}/view`;
        }
    };

    const renderIcon = (text, record, index) => {
        switch (getFileType(record.mimeType)) {
        case 'folder':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    className='unclickable'
                >
                    <IconFolder />
                </Avatar>
            );
        case 'docs':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='blue'
                    className='unclickable'
                >
                    <IconFile />
                </Avatar>
            );
        case 'sheets':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='green'
                    className='unclickable'
                >
                    <IconFile />
                </Avatar>
            );
        case 'slides':
            return (
                <Avatar
                    size='small'
                    shape='square'
                    color='orange'
                    className='unclickable'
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
                    className='unclickable'
                >
                    <IconFile />
                </Avatar>
            );
        default:
            return (
                <Avatar
                    size='small'
                    shape='square'
                    className='unclickable'
                >
                    <IconFile />
                </Avatar>
            );
        }
    };

    const renderOpenButton = (text, record, index) => {
        if (isBin) {
            return (
                <Dropdown
                    trigger={'click'}
                    position={'bottomRight'}
                    clickToHide
                    render={
                        <Dropdown.Menu>
                            <Dropdown.Item
                                onClick={() => restoreFromBin(record)}
                            >
                                Restore From Bin
                            </Dropdown.Item>
                            <Dropdown.Item
                                onClick={() => deleteFromBin(record)}
                            >
                                Delete
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    }
                >
                    <IconMore />
                </Dropdown>
            );
        }
        return (
            <Dropdown
                trigger={'click'}
                position={'bottomRight'}
                clickToHide
                render={
                    <Dropdown.Menu>
                        <Dropdown.Item onClick={() => onDoubleClick(record)}>
                            Open
                        </Dropdown.Item>
                        {record.mimeType !== 'application/vnd.google-apps.folder' && (
                            <Dropdown.Item
                                onClick={() => fileDownload(record)}
                            >
                             Download
                            </Dropdown.Item>
                        )}

                        <Dropdown.Item
                            onClick={() => fileRename(record)}
                        >
                            Rename
                        </Dropdown.Item>
                        <Dropdown.Item
                            onClick={() => moveToBin(record)}
                        >
                            Move to Bin
                        </Dropdown.Item>

                    </Dropdown.Menu>
                }
            >
                <IconMore />
            </Dropdown>
        );
    };

    const createMenu = [
        {
            type: 'folder',
        },
        {
            type: 'docs',
        },
        {
            type: 'sheets',
        },
        {
            type: 'slides',
        },
    ];

    const onDoubleClick = (record) => {
        if (isBin) {
            return;
        }
        if (record.mimeType === 'application/vnd.google-apps.folder') {
            parentFolderSelect(record);
        } else {
            fileSelect(record);
        }
    };

    useEffect(() => {
        init(true);
    }, [ orderId, isBin ]);


    return (
        <Skeleton placeholder={placeholder} loading={loading} className='w-100'>
            <Space vertical align='start' className='w-100'>
                {isBin ? (
                    <>
                        <Title heading={3}>Bin</Title><Button
                            theme='solid'
                            icon={<IconFolder />}
                            onClick={() => setIsBin(false)}
                        >
                            Back to Home
                        </Button>
                    </>
                ) : (
                    <>
                        <Breadcrumb separator={'>'} compact={false}>
                            {breadcrumb.map((b, i) => (
                                <Breadcrumb.Item key={b.id} onClick={() => parentFolderSelect(b, googleDriveFiles)}>
                                    {b.name}
                                </Breadcrumb.Item>
                            ))}
                        </Breadcrumb>

                        <Space align='start'>
                            <FormBuilder
                                fieldConfigs={googleDriveFileUploadFormData}
                                initEntity={fileUploadInitEntity}
                                onChange={onChange}
                                saving={false}
                                showOptional={false}
                            />
                            { uploading ? (<><Spin />&nbsp;</>) : undefined }
                            <Dropdown
                                clickToHide
                                render={
                                    <Dropdown.Menu>
                                        {createMenu.map((menu, index) => (
                                            <Dropdown.Item
                                                key={index}
                                                onClick={() => {
                                                    setFileSelected(null);
                                                    setType(menu.type);
                                                    setPopoverVisible(!popoverVisible);
                                                }}
                                                icon={renderIcon('', { mimeType: menu.type }, 0)}
                                            >
                                                {`New ${getTypeDisplay(menu.type)}`}
                                            </Dropdown.Item>

                                        ))}
                                    </Dropdown.Menu>
                                }
                            >
                                <Button
                                    icon={<IconPlusCircle />}
                                    className='no-bg-button'
                                    style={{ marginTop: '16px' }}
                                >
                                    New
                                </Button>
                            </Dropdown>

                            <Button
                                className='no-bg-button'
                                type='warning'
                                icon={<IconDelete />}
                                onClick={() => setIsBin(true)}
                                style={{ marginTop: '16px' }}
                            >
                                    Bin
                            </Button>

                        </Space>
                    </>
                )}

                {currentParentFolder && (
                    <Table
                        dataSource={currentParentFolder.children}
                        pagination={false}
                        rowKey='id'
                        childrenRecordName=''
                        empty='No Files'
                        onRow={(record, index) => {
                            return {
                                onDoubleClick: event => onDoubleClick(record),
                            };
                        }}
                    >
                        <Column title='' dataIndex='icon' render={renderIcon} />
                        <Column title='Name' dataIndex='name' key='name' />
                        <Column title='Action' dataIndex='open' render={renderOpenButton} />
                    </Table>
                )}
                <Modal
                    title={fileSelected?.name || `New ${getTypeDisplay(type)}`}
                    visible={popoverVisible}
                    footer={<></>}
                    onCancel={() => setPopoverVisible(false)}
                >
                    <FormBuilder
                        fieldConfigs={googleDriveNewFormData}
                        initEntity={newInitEntity}
                        saving={newSaving}
                        handleSubmit={handleSubmit}
                    />
                </Modal>
                {/* <Modal
                    title={<img
                        src='/logo.jpg'
                        height={'30px'}
                    />}
                    fullScreen
                    visible={fileVisible}
                    footer={<></>}
                    onCancel={() => {
                        setFileSelected(null);
                        setFileVisible(false);
                    }}
                >
                    <div style={{ height: '88vh' }}>
                        <iframe
                            className='w-100 h-100'
                            src={generateFileLink(fileSelected)}
                        >
                        Loading…
                        </iframe>
                    </div>

                </Modal> */}

            </Space>
        </Skeleton>
    );
};

export default CospaceFileSystem;