
export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Homework {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'Pending' | 'Completed';
  description?: string;
}

export interface TimetableEntry {
  day: string;
  slots: {
    time: string;
    subject: string;
    teacher: string;
  }[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Event' | 'Holiday' | 'Academic' | 'General';
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  url: string;
}
