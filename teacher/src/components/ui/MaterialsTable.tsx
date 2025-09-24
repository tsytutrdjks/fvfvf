import React from 'react';
import { FileText, Download, Eye, Trash2 } from 'lucide-react';
import { Material } from '../../types';
import { useData } from '../../context/DataContext';

interface MaterialsTableProps {
  materials: Material[];
}

export const MaterialsTable: React.FC<MaterialsTableProps> = ({ materials }) => {
  const { deleteMaterial } = useData();

  const getFileIcon = (name: string) => {
    // Basic logic to determine icon based on file extension or name
    if (name.toLowerCase().includes('pdf')) return <FileText className="w-5 h-5 text-red-600" />;
    if (name.toLowerCase().includes('word') || name.toLowerCase().includes('doc')) return <FileText className="w-5 h-5 text-blue-600" />;
    if (name.toLowerCase().includes('powerpoint') || name.toLowerCase().includes('ppt')) return <FileText className="w-5 h-5 text-orange-600" />;
    return <FileText className="w-5 h-5 text-gray-600" />;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-right py-3 px-4 font-semibold text-gray-700">اسم المادة</th>
            <th className="text-right py-3 px-4 font-semibold text-gray-700">الوصف</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">السعر</th>
            <th className="text-center py-3 px-4 font-semibold text-gray-700">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {materials.map((material) => (
            <tr key={material.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  {getFileIcon(material.name)}
                  <div>
                    <div className="font-medium text-gray-900">{material.name}</div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4">
                <span className="text-sm text-gray-600">{material.description}</span>
              </td>
              <td className="py-4 px-4 text-center">
                <span className="text-sm text-gray-600">{material.price} EGP</span>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="p-2 hover:bg-blue-50 text-gray-400 hover:text-blue-600 rounded-lg transition-colors duration-200"
                    title="معاينة"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  
                  <button
                    className="p-2 hover:bg-green-50 text-gray-400 hover:text-green-600 rounded-lg transition-colors duration-200"
                    title="تحميل"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => deleteMaterial(material.id)}
                    className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-colors duration-200"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {materials.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          لا توجد مواد للعرض
        </div>
      )}
    </div>
  );
};
