import { FC, useRef, useEffect } from 'react';
import FieldConfig from '@/models/formBuilder';
import useTableListStore from '@/store/components/tableListStore';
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

/* PropTypes */
interface ITableList {
  fieldConfigs: Array<FieldConfig>;
  getPage: (page: number, searchText: string) => Promise<any>;
  createFunc: () => void;
  editFunc: (id: number) => void;
  deleteFunc: (id: number) => Promise<any>;
}

const TableList: FC<ITableList> = ({
    fieldConfigs,
    getPage,
    createFunc,
    editFunc,
    deleteFunc,
}) => {
    const pageSize = 10;

    const isoStringToLocale = (isoString: string) => {
        const date = new Date(isoString);
        if (date.toString() === 'Invalid Date' || !isoString) {
            return isoString;
        }
        return `${date.toLocaleDateString()} ${moment(date).format('H:mm')}`;
    };

    const getPageWrapped = async (page = 1, searchText = '') => {
        useTableListStore.setState((state) => {
            state.loading = true;
            state.currentPage = page;
        });
        const result = await getPage(page, searchText);
        useTableListStore.setState((state) => {
            state.loading = false;
            state.total = result?.meta.totalItems || 0;
            state.data = result?.data || [];
        });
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
                    break;
                case 'select':
                    render = (text, record) => {
                        const prop = record[c.key.replace('Id', '')];
                        if (c.subType === 'File') {
                            return (
                                <img
                                    src={prop?.location}
                                    style={{ width: '5rem', height: '5rem' }}
                                />
                            );
                        } else {
                            return prop?.name || prop?.userName || prop?.title;
                        }
                    };
                    break;
                case 'multiselect':
                    render = (text, record) => {
                        return record[c.key]
                            ?.map(prop => prop?.name || prop?.userName || prop?.title)
                            .join(', ');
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
                                    <Dropdown.Item onClick={() => editFunc(record['id'])}>
                    Edit
                                    </Dropdown.Item>
                                    <Popconfirm
                                        title='Are you sure to delete?'
                                        content='This action cannot be undone. '
                                        onConfirm={() => deleteFunc(record['id'])}
                                    >
                                        <Dropdown.Item>Delete</Dropdown.Item>
                                    </Popconfirm>
                                </Dropdown.Menu>
                            }
                        >
                            <IconMore />
                        </Dropdown>
                    );
                },
            });
            useTableListStore.setState((state) => {
                state.columns = newColumns;
            });
        }
        getPageWrapped();
    }, [fieldConfigs]);

    return (
        <Space vertical align='start' style={{ width: '100%' }}>
            <div className='flex-left-right-container'>
                <div className='flex-left-right-left-container'>
                    <Button theme='solid' type='primary' onClick={createFunc}>
            Create New
                    </Button>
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
                columns={useTableListStore(state => state.columns)}
                dataSource={useTableListStore(state => state.data)}
                pagination={{
                    currentPage: useTableListStore(state => state.currentPage),
                    pageSize,
                    total: useTableListStore(state => state.total),
                    onPageChange: handlePageChange,
                }}
                empty={'No Data'}
                loading={useTableListStore(state => state.loading)}
            />
        </Space>
    );
};

export default TableList;
