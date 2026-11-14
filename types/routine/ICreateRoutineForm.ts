export type Category =
  | "ALL"
  | "NORMAL"
  | "DAILY"
  | "WORKOUT"
  | "BUSINESS"
  | "TRAVEL"
  | "FOOD";

export interface ICreateRoutineForm {
  routine_title: string;
  routine_desc: string;
  priority_one_depth: string | number;
  category: Category;
}
