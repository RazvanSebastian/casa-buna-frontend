import { inject, Injectable } from '@angular/core';
import { Action, createSelector, State, StateContext } from '@ngxs/store';
import { VolunteerChildActivityStateModel } from './volunteer-child-activity.model';
import { VolunteerChildActivityActions } from './volunteer-child-activity.action';
import { VolunteerChildActivityService } from '../../api/volunteer-child-activity.service';
import { tap } from 'rxjs';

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
    const year = getState().selectedYear as number;
    const month = getState().selectedMonth as number;
    const currentDay = new Date().getDate();
    const createdAt = new Date(year, month - 1, currentDay);

    const newActivity = { ...action.activity, completedAt: createdAt };

    return this.volunteerChildActivityService.create(newActivity).pipe(
      tap(({ activity, totalAccumulatedPoints }) => {
        patchState({
          childActivityHistory: {
            ...getState().childActivityHistory,
            activities: [...(getState().childActivityHistory?.activities || []), activity],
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
    return this.volunteerChildActivityService.cancel(action.activityId).pipe(
      tap(({ totalAccumulatedPoints }) => {
        const updatedActivities =
          getState().childActivityHistory?.activities.filter(
            (activity) => activity.id !== action.activityId,
          ) ?? [];
        patchState({
          childActivityHistory: {
            ...getState().childActivityHistory,
            activities: updatedActivities,
            totalAccumulatedPoints,
          },
        });
      }),
    );
  }
}
