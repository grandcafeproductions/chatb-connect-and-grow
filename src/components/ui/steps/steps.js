import React from 'react';
import { Check } from 'lucide-react';

const Steps= ({ steps, currentStep, className = '' }) => {
  return (
    <nav aria-label="Progress" className={className}>
      <ol className="flex items-center">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          
          return (
            <li key={step} className="relative flex-1">
              {/* {index !== 0 && ( */}
                <div 
                  className={`absolute inset-0 flex items-center`} 
                  aria-hidden="true"
                >
                  <div 
                    className={`h-0.5 w-full ${
                      index <= currentStep ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                </div>
              {/* )} */}
              <div 
                className="relative flex items-center justify-center"
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span 
                  className={`h-8 w-8 flex items-center justify-center rounded-full ${
                    isCompleted 
                      ? 'bg-blue-600' 
                      : isCurrent 
                        ? 'border-2 border-blue-600 bg-white' 
                        : 'border-2 border-gray-300 bg-white'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5 text-white" />
                  ) : (
                    <span 
                      className={`text-sm font-medium ${
                        isCurrent ? 'text-blue-600' : 'text-gray-500'
                      }`}
                    >
                      {index + 1}
                    </span>
                  )}
                </span>
                <span 
                  className={`
                    absolute top-10 text-xs font-medium 
                    ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-500'}
                  `}
                >
                  {step}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Steps;