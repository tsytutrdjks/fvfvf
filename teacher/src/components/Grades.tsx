import React, { useState, useMemo } from 'react';
import { Search, Plus, BookOpen, TrendingUp } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { GradesTable } from './ui/GradesTable';
import { CreateQuizModal } from './ui/CreateQuizModal';
import { AddGradeModal } from './ui/AddGradeModal';
import { useData } from '../context/DataContext';

export const Grades: React.FC = () => {
  const { grades, students, materials } = useData();
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateQuiz, setShowCreateQuiz] = useState(false);
  const [showAddGrade, setShowAddGrade] = useState(false);

  const levelOptions = [
    { value: 'all', label: 'جميع المستويات' },
    { value: 'الصف الثالث الثانوي', label: 'الصف الثالث الثانوي' },
    { value: 'الصف الثاني الثانوي', label: 'الصف الثاني الثانوي' },
    { value: 'الصف الأول الثانوي', label: 'الصف الأول الثانوي' },
  ];

  const materialOptions = useMemo(() => {
    const options = materials.map(material => ({
      value: material.id,
      label: material.name,
    }));
    return [{ value: 'all', label: 'جميع المواد/الامتحانات' }, ...options];
  }, [materials]);

  const filteredGrades = useMemo(() => {
    let filtered = grades;

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(grade => {
        const student = students.find(s => s.id === grade.studentId);
        return student && student.level === selectedLevel;
      });
    }

    if (selectedMaterial !== 'all') {
      filtered = filtered.filter(grade => grade.materialId === selectedMaterial);
    }

    if (searchTerm) {
      filtered = filtered.filter(grade => {
        const student = students.find(s => s.id === grade.studentId);
        const material = materials.find(m => m.id === grade.materialId);
        return (
          (student && student.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (material && material.name.toLowerCase().includes(searchTerm.toLowerCase()))
        );
      });
    }
    return filtered;
  }, [grades, students, materials, selectedLevel, searchTerm, selectedMaterial]);

  const averageGrade = useMemo(() => {
    if (grades.length === 0) return 0;
    const totalScore = grades.reduce((sum, grade) => sum + grade.score, 0);
    const totalPossible = grades.reduce((sum, grade) => sum + grade.total, 0);
    return totalPossible > 0 ? ((totalScore / totalPossible) * 100).toFixed(2) : 0;
  }, [grades]);

  const highestGrade = useMemo(() => {
    if (grades.length === 0) return 0;
    return Math.max(...grades.map(grade => grade.score));
  }, [grades]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">الدرجات والتقييمات</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">إدارة درجات الطلاب والامتحانات</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowCreateQuiz(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            إنشاء امتحان جديد
          </button>
          <button 
            onClick={() => setShowAddGrade(true)}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
            إضافة درجة
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">متوسط الدرجات</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{averageGrade}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-green-600 dark:text-green-400" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">أعلى درجة</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{highestGrade}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 dark:text-orange-400" />
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">إجمالي الدرجات</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{grades.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث عن طالب أو مادة..."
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
            icon={BookOpen}
          />
          
          <FilterSelect
            options={materialOptions}
            value={selectedMaterial}
            onChange={setSelectedMaterial}
            placeholder="اختيار المادة/الامتحان"
            icon={BookOpen}
          />
        </div>

        <GradesTable 
          grades={filteredGrades}
        />
      </div>

      {showCreateQuiz && (
        <CreateQuizModal onClose={() => setShowCreateQuiz(false)} />
      )}
      {showAddGrade && (
        <AddGradeModal
          onClose={() => setShowAddGrade(false)}
        />
      )}
    </div>
  );
};
