import { Complaint, User, Department } from '../types';
import { getStoredComplaints, getStoredUsers, getStoredDepartments } from '../data/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Complaints APIs
  getComplaints: async (): Promise<Complaint[]> => {
    await delay(300);
    return getStoredComplaints();
  },

  getComplaintById: async (id: string): Promise<Complaint | undefined> => {
    await delay(200);
    const list = getStoredComplaints();
    return list.find(c => c.id === id);
  },

  // Users APIs
  getUsers: async (): Promise<User[]> => {
    await delay(300);
    return getStoredUsers();
  },

  // Departments APIs
  getDepartments: async (): Promise<Department[]> => {
    await delay(250);
    return getStoredDepartments();
  }
};
