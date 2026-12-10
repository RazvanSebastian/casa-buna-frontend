import { inject, Injectable } from '@angular/core';
import { Action, createSelector, State, StateContext } from '@ngxs/store';
import { VolunteerChildActivityStateModel } from './volunteer-child-activity.model';
import { VolunteerChildActivityActions } from './volunteer-child-activity.action';
import { VolunteerChildActivityService } from '../../api/volunteer-child-activity.service';
import { tap } from 'rxjs';
import { ToastNotifier } from '../../../global/toast-notifier/toast-notififer';

const defaults: VolunteerChildActivityStateModel = {
  assignedChildren: null,
  selectedChildId: null,
  selectedMonth: null,
  selectedYear: null,
  childActivityHistory: null,
};

@State({
  name: 'volunteerChildActivity',
  defaults,
})
@Injectable()
export class VolunteerChildActivityState {
  private readonly volunteerChildActivityService = inject(VolunteerChildActivityService);
  private readonly toastNotifier = inject(ToastNotifier);

  static assignedChildren = createSelector(
    [VolunteerChildActivityState],
    (state: VolunteerChildActivityStateModel) => state.assignedChildren,
  );

  static childActivityHistory = createSelector(
    [VolunteerChildActivityState],
    (state: VolunteerChildActivityStateModel) => state.childActivityHistory,
  );

  @Action(VolunteerChildActivityActions.GetAssignedChildren)
  getAssignedChildren(ctx: StateContext<VolunteerChildActivityStateModel>) {
    return this.volunteerChildActivityService.getAssignedChildren().pipe(
      tap((assignedChildren) => {
        ctx.patchState({ assignedChildren });
      }),
    );
  }

  @Action(VolunteerChildActivityActions.GetChildActivityHistory)
  getChildActivityHistory(
    ctx: StateContext<VolunteerChildActivityStateModel>,
    action: VolunteerChildActivityActions.GetChildActivityHistory,
  ) {
    return this.volunteerChildActivityService
      .getHistory(action.childId, action.month, action.year)
      .pipe(
        tap((childActivityHistory) => {
          ctx.patchState({
            childActivityHistory,
            selectedChildId: action.childId,
            selectedMonth: action.month,
            selectedYear: action.year,
          });
        }),
      );
  }

  @Action(VolunteerChildActivityActions.CreateChildActivity)
  createChildActivity(
    { getState, patchState }: StateContext<VolunteerChildActivityStateModel>,
    action: VolunteerChildActivityActions.CreateChildActivity,
  ) {
    const completedAt = new Date(action.activity.completedAt);
    // Keep the selected calendar date stable when JSON serializes the Date to UTC.
    completedAt.setHours(12, 0, 0, 0);

    return this.volunteerChildActivityService.create({ ...action.activity, completedAt }).pipe(
      tap(({ activity, totalAccumulatedPoints }) => {
        this.toastNotifier.success('Activitatea a fost adaugata cu succes.');

        const state = getState();
        const completedAt = new Date(activity.completedAt);

        if (
          !state.childActivityHistory ||
          state.selectedChildId !== activity.childId ||
          state.selectedMonth !== completedAt.getMonth() + 1 ||
          state.selectedYear !== completedAt.getFullYear()
        ) {
          return;
        }

        patchState({
          childActivityHistory: {
            ...state.childActivityHistory,
            activities: [...state.childActivityHistory.activities, activity],
            totalAccumulatedPoints,
          },
        });
      }),
    );
  }

  @Action(VolunteerChildActivityActions.CancelChildActivity)
  cancelChildActivity(
    { getState, patchState }: StateContext<VolunteerChildActivityStateModel>,
    action: VolunteerChildActivityActions.CancelChildActivity,
  ) {
    return this.volunteerChildActivityService.cancel(action.activityId, action.childId).pipe(
      tap(({ totalAccumulatedPoints }) => {
        this.toastNotifier.success('Activitatea a fost anulata.');

        const state = getState();
        const childActivityHistory = state.childActivityHistory;
        if (!childActivityHistory?.activities.some((activity) => activity.id === action.activityId)) {
          return;
        }

        patchState({
          childActivityHistory: {
            ...childActivityHistory,
            activities: childActivityHistory.activities.filter(
              (activity) => activity.id !== action.activityId,
            ),
            totalAccumulatedPoints,
          },
        });
      }),
    );
  }
}
