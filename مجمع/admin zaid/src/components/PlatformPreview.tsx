import React, { useEffect, useRef } from 'react';
import { PlatformSettings } from '../types/PlatformSettings';

interface PlatformPreviewProps {
  settings: PlatformSettings;
  teacherEmail?: string;
}

export function PlatformPreview({ settings, teacherEmail }: PlatformPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
      const message = {
        type: 'UPDATE_SETTINGS',
        settings: settings,
      };

      const sendMessage = () => {
        if (iframe.contentWindow) {
          iframe.contentWindow.postMessage(message, 'http://localhost:5173'); // Student app's origin
        }
      };

      // Send message when iframe loads
      iframe.onload = sendMessage;

      // Also send message immediately in case it's already loaded
      sendMessage();
    }
  }, [settings]);

  const src = teacherEmail 
    ? `http://localhost:5173/?teacher=${teacherEmail}&preview=true` 
    : 'http://localhost:5173/?preview=true';

  return (
    <div className="w-[1200px] h-[800px] mx-auto bg-white rounded-xl overflow-hidden shadow-2xl border border-gray-200">
      <iframe
        ref={iframeRef}
        src={src}
        className="w-full h-full border-0"
        title="Platform Preview"
      ></iframe>
    </div>
  );
}
