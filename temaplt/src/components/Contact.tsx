import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = {
    phones: [
      { number: '01234567890', label: 'رقم الأستاذ' },
      { number: '01098765432', label: 'رقم المساعد' },
    ],
    email: 'ahmed.math.teacher@gmail.com',
    address: 'القاهرة - مصر الجديدة - شارع الحجاز',
    social: [
      { platform: 'facebook', url: '#', icon: Facebook, label: 'فيسبوك' },
      { platform: 'instagram', url: '#', icon: Instagram, label: 'إنستجرام' },
      { platform: 'whatsapp', url: '#', icon: MessageCircle, label: 'واتساب' },
    ],
  };

  return (
    <section className="section-padding bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">تواصل معنا</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            للاستفسارات أو المساعدة، لا تتردد في التواصل معنا
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Phone Numbers */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-blue-500/25 group-hover:scale-110 transition-all duration-300">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">أرقام الهاتف</h3>
            <div className="space-y-4">
              {contactInfo.phones.map((phone, index) => (
                <div key={index} className="glass-card p-4">
                  <p className="text-blue-300 font-semibold text-lg">{phone.number}</p>
                  <p className="text-gray-400 font-medium">{phone.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Email */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-teal-500/25 group-hover:scale-110 transition-all duration-300">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">البريد الإلكتروني</h3>
            <div className="glass-card p-4">
              <p className="text-teal-300 font-semibold text-lg">{contactInfo.email}</p>
            </div>
          </div>

          {/* Address */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-purple-500/25 group-hover:scale-110 transition-all duration-300">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">العنوان</h3>
            <div className="glass-card p-4">
              <p className="text-gray-300 font-medium leading-relaxed">{contactInfo.address}</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-pink-500/25 group-hover:scale-110 transition-all duration-300">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-semibold mb-6">تابعنا على</h3>
            <div className="flex justify-center gap-4">
              {contactInfo.social.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    className="w-14 h-14 glass-card hover:bg-blue-600/20 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl"
                    title={social.label}
                  >
                    <IconComponent className="w-7 h-7" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;