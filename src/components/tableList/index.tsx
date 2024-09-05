import { FC, useRef, useEffect, useState } from 'react';
import FieldConfig from '@/models/formBuilder';
import moment from 'moment';
import {
    Table,
    Dropdown,
    Space,
    Button,
    Typography,
    Input,
    Popconfirm,
    Toast,
} from '@douyinfe/semi-ui';
import { IconMore, IconSearch } from '@douyinfe/semi-icons';
import { debounce } from 'lodash-es';
import { isoStringToLocale } from '@/utils/dateTimeHelper';
import { getEntityDisplayName } from '@/store/components/formBuilderStore';
import { ColumnProps } from '@douyinfe/semi-ui/lib/es/table';

/* PropTypes */
interface ITableList {
  fieldConfigs: Array<FieldConfig>;
  getPage: (page: number, searchText: string) => Promise<any>;
  createFunc?: () => void;
  editFunc?: (id: number) => void;
  deleteFunc?: (id: number) => Promise<any>;
}

const TableList: FC<ITableList> = ({
    fieldConfigs,
    getPage,
    createFunc,
    editFunc,
    deleteFunc,
}) => {
    const [ columns, setColumns ] = useState<ColumnProps<any>[]>([]);
    const [ data, setData ] = useState<any[]>([]);
    const [ total, setTotal ] = useState<number>(0);
    const [ currentPage, setCurrentPage ] = useState<number>(1);
    const [ loading, setLoading ] = useState<boolean>(false);

    const pageSize = 5;

    const getPageWrapped = async (page = 1, searchText = '') => {
        setLoading(true);
        setCurrentPage(page);
        const result = await getPage(page, searchText);
        setLoading(false);
        setTotal(result?.meta.totalItems || 0);
        setData(result?.data || []);
    };

    const handlePageChange = (page: number) => {
        getPageWrapped(page);
    };

    const onSearch = (value: string) => {
        getPageWrapped(1, value);
    };

    useEffect(() => {
        if (fieldConfigs) {
            const newColumns: any[] = [];
            for (const c of fieldConfigs) {
                let render;
                switch (c.type) {
                case 'input':
                    if (c.subType === 'datetime-local') {
                        render = (text, record) => {
                            return isoStringToLocale(record[c.key]);
                        };
                    }
                    if (c.key.toLowerCase().includes('price')) {
                        render = (text, record) => {
                            return `$${record[c.key].toFixed(2)}`;
                        };
                    }
                    break;
                case 'select':
                    render = (text, record) => {
                        const prop = record[c.key.replace('Id', '')];
                        if (c.subType === 'File') {
                            return (
                                <img
                                    src={`${import.meta.env.VITE_APP_BASE_API}/file/azure/${record[c.key]}`}
                                    style={{ width: '5rem', height: '5rem' }}
                                />
                            );
                        } else {
                            return getEntityDisplayName(c.subType, prop);
                        }
                    };
                    break;
                case 'checkbox':
                case 'multiselect':
                    render = (text, record) => {
                        return record[c.key]
                            ?.map(prop => getEntityDisplayName(c.subType, prop))
                            .join(', ');
                    };
                    break;
                case 'timepicker':
                    render = (text, record) => {
                        return moment(record[c.key]).format('HH:mm');
                    };
                    break;
                }
                const column = {
                    title: c.fieldName,
                    dataIndex: c.key,
                    render,
                };
                newColumns.push(column);
            }
            // add edit and delete
            newColumns.push({
                title: '',
                dataIndex: 'action',
                render: (text, record) => {
                    return (
                        <Dropdown
                            trigger={'click'}
                            position={'bottomRight'}
                            render={
                                <Dropdown.Menu>
                                    {editFunc && (
                                        <Dropdown.Item onClick={() => editFunc(record['id'])}>
                                            View
                                        </Dropdown.Item>
                                    )}
                                    {deleteFunc && (
                                        <Popconfirm
                                            title='Are you sure to delete?'
                                            content='This action cannot be undone. '
                                            onConfirm={() => deleteFunc(record['id'])}
                                        >
                                            <Dropdown.Item>Delete</Dropdown.Item>
                                        </Popconfirm>
                                    )}
                                </Dropdown.Menu>
                            }
                        >
                            <IconMore />
                        </Dropdown>
                    );
                },
            });
            setColumns(newColumns);
        }
        getPageWrapped();
    }, [fieldConfigs]);

    return (
        <Space vertical align='start' style={{ width: '100%' }}>
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    {createFunc && (
                        <Button theme='solid' type='primary' onClick={createFunc}>
                            Create New
                        </Button>
                    )}
                </div>
                <div className='flex-left-right-right-container'>
                    <Input
                        prefix={<IconSearch />}
                        onChange={debounce(onSearch, 1000)}
                        showClear
                    />
                </div>
            </div>

            <Table
                columns={columns}
                dataSource={data}
                pagination={{
                    currentPage: currentPage,
                    pageSize,
                    total: total,
                    onPageChange: handlePageChange,
                }}
                empty={'No Data'}
                loading={loading}
            />
        </Space>
    );
};

export default TableList;
