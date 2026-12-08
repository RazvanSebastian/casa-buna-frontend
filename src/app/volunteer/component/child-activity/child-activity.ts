import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import { HistoryCalendar } from './history-calendar/history-calendar';
import {
  HistoryCalendarFilters,
  HistoryCalendarFiltersChange,
} from './history-calendar-filters/history-calendar-filters';
import { VolunteerChildActivityActions } from '../../state/volunteer-child-activity/volunteer-child-activity.action';
import { VolunteerChildActivityState } from '../../state/volunteer-child-activity/volunteer-child-activity.state';

@Component({
  imports: [HistoryCalendar, HistoryCalendarFilters],
  selector: 'app-child-activity',
  templateUrl: './child-activity.html',
})
export class ChildActivity implements OnInit {
  private readonly store = inject(Store);

  protected readonly assignedChildren = this.store.selectSignal(
    VolunteerChildActivityState.assignedChildren,
  );
  protected readonly childActivityHistory = this.store.selectSignal(
    VolunteerChildActivityState.childActivityHistory,
  );

  protected selectedMonth = new Date().getMonth() + 1;
  protected selectedYear = new Date().getFullYear();

  ngOnInit(): void {
    this.store.dispatch(new VolunteerChildActivityActions.GetAssignedChildren());
  }

  protected onFiltersChange(filters: HistoryCalendarFiltersChange): void {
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
}
