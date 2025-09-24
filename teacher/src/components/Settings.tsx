import React, { useState } from 'react';
import { GroupsSettings } from './ui/GroupsSettings';
import { PricingSettings } from './ui/PricingSettings';

type Tab = 'appearance' | 'groups' | 'pricing';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('appearance');
  const [headerText, setHeaderText] = useState('Parent Dashboard');
  const [color1, setColor1] = useState('#4F46E5');
  const [color2, setColor2] = useState('#7C3AED');
  const [color3, setColor3] = useState('#EC4899');
  const [color4, setColor4] = useState('#F59E0B');
  const [image, setImage] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSave = () => {
    const settings = {
      headerText,
      colors: {
        color1,
        color2,
        color3,
        color4,
      },
      image,
    };
    console.log('Saving settings:', settings);
    alert('Settings saved successfully!');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-6">
          <button
            onClick={() => setActiveTab('appearance')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'appearance'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Customize Appearance
          </button>
          <button
            onClick={() => setActiveTab('groups')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'groups'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Group Management
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`py-3 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pricing'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pricing
          </button>
        </nav>
      </div>

      {activeTab === 'appearance' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Settings Form */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Customize Appearance</h2>
              <div className="mb-4">
                <label htmlFor="headerText" className="block text-sm font-medium text-gray-700 mb-1">
                  Header Text
                </label>
                <input
                  type="text"
                  id="headerText"
                  value={headerText}
                  onChange={(e) => setHeaderText(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme Colors (Gradients)
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="color1" className="block text-xs text-gray-600 mb-1">Color 1</label>
                    <input type="color" id="color1" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-full h-10 p-1 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label htmlFor="color2" className="block text-xs text-gray-600 mb-1">Color 2</label>
                    <input type="color" id="color2" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-full h-10 p-1 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label htmlFor="color3" className="block text-xs text-gray-600 mb-1">Color 3</label>
                    <input type="color" id="color3" value={color3} onChange={(e) => setColor3(e.target.value)} className="w-full h-10 p-1 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label htmlFor="color4" className="block text-xs text-gray-600 mb-1">Color 4</label>
                    <input type="color" id="color4" value={color4} onChange={(e) => setColor4(e.target.value)} className="w-full h-10 p-1 border border-gray-300 rounded-md" />
                  </div>
                </div>
              </div>
              <div>
                <label htmlFor="imageUpload" className="block text-sm font-medium text-gray-700 mb-1">
                  Header Image
                </label>
                <input
                  type="file"
                  id="imageUpload"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                />
              </div>
            </div>

            {/* Live Preview */}
            <div className="bg-gray-100 p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Live Preview</h2>
              <div 
                className="w-full h-48 rounded-lg p-4 flex flex-col justify-between text-white"
                style={{
                  background: `linear-gradient(to right, ${color1}, ${color2}), linear-gradient(to right, ${color3}, ${color4})`,
                  backgroundBlendMode: 'multiply',
                }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{headerText}</h3>
                  {image && <img src={image} alt="Header" className="w-16 h-16 rounded-full object-cover border-2 border-white" />}
                </div>
                <p className="text-sm">This is a preview of your dashboard header.</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <button 
              onClick={handleSave}
              className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      {activeTab === 'groups' && (
        <GroupsSettings />
      )}

      {activeTab === 'pricing' && (
        <PricingSettings />
      )}
    </div>
  );
};

export default Settings;
