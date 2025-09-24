export interface ParentSettings {
  login: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    studentCodeLabel: string;
    loginButton: string;
    quickLogin: string;
    phonePlaceholder: string;
    studentCodePlaceholder: string;
  };
  header: {
    welcome: string;
    logoutButton: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    cta: string;
    regularAttendance: string;
    attendanceRate: string;
    excellentGrades: string;
    averageScore: string;
    updatedBooklets: string;
    newBookletsCount: string;
    instantNotifications: string;
    newNotificationsCount: string;
  };
  studentInfo: {
    studentCode: string;
    studentClass: string;
  };
  selectors: {
    year: string;
    month: string;
    months: string[];
  };
  sections: {
    exams: {
      title: string;
      lastResult: string;
      subjects: {
        physics: string;
        chemistry: string;
        biology: string;
        mathematics: string;
      };
    };
    absence: {
      title: string;
      currentMonthAbsence: string;
      sessionAbsence: string;
      noAbsenceRecorded: string;
    };
    payments: {
      title: string;
      monthlyFee: string;
      feeForMonth: string;
      amount: string;
      paid: string;
      unpaid: string;
    };
    booklets: {
      title: string;
      subtitle: string;
    };
  };
  loading: string;
}
