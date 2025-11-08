
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Gemini Threads. All Rights Reserved.</p>
          <p className="text-sm mt-2">A Frontend Showcase by a World-Class React Engineer</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
