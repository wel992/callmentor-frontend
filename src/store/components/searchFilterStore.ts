/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { createSearchParams } from 'react-router-dom';
import moment from 'moment';

export interface FilterParams {
    serviceType?: number[];
    expertise?: number[];
    location?: number[];
    company?: string[];
    price?: number[];
}

export interface SearchBarParams {
    search: string;
    startDate?: Date;
    endDate?: Date;
}

export interface SearchFilterStore {
    filterParams: FilterParams;
    searchBarParams: SearchBarParams;
    filterVisible: boolean;
}

const useSearchFilterStore = create<SearchFilterStore>()(
    immer(
        devtools(set => ({
            searchBarParams: {
                search: '',
                startDate: moment().add(2, 'd').toDate(),
                endDate: moment().add(2, 'd').add(1, 'w').toDate(),
            },
            filterParams: {
                price: [ 0, 100 ],
            },
            filterVisible: false,
        })),
    ),
);

export default useSearchFilterStore;

export const getSearchBarParams = (urlSearchParams: URLSearchParams) => {
    const start = urlSearchParams.get('startDate');
    const end = urlSearchParams.get('endDate');
    return {
        search: urlSearchParams.get('search') || '',
        startDate: start ? moment(start).toDate() : undefined,
        endDate: end ? moment(end).toDate() : undefined,
    };
};

export const getFilterParams = (urlSearchParams: URLSearchParams) => {
    let price = urlSearchParams.getAll('price').map(v => parseInt(v));
    if (price.length === 0) {
        price = [ 0, 100 ];
    }
    return {
        serviceType: urlSearchParams.getAll('serviceType').map(v => parseInt(v)),
        expertise: urlSearchParams.getAll('expertise').map(v => parseInt(v)),
        location: urlSearchParams.getAll('location').map(v => parseInt(v)),
        company: urlSearchParams.getAll('company'),
        price,
    };
};

export const initParams = (urlSearchParams: URLSearchParams) => {
    useSearchFilterStore.setState((state) => {
        state.searchBarParams = getSearchBarParams(urlSearchParams);
        state.filterParams = getFilterParams(urlSearchParams);
    });
};

export const setUrlSearchParams = (
    navigate,
    urlSearchParams: URLSearchParams,
    newSearchBarParams?: SearchBarParams,
    newFilterParams?: FilterParams,
) => {
    console.log('setting UrlSearchParams', newSearchBarParams, newFilterParams);

    const currentSearchBarParams = getSearchBarParams(urlSearchParams);
    const currentFilterParams = getFilterParams(urlSearchParams);

    const finalSearchBarParams = newSearchBarParams || currentSearchBarParams;
    const finalFilterParams = newFilterParams || currentFilterParams;

    const start = finalSearchBarParams.startDate;
    const end = finalSearchBarParams.endDate;

    const searchParamsTemp = {
        search: finalSearchBarParams.search,
        startDate: start ? `${moment(start).format('YYYY-MM-DD')}` : '',
        endDate: end ? `${moment(end).format('YYYY-MM-DD')}` : '',
    };

    console.log('setted UrlSearchParams', newSearchBarParams, newFilterParams);

    navigate({
        pathname: '/search-result',
        search: `${createSearchParams({
            ...(searchParamsTemp as any),
            ...(finalFilterParams as any),
        })}`,
    });
};

export const filterVisibleChange = () => {
    useSearchFilterStore.setState((state) => {
        state.filterVisible = !state.filterVisible;
    });
};

// export const generateApiSearchParams = (urlSearchParams: URLSearchParams) => {
//     // search text
//     const retVal = {
//         search: urlSearchParams.get('search') || '',
//     };

//     // date range
//     const startDate = urlSearchParams.get('startDate');
//     const endDate = urlSearchParams.get('endDate');
//     if (startDate && endDate) {
//         const momentStartDate = moment(startDate);
//         const momentEndDate = moment(endDate);
//         const isoStartDate = momentStartDate.toISOString();
//         const isoEndDate = momentEndDate.add(1, 'd').toISOString();
//         retVal['filter.serviceForSearch.timeslotsAvailable.start'] = `$btw:${isoStartDate},${isoEndDate}`;
//         retVal['filter.service.timeslotsAvailable.start'] = `$btw:${isoStartDate},${isoEndDate}`;
//     } else {
//         retVal['filter.serviceForSearch.timeslotsAvailable.start'] = `$gte:${moment().add(2, 'd').startOf('day').toISOString()}`;
//         retVal['filter.service.timeslotsAvailable.start'] = `$gte:${moment().add(2, 'd').startOf('day').toISOString()}`;
//     }

//     // service type
//     const serviceType = urlSearchParams.getAll('serviceType');
//     retVal['filter.service.isAvailable'] = true;
//     retVal['filter.serviceForSearch.isAvailable'] = true;
//     if (serviceType.length > 0) {
//         retVal['filter.serviceForSearch.serviceTypeId'] =
//             `$in:${serviceType.join(',')}`;
//     }

//     // expertise
//     const expertise = urlSearchParams.getAll('expertise');
//     if (expertise.length > 0) {
//         retVal['filter.expertise.id'] =
//             `$in:${expertise.join(',')}`;
//     }

//     // location
//     const location = urlSearchParams.getAll('location');
//     if (location.length > 0) {
//         retVal['filter.locationId'] =
//             `$in:${location.join(',')}`;
//     }

//     // company
//     const company = urlSearchParams.getAll('company');
//     if (company.length > 0) {
//         retVal['filter.company'] =
//                 `$in:${company.join(',')}`;
//     }

//     // price
//     const price = urlSearchParams.getAll('price');
//     if (price.length > 0 && price.length === 2 && !isNaN(parseInt(price[0])) && !isNaN(parseInt(price[1]))) {
//         retVal['filter.serviceForSearch.price'] =
//             `$btw:${parseInt(price[0]) * 5},${parseInt(price[1]) * 5}`;
//     }

//     return retVal;
// };

export const generateApiSearchParams = (urlSearchParams: URLSearchParams) => {
    const retVal = {};

    // search text
    const searchText = urlSearchParams.get('search');
    if (searchText) {
        retVal['searchText'] = urlSearchParams.get('search');
    }

    // date range, must have
    const startDate = urlSearchParams.get('startDate');
    const endDate = urlSearchParams.get('endDate');
    if (startDate && endDate) {
        const momentStartDate = moment(startDate);
        const momentEndDate = moment(endDate);
        const isoStartDate = momentStartDate.toISOString();
        const isoEndDate = momentEndDate.add(1, 'd').toISOString();
        retVal['startTimeRange'] = [ isoStartDate, isoEndDate ];
    }

    // service type
    const serviceType = urlSearchParams.getAll('serviceType');
    if (serviceType.length > 0) {
        retVal['serviceTypeId'] = serviceType;
    }

    // expertise
    const expertise = urlSearchParams.getAll('expertise');
    if (expertise.length > 0) {
        retVal['expertiseId'] = expertise;
    }

    // location
    const location = urlSearchParams.getAll('location');
    if (location.length > 0) {
        retVal['locationId'] = location;
    }

    // price
    const price = urlSearchParams.getAll('price');
    if (price.length > 0 && price.length === 2 && !isNaN(parseInt(price[0])) && !isNaN(parseInt(price[1]))) {
        retVal['priceRange'] = [ parseInt(price[0]) * 5, parseInt(price[1]) * 5 ];
    }

    return retVal;
};
