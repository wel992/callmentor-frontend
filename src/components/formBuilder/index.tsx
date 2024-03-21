import { FC, useRef, useEffect, ReactNode } from 'react';
import { Form, Button, Typography } from '@douyinfe/semi-ui';
import FieldConfig, { IEntityCheckboxConfig, IEntitySelectConfig, IFileConfig, IInputNumberConfig, IRangeConfig, ITimePickerConfig } from '@/models/formBuilder';
import { EntitySelect } from '@/components/formBuilder/entitySelect';
import { IconUpload } from '@douyinfe/semi-icons';
import Cookies from 'js-cookie';
import useFormBuilderStore from '@/store/components/formBuilderStore';
import { EntityCheckbox } from '@/components/formBuilder/entityCheckbox';

/* PropTypes */
interface IFormBuilder {
  fieldConfigs: Array<FieldConfig>;
  initEntity: any;
  handleSubmit?: (values: any) => void;
  onChange?: (values: any) => void;
  saving: boolean;
  preSaveErrorMessage?: string;
  saveButtonText?: string;
}

const FormBuilder: FC<IFormBuilder> = ({
    fieldConfigs,
    initEntity,
    handleSubmit,
    onChange,
    saving = false,
    preSaveErrorMessage = '',
    saveButtonText = 'Save',
}) => {
    const api = useRef<any>();

    const { Text } = Typography;

    const { fields, uploading } = useFormBuilderStore();

    const fileUploadHeaders = {
        Authorization: `Bearer ${Cookies.get('token')}`,
    };

    const handleFilePreview = (file) => {
        console.log(file);
        window.open(file.url || `${import.meta.env.VITE_APP_BASE_API}/file/azure/${file.response?.data?.id}`, '_blank');
    };

    const setUploading = (ifUploading) => {
        useFormBuilderStore.setState((state) => {
            state.uploading = ifUploading;
        });
    };

    const beforeUpload = (object) => {
        setUploading(true);
        return true;
    };

    const afterUpload = (object) => {
        setUploading(false);
        return {};
    };

    useEffect(() => {
        if (fieldConfigs) {
            console.log('fieldConfigs changed', fieldConfigs);
            const newFields: ReactNode[] = [];
            const dateFields = fieldConfigs
                .filter(c =>
                    c.type === 'input' && c.subType === 'datetime-local' ||
                    c.type === 'timepicker' ||
                    c.type === 'datepicker')
                .map(c => c.key);
            const mToMFields = fieldConfigs
                .filter(c => c.type === 'multiselect' && c.subType !== 'File')
                .map(c => c.key);
            const mToOneFields = fieldConfigs
                .filter(c => c.type === 'select' && c.subType !== 'File')
                .map(c => c.key);
            const fMultiFields = fieldConfigs
                .filter(c => c.type === 'multiselect' && c.subType === 'File')
                .map(c => c.key);
            const fSingleFields = fieldConfigs
                .filter(c => c.type === 'select' && c.subType === 'File')
                .map(c => c.key);

            for (const c of fieldConfigs) {
                let field = <></>;
                const rules = [
                    { required: c.required, message: 'Required!' },
                    ...(c.extraRules || []),
                ];
                switch (c.type) {
                case 'input':
                    field = (
                        <Form.Input
                            key={c.key}
                            type={c.subType}
                            field={c.key}
                            label={c.fieldName}
                            rules={rules}
                            disabled={c.disabled}
                            extraText={c.extraText}
                        />
                    );
                    break;
                case 'inputnumber':
                    const inputNumberConfig = c as IInputNumberConfig;
                    field = (
                        <Form.InputNumber
                            key={inputNumberConfig.key}
                            field={inputNumberConfig.key}
                            label={inputNumberConfig.fieldName}
                            rules={rules}
                            disabled={inputNumberConfig.disabled}
                            min={inputNumberConfig.min}
                            max={inputNumberConfig.max}
                            step={inputNumberConfig.step}
                            precision={inputNumberConfig.precision}
                            extraText={inputNumberConfig.extraText}
                            className='w-100'
                        />
                    );
                    break;
                case 'textarea':
                    field = (
                        <Form.TextArea
                            key={c.key}
                            autosize
                            rows={3}
                            field={c.key}
                            label={c.fieldName}
                            rules={rules}
                            disabled={c.disabled}
                            extraText={c.extraText}
                        />
                    );
                    break;
                case 'datepicker':
                    field = (
                        <Form.DatePicker
                            key={c.key}
                            type={c.subType as any}
                            field={c.key}
                            label={c.fieldName}
                            rules={rules}
                            disabled={c.disabled}
                            className='w-100'
                            extraText={c.extraText}
                        />
                    );
                    break;
                case 'timepicker':
                    const timePickerConfig = c as ITimePickerConfig;
                    field = (
                        <Form.TimePicker
                            format={'HH:mm'}
                            key={timePickerConfig.key}
                            field={timePickerConfig.key}
                            label={timePickerConfig.fieldName}
                            rules={rules}
                            disabled={timePickerConfig.disabled}
                            className='w-100'
                            hourStep={timePickerConfig.hourStep}
                            minuteStep={timePickerConfig.minuteStep}
                            secondStep={timePickerConfig.secondStep}
                            extraText={timePickerConfig.extraText}
                        />
                    );
                    break;
                case 'select':
                case 'multiselect':
                case 'autocomplete':
                    if (c.subType === 'File') {
                        const fileConfig = c as IFileConfig;
                        field = (
                            <Form.Upload
                                fileName='file'
                                key={fileConfig.key}
                                field={fileConfig.key}
                                headers={fileUploadHeaders}
                                // accept='application/pdf,.png,.jpeg,.jpg'
                                accept={fileConfig.accept}
                                label={fileConfig.fieldName}
                                // maxSize={5120}
                                disabled={fileConfig.disabled}
                                action={`${
                                    import.meta.env.VITE_APP_BASE_API
                                }/file/azure/upload`}
                                onPreviewClick={handleFilePreview}
                                multiple={fileConfig.type === 'multiselect'}
                                limit={fileConfig.type === 'multiselect' ? undefined : 1}
                                beforeUpload={beforeUpload}
                                afterUpload={afterUpload}
                                rules={rules}
                                extraText={fileConfig.extraText}
                            >
                                <Button
                                    icon={<IconUpload />}
                                    theme='light'
                                    disabled={c.disabled}
                                >
                    Upload
                                </Button>
                            </Form.Upload>
                        );
                    } else {
                        const selectConfig = c as IEntitySelectConfig;
                        field = (
                            <EntitySelect
                                key={selectConfig.key}
                                field={selectConfig.key}
                                type={selectConfig.type}
                                subType={selectConfig.subType}
                                fieldName={selectConfig.fieldName}
                                required={selectConfig.required}
                                disabled={selectConfig.disabled}
                                multiple={selectConfig.type == 'multiselect'}
                                extraFilter={selectConfig.extraFilter || {}}
                                extraText={selectConfig.extraText}
                            />
                        );
                    }
                    break;
                case 'checkbox':
                    const checkboxConfig = c as IEntityCheckboxConfig;
                    field = (
                        <EntityCheckbox
                            key={checkboxConfig.key}
                            field={checkboxConfig.key}
                            type={checkboxConfig.type}
                            subType={checkboxConfig.subType}
                            fieldName={checkboxConfig.fieldName}
                            required={checkboxConfig.required}
                            disabled={checkboxConfig.disabled}
                            extraFilter={checkboxConfig.extraFilter || {}}
                            extraText={checkboxConfig.extraText}
                        />
                    );
                    break;
                case 'boolcheckbox':
                    field = (
                        <Form.Checkbox
                            key={c.key}
                            field={c.key}
                            rules={rules}
                            disabled={c.disabled}
                            extraText={c.extraText}
                        >
                            {c.fieldName}
                        </Form.Checkbox>
                    );
                    break;
                case 'range':
                    const rangeConfig = c as IRangeConfig;
                    field = (
                        <Form.Slider
                            key={rangeConfig.key}
                            field={rangeConfig.key}
                            range
                            label={rangeConfig.fieldName}
                            marks={rangeConfig.marks}
                            tipFormatter={rangeConfig.tipFormatter}
                            step={rangeConfig.step}
                            extraText={rangeConfig.extraText}
                        />
                    );
                    break;
                default:
                    field = <div>{c.fieldName}: default</div>;
                }
                newFields.push(field);
            }
            // setFields(newFields);
            useFormBuilderStore.setState((state) => {
                state.dateTimeFields = dateFields;
                state.m2mFields = mToMFields;
                state.m2oneFields = mToOneFields;
                state.multiFileFields = fMultiFields;
                state.singleFileFields = fSingleFields;
                state.fields = newFields;
            });
        }
    }, [fieldConfigs]);

    useEffect(() => {
        initEntity = { ...initEntity };
        for (const field of useFormBuilderStore.getState().dateTimeFields) {
            if (initEntity[field]) initEntity[field] = new Date(initEntity[field]);
        }
        for (const field of useFormBuilderStore.getState().m2mFields) {
            if (!initEntity[field]) continue;
            initEntity[field] = initEntity[field].map(e =>
                (typeof e === 'number' ? e : e.id));
        }
        for (const field of useFormBuilderStore.getState().singleFileFields) {
            if (!initEntity[field]) continue;
            initEntity[field] = [{
                id: initEntity[field],
                url: `${import.meta.env.VITE_APP_BASE_API}/file/azure/${initEntity[field]}`,
                name: initEntity[field.replace('Id', '')]?.name,
                size: initEntity[field.replace('Id', '')]?.size,
                preview: true,
            }];
        }
        for (const field of useFormBuilderStore.getState().multiFileFields) {
            if (!initEntity[field]) continue;
            initEntity[field] = initEntity[field].map(f => ({
                ...f,
                url: `${import.meta.env.VITE_APP_BASE_API}/file/azure/${f.id}`,
                preview: true,
            }));
        }
        console.log(initEntity);
        api.current.setValues(initEntity, { isOverride: true });
    }, [initEntity]);

    const preSave = (values) => {
        // for (const field of useFormBuilderStore.getState().dateTimeFields) {
        //     if (!values[field]) continue;
        //     const dateValue = new Date(values[field]);
        //     if (dateValue.toString() !== 'Invalid Date') values[field] = dateValue.toISOString();
        // }
        for (const field of useFormBuilderStore.getState().m2mFields) {
            if (!values[field]) continue;
            values[field] = values[field].map(id => ({ id }));
        }
        for (const field of useFormBuilderStore.getState().m2oneFields) {
            delete values[field.replace('Id', '')];
        }
        for (const field of useFormBuilderStore.getState().multiFileFields) {
            if (!values[field]) continue;
            values[field] = values[field].map(v => ({ id: v.id || v?.response?.id }));
        }
        for (const field of useFormBuilderStore.getState().singleFileFields) {
            if (!values[field]) continue;
            const v = values[field][0];
            values[field] = v.id || v?.response?.id;
            delete values[field.replace('Id', '')];
        }
        return values;
    };

    const submit = async (values) => {
        values = preSave(values);
        handleSubmit ? handleSubmit(values) : undefined;
        console.log('submitted: ', values);
    };

    const change = async (values) => {
        console.log('changed: ', values);
        onChange ? onChange(values) : undefined;
    };

    return (
        <Form
            style={{ width: '100%' }}
            onSubmit={values => submit(values)}
            initValues={null}
            getFormApi={formApi => (api.current = formApi)}
            onValueChange={values => change(values)}

        >
            {fields}
            {handleSubmit ? (
                <Button
                    htmlType='submit'
                    type='primary'
                    loading={saving || uploading}
                >
                    {saveButtonText}
                </Button>
            ) : undefined}

            <br />
            <Text type='danger'>{preSaveErrorMessage}</Text>

        </Form>
    );
};

export default FormBuilder;
