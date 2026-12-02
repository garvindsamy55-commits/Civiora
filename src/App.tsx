import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { CivicProvider } from './context/CivicContext';
import { AuroraBackground } from './components/AuroraUI';
import { Navbar } from './components/Navbar';
import { CivicAIAssistant } from './components/CivicAIAssistant';
import { LandingPage } from './pages/LandingPage';
import { CitizenPortal } from './pages/CitizenPortal';
import { ReportIssueWizard } from './pages/ReportIssueWizard';
import { AuthPage } from './pages/AuthPage';
import { AuthorityCommandCentre } from './pages/AuthorityCommandCentre';
import { FieldOfficerPortal } from './pages/FieldOfficerPortal';

export function App() {
  return (
    <ThemeProvider>
      <CivicProvider>
        <BrowserRouter>
          <div className="min-h-screen relative flex flex-col">
            <AuroraBackground />
            <Navbar />
            <main className="flex-1">
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<AuthPage />} />
                  <Route path="/home" element={<LandingPage />} />
                  <Route path="/citizen" element={<CitizenPortal />} />
                  <Route path="/report" element={<ReportIssueWizard />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route path="/authority" element={<AuthorityCommandCentre />} />
                  <Route path="/field" element={<FieldOfficerPortal />} />
                </Routes>
              </AnimatePresence>
            </main>
            <CivicAIAssistant />
          </div>
        </BrowserRouter>
      </CivicProvider>
    </ThemeProvider>
  );
}

export default App;
