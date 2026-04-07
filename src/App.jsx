import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import QuizPage from './pages/QuizPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <div className="bg-[#050505] relative min-h-screen text-white overflow-hidden">
        <div className="crt-screen-overlay"></div>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/quiz" element={<QuizPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

