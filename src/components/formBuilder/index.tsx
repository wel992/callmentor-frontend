import { FC, useRef, useEffect, ReactNode, useState, useMemo } from 'react';
import { Form, Button, Typography, useFormState } from '@douyinfe/semi-ui';
import FieldConfig, { ICustomSelectConfig, IEntityCheckboxConfig, IEntitySelectConfig, IFileConfig, IInputNumberConfig, IRangeConfig, ITimePickerConfig } from '@/models/formBuilder';
import { EntitySelect } from '@/components/formBuilder/entitySelect';
import { IconUpload } from '@douyinfe/semi-icons';
import Cookies from 'js-cookie';
import { EntityCheckbox } from '@/components/formBuilder/entityCheckbox';
import { getPrivateFile } from '@/api/models/file';

/* PropTypes */
interface IFormBuilder {
  fieldConfigs: Array<FieldConfig>;
  initEntity: any;
  handleSubmit?: (values: any) => void;
  onChange?: (values: any) => void;
  validateFields?: (values: any) => any;
  saving?: boolean;
  disabled?: boolean;
  preSaveErrorMessage?: string;
  saveButtonText?: string;
  saveButtonAlign?: 'left' | 'right' | 'center';
  labelPosition?: 'top' | 'left' | 'inset';
  showOptional?: boolean;
}

const FormBuilder: FC<IFormBuilder> = ({
    fieldConfigs,
    initEntity,
    handleSubmit,
    onChange,
    validateFields,
    saving = false,
    disabled = false,
    preSaveErrorMessage = '',
    saveButtonText = 'Save',
    saveButtonAlign = 'left',
    labelPosition = 'top',
    showOptional = true,
}) => {
    const api = useRef<any>();

    const { Text } = Typography;

    const [ fields, setFields ] = useState<ReactNode>([]);
    const [ dateTimeFields, setDateTimeFields ] = useState<string[]>([]);
    const [ m2mFields, setM2mFields ] = useState<string[]>([]);
    const [ m2oneFields, setM2oneFields ] = useState<string[]>([]);
    const [ multiFileFields, setMultiFileFields ] = useState<string[]>([]);
    const [ singleFileFields, setSingleFileFields ] = useState<string[]>([]);
    const [ uploading, setUploading ] = useState<boolean>(false);
    const [ isValid, setIsValid ] = useState<boolean>(false);
    const [ currentValues, setCurrentValues ] = useState<any>({});

    const fileUploadHeaders = {
        Authorization: `Bearer ${Cookies.get('token')}`,
    };

    const handleFilePreview = (file, isPrivate) => {
        if (isPrivate) {
            getPrivateFile(file.response?.id || file.id)().send().then((blob) => {
                const fileUrl = window.URL.createObjectURL(blob);
                window.open(fileUrl, '_blank');
            });
        } else {
            window.open(file.url || `${import.meta.env.VITE_APP_BASE_API}/file/azure/${file.response?.id}`, '_blank');
        }
    };

    const beforeUpload = (object) => {
        setUploading(true);
        return true;
    };

    const afterUpload = (object) => {
        setUploading(false);
        return {};
    };

    const onRemove = (object) => {
        setUploading(false);
    };

    const generateFieldLists = (fieldConfigs) => {
        const dateFields = fieldConfigs
            .filter(c =>
                c.type === 'input' && c.subType === 'datetime-local' ||
            c.type === 'timepicker' ||
            c.type === 'datepicker')
            .map(c => c.key);
        const mToMFields = fieldConfigs
            .filter(c => [ 'multiselect', 'checkbox' ].includes(c.type) && c.subType !== 'File')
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
        return {
            dateFields,
            mToMFields,
            mToOneFields,
            fMultiFields,
            fSingleFields,
        };
    };

    useEffect(() => {
        // console.log('initEntity changed', initEntity);
        const {
            dateFields,
            mToMFields,
            fMultiFields,
            fSingleFields,
        } = generateFieldLists(fieldConfigs);
        const newInitEntity = { ...initEntity };
        for (const field of dateFields) {
            if (newInitEntity[field]) newInitEntity[field] = new Date(newInitEntity[field]);
        }
        for (const field of mToMFields) {
            if (!newInitEntity[field]) continue;
            newInitEntity[field] = newInitEntity[field].map(e =>
                (typeof e === 'number' ? e : e.id));
        }
        for (const field of fSingleFields) {
            if (!newInitEntity[field]) continue;
            const config = fieldConfigs.find(c => c.key === field) as IFileConfig;
            newInitEntity[field] = [{
                id: newInitEntity[field],
                url: `${import.meta.env.VITE_APP_BASE_API}/file/azure/${newInitEntity[field]}`,
                name: newInitEntity[field.replace('Id', '')]?.name,
                size: newInitEntity[field.replace('Id', '')]?.size,
                preview: !config.isPrivate,
            }];
        }
        for (const field of fMultiFields) {
            if (!newInitEntity[field]) continue;
            const config = fieldConfigs.find(c => c.key === field) as IFileConfig;
            newInitEntity[field] = newInitEntity[field].map(f => ({
                ...f,
                url: `${import.meta.env.VITE_APP_BASE_API}/file/azure/${f.id}`,
                preview: !config.isPrivate,
            }));
        }
        // console.log('initEntity after inited:', newInitEntity);
        api.current.setValues(newInitEntity, { isOverride: true });
        setCurrentValues(newInitEntity);
    }, [initEntity]);

    useEffect(() => {
        if (fieldConfigs) {
            // console.log('fieldConfigs changed', fieldConfigs, currentValues);
            const newFields: ReactNode[] = [];

            const {
                dateFields,
                mToMFields,
                mToOneFields,
                fMultiFields,
                fSingleFields,
            } = generateFieldLists(fieldConfigs);

            setDateTimeFields(dateFields);
            setM2mFields(mToMFields);
            setM2oneFields(mToOneFields);
            setMultiFileFields(fMultiFields);
            setSingleFileFields(fSingleFields);

            for (const c of fieldConfigs) {
                let field = <></>;
                if (c.condition && !c.condition(currentValues)) continue;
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
                            label={{ text: c.fieldName, optional: showOptional && !c.required, required: false }}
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
                            label={{ text: inputNumberConfig.fieldName, optional: showOptional && !inputNumberConfig.required, required: false }}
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
                            label={{ text: c.fieldName, optional: showOptional && !c.required, required: false }}
                            rules={rules}
                            disabled={c.disabled}
                            extraText={c.extraText}
                            maxCount={500}
                        />
                    );
                    break;
                case 'datepicker':
                    field = (
                        <Form.DatePicker
                            key={c.key}
                            type={c.subType as any}
                            field={c.key}
                            label={{ text: c.fieldName, optional: showOptional && !c.required, required: false }}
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
                            label={{ text: timePickerConfig.fieldName, optional: showOptional && !timePickerConfig.required, required: false }}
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
                case 'radio':
                    if (c.subType === 'File') {
                        const fileConfig = c as IFileConfig;
                        field = (
                            <Form.Upload
                                fileName='file'
                                key={fileConfig.key}
                                field={fileConfig.key}
                                headers={fileUploadHeaders}
                                accept={fileConfig.accept}
                                label={{ text: fileConfig.fieldName, optional: showOptional && !fileConfig.required, required: false }}
                                maxSize={fileConfig.maxSize}
                                disabled={fileConfig.disabled}
                                action={`${
                                    import.meta.env.VITE_APP_BASE_API
                                }/file/azure/upload${fileConfig.isPrivate ? '/true' : ''}`}
                                onPreviewClick={file => handleFilePreview(file, fileConfig.isPrivate)}
                                multiple={fileConfig.type === 'multiselect'}
                                limit={fileConfig.type === 'multiselect' ? undefined : 1}
                                beforeUpload={beforeUpload}
                                afterUpload={afterUpload}
                                onRemove={onRemove}
                                rules={rules}
                                extraText={fileConfig.extraText}
                            >
                                <br />
                                <Button
                                    icon={<IconUpload />}
                                    theme='light'
                                    className='no-bg-button'
                                    disabled={c.disabled}
                                    style={{ marginTop: '1rem' }}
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
                                valueField={selectConfig.valueField}
                                required={selectConfig.required}
                                disabled={selectConfig.disabled}
                                multiple={selectConfig.type == 'multiselect'}
                                extraFilter={selectConfig.extraFilter || {}}
                                extraText={selectConfig.extraText}
                                initEntity={initEntity}
                                max={selectConfig.max}
                                showOptional={showOptional}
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
                            direction={checkboxConfig.direction}
                            showOptional={showOptional}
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
                            noLabel
                        >
                            <label className='semi-form-field-label'>
                                <div className='semi-form-field-label-text'>{c.fieldName}</div>
                            </label>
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
                            label={{ text: rangeConfig.fieldName, optional: showOptional && !rangeConfig.required, required: false }}
                            marks={rangeConfig.marks}
                            tipFormatter={rangeConfig.tipFormatter}
                            step={rangeConfig.step}
                            extraText={rangeConfig.extraText}
                        />
                    );
                    break;
                case 'custom-radio':
                    const customRadioConfig = c as ICustomSelectConfig;
                    field = (
                        <Form.RadioGroup
                            key={customRadioConfig.key}
                            field={customRadioConfig.key}
                            label={{ text: customRadioConfig.fieldName, optional: showOptional && !customRadioConfig.required, required: false }}
                            rules={rules}
                            disabled={customRadioConfig.disabled}
                            extraText={customRadioConfig.extraText}
                            options={customRadioConfig.options}
                        />
                    );
                    break;
                case 'custom-select':
                    const customSelectConfig = c as ICustomSelectConfig;
                    field = (

                        <Form.Select
                            className='w-100'
                            key={customSelectConfig.key}
                            field={customSelectConfig.key}
                            label={{ text: customSelectConfig.fieldName, optional: showOptional && !customSelectConfig.required, required: false }}
                            rules={rules}
                            disabled={customSelectConfig.disabled}
                            extraText={customSelectConfig.extraText}
                            optionList={customSelectConfig.options}
                        />
                    );
                    break;

                case 'custom-checkbox':
                    const customCheckboxConfig = c as ICustomSelectConfig;
                    field = (

                        <Form.CheckboxGroup
                            key={customCheckboxConfig.key}
                            field={customCheckboxConfig.key}
                            direction={customCheckboxConfig.direction}
                            label={{ text: customCheckboxConfig.fieldName, optional: showOptional && !customCheckboxConfig.required, required: false }}
                            rules={rules}
                            disabled={customCheckboxConfig.disabled}
                            extraText={customCheckboxConfig.extraText}
                        >
                            {customCheckboxConfig.options.map(option => (
                                <Form.Checkbox
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </Form.Checkbox>
                            ))}
                        </Form.CheckboxGroup>
                    );
                    break;

                default:
                    field = <div>{c.fieldName}: default</div>;
                }

                newFields.push(field);
            }

            setFields(newFields);
        }
    }, [ fieldConfigs, currentValues ]);

    const preSave = (values) => {
        for (const field of m2mFields) {
            if (!values[field]) continue;
            values[field] = values[field].map(id => ({ id }));
        }
        for (const field of m2oneFields) {
            delete values[field.replace('Id', '')];
        }
        for (const field of multiFileFields) {
            if (!values[field]) continue;
            values[field] = values[field].map(v => ({ id: v.id || v?.response?.id }));
        }
        for (const field of singleFileFields) {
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
        // console.log('submitted: ', values);
    };

    const change = async (values) => {
        // console.log('changed: ', values, currentValues);
        setCurrentValues({ ...values });
        onChange ? onChange(values) : undefined;
    };

    // useEffect(() => {
    //     console.log('validateFields:', validateFields);
    // }, [validateFields]);

    return (
        <Form
            className='w-100 h-100'
            onSubmit={values => submit(values)}
            initValues={null}
            getFormApi={formApi => (api.current = formApi)}
            onValueChange={values => change(values)}
            validateFields={validateFields}
            labelPosition={labelPosition}
        >
            <div className='flex-vertical-space-between'>
                <div>
                    {fields}
                    <br />
                </div>
                <div className='w-100' style={{ textAlign: saveButtonAlign }}>
                    {handleSubmit ? (

                        <Button
                            htmlType='submit'
                            type='primary'
                            theme='solid'
                            loading={saving}
                            disabled={disabled || uploading}
                            style={{ marginTop: '20px' }}
                            size='large'
                            className='wide-button'
                        >
                            {saveButtonText}
                        </Button>


                    ) : undefined}
                    <br />
                    <Text type='danger'>{preSaveErrorMessage}</Text>
                </div>


            </div>

        </Form>
    );
};

export default FormBuilder;
