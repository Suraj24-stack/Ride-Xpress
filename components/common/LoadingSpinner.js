'use client';

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'blue', 
  text = '', 
  fullScreen = false,
  className = '' 
}) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xlarge: 'w-16 h-16'
  };

  const colorClasses = {
    blue: 'border-blue-600',
    white: 'border-white',
    gray: 'border-gray-600',
    green: 'border-green-600',
    red: 'border-red-600'
  };

  const spinnerElement = (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div 
        className={`
          ${sizeClasses[size]} 
          border-2 
          ${colorClasses[color]} 
          border-t-transparent 
          rounded-full 
          animate-spin
        `}
      />
      {text && (
        <p className={`mt-3 text-sm text-gray-600 ${color === 'white' ? 'text-white' : ''}`}>
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
        <div className="text-center">
          <div className={`${sizeClasses.xlarge} border-4 ${colorClasses[color]} border-t-transparent rounded-full animate-spin mx-auto`} />
          <div className="mt-4 space-y-2">
            <div className="text-lg font-medium text-gray-800">RideXpress</div>
            {text && <p className="text-gray-600">{text}</p>}
          </div>
        </div>
      </div>
    );
  }

  return spinnerElement;
};

// Specific loading components for different use cases
export const PageLoader = ({ message = 'Loading...' }) => (
  <LoadingSpinner 
    size="large" 
    text={message} 
    fullScreen 
    className="min-h-screen" 
  />
);

export const ButtonLoader = ({ size = 'small' }) => (
  <LoadingSpinner 
    size={size} 
    color="white" 
    className="mr-2" 
  />
);

export const CardLoader = ({ text = 'Loading data...' }) => (
  <div className="flex items-center justify-center p-8 bg-gray-50 rounded-lg">
    <LoadingSpinner size="medium" text={text} />
  </div>
);

export const InlineLoader = ({ text = '' }) => (
  <div className="flex items-center space-x-2">
    <LoadingSpinner size="small" />
    {text && <span className="text-sm text-gray-600">{text}</span>}
  </div>
);

export default LoadingSpinner;