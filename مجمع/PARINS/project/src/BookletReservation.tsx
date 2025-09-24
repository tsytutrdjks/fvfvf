import React, { useState } from 'react';

interface Booklet {
  id: number;
  name: string;
  reserved: boolean;
  received: boolean;
  reservationDate?: string; // Optional reservation date
}

const BookletReservation: React.FC = () => {
  const [booklets] = useState<Booklet[]>([
    { id: 1, name: 'ملزمة الباب الأول', reserved: true, received: false, reservationDate: '2024-01-10' },
    { id: 2, name: 'ملزمة الباب الثاني', reserved: true, received: true, reservationDate: '2024-01-05' },
    { id: 3, name: 'ملزمة الباب الثالث', reserved: false, received: false },
    { id: 4, name: 'ملزمة الباب الرابع', reserved: true, received: false, reservationDate: '2024-01-15' },
  ]);

  return (
    <div className="p-4">
      <table className="min-w-full bg-transparent">
        <thead>
          <tr className="text-right">
            <th className="py-2 px-4 border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">اسم الملزمة</th>
            <th className="py-2 px-4 border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">حالة الحجز</th>
            <th className="py-2 px-4 border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">تاريخ الحجز</th>
            <th className="py-2 px-4 border-b border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">حالة الاستلام</th>
          </tr>
        </thead>
        <tbody>
          {booklets.map(booklet => (
            <tr key={booklet.id} className="text-right hover:bg-gray-50 dark:hover:bg-gray-700/50">
              <td className="py-3 px-4 border-b border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">{booklet.name}</td>
              <td className="py-3 px-4 border-b border-gray-200 dark:border-gray-700">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  booklet.reserved 
                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' 
                    : 'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200'
                }`}>
                  {booklet.reserved ? 'محجوز' : 'غير محجوز'}
                </span>
              </td>
              <td className="py-3 px-4 border-b border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                {booklet.reservationDate || '—'}
              </td>
              <td className="py-3 px-4 border-b border-gray-200 dark:border-gray-700">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  booklet.received 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {booklet.received ? 'تم الاستلام' : 'لم يتم الاستلام'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookletReservation;
