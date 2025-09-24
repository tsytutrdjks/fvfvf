import React, { useState, useEffect } from 'react';
import { 
  Palette, Type, Image, Phone, Mail, MapPin, 
  Facebook, Twitter, Instagram, Linkedin, Save,
  Upload, AlignLeft, AlignCenter, AlignRight, Eye, User, ChevronDown, Trash2, FileText, LayoutDashboard
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { useTeacher } from '../context/TeacherContext';
import { PlatformPreview } from './PlatformPreview';
import { ParentSettings } from '../types/ParentSettings';

export function PlatformCustomization() {
  const { settings, updateSettings } = usePlatform();
  const { teachers } = useTeacher();
  const [activeSection, setActiveSection] = useState<'teacher' | 'general' | 'colors' | 'contact' | 'content' | 'pageContent' | 'parentDashboard' | 'preview' | 'typography'>('teacher');
  const [tempSettings, setTempSettings] = useState(settings);
  const [parentDashboardSettings, setParentDashboardSettings] = useState<ParentSettings | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>('');
  const [showTeacherDropdown, setShowTeacherDropdown] = useState(false);

  useEffect(() => {
    if (activeSection === 'parentDashboard') {
      fetch('/parent-settings.json')
        .then(response => {
          if (response.ok) {
            return response.json();
          }
          throw new Error('Failed to load parent-settings.json');
        })
        .then(data => setParentDashboardSettings(data))
        .catch(error => {
          console.error("Error loading parent-settings.json:", error);
          setParentDashboardSettings(null); // Or load a default structure
        });
    } else if (selectedTeacherId) {
      const teacher = teachers.find(t => t.id === selectedTeacherId);
      if (teacher) {
        fetch(`/settings-${teacher.email}.json`)
          .then(response => {
            if (response.ok) {
              return response.json();
            }
            return settings;
          })
          .then(data => {
            setTempSettings(data);
          })
          .catch(() => {
            setTempSettings(settings);
          });
      }
    } else {
      setTempSettings(settings);
    }
  }, [selectedTeacherId, teachers, settings, activeSection]);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (activeSection === 'parentDashboard' && parentDashboardSettings) {
      try {
        const response = await fetch('/api/save-parent-settings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(parentDashboardSettings),
        });

        if (!response.ok) {
          throw new Error('Failed to save parent settings');
        }
        alert('Parent dashboard settings saved successfully!');
      } catch (error) {
        console.error("Error saving parent-settings.json:", error);
        alert('Failed to save parent dashboard settings.');
      }
    } else if (selectedTeacherId) {
      const teacher = teachers.find(t => t.id === selectedTeacherId);
      if (teacher) {
        updateSettings({ ...tempSettings }, `settings-${teacher.email}.json`);
      }
    }
    setIsSaving(false);
  };

  const predefinedThemes = {
    modern: {
      primary: '#3B82F6',
      text: '#1F2937',
      background: '#F8FAFC',
      accent: '#10B981'
    },
    classic: {
      primary: '#1E40AF',
      text: '#374151',
      background: '#FFFFFF',
      accent: '#DC2626'
    },
    minimal: {
      primary: '#6B7280',
      text: '#111827',
      background: '#FAFAFA',
      accent: '#F59E0B'
    },
    vibrant: {
      primary: '#EC4899',
      text: '#1F2937',
      background: '#FEF7FF',
      accent: '#8B5CF6'
    }
  };

  const applyTheme = (theme: keyof typeof predefinedThemes) => {
    setTempSettings(prev => ({
      ...prev,
      theme,
      colors: predefinedThemes[theme]
    }));
  };

  const sections = [
    { id: 'teacher', label: 'Select Teacher', icon: User },
    { id: 'parentDashboard', label: 'Parent Dashboard Content', icon: LayoutDashboard },
    { id: 'general', label: 'General', icon: Type },
    { id: 'colors', label: 'Colors & Theme', icon: Palette },
    { id: 'typography', label: 'Typography', icon: Type },
    { id: 'contact', label: 'Contact Info', icon: Phone },
    { id: 'content', label: 'Content', icon: Type },
    { id: 'pageContent', label: 'Page Content', icon: FileText },
    { id: 'preview', label: 'Preview', icon: Eye }
  ];

  const selectedTeacher = teachers.find(t => t.id === selectedTeacherId);
  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/20">
        <div className="flex flex-wrap gap-1">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-3 rounded-lg font-medium transition-all duration-300 text-xs sm:text-sm ${
                activeSection === section.id
                  ? 'bg-white text-blue-900 shadow-lg'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <section.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{section.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={`bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 sm:p-6`}>
        {activeSection === 'teacher' && (
          <div className="space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Select Teacher to Customize</h3>
            
            {teachers.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-blue-300" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">No Teachers Added</h4>
                <p className="text-blue-200">Add teachers first to customize their platforms</p>
              </div>
            ) : (
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-3">
                  Choose Teacher Platform to Customize
                </label>
                
                {/* Teacher Selection Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowTeacherDropdown(!showTeacherDropdown)}
                    className="w-full flex items-center justify-between px-4 py-4 bg-white/5 border border-white/20 rounded-xl text-white hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      {selectedTeacher ? (
                        <>
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <div className="text-left">
                            <p className="font-medium">{selectedTeacher.name}</p>
                            <p className="text-sm text-blue-200">{selectedTeacher.subject} • {selectedTeacher.domain}</p>
                          </div>
                        </>
                      ) : (
                        <span className="text-blue-300">Select a teacher...</span>
                      )}
                    </div>
                    <ChevronDown className={`w-5 h-5 text-blue-300 transition-transform duration-200 ${showTeacherDropdown ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {showTeacherDropdown && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden z-10">
                      {teachers.map((teacher) => (
                        <button
                          key={teacher.id}
                          onClick={() => {
                            setSelectedTeacherId(teacher.id);
                            setShowTeacherDropdown(false);
                          }}
                          className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-white/10 transition-all duration-200 text-left"
                        >
                          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-medium truncate">{teacher.name}</p>
                            <p className="text-blue-200 text-sm truncate">{teacher.subject} • {teacher.domain}</p>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs ${
                            teacher.status === 'active' 
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-red-500/20 text-red-300'
                          }`}>
                            {teacher.status}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {selectedTeacher && (
                  <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{selectedTeacher.name}</h4>
                        <p className="text-blue-200 text-sm">{selectedTeacher.subject}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <span className="text-blue-200">Domain:</span>
                        <span className="text-white font-mono">{selectedTeacher.domain}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-blue-200">Website:</span>
                        <a 
                          href={selectedTeacher.websiteUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 transition-colors truncate"
                        >
                          {selectedTeacher.websiteUrl}
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeSection === 'parentDashboard' && (
          parentDashboardSettings ? (
            <div className="space-y-6">
              <h3 className="text-lg sm:text-xl font-bold text-white">Parent Dashboard Content</h3>
              <p className="text-blue-200 text-sm">Edit the content for the parent dashboard.</p>

              {/* Login Section */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Login Section</h4>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Title</label>
                  <input type="text" value={parentDashboardSettings.login.title} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, title: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Subtitle</label>
                  <input type="text" value={parentDashboardSettings.login.subtitle} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, subtitle: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Phone Label</label>
                  <input type="text" value={parentDashboardSettings.login.phoneLabel} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, phoneLabel: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Student Code Label</label>
                  <input type="text" value={parentDashboardSettings.login.studentCodeLabel} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, studentCodeLabel: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Login Button Text</label>
                  <input type="text" value={parentDashboardSettings.login.loginButton} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, loginButton: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Quick Login Text</label>
                  <input type="text" value={parentDashboardSettings.login.quickLogin} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, quickLogin: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Phone Placeholder</label>
                  <input type="text" value={parentDashboardSettings.login.phonePlaceholder} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, phonePlaceholder: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Student Code Placeholder</label>
                  <input type="text" value={parentDashboardSettings.login.studentCodePlaceholder} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, login: { ...prev.login, studentCodePlaceholder: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
              </div>

              {/* Header Section */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Header Section</h4>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Welcome Message</label>
                  <input type="text" value={parentDashboardSettings.header.welcome} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, header: { ...prev.header, welcome: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Logout Button Text</label>
                  <input type="text" value={parentDashboardSettings.header.logoutButton} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, header: { ...prev.header, logoutButton: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
              </div>

              {/* Hero Section */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Hero Section</h4>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Title</label>
                  <input type="text" value={parentDashboardSettings.hero.title} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, title: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Subtitle</label>
                  <input type="text" value={parentDashboardSettings.hero.subtitle} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, subtitle: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Description</label>
                  <textarea value={parentDashboardSettings.hero.description} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, description: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" rows={3} />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Features (one per line)</label>
                  <textarea value={parentDashboardSettings.hero.features.join('\n')} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, features: e.target.value.split('\n') } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" rows={4} />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">CTA Text</label>
                  <input type="text" value={parentDashboardSettings.hero.cta} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, cta: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Regular Attendance Text</label>
                  <input type="text" value={parentDashboardSettings.hero.regularAttendance} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, regularAttendance: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Attendance Rate Text</label>
                  <input type="text" value={parentDashboardSettings.hero.attendanceRate} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, attendanceRate: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Excellent Grades Text</label>
                  <input type="text" value={parentDashboardSettings.hero.excellentGrades} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, excellentGrades: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Average Score Text</label>
                  <input type="text" value={parentDashboardSettings.hero.averageScore} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, averageScore: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Updated Booklets Text</label>
                  <input type="text" value={parentDashboardSettings.hero.updatedBooklets} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, updatedBooklets: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">New Booklets Count Text</label>
                  <input type="text" value={parentDashboardSettings.hero.newBookletsCount} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, newBookletsCount: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Instant Notifications Text</label>
                  <input type="text" value={parentDashboardSettings.hero.instantNotifications} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, instantNotifications: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">New Notifications Count Text</label>
                  <input type="text" value={parentDashboardSettings.hero.newNotificationsCount} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, hero: { ...prev.hero, newNotificationsCount: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
              </div>

              {/* Student Info Section */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Student Information Section</h4>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Student Code Text</label>
                  <input type="text" value={parentDashboardSettings.studentInfo.studentCode} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, studentInfo: { ...prev.studentInfo, studentCode: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Student Class Text</label>
                  <input type="text" value={parentDashboardSettings.studentInfo.studentClass} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, studentInfo: { ...prev.studentInfo, studentClass: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
              </div>

              {/* Selectors Section */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Selectors Section</h4>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Year Selector Label</label>
                  <input type="text" value={parentDashboardSettings.selectors.year} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, selectors: { ...prev.selectors, year: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Month Selector Label</label>
                  <input type="text" value={parentDashboardSettings.selectors.month} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, selectors: { ...prev.selectors, month: e.target.value } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Months (comma separated)</label>
                  <input type="text" value={parentDashboardSettings.selectors.months.join(', ')} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, selectors: { ...prev.selectors, months: e.target.value.split(',').map(m => m.trim()) } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
              </div>

              {/* Sections Content */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Dashboard Sections</h4>

                {/* Exams Section */}
                <div className="p-3 border border-white/10 rounded-lg space-y-2">
                  <h5 className="text-md font-semibold text-white">Exams</h5>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Title</label>
                    <input type="text" value={parentDashboardSettings.sections.exams.title} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, exams: { ...prev.sections.exams, title: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Last Result Text</label>
                    <input type="text" value={parentDashboardSettings.sections.exams.lastResult} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, exams: { ...prev.sections.exams, lastResult: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-blue-200 text-sm font-medium mb-2">Subject Names</label>
                    {Object.entries(parentDashboardSettings.sections.exams.subjects).map(([key, value]) => (
                      <div key={key}>
                        <label className="block text-blue-200 text-xs font-medium mb-1 capitalize">{key}</label>
                        <input type="text" value={value} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, exams: { ...prev.sections.exams, subjects: { ...prev.sections.exams.subjects, [key]: e.target.value } } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Absence Section */}
                <div className="p-3 border border-white/10 rounded-lg space-y-2">
                  <h5 className="text-md font-semibold text-white">Absence</h5>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Title</label>
                    <input type="text" value={parentDashboardSettings.sections.absence.title} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, absence: { ...prev.sections.absence, title: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Current Month Absence Text</label>
                    <input type="text" value={parentDashboardSettings.sections.absence.currentMonthAbsence} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, absence: { ...prev.sections.absence, currentMonthAbsence: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Session Absence Text</label>
                    <input type="text" value={parentDashboardSettings.sections.absence.sessionAbsence} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, absence: { ...prev.sections.absence, sessionAbsence: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">No Absence Recorded Text</label>
                    <input type="text" value={parentDashboardSettings.sections.absence.noAbsenceRecorded} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, absence: { ...prev.sections.absence, noAbsenceRecorded: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                </div>

                {/* Payments Section */}
                <div className="p-3 border border-white/10 rounded-lg space-y-2">
                  <h5 className="text-md font-semibold text-white">Payments</h5>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Title</label>
                    <input type="text" value={parentDashboardSettings.sections.payments.title} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, payments: { ...prev.sections.payments, title: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Monthly Fee Text</label>
                    <input type="text" value={parentDashboardSettings.sections.payments.monthlyFee} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, payments: { ...prev.sections.payments, monthlyFee: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Fee For Month Text</label>
                    <input type="text" value={parentDashboardSettings.sections.payments.feeForMonth} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, payments: { ...prev.sections.payments, feeForMonth: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Amount Text</label>
                    <input type="text" value={parentDashboardSettings.sections.payments.amount} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, payments: { ...prev.sections.payments, amount: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Paid Status Text</label>
                    <input type="text" value={parentDashboardSettings.sections.payments.paid} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, payments: { ...prev.sections.payments, paid: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Unpaid Status Text</label>
                    <input type="text" value={parentDashboardSettings.sections.payments.unpaid} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, payments: { ...prev.sections.payments, unpaid: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                </div>

                {/* Booklets Section */}
                <div className="p-3 border border-white/10 rounded-lg space-y-2">
                  <h5 className="text-md font-semibold text-white">Booklets</h5>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Title</label>
                    <input type="text" value={parentDashboardSettings.sections.booklets.title} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, booklets: { ...prev.sections.booklets, title: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Subtitle</label>
                    <input type="text" value={parentDashboardSettings.sections.booklets.subtitle} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, sections: { ...prev.sections, booklets: { ...prev.sections.booklets, subtitle: e.target.value } } }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                </div>
              </div>

              {/* Loading Text */}
              <div className="p-4 border border-white/20 rounded-xl space-y-4">
                <h4 className="text-lg font-semibold text-white">Loading Text</h4>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Loading Message</label>
                  <input type="text" value={parentDashboardSettings.loading} onChange={(e) => setParentDashboardSettings(prev => prev ? ({ ...prev, loading: e.target.value }) : null)} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <LayoutDashboard className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Loading Parent Dashboard Content...</h4>
              <p className="text-blue-200">Please ensure 'parent-settings.json' exists in the public directory.</p>
            </div>
          )
        )}

        {activeSection === 'general' && (
          selectedTeacherId ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-bold text-white">General Settings</h3>
              <div className="text-sm text-blue-200">
                Customizing: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </div>
            </div>
            
            {/* Platform Name */}
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Teacher Platform Name
              </label>
              <input
                type="text"
                value={tempSettings.platformName}
                onChange={(e) => setTempSettings(prev => ({ ...prev, platformName: e.target.value }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder={`${selectedTeacher?.name}'s Learning Platform`}
              />
            </div>

            {/* Logo Settings */}
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Logo URL
              </label>
              <div className="flex space-x-3">
                <input
                  type="url"
                  value={tempSettings.logo.url}
                  onChange={(e) => setTempSettings(prev => ({ 
                    ...prev, 
                    logo: { ...prev.logo, url: e.target.value }
                  }))}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="https://example.com/logo.png"
                />
                <button className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-4 py-3 rounded-xl transition-all duration-200 border border-blue-500/30">
                  <Upload className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setTempSettings(prev => ({ 
                    ...prev, 
                    logo: { ...prev.logo, url: '' }
                  }))}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-3 rounded-xl transition-all duration-200 border border-red-500/30"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Logo Position */}
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Logo Position
              </label>
              <div className="flex space-x-2">
                {[
                  { value: 'left', icon: AlignLeft, label: 'Left' },
                  { value: 'center', icon: AlignCenter, label: 'Center' },
                  { value: 'right', icon: AlignRight, label: 'Right' }
                ].map((position) => (
                  <button
                    key={position.value}
                    onClick={() => setTempSettings(prev => ({ 
                      ...prev, 
                      logo: { ...prev.logo, position: position.value as any }
                    }))}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                      tempSettings.logo.position === position.value
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/5 text-blue-300 hover:bg-white/10'
                    }`}
                  >
                    <position.icon className="w-4 h-4" />
                    <span className="text-sm">{position.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          ) : (
            <div className="text-center py-12">
              <User className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher from the "Select Teacher" tab to customize their platform</p>
            </div>
          )
        )}

        {activeSection === 'colors' && (
          selectedTeacherId ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-bold text-white">Colors & Theme</h3>
              <div className="text-sm text-blue-200">
                Customizing: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </div>
            </div>
            
            {/* Predefined Themes */}
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-3">
                Quick Themes
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.entries(predefinedThemes).map(([themeName, colors]) => (
                  <button
                    key={themeName}
                    onClick={() => applyTheme(themeName as any)}
                    className={`p-3 rounded-xl border transition-all duration-300 ${
                      tempSettings.theme === themeName
                        ? 'border-white bg-white/10'
                        : 'border-white/20 hover:border-white/40'
                    }`}
                  >
                    <div className="flex space-x-1 mb-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: colors.primary }}></div>
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: colors.accent }}></div>
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: colors.background }}></div>
                    </div>
                    <p className="text-white text-xs font-medium capitalize">{themeName}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'primary', label: 'Primary Color', description: 'Main brand color' },
                { key: 'accent', label: 'Accent Color', description: 'Secondary highlights' },
                { key: 'text', label: 'Text Color', description: 'Main text color' },
                { key: 'background', label: 'Background Color', description: 'Page background' },
                { key: 'contentTextColor', label: 'Content Text Color', description: 'Color for editable text' }
              ].map((color) => (
                <div key={color.key}>
                  <label className="block text-blue-200 text-sm font-medium mb-2">
                    {color.label}
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={tempSettings.colors[color.key as keyof typeof tempSettings.colors]}
                      onChange={(e) => setTempSettings(prev => ({
                        ...prev,
                        colors: { ...prev.colors, [color.key]: e.target.value }
                      }))}
                      className="w-12 h-12 rounded-lg border border-white/20 bg-white/5 cursor-pointer"
                    />
                    <div>
                      <p className="text-white text-sm font-medium">{color.label}</p>
                      <p className="text-blue-300 text-xs">{color.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          ) : (
            <div className="text-center py-12">
              <Palette className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher to customize their platform colors and theme</p>
            </div>
          )
        )}

        {activeSection === 'typography' && (
          selectedTeacherId ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-bold text-white">Typography Settings</h3>
              <div className="text-sm text-blue-200">
                Customizing: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </div>
            </div>
            
            {/* Font Family */}
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Font Family
              </label>
              <select
                value={tempSettings.typography.fontFamily}
                onChange={(e) => setTempSettings(prev => ({
                  ...prev,
                  typography: { ...prev.typography, fontFamily: e.target.value }
                }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              >
                <option value="Inter, system-ui, sans-serif" className="bg-gray-800">Inter (Modern)</option>
                <option value="Georgia, serif" className="bg-gray-800">Georgia (Classic)</option>
                <option value="Arial, sans-serif" className="bg-gray-800">Arial (Clean)</option>
                <option value="Roboto, sans-serif" className="bg-gray-800">Roboto (Google)</option>
                <option value="Poppins, sans-serif" className="bg-gray-800">Poppins (Friendly)</option>
                <option value="Playfair Display, serif" className="bg-gray-800">Playfair (Elegant)</option>
              </select>
            </div>

            {/* Typography Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Heading Size */}
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-3">
                  Heading Size
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'small', label: 'Small', size: 'text-lg' },
                    { value: 'medium', label: 'Medium', size: 'text-xl' },
                    { value: 'large', label: 'Large', size: 'text-2xl' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTempSettings(prev => ({
                        ...prev,
                        typography: { ...prev.typography, headingSize: option.value as any }
                      }))}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        tempSettings.typography.headingSize === option.value
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/5 text-blue-300 hover:bg-white/10'
                      }`}
                    >
                      <span className={`${option.size} font-bold`}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Body Size */}
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-3">
                  Body Text Size
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'small', label: 'Small', size: 'text-sm' },
                    { value: 'medium', label: 'Medium', size: 'text-base' },
                    { value: 'large', label: 'Large', size: 'text-lg' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTempSettings(prev => ({
                        ...prev,
                        typography: { ...prev.typography, bodySize: option.value as any }
                      }))}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        tempSettings.typography.bodySize === option.value
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/5 text-blue-300 hover:bg-white/10'
                      }`}
                    >
                      <span className={option.size}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Line Height */}
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-3">
                  Line Height
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'tight', label: 'Tight', class: 'leading-tight' },
                    { value: 'normal', label: 'Normal', class: 'leading-normal' },
                    { value: 'relaxed', label: 'Relaxed', class: 'leading-relaxed' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTempSettings(prev => ({
                        ...prev,
                        typography: { ...prev.typography, lineHeight: option.value as any }
                      }))}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        tempSettings.typography.lineHeight === option.value
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/5 text-blue-300 hover:bg-white/10'
                      }`}
                    >
                      <span className={option.class}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Weight */}
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-3">
                  Font Weight
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'light', label: 'Light', class: 'font-light' },
                    { value: 'normal', label: 'Normal', class: 'font-normal' },
                    { value: 'medium', label: 'Medium', class: 'font-medium' },
                    { value: 'bold', label: 'Bold', class: 'font-bold' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTempSettings(prev => ({
                        ...prev,
                        typography: { ...prev.typography, fontWeight: option.value as any }
                      }))}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        tempSettings.typography.fontWeight === option.value
                          ? 'bg-blue-500 text-white'
                          : 'bg-white/5 text-blue-300 hover:bg-white/10'
                      }`}
                    >
                      <span className={option.class}>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          ) : (
            <div className="text-center py-12">
              <Type className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher to customize their platform typography</p>
            </div>
          )
        )}

        {activeSection === 'contact' && (
          selectedTeacherId ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-bold text-white">Contact Information</h3>
              <div className="text-sm text-blue-200">
                Customizing: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-200 text-sm font-medium mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-300" />
                  <input
                    type="tel"
                    value={tempSettings.contactInfo.phone}
                    onChange={(e) => setTempSettings(prev => ({
                      ...prev,
                      contactInfo: { ...prev.contactInfo, phone: e.target.value }
                    }))}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-blue-200 text-sm font-medium mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-300" />
                  <input
                    type="email"
                    value={tempSettings.contactInfo.email}
                    onChange={(e) => setTempSettings(prev => ({
                      ...prev,
                      contactInfo: { ...prev.contactInfo, email: e.target.value }
                    }))}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    placeholder="info@platform.com"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-blue-300" />
                <textarea
                  value={tempSettings.contactInfo.address}
                  onChange={(e) => setTempSettings(prev => ({
                    ...prev,
                    contactInfo: { ...prev.contactInfo, address: e.target.value }
                  }))}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                  rows={3}
                  placeholder="123 Education Street, Learning City, LC 12345"
                />
              </div>
            </div>

            {/* Social Links */}
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-3">
                Social Media Links
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'facebook', label: 'Facebook', icon: Facebook, placeholder: 'https://facebook.com/yourpage' },
                  { key: 'twitter', label: 'Twitter', icon: Twitter, placeholder: 'https://twitter.com/yourhandle' },
                  { key: 'instagram', label: 'Instagram', icon: Instagram, placeholder: 'https://instagram.com/yourprofile' },
                  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, placeholder: 'https://linkedin.com/company/yourcompany' }
                ].map((social) => (
                  <div key={social.key}>
                    <div className="relative">
                      <social.icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-300" />
                      <input
                        type="url"
                        value={tempSettings.contactInfo.socialLinks[social.key as keyof typeof tempSettings.contactInfo.socialLinks] || ''}
                        onChange={(e) => setTempSettings(prev => ({
                          ...prev,
                          contactInfo: {
                            ...prev.contactInfo,
                            socialLinks: {
                              ...prev.contactInfo.socialLinks,
                              [social.key]: e.target.value
                            }
                          }
                        }))}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                        placeholder={social.placeholder}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          ) : (
            <div className="text-center py-12">
              <Phone className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher to customize their contact information</p>
            </div>
          )
        )}

        {activeSection === 'content' && (
          selectedTeacherId ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-bold text-white">Content Settings</h3>
              <div className="text-sm text-blue-200">
                Customizing: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </div>
            </div>
            
            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Platform Description
              </label>
              <textarea
                value={tempSettings.content.description}
                onChange={(e) => setTempSettings(prev => ({
                  ...prev,
                  content: { ...prev.content, description: e.target.value }
                }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                rows={3}
                placeholder="Brief description of your educational platform"
              />
            </div>

            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Welcome Message
              </label>
              <textarea
                value={tempSettings.content.welcomeMessage}
                onChange={(e) => setTempSettings(prev => ({
                  ...prev,
                  content: { ...prev.content, welcomeMessage: e.target.value }
                }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                rows={3}
                placeholder="Welcome message for visitors"
              />
            </div>

            <div>
              <label className="block text-blue-200 text-sm font-medium mb-2">
                Footer Text
              </label>
              <input
                type="text"
                value={tempSettings.content.footerText}
                onChange={(e) => setTempSettings(prev => ({
                  ...prev,
                  content: { ...prev.content, footerText: e.target.value }
                }))}
                className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Footer copyright or tagline"
              />
            </div>
          </div>
          ) : (
            <div className="text-center py-12">
              <Type className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher to customize their platform content</p>
            </div>
          )
        )}

        {activeSection === 'pageContent' && (
          selectedTeacherId ? (
            <div className="space-y-8">
              {/* Header Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Header Content</h3>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Teacher Image URL</label>
                  <input type="text" value={tempSettings.pageContent.header.teacherImage} onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, teacherImage: e.target.value } } }))} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                {/* Show/Hide Teacher Image */}
                <div className="flex items-center justify-between">
                  <label className="text-blue-200 text-sm font-medium">Show Teacher Image</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempSettings.pageContent.header.showTeacherImage}
                      onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, showTeacherImage: e.target.checked } } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                {/* Teacher Image Size */}
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Teacher Image Size</label>
                  <div className="flex space-x-2">
                    {['small', 'medium', 'large'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, teacherImageSize: size as any } } }))}
                        className={`px-4 py-2 rounded-lg ${tempSettings.pageContent.header.teacherImageSize === size ? 'bg-blue-500 text-white' : 'bg-white/5 text-blue-300'}`}
                      >
                        {size.charAt(0).toUpperCase() + size.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Teacher Image Shape */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Image Width (px)</label>
                    <input
                      type="number"
                      value={tempSettings.pageContent.header.teacherImageWidth || ''}
                      onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, teacherImageWidth: parseInt(e.target.value) || 0 } } }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white"
                      placeholder="e.g., 192"
                    />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Image Height (px)</label>
                    <input
                      type="number"
                      value={tempSettings.pageContent.header.teacherImageHeight || ''}
                      onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, teacherImageHeight: parseInt(e.target.value) || 0 } } }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white"
                      placeholder="e.g., 192"
                    />
                  </div>
                  <div>
                    <label className="block text-blue-200 text-sm font-medium mb-2">Border Radius (px)</label>
                    <input
                      type="number"
                      value={tempSettings.pageContent.header.teacherImageBorderRadius || ''}
                      onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, teacherImageBorderRadius: parseInt(e.target.value) || 0 } } }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white"
                      placeholder="e.g., 8"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Academic Achievement Title</label>
                  <input type="text" value={tempSettings.pageContent.header.academicAchievementTitle} onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, academicAchievementTitle: e.target.value } } }))} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                {/* Academic Achievements List */}
                {tempSettings.pageContent.header.academicAchievements.map((ach, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input type="text" value={ach} onChange={(e) => {
                      const newAchievements = [...tempSettings.pageContent.header.academicAchievements];
                      newAchievements[index] = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, academicAchievements: newAchievements } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                ))}
                 <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Work Experience Title</label>
                  <input type="text" value={tempSettings.pageContent.header.workExperienceTitle} onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, workExperienceTitle: e.target.value } } }))} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                {/* Work Experiences List */}
                {tempSettings.pageContent.header.workExperiences.map((exp, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input type="text" value={exp} onChange={(e) => {
                      const newExperiences = [...tempSettings.pageContent.header.workExperiences];
                      newExperiences[index] = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, header: { ...prev.pageContent.header, workExperiences: newExperiences } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                ))}
              </div>

              {/* Services Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Services Section</h3>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Section Title</label>
                  <input type="text" value={tempSettings.pageContent.services.title} onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, services: { ...prev.pageContent.services, title: e.target.value } } }))} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                {tempSettings.pageContent.services.items.map((item, index) => (
                  <div key={index} className="p-4 border border-white/20 rounded-lg space-y-2">
                    <label className="block text-blue-200 text-sm font-medium">Service Item {index + 1}</label>
                    <input type="text" placeholder="Title" value={item.title} onChange={(e) => {
                      const newItems = [...tempSettings.pageContent.services.items];
                      newItems[index].title = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, services: { ...prev.pageContent.services, items: newItems } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                    <textarea placeholder="Description" value={item.description} onChange={(e) => {
                      const newItems = [...tempSettings.pageContent.services.items];
                      newItems[index].description = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, services: { ...prev.pageContent.services, items: newItems } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                ))}
              </div>
              
              {/* Achievements Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Achievements Section</h3>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Section Title</label>
                  <input type="text" value={tempSettings.pageContent.achievements.title} onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, achievements: { ...prev.pageContent.achievements, title: e.target.value } } }))} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                {tempSettings.pageContent.achievements.stats.map((stat, index) => (
                  <div key={index} className="p-4 border border-white/20 rounded-lg grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Value" value={stat.value} onChange={(e) => {
                      const newStats = [...tempSettings.pageContent.achievements.stats];
                      newStats[index].value = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, achievements: { ...prev.pageContent.achievements, stats: newStats } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                    <input type="text" placeholder="Label" value={stat.label} onChange={(e) => {
                      const newStats = [...tempSettings.pageContent.achievements.stats];
                      newStats[index].label = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, achievements: { ...prev.pageContent.achievements, stats: newStats } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                ))}
              </div>

              {/* Testimonials Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Testimonials Section</h3>
                <div>
                  <label className="block text-blue-200 text-sm font-medium mb-2">Section Title</label>
                  <input type="text" value={tempSettings.pageContent.testimonials.title} onChange={(e) => setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, testimonials: { ...prev.pageContent.testimonials, title: e.target.value } } }))} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                </div>
                {tempSettings.pageContent.testimonials.items.map((item, index) => (
                  <div key={index} className="p-4 border border-white/20 rounded-lg space-y-2">
                    <label className="block text-blue-200 text-sm font-medium">Testimonial {index + 1}</label>
                    <input type="text" placeholder="Author" value={item.author} onChange={(e) => {
                      const newItems = [...tempSettings.pageContent.testimonials.items];
                      newItems[index].author = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, testimonials: { ...prev.pageContent.testimonials, items: newItems } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                    <textarea placeholder="Text" value={item.text} onChange={(e) => {
                      const newItems = [...tempSettings.pageContent.testimonials.items];
                      newItems[index].text = e.target.value;
                      setTempSettings(prev => ({ ...prev, pageContent: { ...prev.pageContent, testimonials: { ...prev.pageContent.testimonials, items: newItems } } }));
                    }} className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher to customize their page content</p>
            </div>
          )
        )}

        {activeSection === 'preview' && (
          selectedTeacherId ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-bold text-white">Platform Preview</h3>
              <div className="text-sm text-blue-200">
                Previewing: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <p className="text-blue-200 text-sm mb-4">
                This is how <span className="text-white font-medium">{selectedTeacher?.name}</span>'s platform will look with your customizations:
              </p>
              <PlatformPreview settings={tempSettings} teacherEmail={selectedTeacher?.email} />
            </div>
          </div>
          ) : (
            <div className="text-center py-12">
              <Eye className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-white mb-2">Select a Teacher First</h4>
              <p className="text-blue-200">Choose a teacher to preview their customized platform</p>
            </div>
          )
        )}
      </div>

      {/* Save Button - Only show when a relevant section is active */}
      {(selectedTeacherId || activeSection === 'parentDashboard') && (
        <div className="flex justify-between items-center">
          <div className="space-y-6">
            {activeSection === 'parentDashboard' ? (
              <p className="text-blue-200 text-sm">
                Customizing: <span className="text-white font-medium">Parent Dashboard</span>
              </p>
            ) : (
              <p className="text-blue-200 text-sm">
                Customizing platform for: <span className="text-white font-medium">{selectedTeacher?.name}</span>
              </p>
            )}
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-medium hover:from-blue-600 hover:to-emerald-600 disabled:opacity-50 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {isSaving ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
