export interface CreateVolunteerChildActivity {
  childId: number;
  activityTypeId: number;
  completedAt: Date;
  notes: string;
}

export interface ChildActivityResponse {
  id: number;
  childId: number;
  volunteerId: number;
  activityTypeId: number;
  activityTypeName: string;
  completedAt: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  createdByUserId: number;
  lastModifiedByUserId: number;
}

export interface ChildActivityHistoryResponse {
    activities: ChildActivityResponse[];
    totalAccumulatedPoints: number;
}

export interface ChildActivityCreateResponse {
    activity: ChildActivityResponse;
    totalAccumulatedPoints: number;
}

export interface ChildActivityCancelResponse {
    totalAccumulatedPoints: number;
}
