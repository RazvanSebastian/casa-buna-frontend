import { inject, Injectable } from '@angular/core';
import { Action, createSelector, State, StateContext } from '@ngxs/store';
import { TeamsManagementStateModel } from './teams-management.model';
import { TeamsManagementStateAction } from './teams-management.action';
import { TeamManagementClientService } from '../api/team-management-client.service';
import { tap } from 'rxjs';
import { UserStateAction } from '../../user/state/user.action';
import { RoleName } from '../../global/model/user.model';
import { TeamStructureModel } from '../../global/model/team.model';
import { ToastNotifier } from '../../global/toast-notifier/toast-notififer';

const defaults: TeamsManagementStateModel = {
  assignedTeams: null,
  teamStructure: null,
  unassignedChildren: null,
  unassignedVolunteers: null,
};

@State({
  name: 'teamsManagementState',
  defaults,
})
@Injectable()
export class TeamsManagementState {
  private readonly teamsManagementClientService = inject(TeamManagementClientService);
  private readonly toastNotifier = inject(ToastNotifier);

  static getAssignedTeams = createSelector(
    [TeamsManagementState],
    (state: TeamsManagementStateModel) => state.assignedTeams,
  );

  static getTeamStructure = createSelector(
    [TeamsManagementState],
    (state: TeamsManagementStateModel) => state.teamStructure,
  );

  static getUnassignedChildren = createSelector(
    [TeamsManagementState],
    (state: TeamsManagementStateModel) => state.unassignedChildren,
  );

  static getUnassignedVolunteers = createSelector(
    [TeamsManagementState],
    (state: TeamsManagementStateModel) => state.unassignedVolunteers,
  );

  @Action(TeamsManagementStateAction.GetAssignedTeams)
  getAssignedTeams(ctx: StateContext<TeamsManagementStateModel>) {
    const assignedTeams = ctx.getState().assignedTeams;
    if (assignedTeams) {
      ctx.patchState({ assignedTeams: [...assignedTeams] });
      return assignedTeams;
    } else {
      return this.teamsManagementClientService.getAssignedTeams().pipe(
        tap((assignedTeams) => {
          ctx.patchState({ assignedTeams: assignedTeams });
        }),
      );
    }
  }

  @Action(TeamsManagementStateAction.GetTeamStructure)
  getTeamStructure(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.GetTeamStructure,
  ) {
    const teamStructure = ctx.getState().teamStructure;
    if (teamStructure?.id === action.teamId) {
      ctx.patchState({
        teamStructure: { ...teamStructure },
        unassignedChildren: null,
        unassignedVolunteers: null,
      });
      return teamStructure;
    } else {
      return this.teamsManagementClientService.getTeamStructure(action.teamId).pipe(
        tap((teamStructure) => {
          ctx.patchState({ teamStructure });
        }),
      );
    }
  }

  @Action(TeamsManagementStateAction.FindUnassignedUsers)
  findUnassignedUsers(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.FindUnassignedUsers,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    return this.teamsManagementClientService
      .findUnassignedUsers(teamId, action.search, action.role, action.page)
      .pipe(
        tap((unassignedUsers) => {
          switch (action.role) {
            case RoleName.ROLE_VOLUNTEER:
              ctx.patchState({ unassignedVolunteers: unassignedUsers });
              break;
            case RoleName.ROLE_CHILD:
              ctx.patchState({ unassignedChildren: unassignedUsers });
              break;
          }
        }),
      );
  }

  @Action(TeamsManagementStateAction.AssignVolunteerToTeam)
  assignVolunteer(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.AssignVolunteerToTeam,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    const userId = action.userDetails.id;
    return this.teamsManagementClientService.assignMember(teamId, userId).pipe(
      tap(() => {
        const updatedTeamStructure = {
          ...ctx.getState().teamStructure,
          volunteers: [
            ...(ctx.getState().teamStructure?.volunteers || []),
            {
              ...action.userDetails,
              assignedChildren: [],
            },
          ],
        } as TeamStructureModel;
        ctx.patchState({ teamStructure: updatedTeamStructure });
        this.toastNotifier.success('Voluntarul a fost adaugat in echipa.');
      }),
    );
  }

  @Action(TeamsManagementStateAction.AssignChildToTeam)
  assignChildToTeam(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.AssignChildToTeam,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    return this.teamsManagementClientService
      .assignMember(teamId, action.child.id)
      .pipe(
        tap(() => {
          const teamStructure = ctx.getState().teamStructure;
          if (!teamStructure) {
            return;
          }

          ctx.patchState({
            teamStructure: {
              ...teamStructure,
              unassignedChildren: [
                ...teamStructure.unassignedChildren.filter((child) => child.id !== action.child.id),
                action.child,
              ],
            },
          });
          this.toastNotifier.success('Copilul a fost adaugat in echipa.');
        }),
      );
  }

  @Action(TeamsManagementStateAction.RemoveVolunteer)
  removeVolunteer(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.RemoveVolunteer,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    const userId = action.userId;

    return this.teamsManagementClientService.removeMember(teamId, userId).pipe(
      tap(() => {
        const teamStructure = ctx.getState().teamStructure;
        if (!teamStructure) {
          return;
        }

        const removedVolunteer = teamStructure.volunteers.find(
          (volunteer) => volunteer.id === userId,
        );
        const updatedTeamStructure = {
          ...teamStructure,
          volunteers: teamStructure.volunteers.filter((volunteer) => volunteer.id !== userId),
          unassignedChildren: removedVolunteer
            ? [
                ...teamStructure.unassignedChildren.filter(
                  (child) =>
                    !removedVolunteer.assignedChildren.some(
                      (assignedChild) => assignedChild.id === child.id,
                    ),
                ),
                ...removedVolunteer.assignedChildren,
              ]
            : teamStructure.unassignedChildren,
        } as TeamStructureModel;
        ctx.patchState({ teamStructure: updatedTeamStructure });
        this.toastNotifier.success('Voluntarul a fost eliminat din echipa.');
      }),
    );
  }

  @Action(TeamsManagementStateAction.RemoveChildFromTeam)
  removeChildFromTeam(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.RemoveChildFromTeam,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    return this.teamsManagementClientService.removeMember(teamId, action.childId).pipe(
      tap(() => {
        const teamStructure = ctx.getState().teamStructure;
        if (!teamStructure) {
          return;
        }

        ctx.patchState({
          teamStructure: {
            ...teamStructure,
            unassignedChildren: teamStructure.unassignedChildren.filter(
              (child) => child.id !== action.childId,
            ),
          },
        });
        this.toastNotifier.success('Copilul a fost eliminat din echipa.');
      }),
    );
  }

  @Action(TeamsManagementStateAction.AssignChildToVolunteer)
  assignChildToVolunteer(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.AssignChildToVolunteer,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    return this.teamsManagementClientService
      .assignChildToVolunteer(teamId, action.volunteerId, action.child.id)
      .pipe(
        tap(() => {
          const teamStructure = ctx.getState().teamStructure;
          if (!teamStructure) {
            return;
          }

          const updatedTeamStructure = {
            ...teamStructure,
            volunteers: [
              ...teamStructure.volunteers.map((volunteer) => {
                if (volunteer.id === action.volunteerId) {
                  return {
                    ...volunteer,
                    assignedChildren: [...volunteer.assignedChildren, action.child],
                  };
                } else {
                  return volunteer;
                }
              }),
            ],
            unassignedChildren: teamStructure.unassignedChildren.filter(
              (child) => child.id !== action.child.id,
            ),
          } as TeamStructureModel;
          ctx.patchState({ teamStructure: updatedTeamStructure });
          this.toastNotifier.success('Copilul a fost asignat voluntarului.');
        }),
      );
  }

  @Action(TeamsManagementStateAction.RemoveChildFromVolunteer)
  removeChildFromVolunteer(
    ctx: StateContext<TeamsManagementStateModel>,
    action: TeamsManagementStateAction.RemoveChildFromVolunteer,
  ) {
    const teamId = ctx.getState().teamStructure?.id as number;
    return this.teamsManagementClientService
      .removeChildFromVolunteer(teamId, action.volunteerId, action.childId)
      .pipe(
        tap(() => {
          const teamStructure = ctx.getState().teamStructure;
          const child = teamStructure?.volunteers
            .find((volunteer) => volunteer.id === action.volunteerId)
            ?.assignedChildren.find((assignedChild) => assignedChild.id === action.childId);
          if (!teamStructure) {
            return;
          }

          const updatedTeamStructure = {
            ...teamStructure,
            volunteers: [
              ...teamStructure.volunteers.map((volunteer) => {
                if (volunteer.id === action.volunteerId) {
                  return {
                    ...volunteer,
                    assignedChildren: volunteer.assignedChildren.filter(
                      (child) => child.id !== action.childId,
                    ),
                  };
                } else {
                  return volunteer;
                }
              }),
            ],
            unassignedChildren: child
              ? [
                  ...teamStructure.unassignedChildren.filter(
                    (unassignedChild) => unassignedChild.id !== child.id,
                  ),
                  child,
                ]
              : teamStructure.unassignedChildren,
          } as TeamStructureModel;
          ctx.patchState({ teamStructure: updatedTeamStructure });
          this.toastNotifier.success('Copilul a fost eliminat de la voluntar.');
        }),
      );
  }

  @Action(UserStateAction.LogoutUser)
  logoutUser(ctx: StateContext<TeamsManagementStateModel>) {
    ctx.setState(defaults);
  }
}
