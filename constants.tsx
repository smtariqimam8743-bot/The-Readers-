
import React from 'react';
import { UserRole, Announcement, Homework, TimetableEntry, Book } from './types';

export const MOCK_USER = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex@readers.com',
  role: UserRole.STUDENT,
  avatar: 'https://picsum.photos/seed/alex/100/100'
};

export const ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'Annual Science Fair 2024', content: 'Join us for the showcase of young inventors.', date: '2024-05-15', category: 'Event' },
  { id: '2', title: 'Summer Break Schedule', content: 'School will remain closed from June 1st to July 15th.', date: '2024-05-10', category: 'Holiday' },
  { id: '3', title: 'Parent-Teacher Meeting', content: 'Scheduled for next Friday in the school auditorium.', date: '2024-05-08', category: 'Academic' },
];

export const STUDENT_HOMEWORK: Homework[] = [
  { id: 'hw1', title: 'Calculus Assignment 4', subject: 'Mathematics', dueDate: '2024-05-20', status: 'Pending', description: 'Solve problems 1-15 on Page 242.' },
  { id: 'hw2', title: 'Chemistry Lab Report', subject: 'Chemistry', dueDate: '2024-05-18', status: 'Completed', description: 'Submit the report for titration experiment.' },
  { id: 'hw3', title: 'Shakespeare Essay', subject: 'English Literature', dueDate: '2024-05-25', status: 'Pending', description: 'Write 500 words on Hamlet\'s soliloquy.' },
];

export const TIMETABLE: TimetableEntry[] = [
  { day: 'Monday', slots: [
    { time: '08:00 - 09:00', subject: 'Math', teacher: 'Dr. Smith' },
    { time: '09:00 - 10:00', subject: 'Physics', teacher: 'Prof. Miller' },
  ]},
  { day: 'Tuesday', slots: [
    { time: '08:00 - 09:00', subject: 'English', teacher: 'Ms. Davis' },
    { time: '09:00 - 10:00', subject: 'Chemistry', teacher: 'Dr. White' },
  ]},
];

export const DIGITAL_LIBRARY: Book[] = [
  { id: 'b1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Literature', cover: 'https://picsum.photos/seed/gatsby/200/300', url: '#' },
  { id: 'b2', title: 'Introduction to Algorithms', author: 'Cormen et al.', category: 'Computer Science', cover: 'https://picsum.photos/seed/algo/200/300', url: '#' },
  { id: 'b3', title: 'Advanced Physics', author: 'Stephen Hawking', category: 'Science', cover: 'https://picsum.photos/seed/physics/200/300', url: '#' },
];
