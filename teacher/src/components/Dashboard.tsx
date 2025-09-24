import React, { useMemo } from 'react';
import { Users, UserCheck, BookOpen, CreditCard, TrendingUp, Calendar } from 'lucide-react';
import { StatsCard } from './ui/StatsCard';
import { useData } from '../context/DataContext';
import { RecentActivity } from '../types';

interface DashboardProps {
  teacherData: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ teacherData }) => {
  const { students, prices } = useData();

  const paymentStats = useMemo(() => {
    const levelToPriceKey: Record<string, string> = {
      grade1: 'First Year Secondary',
      grade2: 'Second Year Secondary',
      grade3: 'Third Year Secondary',
    };

    let pendingCount = 0;
    const currentMonthIndex = new Date().getMonth();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    students.forEach(student => {
      const priceKey = levelToPriceKey[student.level];
      const monthlyPrice = parseFloat(prices[priceKey] || '0');
      
      months.forEach((month, index) => {
        if (student.monthlyPayments && !student.monthlyPayments[month] && index === currentMonthIndex) {
          pendingCount++;
        }
      });
    });

    return { pendingCount };
  }, [students, prices]);

  const stats = [
    {
      title: 'إجمالي الطلاب',
      value: students.length.toString(),
      icon: Users,
      color: 'blue' as const,
      trend: '+12% من الشهر الماضي'
    },
    {
      title: 'الحضور اليوم',
      value: '142',
      icon: UserCheck,
      color: 'green' as const,
      trend: '91% معدل الحضور'
    },
    {
      title: 'الامتحانات هذا الأسبوع',
      value: '8',
      icon: BookOpen,
      color: 'purple' as const,
      trend: '3 امتحانات معلقة'
    },
    {
      title: 'المدفوعات المعلقة',
      value: paymentStats.pendingCount.toString(),
      icon: CreditCard,
      color: 'orange' as const,
      trend: 'بحاجة للمتابعة'
    }
  ];

  const recentActivities: RecentActivity[] = [
    // Mock data removed
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            مرحباً {teacherData?.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">إليك ملخص سريع لليوم</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>{new Date().toLocaleDateString('ar-EG', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">الأنشطة الأخيرة</h2>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'attendance' ? 'bg-green-500' :
                    activity.type === 'grade' ? 'bg-blue-500' :
                    activity.type === 'payment' ? 'bg-orange-500' : 'bg-purple-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.message}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">لا توجد أنشطة حديثة.</p>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">الفصول النشطة</h2>
          <div className="space-y-3">
            {/* Mock data removed */}
            <p className="text-sm text-gray-500 dark:text-gray-400">لا توجد فصول نشطة حالياً.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
