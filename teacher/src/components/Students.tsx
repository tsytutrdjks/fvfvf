import React, { useState, useMemo } from 'react';
import { Search, Plus, Users } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { StudentsTable } from './ui/StudentsTable';
import { AddStudentModal } from './ui/AddStudentModal';
import { useData } from '../context/DataContext';

export const Students: React.FC = () => {
  const { students } = useData();
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddStudent, setShowAddStudent] = useState(false);

  const levels = [
    { value: 'all', label: 'جميع المستويات' },
    { value: 'الصف الثالث الثانوي', label: 'الصف الثالث الثانوي' },
    { value: 'الصف الثاني الثانوي', label: 'الصف الثاني الثانوي' },
    { value: 'الصف الأول الثانوي', label: 'الصف الأول الثانوي' },
  ];

  const filteredStudents = useMemo(() => {
    let filtered = students;
    if (selectedLevel !== 'all') {
      filtered = filtered.filter((student) => student.level === selectedLevel);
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

  const getStudentCountByLevel = (level: string) => {
    return students.filter(student => student.level === level).length;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الطلاب</h1>
          <p className="text-gray-600 mt-1">معلومات وبيانات الطلاب المسجلين</p>
        </div>
        <button 
          onClick={() => setShowAddStudent(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Plus className="w-4 h-4" />
          إضافة طالب جديد
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">إجمالي الطلاب</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">الثالث الثانوي</p>
              <p className="text-2xl font-bold text-gray-900">{getStudentCountByLevel('الصف الثالث الثانوي')}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">الثاني الثانوي</p>
              <p className="text-2xl font-bold text-gray-900">{getStudentCountByLevel('الصف الثاني الثانوي')}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">الأول الثانوي</p>
              <p className="text-2xl font-bold text-gray-900">{getStudentCountByLevel('الصف الأول الثانوي')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث عن طالب..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <FilterSelect
            options={levels}
            value={selectedLevel}
            onChange={setSelectedLevel}
            placeholder="اختيار المستوى"
            icon={Users}
          />
        </div>

        <StudentsTable 
          students={filteredStudents}
        />
      </div>

      {showAddStudent && (
        <AddStudentModal
          onClose={() => setShowAddStudent(false)}
        />
      )}
    </div>
  );
};
