import React, { useState, useEffect } from 'react';
import { Moon, Sun, Mail, Phone, MapPin, Calendar, Trophy, BookOpen, Users, Clock, Star, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

// Define the type for the settings object
interface PlatformSettings {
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

// Deep merge utility function (copied from PlatformContext for consistency)
function deepMerge<T extends object>(target: T, source: Partial<T>): T {
  const output = { ...target };

  if (target && typeof target === 'object' && source && typeof source === 'object') {
    Object.keys(source).forEach(key => {
      if (source[key as keyof T] && typeof source[key as keyof T] === 'object' && !Array.isArray(source[key as keyof T]) && target[key as keyof T] && typeof target[key as keyof T] === 'object' && !Array.isArray(target[key as keyof T])) {
        output[key as keyof T] = deepMerge(target[key as keyof T] as object, source[key as keyof T] as object) as T[keyof T];
      } else {
        output[key as keyof T] = source[key as keyof T] as T[keyof T];
      }
    });
  }

  return output;
}


function App() {
  const [settings, setSettings] = useState<PlatformSettings | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const isPreview = new URLSearchParams(window.location.search).get('preview') === 'true';

  const handleContentChange = (path: string, value: string) => {
    if (isPreview && window.parent) {
      const message = {
        type: 'UPDATE_CONTENT',
        payload: { path, value },
      };
      window.parent.postMessage(message, 'http://localhost:5174'); // Send to admin app
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isPreview = params.get('preview') === 'true';

    if (isPreview) {
      const handleMessage = (event: MessageEvent) => {
        if (event.origin !== 'http://localhost:5174') { // Admin app's origin
          // For security, only accept messages from the admin app's origin
          return;
        }
        if (event.data && event.data.type === 'UPDATE_SETTINGS') {
          setSettings(event.data.settings);
        } else if (event.data && event.data.type === 'UPDATE_CONTENT') {
          const { path, value } = event.data.payload;
          setSettings(prevSettings => {
            if (!prevSettings) return null;
            const newSettings = { ...prevSettings };
            // Simple deep update for now, can be made more robust
            const pathParts = path.split('.');
            let current: any = newSettings;
            for (let i = 0; i < pathParts.length - 1; i++) {
              current = current[pathParts[i]];
            }
            current[pathParts[pathParts.length - 1]] = value;
            return newSettings;
          });
        }
      };

      window.addEventListener('message', handleMessage);

      return () => {
        window.removeEventListener('message', handleMessage);
      };
    } else {
      const teacherEmail = params.get('teacher');
      const settingsFile = teacherEmail ? `settings-${teacherEmail}.json` : 'settings.json';

      fetch(`/${settingsFile}`)
        .then(response => {
          if (response.ok) {
            return response.json();
          }
          if (teacherEmail) {
            return fetch('/settings.json').then(res => res.json());
          }
          return Promise.reject('No settings file found');
        })
        .then(data => {
          setSettings(data);
        })
        .catch(error => {
          console.error("Could not load settings:", error);
          // Optionally, set to some minimal default settings or show an error state
          setSettings(null);
        });
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (!settings) {
    return <div>Loading...</div>;
  }

  const {
    platformName,
    logo,
    colors,
    contactInfo,
    content,
    typography,
    pageContent
  } = settings;

  const headingSizeClass = {
    small: 'text-3xl',
    medium: 'text-4xl',
    large: 'text-5xl',
  }[typography.headingSize];

  const bodySizeClass = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  }[typography.bodySize];

  const lineHeightClass = {
    tight: 'leading-tight',
    normal: 'leading-normal',
    relaxed: 'leading-relaxed',
  }[typography.lineHeight];

  const fontWeightClass = {
    light: 'font-light',
    normal: 'font-normal',
    medium: 'font-medium',
    bold: 'font-bold',
  }[typography.fontWeight];

  return (
    <div style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: typography.fontFamily,
      }}
      className={`min-h-screen transition-colors duration-300 ${fontWeightClass} ${bodySizeClass} ${lineHeightClass}`}
      dir="rtl"
    >
      <style>{`
        :root {
          --primary-color: ${colors.primary};
          --accent-color: ${colors.accent};
        }
      `}</style>

      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg transition-colors duration-300`}>
        <div className="container mx-auto px-6 py-8">
          <div className={`flex justify-between items-center mb-8`}>
            <div style={{ textAlign: logo.position }} className="w-full">
              <img src={logo.url} alt="Logo" className="h-12 inline-block" />
            </div>
            <button
              onClick={toggleDarkMode}
              className={`p-4 rounded-full transition-colors duration-300 ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <Sun className="w-7 h-7" /> : <Moon className="w-7 h-7" />}
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {pageContent.header.showTeacherImage && (
              <div className="md:col-span-1 flex justify-center">
                <div className="relative">
                  <img
                    src={pageContent.header.teacherImage}
                    alt="صورة المدرس"
                    className="object-cover shadow-xl"
                    style={{
                      borderColor: colors.primary,
                      width: `${pageContent.header.teacherImageWidth || 192}px`,
                      height: `${pageContent.header.teacherImageHeight || 192}px`,
                      borderRadius: `${pageContent.header.teacherImageBorderRadius || 8}px`,
                    }}
                  />
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.accent }}>
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            )}
            
            <div className="md:col-span-2 text-center md:text-right space-y-4">
              <h2 
                className={`${headingSizeClass} font-bold mb-2`} 
                style={{ color: colors.contentTextColor || colors.primary }}
                contentEditable={isPreview}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleContentChange('platformName', e.currentTarget.textContent || '')}
              >
                {platformName}
              </h2>
              <p 
                className={`text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-4`}
                style={{ color: colors.contentTextColor }}
                contentEditable={isPreview}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleContentChange('content.description', e.currentTarget.textContent || '')}
              >
                {content.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 text-base">
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
                  <h3 className="text-lg font-bold mb-2" style={{ color: colors.contentTextColor || colors.primary }}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('pageContent.header.academicAchievementTitle', e.currentTarget.textContent || '')}
                  >
                    {pageContent.header.academicAchievementTitle}
                  </h3>
                  {pageContent.header.academicAchievements.map((item, index) => (
                    <p key={index} className="mb-1"
                      style={{ color: colors.contentTextColor }}
                      contentEditable={isPreview}
                      suppressContentEditableWarning={true}
                      onBlur={(e) => {
                        const newAchievements = [...pageContent.header.academicAchievements];
                        newAchievements[index] = e.currentTarget.textContent || '';
                        handleContentChange(`pageContent.header.academicAchievements.${index}`, newAchievements[index]);
                      }}
                    >
                      • {item}
                    </p>
                  ))}
                </div>
                
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-green-50'}`}>
                  <h3 className="text-lg font-bold mb-2" style={{ color: colors.contentTextColor || colors.accent }}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('pageContent.header.workExperienceTitle', e.currentTarget.textContent || '')}
                  >
                    {pageContent.header.workExperienceTitle}
                  </h3>
                  {pageContent.header.workExperiences.map((item, index) => (
                    <p key={index} className="mb-1"
                      style={{ color: colors.contentTextColor }}
                      contentEditable={isPreview}
                      suppressContentEditableWarning={true}
                      onBlur={(e) => {
                        const newExperiences = [...pageContent.header.workExperiences];
                        newExperiences[index] = e.currentTarget.textContent || '';
                        handleContentChange(`pageContent.header.workExperiences.${index}`, newExperiences[index]);
                      }}
                    >
                      • {item}
                    </p>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-center md:justify-start gap-4 mt-6">
                <div className="flex items-center gap-2 text-base">
                  <Mail className="w-5 h-5" style={{ color: colors.primary }} />
                  <span
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('contactInfo.email', e.currentTarget.textContent || '')}
                  >
                    {contactInfo.email}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-base">
                  <Phone className="w-5 h-5" style={{ color: colors.accent }} />
                  <span
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('contactInfo.phone', e.currentTarget.textContent || '')}
                  >
                    {contactInfo.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Welcome Message */}
        <section className="mb-16 text-center">
          <h3 
            className={`${headingSizeClass} font-bold mb-4`} 
            style={{ color: colors.contentTextColor || colors.primary }}
            contentEditable={isPreview}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleContentChange('content.welcomeMessage', e.currentTarget.textContent || '')}
          >
            {content.welcomeMessage}
          </h3>
        </section>

        {/* Services Section */}
        <section className="mb-16">
          <h3 className={`${headingSizeClass} font-bold text-center mb-8`} style={{ color: colors.contentTextColor || colors.primary }}
            contentEditable={isPreview}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleContentChange('pageContent.services.title', e.currentTarget.textContent || '')}
          >
            {pageContent.services.title}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pageContent.services.items.map((service, index) => (
              <div key={index} className={`p-6 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${colors.primary}20`}}>
                    {service.icon === 'Users' && <Users className="w-8 h-8" style={{ color: colors.primary }} />}
                    {service.icon === 'Trophy' && <Trophy className="w-8 h-8" style={{ color: colors.accent }} />}
                    {service.icon === 'Clock' && <Clock className="w-8 h-8 text-purple-600" />}
                  </div>
                  <h4 className="text-2xl font-bold mb-3" style={{ color: colors.contentTextColor || colors.primary }}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange(`pageContent.services.items.${index}.title`, e.currentTarget.textContent || '')}
                  >
                    {service.title}
                  </h4>
                  <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    style={{ color: colors.contentTextColor }}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange(`pageContent.services.items.${index}.description`, e.currentTarget.textContent || '')}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Statistics Section */}
        <section className="mb-16">
          <div className={`p-8 rounded-2xl text-white`} style={{ background: `linear-gradient(to right, ${colors.primary}, ${colors.accent})` }}>
            <h3 className={`${headingSizeClass} font-bold text-center mb-8`}
              contentEditable={isPreview}
              suppressContentEditableWarning={true}
              onBlur={(e) => handleContentChange('pageContent.achievements.title', e.currentTarget.textContent || '')}
            >
              {pageContent.achievements.title}
            </h3>
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {pageContent.achievements.stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-5xl font-bold mb-2"
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange(`pageContent.achievements.stats.${index}.value`, e.currentTarget.textContent || '')}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xl opacity-90"
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange(`pageContent.achievements.stats.${index}.label`, e.currentTarget.textContent || '')}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-16">
          <h3 className={`${headingSizeClass} font-bold text-center mb-8`} style={{ color: colors.primary }}
            contentEditable={isPreview}
            suppressContentEditableWarning={true}
            onBlur={(e) => handleContentChange('pageContent.testimonials.title', e.currentTarget.textContent || '')}
          >
            {pageContent.testimonials.title}
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {pageContent.testimonials.items.map((testimonial, index) => (
              <div key={index} className={`p-6 rounded-xl shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} transition-colors duration-300`}>
                <div className="flex items-center mb-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: index % 2 === 0 ? colors.primary : colors.accent }}>
                    {testimonial.author.charAt(0)}
                  </div>
                  <div className="mr-4">
                    <h4 className="text-lg font-bold"
                      contentEditable={isPreview}
                      suppressContentEditableWarning={true}
                      onBlur={(e) => handleContentChange(`pageContent.testimonials.items.${index}.author`, e.currentTarget.textContent || '')}
                    >
                      {testimonial.author}
                    </h4>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                  contentEditable={isPreview}
                  suppressContentEditableWarning={true}
                  onBlur={(e) => handleContentChange(`pageContent.testimonials.items.${index}.text`, e.currentTarget.textContent || '')}
                >
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-white border-t border-gray-200'} transition-colors duration-300`}>
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4" style={{ color: colors.primary }}
                contentEditable={isPreview}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleContentChange('pageContent.footer.linksColumnTitle', e.currentTarget.textContent || '')}
              >
                {pageContent.footer.linksColumnTitle}
              </h4>
              <ul className="space-y-2">
                {pageContent.footer.links.map((link, index) => (
                  <li key={index}>
                    <a href={link.url} className={`text-base hover:text-blue-600 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                      contentEditable={isPreview}
                      suppressContentEditableWarning={true}
                      onBlur={(e) => handleContentChange(`pageContent.footer.links.${index}.text`, e.currentTarget.textContent || '')}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4" style={{ color: colors.primary }}
                contentEditable={isPreview}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleContentChange('pageContent.footer.materialsColumnTitle', e.currentTarget.textContent || '')}
              >
                {pageContent.footer.materialsColumnTitle}
              </h4>
              <ul className="space-y-2">
                {pageContent.footer.materials.map((material, index) => (
                  <li key={index}>
                    <a href={material.url} className={`text-base hover:text-blue-600 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                      contentEditable={isPreview}
                      suppressContentEditableWarning={true}
                      onBlur={(e) => handleContentChange(`pageContent.footer.materials.${index}.text`, e.currentTarget.textContent || '')}
                    >
                      {material.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4" style={{ color: colors.primary }}
                contentEditable={isPreview}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleContentChange('pageContent.footer.legalColumnTitle', e.currentTarget.textContent || '')}
              >
                {pageContent.footer.legalColumnTitle}
              </h4>
              <ul className="space-y-2">
                {pageContent.footer.legal.map((legalItem, index) => (
                  <li key={index}>
                    <a href={legalItem.url} className={`text-base hover:text-blue-600 transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                      contentEditable={isPreview}
                      suppressContentEditableWarning={true}
                      onBlur={(e) => handleContentChange(`pageContent.footer.legal.${index}.text`, e.currentTarget.textContent || '')}
                    >
                      {legalItem.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-4" style={{ color: colors.primary }}
                contentEditable={isPreview}
                suppressContentEditableWarning={true}
                onBlur={(e) => handleContentChange('pageContent.footer.contactColumnTitle', e.currentTarget.textContent || '')}
              >
                {pageContent.footer.contactColumnTitle}
              </h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6" style={{ color: colors.primary }} />
                  <span className={`text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('contactInfo.address', e.currentTarget.textContent || '')}
                  >
                    {contactInfo.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6" style={{ color: colors.accent }} />
                  <span className={`text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('contactInfo.phone', e.currentTarget.textContent || '')}
                  >
                    {contactInfo.phone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6" style={{ color: colors.primary }} />
                  <span className={`text-base ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    contentEditable={isPreview}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => handleContentChange('contactInfo.email', e.currentTarget.textContent || '')}
                  >
                    {contactInfo.email}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-3 mt-4">
                {contactInfo.socialLinks.facebook && <a href={contactInfo.socialLinks.facebook} className="w-12 h-12 text-white rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: colors.primary }}><Facebook className="w-6 h-6" /></a>}
                {contactInfo.socialLinks.twitter && <a href={contactInfo.socialLinks.twitter} className="w-12 h-12 text-white rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: colors.primary }}><Twitter className="w-6 h-6" /></a>}
                {contactInfo.socialLinks.instagram && <a href={contactInfo.socialLinks.instagram} className="w-12 h-12 text-white rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: colors.primary }}><Instagram className="w-6 h-6" /></a>}
                {contactInfo.socialLinks.linkedin && <a href={contactInfo.socialLinks.linkedin} className="w-12 h-12 text-white rounded-full flex items-center justify-center transition-colors" style={{ backgroundColor: colors.primary }}><Linkedin className="w-6 h-6" /></a>}
              </div>
            </div>
          </div>
          
          <div className={`mt-8 pt-8 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'} text-center`}>
            <p 
              className={`text-base ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
              contentEditable={isPreview}
              suppressContentEditableWarning={true}
              onBlur={(e) => handleContentChange('content.footerText', e.currentTarget.textContent || '')}
            >
              {content.footerText}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
