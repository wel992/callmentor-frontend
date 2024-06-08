import { Banner } from '@douyinfe/semi-ui';

const ErrorMessage = ({ errorMessage }) => {
    return (
        <Banner
            type='danger'
            description={<div className='error-message-content'>{errorMessage}</div>}
            closeIcon={null}
            fullMode={false}
            className='bg-color-transparent error-message-banner w-100'
        />
    );
};

export default ErrorMessage;