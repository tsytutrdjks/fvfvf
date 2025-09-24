export interface Student {
  id: string;
  code: string;
  name: string;
  phone: string;
  parentPhone: string;
  level: string;
  group: string;
  materials: string[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  monthlyPayments: Record<string, boolean>;
}

export interface Group {
  id: string;
  name: string;
  level: string;
  students: string[]; // Array of student IDs
  schedule: Schedule[];
}

export interface Material {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface Schedule {
  id: string;
  groupId: string;
  day: string;
  time: string;
  subject: string;
}

export interface Grade {
  id: string;
  studentId: string;
  materialId: string;
  score: number;
  total: number;
  date: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  sessionNumber: number;
  status: 'present' | 'absent';
}

export interface RecentActivity {
  type: 'attendance' | 'grade' | 'payment' | 'material';
  message: string;
  time: string;
}

export interface DataContextType {
  students: Student[];
  groups: Group[];
  materials: Material[];
  schedules: Schedule[];
  grades: Grade[];
  attendance: AttendanceRecord[];
  prices: Record<string, string>;
  addStudent: (student: Omit<Student, 'id' | 'code' | 'monthlyPayments' | 'grades' | 'attendance'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  addGroup: (group: Group) => void;
  updateGroup: (group: Group) => void;
  deleteGroup: (id: string) => void;
  addMaterial: (material: Material) => void;
  updateMaterial: (material: Material) => void;
  deleteMaterial: (id: string) => void;
  addSchedule: (schedule: Schedule) => void;
  updateSchedule: (schedule: Schedule) => void;
  deleteSchedule: (id: string) => void;
  addGrade: (grade: Grade) => void;
  updateGrade: (grade: Grade) => void;
  deleteGrade: (id: string) => void;
  addAttendance: (record: AttendanceRecord) => void;
  updateAttendance: (record: AttendanceRecord) => void;
  deleteAttendance: (id: string) => void;
  updatePrices: (prices: Record<string, string>) => void;
}
