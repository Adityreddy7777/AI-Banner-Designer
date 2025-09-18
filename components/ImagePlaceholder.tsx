
import React from 'react';

const ImageIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const ImagePlaceholder: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-700 rounded-lg p-8 text-center">
      <ImageIcon />
      <p className="mt-4 text-gray-500">Your generated banner will appear here</p>
    </div>
  );
};

export default ImagePlaceholder;
