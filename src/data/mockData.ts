import { Complaint, Department, User } from '../types';

export const MOCK_DEPARTMENTS: Department[] = [
  { id: 'dept_sanitation', name: 'Sanitation & Waste Management', head: 'Aarav Mehta', contact: '+91 98765 01201' },
  { id: 'dept_potholes', name: 'Roads & Infrastructure', head: 'Vikram Malhotra', contact: '+91 98765 01432' },
  { id: 'dept_utilities', name: 'Water & Power Utilities', head: 'Sanjay Singhal', contact: '+91 98765 01893' },
  { id: 'dept_parks', name: 'Parks & Recreation', head: 'Priya Sharma', contact: '+91 98765 01674' },
  { id: 'dept_safety', name: 'Public Safety & Code Enforcement', head: 'Officer Aditya Roy', contact: '+91 98765 01115' },
];

export const MOCK_CITIZENS: User[] = [
  { email: 'kritijindal03@gmail.com', name: 'Kriti Jindal', role: 'citizen', points: 180, trustLevel: 3 },
  { email: 'rajesh.sharma@example.com', name: 'Rajesh Sharma', role: 'citizen', points: 45, trustLevel: 1 },
];

export const MOCK_COMPLAINTS: Complaint[] = [
  {
    id: 'comp_1',
    title: 'Severe Pothole on Sector 15 Crossing',
    description: 'There is a huge pothole right in the middle of Sector 15 main crossing near the market. It is about 8 inches deep and is causing scooties and cars to swerve dangerously into oncoming traffic. Needs immediate patching before monsoons.',
    category: 'Roads & Infrastructure',
    priority: 'high',
    status: 'In Progress',
    department: 'Roads & Infrastructure',
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    submittedBy: { email: 'kritijindal03@gmail.com', name: 'Kriti Jindal' },
    location: {
      lat: 28.4595,
      lng: 77.0266,
      address: 'Sector 15 Main Crossing, Gurugram, Haryana'
    },
    imageUrl: 'https://images.unsplash.com/photo-1599740831144-530be89c8a90?auto=format&fit=crop&w=600&q=80',
    upvotes: 42,
    downvotes: 1,
    votedUsers: { 'kritijindal03@gmail.com': 'up', 'rajesh.sharma@example.com': 'up' },
    verifiedUsers: { 'kritijindal03@gmail.com': true, 'rajesh.sharma@example.com': true },
    comments: [
      {
        id: 'comm_1',
        userId: 'dept_potholes',
        userName: 'Vikram Malhotra (Dept Head)',
        userRole: 'department',
        text: 'Our road crew has been dispatched to assess the site in Sector 15. We have put up temporary barricades.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'comm_2',
        userId: 'kritijindal03@gmail.com',
        userName: 'Kriti Jindal',
        userRole: 'citizen',
        text: 'Thank you for the quick response! The barricades definitely help at night.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ],
    timeline: [
      { id: 'time_1', status: 'Pending Review', notes: 'Complaint submitted by citizen.', updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), updatedBy: 'Kriti Jindal' },
      { id: 'time_2', status: 'Assigned to Department', notes: 'Routed to Roads & Infrastructure department.', updatedAt: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000).toISOString(), updatedBy: 'Officer Aditya Roy' },
      { id: 'time_3', status: 'In Progress', notes: 'Crew dispatched. Asphalt patching scheduled for tomorrow morning.', updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), updatedBy: 'Vikram Malhotra' }
    ],
    progressNote: 'Asphalt crew scheduled for Tuesday morning.'
  },
  {
    id: 'comp_2',
    title: 'Illegal Garbage Dumping near Sector 14 Park',
    description: 'Someone left several bags of household waste and old plastic materials right near the entrance of Sector 14 Park. It is attracting stray dogs and smells terrible, completely ruining the walking track experience.',
    category: 'Sanitation & Waste Management',
    priority: 'medium',
    status: 'Assigned to Department',
    department: 'Sanitation & Waste Management',
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    submittedBy: { email: 'rajesh.sharma@example.com', name: 'Rajesh Sharma' },
    location: {
      lat: 28.4682,
      lng: 77.0125,
      address: 'Sector 14 Public Park, Gurugram, Haryana'
    },
    imageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
    upvotes: 18,
    downvotes: 0,
    votedUsers: { 'rajesh.sharma@example.com': 'up' },
    verifiedUsers: { 'rajesh.sharma@example.com': true },
    comments: [],
    timeline: [
      { id: 'time_1_b', status: 'Pending Review', notes: 'Complaint submitted by citizen.', updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), updatedBy: 'Rajesh Sharma' },
      { id: 'time_2_b', status: 'Assigned to Department', notes: 'Assigned to Sanitation team.', updatedAt: new Date(Date.now() - 0.8 * 24 * 60 * 60 * 1000).toISOString(), updatedBy: 'Officer Aditya Roy' }
    ]
  },
  {
    id: 'comp_3',
    title: 'Water Pipeline Leakage on MG Road',
    description: 'Clean drinking water has been bubbling up through the road pavement near the metro station on MG Road since this morning. Thousands of gallons of drinking water are being wasted and flooding the pedestrian pathway.',
    category: 'Water & Power Utilities',
    priority: 'high',
    status: 'Pending Review',
    submittedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    submittedBy: { email: 'kritijindal03@gmail.com', name: 'Kriti Jindal' },
    location: {
      lat: 28.4485,
      lng: 77.0601,
      address: 'MG Road Metro Station, Gurugram, Haryana'
    },
    upvotes: 12,
    downvotes: 0,
    votedUsers: { 'kritijindal03@gmail.com': 'up' },
    verifiedUsers: {},
    comments: [],
    timeline: [
      { id: 'time_1_c', status: 'Pending Review', notes: 'Complaint submitted by citizen. Location verified via GPS.', updatedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), updatedBy: 'Kriti Jindal' }
    ]
  }
];

export const getStoredComplaints = (): Complaint[] => {
  try {
    const data = localStorage.getItem('citizen_complaints');
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error loading complaints from localStorage", err);
  }
  return MOCK_COMPLAINTS;
};

export const saveComplaints = (complaints: Complaint[]) => {
  try {
    localStorage.setItem('citizen_complaints', JSON.stringify(complaints));
  } catch (err) {
    console.error("Error saving complaints to localStorage", err);
  }
};

export const getStoredDepartments = (): Department[] => {
  try {
    const data = localStorage.getItem('citizen_departments');
    if (data) {
      return JSON.parse(data);
    }
  } catch (err) {}
  return MOCK_DEPARTMENTS;
};

export const saveDepartments = (depts: Department[]) => {
  try {
    localStorage.setItem('citizen_departments', JSON.stringify(depts));
  } catch (err) {}
};
