import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { UserDetailsModel } from '../../global/model/user.model';
import {
  ChildActivityCancelResponse,
  ChildActivityCreateResponse,
  ChildActivityHistoryResponse,
  CreateVolunteerChildActivity
} from '../../global/model/volunteer-child-activity.model';

@Injectable({
  providedIn: 'root',
})
export class VolunteerChildActivityService {
  private readonly baseUrl = '/api/volunteer/child-activity';
  private readonly http = inject(HttpClient);

  getAssignedChildren() {
    return this.http.get<UserDetailsModel[]>(`${this.baseUrl}/assigned-children`);
  }

  create(activity: CreateVolunteerChildActivity) {
    return this.http.post<ChildActivityCreateResponse>(this.baseUrl, activity);
  }

  getHistory(childId: number, month: number, year: number) {
    const monthParam = `${year}-${month.toString().padStart(2, '0')}`;
    let params = new HttpParams().set('childId', childId.toString()).set('month', monthParam);
    return this.http.get<ChildActivityHistoryResponse>(`${this.baseUrl}/history`, { params });
  }

  cancel(activityId: number, childId: number) {;
    return this.http.delete<ChildActivityCancelResponse>(`${this.baseUrl}/${activityId}/child/${childId}`);
  }
}
