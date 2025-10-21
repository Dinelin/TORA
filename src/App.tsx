import Navigation from './components/Navigation';
import Hero from './components/Hero';
import AIAssistant from './components/AIAssistant';
import ReportIncident from './components/ReportIncident';
import LegalLibrary from './components/LegalLibrary';
import VerifyPhone from "./components/VerifyPhone";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <Hero />
      <AIAssistant />
      <ReportIncident />
      <LegalLibrary />
      <VerifyPhone />

      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            TORA - The Offender Rights Advocate
          </p>
          <p className="text-sm text-gray-500 mt-2">
            This platform provides legal information only and does not constitute legal advice.
            Consult with a qualified attorney for specific legal situations.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;












