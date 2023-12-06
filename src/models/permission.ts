export interface Permission {
  id: number;
  userRoleId: number;
  entity: string;
  canCreate: boolean;
  canUpdate: boolean;
  canRead: boolean;
  canDelete: boolean;
}