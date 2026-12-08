import { UserDetailsModel } from "../../../global/model/user.model";
import { ChildActivityHistoryResponse } from "../../../global/model/volunteer-child-activity.model";

export interface VolunteerChildActivityStateModel {
    assignedChildren: UserDetailsModel[] | null;
    selectedChildId: number | null;
    selectedMonth: number | null;
    selectedYear: number | null;
    childActivityHistory: ChildActivityHistoryResponse | null;
}