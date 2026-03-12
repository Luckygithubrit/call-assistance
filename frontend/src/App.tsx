import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import VoiceResponses from './pages/VoiceResponses';
import CallScheduling from './pages/CallScheduling';
import Transcription from './pages/Transcription';
import Analytics from './pages/Analytics';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/responses" element={<VoiceResponses />} />
          <Route path="/scheduling" element={<CallScheduling />} />
          <Route path="/transcription" element={<Transcription />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;