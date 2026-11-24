import { UserDetailsModel, UserWithAssignedChildren } from "./user.model";

export interface TeamModel {
    id: number;
    name: string;
}

export interface TeamStructureModel {
    id: number;
    managers: UserDetailsModel[];
    volunteers: UserWithAssignedChildren[];
    unassignedChildren: UserDetailsModel[];
}