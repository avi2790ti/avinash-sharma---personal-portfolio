
export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  links?: {
    github?: string;
    live?: string;
  };
}

export interface TimelineItem {
  id: string;
  year: string;
  event: string;
}

export interface AboutData {
  avatarUrl: string;
  description: string;
  cvUrl: string;
  timeline: TimelineItem[];
}
