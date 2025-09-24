export const gradeOptions = [
  { value: 'all', label: 'جميع الصفوف' },
  { value: 'grade1-prep', label: 'الأول الإعدادي' },
  { value: 'grade2-prep', label: 'الثاني الإعدادي' },
  { value: 'grade3-prep', label: 'الثالث الإعدادي' },
  { value: 'grade1-sec', label: 'الأول الثانوي' },
  { value: 'grade2-sec', label: 'الثاني الثانوي' },
  { value: 'grade3-sec', label: 'الثالث الثانوي' },
];

export const getClassLabel = (classCode: string): string => {
  switch (classCode) {
    case 'grade1-prep': return 'الأول الإعدادي';
    case 'grade2-prep': return 'الثاني الإعدادي';
    case 'grade3-prep': return 'الثالث الإعدادي';
    case 'grade1-sec': return 'الأول الثانوي';
    case 'grade2-sec': return 'الثاني الثانوي';
    case 'grade3-sec': return 'الثالث الثانوي';
    default: return classCode;
  }
};

export const getGradeColor = (grade: number): string => {
  if (grade >= 90) return 'text-green-700 bg-green-50 dark:text-green-400 dark:bg-green-900/20';
  if (grade >= 80) return 'text-blue-700 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/20';
  if (grade >= 70) return 'text-orange-700 bg-orange-50 dark:text-orange-400 dark:bg-orange-900/20';
  return 'text-red-700 bg-red-50 dark:text-red-400 dark:bg-red-900/20';
};