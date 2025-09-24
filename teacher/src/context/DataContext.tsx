import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import {
  Student,
  Group,
  Material,
  Schedule,
  Grade,
  AttendanceRecord,
  DataContextType,
} from '../types';

const DataContext = createContext<DataContextType | undefined>(undefined);

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(() => {
    const savedStudents = localStorage.getItem('students');
    return savedStudents ? JSON.parse(savedStudents) : [];
  });
  const [groups, setGroups] = useState<Group[]>(() => {
    const savedGroups = localStorage.getItem('groups');
    return savedGroups ? JSON.parse(savedGroups) : [];
  });
  const [materials, setMaterials] = useState<Material[]>(() => {
    const savedMaterials = localStorage.getItem('materials');
    return savedMaterials ? JSON.parse(savedMaterials) : [];
  });
  const [schedules, setSchedules] = useState<Schedule[]>(() => {
    const savedSchedules = localStorage.getItem('schedules');
    return savedSchedules ? JSON.parse(savedSchedules) : [];
  });
  const [grades, setGrades] = useState<Grade[]>(() => {
    const savedGrades = localStorage.getItem('grades');
    return savedGrades ? JSON.parse(savedGrades) : [];
  });
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const savedAttendance = localStorage.getItem('attendance');
    return savedAttendance ? JSON.parse(savedAttendance) : [];
  });
  const [prices, setPrices] = useState<Record<string, string>>(() => {
    const savedPrices = localStorage.getItem('academicYearPrices');
    return savedPrices ? JSON.parse(savedPrices) : {};
  });

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('groups', JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem('materials', JSON.stringify(materials));
  }, [materials]);

  useEffect(() => {
    localStorage.setItem('schedules', JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    localStorage.setItem('grades', JSON.stringify(grades));
  }, [grades]);

  useEffect(() => {
    localStorage.setItem('attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('academicYearPrices', JSON.stringify(prices));
  }, [prices]);

  const updatePrices = (newPrices: Record<string, string>) => {
    setPrices(newPrices);
  };

  const generateStudentId = () => {
    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const numbers = Math.floor(100 + Math.random() * 900).toString();
    return `${letter}${numbers}`;
  };

  const generateStudentCode = () => {
    // Generates a 6-character alphanumeric code
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const addStudent = (student: Omit<Student, 'id' | 'code' | 'monthlyPayments' | 'grades' | 'attendance'>) => {
    let newId = generateStudentId();
    while (students.some(s => s.id === newId)) {
      newId = generateStudentId();
    }

    let newCode = generateStudentCode();
    while (students.some(s => s.code === newCode)) {
      newCode = generateStudentCode();
    }

    const newStudent: Student = {
      ...student,
      id: newId,
      code: newCode,
      monthlyPayments: { 'Jan': false, 'Feb': false, 'Mar': false, 'Apr': false, 'May': false, 'Jun': false, 'Jul': false, 'Aug': false, 'Sep': false, 'Oct': false, 'Nov': false, 'Dec': false },
      grades: [],
      attendance: []
    };
    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (updatedStudent: Student) =>
    setStudents((prev) => prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s)));
  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setGrades((prev) => prev.filter((g) => g.studentId !== id));
    setAttendance((prev) => prev.filter((a) => a.studentId !== id));
  };

  const addGroup = (group: Group) => setGroups((prev) => [...prev, group]);
  const updateGroup = (updatedGroup: Group) =>
    setGroups((prev) => prev.map((g) => (g.id === updatedGroup.id ? updatedGroup : g)));
  const deleteGroup = (id: string) => setGroups((prev) => prev.filter((g) => g.id !== id));

  const addMaterial = (material: Material) => setMaterials((prev) => [...prev, material]);
  const updateMaterial = (updatedMaterial: Material) =>
    setMaterials((prev) => prev.map((m) => (m.id === updatedMaterial.id ? updatedMaterial : m)));
  const deleteMaterial = (id: string) => setMaterials((prev) => prev.filter((m) => m.id !== id));

  const addSchedule = (schedule: Schedule) => setSchedules((prev) => [...prev, schedule]);
  const updateSchedule = (updatedSchedule: Schedule) =>
    setSchedules((prev) => prev.map((s) => (s.id === updatedSchedule.id ? updatedSchedule : s)));
  const deleteSchedule = (id: string) => setSchedules((prev) => prev.filter((s) => s.id !== id));

  const addGrade = (grade: Grade) => setGrades((prev) => [...prev, grade]);
  const updateGrade = (updatedGrade: Grade) =>
    setGrades((prev) => prev.map((g) => (g.id === updatedGrade.id ? updatedGrade : g)));
  const deleteGrade = (id: string) => setGrades((prev) => prev.filter((g) => g.id !== id));

  const addAttendance = (record: AttendanceRecord) => setAttendance((prev) => [...prev, record]);
  const updateAttendance = (updatedRecord: AttendanceRecord) =>
    setAttendance((prev) => prev.map((r) => (r.id === updatedRecord.id ? updatedRecord : r)));
  const deleteAttendance = (id: string) => setAttendance((prev) => prev.filter((r) => r.id !== id));

  const contextValue: DataContextType = {
    students,
    groups,
    materials,
    schedules,
    grades,
    attendance,
    prices,
    addStudent,
    updateStudent,
    deleteStudent,
    addGroup,
    updateGroup,
    deleteGroup,
    addMaterial,
    updateMaterial,
    deleteMaterial,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    addGrade,
    updateGrade,
    deleteGrade,
    addAttendance,
    updateAttendance,
    deleteAttendance,
    updatePrices,
  };

  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
