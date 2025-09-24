export interface PlatformSettings {
  id: string;
  platformName: string;
  logo: {
    url: string;
    position: 'left' | 'center' | 'right';
  };
  colors: {
    primary: string;
    text: string;
    background: string;
    accent: string;
    contentTextColor?: string;
  };
  contactInfo: {
    phone: string;
    email: string;
    address: string;
    socialLinks: {
      facebook?: string;
      twitter?: string;
      instagram?: string;
      linkedin?: string;
    };
  };
  content: {
    description: string;
    welcomeMessage: string;
    footerText: string;
  };
  theme: 'modern' | 'classic' | 'minimal' | 'vibrant';
  selectedTeacherId?: string;
  typography: {
    fontFamily: string;
    headingSize: 'small' | 'medium' | 'large';
    bodySize: 'small' | 'medium' | 'large';
    lineHeight: 'tight' | 'normal' | 'relaxed';
    fontWeight: 'light' | 'normal' | 'medium' | 'bold';
  };
  pageContent: {
    header: {
      teacherImage: string;
      showTeacherImage: boolean;
      teacherImageSize?: 'small' | 'medium' | 'large';
      teacherImageWidth?: number;
      teacherImageHeight?: number;
      teacherImageBorderRadius?: number;
      teacherImageShape: 'circle' | 'square';
      academicAchievementTitle: string;
      academicAchievements: string[];
      workExperienceTitle: string;
      workExperiences: string[];
    };
    services: {
      title: string;
      items: {
        icon: string; // For future use, e.g., 'Users', 'Trophy'
        title: string;
        description: string;
      }[];
    };
    achievements: {
      title: string;
      stats: {
        value: string;
        label: string;
      }[];
    };
    testimonials: {
      title: string;
      items: {
        author: string;
        text: string;
      }[];
    };
    footer: {
      linksColumnTitle: string;
      links: { text: string; url: string; }[];
      materialsColumnTitle: string;
      materials: { text: string; url: string; }[];
      legalColumnTitle: string;
      legal: { text: string; url: string; }[];
      contactColumnTitle: string;
    }
  };
}
