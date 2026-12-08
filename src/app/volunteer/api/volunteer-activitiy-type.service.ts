import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ActivityTypeResponse } from '../../global/model/volunteer-activitiy-tpe.model';

@Injectable({
  providedIn: 'root',
})
export class VolunteerActivityTypeService {
    private readonly baseUrl = '/api/volunteer/activity-types';
    private readonly http = inject(HttpClient);

    getAvailableActivityTypes() {
        return this.http.get<ActivityTypeResponse[]>(`${this.baseUrl}/available`);
    }
}
