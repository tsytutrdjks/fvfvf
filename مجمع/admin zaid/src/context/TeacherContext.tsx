import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { Teacher } from '../types/Teacher';
import { generateUniqueId } from '../utils/generators';

const API_URL = 'http://localhost:3001/api';

interface TeacherContextType {
  teachers: Teacher[];
  addTeacher: (teacher: Omit<Teacher, 'id' | 'status' | 'platformUrl' | 'websiteUrl'>) => void;
  updateTeacherStatus: (id: string, status: 'active' | 'inactive') => void;
  deleteTeacher: (id: string) => void;
  selectedTeachers: string[];
  toggleTeacherSelection: (id: string) => void;
  selectAllTeachers: () => void;
  clearSelection: () => void;
  deleteSelectedTeachers: () => void;
}

const TeacherContext = createContext<TeacherContextType | undefined>(undefined);

export function TeacherProvider({ children }: { children: ReactNode }) {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [selectedTeachers, setSelectedTeachers] = useState<string[]>([]);

  const fetchTeachers = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/teachers`);
      const data = await response.json();
      setTeachers(data);
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
    }
  }, []);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const saveTeachers = async (updatedTeachers: Teacher[]) => {
    try {
      await fetch(`${API_URL}/teachers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTeachers),
      });
    } catch (error) {
      console.error("Failed to save teachers:", error);
    }
  };

  const addTeacher = (teacherData: Omit<Teacher, 'id' | 'status' | 'platformUrl' | 'websiteUrl'>) => {
    const newTeacher: Teacher = {
      ...teacherData,
      id: generateUniqueId(),
      status: 'active',
      platformUrl: `http://localhost:5173?teacher=${encodeURIComponent(teacherData.email)}`,
      websiteUrl: `http://localhost:5173?teacher=${encodeURIComponent(teacherData.email)}`,
    };
    const updatedTeachers = [...teachers, newTeacher];
    setTeachers(updatedTeachers);
    saveTeachers(updatedTeachers);
  };

  const updateTeacherStatus = (id: string, status: 'active' | 'inactive') => {
    const updatedTeachers = teachers.map(t => t.id === id ? { ...t, status } : t);
    setTeachers(updatedTeachers);
    saveTeachers(updatedTeachers);
  };

  const deleteTeacher = (id: string) => {
    const updatedTeachers = teachers.filter(t => t.id !== id);
    setTeachers(updatedTeachers);
    setSelectedTeachers(prev => prev.filter(teacherId => teacherId !== id));
    saveTeachers(updatedTeachers);
  };

  const toggleTeacherSelection = (id: string) => {
    setSelectedTeachers(prev =>
      prev.includes(id)
        ? prev.filter(teacherId => teacherId !== id)
        : [...prev, id]
    );
  };

  const selectAllTeachers = () => {
    setSelectedTeachers(teachers.map(teacher => teacher.id));
  };

  const clearSelection = () => {
    setSelectedTeachers([]);
  };

  const deleteSelectedTeachers = () => {
    const updatedTeachers = teachers.filter(teacher => !selectedTeachers.includes(teacher.id));
    setTeachers(updatedTeachers);
    setSelectedTeachers([]);
    saveTeachers(updatedTeachers);
  };

  return (
    <TeacherContext.Provider value={{
      teachers,
      addTeacher,
      deleteTeacher,
      updateTeacherStatus,
      selectedTeachers,
      toggleTeacherSelection,
      selectAllTeachers,
      clearSelection,
      deleteSelectedTeachers
    }}>
      {children}
    </TeacherContext.Provider>
  );
}

export function useTeacher() {
  const context = useContext(TeacherContext);
  if (context === undefined) {
    throw new Error('useTeacher must be used within a TeacherProvider');
  }
  return context;
}
