// import React from 'react';
export const Footer = () => {
  return <footer className="bg-[#12121E] border-t border-gray-800 mt-auto py-6 px-8">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-sm text-gray-400">
            © 2025 Osto.one. All Rights Reserved.
          </p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="text-sm text-gray-400 hover:text-[#29A8FF]">
            Terms of Service
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-[#29A8FF]">
            Privacy Policy
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-[#29A8FF]">
            Support
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-[#29A8FF]">
            Contact
          </a>
        </div>
      </div>
    </footer>;
};