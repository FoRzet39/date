import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import QuestionPage from './pages/QuestionPage';
import PlacePage from './pages/PlacePage';
import DatePage from './pages/DatePage';
import WishesPage from './pages/WishesPage';
import SummaryPage from './pages/SummaryPage';
import './App.css';

function AppContent() {
  const location = useLocation();
  const [answers, setAnswers] = useState({
    willGo: null,
    place: null,
    dateTime: null,
    wishes: ''
  });

  const updateAnswers = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="app">
      <Navigation currentPath={location.pathname} />
      <Routes>
        <Route path="/" element={<QuestionPage updateAnswers={updateAnswers} savedAnswer={answers.willGo} />} />
        <Route path="/place" element={<PlacePage updateAnswers={updateAnswers} savedAnswer={answers.place} />} />
        <Route path="/date" element={<DatePage updateAnswers={updateAnswers} savedAnswer={answers.dateTime} />} />
        <Route path="/wishes" element={<WishesPage updateAnswers={updateAnswers} savedAnswer={answers.wishes} />} />
        <Route path="/summary" element={<SummaryPage answers={answers} />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
