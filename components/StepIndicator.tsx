import React from 'react';
import { AppStep } from '../types';

export const StepIndicator: React.FC<{ step: AppStep }> = ({ step }) => {
  const steps = [
    { id: 'upload', label: 'Upload' },
    { id: 'config', label: 'Style' },
    { id: 'preview', label: 'Preview' },
    { id: 'video', label: 'Video' },
  ];

  const getCurrentIndex = () => {
    switch (step) {
      case AppStep.UPLOAD: return 0;
      case AppStep.CONFIG: return 1;
      case AppStep.GENERATING_PREVIEW: return 1;
      case AppStep.PREVIEW_REVIEW: return 2;
      case AppStep.GENERATING_VIDEO: return 2;
      case AppStep.COMPLETED: return 3;
      default: return -1;
    }
  };

  const currentIndex = getCurrentIndex();
  if (currentIndex === -1) return null;

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between relative">
        {/* Connector Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-stone-200 -z-10"></div>
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-stone-900 transition-all duration-500 -z-10"
          style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
        ></div>

        {steps.map((s, idx) => {
          const isActive = idx <= currentIndex;
          return (
            <div key={s.id} className="flex flex-col items-center gap-2 bg-stone-50 px-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors duration-300
                  ${isActive ? 'bg-stone-900 border-stone-900 text-white' : 'bg-white border-stone-300 text-stone-400'}
                `}
              >
                {idx + 1}
              </div>
              <span className={`text-xs font-medium ${isActive ? 'text-stone-900' : 'text-stone-400'}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
