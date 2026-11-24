import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TeamModel, TeamStructureModel } from '../../global/model/team.model';
import { PageModel } from '../../global/model/page.model';
import { RoleName, UserDetailsModel } from '../../global/model/user.model';

@Injectable({
  providedIn: 'root',
})
export class TeamManagementClientService {
  private readonly baseUrl = '/api/manager/team';

  private readonly http = inject(HttpClient);

  getAssignedTeams() {
    return this.http.get<TeamModel[]>(`${this.baseUrl}/assigned`);
  }

  getTeamStructure(teamId: number) {
    return this.http.get<TeamStructureModel>(`${this.baseUrl}/${teamId}/structure`);
  }

  findUnassignedUsers(
    teamId: number,
    search: string,
    role: RoleName.ROLE_CHILD | RoleName.ROLE_VOLUNTEER,
    page: number,
  ) {
    const params = new HttpParams()
      .set('search', search)
      .set('role', role)
      .set('page', page.toString());
    return this.http.get<PageModel<UserDetailsModel>>(
      `${this.baseUrl}/${teamId}/users/unassigned`,
      { params },
    );
  }

  assignMember(teamId: number, userId: number) {
    return this.http.put(`${this.baseUrl}/${teamId}/member/${userId}`, null);
  }

  removeMember(teamId: number, userId: number) {
    return this.http.delete(`${this.baseUrl}/${teamId}/member/${userId}`);
  }

  assignChildToVolunteer(teamId: number, volunteerId: number, childId: number) {
    return this.http.put(
      `${this.baseUrl}/${teamId}/volunteer/${volunteerId}/child/${childId}`,
      null,
    );
  }

  removeChildFromVolunteer(teamId: number, volunteerId: number, childId: number) {
    return this.http.delete(`${this.baseUrl}/${teamId}/volunteer/${volunteerId}/child/${childId}`);
  }
}
