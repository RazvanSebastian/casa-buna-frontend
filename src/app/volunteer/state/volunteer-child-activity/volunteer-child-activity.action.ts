import { CreateVolunteerChildActivity } from '../../../global/model/volunteer-child-activity.model';

const namespace = '[Volunteer Child Activity]';

export namespace VolunteerChildActivityActions {
  export class GetAssignedChildren {
    static readonly type = `${namespace} Get Assigned Children`;
  }

  export class GetChildActivityHistory {
    static readonly type = `${namespace} Get Child Activity History`;

    constructor(
      public childId: number,
      public month: number,
      public year: number,
    ) {}
  }

  export class CreateChildActivity {
    static readonly type = `${namespace} Create Child Activity`;

    constructor(public activity: CreateVolunteerChildActivity) {}
  }

  export class CancelChildActivity {
    static readonly type = `${namespace} Cancel Child Activity`;

    constructor(public activityId: number, public childId: number) {}
  }
}
