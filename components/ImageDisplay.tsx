
import React from 'react';

interface ImageDisplayProps {
  title: string;
  imageUrl: string | null;
  isLoading?: boolean;
  placeholderText?: string;
}

const Spinner: React.FC = () => (
  <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800/80 backdrop-blur-sm">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
    <p className="mt-4 text-gray-300">AI is generating...</p>
  </div>
);

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false, placeholderText }) => {
  return (
    <div className="w-full max-w-sm bg-gray-800 p-2 rounded-lg shadow-lg relative aspect-w-1 aspect-h-1 overflow-hidden">
      <div className="w-full h-full bg-gray-900/50 rounded-md flex items-center justify-center aspect-square">
        {isLoading && <Spinner />}
        {!isLoading && imageUrl && (
          <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
        )}
        {!isLoading && !imageUrl && (
          <div className="text-center text-gray-500 px-4">
            <p>{placeholderText || `Image will be shown here`}</p>
          </div>
        )}
      </div>
    </div>
  );
};
