/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { EmotionJSX } from '@emotion/react/types/jsx-namespace';

export interface FormBuilderStore {
  fields: EmotionJSX.Element[];
  dateTimeFields: string[];
  m2mFields: string[];
  m2oneFields: string[];
  multiFileFields: string[];
  singleFileFields: string[];
}

const useFormBuilderStore = create<FormBuilderStore>()(
    immer(
        devtools(set => ({
            fields: [],
            dateTimeFields: [],
            m2mFields: [],
            m2oneFields: [],
            multiFileFields: [],
            singleFileFields: [],
        })),
    ),
);

export default useFormBuilderStore;

export const getEntityDisplayName = (entityType, entity) => {
    switch (entityType) {
    case 'Location':
        return entity.city;
    case 'User':
        return `${entity.firstName} ${entity.lastName}`;
    case 'Service':
        return `${entity.serviceType?.name} - ${entity.duration}mins - $${entity.price}`;
    default:
        return entity.name;
    }
};
