import { Shield, Scale, BookOpen, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <div id="home" className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            The Offender Rights Advocate
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Know Your Rights. Document Misconduct. Access Justice.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
            <a
              href="#ai-assistant"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all transform hover:scale-105"
            >
              <Shield className="h-12 w-12 mx-auto mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold mb-2">AI Assistant</h3>
              <p className="text-sm text-blue-100">
                Get instant answers about your legal rights
              </p>
            </a>

            <a
              href="#report"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all transform hover:scale-105"
            >
              <Scale className="h-12 w-12 mx-auto mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold mb-2">Report Incident</h3>
              <p className="text-sm text-blue-100">
                Document and report police misconduct
              </p>
            </a>

            <a
              href="#legal-library"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all transform hover:scale-105"
            >
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold mb-2">Legal Library</h3>
              <p className="text-sm text-blue-100">
                Access legal resources and case law
              </p>
            </a>

            <a
              href="#verify"
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-all transform hover:scale-105"
            >
              <Phone className="h-12 w-12 mx-auto mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold mb-2">Verify Contact</h3>
              <p className="text-sm text-blue-100">
                Verify police contact information
              </p>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </div>
  );
}
