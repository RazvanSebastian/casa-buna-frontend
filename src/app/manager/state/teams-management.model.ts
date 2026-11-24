import { PageModel } from '../../global/model/page.model';
import { TeamModel, TeamStructureModel } from '../../global/model/team.model';
import { UserDetailsModel } from '../../global/model/user.model';

export interface TeamsManagementStateModel {
  assignedTeams: TeamModel[] | null;
  teamStructure: TeamStructureModel | null;
  unassignedChildren: PageModel<UserDetailsModel> | null;
  unassignedVolunteers: PageModel<UserDetailsModel> | null;
}
