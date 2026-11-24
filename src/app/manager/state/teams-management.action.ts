import { RoleName, UserDetailsModel } from '../../global/model/user.model';

const STATE = '[TeamsManagementState]';

export namespace TeamsManagementStateAction {
  export class GetAssignedTeams {
    static readonly type = `${STATE} Get Assigned Teams`;
  }

  export class GetTeamStructure {
    static readonly type = `${STATE} Get Team Structure`;

    public constructor(public teamId: number) {}
  }

  export class FindUnassignedUsers {
    static readonly type = `${STATE} Find Unassigned Users`;

    public constructor(
      public search: string,
      public role: RoleName.ROLE_CHILD | RoleName.ROLE_VOLUNTEER,
      public page: number = 0,
    ) {}
  }

  export class AssignVolunteerToTeam {
    static readonly type = `${STATE} Assign Volunteer`;

    public constructor(public userDetails: UserDetailsModel) {}
  }

  export class AssignChildToTeam {
    static readonly type = `${STATE} Assign Child To Team`;

    public constructor(public child: UserDetailsModel) {}
  }

  export class RemoveVolunteer {
    static readonly type = `${STATE} Remove Volunteer`;

    public constructor(public userId: number) {}
  }

  export class RemoveChildFromTeam {
    static readonly type = `${STATE} Remove Child From Team`;

    public constructor(public childId: number) {}
  }

  export class AssignChildToVolunteer {
    static readonly type = `${STATE} Assign Child To Volunteer`;

    public constructor(
      public volunteerId: number,
      public child: UserDetailsModel,
    ) {}
  }

  export class RemoveChildFromVolunteer {
    static readonly type = `${STATE} Remove Child From Volunteer`;

    public constructor(
      public volunteerId: number,
      public childId: number,
    ) {}
  }
}
