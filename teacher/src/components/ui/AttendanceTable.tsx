import React, { useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { AttendanceRecord, Student } from '../../types';

interface AttendanceTableProps {
  students: Student[];
}

export const AttendanceTable: React.FC<AttendanceTableProps> = ({ students }) => {
  const { attendance, addAttendance, updateAttendance } = useData();
  const sessions = Array.from({ length: 8 }, (_, i) => i + 1);

  const attendanceByStudentSession = useMemo(() => {
    const records: Record<string, Record<number, AttendanceRecord>> = {}; // studentId -> sessionNumber -> record
    attendance.forEach(record => {
      if (!records[record.studentId]) {
        records[record.studentId] = {};
      }
      records[record.studentId][record.sessionNumber] = record;
    });
    return records;
  }, [attendance]);

  const handleUpdateAttendance = (studentId: string, sessionNumber: number, status: 'present' | 'absent') => {
    const existingRecord = attendanceByStudentSession[studentId]?.[sessionNumber];

    if (existingRecord) {
      updateAttendance({ ...existingRecord, status });
    } else {
      addAttendance({
        id: crypto.randomUUID(),
        studentId,
        sessionNumber,
        status,
      });
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-max">
        <thead>
          <tr className="border-b">
            <th className="p-2 text-right">الطالب</th>
            {sessions.map(sessionNumber => (
              <th key={sessionNumber} className="p-2 text-center text-xs">
                {`الحصة ${sessionNumber}`}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id} className="border-b">
              <td className="p-2">{student.name}</td>
              {sessions.map(sessionNumber => {
                const record = attendanceByStudentSession[student.id]?.[sessionNumber];
                const status = record?.status;
                return (
                  <td key={sessionNumber} className="p-2 text-center">
                    <div className="flex justify-center gap-1">
                      <button
                        onClick={() => handleUpdateAttendance(student.id, sessionNumber, 'present')}
                        className={`px-2 py-1 text-sm rounded ${status === 'present' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                      >
                        صح
                      </button>
                      <button
                        onClick={() => handleUpdateAttendance(student.id, sessionNumber, 'absent')}
                        className={`px-2 py-1 text-sm rounded ${status === 'absent' ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                      >
                        غلط
                      </button>
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {students.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد طلاب للعرض
        </div>
      )}
    </div>
  );
};
