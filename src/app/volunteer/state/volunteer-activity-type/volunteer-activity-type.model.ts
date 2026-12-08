import { ActivityTypeResponse } from '../../../global/model/volunteer-activitiy-tpe.model';

export interface VolunteerActivityTypeStateModel {
  availableActivities: ActivityTypeResponse[] | null;
}
