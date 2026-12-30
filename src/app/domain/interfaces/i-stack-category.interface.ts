import { StackItem } from "./i-stack-item.interface";

export interface StackCategory {
  id: string;
  label: string;
  icon: string;
  iconClass: string;
  items: StackItem[];
}
