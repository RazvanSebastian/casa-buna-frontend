export interface ActivityTypeResponse {
  id: number;
  name: string;
  description: string;
  pointsPerCompletion: number;
  maxAccumulatedActivities: number;
  accumulationPeriod: AccumulationPeriod;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  createdByUserId: number;
  lastModifiedByUserId: number;
}

export enum AccumulationPeriod {
  NONE = 'NONE',
  DAY = 'DAY',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
  YEAR = 'YEAR',
}
