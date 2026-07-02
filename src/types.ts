export interface User {
  email: string;
  name: string;
  role: 'citizen' | 'admin' | 'department';
  department?: string;
  points: number;
  trustLevel: number; // starts at 1, increases with verified reports
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userRole: 'citizen' | 'admin' | 'department';
  text: string;
  createdAt: string;
}

export interface TimelineEvent {
  id: string;
  status: string;
  notes: string;
  updatedAt: string;
  updatedBy: string;
}

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'Pending Review' | 'Assigned to Department' | 'In Progress' | 'Resolved' | 'Rejected';
  department?: string;
  submittedAt: string;
  submittedBy: {
    email: string;
    name: string;
  };
  location: Location;
  imageUrl?: string;
  upvotes: number;
  downvotes: number;
  votedUsers: Record<string, 'up' | 'down'>; // email -> 'up' | 'down'
  verifiedUsers: Record<string, boolean>; // email -> verified?
  comments: Comment[];
  timeline: TimelineEvent[];
  progressNote?: string;
}

export interface Department {
  id: string;
  name: string;
  head: string;
  contact: string;
}
