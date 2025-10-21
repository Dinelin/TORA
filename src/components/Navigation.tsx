import React from 'react';
import { Scale, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Scale className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-bold">TORA</span>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-6">
              <a href="#home" className="hover:text-blue-400 transition-colors">
                Home
              </a>
              <a href="#ai-assistant" className="hover:text-blue-400 transition-colors">
                AI Assistant
              </a>
              <a href="#report" className="hover:text-blue-400 transition-colors">
                Report Incident
              </a>
              <a href="#legal-library" className="hover:text-blue-400 transition-colors">
                Legal Library
              </a>
              <a href="#verify" className="hover:text-blue-400 transition-colors">
                Verify Contact
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-gray-800 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#home"
              className="block px-3 py-2 rounded-md hover:bg-gray-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="#ai-assistant"
              className="block px-3 py-2 rounded-md hover:bg-gray-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              AI Assistant
            </a>
            <a
              href="#report"
              className="block px-3 py-2 rounded-md hover:bg-gray-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Report Incident
            </a>
            <a
              href="#legal-library"
              className="block px-3 py-2 rounded-md hover:bg-gray-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Legal Library
            </a>
            <a
              href="#verify"
              className="block px-3 py-2 rounded-md hover:bg-gray-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Verify Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
