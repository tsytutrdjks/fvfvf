import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { PlatformSettings } from '../types/PlatformSettings';

const API_URL = 'http://localhost:3001/api';

// Define a default structure for settings
const defaultSettings: PlatformSettings = {
  id: 'default',
  platformName: 'منصة تعليمية',
  logo: {
    url: 'https://via.placeholder.com/150',
    position: 'center',
  },
  colors: {
    primary: '#3B82F6',
    text: '#1F2937',
    background: '#F9FAFB',
    accent: '#10B981',
  },
  contactInfo: {
    phone: '123-456-7890',
    email: 'info@example.com',
    address: '123 شارع المعرفة، مدينة العلوم',
    socialLinks: {
      facebook: '#',
      twitter: '#',
      instagram: '#',
    },
  },
  content: {
    description: 'مدرس متخصص في تقديم تجربة تعليمية فريدة.',
    welcomeMessage: 'أهلاً بكم في منصتي التعليمية',
    footerText: '© 2024 جميع الحقوق محفوظة',
  },
  theme: 'modern',
  typography: {
    fontFamily: 'Tajawal, sans-serif',
    headingSize: 'large',
    bodySize: 'medium',
    lineHeight: 'normal',
    fontWeight: 'normal',
  },
  pageContent: {
    header: {
      teacherImage: 'https://via.placeholder.com/150',
      showTeacherImage: true,
      teacherImageSize: 'medium',
      teacherImageShape: 'circle',
      academicAchievementTitle: 'الإنجازات الأكاديمية',
      academicAchievements: ['بكالوريوس في الهندسة', 'ماجستير في علوم الحاسب'],
      workExperienceTitle: 'الخبرة العملية',
      workExperiences: ['5 سنوات في التدريس', '3 سنوات في تطوير المناهج'],
    },
    services: {
      title: 'خدماتنا',
      items: [
        { icon: 'Users', title: 'دروس خصوصية', description: 'جلسات فردية لتركيز أفضل.' },
        { icon: 'Trophy', title: 'مجموعات تقوية', description: 'لتحفيز الطلاب على التعلم.' },
        { icon: 'Clock', title: 'متابعة مستمرة', description: 'تقارير دورية عن مستوى الطالب.' },
      ],
    },
    achievements: {
      title: 'إنجازاتنا بالأرقام',
      stats: [
        { value: '100+', label: 'طالب متفوق' },
        { value: '500+', label: 'ساعة تدريس' },
        { value: '95%', label: 'نسبة النجاح' },
        { value: '10+', label: 'سنوات خبرة' },
      ],
    },
    testimonials: {
      title: 'آراء أولياء الأمور',
      items: [
        { author: 'أبو أحمد', text: 'شرح ممتاز ومتابعة رائعة.' },
        { author: 'أم سارة', text: 'ابنتي تحسنت كثيراً بفضل جهودكم.' },
      ],
    },
    footer: {
      linksColumnTitle: 'روابط سريعة',
      links: [{ text: 'الرئيسية', url: '#' }, { text: 'عن المدرس', url: '#' }],
      materialsColumnTitle: 'مواد تعليمية',
      materials: [{ text: 'ملخصات', url: '#' }, { text: 'واجبات', url: '#' }],
      legalColumnTitle: 'قانوني',
      legal: [{ text: 'سياسة الخصوصية', url: '#' }, { text: 'شروط الاستخدام', url: '#' }],
      contactColumnTitle: 'تواصل معنا',
    },
  },
};

interface PlatformContextType {
  settings: PlatformSettings;
  updateSettings: (newSettings: PlatformSettings, fileName?: string) => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

export const PlatformProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<PlatformSettings>(defaultSettings);

  const updateSettings = async (newSettings: PlatformSettings, fileName: string = 'settings.json') => {
    setSettings(newSettings);
    try {
      await fetch(`${API_URL}/settings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: newSettings, fileName }),
      });
    } catch (error) {
      console.error("Failed to save settings:", error);
    }
  };

  return (
    <PlatformContext.Provider value={{ settings, updateSettings }}>
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error('usePlatform must be used within a PlatformProvider');
  }
  return context;
};
