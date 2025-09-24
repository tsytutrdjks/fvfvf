import React, { useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { AddGroupModal } from './AddGroupModal';
import { useData } from '../../context/DataContext';
import { Group } from '../../types';

export const GroupsSettings: React.FC = () => {
  const { groups, deleteGroup } = useData();
  const [showAddGroupModal, setShowAddGroupModal] = useState(false);

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">إدارة المجموعات</h2>
        <button
          onClick={() => setShowAddGroupModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus className="w-4 h-4" />
          إضافة مجموعة
        </button>
      </div>
      <table className="w-full text-right">
        <thead>
          <tr className="border-b">
            <th className="p-2">اسم المجموعة</th>
            <th className="p-2">المستوى</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <tr key={group.id} className="border-b">
              <td className="p-2">{group.name}</td>
              <td className="p-2">{group.level}</td>
              <td className="p-2 flex gap-2">
                <button className="text-blue-600 hover:text-blue-800">
                  <Edit className="w-4 h-4" />
                </button>
                <button onClick={() => deleteGroup(group.id)} className="text-red-600 hover:text-red-800">
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showAddGroupModal && (
        <AddGroupModal
          onClose={() => setShowAddGroupModal(false)}
        />
      )}
    </div>
  );
};
