import React, { useState, useMemo } from 'react';
import { Search, Users, Download } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { AttendanceTable } from './ui/AttendanceTable';
import { useData } from '../context/DataContext';

export const Attendance: React.FC = () => {
  const { students } = useData();
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const levelOptions = [
    { value: 'all', label: 'جميع المستويات' },
    { value: 'الصف الثالث الثانوي', label: 'الصف الثالث الثانوي' },
    { value: 'الصف الثاني الثانوي', label: 'الصف الثاني الثانوي' },
    { value: 'الصف الأول الثانوي', label: 'الصف الأول الثانوي' },
  ];

  const filteredStudents = useMemo(() => {
    let filtered = students;
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(student => student.level === selectedLevel);
    }
    if (searchTerm) {
      filtered = filtered.filter(
        (student) =>
          student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          student.phone.includes(searchTerm) ||
          student.parentPhone.includes(searchTerm)
      );
    }
    return filtered;
  }, [students, selectedLevel, searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الحضور والغياب</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">تسجيل ومتابعة حضور الطلاب</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200">
          <Download className="w-4 h-4" />
          تصدير التقرير
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث عن طالب..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <FilterSelect
            options={levelOptions}
            value={selectedLevel}
            onChange={setSelectedLevel}
            placeholder="اختيار المستوى"
            icon={Users}
          />
        </div>

        <AttendanceTable 
          students={filteredStudents}
        />
      </div>
    </div>
  );
};
