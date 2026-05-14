import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FontLoader from './components/FontLoader';

// Pages
import Landing from './pages/Landing';
import CandidateLogin from './pages/candidate/Login';
import CandidateDashboard from './pages/candidate/Dashboard';
import CandidateExtract from './pages/candidate/Extract';
import CandidateWallet from './pages/candidate/Wallet';
import CandidateShare from './pages/candidate/Share';
import VerifyPublic from './pages/hr/VerifyPublic';

export default function App() {
  return (
    <BrowserRouter>
      <FontLoader />
      <Routes>
        {/* Public entry point */}
        <Route path="/" element={<Landing />} />

        {/* Candidate side — would be auth-protected in production */}
        <Route path="/candidate/login" element={<CandidateLogin />} />
        <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
        <Route path="/candidate/extract" element={<CandidateExtract />} />
        <Route path="/candidate/wallet" element={<CandidateWallet />} />
        <Route path="/candidate/share" element={<CandidateShare />} />
        {/* HR public verifier — shareable link, no auth */}
        <Route path="/v/:slug" element={<VerifyPublic />} />

        {/* Fallback for unknown URLs */}
        <Route path="*" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}