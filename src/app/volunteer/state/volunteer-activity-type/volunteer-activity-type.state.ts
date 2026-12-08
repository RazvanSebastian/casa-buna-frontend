import { inject, Injectable } from '@angular/core';
import { Action, createSelector, State, StateContext } from '@ngxs/store';
import { tap } from 'rxjs';
import { VolunteerActivityTypeService } from '../../api/volunteer-activitiy-type.service';
import { VolunteerActivityTypeActions } from './volunteer-activity-type.action';
import { VolunteerActivityTypeStateModel } from './volunteer-activity-type.model';

const defaults: VolunteerActivityTypeStateModel = {
  availableActivities: null,
};

@State({
  name: 'volunteerActivityType',
  defaults,
})
@Injectable()
export class VolunteerActivityTypeState {
  private readonly volunteerActivityTypeService = inject(VolunteerActivityTypeService);

  static availableActivities = createSelector(
    [VolunteerActivityTypeState],
    (state: VolunteerActivityTypeStateModel) => state.availableActivities,
  );

  @Action(VolunteerActivityTypeActions.GetAvailableActivityTypes)
  getAvailableActivityTypes(ctx: StateContext<VolunteerActivityTypeStateModel>) {
    return this.volunteerActivityTypeService.getAvailableActivityTypes().pipe(
      tap((availableActivities) => {
        ctx.patchState({ availableActivities });
      }),
    );
  }
}
