import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import {
  CreateChildActivityDialog,
  CreateChildActivityDialogData,
  CreateChildActivityDialogResult,
} from './create-child-activity-dialog/create-child-activity-dialog';
import { HistoryCalendar } from './history-calendar/history-calendar';
import {
  HistoryCalendarFilters,
  HistoryCalendarFiltersChange,
} from './history-calendar-filters/history-calendar-filters';
import { VolunteerChildActivityActions } from '../../state/volunteer-child-activity/volunteer-child-activity.action';
import { VolunteerChildActivityState } from '../../state/volunteer-child-activity/volunteer-child-activity.state';
import { VolunteerActivityTypeActions } from '../../state/volunteer-activity-type/volunteer-activity-type.action';
import { VolunteerActivityTypeState } from '../../state/volunteer-activity-type/volunteer-activity-type.state';

@Component({
  imports: [HistoryCalendar, HistoryCalendarFilters],
  selector: 'app-child-activity',
  templateUrl: './child-activity.html',
})
export class ChildActivity implements OnInit {
  private readonly store = inject(Store);
  private readonly dialog = inject(MatDialog);

  protected readonly assignedChildren = this.store.selectSignal(
    VolunteerChildActivityState.assignedChildren,
  );
  protected readonly childActivityHistory = this.store.selectSignal(
    VolunteerChildActivityState.childActivityHistory,
  );
  protected readonly availableActivities = this.store.selectSignal(
    VolunteerActivityTypeState.availableActivities,
  );

  protected selectedMonth = new Date().getMonth() + 1;
  protected selectedYear = new Date().getFullYear();
  protected selectedChildId: number | null = null;

  ngOnInit(): void {
    this.store.dispatch(new VolunteerChildActivityActions.GetAssignedChildren());
    this.store.dispatch(new VolunteerActivityTypeActions.GetAvailableActivityTypes());
  }

  protected onFiltersChange(filters: HistoryCalendarFiltersChange): void {
    this.selectedChildId = filters.childId;
    this.selectedMonth = filters.month;
    this.selectedYear = filters.year;

    this.store.dispatch(
      new VolunteerChildActivityActions.GetChildActivityHistory(
        filters.childId,
        filters.month,
        filters.year,
      ),
    );
  }

  protected onCreateActivity(completedAt: Date): void {
    const childId = this.selectedChildId;
    const availableActivities = this.availableActivities();
    if (childId === null || !availableActivities?.length) {
      return;
    }

    this.dialog
      .open<
        CreateChildActivityDialog,
        CreateChildActivityDialogData,
        CreateChildActivityDialogResult
      >(CreateChildActivityDialog, {
        data: { completedAt, availableActivities },
        width: 'min(480px, 95vw)',
      })
      .afterClosed()
      .subscribe((result) => {
        if (!result) {
          return;
        }

        this.store.dispatch(
          new VolunteerChildActivityActions.CreateChildActivity({
            childId,
            activityTypeId: result.activityTypeId,
            completedAt,
            notes: result.notes,
          }),
        );
      });
  }

  protected onCancelActivity(activityId: number): void {
    this.store.dispatch(new VolunteerChildActivityActions.CancelChildActivity(activityId, this.selectedChildId as number));
  }
}
