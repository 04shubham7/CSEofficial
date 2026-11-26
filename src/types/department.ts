export interface Program {
  id: string;
  title: string;
  level: string;
  description: string;
  duration: string;
  intake: string;
  accent: string;
}

export interface AcademicRecord {
  batch: string;
  admitted: number;
  graduated: number;
  placementRate: number;
}

export interface Publication {
  id: string;
  author: string;
  title: string;
  year: number;
  type: string;
}

export interface DepartmentEvent {
  id: string;
  category: "FDPs" | "Projects" | "Workshops" | "Expert Lectures";
  title: string;
  date: string;
  summary: string;
  tag: string;
}

export interface Lab {
  name: string;
  description: string;
  equipment: string;
  icon: string;
}

export interface Achievement {
  year: string;
  title: string;
  description: string;
}
