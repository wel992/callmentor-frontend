import { useEffect } from 'react';
import { Checkbox, Row, Col, Button, Toast, Space, Typography, Skeleton } from '@douyinfe/semi-ui';
import { getPermissionsByUserRoleId, savePermissions } from '@/api/models/auth';
import usePermissionStore from '@/store/components/permissionStore';
import { Permission } from '@/models/permission';


const PermissionEditor = ({ userRoleId }) => {
    const permissions = usePermissionStore(state => state.permissions);
    const loading = usePermissionStore(state => state.loading);
    const saving = usePermissionStore(state => state.saving);

    let tempPermissions: Permission[] = [];

    const { Title } = Typography;

    const placeholder = (
        <div>
            <Skeleton.Title style={{ width: '100%', marginTop: 20 }} />
            <Skeleton.Title style={{ width: '100%', marginTop: 20 }} />
            <Skeleton.Title style={{ width: '100%', marginTop: 20 }} />
            <Skeleton.Title style={{ width: '100%', marginTop: 20 }} />
        </div>
    );

    const getPermissions = async () => {
        const ps = await getPermissionsByUserRoleId(userRoleId)().send();
        usePermissionStore.setState((state) => {
            state.permissions = ps;
            state.loading = false;
        });
    };

    const checkboxOnChange = (permissionId, action, checked) => {
        const permission = tempPermissions.find(p => p.id === permissionId);
        // console.log(tempPermissions, permission, action, checked);
        if (permission) permission[`can${action}`] = checked;
    };

    const save = async () => {
        // console.log(tempPermissions);
        usePermissionStore.setState((state) => {
            state.saving = true;
        });
        await savePermissions(tempPermissions).send();
        usePermissionStore.setState((state) => {
            state.saving = false;
        });
        Toast.success('Permission saved successfully!');
    };

    useEffect(() => {
        getPermissions();
    }, []);

    useEffect(() => {
        tempPermissions = permissions.map(p => ({ ...p }));
    }, [permissions]);
    return (
        <div className={'content-container'}>
            <Skeleton placeholder={placeholder} loading={loading} active>
                <Space vertical align='start' style={{ width: '100%' }}>
                    {permissions.map(permission => (
                        <Space key={permission.id} vertical align='start' style={{ width: '100%', marginTop: '1rem' }}>
                            <Title heading={4}>{permission.entity}</Title>
                            <Row style={{ width: '100%' }}>
                                {
                                    [ 'Create', 'Update', 'Read', 'Delete' ].map(action => (
                                        <Col key={action} span={6}>
                                            <Checkbox
                                                defaultChecked={permission[`can${action}`]}
                                                onChange={value => checkboxOnChange(permission.id, action, value.target.checked)}
                                            >
                                                {action}
                                            </Checkbox>
                                        </Col>
                                    ))
                                }
                            </Row>
                        </Space>
                    ))}
                    <div style={{ width: '100%', textAlign: 'right', marginTop: '1rem' }}>
                        <Button type='primary' onClick={save} loading={saving}>Save</Button>
                    </div>
                </Space>
            </Skeleton>
        </div>
    );
};

export default PermissionEditor;

