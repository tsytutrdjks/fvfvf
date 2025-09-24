import React, { useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import { SchedulingCalendar } from './ui/SchedulingCalendar';
import { AddScheduleModal } from './ui/AddScheduleModal';
import { useData } from '../context/DataContext';

export const Scheduling: React.FC = () => {
  const { schedules, groups } = useData();
  const [showAddModal, setShowAddModal] = useState(false);

  const calendarEvents = useMemo(() => {
    return schedules.map(schedule => {
      const group = groups.find(g => g.id === schedule.groupId);
      return {
        id: schedule.id,
        title: `${schedule.subject} - ${group ? group.name : 'N/A'}`,
        start: `${schedule.day}T${schedule.time}`, // This might need adjustment for fullcalendar
        allDay: false,
      };
    });
  }, [schedules, groups]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">المواعيد</h1>
          <p className="text-gray-600 mt-1">جدول مواعيد المجموعات</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          <Plus className="w-4 h-4" />
          إضافة موعد
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <SchedulingCalendar events={calendarEvents} />
      </div>
      {showAddModal && (
        <AddScheduleModal
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
};
