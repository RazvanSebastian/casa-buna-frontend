export interface UserDetailsModel {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

export interface UserWithAssignedChildren extends UserDetailsModel {
    assignedChildren: UserDetailsModel[]
}

export interface UserModel extends UserDetailsModel {
  roles: RoleModel[];
}

export interface RoleModel {
  name: RoleName;
}

export enum RoleName {
  ROLE_USER = 'ROLE_USER',
  ROLE_ADMIN = 'ROLE_ADMIN',
  ROLE_VOLUNTEER = 'ROLE_VOLUNTEER',
  ROLE_MANAGER = 'ROLE_MANAGER',
  ROLE_CHILD = 'ROLE_CHILD',
}
