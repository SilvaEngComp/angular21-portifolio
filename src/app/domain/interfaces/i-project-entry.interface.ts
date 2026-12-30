import { ProjectRepo } from "./i-project-repo.interface";

export interface ProjectEntry {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  icon: string;
  iconClass: string;
  repos: ProjectRepo[];
}
