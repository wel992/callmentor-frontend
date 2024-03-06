import { $createGet } from '@/api/config';
import { Service } from '@/models/service';

export const getServices = $createGet<undefined, Service[]>('/service');