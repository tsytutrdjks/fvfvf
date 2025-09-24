import React, { useState, useMemo } from 'react';
import { Search, Upload, FileText, Download, Eye, Users } from 'lucide-react';
import { FilterSelect } from './ui/FilterSelect';
import { MaterialsTable } from './ui/MaterialsTable';
import { AddMaterialModal } from './ui/AddMaterialModal';
import { useData } from '../context/DataContext';

export const Materials: React.FC = () => {
  const { materials } = useData();
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const levels = [
    { value: 'all', label: 'جميع المستويات' },
    { value: 'الصف الثالث الثانوي', label: 'الصف الثالث الثانوي' },
    { value: 'الصف الثاني الثانوي', label: 'الصف الثاني الثانوي' },
    { value: 'الصف الأول الثانوي', label: 'الصف الأول الثانوي' },
  ];

  const filteredMaterials = useMemo(() => {
    let filtered = materials;
    if (selectedLevel !== 'all') {
      // Assuming material has a 'level' property, which is not currently in types.ts
      // For now, we'll filter by a dummy 'level' or skip this filter if not applicable.
      // If the user wants to add a 'level' to Material, we can do so.
      // For now, let's assume materials don't have a level for filtering.
      // filtered = filtered.filter((material) => material.level === selectedLevel);
    }
    if (searchTerm) {
      filtered = filtered.filter(
        (material) =>
          material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          material.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return filtered;
  }, [materials, selectedLevel, searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">المذكرات والملفات</h1>
          <p className="text-gray-600 mt-1">إدارة المواد التعليمية للطلاب</p>
        </div>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
        >
          <Upload className="w-4 h-4" />
          رفع ملف جديد
        </button>
      </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <FileText className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">إجمالي المواد</p>
                <p className="text-2xl font-bold text-gray-900">{materials.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <Download className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">إجمالي التحميلات</p>
                <p className="text-2xl font-bold text-gray-900">0</p> {/* Placeholder for now */}
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="flex items-center gap-3">
              <Eye className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">مواد هذا الأسبوع</p>
                <p className="text-2xl font-bold text-gray-900">0</p> {/* Placeholder for now */}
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
                  placeholder="البحث في المواد..."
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

          <MaterialsTable 
            materials={filteredMaterials}
          />
        </div>

        {showUploadModal && (
          <AddMaterialModal
            onClose={() => setShowUploadModal(false)}
          />
        )}
      </div>
    );
  };
