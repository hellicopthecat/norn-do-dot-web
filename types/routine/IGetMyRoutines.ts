import {TOneDepth} from "../enums";

export interface IGetMyRoutinesType {
  id: string;
  created_at: string;
  updated_at: string;
  created_by: string;
  updated_by: string;
  routine_title: string;
  routine_desc: string;
  priority_one_depth: number;
  category: TOneDepth;
}
