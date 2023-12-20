import { User } from '@/models/user';
import { JobTitle } from '@/models/jobTitle';
import { Location } from '@/models/location';
import { Field } from '@/models/field';
import { Company } from '@/models/company';

export interface Mentor {
  id: number;
  userId: number;
  user?: User;
  jobTitle?: JobTitle;
  jobTitleId?: number;
  location?: Location;
  locationId?: number;
  field?: Field;
  fieldId?: number;
  company?: Company;
  companyId?: number;
  entryDate: Date;
}