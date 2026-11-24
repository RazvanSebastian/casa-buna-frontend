import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Store } from '@ngxs/store';
import { RoleName, UserDetailsModel } from '../../../../global/model/user.model';
import { TeamsManagementStateAction } from '../../../state/teams-management.action';
import { TeamsManagementState } from '../../../state/teams-management.state';

interface SearchUnassignedUserDialogData {
  role: RoleName.ROLE_CHILD | RoleName.ROLE_VOLUNTEER;
  useTeamPool: boolean;
}

@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
  ],
  selector: 'app-search-unassigned-user-dialog',
  templateUrl: './search-unassigned-user-dialog.html',
})
export class SearchUnassignedUserDialog implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(Store);
  private readonly dialogRef = inject<
    MatDialogRef<SearchUnassignedUserDialog, UserDetailsModel | undefined>
  >(MatDialogRef);
  protected readonly data = inject<SearchUnassignedUserDialogData>(MAT_DIALOG_DATA);

  private readonly unassignedChildren = this.store.selectSignal(
    TeamsManagementState.getUnassignedChildren,
  );
  private readonly unassignedVolunteers = this.store.selectSignal(
    TeamsManagementState.getUnassignedVolunteers,
  );
  private readonly teamStructure = this.store.selectSignal(TeamsManagementState.getTeamStructure);

  protected readonly searchResults = computed(() =>
    this.data.role === RoleName.ROLE_CHILD
      ? this.unassignedChildren()
      : this.unassignedVolunteers(),
  );
  protected readonly users = computed(() =>
    this.data.useTeamPool
      ? (this.teamStructure()?.unassignedChildren ?? [])
      : (this.searchResults()?.content ?? []),
  );
  protected readonly searching = signal(false);
  protected readonly searched = signal(false);
  protected readonly form = this.formBuilder.group({
    search: [''],
  });

  ngOnInit(): void {
    if (this.data.useTeamPool) {
      this.searched.set(true);
    } else {
      this.searchUsers();
    }
  }

  protected searchUsers(page = 0): void {
    this.searching.set(true);
    this.searched.set(false);

    this.store
      .dispatch(
        new TeamsManagementStateAction.FindUnassignedUsers(
          this.form.controls.search.value?.trim() ?? '',
          this.data.role,
          page,
        ),
      )
      .subscribe({
        next: () => {
          this.searched.set(true);
          this.searching.set(false);
        },
        error: () => {
          this.searching.set(false);
        },
      });
  }

  protected onPageChange(event: PageEvent): void {
    this.searchUsers(event.pageIndex);
  }

  protected selectUser(user: UserDetailsModel): void {
    this.dialogRef.close(user);
  }
}
