import { Component, inject, OnInit, viewChild } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import { Store } from '@ngxs/store';
import { TeamsManagementStateAction } from '../../state/teams-management.action';
import { TeamsManagementState } from '../../state/teams-management.state';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RoleName, UserDetailsModel } from '../../../global/model/user.model';
import { MatDialog } from '@angular/material/dialog';
import { SearchUnassignedUserDialog } from './search-unassigned-user-dialog/search-unassigned-user-dialog';

@Component({
  imports: [
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
  ],
  selector: 'app-teams-management',
  styleUrl: './teams-management.scss',
  templateUrl: './teams-management.html',
})
export class TeamsManagement implements OnInit {
  private readonly store = inject(Store);
  private readonly dialog = inject(MatDialog);

  protected readonly assignedTeams = this.store.selectSignal(TeamsManagementState.getAssignedTeams);
  protected readonly teamStructure = this.store.selectSignal(TeamsManagementState.getTeamStructure);

  protected readonly unassignedChildren = this.store.selectSignal(
    TeamsManagementState.getUnassignedChildren,
  );
  protected readonly unassignedVolunteers = this.store.selectSignal(
    TeamsManagementState.getUnassignedVolunteers,
  );

  protected readonly matTeamSelect = viewChild(MatSelect);

  ngOnInit(): void {
    this.store.dispatch(new TeamsManagementStateAction.GetAssignedTeams());
  }

  onTeamSelectionChange(teamId: number) {
    this.store.dispatch(new TeamsManagementStateAction.GetTeamStructure(teamId));
  }

  onFindUnassignedUsers(
    search: string,
    role: RoleName.ROLE_CHILD | RoleName.ROLE_VOLUNTEER,
  ): void {
    this.store.dispatch(new TeamsManagementStateAction.FindUnassignedUsers(search, role));
  }

  onAssignChild(volunteerId: number): void {
    this.openUserSearchDialog(RoleName.ROLE_CHILD, volunteerId);
  }

  onRemoveChild(volunteerId: number, childId: number): void {
    this.store.dispatch(
      new TeamsManagementStateAction.RemoveChildFromVolunteer(volunteerId, childId),
    );
  }

  onRemoveChildFromTeam(childId: number): void {
    this.store.dispatch(new TeamsManagementStateAction.RemoveChildFromTeam(childId));
  }

  onAddVolunteer(): void {
    this.openUserSearchDialog(RoleName.ROLE_VOLUNTEER);
  }

  onAddChild(): void {
    this.openUserSearchDialog(RoleName.ROLE_CHILD);
  }

  onRemoveVolunteer(volunteerId: number): void {
    this.store.dispatch(new TeamsManagementStateAction.RemoveVolunteer(volunteerId));
  }

  private openUserSearchDialog(
    role: RoleName.ROLE_CHILD | RoleName.ROLE_VOLUNTEER,
    volunteerId?: number,
  ): void {
    this.dialog
      .open<
        SearchUnassignedUserDialog,
        {
          role: RoleName.ROLE_CHILD | RoleName.ROLE_VOLUNTEER;
          useTeamPool: boolean;
        },
        UserDetailsModel
      >(SearchUnassignedUserDialog, {
        width: 'min(560px, 95vw)',
        data: { role, useTeamPool: volunteerId !== undefined },
      })
      .afterClosed()
      .subscribe((user) => {
        if (!user) {
          return;
        }

        if (role === RoleName.ROLE_VOLUNTEER) {
          this.store.dispatch(new TeamsManagementStateAction.AssignVolunteerToTeam(user));
        } else if (volunteerId !== undefined) {
          this.store.dispatch(
            new TeamsManagementStateAction.AssignChildToVolunteer(volunteerId, user),
          );
        } else {
          this.store.dispatch(new TeamsManagementStateAction.AssignChildToTeam(user));
        }
      });
  }
}
