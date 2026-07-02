import React, { createContext, useContext, useState, useEffect } from 'react';
import { Complaint, Comment, TimelineEvent, Department } from '../types';
import { getStoredComplaints, saveComplaints, getStoredDepartments, saveDepartments } from '../data/mockData';
import { useAuth } from './AuthContext';
import axios from 'axios';

interface ComplaintContextType {
  complaints: Complaint[];
  departments: Department[];
  addComplaint: (
    title: string,
    description: string,
    category: string,
    lat: number,
    lng: number,
    address: string,
    imageUrl?: string
  ) => Promise<Complaint>;
  assignDepartment: (id: string, department: string, priority: Complaint['priority'], category: string) => void;
  updateStatus: (id: string, status: Complaint['status'], progressNote?: string) => void;
  addVote: (id: string, voteType: 'up' | 'down') => void;
  verifyComplaint: (id: string) => void;
  addComment: (id: string, text: string) => void;
  isAnalyzing: boolean;
  aiAnalyzeComplaint: (title: string, description: string) => Promise<any>;
}

const ComplaintContext = createContext<ComplaintContextType | undefined>(undefined);

export const ComplaintProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [departments, setDepartments] = useState<Department[]>(getStoredDepartments());
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { currentUser, updateUserStats } = useAuth();

  // Fetch complaints on load
  useEffect(() => {
    axios.get('/api/issues')
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setComplaints(res.data);
          saveComplaints(res.data);
        } else {
          setComplaints(getStoredComplaints());
        }
      })
      .catch(err => {
        console.error("Error loading complaints from server:", err);
        setComplaints(getStoredComplaints());
      });
  }, []);

  const updateAndSave = (newList: Complaint[]) => {
    setComplaints(newList);
    saveComplaints(newList);
  };

  const saveComplaintOnServer = (updatedComplaint: Complaint) => {
    axios.put(`/api/issues/${updatedComplaint.id}`, updatedComplaint)
      .catch(err => console.error(`Error syncing complaint ${updatedComplaint.id} to server:`, err));
  };

  const addComplaint = async (
    title: string,
    description: string,
    category: string,
    lat: number,
    lng: number,
    address: string,
    imageUrl?: string
  ): Promise<Complaint> => {
    const newComplaint: Complaint = {
      id: `comp_${Date.now()}`,
      title,
      description,
      category,
      priority: 'medium', // Default, admin will refine or AI will refine
      status: 'Pending Review',
      submittedAt: new Date().toISOString(),
      submittedBy: {
        email: currentUser?.email || 'anonymous@example.com',
        name: currentUser?.name || 'Anonymous'
      },
      location: { lat, lng, address },
      imageUrl,
      upvotes: 0,
      downvotes: 0,
      votedUsers: {},
      verifiedUsers: {},
      comments: [],
      timeline: [
        {
          id: `time_${Date.now()}`,
          status: 'Pending Review',
          notes: 'Complaint submitted by citizen.',
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser?.name || 'Citizen'
        }
      ]
    };

    // Save to local state immediately for snappy UI
    const updated = [newComplaint, ...complaints];
    updateAndSave(updated);

    // Save to server-side database
    try {
      const res = await axios.post('/api/issues', newComplaint);
      // Replace with server-confirmed item (which might contain AI analysis fields)
      if (res.data && res.data.id) {
        setComplaints(prev => prev.map(item => item.id === newComplaint.id ? res.data : item));
      }
    } catch (err) {
      console.error("Error saving complaint to server DB:", err);
    }

    // Reward the user +20 points immediately for reporting!
    if (currentUser?.email) {
      updateUserStats(currentUser.email, 20, 1); // +20 points, +1 trust level
    }

    return newComplaint;
  };

  const assignDepartment = (id: string, department: string, priority: Complaint['priority'], category: string) => {
    const list = complaints.map(c => {
      if (c.id === id) {
        const events = [...c.timeline, {
          id: `time_${Date.now()}`,
          status: 'Assigned to Department',
          notes: `Assigned to "${department}" with priority set to "${priority}".`,
          updatedAt: new Date().toISOString(),
          updatedBy: 'Admin Officer'
        }];

        const merged: Complaint = {
          ...c,
          category,
          priority,
          department,
          status: 'Assigned to Department',
          timeline: events
        };
        saveComplaintOnServer(merged);
        return merged;
      }
      return c;
    });
    updateAndSave(list);
  };

  const updateStatus = (id: string, status: Complaint['status'], progressNote?: string) => {
    const list = complaints.map(c => {
      if (c.id === id) {
        const events = [...c.timeline, {
          id: `time_${Date.now()}`,
          status,
          notes: progressNote || `Status updated to ${status}.`,
          updatedAt: new Date().toISOString(),
          updatedBy: currentUser?.name || 'Department Officer'
        }];

        const merged: Complaint = {
          ...c,
          status,
          progressNote: progressNote || c.progressNote,
          timeline: events
        };
        saveComplaintOnServer(merged);
        return merged;
      }
      return c;
    });
    updateAndSave(list);
  };

  const addVote = (id: string, voteType: 'up' | 'down') => {
    if (!currentUser?.email) return;
    const email = currentUser.email;

    const list = complaints.map(c => {
      if (c.id === id) {
        const votes = { ...c.votedUsers };
        let upDiff = 0;
        let downDiff = 0;

        if (votes[email] === voteType) {
          // Remove vote
          delete votes[email];
          if (voteType === 'up') upDiff = -1;
          else downDiff = -1;
        } else {
          // Change or add vote
          const prevVote = votes[email];
          if (prevVote === 'up') upDiff = -1;
          if (prevVote === 'down') downDiff = -1;

          votes[email] = voteType;
          if (voteType === 'up') upDiff += 1;
          else downDiff += 1;
        }

        const merged: Complaint = {
          ...c,
          votedUsers: votes,
          upvotes: Math.max(0, c.upvotes + upDiff),
          downvotes: Math.max(0, c.downvotes + downDiff)
        };
        saveComplaintOnServer(merged);
        return merged;
      }
      return c;
    });
    updateAndSave(list);
  };

  const verifyComplaint = (id: string) => {
    if (!currentUser?.email) return;
    const email = currentUser.email;

    const list = complaints.map(c => {
      if (c.id === id) {
        const verifications = { ...c.verifiedUsers };
        
        if (verifications[email]) {
          // Toggle off
          delete verifications[email];
        } else {
          // Verify
          verifications[email] = true;
          // Reward citizen (+5 points)
          updateUserStats(email, 5, 0);
          
          // Also reward the original author for a verified report (+15 points!)
          if (c.submittedBy.email) {
            updateUserStats(c.submittedBy.email, 15, 1);
          }
        }

        const merged: Complaint = {
          ...c,
          verifiedUsers: verifications
        };
        saveComplaintOnServer(merged);
        return merged;
      }
      return c;
    });
    updateAndSave(list);
  };

  const addComment = (id: string, text: string) => {
    if (!currentUser) return;

    const list = complaints.map(c => {
      if (c.id === id) {
        const comments = [...c.comments, {
          id: `comm_${Date.now()}`,
          userId: currentUser.email,
          userName: currentUser.name,
          userRole: currentUser.role,
          text,
          createdAt: new Date().toISOString()
        }];

        const merged: Complaint = {
          ...c,
          comments
        };
        saveComplaintOnServer(merged);
        return merged;
      }
      return c;
    });
    updateAndSave(list);
  };

  const aiAnalyzeComplaint = async (title: string, description: string): Promise<any> => {
    setIsAnalyzing(true);
    try {
      const res = await axios.post('/api/issues/analyze', { title, description });
      setIsAnalyzing(false);
      return res.data;
    } catch (err) {
      console.error("AI Analysis failed:", err);
      setIsAnalyzing(false);
      return {
        category: 'Roads & Infrastructure',
        priority: 'medium',
        department: 'Roads & Infrastructure',
        analysis: 'Failed to connect to the Gemini AI API. Using standard category assessment.'
      };
    }
  };

  return (
    <ComplaintContext.Provider value={{
      complaints,
      departments,
      addComplaint,
      assignDepartment,
      updateStatus,
      addVote,
      verifyComplaint,
      addComment,
      isAnalyzing,
      aiAnalyzeComplaint
    }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaints = () => {
  const context = useContext(ComplaintContext);
  if (!context) throw new Error('useComplaints must be used within ComplaintProvider');
  return context;
};
